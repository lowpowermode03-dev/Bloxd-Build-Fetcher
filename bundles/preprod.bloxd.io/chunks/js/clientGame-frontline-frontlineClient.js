export const id = 20;
export const ids = [20];
export const modules = {
  43370: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      d: () => CU,
      e: () => nU,
      g: () => TU,
      j: () => AU,
      k: () => rU,
      l: () => bU
    });
    var EU = aU(40325),
      cU = aU(5128),
      XU = aU(5131),
      dU = aU(13782),
      HU = aU(2010),
      sU = aU(3955),
      hU = aU(76),
      DU = aU(89),
      vU = aU(1455);

    function AU() {
      var UU;
      return (0, HU.e)(cU.h, (0, cU.B)()), (0, vU.jsx)(vU.Fragment, {
        children: null === (UU = (0, cU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function nU(UU) {
      var pU;
      let {
        show: aU
      } = UU;
      (0, HU.e)(cU.h, (0, cU.B)());
      const sU = null === (pU = (0, cU.B)()) || void 0 === pU ? void 0 : pU.menu;
      return (0, hU.useEffect)((() => {
        var UU;
        aU || (null === sU || void 0 === sU || null === (UU = sU.onClose) || void 0 === UU || UU.call(sU), (0, XU.o)())
      }), [aU, sU]), (0, hU.useEffect)((() => aU ? (0, dU.f)(XU.u, XU.h) : void 0), [aU]), (0, vU.jsx)(EU.c, {
        showing: aU,
        globallyUniqueKey: "clientGameMenu",
        children: null === sU || void 0 === sU ? void 0 : sU.content
      })
    }
    const MU = new Map;

    function KU(UU) {
      let pU = MU.get(UU);
      return pU || (pU = new sU.b, MU.set(UU, pU)), pU
    }

    function VU(UU) {
      let {
        placement: pU = "bottom"
      } = UU;
      const aU = (0, hU.useRef)(null);
      return (0, hU.useLayoutEffect)((() => KU(pU).claim(aU.current)), [pU]), (0, vU.jsx)("div", {
        ref: aU,
        id: `clientGameHud-${pU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      return (0, sU.d)(KU(UU))
    }

    function CU(UU) {
      let {
        children: pU,
        placement: aU = "bottom"
      } = UU;
      const EU = bU(aU);
      return EU ? (0, DU.createPortal)(pU, EU) : null
    }
    const rU = new sU.b;

    function TU() {
      const UU = (0, sU.d)(rU);
      return (0, vU.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === UU ? void 0 : {
          "--top-hud-floor": `${UU}px`
        },
        children: (0, vU.jsx)(VU, {
          placement: "topCentre"
        })
      })
    }
  },
  40325: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    var EU = aU(7820),
      cU = aU(7807);

    function XU(UU) {
      let {
        children: pU,
        showing: aU,
        globallyUniqueKey: XU,
        alwaysMountChildren: dU = !1,
        doGameplayStartStopOnShow: HU = !0,
        keepsMovement: sU = !1
      } = UU;
      return (0, cU.e)(!0, aU, XU, sU), (0, EU.b)(HU, aU), aU || dU ? pU : null
    }
  },
  43388: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      d: () => cU,
      g: () => XU
    });
    var EU = aU(76);

    function cU(UU) {
      return HU(UU, sU)
    }

    function XU(UU) {
      return HU(UU, hU)
    }

    function dU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function HU(UU, pU) {
      const [, aU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        if (0 === UU) return;
        const EU = window.setInterval((() => {
          const EU = pU(UU);
          aU((pU => (null === pU || void 0 === pU ? void 0 : pU.endsAt) === UU && pU.value === EU ? pU : {
            endsAt: UU,
            value: EU
          }))
        }), 250);
        return () => {
          window.clearInterval(EU)
        }
      }), [UU, pU]), pU(UU)
    }

    function sU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function hU(UU) {
      return Math.max(0, Math.ceil(sU(UU)))
    }
  },
  43417: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    const EU = [{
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

    function cU(UU, pU, aU) {
      const cU = Math.abs(UU - pU),
        XU = Date.now() - aU;
      for (const dU of EU)
        if (UU < dU.maxDist) return cU >= dU.hardUpdateDist || XU > dU.timeBetweenSoftChecks && cU >= dU.softUpdateDist;
      return !1
    }
  },
  13782: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      f: () => cU
    });
    let EU = null;
    const cU = function(UU) {
        const pU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return EU = pU, () => {
          EU === pU && (EU = null)
        }
      },
      XU = () => {
        var UU;
        return null !== (UU = EU) && void 0 !== UU && UU.canCycle() ? EU.cycle : null
      }
  },
  67066: (UU, pU, aU) => {
    function EU(UU, pU, aU) {
      var EU;
      const {
        width: cU,
        height: XU
      } = aU, dU = null !== (EU = UU.text) && void 0 !== EU ? EU : UU, HU = (dU.x / 100 - .5) * cU, sU = (dU.y / 100 - .5) * XU, hU = cU / 2 - pU.x;
      if (null !== UU.text && Math.abs(HU) <= hU && sU >= pU.top - XU / 2 && sU <= XU / 2 - pU.bottom) return {
        x: dU.x,
        y: dU.y
      };
      const DU = Math.min(0 === HU ? 1 / 0 : hU / Math.abs(HU), sU > 0 ? (XU / 2 - pU.bottom) / sU : sU < 0 ? (pU.top - XU / 2) / sU : 1 / 0);
      return !Number.isFinite(DU) || DU < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + HU * DU / cU * 100,
        y: 50 + sU * DU / XU * 100
      }
    }
    aU.d(pU, {
      d: () => EU
    })
  },
  66706: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU
    });
    const EU = 1e3;

    function cU(UU, pU) {
      const aU = performance.now() + UU;
      return 0 !== pU && Math.abs(aU - pU) < EU ? pU : aU
    }
  },
  67058: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU
    });
    var EU = aU(43417),
      cU = aU(1609),
      XU = aU(1628),
      dU = aU(66812),
      HU = aU(67066);
    class sU {
      constructor(UU, pU) {
        var aU;
        this.classes = UU, this.distanceKey = pU, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.gM = !1, this.mV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.mV), null === (aU = window.visualViewport) || void 0 === aU || aU.addEventListener("resize", this.mV)
      }
      bindMarker(UU) {
        const pU = this.refs.get(UU);
        if (pU) return pU;
        const aU = pU => {
          var EU;
          null === (EU = this.markers.get(UU)) || void 0 === EU || EU.stopObserving(), this.markers.delete(UU), pU && !this.gM ? (this.markers.set(UU, this.mount(pU)), this.refs.set(UU, aU)) : this.refs.delete(UU)
        };
        return this.refs.set(UU, aU), aU
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(UU) {
        this.render = UU
      }
      update(UU, pU, aU, EU, cU) {
        const XU = this.markers.get(UU);
        XU && (XU.target ??= [0, 0, 0], XU.target[0] = pU, XU.target[1] = aU, XU.target[2] = EU, this.place(XU), this.ya(XU, cU && Math.hypot(pU - cU[0], aU - cU[1], EU - cU[2])))
      }
      toggleClass(UU, pU, aU) {
        var EU;
        null === (EU = this.markers.get(UU)) || void 0 === EU || EU.root.classList.toggle(pU, aU)
      }
      dispose() {
        var UU;
        this.gM = !0, window.removeEventListener("resize", this.mV), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", this.mV);
        for (const pU of this.markers.values()) pU.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(UU) {
        const {
          render: pU,
          viewport: aU
        } = this;
        if (!pU || !UU.target) return;
        const EU = (50 - pU.screenBandPct.y) / 100 * aU.height,
          cU = {
            x: UU.halfSize.width + 8,
            top: UU.halfSize.height + 8,
            bottom: UU.halfSize.height + UU.labelsBelow + EU
          },
          XU = pU.projectWorldPosToViewport(UU.target),
          sU = null !== XU && void 0 !== XU ? XU : pU.projectWorldPosToScreenPos(UU.target),
          hU = (0, HU.d)({
            x: sU.x,
            y: sU.y,
            text: XU
          }, cU, aU);
        (0, dU.d)(UU.root, Math.round(100 * hU.x) / 100, Math.round(100 * hU.y) / 100)
      }
      ya(UU, pU) {
        if (null === pU) return void(null !== UU.metres && (UU.metres = null, UU.distance.textContent = ""));
        const aU = Date.now();
        (null === UU.metres || (0, EU.b)(pU, UU.metres, UU.metresShownAt)) && (UU.metres = Math.round(pU), UU.metresShownAt = aU, UU.distance.textContent = (0, cU.G)(XU.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(UU.metres)
        }))
      }
      mount(UU) {
        const pU = {
            root: UU,
            distance: UU.querySelector(`.${this.classes.distance}`),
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
          aU = UU.querySelector(`.${this.classes.labels}`),
          EU = new ResizeObserver((() => {
            pU.halfSize = {
              width: Math.max(UU.offsetWidth, aU.offsetWidth) / 2,
              height: UU.offsetHeight / 2
            }, pU.labelsBelow = aU.offsetTop + aU.offsetHeight - UU.offsetHeight, this.place(pU)
          }));
        return EU.observe(UU, {
          box: "border-box"
        }), EU.observe(aU, {
          box: "border-box"
        }), pU.stopObserving = () => {
          EU.disconnect()
        }, pU
      }
    }
  },
  67045: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => Kp
    });
    const EU = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var cU = aU(76),
      XU = aU(5128),
      dU = aU(67047),
      HU = aU(10602),
      sU = aU(43394),
      hU = aU(2485),
      DU = aU(31);
    const vU = {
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

    function AU(UU) {
      return "launcher" === UU || "melee" === UU || "throwable" === UU ? "none" : "shotgun" === UU ? "cone" : "offset"
    }
    const nU = 32;

    function MU(UU, pU, aU, EU) {
      return {
        tag: "line",
        attrs: {
          x1: UU,
          y1: pU,
          x2: aU,
          y2: EU,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function KU(UU) {
      return {
        tag: "circle",
        attrs: {
          cx: nU,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU,
          r: UU,
          class: "Fill"
        }
      }
    }

    function VU(UU, pU) {
      return {
        tag: "path",
        attrs: {
          d: UU,
          "stroke-width": pU
        }
      }
    }

    function bU(UU, pU, aU) {
      return {
        tag: "circle",
        attrs: {
          cx: nU,
          cy: nU,
          r: UU,
          "stroke-width": pU,
          class: aU
        }
      }
    }

    function CU(UU, pU, aU) {
      return {
        tag: "text",
        attrs: {
          x: UU,
          y: pU,
          class: "Fill Label"
        },
        text: aU
      }
    }
    const rU = {
      pistol: UU => [MU(nU, nU - UU - 5, nU, nU - UU), MU(nU - UU - 5, nU, nU - UU, nU), MU(nU + UU, nU, nU + UU + 5, nU), KU(1.4)],
      rifle: UU => [MU(nU, nU - UU - 8, nU, nU - UU), MU(nU, nU + UU, nU, nU + UU + 8), MU(nU - UU - 8, nU, nU - UU, nU), MU(nU + UU, nU, nU + UU + 8, nU), KU(1)],
      smg: UU => {
        const pU = Math.PI / 2,
          aU = [];
        for (let dU = 0; dU < 4; dU++) aU.push((cU = dU * pU + .35, XU = (dU + 1) * pU - .35, VU(`M${nU+(EU=6+UU)*Math.cos(cU)} ${nU+EU*Math.sin(cU)} A${EU} ${EU} 0 0 1 ${nU+EU*Math.cos(XU)} ${nU+EU*Math.sin(XU)}`, 2)));
        var EU, cU, XU;
        return [...aU, KU(1.4)]
      },
      shotgun: UU => [bU(UU, 3, "Ring Outline"), bU(UU, 1.5, "Ring")],
      marksman: UU => [VU(`M${26-UU/2} ${39+UU/2} L32 33 L${38+UU/2} ${39+UU/2}`, 2), MU(14 - UU, nU, 24 - UU, nU, 1.5), MU(40 + UU, nU, 50 + UU, nU, 1.5), MU(14 - UU, 30, 14 - UU, 34, 1.5), MU(50 + UU, 30, 50 + UU, 34, 1.5)],
      machineGun: UU => {
        const pU = 10 + UU,
          aU = [];
        for (const [EU, cU] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) aU.push(VU(`M${nU+EU*pU} ${nU+cU*(pU-5)} L${nU+EU*pU} ${nU+cU*pU} L${nU+EU*(pU-5)} ${nU+cU*pU}`, 2));
        return [...aU, MU(nU, 28, nU, 36, 1.5), MU(28, nU, 36, nU, 1.5)]
      },
      launcher: () => [MU(14, 30, 50, 30, 1.5), MU(nU, 24, nU, 52, 1.5), MU(28, 38, 36, 38, 1.5), MU(29, 44, 35, 44, 1.5), MU(30, 50, 34, 50, 1.5), CU(38, 40, "100"), CU(37, 46, "200"), KU(1.4, 30)],
      melee: () => [VU("M32 26 L38 32 L32 38 L26 32 Z", 1.5), KU(1.2)],
      throwable: () => [KU(1.6)]
    };

    function TU(UU) {
      let {
        tag: pU,
        attrs: aU,
        text: EU
      } = UU, cU = `<${pU}`;
      for (const [XU, dU] of Object.entries(aU)) cU += ` ${XU}="${dU}"`;
      return void 0 === EU ? `${cU}/>` : `${cU}>${EU}</${pU}>`
    }

    function fU(UU, pU) {
      return `<svg viewBox="0 0 64 64">${rU[UU](pU).map(TU).join("")}</svg>`
    }

    function WU(UU, pU, aU) {
      const EU = rU[pU](aU);
      for (let cU = 0; cU < EU.length; cU++)
        for (const [pU, aU] of Object.entries(EU[cU].attrs)) {
          const EU = String(aU);
          UU[cU].getAttribute(pU) !== EU && UU[cU].setAttribute(pU, EU)
        }
    }
    class qU {
      constructor(UU, pU) {
        this.api = UU, this.localPlayerId = pU, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = UU => {
          this.element = UU, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, UU && !this.enabled && (UU.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, hU.getRemInPx)()))
        }, this.tokens = [DU.n.subscribe("aimingOverlay", (UU => {
          this.sniperOverlay = "sniper" === UU
        })), DU.n.subscribe("mouseState", (UU => {
          let {
            isDown: pU
          } = UU;
          this.mouseDown = pU
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      mq(UU) {
        UU !== this.enabled && (this.enabled = UU, this.drawnVisible = null, UU || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(UU, pU) {
        var aU, EU;
        if (!this.enabled) return;
        const {
          api: cU
        } = this, XU = cU.isAlive(this.localPlayerId) && null !== (aU = null === (EU = cU.rY(this.localPlayerId)) || void 0 === EU ? void 0 : EU.name) && void 0 !== aU ? aU : null, dU = (HU = XU) && vU[HU] || null;
        var HU;
        if (this.setOwnsCrosshair(null !== dU), !this.element) return;
        const sU = cU.getHeldGunInaccuracy(),
          hU = null !== sU,
          DU = null !== dU && !this.sniperOverlay && cU.isCrosshairShown();
        if (DU !== this.drawnVisible && (this.drawnVisible = DU, this.element.style.display = DU ? "block" : "none"), !DU) return;
        const nU = hU ? AU(dU) : "none",
          MU = null !== sU && void 0 !== sU ? sU : 0;
        "cone" === nU ? this.drawCone(dU, this.coneRadiusVh(MU, pU) * this.gapPerVh, UU) : (this.coneDrawn = !1, this.draw(dU, "none" === nU ? 2 : this.offsetGap(MU)));
        const KU = !hU && this.mouseDown;
        KU !== this.drawnPressed && (this.drawnPressed = KU, this.element.classList.toggle("Pressed", KU))
      }
      dispose() {
        for (const UU of this.tokens) DU.n.unsubscribe(UU);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(UU, pU) {
        var aU, EU;
        UU !== this.drawnFamily ? (this.drawnFamily = UU, this.drawnGap = pU, this.element.innerHTML = fU(UU, pU), this.shapes = Array.from(null !== (aU = null === (EU = this.element.firstElementChild) || void 0 === EU ? void 0 : EU.children) && void 0 !== aU ? aU : [])) : pU !== this.drawnGap && (this.drawnGap = pU, WU(this.shapes, UU, pU))
      }
      drawCone(UU, pU, aU) {
        UU === this.drawnFamily && this.coneDrawn ? this.shownRadius += (pU - this.shownRadius) * (1 - Math.exp(-aU / 80)) : this.shownRadius = pU, this.coneDrawn = !0, this.draw(UU, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(UU, pU) {
        if (!(pU > 0)) return 1;
        const aU = UU * HU.e / 2;
        return Math.max(50 * Math.tan(aU) / pU, 1)
      }
      offsetGap(UU) {
        const pU = 2 + ((0, sU.c)(UU) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * pU) / 2)
      }
      setOwnsCrosshair(UU) {
        UU !== this.ownsCrosshair && (this.ownsCrosshair = UU, document.body.classList.toggle("FrontlineCustomCrosshair", UU))
      }
    }
    var lU = aU(1423),
      RU = aU.n(lU),
      FU = aU(43370),
      PU = aU(7462),
      IU = aU(1609),
      ZU = aU(2010),
      xU = aU(43388),
      zU = aU(67055),
      BU = aU(66706);
    const uU = "frontlineHudChanged",
      YU = "frontlineScoreboardChanged";
    class NU {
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
      bA(UU) {
        this.wire = UU, DU.n.Ov(uU, UU, !0)
      }
      receiveScoreboard(UU) {
        const pU = "scoreboard" === UU[0] ? (0, BU.e)(UU[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: UU,
          endsAt: pU
        }, DU.n.Ov(YU, this.scoreboard, !0)
      }
    }
    var LU = aU(1455);
    const GU = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function SU(UU) {
      let {
        className: pU,
        point: aU
      } = UU;
      const [EU, cU, XU, dU, HU, sU] = aU;
      return (0, LU.jsxs)("div", {
        className: RU()(pU, `Owner-${cU||"None"}`, `Leader-${dU||"None"}`, {
          Contested: HU,
          Here: sU
        }),
        children: [(0, LU.jsx)("span", {
          className: "FrontlinePointLetter",
          children: EU
        }), (0, LU.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${XU}%`
          }
        })]
      })
    }
    const iU = (0, cU.memo)((function(UU) {
      let {
        points: pU,
        markers: aU
      } = UU;
      const {
        t: EU
      } = (0, IU.J)();
      return pU ? (0, LU.jsx)("div", {
        className: "FrontlinePointMarkers",
        children: pU.map((UU => {
          const [pU, , , , , , , cU] = UU;
          return (0, LU.jsxs)("div", {
            ref: aU.points.bindMarker(pU),
            className: "FrontlinePointMarker",
            children: [(0, LU.jsx)(SU, {
              className: "FrontlinePointMarkerTile",
              point: UU
            }), (0, LU.jsxs)("div", {
              className: "FrontlinePointMarkerLabels",
              children: [cU && (0, LU.jsx)("span", {
                className: RU()("FrontlinePointMarkerHomeTurf", `Team-${cU}`),
                children: EU("frontlineHud:homeTurf", {
                  team: EU(GU[cU])
                })
              }), (0, LU.jsx)("span", {
                className: "FrontlinePointMarkerDistance"
              })]
            })]
          }, pU)
        }))
      }) : null
    }));
    var jU = aU(4855);
    const eU = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      QU = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function tU(UU) {
      let {
        hud: pU,
        crosshair: aU,
        damage: EU,
        markers: cU
      } = UU;
      const XU = (0, ZU.e)(uU, pU.getWire()),
        dU = (0, ZU.e)(YU, pU.getScoreboard());
      return (0, LU.jsxs)(LU.Fragment, {
        children: [(0, LU.jsx)(zU.e, {
          controller: EU
        }), (0, LU.jsx)(iU, {
          points: "scoreboard" === dU.wire[0] ? dU.wire[6] : null,
          markers: cU
        }), (0, LU.jsx)(yU, {
          view: dU
        }), (0, LU.jsx)("div", {
          className: "FrontlineReticle",
          ref: aU.bindElement
        }), (0, LU.jsx)(FU.d, {
          children: (0, LU.jsx)(JU, {
            wire: XU
          })
        })]
      })
    }
    const JU = (0, cU.memo)((function(UU) {
        let {
          wire: pU
        } = UU;
        const {
          t: aU
        } = (0, IU.J)();
        if ("capture" === pU[0]) {
          const [, UU, EU, cU, XU, dU, HU] = pU, sU = Math.round(cU / 100 * 24);
          return (0, LU.jsxs)("div", {
            className: RU()("FrontlinePlate", `Status-${EU}`, `Leader-${XU||"None"}`),
            children: [(0, LU.jsx)(wU, {}), (0, LU.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, LU.jsx)("span", {
                className: "FrontlineObjective",
                children: UU
              }), (0, LU.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, LU.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: aU("frontlineHud:objective", {
                    point: UU,
                    friendly: dU,
                    enemy: HU
                  })
                }), (0, LU.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: aU(eU[EU])
                })]
              }), (0, LU.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(cU).padStart(3, "0"), (0, LU.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, LU.jsx)(oU, {
              segments: 24,
              lit: sU
            })]
          })
        }
        if ("alert" === pU[0]) {
          const [, UU, EU, cU] = pU;
          return (0, LU.jsxs)("div", {
            className: RU()("FrontlinePlate", "FrontlineAlert", `Tone-${cU}`),
            children: [(0, LU.jsx)(wU, {}), (0, LU.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: aU(QU[UU])
            }), (0, LU.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: EU
            })]
          })
        }
        return null
      })),
      yU = (0, cU.memo)((function(UU) {
        let {
          view: pU
        } = UU;
        const {
          t: aU
        } = (0, IU.J)(), EU = (0, cU.useRef)(null), XU = mU(EU, "scoreboard" === pU.wire[0]);
        if ("scoreboard" !== pU.wire[0]) return null;
        const [, dU, HU, sU, hU, , DU] = pU.wire, vU = "Red" === dU ? "Blue" : "Red";
        return (0, LU.jsxs)("div", {
          className: RU()("FrontlineScoreboardContainer", {
            Below: XU
          }),
          children: [(0, LU.jsxs)("div", {
            ref: EU,
            className: "FrontlineScoreboard",
            children: [(0, LU.jsx)(wU, {}), (0, LU.jsx)(kU, {
              team: dU,
              tickets: HU,
              goal: hU,
              side: "Friendly"
            }), (0, LU.jsx)("div", {
              className: "FrontlinePoints",
              children: DU.map((UU => (0, LU.jsx)(SU, {
                className: "FrontlinePoint",
                point: UU
              }, UU[0])))
            }), (0, LU.jsx)(kU, {
              team: vU,
              tickets: sU,
              goal: hU,
              side: "Enemy"
            })]
          }), (0, LU.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, LU.jsx)(gU, {
              endsAt: pU.endsAt
            }), (0, LU.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: aU("frontlineHud:ticketGoal", {
                goal: hU
              })
            })]
          })]
        })
      }));

    function kU(UU) {
      let {
        team: pU,
        tickets: aU,
        goal: EU,
        side: cU
      } = UU;
      const {
        t: XU
      } = (0, IU.J)(), dU = String(aU).padStart(3, "0"), HU = dU.search(/[1-9]/), sU = -1 === HU ? dU : dU.slice(0, HU), hU = Math.min(20, Math.floor(aU / EU * 20));
      return (0, LU.jsxs)("div", {
        className: RU()("FrontlineTeamScore", cU, `Team-${pU}`),
        children: [(0, LU.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, LU.jsx)("span", {
            className: "Lead",
            children: sU
          }), -1 !== HU && dU.slice(HU)]
        }), (0, LU.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, LU.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: XU(GU[pU])
          }), (0, LU.jsx)(oU, {
            segments: 20,
            lit: hU
          })]
        })]
      })
    }

    function oU(UU) {
      let {
        segments: pU,
        lit: aU
      } = UU;
      return (0, LU.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: pU
        }, ((UU, pU) => (0, LU.jsx)("i", {
          className: RU()({
            Lit: pU < aU
          })
        }, pU)))
      })
    }

    function gU(UU) {
      let {
        endsAt: pU
      } = UU;
      const aU = (0, xU.g)(pU);
      return (0, LU.jsx)("div", {
        className: RU()("FrontlineClock", {
          Urgent: aU <= 60
        }),
        children: (0, xU.c)(aU)
      })
    }

    function mU(UU, pU) {
      const [aU, EU] = (0, cU.useState)(!1);
      return (0, cU.useLayoutEffect)((() => {
        const pU = UU.current;
        if (!pU) return;
        const aU = document.querySelector(PU.s),
          cU = document.querySelector(`.${PU.t}`),
          XU = () => {
            var UU;
            const XU = pU.querySelector(".FrontlineTeamTrack"),
              dU = (0, hU.getRemInPx)(),
              HU = pU.getBoundingClientRect().width - 2 * (null !== (UU = null === XU || void 0 === XU ? void 0 : XU.getBoundingClientRect().width) && void 0 !== UU ? UU : 0),
              sU = window.innerWidth / 2,
              DU = aU ? aU.getBoundingClientRect().right : 0,
              vU = cU ? cU.getBoundingClientRect().left : window.innerWidth,
              AU = Math.min(sU - DU, vU - sU) - PU.n - HU / 2,
              nU = AU < 6 * dU,
              MU = nU ? (window.innerWidth - HU) / 2 - PU.n : AU;
            pU.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(MU,14*dU)))}px`), EU(nU)
          };
        XU();
        const dU = new ResizeObserver(XU);
        for (const UU of [pU, aU, cU]) UU && dU.observe(UU);
        const HU = (0, jU.k)(XU);
        return () => {
          dU.disconnect(), HU()
        }
      }), [UU, pU]), aU
    }

    function wU() {
      return (0, LU.jsxs)(LU.Fragment, {
        children: [(0, LU.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, LU.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var OU = aU(67058);
    class Up {
      constructor(UU) {
        this.hud = UU, this.points = new OU.e({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(UU, pU) {
        this.points.setRender(UU);
        const aU = this.hud.getScoreboard().wire;
        if ("scoreboard" === aU[0] && this.points.hasMarkers())
          for (const [EU, , , , , , cU] of aU[6]) cU && this.points.update(EU, cU[0], cU[1] + 2.5, cU[2], pU)
      }
    }
    var pp = aU(10339),
      ap = aU(1882);
    const Ep = "frontlineRoundEndChanged";
    class cp {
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
      bA(UU) {
        const pU = "roundEnd" === UU[0] ? performance.now() + UU[5] : 0;
        this.view = {
          wire: UU,
          key: this.view.key + 1,
          endsAt: pU
        }, DU.n.Ov(Ep, this.view, !0)
      }
    }
    var Xp = aU(4916);
    const dp = (0, cU.lazy)((() => (0, ap.c)(Promise.all([aU.e(330), aU.e(296)]).then((() => aU(69404))), (UU => UU.FrontlineMvpLineup)))),
      Hp = [4800, 4e3, 3200],
      sp = [1, 0, 2],
      hp = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Dp = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function vp(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, ZU.e)(Ep, pU.getView()),
        EU = (0, xU.d)(aU.endsAt);
      return "roundEnd" !== aU.wire[0] || 1e3 * EU < -2e3 ? null : (0, LU.jsx)(Ap, {
        wire: aU.wire,
        secondsLeft: Math.max(0, Math.ceil(EU))
      }, aU.key)
    }
    const Ap = (0, cU.memo)((function(UU) {
      let {
        wire: pU,
        secondsLeft: aU
      } = UU;
      const {
        t: XU
      } = (0, IU.J)();
      (0, cU.useEffect)((() => (0, Xp.e)()), []);
      const [, dU, HU, sU, hU, , DU, vU] = pU, AU = (0, cU.useMemo)((() => sp.filter((UU => UU < vU.length))), [vU]), nU = (0, cU.useMemo)((() => AU.map((UU => {
        const [, , , , , pU, aU] = vU[UU];
        return {
          cosmetics: EU.map(((UU, aU) => [UU, pU[aU]])),
          size: 0 === UU ? 1.15 : .85,
          heldGun: {
            name: aU,
            aimed: 0 === UU
          },
          showAfterMs: Hp[UU]
        }
      }))), [vU, AU]);
      return (0, LU.jsxs)("div", {
        className: RU()("FrontlineRoundEnd", `Result-${dU}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, LU.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, LU.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, LU.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, LU.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, LU.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (MU = XU(hp[dU]), /\p{Script=Arabic}/u.test(MU) ? [MU] : (0, pp.c)(MU)).map(((UU, pU) => (0, LU.jsx)("span", {
              style: {
                "--letter": pU
              },
              children: UU
            }, pU)))]
          }), (0, LU.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [HU && "victory" === dU && (0, LU.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: XU("frontlineRoundEnd:comeback")
            }), (0, LU.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, LU.jsx)("b", {
                className: "Friendly",
                children: sU
              }), " \u2013 ", (0, LU.jsx)("b", {
                className: "Enemy",
                children: hU
              })]
            })]
          })]
        }), AU.length > 0 && (0, LU.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": AU.length
          },
          children: [(0, LU.jsx)(cU.Suspense, {
            fallback: null,
            children: (0, LU.jsx)(dp, {
              className: "FrontlineRoundEndLineup",
              players: nU
            })
          }), AU.map((UU => (0, LU.jsx)(np, {
            mvp: vU[UU],
            place: UU
          }, UU)))]
        }), (0, LU.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: XU("frontlineRoundEnd:nextFront", {
            map: DU,
            seconds: String(aU)
          })
        })]
      });
      var MU
    }));

    function np(UU) {
      let {
        mvp: pU,
        place: aU
      } = UU;
      const {
        t: EU
      } = (0, IU.J)(), [cU, XU, dU, HU, sU] = pU, [hU, DU] = EU(Mp(dU, HU), {
        name: "\0",
        count: HU.toLocaleString()
      }).split("\0");
      return (0, LU.jsxs)("div", {
        className: RU()("FrontlineMvpCard", `Place-${aU+1}`, `Team-${XU}`),
        style: {
          "--revealMs": `${Hp[aU]}ms`
        },
        children: [(0, LU.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, LU.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, LU.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: EU(Dp[aU])
        }), (0, LU.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [hU, (0, LU.jsx)("span", {
            className: "FrontlineMvpName",
            children: cU
          }), DU]
        }), (0, LU.jsx)("div", {
          className: "FrontlineMvpKit",
          children: sU
        })]
      })
    }

    function Mp(UU, pU) {
      return 1 === pU && "damage" !== UU ? `frontlineRoundEnd:${UU}One` : `frontlineRoundEnd:${UU}`
    }
    const Kp = function(UU, pU, aU, EU) {
      let {
        localPlayerId: HU
      } = EU;
      const sU = new NU,
        hU = new cp;
      let DU = null,
        vU = null,
        AU = null,
        nU = null,
        MU = null,
        KU = [!1, !1];
      const VU = () => {
        var UU, pU;
        const [aU, EU] = KU;
        null === (UU = vU) || void 0 === UU || UU.mq(!aU), null === (pU = AU) || void 0 === pU || pU.mq(!EU)
      };
      return {
        onCreate: UU => {
          DU = UU, vU = new qU(UU, HU), AU = new dU.d(UU, HU), nU = new Up(sU), VU(), MU = (0, XU.R)((0, cU.createElement)(cU.Fragment, null, (0, cU.createElement)(tU, {
            hud: sU,
            crosshair: vU,
            damage: AU,
            markers: nU
          }), (0, cU.createElement)(vp, {
            controller: hU
          })))
        },
        onClose: () => {
          var UU, pU, aU, EU;
          null === (UU = MU) || void 0 === UU || UU(), null === (pU = vU) || void 0 === pU || pU.dispose(), vU = null, null === (aU = AU) || void 0 === aU || aU.dispose(), AU = null, null === (EU = nU) || void 0 === EU || EU.points.dispose(), nU = null, DU = null
        },
        onAfterRender: (UU, pU) => {
          var aU, EU, cU, XU, dU;
          null === (aU = vU) || void 0 === aU || aU.frame(UU, pU.tanHalfFovY), null === (EU = AU) || void 0 === EU || EU.frame(pU.cameraHeading), null === (cU = nU) || void 0 === cU || cU.frame(pU, null !== (XU = null === (dU = DU) || void 0 === dU ? void 0 : dU.getPositionView(HU)) && void 0 !== XU ? XU : null)
        },
        onReceivedMessageFromServer: (UU, pU) => {
          "frontlineHud" === UU ? sU.bA(pU) : "frontlineScoreboard" === UU ? sU.receiveScoreboard(pU) : "frontlineRoundEnd" === UU ? hU.bA(pU) : "frontlinePrefs" === UU && (KU = pU, VU())
        }
      }
    }
  },
  67055: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU
    });
    var EU = aU(76),
      cU = aU(1455);
    const XU = (0, EU.memo)((function(UU) {
      let {
        controller: pU
      } = UU;
      return (0, cU.jsxs)("div", {
        className: "DamageFeedback",
        ref: pU.bindElement,
        children: [(0, cU.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, cU.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, cU.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  67047: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => hU
    });
    var EU = aU(5105),
      cU = aU(31);
    const XU = "DamageFeedbackArcsShown",
      dU = "DamageFeedbackLowShown",
      HU = .45,
      sU = .2;
    class hU {
      constructor(UU, pU) {
        let {
          arcs: aU = !0,
          edgeGlow: EU = !0,
          lowHealthShade: XU = !0,
          enabled: dU = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = UU, this.localPlayerId = pU, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.CU = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = UU => {
          var pU, aU;
          this.clearHits(), this.root = UU, this.lowLayer = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackLow")) && void 0 !== pU ? pU : null, this.arcLayer = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackArcs")) && void 0 !== aU ? aU : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: aU,
          edgeGlow: EU,
          lowHealthShade: XU
        }, this.enabled = dU, this.token = cU.n.subscribe("damagedByOtherPlayer", (UU => {
          let {
            direction: pU,
            VU: aU
          } = UU;
          this.onHurt(pU, aU)
        })), this.syncHealth(), this.showBodyClasses()
      }
      mq(UU) {
        UU !== this.enabled && (this.enabled = UU, this.showBodyClasses(), UU || this.clearHits(), this.showRoot())
      }
      frame(UU) {
        this.syncHealth(), this.cameraHeading = UU;
        for (const pU of this.arcs) this.drawArcAngle(pU)
      }
      dispose() {
        cU.n.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(XU, dU)
      }
      showBodyClasses() {
        document.body.classList.toggle(XU, this.enabled && this.parts.arcs), document.body.classList.toggle(dU, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var UU;
        const pU = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          aU = null !== (UU = null === pU || void 0 === pU ? void 0 : pU.watchingId) && void 0 !== UU ? UU : null;
        aU !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = aU);
        const cU = (0, EU.e)(pU, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          XU = (0, EU.e)(pU, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          dU = (0, EU.e)(pU, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(cU, this.readHealth) && Object.is(XU, this.readShield) && Object.is(dU, this.readMaxHealth)) return;
        if (this.readHealth = cU, this.readShield = XU, this.readMaxHealth = dU, null === cU || void 0 === cU || !dU) return this.lastHealthPool = null, this.maxHealth = null, this.CU = 1, this.dead = !1, void this.drawLow();
        const HU = cU + (null !== XU && void 0 !== XU ? XU : 0);
        if (null !== this.lastHealthPool && HU < this.lastHealthPool) {
          const UU = performance.now(),
            pU = (this.lastHealthPool - HU) / dU;
          this.lastDrop = UU - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + pU,
            at: this.lastDrop.at
          } : {
            frac: pU,
            at: UU
          }
        }
        this.dead = cU <= 0, this.dead && this.clearHits(), this.lastHealthPool = HU, this.maxHealth = dU, this.CU = cU > 0 ? cU / dU : 1, this.drawLow()
      }
      onHurt(UU, pU) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const aU = Math.min(1, this.takeDamageFrac(pU) / .3);
        null !== UU && this.parts.arcs && this.showArc(UU, aU), this.parts.edgeGlow && this.flashEdge(null === UU ? null : UU - this.cameraHeading, .4 + .6 * aU)
      }
      takeDamageFrac(UU) {
        if (void 0 !== UU && this.maxHealth) return UU / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: pU
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, pU
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const UU = AU((HU - this.CU) / .25),
          pU = AU((sU - this.CU) / .15000000000000002),
          aU = this.CU < HU;
        this.lowLayer.classList.toggle("Active", aU), this.lowLayer.classList.toggle("Critical", this.CU < sU), this.lowLayer.style.opacity = String(aU ? .55 + .3 * UU + .15 * pU : 0)
      }
      showArc(UU, pU) {
        var aU, EU;
        if (!this.arcLayer) return;
        let cU = this.arcs.find((pU => vU(pU.direction, UU) < .6));
        if (!cU) {
          const pU = document.createElement("div");
          pU.className = "DamageFeedbackArc", pU.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(pU), cU = {
            element: pU,
            direction: UU,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(cU)
        }
        cU.direction = UU, this.drawArcAngle(cU);
        const XU = cU.fade ? Number(getComputedStyle(cU.element).opacity) : 0;
        null === (aU = cU.fade) || void 0 === aU || aU.cancel(), null === (EU = cU.pop) || void 0 === EU || EU.cancel(), cU.element.style.opacity = "1";
        const dU = cU.element.animate([{
          opacity: XU
        }, {
          opacity: 1
        }], 144);
        cU.fade = dU, cU.pop = cU.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * pU
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const HU = cU;
        dU.onfinish = () => {
          if (HU.fade !== dU) return;
          const UU = HU.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          UU.startTime = dU.startTime, HU.fade = UU, UU.onfinish = () => {
            HU.fade === UU && (HU.element.remove(), nU(this.arcs, HU))
          }
        }
      }
      drawArcAngle(UU) {
        const pU = UU.direction - this.cameraHeading;
        (null === UU.drawnAngle || Math.abs(pU - UU.drawnAngle) > .005) && (UU.drawnAngle = pU, UU.element.style.rotate = `${pU}rad`)
      }
      flashEdge(UU, pU) {
        var aU, EU, cU;
        if (!this.root) return;
        let XU = this.flashes.find((pU => null === pU.angle || null === UU ? pU.angle === UU : vU(pU.angle, UU) < .5));
        if (!XU) {
          const pU = document.createElement("div");
          pU.className = "DamageFeedbackFlash";
          const aU = pU.appendChild(document.createElement("div"));
          aU.className = "DamageFeedbackFlashGlow", this.root.insertBefore(pU, this.arcLayer), XU = {
            element: pU,
            glow: aU,
            angle: UU,
            level: 0,
            animation: null
          }, this.flashes.push(XU)
        }
        const dU = null === (aU = XU.animation) || void 0 === aU || null === (EU = aU.effect) || void 0 === EU ? void 0 : EU.getComputedTiming().progress,
          HU = null === dU || void 0 === dU ? 0 : XU.level * (1 - dU);
        XU.level = Math.min(1, Math.max(pU, HU + .6 * pU)), XU.angle = UU;
        const {
          x: sU,
          y: hU,
          rx: AU,
          ry: MU
        } = DU(UU, XU.level), {
          style: KU
        } = XU.glow;
        XU.glow.classList.toggle("Everywhere", null === UU), KU.setProperty("--glowX", `${sU}px`), KU.setProperty("--glowY", `${hU}px`), KU.setProperty("--glowRx", `${AU}px`), KU.setProperty("--glowRy", `${MU}px`), XU.element.style.transformOrigin = `${sU}px ${hU}px`, null === (cU = XU.animation) || void 0 === cU || cU.cancel();
        const VU = XU.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: XU.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * XU.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * XU.level
        });
        XU.animation = VU;
        const bU = XU;
        VU.onfinish = () => {
          bU.animation === VU && (bU.element.remove(), nU(this.flashes, bU))
        }
      }
      clearHits() {
        for (const EU of this.arcs) {
          var UU, pU;
          null === (UU = EU.fade) || void 0 === UU || UU.cancel(), EU.fade = null, null === (pU = EU.pop) || void 0 === pU || pU.cancel(), EU.element.remove()
        }
        this.arcs.length = 0;
        for (const EU of this.flashes) {
          var aU;
          null === (aU = EU.animation) || void 0 === aU || aU.cancel(), EU.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function DU(UU, pU) {
      const aU = window.innerWidth,
        EU = window.innerHeight;
      if (null === UU) return {
        x: aU / 2,
        y: EU / 2,
        rx: 0,
        ry: 0
      };
      const cU = Math.sin(UU),
        XU = -Math.cos(UU),
        dU = aU / 2 / Math.max(1e-6, Math.abs(cU)),
        HU = EU / 2 / Math.max(1e-6, Math.abs(XU)),
        sU = Math.min(dU, HU),
        hU = EU / 100 * (.85 + .25 * pU),
        DU = dU <= HU;
      return {
        x: Math.round(aU / 2 + cU * sU),
        y: Math.round(EU / 2 + XU * sU),
        rx: Math.round((DU ? 30 : 74) * hU),
        ry: Math.round((DU ? 58 : 26) * hU)
      }
    }

    function vU(UU, pU) {
      return Math.abs(Math.atan2(Math.sin(UU - pU), Math.cos(UU - pU)))
    }

    function AU(UU) {
      return Math.max(0, Math.min(1, UU))
    }

    function nU(UU, pU) {
      const aU = UU.indexOf(pU); - 1 !== aU && UU.splice(aU, 1)
    }
  },
  10339: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU
    });
    const EU = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function cU(UU) {
      return null === EU ? Array.from(UU) : Array.from(EU.segment(UU), (UU => {
        let {
          segment: pU
        } = UU;
        return pU
      }))
    }
  },
  66812: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      f: () => XU
    });
    const EU = new WeakMap;

    function cU(UU) {
      let pU = EU.get(UU);
      return pU || (pU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, EU.set(UU, pU)), pU
    }

    function XU(UU, pU) {
      const aU = cU(UU);
      aU.hidden !== pU && (aU.hidden = pU, UU.hidden = pU)
    }

    function dU(UU, pU, aU) {
      const EU = cU(UU);
      EU.x === pU && EU.y === aU || (EU.x = pU, EU.y = aU, UU.style.translate = `${pU}vw ${aU}vh`)
    }
  },
  10776: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = {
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
for (const UU in modules) Object.freeze(modules[UU]);