export const id = 20;
export const ids = [20];
export const modules = {
  42830: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => RK,
      g: () => PK,
      j: () => sK,
      k: () => YK,
      o: () => vK,
      q: () => uK,
      r: () => cK
    });
    var pK = iK(39786),
      aK = iK(5036),
      AK = iK(5038),
      XK = iK(13716),
      VK = iK(1966),
      rK = iK(7344),
      QK = iK(59),
      WK = iK(78),
      UK = iK(1368);

    function vK() {
      var KK;
      return (0, VK.i)(aK.f, (0, aK.z)()), (0, UK.jsx)(UK.Fragment, {
        children: null === (KK = (0, aK.z)()) || void 0 === KK ? void 0 : KK.content
      })
    }

    function sK(KK) {
      var wK;
      let {
        show: iK
      } = KK;
      (0, VK.i)(aK.f, (0, aK.z)());
      const rK = null === (wK = (0, aK.z)()) || void 0 === wK ? void 0 : wK.menu;
      return (0, QK.useEffect)((() => {
        var KK;
        iK || (null === rK || void 0 === rK || null === (KK = rK.onClose) || void 0 === KK || KK.call(rK), (0, AK.h)())
      }), [iK, rK]), (0, QK.useEffect)((() => iK ? (0, XK.e)(AK.o, AK.c) : void 0), [iK]), (0, UK.jsx)(pK.c, {
        showing: iK,
        globallyUniqueKey: "clientGameMenu",
        children: null === rK || void 0 === rK ? void 0 : rK.content
      })
    }
    const jK = new Map;

    function tK(KK) {
      let wK = jK.get(KK);
      return wK || (wK = new rK.b, jK.set(KK, wK)), wK
    }

    function RK(KK) {
      let {
        placement: wK = "bottom"
      } = KK;
      const iK = (0, QK.useRef)(null);
      return (0, QK.useLayoutEffect)((() => tK(wK).claim(iK.current)), [wK]), (0, UK.jsx)("div", {
        ref: iK,
        id: `clientGameHud-${wK}`,
        style: {
          display: "contents"
        }
      })
    }

    function cK(KK) {
      return (0, rK.e)(tK(KK))
    }

    function PK(KK) {
      let {
        children: wK,
        placement: iK = "bottom"
      } = KK;
      const pK = cK(iK);
      return pK ? (0, WK.createPortal)(wK, pK) : null
    }
    const uK = new rK.b;

    function YK() {
      const KK = (0, rK.e)(uK);
      return (0, UK.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === KK ? void 0 : {
          "--top-hud-floor": `${KK}px`
        },
        children: (0, UK.jsx)(RK, {
          placement: "topCentre"
        })
      })
    }
  },
  39786: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK
    });
    var pK = iK(7706),
      aK = iK(7692);

    function AK(KK) {
      let {
        children: wK,
        showing: iK,
        globallyUniqueKey: AK,
        alwaysMountChildren: XK = !1,
        doGameplayStartStopOnShow: VK = !0,
        keepsMovement: rK = !1
      } = KK;
      return (0, aK.b)(!0, iK, AK, rK), (0, pK.d)(VK, iK), iK || XK ? wK : null
    }
  },
  42840: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      h: () => aK,
      j: () => AK
    });
    var pK = iK(59);

    function aK(KK) {
      return VK(KK, rK)
    }

    function AK(KK) {
      return VK(KK, QK)
    }

    function XK(KK) {
      return `${Math.floor(KK/60)}:${String(KK%60).padStart(2,"0")}`
    }

    function VK(KK, wK) {
      const [, iK] = (0, pK.useState)(null);
      return (0, pK.useEffect)((() => {
        if (0 === KK) return;
        const pK = window.setInterval((() => {
          const pK = wK(KK);
          iK((wK => (null === wK || void 0 === wK ? void 0 : wK.endsAt) === KK && wK.value === pK ? wK : {
            endsAt: KK,
            value: pK
          }))
        }), 250);
        return () => {
          window.clearInterval(pK)
        }
      }), [KK, wK]), wK(KK)
    }

    function rK(KK) {
      return (KK - performance.now()) / 1e3
    }

    function QK(KK) {
      return Math.max(0, Math.ceil(rK(KK)))
    }
  },
  42857: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK
    });
    const pK = [{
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

    function aK(KK, wK, iK) {
      const aK = Math.abs(KK - wK),
        AK = Date.now() - iK;
      for (const XK of pK)
        if (KK < XK.maxDist) return aK >= XK.hardUpdateDist || AK > XK.timeBetweenSoftChecks && aK >= XK.softUpdateDist;
      return !1
    }
  },
  13716: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      e: () => aK
    });
    let pK = null;
    const aK = function(KK) {
        const wK = {
          cycle: KK,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pK = wK, () => {
          pK === wK && (pK = null)
        }
      },
      AK = () => {
        var KK;
        return null !== (KK = pK) && void 0 !== KK && KK.canCycle() ? pK.cycle : null
      }
  },
  66449: (KK, wK, iK) => {
    function pK(KK, wK, iK) {
      var pK;
      const {
        width: aK,
        height: AK
      } = iK, XK = null !== (pK = KK.text) && void 0 !== pK ? pK : KK, VK = (XK.x / 100 - .5) * aK, rK = (XK.y / 100 - .5) * AK, QK = aK / 2 - wK.x;
      if (null !== KK.text && Math.abs(VK) <= QK && rK >= wK.top - AK / 2 && rK <= AK / 2 - wK.bottom) return {
        x: XK.x,
        y: XK.y
      };
      const WK = Math.min(0 === VK ? 1 / 0 : QK / Math.abs(VK), rK > 0 ? (AK / 2 - wK.bottom) / rK : rK < 0 ? (wK.top - AK / 2) / rK : 1 / 0);
      return !Number.isFinite(WK) || WK < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + VK * WK / aK * 100,
        y: 50 + rK * WK / AK * 100
      }
    }
    iK.d(wK, {
      d: () => pK
    })
  },
  66111: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK
    });
    const pK = 1e3;

    function aK(KK, wK) {
      const iK = performance.now() + KK;
      return 0 !== wK && Math.abs(iK - wK) < pK ? wK : iK
    }
  },
  66442: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK
    });
    var pK = iK(42857),
      aK = iK(1496),
      AK = iK(1538),
      XK = iK(66215),
      VK = iK(66449);
    class rK {
      constructor(KK, wK) {
        var iK;
        this.classes = KK, this.distanceKey = wK, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Ij = !1, this.Mq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Mq), null === (iK = window.visualViewport) || void 0 === iK || iK.addEventListener("resize", this.Mq)
      }
      bindMarker(KK) {
        const wK = this.refs.get(KK);
        if (wK) return wK;
        const iK = wK => {
          var pK;
          null === (pK = this.markers.get(KK)) || void 0 === pK || pK.stopObserving(), this.markers.delete(KK), wK && !this.Ij ? (this.markers.set(KK, this.mount(wK)), this.refs.set(KK, iK)) : this.refs.delete(KK)
        };
        return this.refs.set(KK, iK), iK
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(KK) {
        this.render = KK
      }
      update(KK, wK, iK, pK, aK) {
        const AK = this.markers.get(KK);
        AK && (AK.target ??= [0, 0, 0], AK.target[0] = wK, AK.target[1] = iK, AK.target[2] = pK, this.place(AK), this.Ra(AK, aK && Math.hypot(wK - aK[0], iK - aK[1], pK - aK[2])))
      }
      toggleClass(KK, wK, iK) {
        var pK;
        null === (pK = this.markers.get(KK)) || void 0 === pK || pK.root.classList.toggle(wK, iK)
      }
      dispose() {
        var KK;
        this.Ij = !0, window.removeEventListener("resize", this.Mq), null === (KK = window.visualViewport) || void 0 === KK || KK.removeEventListener("resize", this.Mq);
        for (const wK of this.markers.values()) wK.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(KK) {
        const {
          render: wK,
          viewport: iK
        } = this;
        if (!wK || !KK.target) return;
        const pK = (50 - wK.screenBandPct.y) / 100 * iK.height,
          aK = {
            x: KK.halfSize.width + 8,
            top: KK.halfSize.height + 8,
            bottom: KK.halfSize.height + KK.labelsBelow + pK
          },
          AK = wK.projectWorldPosToViewport(KK.target),
          rK = null !== AK && void 0 !== AK ? AK : wK.projectWorldPosToScreenPos(KK.target),
          QK = (0, VK.d)({
            x: rK.x,
            y: rK.y,
            text: AK
          }, aK, iK);
        (0, XK.c)(KK.root, Math.round(100 * QK.x) / 100, Math.round(100 * QK.y) / 100)
      }
      Ra(KK, wK) {
        if (null === wK) return void(null !== KK.metres && (KK.metres = null, KK.distance.textContent = ""));
        const iK = Date.now();
        (null === KK.metres || (0, pK.e)(wK, KK.metres, KK.metresShownAt)) && (KK.metres = Math.round(wK), KK.metresShownAt = iK, KK.distance.textContent = (0, aK.z)(AK.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(KK.metres)
        }))
      }
      mount(KK) {
        const wK = {
            root: KK,
            distance: KK.querySelector(`.${this.classes.distance}`),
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
          iK = KK.querySelector(`.${this.classes.labels}`),
          pK = new ResizeObserver((() => {
            wK.halfSize = {
              width: Math.max(KK.offsetWidth, iK.offsetWidth) / 2,
              height: KK.offsetHeight / 2
            }, wK.labelsBelow = iK.offsetTop + iK.offsetHeight - KK.offsetHeight, this.place(wK)
          }));
        return pK.observe(KK, {
          box: "border-box"
        }), pK.observe(iK, {
          box: "border-box"
        }), wK.stopObserving = () => {
          pK.disconnect()
        }, wK
      }
    }
  },
  66425: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => Qw
    });
    const pK = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var aK = iK(59),
      AK = iK(5036),
      XK = iK(66431),
      VK = iK(10583),
      rK = iK(42844),
      QK = iK(2477),
      WK = iK(29);
    const UK = {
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
    const vK = 32;

    function sK(KK, wK, iK, pK) {
      return {
        tag: "line",
        attrs: {
          x1: KK,
          y1: wK,
          x2: iK,
          y2: pK,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function jK(KK) {
      return {
        tag: "circle",
        attrs: {
          cx: vK,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vK,
          r: KK,
          class: "Fill"
        }
      }
    }

    function tK(KK, wK) {
      return {
        tag: "path",
        attrs: {
          d: KK,
          "stroke-width": wK
        }
      }
    }

    function RK(KK, wK, iK) {
      return {
        tag: "circle",
        attrs: {
          cx: vK,
          cy: vK,
          r: KK,
          "stroke-width": wK,
          class: iK
        }
      }
    }

    function cK(KK, wK, iK) {
      return {
        tag: "text",
        attrs: {
          x: KK,
          y: wK,
          class: "Fill Label"
        },
        text: iK
      }
    }
    const PK = {
      pistol: KK => [sK(vK, vK - KK - 5, vK, vK - KK), sK(vK - KK - 5, vK, vK - KK, vK), sK(vK + KK, vK, vK + KK + 5, vK), jK(1.4)],
      rifle: KK => [sK(vK, vK - KK - 8, vK, vK - KK), sK(vK, vK + KK, vK, vK + KK + 8), sK(vK - KK - 8, vK, vK - KK, vK), sK(vK + KK, vK, vK + KK + 8, vK), jK(1)],
      smg: KK => {
        const wK = Math.PI / 2,
          iK = [];
        for (let XK = 0; XK < 4; XK++) iK.push((aK = XK * wK + .35, AK = (XK + 1) * wK - .35, tK(`M${vK+(pK=6+KK)*Math.cos(aK)} ${vK+pK*Math.sin(aK)} A${pK} ${pK} 0 0 1 ${vK+pK*Math.cos(AK)} ${vK+pK*Math.sin(AK)}`, 2)));
        var pK, aK, AK;
        return [...iK, jK(1.4)]
      },
      shotgun: KK => [RK(KK, 3, "Ring Outline"), RK(KK, 1.5, "Ring")],
      marksman: KK => [tK(`M${26-KK/2} ${39+KK/2} L32 33 L${38+KK/2} ${39+KK/2}`, 2), sK(14 - KK, vK, 24 - KK, vK, 1.5), sK(40 + KK, vK, 50 + KK, vK, 1.5), sK(14 - KK, 30, 14 - KK, 34, 1.5), sK(50 + KK, 30, 50 + KK, 34, 1.5)],
      machineGun: KK => {
        const wK = 10 + KK,
          iK = [];
        for (const [pK, aK] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) iK.push(tK(`M${vK+pK*wK} ${vK+aK*(wK-5)} L${vK+pK*wK} ${vK+aK*wK} L${vK+pK*(wK-5)} ${vK+aK*wK}`, 2));
        return [...iK, sK(vK, 28, vK, 36, 1.5), sK(28, vK, 36, vK, 1.5)]
      },
      launcher: () => [sK(14, 30, 50, 30, 1.5), sK(vK, 24, vK, 52, 1.5), sK(28, 38, 36, 38, 1.5), sK(29, 44, 35, 44, 1.5), sK(30, 50, 34, 50, 1.5), cK(38, 40, "100"), cK(37, 46, "200"), jK(1.4, 30)],
      melee: () => [tK("M32 26 L38 32 L32 38 L26 32 Z", 1.5), jK(1.2)],
      throwable: () => [jK(1.6)]
    };

    function uK(KK) {
      let {
        tag: wK,
        attrs: iK,
        text: pK
      } = KK, aK = `<${wK}`;
      for (const [AK, XK] of Object.entries(iK)) aK += ` ${AK}="${XK}"`;
      return void 0 === pK ? `${aK}/>` : `${aK}>${pK}</${wK}>`
    }
    class YK {
      constructor(KK, wK) {
        this.api = KK, this.localPlayerId = wK, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = KK => {
          this.element = KK, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, KK && !this.enabled && (KK.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, QK.getRemInPx)()))
        }, this.tokens = [WK.m.subscribe("aimingOverlay", (KK => {
          this.sniperOverlay = "sniper" === KK
        })), WK.m.subscribe("mouseState", (KK => {
          let {
            isDown: wK
          } = KK;
          this.mouseDown = wK
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      kN(KK) {
        KK !== this.enabled && (this.enabled = KK, this.drawnVisible = null, KK || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(KK, wK) {
        var iK, pK;
        if (!this.enabled) return;
        const {
          api: aK
        } = this, AK = aK.isAlive(this.localPlayerId) && null !== (iK = null === (pK = aK.vy(this.localPlayerId)) || void 0 === pK ? void 0 : pK.name) && void 0 !== iK ? iK : null, XK = (VK = AK) && UK[VK] || null;
        var VK;
        if (this.setOwnsCrosshair(null !== XK), !this.element) return;
        const rK = aK.getHeldGunInaccuracy(),
          QK = null !== rK,
          WK = null !== XK && !this.sniperOverlay && aK.isCrosshairShown();
        if (WK !== this.drawnVisible && (this.drawnVisible = WK, this.element.style.display = WK ? "block" : "none"), !WK) return;
        const vK = QK ? function(KK) {
            return "launcher" === KK || "melee" === KK || "throwable" === KK ? "none" : "shotgun" === KK ? "cone" : "offset"
          }(XK) : "none",
          sK = null !== rK && void 0 !== rK ? rK : 0;
        "cone" === vK ? this.drawCone(XK, this.coneRadiusVh(sK, wK) * this.gapPerVh, KK) : (this.coneDrawn = !1, this.draw(XK, "none" === vK ? 2 : this.offsetGap(sK)));
        const jK = !QK && this.mouseDown;
        jK !== this.drawnPressed && (this.drawnPressed = jK, this.element.classList.toggle("Pressed", jK))
      }
      dispose() {
        for (const KK of this.tokens) WK.m.unsubscribe(KK);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(KK, wK) {
        var iK, pK;
        KK !== this.drawnFamily ? (this.drawnFamily = KK, this.drawnGap = wK, this.element.innerHTML = function(KK, wK) {
          return `<svg viewBox="0 0 64 64">${PK[KK](wK).map(uK).join("")}</svg>`
        }(KK, wK), this.shapes = Array.from(null !== (iK = null === (pK = this.element.firstElementChild) || void 0 === pK ? void 0 : pK.children) && void 0 !== iK ? iK : [])) : wK !== this.drawnGap && (this.drawnGap = wK, function(KK, wK, iK) {
          const pK = PK[wK](iK);
          for (let aK = 0; aK < pK.length; aK++)
            for (const [wK, iK] of Object.entries(pK[aK].attrs)) {
              const pK = String(iK);
              KK[aK].getAttribute(wK) !== pK && KK[aK].setAttribute(wK, pK)
            }
        }(this.shapes, KK, wK))
      }
      drawCone(KK, wK, iK) {
        KK === this.drawnFamily && this.coneDrawn ? this.shownRadius += (wK - this.shownRadius) * (1 - Math.exp(-iK / 80)) : this.shownRadius = wK, this.coneDrawn = !0, this.draw(KK, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(KK, wK) {
        if (!(wK > 0)) return 1;
        const iK = KK * VK.e / 2;
        return Math.max(50 * Math.tan(iK) / wK, 1)
      }
      offsetGap(KK) {
        const wK = 2 + ((0, rK.f)(KK) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * wK) / 2)
      }
      setOwnsCrosshair(KK) {
        KK !== this.ownsCrosshair && (this.ownsCrosshair = KK, document.body.classList.toggle("FrontlineCustomCrosshair", KK))
      }
    }
    var qK = iK(1340),
      gK = iK.n(qK),
      IK = iK(42830),
      LK = iK(7335),
      HK = iK(1496),
      hK = iK(1966),
      NK = iK(42840),
      bK = iK(66434),
      CK = iK(66111);
    const DK = "frontlineHudChanged",
      JK = "frontlineScoreboardChanged";
    class MK {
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
      BU(KK) {
        this.wire = KK, WK.m.OU(DK, KK, !0)
      }
      receiveScoreboard(KK) {
        const wK = "scoreboard" === KK[0] ? (0, CK.e)(KK[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: KK,
          endsAt: wK
        }, WK.m.OU(JK, this.scoreboard, !0)
      }
    }
    var OK = iK(1368);
    const dK = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function fK(KK) {
      let {
        className: wK,
        point: iK
      } = KK;
      const [pK, aK, AK, XK, VK, rK] = iK;
      return (0, OK.jsxs)("div", {
        className: gK()(wK, `Owner-${aK||"None"}`, `Leader-${XK||"None"}`, {
          Contested: VK,
          Here: rK
        }),
        children: [(0, OK.jsx)("span", {
          className: "FrontlinePointLetter",
          children: pK
        }), (0, OK.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${AK}%`
          }
        })]
      })
    }
    const eK = (0, aK.memo)((function(KK) {
        let {
          points: wK,
          markers: iK
        } = KK;
        const {
          t: pK
        } = (0, HK.C)();
        return wK ? (0, OK.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: wK.map((KK => {
            const [wK, , , , , , , aK] = KK;
            return (0, OK.jsxs)("div", {
              ref: iK.points.bindMarker(wK),
              className: "FrontlinePointMarker",
              children: [(0, OK.jsx)(fK, {
                className: "FrontlinePointMarkerTile",
                point: KK
              }), (0, OK.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [aK && (0, OK.jsx)("span", {
                  className: gK()("FrontlinePointMarkerHomeTurf", `Team-${aK}`),
                  children: pK("frontlineHud:homeTurf", {
                    team: pK(dK[aK])
                  })
                }), (0, OK.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, wK)
          }))
        }) : null
      })),
      oK = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      FK = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function ZK(KK) {
      let {
        hud: wK,
        crosshair: iK,
        damage: pK,
        markers: aK
      } = KK;
      const AK = (0, hK.i)(DK, wK.getWire()),
        XK = (0, hK.i)(JK, wK.getScoreboard());
      return (0, OK.jsxs)(OK.Fragment, {
        children: [(0, OK.jsx)(bK.c, {
          controller: pK
        }), (0, OK.jsx)(eK, {
          points: "scoreboard" === XK.wire[0] ? XK.wire[6] : null,
          markers: aK
        }), (0, OK.jsx)(yK, {
          view: XK
        }), (0, OK.jsx)("div", {
          className: "FrontlineReticle",
          ref: iK.bindElement
        }), (0, OK.jsx)(IK.g, {
          children: (0, OK.jsx)(xK, {
            wire: AK
          })
        })]
      })
    }
    const xK = (0, aK.memo)((function(KK) {
        let {
          wire: wK
        } = KK;
        const {
          t: iK
        } = (0, HK.C)();
        if ("capture" === wK[0]) {
          const [, KK, pK, aK, AK, XK, VK] = wK, rK = Math.round(aK / 100 * 24);
          return (0, OK.jsxs)("div", {
            className: gK()("FrontlinePlate", `Status-${pK}`, `Leader-${AK||"None"}`),
            children: [(0, OK.jsx)(TK, {}), (0, OK.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, OK.jsx)("span", {
                className: "FrontlineObjective",
                children: KK
              }), (0, OK.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, OK.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: iK("frontlineHud:objective", {
                    point: KK,
                    friendly: XK,
                    enemy: VK
                  })
                }), (0, OK.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: iK(oK[pK])
                })]
              }), (0, OK.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(aK).padStart(3, "0"), (0, OK.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, OK.jsx)(SK, {
              segments: 24,
              lit: rK
            })]
          })
        }
        if ("alert" === wK[0]) {
          const [, KK, pK, aK] = wK;
          return (0, OK.jsxs)("div", {
            className: gK()("FrontlinePlate", "FrontlineAlert", `Tone-${aK}`),
            children: [(0, OK.jsx)(TK, {}), (0, OK.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: iK(FK[KK])
            }), (0, OK.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: pK
            })]
          })
        }
        return null
      })),
      yK = (0, aK.memo)((function(KK) {
        let {
          view: wK
        } = KK;
        const {
          t: iK
        } = (0, HK.C)(), pK = (0, aK.useRef)(null), AK = function(KK, wK) {
          const [iK, pK] = (0, aK.useState)(!1);
          return (0, aK.useLayoutEffect)((() => {
            const wK = KK.current;
            if (!wK) return;
            const iK = document.querySelector(LK.B),
              aK = document.querySelector(`.${LK.C}`),
              AK = () => {
                var KK;
                const AK = wK.querySelector(".FrontlineTeamTrack"),
                  XK = (0, QK.getRemInPx)(),
                  VK = wK.getBoundingClientRect().width - 2 * (null !== (KK = null === AK || void 0 === AK ? void 0 : AK.getBoundingClientRect().width) && void 0 !== KK ? KK : 0),
                  rK = window.innerWidth / 2,
                  WK = iK ? iK.getBoundingClientRect().right : 0,
                  UK = aK ? aK.getBoundingClientRect().left : window.innerWidth,
                  vK = Math.min(rK - WK, UK - rK) - LK.v - VK / 2,
                  sK = vK < 6 * XK,
                  jK = sK ? (window.innerWidth - VK) / 2 - LK.v : vK;
                wK.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(jK,14*XK)))}px`), pK(sK)
              };
            AK();
            const XK = new ResizeObserver(AK);
            for (const KK of [wK, iK, aK]) KK && XK.observe(KK);
            return window.addEventListener("resize", AK), () => {
              XK.disconnect(), window.removeEventListener("resize", AK)
            }
          }), [KK, wK]), iK
        }(pK, "scoreboard" === wK.wire[0]);
        if ("scoreboard" !== wK.wire[0]) return null;
        const [, XK, VK, rK, WK, , UK] = wK.wire, vK = "Red" === XK ? "Blue" : "Red";
        return (0, OK.jsxs)("div", {
          className: gK()("FrontlineScoreboardContainer", {
            Below: AK
          }),
          children: [(0, OK.jsxs)("div", {
            ref: pK,
            className: "FrontlineScoreboard",
            children: [(0, OK.jsx)(TK, {}), (0, OK.jsx)(zK, {
              team: XK,
              tickets: VK,
              goal: WK,
              side: "Friendly"
            }), (0, OK.jsx)("div", {
              className: "FrontlinePoints",
              children: UK.map((KK => (0, OK.jsx)(fK, {
                className: "FrontlinePoint",
                point: KK
              }, KK[0])))
            }), (0, OK.jsx)(zK, {
              team: vK,
              tickets: rK,
              goal: WK,
              side: "Enemy"
            })]
          }), (0, OK.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, OK.jsx)(mK, {
              endsAt: wK.endsAt
            }), (0, OK.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: iK("frontlineHud:ticketGoal", {
                goal: WK
              })
            })]
          })]
        })
      }));

    function zK(KK) {
      let {
        team: wK,
        tickets: iK,
        goal: pK,
        side: aK
      } = KK;
      const {
        t: AK
      } = (0, HK.C)(), XK = String(iK).padStart(3, "0"), VK = XK.search(/[1-9]/), rK = -1 === VK ? XK : XK.slice(0, VK), QK = Math.min(20, Math.floor(iK / pK * 20));
      return (0, OK.jsxs)("div", {
        className: gK()("FrontlineTeamScore", aK, `Team-${wK}`),
        children: [(0, OK.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, OK.jsx)("span", {
            className: "Lead",
            children: rK
          }), -1 !== VK && XK.slice(VK)]
        }), (0, OK.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, OK.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: AK(dK[wK])
          }), (0, OK.jsx)(SK, {
            segments: 20,
            lit: QK
          })]
        })]
      })
    }

    function SK(KK) {
      let {
        segments: wK,
        lit: iK
      } = KK;
      return (0, OK.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: wK
        }, ((KK, wK) => (0, OK.jsx)("i", {
          className: gK()({
            Lit: wK < iK
          })
        }, wK)))
      })
    }

    function mK(KK) {
      let {
        endsAt: wK
      } = KK;
      const iK = (0, NK.j)(wK);
      return (0, OK.jsx)("div", {
        className: gK()("FrontlineClock", {
          Urgent: iK <= 60
        }),
        children: (0, NK.e)(iK)
      })
    }

    function TK() {
      return (0, OK.jsxs)(OK.Fragment, {
        children: [(0, OK.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, OK.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var GK = iK(66442);
    class EK {
      constructor(KK) {
        this.hud = KK, this.points = new GK.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(KK, wK) {
        this.points.setRender(KK);
        const iK = this.hud.getScoreboard().wire;
        if ("scoreboard" === iK[0] && this.points.hasMarkers())
          for (const [pK, , , , , , aK] of iK[6]) aK && this.points.update(pK, aK[0], aK[1] + 2.5, aK[2], wK)
      }
    }
    var kK = iK(10307),
      lK = iK(1838);
    const nK = "frontlineRoundEndChanged";
    class BK {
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
      BU(KK) {
        const wK = "roundEnd" === KK[0] ? performance.now() + KK[5] : 0;
        this.view = {
          wire: KK,
          key: this.view.key + 1,
          endsAt: wK
        }, WK.m.OU(nK, this.view, !0)
      }
    }
    var Kw = iK(4829);
    const ww = (0, aK.lazy)((() => (0, lK.b)(Promise.all([iK.e(326), iK.e(293)]).then((() => iK(68705))), (KK => KK.FrontlineMvpLineup)))),
      iw = [4800, 4e3, 3200],
      pw = [1, 0, 2],
      aw = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Aw = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function Xw(KK) {
      let {
        controller: wK
      } = KK;
      const iK = (0, hK.i)(nK, wK.getView()),
        pK = (0, NK.h)(iK.endsAt);
      return "roundEnd" !== iK.wire[0] || 1e3 * pK < -2e3 ? null : (0, OK.jsx)(Vw, {
        wire: iK.wire,
        secondsLeft: Math.max(0, Math.ceil(pK))
      }, iK.key)
    }
    const Vw = (0, aK.memo)((function(KK) {
      let {
        wire: wK,
        secondsLeft: iK
      } = KK;
      const {
        t: AK
      } = (0, HK.C)();
      (0, aK.useEffect)((() => (0, Kw.h)()), []);
      const [, XK, VK, rK, QK, , WK, UK] = wK, vK = (0, aK.useMemo)((() => pw.filter((KK => KK < UK.length))), [UK]), sK = (0, aK.useMemo)((() => vK.map((KK => {
        const [, , , , , wK, iK] = UK[KK];
        return {
          cosmetics: pK.map(((KK, iK) => [KK, wK[iK]])),
          size: 0 === KK ? 1.15 : .85,
          heldGun: {
            name: iK,
            aimed: 0 === KK
          },
          showAfterMs: iw[KK]
        }
      }))), [UK, vK]);
      return (0, OK.jsxs)("div", {
        className: gK()("FrontlineRoundEnd", `Result-${XK}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, OK.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, OK.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, OK.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, OK.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, OK.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (jK = AK(aw[XK]), /\p{Script=Arabic}/u.test(jK) ? [jK] : (0, kK.c)(jK)).map(((KK, wK) => (0, OK.jsx)("span", {
              style: {
                "--letter": wK
              },
              children: KK
            }, wK)))]
          }), (0, OK.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [VK && "victory" === XK && (0, OK.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: AK("frontlineRoundEnd:comeback")
            }), (0, OK.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, OK.jsx)("b", {
                className: "Friendly",
                children: rK
              }), " \u2013 ", (0, OK.jsx)("b", {
                className: "Enemy",
                children: QK
              })]
            })]
          })]
        }), vK.length > 0 && (0, OK.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": vK.length
          },
          children: [(0, OK.jsx)(aK.Suspense, {
            fallback: null,
            children: (0, OK.jsx)(ww, {
              className: "FrontlineRoundEndLineup",
              players: sK
            })
          }), vK.map((KK => (0, OK.jsx)(rw, {
            mvp: UK[KK],
            place: KK
          }, KK)))]
        }), (0, OK.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: AK("frontlineRoundEnd:nextFront", {
            map: WK,
            seconds: String(iK)
          })
        })]
      });
      var jK
    }));

    function rw(KK) {
      let {
        mvp: wK,
        place: iK
      } = KK;
      const {
        t: pK
      } = (0, HK.C)(), [aK, AK, XK, VK, rK] = wK, [QK, WK] = pK(function(KK, wK) {
        return 1 === wK && "damage" !== KK ? `frontlineRoundEnd:${KK}One` : `frontlineRoundEnd:${KK}`
      }(XK, VK), {
        name: "\0",
        count: VK.toLocaleString()
      }).split("\0");
      return (0, OK.jsxs)("div", {
        className: gK()("FrontlineMvpCard", `Place-${iK+1}`, `Team-${AK}`),
        style: {
          "--revealMs": `${iw[iK]}ms`
        },
        children: [(0, OK.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, OK.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, OK.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: pK(Aw[iK])
        }), (0, OK.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [QK, (0, OK.jsx)("span", {
            className: "FrontlineMvpName",
            children: aK
          }), WK]
        }), (0, OK.jsx)("div", {
          className: "FrontlineMvpKit",
          children: rK
        })]
      })
    }
    const Qw = function(KK, wK, iK, pK) {
      let {
        localPlayerId: VK
      } = pK;
      const rK = new MK,
        QK = new BK;
      let WK = null,
        UK = null,
        vK = null,
        sK = null,
        jK = null,
        tK = [!1, !1];
      const RK = () => {
        var KK, wK;
        const [iK, pK] = tK;
        null === (KK = UK) || void 0 === KK || KK.kN(!iK), null === (wK = vK) || void 0 === wK || wK.kN(!pK)
      };
      return {
        onCreate: KK => {
          WK = KK, UK = new YK(KK, VK), vK = new XK.e(KK, VK), sK = new EK(rK), RK(), jK = (0, AK.R)((0, aK.createElement)(aK.Fragment, null, (0, aK.createElement)(ZK, {
            hud: rK,
            crosshair: UK,
            damage: vK,
            markers: sK
          }), (0, aK.createElement)(Xw, {
            controller: QK
          })))
        },
        onClose: () => {
          var KK, wK, iK, pK;
          null === (KK = jK) || void 0 === KK || KK(), null === (wK = UK) || void 0 === wK || wK.dispose(), UK = null, null === (iK = vK) || void 0 === iK || iK.dispose(), vK = null, null === (pK = sK) || void 0 === pK || pK.points.dispose(), sK = null, WK = null
        },
        onAfterRender: (KK, wK) => {
          var iK, pK, aK, AK, XK;
          null === (iK = UK) || void 0 === iK || iK.frame(KK, wK.tanHalfFovY), null === (pK = vK) || void 0 === pK || pK.frame(wK.cameraHeading), null === (aK = sK) || void 0 === aK || aK.frame(wK, null !== (AK = null === (XK = WK) || void 0 === XK ? void 0 : XK.getPositionView(VK)) && void 0 !== AK ? AK : null)
        },
        onReceivedMessageFromServer: (KK, wK) => {
          "frontlineHud" === KK ? rK.BU(wK) : "frontlineScoreboard" === KK ? rK.receiveScoreboard(wK) : "frontlineRoundEnd" === KK ? QK.BU(wK) : "frontlinePrefs" === KK && (tK = wK, RK())
        }
      }
    }
  },
  66434: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK
    });
    var pK = iK(59),
      aK = iK(1368);
    const AK = (0, pK.memo)((function(KK) {
      let {
        controller: wK
      } = KK;
      return (0, aK.jsxs)("div", {
        className: "DamageFeedback",
        ref: wK.bindElement,
        children: [(0, aK.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, aK.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, aK.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66431: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => QK
    });
    var pK = iK(5008),
      aK = iK(29);
    const AK = "DamageFeedbackArcsShown",
      XK = "DamageFeedbackLowShown",
      VK = .45,
      rK = .2;
    class QK {
      constructor(KK, wK) {
        let {
          arcs: iK = !0,
          edgeGlow: pK = !0,
          lowHealthShade: AK = !0,
          enabled: XK = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = KK, this.localPlayerId = wK, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.cX = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = KK => {
          var wK, iK;
          this.clearHits(), this.root = KK, this.lowLayer = null !== (wK = null === KK || void 0 === KK ? void 0 : KK.querySelector(".DamageFeedbackLow")) && void 0 !== wK ? wK : null, this.arcLayer = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.querySelector(".DamageFeedbackArcs")) && void 0 !== iK ? iK : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: iK,
          edgeGlow: pK,
          lowHealthShade: AK
        }, this.enabled = XK, this.token = aK.m.subscribe("damagedByOtherPlayer", (KK => {
          let {
            direction: wK,
            tX: iK
          } = KK;
          this.onHurt(wK, iK)
        })), this.syncHealth(), this.showBodyClasses()
      }
      kN(KK) {
        KK !== this.enabled && (this.enabled = KK, this.showBodyClasses(), KK || this.clearHits(), this.showRoot())
      }
      frame(KK) {
        this.syncHealth(), this.cameraHeading = KK;
        for (const wK of this.arcs) this.drawArcAngle(wK)
      }
      dispose() {
        aK.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(AK, XK)
      }
      showBodyClasses() {
        document.body.classList.toggle(AK, this.enabled && this.parts.arcs), document.body.classList.toggle(XK, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var KK;
        const wK = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          iK = null !== (KK = null === wK || void 0 === wK ? void 0 : wK.watchingId) && void 0 !== KK ? KK : null;
        iK !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = iK);
        const aK = (0, pK.f)(wK, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          AK = (0, pK.f)(wK, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          XK = (0, pK.f)(wK, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(aK, this.readHealth) && Object.is(AK, this.readShield) && Object.is(XK, this.readMaxHealth)) return;
        if (this.readHealth = aK, this.readShield = AK, this.readMaxHealth = XK, null === aK || void 0 === aK || !XK) return this.lastHealthPool = null, this.maxHealth = null, this.cX = 1, this.dead = !1, void this.drawLow();
        const VK = aK + (null !== AK && void 0 !== AK ? AK : 0);
        if (null !== this.lastHealthPool && VK < this.lastHealthPool) {
          const KK = performance.now(),
            wK = (this.lastHealthPool - VK) / XK;
          this.lastDrop = KK - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + wK,
            at: this.lastDrop.at
          } : {
            frac: wK,
            at: KK
          }
        }
        this.dead = aK <= 0, this.dead && this.clearHits(), this.lastHealthPool = VK, this.maxHealth = XK, this.cX = aK > 0 ? aK / XK : 1, this.drawLow()
      }
      onHurt(KK, wK) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const iK = Math.min(1, this.takeDamageFrac(wK) / .3);
        null !== KK && this.parts.arcs && this.showArc(KK, iK), this.parts.edgeGlow && this.flashEdge(null === KK ? null : KK - this.cameraHeading, .4 + .6 * iK)
      }
      takeDamageFrac(KK) {
        if (void 0 !== KK && this.maxHealth) return KK / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: wK
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, wK
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const KK = UK((VK - this.cX) / .25),
          wK = UK((rK - this.cX) / .15000000000000002),
          iK = this.cX < VK;
        this.lowLayer.classList.toggle("Active", iK), this.lowLayer.classList.toggle("Critical", this.cX < rK), this.lowLayer.style.opacity = String(iK ? .55 + .3 * KK + .15 * wK : 0)
      }
      showArc(KK, wK) {
        var iK, pK;
        if (!this.arcLayer) return;
        let aK = this.arcs.find((wK => WK(wK.direction, KK) < .6));
        if (!aK) {
          const wK = document.createElement("div");
          wK.className = "DamageFeedbackArc", wK.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(wK), aK = {
            element: wK,
            direction: KK,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(aK)
        }
        aK.direction = KK, this.drawArcAngle(aK);
        const AK = aK.fade ? Number(getComputedStyle(aK.element).opacity) : 0;
        null === (iK = aK.fade) || void 0 === iK || iK.cancel(), null === (pK = aK.pop) || void 0 === pK || pK.cancel(), aK.element.style.opacity = "1";
        const XK = aK.element.animate([{
          opacity: AK
        }, {
          opacity: 1
        }], 144);
        aK.fade = XK, aK.pop = aK.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * wK
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const VK = aK;
        XK.onfinish = () => {
          if (VK.fade !== XK) return;
          const KK = VK.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          KK.startTime = XK.startTime, VK.fade = KK, KK.onfinish = () => {
            VK.fade === KK && (VK.element.remove(), vK(this.arcs, VK))
          }
        }
      }
      drawArcAngle(KK) {
        const wK = KK.direction - this.cameraHeading;
        (null === KK.drawnAngle || Math.abs(wK - KK.drawnAngle) > .005) && (KK.drawnAngle = wK, KK.element.style.rotate = `${wK}rad`)
      }
      flashEdge(KK, wK) {
        var iK, pK, aK;
        if (!this.root) return;
        let AK = this.flashes.find((wK => null === wK.angle || null === KK ? wK.angle === KK : WK(wK.angle, KK) < .5));
        if (!AK) {
          const wK = document.createElement("div");
          wK.className = "DamageFeedbackFlash";
          const iK = wK.appendChild(document.createElement("div"));
          iK.className = "DamageFeedbackFlashGlow", this.root.insertBefore(wK, this.arcLayer), AK = {
            element: wK,
            glow: iK,
            angle: KK,
            level: 0,
            animation: null
          }, this.flashes.push(AK)
        }
        const XK = null === (iK = AK.animation) || void 0 === iK || null === (pK = iK.effect) || void 0 === pK ? void 0 : pK.getComputedTiming().progress,
          VK = null === XK || void 0 === XK ? 0 : AK.level * (1 - XK);
        AK.level = Math.min(1, Math.max(wK, VK + .6 * wK)), AK.angle = KK;
        const {
          x: rK,
          y: QK,
          rx: UK,
          ry: sK
        } = function(KK, wK) {
          const iK = window.innerWidth,
            pK = window.innerHeight;
          if (null === KK) return {
            x: iK / 2,
            y: pK / 2,
            rx: 0,
            ry: 0
          };
          const aK = Math.sin(KK),
            AK = -Math.cos(KK),
            XK = iK / 2 / Math.max(1e-6, Math.abs(aK)),
            VK = pK / 2 / Math.max(1e-6, Math.abs(AK)),
            rK = Math.min(XK, VK),
            QK = Math.round(iK / 2 + aK * rK),
            WK = Math.round(pK / 2 + AK * rK),
            UK = pK / 100 * (.85 + .25 * wK),
            vK = XK <= VK,
            sK = Math.round((vK ? 30 : 74) * UK),
            jK = Math.round((vK ? 58 : 26) * UK);
          return {
            x: QK,
            y: WK,
            rx: sK,
            ry: jK
          }
        }(KK, AK.level), {
          style: jK
        } = AK.glow;
        AK.glow.classList.toggle("Everywhere", null === KK), jK.setProperty("--glowX", `${rK}px`), jK.setProperty("--glowY", `${QK}px`), jK.setProperty("--glowRx", `${UK}px`), jK.setProperty("--glowRy", `${sK}px`), AK.element.style.transformOrigin = `${rK}px ${QK}px`, null === (aK = AK.animation) || void 0 === aK || aK.cancel();
        const tK = AK.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: AK.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * AK.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * AK.level
        });
        AK.animation = tK;
        const RK = AK;
        tK.onfinish = () => {
          RK.animation === tK && (RK.element.remove(), vK(this.flashes, RK))
        }
      }
      clearHits() {
        for (const pK of this.arcs) {
          var KK, wK;
          null === (KK = pK.fade) || void 0 === KK || KK.cancel(), pK.fade = null, null === (wK = pK.pop) || void 0 === wK || wK.cancel(), pK.element.remove()
        }
        this.arcs.length = 0;
        for (const pK of this.flashes) {
          var iK;
          null === (iK = pK.animation) || void 0 === iK || iK.cancel(), pK.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function WK(KK, wK) {
      return Math.abs(Math.atan2(Math.sin(KK - wK), Math.cos(KK - wK)))
    }

    function UK(KK) {
      return Math.max(0, Math.min(1, KK))
    }

    function vK(KK, wK) {
      const iK = KK.indexOf(wK); - 1 !== iK && KK.splice(iK, 1)
    }
  },
  10307: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK
    });
    const pK = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function aK(KK) {
      return null === pK ? Array.from(KK) : Array.from(pK.segment(KK), (KK => {
        let {
          segment: wK
        } = KK;
        return wK
      }))
    }
  },
  66215: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      f: () => AK
    });
    const pK = new WeakMap;

    function aK(KK) {
      let wK = pK.get(KK);
      return wK || (wK = {
        hidden: KK.hidden,
        x: NaN,
        y: NaN
      }, pK.set(KK, wK)), wK
    }

    function AK(KK, wK) {
      const iK = aK(KK);
      iK.hidden !== wK && (iK.hidden = wK, KK.hidden = wK)
    }

    function XK(KK, wK, iK) {
      const pK = aK(KK);
      pK.x === wK && pK.y === iK || (pK.x = wK, pK.y = iK, KK.style.translate = `${wK}vw ${iK}vh`)
    }
  },
  10752: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK
    });
    const pK = {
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
for (const KK in modules) Object.freeze(modules[KK]);