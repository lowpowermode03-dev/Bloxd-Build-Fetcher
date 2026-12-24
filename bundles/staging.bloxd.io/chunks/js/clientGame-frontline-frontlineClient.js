export const id = 20;
export const ids = [20];
export const modules = {
  42352: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi,
      g: () => Yi,
      i: () => Di,
      l: () => si,
      p: () => Pi,
      t: () => di,
      w: () => zi
    });
    var ei = Ui(39285),
      Ri = Ui(4573),
      Wi = Ui(4575),
      mi = Ui(13175),
      li = Ui(1928),
      Gi = Ui(6951),
      Ii = Ui(80),
      vi = Ui(96),
      Si = Ui(1366);

    function Pi() {
      var ii;
      return (0, li.i)(Ri.e, (0, Ri.u)()), (0, Si.jsx)(Si.Fragment, {
        children: null === (ii = (0, Ri.u)()) || void 0 === ii ? void 0 : ii.content
      })
    }

    function Di(ii) {
      var ui;
      let {
        show: Ui
      } = ii;
      (0, li.i)(Ri.e, (0, Ri.u)());
      const Gi = null === (ui = (0, Ri.u)()) || void 0 === ui ? void 0 : ui.menu;
      return (0, Ii.useEffect)((() => {
        var ii;
        Ui || (null === Gi || void 0 === Gi || null === (ii = Gi.onClose) || void 0 === ii || ii.call(Gi), (0, Wi.p)())
      }), [Ui, Gi]), (0, Ii.useEffect)((() => Ui ? (0, mi.g)(Wi.v, Wi.e) : void 0), [Ui]), (0, Si.jsx)(ei.d, {
        showing: Ui,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gi || void 0 === Gi ? void 0 : Gi.content
      })
    }
    const Zi = new Map;

    function Xi(ii) {
      let ui = Zi.get(ii);
      return ui || (ui = new Gi.c, Zi.set(ii, ui)), ui
    }

    function Qi(ii) {
      let {
        placement: ui = "bottom"
      } = ii;
      const Ui = (0, Ii.useRef)(null);
      return (0, Ii.useLayoutEffect)((() => Xi(ui).claim(Ui.current)), [ui]), (0, Si.jsx)("div", {
        ref: Ui,
        id: `clientGameHud-${ui}`,
        style: {
          display: "contents"
        }
      })
    }

    function zi(ii) {
      return (0, Gi.g)(Xi(ii))
    }

    function Yi(ii) {
      let {
        children: ui,
        placement: Ui = "bottom"
      } = ii;
      const ei = zi(Ui);
      return ei ? (0, vi.createPortal)(ui, ei) : null
    }
    const di = new Gi.c;

    function si() {
      const ii = (0, Gi.g)(di);
      return (0, Si.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ii ? void 0 : {
          "--top-hud-floor": `${ii}px`
        },
        children: (0, Si.jsx)(Qi, {
          placement: "topCentre"
        })
      })
    }
  },
  39285: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    var ei = Ui(7296),
      Ri = Ui(7288);

    function Wi(ii) {
      let {
        children: ui,
        showing: Ui,
        globallyUniqueKey: Wi,
        alwaysMountChildren: mi = !1,
        doGameplayStartStopOnShow: li = !0,
        keepsMovement: Gi = !1
      } = ii;
      return (0, Ri.b)(!0, Ui, Wi, Gi), (0, ei.e)(li, Ui), Ui || mi ? ui : null
    }
  },
  42359: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      f: () => Ri,
      h: () => Wi
    });
    var ei = Ui(80);

    function Ri(ii) {
      return li(ii, Gi)
    }

    function Wi(ii) {
      return li(ii, Ii)
    }

    function mi(ii) {
      return `${Math.floor(ii/60)}:${String(ii%60).padStart(2,"0")}`
    }

    function li(ii, ui) {
      const [, Ui] = (0, ei.useState)(null);
      return (0, ei.useEffect)((() => {
        if (0 === ii) return;
        const ei = window.setInterval((() => {
          const ei = ui(ii);
          Ui((ui => (null === ui || void 0 === ui ? void 0 : ui.endsAt) === ii && ui.value === ei ? ui : {
            endsAt: ii,
            value: ei
          }))
        }), 250);
        return () => {
          window.clearInterval(ei)
        }
      }), [ii, ui]), ui(ii)
    }

    function Gi(ii) {
      return (ii - performance.now()) / 1e3
    }

    function Ii(ii) {
      return Math.max(0, Math.ceil(Gi(ii)))
    }
  },
  42389: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri
    });
    const ei = [{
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

    function Ri(ii, ui, Ui) {
      const Ri = Math.abs(ii - ui),
        Wi = Date.now() - Ui;
      for (const mi of ei)
        if (ii < mi.maxDist) return Ri >= mi.hardUpdateDist || Wi > mi.timeBetweenSoftChecks && Ri >= mi.softUpdateDist;
      return !1
    }
  },
  13175: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      g: () => Ri
    });
    let ei = null;
    const Ri = function(ii) {
        const ui = {
          cycle: ii,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ei = ui, () => {
          ei === ui && (ei = null)
        }
      },
      Wi = () => {
        var ii;
        return null !== (ii = ei) && void 0 !== ii && ii.canCycle() ? ei.cycle : null
      }
  },
  65732: (ii, ui, Ui) => {
    function ei(ii, ui, Ui) {
      var ei;
      const {
        width: Ri,
        height: Wi
      } = Ui, mi = null !== (ei = ii.text) && void 0 !== ei ? ei : ii, li = (mi.x / 100 - .5) * Ri, Gi = (mi.y / 100 - .5) * Wi, Ii = Ri / 2 - ui.x;
      if (null !== ii.text && Math.abs(li) <= Ii && Gi >= ui.top - Wi / 2 && Gi <= Wi / 2 - ui.bottom) return {
        x: mi.x,
        y: mi.y
      };
      const vi = Math.min(0 === li ? 1 / 0 : Ii / Math.abs(li), Gi > 0 ? (Wi / 2 - ui.bottom) / Gi : Gi < 0 ? (ui.top - Wi / 2) / Gi : 1 / 0);
      return !Number.isFinite(vi) || vi < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + li * vi / Ri * 100,
        y: 50 + Gi * vi / Wi * 100
      }
    }
    Ui.d(ui, {
      c: () => ei
    })
  },
  65367: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    const ei = 1e3;

    function Ri(ii, ui) {
      const Ui = performance.now() + ii;
      return 0 !== ui && Math.abs(Ui - ui) < ei ? ui : Ui
    }
  },
  65724: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi
    });
    var ei = Ui(42389),
      Ri = Ui(1470),
      Wi = Ui(1521),
      mi = Ui(65478),
      li = Ui(65732);
    class Gi {
      constructor(ii, ui) {
        var Ui;
        this.classes = ii, this.distanceKey = ui, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.JD = !1, this.vY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.vY), null === (Ui = window.visualViewport) || void 0 === Ui || Ui.addEventListener("resize", this.vY)
      }
      bindMarker(ii) {
        const ui = this.refs.get(ii);
        if (ui) return ui;
        const Ui = ui => {
          var ei;
          null === (ei = this.markers.get(ii)) || void 0 === ei || ei.stopObserving(), this.markers.delete(ii), ui && !this.JD ? (this.markers.set(ii, this.mount(ui)), this.refs.set(ii, Ui)) : this.refs.delete(ii)
        };
        return this.refs.set(ii, Ui), Ui
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ii) {
        this.render = ii
      }
      update(ii, ui, Ui, ei, Ri) {
        const Wi = this.markers.get(ii);
        Wi && (Wi.target ??= [0, 0, 0], Wi.target[0] = ui, Wi.target[1] = Ui, Wi.target[2] = ei, this.place(Wi), this.ge(Wi, Ri && Math.hypot(ui - Ri[0], Ui - Ri[1], ei - Ri[2])))
      }
      toggleClass(ii, ui, Ui) {
        var ei;
        null === (ei = this.markers.get(ii)) || void 0 === ei || ei.root.classList.toggle(ui, Ui)
      }
      dispose() {
        var ii;
        this.JD = !0, window.removeEventListener("resize", this.vY), null === (ii = window.visualViewport) || void 0 === ii || ii.removeEventListener("resize", this.vY);
        for (const ui of this.markers.values()) ui.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ii) {
        const {
          render: ui,
          viewport: Ui
        } = this;
        if (!ui || !ii.target) return;
        const ei = (50 - ui.screenBandPct.y) / 100 * Ui.height,
          Ri = {
            x: ii.halfSize.width + 8,
            top: ii.halfSize.height + 8,
            bottom: ii.halfSize.height + ii.labelsBelow + ei
          },
          Wi = ui.projectWorldPosToViewport(ii.target),
          Gi = null !== Wi && void 0 !== Wi ? Wi : ui.projectWorldPosToScreenPos(ii.target),
          Ii = (0, li.c)({
            x: Gi.x,
            y: Gi.y,
            text: Wi
          }, Ri, Ui);
        (0, mi.b)(ii.root, Math.round(100 * Ii.x) / 100, Math.round(100 * Ii.y) / 100)
      }
      ge(ii, ui) {
        if (null === ui) return void(null !== ii.metres && (ii.metres = null, ii.distance.textContent = ""));
        const Ui = Date.now();
        (null === ii.metres || (0, ei.c)(ui, ii.metres, ii.metresShownAt)) && (ii.metres = Math.round(ui), ii.metresShownAt = Ui, ii.distance.textContent = (0, Ri.C)(Wi.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ii.metres)
        }))
      }
      mount(ii) {
        const ui = {
            root: ii,
            distance: ii.querySelector(`.${this.classes.distance}`),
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
          Ui = ii.querySelector(`.${this.classes.labels}`),
          ei = new ResizeObserver((() => {
            ui.halfSize = {
              width: Math.max(ii.offsetWidth, Ui.offsetWidth) / 2,
              height: ii.offsetHeight / 2
            }, ui.labelsBelow = Ui.offsetTop + Ui.offsetHeight - ii.offsetHeight, this.place(ui)
          }));
        return ei.observe(ii, {
          box: "border-box"
        }), ei.observe(Ui, {
          box: "border-box"
        }), ui.stopObserving = () => {
          ei.disconnect()
        }, ui
      }
    }
  },
  65706: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Su
    });
    const ei = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var Ri = Ui(80),
      Wi = Ui(4573),
      mi = Ui(65715),
      li = Ui(9997),
      Gi = Ui(42363),
      Ii = Ui(2365),
      vi = Ui(31);
    const Si = {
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
    const Pi = 32;

    function Di(ii, ui, Ui, ei) {
      return {
        tag: "line",
        attrs: {
          x1: ii,
          y1: ui,
          x2: Ui,
          y2: ei,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Zi(ii) {
      return {
        tag: "circle",
        attrs: {
          cx: Pi,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pi,
          r: ii,
          class: "Fill"
        }
      }
    }

    function Xi(ii, ui) {
      return {
        tag: "path",
        attrs: {
          d: ii,
          "stroke-width": ui
        }
      }
    }

    function Qi(ii, ui, Ui) {
      return {
        tag: "circle",
        attrs: {
          cx: Pi,
          cy: Pi,
          r: ii,
          "stroke-width": ui,
          class: Ui
        }
      }
    }

    function zi(ii, ui, Ui) {
      return {
        tag: "text",
        attrs: {
          x: ii,
          y: ui,
          class: "Fill Label"
        },
        text: Ui
      }
    }
    const Yi = {
      pistol: ii => [Di(Pi, Pi - ii - 5, Pi, Pi - ii), Di(Pi - ii - 5, Pi, Pi - ii, Pi), Di(Pi + ii, Pi, Pi + ii + 5, Pi), Zi(1.4)],
      rifle: ii => [Di(Pi, Pi - ii - 8, Pi, Pi - ii), Di(Pi, Pi + ii, Pi, Pi + ii + 8), Di(Pi - ii - 8, Pi, Pi - ii, Pi), Di(Pi + ii, Pi, Pi + ii + 8, Pi), Zi(1)],
      smg: ii => {
        const ui = Math.PI / 2,
          Ui = [];
        for (let mi = 0; mi < 4; mi++) Ui.push((Ri = mi * ui + .35, Wi = (mi + 1) * ui - .35, Xi(`M${Pi+(ei=6+ii)*Math.cos(Ri)} ${Pi+ei*Math.sin(Ri)} A${ei} ${ei} 0 0 1 ${Pi+ei*Math.cos(Wi)} ${Pi+ei*Math.sin(Wi)}`, 2)));
        var ei, Ri, Wi;
        return [...Ui, Zi(1.4)]
      },
      shotgun: ii => [Qi(ii, 3, "Ring Outline"), Qi(ii, 1.5, "Ring")],
      marksman: ii => [Xi(`M${26-ii/2} ${39+ii/2} L32 33 L${38+ii/2} ${39+ii/2}`, 2), Di(14 - ii, Pi, 24 - ii, Pi, 1.5), Di(40 + ii, Pi, 50 + ii, Pi, 1.5), Di(14 - ii, 30, 14 - ii, 34, 1.5), Di(50 + ii, 30, 50 + ii, 34, 1.5)],
      machineGun: ii => {
        const ui = 10 + ii,
          Ui = [];
        for (const [ei, Ri] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Ui.push(Xi(`M${Pi+ei*ui} ${Pi+Ri*(ui-5)} L${Pi+ei*ui} ${Pi+Ri*ui} L${Pi+ei*(ui-5)} ${Pi+Ri*ui}`, 2));
        return [...Ui, Di(Pi, 28, Pi, 36, 1.5), Di(28, Pi, 36, Pi, 1.5)]
      },
      launcher: () => [Di(14, 30, 50, 30, 1.5), Di(Pi, 24, Pi, 52, 1.5), Di(28, 38, 36, 38, 1.5), Di(29, 44, 35, 44, 1.5), Di(30, 50, 34, 50, 1.5), zi(38, 40, "100"), zi(37, 46, "200"), Zi(1.4, 30)],
      melee: () => [Xi("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Zi(1.2)],
      throwable: () => [Zi(1.6)]
    };

    function di(ii) {
      let {
        tag: ui,
        attrs: Ui,
        text: ei
      } = ii, Ri = `<${ui}`;
      for (const [Wi, mi] of Object.entries(Ui)) Ri += ` ${Wi}="${mi}"`;
      return void 0 === ei ? `${Ri}/>` : `${Ri}>${ei}</${ui}>`
    }
    class si {
      constructor(ii, ui) {
        this.api = ii, this.localPlayerId = ui, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = ii => {
          this.element = ii, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, ii && !this.enabled && (ii.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, Ii.getRemInPx)()))
        }, this.tokens = [vi.h.subscribe("aimingOverlay", (ii => {
          this.sniperOverlay = "sniper" === ii
        })), vi.h.subscribe("mouseState", (ii => {
          let {
            isDown: ui
          } = ii;
          this.mouseDown = ui
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      GV(ii) {
        ii !== this.enabled && (this.enabled = ii, this.drawnVisible = null, ii || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(ii, ui) {
        var Ui, ei;
        if (!this.enabled) return;
        const {
          api: Ri
        } = this, Wi = Ri.isAlive(this.localPlayerId) && null !== (Ui = null === (ei = Ri.jK(this.localPlayerId)) || void 0 === ei ? void 0 : ei.name) && void 0 !== Ui ? Ui : null, mi = (li = Wi) && Si[li] || null;
        var li;
        if (this.setOwnsCrosshair(null !== mi), !this.element) return;
        const Gi = Ri.getHeldGunInaccuracy(),
          Ii = null !== Gi,
          vi = null !== mi && !this.sniperOverlay && Ri.isCrosshairShown();
        if (vi !== this.drawnVisible && (this.drawnVisible = vi, this.element.style.display = vi ? "block" : "none"), !vi) return;
        const Pi = Ii ? function(ii) {
            return "launcher" === ii || "melee" === ii || "throwable" === ii ? "none" : "shotgun" === ii ? "cone" : "offset"
          }(mi) : "none",
          Di = null !== Gi && void 0 !== Gi ? Gi : 0;
        "cone" === Pi ? this.drawCone(mi, this.coneRadiusVh(Di, ui) * this.gapPerVh, ii) : (this.coneDrawn = !1, this.draw(mi, "none" === Pi ? 2 : this.offsetGap(Di)));
        const Zi = !Ii && this.mouseDown;
        Zi !== this.drawnPressed && (this.drawnPressed = Zi, this.element.classList.toggle("Pressed", Zi))
      }
      dispose() {
        for (const ii of this.tokens) vi.h.unsubscribe(ii);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(ii, ui) {
        var Ui, ei;
        ii !== this.drawnFamily ? (this.drawnFamily = ii, this.drawnGap = ui, this.element.innerHTML = function(ii, ui) {
          return `<svg viewBox="0 0 64 64">${Yi[ii](ui).map(di).join("")}</svg>`
        }(ii, ui), this.shapes = Array.from(null !== (Ui = null === (ei = this.element.firstElementChild) || void 0 === ei ? void 0 : ei.children) && void 0 !== Ui ? Ui : [])) : ui !== this.drawnGap && (this.drawnGap = ui, function(ii, ui, Ui) {
          const ei = Yi[ui](Ui);
          for (let Ri = 0; Ri < ei.length; Ri++)
            for (const [ui, Ui] of Object.entries(ei[Ri].attrs)) {
              const ei = String(Ui);
              ii[Ri].getAttribute(ui) !== ei && ii[Ri].setAttribute(ui, ei)
            }
        }(this.shapes, ii, ui))
      }
      drawCone(ii, ui, Ui) {
        ii === this.drawnFamily && this.coneDrawn ? this.shownRadius += (ui - this.shownRadius) * (1 - Math.exp(-Ui / 80)) : this.shownRadius = ui, this.coneDrawn = !0, this.draw(ii, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(ii, ui) {
        if (!(ui > 0)) return 1;
        const Ui = ii * li.e / 2;
        return Math.max(50 * Math.tan(Ui) / ui, 1)
      }
      offsetGap(ii) {
        const ui = 2 + ((0, Gi.i)(ii) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * ui) / 2)
      }
      setOwnsCrosshair(ii) {
        ii !== this.ownsCrosshair && (this.ownsCrosshair = ii, document.body.classList.toggle("FrontlineCustomCrosshair", ii))
      }
    }
    var Oi = Ui(1320),
      ti = Ui.n(Oi),
      Ti = Ui(42352),
      qi = Ui(6929),
      gi = Ui(1470),
      ri = Ui(1928),
      ki = Ui(42359),
      ji = Ui(65719),
      ni = Ui(65367);
    const Vi = "frontlineHudChanged",
      Hi = "frontlineScoreboardChanged";
    class Ei {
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
      oS(ii) {
        this.wire = ii, vi.h.dS(Vi, ii, !0)
      }
      receiveScoreboard(ii) {
        const ui = "scoreboard" === ii[0] ? (0, ni.b)(ii[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: ii,
          endsAt: ui
        }, vi.h.dS(Hi, this.scoreboard, !0)
      }
    }
    var fi = Ui(1366);
    const Ni = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function yi(ii) {
      let {
        className: ui,
        point: Ui
      } = ii;
      const [ei, Ri, Wi, mi, li, Gi] = Ui;
      return (0, fi.jsxs)("div", {
        className: ti()(ui, `Owner-${Ri||"None"}`, `Leader-${mi||"None"}`, {
          Contested: li,
          Here: Gi
        }),
        children: [(0, fi.jsx)("span", {
          className: "FrontlinePointLetter",
          children: ei
        }), (0, fi.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Wi}%`
          }
        })]
      })
    }
    const Ki = (0, Ri.memo)((function(ii) {
        let {
          points: ui,
          markers: Ui
        } = ii;
        const {
          t: ei
        } = (0, gi.H)();
        return ui ? (0, fi.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: ui.map((ii => {
            const [ui, , , , , , , Ri] = ii;
            return (0, fi.jsxs)("div", {
              ref: Ui.points.bindMarker(ui),
              className: "FrontlinePointMarker",
              children: [(0, fi.jsx)(yi, {
                className: "FrontlinePointMarkerTile",
                point: ii
              }), (0, fi.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Ri && (0, fi.jsx)("span", {
                  className: ti()("FrontlinePointMarkerHomeTurf", `Team-${Ri}`),
                  children: ei("frontlineHud:homeTurf", {
                    team: ei(Ni[Ri])
                  })
                }), (0, fi.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, ui)
          }))
        }) : null
      })),
      ci = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      oi = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Fi(ii) {
      let {
        hud: ui,
        crosshair: Ui,
        damage: ei,
        markers: Ri
      } = ii;
      const Wi = (0, ri.i)(Vi, ui.getWire()),
        mi = (0, ri.i)(Hi, ui.getScoreboard());
      return (0, fi.jsxs)(fi.Fragment, {
        children: [(0, fi.jsx)(ji.e, {
          controller: ei
        }), (0, fi.jsx)(Ki, {
          points: "scoreboard" === mi.wire[0] ? mi.wire[6] : null,
          markers: Ri
        }), (0, fi.jsx)(ai, {
          view: mi
        }), (0, fi.jsx)("div", {
          className: "FrontlineReticle",
          ref: Ui.bindElement
        }), (0, fi.jsx)(Ti.g, {
          children: (0, fi.jsx)(xi, {
            wire: Wi
          })
        })]
      })
    }
    const xi = (0, Ri.memo)((function(ii) {
        let {
          wire: ui
        } = ii;
        const {
          t: Ui
        } = (0, gi.H)();
        if ("capture" === ui[0]) {
          const [, ii, ei, Ri, Wi, mi, li] = ui, Gi = Math.round(Ri / 100 * 24);
          return (0, fi.jsxs)("div", {
            className: ti()("FrontlinePlate", `Status-${ei}`, `Leader-${Wi||"None"}`),
            children: [(0, fi.jsx)(Ji, {}), (0, fi.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, fi.jsx)("span", {
                className: "FrontlineObjective",
                children: ii
              }), (0, fi.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, fi.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Ui("frontlineHud:objective", {
                    point: ii,
                    friendly: mi,
                    enemy: li
                  })
                }), (0, fi.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Ui(ci[ei])
                })]
              }), (0, fi.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Ri).padStart(3, "0"), (0, fi.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, fi.jsx)(Mi, {
              segments: 24,
              lit: Gi
            })]
          })
        }
        if ("alert" === ui[0]) {
          const [, ii, ei, Ri] = ui;
          return (0, fi.jsxs)("div", {
            className: ti()("FrontlinePlate", "FrontlineAlert", `Tone-${Ri}`),
            children: [(0, fi.jsx)(Ji, {}), (0, fi.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Ui(oi[ii])
            }), (0, fi.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: ei
            })]
          })
        }
        return null
      })),
      ai = (0, Ri.memo)((function(ii) {
        let {
          view: ui
        } = ii;
        const {
          t: Ui
        } = (0, gi.H)(), ei = (0, Ri.useRef)(null), Wi = function(ii, ui) {
          const [Ui, ei] = (0, Ri.useState)(!1);
          return (0, Ri.useLayoutEffect)((() => {
            const ui = ii.current;
            if (!ui) return;
            const Ui = document.querySelector(qi.s),
              Ri = document.querySelector(`.${qi.w}`),
              Wi = () => {
                var ii;
                const Wi = ui.querySelector(".FrontlineTeamTrack"),
                  mi = (0, Ii.getRemInPx)(),
                  li = ui.getBoundingClientRect().width - 2 * (null !== (ii = null === Wi || void 0 === Wi ? void 0 : Wi.getBoundingClientRect().width) && void 0 !== ii ? ii : 0),
                  Gi = window.innerWidth / 2,
                  vi = Ui ? Ui.getBoundingClientRect().right : 0,
                  Si = Ri ? Ri.getBoundingClientRect().left : window.innerWidth,
                  Pi = Math.min(Gi - vi, Si - Gi) - qi.l - li / 2,
                  Di = Pi < 6 * mi,
                  Zi = Di ? (window.innerWidth - li) / 2 - qi.l : Pi;
                ui.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Zi,14*mi)))}px`), ei(Di)
              };
            Wi();
            const mi = new ResizeObserver(Wi);
            for (const ii of [ui, Ui, Ri]) ii && mi.observe(ii);
            return window.addEventListener("resize", Wi), () => {
              mi.disconnect(), window.removeEventListener("resize", Wi)
            }
          }), [ii, ui]), Ui
        }(ei, "scoreboard" === ui.wire[0]);
        if ("scoreboard" !== ui.wire[0]) return null;
        const [, mi, li, Gi, vi, , Si] = ui.wire, Pi = "Red" === mi ? "Blue" : "Red";
        return (0, fi.jsxs)("div", {
          className: ti()("FrontlineScoreboardContainer", {
            Below: Wi
          }),
          children: [(0, fi.jsxs)("div", {
            ref: ei,
            className: "FrontlineScoreboard",
            children: [(0, fi.jsx)(Ji, {}), (0, fi.jsx)(Ai, {
              team: mi,
              tickets: li,
              goal: vi,
              side: "Friendly"
            }), (0, fi.jsx)("div", {
              className: "FrontlinePoints",
              children: Si.map((ii => (0, fi.jsx)(yi, {
                className: "FrontlinePoint",
                point: ii
              }, ii[0])))
            }), (0, fi.jsx)(Ai, {
              team: Pi,
              tickets: Gi,
              goal: vi,
              side: "Enemy"
            })]
          }), (0, fi.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, fi.jsx)(bi, {
              endsAt: ui.endsAt
            }), (0, fi.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Ui("frontlineHud:ticketGoal", {
                goal: vi
              })
            })]
          })]
        })
      }));

    function Ai(ii) {
      let {
        team: ui,
        tickets: Ui,
        goal: ei,
        side: Ri
      } = ii;
      const {
        t: Wi
      } = (0, gi.H)(), mi = String(Ui).padStart(3, "0"), li = mi.search(/[1-9]/), Gi = -1 === li ? mi : mi.slice(0, li), Ii = Math.min(20, Math.floor(Ui / ei * 20));
      return (0, fi.jsxs)("div", {
        className: ti()("FrontlineTeamScore", Ri, `Team-${ui}`),
        children: [(0, fi.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, fi.jsx)("span", {
            className: "Lead",
            children: Gi
          }), -1 !== li && mi.slice(li)]
        }), (0, fi.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, fi.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Wi(Ni[ui])
          }), (0, fi.jsx)(Mi, {
            segments: 20,
            lit: Ii
          })]
        })]
      })
    }

    function Mi(ii) {
      let {
        segments: ui,
        lit: Ui
      } = ii;
      return (0, fi.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: ui
        }, ((ii, ui) => (0, fi.jsx)("i", {
          className: ti()({
            Lit: ui < Ui
          })
        }, ui)))
      })
    }

    function bi(ii) {
      let {
        endsAt: ui
      } = ii;
      const Ui = (0, ki.h)(ui);
      return (0, fi.jsx)("div", {
        className: ti()("FrontlineClock", {
          Urgent: Ui <= 60
        }),
        children: (0, ki.d)(Ui)
      })
    }

    function Ji() {
      return (0, fi.jsxs)(fi.Fragment, {
        children: [(0, fi.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, fi.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var wi = Ui(65724);
    class Bi {
      constructor(ii) {
        this.hud = ii, this.points = new wi.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(ii, ui) {
        this.points.setRender(ii);
        const Ui = this.hud.getScoreboard().wire;
        if ("scoreboard" === Ui[0] && this.points.hasMarkers())
          for (const [ei, , , , , , Ri] of Ui[6]) Ri && this.points.update(ei, Ri[0], Ri[1] + 2.5, Ri[2], ui)
      }
    }
    var Li = Ui(9769),
      Ci = Ui(4815);
    const iu = "frontlineRoundEndChanged";
    class uu {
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
      oS(ii) {
        const ui = "roundEnd" === ii[0] ? performance.now() + ii[5] : 0;
        this.view = {
          wire: ii,
          key: this.view.key + 1,
          endsAt: ui
        }, vi.h.dS(iu, this.view, !0)
      }
    }
    var Uu = Ui(4036);
    const eu = (0, Ri.lazy)((() => (0, Ci.d)(Promise.all([Ui.e(322), Ui.e(290)]).then((() => Ui(68060))), (ii => ii.FrontlineMvpLineup)))),
      Ru = [4800, 4e3, 3200],
      Wu = [1, 0, 2],
      mu = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      lu = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function Gu(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, ri.i)(iu, ui.getView()),
        ei = (0, ki.f)(Ui.endsAt);
      return "roundEnd" !== Ui.wire[0] || 1e3 * ei < -2e3 ? null : (0, fi.jsx)(Iu, {
        wire: Ui.wire,
        secondsLeft: Math.max(0, Math.ceil(ei))
      }, Ui.key)
    }
    const Iu = (0, Ri.memo)((function(ii) {
      let {
        wire: ui,
        secondsLeft: Ui
      } = ii;
      const {
        t: Wi
      } = (0, gi.H)();
      (0, Ri.useEffect)((() => (0, Uu.e)()), []);
      const [, mi, li, Gi, Ii, , vi, Si] = ui, Pi = (0, Ri.useMemo)((() => Wu.filter((ii => ii < Si.length))), [Si]), Di = (0, Ri.useMemo)((() => Pi.map((ii => {
        const [, , , , , ui, Ui] = Si[ii];
        return {
          cosmetics: ei.map(((ii, Ui) => [ii, ui[Ui]])),
          size: 0 === ii ? 1.15 : .85,
          heldGun: {
            name: Ui,
            aimed: 0 === ii
          },
          showAfterMs: Ru[ii]
        }
      }))), [Si, Pi]);
      return (0, fi.jsxs)("div", {
        className: ti()("FrontlineRoundEnd", `Result-${mi}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, fi.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, fi.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, fi.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, fi.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, fi.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Zi = Wi(mu[mi]), /\p{Script=Arabic}/u.test(Zi) ? [Zi] : (0, Li.d)(Zi)).map(((ii, ui) => (0, fi.jsx)("span", {
              style: {
                "--letter": ui
              },
              children: ii
            }, ui)))]
          }), (0, fi.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [li && "victory" === mi && (0, fi.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Wi("frontlineRoundEnd:comeback")
            }), (0, fi.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, fi.jsx)("b", {
                className: "Friendly",
                children: Gi
              }), " \u2013 ", (0, fi.jsx)("b", {
                className: "Enemy",
                children: Ii
              })]
            })]
          })]
        }), Pi.length > 0 && (0, fi.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": Pi.length
          },
          children: [(0, fi.jsx)(Ri.Suspense, {
            fallback: null,
            children: (0, fi.jsx)(eu, {
              className: "FrontlineRoundEndLineup",
              players: Di
            })
          }), Pi.map((ii => (0, fi.jsx)(vu, {
            mvp: Si[ii],
            place: ii
          }, ii)))]
        }), (0, fi.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Wi("frontlineRoundEnd:nextFront", {
            map: vi,
            seconds: String(Ui)
          })
        })]
      });
      var Zi
    }));

    function vu(ii) {
      let {
        mvp: ui,
        place: Ui
      } = ii;
      const {
        t: ei
      } = (0, gi.H)(), [Ri, Wi, mi, li, Gi] = ui, [Ii, vi] = ei(function(ii, ui) {
        return 1 === ui && "damage" !== ii ? `frontlineRoundEnd:${ii}One` : `frontlineRoundEnd:${ii}`
      }(mi, li), {
        name: "\0",
        count: li.toLocaleString()
      }).split("\0");
      return (0, fi.jsxs)("div", {
        className: ti()("FrontlineMvpCard", `Place-${Ui+1}`, `Team-${Wi}`),
        style: {
          "--revealMs": `${Ru[Ui]}ms`
        },
        children: [(0, fi.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, fi.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, fi.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: ei(lu[Ui])
        }), (0, fi.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [Ii, (0, fi.jsx)("span", {
            className: "FrontlineMvpName",
            children: Ri
          }), vi]
        }), (0, fi.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Gi
        })]
      })
    }
    const Su = function(ii, ui, Ui, ei) {
      let {
        localPlayerId: li
      } = ei;
      const Gi = new Ei,
        Ii = new uu;
      let vi = null,
        Si = null,
        Pi = null,
        Di = null,
        Zi = null,
        Xi = [!1, !1];
      const Qi = () => {
        var ii, ui;
        const [Ui, ei] = Xi;
        null === (ii = Si) || void 0 === ii || ii.GV(!Ui), null === (ui = Pi) || void 0 === ui || ui.GV(!ei)
      };
      return {
        onCreate: ii => {
          vi = ii, Si = new si(ii, li), Pi = new mi.d(ii, li), Di = new Bi(Gi), Qi(), Zi = (0, Wi.J)((0, Ri.createElement)(Ri.Fragment, null, (0, Ri.createElement)(Fi, {
            hud: Gi,
            crosshair: Si,
            damage: Pi,
            markers: Di
          }), (0, Ri.createElement)(Gu, {
            controller: Ii
          })))
        },
        onClose: () => {
          var ii, ui, Ui, ei;
          null === (ii = Zi) || void 0 === ii || ii(), null === (ui = Si) || void 0 === ui || ui.dispose(), Si = null, null === (Ui = Pi) || void 0 === Ui || Ui.dispose(), Pi = null, null === (ei = Di) || void 0 === ei || ei.points.dispose(), Di = null, vi = null
        },
        onAfterRender: (ii, ui) => {
          var Ui, ei, Ri, Wi, mi;
          null === (Ui = Si) || void 0 === Ui || Ui.frame(ii, ui.tanHalfFovY), null === (ei = Pi) || void 0 === ei || ei.frame(ui.cameraHeading), null === (Ri = Di) || void 0 === Ri || Ri.frame(ui, null !== (Wi = null === (mi = vi) || void 0 === mi ? void 0 : mi.getPositionView(li)) && void 0 !== Wi ? Wi : null)
        },
        onReceivedMessageFromServer: (ii, ui) => {
          "frontlineHud" === ii ? Gi.oS(ui) : "frontlineScoreboard" === ii ? Gi.receiveScoreboard(ui) : "frontlineRoundEnd" === ii ? Ii.oS(ui) : "frontlinePrefs" === ii && (Xi = ui, Qi())
        }
      }
    }
  },
  65719: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi
    });
    var ei = Ui(80),
      Ri = Ui(1366);
    const Wi = (0, ei.memo)((function(ii) {
      let {
        controller: ui
      } = ii;
      return (0, Ri.jsxs)("div", {
        className: "DamageFeedback",
        ref: ui.bindElement,
        children: [(0, Ri.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Ri.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Ri.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65715: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ii
    });
    var ei = Ui(4547),
      Ri = Ui(31);
    const Wi = "DamageFeedbackArcsShown",
      mi = "DamageFeedbackLowShown",
      li = .45,
      Gi = .2;
    class Ii {
      constructor(ii, ui) {
        let {
          arcs: Ui = !0,
          edgeGlow: ei = !0,
          lowHealthShade: Wi = !0,
          enabled: mi = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ii, this.localPlayerId = ui, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.pu = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ii => {
          var ui, Ui;
          this.clearHits(), this.root = ii, this.lowLayer = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.querySelector(".DamageFeedbackLow")) && void 0 !== ui ? ui : null, this.arcLayer = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.querySelector(".DamageFeedbackArcs")) && void 0 !== Ui ? Ui : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Ui,
          edgeGlow: ei,
          lowHealthShade: Wi
        }, this.enabled = mi, this.token = Ri.h.subscribe("damagedByOtherPlayer", (ii => {
          let {
            direction: ui,
            wu: Ui
          } = ii;
          this.onHurt(ui, Ui)
        })), this.syncHealth(), this.showBodyClasses()
      }
      GV(ii) {
        ii !== this.enabled && (this.enabled = ii, this.showBodyClasses(), ii || this.clearHits(), this.showRoot())
      }
      frame(ii) {
        this.syncHealth(), this.cameraHeading = ii;
        for (const ui of this.arcs) this.drawArcAngle(ui)
      }
      dispose() {
        Ri.h.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Wi, mi)
      }
      showBodyClasses() {
        document.body.classList.toggle(Wi, this.enabled && this.parts.arcs), document.body.classList.toggle(mi, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ii;
        const ui = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Ui = null !== (ii = null === ui || void 0 === ui ? void 0 : ui.watchingId) && void 0 !== ii ? ii : null;
        Ui !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Ui);
        const Ri = (0, ei.i)(ui, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Wi = (0, ei.i)(ui, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          mi = (0, ei.i)(ui, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Ri, this.readHealth) && Object.is(Wi, this.readShield) && Object.is(mi, this.readMaxHealth)) return;
        if (this.readHealth = Ri, this.readShield = Wi, this.readMaxHealth = mi, null === Ri || void 0 === Ri || !mi) return this.lastHealthPool = null, this.maxHealth = null, this.pu = 1, this.dead = !1, void this.drawLow();
        const li = Ri + (null !== Wi && void 0 !== Wi ? Wi : 0);
        if (null !== this.lastHealthPool && li < this.lastHealthPool) {
          const ii = performance.now(),
            ui = (this.lastHealthPool - li) / mi;
          this.lastDrop = ii - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + ui,
            at: this.lastDrop.at
          } : {
            frac: ui,
            at: ii
          }
        }
        this.dead = Ri <= 0, this.dead && this.clearHits(), this.lastHealthPool = li, this.maxHealth = mi, this.pu = Ri > 0 ? Ri / mi : 1, this.drawLow()
      }
      onHurt(ii, ui) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Ui = Math.min(1, this.takeDamageFrac(ui) / .3);
        null !== ii && this.parts.arcs && this.showArc(ii, Ui), this.parts.edgeGlow && this.flashEdge(null === ii ? null : ii - this.cameraHeading, .4 + .6 * Ui)
      }
      takeDamageFrac(ii) {
        if (void 0 !== ii && this.maxHealth) return ii / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: ui
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, ui
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ii = Si((li - this.pu) / .25),
          ui = Si((Gi - this.pu) / .15000000000000002),
          Ui = this.pu < li;
        this.lowLayer.classList.toggle("Active", Ui), this.lowLayer.classList.toggle("Critical", this.pu < Gi), this.lowLayer.style.opacity = String(Ui ? .55 + .3 * ii + .15 * ui : 0)
      }
      showArc(ii, ui) {
        var Ui, ei;
        if (!this.arcLayer) return;
        let Ri = this.arcs.find((ui => vi(ui.direction, ii) < .6));
        if (!Ri) {
          const ui = document.createElement("div");
          ui.className = "DamageFeedbackArc", ui.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(ui), Ri = {
            element: ui,
            direction: ii,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Ri)
        }
        Ri.direction = ii, this.drawArcAngle(Ri);
        const Wi = Ri.fade ? Number(getComputedStyle(Ri.element).opacity) : 0;
        null === (Ui = Ri.fade) || void 0 === Ui || Ui.cancel(), null === (ei = Ri.pop) || void 0 === ei || ei.cancel(), Ri.element.style.opacity = "1";
        const mi = Ri.element.animate([{
          opacity: Wi
        }, {
          opacity: 1
        }], 144);
        Ri.fade = mi, Ri.pop = Ri.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * ui
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const li = Ri;
        mi.onfinish = () => {
          if (li.fade !== mi) return;
          const ii = li.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ii.startTime = mi.startTime, li.fade = ii, ii.onfinish = () => {
            li.fade === ii && (li.element.remove(), Pi(this.arcs, li))
          }
        }
      }
      drawArcAngle(ii) {
        const ui = ii.direction - this.cameraHeading;
        (null === ii.drawnAngle || Math.abs(ui - ii.drawnAngle) > .005) && (ii.drawnAngle = ui, ii.element.style.rotate = `${ui}rad`)
      }
      flashEdge(ii, ui) {
        var Ui, ei, Ri;
        if (!this.root) return;
        let Wi = this.flashes.find((ui => null === ui.angle || null === ii ? ui.angle === ii : vi(ui.angle, ii) < .5));
        if (!Wi) {
          const ui = document.createElement("div");
          ui.className = "DamageFeedbackFlash";
          const Ui = ui.appendChild(document.createElement("div"));
          Ui.className = "DamageFeedbackFlashGlow", this.root.insertBefore(ui, this.arcLayer), Wi = {
            element: ui,
            glow: Ui,
            angle: ii,
            level: 0,
            animation: null
          }, this.flashes.push(Wi)
        }
        const mi = null === (Ui = Wi.animation) || void 0 === Ui || null === (ei = Ui.effect) || void 0 === ei ? void 0 : ei.getComputedTiming().progress,
          li = null === mi || void 0 === mi ? 0 : Wi.level * (1 - mi);
        Wi.level = Math.min(1, Math.max(ui, li + .6 * ui)), Wi.angle = ii;
        const {
          x: Gi,
          y: Ii,
          rx: Si,
          ry: Di
        } = function(ii, ui) {
          const Ui = window.innerWidth,
            ei = window.innerHeight;
          if (null === ii) return {
            x: Ui / 2,
            y: ei / 2,
            rx: 0,
            ry: 0
          };
          const Ri = Math.sin(ii),
            Wi = -Math.cos(ii),
            mi = Ui / 2 / Math.max(1e-6, Math.abs(Ri)),
            li = ei / 2 / Math.max(1e-6, Math.abs(Wi)),
            Gi = Math.min(mi, li),
            Ii = Math.round(Ui / 2 + Ri * Gi),
            vi = Math.round(ei / 2 + Wi * Gi),
            Si = ei / 100 * (.85 + .25 * ui),
            Pi = mi <= li,
            Di = Math.round((Pi ? 30 : 74) * Si),
            Zi = Math.round((Pi ? 58 : 26) * Si);
          return {
            x: Ii,
            y: vi,
            rx: Di,
            ry: Zi
          }
        }(ii, Wi.level), {
          style: Zi
        } = Wi.glow;
        Wi.glow.classList.toggle("Everywhere", null === ii), Zi.setProperty("--glowX", `${Gi}px`), Zi.setProperty("--glowY", `${Ii}px`), Zi.setProperty("--glowRx", `${Si}px`), Zi.setProperty("--glowRy", `${Di}px`), Wi.element.style.transformOrigin = `${Gi}px ${Ii}px`, null === (Ri = Wi.animation) || void 0 === Ri || Ri.cancel();
        const Xi = Wi.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Wi.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Wi.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Wi.level
        });
        Wi.animation = Xi;
        const Qi = Wi;
        Xi.onfinish = () => {
          Qi.animation === Xi && (Qi.element.remove(), Pi(this.flashes, Qi))
        }
      }
      clearHits() {
        for (const ei of this.arcs) {
          var ii, ui;
          null === (ii = ei.fade) || void 0 === ii || ii.cancel(), ei.fade = null, null === (ui = ei.pop) || void 0 === ui || ui.cancel(), ei.element.remove()
        }
        this.arcs.length = 0;
        for (const ei of this.flashes) {
          var Ui;
          null === (Ui = ei.animation) || void 0 === Ui || Ui.cancel(), ei.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function vi(ii, ui) {
      return Math.abs(Math.atan2(Math.sin(ii - ui), Math.cos(ii - ui)))
    }

    function Si(ii) {
      return Math.max(0, Math.min(1, ii))
    }

    function Pi(ii, ui) {
      const Ui = ii.indexOf(ui); - 1 !== Ui && ii.splice(Ui, 1)
    }
  },
  9769: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri
    });
    const ei = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Ri(ii) {
      return null === ei ? Array.from(ii) : Array.from(ei.segment(ii), (ii => {
        let {
          segment: ui
        } = ii;
        return ui
      }))
    }
  },
  65478: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      c: () => Wi
    });
    const ei = new WeakMap;

    function Ri(ii) {
      let ui = ei.get(ii);
      return ui || (ui = {
        hidden: ii.hidden,
        x: NaN,
        y: NaN
      }, ei.set(ii, ui)), ui
    }

    function Wi(ii, ui) {
      const Ui = Ri(ii);
      Ui.hidden !== ui && (Ui.hidden = ui, ii.hidden = ui)
    }

    function mi(ii, ui, Ui) {
      const ei = Ri(ii);
      ei.x === ui && ei.y === Ui || (ei.x = ui, ei.y = Ui, ii.style.translate = `${ui}vw ${Ui}vh`)
    }
  },
  10161: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = {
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
for (const ii in modules) Object.freeze(modules[ii]);