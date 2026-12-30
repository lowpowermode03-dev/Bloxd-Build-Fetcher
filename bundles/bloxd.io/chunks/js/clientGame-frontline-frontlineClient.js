export const id = 20;
export const ids = [20];
export const modules = {
  42764: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Dm,
      c: () => Pm,
      f: () => Fm,
      h: () => Jm,
      i: () => em,
      l: () => tm,
      o: () => um
    });
    var am = Qm(39728),
      Xm = Qm(5094),
      Om = Qm(5102),
      nm = Qm(13482),
      gm = Qm(1920),
      Ym = Qm(7331),
      cm = Qm(54),
      Km = Qm(63),
      ym = Qm(1375);

    function em() {
      var mm;
      return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
        children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
      })
    }

    function Fm(mm) {
      var xm;
      let {
        show: Qm
      } = mm;
      (0, gm.h)(Xm.f, (0, Xm.D)());
      const Ym = null === (xm = (0, Xm.D)()) || void 0 === xm ? void 0 : xm.menu;
      return (0, cm.useEffect)((() => {
        var mm;
        Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
      }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
        showing: Qm,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ym || void 0 === Ym ? void 0 : Ym.content
      })
    }
    const bm = new Map;

    function Vm(mm) {
      let xm = bm.get(mm);
      return xm || (xm = new Ym.b, bm.set(mm, xm)), xm
    }

    function Dm(mm) {
      let {
        placement: xm = "bottom"
      } = mm;
      const Qm = (0, cm.useRef)(null);
      return (0, cm.useLayoutEffect)((() => Vm(xm).claim(Qm.current)), [xm]), (0, ym.jsx)("div", {
        ref: Qm,
        id: `clientGameHud-${xm}`,
        style: {
          display: "contents"
        }
      })
    }

    function um(mm) {
      return (0, Ym.d)(Vm(mm))
    }

    function Pm(mm) {
      let {
        children: xm,
        placement: Qm = "bottom"
      } = mm;
      const am = um(Qm);
      return am ? (0, Km.createPortal)(xm, am) : null
    }
    const tm = new Ym.b;

    function Jm() {
      const mm = (0, Ym.d)(tm);
      return (0, ym.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === mm ? void 0 : {
          "--top-hud-floor": `${mm}px`
        },
        children: (0, ym.jsx)(Dm, {
          placement: "topCentre"
        })
      })
    }
  },
  39728: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om
    });
    var am = Qm(7666),
      Xm = Qm(7656);

    function Om(mm) {
      let {
        children: xm,
        showing: Qm,
        globallyUniqueKey: Om,
        alwaysMountChildren: nm = !1,
        doGameplayStartStopOnShow: gm = !0,
        keepsMovement: Ym = !1
      } = mm;
      return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
    }
  },
  42781: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      c: () => Xm,
      e: () => Om
    });
    var am = Qm(54);

    function Xm(mm) {
      return gm(mm, Ym)
    }

    function Om(mm) {
      return gm(mm, cm)
    }

    function nm(mm) {
      return `${Math.floor(mm/60)}:${String(mm%60).padStart(2,"0")}`
    }

    function gm(mm, xm) {
      const [, Qm] = (0, am.useState)(null);
      return (0, am.useEffect)((() => {
        if (0 === mm) return;
        const am = window.setInterval((() => {
          const am = xm(mm);
          Qm((xm => (null === xm || void 0 === xm ? void 0 : xm.endsAt) === mm && xm.value === am ? xm : {
            endsAt: mm,
            value: am
          }))
        }), 250);
        return () => {
          window.clearInterval(am)
        }
      }), [mm, xm]), xm(mm)
    }

    function Ym(mm) {
      return (mm - performance.now()) / 1e3
    }

    function cm(mm) {
      return Math.max(0, Math.ceil(Ym(mm)))
    }
  },
  42806: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    const am = [{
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

    function Xm(mm, xm, Qm) {
      const Xm = Math.abs(mm - xm),
        Om = Date.now() - Qm;
      for (const nm of am)
        if (mm < nm.maxDist) return Xm >= nm.hardUpdateDist || Om > nm.timeBetweenSoftChecks && Xm >= nm.softUpdateDist;
      return !1
    }
  },
  13482: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => Xm
    });
    let am = null;
    const Xm = function(mm) {
        const xm = {
          cycle: mm,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return am = xm, () => {
          am === xm && (am = null)
        }
      },
      Om = () => {
        var mm;
        return null !== (mm = am) && void 0 !== mm && mm.canCycle() ? am.cycle : null
      }
  },
  66203: (mm, xm, Qm) => {
    function am(mm, xm, Qm) {
      var am;
      const {
        width: Xm,
        height: Om
      } = Qm, nm = null !== (am = mm.text) && void 0 !== am ? am : mm, gm = (nm.x / 100 - .5) * Xm, Ym = (nm.y / 100 - .5) * Om, cm = Xm / 2 - xm.x;
      if (null !== mm.text && Math.abs(gm) <= cm && Ym >= xm.top - Om / 2 && Ym <= Om / 2 - xm.bottom) return {
        x: nm.x,
        y: nm.y
      };
      const Km = Math.min(0 === gm ? 1 / 0 : cm / Math.abs(gm), Ym > 0 ? (Om / 2 - xm.bottom) / Ym : Ym < 0 ? (xm.top - Om / 2) / Ym : 1 / 0);
      return !Number.isFinite(Km) || Km < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + gm * Km / Xm * 100,
        y: 50 + Ym * Km / Om * 100
      }
    }
    Qm.d(xm, {
      c: () => am
    })
  },
  65866: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    const am = 1e3;

    function Xm(mm, xm) {
      const Qm = performance.now() + mm;
      return 0 !== xm && Math.abs(Qm - xm) < am ? xm : Qm
    }
  },
  66199: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym
    });
    var am = Qm(42806),
      Xm = Qm(1469),
      Om = Qm(1501),
      nm = Qm(65959),
      gm = Qm(66203);
    class Ym {
      constructor(mm, xm) {
        var Qm;
        this.classes = mm, this.distanceKey = xm, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.UF = !1, this.lD = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.lD), null === (Qm = window.visualViewport) || void 0 === Qm || Qm.addEventListener("resize", this.lD)
      }
      bindMarker(mm) {
        const xm = this.refs.get(mm);
        if (xm) return xm;
        const Qm = xm => {
          var am;
          null === (am = this.markers.get(mm)) || void 0 === am || am.stopObserving(), this.markers.delete(mm), xm && !this.UF ? (this.markers.set(mm, this.mount(xm)), this.refs.set(mm, Qm)) : this.refs.delete(mm)
        };
        return this.refs.set(mm, Qm), Qm
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(mm) {
        this.render = mm
      }
      update(mm, xm, Qm, am, Xm) {
        const Om = this.markers.get(mm);
        Om && (Om.target ??= [0, 0, 0], Om.target[0] = xm, Om.target[1] = Qm, Om.target[2] = am, this.place(Om), this.Sm(Om, Xm && Math.hypot(xm - Xm[0], Qm - Xm[1], am - Xm[2])))
      }
      toggleClass(mm, xm, Qm) {
        var am;
        null === (am = this.markers.get(mm)) || void 0 === am || am.root.classList.toggle(xm, Qm)
      }
      dispose() {
        var mm;
        this.UF = !0, window.removeEventListener("resize", this.lD), null === (mm = window.visualViewport) || void 0 === mm || mm.removeEventListener("resize", this.lD);
        for (const xm of this.markers.values()) xm.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(mm) {
        const {
          render: xm,
          viewport: Qm
        } = this;
        if (!xm || !mm.target) return;
        const am = (50 - xm.screenBandPct.y) / 100 * Qm.height,
          Xm = {
            x: mm.halfSize.width + 8,
            top: mm.halfSize.height + 8,
            bottom: mm.halfSize.height + mm.labelsBelow + am
          },
          Om = xm.projectWorldPosToViewport(mm.target),
          Ym = null !== Om && void 0 !== Om ? Om : xm.projectWorldPosToScreenPos(mm.target),
          cm = (0, gm.c)({
            x: Ym.x,
            y: Ym.y,
            text: Om
          }, Xm, Qm);
        (0, nm.d)(mm.root, Math.round(100 * cm.x) / 100, Math.round(100 * cm.y) / 100)
      }
      Sm(mm, xm) {
        if (null === xm) return void(null !== mm.metres && (mm.metres = null, mm.distance.textContent = ""));
        const Qm = Date.now();
        (null === mm.metres || (0, am.d)(xm, mm.metres, mm.metresShownAt)) && (mm.metres = Math.round(xm), mm.metresShownAt = Qm, mm.distance.textContent = (0, Xm.u)(Om.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(mm.metres)
        }))
      }
      mount(mm) {
        const xm = {
            root: mm,
            distance: mm.querySelector(`.${this.classes.distance}`),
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
          Qm = mm.querySelector(`.${this.classes.labels}`),
          am = new ResizeObserver((() => {
            xm.halfSize = {
              width: Math.max(mm.offsetWidth, Qm.offsetWidth) / 2,
              height: mm.offsetHeight / 2
            }, xm.labelsBelow = Qm.offsetTop + Qm.offsetHeight - mm.offsetHeight, this.place(xm)
          }));
        return am.observe(mm, {
          box: "border-box"
        }), am.observe(Qm, {
          box: "border-box"
        }), xm.stopObserving = () => {
          am.disconnect()
        }, xm
      }
    }
  },
  66181: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => cx
    });
    const am = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var Xm = Qm(54),
      Om = Qm(5094),
      nm = Qm(66188),
      gm = Qm(10439),
      Ym = Qm(42787),
      cm = Qm(2403),
      Km = Qm(23);
    const ym = {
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
    const em = 32;

    function Fm(mm, xm, Qm, am) {
      return {
        tag: "line",
        attrs: {
          x1: mm,
          y1: xm,
          x2: Qm,
          y2: am,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function bm(mm) {
      return {
        tag: "circle",
        attrs: {
          cx: em,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em,
          r: mm,
          class: "Fill"
        }
      }
    }

    function Vm(mm, xm) {
      return {
        tag: "path",
        attrs: {
          d: mm,
          "stroke-width": xm
        }
      }
    }

    function Dm(mm, xm, Qm) {
      return {
        tag: "circle",
        attrs: {
          cx: em,
          cy: em,
          r: mm,
          "stroke-width": xm,
          class: Qm
        }
      }
    }

    function um(mm, xm, Qm) {
      return {
        tag: "text",
        attrs: {
          x: mm,
          y: xm,
          class: "Fill Label"
        },
        text: Qm
      }
    }
    const Pm = {
      pistol: mm => [Fm(em, em - mm - 5, em, em - mm), Fm(em - mm - 5, em, em - mm, em), Fm(em + mm, em, em + mm + 5, em), bm(1.4)],
      rifle: mm => [Fm(em, em - mm - 8, em, em - mm), Fm(em, em + mm, em, em + mm + 8), Fm(em - mm - 8, em, em - mm, em), Fm(em + mm, em, em + mm + 8, em), bm(1)],
      smg: mm => {
        const xm = Math.PI / 2,
          Qm = [];
        for (let nm = 0; nm < 4; nm++) Qm.push((Xm = nm * xm + .35, Om = (nm + 1) * xm - .35, Vm(`M${em+(am=6+mm)*Math.cos(Xm)} ${em+am*Math.sin(Xm)} A${am} ${am} 0 0 1 ${em+am*Math.cos(Om)} ${em+am*Math.sin(Om)}`, 2)));
        var am, Xm, Om;
        return [...Qm, bm(1.4)]
      },
      shotgun: mm => [Dm(mm, 3, "Ring Outline"), Dm(mm, 1.5, "Ring")],
      marksman: mm => [Vm(`M${26-mm/2} ${39+mm/2} L32 33 L${38+mm/2} ${39+mm/2}`, 2), Fm(14 - mm, em, 24 - mm, em, 1.5), Fm(40 + mm, em, 50 + mm, em, 1.5), Fm(14 - mm, 30, 14 - mm, 34, 1.5), Fm(50 + mm, 30, 50 + mm, 34, 1.5)],
      machineGun: mm => {
        const xm = 10 + mm,
          Qm = [];
        for (const [am, Xm] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Qm.push(Vm(`M${em+am*xm} ${em+Xm*(xm-5)} L${em+am*xm} ${em+Xm*xm} L${em+am*(xm-5)} ${em+Xm*xm}`, 2));
        return [...Qm, Fm(em, 28, em, 36, 1.5), Fm(28, em, 36, em, 1.5)]
      },
      launcher: () => [Fm(14, 30, 50, 30, 1.5), Fm(em, 24, em, 52, 1.5), Fm(28, 38, 36, 38, 1.5), Fm(29, 44, 35, 44, 1.5), Fm(30, 50, 34, 50, 1.5), um(38, 40, "100"), um(37, 46, "200"), bm(1.4, 30)],
      melee: () => [Vm("M32 26 L38 32 L32 38 L26 32 Z", 1.5), bm(1.2)],
      throwable: () => [bm(1.6)]
    };

    function tm(mm) {
      let {
        tag: xm,
        attrs: Qm,
        text: am
      } = mm, Xm = `<${xm}`;
      for (const [Om, nm] of Object.entries(Qm)) Xm += ` ${Om}="${nm}"`;
      return void 0 === am ? `${Xm}/>` : `${Xm}>${am}</${xm}>`
    }
    class Jm {
      constructor(mm, xm) {
        this.api = mm, this.localPlayerId = xm, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = mm => {
          this.element = mm, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, mm && !this.enabled && (mm.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, cm.getRemInPx)()))
        }, this.tokens = [Km.k.subscribe("aimingOverlay", (mm => {
          this.sniperOverlay = "sniper" === mm
        })), Km.k.subscribe("mouseState", (mm => {
          let {
            isDown: xm
          } = mm;
          this.mouseDown = xm
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      kS(mm) {
        mm !== this.enabled && (this.enabled = mm, this.drawnVisible = null, mm || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(mm, xm) {
        var Qm, am;
        if (!this.enabled) return;
        const {
          api: Xm
        } = this, Om = Xm.isAlive(this.localPlayerId) && null !== (Qm = null === (am = Xm.yI(this.localPlayerId)) || void 0 === am ? void 0 : am.name) && void 0 !== Qm ? Qm : null, nm = (gm = Om) && ym[gm] || null;
        var gm;
        if (this.setOwnsCrosshair(null !== nm), !this.element) return;
        const Ym = Xm.getHeldGunInaccuracy(),
          cm = null !== Ym,
          Km = null !== nm && !this.sniperOverlay && Xm.isCrosshairShown();
        if (Km !== this.drawnVisible && (this.drawnVisible = Km, this.element.style.display = Km ? "block" : "none"), !Km) return;
        const em = cm ? function(mm) {
            return "launcher" === mm || "melee" === mm || "throwable" === mm ? "none" : "shotgun" === mm ? "cone" : "offset"
          }(nm) : "none",
          Fm = null !== Ym && void 0 !== Ym ? Ym : 0;
        "cone" === em ? this.drawCone(nm, this.coneRadiusVh(Fm, xm) * this.gapPerVh, mm) : (this.coneDrawn = !1, this.draw(nm, "none" === em ? 2 : this.offsetGap(Fm)));
        const bm = !cm && this.mouseDown;
        bm !== this.drawnPressed && (this.drawnPressed = bm, this.element.classList.toggle("Pressed", bm))
      }
      dispose() {
        for (const mm of this.tokens) Km.k.unsubscribe(mm);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(mm, xm) {
        var Qm, am;
        mm !== this.drawnFamily ? (this.drawnFamily = mm, this.drawnGap = xm, this.element.innerHTML = function(mm, xm) {
          return `<svg viewBox="0 0 64 64">${Pm[mm](xm).map(tm).join("")}</svg>`
        }(mm, xm), this.shapes = Array.from(null !== (Qm = null === (am = this.element.firstElementChild) || void 0 === am ? void 0 : am.children) && void 0 !== Qm ? Qm : [])) : xm !== this.drawnGap && (this.drawnGap = xm, function(mm, xm, Qm) {
          const am = Pm[xm](Qm);
          for (let Xm = 0; Xm < am.length; Xm++)
            for (const [xm, Qm] of Object.entries(am[Xm].attrs)) {
              const am = String(Qm);
              mm[Xm].getAttribute(xm) !== am && mm[Xm].setAttribute(xm, am)
            }
        }(this.shapes, mm, xm))
      }
      drawCone(mm, xm, Qm) {
        mm === this.drawnFamily && this.coneDrawn ? this.shownRadius += (xm - this.shownRadius) * (1 - Math.exp(-Qm / 80)) : this.shownRadius = xm, this.coneDrawn = !0, this.draw(mm, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(mm, xm) {
        if (!(xm > 0)) return 1;
        const Qm = mm * gm.b / 2;
        return Math.max(50 * Math.tan(Qm) / xm, 1)
      }
      offsetGap(mm) {
        const xm = 2 + ((0, Ym.i)(mm) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * xm) / 2)
      }
      setOwnsCrosshair(mm) {
        mm !== this.ownsCrosshair && (this.ownsCrosshair = mm, document.body.classList.toggle("FrontlineCustomCrosshair", mm))
      }
    }
    var Am = Qm(1349),
      Zm = Qm.n(Am),
      km = Qm(42764),
      om = Qm(7309),
      Sm = Qm(1469),
      Tm = Qm(1920),
      rm = Qm(42781),
      dm = Qm(66191),
      sm = Qm(65866);
    const Gm = "frontlineHudChanged",
      fm = "frontlineScoreboardChanged";
    class hm {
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
      Dy(mm) {
        this.wire = mm, Km.k.LK(Gm, mm, !0)
      }
      receiveScoreboard(mm) {
        const xm = "scoreboard" === mm[0] ? (0, sm.e)(mm[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: mm,
          endsAt: xm
        }, Km.k.LK(fm, this.scoreboard, !0)
      }
    }
    var Um = Qm(1375);
    const Nm = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function wm(mm) {
      let {
        className: xm,
        point: Qm
      } = mm;
      const [am, Xm, Om, nm, gm, Ym] = Qm;
      return (0, Um.jsxs)("div", {
        className: Zm()(xm, `Owner-${Xm||"None"}`, `Leader-${nm||"None"}`, {
          Contested: gm,
          Here: Ym
        }),
        children: [(0, Um.jsx)("span", {
          className: "FrontlinePointLetter",
          children: am
        }), (0, Um.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Om}%`
          }
        })]
      })
    }
    const Im = (0, Xm.memo)((function(mm) {
        let {
          points: xm,
          markers: Qm
        } = mm;
        const {
          t: am
        } = (0, Sm.A)();
        return xm ? (0, Um.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: xm.map((mm => {
            const [xm, , , , , , , Xm] = mm;
            return (0, Um.jsxs)("div", {
              ref: Qm.points.bindMarker(xm),
              className: "FrontlinePointMarker",
              children: [(0, Um.jsx)(wm, {
                className: "FrontlinePointMarkerTile",
                point: mm
              }), (0, Um.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Xm && (0, Um.jsx)("span", {
                  className: Zm()("FrontlinePointMarkerHomeTurf", `Team-${Xm}`),
                  children: am("frontlineHud:homeTurf", {
                    team: am(Nm[Xm])
                  })
                }), (0, Um.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, xm)
          }))
        }) : null
      })),
      Em = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      Bm = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function pm(mm) {
      let {
        hud: xm,
        crosshair: Qm,
        damage: am,
        markers: Xm
      } = mm;
      const Om = (0, Tm.h)(Gm, xm.getWire()),
        nm = (0, Tm.h)(fm, xm.getScoreboard());
      return (0, Um.jsxs)(Um.Fragment, {
        children: [(0, Um.jsx)(dm.b, {
          controller: am
        }), (0, Um.jsx)(Im, {
          points: "scoreboard" === nm.wire[0] ? nm.wire[6] : null,
          markers: Xm
        }), (0, Um.jsx)(Mm, {
          view: nm
        }), (0, Um.jsx)("div", {
          className: "FrontlineReticle",
          ref: Qm.bindElement
        }), (0, Um.jsx)(km.c, {
          children: (0, Um.jsx)(lm, {
            wire: Om
          })
        })]
      })
    }
    const lm = (0, Xm.memo)((function(mm) {
        let {
          wire: xm
        } = mm;
        const {
          t: Qm
        } = (0, Sm.A)();
        if ("capture" === xm[0]) {
          const [, mm, am, Xm, Om, nm, gm] = xm, Ym = Math.round(Xm / 100 * 24);
          return (0, Um.jsxs)("div", {
            className: Zm()("FrontlinePlate", `Status-${am}`, `Leader-${Om||"None"}`),
            children: [(0, Um.jsx)(qm, {}), (0, Um.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, Um.jsx)("span", {
                className: "FrontlineObjective",
                children: mm
              }), (0, Um.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, Um.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Qm("frontlineHud:objective", {
                    point: mm,
                    friendly: nm,
                    enemy: gm
                  })
                }), (0, Um.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Qm(Em[am])
                })]
              }), (0, Um.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Xm).padStart(3, "0"), (0, Um.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, Um.jsx)(Wm, {
              segments: 24,
              lit: Ym
            })]
          })
        }
        if ("alert" === xm[0]) {
          const [, mm, am, Xm] = xm;
          return (0, Um.jsxs)("div", {
            className: Zm()("FrontlinePlate", "FrontlineAlert", `Tone-${Xm}`),
            children: [(0, Um.jsx)(qm, {}), (0, Um.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Qm(Bm[mm])
            }), (0, Um.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: am
            })]
          })
        }
        return null
      })),
      Mm = (0, Xm.memo)((function(mm) {
        let {
          view: xm
        } = mm;
        const {
          t: Qm
        } = (0, Sm.A)(), am = (0, Xm.useRef)(null), Om = function(mm, xm) {
          const [Qm, am] = (0, Xm.useState)(!1);
          return (0, Xm.useLayoutEffect)((() => {
            const xm = mm.current;
            if (!xm) return;
            const Qm = document.querySelector(om.u),
              Xm = document.querySelector(`.${om.x}`),
              Om = () => {
                var mm;
                const Om = xm.querySelector(".FrontlineTeamTrack"),
                  nm = (0, cm.getRemInPx)(),
                  gm = xm.getBoundingClientRect().width - 2 * (null !== (mm = null === Om || void 0 === Om ? void 0 : Om.getBoundingClientRect().width) && void 0 !== mm ? mm : 0),
                  Ym = window.innerWidth / 2,
                  Km = Qm ? Qm.getBoundingClientRect().right : 0,
                  ym = Xm ? Xm.getBoundingClientRect().left : window.innerWidth,
                  em = Math.min(Ym - Km, ym - Ym) - om.o - gm / 2,
                  Fm = em < 6 * nm,
                  bm = Fm ? (window.innerWidth - gm) / 2 - om.o : em;
                xm.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(bm,14*nm)))}px`), am(Fm)
              };
            Om();
            const nm = new ResizeObserver(Om);
            for (const mm of [xm, Qm, Xm]) mm && nm.observe(mm);
            return window.addEventListener("resize", Om), () => {
              nm.disconnect(), window.removeEventListener("resize", Om)
            }
          }), [mm, xm]), Qm
        }(am, "scoreboard" === xm.wire[0]);
        if ("scoreboard" !== xm.wire[0]) return null;
        const [, nm, gm, Ym, Km, , ym] = xm.wire, em = "Red" === nm ? "Blue" : "Red";
        return (0, Um.jsxs)("div", {
          className: Zm()("FrontlineScoreboardContainer", {
            Below: Om
          }),
          children: [(0, Um.jsxs)("div", {
            ref: am,
            className: "FrontlineScoreboard",
            children: [(0, Um.jsx)(qm, {}), (0, Um.jsx)(im, {
              team: nm,
              tickets: gm,
              goal: Km,
              side: "Friendly"
            }), (0, Um.jsx)("div", {
              className: "FrontlinePoints",
              children: ym.map((mm => (0, Um.jsx)(wm, {
                className: "FrontlinePoint",
                point: mm
              }, mm[0])))
            }), (0, Um.jsx)(im, {
              team: em,
              tickets: Ym,
              goal: Km,
              side: "Enemy"
            })]
          }), (0, Um.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, Um.jsx)(jm, {
              endsAt: xm.endsAt
            }), (0, Um.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Qm("frontlineHud:ticketGoal", {
                goal: Km
              })
            })]
          })]
        })
      }));

    function im(mm) {
      let {
        team: xm,
        tickets: Qm,
        goal: am,
        side: Xm
      } = mm;
      const {
        t: Om
      } = (0, Sm.A)(), nm = String(Qm).padStart(3, "0"), gm = nm.search(/[1-9]/), Ym = -1 === gm ? nm : nm.slice(0, gm), cm = Math.min(20, Math.floor(Qm / am * 20));
      return (0, Um.jsxs)("div", {
        className: Zm()("FrontlineTeamScore", Xm, `Team-${xm}`),
        children: [(0, Um.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, Um.jsx)("span", {
            className: "Lead",
            children: Ym
          }), -1 !== gm && nm.slice(gm)]
        }), (0, Um.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, Um.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Om(Nm[xm])
          }), (0, Um.jsx)(Wm, {
            segments: 20,
            lit: cm
          })]
        })]
      })
    }

    function Wm(mm) {
      let {
        segments: xm,
        lit: Qm
      } = mm;
      return (0, Um.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: xm
        }, ((mm, xm) => (0, Um.jsx)("i", {
          className: Zm()({
            Lit: xm < Qm
          })
        }, xm)))
      })
    }

    function jm(mm) {
      let {
        endsAt: xm
      } = mm;
      const Qm = (0, rm.e)(xm);
      return (0, Um.jsx)("div", {
        className: Zm()("FrontlineClock", {
          Urgent: Qm <= 60
        }),
        children: (0, rm.b)(Qm)
      })
    }

    function qm() {
      return (0, Um.jsxs)(Um.Fragment, {
        children: [(0, Um.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Um.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var zm = Qm(66199);
    class Lm {
      constructor(mm) {
        this.hud = mm, this.points = new zm.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(mm, xm) {
        this.points.setRender(mm);
        const Qm = this.hud.getScoreboard().wire;
        if ("scoreboard" === Qm[0] && this.points.hasMarkers())
          for (const [am, , , , , , Xm] of Qm[6]) Xm && this.points.update(am, Xm[0], Xm[1] + 2.5, Xm[2], xm)
      }
    }
    var Cm = Qm(10156),
      Rm = Qm(1794);
    const Hm = "frontlineRoundEndChanged";
    class mx {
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
      Dy(mm) {
        const xm = "roundEnd" === mm[0] ? performance.now() + mm[5] : 0;
        this.view = {
          wire: mm,
          key: this.view.key + 1,
          endsAt: xm
        }, Km.k.LK(Hm, this.view, !0)
      }
    }
    var xx = Qm(4877);
    const Qx = (0, Xm.lazy)((() => (0, Rm.d)(Promise.all([Qm.e(328), Qm.e(295)]).then((() => Qm(68530))), (mm => mm.FrontlineMvpLineup)))),
      ax = [4800, 4e3, 3200],
      Xx = [1, 0, 2],
      Ox = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      nx = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function gx(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, Tm.h)(Hm, xm.getView()),
        am = (0, rm.c)(Qm.endsAt);
      return "roundEnd" !== Qm.wire[0] || 1e3 * am < -2e3 ? null : (0, Um.jsx)(Yx, {
        wire: Qm.wire,
        secondsLeft: Math.max(0, Math.ceil(am))
      }, Qm.key)
    }
    const Yx = (0, Xm.memo)((function(mm) {
      let {
        wire: xm,
        secondsLeft: Qm
      } = mm;
      const {
        t: Om
      } = (0, Sm.A)();
      (0, Xm.useEffect)((() => (0, xx.e)()), []);
      const [, nm, gm, Ym, cm, , Km, ym] = xm, em = (0, Xm.useMemo)((() => Xx.filter((mm => mm < ym.length))), [ym]), Fm = (0, Xm.useMemo)((() => em.map((mm => {
        const [, , , , , xm, Qm] = ym[mm];
        return {
          cosmetics: am.map(((mm, Qm) => [mm, xm[Qm]])),
          size: 0 === mm ? 1.15 : .85,
          heldGun: {
            name: Qm,
            aimed: 0 === mm
          },
          showAfterMs: ax[mm]
        }
      }))), [ym, em]);
      return (0, Um.jsxs)("div", {
        className: Zm()("FrontlineRoundEnd", `Result-${nm}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, Um.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, Um.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, Um.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, Um.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, Um.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (bm = Om(Ox[nm]), /\p{Script=Arabic}/u.test(bm) ? [bm] : (0, Cm.d)(bm)).map(((mm, xm) => (0, Um.jsx)("span", {
              style: {
                "--letter": xm
              },
              children: mm
            }, xm)))]
          }), (0, Um.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [gm && "victory" === nm && (0, Um.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Om("frontlineRoundEnd:comeback")
            }), (0, Um.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, Um.jsx)("b", {
                className: "Friendly",
                children: Ym
              }), " \u2013 ", (0, Um.jsx)("b", {
                className: "Enemy",
                children: cm
              })]
            })]
          })]
        }), em.length > 0 && (0, Um.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": em.length
          },
          children: [(0, Um.jsx)(Xm.Suspense, {
            fallback: null,
            children: (0, Um.jsx)(Qx, {
              className: "FrontlineRoundEndLineup",
              players: Fm
            })
          }), em.map((mm => (0, Um.jsx)(vx, {
            mvp: ym[mm],
            place: mm
          }, mm)))]
        }), (0, Um.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Om("frontlineRoundEnd:nextFront", {
            map: Km,
            seconds: String(Qm)
          })
        })]
      });
      var bm
    }));

    function vx(mm) {
      let {
        mvp: xm,
        place: Qm
      } = mm;
      const {
        t: am
      } = (0, Sm.A)(), [Xm, Om, nm, gm, Ym] = xm, [cm, Km] = am(function(mm, xm) {
        return 1 === xm && "damage" !== mm ? `frontlineRoundEnd:${mm}One` : `frontlineRoundEnd:${mm}`
      }(nm, gm), {
        name: "\0",
        count: gm.toLocaleString()
      }).split("\0");
      return (0, Um.jsxs)("div", {
        className: Zm()("FrontlineMvpCard", `Place-${Qm+1}`, `Team-${Om}`),
        style: {
          "--revealMs": `${ax[Qm]}ms`
        },
        children: [(0, Um.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Um.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, Um.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: am(nx[Qm])
        }), (0, Um.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [cm, (0, Um.jsx)("span", {
            className: "FrontlineMvpName",
            children: Xm
          }), Km]
        }), (0, Um.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Ym
        })]
      })
    }
    const cx = function(mm, xm, Qm, am) {
      let {
        localPlayerId: gm
      } = am;
      const Ym = new hm,
        cm = new mx;
      let Km = null,
        ym = null,
        em = null,
        Fm = null,
        bm = null,
        Vm = [!1, !1];
      const Dm = () => {
        var mm, xm;
        const [Qm, am] = Vm;
        null === (mm = ym) || void 0 === mm || mm.kS(!Qm), null === (xm = em) || void 0 === xm || xm.kS(!am)
      };
      return {
        onCreate: mm => {
          Km = mm, ym = new Jm(mm, gm), em = new nm.e(mm, gm), Fm = new Lm(Ym), Dm(), bm = (0, Om.P)((0, Xm.createElement)(Xm.Fragment, null, (0, Xm.createElement)(pm, {
            hud: Ym,
            crosshair: ym,
            damage: em,
            markers: Fm
          }), (0, Xm.createElement)(gx, {
            controller: cm
          })))
        },
        onClose: () => {
          var mm, xm, Qm, am;
          null === (mm = bm) || void 0 === mm || mm(), null === (xm = ym) || void 0 === xm || xm.dispose(), ym = null, null === (Qm = em) || void 0 === Qm || Qm.dispose(), em = null, null === (am = Fm) || void 0 === am || am.points.dispose(), Fm = null, Km = null
        },
        onAfterRender: (mm, xm) => {
          var Qm, am, Xm, Om, nm;
          null === (Qm = ym) || void 0 === Qm || Qm.frame(mm, xm.tanHalfFovY), null === (am = em) || void 0 === am || am.frame(xm.cameraHeading), null === (Xm = Fm) || void 0 === Xm || Xm.frame(xm, null !== (Om = null === (nm = Km) || void 0 === nm ? void 0 : nm.getPositionView(gm)) && void 0 !== Om ? Om : null)
        },
        onReceivedMessageFromServer: (mm, xm) => {
          "frontlineHud" === mm ? Ym.Dy(xm) : "frontlineScoreboard" === mm ? Ym.receiveScoreboard(xm) : "frontlineRoundEnd" === mm ? cm.Dy(xm) : "frontlinePrefs" === mm && (Vm = xm, Dm())
        }
      }
    }
  },
  66191: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om
    });
    var am = Qm(54),
      Xm = Qm(1375);
    const Om = (0, am.memo)((function(mm) {
      let {
        controller: xm
      } = mm;
      return (0, Xm.jsxs)("div", {
        className: "DamageFeedback",
        ref: xm.bindElement,
        children: [(0, Xm.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Xm.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Xm.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66188: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm
    });
    var am = Qm(5078),
      Xm = Qm(23);
    const Om = "DamageFeedbackArcsShown",
      nm = "DamageFeedbackLowShown",
      gm = .45,
      Ym = .2;
    class cm {
      constructor(mm, xm) {
        let {
          arcs: Qm = !0,
          edgeGlow: am = !0,
          lowHealthShade: Om = !0,
          enabled: nm = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = mm, this.localPlayerId = xm, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.lO = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = mm => {
          var xm, Qm;
          this.clearHits(), this.root = mm, this.lowLayer = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".DamageFeedbackLow")) && void 0 !== xm ? xm : null, this.arcLayer = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".DamageFeedbackArcs")) && void 0 !== Qm ? Qm : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Qm,
          edgeGlow: am,
          lowHealthShade: Om
        }, this.enabled = nm, this.token = Xm.k.subscribe("damagedByOtherPlayer", (mm => {
          let {
            direction: xm,
            BO: Qm
          } = mm;
          this.onHurt(xm, Qm)
        })), this.syncHealth(), this.showBodyClasses()
      }
      kS(mm) {
        mm !== this.enabled && (this.enabled = mm, this.showBodyClasses(), mm || this.clearHits(), this.showRoot())
      }
      frame(mm) {
        this.syncHealth(), this.cameraHeading = mm;
        for (const xm of this.arcs) this.drawArcAngle(xm)
      }
      dispose() {
        Xm.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Om, nm)
      }
      showBodyClasses() {
        document.body.classList.toggle(Om, this.enabled && this.parts.arcs), document.body.classList.toggle(nm, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var mm;
        const xm = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Qm = null !== (mm = null === xm || void 0 === xm ? void 0 : xm.watchingId) && void 0 !== mm ? mm : null;
        Qm !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Qm);
        const Xm = (0, am.h)(xm, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Om = (0, am.h)(xm, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          nm = (0, am.h)(xm, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Xm, this.readHealth) && Object.is(Om, this.readShield) && Object.is(nm, this.readMaxHealth)) return;
        if (this.readHealth = Xm, this.readShield = Om, this.readMaxHealth = nm, null === Xm || void 0 === Xm || !nm) return this.lastHealthPool = null, this.maxHealth = null, this.lO = 1, this.dead = !1, void this.drawLow();
        const gm = Xm + (null !== Om && void 0 !== Om ? Om : 0);
        if (null !== this.lastHealthPool && gm < this.lastHealthPool) {
          const mm = performance.now(),
            xm = (this.lastHealthPool - gm) / nm;
          this.lastDrop = mm - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + xm,
            at: this.lastDrop.at
          } : {
            frac: xm,
            at: mm
          }
        }
        this.dead = Xm <= 0, this.dead && this.clearHits(), this.lastHealthPool = gm, this.maxHealth = nm, this.lO = Xm > 0 ? Xm / nm : 1, this.drawLow()
      }
      onHurt(mm, xm) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Qm = Math.min(1, this.takeDamageFrac(xm) / .3);
        null !== mm && this.parts.arcs && this.showArc(mm, Qm), this.parts.edgeGlow && this.flashEdge(null === mm ? null : mm - this.cameraHeading, .4 + .6 * Qm)
      }
      takeDamageFrac(mm) {
        if (void 0 !== mm && this.maxHealth) return mm / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: xm
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, xm
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const mm = ym((gm - this.lO) / .25),
          xm = ym((Ym - this.lO) / .15000000000000002),
          Qm = this.lO < gm;
        this.lowLayer.classList.toggle("Active", Qm), this.lowLayer.classList.toggle("Critical", this.lO < Ym), this.lowLayer.style.opacity = String(Qm ? .55 + .3 * mm + .15 * xm : 0)
      }
      showArc(mm, xm) {
        var Qm, am;
        if (!this.arcLayer) return;
        let Xm = this.arcs.find((xm => Km(xm.direction, mm) < .6));
        if (!Xm) {
          const xm = document.createElement("div");
          xm.className = "DamageFeedbackArc", xm.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(xm), Xm = {
            element: xm,
            direction: mm,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Xm)
        }
        Xm.direction = mm, this.drawArcAngle(Xm);
        const Om = Xm.fade ? Number(getComputedStyle(Xm.element).opacity) : 0;
        null === (Qm = Xm.fade) || void 0 === Qm || Qm.cancel(), null === (am = Xm.pop) || void 0 === am || am.cancel(), Xm.element.style.opacity = "1";
        const nm = Xm.element.animate([{
          opacity: Om
        }, {
          opacity: 1
        }], 144);
        Xm.fade = nm, Xm.pop = Xm.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * xm
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const gm = Xm;
        nm.onfinish = () => {
          if (gm.fade !== nm) return;
          const mm = gm.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          mm.startTime = nm.startTime, gm.fade = mm, mm.onfinish = () => {
            gm.fade === mm && (gm.element.remove(), em(this.arcs, gm))
          }
        }
      }
      drawArcAngle(mm) {
        const xm = mm.direction - this.cameraHeading;
        (null === mm.drawnAngle || Math.abs(xm - mm.drawnAngle) > .005) && (mm.drawnAngle = xm, mm.element.style.rotate = `${xm}rad`)
      }
      flashEdge(mm, xm) {
        var Qm, am, Xm;
        if (!this.root) return;
        let Om = this.flashes.find((xm => null === xm.angle || null === mm ? xm.angle === mm : Km(xm.angle, mm) < .5));
        if (!Om) {
          const xm = document.createElement("div");
          xm.className = "DamageFeedbackFlash";
          const Qm = xm.appendChild(document.createElement("div"));
          Qm.className = "DamageFeedbackFlashGlow", this.root.insertBefore(xm, this.arcLayer), Om = {
            element: xm,
            glow: Qm,
            angle: mm,
            level: 0,
            animation: null
          }, this.flashes.push(Om)
        }
        const nm = null === (Qm = Om.animation) || void 0 === Qm || null === (am = Qm.effect) || void 0 === am ? void 0 : am.getComputedTiming().progress,
          gm = null === nm || void 0 === nm ? 0 : Om.level * (1 - nm);
        Om.level = Math.min(1, Math.max(xm, gm + .6 * xm)), Om.angle = mm;
        const {
          x: Ym,
          y: cm,
          rx: ym,
          ry: Fm
        } = function(mm, xm) {
          const Qm = window.innerWidth,
            am = window.innerHeight;
          if (null === mm) return {
            x: Qm / 2,
            y: am / 2,
            rx: 0,
            ry: 0
          };
          const Xm = Math.sin(mm),
            Om = -Math.cos(mm),
            nm = Qm / 2 / Math.max(1e-6, Math.abs(Xm)),
            gm = am / 2 / Math.max(1e-6, Math.abs(Om)),
            Ym = Math.min(nm, gm),
            cm = Math.round(Qm / 2 + Xm * Ym),
            Km = Math.round(am / 2 + Om * Ym),
            ym = am / 100 * (.85 + .25 * xm),
            em = nm <= gm,
            Fm = Math.round((em ? 30 : 74) * ym),
            bm = Math.round((em ? 58 : 26) * ym);
          return {
            x: cm,
            y: Km,
            rx: Fm,
            ry: bm
          }
        }(mm, Om.level), {
          style: bm
        } = Om.glow;
        Om.glow.classList.toggle("Everywhere", null === mm), bm.setProperty("--glowX", `${Ym}px`), bm.setProperty("--glowY", `${cm}px`), bm.setProperty("--glowRx", `${ym}px`), bm.setProperty("--glowRy", `${Fm}px`), Om.element.style.transformOrigin = `${Ym}px ${cm}px`, null === (Xm = Om.animation) || void 0 === Xm || Xm.cancel();
        const Vm = Om.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Om.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Om.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Om.level
        });
        Om.animation = Vm;
        const Dm = Om;
        Vm.onfinish = () => {
          Dm.animation === Vm && (Dm.element.remove(), em(this.flashes, Dm))
        }
      }
      clearHits() {
        for (const am of this.arcs) {
          var mm, xm;
          null === (mm = am.fade) || void 0 === mm || mm.cancel(), am.fade = null, null === (xm = am.pop) || void 0 === xm || xm.cancel(), am.element.remove()
        }
        this.arcs.length = 0;
        for (const am of this.flashes) {
          var Qm;
          null === (Qm = am.animation) || void 0 === Qm || Qm.cancel(), am.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Km(mm, xm) {
      return Math.abs(Math.atan2(Math.sin(mm - xm), Math.cos(mm - xm)))
    }

    function ym(mm) {
      return Math.max(0, Math.min(1, mm))
    }

    function em(mm, xm) {
      const Qm = mm.indexOf(xm); - 1 !== Qm && mm.splice(Qm, 1)
    }
  },
  10156: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    const am = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Xm(mm) {
      return null === am ? Array.from(mm) : Array.from(am.segment(mm), (mm => {
        let {
          segment: xm
        } = mm;
        return xm
      }))
    }
  },
  65959: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      g: () => Om
    });
    const am = new WeakMap;

    function Xm(mm) {
      let xm = am.get(mm);
      return xm || (xm = {
        hidden: mm.hidden,
        x: NaN,
        y: NaN
      }, am.set(mm, xm)), xm
    }

    function Om(mm, xm) {
      const Qm = Xm(mm);
      Qm.hidden !== xm && (Qm.hidden = xm, mm.hidden = xm)
    }

    function nm(mm, xm, Qm) {
      const am = Xm(mm);
      am.x === xm && am.y === Qm || (am.x = xm, am.y = Qm, mm.style.translate = `${xm}vw ${Qm}vh`)
    }
  },
  10594: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = {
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
for (const mm in modules) Object.freeze(modules[mm]);