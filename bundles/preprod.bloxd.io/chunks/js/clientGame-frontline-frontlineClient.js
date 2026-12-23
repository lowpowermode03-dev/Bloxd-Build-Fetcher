export const id = 20;
export const ids = [20];
export const modules = {
  42367: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => eV,
      f: () => YV,
      i: () => LV,
      m: () => oV,
      o: () => MV,
      q: () => wV,
      t: () => gV
    });
    var kV = FV(39246),
      iV = FV(4327),
      lV = FV(4334),
      fV = FV(12809),
      KV = FV(1966),
      yV = FV(6679),
      IV = FV(76),
      dV = FV(89),
      XV = FV(1444);

    function MV() {
      var VV;
      return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
        children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function LV(VV) {
      var GV;
      let {
        show: FV
      } = VV;
      (0, KV.f)(iV.d, (0, iV.A)());
      const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
      return (0, IV.useEffect)((() => {
        var VV;
        FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
      }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
        showing: FV,
        globallyUniqueKey: "clientGameMenu",
        children: null === yV || void 0 === yV ? void 0 : yV.content
      })
    }
    const jV = new Map;

    function RV(VV) {
      let GV = jV.get(VV);
      return GV || (GV = new yV.b, jV.set(VV, GV)), GV
    }

    function eV(VV) {
      let {
        placement: GV = "bottom"
      } = VV;
      const FV = (0, IV.useRef)(null);
      return (0, IV.useLayoutEffect)((() => RV(GV).claim(FV.current)), [GV]), (0, XV.jsx)("div", {
        ref: FV,
        id: `clientGameHud-${GV}`,
        style: {
          display: "contents"
        }
      })
    }

    function gV(VV) {
      return (0, yV.f)(RV(VV))
    }

    function YV(VV) {
      let {
        children: GV,
        placement: FV = "bottom"
      } = VV;
      const kV = gV(FV);
      return kV ? (0, dV.createPortal)(GV, kV) : null
    }
    const wV = new yV.b;

    function oV() {
      const VV = (0, yV.f)(wV);
      return (0, XV.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === VV ? void 0 : {
          "--top-hud-floor": `${VV}px`
        },
        children: (0, XV.jsx)(eV, {
          placement: "topCentre"
        })
      })
    }
  },
  39246: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV
    });
    var kV = FV(7025),
      iV = FV(7008);

    function lV(VV) {
      let {
        children: GV,
        showing: FV,
        globallyUniqueKey: lV,
        alwaysMountChildren: fV = !1,
        doGameplayStartStopOnShow: KV = !0,
        keepsMovement: yV = !1
      } = VV;
      return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
    }
  },
  42374: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      f: () => iV,
      j: () => lV
    });
    var kV = FV(76);

    function iV(VV) {
      return KV(VV, yV)
    }

    function lV(VV) {
      return KV(VV, IV)
    }

    function fV(VV) {
      return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
    }

    function KV(VV, GV) {
      const [, FV] = (0, kV.useState)(null);
      return (0, kV.useEffect)((() => {
        if (0 === VV) return;
        const kV = window.setInterval((() => {
          const kV = GV(VV);
          FV((GV => (null === GV || void 0 === GV ? void 0 : GV.endsAt) === VV && GV.value === kV ? GV : {
            endsAt: VV,
            value: kV
          }))
        }), 250);
        return () => {
          window.clearInterval(kV)
        }
      }), [VV, GV]), GV(VV)
    }

    function yV(VV) {
      return (VV - performance.now()) / 1e3
    }

    function IV(VV) {
      return Math.max(0, Math.ceil(yV(VV)))
    }
  },
  42394: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    const kV = [{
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

    function iV(VV, GV, FV) {
      const iV = Math.abs(VV - GV),
        lV = Date.now() - FV;
      for (const fV of kV)
        if (VV < fV.maxDist) return iV >= fV.hardUpdateDist || lV > fV.timeBetweenSoftChecks && iV >= fV.softUpdateDist;
      return !1
    }
  },
  12809: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      h: () => iV
    });
    let kV = null;
    const iV = function(VV) {
        const GV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kV = GV, () => {
          kV === GV && (kV = null)
        }
      },
      lV = () => {
        var VV;
        return null !== (VV = kV) && void 0 !== VV && VV.canCycle() ? kV.cycle : null
      }
  },
  65628: (VV, GV, FV) => {
    function kV(VV, GV, FV) {
      var kV;
      const {
        width: iV,
        height: lV
      } = FV, fV = null !== (kV = VV.text) && void 0 !== kV ? kV : VV, KV = (fV.x / 100 - .5) * iV, yV = (fV.y / 100 - .5) * lV, IV = iV / 2 - GV.x;
      if (null !== VV.text && Math.abs(KV) <= IV && yV >= GV.top - lV / 2 && yV <= lV / 2 - GV.bottom) return {
        x: fV.x,
        y: fV.y
      };
      const dV = Math.min(0 === KV ? 1 / 0 : IV / Math.abs(KV), yV > 0 ? (lV / 2 - GV.bottom) / yV : yV < 0 ? (GV.top - lV / 2) / yV : 1 / 0);
      return !Number.isFinite(dV) || dV < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + KV * dV / iV * 100,
        y: 50 + yV * dV / lV * 100
      }
    }
    FV.d(GV, {
      c: () => kV
    })
  },
  65278: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    const kV = 1e3;

    function iV(VV, GV) {
      const FV = performance.now() + VV;
      return 0 !== GV && Math.abs(FV - GV) < kV ? GV : FV
    }
  },
  65625: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV
    });
    var kV = FV(42394),
      iV = FV(1565),
      lV = FV(1623),
      fV = FV(65374),
      KV = FV(65628);
    class yV {
      constructor(VV, GV) {
        var FV;
        this.classes = VV, this.distanceKey = GV, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.jj = !1, this.vY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.vY), null === (FV = window.visualViewport) || void 0 === FV || FV.addEventListener("resize", this.vY)
      }
      bindMarker(VV) {
        const GV = this.refs.get(VV);
        if (GV) return GV;
        const FV = GV => {
          var kV;
          null === (kV = this.markers.get(VV)) || void 0 === kV || kV.stopObserving(), this.markers.delete(VV), GV && !this.jj ? (this.markers.set(VV, this.mount(GV)), this.refs.set(VV, FV)) : this.refs.delete(VV)
        };
        return this.refs.set(VV, FV), FV
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(VV) {
        this.render = VV
      }
      update(VV, GV, FV, kV, iV) {
        const lV = this.markers.get(VV);
        lV && (lV.target ??= [0, 0, 0], lV.target[0] = GV, lV.target[1] = FV, lV.target[2] = kV, this.place(lV), this.Gf(lV, iV && Math.hypot(GV - iV[0], FV - iV[1], kV - iV[2])))
      }
      toggleClass(VV, GV, FV) {
        var kV;
        null === (kV = this.markers.get(VV)) || void 0 === kV || kV.root.classList.toggle(GV, FV)
      }
      dispose() {
        var VV;
        this.jj = !0, window.removeEventListener("resize", this.vY), null === (VV = window.visualViewport) || void 0 === VV || VV.removeEventListener("resize", this.vY);
        for (const GV of this.markers.values()) GV.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(VV) {
        const {
          render: GV,
          viewport: FV
        } = this;
        if (!GV || !VV.target) return;
        const kV = (50 - GV.screenBandPct.y) / 100 * FV.height,
          iV = {
            x: VV.halfSize.width + 8,
            top: VV.halfSize.height + 8,
            bottom: VV.halfSize.height + VV.labelsBelow + kV
          },
          lV = GV.projectWorldPosToViewport(VV.target),
          yV = null !== lV && void 0 !== lV ? lV : GV.projectWorldPosToScreenPos(VV.target),
          IV = (0, KV.c)({
            x: yV.x,
            y: yV.y,
            text: lV
          }, iV, FV);
        (0, fV.e)(VV.root, Math.round(100 * IV.x) / 100, Math.round(100 * IV.y) / 100)
      }
      Gf(VV, GV) {
        if (null === GV) return void(null !== VV.metres && (VV.metres = null, VV.distance.textContent = ""));
        const FV = Date.now();
        (null === VV.metres || (0, kV.d)(GV, VV.metres, VV.metresShownAt)) && (VV.metres = Math.round(GV), VV.metresShownAt = FV, VV.distance.textContent = (0, iV.A)(lV.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(VV.metres)
        }))
      }
      mount(VV) {
        const GV = {
            root: VV,
            distance: VV.querySelector(`.${this.classes.distance}`),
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
          FV = VV.querySelector(`.${this.classes.labels}`),
          kV = new ResizeObserver((() => {
            GV.halfSize = {
              width: Math.max(VV.offsetWidth, FV.offsetWidth) / 2,
              height: VV.offsetHeight / 2
            }, GV.labelsBelow = FV.offsetTop + FV.offsetHeight - VV.offsetHeight, this.place(GV)
          }));
        return kV.observe(VV, {
          box: "border-box"
        }), kV.observe(FV, {
          box: "border-box"
        }), GV.stopObserving = () => {
          kV.disconnect()
        }, GV
      }
    }
  },
  65606: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => IG
    });
    const kV = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var iV = FV(76),
      lV = FV(4327),
      fV = FV(65613),
      KV = FV(9791),
      yV = FV(42376),
      IV = FV(2423),
      dV = FV(27);
    const XV = {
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
    const MV = 32;

    function LV(VV, GV, FV, kV) {
      return {
        tag: "line",
        attrs: {
          x1: VV,
          y1: GV,
          x2: FV,
          y2: kV,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function jV(VV) {
      return {
        tag: "circle",
        attrs: {
          cx: MV,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV,
          r: VV,
          class: "Fill"
        }
      }
    }

    function RV(VV, GV) {
      return {
        tag: "path",
        attrs: {
          d: VV,
          "stroke-width": GV
        }
      }
    }

    function eV(VV, GV, FV) {
      return {
        tag: "circle",
        attrs: {
          cx: MV,
          cy: MV,
          r: VV,
          "stroke-width": GV,
          class: FV
        }
      }
    }

    function gV(VV, GV, FV) {
      return {
        tag: "text",
        attrs: {
          x: VV,
          y: GV,
          class: "Fill Label"
        },
        text: FV
      }
    }
    const YV = {
      pistol: VV => [LV(MV, MV - VV - 5, MV, MV - VV), LV(MV - VV - 5, MV, MV - VV, MV), LV(MV + VV, MV, MV + VV + 5, MV), jV(1.4)],
      rifle: VV => [LV(MV, MV - VV - 8, MV, MV - VV), LV(MV, MV + VV, MV, MV + VV + 8), LV(MV - VV - 8, MV, MV - VV, MV), LV(MV + VV, MV, MV + VV + 8, MV), jV(1)],
      smg: VV => {
        const GV = Math.PI / 2,
          FV = [];
        for (let fV = 0; fV < 4; fV++) FV.push((iV = fV * GV + .35, lV = (fV + 1) * GV - .35, RV(`M${MV+(kV=6+VV)*Math.cos(iV)} ${MV+kV*Math.sin(iV)} A${kV} ${kV} 0 0 1 ${MV+kV*Math.cos(lV)} ${MV+kV*Math.sin(lV)}`, 2)));
        var kV, iV, lV;
        return [...FV, jV(1.4)]
      },
      shotgun: VV => [eV(VV, 3, "Ring Outline"), eV(VV, 1.5, "Ring")],
      marksman: VV => [RV(`M${26-VV/2} ${39+VV/2} L32 33 L${38+VV/2} ${39+VV/2}`, 2), LV(14 - VV, MV, 24 - VV, MV, 1.5), LV(40 + VV, MV, 50 + VV, MV, 1.5), LV(14 - VV, 30, 14 - VV, 34, 1.5), LV(50 + VV, 30, 50 + VV, 34, 1.5)],
      machineGun: VV => {
        const GV = 10 + VV,
          FV = [];
        for (const [kV, iV] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) FV.push(RV(`M${MV+kV*GV} ${MV+iV*(GV-5)} L${MV+kV*GV} ${MV+iV*GV} L${MV+kV*(GV-5)} ${MV+iV*GV}`, 2));
        return [...FV, LV(MV, 28, MV, 36, 1.5), LV(28, MV, 36, MV, 1.5)]
      },
      launcher: () => [LV(14, 30, 50, 30, 1.5), LV(MV, 24, MV, 52, 1.5), LV(28, 38, 36, 38, 1.5), LV(29, 44, 35, 44, 1.5), LV(30, 50, 34, 50, 1.5), gV(38, 40, "100"), gV(37, 46, "200"), jV(1.4, 30)],
      melee: () => [RV("M32 26 L38 32 L32 38 L26 32 Z", 1.5), jV(1.2)],
      throwable: () => [jV(1.6)]
    };

    function wV(VV) {
      let {
        tag: GV,
        attrs: FV,
        text: kV
      } = VV, iV = `<${GV}`;
      for (const [lV, fV] of Object.entries(FV)) iV += ` ${lV}="${fV}"`;
      return void 0 === kV ? `${iV}/>` : `${iV}>${kV}</${GV}>`
    }
    class oV {
      constructor(VV, GV) {
        this.api = VV, this.localPlayerId = GV, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = VV => {
          this.element = VV, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, VV && !this.enabled && (VV.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, IV.getRemInPx)()))
        }, this.tokens = [dV.i.subscribe("aimingOverlay", (VV => {
          this.sniperOverlay = "sniper" === VV
        })), dV.i.subscribe("mouseState", (VV => {
          let {
            isDown: GV
          } = VV;
          this.mouseDown = GV
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      Um(VV) {
        VV !== this.enabled && (this.enabled = VV, this.drawnVisible = null, VV || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(VV, GV) {
        var FV, kV;
        if (!this.enabled) return;
        const {
          api: iV
        } = this, lV = iV.isAlive(this.localPlayerId) && null !== (FV = null === (kV = iV.uE(this.localPlayerId)) || void 0 === kV ? void 0 : kV.name) && void 0 !== FV ? FV : null, fV = (KV = lV) && XV[KV] || null;
        var KV;
        if (this.setOwnsCrosshair(null !== fV), !this.element) return;
        const yV = iV.getHeldGunInaccuracy(),
          IV = null !== yV,
          dV = null !== fV && !this.sniperOverlay && iV.isCrosshairShown();
        if (dV !== this.drawnVisible && (this.drawnVisible = dV, this.element.style.display = dV ? "block" : "none"), !dV) return;
        const MV = IV ? function(VV) {
            return "launcher" === VV || "melee" === VV || "throwable" === VV ? "none" : "shotgun" === VV ? "cone" : "offset"
          }(fV) : "none",
          LV = null !== yV && void 0 !== yV ? yV : 0;
        "cone" === MV ? this.drawCone(fV, this.coneRadiusVh(LV, GV) * this.gapPerVh, VV) : (this.coneDrawn = !1, this.draw(fV, "none" === MV ? 2 : this.offsetGap(LV)));
        const jV = !IV && this.mouseDown;
        jV !== this.drawnPressed && (this.drawnPressed = jV, this.element.classList.toggle("Pressed", jV))
      }
      dispose() {
        for (const VV of this.tokens) dV.i.unsubscribe(VV);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(VV, GV) {
        var FV, kV;
        VV !== this.drawnFamily ? (this.drawnFamily = VV, this.drawnGap = GV, this.element.innerHTML = function(VV, GV) {
          return `<svg viewBox="0 0 64 64">${YV[VV](GV).map(wV).join("")}</svg>`
        }(VV, GV), this.shapes = Array.from(null !== (FV = null === (kV = this.element.firstElementChild) || void 0 === kV ? void 0 : kV.children) && void 0 !== FV ? FV : [])) : GV !== this.drawnGap && (this.drawnGap = GV, function(VV, GV, FV) {
          const kV = YV[GV](FV);
          for (let iV = 0; iV < kV.length; iV++)
            for (const [GV, FV] of Object.entries(kV[iV].attrs)) {
              const kV = String(FV);
              VV[iV].getAttribute(GV) !== kV && VV[iV].setAttribute(GV, kV)
            }
        }(this.shapes, VV, GV))
      }
      drawCone(VV, GV, FV) {
        VV === this.drawnFamily && this.coneDrawn ? this.shownRadius += (GV - this.shownRadius) * (1 - Math.exp(-FV / 80)) : this.shownRadius = GV, this.coneDrawn = !0, this.draw(VV, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(VV, GV) {
        if (!(GV > 0)) return 1;
        const FV = VV * KV.e / 2;
        return Math.max(50 * Math.tan(FV) / GV, 1)
      }
      offsetGap(VV) {
        const GV = 2 + ((0, yV.f)(VV) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * GV) / 2)
      }
      setOwnsCrosshair(VV) {
        VV !== this.ownsCrosshair && (this.ownsCrosshair = VV, document.body.classList.toggle("FrontlineCustomCrosshair", VV))
      }
    }
    var OV = FV(1414),
      tV = FV.n(OV),
      qV = FV(42367),
      AV = FV(6669),
      TV = FV(1565),
      cV = FV(1966),
      pV = FV(42374),
      aV = FV(65618),
      BV = FV(65278);
    const mV = "frontlineHudChanged",
      DV = "frontlineScoreboardChanged";
    class CV {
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
      WX(VV) {
        this.wire = VV, dV.i.wX(mV, VV, !0)
      }
      receiveScoreboard(VV) {
        const GV = "scoreboard" === VV[0] ? (0, BV.e)(VV[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: VV,
          endsAt: GV
        }, dV.i.wX(DV, this.scoreboard, !0)
      }
    }
    var UV = FV(1444);
    const JV = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function EV(VV) {
      let {
        className: GV,
        point: FV
      } = VV;
      const [kV, iV, lV, fV, KV, yV] = FV;
      return (0, UV.jsxs)("div", {
        className: tV()(GV, `Owner-${iV||"None"}`, `Leader-${fV||"None"}`, {
          Contested: KV,
          Here: yV
        }),
        children: [(0, UV.jsx)("span", {
          className: "FrontlinePointLetter",
          children: kV
        }), (0, UV.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${lV}%`
          }
        })]
      })
    }
    const uV = (0, iV.memo)((function(VV) {
        let {
          points: GV,
          markers: FV
        } = VV;
        const {
          t: kV
        } = (0, TV.D)();
        return GV ? (0, UV.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: GV.map((VV => {
            const [GV, , , , , , , iV] = VV;
            return (0, UV.jsxs)("div", {
              ref: FV.points.bindMarker(GV),
              className: "FrontlinePointMarker",
              children: [(0, UV.jsx)(EV, {
                className: "FrontlinePointMarkerTile",
                point: VV
              }), (0, UV.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [iV && (0, UV.jsx)("span", {
                  className: tV()("FrontlinePointMarkerHomeTurf", `Team-${iV}`),
                  children: kV("frontlineHud:homeTurf", {
                    team: kV(JV[iV])
                  })
                }), (0, UV.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, GV)
          }))
        }) : null
      })),
      rV = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      ZV = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function WV(VV) {
      let {
        hud: GV,
        crosshair: FV,
        damage: kV,
        markers: iV
      } = VV;
      const lV = (0, cV.f)(mV, GV.getWire()),
        fV = (0, cV.f)(DV, GV.getScoreboard());
      return (0, UV.jsxs)(UV.Fragment, {
        children: [(0, UV.jsx)(aV.c, {
          controller: kV
        }), (0, UV.jsx)(uV, {
          points: "scoreboard" === fV.wire[0] ? fV.wire[6] : null,
          markers: iV
        }), (0, UV.jsx)(SV, {
          view: fV
        }), (0, UV.jsx)("div", {
          className: "FrontlineReticle",
          ref: FV.bindElement
        }), (0, UV.jsx)(qV.f, {
          children: (0, UV.jsx)(vV, {
            wire: lV
          })
        })]
      })
    }
    const vV = (0, iV.memo)((function(VV) {
        let {
          wire: GV
        } = VV;
        const {
          t: FV
        } = (0, TV.D)();
        if ("capture" === GV[0]) {
          const [, VV, kV, iV, lV, fV, KV] = GV, yV = Math.round(iV / 100 * 24);
          return (0, UV.jsxs)("div", {
            className: tV()("FrontlinePlate", `Status-${kV}`, `Leader-${lV||"None"}`),
            children: [(0, UV.jsx)(xV, {}), (0, UV.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, UV.jsx)("span", {
                className: "FrontlineObjective",
                children: VV
              }), (0, UV.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, UV.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: FV("frontlineHud:objective", {
                    point: VV,
                    friendly: fV,
                    enemy: KV
                  })
                }), (0, UV.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: FV(rV[kV])
                })]
              }), (0, UV.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(iV).padStart(3, "0"), (0, UV.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, UV.jsx)(HV, {
              segments: 24,
              lit: yV
            })]
          })
        }
        if ("alert" === GV[0]) {
          const [, VV, kV, iV] = GV;
          return (0, UV.jsxs)("div", {
            className: tV()("FrontlinePlate", "FrontlineAlert", `Tone-${iV}`),
            children: [(0, UV.jsx)(xV, {}), (0, UV.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: FV(ZV[VV])
            }), (0, UV.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: kV
            })]
          })
        }
        return null
      })),
      SV = (0, iV.memo)((function(VV) {
        let {
          view: GV
        } = VV;
        const {
          t: FV
        } = (0, TV.D)(), kV = (0, iV.useRef)(null), lV = function(VV, GV) {
          const [FV, kV] = (0, iV.useState)(!1);
          return (0, iV.useLayoutEffect)((() => {
            const GV = VV.current;
            if (!GV) return;
            const FV = document.querySelector(AV.s),
              iV = document.querySelector(`.${AV.w}`),
              lV = () => {
                var VV;
                const lV = GV.querySelector(".FrontlineTeamTrack"),
                  fV = (0, IV.getRemInPx)(),
                  KV = GV.getBoundingClientRect().width - 2 * (null !== (VV = null === lV || void 0 === lV ? void 0 : lV.getBoundingClientRect().width) && void 0 !== VV ? VV : 0),
                  yV = window.innerWidth / 2,
                  dV = FV ? FV.getBoundingClientRect().right : 0,
                  XV = iV ? iV.getBoundingClientRect().left : window.innerWidth,
                  MV = Math.min(yV - dV, XV - yV) - AV.n - KV / 2,
                  LV = MV < 6 * fV,
                  jV = LV ? (window.innerWidth - KV) / 2 - AV.n : MV;
                GV.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(jV,14*fV)))}px`), kV(LV)
              };
            lV();
            const fV = new ResizeObserver(lV);
            for (const VV of [GV, FV, iV]) VV && fV.observe(VV);
            return window.addEventListener("resize", lV), () => {
              fV.disconnect(), window.removeEventListener("resize", lV)
            }
          }), [VV, GV]), FV
        }(kV, "scoreboard" === GV.wire[0]);
        if ("scoreboard" !== GV.wire[0]) return null;
        const [, fV, KV, yV, dV, , XV] = GV.wire, MV = "Red" === fV ? "Blue" : "Red";
        return (0, UV.jsxs)("div", {
          className: tV()("FrontlineScoreboardContainer", {
            Below: lV
          }),
          children: [(0, UV.jsxs)("div", {
            ref: kV,
            className: "FrontlineScoreboard",
            children: [(0, UV.jsx)(xV, {}), (0, UV.jsx)(PV, {
              team: fV,
              tickets: KV,
              goal: dV,
              side: "Friendly"
            }), (0, UV.jsx)("div", {
              className: "FrontlinePoints",
              children: XV.map((VV => (0, UV.jsx)(EV, {
                className: "FrontlinePoint",
                point: VV
              }, VV[0])))
            }), (0, UV.jsx)(PV, {
              team: MV,
              tickets: yV,
              goal: dV,
              side: "Enemy"
            })]
          }), (0, UV.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, UV.jsx)(nV, {
              endsAt: GV.endsAt
            }), (0, UV.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: FV("frontlineHud:ticketGoal", {
                goal: dV
              })
            })]
          })]
        })
      }));

    function PV(VV) {
      let {
        team: GV,
        tickets: FV,
        goal: kV,
        side: iV
      } = VV;
      const {
        t: lV
      } = (0, TV.D)(), fV = String(FV).padStart(3, "0"), KV = fV.search(/[1-9]/), yV = -1 === KV ? fV : fV.slice(0, KV), IV = Math.min(20, Math.floor(FV / kV * 20));
      return (0, UV.jsxs)("div", {
        className: tV()("FrontlineTeamScore", iV, `Team-${GV}`),
        children: [(0, UV.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, UV.jsx)("span", {
            className: "Lead",
            children: yV
          }), -1 !== KV && fV.slice(KV)]
        }), (0, UV.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, UV.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: lV(JV[GV])
          }), (0, UV.jsx)(HV, {
            segments: 20,
            lit: IV
          })]
        })]
      })
    }

    function HV(VV) {
      let {
        segments: GV,
        lit: FV
      } = VV;
      return (0, UV.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: GV
        }, ((VV, GV) => (0, UV.jsx)("i", {
          className: tV()({
            Lit: GV < FV
          })
        }, GV)))
      })
    }

    function nV(VV) {
      let {
        endsAt: GV
      } = VV;
      const FV = (0, pV.j)(GV);
      return (0, UV.jsx)("div", {
        className: tV()("FrontlineClock", {
          Urgent: FV <= 60
        }),
        children: (0, pV.d)(FV)
      })
    }

    function xV() {
      return (0, UV.jsxs)(UV.Fragment, {
        children: [(0, UV.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, UV.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var sV = FV(65625);
    class NV {
      constructor(VV) {
        this.hud = VV, this.points = new sV.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(VV, GV) {
        this.points.setRender(VV);
        const FV = this.hud.getScoreboard().wire;
        if ("scoreboard" === FV[0] && this.points.hasMarkers())
          for (const [kV, , , , , , iV] of FV[6]) iV && this.points.update(kV, iV[0], iV[1] + 2.5, iV[2], GV)
      }
    }
    var zV = FV(9567),
      bV = FV(4589);
    const hV = "frontlineRoundEndChanged";
    class QV {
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
      WX(VV) {
        const GV = "roundEnd" === VV[0] ? performance.now() + VV[5] : 0;
        this.view = {
          wire: VV,
          key: this.view.key + 1,
          endsAt: GV
        }, dV.i.wX(hV, this.view, !0)
      }
    }
    var VG = FV(4037);
    const GG = (0, iV.lazy)((() => (0, bV.c)(Promise.all([FV.e(320), FV.e(289)]).then((() => FV(67917))), (VV => VV.FrontlineMvpLineup)))),
      FG = [4800, 4e3, 3200],
      kG = [1, 0, 2],
      iG = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      lG = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function fG(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, cV.f)(hV, GV.getView()),
        kV = (0, pV.f)(FV.endsAt);
      return "roundEnd" !== FV.wire[0] || 1e3 * kV < -2e3 ? null : (0, UV.jsx)(KG, {
        wire: FV.wire,
        secondsLeft: Math.max(0, Math.ceil(kV))
      }, FV.key)
    }
    const KG = (0, iV.memo)((function(VV) {
      let {
        wire: GV,
        secondsLeft: FV
      } = VV;
      const {
        t: lV
      } = (0, TV.D)();
      (0, iV.useEffect)((() => (0, VG.d)()), []);
      const [, fV, KV, yV, IV, , dV, XV] = GV, MV = (0, iV.useMemo)((() => kG.filter((VV => VV < XV.length))), [XV]), LV = (0, iV.useMemo)((() => MV.map((VV => {
        const [, , , , , GV, FV] = XV[VV];
        return {
          cosmetics: kV.map(((VV, FV) => [VV, GV[FV]])),
          size: 0 === VV ? 1.15 : .85,
          heldGun: {
            name: FV,
            aimed: 0 === VV
          },
          showAfterMs: FG[VV]
        }
      }))), [XV, MV]);
      return (0, UV.jsxs)("div", {
        className: tV()("FrontlineRoundEnd", `Result-${fV}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, UV.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, UV.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, UV.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, UV.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, UV.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (jV = lV(iG[fV]), /\p{Script=Arabic}/u.test(jV) ? [jV] : (0, zV.d)(jV)).map(((VV, GV) => (0, UV.jsx)("span", {
              style: {
                "--letter": GV
              },
              children: VV
            }, GV)))]
          }), (0, UV.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [KV && "victory" === fV && (0, UV.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: lV("frontlineRoundEnd:comeback")
            }), (0, UV.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, UV.jsx)("b", {
                className: "Friendly",
                children: yV
              }), " \u2013 ", (0, UV.jsx)("b", {
                className: "Enemy",
                children: IV
              })]
            })]
          })]
        }), MV.length > 0 && (0, UV.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": MV.length
          },
          children: [(0, UV.jsx)(iV.Suspense, {
            fallback: null,
            children: (0, UV.jsx)(GG, {
              className: "FrontlineRoundEndLineup",
              players: LV
            })
          }), MV.map((VV => (0, UV.jsx)(yG, {
            mvp: XV[VV],
            place: VV
          }, VV)))]
        }), (0, UV.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: lV("frontlineRoundEnd:nextFront", {
            map: dV,
            seconds: String(FV)
          })
        })]
      });
      var jV
    }));

    function yG(VV) {
      let {
        mvp: GV,
        place: FV
      } = VV;
      const {
        t: kV
      } = (0, TV.D)(), [iV, lV, fV, KV, yV] = GV, [IV, dV] = kV(function(VV, GV) {
        return 1 === GV && "damage" !== VV ? `frontlineRoundEnd:${VV}One` : `frontlineRoundEnd:${VV}`
      }(fV, KV), {
        name: "\0",
        count: KV.toLocaleString()
      }).split("\0");
      return (0, UV.jsxs)("div", {
        className: tV()("FrontlineMvpCard", `Place-${FV+1}`, `Team-${lV}`),
        style: {
          "--revealMs": `${FG[FV]}ms`
        },
        children: [(0, UV.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, UV.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, UV.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: kV(lG[FV])
        }), (0, UV.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [IV, (0, UV.jsx)("span", {
            className: "FrontlineMvpName",
            children: iV
          }), dV]
        }), (0, UV.jsx)("div", {
          className: "FrontlineMvpKit",
          children: yV
        })]
      })
    }
    const IG = function(VV, GV, FV, kV) {
      let {
        localPlayerId: KV
      } = kV;
      const yV = new CV,
        IV = new QV;
      let dV = null,
        XV = null,
        MV = null,
        LV = null,
        jV = null,
        RV = [!1, !1];
      const eV = () => {
        var VV, GV;
        const [FV, kV] = RV;
        null === (VV = XV) || void 0 === VV || VV.Um(!FV), null === (GV = MV) || void 0 === GV || GV.Um(!kV)
      };
      return {
        onCreate: VV => {
          dV = VV, XV = new oV(VV, KV), MV = new fV.b(VV, KV), LV = new NV(yV), eV(), jV = (0, lV.Q)((0, iV.createElement)(iV.Fragment, null, (0, iV.createElement)(WV, {
            hud: yV,
            crosshair: XV,
            damage: MV,
            markers: LV
          }), (0, iV.createElement)(fG, {
            controller: IV
          })))
        },
        onClose: () => {
          var VV, GV, FV, kV;
          null === (VV = jV) || void 0 === VV || VV(), null === (GV = XV) || void 0 === GV || GV.dispose(), XV = null, null === (FV = MV) || void 0 === FV || FV.dispose(), MV = null, null === (kV = LV) || void 0 === kV || kV.points.dispose(), LV = null, dV = null
        },
        onAfterRender: (VV, GV) => {
          var FV, kV, iV, lV, fV;
          null === (FV = XV) || void 0 === FV || FV.frame(VV, GV.tanHalfFovY), null === (kV = MV) || void 0 === kV || kV.frame(GV.cameraHeading), null === (iV = LV) || void 0 === iV || iV.frame(GV, null !== (lV = null === (fV = dV) || void 0 === fV ? void 0 : fV.getPositionView(KV)) && void 0 !== lV ? lV : null)
        },
        onReceivedMessageFromServer: (VV, GV) => {
          "frontlineHud" === VV ? yV.WX(GV) : "frontlineScoreboard" === VV ? yV.receiveScoreboard(GV) : "frontlineRoundEnd" === VV ? IV.WX(GV) : "frontlinePrefs" === VV && (RV = GV, eV())
        }
      }
    }
  },
  65618: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV
    });
    var kV = FV(76),
      iV = FV(1444);
    const lV = (0, kV.memo)((function(VV) {
      let {
        controller: GV
      } = VV;
      return (0, iV.jsxs)("div", {
        className: "DamageFeedback",
        ref: GV.bindElement,
        children: [(0, iV.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, iV.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, iV.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65613: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV
    });
    var kV = FV(4309),
      iV = FV(27);
    const lV = "DamageFeedbackArcsShown",
      fV = "DamageFeedbackLowShown",
      KV = .45,
      yV = .2;
    class IV {
      constructor(VV, GV) {
        let {
          arcs: FV = !0,
          edgeGlow: kV = !0,
          lowHealthShade: lV = !0,
          enabled: fV = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = VV, this.localPlayerId = GV, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.ak = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = VV => {
          var GV, FV;
          this.clearHits(), this.root = VV, this.lowLayer = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".DamageFeedbackLow")) && void 0 !== GV ? GV : null, this.arcLayer = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".DamageFeedbackArcs")) && void 0 !== FV ? FV : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: FV,
          edgeGlow: kV,
          lowHealthShade: lV
        }, this.enabled = fV, this.token = iV.i.subscribe("damagedByOtherPlayer", (VV => {
          let {
            direction: GV,
            ck: FV
          } = VV;
          this.onHurt(GV, FV)
        })), this.syncHealth(), this.showBodyClasses()
      }
      Um(VV) {
        VV !== this.enabled && (this.enabled = VV, this.showBodyClasses(), VV || this.clearHits(), this.showRoot())
      }
      frame(VV) {
        this.syncHealth(), this.cameraHeading = VV;
        for (const GV of this.arcs) this.drawArcAngle(GV)
      }
      dispose() {
        iV.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(lV, fV)
      }
      showBodyClasses() {
        document.body.classList.toggle(lV, this.enabled && this.parts.arcs), document.body.classList.toggle(fV, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var VV;
        const GV = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          FV = null !== (VV = null === GV || void 0 === GV ? void 0 : GV.watchingId) && void 0 !== VV ? VV : null;
        FV !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = FV);
        const iV = (0, kV.e)(GV, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          lV = (0, kV.e)(GV, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          fV = (0, kV.e)(GV, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(iV, this.readHealth) && Object.is(lV, this.readShield) && Object.is(fV, this.readMaxHealth)) return;
        if (this.readHealth = iV, this.readShield = lV, this.readMaxHealth = fV, null === iV || void 0 === iV || !fV) return this.lastHealthPool = null, this.maxHealth = null, this.ak = 1, this.dead = !1, void this.drawLow();
        const KV = iV + (null !== lV && void 0 !== lV ? lV : 0);
        if (null !== this.lastHealthPool && KV < this.lastHealthPool) {
          const VV = performance.now(),
            GV = (this.lastHealthPool - KV) / fV;
          this.lastDrop = VV - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + GV,
            at: this.lastDrop.at
          } : {
            frac: GV,
            at: VV
          }
        }
        this.dead = iV <= 0, this.dead && this.clearHits(), this.lastHealthPool = KV, this.maxHealth = fV, this.ak = iV > 0 ? iV / fV : 1, this.drawLow()
      }
      onHurt(VV, GV) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const FV = Math.min(1, this.takeDamageFrac(GV) / .3);
        null !== VV && this.parts.arcs && this.showArc(VV, FV), this.parts.edgeGlow && this.flashEdge(null === VV ? null : VV - this.cameraHeading, .4 + .6 * FV)
      }
      takeDamageFrac(VV) {
        if (void 0 !== VV && this.maxHealth) return VV / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: GV
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, GV
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const VV = XV((KV - this.ak) / .25),
          GV = XV((yV - this.ak) / .15000000000000002),
          FV = this.ak < KV;
        this.lowLayer.classList.toggle("Active", FV), this.lowLayer.classList.toggle("Critical", this.ak < yV), this.lowLayer.style.opacity = String(FV ? .55 + .3 * VV + .15 * GV : 0)
      }
      showArc(VV, GV) {
        var FV, kV;
        if (!this.arcLayer) return;
        let iV = this.arcs.find((GV => dV(GV.direction, VV) < .6));
        if (!iV) {
          const GV = document.createElement("div");
          GV.className = "DamageFeedbackArc", GV.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(GV), iV = {
            element: GV,
            direction: VV,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(iV)
        }
        iV.direction = VV, this.drawArcAngle(iV);
        const lV = iV.fade ? Number(getComputedStyle(iV.element).opacity) : 0;
        null === (FV = iV.fade) || void 0 === FV || FV.cancel(), null === (kV = iV.pop) || void 0 === kV || kV.cancel(), iV.element.style.opacity = "1";
        const fV = iV.element.animate([{
          opacity: lV
        }, {
          opacity: 1
        }], 144);
        iV.fade = fV, iV.pop = iV.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * GV
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const KV = iV;
        fV.onfinish = () => {
          if (KV.fade !== fV) return;
          const VV = KV.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          VV.startTime = fV.startTime, KV.fade = VV, VV.onfinish = () => {
            KV.fade === VV && (KV.element.remove(), MV(this.arcs, KV))
          }
        }
      }
      drawArcAngle(VV) {
        const GV = VV.direction - this.cameraHeading;
        (null === VV.drawnAngle || Math.abs(GV - VV.drawnAngle) > .005) && (VV.drawnAngle = GV, VV.element.style.rotate = `${GV}rad`)
      }
      flashEdge(VV, GV) {
        var FV, kV, iV;
        if (!this.root) return;
        let lV = this.flashes.find((GV => null === GV.angle || null === VV ? GV.angle === VV : dV(GV.angle, VV) < .5));
        if (!lV) {
          const GV = document.createElement("div");
          GV.className = "DamageFeedbackFlash";
          const FV = GV.appendChild(document.createElement("div"));
          FV.className = "DamageFeedbackFlashGlow", this.root.insertBefore(GV, this.arcLayer), lV = {
            element: GV,
            glow: FV,
            angle: VV,
            level: 0,
            animation: null
          }, this.flashes.push(lV)
        }
        const fV = null === (FV = lV.animation) || void 0 === FV || null === (kV = FV.effect) || void 0 === kV ? void 0 : kV.getComputedTiming().progress,
          KV = null === fV || void 0 === fV ? 0 : lV.level * (1 - fV);
        lV.level = Math.min(1, Math.max(GV, KV + .6 * GV)), lV.angle = VV;
        const {
          x: yV,
          y: IV,
          rx: XV,
          ry: LV
        } = function(VV, GV) {
          const FV = window.innerWidth,
            kV = window.innerHeight;
          if (null === VV) return {
            x: FV / 2,
            y: kV / 2,
            rx: 0,
            ry: 0
          };
          const iV = Math.sin(VV),
            lV = -Math.cos(VV),
            fV = FV / 2 / Math.max(1e-6, Math.abs(iV)),
            KV = kV / 2 / Math.max(1e-6, Math.abs(lV)),
            yV = Math.min(fV, KV),
            IV = Math.round(FV / 2 + iV * yV),
            dV = Math.round(kV / 2 + lV * yV),
            XV = kV / 100 * (.85 + .25 * GV),
            MV = fV <= KV,
            LV = Math.round((MV ? 30 : 74) * XV),
            jV = Math.round((MV ? 58 : 26) * XV);
          return {
            x: IV,
            y: dV,
            rx: LV,
            ry: jV
          }
        }(VV, lV.level), {
          style: jV
        } = lV.glow;
        lV.glow.classList.toggle("Everywhere", null === VV), jV.setProperty("--glowX", `${yV}px`), jV.setProperty("--glowY", `${IV}px`), jV.setProperty("--glowRx", `${XV}px`), jV.setProperty("--glowRy", `${LV}px`), lV.element.style.transformOrigin = `${yV}px ${IV}px`, null === (iV = lV.animation) || void 0 === iV || iV.cancel();
        const RV = lV.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: lV.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * lV.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * lV.level
        });
        lV.animation = RV;
        const eV = lV;
        RV.onfinish = () => {
          eV.animation === RV && (eV.element.remove(), MV(this.flashes, eV))
        }
      }
      clearHits() {
        for (const kV of this.arcs) {
          var VV, GV;
          null === (VV = kV.fade) || void 0 === VV || VV.cancel(), kV.fade = null, null === (GV = kV.pop) || void 0 === GV || GV.cancel(), kV.element.remove()
        }
        this.arcs.length = 0;
        for (const kV of this.flashes) {
          var FV;
          null === (FV = kV.animation) || void 0 === FV || FV.cancel(), kV.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function dV(VV, GV) {
      return Math.abs(Math.atan2(Math.sin(VV - GV), Math.cos(VV - GV)))
    }

    function XV(VV) {
      return Math.max(0, Math.min(1, VV))
    }

    function MV(VV, GV) {
      const FV = VV.indexOf(GV); - 1 !== FV && VV.splice(FV, 1)
    }
  },
  9567: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    const kV = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function iV(VV) {
      return null === kV ? Array.from(VV) : Array.from(kV.segment(VV), (VV => {
        let {
          segment: GV
        } = VV;
        return GV
      }))
    }
  },
  65374: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      f: () => lV
    });
    const kV = new WeakMap;

    function iV(VV) {
      let GV = kV.get(VV);
      return GV || (GV = {
        hidden: VV.hidden,
        x: NaN,
        y: NaN
      }, kV.set(VV, GV)), GV
    }

    function lV(VV, GV) {
      const FV = iV(VV);
      FV.hidden !== GV && (FV.hidden = GV, VV.hidden = GV)
    }

    function fV(VV, GV, FV) {
      const kV = iV(VV);
      kV.x === GV && kV.y === FV || (kV.x = GV, kV.y = FV, VV.style.translate = `${GV}vw ${FV}vh`)
    }
  },
  9951: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = {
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
for (const VV in modules) Object.freeze(modules[VV]);