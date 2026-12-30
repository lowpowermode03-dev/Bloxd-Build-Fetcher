export const id = 20;
export const ids = [20];
export const modules = {
  43128: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD,
      e: () => eD,
      f: () => SD,
      i: () => WD,
      k: () => yD,
      o: () => bD,
      q: () => VD
    });
    var cD = aD(40062),
      mD = aD(4997),
      kD = aD(5e3),
      TD = aD(13602),
      vD = aD(2e3),
      nD = aD(7410),
      sD = aD(70),
      ID = aD(85),
      uD = aD(1435);

    function yD() {
      var DD;
      return (0, vD.i)(mD.g, (0, mD.D)()), (0, uD.jsx)(uD.Fragment, {
        children: null === (DD = (0, mD.D)()) || void 0 === DD ? void 0 : DD.content
      })
    }

    function SD(DD) {
      var ED;
      let {
        show: aD
      } = DD;
      (0, vD.i)(mD.g, (0, mD.D)());
      const nD = null === (ED = (0, mD.D)()) || void 0 === ED ? void 0 : ED.menu;
      return (0, sD.useEffect)((() => {
        var DD;
        aD || (null === nD || void 0 === nD || null === (DD = nD.onClose) || void 0 === DD || DD.call(nD), (0, kD.q)())
      }), [aD, nD]), (0, sD.useEffect)((() => aD ? (0, TD.f)(kD.w, kD.e) : void 0), [aD]), (0, uD.jsx)(cD.e, {
        showing: aD,
        globallyUniqueKey: "clientGameMenu",
        children: null === nD || void 0 === nD ? void 0 : nD.content
      })
    }
    const CD = new Map;

    function FD(DD) {
      let ED = CD.get(DD);
      return ED || (ED = new nD.d, CD.set(DD, ED)), ED
    }

    function jD(DD) {
      let {
        placement: ED = "bottom"
      } = DD;
      const aD = (0, sD.useRef)(null);
      return (0, sD.useLayoutEffect)((() => FD(ED).claim(aD.current)), [ED]), (0, uD.jsx)("div", {
        ref: aD,
        id: `clientGameHud-${ED}`,
        style: {
          display: "contents"
        }
      })
    }

    function VD(DD) {
      return (0, nD.h)(FD(DD))
    }

    function eD(DD) {
      let {
        children: ED,
        placement: aD = "bottom"
      } = DD;
      const cD = VD(aD);
      return cD ? (0, ID.createPortal)(ED, cD) : null
    }
    const bD = new nD.d;

    function WD() {
      const DD = (0, nD.h)(bD);
      return (0, uD.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === DD ? void 0 : {
          "--top-hud-floor": `${DD}px`
        },
        children: (0, uD.jsx)(jD, {
          placement: "topCentre"
        })
      })
    }
  },
  40062: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    var cD = aD(7705),
      mD = aD(7689);

    function kD(DD) {
      let {
        children: ED,
        showing: aD,
        globallyUniqueKey: kD,
        alwaysMountChildren: TD = !1,
        doGameplayStartStopOnShow: vD = !0,
        keepsMovement: nD = !1
      } = DD;
      return (0, mD.c)(!0, aD, kD, nD), (0, cD.d)(vD, aD), aD || TD ? ED : null
    }
  },
  43139: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      e: () => mD,
      i: () => kD
    });
    var cD = aD(70);

    function mD(DD) {
      return vD(DD, nD)
    }

    function kD(DD) {
      return vD(DD, sD)
    }

    function TD(DD) {
      return `${Math.floor(DD/60)}:${String(DD%60).padStart(2,"0")}`
    }

    function vD(DD, ED) {
      const [, aD] = (0, cD.useState)(null);
      return (0, cD.useEffect)((() => {
        if (0 === DD) return;
        const cD = window.setInterval((() => {
          const cD = ED(DD);
          aD((ED => (null === ED || void 0 === ED ? void 0 : ED.endsAt) === DD && ED.value === cD ? ED : {
            endsAt: DD,
            value: cD
          }))
        }), 250);
        return () => {
          window.clearInterval(cD)
        }
      }), [DD, ED]), ED(DD)
    }

    function nD(DD) {
      return (DD - performance.now()) / 1e3
    }

    function sD(DD) {
      return Math.max(0, Math.ceil(nD(DD)))
    }
  },
  43161: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD
    });
    const cD = [{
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

    function mD(DD, ED, aD) {
      const mD = Math.abs(DD - ED),
        kD = Date.now() - aD;
      for (const TD of cD)
        if (DD < TD.maxDist) return mD >= TD.hardUpdateDist || kD > TD.timeBetweenSoftChecks && mD >= TD.softUpdateDist;
      return !1
    }
  },
  13602: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      f: () => mD
    });
    let cD = null;
    const mD = function(DD) {
        const ED = {
          cycle: DD,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return cD = ED, () => {
          cD === ED && (cD = null)
        }
      },
      kD = () => {
        var DD;
        return null !== (DD = cD) && void 0 !== DD && DD.canCycle() ? cD.cycle : null
      }
  },
  66619: (DD, ED, aD) => {
    function cD(DD, ED, aD) {
      var cD;
      const {
        width: mD,
        height: kD
      } = aD, TD = null !== (cD = DD.text) && void 0 !== cD ? cD : DD, vD = (TD.x / 100 - .5) * mD, nD = (TD.y / 100 - .5) * kD, sD = mD / 2 - ED.x;
      if (null !== DD.text && Math.abs(vD) <= sD && nD >= ED.top - kD / 2 && nD <= kD / 2 - ED.bottom) return {
        x: TD.x,
        y: TD.y
      };
      const ID = Math.min(0 === vD ? 1 / 0 : sD / Math.abs(vD), nD > 0 ? (kD / 2 - ED.bottom) / nD : nD < 0 ? (ED.top - kD / 2) / nD : 1 / 0);
      return !Number.isFinite(ID) || ID < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + vD * ID / mD * 100,
        y: 50 + nD * ID / kD * 100
      }
    }
    aD.d(ED, {
      c: () => cD
    })
  },
  66301: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD
    });
    const cD = 1e3;

    function mD(DD, ED) {
      const aD = performance.now() + DD;
      return 0 !== ED && Math.abs(aD - ED) < cD ? ED : aD
    }
  },
  66614: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD
    });
    var cD = aD(43161),
      mD = aD(1522),
      kD = aD(1559),
      TD = aD(66401),
      vD = aD(66619);
    class nD {
      constructor(DD, ED) {
        var aD;
        this.classes = DD, this.distanceKey = ED, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.ZC = !1, this.cW = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.cW), null === (aD = window.visualViewport) || void 0 === aD || aD.addEventListener("resize", this.cW)
      }
      bindMarker(DD) {
        const ED = this.refs.get(DD);
        if (ED) return ED;
        const aD = ED => {
          var cD;
          null === (cD = this.markers.get(DD)) || void 0 === cD || cD.stopObserving(), this.markers.delete(DD), ED && !this.ZC ? (this.markers.set(DD, this.mount(ED)), this.refs.set(DD, aD)) : this.refs.delete(DD)
        };
        return this.refs.set(DD, aD), aD
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(DD) {
        this.render = DD
      }
      update(DD, ED, aD, cD, mD) {
        const kD = this.markers.get(DD);
        kD && (kD.target ??= [0, 0, 0], kD.target[0] = ED, kD.target[1] = aD, kD.target[2] = cD, this.place(kD), this.PD(kD, mD && Math.hypot(ED - mD[0], aD - mD[1], cD - mD[2])))
      }
      toggleClass(DD, ED, aD) {
        var cD;
        null === (cD = this.markers.get(DD)) || void 0 === cD || cD.root.classList.toggle(ED, aD)
      }
      dispose() {
        var DD;
        this.ZC = !0, window.removeEventListener("resize", this.cW), null === (DD = window.visualViewport) || void 0 === DD || DD.removeEventListener("resize", this.cW);
        for (const ED of this.markers.values()) ED.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(DD) {
        const {
          render: ED,
          viewport: aD
        } = this;
        if (!ED || !DD.target) return;
        const cD = (50 - ED.screenBandPct.y) / 100 * aD.height,
          mD = {
            x: DD.halfSize.width + 8,
            top: DD.halfSize.height + 8,
            bottom: DD.halfSize.height + DD.labelsBelow + cD
          },
          kD = ED.projectWorldPosToViewport(DD.target),
          nD = null !== kD && void 0 !== kD ? kD : ED.projectWorldPosToScreenPos(DD.target),
          sD = (0, vD.c)({
            x: nD.x,
            y: nD.y,
            text: kD
          }, mD, aD);
        (0, TD.c)(DD.root, Math.round(100 * sD.x) / 100, Math.round(100 * sD.y) / 100)
      }
      PD(DD, ED) {
        if (null === ED) return void(null !== DD.metres && (DD.metres = null, DD.distance.textContent = ""));
        const aD = Date.now();
        (null === DD.metres || (0, cD.c)(ED, DD.metres, DD.metresShownAt)) && (DD.metres = Math.round(ED), DD.metresShownAt = aD, DD.distance.textContent = (0, mD.z)(kD.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(DD.metres)
        }))
      }
      mount(DD) {
        const ED = {
            root: DD,
            distance: DD.querySelector(`.${this.classes.distance}`),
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
          aD = DD.querySelector(`.${this.classes.labels}`),
          cD = new ResizeObserver((() => {
            ED.halfSize = {
              width: Math.max(DD.offsetWidth, aD.offsetWidth) / 2,
              height: DD.offsetHeight / 2
            }, ED.labelsBelow = aD.offsetTop + aD.offsetHeight - DD.offsetHeight, this.place(ED)
          }));
        return cD.observe(DD, {
          box: "border-box"
        }), cD.observe(aD, {
          box: "border-box"
        }), ED.stopObserving = () => {
          cD.disconnect()
        }, ED
      }
    }
  },
  66604: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => sE
    });
    const cD = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var mD = aD(70),
      kD = aD(4997),
      TD = aD(66607),
      vD = aD(10498),
      nD = aD(43145),
      sD = aD(2478),
      ID = aD(28);
    const uD = {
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
    const yD = 32;

    function SD(DD, ED, aD, cD) {
      return {
        tag: "line",
        attrs: {
          x1: DD,
          y1: ED,
          x2: aD,
          y2: cD,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function CD(DD) {
      return {
        tag: "circle",
        attrs: {
          cx: yD,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yD,
          r: DD,
          class: "Fill"
        }
      }
    }

    function FD(DD, ED) {
      return {
        tag: "path",
        attrs: {
          d: DD,
          "stroke-width": ED
        }
      }
    }

    function jD(DD, ED, aD) {
      return {
        tag: "circle",
        attrs: {
          cx: yD,
          cy: yD,
          r: DD,
          "stroke-width": ED,
          class: aD
        }
      }
    }

    function VD(DD, ED, aD) {
      return {
        tag: "text",
        attrs: {
          x: DD,
          y: ED,
          class: "Fill Label"
        },
        text: aD
      }
    }
    const eD = {
      pistol: DD => [SD(yD, yD - DD - 5, yD, yD - DD), SD(yD - DD - 5, yD, yD - DD, yD), SD(yD + DD, yD, yD + DD + 5, yD), CD(1.4)],
      rifle: DD => [SD(yD, yD - DD - 8, yD, yD - DD), SD(yD, yD + DD, yD, yD + DD + 8), SD(yD - DD - 8, yD, yD - DD, yD), SD(yD + DD, yD, yD + DD + 8, yD), CD(1)],
      smg: DD => {
        const ED = Math.PI / 2,
          aD = [];
        for (let TD = 0; TD < 4; TD++) aD.push((mD = TD * ED + .35, kD = (TD + 1) * ED - .35, FD(`M${yD+(cD=6+DD)*Math.cos(mD)} ${yD+cD*Math.sin(mD)} A${cD} ${cD} 0 0 1 ${yD+cD*Math.cos(kD)} ${yD+cD*Math.sin(kD)}`, 2)));
        var cD, mD, kD;
        return [...aD, CD(1.4)]
      },
      shotgun: DD => [jD(DD, 3, "Ring Outline"), jD(DD, 1.5, "Ring")],
      marksman: DD => [FD(`M${26-DD/2} ${39+DD/2} L32 33 L${38+DD/2} ${39+DD/2}`, 2), SD(14 - DD, yD, 24 - DD, yD, 1.5), SD(40 + DD, yD, 50 + DD, yD, 1.5), SD(14 - DD, 30, 14 - DD, 34, 1.5), SD(50 + DD, 30, 50 + DD, 34, 1.5)],
      machineGun: DD => {
        const ED = 10 + DD,
          aD = [];
        for (const [cD, mD] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) aD.push(FD(`M${yD+cD*ED} ${yD+mD*(ED-5)} L${yD+cD*ED} ${yD+mD*ED} L${yD+cD*(ED-5)} ${yD+mD*ED}`, 2));
        return [...aD, SD(yD, 28, yD, 36, 1.5), SD(28, yD, 36, yD, 1.5)]
      },
      launcher: () => [SD(14, 30, 50, 30, 1.5), SD(yD, 24, yD, 52, 1.5), SD(28, 38, 36, 38, 1.5), SD(29, 44, 35, 44, 1.5), SD(30, 50, 34, 50, 1.5), VD(38, 40, "100"), VD(37, 46, "200"), CD(1.4, 30)],
      melee: () => [FD("M32 26 L38 32 L32 38 L26 32 Z", 1.5), CD(1.2)],
      throwable: () => [CD(1.6)]
    };

    function bD(DD) {
      let {
        tag: ED,
        attrs: aD,
        text: cD
      } = DD, mD = `<${ED}`;
      for (const [kD, TD] of Object.entries(aD)) mD += ` ${kD}="${TD}"`;
      return void 0 === cD ? `${mD}/>` : `${mD}>${cD}</${ED}>`
    }
    class WD {
      constructor(DD, ED) {
        this.api = DD, this.localPlayerId = ED, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = DD => {
          this.element = DD, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, DD && !this.enabled && (DD.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, sD.getRemInPx)()))
        }, this.tokens = [ID.l.subscribe("aimingOverlay", (DD => {
          this.sniperOverlay = "sniper" === DD
        })), ID.l.subscribe("mouseState", (DD => {
          let {
            isDown: ED
          } = DD;
          this.mouseDown = ED
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      nG(DD) {
        DD !== this.enabled && (this.enabled = DD, this.drawnVisible = null, DD || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(DD, ED) {
        var aD, cD;
        if (!this.enabled) return;
        const {
          api: mD
        } = this, kD = mD.isAlive(this.localPlayerId) && null !== (aD = null === (cD = mD.gJ(this.localPlayerId)) || void 0 === cD ? void 0 : cD.name) && void 0 !== aD ? aD : null, TD = (vD = kD) && uD[vD] || null;
        var vD;
        if (this.setOwnsCrosshair(null !== TD), !this.element) return;
        const nD = mD.getHeldGunInaccuracy(),
          sD = null !== nD,
          ID = null !== TD && !this.sniperOverlay && mD.isCrosshairShown();
        if (ID !== this.drawnVisible && (this.drawnVisible = ID, this.element.style.display = ID ? "block" : "none"), !ID) return;
        const yD = sD ? function(DD) {
            return "launcher" === DD || "melee" === DD || "throwable" === DD ? "none" : "shotgun" === DD ? "cone" : "offset"
          }(TD) : "none",
          SD = null !== nD && void 0 !== nD ? nD : 0;
        "cone" === yD ? this.drawCone(TD, this.coneRadiusVh(SD, ED) * this.gapPerVh, DD) : (this.coneDrawn = !1, this.draw(TD, "none" === yD ? 2 : this.offsetGap(SD)));
        const CD = !sD && this.mouseDown;
        CD !== this.drawnPressed && (this.drawnPressed = CD, this.element.classList.toggle("Pressed", CD))
      }
      dispose() {
        for (const DD of this.tokens) ID.l.unsubscribe(DD);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(DD, ED) {
        var aD, cD;
        DD !== this.drawnFamily ? (this.drawnFamily = DD, this.drawnGap = ED, this.element.innerHTML = function(DD, ED) {
          return `<svg viewBox="0 0 64 64">${eD[DD](ED).map(bD).join("")}</svg>`
        }(DD, ED), this.shapes = Array.from(null !== (aD = null === (cD = this.element.firstElementChild) || void 0 === cD ? void 0 : cD.children) && void 0 !== aD ? aD : [])) : ED !== this.drawnGap && (this.drawnGap = ED, function(DD, ED, aD) {
          const cD = eD[ED](aD);
          for (let mD = 0; mD < cD.length; mD++)
            for (const [ED, aD] of Object.entries(cD[mD].attrs)) {
              const cD = String(aD);
              DD[mD].getAttribute(ED) !== cD && DD[mD].setAttribute(ED, cD)
            }
        }(this.shapes, DD, ED))
      }
      drawCone(DD, ED, aD) {
        DD === this.drawnFamily && this.coneDrawn ? this.shownRadius += (ED - this.shownRadius) * (1 - Math.exp(-aD / 80)) : this.shownRadius = ED, this.coneDrawn = !0, this.draw(DD, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(DD, ED) {
        if (!(ED > 0)) return 1;
        const aD = DD * vD.e / 2;
        return Math.max(50 * Math.tan(aD) / ED, 1)
      }
      offsetGap(DD) {
        const ED = 2 + ((0, nD.f)(DD) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * ED) / 2)
      }
      setOwnsCrosshair(DD) {
        DD !== this.ownsCrosshair && (this.ownsCrosshair = DD, document.body.classList.toggle("FrontlineCustomCrosshair", DD))
      }
    }
    var wD = aD(1399),
      MD = aD.n(wD),
      AD = aD(43128),
      PD = aD(7400),
      ND = aD(1522),
      GD = aD(2e3),
      tD = aD(43139),
      KD = aD(66612),
      HD = aD(66301);
    const QD = "frontlineHudChanged",
      rD = "frontlineScoreboardChanged";
    class qD {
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
      Wy(DD) {
        this.wire = DD, ID.l.Ou(QD, DD, !0)
      }
      receiveScoreboard(DD) {
        const ED = "scoreboard" === DD[0] ? (0, HD.b)(DD[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: DD,
          endsAt: ED
        }, ID.l.Ou(rD, this.scoreboard, !0)
      }
    }
    var BD = aD(1435);
    const JD = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function RD(DD) {
      let {
        className: ED,
        point: aD
      } = DD;
      const [cD, mD, kD, TD, vD, nD] = aD;
      return (0, BD.jsxs)("div", {
        className: MD()(ED, `Owner-${mD||"None"}`, `Leader-${TD||"None"}`, {
          Contested: vD,
          Here: nD
        }),
        children: [(0, BD.jsx)("span", {
          className: "FrontlinePointLetter",
          children: cD
        }), (0, BD.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${kD}%`
          }
        })]
      })
    }
    const XD = (0, mD.memo)((function(DD) {
        let {
          points: ED,
          markers: aD
        } = DD;
        const {
          t: cD
        } = (0, ND.H)();
        return ED ? (0, BD.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: ED.map((DD => {
            const [ED, , , , , , , mD] = DD;
            return (0, BD.jsxs)("div", {
              ref: aD.points.bindMarker(ED),
              className: "FrontlinePointMarker",
              children: [(0, BD.jsx)(RD, {
                className: "FrontlinePointMarkerTile",
                point: DD
              }), (0, BD.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [mD && (0, BD.jsx)("span", {
                  className: MD()("FrontlinePointMarkerHomeTurf", `Team-${mD}`),
                  children: cD("frontlineHud:homeTurf", {
                    team: cD(JD[mD])
                  })
                }), (0, BD.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, ED)
          }))
        }) : null
      })),
      oD = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      LD = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function xD(DD) {
      let {
        hud: ED,
        crosshair: aD,
        damage: cD,
        markers: mD
      } = DD;
      const kD = (0, GD.i)(QD, ED.getWire()),
        TD = (0, GD.i)(rD, ED.getScoreboard());
      return (0, BD.jsxs)(BD.Fragment, {
        children: [(0, BD.jsx)(KD.d, {
          controller: cD
        }), (0, BD.jsx)(XD, {
          points: "scoreboard" === TD.wire[0] ? TD.wire[6] : null,
          markers: mD
        }), (0, BD.jsx)(zD, {
          view: TD
        }), (0, BD.jsx)("div", {
          className: "FrontlineReticle",
          ref: aD.bindElement
        }), (0, BD.jsx)(AD.e, {
          children: (0, BD.jsx)(iD, {
            wire: kD
          })
        })]
      })
    }
    const iD = (0, mD.memo)((function(DD) {
        let {
          wire: ED
        } = DD;
        const {
          t: aD
        } = (0, ND.H)();
        if ("capture" === ED[0]) {
          const [, DD, cD, mD, kD, TD, vD] = ED, nD = Math.round(mD / 100 * 24);
          return (0, BD.jsxs)("div", {
            className: MD()("FrontlinePlate", `Status-${cD}`, `Leader-${kD||"None"}`),
            children: [(0, BD.jsx)(YD, {}), (0, BD.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, BD.jsx)("span", {
                className: "FrontlineObjective",
                children: DD
              }), (0, BD.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, BD.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: aD("frontlineHud:objective", {
                    point: DD,
                    friendly: TD,
                    enemy: vD
                  })
                }), (0, BD.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: aD(oD[cD])
                })]
              }), (0, BD.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(mD).padStart(3, "0"), (0, BD.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, BD.jsx)(lD, {
              segments: 24,
              lit: nD
            })]
          })
        }
        if ("alert" === ED[0]) {
          const [, DD, cD, mD] = ED;
          return (0, BD.jsxs)("div", {
            className: MD()("FrontlinePlate", "FrontlineAlert", `Tone-${mD}`),
            children: [(0, BD.jsx)(YD, {}), (0, BD.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: aD(LD[DD])
            }), (0, BD.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: cD
            })]
          })
        }
        return null
      })),
      zD = (0, mD.memo)((function(DD) {
        let {
          view: ED
        } = DD;
        const {
          t: aD
        } = (0, ND.H)(), cD = (0, mD.useRef)(null), kD = function(DD, ED) {
          const [aD, cD] = (0, mD.useState)(!1);
          return (0, mD.useLayoutEffect)((() => {
            const ED = DD.current;
            if (!ED) return;
            const aD = document.querySelector(PD.x),
              mD = document.querySelector(`.${PD.z}`),
              kD = () => {
                var DD;
                const kD = ED.querySelector(".FrontlineTeamTrack"),
                  TD = (0, sD.getRemInPx)(),
                  vD = ED.getBoundingClientRect().width - 2 * (null !== (DD = null === kD || void 0 === kD ? void 0 : kD.getBoundingClientRect().width) && void 0 !== DD ? DD : 0),
                  nD = window.innerWidth / 2,
                  ID = aD ? aD.getBoundingClientRect().right : 0,
                  uD = mD ? mD.getBoundingClientRect().left : window.innerWidth,
                  yD = Math.min(nD - ID, uD - nD) - PD.p - vD / 2,
                  SD = yD < 6 * TD,
                  CD = SD ? (window.innerWidth - vD) / 2 - PD.p : yD;
                ED.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(CD,14*TD)))}px`), cD(SD)
              };
            kD();
            const TD = new ResizeObserver(kD);
            for (const DD of [ED, aD, mD]) DD && TD.observe(DD);
            return window.addEventListener("resize", kD), () => {
              TD.disconnect(), window.removeEventListener("resize", kD)
            }
          }), [DD, ED]), aD
        }(cD, "scoreboard" === ED.wire[0]);
        if ("scoreboard" !== ED.wire[0]) return null;
        const [, TD, vD, nD, ID, , uD] = ED.wire, yD = "Red" === TD ? "Blue" : "Red";
        return (0, BD.jsxs)("div", {
          className: MD()("FrontlineScoreboardContainer", {
            Below: kD
          }),
          children: [(0, BD.jsxs)("div", {
            ref: cD,
            className: "FrontlineScoreboard",
            children: [(0, BD.jsx)(YD, {}), (0, BD.jsx)(fD, {
              team: TD,
              tickets: vD,
              goal: ID,
              side: "Friendly"
            }), (0, BD.jsx)("div", {
              className: "FrontlinePoints",
              children: uD.map((DD => (0, BD.jsx)(RD, {
                className: "FrontlinePoint",
                point: DD
              }, DD[0])))
            }), (0, BD.jsx)(fD, {
              team: yD,
              tickets: nD,
              goal: ID,
              side: "Enemy"
            })]
          }), (0, BD.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, BD.jsx)(hD, {
              endsAt: ED.endsAt
            }), (0, BD.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: aD("frontlineHud:ticketGoal", {
                goal: ID
              })
            })]
          })]
        })
      }));

    function fD(DD) {
      let {
        team: ED,
        tickets: aD,
        goal: cD,
        side: mD
      } = DD;
      const {
        t: kD
      } = (0, ND.H)(), TD = String(aD).padStart(3, "0"), vD = TD.search(/[1-9]/), nD = -1 === vD ? TD : TD.slice(0, vD), sD = Math.min(20, Math.floor(aD / cD * 20));
      return (0, BD.jsxs)("div", {
        className: MD()("FrontlineTeamScore", mD, `Team-${ED}`),
        children: [(0, BD.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, BD.jsx)("span", {
            className: "Lead",
            children: nD
          }), -1 !== vD && TD.slice(vD)]
        }), (0, BD.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, BD.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: kD(JD[ED])
          }), (0, BD.jsx)(lD, {
            segments: 20,
            lit: sD
          })]
        })]
      })
    }

    function lD(DD) {
      let {
        segments: ED,
        lit: aD
      } = DD;
      return (0, BD.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: ED
        }, ((DD, ED) => (0, BD.jsx)("i", {
          className: MD()({
            Lit: ED < aD
          })
        }, ED)))
      })
    }

    function hD(DD) {
      let {
        endsAt: ED
      } = DD;
      const aD = (0, tD.i)(ED);
      return (0, BD.jsx)("div", {
        className: MD()("FrontlineClock", {
          Urgent: aD <= 60
        }),
        children: (0, tD.b)(aD)
      })
    }

    function YD() {
      return (0, BD.jsxs)(BD.Fragment, {
        children: [(0, BD.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, BD.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var UD = aD(66614);
    class pD {
      constructor(DD) {
        this.hud = DD, this.points = new UD.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(DD, ED) {
        this.points.setRender(DD);
        const aD = this.hud.getScoreboard().wire;
        if ("scoreboard" === aD[0] && this.points.hasMarkers())
          for (const [cD, , , , , , mD] of aD[6]) mD && this.points.update(cD, mD[0], mD[1] + 2.5, mD[2], ED)
      }
    }
    var gD = aD(10263),
      ZD = aD(1854);
    const OD = "frontlineRoundEndChanged";
    class dD {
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
      Wy(DD) {
        const ED = "roundEnd" === DD[0] ? performance.now() + DD[5] : 0;
        this.view = {
          wire: DD,
          key: this.view.key + 1,
          endsAt: ED
        }, ID.l.Ou(OD, this.view, !0)
      }
    }
    var DE = aD(4786);
    const EE = (0, mD.lazy)((() => (0, ZD.c)(Promise.all([aD.e(328), aD.e(295)]).then((() => aD(68937))), (DD => DD.FrontlineMvpLineup)))),
      aE = [4800, 4e3, 3200],
      cE = [1, 0, 2],
      mE = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      kE = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function TE(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, GD.i)(OD, ED.getView()),
        cD = (0, tD.e)(aD.endsAt);
      return "roundEnd" !== aD.wire[0] || 1e3 * cD < -2e3 ? null : (0, BD.jsx)(vE, {
        wire: aD.wire,
        secondsLeft: Math.max(0, Math.ceil(cD))
      }, aD.key)
    }
    const vE = (0, mD.memo)((function(DD) {
      let {
        wire: ED,
        secondsLeft: aD
      } = DD;
      const {
        t: kD
      } = (0, ND.H)();
      (0, mD.useEffect)((() => (0, DE.h)()), []);
      const [, TD, vD, nD, sD, , ID, uD] = ED, yD = (0, mD.useMemo)((() => cE.filter((DD => DD < uD.length))), [uD]), SD = (0, mD.useMemo)((() => yD.map((DD => {
        const [, , , , , ED, aD] = uD[DD];
        return {
          cosmetics: cD.map(((DD, aD) => [DD, ED[aD]])),
          size: 0 === DD ? 1.15 : .85,
          heldGun: {
            name: aD,
            aimed: 0 === DD
          },
          showAfterMs: aE[DD]
        }
      }))), [uD, yD]);
      return (0, BD.jsxs)("div", {
        className: MD()("FrontlineRoundEnd", `Result-${TD}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, BD.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, BD.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, BD.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, BD.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, BD.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (CD = kD(mE[TD]), /\p{Script=Arabic}/u.test(CD) ? [CD] : (0, gD.d)(CD)).map(((DD, ED) => (0, BD.jsx)("span", {
              style: {
                "--letter": ED
              },
              children: DD
            }, ED)))]
          }), (0, BD.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [vD && "victory" === TD && (0, BD.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: kD("frontlineRoundEnd:comeback")
            }), (0, BD.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, BD.jsx)("b", {
                className: "Friendly",
                children: nD
              }), " \u2013 ", (0, BD.jsx)("b", {
                className: "Enemy",
                children: sD
              })]
            })]
          })]
        }), yD.length > 0 && (0, BD.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": yD.length
          },
          children: [(0, BD.jsx)(mD.Suspense, {
            fallback: null,
            children: (0, BD.jsx)(EE, {
              className: "FrontlineRoundEndLineup",
              players: SD
            })
          }), yD.map((DD => (0, BD.jsx)(nE, {
            mvp: uD[DD],
            place: DD
          }, DD)))]
        }), (0, BD.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: kD("frontlineRoundEnd:nextFront", {
            map: ID,
            seconds: String(aD)
          })
        })]
      });
      var CD
    }));

    function nE(DD) {
      let {
        mvp: ED,
        place: aD
      } = DD;
      const {
        t: cD
      } = (0, ND.H)(), [mD, kD, TD, vD, nD] = ED, [sD, ID] = cD(function(DD, ED) {
        return 1 === ED && "damage" !== DD ? `frontlineRoundEnd:${DD}One` : `frontlineRoundEnd:${DD}`
      }(TD, vD), {
        name: "\0",
        count: vD.toLocaleString()
      }).split("\0");
      return (0, BD.jsxs)("div", {
        className: MD()("FrontlineMvpCard", `Place-${aD+1}`, `Team-${kD}`),
        style: {
          "--revealMs": `${aE[aD]}ms`
        },
        children: [(0, BD.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, BD.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, BD.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: cD(kE[aD])
        }), (0, BD.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [sD, (0, BD.jsx)("span", {
            className: "FrontlineMvpName",
            children: mD
          }), ID]
        }), (0, BD.jsx)("div", {
          className: "FrontlineMvpKit",
          children: nD
        })]
      })
    }
    const sE = function(DD, ED, aD, cD) {
      let {
        localPlayerId: vD
      } = cD;
      const nD = new qD,
        sD = new dD;
      let ID = null,
        uD = null,
        yD = null,
        SD = null,
        CD = null,
        FD = [!1, !1];
      const jD = () => {
        var DD, ED;
        const [aD, cD] = FD;
        null === (DD = uD) || void 0 === DD || DD.nG(!aD), null === (ED = yD) || void 0 === ED || ED.nG(!cD)
      };
      return {
        onCreate: DD => {
          ID = DD, uD = new WD(DD, vD), yD = new TD.e(DD, vD), SD = new pD(nD), jD(), CD = (0, kD.S)((0, mD.createElement)(mD.Fragment, null, (0, mD.createElement)(xD, {
            hud: nD,
            crosshair: uD,
            damage: yD,
            markers: SD
          }), (0, mD.createElement)(TE, {
            controller: sD
          })))
        },
        onClose: () => {
          var DD, ED, aD, cD;
          null === (DD = CD) || void 0 === DD || DD(), null === (ED = uD) || void 0 === ED || ED.dispose(), uD = null, null === (aD = yD) || void 0 === aD || aD.dispose(), yD = null, null === (cD = SD) || void 0 === cD || cD.points.dispose(), SD = null, ID = null
        },
        onAfterRender: (DD, ED) => {
          var aD, cD, mD, kD, TD;
          null === (aD = uD) || void 0 === aD || aD.frame(DD, ED.tanHalfFovY), null === (cD = yD) || void 0 === cD || cD.frame(ED.cameraHeading), null === (mD = SD) || void 0 === mD || mD.frame(ED, null !== (kD = null === (TD = ID) || void 0 === TD ? void 0 : TD.getPositionView(vD)) && void 0 !== kD ? kD : null)
        },
        onReceivedMessageFromServer: (DD, ED) => {
          "frontlineHud" === DD ? nD.Wy(ED) : "frontlineScoreboard" === DD ? nD.receiveScoreboard(ED) : "frontlineRoundEnd" === DD ? sD.Wy(ED) : "frontlinePrefs" === DD && (FD = ED, jD())
        }
      }
    }
  },
  66612: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD
    });
    var cD = aD(70),
      mD = aD(1435);
    const kD = (0, cD.memo)((function(DD) {
      let {
        controller: ED
      } = DD;
      return (0, mD.jsxs)("div", {
        className: "DamageFeedback",
        ref: ED.bindElement,
        children: [(0, mD.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, mD.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, mD.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66607: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD
    });
    var cD = aD(4976),
      mD = aD(28);
    const kD = "DamageFeedbackArcsShown",
      TD = "DamageFeedbackLowShown",
      vD = .45,
      nD = .2;
    class sD {
      constructor(DD, ED) {
        let {
          arcs: aD = !0,
          edgeGlow: cD = !0,
          lowHealthShade: kD = !0,
          enabled: TD = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = DD, this.localPlayerId = ED, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Xk = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = DD => {
          var ED, aD;
          this.clearHits(), this.root = DD, this.lowLayer = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.querySelector(".DamageFeedbackLow")) && void 0 !== ED ? ED : null, this.arcLayer = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.querySelector(".DamageFeedbackArcs")) && void 0 !== aD ? aD : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: aD,
          edgeGlow: cD,
          lowHealthShade: kD
        }, this.enabled = TD, this.token = mD.l.subscribe("damagedByOtherPlayer", (DD => {
          let {
            direction: ED,
            Jk: aD
          } = DD;
          this.onHurt(ED, aD)
        })), this.syncHealth(), this.showBodyClasses()
      }
      nG(DD) {
        DD !== this.enabled && (this.enabled = DD, this.showBodyClasses(), DD || this.clearHits(), this.showRoot())
      }
      frame(DD) {
        this.syncHealth(), this.cameraHeading = DD;
        for (const ED of this.arcs) this.drawArcAngle(ED)
      }
      dispose() {
        mD.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(kD, TD)
      }
      showBodyClasses() {
        document.body.classList.toggle(kD, this.enabled && this.parts.arcs), document.body.classList.toggle(TD, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var DD;
        const ED = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          aD = null !== (DD = null === ED || void 0 === ED ? void 0 : ED.watchingId) && void 0 !== DD ? DD : null;
        aD !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = aD);
        const mD = (0, cD.i)(ED, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          kD = (0, cD.i)(ED, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          TD = (0, cD.i)(ED, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(mD, this.readHealth) && Object.is(kD, this.readShield) && Object.is(TD, this.readMaxHealth)) return;
        if (this.readHealth = mD, this.readShield = kD, this.readMaxHealth = TD, null === mD || void 0 === mD || !TD) return this.lastHealthPool = null, this.maxHealth = null, this.Xk = 1, this.dead = !1, void this.drawLow();
        const vD = mD + (null !== kD && void 0 !== kD ? kD : 0);
        if (null !== this.lastHealthPool && vD < this.lastHealthPool) {
          const DD = performance.now(),
            ED = (this.lastHealthPool - vD) / TD;
          this.lastDrop = DD - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + ED,
            at: this.lastDrop.at
          } : {
            frac: ED,
            at: DD
          }
        }
        this.dead = mD <= 0, this.dead && this.clearHits(), this.lastHealthPool = vD, this.maxHealth = TD, this.Xk = mD > 0 ? mD / TD : 1, this.drawLow()
      }
      onHurt(DD, ED) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const aD = Math.min(1, this.takeDamageFrac(ED) / .3);
        null !== DD && this.parts.arcs && this.showArc(DD, aD), this.parts.edgeGlow && this.flashEdge(null === DD ? null : DD - this.cameraHeading, .4 + .6 * aD)
      }
      takeDamageFrac(DD) {
        if (void 0 !== DD && this.maxHealth) return DD / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: ED
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, ED
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const DD = uD((vD - this.Xk) / .25),
          ED = uD((nD - this.Xk) / .15000000000000002),
          aD = this.Xk < vD;
        this.lowLayer.classList.toggle("Active", aD), this.lowLayer.classList.toggle("Critical", this.Xk < nD), this.lowLayer.style.opacity = String(aD ? .55 + .3 * DD + .15 * ED : 0)
      }
      showArc(DD, ED) {
        var aD, cD;
        if (!this.arcLayer) return;
        let mD = this.arcs.find((ED => ID(ED.direction, DD) < .6));
        if (!mD) {
          const ED = document.createElement("div");
          ED.className = "DamageFeedbackArc", ED.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(ED), mD = {
            element: ED,
            direction: DD,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(mD)
        }
        mD.direction = DD, this.drawArcAngle(mD);
        const kD = mD.fade ? Number(getComputedStyle(mD.element).opacity) : 0;
        null === (aD = mD.fade) || void 0 === aD || aD.cancel(), null === (cD = mD.pop) || void 0 === cD || cD.cancel(), mD.element.style.opacity = "1";
        const TD = mD.element.animate([{
          opacity: kD
        }, {
          opacity: 1
        }], 144);
        mD.fade = TD, mD.pop = mD.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * ED
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const vD = mD;
        TD.onfinish = () => {
          if (vD.fade !== TD) return;
          const DD = vD.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          DD.startTime = TD.startTime, vD.fade = DD, DD.onfinish = () => {
            vD.fade === DD && (vD.element.remove(), yD(this.arcs, vD))
          }
        }
      }
      drawArcAngle(DD) {
        const ED = DD.direction - this.cameraHeading;
        (null === DD.drawnAngle || Math.abs(ED - DD.drawnAngle) > .005) && (DD.drawnAngle = ED, DD.element.style.rotate = `${ED}rad`)
      }
      flashEdge(DD, ED) {
        var aD, cD, mD;
        if (!this.root) return;
        let kD = this.flashes.find((ED => null === ED.angle || null === DD ? ED.angle === DD : ID(ED.angle, DD) < .5));
        if (!kD) {
          const ED = document.createElement("div");
          ED.className = "DamageFeedbackFlash";
          const aD = ED.appendChild(document.createElement("div"));
          aD.className = "DamageFeedbackFlashGlow", this.root.insertBefore(ED, this.arcLayer), kD = {
            element: ED,
            glow: aD,
            angle: DD,
            level: 0,
            animation: null
          }, this.flashes.push(kD)
        }
        const TD = null === (aD = kD.animation) || void 0 === aD || null === (cD = aD.effect) || void 0 === cD ? void 0 : cD.getComputedTiming().progress,
          vD = null === TD || void 0 === TD ? 0 : kD.level * (1 - TD);
        kD.level = Math.min(1, Math.max(ED, vD + .6 * ED)), kD.angle = DD;
        const {
          x: nD,
          y: sD,
          rx: uD,
          ry: SD
        } = function(DD, ED) {
          const aD = window.innerWidth,
            cD = window.innerHeight;
          if (null === DD) return {
            x: aD / 2,
            y: cD / 2,
            rx: 0,
            ry: 0
          };
          const mD = Math.sin(DD),
            kD = -Math.cos(DD),
            TD = aD / 2 / Math.max(1e-6, Math.abs(mD)),
            vD = cD / 2 / Math.max(1e-6, Math.abs(kD)),
            nD = Math.min(TD, vD),
            sD = Math.round(aD / 2 + mD * nD),
            ID = Math.round(cD / 2 + kD * nD),
            uD = cD / 100 * (.85 + .25 * ED),
            yD = TD <= vD,
            SD = Math.round((yD ? 30 : 74) * uD),
            CD = Math.round((yD ? 58 : 26) * uD);
          return {
            x: sD,
            y: ID,
            rx: SD,
            ry: CD
          }
        }(DD, kD.level), {
          style: CD
        } = kD.glow;
        kD.glow.classList.toggle("Everywhere", null === DD), CD.setProperty("--glowX", `${nD}px`), CD.setProperty("--glowY", `${sD}px`), CD.setProperty("--glowRx", `${uD}px`), CD.setProperty("--glowRy", `${SD}px`), kD.element.style.transformOrigin = `${nD}px ${sD}px`, null === (mD = kD.animation) || void 0 === mD || mD.cancel();
        const FD = kD.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: kD.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * kD.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * kD.level
        });
        kD.animation = FD;
        const jD = kD;
        FD.onfinish = () => {
          jD.animation === FD && (jD.element.remove(), yD(this.flashes, jD))
        }
      }
      clearHits() {
        for (const cD of this.arcs) {
          var DD, ED;
          null === (DD = cD.fade) || void 0 === DD || DD.cancel(), cD.fade = null, null === (ED = cD.pop) || void 0 === ED || ED.cancel(), cD.element.remove()
        }
        this.arcs.length = 0;
        for (const cD of this.flashes) {
          var aD;
          null === (aD = cD.animation) || void 0 === aD || aD.cancel(), cD.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function ID(DD, ED) {
      return Math.abs(Math.atan2(Math.sin(DD - ED), Math.cos(DD - ED)))
    }

    function uD(DD) {
      return Math.max(0, Math.min(1, DD))
    }

    function yD(DD, ED) {
      const aD = DD.indexOf(ED); - 1 !== aD && DD.splice(aD, 1)
    }
  },
  10263: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    const cD = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function mD(DD) {
      return null === cD ? Array.from(DD) : Array.from(cD.segment(DD), (DD => {
        let {
          segment: ED
        } = DD;
        return ED
      }))
    }
  },
  66401: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      d: () => kD
    });
    const cD = new WeakMap;

    function mD(DD) {
      let ED = cD.get(DD);
      return ED || (ED = {
        hidden: DD.hidden,
        x: NaN,
        y: NaN
      }, cD.set(DD, ED)), ED
    }

    function kD(DD, ED) {
      const aD = mD(DD);
      aD.hidden !== ED && (aD.hidden = ED, DD.hidden = ED)
    }

    function TD(DD, ED, aD) {
      const cD = mD(DD);
      cD.x === ED && cD.y === aD || (cD.x = ED, cD.y = aD, DD.style.translate = `${ED}vw ${aD}vh`)
    }
  },
  10649: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = {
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
for (const DD in modules) Object.freeze(modules[DD]);