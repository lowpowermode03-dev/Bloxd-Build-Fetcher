export const id = 20;
export const ids = [20];
export const modules = {
  42900: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => qZ,
      e: () => hZ,
      g: () => KZ,
      i: () => nZ,
      l: () => CZ,
      o: () => oZ,
      q: () => zZ
    });
    var aZ = QZ(39794),
      sZ = QZ(4607),
      GZ = QZ(4610),
      pZ = QZ(13327),
      yZ = QZ(1900),
      rZ = QZ(7099),
      NZ = QZ(74),
      gZ = QZ(92),
      IZ = QZ(1395);

    function CZ() {
      var ZZ;
      return (0, yZ.k)(sZ.d, (0, sZ.u)()), (0, IZ.jsx)(IZ.Fragment, {
        children: null === (ZZ = (0, sZ.u)()) || void 0 === ZZ ? void 0 : ZZ.content
      })
    }

    function KZ(ZZ) {
      var fZ;
      let {
        show: QZ
      } = ZZ;
      (0, yZ.k)(sZ.d, (0, sZ.u)());
      const rZ = null === (fZ = (0, sZ.u)()) || void 0 === fZ ? void 0 : fZ.menu;
      return (0, NZ.useEffect)((() => {
        var ZZ;
        QZ || (null === rZ || void 0 === rZ || null === (ZZ = rZ.onClose) || void 0 === ZZ || ZZ.call(rZ), (0, GZ.o)())
      }), [QZ, rZ]), (0, NZ.useEffect)((() => QZ ? (0, pZ.e)(GZ.v, GZ.e) : void 0), [QZ]), (0, IZ.jsx)(aZ.b, {
        showing: QZ,
        globallyUniqueKey: "clientGameMenu",
        children: null === rZ || void 0 === rZ ? void 0 : rZ.content
      })
    }
    const vZ = new Map;

    function uZ(ZZ) {
      let fZ = vZ.get(ZZ);
      return fZ || (fZ = new rZ.c, vZ.set(ZZ, fZ)), fZ
    }

    function qZ(ZZ) {
      let {
        placement: fZ = "bottom"
      } = ZZ;
      const QZ = (0, NZ.useRef)(null);
      return (0, NZ.useLayoutEffect)((() => uZ(fZ).claim(QZ.current)), [fZ]), (0, IZ.jsx)("div", {
        ref: QZ,
        id: `clientGameHud-${fZ}`,
        style: {
          display: "contents"
        }
      })
    }

    function zZ(ZZ) {
      return (0, rZ.d)(uZ(ZZ))
    }

    function hZ(ZZ) {
      let {
        children: fZ,
        placement: QZ = "bottom"
      } = ZZ;
      const aZ = zZ(QZ);
      return aZ ? (0, gZ.createPortal)(fZ, aZ) : null
    }
    const oZ = new rZ.c;

    function nZ() {
      const ZZ = (0, rZ.d)(oZ);
      return (0, IZ.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ZZ ? void 0 : {
          "--top-hud-floor": `${ZZ}px`
        },
        children: (0, IZ.jsx)(qZ, {
          placement: "topCentre"
        })
      })
    }
  },
  39794: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ
    });
    var aZ = QZ(7458),
      sZ = QZ(7450);

    function GZ(ZZ) {
      let {
        children: fZ,
        showing: QZ,
        globallyUniqueKey: GZ,
        alwaysMountChildren: pZ = !1,
        doGameplayStartStopOnShow: yZ = !0,
        keepsMovement: rZ = !1
      } = ZZ;
      return (0, sZ.b)(!0, QZ, GZ, rZ), (0, aZ.c)(yZ, QZ), QZ || pZ ? fZ : null
    }
  },
  42908: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => sZ,
      h: () => GZ
    });
    var aZ = QZ(74);

    function sZ(ZZ) {
      return yZ(ZZ, rZ)
    }

    function GZ(ZZ) {
      return yZ(ZZ, NZ)
    }

    function pZ(ZZ) {
      return `${Math.floor(ZZ/60)}:${String(ZZ%60).padStart(2,"0")}`
    }

    function yZ(ZZ, fZ) {
      const [, QZ] = (0, aZ.useState)(null);
      return (0, aZ.useEffect)((() => {
        if (0 === ZZ) return;
        const aZ = window.setInterval((() => {
          const aZ = fZ(ZZ);
          QZ((fZ => (null === fZ || void 0 === fZ ? void 0 : fZ.endsAt) === ZZ && fZ.value === aZ ? fZ : {
            endsAt: ZZ,
            value: aZ
          }))
        }), 250);
        return () => {
          window.clearInterval(aZ)
        }
      }), [ZZ, fZ]), fZ(ZZ)
    }

    function rZ(ZZ) {
      return (ZZ - performance.now()) / 1e3
    }

    function NZ(ZZ) {
      return Math.max(0, Math.ceil(rZ(ZZ)))
    }
  },
  42932: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ
    });
    const aZ = [{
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

    function sZ(ZZ, fZ, QZ) {
      const sZ = Math.abs(ZZ - fZ),
        GZ = Date.now() - QZ;
      for (const pZ of aZ)
        if (ZZ < pZ.maxDist) return sZ >= pZ.hardUpdateDist || GZ > pZ.timeBetweenSoftChecks && sZ >= pZ.softUpdateDist;
      return !1
    }
  },
  13327: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      e: () => sZ
    });
    let aZ = null;
    const sZ = function(ZZ) {
        const fZ = {
          cycle: ZZ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return aZ = fZ, () => {
          aZ === fZ && (aZ = null)
        }
      },
      GZ = () => {
        var ZZ;
        return null !== (ZZ = aZ) && void 0 !== ZZ && ZZ.canCycle() ? aZ.cycle : null
      }
  },
  66455: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ, QZ) {
      var aZ;
      const {
        width: sZ,
        height: GZ
      } = QZ, pZ = null !== (aZ = ZZ.text) && void 0 !== aZ ? aZ : ZZ, yZ = (pZ.x / 100 - .5) * sZ, rZ = (pZ.y / 100 - .5) * GZ, NZ = sZ / 2 - fZ.x;
      if (null !== ZZ.text && Math.abs(yZ) <= NZ && rZ >= fZ.top - GZ / 2 && rZ <= GZ / 2 - fZ.bottom) return {
        x: pZ.x,
        y: pZ.y
      };
      const gZ = Math.min(0 === yZ ? 1 / 0 : NZ / Math.abs(yZ), rZ > 0 ? (GZ / 2 - fZ.bottom) / rZ : rZ < 0 ? (fZ.top - GZ / 2) / rZ : 1 / 0);
      return !Number.isFinite(gZ) || gZ < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + yZ * gZ / sZ * 100,
        y: 50 + rZ * gZ / GZ * 100
      }
    }
    QZ.d(fZ, {
      d: () => aZ
    })
  },
  66083: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ
    });
    const aZ = 1e3;

    function sZ(ZZ, fZ) {
      const QZ = performance.now() + ZZ;
      return 0 !== fZ && Math.abs(QZ - fZ) < aZ ? fZ : QZ
    }
  },
  66450: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ
    });
    var aZ = QZ(42932),
      sZ = QZ(1509),
      GZ = QZ(1559),
      pZ = QZ(66207),
      yZ = QZ(66455);
    class rZ {
      constructor(ZZ, fZ) {
        var QZ;
        this.classes = ZZ, this.distanceKey = fZ, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Jv = !1, this.RJ = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.RJ), null === (QZ = window.visualViewport) || void 0 === QZ || QZ.addEventListener("resize", this.RJ)
      }
      bindMarker(ZZ) {
        const fZ = this.refs.get(ZZ);
        if (fZ) return fZ;
        const QZ = fZ => {
          var aZ;
          null === (aZ = this.markers.get(ZZ)) || void 0 === aZ || aZ.stopObserving(), this.markers.delete(ZZ), fZ && !this.Jv ? (this.markers.set(ZZ, this.mount(fZ)), this.refs.set(ZZ, QZ)) : this.refs.delete(ZZ)
        };
        return this.refs.set(ZZ, QZ), QZ
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ZZ) {
        this.render = ZZ
      }
      update(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = this.markers.get(ZZ);
        GZ && (GZ.target ??= [0, 0, 0], GZ.target[0] = fZ, GZ.target[1] = QZ, GZ.target[2] = aZ, this.place(GZ), this.hf(GZ, sZ && Math.hypot(fZ - sZ[0], QZ - sZ[1], aZ - sZ[2])))
      }
      toggleClass(ZZ, fZ, QZ) {
        var aZ;
        null === (aZ = this.markers.get(ZZ)) || void 0 === aZ || aZ.root.classList.toggle(fZ, QZ)
      }
      dispose() {
        var ZZ;
        this.Jv = !0, window.removeEventListener("resize", this.RJ), null === (ZZ = window.visualViewport) || void 0 === ZZ || ZZ.removeEventListener("resize", this.RJ);
        for (const fZ of this.markers.values()) fZ.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ZZ) {
        const {
          render: fZ,
          viewport: QZ
        } = this;
        if (!fZ || !ZZ.target) return;
        const aZ = (50 - fZ.screenBandPct.y) / 100 * QZ.height,
          sZ = {
            x: ZZ.halfSize.width + 8,
            top: ZZ.halfSize.height + 8,
            bottom: ZZ.halfSize.height + ZZ.labelsBelow + aZ
          },
          GZ = fZ.projectWorldPosToViewport(ZZ.target),
          rZ = null !== GZ && void 0 !== GZ ? GZ : fZ.projectWorldPosToScreenPos(ZZ.target),
          NZ = (0, yZ.d)({
            x: rZ.x,
            y: rZ.y,
            text: GZ
          }, sZ, QZ);
        (0, pZ.c)(ZZ.root, Math.round(100 * NZ.x) / 100, Math.round(100 * NZ.y) / 100)
      }
      hf(ZZ, fZ) {
        if (null === fZ) return void(null !== ZZ.metres && (ZZ.metres = null, ZZ.distance.textContent = ""));
        const QZ = Date.now();
        (null === ZZ.metres || (0, aZ.e)(fZ, ZZ.metres, ZZ.metresShownAt)) && (ZZ.metres = Math.round(fZ), ZZ.metresShownAt = QZ, ZZ.distance.textContent = (0, sZ.C)(GZ.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ZZ.metres)
        }))
      }
      mount(ZZ) {
        const fZ = {
            root: ZZ,
            distance: ZZ.querySelector(`.${this.classes.distance}`),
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
          QZ = ZZ.querySelector(`.${this.classes.labels}`),
          aZ = new ResizeObserver((() => {
            fZ.halfSize = {
              width: Math.max(ZZ.offsetWidth, QZ.offsetWidth) / 2,
              height: ZZ.offsetHeight / 2
            }, fZ.labelsBelow = QZ.offsetTop + QZ.offsetHeight - ZZ.offsetHeight, this.place(fZ)
          }));
        return aZ.observe(ZZ, {
          box: "border-box"
        }), aZ.observe(QZ, {
          box: "border-box"
        }), fZ.stopObserving = () => {
          aZ.disconnect()
        }, fZ
      }
    }
  },
  66429: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => Nf
    });
    const aZ = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var sZ = QZ(74),
      GZ = QZ(4607),
      pZ = QZ(66438),
      yZ = QZ(10260),
      rZ = QZ(42913),
      NZ = QZ(2333),
      gZ = QZ(23);
    const IZ = {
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
    const CZ = 32;

    function KZ(ZZ, fZ, QZ, aZ) {
      return {
        tag: "line",
        attrs: {
          x1: ZZ,
          y1: fZ,
          x2: QZ,
          y2: aZ,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function vZ(ZZ) {
      return {
        tag: "circle",
        attrs: {
          cx: CZ,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ,
          r: ZZ,
          class: "Fill"
        }
      }
    }

    function uZ(ZZ, fZ) {
      return {
        tag: "path",
        attrs: {
          d: ZZ,
          "stroke-width": fZ
        }
      }
    }

    function qZ(ZZ, fZ, QZ) {
      return {
        tag: "circle",
        attrs: {
          cx: CZ,
          cy: CZ,
          r: ZZ,
          "stroke-width": fZ,
          class: QZ
        }
      }
    }

    function zZ(ZZ, fZ, QZ) {
      return {
        tag: "text",
        attrs: {
          x: ZZ,
          y: fZ,
          class: "Fill Label"
        },
        text: QZ
      }
    }
    const hZ = {
      pistol: ZZ => [KZ(CZ, CZ - ZZ - 5, CZ, CZ - ZZ), KZ(CZ - ZZ - 5, CZ, CZ - ZZ, CZ), KZ(CZ + ZZ, CZ, CZ + ZZ + 5, CZ), vZ(1.4)],
      rifle: ZZ => [KZ(CZ, CZ - ZZ - 8, CZ, CZ - ZZ), KZ(CZ, CZ + ZZ, CZ, CZ + ZZ + 8), KZ(CZ - ZZ - 8, CZ, CZ - ZZ, CZ), KZ(CZ + ZZ, CZ, CZ + ZZ + 8, CZ), vZ(1)],
      smg: ZZ => {
        const fZ = Math.PI / 2,
          QZ = [];
        for (let pZ = 0; pZ < 4; pZ++) QZ.push((sZ = pZ * fZ + .35, GZ = (pZ + 1) * fZ - .35, uZ(`M${CZ+(aZ=6+ZZ)*Math.cos(sZ)} ${CZ+aZ*Math.sin(sZ)} A${aZ} ${aZ} 0 0 1 ${CZ+aZ*Math.cos(GZ)} ${CZ+aZ*Math.sin(GZ)}`, 2)));
        var aZ, sZ, GZ;
        return [...QZ, vZ(1.4)]
      },
      shotgun: ZZ => [qZ(ZZ, 3, "Ring Outline"), qZ(ZZ, 1.5, "Ring")],
      marksman: ZZ => [uZ(`M${26-ZZ/2} ${39+ZZ/2} L32 33 L${38+ZZ/2} ${39+ZZ/2}`, 2), KZ(14 - ZZ, CZ, 24 - ZZ, CZ, 1.5), KZ(40 + ZZ, CZ, 50 + ZZ, CZ, 1.5), KZ(14 - ZZ, 30, 14 - ZZ, 34, 1.5), KZ(50 + ZZ, 30, 50 + ZZ, 34, 1.5)],
      machineGun: ZZ => {
        const fZ = 10 + ZZ,
          QZ = [];
        for (const [aZ, sZ] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) QZ.push(uZ(`M${CZ+aZ*fZ} ${CZ+sZ*(fZ-5)} L${CZ+aZ*fZ} ${CZ+sZ*fZ} L${CZ+aZ*(fZ-5)} ${CZ+sZ*fZ}`, 2));
        return [...QZ, KZ(CZ, 28, CZ, 36, 1.5), KZ(28, CZ, 36, CZ, 1.5)]
      },
      launcher: () => [KZ(14, 30, 50, 30, 1.5), KZ(CZ, 24, CZ, 52, 1.5), KZ(28, 38, 36, 38, 1.5), KZ(29, 44, 35, 44, 1.5), KZ(30, 50, 34, 50, 1.5), zZ(38, 40, "100"), zZ(37, 46, "200"), vZ(1.4, 30)],
      melee: () => [uZ("M32 26 L38 32 L32 38 L26 32 Z", 1.5), vZ(1.2)],
      throwable: () => [vZ(1.6)]
    };

    function oZ(ZZ) {
      let {
        tag: fZ,
        attrs: QZ,
        text: aZ
      } = ZZ, sZ = `<${fZ}`;
      for (const [GZ, pZ] of Object.entries(QZ)) sZ += ` ${GZ}="${pZ}"`;
      return void 0 === aZ ? `${sZ}/>` : `${sZ}>${aZ}</${fZ}>`
    }
    class nZ {
      constructor(ZZ, fZ) {
        this.api = ZZ, this.localPlayerId = fZ, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = ZZ => {
          this.element = ZZ, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, ZZ && !this.enabled && (ZZ.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, NZ.getRemInPx)()))
        }, this.tokens = [gZ.l.subscribe("aimingOverlay", (ZZ => {
          this.sniperOverlay = "sniper" === ZZ
        })), gZ.l.subscribe("mouseState", (ZZ => {
          let {
            isDown: fZ
          } = ZZ;
          this.mouseDown = fZ
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      yE(ZZ) {
        ZZ !== this.enabled && (this.enabled = ZZ, this.drawnVisible = null, ZZ || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(ZZ, fZ) {
        var QZ, aZ;
        if (!this.enabled) return;
        const {
          api: sZ
        } = this, GZ = sZ.isAlive(this.localPlayerId) && null !== (QZ = null === (aZ = sZ.dD(this.localPlayerId)) || void 0 === aZ ? void 0 : aZ.name) && void 0 !== QZ ? QZ : null, pZ = (yZ = GZ) && IZ[yZ] || null;
        var yZ;
        if (this.setOwnsCrosshair(null !== pZ), !this.element) return;
        const rZ = sZ.getHeldGunInaccuracy(),
          NZ = null !== rZ,
          gZ = null !== pZ && !this.sniperOverlay && sZ.isCrosshairShown();
        if (gZ !== this.drawnVisible && (this.drawnVisible = gZ, this.element.style.display = gZ ? "block" : "none"), !gZ) return;
        const CZ = NZ ? function(ZZ) {
            return "launcher" === ZZ || "melee" === ZZ || "throwable" === ZZ ? "none" : "shotgun" === ZZ ? "cone" : "offset"
          }(pZ) : "none",
          KZ = null !== rZ && void 0 !== rZ ? rZ : 0;
        "cone" === CZ ? this.drawCone(pZ, this.coneRadiusVh(KZ, fZ) * this.gapPerVh, ZZ) : (this.coneDrawn = !1, this.draw(pZ, "none" === CZ ? 2 : this.offsetGap(KZ)));
        const vZ = !NZ && this.mouseDown;
        vZ !== this.drawnPressed && (this.drawnPressed = vZ, this.element.classList.toggle("Pressed", vZ))
      }
      dispose() {
        for (const ZZ of this.tokens) gZ.l.unsubscribe(ZZ);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(ZZ, fZ) {
        var QZ, aZ;
        ZZ !== this.drawnFamily ? (this.drawnFamily = ZZ, this.drawnGap = fZ, this.element.innerHTML = function(ZZ, fZ) {
          return `<svg viewBox="0 0 64 64">${hZ[ZZ](fZ).map(oZ).join("")}</svg>`
        }(ZZ, fZ), this.shapes = Array.from(null !== (QZ = null === (aZ = this.element.firstElementChild) || void 0 === aZ ? void 0 : aZ.children) && void 0 !== QZ ? QZ : [])) : fZ !== this.drawnGap && (this.drawnGap = fZ, function(ZZ, fZ, QZ) {
          const aZ = hZ[fZ](QZ);
          for (let sZ = 0; sZ < aZ.length; sZ++)
            for (const [fZ, QZ] of Object.entries(aZ[sZ].attrs)) {
              const aZ = String(QZ);
              ZZ[sZ].getAttribute(fZ) !== aZ && ZZ[sZ].setAttribute(fZ, aZ)
            }
        }(this.shapes, ZZ, fZ))
      }
      drawCone(ZZ, fZ, QZ) {
        ZZ === this.drawnFamily && this.coneDrawn ? this.shownRadius += (fZ - this.shownRadius) * (1 - Math.exp(-QZ / 80)) : this.shownRadius = fZ, this.coneDrawn = !0, this.draw(ZZ, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(ZZ, fZ) {
        if (!(fZ > 0)) return 1;
        const QZ = ZZ * yZ.b / 2;
        return Math.max(50 * Math.tan(QZ) / fZ, 1)
      }
      offsetGap(ZZ) {
        const fZ = 2 + ((0, rZ.e)(ZZ) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * fZ) / 2)
      }
      setOwnsCrosshair(ZZ) {
        ZZ !== this.ownsCrosshair && (this.ownsCrosshair = ZZ, document.body.classList.toggle("FrontlineCustomCrosshair", ZZ))
      }
    }
    var JZ = QZ(1360),
      cZ = QZ.n(JZ),
      bZ = QZ(42900),
      AZ = QZ(7076),
      WZ = QZ(1509),
      SZ = QZ(1900),
      LZ = QZ(42908),
      eZ = QZ(66442),
      MZ = QZ(66083);
    const XZ = "frontlineHudChanged",
      dZ = "frontlineScoreboardChanged";
    class EZ {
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
      zC(ZZ) {
        this.wire = ZZ, gZ.l.jI(XZ, ZZ, !0)
      }
      receiveScoreboard(ZZ) {
        const fZ = "scoreboard" === ZZ[0] ? (0, MZ.b)(ZZ[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: ZZ,
          endsAt: fZ
        }, gZ.l.jI(dZ, this.scoreboard, !0)
      }
    }
    var tZ = QZ(1395);
    const iZ = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function HZ(ZZ) {
      let {
        className: fZ,
        point: QZ
      } = ZZ;
      const [aZ, sZ, GZ, pZ, yZ, rZ] = QZ;
      return (0, tZ.jsxs)("div", {
        className: cZ()(fZ, `Owner-${sZ||"None"}`, `Leader-${pZ||"None"}`, {
          Contested: yZ,
          Here: rZ
        }),
        children: [(0, tZ.jsx)("span", {
          className: "FrontlinePointLetter",
          children: aZ
        }), (0, tZ.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${GZ}%`
          }
        })]
      })
    }
    const PZ = (0, sZ.memo)((function(ZZ) {
        let {
          points: fZ,
          markers: QZ
        } = ZZ;
        const {
          t: aZ
        } = (0, WZ.J)();
        return fZ ? (0, tZ.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: fZ.map((ZZ => {
            const [fZ, , , , , , , sZ] = ZZ;
            return (0, tZ.jsxs)("div", {
              ref: QZ.points.bindMarker(fZ),
              className: "FrontlinePointMarker",
              children: [(0, tZ.jsx)(HZ, {
                className: "FrontlinePointMarkerTile",
                point: ZZ
              }), (0, tZ.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [sZ && (0, tZ.jsx)("span", {
                  className: cZ()("FrontlinePointMarkerHomeTurf", `Team-${sZ}`),
                  children: aZ("frontlineHud:homeTurf", {
                    team: aZ(iZ[sZ])
                  })
                }), (0, tZ.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, fZ)
          }))
        }) : null
      })),
      UZ = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      kZ = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function VZ(ZZ) {
      let {
        hud: fZ,
        crosshair: QZ,
        damage: aZ,
        markers: sZ
      } = ZZ;
      const GZ = (0, SZ.k)(XZ, fZ.getWire()),
        pZ = (0, SZ.k)(dZ, fZ.getScoreboard());
      return (0, tZ.jsxs)(tZ.Fragment, {
        children: [(0, tZ.jsx)(eZ.d, {
          controller: aZ
        }), (0, tZ.jsx)(PZ, {
          points: "scoreboard" === pZ.wire[0] ? pZ.wire[6] : null,
          markers: sZ
        }), (0, tZ.jsx)(YZ, {
          view: pZ
        }), (0, tZ.jsx)("div", {
          className: "FrontlineReticle",
          ref: QZ.bindElement
        }), (0, tZ.jsx)(bZ.e, {
          children: (0, tZ.jsx)(DZ, {
            wire: GZ
          })
        })]
      })
    }
    const DZ = (0, sZ.memo)((function(ZZ) {
        let {
          wire: fZ
        } = ZZ;
        const {
          t: QZ
        } = (0, WZ.J)();
        if ("capture" === fZ[0]) {
          const [, ZZ, aZ, sZ, GZ, pZ, yZ] = fZ, rZ = Math.round(sZ / 100 * 24);
          return (0, tZ.jsxs)("div", {
            className: cZ()("FrontlinePlate", `Status-${aZ}`, `Leader-${GZ||"None"}`),
            children: [(0, tZ.jsx)(RZ, {}), (0, tZ.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, tZ.jsx)("span", {
                className: "FrontlineObjective",
                children: ZZ
              }), (0, tZ.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, tZ.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: QZ("frontlineHud:objective", {
                    point: ZZ,
                    friendly: pZ,
                    enemy: yZ
                  })
                }), (0, tZ.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: QZ(UZ[aZ])
                })]
              }), (0, tZ.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(sZ).padStart(3, "0"), (0, tZ.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, tZ.jsx)(FZ, {
              segments: 24,
              lit: rZ
            })]
          })
        }
        if ("alert" === fZ[0]) {
          const [, ZZ, aZ, sZ] = fZ;
          return (0, tZ.jsxs)("div", {
            className: cZ()("FrontlinePlate", "FrontlineAlert", `Tone-${sZ}`),
            children: [(0, tZ.jsx)(RZ, {}), (0, tZ.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: QZ(kZ[ZZ])
            }), (0, tZ.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: aZ
            })]
          })
        }
        return null
      })),
      YZ = (0, sZ.memo)((function(ZZ) {
        let {
          view: fZ
        } = ZZ;
        const {
          t: QZ
        } = (0, WZ.J)(), aZ = (0, sZ.useRef)(null), GZ = function(ZZ, fZ) {
          const [QZ, aZ] = (0, sZ.useState)(!1);
          return (0, sZ.useLayoutEffect)((() => {
            const fZ = ZZ.current;
            if (!fZ) return;
            const QZ = document.querySelector(AZ.z),
              sZ = document.querySelector(`.${AZ.D}`),
              GZ = () => {
                var ZZ;
                const GZ = fZ.querySelector(".FrontlineTeamTrack"),
                  pZ = (0, NZ.getRemInPx)(),
                  yZ = fZ.getBoundingClientRect().width - 2 * (null !== (ZZ = null === GZ || void 0 === GZ ? void 0 : GZ.getBoundingClientRect().width) && void 0 !== ZZ ? ZZ : 0),
                  rZ = window.innerWidth / 2,
                  gZ = QZ ? QZ.getBoundingClientRect().right : 0,
                  IZ = sZ ? sZ.getBoundingClientRect().left : window.innerWidth,
                  CZ = Math.min(rZ - gZ, IZ - rZ) - AZ.u - yZ / 2,
                  KZ = CZ < 6 * pZ,
                  vZ = KZ ? (window.innerWidth - yZ) / 2 - AZ.u : CZ;
                fZ.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(vZ,14*pZ)))}px`), aZ(KZ)
              };
            GZ();
            const pZ = new ResizeObserver(GZ);
            for (const ZZ of [fZ, QZ, sZ]) ZZ && pZ.observe(ZZ);
            return window.addEventListener("resize", GZ), () => {
              pZ.disconnect(), window.removeEventListener("resize", GZ)
            }
          }), [ZZ, fZ]), QZ
        }(aZ, "scoreboard" === fZ.wire[0]);
        if ("scoreboard" !== fZ.wire[0]) return null;
        const [, pZ, yZ, rZ, gZ, , IZ] = fZ.wire, CZ = "Red" === pZ ? "Blue" : "Red";
        return (0, tZ.jsxs)("div", {
          className: cZ()("FrontlineScoreboardContainer", {
            Below: GZ
          }),
          children: [(0, tZ.jsxs)("div", {
            ref: aZ,
            className: "FrontlineScoreboard",
            children: [(0, tZ.jsx)(RZ, {}), (0, tZ.jsx)(OZ, {
              team: pZ,
              tickets: yZ,
              goal: gZ,
              side: "Friendly"
            }), (0, tZ.jsx)("div", {
              className: "FrontlinePoints",
              children: IZ.map((ZZ => (0, tZ.jsx)(HZ, {
                className: "FrontlinePoint",
                point: ZZ
              }, ZZ[0])))
            }), (0, tZ.jsx)(OZ, {
              team: CZ,
              tickets: rZ,
              goal: gZ,
              side: "Enemy"
            })]
          }), (0, tZ.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, tZ.jsx)(TZ, {
              endsAt: fZ.endsAt
            }), (0, tZ.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: QZ("frontlineHud:ticketGoal", {
                goal: gZ
              })
            })]
          })]
        })
      }));

    function OZ(ZZ) {
      let {
        team: fZ,
        tickets: QZ,
        goal: aZ,
        side: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, WZ.J)(), pZ = String(QZ).padStart(3, "0"), yZ = pZ.search(/[1-9]/), rZ = -1 === yZ ? pZ : pZ.slice(0, yZ), NZ = Math.min(20, Math.floor(QZ / aZ * 20));
      return (0, tZ.jsxs)("div", {
        className: cZ()("FrontlineTeamScore", sZ, `Team-${fZ}`),
        children: [(0, tZ.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, tZ.jsx)("span", {
            className: "Lead",
            children: rZ
          }), -1 !== yZ && pZ.slice(yZ)]
        }), (0, tZ.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, tZ.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: GZ(iZ[fZ])
          }), (0, tZ.jsx)(FZ, {
            segments: 20,
            lit: NZ
          })]
        })]
      })
    }

    function FZ(ZZ) {
      let {
        segments: fZ,
        lit: QZ
      } = ZZ;
      return (0, tZ.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: fZ
        }, ((ZZ, fZ) => (0, tZ.jsx)("i", {
          className: cZ()({
            Lit: fZ < QZ
          })
        }, fZ)))
      })
    }

    function TZ(ZZ) {
      let {
        endsAt: fZ
      } = ZZ;
      const QZ = (0, LZ.h)(fZ);
      return (0, tZ.jsx)("div", {
        className: cZ()("FrontlineClock", {
          Urgent: QZ <= 60
        }),
        children: (0, LZ.d)(QZ)
      })
    }

    function RZ() {
      return (0, tZ.jsxs)(tZ.Fragment, {
        children: [(0, tZ.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, tZ.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var mZ = QZ(66450);
    class lZ {
      constructor(ZZ) {
        this.hud = ZZ, this.points = new mZ.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(ZZ, fZ) {
        this.points.setRender(ZZ);
        const QZ = this.hud.getScoreboard().wire;
        if ("scoreboard" === QZ[0] && this.points.hasMarkers())
          for (const [aZ, , , , , , sZ] of QZ[6]) sZ && this.points.update(aZ, sZ[0], sZ[1] + 2.5, sZ[2], fZ)
      }
    }
    var xZ = QZ(10020),
      wZ = QZ(1770);
    const jZ = "frontlineRoundEndChanged";
    class BZ {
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
      zC(ZZ) {
        const fZ = "roundEnd" === ZZ[0] ? performance.now() + ZZ[5] : 0;
        this.view = {
          wire: ZZ,
          key: this.view.key + 1,
          endsAt: fZ
        }, gZ.l.jI(jZ, this.view, !0)
      }
    }
    var Zf = QZ(4044);
    const ff = (0, sZ.lazy)((() => (0, wZ.e)(Promise.all([QZ.e(323), QZ.e(291)]).then((() => QZ(68812))), (ZZ => ZZ.FrontlineMvpLineup)))),
      Qf = [4800, 4e3, 3200],
      af = [1, 0, 2],
      sf = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Gf = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function pf(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, SZ.k)(jZ, fZ.getView()),
        aZ = (0, LZ.f)(QZ.endsAt);
      return "roundEnd" !== QZ.wire[0] || 1e3 * aZ < -2e3 ? null : (0, tZ.jsx)(yf, {
        wire: QZ.wire,
        secondsLeft: Math.max(0, Math.ceil(aZ))
      }, QZ.key)
    }
    const yf = (0, sZ.memo)((function(ZZ) {
      let {
        wire: fZ,
        secondsLeft: QZ
      } = ZZ;
      const {
        t: GZ
      } = (0, WZ.J)();
      (0, sZ.useEffect)((() => (0, Zf.g)()), []);
      const [, pZ, yZ, rZ, NZ, , gZ, IZ] = fZ, CZ = (0, sZ.useMemo)((() => af.filter((ZZ => ZZ < IZ.length))), [IZ]), KZ = (0, sZ.useMemo)((() => CZ.map((ZZ => {
        const [, , , , , fZ, QZ] = IZ[ZZ];
        return {
          cosmetics: aZ.map(((ZZ, QZ) => [ZZ, fZ[QZ]])),
          size: 0 === ZZ ? 1.15 : .85,
          heldGun: {
            name: QZ,
            aimed: 0 === ZZ
          },
          showAfterMs: Qf[ZZ]
        }
      }))), [IZ, CZ]);
      return (0, tZ.jsxs)("div", {
        className: cZ()("FrontlineRoundEnd", `Result-${pZ}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, tZ.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, tZ.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, tZ.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, tZ.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, tZ.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (vZ = GZ(sf[pZ]), /\p{Script=Arabic}/u.test(vZ) ? [vZ] : (0, xZ.b)(vZ)).map(((ZZ, fZ) => (0, tZ.jsx)("span", {
              style: {
                "--letter": fZ
              },
              children: ZZ
            }, fZ)))]
          }), (0, tZ.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [yZ && "victory" === pZ && (0, tZ.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: GZ("frontlineRoundEnd:comeback")
            }), (0, tZ.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, tZ.jsx)("b", {
                className: "Friendly",
                children: rZ
              }), " \u2013 ", (0, tZ.jsx)("b", {
                className: "Enemy",
                children: NZ
              })]
            })]
          })]
        }), CZ.length > 0 && (0, tZ.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": CZ.length
          },
          children: [(0, tZ.jsx)(sZ.Suspense, {
            fallback: null,
            children: (0, tZ.jsx)(ff, {
              className: "FrontlineRoundEndLineup",
              players: KZ
            })
          }), CZ.map((ZZ => (0, tZ.jsx)(rf, {
            mvp: IZ[ZZ],
            place: ZZ
          }, ZZ)))]
        }), (0, tZ.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: GZ("frontlineRoundEnd:nextFront", {
            map: gZ,
            seconds: String(QZ)
          })
        })]
      });
      var vZ
    }));

    function rf(ZZ) {
      let {
        mvp: fZ,
        place: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, WZ.J)(), [sZ, GZ, pZ, yZ, rZ] = fZ, [NZ, gZ] = aZ(function(ZZ, fZ) {
        return 1 === fZ && "damage" !== ZZ ? `frontlineRoundEnd:${ZZ}One` : `frontlineRoundEnd:${ZZ}`
      }(pZ, yZ), {
        name: "\0",
        count: yZ.toLocaleString()
      }).split("\0");
      return (0, tZ.jsxs)("div", {
        className: cZ()("FrontlineMvpCard", `Place-${QZ+1}`, `Team-${GZ}`),
        style: {
          "--revealMs": `${Qf[QZ]}ms`
        },
        children: [(0, tZ.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, tZ.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, tZ.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: aZ(Gf[QZ])
        }), (0, tZ.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [NZ, (0, tZ.jsx)("span", {
            className: "FrontlineMvpName",
            children: sZ
          }), gZ]
        }), (0, tZ.jsx)("div", {
          className: "FrontlineMvpKit",
          children: rZ
        })]
      })
    }
    const Nf = function(ZZ, fZ, QZ, aZ) {
      let {
        localPlayerId: yZ
      } = aZ;
      const rZ = new EZ,
        NZ = new BZ;
      let gZ = null,
        IZ = null,
        CZ = null,
        KZ = null,
        vZ = null,
        uZ = [!1, !1];
      const qZ = () => {
        var ZZ, fZ;
        const [QZ, aZ] = uZ;
        null === (ZZ = IZ) || void 0 === ZZ || ZZ.yE(!QZ), null === (fZ = CZ) || void 0 === fZ || fZ.yE(!aZ)
      };
      return {
        onCreate: ZZ => {
          gZ = ZZ, IZ = new nZ(ZZ, yZ), CZ = new pZ.d(ZZ, yZ), KZ = new lZ(rZ), qZ(), vZ = (0, GZ.J)((0, sZ.createElement)(sZ.Fragment, null, (0, sZ.createElement)(VZ, {
            hud: rZ,
            crosshair: IZ,
            damage: CZ,
            markers: KZ
          }), (0, sZ.createElement)(pf, {
            controller: NZ
          })))
        },
        onClose: () => {
          var ZZ, fZ, QZ, aZ;
          null === (ZZ = vZ) || void 0 === ZZ || ZZ(), null === (fZ = IZ) || void 0 === fZ || fZ.dispose(), IZ = null, null === (QZ = CZ) || void 0 === QZ || QZ.dispose(), CZ = null, null === (aZ = KZ) || void 0 === aZ || aZ.points.dispose(), KZ = null, gZ = null
        },
        onAfterRender: (ZZ, fZ) => {
          var QZ, aZ, sZ, GZ, pZ;
          null === (QZ = IZ) || void 0 === QZ || QZ.frame(ZZ, fZ.tanHalfFovY), null === (aZ = CZ) || void 0 === aZ || aZ.frame(fZ.cameraHeading), null === (sZ = KZ) || void 0 === sZ || sZ.frame(fZ, null !== (GZ = null === (pZ = gZ) || void 0 === pZ ? void 0 : pZ.getPositionView(yZ)) && void 0 !== GZ ? GZ : null)
        },
        onReceivedMessageFromServer: (ZZ, fZ) => {
          "frontlineHud" === ZZ ? rZ.zC(fZ) : "frontlineScoreboard" === ZZ ? rZ.receiveScoreboard(fZ) : "frontlineRoundEnd" === ZZ ? NZ.zC(fZ) : "frontlinePrefs" === ZZ && (uZ = fZ, qZ())
        }
      }
    }
  },
  66442: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ
    });
    var aZ = QZ(74),
      sZ = QZ(1395);
    const GZ = (0, aZ.memo)((function(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      return (0, sZ.jsxs)("div", {
        className: "DamageFeedback",
        ref: fZ.bindElement,
        children: [(0, sZ.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, sZ.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, sZ.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66438: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => NZ
    });
    var aZ = QZ(4588),
      sZ = QZ(23);
    const GZ = "DamageFeedbackArcsShown",
      pZ = "DamageFeedbackLowShown",
      yZ = .45,
      rZ = .2;
    class NZ {
      constructor(ZZ, fZ) {
        let {
          arcs: QZ = !0,
          edgeGlow: aZ = !0,
          lowHealthShade: GZ = !0,
          enabled: pZ = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ZZ, this.localPlayerId = fZ, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.lG = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ZZ => {
          var fZ, QZ;
          this.clearHits(), this.root = ZZ, this.lowLayer = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.querySelector(".DamageFeedbackLow")) && void 0 !== fZ ? fZ : null, this.arcLayer = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.querySelector(".DamageFeedbackArcs")) && void 0 !== QZ ? QZ : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: QZ,
          edgeGlow: aZ,
          lowHealthShade: GZ
        }, this.enabled = pZ, this.token = sZ.l.subscribe("damagedByOtherPlayer", (ZZ => {
          let {
            direction: fZ,
            TG: QZ
          } = ZZ;
          this.onHurt(fZ, QZ)
        })), this.syncHealth(), this.showBodyClasses()
      }
      yE(ZZ) {
        ZZ !== this.enabled && (this.enabled = ZZ, this.showBodyClasses(), ZZ || this.clearHits(), this.showRoot())
      }
      frame(ZZ) {
        this.syncHealth(), this.cameraHeading = ZZ;
        for (const fZ of this.arcs) this.drawArcAngle(fZ)
      }
      dispose() {
        sZ.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(GZ, pZ)
      }
      showBodyClasses() {
        document.body.classList.toggle(GZ, this.enabled && this.parts.arcs), document.body.classList.toggle(pZ, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ZZ;
        const fZ = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          QZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.watchingId) && void 0 !== ZZ ? ZZ : null;
        QZ !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = QZ);
        const sZ = (0, aZ.d)(fZ, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          GZ = (0, aZ.d)(fZ, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          pZ = (0, aZ.d)(fZ, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(sZ, this.readHealth) && Object.is(GZ, this.readShield) && Object.is(pZ, this.readMaxHealth)) return;
        if (this.readHealth = sZ, this.readShield = GZ, this.readMaxHealth = pZ, null === sZ || void 0 === sZ || !pZ) return this.lastHealthPool = null, this.maxHealth = null, this.lG = 1, this.dead = !1, void this.drawLow();
        const yZ = sZ + (null !== GZ && void 0 !== GZ ? GZ : 0);
        if (null !== this.lastHealthPool && yZ < this.lastHealthPool) {
          const ZZ = performance.now(),
            fZ = (this.lastHealthPool - yZ) / pZ;
          this.lastDrop = ZZ - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + fZ,
            at: this.lastDrop.at
          } : {
            frac: fZ,
            at: ZZ
          }
        }
        this.dead = sZ <= 0, this.dead && this.clearHits(), this.lastHealthPool = yZ, this.maxHealth = pZ, this.lG = sZ > 0 ? sZ / pZ : 1, this.drawLow()
      }
      onHurt(ZZ, fZ) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const QZ = Math.min(1, this.takeDamageFrac(fZ) / .3);
        null !== ZZ && this.parts.arcs && this.showArc(ZZ, QZ), this.parts.edgeGlow && this.flashEdge(null === ZZ ? null : ZZ - this.cameraHeading, .4 + .6 * QZ)
      }
      takeDamageFrac(ZZ) {
        if (void 0 !== ZZ && this.maxHealth) return ZZ / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: fZ
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, fZ
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ZZ = IZ((yZ - this.lG) / .25),
          fZ = IZ((rZ - this.lG) / .15000000000000002),
          QZ = this.lG < yZ;
        this.lowLayer.classList.toggle("Active", QZ), this.lowLayer.classList.toggle("Critical", this.lG < rZ), this.lowLayer.style.opacity = String(QZ ? .55 + .3 * ZZ + .15 * fZ : 0)
      }
      showArc(ZZ, fZ) {
        var QZ, aZ;
        if (!this.arcLayer) return;
        let sZ = this.arcs.find((fZ => gZ(fZ.direction, ZZ) < .6));
        if (!sZ) {
          const fZ = document.createElement("div");
          fZ.className = "DamageFeedbackArc", fZ.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(fZ), sZ = {
            element: fZ,
            direction: ZZ,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(sZ)
        }
        sZ.direction = ZZ, this.drawArcAngle(sZ);
        const GZ = sZ.fade ? Number(getComputedStyle(sZ.element).opacity) : 0;
        null === (QZ = sZ.fade) || void 0 === QZ || QZ.cancel(), null === (aZ = sZ.pop) || void 0 === aZ || aZ.cancel(), sZ.element.style.opacity = "1";
        const pZ = sZ.element.animate([{
          opacity: GZ
        }, {
          opacity: 1
        }], 144);
        sZ.fade = pZ, sZ.pop = sZ.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * fZ
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const yZ = sZ;
        pZ.onfinish = () => {
          if (yZ.fade !== pZ) return;
          const ZZ = yZ.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ZZ.startTime = pZ.startTime, yZ.fade = ZZ, ZZ.onfinish = () => {
            yZ.fade === ZZ && (yZ.element.remove(), CZ(this.arcs, yZ))
          }
        }
      }
      drawArcAngle(ZZ) {
        const fZ = ZZ.direction - this.cameraHeading;
        (null === ZZ.drawnAngle || Math.abs(fZ - ZZ.drawnAngle) > .005) && (ZZ.drawnAngle = fZ, ZZ.element.style.rotate = `${fZ}rad`)
      }
      flashEdge(ZZ, fZ) {
        var QZ, aZ, sZ;
        if (!this.root) return;
        let GZ = this.flashes.find((fZ => null === fZ.angle || null === ZZ ? fZ.angle === ZZ : gZ(fZ.angle, ZZ) < .5));
        if (!GZ) {
          const fZ = document.createElement("div");
          fZ.className = "DamageFeedbackFlash";
          const QZ = fZ.appendChild(document.createElement("div"));
          QZ.className = "DamageFeedbackFlashGlow", this.root.insertBefore(fZ, this.arcLayer), GZ = {
            element: fZ,
            glow: QZ,
            angle: ZZ,
            level: 0,
            animation: null
          }, this.flashes.push(GZ)
        }
        const pZ = null === (QZ = GZ.animation) || void 0 === QZ || null === (aZ = QZ.effect) || void 0 === aZ ? void 0 : aZ.getComputedTiming().progress,
          yZ = null === pZ || void 0 === pZ ? 0 : GZ.level * (1 - pZ);
        GZ.level = Math.min(1, Math.max(fZ, yZ + .6 * fZ)), GZ.angle = ZZ;
        const {
          x: rZ,
          y: NZ,
          rx: IZ,
          ry: KZ
        } = function(ZZ, fZ) {
          const QZ = window.innerWidth,
            aZ = window.innerHeight;
          if (null === ZZ) return {
            x: QZ / 2,
            y: aZ / 2,
            rx: 0,
            ry: 0
          };
          const sZ = Math.sin(ZZ),
            GZ = -Math.cos(ZZ),
            pZ = QZ / 2 / Math.max(1e-6, Math.abs(sZ)),
            yZ = aZ / 2 / Math.max(1e-6, Math.abs(GZ)),
            rZ = Math.min(pZ, yZ),
            NZ = Math.round(QZ / 2 + sZ * rZ),
            gZ = Math.round(aZ / 2 + GZ * rZ),
            IZ = aZ / 100 * (.85 + .25 * fZ),
            CZ = pZ <= yZ,
            KZ = Math.round((CZ ? 30 : 74) * IZ),
            vZ = Math.round((CZ ? 58 : 26) * IZ);
          return {
            x: NZ,
            y: gZ,
            rx: KZ,
            ry: vZ
          }
        }(ZZ, GZ.level), {
          style: vZ
        } = GZ.glow;
        GZ.glow.classList.toggle("Everywhere", null === ZZ), vZ.setProperty("--glowX", `${rZ}px`), vZ.setProperty("--glowY", `${NZ}px`), vZ.setProperty("--glowRx", `${IZ}px`), vZ.setProperty("--glowRy", `${KZ}px`), GZ.element.style.transformOrigin = `${rZ}px ${NZ}px`, null === (sZ = GZ.animation) || void 0 === sZ || sZ.cancel();
        const uZ = GZ.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: GZ.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * GZ.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * GZ.level
        });
        GZ.animation = uZ;
        const qZ = GZ;
        uZ.onfinish = () => {
          qZ.animation === uZ && (qZ.element.remove(), CZ(this.flashes, qZ))
        }
      }
      clearHits() {
        for (const aZ of this.arcs) {
          var ZZ, fZ;
          null === (ZZ = aZ.fade) || void 0 === ZZ || ZZ.cancel(), aZ.fade = null, null === (fZ = aZ.pop) || void 0 === fZ || fZ.cancel(), aZ.element.remove()
        }
        this.arcs.length = 0;
        for (const aZ of this.flashes) {
          var QZ;
          null === (QZ = aZ.animation) || void 0 === QZ || QZ.cancel(), aZ.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function gZ(ZZ, fZ) {
      return Math.abs(Math.atan2(Math.sin(ZZ - fZ), Math.cos(ZZ - fZ)))
    }

    function IZ(ZZ) {
      return Math.max(0, Math.min(1, ZZ))
    }

    function CZ(ZZ, fZ) {
      const QZ = ZZ.indexOf(fZ); - 1 !== QZ && ZZ.splice(QZ, 1)
    }
  },
  10020: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ
    });
    const aZ = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function sZ(ZZ) {
      return null === aZ ? Array.from(ZZ) : Array.from(aZ.segment(ZZ), (ZZ => {
        let {
          segment: fZ
        } = ZZ;
        return fZ
      }))
    }
  },
  66207: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      d: () => GZ
    });
    const aZ = new WeakMap;

    function sZ(ZZ) {
      let fZ = aZ.get(ZZ);
      return fZ || (fZ = {
        hidden: ZZ.hidden,
        x: NaN,
        y: NaN
      }, aZ.set(ZZ, fZ)), fZ
    }

    function GZ(ZZ, fZ) {
      const QZ = sZ(ZZ);
      QZ.hidden !== fZ && (QZ.hidden = fZ, ZZ.hidden = fZ)
    }

    function pZ(ZZ, fZ, QZ) {
      const aZ = sZ(ZZ);
      aZ.x === fZ && aZ.y === QZ || (aZ.x = fZ, aZ.y = QZ, ZZ.style.translate = `${fZ}vw ${QZ}vh`)
    }
  },
  10393: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = {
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
for (const ZZ in modules) Object.freeze(modules[ZZ]);