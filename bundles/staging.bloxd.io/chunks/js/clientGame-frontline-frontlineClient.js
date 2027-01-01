export const id = 20;
export const ids = [20];
export const modules = {
  43102: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => tC,
      e: () => fC,
      g: () => MC,
      i: () => SC,
      m: () => nC,
      o: () => UC,
      q: () => JC
    });
    var IC = zC(40037),
      wC = zC(5129),
      cC = zC(5138),
      gC = zC(13789),
      yC = zC(1981),
      kC = zC(3981),
      GC = zC(81),
      vC = zC(98),
      pC = zC(1449);

    function nC() {
      var CC;
      return (0, yC.g)(wC.f, (0, wC.C)()), (0, pC.jsx)(pC.Fragment, {
        children: null === (CC = (0, wC.C)()) || void 0 === CC ? void 0 : CC.content
      })
    }

    function MC(CC) {
      var FC;
      let {
        show: zC
      } = CC;
      (0, yC.g)(wC.f, (0, wC.C)());
      const kC = null === (FC = (0, wC.C)()) || void 0 === FC ? void 0 : FC.menu;
      return (0, GC.useEffect)((() => {
        var CC;
        zC || (null === kC || void 0 === kC || null === (CC = kC.onClose) || void 0 === CC || CC.call(kC), (0, cC.m)())
      }), [zC, kC]), (0, GC.useEffect)((() => zC ? (0, gC.g)(cC.q, cC.d) : void 0), [zC]), (0, pC.jsx)(IC.e, {
        showing: zC,
        globallyUniqueKey: "clientGameMenu",
        children: null === kC || void 0 === kC ? void 0 : kC.content
      })
    }
    const NC = new Map;

    function iC(CC) {
      let FC = NC.get(CC);
      return FC || (FC = new kC.e, NC.set(CC, FC)), FC
    }

    function tC(CC) {
      let {
        placement: FC = "bottom"
      } = CC;
      const zC = (0, GC.useRef)(null);
      return (0, GC.useLayoutEffect)((() => iC(FC).claim(zC.current)), [FC]), (0, pC.jsx)("div", {
        ref: zC,
        id: `clientGameHud-${FC}`,
        style: {
          display: "contents"
        }
      })
    }

    function JC(CC) {
      return (0, kC.f)(iC(CC))
    }

    function fC(CC) {
      let {
        children: FC,
        placement: zC = "bottom"
      } = CC;
      const IC = JC(zC);
      return IC ? (0, vC.createPortal)(FC, IC) : null
    }
    const UC = new kC.e;

    function SC() {
      const CC = (0, kC.f)(UC);
      return (0, pC.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === CC ? void 0 : {
          "--top-hud-floor": `${CC}px`
        },
        children: (0, pC.jsx)(tC, {
          placement: "topCentre"
        })
      })
    }
  },
  40037: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    var IC = zC(7843),
      wC = zC(7833);

    function cC(CC) {
      let {
        children: FC,
        showing: zC,
        globallyUniqueKey: cC,
        alwaysMountChildren: gC = !1,
        doGameplayStartStopOnShow: yC = !0,
        keepsMovement: kC = !1
      } = CC;
      return (0, wC.b)(!0, zC, cC, kC), (0, IC.d)(yC, zC), zC || gC ? FC : null
    }
  },
  43119: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      d: () => wC,
      h: () => cC
    });
    var IC = zC(81);

    function wC(CC) {
      return yC(CC, kC)
    }

    function cC(CC) {
      return yC(CC, GC)
    }

    function gC(CC) {
      return `${Math.floor(CC/60)}:${String(CC%60).padStart(2,"0")}`
    }

    function yC(CC, FC) {
      const [, zC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        if (0 === CC) return;
        const IC = window.setInterval((() => {
          const IC = FC(CC);
          zC((FC => (null === FC || void 0 === FC ? void 0 : FC.endsAt) === CC && FC.value === IC ? FC : {
            endsAt: CC,
            value: IC
          }))
        }), 250);
        return () => {
          window.clearInterval(IC)
        }
      }), [CC, FC]), FC(CC)
    }

    function kC(CC) {
      return (CC - performance.now()) / 1e3
    }

    function GC(CC) {
      return Math.max(0, Math.ceil(kC(CC)))
    }
  },
  43151: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    const IC = [{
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

    function wC(CC, FC, zC) {
      const wC = Math.abs(CC - FC),
        cC = Date.now() - zC;
      for (const gC of IC)
        if (CC < gC.maxDist) return wC >= gC.hardUpdateDist || cC > gC.timeBetweenSoftChecks && wC >= gC.softUpdateDist;
      return !1
    }
  },
  13789: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => wC
    });
    let IC = null;
    const wC = function(CC) {
        const FC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return IC = FC, () => {
          IC === FC && (IC = null)
        }
      },
      cC = () => {
        var CC;
        return null !== (CC = IC) && void 0 !== CC && CC.canCycle() ? IC.cycle : null
      }
  },
  66367: (CC, FC, zC) => {
    function IC(CC, FC, zC) {
      var IC;
      const {
        width: wC,
        height: cC
      } = zC, gC = null !== (IC = CC.text) && void 0 !== IC ? IC : CC, yC = (gC.x / 100 - .5) * wC, kC = (gC.y / 100 - .5) * cC, GC = wC / 2 - FC.x;
      if (null !== CC.text && Math.abs(yC) <= GC && kC >= FC.top - cC / 2 && kC <= cC / 2 - FC.bottom) return {
        x: gC.x,
        y: gC.y
      };
      const vC = Math.min(0 === yC ? 1 / 0 : GC / Math.abs(yC), kC > 0 ? (cC / 2 - FC.bottom) / kC : kC < 0 ? (FC.top - cC / 2) / kC : 1 / 0);
      return !Number.isFinite(vC) || vC < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + yC * vC / wC * 100,
        y: 50 + kC * vC / cC * 100
      }
    }
    zC.d(FC, {
      c: () => IC
    })
  },
  66023: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC
    });
    const IC = 1e3;

    function wC(CC, FC) {
      const zC = performance.now() + CC;
      return 0 !== FC && Math.abs(zC - FC) < IC ? FC : zC
    }
  },
  66365: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC
    });
    var IC = zC(43151),
      wC = zC(1598),
      cC = zC(1623),
      gC = zC(66143),
      yC = zC(66367);
    class kC {
      constructor(CC, FC) {
        var zC;
        this.classes = CC, this.distanceKey = FC, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.zi = !1, this.KU = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.KU), null === (zC = window.visualViewport) || void 0 === zC || zC.addEventListener("resize", this.KU)
      }
      bindMarker(CC) {
        const FC = this.refs.get(CC);
        if (FC) return FC;
        const zC = FC => {
          var IC;
          null === (IC = this.markers.get(CC)) || void 0 === IC || IC.stopObserving(), this.markers.delete(CC), FC && !this.zi ? (this.markers.set(CC, this.mount(FC)), this.refs.set(CC, zC)) : this.refs.delete(CC)
        };
        return this.refs.set(CC, zC), zC
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(CC) {
        this.render = CC
      }
      update(CC, FC, zC, IC, wC) {
        const cC = this.markers.get(CC);
        cC && (cC.target ??= [0, 0, 0], cC.target[0] = FC, cC.target[1] = zC, cC.target[2] = IC, this.place(cC), this.Kz(cC, wC && Math.hypot(FC - wC[0], zC - wC[1], IC - wC[2])))
      }
      toggleClass(CC, FC, zC) {
        var IC;
        null === (IC = this.markers.get(CC)) || void 0 === IC || IC.root.classList.toggle(FC, zC)
      }
      dispose() {
        var CC;
        this.zi = !0, window.removeEventListener("resize", this.KU), null === (CC = window.visualViewport) || void 0 === CC || CC.removeEventListener("resize", this.KU);
        for (const FC of this.markers.values()) FC.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(CC) {
        const {
          render: FC,
          viewport: zC
        } = this;
        if (!FC || !CC.target) return;
        const IC = (50 - FC.screenBandPct.y) / 100 * zC.height,
          wC = {
            x: CC.halfSize.width + 8,
            top: CC.halfSize.height + 8,
            bottom: CC.halfSize.height + CC.labelsBelow + IC
          },
          cC = FC.projectWorldPosToViewport(CC.target),
          kC = null !== cC && void 0 !== cC ? cC : FC.projectWorldPosToScreenPos(CC.target),
          GC = (0, yC.c)({
            x: kC.x,
            y: kC.y,
            text: cC
          }, wC, zC);
        (0, gC.b)(CC.root, Math.round(100 * GC.x) / 100, Math.round(100 * GC.y) / 100)
      }
      Kz(CC, FC) {
        if (null === FC) return void(null !== CC.metres && (CC.metres = null, CC.distance.textContent = ""));
        const zC = Date.now();
        (null === CC.metres || (0, IC.c)(FC, CC.metres, CC.metresShownAt)) && (CC.metres = Math.round(FC), CC.metresShownAt = zC, CC.distance.textContent = (0, wC.x)(cC.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(CC.metres)
        }))
      }
      mount(CC) {
        const FC = {
            root: CC,
            distance: CC.querySelector(`.${this.classes.distance}`),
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
          zC = CC.querySelector(`.${this.classes.labels}`),
          IC = new ResizeObserver((() => {
            FC.halfSize = {
              width: Math.max(CC.offsetWidth, zC.offsetWidth) / 2,
              height: CC.offsetHeight / 2
            }, FC.labelsBelow = zC.offsetTop + zC.offsetHeight - CC.offsetHeight, this.place(FC)
          }));
        return IC.observe(CC, {
          box: "border-box"
        }), IC.observe(zC, {
          box: "border-box"
        }), FC.stopObserving = () => {
          IC.disconnect()
        }, FC
      }
    }
  },
  66354: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => iF
    });
    const IC = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var wC = zC(81),
      cC = zC(5129),
      gC = zC(66356),
      yC = zC(10675),
      kC = zC(43123),
      GC = zC(2470),
      vC = zC(37);
    const pC = {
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

    function nC(CC) {
      return "launcher" === CC || "melee" === CC || "throwable" === CC ? "none" : "shotgun" === CC ? "cone" : "offset"
    }
    const MC = 32;

    function NC(CC, FC, zC, IC) {
      return {
        tag: "line",
        attrs: {
          x1: CC,
          y1: FC,
          x2: zC,
          y2: IC,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function iC(CC) {
      return {
        tag: "circle",
        attrs: {
          cx: MC,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MC,
          r: CC,
          class: "Fill"
        }
      }
    }

    function tC(CC, FC) {
      return {
        tag: "path",
        attrs: {
          d: CC,
          "stroke-width": FC
        }
      }
    }

    function JC(CC, FC, zC) {
      return {
        tag: "circle",
        attrs: {
          cx: MC,
          cy: MC,
          r: CC,
          "stroke-width": FC,
          class: zC
        }
      }
    }

    function fC(CC, FC, zC) {
      return {
        tag: "text",
        attrs: {
          x: CC,
          y: FC,
          class: "Fill Label"
        },
        text: zC
      }
    }
    const UC = {
      pistol: CC => [NC(MC, MC - CC - 5, MC, MC - CC), NC(MC - CC - 5, MC, MC - CC, MC), NC(MC + CC, MC, MC + CC + 5, MC), iC(1.4)],
      rifle: CC => [NC(MC, MC - CC - 8, MC, MC - CC), NC(MC, MC + CC, MC, MC + CC + 8), NC(MC - CC - 8, MC, MC - CC, MC), NC(MC + CC, MC, MC + CC + 8, MC), iC(1)],
      smg: CC => {
        const FC = Math.PI / 2,
          zC = [];
        for (let gC = 0; gC < 4; gC++) zC.push((wC = gC * FC + .35, cC = (gC + 1) * FC - .35, tC(`M${MC+(IC=6+CC)*Math.cos(wC)} ${MC+IC*Math.sin(wC)} A${IC} ${IC} 0 0 1 ${MC+IC*Math.cos(cC)} ${MC+IC*Math.sin(cC)}`, 2)));
        var IC, wC, cC;
        return [...zC, iC(1.4)]
      },
      shotgun: CC => [JC(CC, 3, "Ring Outline"), JC(CC, 1.5, "Ring")],
      marksman: CC => [tC(`M${26-CC/2} ${39+CC/2} L32 33 L${38+CC/2} ${39+CC/2}`, 2), NC(14 - CC, MC, 24 - CC, MC, 1.5), NC(40 + CC, MC, 50 + CC, MC, 1.5), NC(14 - CC, 30, 14 - CC, 34, 1.5), NC(50 + CC, 30, 50 + CC, 34, 1.5)],
      machineGun: CC => {
        const FC = 10 + CC,
          zC = [];
        for (const [IC, wC] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) zC.push(tC(`M${MC+IC*FC} ${MC+wC*(FC-5)} L${MC+IC*FC} ${MC+wC*FC} L${MC+IC*(FC-5)} ${MC+wC*FC}`, 2));
        return [...zC, NC(MC, 28, MC, 36, 1.5), NC(28, MC, 36, MC, 1.5)]
      },
      launcher: () => [NC(14, 30, 50, 30, 1.5), NC(MC, 24, MC, 52, 1.5), NC(28, 38, 36, 38, 1.5), NC(29, 44, 35, 44, 1.5), NC(30, 50, 34, 50, 1.5), fC(38, 40, "100"), fC(37, 46, "200"), iC(1.4, 30)],
      melee: () => [tC("M32 26 L38 32 L32 38 L26 32 Z", 1.5), iC(1.2)],
      throwable: () => [iC(1.6)]
    };

    function SC(CC) {
      let {
        tag: FC,
        attrs: zC,
        text: IC
      } = CC, wC = `<${FC}`;
      for (const [cC, gC] of Object.entries(zC)) wC += ` ${cC}="${gC}"`;
      return void 0 === IC ? `${wC}/>` : `${wC}>${IC}</${FC}>`
    }

    function PC(CC, FC) {
      return `<svg viewBox="0 0 64 64">${UC[CC](FC).map(SC).join("")}</svg>`
    }

    function WC(CC, FC, zC) {
      const IC = UC[FC](zC);
      for (let wC = 0; wC < IC.length; wC++)
        for (const [FC, zC] of Object.entries(IC[wC].attrs)) {
          const IC = String(zC);
          CC[wC].getAttribute(FC) !== IC && CC[wC].setAttribute(FC, IC)
        }
    }
    class VC {
      constructor(CC, FC) {
        this.api = CC, this.localPlayerId = FC, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = CC => {
          this.element = CC, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, CC && !this.enabled && (CC.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, GC.getRemInPx)()))
        }, this.tokens = [vC.k.subscribe("aimingOverlay", (CC => {
          this.sniperOverlay = "sniper" === CC
        })), vC.k.subscribe("mouseState", (CC => {
          let {
            isDown: FC
          } = CC;
          this.mouseDown = FC
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      gR(CC) {
        CC !== this.enabled && (this.enabled = CC, this.drawnVisible = null, CC || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(CC, FC) {
        var zC, IC;
        if (!this.enabled) return;
        const {
          api: wC
        } = this, cC = wC.isAlive(this.localPlayerId) && null !== (zC = null === (IC = wC.Zq(this.localPlayerId)) || void 0 === IC ? void 0 : IC.name) && void 0 !== zC ? zC : null, gC = (yC = cC) && pC[yC] || null;
        var yC;
        if (this.setOwnsCrosshair(null !== gC), !this.element) return;
        const kC = wC.getHeldGunInaccuracy(),
          GC = null !== kC,
          vC = null !== gC && !this.sniperOverlay && wC.isCrosshairShown();
        if (vC !== this.drawnVisible && (this.drawnVisible = vC, this.element.style.display = vC ? "block" : "none"), !vC) return;
        const MC = GC ? nC(gC) : "none",
          NC = null !== kC && void 0 !== kC ? kC : 0;
        "cone" === MC ? this.drawCone(gC, this.coneRadiusVh(NC, FC) * this.gapPerVh, CC) : (this.coneDrawn = !1, this.draw(gC, "none" === MC ? 2 : this.offsetGap(NC)));
        const iC = !GC && this.mouseDown;
        iC !== this.drawnPressed && (this.drawnPressed = iC, this.element.classList.toggle("Pressed", iC))
      }
      dispose() {
        for (const CC of this.tokens) vC.k.unsubscribe(CC);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(CC, FC) {
        var zC, IC;
        CC !== this.drawnFamily ? (this.drawnFamily = CC, this.drawnGap = FC, this.element.innerHTML = PC(CC, FC), this.shapes = Array.from(null !== (zC = null === (IC = this.element.firstElementChild) || void 0 === IC ? void 0 : IC.children) && void 0 !== zC ? zC : [])) : FC !== this.drawnGap && (this.drawnGap = FC, WC(this.shapes, CC, FC))
      }
      drawCone(CC, FC, zC) {
        CC === this.drawnFamily && this.coneDrawn ? this.shownRadius += (FC - this.shownRadius) * (1 - Math.exp(-zC / 80)) : this.shownRadius = FC, this.coneDrawn = !0, this.draw(CC, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(CC, FC) {
        if (!(FC > 0)) return 1;
        const zC = CC * yC.c / 2;
        return Math.max(50 * Math.tan(zC) / FC, 1)
      }
      offsetGap(CC) {
        const FC = 2 + ((0, kC.f)(CC) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * FC) / 2)
      }
      setOwnsCrosshair(CC) {
        CC !== this.ownsCrosshair && (this.ownsCrosshair = CC, document.body.classList.toggle("FrontlineCustomCrosshair", CC))
      }
    }
    var aC = zC(1420),
      HC = zC.n(aC),
      RC = zC(43102),
      OC = zC(7477),
      bC = zC(1598),
      xC = zC(1981),
      ZC = zC(43119),
      EC = zC(66361),
      QC = zC(66023);
    const DC = "frontlineHudChanged",
      uC = "frontlineScoreboardChanged";
    class qC {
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
      Mn(CC) {
        this.wire = CC, vC.k.sp(DC, CC, !0)
      }
      receiveScoreboard(CC) {
        const FC = "scoreboard" === CC[0] ? (0, QC.e)(CC[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: CC,
          endsAt: FC
        }, vC.k.sp(uC, this.scoreboard, !0)
      }
    }
    var dC = zC(1449);
    const hC = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function TC(CC) {
      let {
        className: FC,
        point: zC
      } = CC;
      const [IC, wC, cC, gC, yC, kC] = zC;
      return (0, dC.jsxs)("div", {
        className: HC()(FC, `Owner-${wC||"None"}`, `Leader-${gC||"None"}`, {
          Contested: yC,
          Here: kC
        }),
        children: [(0, dC.jsx)("span", {
          className: "FrontlinePointLetter",
          children: IC
        }), (0, dC.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${cC}%`
          }
        })]
      })
    }
    const BC = (0, wC.memo)((function(CC) {
      let {
        points: FC,
        markers: zC
      } = CC;
      const {
        t: IC
      } = (0, bC.D)();
      return FC ? (0, dC.jsx)("div", {
        className: "FrontlinePointMarkers",
        children: FC.map((CC => {
          const [FC, , , , , , , wC] = CC;
          return (0, dC.jsxs)("div", {
            ref: zC.points.bindMarker(FC),
            className: "FrontlinePointMarker",
            children: [(0, dC.jsx)(TC, {
              className: "FrontlinePointMarkerTile",
              point: CC
            }), (0, dC.jsxs)("div", {
              className: "FrontlinePointMarkerLabels",
              children: [wC && (0, dC.jsx)("span", {
                className: HC()("FrontlinePointMarkerHomeTurf", `Team-${wC}`),
                children: IC("frontlineHud:homeTurf", {
                  team: IC(hC[wC])
                })
              }), (0, dC.jsx)("span", {
                className: "FrontlinePointMarkerDistance"
              })]
            })]
          }, FC)
        }))
      }) : null
    }));
    var XC = zC(4870);
    const mC = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      LC = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function lC(CC) {
      let {
        hud: FC,
        crosshair: zC,
        damage: IC,
        markers: wC
      } = CC;
      const cC = (0, xC.g)(DC, FC.getWire()),
        gC = (0, xC.g)(uC, FC.getScoreboard());
      return (0, dC.jsxs)(dC.Fragment, {
        children: [(0, dC.jsx)(EC.c, {
          controller: IC
        }), (0, dC.jsx)(BC, {
          points: "scoreboard" === gC.wire[0] ? gC.wire[6] : null,
          markers: wC
        }), (0, dC.jsx)(sC, {
          view: gC
        }), (0, dC.jsx)("div", {
          className: "FrontlineReticle",
          ref: zC.bindElement
        }), (0, dC.jsx)(RC.e, {
          children: (0, dC.jsx)(eC, {
            wire: cC
          })
        })]
      })
    }
    const eC = (0, wC.memo)((function(CC) {
        let {
          wire: FC
        } = CC;
        const {
          t: zC
        } = (0, bC.D)();
        if ("capture" === FC[0]) {
          const [, CC, IC, wC, cC, gC, yC] = FC, kC = Math.round(wC / 100 * 24);
          return (0, dC.jsxs)("div", {
            className: HC()("FrontlinePlate", `Status-${IC}`, `Leader-${cC||"None"}`),
            children: [(0, dC.jsx)(AC, {}), (0, dC.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, dC.jsx)("span", {
                className: "FrontlineObjective",
                children: CC
              }), (0, dC.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, dC.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: zC("frontlineHud:objective", {
                    point: CC,
                    friendly: gC,
                    enemy: yC
                  })
                }), (0, dC.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: zC(mC[IC])
                })]
              }), (0, dC.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(wC).padStart(3, "0"), (0, dC.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, dC.jsx)(KC, {
              segments: 24,
              lit: kC
            })]
          })
        }
        if ("alert" === FC[0]) {
          const [, CC, IC, wC] = FC;
          return (0, dC.jsxs)("div", {
            className: HC()("FrontlinePlate", "FrontlineAlert", `Tone-${wC}`),
            children: [(0, dC.jsx)(AC, {}), (0, dC.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: zC(LC[CC])
            }), (0, dC.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: IC
            })]
          })
        }
        return null
      })),
      sC = (0, wC.memo)((function(CC) {
        let {
          view: FC
        } = CC;
        const {
          t: zC
        } = (0, bC.D)(), IC = (0, wC.useRef)(null), cC = rC(IC, "scoreboard" === FC.wire[0]);
        if ("scoreboard" !== FC.wire[0]) return null;
        const [, gC, yC, kC, GC, , vC] = FC.wire, pC = "Red" === gC ? "Blue" : "Red";
        return (0, dC.jsxs)("div", {
          className: HC()("FrontlineScoreboardContainer", {
            Below: cC
          }),
          children: [(0, dC.jsxs)("div", {
            ref: IC,
            className: "FrontlineScoreboard",
            children: [(0, dC.jsx)(AC, {}), (0, dC.jsx)(jC, {
              team: gC,
              tickets: yC,
              goal: GC,
              side: "Friendly"
            }), (0, dC.jsx)("div", {
              className: "FrontlinePoints",
              children: vC.map((CC => (0, dC.jsx)(TC, {
                className: "FrontlinePoint",
                point: CC
              }, CC[0])))
            }), (0, dC.jsx)(jC, {
              team: pC,
              tickets: kC,
              goal: GC,
              side: "Enemy"
            })]
          }), (0, dC.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, dC.jsx)(YC, {
              endsAt: FC.endsAt
            }), (0, dC.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: zC("frontlineHud:ticketGoal", {
                goal: GC
              })
            })]
          })]
        })
      }));

    function jC(CC) {
      let {
        team: FC,
        tickets: zC,
        goal: IC,
        side: wC
      } = CC;
      const {
        t: cC
      } = (0, bC.D)(), gC = String(zC).padStart(3, "0"), yC = gC.search(/[1-9]/), kC = -1 === yC ? gC : gC.slice(0, yC), GC = Math.min(20, Math.floor(zC / IC * 20));
      return (0, dC.jsxs)("div", {
        className: HC()("FrontlineTeamScore", wC, `Team-${FC}`),
        children: [(0, dC.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, dC.jsx)("span", {
            className: "Lead",
            children: kC
          }), -1 !== yC && gC.slice(yC)]
        }), (0, dC.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, dC.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: cC(hC[FC])
          }), (0, dC.jsx)(KC, {
            segments: 20,
            lit: GC
          })]
        })]
      })
    }

    function KC(CC) {
      let {
        segments: FC,
        lit: zC
      } = CC;
      return (0, dC.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: FC
        }, ((CC, FC) => (0, dC.jsx)("i", {
          className: HC()({
            Lit: FC < zC
          })
        }, FC)))
      })
    }

    function YC(CC) {
      let {
        endsAt: FC
      } = CC;
      const zC = (0, ZC.h)(FC);
      return (0, dC.jsx)("div", {
        className: HC()("FrontlineClock", {
          Urgent: zC <= 60
        }),
        children: (0, ZC.b)(zC)
      })
    }

    function rC(CC, FC) {
      const [zC, IC] = (0, wC.useState)(!1);
      return (0, wC.useLayoutEffect)((() => {
        const FC = CC.current;
        if (!FC) return;
        const zC = document.querySelector(OC.G),
          wC = document.querySelector(`.${OC.J}`),
          cC = () => {
            var CC;
            const cC = FC.querySelector(".FrontlineTeamTrack"),
              gC = (0, GC.getRemInPx)(),
              yC = FC.getBoundingClientRect().width - 2 * (null !== (CC = null === cC || void 0 === cC ? void 0 : cC.getBoundingClientRect().width) && void 0 !== CC ? CC : 0),
              kC = window.innerWidth / 2,
              vC = zC ? zC.getBoundingClientRect().right : 0,
              pC = wC ? wC.getBoundingClientRect().left : window.innerWidth,
              nC = Math.min(kC - vC, pC - kC) - OC.y - yC / 2,
              MC = nC < 6 * gC,
              NC = MC ? (window.innerWidth - yC) / 2 - OC.y : nC;
            FC.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(NC,14*gC)))}px`), IC(MC)
          };
        cC();
        const gC = new ResizeObserver(cC);
        for (const CC of [FC, zC, wC]) CC && gC.observe(CC);
        const yC = (0, XC.n)(cC);
        return () => {
          gC.disconnect(), yC()
        }
      }), [CC, FC]), zC
    }

    function AC() {
      return (0, dC.jsxs)(dC.Fragment, {
        children: [(0, dC.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, dC.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var oC = zC(66365);
    class CF {
      constructor(CC) {
        this.hud = CC, this.points = new oC.d({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(CC, FC) {
        this.points.setRender(CC);
        const zC = this.hud.getScoreboard().wire;
        if ("scoreboard" === zC[0] && this.points.hasMarkers())
          for (const [IC, , , , , , wC] of zC[6]) wC && this.points.update(IC, wC[0], wC[1] + 2.5, wC[2], FC)
      }
    }
    var FF = zC(10378),
      zF = zC(1858);
    const IF = "frontlineRoundEndChanged";
    class wF {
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
      Mn(CC) {
        const FC = "roundEnd" === CC[0] ? performance.now() + CC[5] : 0;
        this.view = {
          wire: CC,
          key: this.view.key + 1,
          endsAt: FC
        }, vC.k.sp(IF, this.view, !0)
      }
    }
    var cF = zC(4927);
    const gF = (0, wC.lazy)((() => (0, zF.b)(Promise.all([zC.e(330), zC.e(296)]).then((() => zC(68670))), (CC => CC.FrontlineMvpLineup)))),
      yF = [4800, 4e3, 3200],
      kF = [1, 0, 2],
      GF = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      vF = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function pF(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, xC.g)(IF, FC.getView()),
        IC = (0, ZC.d)(zC.endsAt);
      return "roundEnd" !== zC.wire[0] || 1e3 * IC < -2e3 ? null : (0, dC.jsx)(nF, {
        wire: zC.wire,
        secondsLeft: Math.max(0, Math.ceil(IC))
      }, zC.key)
    }
    const nF = (0, wC.memo)((function(CC) {
      let {
        wire: FC,
        secondsLeft: zC
      } = CC;
      const {
        t: cC
      } = (0, bC.D)();
      (0, wC.useEffect)((() => (0, cF.d)()), []);
      const [, gC, yC, kC, GC, , vC, pC] = FC, nC = (0, wC.useMemo)((() => kF.filter((CC => CC < pC.length))), [pC]), MC = (0, wC.useMemo)((() => nC.map((CC => {
        const [, , , , , FC, zC] = pC[CC];
        return {
          cosmetics: IC.map(((CC, zC) => [CC, FC[zC]])),
          size: 0 === CC ? 1.15 : .85,
          heldGun: {
            name: zC,
            aimed: 0 === CC
          },
          showAfterMs: yF[CC]
        }
      }))), [pC, nC]);
      return (0, dC.jsxs)("div", {
        className: HC()("FrontlineRoundEnd", `Result-${gC}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, dC.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, dC.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, dC.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, dC.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, dC.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (NC = cC(GF[gC]), /\p{Script=Arabic}/u.test(NC) ? [NC] : (0, FF.e)(NC)).map(((CC, FC) => (0, dC.jsx)("span", {
              style: {
                "--letter": FC
              },
              children: CC
            }, FC)))]
          }), (0, dC.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [yC && "victory" === gC && (0, dC.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: cC("frontlineRoundEnd:comeback")
            }), (0, dC.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, dC.jsx)("b", {
                className: "Friendly",
                children: kC
              }), " \u2013 ", (0, dC.jsx)("b", {
                className: "Enemy",
                children: GC
              })]
            })]
          })]
        }), nC.length > 0 && (0, dC.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": nC.length
          },
          children: [(0, dC.jsx)(wC.Suspense, {
            fallback: null,
            children: (0, dC.jsx)(gF, {
              className: "FrontlineRoundEndLineup",
              players: MC
            })
          }), nC.map((CC => (0, dC.jsx)(MF, {
            mvp: pC[CC],
            place: CC
          }, CC)))]
        }), (0, dC.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: cC("frontlineRoundEnd:nextFront", {
            map: vC,
            seconds: String(zC)
          })
        })]
      });
      var NC
    }));

    function MF(CC) {
      let {
        mvp: FC,
        place: zC
      } = CC;
      const {
        t: IC
      } = (0, bC.D)(), [wC, cC, gC, yC, kC] = FC, [GC, vC] = IC(NF(gC, yC), {
        name: "\0",
        count: yC.toLocaleString()
      }).split("\0");
      return (0, dC.jsxs)("div", {
        className: HC()("FrontlineMvpCard", `Place-${zC+1}`, `Team-${cC}`),
        style: {
          "--revealMs": `${yF[zC]}ms`
        },
        children: [(0, dC.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, dC.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, dC.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: IC(vF[zC])
        }), (0, dC.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [GC, (0, dC.jsx)("span", {
            className: "FrontlineMvpName",
            children: wC
          }), vC]
        }), (0, dC.jsx)("div", {
          className: "FrontlineMvpKit",
          children: kC
        })]
      })
    }

    function NF(CC, FC) {
      return 1 === FC && "damage" !== CC ? `frontlineRoundEnd:${CC}One` : `frontlineRoundEnd:${CC}`
    }
    const iF = function(CC, FC, zC, IC) {
      let {
        localPlayerId: yC
      } = IC;
      const kC = new qC,
        GC = new wF;
      let vC = null,
        pC = null,
        nC = null,
        MC = null,
        NC = null,
        iC = [!1, !1];
      const tC = () => {
        var CC, FC;
        const [zC, IC] = iC;
        null === (CC = pC) || void 0 === CC || CC.gR(!zC), null === (FC = nC) || void 0 === FC || FC.gR(!IC)
      };
      return {
        onCreate: CC => {
          vC = CC, pC = new VC(CC, yC), nC = new gC.c(CC, yC), MC = new CF(kC), tC(), NC = (0, cC.R)((0, wC.createElement)(wC.Fragment, null, (0, wC.createElement)(lC, {
            hud: kC,
            crosshair: pC,
            damage: nC,
            markers: MC
          }), (0, wC.createElement)(pF, {
            controller: GC
          })))
        },
        onClose: () => {
          var CC, FC, zC, IC;
          null === (CC = NC) || void 0 === CC || CC(), null === (FC = pC) || void 0 === FC || FC.dispose(), pC = null, null === (zC = nC) || void 0 === zC || zC.dispose(), nC = null, null === (IC = MC) || void 0 === IC || IC.points.dispose(), MC = null, vC = null
        },
        onAfterRender: (CC, FC) => {
          var zC, IC, wC, cC, gC;
          null === (zC = pC) || void 0 === zC || zC.frame(CC, FC.tanHalfFovY), null === (IC = nC) || void 0 === IC || IC.frame(FC.cameraHeading), null === (wC = MC) || void 0 === wC || wC.frame(FC, null !== (cC = null === (gC = vC) || void 0 === gC ? void 0 : gC.getPositionView(yC)) && void 0 !== cC ? cC : null)
        },
        onReceivedMessageFromServer: (CC, FC) => {
          "frontlineHud" === CC ? kC.Mn(FC) : "frontlineScoreboard" === CC ? kC.receiveScoreboard(FC) : "frontlineRoundEnd" === CC ? GC.Mn(FC) : "frontlinePrefs" === CC && (iC = FC, tC())
        }
      }
    }
  },
  66361: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC
    });
    var IC = zC(81),
      wC = zC(1449);
    const cC = (0, IC.memo)((function(CC) {
      let {
        controller: FC
      } = CC;
      return (0, wC.jsxs)("div", {
        className: "DamageFeedback",
        ref: FC.bindElement,
        children: [(0, wC.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, wC.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, wC.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66356: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC
    });
    var IC = zC(5107),
      wC = zC(37);
    const cC = "DamageFeedbackArcsShown",
      gC = "DamageFeedbackLowShown",
      yC = .45,
      kC = .2;
    class GC {
      constructor(CC, FC) {
        let {
          arcs: zC = !0,
          edgeGlow: IC = !0,
          lowHealthShade: cC = !0,
          enabled: gC = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = CC, this.localPlayerId = FC, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.UC = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = CC => {
          var FC, zC;
          this.clearHits(), this.root = CC, this.lowLayer = null !== (FC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".DamageFeedbackLow")) && void 0 !== FC ? FC : null, this.arcLayer = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".DamageFeedbackArcs")) && void 0 !== zC ? zC : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: zC,
          edgeGlow: IC,
          lowHealthShade: cC
        }, this.enabled = gC, this.token = wC.k.subscribe("damagedByOtherPlayer", (CC => {
          let {
            direction: FC,
            JC: zC
          } = CC;
          this.onHurt(FC, zC)
        })), this.syncHealth(), this.showBodyClasses()
      }
      gR(CC) {
        CC !== this.enabled && (this.enabled = CC, this.showBodyClasses(), CC || this.clearHits(), this.showRoot())
      }
      frame(CC) {
        this.syncHealth(), this.cameraHeading = CC;
        for (const FC of this.arcs) this.drawArcAngle(FC)
      }
      dispose() {
        wC.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(cC, gC)
      }
      showBodyClasses() {
        document.body.classList.toggle(cC, this.enabled && this.parts.arcs), document.body.classList.toggle(gC, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var CC;
        const FC = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          zC = null !== (CC = null === FC || void 0 === FC ? void 0 : FC.watchingId) && void 0 !== CC ? CC : null;
        zC !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = zC);
        const wC = (0, IC.f)(FC, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          cC = (0, IC.f)(FC, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          gC = (0, IC.f)(FC, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(wC, this.readHealth) && Object.is(cC, this.readShield) && Object.is(gC, this.readMaxHealth)) return;
        if (this.readHealth = wC, this.readShield = cC, this.readMaxHealth = gC, null === wC || void 0 === wC || !gC) return this.lastHealthPool = null, this.maxHealth = null, this.UC = 1, this.dead = !1, void this.drawLow();
        const yC = wC + (null !== cC && void 0 !== cC ? cC : 0);
        if (null !== this.lastHealthPool && yC < this.lastHealthPool) {
          const CC = performance.now(),
            FC = (this.lastHealthPool - yC) / gC;
          this.lastDrop = CC - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + FC,
            at: this.lastDrop.at
          } : {
            frac: FC,
            at: CC
          }
        }
        this.dead = wC <= 0, this.dead && this.clearHits(), this.lastHealthPool = yC, this.maxHealth = gC, this.UC = wC > 0 ? wC / gC : 1, this.drawLow()
      }
      onHurt(CC, FC) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const zC = Math.min(1, this.takeDamageFrac(FC) / .3);
        null !== CC && this.parts.arcs && this.showArc(CC, zC), this.parts.edgeGlow && this.flashEdge(null === CC ? null : CC - this.cameraHeading, .4 + .6 * zC)
      }
      takeDamageFrac(CC) {
        if (void 0 !== CC && this.maxHealth) return CC / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: FC
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, FC
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const CC = nC((yC - this.UC) / .25),
          FC = nC((kC - this.UC) / .15000000000000002),
          zC = this.UC < yC;
        this.lowLayer.classList.toggle("Active", zC), this.lowLayer.classList.toggle("Critical", this.UC < kC), this.lowLayer.style.opacity = String(zC ? .55 + .3 * CC + .15 * FC : 0)
      }
      showArc(CC, FC) {
        var zC, IC;
        if (!this.arcLayer) return;
        let wC = this.arcs.find((FC => pC(FC.direction, CC) < .6));
        if (!wC) {
          const FC = document.createElement("div");
          FC.className = "DamageFeedbackArc", FC.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(FC), wC = {
            element: FC,
            direction: CC,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(wC)
        }
        wC.direction = CC, this.drawArcAngle(wC);
        const cC = wC.fade ? Number(getComputedStyle(wC.element).opacity) : 0;
        null === (zC = wC.fade) || void 0 === zC || zC.cancel(), null === (IC = wC.pop) || void 0 === IC || IC.cancel(), wC.element.style.opacity = "1";
        const gC = wC.element.animate([{
          opacity: cC
        }, {
          opacity: 1
        }], 144);
        wC.fade = gC, wC.pop = wC.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * FC
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const yC = wC;
        gC.onfinish = () => {
          if (yC.fade !== gC) return;
          const CC = yC.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          CC.startTime = gC.startTime, yC.fade = CC, CC.onfinish = () => {
            yC.fade === CC && (yC.element.remove(), MC(this.arcs, yC))
          }
        }
      }
      drawArcAngle(CC) {
        const FC = CC.direction - this.cameraHeading;
        (null === CC.drawnAngle || Math.abs(FC - CC.drawnAngle) > .005) && (CC.drawnAngle = FC, CC.element.style.rotate = `${FC}rad`)
      }
      flashEdge(CC, FC) {
        var zC, IC, wC;
        if (!this.root) return;
        let cC = this.flashes.find((FC => null === FC.angle || null === CC ? FC.angle === CC : pC(FC.angle, CC) < .5));
        if (!cC) {
          const FC = document.createElement("div");
          FC.className = "DamageFeedbackFlash";
          const zC = FC.appendChild(document.createElement("div"));
          zC.className = "DamageFeedbackFlashGlow", this.root.insertBefore(FC, this.arcLayer), cC = {
            element: FC,
            glow: zC,
            angle: CC,
            level: 0,
            animation: null
          }, this.flashes.push(cC)
        }
        const gC = null === (zC = cC.animation) || void 0 === zC || null === (IC = zC.effect) || void 0 === IC ? void 0 : IC.getComputedTiming().progress,
          yC = null === gC || void 0 === gC ? 0 : cC.level * (1 - gC);
        cC.level = Math.min(1, Math.max(FC, yC + .6 * FC)), cC.angle = CC;
        const {
          x: kC,
          y: GC,
          rx: nC,
          ry: NC
        } = vC(CC, cC.level), {
          style: iC
        } = cC.glow;
        cC.glow.classList.toggle("Everywhere", null === CC), iC.setProperty("--glowX", `${kC}px`), iC.setProperty("--glowY", `${GC}px`), iC.setProperty("--glowRx", `${nC}px`), iC.setProperty("--glowRy", `${NC}px`), cC.element.style.transformOrigin = `${kC}px ${GC}px`, null === (wC = cC.animation) || void 0 === wC || wC.cancel();
        const tC = cC.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: cC.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * cC.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * cC.level
        });
        cC.animation = tC;
        const JC = cC;
        tC.onfinish = () => {
          JC.animation === tC && (JC.element.remove(), MC(this.flashes, JC))
        }
      }
      clearHits() {
        for (const IC of this.arcs) {
          var CC, FC;
          null === (CC = IC.fade) || void 0 === CC || CC.cancel(), IC.fade = null, null === (FC = IC.pop) || void 0 === FC || FC.cancel(), IC.element.remove()
        }
        this.arcs.length = 0;
        for (const IC of this.flashes) {
          var zC;
          null === (zC = IC.animation) || void 0 === zC || zC.cancel(), IC.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function vC(CC, FC) {
      const zC = window.innerWidth,
        IC = window.innerHeight;
      if (null === CC) return {
        x: zC / 2,
        y: IC / 2,
        rx: 0,
        ry: 0
      };
      const wC = Math.sin(CC),
        cC = -Math.cos(CC),
        gC = zC / 2 / Math.max(1e-6, Math.abs(wC)),
        yC = IC / 2 / Math.max(1e-6, Math.abs(cC)),
        kC = Math.min(gC, yC),
        GC = IC / 100 * (.85 + .25 * FC),
        vC = gC <= yC;
      return {
        x: Math.round(zC / 2 + wC * kC),
        y: Math.round(IC / 2 + cC * kC),
        rx: Math.round((vC ? 30 : 74) * GC),
        ry: Math.round((vC ? 58 : 26) * GC)
      }
    }

    function pC(CC, FC) {
      return Math.abs(Math.atan2(Math.sin(CC - FC), Math.cos(CC - FC)))
    }

    function nC(CC) {
      return Math.max(0, Math.min(1, CC))
    }

    function MC(CC, FC) {
      const zC = CC.indexOf(FC); - 1 !== zC && CC.splice(zC, 1)
    }
  },
  10378: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC
    });
    const IC = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function wC(CC) {
      return null === IC ? Array.from(CC) : Array.from(IC.segment(CC), (CC => {
        let {
          segment: FC
        } = CC;
        return FC
      }))
    }
  },
  66143: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => cC
    });
    const IC = new WeakMap;

    function wC(CC) {
      let FC = IC.get(CC);
      return FC || (FC = {
        hidden: CC.hidden,
        x: NaN,
        y: NaN
      }, IC.set(CC, FC)), FC
    }

    function cC(CC, FC) {
      const zC = wC(CC);
      zC.hidden !== FC && (zC.hidden = FC, CC.hidden = FC)
    }

    function gC(CC, FC, zC) {
      const IC = wC(CC);
      IC.x === FC && IC.y === zC || (IC.x = FC, IC.y = zC, CC.style.translate = `${FC}vw ${zC}vh`)
    }
  },
  10852: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = {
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
for (const CC in modules) Object.freeze(modules[CC]);