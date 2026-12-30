export const id = 20;
export const ids = [20];
export const modules = {
  43162: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => lm,
      c: () => Nm,
      d: () => am,
      f: () => pm,
      j: () => bm,
      m: () => sm,
      p: () => Im
    });
    var dm = Um(40010),
      xm = Um(5e3),
      Am = Um(5002),
      Dm = Um(13587),
      Bm = Um(1934),
      Pm = Um(7287),
      Lm = Um(50),
      Fm = Um(65),
      hm = Um(1361);

    function bm() {
      var mm;
      return (0, Bm.h)(xm.c, (0, xm.D)()), (0, hm.jsx)(hm.Fragment, {
        children: null === (mm = (0, xm.D)()) || void 0 === mm ? void 0 : mm.content
      })
    }

    function am(mm) {
      var Hm;
      let {
        show: Um
      } = mm;
      (0, Bm.h)(xm.c, (0, xm.D)());
      const Pm = null === (Hm = (0, xm.D)()) || void 0 === Hm ? void 0 : Hm.menu;
      return (0, Lm.useEffect)((() => {
        var mm;
        Um || (null === Pm || void 0 === Pm || null === (mm = Pm.onClose) || void 0 === mm || mm.call(Pm), (0, Am.s)())
      }), [Um, Pm]), (0, Lm.useEffect)((() => Um ? (0, Dm.f)(Am.A, Am.g) : void 0), [Um]), (0, hm.jsx)(dm.b, {
        showing: Um,
        globallyUniqueKey: "clientGameMenu",
        children: null === Pm || void 0 === Pm ? void 0 : Pm.content
      })
    }
    const km = new Map;

    function Rm(mm) {
      let Hm = km.get(mm);
      return Hm || (Hm = new Pm.c, km.set(mm, Hm)), Hm
    }

    function lm(mm) {
      let {
        placement: Hm = "bottom"
      } = mm;
      const Um = (0, Lm.useRef)(null);
      return (0, Lm.useLayoutEffect)((() => Rm(Hm).claim(Um.current)), [Hm]), (0, hm.jsx)("div", {
        ref: Um,
        id: `clientGameHud-${Hm}`,
        style: {
          display: "contents"
        }
      })
    }

    function Im(mm) {
      return (0, Pm.d)(Rm(mm))
    }

    function Nm(mm) {
      let {
        children: Hm,
        placement: Um = "bottom"
      } = mm;
      const dm = Im(Um);
      return dm ? (0, Fm.createPortal)(Hm, dm) : null
    }
    const sm = new Pm.c;

    function pm() {
      const mm = (0, Pm.d)(sm);
      return (0, hm.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === mm ? void 0 : {
          "--top-hud-floor": `${mm}px`
        },
        children: (0, hm.jsx)(lm, {
          placement: "topCentre"
        })
      })
    }
  },
  40010: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am
    });
    var dm = Um(7644),
      xm = Um(7636);

    function Am(mm) {
      let {
        children: Hm,
        showing: Um,
        globallyUniqueKey: Am,
        alwaysMountChildren: Dm = !1,
        doGameplayStartStopOnShow: Bm = !0,
        keepsMovement: Pm = !1
      } = mm;
      return (0, xm.c)(!0, Um, Am, Pm), (0, dm.e)(Bm, Um), Um || Dm ? Hm : null
    }
  },
  43173: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      g: () => xm,
      k: () => Am
    });
    var dm = Um(50);

    function xm(mm) {
      return Bm(mm, Pm)
    }

    function Am(mm) {
      return Bm(mm, Lm)
    }

    function Dm(mm) {
      return `${Math.floor(mm/60)}:${String(mm%60).padStart(2,"0")}`
    }

    function Bm(mm, Hm) {
      const [, Um] = (0, dm.useState)(null);
      return (0, dm.useEffect)((() => {
        if (0 === mm) return;
        const dm = window.setInterval((() => {
          const dm = Hm(mm);
          Um((Hm => (null === Hm || void 0 === Hm ? void 0 : Hm.endsAt) === mm && Hm.value === dm ? Hm : {
            endsAt: mm,
            value: dm
          }))
        }), 250);
        return () => {
          window.clearInterval(dm)
        }
      }), [mm, Hm]), Hm(mm)
    }

    function Pm(mm) {
      return (mm - performance.now()) / 1e3
    }

    function Lm(mm) {
      return Math.max(0, Math.ceil(Pm(mm)))
    }
  },
  43198: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm
    });
    const dm = [{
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

    function xm(mm, Hm, Um) {
      const xm = Math.abs(mm - Hm),
        Am = Date.now() - Um;
      for (const Dm of dm)
        if (mm < Dm.maxDist) return xm >= Dm.hardUpdateDist || Am > Dm.timeBetweenSoftChecks && xm >= Dm.softUpdateDist;
      return !1
    }
  },
  13587: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      f: () => xm
    });
    let dm = null;
    const xm = function(mm) {
        const Hm = {
          cycle: mm,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dm = Hm, () => {
          dm === Hm && (dm = null)
        }
      },
      Am = () => {
        var mm;
        return null !== (mm = dm) && void 0 !== mm && mm.canCycle() ? dm.cycle : null
      }
  },
  66454: (mm, Hm, Um) => {
    function dm(mm, Hm, Um) {
      var dm;
      const {
        width: xm,
        height: Am
      } = Um, Dm = null !== (dm = mm.text) && void 0 !== dm ? dm : mm, Bm = (Dm.x / 100 - .5) * xm, Pm = (Dm.y / 100 - .5) * Am, Lm = xm / 2 - Hm.x;
      if (null !== mm.text && Math.abs(Bm) <= Lm && Pm >= Hm.top - Am / 2 && Pm <= Am / 2 - Hm.bottom) return {
        x: Dm.x,
        y: Dm.y
      };
      const Fm = Math.min(0 === Bm ? 1 / 0 : Lm / Math.abs(Bm), Pm > 0 ? (Am / 2 - Hm.bottom) / Pm : Pm < 0 ? (Hm.top - Am / 2) / Pm : 1 / 0);
      return !Number.isFinite(Fm) || Fm < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Bm * Fm / xm * 100,
        y: 50 + Pm * Fm / Am * 100
      }
    }
    Um.d(Hm, {
      e: () => dm
    })
  },
  66143: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    const dm = 1e3;

    function xm(mm, Hm) {
      const Um = performance.now() + mm;
      return 0 !== Hm && Math.abs(Um - Hm) < dm ? Hm : Um
    }
  },
  66451: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm
    });
    var dm = Um(43198),
      xm = Um(1471),
      Am = Um(1511),
      Dm = Um(66236),
      Bm = Um(66454);
    class Pm {
      constructor(mm, Hm) {
        var Um;
        this.classes = mm, this.distanceKey = Hm, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.pk = !1, this.dN = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.dN), null === (Um = window.visualViewport) || void 0 === Um || Um.addEventListener("resize", this.dN)
      }
      bindMarker(mm) {
        const Hm = this.refs.get(mm);
        if (Hm) return Hm;
        const Um = Hm => {
          var dm;
          null === (dm = this.markers.get(mm)) || void 0 === dm || dm.stopObserving(), this.markers.delete(mm), Hm && !this.pk ? (this.markers.set(mm, this.mount(Hm)), this.refs.set(mm, Um)) : this.refs.delete(mm)
        };
        return this.refs.set(mm, Um), Um
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(mm) {
        this.render = mm
      }
      update(mm, Hm, Um, dm, xm) {
        const Am = this.markers.get(mm);
        Am && (Am.target ??= [0, 0, 0], Am.target[0] = Hm, Am.target[1] = Um, Am.target[2] = dm, this.place(Am), this.Mx(Am, xm && Math.hypot(Hm - xm[0], Um - xm[1], dm - xm[2])))
      }
      toggleClass(mm, Hm, Um) {
        var dm;
        null === (dm = this.markers.get(mm)) || void 0 === dm || dm.root.classList.toggle(Hm, Um)
      }
      dispose() {
        var mm;
        this.pk = !0, window.removeEventListener("resize", this.dN), null === (mm = window.visualViewport) || void 0 === mm || mm.removeEventListener("resize", this.dN);
        for (const Hm of this.markers.values()) Hm.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(mm) {
        const {
          render: Hm,
          viewport: Um
        } = this;
        if (!Hm || !mm.target) return;
        const dm = (50 - Hm.screenBandPct.y) / 100 * Um.height,
          xm = {
            x: mm.halfSize.width + 8,
            top: mm.halfSize.height + 8,
            bottom: mm.halfSize.height + mm.labelsBelow + dm
          },
          Am = Hm.projectWorldPosToViewport(mm.target),
          Pm = null !== Am && void 0 !== Am ? Am : Hm.projectWorldPosToScreenPos(mm.target),
          Lm = (0, Bm.e)({
            x: Pm.x,
            y: Pm.y,
            text: Am
          }, xm, Um);
        (0, Dm.b)(mm.root, Math.round(100 * Lm.x) / 100, Math.round(100 * Lm.y) / 100)
      }
      Mx(mm, Hm) {
        if (null === Hm) return void(null !== mm.metres && (mm.metres = null, mm.distance.textContent = ""));
        const Um = Date.now();
        (null === mm.metres || (0, dm.e)(Hm, mm.metres, mm.metresShownAt)) && (mm.metres = Math.round(Hm), mm.metresShownAt = Um, mm.distance.textContent = (0, xm.F)(Am.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(mm.metres)
        }))
      }
      mount(mm) {
        const Hm = {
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
          Um = mm.querySelector(`.${this.classes.labels}`),
          dm = new ResizeObserver((() => {
            Hm.halfSize = {
              width: Math.max(mm.offsetWidth, Um.offsetWidth) / 2,
              height: mm.offsetHeight / 2
            }, Hm.labelsBelow = Um.offsetTop + Um.offsetHeight - mm.offsetHeight, this.place(Hm)
          }));
        return dm.observe(mm, {
          box: "border-box"
        }), dm.observe(Um, {
          box: "border-box"
        }), Hm.stopObserving = () => {
          dm.disconnect()
        }, Hm
      }
    }
  },
  66435: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => FH
    });
    const dm = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var xm = Um(50),
      Am = Um(5e3),
      Dm = Um(66440),
      Bm = Um(10461),
      Pm = Um(43176),
      Lm = Um(2438),
      Fm = Um(17);
    const hm = {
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
    const bm = 32;

    function am(mm, Hm, Um, dm) {
      return {
        tag: "line",
        attrs: {
          x1: mm,
          y1: Hm,
          x2: Um,
          y2: dm,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function km(mm) {
      return {
        tag: "circle",
        attrs: {
          cx: bm,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm,
          r: mm,
          class: "Fill"
        }
      }
    }

    function Rm(mm, Hm) {
      return {
        tag: "path",
        attrs: {
          d: mm,
          "stroke-width": Hm
        }
      }
    }

    function lm(mm, Hm, Um) {
      return {
        tag: "circle",
        attrs: {
          cx: bm,
          cy: bm,
          r: mm,
          "stroke-width": Hm,
          class: Um
        }
      }
    }

    function Im(mm, Hm, Um) {
      return {
        tag: "text",
        attrs: {
          x: mm,
          y: Hm,
          class: "Fill Label"
        },
        text: Um
      }
    }
    const Nm = {
      pistol: mm => [am(bm, bm - mm - 5, bm, bm - mm), am(bm - mm - 5, bm, bm - mm, bm), am(bm + mm, bm, bm + mm + 5, bm), km(1.4)],
      rifle: mm => [am(bm, bm - mm - 8, bm, bm - mm), am(bm, bm + mm, bm, bm + mm + 8), am(bm - mm - 8, bm, bm - mm, bm), am(bm + mm, bm, bm + mm + 8, bm), km(1)],
      smg: mm => {
        const Hm = Math.PI / 2,
          Um = [];
        for (let Dm = 0; Dm < 4; Dm++) Um.push((xm = Dm * Hm + .35, Am = (Dm + 1) * Hm - .35, Rm(`M${bm+(dm=6+mm)*Math.cos(xm)} ${bm+dm*Math.sin(xm)} A${dm} ${dm} 0 0 1 ${bm+dm*Math.cos(Am)} ${bm+dm*Math.sin(Am)}`, 2)));
        var dm, xm, Am;
        return [...Um, km(1.4)]
      },
      shotgun: mm => [lm(mm, 3, "Ring Outline"), lm(mm, 1.5, "Ring")],
      marksman: mm => [Rm(`M${26-mm/2} ${39+mm/2} L32 33 L${38+mm/2} ${39+mm/2}`, 2), am(14 - mm, bm, 24 - mm, bm, 1.5), am(40 + mm, bm, 50 + mm, bm, 1.5), am(14 - mm, 30, 14 - mm, 34, 1.5), am(50 + mm, 30, 50 + mm, 34, 1.5)],
      machineGun: mm => {
        const Hm = 10 + mm,
          Um = [];
        for (const [dm, xm] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Um.push(Rm(`M${bm+dm*Hm} ${bm+xm*(Hm-5)} L${bm+dm*Hm} ${bm+xm*Hm} L${bm+dm*(Hm-5)} ${bm+xm*Hm}`, 2));
        return [...Um, am(bm, 28, bm, 36, 1.5), am(28, bm, 36, bm, 1.5)]
      },
      launcher: () => [am(14, 30, 50, 30, 1.5), am(bm, 24, bm, 52, 1.5), am(28, 38, 36, 38, 1.5), am(29, 44, 35, 44, 1.5), am(30, 50, 34, 50, 1.5), Im(38, 40, "100"), Im(37, 46, "200"), km(1.4, 30)],
      melee: () => [Rm("M32 26 L38 32 L32 38 L26 32 Z", 1.5), km(1.2)],
      throwable: () => [km(1.6)]
    };

    function sm(mm) {
      let {
        tag: Hm,
        attrs: Um,
        text: dm
      } = mm, xm = `<${Hm}`;
      for (const [Am, Dm] of Object.entries(Um)) xm += ` ${Am}="${Dm}"`;
      return void 0 === dm ? `${xm}/>` : `${xm}>${dm}</${Hm}>`
    }
    class pm {
      constructor(mm, Hm) {
        this.api = mm, this.localPlayerId = Hm, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = mm => {
          this.element = mm, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, mm && !this.enabled && (mm.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, Lm.getRemInPx)()))
        }, this.tokens = [Fm.l.subscribe("aimingOverlay", (mm => {
          this.sniperOverlay = "sniper" === mm
        })), Fm.l.subscribe("mouseState", (mm => {
          let {
            isDown: Hm
          } = mm;
          this.mouseDown = Hm
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      Mq(mm) {
        mm !== this.enabled && (this.enabled = mm, this.drawnVisible = null, mm || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(mm, Hm) {
        var Um, dm;
        if (!this.enabled) return;
        const {
          api: xm
        } = this, Am = xm.isAlive(this.localPlayerId) && null !== (Um = null === (dm = xm.uE(this.localPlayerId)) || void 0 === dm ? void 0 : dm.name) && void 0 !== Um ? Um : null, Dm = (Bm = Am) && hm[Bm] || null;
        var Bm;
        if (this.setOwnsCrosshair(null !== Dm), !this.element) return;
        const Pm = xm.getHeldGunInaccuracy(),
          Lm = null !== Pm,
          Fm = null !== Dm && !this.sniperOverlay && xm.isCrosshairShown();
        if (Fm !== this.drawnVisible && (this.drawnVisible = Fm, this.element.style.display = Fm ? "block" : "none"), !Fm) return;
        const bm = Lm ? function(mm) {
            return "launcher" === mm || "melee" === mm || "throwable" === mm ? "none" : "shotgun" === mm ? "cone" : "offset"
          }(Dm) : "none",
          am = null !== Pm && void 0 !== Pm ? Pm : 0;
        "cone" === bm ? this.drawCone(Dm, this.coneRadiusVh(am, Hm) * this.gapPerVh, mm) : (this.coneDrawn = !1, this.draw(Dm, "none" === bm ? 2 : this.offsetGap(am)));
        const km = !Lm && this.mouseDown;
        km !== this.drawnPressed && (this.drawnPressed = km, this.element.classList.toggle("Pressed", km))
      }
      dispose() {
        for (const mm of this.tokens) Fm.l.unsubscribe(mm);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(mm, Hm) {
        var Um, dm;
        mm !== this.drawnFamily ? (this.drawnFamily = mm, this.drawnGap = Hm, this.element.innerHTML = function(mm, Hm) {
          return `<svg viewBox="0 0 64 64">${Nm[mm](Hm).map(sm).join("")}</svg>`
        }(mm, Hm), this.shapes = Array.from(null !== (Um = null === (dm = this.element.firstElementChild) || void 0 === dm ? void 0 : dm.children) && void 0 !== Um ? Um : [])) : Hm !== this.drawnGap && (this.drawnGap = Hm, function(mm, Hm, Um) {
          const dm = Nm[Hm](Um);
          for (let xm = 0; xm < dm.length; xm++)
            for (const [Hm, Um] of Object.entries(dm[xm].attrs)) {
              const dm = String(Um);
              mm[xm].getAttribute(Hm) !== dm && mm[xm].setAttribute(Hm, dm)
            }
        }(this.shapes, mm, Hm))
      }
      drawCone(mm, Hm, Um) {
        mm === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Hm - this.shownRadius) * (1 - Math.exp(-Um / 80)) : this.shownRadius = Hm, this.coneDrawn = !0, this.draw(mm, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(mm, Hm) {
        if (!(Hm > 0)) return 1;
        const Um = mm * Bm.b / 2;
        return Math.max(50 * Math.tan(Um) / Hm, 1)
      }
      offsetGap(mm) {
        const Hm = 2 + ((0, Pm.g)(mm) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Hm) / 2)
      }
      setOwnsCrosshair(mm) {
        mm !== this.ownsCrosshair && (this.ownsCrosshair = mm, document.body.classList.toggle("FrontlineCustomCrosshair", mm))
      }
    }
    var Mm = Um(1319),
      Km = Um.n(Mm),
      Qm = Um(43162),
      qm = Um(7279),
      cm = Um(1471),
      Xm = Um(1934),
      tm = Um(43173),
      jm = Um(66448),
      Zm = Um(66143);
    const Cm = "frontlineHudChanged",
      nm = "frontlineScoreboardChanged";
    class om {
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
      ab(mm) {
        this.wire = mm, Fm.l.Oh(Cm, mm, !0)
      }
      receiveScoreboard(mm) {
        const Hm = "scoreboard" === mm[0] ? (0, Zm.d)(mm[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: mm,
          endsAt: Hm
        }, Fm.l.Oh(nm, this.scoreboard, !0)
      }
    }
    var zm = Um(1361);
    const Jm = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function um(mm) {
      let {
        className: Hm,
        point: Um
      } = mm;
      const [dm, xm, Am, Dm, Bm, Pm] = Um;
      return (0, zm.jsxs)("div", {
        className: Km()(Hm, `Owner-${xm||"None"}`, `Leader-${Dm||"None"}`, {
          Contested: Bm,
          Here: Pm
        }),
        children: [(0, zm.jsx)("span", {
          className: "FrontlinePointLetter",
          children: dm
        }), (0, zm.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Am}%`
          }
        })]
      })
    }
    const Tm = (0, xm.memo)((function(mm) {
        let {
          points: Hm,
          markers: Um
        } = mm;
        const {
          t: dm
        } = (0, cm.I)();
        return Hm ? (0, zm.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Hm.map((mm => {
            const [Hm, , , , , , , xm] = mm;
            return (0, zm.jsxs)("div", {
              ref: Um.points.bindMarker(Hm),
              className: "FrontlinePointMarker",
              children: [(0, zm.jsx)(um, {
                className: "FrontlinePointMarkerTile",
                point: mm
              }), (0, zm.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [xm && (0, zm.jsx)("span", {
                  className: Km()("FrontlinePointMarkerHomeTurf", `Team-${xm}`),
                  children: dm("frontlineHud:homeTurf", {
                    team: dm(Jm[xm])
                  })
                }), (0, zm.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Hm)
          }))
        }) : null
      })),
      em = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      Sm = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function rm(mm) {
      let {
        hud: Hm,
        crosshair: Um,
        damage: dm,
        markers: xm
      } = mm;
      const Am = (0, Xm.h)(Cm, Hm.getWire()),
        Dm = (0, Xm.h)(nm, Hm.getScoreboard());
      return (0, zm.jsxs)(zm.Fragment, {
        children: [(0, zm.jsx)(jm.c, {
          controller: dm
        }), (0, zm.jsx)(Tm, {
          points: "scoreboard" === Dm.wire[0] ? Dm.wire[6] : null,
          markers: xm
        }), (0, zm.jsx)(ym, {
          view: Dm
        }), (0, zm.jsx)("div", {
          className: "FrontlineReticle",
          ref: Um.bindElement
        }), (0, zm.jsx)(Qm.c, {
          children: (0, zm.jsx)(gm, {
            wire: Am
          })
        })]
      })
    }
    const gm = (0, xm.memo)((function(mm) {
        let {
          wire: Hm
        } = mm;
        const {
          t: Um
        } = (0, cm.I)();
        if ("capture" === Hm[0]) {
          const [, mm, dm, xm, Am, Dm, Bm] = Hm, Pm = Math.round(xm / 100 * 24);
          return (0, zm.jsxs)("div", {
            className: Km()("FrontlinePlate", `Status-${dm}`, `Leader-${Am||"None"}`),
            children: [(0, zm.jsx)(Om, {}), (0, zm.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, zm.jsx)("span", {
                className: "FrontlineObjective",
                children: mm
              }), (0, zm.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, zm.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Um("frontlineHud:objective", {
                    point: mm,
                    friendly: Dm,
                    enemy: Bm
                  })
                }), (0, zm.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Um(em[dm])
                })]
              }), (0, zm.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(xm).padStart(3, "0"), (0, zm.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, zm.jsx)(Vm, {
              segments: 24,
              lit: Pm
            })]
          })
        }
        if ("alert" === Hm[0]) {
          const [, mm, dm, xm] = Hm;
          return (0, zm.jsxs)("div", {
            className: Km()("FrontlinePlate", "FrontlineAlert", `Tone-${xm}`),
            children: [(0, zm.jsx)(Om, {}), (0, zm.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Um(Sm[mm])
            }), (0, zm.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: dm
            })]
          })
        }
        return null
      })),
      ym = (0, xm.memo)((function(mm) {
        let {
          view: Hm
        } = mm;
        const {
          t: Um
        } = (0, cm.I)(), dm = (0, xm.useRef)(null), Am = function(mm, Hm) {
          const [Um, dm] = (0, xm.useState)(!1);
          return (0, xm.useLayoutEffect)((() => {
            const Hm = mm.current;
            if (!Hm) return;
            const Um = document.querySelector(qm.x),
              xm = document.querySelector(`.${qm.y}`),
              Am = () => {
                var mm;
                const Am = Hm.querySelector(".FrontlineTeamTrack"),
                  Dm = (0, Lm.getRemInPx)(),
                  Bm = Hm.getBoundingClientRect().width - 2 * (null !== (mm = null === Am || void 0 === Am ? void 0 : Am.getBoundingClientRect().width) && void 0 !== mm ? mm : 0),
                  Pm = window.innerWidth / 2,
                  Fm = Um ? Um.getBoundingClientRect().right : 0,
                  hm = xm ? xm.getBoundingClientRect().left : window.innerWidth,
                  bm = Math.min(Pm - Fm, hm - Pm) - qm.s - Bm / 2,
                  am = bm < 6 * Dm,
                  km = am ? (window.innerWidth - Bm) / 2 - qm.s : bm;
                Hm.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(km,14*Dm)))}px`), dm(am)
              };
            Am();
            const Dm = new ResizeObserver(Am);
            for (const mm of [Hm, Um, xm]) mm && Dm.observe(mm);
            return window.addEventListener("resize", Am), () => {
              Dm.disconnect(), window.removeEventListener("resize", Am)
            }
          }), [mm, Hm]), Um
        }(dm, "scoreboard" === Hm.wire[0]);
        if ("scoreboard" !== Hm.wire[0]) return null;
        const [, Dm, Bm, Pm, Fm, , hm] = Hm.wire, bm = "Red" === Dm ? "Blue" : "Red";
        return (0, zm.jsxs)("div", {
          className: Km()("FrontlineScoreboardContainer", {
            Below: Am
          }),
          children: [(0, zm.jsxs)("div", {
            ref: dm,
            className: "FrontlineScoreboard",
            children: [(0, zm.jsx)(Om, {}), (0, zm.jsx)(Em, {
              team: Dm,
              tickets: Bm,
              goal: Fm,
              side: "Friendly"
            }), (0, zm.jsx)("div", {
              className: "FrontlinePoints",
              children: hm.map((mm => (0, zm.jsx)(um, {
                className: "FrontlinePoint",
                point: mm
              }, mm[0])))
            }), (0, zm.jsx)(Em, {
              team: bm,
              tickets: Pm,
              goal: Fm,
              side: "Enemy"
            })]
          }), (0, zm.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, zm.jsx)(Wm, {
              endsAt: Hm.endsAt
            }), (0, zm.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Um("frontlineHud:ticketGoal", {
                goal: Fm
              })
            })]
          })]
        })
      }));

    function Em(mm) {
      let {
        team: Hm,
        tickets: Um,
        goal: dm,
        side: xm
      } = mm;
      const {
        t: Am
      } = (0, cm.I)(), Dm = String(Um).padStart(3, "0"), Bm = Dm.search(/[1-9]/), Pm = -1 === Bm ? Dm : Dm.slice(0, Bm), Lm = Math.min(20, Math.floor(Um / dm * 20));
      return (0, zm.jsxs)("div", {
        className: Km()("FrontlineTeamScore", xm, `Team-${Hm}`),
        children: [(0, zm.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, zm.jsx)("span", {
            className: "Lead",
            children: Pm
          }), -1 !== Bm && Dm.slice(Bm)]
        }), (0, zm.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, zm.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Am(Jm[Hm])
          }), (0, zm.jsx)(Vm, {
            segments: 20,
            lit: Lm
          })]
        })]
      })
    }

    function Vm(mm) {
      let {
        segments: Hm,
        lit: Um
      } = mm;
      return (0, zm.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Hm
        }, ((mm, Hm) => (0, zm.jsx)("i", {
          className: Km()({
            Lit: Hm < Um
          })
        }, Hm)))
      })
    }

    function Wm(mm) {
      let {
        endsAt: Hm
      } = mm;
      const Um = (0, tm.k)(Hm);
      return (0, zm.jsx)("div", {
        className: Km()("FrontlineClock", {
          Urgent: Um <= 60
        }),
        children: (0, tm.e)(Um)
      })
    }

    function Om() {
      return (0, zm.jsxs)(zm.Fragment, {
        children: [(0, zm.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, zm.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var fm = Um(66451);
    class Gm {
      constructor(mm) {
        this.hud = mm, this.points = new fm.e({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(mm, Hm) {
        this.points.setRender(mm);
        const Um = this.hud.getScoreboard().wire;
        if ("scoreboard" === Um[0] && this.points.hasMarkers())
          for (const [dm, , , , , , xm] of Um[6]) xm && this.points.update(dm, xm[0], xm[1] + 2.5, xm[2], Hm)
      }
    }
    var wm = Um(10226),
      Ym = Um(1801);
    const im = "frontlineRoundEndChanged";
    class mH {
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
      ab(mm) {
        const Hm = "roundEnd" === mm[0] ? performance.now() + mm[5] : 0;
        this.view = {
          wire: mm,
          key: this.view.key + 1,
          endsAt: Hm
        }, Fm.l.Oh(im, this.view, !0)
      }
    }
    var HH = Um(4799);
    const UH = (0, xm.lazy)((() => (0, Ym.d)(Promise.all([Um.e(326), Um.e(293)]).then((() => Um(68748))), (mm => mm.FrontlineMvpLineup)))),
      dH = [4800, 4e3, 3200],
      xH = [1, 0, 2],
      AH = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      DH = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function BH(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, Xm.h)(im, Hm.getView()),
        dm = (0, tm.g)(Um.endsAt);
      return "roundEnd" !== Um.wire[0] || 1e3 * dm < -2e3 ? null : (0, zm.jsx)(PH, {
        wire: Um.wire,
        secondsLeft: Math.max(0, Math.ceil(dm))
      }, Um.key)
    }
    const PH = (0, xm.memo)((function(mm) {
      let {
        wire: Hm,
        secondsLeft: Um
      } = mm;
      const {
        t: Am
      } = (0, cm.I)();
      (0, xm.useEffect)((() => (0, HH.e)()), []);
      const [, Dm, Bm, Pm, Lm, , Fm, hm] = Hm, bm = (0, xm.useMemo)((() => xH.filter((mm => mm < hm.length))), [hm]), am = (0, xm.useMemo)((() => bm.map((mm => {
        const [, , , , , Hm, Um] = hm[mm];
        return {
          cosmetics: dm.map(((mm, Um) => [mm, Hm[Um]])),
          size: 0 === mm ? 1.15 : .85,
          heldGun: {
            name: Um,
            aimed: 0 === mm
          },
          showAfterMs: dH[mm]
        }
      }))), [hm, bm]);
      return (0, zm.jsxs)("div", {
        className: Km()("FrontlineRoundEnd", `Result-${Dm}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, zm.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, zm.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, zm.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, zm.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, zm.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (km = Am(AH[Dm]), /\p{Script=Arabic}/u.test(km) ? [km] : (0, wm.b)(km)).map(((mm, Hm) => (0, zm.jsx)("span", {
              style: {
                "--letter": Hm
              },
              children: mm
            }, Hm)))]
          }), (0, zm.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Bm && "victory" === Dm && (0, zm.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Am("frontlineRoundEnd:comeback")
            }), (0, zm.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, zm.jsx)("b", {
                className: "Friendly",
                children: Pm
              }), " \u2013 ", (0, zm.jsx)("b", {
                className: "Enemy",
                children: Lm
              })]
            })]
          })]
        }), bm.length > 0 && (0, zm.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": bm.length
          },
          children: [(0, zm.jsx)(xm.Suspense, {
            fallback: null,
            children: (0, zm.jsx)(UH, {
              className: "FrontlineRoundEndLineup",
              players: am
            })
          }), bm.map((mm => (0, zm.jsx)(LH, {
            mvp: hm[mm],
            place: mm
          }, mm)))]
        }), (0, zm.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Am("frontlineRoundEnd:nextFront", {
            map: Fm,
            seconds: String(Um)
          })
        })]
      });
      var km
    }));

    function LH(mm) {
      let {
        mvp: Hm,
        place: Um
      } = mm;
      const {
        t: dm
      } = (0, cm.I)(), [xm, Am, Dm, Bm, Pm] = Hm, [Lm, Fm] = dm(function(mm, Hm) {
        return 1 === Hm && "damage" !== mm ? `frontlineRoundEnd:${mm}One` : `frontlineRoundEnd:${mm}`
      }(Dm, Bm), {
        name: "\0",
        count: Bm.toLocaleString()
      }).split("\0");
      return (0, zm.jsxs)("div", {
        className: Km()("FrontlineMvpCard", `Place-${Um+1}`, `Team-${Am}`),
        style: {
          "--revealMs": `${dH[Um]}ms`
        },
        children: [(0, zm.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, zm.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, zm.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: dm(DH[Um])
        }), (0, zm.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [Lm, (0, zm.jsx)("span", {
            className: "FrontlineMvpName",
            children: xm
          }), Fm]
        }), (0, zm.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Pm
        })]
      })
    }
    const FH = function(mm, Hm, Um, dm) {
      let {
        localPlayerId: Bm
      } = dm;
      const Pm = new om,
        Lm = new mH;
      let Fm = null,
        hm = null,
        bm = null,
        am = null,
        km = null,
        Rm = [!1, !1];
      const lm = () => {
        var mm, Hm;
        const [Um, dm] = Rm;
        null === (mm = hm) || void 0 === mm || mm.Mq(!Um), null === (Hm = bm) || void 0 === Hm || Hm.Mq(!dm)
      };
      return {
        onCreate: mm => {
          Fm = mm, hm = new pm(mm, Bm), bm = new Dm.e(mm, Bm), am = new Gm(Pm), lm(), km = (0, Am.R)((0, xm.createElement)(xm.Fragment, null, (0, xm.createElement)(rm, {
            hud: Pm,
            crosshair: hm,
            damage: bm,
            markers: am
          }), (0, xm.createElement)(BH, {
            controller: Lm
          })))
        },
        onClose: () => {
          var mm, Hm, Um, dm;
          null === (mm = km) || void 0 === mm || mm(), null === (Hm = hm) || void 0 === Hm || Hm.dispose(), hm = null, null === (Um = bm) || void 0 === Um || Um.dispose(), bm = null, null === (dm = am) || void 0 === dm || dm.points.dispose(), am = null, Fm = null
        },
        onAfterRender: (mm, Hm) => {
          var Um, dm, xm, Am, Dm;
          null === (Um = hm) || void 0 === Um || Um.frame(mm, Hm.tanHalfFovY), null === (dm = bm) || void 0 === dm || dm.frame(Hm.cameraHeading), null === (xm = am) || void 0 === xm || xm.frame(Hm, null !== (Am = null === (Dm = Fm) || void 0 === Dm ? void 0 : Dm.getPositionView(Bm)) && void 0 !== Am ? Am : null)
        },
        onReceivedMessageFromServer: (mm, Hm) => {
          "frontlineHud" === mm ? Pm.ab(Hm) : "frontlineScoreboard" === mm ? Pm.receiveScoreboard(Hm) : "frontlineRoundEnd" === mm ? Lm.ab(Hm) : "frontlinePrefs" === mm && (Rm = Hm, lm())
        }
      }
    }
  },
  66448: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am
    });
    var dm = Um(50),
      xm = Um(1361);
    const Am = (0, dm.memo)((function(mm) {
      let {
        controller: Hm
      } = mm;
      return (0, xm.jsxs)("div", {
        className: "DamageFeedback",
        ref: Hm.bindElement,
        children: [(0, xm.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, xm.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, xm.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66440: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Lm
    });
    var dm = Um(4980),
      xm = Um(17);
    const Am = "DamageFeedbackArcsShown",
      Dm = "DamageFeedbackLowShown",
      Bm = .45,
      Pm = .2;
    class Lm {
      constructor(mm, Hm) {
        let {
          arcs: Um = !0,
          edgeGlow: dm = !0,
          lowHealthShade: Am = !0,
          enabled: Dm = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = mm, this.localPlayerId = Hm, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.jD = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = mm => {
          var Hm, Um;
          this.clearHits(), this.root = mm, this.lowLayer = null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".DamageFeedbackLow")) && void 0 !== Hm ? Hm : null, this.arcLayer = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.querySelector(".DamageFeedbackArcs")) && void 0 !== Um ? Um : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Um,
          edgeGlow: dm,
          lowHealthShade: Am
        }, this.enabled = Dm, this.token = xm.l.subscribe("damagedByOtherPlayer", (mm => {
          let {
            direction: Hm,
            XD: Um
          } = mm;
          this.onHurt(Hm, Um)
        })), this.syncHealth(), this.showBodyClasses()
      }
      Mq(mm) {
        mm !== this.enabled && (this.enabled = mm, this.showBodyClasses(), mm || this.clearHits(), this.showRoot())
      }
      frame(mm) {
        this.syncHealth(), this.cameraHeading = mm;
        for (const Hm of this.arcs) this.drawArcAngle(Hm)
      }
      dispose() {
        xm.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Am, Dm)
      }
      showBodyClasses() {
        document.body.classList.toggle(Am, this.enabled && this.parts.arcs), document.body.classList.toggle(Dm, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var mm;
        const Hm = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Um = null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.watchingId) && void 0 !== mm ? mm : null;
        Um !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Um);
        const xm = (0, dm.d)(Hm, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Am = (0, dm.d)(Hm, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Dm = (0, dm.d)(Hm, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(xm, this.readHealth) && Object.is(Am, this.readShield) && Object.is(Dm, this.readMaxHealth)) return;
        if (this.readHealth = xm, this.readShield = Am, this.readMaxHealth = Dm, null === xm || void 0 === xm || !Dm) return this.lastHealthPool = null, this.maxHealth = null, this.jD = 1, this.dead = !1, void this.drawLow();
        const Bm = xm + (null !== Am && void 0 !== Am ? Am : 0);
        if (null !== this.lastHealthPool && Bm < this.lastHealthPool) {
          const mm = performance.now(),
            Hm = (this.lastHealthPool - Bm) / Dm;
          this.lastDrop = mm - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Hm,
            at: this.lastDrop.at
          } : {
            frac: Hm,
            at: mm
          }
        }
        this.dead = xm <= 0, this.dead && this.clearHits(), this.lastHealthPool = Bm, this.maxHealth = Dm, this.jD = xm > 0 ? xm / Dm : 1, this.drawLow()
      }
      onHurt(mm, Hm) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Um = Math.min(1, this.takeDamageFrac(Hm) / .3);
        null !== mm && this.parts.arcs && this.showArc(mm, Um), this.parts.edgeGlow && this.flashEdge(null === mm ? null : mm - this.cameraHeading, .4 + .6 * Um)
      }
      takeDamageFrac(mm) {
        if (void 0 !== mm && this.maxHealth) return mm / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Hm
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Hm
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const mm = hm((Bm - this.jD) / .25),
          Hm = hm((Pm - this.jD) / .15000000000000002),
          Um = this.jD < Bm;
        this.lowLayer.classList.toggle("Active", Um), this.lowLayer.classList.toggle("Critical", this.jD < Pm), this.lowLayer.style.opacity = String(Um ? .55 + .3 * mm + .15 * Hm : 0)
      }
      showArc(mm, Hm) {
        var Um, dm;
        if (!this.arcLayer) return;
        let xm = this.arcs.find((Hm => Fm(Hm.direction, mm) < .6));
        if (!xm) {
          const Hm = document.createElement("div");
          Hm.className = "DamageFeedbackArc", Hm.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Hm), xm = {
            element: Hm,
            direction: mm,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(xm)
        }
        xm.direction = mm, this.drawArcAngle(xm);
        const Am = xm.fade ? Number(getComputedStyle(xm.element).opacity) : 0;
        null === (Um = xm.fade) || void 0 === Um || Um.cancel(), null === (dm = xm.pop) || void 0 === dm || dm.cancel(), xm.element.style.opacity = "1";
        const Dm = xm.element.animate([{
          opacity: Am
        }, {
          opacity: 1
        }], 144);
        xm.fade = Dm, xm.pop = xm.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Hm
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Bm = xm;
        Dm.onfinish = () => {
          if (Bm.fade !== Dm) return;
          const mm = Bm.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          mm.startTime = Dm.startTime, Bm.fade = mm, mm.onfinish = () => {
            Bm.fade === mm && (Bm.element.remove(), bm(this.arcs, Bm))
          }
        }
      }
      drawArcAngle(mm) {
        const Hm = mm.direction - this.cameraHeading;
        (null === mm.drawnAngle || Math.abs(Hm - mm.drawnAngle) > .005) && (mm.drawnAngle = Hm, mm.element.style.rotate = `${Hm}rad`)
      }
      flashEdge(mm, Hm) {
        var Um, dm, xm;
        if (!this.root) return;
        let Am = this.flashes.find((Hm => null === Hm.angle || null === mm ? Hm.angle === mm : Fm(Hm.angle, mm) < .5));
        if (!Am) {
          const Hm = document.createElement("div");
          Hm.className = "DamageFeedbackFlash";
          const Um = Hm.appendChild(document.createElement("div"));
          Um.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Hm, this.arcLayer), Am = {
            element: Hm,
            glow: Um,
            angle: mm,
            level: 0,
            animation: null
          }, this.flashes.push(Am)
        }
        const Dm = null === (Um = Am.animation) || void 0 === Um || null === (dm = Um.effect) || void 0 === dm ? void 0 : dm.getComputedTiming().progress,
          Bm = null === Dm || void 0 === Dm ? 0 : Am.level * (1 - Dm);
        Am.level = Math.min(1, Math.max(Hm, Bm + .6 * Hm)), Am.angle = mm;
        const {
          x: Pm,
          y: Lm,
          rx: hm,
          ry: am
        } = function(mm, Hm) {
          const Um = window.innerWidth,
            dm = window.innerHeight;
          if (null === mm) return {
            x: Um / 2,
            y: dm / 2,
            rx: 0,
            ry: 0
          };
          const xm = Math.sin(mm),
            Am = -Math.cos(mm),
            Dm = Um / 2 / Math.max(1e-6, Math.abs(xm)),
            Bm = dm / 2 / Math.max(1e-6, Math.abs(Am)),
            Pm = Math.min(Dm, Bm),
            Lm = Math.round(Um / 2 + xm * Pm),
            Fm = Math.round(dm / 2 + Am * Pm),
            hm = dm / 100 * (.85 + .25 * Hm),
            bm = Dm <= Bm,
            am = Math.round((bm ? 30 : 74) * hm),
            km = Math.round((bm ? 58 : 26) * hm);
          return {
            x: Lm,
            y: Fm,
            rx: am,
            ry: km
          }
        }(mm, Am.level), {
          style: km
        } = Am.glow;
        Am.glow.classList.toggle("Everywhere", null === mm), km.setProperty("--glowX", `${Pm}px`), km.setProperty("--glowY", `${Lm}px`), km.setProperty("--glowRx", `${hm}px`), km.setProperty("--glowRy", `${am}px`), Am.element.style.transformOrigin = `${Pm}px ${Lm}px`, null === (xm = Am.animation) || void 0 === xm || xm.cancel();
        const Rm = Am.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Am.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Am.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Am.level
        });
        Am.animation = Rm;
        const lm = Am;
        Rm.onfinish = () => {
          lm.animation === Rm && (lm.element.remove(), bm(this.flashes, lm))
        }
      }
      clearHits() {
        for (const dm of this.arcs) {
          var mm, Hm;
          null === (mm = dm.fade) || void 0 === mm || mm.cancel(), dm.fade = null, null === (Hm = dm.pop) || void 0 === Hm || Hm.cancel(), dm.element.remove()
        }
        this.arcs.length = 0;
        for (const dm of this.flashes) {
          var Um;
          null === (Um = dm.animation) || void 0 === Um || Um.cancel(), dm.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Fm(mm, Hm) {
      return Math.abs(Math.atan2(Math.sin(mm - Hm), Math.cos(mm - Hm)))
    }

    function hm(mm) {
      return Math.max(0, Math.min(1, mm))
    }

    function bm(mm, Hm) {
      const Um = mm.indexOf(Hm); - 1 !== Um && mm.splice(Um, 1)
    }
  },
  10226: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    const dm = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function xm(mm) {
      return null === dm ? Array.from(mm) : Array.from(dm.segment(mm), (mm => {
        let {
          segment: Hm
        } = mm;
        return Hm
      }))
    }
  },
  66236: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      d: () => Am
    });
    const dm = new WeakMap;

    function xm(mm) {
      let Hm = dm.get(mm);
      return Hm || (Hm = {
        hidden: mm.hidden,
        x: NaN,
        y: NaN
      }, dm.set(mm, Hm)), Hm
    }

    function Am(mm, Hm) {
      const Um = xm(mm);
      Um.hidden !== Hm && (Um.hidden = Hm, mm.hidden = Hm)
    }

    function Dm(mm, Hm, Um) {
      const dm = xm(mm);
      dm.x === Hm && dm.y === Um || (dm.x = Hm, dm.y = Um, mm.style.translate = `${Hm}vw ${Um}vh`)
    }
  },
  10612: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = {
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