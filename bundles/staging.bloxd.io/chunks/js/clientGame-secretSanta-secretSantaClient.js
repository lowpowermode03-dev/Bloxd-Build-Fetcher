export const id = 30;
export const ids = [30];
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
  42267: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ji,
      e: () => gi,
      g: () => ri,
      i: () => Ti,
      k: () => qi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(5275),
      li = Ui(476),
      Gi = Ui(4538),
      Ii = Ui(6760),
      vi = Ui(31),
      Si = Ui(2633),
      Pi = Ui(45),
      Di = Ui(2659),
      Zi = Ui(22),
      Xi = Ui(2586),
      Qi = Ui(1859),
      zi = Ui(13343),
      Yi = Ui(2603),
      di = Ui(1470),
      si = Ui(42273),
      Oi = Ui(1366);
    const ti = 7e3;

    function Ti() {
      const {
        loadingOverlayVisible: ii,
        menuStack: ui
      } = (0, Zi.j)(["loadingOverlayVisible", "menuStack"]), Ui = (0, Ii.h)();
      return ii || ui.length > 0 || Ui
    }

    function qi(ii, ui, Ui) {
      const Ri = (0, ei.useRef)(Ui);
      Ri.current = Ui;
      const Wi = (0, ei.useRef)({
        card: ii,
        ms: 0
      });
      (0, ei.useEffect)((() => {
        if (ui || null === ii) return;
        Wi.current.card !== ii && (Wi.current = {
          card: ii,
          ms: 0
        });
        const Ui = Wi.current,
          ei = performance.now(),
          mi = setTimeout((() => {
            Ri.current()
          }), ti - Ui.ms);
        return () => {
          clearTimeout(mi), Ui.ms += performance.now() - ei
        }
      }), [ui, ii])
    }
    const gi = (0, ei.memo)((function() {
      const {
        isTouchScreen: ii
      } = (0, Zi.j)(["isTouchScreen"]), ui = (0, Qi.v)();
      (0, mi.c)();
      const Ui = (0, Gi.o)("showBasicMovementControls"),
        [Ri, Ii] = (0, ei.useState)("movement"),
        Si = "movement" === Ri,
        Di = ui && !1 !== Ui;
      (0, ei.useEffect)((() => {
        "padActions" !== Ri || Di || Ii("done")
      }), [Ri, Di]);
      const Xi = Ti();
      qi("done" === Ri ? null : Ri, Xi, (() => {
        Ii("movement" === Ri && (0, Qi.l)() ? "padActions" : "done")
      }));
      const zi = Pi.i.getItem(li.sc) > 2,
        Yi = (!ii || ui) && Si && !1 !== Ui,
        di = "padActions" === Ri && Di,
        ti = (0, ei.useRef)(null);
      (0, si.d)(!zi && !Xi && Yi, ti), (0, si.d)(!zi && !Xi && di);
      const gi = !zi && Yi;
      return (0, ei.useEffect)((() => {
        gi && !Xi && vi.h.dS("controlsTutorialShown", "movement")
      }), [gi, Xi]), zi ? (0, Oi.jsx)(ni, {
        showingMovementControls: !1
      }) : (0, Oi.jsxs)(Oi.Fragment, {
        children: [Yi ? (0, Oi.jsxs)("div", {
          ref: ti,
          className: Wi()("ControlsTutorialDiv", {
            Covered: Xi
          }),
          children: [(0, Oi.jsx)(ri, {}), (0, Oi.jsx)(ji, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Oi.jsx)(ji, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, di && (0, Oi.jsx)(ki, {
          covered: Xi
        }), (0, Oi.jsx)(ni, {
          showingMovementControls: "done" !== Ri
        })]
      })
    }));

    function ri() {
      const ii = (0, Qi.v)();
      return (0, Oi.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Oi.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ii && (0, Oi.jsx)(Xi.c, {
          noaAction: "forward"
        }), !ii && (0, Oi.jsxs)(Oi.Fragment, {
          children: [(0, Oi.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Oi.jsx)(Xi.c, {
              noaAction: "forward"
            })
          }), (0, Oi.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Oi.jsx)(Xi.c, {
              noaAction: "left"
            }), (0, Oi.jsx)(Xi.c, {
              noaAction: "backward"
            }), (0, Oi.jsx)(Xi.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function ki(ii) {
      let {
        covered: ui
      } = ii;
      const {
        t: Ui
      } = (0, di.H)(), ei = (0, Gi.o)("useInventory");
      return (0, Oi.jsxs)("div", {
        className: Wi()("ControlsTutorialDiv", {
          Covered: ui
        }),
        children: [(0, Oi.jsx)(ji, {
          header: Ui("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Oi.jsx)(ji, {
          header: Ui("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== ei && (0, Oi.jsx)(ji, {
          header: Ui("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Oi.jsx)(ji, {
          header: Ui("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function ji(ii) {
      let {
        header: ui,
        noaAction: Ui
      } = ii;
      return (0, Oi.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Oi.jsx)("div", {
          className: "KeyHeader",
          children: ui
        }), (0, Oi.jsx)(Xi.c, {
          noaAction: Ui
        })]
      })
    }

    function ni(ii) {
      let {
        showingMovementControls: ui
      } = ii;
      const {
        isTouchScreen: Ui
      } = (0, Zi.j)(["isTouchScreen"]), Ri = (0, Qi.v)(), Wi = (0, Yi.d)("OpenShop"), [mi, li] = (0, ei.useState)(!1), Ii = `SeenShopControls|${(0,Di.i)("connectedGame",(ii=>ii.gameNameWithVariation))}`, Xi = () => (!(0, Qi.l)() || null !== (0, zi.d)("OpenShop")) && !Pi.i.getItem(Ii) && Si.e.get("shopInfo") && !ui, di = () => (li(!0), Pi.i.setItem(Ii, !0), (0, Qi.l)() || vi.h.dS("showShopTouchTutorial"), setTimeout((() => {
        li(!1)
      }), 7e3));
      (0, ei.useEffect)((() => {
        let ii;
        const ui = vi.h.subscribe("showShopTutorial", (() => {
          Xi() && (ii = di())
        }));
        return () => {
          clearTimeout(ii), vi.h.unsubscribe(ui)
        }
      }), [ui]);
      const si = (0, ei.useRef)();
      return (0, Gi.k)("currencyAmounts", (ii => {
        if (Xi()) {
          let Ui = !1;
          const ei = Si.e.get("shopInfo");
          for (const Ri in ei) {
            for (const Wi in ei[Ri].items) {
              var ui;
              const mi = ei[Ri].items[Wi];
              if (void 0 !== mi.currency && ii[mi.currency] && mi.cost <= ii[mi.currency].amount && (null === (ui = mi.hidden) || void 0 === ui || !ui)) {
                Ui = !0;
                break
              }
            }
            if (Ui) break
          }
          Ui && (si.current = di())
        }
      })), (0, ei.useEffect)((() => () => {
        clearTimeout(si.current)
      }), [ui]), !mi || Ri && !Wi ? null : (0, Oi.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Ui && !Ri ? null : (0, Oi.jsx)(ji, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42336: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Xi,
      i: () => Zi,
      j: () => di,
      l: () => zi,
      o: () => Yi,
      s: () => Qi,
      w: () => Di
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(42334),
      li = Ui(31),
      Gi = Ui(4506),
      Ii = Ui(1562),
      vi = Ui(6713),
      Si = Ui(42341),
      Pi = Ui(1366);

    function Di(ii, ui) {
      const Ui = (0, ei.useRef)(null);
      return (0, ei.useLayoutEffect)((() => (mi.j.set(ii, Ui.current, ui), () => {
        mi.j.set(ii, null)
      })), [ii, ui]), Ui
    }
    const Zi = {
        Crouch: "C",
        Jump: "J",
        Use: "U",
        Primary: "P",
        Attack: "A",
        Game: "G",
        Context: "X",
        Zoom: "Z",
        Drop: "D"
      },
      Xi = (0, ei.forwardRef)((function(ii, ui) {
        let {
          slot: Ui,
          canvasZone: Ri = !1,
          lit: mi = !1,
          label: Gi,
          className: Ii,
          children: Si,
          ...Di
        } = ii;
        return (0, ei.useEffect)((() => (li.h.dS(vi.d), vi.p)), []), (0, Pi.jsx)("div", {
          ref: ui,
          className: Wi()("TouchKeyHit", `TouchSlot${Ui}`, Ii, {
            CanvasZone: Ri
          }),
          ...Di,
          children: (0, Pi.jsxs)("div", {
            className: Wi()("TouchKey", {
              Lit: mi,
              Labelled: void 0 !== Gi
            }),
            children: [Si, void 0 !== Gi && (0, Pi.jsx)("span", {
              className: "TouchKeyLabel",
              children: Gi
            })]
          })
        })
      }));

    function Qi(ii, ui) {
      (0, ei.useEffect)((() => () => {
        ui.current && (ui.current = !1, (0, Gi.t)(ii, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function zi(ii) {
      const ui = ui => Ui => {
        (0, Ii.g)(Ui.currentTarget, ui), ii(ui, Ui.nativeEvent)
      };
      return {
        onPointerDown: ui(!0),
        onPointerUp: ui(!1),
        onPointerCancel: ui(!1)
      }
    }

    function Yi(ii, ui) {
      const Ui = (0, ei.useRef)(!1);
      Qi(ii, Ui);
      const Ri = (0, ei.useRef)(null),
        Wi = (ui, ei) => {
          ui && Ui.current && (0, Gi.t)(ii, !1, ei), Ui.current = ui, (0, Gi.t)(ii, ui, ei)
        },
        mi = () => {
          Ui.current && (Ri.current && (0, Ii.g)(Ri.current, !1), Wi(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, ei.useEffect)((() => {
        ui || mi()
      }), [ui]);
      const li = (0, Si.c)(mi, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Ri,
        handlers: {
          ...li,
          ...zi(Wi)
        }
      }
    }

    function di(ii, ui) {
      return ii.filter((ii => null !== ii)).slice(0, ui.length).map(((ii, Ui) => {
        const Ri = ui[Ui];
        return (0, Pi.jsx)(ei.Fragment, {
          children: ii.render(Ri)
        }, `${ii.id}:${Ri}`)
      }))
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
  42273: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi,
      d: () => li,
      h: () => Ii
    });
    var ei = Ui(80);
    const Ri = new Set,
      Wi = new Set;

    function mi() {
      for (const ii of Wi) ii()
    }

    function li(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, ei.useEffect)((() => ii ? function() {
        const ii = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Ri.add(ii), mi(), () => {
          Ri.delete(ii) && mi()
        }
      }(ui) : void 0), [ii, ui]), (0, ei.useEffect)((() => {
        ii && mi()
      }), [ii, Ui])
    }

    function Gi() {
      const ii = [];
      for (const {
          element: Ui
        }
        of Ri) {
        var ui;
        if (null === Ui) return {
          anywhere: !0,
          boxes: []
        };
        const ei = null === (ui = Ui.current) || void 0 === ui ? void 0 : ui.getBoundingClientRect();
        ei && ei.width > 0 && ii.push(ei)
      }
      return {
        anywhere: !1,
        boxes: ii
      }
    }

    function Ii(ii) {
      return Wi.add(ii), () => {
        Wi.delete(ii)
      }
    }
  },
  42341: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi
    });
    var ei = Ui(80);
    const Ri = new Set;

    function Wi(ii) {
      const ui = new Set(Array.from(ii.touches, (ii => ii.identifier)));
      for (const Ui of Ri) {
        for (const ii of Ui.ids) ui.has(ii) || Ui.ids.delete(ii);
        if (0 === Ui.ids.size) {
          Ri.delete(Ui);
          Ui.pressesOnPointerDown && "touchstart" === ii.type && Array.from(ii.changedTouches).some((ii => ii.target instanceof Node && Ui.element.contains(ii.target))) || Ui.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const li of ["touchstart", "touchmove"]) window.addEventListener(li, Wi, {
        capture: !0,
        passive: !0
      });

    function mi(ii) {
      let {
        pressesOnPointerDown: ui = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ui = (0, ei.useRef)(ii);
      Ui.current = ii;
      const Wi = (0, ei.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: ui,
        release: () => {
          Ui.current()
        }
      });
      (0, ei.useEffect)((() => {
        const ii = Wi.current;
        return () => {
          Ri.delete(ii), ii.ids.clear()
        }
      }), []);
      const mi = ii => {
        const ui = Wi.current;
        for (const Ui of Array.from(ii.changedTouches)) ui.ids.delete(Ui.identifier);
        0 === ui.ids.size && Ri.delete(ui)
      };
      return {
        onTouchStart: ii => {
          const ui = Wi.current;
          ui.element = ii.currentTarget;
          for (const Ui of Array.from(ii.changedTouches)) Ui.target instanceof Node && ii.currentTarget.contains(Ui.target) && ui.ids.add(Ui.identifier);
          ui.ids.size > 0 && Ri.add(ui)
        },
        onTouchEnd: mi,
        onTouchCancel: mi
      }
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
  13343: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      f: () => Gi,
      g: () => li
    });
    Ui(31);
    var ei = Ui(2612),
      Ri = Ui(1881),
      Wi = Ui(1859);
    const mi = ii => {
        var ui, Ui;
        return (0, Wi.l)() && null !== (ui = null === (Ui = (0, Ri.c)()) || void 0 === Ui ? void 0 : Ui.getGlyphForNoaAction(ii)) && void 0 !== ui ? ui : null
      },
      li = "controllerGlyph:",
      Gi = ii => ii.startsWith(li);
    Wi.d, ei.f, ei.c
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
  65953: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => LU
    });
    const ei = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Ri = Ui(80),
      Wi = Ui(4573),
      mi = Ui(1320),
      li = Ui.n(mi),
      Gi = Ui(22),
      Ii = Ui(1859),
      vi = Ui(45),
      Si = Ui(1470),
      Pi = Ui(42267),
      Di = Ui(1928),
      Zi = Ui(31);
    var Xi = Ui(65962),
      Qi = Ui(65967);
    const zi = 2 * Math.PI * 17;

    function Yi(ii, ui, Ui) {
      const {
        santaMarketMinX: ei,
        santaMarketMinZ: Ri,
        santaMarketSize: Wi
      } = ii;
      return (0, Qi.c)(ui, Ui, {
        mapMinX: ei,
        mapMaxX: ei + Wi,
        mapMinZ: Ri,
        mapMaxZ: Ri + Wi
      })
    }

    function di(ii) {
      const ui = 100 / 3;
      return [ii % 3 * ui, Math.floor(ii / 3) * ui]
    }

    function si(ii, ui, Ui) {
      return function(ii, ui, Ui, ei, Ri) {
        const Wi = Ui / 3,
          mi = ii => Math.min(2, Math.max(0, Math.floor(ii / Wi)));
        return 3 * mi(Ri - ui) + 2 - mi(ei - ii)
      }(ii.santaMarketMinX, ii.santaMarketMinZ, ii.santaMarketSize, ui, Ui)
    }
    const Oi = "secretSantaDistrictEntered",
      ti = "data-here";
    class Ti {
      constructor() {
        this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
      }
      reset() {
        this.here = -1, this.bannerAt = [], this.setBanner(null)
      }
      unbind() {
        this.drawnHere = -1, this.drawnCell = null
      }
      getBanner() {
        return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
      }
      update(ii, ui, Ui, ei, Ri) {
        const Wi = performance.now(),
          mi = 100 / ii.santaMarketSize,
          li = 4 + .008 * Math.min(1e3, Wi - this.lastAt),
          Gi = Math.hypot(ui - this.lastLeft, Ui - this.lastTop) > li * mi;
        this.lastLeft = ui, this.lastTop = Ui, this.lastAt = Wi;
        const Ii = Gi ? -1 : this.here,
          vi = function(ii, ui, Ui, ei, Ri) {
            if (ii >= 0) {
              const ui = 100 / 3,
                [Wi, mi] = di(ii);
              if (Ui >= Wi - Ri && Ui <= Wi + ui + Ri && ei >= mi - Ri && ei <= mi + ui + Ri) return ii
            }
            return ui
          }(Ii, ei, ui, Ui, 1.5 * mi);
        if (vi !== this.here) {
          var Si, Pi, Di;
          this.here = vi;
          const ui = ii.santaMarketDistricts[vi];
          Ii >= 0 && Wi - (null !== (Si = this.bannerAt[vi]) && void 0 !== Si ? Si : -1 / 0) >= 8e3 ? (this.bannerAt[vi] = Wi, this.bannerSeq++, this.setBanner({
            key: ui,
            seq: this.bannerSeq,
            at: Wi
          })) : (null !== (Pi = null === (Di = this.getBanner()) || void 0 === Di ? void 0 : Di.key) && void 0 !== Pi ? Pi : ui) !== ui && this.setBanner(null)
        }
        var Zi, Xi;
        this.here !== this.drawnHere && (null === (Zi = this.drawnCell) || void 0 === Zi || Zi.removeAttribute(ti), this.drawnCell = Ri.querySelector(`[data-district="${this.here}"]`), null === (Xi = this.drawnCell) || void 0 === Xi || Xi.setAttribute(ti, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(ii) {
        null === ii && null === this.banner || (this.banner = ii, Zi.h.dS(Oi, ii))
      }
    }

    function qi(ii, ui) {
      if (!ii || "none" === ii.santaHintState || null === ii.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === ii.santaHintState) return {
        kind: "lost"
      };
      var Ui;
      if (null !== ii.santaHintScarf) return {
        kind: "look",
        scarf: ii.santaHintScarf,
        hat: null !== (Ui = ii.santaHintHat) && void 0 !== Ui ? Ui : null
      };
      const ei = null === ui || void 0 === ui ? void 0 : ui.santaMarketDistricts[ii.santaHintDistrict];
      return ei ? {
        kind: "district",
        district: ei
      } : {
        kind: "hunting"
      }
    }
    const gi = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift",
        naughty: "ban"
      },
      ri = ["blend", "clues", "bells", "tree", "coal"],
      ki = "secretSantaGiftedTipNext";
    const ji = "secretSantaTipChanged";
    class ni {
      constructor() {
        this.shown = null, this.count = 0, this.xW = null, this.hideTimer = null
      }
      oS(ii) {
        this.clearTimers(), this.xW = setTimeout((() => {
          var ui;
          this.xW = null;
          const {
            tip: Ui,
            next: ei
          } = function(ii, ui) {
            if ("caught" === ii || "coaled" === ii) return {
              tip: ii,
              next: ui
            };
            const Ui = ui % ri.length;
            return {
              tip: ri[Ui],
              next: Ui + 1
            }
          }(ii, null !== (ui = vi.i.getItem(ki)) && void 0 !== ui ? ui : 0);
          "gifted" === ii && vi.i.setItem(ki, ei), this.showNow({
            tip: Ui,
            id: ++this.count
          })
        }), 700)
      }
      show(ii) {
        this.clearTimers(), this.showNow({
          tip: ii,
          id: ++this.count
        })
      }
      showNaughty(ii, ui) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: qi(ii, ui)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(ii) {
        this.set(ii), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(ii) {
        ii !== this.shown && (this.shown = ii, Zi.h.dS(ji, ii))
      }
      clearTimers() {
        this.xW && (clearTimeout(this.xW), this.xW = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Vi {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = ii, this.minSpanMs = ui, this.element = null, this.animation = null
      }
      bind(ii, ui, Ui) {
        this.element = ii, this.run(ui, Ui)
      }
      run(ii) {
        var ui;
        let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (ui = this.animation) || void 0 === ui || ui.cancel(), this.animation = null, !this.element || null === ii) return;
        const ei = Math.max(1, Ui, this.minSpanMs),
          Ri = ei - Ui,
          Wi = ii => Math.max(0, Math.min(1, ii / ei));
        this.animation = this.element.animate([this.at(Wi(Math.max(0, ii) + Ri)), this.at(Wi(Ri))], {
          duration: Math.max(1, ii),
          fill: "forwards"
        })
      }
    }

    function Hi() {
      return new Vi((ii => ({
        opacity: .5 + .5 * ii
      })), 5e3)
    }
    class Ei {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(ii, ui, Ui) {
        var ei, Ri;
        this.forgetOldRoundTrips(ii);
        const Wi = ii - this.lastPressAt;
        if (this.lastPressAt = ii, Wi < this.quietMs() || this.awaitingTimedOut(ii) || "idle" !== this.state || Ui || ii < this.cooldownUntil || null === ui) return 0;
        const mi = Math.max(0, ui.awaySpeed) * ((null !== (ei = this.averageRoundTrip) && void 0 !== ei ? ei : 300) / 1e3);
        return ui.distance + mi > 5 ? 0 : (this.state = "predicted", this.predictedAt = ii, 500 + (null !== (Ri = this.averageRoundTrip) && void 0 !== Ri ? Ri : 0))
      }
      oS(ii, ui, Ui) {
        const ei = ui > 0 || !Ui,
          Ri = "predicted" === this.state;
        return Ui && (this.cooldownUntil = ii + 1e3), ei && Ri ? this.learnRoundTrip(ii, ii - this.predictedAt) : ei && this.awaitingTimedOut(ii) && (this.timedOutPressAt = null), ui > 0 ? (this.state = "confirmed", Ri ? null : {
          kind: "start",
          ms: ui
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: Ui
        })
      }
      expired(ii) {
        var ui;
        return !("predicted" !== this.state || ii - this.predictedAt < 1200 + (null !== (ui = this.averageRoundTrip) && void 0 !== ui ? ui : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ii, ii - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var ii;
        const ui = this.recentRoundTrips.reduce(((ii, ui) => {
          let {
            ms: Ui
          } = ui;
          return Math.max(ii, Ui)
        }), null !== (ii = this.averageRoundTrip) && void 0 !== ii ? ii : 0);
        return Math.max(300, ui > 0 ? 1.5 * ui + 300 : 1e3)
      }
      awaitingTimedOut(ii) {
        return null !== this.timedOutPressAt && ii - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(ii) {
        for (; this.recentRoundTrips.length > 0 && ii - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(ii, ui) {
        const Ui = Math.min(2e3, Math.max(0, ui));
        this.averageRoundTrip = null === this.averageRoundTrip ? Ui : this.averageRoundTrip + .3 * (Ui - this.averageRoundTrip), this.recentRoundTrips.push({
          at: ii,
          ms: Ui
        })
      }
    }
    const fi = "secretSantaHudChanged",
      Ni = "SecretSantaHudShown",
      yi = "SecretSantaMatchOrFinish",
      Ki = "SecretSantaNaughtyLock",
      ci = ["Wrapping", "Naughty", "Cancelled"],
      oi = {
        shown: !1,
        market: null,
        hint: null,
        status: null,
        endsAt: 0,
        naughtyEndsAt: 0,
        treeLitAt: 0,
        nextHintAt: 0,
        pulse: 0,
        bells: 0,
        rush: !1,
        rushBannerAt: 0
      };
    class Fi {
      constructor(ii) {
        this.onWrapStart = ii, this.view = oi, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Vi((ii => ({
          strokeDashoffset: 1 - ii
        }))), this.targetGlow = Hi(), this.circleFade = Hi(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Ei, this.district = new Ti, this.tips = new ni, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = ii => {
          this.map = ii, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = ii => {
          this.arrow = ii, this.drawnArrow = ""
        }, this.bindCountdown = ii => {
          this.countdown.bind(ii, this.hintMsLeft())
        }, this.bindTargetGlow = ii => {
          this.targetGlow.bind(ii, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = ii => {
          this.circleFade.bind(ii, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = ii => {
          var ui;
          this.stopRing(), this.ring = ii, this.ringFill = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.querySelector(".SecretSantaRingFill")) && void 0 !== ui ? ui : null;
          const Ui = this.view.naughtyEndsAt - performance.now();
          ii && Ui > 0 && this.runRing("Naughty", Ui)
        }, this.bindFlash = ii => {
          var ui;
          null === (ui = this.flashAnimation) || void 0 === ui || ui.cancel(), this.flashAnimation = null, this.flash = ii
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(ii) {
        this.district.reset(), this.tips.clear(), this.dS({
          ...this.view,
          market: ii,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(ii) {
        ii !== this.view.bells && this.dS({
          ...this.view,
          bells: ii
        })
      }
      receiveHint(ii) {
        const ui = this.view.hint,
          Ui = xi(this.view.nextHintAt, performance.now() + ii.santaHintNextInMs, 1e3),
          ei = Ui > this.view.nextHintAt,
          Ri = !ui || ui.santaHintContract !== ii.santaHintContract || ui.santaHintDistrict !== ii.santaHintDistrict || ui.santaHintCircleX !== ii.santaHintCircleX || ui.santaHintCircleZ !== ii.santaHintCircleZ,
          Wi = "hunting" === ii.santaHintState && (ei || Ri) ? this.view.pulse + 1 : this.view.pulse;
        Wi !== this.view.pulse && (this.targetFreshAt = performance.now()), this.dS({
          ...this.view,
          hint: ii,
          nextHintAt: Ui,
          pulse: Wi
        }), this.restartCountdown()
      }
      receiveStatus(ii) {
        var ui, Ui;
        const ei = performance.now(),
          Ri = xi(this.view.endsAt, ei + ii.santaStatusMsLeft),
          Wi = ii.santaStatusNaughtyMs > 0 ? xi(this.view.naughtyEndsAt, ei + ii.santaStatusNaughtyMs) : 0,
          mi = 0 !== Wi && 0 === this.view.naughtyEndsAt,
          li = null !== (ui = ii.santaStatusTreeLitInMs) && void 0 !== ui ? ui : null,
          Gi = null === li ? 0 : xi(this.view.treeLitAt, ei + li),
          Ii = !0 === ii.santaStatusRush,
          vi = Ii && 0 === this.view.rushBannerAt ? ei : this.view.rushBannerAt;
        this.dS({
          ...this.view,
          status: ii,
          endsAt: Ri,
          naughtyEndsAt: Wi,
          treeLitAt: Gi,
          rush: Ii,
          rushBannerAt: vi,
          shown: ii.santaStatusMsLeft > 0
        }), this.scheduleEnd(Ri - ei), mi ? (this.runRing("Naughty", ii.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === Wi && null !== (Ui = this.ring) && void 0 !== Ui && Ui.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(ii, ui) {
        if (!this.view.shown) return;
        const Ui = this.wrap.press(ii, ui, this.view.naughtyEndsAt > ii);
        Ui > 0 && this.startWrapRing(Math.max(1, Ui - (performance.now() - ii)))
      }
      receiveWrap(ii, ui) {
        const Ui = this.wrap.oS(performance.now(), ii, ui);
        "start" === (null === Ui || void 0 === Ui ? void 0 : Ui.kind) ? this.startWrapRing(Ui.ms): "end" === (null === Ui || void 0 === Ui ? void 0 : Ui.kind) && this.endWrapRing(Ui.done)
      }
      snowBlink() {
        var ii, ui, Ui;
        null === (ii = this.flashAnimation) || void 0 === ii || ii.cancel();
        this.flashAnimation = null !== (ui = null === (Ui = this.flash) || void 0 === Ui ? void 0 : Ui.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== ui ? ui : null
      }
      frame(ii, ui) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Ui,
          hint: ei
        } = this.view;
        if (!this.view.shown || !Ui || !ui || !this.arrow || !this.map) return;
        const [Ri, Wi] = Yi(Ui, ui[0], ui[2]), mi = Math.min(100, Math.max(0, Ri)), li = Math.min(100, Math.max(0, Wi)), Gi = Math.min(95, Math.max(5, mi)), Ii = Math.min(95, Math.max(5, li)), vi = Math.round(180 * function(ii) {
          return ii - Xi.f
        }(ii) / Math.PI), Si = `${Gi.toFixed(1)}% ${Ii.toFixed(1)}% ${vi}`;
        Si !== this.drawnArrow && (this.drawnArrow = Si, this.arrow.style.left = `${Gi.toFixed(1)}%`, this.arrow.style.top = `${Ii.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${vi}deg)`), this.district.update(Ui, mi, li, si(Ui, ui[0], ui[2]), this.map);
        const Pi = "hunting" === (null === ei || void 0 === ei ? void 0 : ei.santaHintState) ? ei : null,
          Di = null !== Pi && function(ii, ui) {
            let [Ui, , ei] = ui;
            const {
              santaHintCircleX: Ri,
              santaHintCircleZ: Wi,
              santaHintCircleR: mi
            } = ii;
            return null !== Ri && null !== Wi && mi > 0 && Math.hypot(Ui - Ri, ei - Wi) <= mi
          }(Pi, ui);
        Di !== this.drawnInCircle && (this.drawnInCircle = Di, this.map.toggleAttribute("data-in-circle", Di))
      }
      dispose() {
        var ii;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(yi), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (ii = this.flashAnimation) || void 0 === ii || ii.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(Ni, Ki), this.view = oi
      }
      dS(ii) {
        this.view = ii, document.body.classList.toggle(Ni, ii.shown), document.body.classList.toggle(Ki, ii.shown && 0 !== ii.naughtyEndsAt), ii.shown && (this.clearFinishEnd(), document.body.classList.add(yi)), Zi.h.dS(fi, ii, !0)
      }
      scheduleEnd(ii) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.dS({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(yi)
          }), 13e3)
        }), ii)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var ii;
        return "hunting" === (null === (ii = this.view.hint) || void 0 === ii ? void 0 : ii.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const ii = this.hintMsLeft();
        this.countdown.run(ii), this.targetGlow.run(ii, this.targetFadeMs()), this.circleFade.run(ii, this.targetFadeMs())
      }
      runRing(ii, ui) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(ii);
        const [Ui, ei] = "Wrapping" === ii ? [zi, 0] : [0, zi], Ri = [{
          strokeDashoffset: Ui
        }, {
          strokeDashoffset: ei
        }], Wi = this.ringFill.animate(Ri, {
          duration: ui,
          fill: "forwards"
        });
        this.ringAnimation = Wi, "Naughty" === ii && (Wi.onfinish = () => {
          this.ringAnimation === Wi && this.stopRing()
        })
      }
      startWrapRing(ii) {
        this.runRing("Wrapping", ii), this.onWrapStart()
      }
      endWrapRing(ii) {
        const ui = this.ring;
        if (null === ui || void 0 === ui || !ui.classList.contains("Wrapping")) return;
        var Ui, ei;
        ii ? null === (Ui = this.ringAnimation) || void 0 === Ui || Ui.finish() : null === (ei = this.ringAnimation) || void 0 === ei || ei.pause();
        ui.classList.toggle("Cancelled", !ii);
        const Ri = ui.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: ii ? 1.6 : .8
        }], {
          duration: ii ? 350 : 300,
          easing: ii ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = Ri, Ri.onfinish = () => {
          this.ringEndAnimation === Ri && this.stopRing()
        }
      }
      stopRing() {
        var ii, ui, Ui;
        null === (ii = this.ringAnimation) || void 0 === ii || ii.cancel(), null === (ui = this.ringEndAnimation) || void 0 === ui || ui.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Ui = this.ring) || void 0 === Ui || Ui.classList.remove(...ci)
      }
    }

    function xi(ii, ui) {
      return 0 === ii || ui - ii > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? ui : Math.min(ii, ui)
    }
    var ai = Ui(1366);
    const Ai = "secretSantaControlsShown",
      Mi = (0, Ri.memo)((function(ii) {
        let {
          controller: ui
        } = ii;
        const {
          isTouchScreen: Ui
        } = (0, Gi.j)(["isTouchScreen"]), ei = (0, Ii.v)(), {
          t: Wi
        } = (0, Si.H)(), mi = (0, Di.i)(fi, ui.getView()).shown, Zi = (0, Pi.i)(), [Xi] = (0, Ri.useState)((() => {
          var ii;
          return null !== (ii = vi.i.getItem(Ai)) && void 0 !== ii ? ii : 0
        })), [Qi, zi] = (0, Ri.useState)(Xi >= 2), [Yi, di] = (0, Ri.useState)(!1), si = (0, Ri.useRef)(!1), Oi = Ui && !ei, ti = !Qi && Yi && mi && !Oi;
        return (0, Ri.useEffect)((() => {
          if (!mi || Yi || Qi) return;
          const ii = setTimeout((() => {
            di(!0)
          }), 16500);
          return () => {
            clearTimeout(ii)
          }
        }), [mi, Yi, Qi]), (0, Ri.useEffect)((() => {
          !ti || Zi || si.current || (si.current = !0, vi.i.setItem(Ai, Xi + 1))
        }), [ti, Zi, Xi]), (0, Ri.useEffect)((() => {
          !Qi && Yi && mi && Oi && (ui.tips.show("give"), vi.i.setItem(Ai, Xi + 1), zi(!0))
        }), [Qi, Yi, mi, Oi, ui, Xi]), (0, Pi.k)(ti ? "secretSanta" : null, Zi, (() => {
          zi(!0)
        })), ti ? (0, ai.jsxs)("div", {
          className: li()("ControlsTutorialDiv", {
            Covered: Zi
          }),
          children: [(0, ai.jsx)(Pi.g, {}), (0, ai.jsx)(Pi.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, ai.jsx)(Pi.d, {
            header: Wi("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), ei && (0, ai.jsx)(Pi.d, {
            header: Wi("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var bi = Ui(96),
      Ji = Ui(1845),
      wi = Ui(42336),
      Bi = Ui(6713);

    function Li() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Ci = (0, Ri.memo)((function(ii) {
      let {
        controller: ui,
        aim: Ui
      } = ii;
      const ei = (0, Di.i)(fi, ui.getView()).shown,
        {
          clientEscMenuOptions: Wi
        } = (0, Gi.j)(["clientEscMenuOptions"]),
        mi = Wi.touchActionButtons ? wi.i.Context : wi.i.Primary,
        [li, Ii] = (0, Ri.useState)(Li);
      return (0, Di.h)(Bi.d, (() => {
        Ii(Li())
      })), ei && null !== li && void 0 !== li && li.isConnected ? (0, bi.createPortal)((0, ai.jsx)(iu, {
        aim: Ui,
        slot: mi
      }, mi), li) : null
    }));

    function iu(ii) {
      let {
        aim: ui,
        slot: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)();
      return (0, ai.jsx)(wi.e, {
        ref: ui.bindKey,
        slot: Ui,
        className: "SecretSantaGiveKey",
        label: ei("secretSantaHud:giveKey"),
        ...(0, wi.l)((ii => {
          ii && ui.press()
        })),
        children: (0, ai.jsx)(Ji.e, {
          name: "gift"
        })
      })
    }
    var uu = Ui(914);

    function Uu(ii, ui, Ui) {
      const ei = Ui[0] - ii[0],
        Ri = Ui[2] - ii[2],
        Wi = Math.hypot(ui[0], ui[2]);
      let mi = ii[1];
      const li = Wi > 0 ? (ei * ui[0] + Ri * ui[2]) / Wi : 0;
      li > 0 && (mi += ui[1] / Wi * li), mi = Math.max(Ui[1], Math.min(Ui[1] + 1.8, mi));
      const Gi = [ei, mi - ii[1], Ri],
        Ii = Math.hypot(Gi[0], Gi[1], Gi[2]),
        vi = Math.hypot(ui[0], ui[1], ui[2]);
      if (0 === Ii || 0 === vi) return 0;
      const Si = (Gi[0] * ui[0] + Gi[1] * ui[1] + Gi[2] * ui[2]) / (Ii * vi);
      return 180 * Math.acos(Math.max(-1, Math.min(1, Si))) / Math.PI
    }
    const eu = [1, .82, .3],
      Ru = uu.e.oD * uu.e.playerEyeToHeightRatio;
    class Wu {
      constructor(ii, ui) {
        this.api = ii, this.give = ui, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = ii => {
          this.key = ii, this.shownCheckedAt = -1 / 0, ii || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(ii, ui, Ui) {
        this.refreshShown();
        const ei = this.shown && ui && !Ui ? this.wD(ii, ui) : null;
        this.setPicked(ei), null !== ei && this.drawRing(ei)
      }
      press() {
        const ii = performance.now();
        null === this.picked || ii - this.lastSentAt < 300 || (this.lastSentAt = ii, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const ii = performance.now();
        if (ii - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = ii;
          const ui = this.key;
          this.setShown(null !== ui && null !== ui.offsetParent && "visible" === getComputedStyle(ui).visibility)
        }
      }
      setShown(ii) {
        ii !== this.shown && (this.shown = ii, document.body.classList.toggle("SecretSantaGiveKeyOn", ii))
      }
      wD(ii, ui) {
        const {
          api: Ui,
          drawn: ei,
          eye: Ri
        } = this;
        return Ri[0] = ui[0], Ri[1] = ui[1] + Ru, Ri[2] = ui[2], this.candidates.length = 0, Ui.forEachEntity((Wi => {
            if (Ui.isLocalPlayer(Wi) || !Ui.isEntityInteractable(Wi) || !Ui.isEntityDrawn(Wi) || !Ui.readDrawnPosition(Wi, ei)) return;
            const mi = Math.hypot(ei[0] - ui[0], ei[1] - ui[1], ei[2] - ui[2]);
            if (mi > 5 || Uu(Ri, ii.cameraDirection, ei) > 90) return;
            const li = this.feet[this.candidates.length] ??= [0, 0, 0];
            li[0] = ei[0], li[1] = ei[1], li[2] = ei[2], this.candidates.push({
              id: Wi,
              feet: li,
              distance: mi
            })
          })),
          function(ii, ui, Ui, ei) {
            var Ri, Wi;
            let mi = null,
              li = 1 / 0;
            for (const Gi of Ui) {
              const Ui = Uu(ii, ui, Gi.feet);
              Ui > 20 || (Ui < li || Ui === li && null !== mi && Gi.distance < mi.distance) && ei(Gi) && (mi = Gi, li = Ui)
            }
            return null !== (Ri = null === (Wi = mi) || void 0 === Wi ? void 0 : Wi.id) && void 0 !== Ri ? Ri : null
          }(ii.cameraPosition, ii.cameraDirection, this.candidates, (ii => this.canSee(Ri, ii.feet)))
      }
      canSee(ii, ui) {
        const {
          api: Ui
        } = this, ei = ui[0] - ii[0], Ri = ui[1] + 1.2 - ii[1], Wi = ui[2] - ii[2], mi = Math.ceil(Math.hypot(ei, Ri, Wi) / .25);
        for (let li = 1; li < mi; li++) {
          const ui = li / mi;
          if (Ui.isSolidToPlayerBlockId(Ui.getBlockId(Math.floor(ii[0] + ei * ui), Math.floor(ii[1] + Ri * ui), Math.floor(ii[2] + Wi * ui)))) return !1
        }
        return !0
      }
      setPicked(ii) {
        var ui, Ui;
        ii !== this.picked && (this.picked = ii, null === (ui = this.key) || void 0 === ui || null === (Ui = ui.firstElementChild) || void 0 === Ui || Ui.classList.toggle("Lit", null !== ii), null === ii && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(ii) {
        const {
          anchor: ui
        } = this;
        if (!this.api.readDrawnPosition(ii, ui)) return;
        ui[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const ii = [],
            ui = [];
          for (let Ui = 0; Ui < 40; Ui++) {
            const ei = Ui / 40 * Math.PI * 2,
              [Ri, Wi] = [Math.cos(ei), Math.sin(ei)];
            ii.push(.48 * Ri, 0, .48 * Wi, .66 * Ri, 0, .66 * Wi);
            const [mi, li] = [2 * Ui, 2 * Ui + 1], [Gi, Ii] = [(Ui + 1) % 40 * 2, (Ui + 1) % 40 * 2 + 1];
            ui.push(mi, li, Ii, mi, Ii, Gi, mi, Ii, li, mi, Gi, Ii)
          }
          return {
            positions: ii,
            indices: ui
          }
        }(), {
          rgb: eu,
          alpha: .9
        }, ui));
        const Ui = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = Ui, this.ringScale[2] = Ui, this.api.setGameMesh(this.ring, {
          anchor: ui,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var mu = Ui(42352),
      lu = Ui(6929),
      Gu = Ui(1390),
      Iu = Ui(1557),
      vu = Ui(42359);
    const Su = (0, Ri.memo)((function(ii) {
      let {
        controller: ui,
        naughtyEndsAt: Ui
      } = ii;
      return (0, ai.jsxs)("div", {
        ref: ui.bindRing,
        className: "SecretSantaRing",
        children: [(0, ai.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, ai.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, ai.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: zi,
              strokeDashoffset: zi
            }
          })]
        }), Ui > 0 && (0, ai.jsx)(Pu, {
          endsAt: Ui
        })]
      })
    }));

    function Pu(ii) {
      let {
        endsAt: ui
      } = ii;
      const {
        t: Ui
      } = (0, Si.H)(), ei = (0, vu.h)(ui);
      return ei <= 0 ? null : (0, ai.jsxs)(Iu.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, ai.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, ai.jsx)(Ji.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Ui("secretSantaHud:naughty")]
        }), (0, ai.jsx)("span", {
          children: Ui("secretSantaHud:naughtyWait", {
            seconds: ei
          })
        })]
      })
    }
    const Du = "user-magnifying-glass",
      Zu = "eyes",
      Xu = "tree-christmas",
      Qu = {
        gingerbreadLane: "gingerbread-man",
        toyRow: "teddy-bear",
        iceRink: "ice-skate",
        carousel: "horse-saddle",
        greatTree: "tree-christmas",
        cocoaCorner: "mug-hot",
        lanternWalk: "lamp-street",
        marketGate: "archway",
        santasGrotto: "hat-santa"
      };

    function zu(ii) {
      return ii && Qu[ii] || "snowflake"
    }
    const Yu = "SecretSantaDistrictBanner",
      du = {
        animationDuration: "2200ms"
      },
      su = (0, Ri.memo)((function(ii) {
        let {
          controller: ui
        } = ii;
        const {
          t: Ui
        } = (0, Si.H)(), ei = (0, Di.i)(Oi, ui.district.getBanner()), [Wi, mi] = (0, Ri.useState)(null), Gi = function(ii) {
          const [ui, Ui] = (0, Ri.useState)(-1);
          return (0, Ri.useEffect)((() => {
            if (!ii) return;
            const {
              seq: ui,
              element: ei
            } = ii, Ri = () => {
              const ii = null === ei.nextElementSibling;
              return ii && Ui(ui), ii
            };
            if (Ri() || !ei.parentElement) return;
            const Wi = new MutationObserver((() => {
              Ri() && Wi.disconnect()
            }));
            return Wi.observe(ei.parentElement, {
              childList: !0
            }), () => {
              Wi.disconnect()
            }
          }), [ii]), ui
        }(Wi);
        return ei && ei.seq !== Gi ? (0, ai.jsxs)(Iu.e, {
          level: 3,
          surface: "hud",
          className: li()(Yu, `District-${ei.key}`),
          style: du,
          onAnimationEnd: ii => {
            ii.target === ii.currentTarget && mi({
              seq: ei.seq,
              element: ii.currentTarget
            })
          },
          children: [(0, ai.jsx)(Iu.e, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, ai.jsx)(Ji.e, {
              name: zu(ei.key)
            })
          }), Ui(`secretSantaHud:district_${ei.key}`)]
        }, ei.seq) : null
      }));
    var Ou = Ui(2659),
      tu = Ui(1537);
    const Tu = "\x01",
      qu = "\x02";

    function hu(ii) {
      let {
        scarf: ui,
        className: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)();
      return (0, ai.jsxs)("span", {
        className: li()("SecretSantaScarf", `Scarf-${ui}`, Ui),
        children: [(0, ai.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), ei(`secretSantaHud:scarfName_${ui}`)]
      })
    }
    const gu = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function ru(ii) {
      let {
        hat: ui,
        className: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)();
      return (0, ai.jsxs)("span", {
        className: li()("SecretSantaHat", `Hat-${ui}`, Ui),
        children: [(0, ai.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: gu[ui],
          alt: "",
          draggable: !1
        }), ei(`secretSantaHud:hatName_${ui}`)]
      })
    }

    function ku(ii) {
      let {
        district: ui,
        className: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)();
      return (0, ai.jsxs)("span", {
        className: li()("SecretSantaDistrictName", void 0 !== ui && `District-${ui}`, Ui),
        children: [(0, ai.jsx)(Ji.e, {
          name: zu(ui)
        }), " ", void 0 !== ui ? ei(`secretSantaHud:district_${ui}`) : "?"]
      })
    }

    function ju(ii) {
      let {
        scarf: ui,
        hat: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)();
      return (0, ai.jsx)(ai.Fragment, {
        children: nu(ei("secretSantaHud:lookName", {
          scarf: Tu,
          hat: qu
        }), (0, ai.jsx)(hu, {
          scarf: ui
        }), (0, ai.jsx)(ru, {
          hat: Ui
        }))
      })
    }

    function nu(ii) {
      for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
      const Wi = [];
      return ii.split(Tu).forEach(((ii, ui) => {
        ui > 0 && Wi.push(Ui[0]), ii.split(qu).forEach(((ii, ui) => {
          ui > 0 && Wi.push(Ui[1]), Wi.push(ii)
        }))
      })), Wi.map(((ii, ui) => (0, ai.jsx)(Ri.Fragment, {
        children: ii
      }, ui)))
    }
    const Vu = {
        circle: {
          icon: Du,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: Du,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Xu,
          text: "secretSantaHud:targetLit"
        }
      },
      Hu = (0, Ri.memo)((function(ii) {
        var ui, Ui, ei;
        let {
          controller: Wi,
          market: mi,
          hint: Gi,
          nextHintAt: Ii,
          pulse: vi,
          rush: Pi
        } = ii;
        const {
          t: Di
        } = (0, Si.H)(), Zi = (0, Ou.j)("hiddenPlayerNames"), Xi = null !== (ui = null === Gi || void 0 === Gi ? void 0 : Gi.santaHintState) && void 0 !== ui ? ui : "none", Qi = null !== (Ui = null === Gi || void 0 === Gi ? void 0 : Gi.santaHintTargetName) && void 0 !== Ui ? Ui : null, zi = null !== Qi && (0, ai.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, tu.i)(Qi, Zi)
        }), Yi = "hunting" === Xi && null !== Gi, di = Yi && !0 === Gi.santaHintTreeLit, si = function(ii, ui) {
          const [Ui, ei] = (0, Ri.useState)(null);
          ui && (null === Ui || void 0 === Ui ? void 0 : Ui.contract) !== ii && ei({
            contract: ii,
            until: performance.now() + 1e4
          });
          const Wi = (null === Ui || void 0 === Ui ? void 0 : Ui.contract) === ii ? Ui.until : 0,
            mi = (0, vu.h)(Wi);
          0 !== Wi && 0 === mi && ei({
            contract: ii,
            until: 0
          });
          return ui && mi > 0
        }(null !== (ei = null === Gi || void 0 === Gi ? void 0 : Gi.santaHintContract) && void 0 !== ei ? ei : 0, Yi && Gi.santaHintCircleR > 0 && !di && !Pi), Oi = Yi && !0 === Gi.santaHintCatchUp, ti = qi(Gi, mi);
        let Ti, gi = `${Xi}-${null!==Qi&&void 0!==Qi?Qi:""}`;
        if ("noGiftee" === ti.kind) Ti = Di("secretSantaHud:finding");
        else if ("lost" === ti.kind) Ti = (0, ai.jsxs)(ai.Fragment, {
          children: [(0, ai.jsx)(Ji.e, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", nu(Di("secretSantaHud:lostLine", {
            name: Tu
          }), zi)]
        });
        else if ("look" === ti.kind) {
          var ri;
          gi += `-scarf-${ti.scarf}-${null!==(ri=ti.hat)&&void 0!==ri?ri:""}`, Ti = nu(Di("secretSantaHud:lookingFor", {
            name: Tu,
            clue: qu
          }), zi, (0, ai.jsx)(fu, {
            scarf: ti.scarf,
            hat: ti.hat
          }))
        } else {
          const ii = "district" === ti.kind ? ti.district : void 0;
          gi += `-district-${null!==ii&&void 0!==ii?ii:"?"}`, Ti = nu(Di("secretSantaHud:findIn", {
            name: Tu,
            district: qu
          }), zi, (0, ai.jsx)(ku, {
            district: ii,
            className: "SecretSantaClueChip"
          }))
        }
        const [ki, ji] = (0, Ri.useState)({
          key: gi,
          pulse: vi
        });
        ki.key !== gi && ji({
          key: gi,
          pulse: vi
        });
        const ni = ki.key === gi && vi !== ki.pulse;
        return (0, ai.jsxs)(Iu.e, {
          level: 3,
          surface: "hud",
          className: li()("SecretSantaTarget", `State-${Xi}`),
          children: [Ti, "hunting" === Xi && (0, ai.jsxs)(ai.Fragment, {
            children: [(0, ai.jsx)(Eu, {
              controller: Wi,
              nextHintAt: Ii,
              note: di ? "lit" : si ? Oi ? "catchUp" : "circle" : null
            }), ni && (0, ai.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, vi)]
          })]
        }, gi)
      }));

    function Eu(ii) {
      let {
        controller: ui,
        nextHintAt: Ui,
        note: ei
      } = ii;
      const {
        t: Wi
      } = (0, Si.H)(), mi = (0, vu.h)(Ui), [li, Gi] = (0, Ri.useState)(null), [Ii, vi] = (0, Ri.useState)(null);
      (0, Ri.useLayoutEffect)((() => {
        if (!li) return;
        const ii = () => {
          const ii = li.offsetWidth,
            ui = li.offsetHeight;
          vi((Ui => Ui && Ui.width === ii && Ui.height === ui ? Ui : {
            width: ii,
            height: ui
          }))
        };
        ii();
        const ui = new ResizeObserver(ii);
        return ui.observe(li), () => {
          ui.disconnect()
        }
      }), [li]);
      return (0, ai.jsxs)(ai.Fragment, {
        children: [(0, ai.jsx)("div", {
          ref: Gi,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: Ii && Ii.width > 8 && Ii.height > 8 && (0, ai.jsx)("svg", {
            viewBox: `0 0 ${Ii.width} ${Ii.height}`,
            children: (0, ai.jsx)("path", {
              ref: ui.bindCountdown,
              d: `M${Ii.width/2} 2H${Ii.width-2}V${Ii.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === ei ? (0, ai.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, ai.jsx)(Ji.e, {
            name: "arrows-rotate"
          }), " ", Wi("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, mi)
          })]
        }) : (0, ai.jsx)(Nu, {
          kind: ei
        }, ei)]
      })
    }

    function fu(ii) {
      let {
        scarf: ui,
        hat: Ui
      } = ii;
      return (0, ai.jsxs)(ai.Fragment, {
        children: [(0, ai.jsx)(hu, {
          scarf: ui,
          className: "SecretSantaClueChip"
        }), null !== Ui && (0, ai.jsxs)(ai.Fragment, {
          children: [(0, ai.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, ai.jsx)(ru, {
            hat: Ui,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Nu(ii) {
      let {
        kind: ui
      } = ii;
      const {
        t: Ui
      } = (0, Si.H)(), {
        icon: ei,
        text: Ri
      } = Vu[ui];
      return (0, ai.jsxs)("div", {
        className: li()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${ui}`),
        children: [(0, ai.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, ai.jsx)(Ji.e, {
            name: ei
          })
        }), " ", Ui(Ri)]
      })
    }
    const yu = "SecretSantaTip",
      Ku = (0, Ri.memo)((function(ii) {
        let {
          controller: ui
        } = ii;
        const {
          t: Ui
        } = (0, Si.H)(), ei = (0, Di.i)(ji, ui.tips.getShown());
        return ei ? (0, ai.jsxs)(Iu.e, {
          level: 3,
          surface: "panel",
          className: li()(yu, {
            Naughty: "naughty" === ei.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, ai.jsx)(Iu.e, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, ai.jsx)(Ji.e, {
              name: gi[ei.tip]
            })
          }), (0, ai.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === ei.tip ? (0, ai.jsxs)(ai.Fragment, {
              children: [(0, ai.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: Ui("secretSantaHud:naughty")
              }), (0, ai.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, ai.jsx)(cu, {
                  clue: ei.clue
                })
              }), (0, ai.jsx)("span", {
                className: "SecretSantaTipRule",
                children: Ui("secretSantaHud:naughtyRule")
              })]
            }) : (0, ai.jsxs)(ai.Fragment, {
              children: [(0, ai.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, ai.jsx)(Ji.e, {
                  name: "lightbulb"
                }), " ", Ui("secretSantaHud:tipTitle")]
              }), (0, ai.jsx)("span", {
                className: "SecretSantaTipLine",
                children: Ui(`secretSantaHud:tip_${ei.tip}`)
              })]
            })
          })]
        }, ei.id) : null
      }));

    function cu(ii) {
      let {
        clue: ui
      } = ii;
      const {
        t: Ui
      } = (0, Si.H)();
      switch (ui.kind) {
        case "look":
          return (0, ai.jsx)(ai.Fragment, {
            children: nu(Ui("secretSantaHud:naughtyLook", {
              clue: Tu
            }), null === ui.hat ? (0, ai.jsx)(hu, {
              scarf: ui.scarf
            }) : (0, ai.jsx)(ju, {
              scarf: ui.scarf,
              hat: ui.hat
            }))
          });
        case "district":
          return (0, ai.jsx)(ai.Fragment, {
            children: nu(Ui("secretSantaHud:naughtyDistrict", {
              district: Tu
            }), (0, ai.jsx)(ku, {
              district: ui.district
            }))
          });
        case "hunting":
          return (0, ai.jsx)(ai.Fragment, {
            children: Ui("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, ai.jsx)(ai.Fragment, {
            children: Ui("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, ai.jsx)(ai.Fragment, {
            children: Ui("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return ui
      }
    }
    var ou = Ui(2586);
    const Fu = "SecretSantaNextStep",
      xu = (0, Ri.memo)((function(ii) {
        let {
          controller: ui
        } = ii;
        const {
          status: Ui,
          hint: ei,
          market: Ri,
          bells: Wi
        } = (0, Di.i)(fi, ui.getView()), mi = function(ii, ui, Ui, ei) {
          if (!0 !== (null === ii || void 0 === ii ? void 0 : ii.santaStatusFirstMatch)) return null;
          if (0 !== ei) return {
            kind: "santaClose"
          };
          if ("lost" === (null === ui || void 0 === ui ? void 0 : ui.santaHintState)) return {
            kind: "lost"
          };
          if (!ui || "hunting" !== ui.santaHintState || null === ui.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== ui.santaHintScarf) return {
            kind: "look",
            scarf: ui.santaHintScarf
          };
          const Ri = null === Ui || void 0 === Ui ? void 0 : Ui.santaMarketDistricts[ui.santaHintDistrict];
          return Ri ? {
            kind: "district",
            district: Ri
          } : {
            kind: "blend"
          }
        }(Ui, ei, Ri, Wi);
        return mi ? (0, ai.jsxs)(Iu.e, {
          level: 3,
          surface: "hud",
          className: li()(Fu, {
            Danger: "santaClose" === mi.kind
          }),
          children: [(0, ai.jsx)(Ji.e, {
            name: "santaClose" === mi.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, ai.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, ai.jsx)(au, {
              step: mi
            })
          })]
        }) : null
      }));

    function au(ii) {
      let {
        step: ui
      } = ii;
      const {
        t: Ui
      } = (0, Si.H)(), {
        isTouchScreen: ei
      } = (0, Gi.j)(["isTouchScreen"]), Ri = (0, Ii.v)();
      switch (ui.kind) {
        case "santaClose":
          return (0, ai.jsx)(ai.Fragment, {
            children: Ui("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, ai.jsx)(ai.Fragment, {
            children: Ui("secretSantaHud:stepLost")
          });
        case "district":
          return (0, ai.jsx)(ai.Fragment, {
            children: nu(Ui("secretSantaHud:stepDistrict", {
              district: Tu
            }), (0, ai.jsxs)("span", {
              className: li()("SecretSantaDistrictName", `District-${ui.district}`),
              children: [(0, ai.jsx)(Ji.e, {
                name: zu(ui.district)
              }), " ", Ui(`secretSantaHud:district_${ui.district}`)]
            }))
          });
        case "look":
          return ei && !Ri ? (0, ai.jsx)(ai.Fragment, {
            children: nu(Ui("secretSantaHud:stepLookTouch", {
              clue: Tu,
              give: Ui("secretSantaHud:giveKey")
            }), (0, ai.jsx)(hu, {
              scarf: ui.scarf
            }))
          }) : (0, ai.jsx)(ai.Fragment, {
            children: nu(Ui("secretSantaHud:stepLookKey", {
              clue: Tu,
              key: qu
            }), (0, ai.jsx)(hu, {
              scarf: ui.scarf
            }), (0, ai.jsx)(ou.c, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, ai.jsx)(ai.Fragment, {
            children: Ui("secretSantaHud:stepBlend")
          });
        default:
          return ui
      }
    }
    const Au = "SecretSantaRushBanner",
      Mu = {
        animationDuration: "4500ms"
      },
      bu = (0, Ri.memo)((function(ii) {
        let {
          shownAt: ui
        } = ii;
        const {
          t: Ui
        } = (0, Si.H)(), ei = (0, vu.h)(0 === ui ? 0 : ui + 4500);
        return 0 === ui || 0 === ei ? null : (0, ai.jsxs)(Iu.e, {
          level: 3,
          className: Au,
          style: Mu,
          children: [(0, ai.jsx)(Iu.e, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, ai.jsx)(Ji.e, {
              name: "bells"
            })
          }), (0, ai.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, ai.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: Ui("secretSantaHud:rushTitle")
            }), (0, ai.jsx)("span", {
              className: "SecretSantaRushLine",
              children: Ui("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function Ju(ii) {
      let {
        litAt: ui,
        hunters: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)(), Ri = (0, vu.h)(ui);
      return (0, ai.jsxs)("span", {
        className: li()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Ri <= 0
        }),
        children: [(0, ai.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, ai.jsx)(Ji.e, {
            name: Xu
          })
        }), " ", Ri > 0 ? ei("secretSantaHud:treeLightsOn", {
          seconds: Ri
        }) : ei(Ui > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function wu(ii) {
      let {
        on: ui
      } = ii;
      return (0, ai.jsx)("span", {
        className: li()("SecretSantaTreeLightString", {
          On: ui
        }),
        "aria-hidden": "true"
      })
    }
    const Bu = (0, Ri.memo)((function(ii) {
      var ui, Ui;
      let {
        controller: Ri,
        market: Wi,
        hint: mi,
        pulse: Gi,
        treeLightsOn: Ii,
        santaDistricts: vi
      } = ii;
      const {
        t: Pi
      } = (0, Si.H)(), Di = null !== (ui = null === mi || void 0 === mi ? void 0 : mi.santaHintState) && void 0 !== ui ? ui : "none", Zi = "hunting" === Di && mi ? mi.santaHintDistrict : -1, Xi = null !== (Ui = null === Wi || void 0 === Wi ? void 0 : Wi.santaMarketDistricts) && void 0 !== Ui ? Ui : ei, Qi = "hunting" === Di && Wi && mi ? function(ii, ui) {
        const {
          santaHintCircleX: Ui,
          santaHintCircleZ: ei,
          santaHintCircleR: Ri,
          santaHintContract: Wi
        } = ui;
        if (null === Ui || null === ei || Ri <= 0) return null;
        const [mi, li] = Yi(ii, Ui, ei), Gi = 200 * Ri / ii.santaMarketSize, Ii = Lu(mi), vi = Math.sqrt(Math.max(0, (Gi / 2) ** 2 - (Ii - mi) ** 2)), Si = Lu(li - vi >= 9 ? li - vi : li + vi);
        return {
          left: mi,
          top: li,
          size: Gi,
          contract: Wi,
          badgeLeft: Ii,
          badgeTop: Si
        }
      }(Wi, mi) : null;
      return (0, ai.jsxs)(Iu.e, {
        level: 3,
        ref: Ri.bindMap,
        className: li()("SecretSantaMinimap", `State-${Di}`, {
          WithCircle: null !== Qi
        }),
        children: [(0, ai.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, ai.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Xi.map(((ii, ui) => (0, ai.jsxs)("div", {
            className: li()("SecretSantaDistrict", `District-${ii}`, {
              Target: ui === Zi
            }),
            "data-district": ui,
            children: [(0, ai.jsx)(Iu.e, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, ai.jsx)(Ji.e, {
                name: zu(ii)
              })
            }), (0, ai.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Pi(`secretSantaHud:district_${ii}`)
            }), "greatTree" === ii && (0, ai.jsx)(wu, {
              on: Ii
            })]
          }, ii)))
        }), Zi >= 0 && (0, ai.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: pu(Zi),
          children: [(0, ai.jsx)("div", {
            ref: Ri.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, ai.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Gi)]
        }), vi.map((ii => (0, ai.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: pu(ii),
          "aria-label": Pi("secretSantaHud:santaArea"),
          children: (0, ai.jsx)(Iu.e, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, ai.jsx)(Ji.e, {
              name: Zu
            })
          })
        }, ii))), Qi && (0, ai.jsxs)("div", {
          ref: Ri.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, ai.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Qi.left}%`,
              top: `${Qi.top}%`,
              width: `${Qi.size}%`,
              height: `${Qi.size}%`
            }
          }, Qi.contract), (0, ai.jsx)(Iu.e, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Qi.badgeLeft}%`,
              top: `${Qi.badgeTop}%`
            },
            children: (0, ai.jsx)(Ji.e, {
              name: Du
            })
          }, `badge-${Qi.contract}`)]
        }), (0, ai.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, ai.jsx)("div", {
            ref: Ri.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, ai.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, ai.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, ai.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, ai.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Di && (0, ai.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, ai.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, ai.jsx)(Ji.e, {
              name: "snowflake"
            })
          }), (0, ai.jsx)("span", {
            className: "SmallTextBold",
            children: Pi("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function pu(ii) {
      const [ui, Ui] = di(ii);
      return {
        left: `${ui}%`,
        top: `${Ui}%`
      }
    }

    function Lu(ii) {
      return Math.min(91, Math.max(9, ii))
    }

    function Cu(ii) {
      let {
        bells: ui
      } = ii;
      return (0, ai.jsx)("div", {
        className: li()("SecretSantaFrost", `Bells-${ui}`),
        "aria-hidden": "true",
        children: (0, ai.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function iU(ii) {
      let {
        bells: ui
      } = ii;
      const {
        t: Ui
      } = (0, Si.H)();
      return (0, ai.jsxs)("span", {
        className: li()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${ui}`),
        children: [(0, ai.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, ai.jsx)(Ji.e, {
            name: "bell"
          })
        }), " ", Ui(2 === ui ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const uU = [],
      UU = [Yu, Au, yu, Fu];

    function eU(ii) {
      var ui, Ui;
      let {
        controller: ei
      } = ii;
      const Ri = (0, Di.i)(fi, ei.getView());
      return (0, ai.jsxs)(ai.Fragment, {
        children: [Ri.shown && (0, ai.jsx)(Cu, {
          bells: Ri.bells
        }), (0, ai.jsx)("div", {
          ref: ei.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, ai.jsx)(Su, {
          controller: ei,
          naughtyEndsAt: Ri.naughtyEndsAt
        }), Ri.shown && (0, ai.jsxs)(ai.Fragment, {
          children: [(0, ai.jsx)(IU, {
            controller: ei,
            status: Ri.status,
            endsAt: Ri.endsAt,
            bells: Ri.bells,
            treeLitAt: Ri.treeLitAt,
            rush: Ri.rush,
            rushBannerAt: Ri.rushBannerAt
          }), (0, ai.jsx)(RU, {
            controller: ei,
            market: Ri.market,
            hint: Ri.hint,
            pulse: Ri.pulse,
            treeLightsOn: 0 !== Ri.treeLitAt,
            rush: Ri.rush,
            santaDistricts: null !== (ui = null === (Ui = Ri.status) || void 0 === Ui ? void 0 : Ui.santaStatusSantaDistricts) && void 0 !== ui ? ui : uU
          }), (0, ai.jsx)(mu.g, {
            children: (0, ai.jsx)(Hu, {
              controller: ei,
              market: Ri.market,
              hint: Ri.hint,
              nextHintAt: Ri.nextHintAt,
              pulse: Ri.pulse,
              rush: Ri.rush
            })
          })]
        })]
      })
    }

    function RU(ii) {
      let {
        controller: ui,
        market: Ui,
        hint: ei,
        pulse: Wi,
        treeLightsOn: mi,
        rush: Gi,
        santaDistricts: Ii
      } = ii;
      const {
        t: vi
      } = (0, Si.H)(), [Pi, Di] = (0, Ri.useState)(null);
      (0, Bi.w)(Pi, WU);
      const Zi = Gi ? Ii : uU;
      return (0, ai.jsx)("div", {
        ref: Di,
        className: li()("SecretSantaMapPanel", {
          WithLegendRoom: Gi
        }),
        children: (0, ai.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, ai.jsx)(Bu, {
            controller: ui,
            market: Ui,
            hint: ei,
            pulse: Wi,
            treeLightsOn: mi,
            santaDistricts: Zi
          }), Gi && (0, ai.jsxs)(Iu.e, {
            level: 3,
            surface: "hud",
            className: li()("SecretSantaMapLegend", {
              Empty: 0 === Zi.length
            }),
            children: [(0, ai.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, ai.jsx)(Ji.e, {
                name: Zu
              })
            }), (0, ai.jsx)("span", {
              children: vi("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function WU(ii) {
      const ui = () => {
        const ui = ii.getBoundingClientRect();
        let Ui = 0;
        for (const ii of GU()) ii.left < ui.right && ii.right > ui.left && (Ui = Math.max(Ui, ii.bottom));
        const ei = (0, Bi.m)(ui.left, ui.right, Ui);
        mU(ii, "--ss-map-top", Ui + 6), mU(ii, "--ss-map-bottom", null === ei ? null : (0, Bi.h)(ii) - ei + 6)
      };
      ui();
      const Ui = lU(ui);
      return {
        layout: ui,
        clear: () => {
          Ui(), ii.style.removeProperty("--ss-map-top"), ii.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function mU(ii, ui, Ui) {
      const ei = null === Ui ? "" : `${Math.ceil(Ui)}px`;
      ii.style.getPropertyValue(ui) !== ei && ii.style.setProperty(ui, ei)
    }

    function lU(ii) {
      const ui = document.querySelector(`.${lu.w}`),
        Ui = new ResizeObserver(ii);
      for (const Wi of [document.querySelector(lu.s), ui]) Wi && Ui.observe(Wi);
      const ei = new MutationObserver(ii),
        Ri = null === ui || void 0 === ui ? void 0 : ui.querySelector(".TopRightElementsRight");
      return Ri && ei.observe(Ri, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Ui.disconnect(), ei.disconnect()
      }
    }

    function GU() {
      const ii = `.${lu.w}`,
        ui = document.querySelectorAll(`${lu.s}, ${ii} .TopRightIcon, ${ii} .CondensedSocialBarInner`);
      return Array.from(ui, (ii => ii.getBoundingClientRect())).filter((ii => ii.width > 0 && ii.height > 0))
    }
    const IU = (0, Ri.memo)((function(ii) {
      let {
        controller: ui,
        status: Ui,
        endsAt: ei,
        bells: Wi,
        treeLitAt: mi,
        rush: li,
        rushBannerAt: Gi
      } = ii;
      const {
        t: Ii
      } = (0, Si.H)(), [vi, Pi] = (0, Ri.useState)(null);
      return function(ii) {
        (0, Ri.useLayoutEffect)((() => {
          if (!ii) return;
          const ui = document.documentElement;
          let Ui = 0,
            ei = window.innerWidth;
          const Ri = () => {
              ii.style.removeProperty("top");
              const ei = GU(),
                Ri = Array.from(ii.children).filter((ii => ii instanceof HTMLElement && !UU.some((ui => ii.classList.contains(ui))))),
                Wi = ii.getBoundingClientRect(),
                mi = ii => {
                  const ui = Wi.left + ii.offsetLeft,
                    Ui = Wi.top + ii.offsetTop;
                  return {
                    left: ui,
                    right: ui + ii.offsetWidth,
                    top: Ui,
                    bottom: Ui + ii.offsetHeight
                  }
                },
                li = Ri.map(mi);
              let Gi = 0;
              for (let ii = 0; ii < ei.length; ii++) {
                let ii = Gi;
                for (const ui of li)
                  for (const Ui of ei) {
                    ui.left < Ui.right + lu.l && ui.right > Ui.left - lu.l && ui.top + Gi < Ui.bottom + 4 && ui.bottom + Gi > Ui.top && (ii = Math.max(ii, Math.ceil(Ui.bottom + 4 - ui.top)))
                  }
                if (ii === Gi) break;
                Gi = ii
              }
              Gi > 0 && (ii.style.top = `${ii.getBoundingClientRect().top+Gi}px`);
              const Ii = ii.querySelector(`:scope > .${Fu}`),
                vi = Math.max(0, ...[...li, ...Ii ? [mi(Ii)] : []].map((ii => ii.bottom - Wi.top)));
              (0, Gu.v)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Ui = Math.max(Ui, Math.ceil(ii.getBoundingClientRect().top + vi)), ui.style.setProperty("--ss-top-bar-bottom", `${Ui}px`))
            },
            Wi = () => {
              window.innerWidth !== ei && (ei = window.innerWidth, Ui = 0), Ri()
            };
          Ri();
          const mi = new ResizeObserver(Ri);
          mi.observe(ii);
          const li = lU(Ri),
            Gi = new MutationObserver((ii => {
              ii.some((ii => {
                const ui = ii.target instanceof Element ? ii.target : ii.target.parentElement;
                return !(null !== ui && void 0 !== ui && ui.closest(".SecretSantaClock"))
              })) && Ri()
            }));
          Gi.observe(ii, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Ii = new MutationObserver((ii => {
              ii.some((ii => ii.target instanceof Element && ii.target.classList.contains("Chat"))) && Ri()
            })),
            vi = document.querySelector(".TopLeftElements");
          return vi && Ii.observe(vi, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Wi), () => {
            mi.disconnect(), li(), Gi.disconnect(), Ii.disconnect(), window.removeEventListener("resize", Wi), ui.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [ii])
      }(vi), (0, ai.jsxs)("div", {
        ref: Pi,
        className: "SecretSantaTop",
        children: [(0, ai.jsxs)(Iu.e, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, ai.jsx)(vU, {
            endsAt: ei,
            rush: li
          }), Ui && (0, ai.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, ai.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, ai.jsx)(Ji.e, {
                name: "star"
              }), " ", Ui.santaStatusPoints]
            }, Ui.santaStatusPoints), (0, ai.jsx)("span", {
              className: "SecretSantaRank",
              children: Ii("secretSantaHud:rank", {
                rank: Ui.santaStatusRank,
                players: Ui.santaStatusPlayers
              })
            })]
          })]
        }), Ui && (0, ai.jsx)(SU, {
          status: Ui,
          bells: Wi,
          treeLitAt: mi
        }), (0, ai.jsx)(xu, {
          controller: ui
        }), (0, ai.jsx)(su, {
          controller: ui
        }), (0, ai.jsx)(bu, {
          shownAt: Gi
        }), (0, ai.jsx)(Ku, {
          controller: ui
        })]
      })
    }));

    function vU(ii) {
      let {
        endsAt: ui,
        rush: Ui
      } = ii;
      const ei = (0, vu.h)(ui);
      return 0 === ui ? (0, ai.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, ai.jsxs)("span", {
        className: li()("SecretSantaClock", {
          Rush: Ui,
          Urgent: ei <= 30
        }),
        children: [(0, ai.jsx)(Ji.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, ai.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, vu.d)(ei)
        }, Ui ? ei : void 0)]
      })
    }
    const SU = (0, Ri.memo)((function(ii) {
      let {
        status: ui,
        bells: Ui,
        treeLitAt: ei
      } = ii;
      const {
        t: Ri
      } = (0, Si.H)(), Wi = Math.min(2, Math.max(0, ui.santaStatusHunters)), mi = ui.santaStatusScarf, li = (0, ai.jsx)(ju, {
        scarf: mi,
        hat: ui.santaStatusHat
      });
      let Gi = (0, ai.jsx)("span", {
        children: nu(Ri("secretSantaHud:youWearLook", {
          look: Tu
        }), li)
      });
      if (ui.santaStatusKnown) {
        const ii = ui.santaStatusHatKnown ? nu(Ri("secretSantaHud:spottedLook", {
          look: Tu
        }), li) : nu(Ri("secretSantaHud:spottedScarf", {
          scarf: Tu
        }), (0, ai.jsx)(hu, {
          scarf: mi
        }));
        Gi = (0, ai.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, ai.jsx)(Ji.e, {
            name: "eye"
          }), " ", ii]
        })
      }
      let Ii = null;
      return 0 !== ei ? Ii = (0, ai.jsx)(Ju, {
        litAt: ei,
        hunters: Wi
      }) : 0 !== Ui ? Ii = (0, ai.jsx)(iU, {
        bells: Ui
      }) : Wi > 0 && (Ii = (0, ai.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, ai.jsx)(Ji.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Ri(1 === Wi ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, ai.jsxs)(Iu.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [Ii, Gi]
      }, Wi)
    }));
    var PU = Ui(3983);
    const DU = [226, 36, 52],
      ZU = [246, 250, 255],
      XU = [168, 214, 255],
      QU = [24, 24, 28],
      zU = [44, 44, 50],
      YU = [112, 112, 122],
      dU = [255, 112, 36];

    function sU(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [ii[0], ii[1], ii[2], Ui],
        maxColor: [ui[0], ui[1], ui[2], Ui]
      }, {
        timeFraction: 1,
        minColor: [ii[0], ii[1], ii[2], 0],
        maxColor: [ui[0], ui[1], ui[2], 0]
      }]
    }

    function OU(ii, ui, Ui) {
      let [ei, Ri, Wi] = ii;
      return {
        pos1: [ei - ui, Ri, Wi - ui],
        pos2: [ei + ui, Ri + Ui, Wi + ui]
      }
    }

    function tU(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Ui = .45 * ui;
      return [{
        texture: "square_particle",
        ...OU(ii, Ui, 1.4 * ui),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * ui,
        maxSize: .34 * ui,
        manualEmitCount: Math.round(26 * ui),
        gravity: [0, .6, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }, {
          timeFraction: 1,
          factor: .2,
          factor2: .3
        }],
        colorGradients: sU(zU, YU, .95),
        hideDist: 48,
        blendMode: PU.d.Standard
      }, {
        texture: "square_particle",
        ...OU(ii, .6 * Ui, 1.2 * ui),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * ui),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [QU[0], QU[1], QU[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [QU[0], QU[1], QU[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: PU.d.Standard
      }, {
        texture: "glint",
        ...OU(ii, .7 * Ui, 1.2 * ui),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * ui),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: sU(dU, DU),
        hideDist: 48,
        blendMode: PU.d.Add
      }]
    }

    function TU(ii, ui) {
      return {
        texture: "glint",
        ...OU(ii, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: ui,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: sU(ZU, XU),
        hideDist: 16,
        blendMode: PU.d.Add
      }
    }
    var qU = Ui(121);
    const hU = "harp_pling",
      gU = "cloth1",
      rU = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      kU = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      jU = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      nU = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      VU = "keysJingle",
      HU = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      EU = [.6, 1.35],
      fU = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function NU(ii, ui) {
      return 1 === ui ? ii : {
        ...ii,
        manualEmitCount: Math.max(1, Math.round(ii.manualEmitCount * ui))
      }
    }
    class yU {
      constructor(ii, ui) {
        this.api = ii, this.localPlayerId = ui, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, qU.isMobile)() ? .6 : 1, ii.preloadSounds([hU, VU, gU])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(ii) {
        const ui = this.hint;
        this.hint = ii, "none" !== ii.santaHintState && (ui && ui.santaHintContract === ii.santaHintContract ? null === ui.santaHintScarf && null !== ii.santaHintScarf ? this.play(kU) : null === ui.santaHintHat && null !== ii.santaHintHat && this.play(jU) : this.play(rU))
      }
      receiveStatus(ii) {
        (ii.santaStatusKnown && !this.spotted || ii.santaStatusHatKnown && !this.hatSpotted) && this.play(nU), this.spotted = ii.santaStatusKnown, this.hatSpotted = ii.santaStatusHatKnown;
        const ui = !0 === ii.santaStatusRush;
        if (ui !== this.rush) {
          if (this.rush = ui, ui) {
            const [ii, ui] = EU;
            this.api.playSound(this.localPlayerId, VU, ii, ui), this.play(fU)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, gU, .5, 1.2)
      }
      setBells(ii) {
        this.bells = ii;
        const ui = HU[ii],
          [Ui, ei] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((ii, Ri) => {
          var Wi;
          const [mi, li] = null !== (Wi = ui[Ri]) && void 0 !== Wi ? Wi : [0, 1], Gi = Math.min(1, mi * Ui), Ii = li * ei;
          var vi;
          (0 === Gi && ii.target > 0 && ii.sound && this.stopLater(ii), ii.target = Gi, Gi > 0 && Ii !== ii.rate) && (ii.rate = Ii, null === (vi = ii.sound) || void 0 === vi || vi.rate(Ii))
        }))
      }
      receiveFx(ii) {
        let {
          santaFxKind: ui,
          santaFxAt: Ui
        } = ii;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === ui) Ui && this.burst(tU(Ui));
          else if ("toTunnel" === ui) this.later(300, (() => {
          const [ii, ui, Ui] = this.ahead();
          this.burst([TU([ii, ui - 1, Ui], 36)])
        }));
        else {
          const [ii, ui, Ui] = this.ahead();
          this.burst(tU([ii, ui - .6, Ui], .8))
        }
      }
      frame(ii) {
        const {
          cameraPosition: ui,
          cameraDirection: Ui
        } = ii;
        this.camera[0] = ui[0], this.camera[1] = ui[1], this.camera[2] = ui[2], this.look[0] = Ui[0], this.look[1] = Ui[1], this.look[2] = Ui[2];
        const ei = performance.now(),
          Ri = Math.min(.1, (ei - (this.lastFrameAt || ei)) / 1e3);
        this.lastFrameAt = ei;
        for (const mi of this.layers) {
          if (0 === mi.volume && 0 === mi.target && !mi.sound) continue;
          mi.target > 0 && !mi.sound && (mi.sound = this.api.playSound(this.localPlayerId, VU, 0, mi.rate, void 0, !0));
          const ii = (mi.target > mi.volume ? 3 : 1.2) * Ri;
          var Wi;
          if (mi.volume = mi.target > mi.volume ? Math.min(mi.target, mi.volume + ii) : Math.max(mi.target, mi.volume - ii), mi.volume <= 0 && 0 === mi.target) this.silence(mi);
          else null === (Wi = mi.sound) || void 0 === Wi || Wi.setRelativeVolume(mi.volume)
        }
      }
      dispose() {
        for (const ii of this.timers) window.clearTimeout(ii);
        this.timers.clear();
        for (const ii of this.layers) ii.target = 0, this.silence(ii)
      }
      silence(ii) {
        var ui;
        null === (ui = ii.sound) || void 0 === ui || ui.stop(), ii.sound = null, ii.volume = 0
      }
      stopLater(ii) {
        const ui = ii.sound,
          Ui = window.setTimeout((() => {
            this.timers.delete(Ui), ii.sound === ui && 0 === ii.target && this.silence(ii)
          }), ii.volume / 1.2 * 1e3 + 150);
        this.timers.add(Ui)
      }
      ahead() {
        const [ii, ui, Ui] = this.camera, [ei, Ri, Wi] = this.look;
        return [ii + 1.8 * ei, ui + 1.8 * Ri - .35, Ui + 1.8 * Wi]
      }
      later(ii, ui) {
        const Ui = window.setTimeout((() => {
          this.timers.delete(Ui), ui()
        }), ii);
        this.timers.add(Ui)
      }
      play(ii) {
        for (const [ui, Ui, ei] of ii) 0 === ui ? this.api.playSound(this.localPlayerId, hU, Ui, ei) : this.later(ui, (() => {
          this.api.playSound(this.localPlayerId, hU, Ui, ei)
        }))
      }
      burst(ii) {
        for (const ui of ii) this.api.playParticleEffect(NU(ui, this.particleShare))
      }
    }
    class KU {
      constructor(ii) {
        this.api = ii, this.wait = null
      }
      oS(ii) {
        const ui = performance.now();
        this.wait = {
          min: ii.santaFlyoverMin,
          max: ii.santaFlyoverMax,
          start: ii.santaFlyoverStart,
          until: ui + ii.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: ui
        }
      }
      frame(ii) {
        const ui = this.wait;
        if (!ui) return;
        const Ui = performance.now(),
          ei = Ui - ui.lastFrameAt;
        ui.lastFrameAt = Ui, Ui > ui.until ? this.wait = null : null !== ui.loadedAt ? (ui.settledFrames = ei <= 60 ? ui.settledFrames + 1 : 0, ui.settledFrames >= 6 && Ui - ui.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : ii && this.isLoaded(ui, ii) && (ui.loadedAt = Ui)
      }
      isLoaded(ii, ui) {
        let {
          min: Ui,
          max: ei,
          start: Ri
        } = ii;
        if (ui[0] < Ui[0] || ui[0] > ei[0] || ui[2] < Ui[2] || ui[2] > ei[2]) return !1;
        const Wi = uu.e.HS,
          mi = ii => ii.map((ii => Math.floor(ii / Wi))),
          li = [mi(ui), mi(Ri)],
          [Gi, Ii] = [mi(Ui), mi(ei)];
        for (let vi = Gi[0]; vi <= Ii[0]; vi++)
          for (let ii = Gi[1]; ii <= Ii[1]; ii++)
            for (let ui = Gi[2]; ui <= Ii[2]; ui++) {
              if (li.some((Ui => {
                  let [ei, Ri, Wi] = Ui;
                  return (vi - ei) ** 2 + (ii - Ri) ** 2 + (ui - Wi) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(vi * Wi, ii * Wi, ui * Wi)) return !1
            }
        return !0
      }
    }
    var cU = Ui(1609);
    class oU {
      constructor(ii) {
        this.api = ii, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.report()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.report()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.report()
      }
      resend() {
        this.sent = null, this.report()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      report() {
        var ii, ui, Ui;
        const ei = (0, cU.jb)().gameRender(),
          Ri = null !== (ii = null === ei || void 0 === ei ? void 0 : ei.backing) && void 0 !== ii ? ii : null === ei || void 0 === ei ? void 0 : ei.canvas,
          Wi = null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.width) && void 0 !== ui ? ui : 0,
          mi = null !== (Ui = null === Ri || void 0 === Ri ? void 0 : Ri.height) && void 0 !== Ui ? Ui : 0;
        if (Wi <= 0 || mi <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const li = window.innerWidth / window.innerHeight,
          Gi = function(ii, ui) {
            const Ui = Math.max(ii, ui);
            return Ui < 1400 ? Math.pow(1400 / Ui, .45) : 1
          }(Wi, mi),
          Ii = this.sent;
        if (Ii && Math.abs(li / Ii.aspect - 1) < .02 && Math.abs(Gi / Ii.tagScale - 1) < .02) return;
        this.sent = {
          aspect: li,
          tagScale: Gi
        };
        const vi = {
          santaViewAspect: li,
          santaTagScale: Gi
        };
        this.api.sendMessageToServer("secretSantaView", vi)
      }
    }
    var FU = Ui(65815),
      xU = Ui(65821),
      aU = Ui(42315);
    const AU = [{
        icon: "user-secret",
        title: "secretSantaHud:introHideTitle",
        line: "secretSantaHud:introHide"
      }, {
        icon: "gift",
        title: "secretSantaHud:introFindTitle",
        line: "secretSantaHud:introFind"
      }, {
        icon: "eyes",
        title: "secretSantaHud:introWatchTitle",
        line: "secretSantaHud:introWatch",
        points: 100
      }],
      MU = (0, Ri.memo)((function() {
        const {
          t: ii
        } = (0, Si.H)();
        return (0, ai.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [AU.map((ui => {
            let {
              icon: Ui,
              title: ei,
              line: Ri,
              points: Wi
            } = ui;
            return (0, ai.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, ai.jsx)(Iu.e, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, ai.jsx)(Ji.e, {
                  name: Ui
                })
              }), (0, ai.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, ai.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: ii(ei)
                }), (0, ai.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: ii(Ri, {
                    points: Wi
                  })
                })]
              })]
            }, ei)
          })), (0, ai.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, ai.jsx)(Ji.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, ai.jsx)("span", {
              children: ii("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      bU = "secretSantaIntroShown";
    class JU {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = ii => {
          this.element = ii, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(ii) {
        this.armedUntil = performance.now() + ii + 3e3
      }
      close() {
        const ii = performance.now();
        this.closable(ii) && this.fadeOut(ii, 1)
      }
      frame(ii) {
        const ui = performance.now(),
          Ui = this.snowAlpha(ui);
        if ("off" === this.stage) {
          if (!(Ui >= 1 && (!ii || ui < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", ui)
        }
        const ei = Math.min(1, (ui - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Ui >= 1) return void this.draw(ei);
          if (!(ui < this.armedUntil)) return Ui > 0 ? void this.draw(ei * Ui) : (this.setStage("off", ui), void this.draw(0));
          this.armedUntil = 0, this.startIntro(ui, ei)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(ui)), this.snowCleared ||= Ui <= 0, !(ui >= this.introUntil || this.snowCleared && Ui > 0)) return void this.draw(ei);
          this.fadeOut(ui, this.drawn)
        }
        const Ri = this.outFrom * (1 - (ui - this.stageAt) / 200);
        Ri <= 0 && this.setStage("off", ui), this.draw(Math.max(0, Ri))
      }
      closable(ii) {
        return "intro" === this.stage && ii - this.stageAt >= 1e3
      }
      setStage(ii, ui) {
        this.stage = ii, this.stageAt = ui, this.drawClosable(!1)
      }
      startIntro(ii, ui) {
        const Ui = this.introCount();
        vi.i.setItem(bU, Ui + 1), this.introUntil = ii + (Ui < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ii), this.stageAt = ii - 300 * ui
      }
      fadeOut(ii, ui) {
        this.outFrom = Math.max(0, ui), this.setStage("out", ii)
      }
      introCount() {
        var ii;
        return null !== (ii = vi.i.getItem(bU)) && void 0 !== ii ? ii : 0
      }
      snowAlpha(ii) {
        var ui, Ui, ei, Ri;
        (null === (ui = this.fade) || void 0 === ui || !ui.isConnected) && ii - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ii, this.fade = document.querySelector(`[${aU.b}]`));
        const Wi = null === (Ui = this.fade) || void 0 === Ui ? void 0 : Ui.style;
        if (!Wi || "none" === Wi.display) return 0;
        const mi = null !== (ei = null === (Ri = Wi.backgroundColor.match(/\d+/g)) || void 0 === Ri ? void 0 : Ri.slice(0, 3).map(Number)) && void 0 !== ei ? ei : [];
        return 3 === mi.length && mi.every((ii => ii >= 200)) && Number(Wi.opacity) || 0
      }
      draw(ii) {
        const ui = Math.round(100 * ii) / 100;
        this.element && ui !== this.drawn && (this.drawn = ui, this.element.style.opacity = String(ui), this.element.style.display = ui > 0 ? "flex" : "none")
      }
      drawClosable(ii) {
        this.element && ii !== this.drawnClosable && (this.drawnClosable = ii, this.element.classList.toggle("Closable", ii))
      }
    }
    const wU = (0, Ri.memo)((function(ii) {
        let {
          controller: ui
        } = ii;
        const {
          t: Ui
        } = (0, Si.H)(), {
          isTouchScreen: ei
        } = (0, Gi.j)(["isTouchScreen"]), Wi = (0, Ii.v)();
        return (0, Ri.useEffect)((() => {
          const ii = () => {
            ui.close()
          };
          return window.addEventListener("pointerdown", ii, !0), () => {
            window.removeEventListener("pointerdown", ii, !0)
          }
        }), [ui]), (0, ai.jsx)("div", {
          ref: ui.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, ai.jsxs)(Iu.e, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, ai.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, ai.jsx)(Ji.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Ui("secretSantaHud:titleName")]
            }), (0, ai.jsx)(MU, {}), !Wi && (0, ai.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, ai.jsx)(Ji.e, {
                name: ei ? "hand-back-point-up" : "computer-mouse"
              }), Ui(ei ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      BU = "SecretSantaMode";

    function pU(ii) {
      document.body.classList.toggle("SecretSantaPodium", ii)
    }
    const LU = function(ii, ui, Ui, ei) {
      let {
        localPlayerId: mi
      } = ei;
      const li = new Fi((() => {
          var ii;
          null === (ii = Pi) || void 0 === ii || ii.wrapStarted()
        })),
        Gi = new JU,
        Ii = [0, 0, 0];
      let vi = null,
        Si = null,
        Pi = null,
        Di = null,
        Zi = null,
        Xi = null,
        Qi = null,
        zi = null;
      const Yi = ii => {
          vi && null !== ii && ii !== mi && !zi && (zi = {
            target: ii,
            at: performance.now(),
            first: null
          })
        },
        di = (ii, ui) => {
          zi = null, li.pressGift(ii.at, ui)
        },
        si = (ii, ui, Ui) => {
          const ei = [0, 0, 0];
          Ui && ii.readDrawnPosition(ui.target, ei) ? ui.first ? di(ui, function(ii, ui, Ui, ei) {
            const Ri = Ui[0] - ii[0],
              Wi = Ui[1] - ii[1],
              mi = Ui[2] - ii[2],
              li = Math.hypot(Ri, Wi, mi);
            return 0 === li || ei <= 0 ? {
              distance: li,
              awaySpeed: 0
            } : {
              distance: li,
              awaySpeed: (Ri * (Ui[0] - ui[0]) + Wi * (Ui[1] - ui[1]) + mi * (Ui[2] - ui[2])) / li / ei
            }
          }(Ui, ui.first.pos, ei, (performance.now() - ui.first.at) / 1e3)) : ui.first = {
            pos: ei,
            at: performance.now()
          } : di(ui, null)
        };
      return {
        onCreate: ii => {
          vi = ii, document.body.classList.add(BU), Pi = new yU(ii, mi), Di = new FU.d(ii, xU.f), Zi = new KU(ii), Xi = new oU(ii);
          const ui = new Wu(ii, (ui => {
            const Ui = {
              santaGiveTarget: ui
            };
            ii.sendMessageToServer("secretSantaGive", Ui), Yi(ui)
          }));
          Qi = ui, Si = (0, Wi.J)((0, Ri.createElement)(Ri.Fragment, null, (0, Ri.createElement)(eU, {
            controller: li
          }), (0, Ri.createElement)(Ci, {
            controller: li,
            aim: ui
          }), (0, Ri.createElement)(Mi, {
            controller: li
          }), (0, Ri.createElement)(wU, {
            controller: Gi
          })))
        },
        onClose: () => {
          var ii, ui, Ui, ei, Ri;
          document.body.classList.remove(BU), pU(!1), null === (ii = Si) || void 0 === ii || ii(), Si = null, li.dispose(), null === (ui = Pi) || void 0 === ui || ui.dispose(), Pi = null, null === (Ui = Di) || void 0 === Ui || Ui.dispose(), Di = null, Zi = null, null === (ei = Xi) || void 0 === ei || ei.dispose(), Xi = null, null === (Ri = Qi) || void 0 === Ri || Ri.dispose(), Qi = null, vi = null
        },
        onPlayerAltAction: (ii, ui, Ui, ei, Ri, Wi) => {
          Yi(Wi)
        },
        onPlayerAttackEntity: (ii, ui) => {
          Yi(ui)
        },
        onAfterRender: (ii, ui) => {
          var Ui, ei, Ri, Wi, Si;
          const Xi = null !== (Ui = vi) && void 0 !== Ui && Ui.readDrawnPosition(mi, Ii) ? Ii : null;
          zi && vi && si(vi, zi, Xi), null === (ei = Qi) || void 0 === ei || ei.frame(ui, Xi, li.getView().naughtyEndsAt > performance.now()), li.frame(ui.cameraHeading, Xi), null === (Ri = Pi) || void 0 === Ri || Ri.frame(ui), null === (Wi = Di) || void 0 === Wi || Wi.onAfterRender(ui.cameraPosition), null === (Si = Zi) || void 0 === Si || Si.frame(Xi), Gi.frame(li.getView().shown)
        },
        onReceivedMessageFromServer: (ii, ui) => {
          var Ui;
          if ("secretSantaHint" === ii) li.receiveHint(ui), null === (Ui = Pi) || void 0 === Ui || Ui.receiveHint(ui);
          else if ("secretSantaStatus" === ii) {
            var ei;
            li.receiveStatus(ui), null === (ei = Pi) || void 0 === ei || ei.receiveStatus(ui)
          } else if ("secretSantaWrap" === ii) {
            zi && di(zi, null);
            const {
              santaWrapMs: ii,
              santaWrapDone: Ui
            } = ui;
            li.receiveWrap(ii, Ui)
          } else if ("secretSantaMarket" === ii) {
            var Ri;
            null === (Ri = Pi) || void 0 === Ri || Ri.reset(), li.receiveMarket(ui)
          } else if ("secretSantaBells" === ii) {
            var Wi;
            const {
              santaBellsLevel: ii
            } = ui;
            li.receiveBells(ii), null === (Wi = Pi) || void 0 === Wi || Wi.setBells(ii)
          } else if ("secretSantaFx" === ii) {
            var mi;
            const ii = ui;
            "toTunnel" === ii.santaFxKind && li.snowBlink(), null === (mi = Pi) || void 0 === mi || mi.receiveFx(ii)
          } else if ("secretSantaTip" === ii) li.tips.oS(ui.santaTipMoment);
          else if ("secretSantaFlyover" === ii) {
            var Ii, Si;
            if (null === (Ii = Zi) || void 0 === Ii || Ii.oS(ui), Gi.receiveFlyover(ui.santaFlyoverWaitMs), Gi.isFirstMatches()) null === (Si = vi) || void 0 === Si || Si.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === ii) {
            const {
              santaPodiumShown: ii
            } = ui;
            var Di;
            if (pU(ii), !ii) null === (Di = Xi) || void 0 === Di || Di.resend()
          }
        }
      }
    }
  },
  65962: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      f: () => Ri
    });
    var ei = Ui(171);
    const Ri = (0, ei.zb)([0, 0, -1]),
      Wi = [{
        name: "S",
        bearing: (0, ei.zb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, ei.zb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Ri
      }, {
        name: "W",
        bearing: (0, ei.zb)([1, 0, 0])
      }]
  },
  65967: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      f: () => Wi
    });
    var ei = Ui(65962);

    function Ri(ii, ui, Ui) {
      return [100 * (Ui.mapMaxX - ii) / (Ui.mapMaxX - Ui.mapMinX), 100 * (ui - Ui.mapMinZ) / (Ui.mapMaxZ - Ui.mapMinZ)]
    }

    function Wi(ii, ui, Ui, Wi) {
      const [mi, li] = Ri(ii, ui, Wi), Gi = ei.f - Ui;
      return {
        rotation: Gi,
        transform: `rotate(${Gi}rad) translate(-${mi}%, -${li}%)`
      }
    }
  },
  65245: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei,
      e: () => li,
      f: () => Ri
    });
    const ei = 1 / .6;

    function Ri(ii, ui, Ui) {
      return {
        at: ii,
        colours: [ui, Ui],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Wi = {
      kind: "smokePuff"
    };

    function mi(ii) {
      const [
        [ui, Ui, ei],
        [Ri, Wi, mi]
      ] = ii.colours, [li, Gi] = "number" === typeof ii.alpha ? [ii.alpha, ii.alpha] : ii.alpha, Ii = {
        minColor: [ui, Ui, ei, li],
        maxColor: [Ri, Wi, mi, Gi]
      }, vi = [{
        timeFraction: 0,
        ...Ii
      }];
      return ii.hold && vi.push({
        timeFraction: ii.hold,
        ...Ii
      }), vi.push({
        timeFraction: 1,
        minColor: [ui, Ui, ei, 0],
        maxColor: [Ri, Wi, mi, 0]
      }), vi
    }
    class li {
      constructor(ii, ui, Ui) {
        this.style = ii, this.capacity = ui, this.half = Ui, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ii, ui, Ui) {
        var ei;
        let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ui === this.lastFrame) return !1;
        if (this.lastFrame = Ui, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Wi = null !== (ei = this.particles) && void 0 !== ei ? ei : this.make(ii, ui, Ui);
        return Wi && (Wi.moveTo(ui, this.half), Wi.emit(Ri)), !0
      }
      make(ii, ui, Ui) {
        if (Ui - this.failedFrame < this.retryFrames && Ui >= this.failedFrame) return null;
        const Ri = ii.createParticles(function(ii, ui) {
          var Ui, Ri;
          return {
            texture: null !== (Ui = ii.texture) && void 0 !== Ui ? Ui : ii.soft ? Wi : "square_particle",
            capacity: ui,
            minLifeTime: ii.life[0] / ei,
            maxLifeTime: ii.life[1] / ei,
            minEmitPower: ii.power[0] * ei,
            maxEmitPower: ii.power[1] * ei,
            minSize: ii.size[0],
            maxSize: ii.size[1],
            emitRate: 0,
            gravity: [0, ii.lift * ei * ei, 0],
            dir1: [-ii.spread, 1, -ii.spread],
            dir2: [ii.spread, 1, ii.spread],
            colorGradients: ii.ramp ? (Ri = ii.ramp, Ri.map((ii => {
              let {
                at: ui,
                colours: [
                  [Ui, ei, Ri],
                  [Wi, mi, li]
                ],
                alpha: Gi
              } = ii;
              return {
                timeFraction: ui,
                minColor: [Ui, ei, Ri, Gi],
                maxColor: [Wi, mi, li, Gi]
              }
            }))) : mi(ii),
            blendMode: ii.blendMode,
            shrinkFrom: ii.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ui,
          half: this.half
        });
        return Ri.isLive() ? (this.retryFrames = 0, this.particles = Ri, Ri) : (Ri.dispose(), this.failedFrame = Ui, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ii;
        null === (ii = this.particles) || void 0 === ii || ii.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65815: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri
    });
    var ei = Ui(121);
    class Ri {
      constructor(ii, ui) {
        this.api = ii, this.style = ui, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, ei.isMobile)() ? ui.touch : ui.desktop;
        const {
          half: Ui,
          low: Ri,
          high: Wi
        } = ui.box;
        this.boxHalfExtents = [Ui, (Wi - Ri) / 2, Ui]
      }
      onAfterRender(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ui = performance.now(),
          ei = 0 === this.lastMs ? 0 : Math.min(Ui - this.lastMs, 250) / 1e3;
        this.lastMs = Ui;
        const {
          half: Ri,
          low: Wi,
          high: mi
        } = this.style.box, li = Math.hypot(ii[0] - this.last[0], ii[1] - this.last[1], ii[2] - this.last[2]) > Ri;
        if (this.last[0] = ii[0], this.last[1] = ii[1], this.last[2] = ii[2], li && this.dispose(), (li || Ui >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Ui + 250, this.roofed = this.hasRoof(ii)), !this.api.particlesEnabled()) return void this.dispose();
        const Gi = this.tier.perS * ui;
        if (this.roofed || Gi <= 0) return void(this.budget = 0);
        const Ii = this.at;
        let vi;
        Ii[0] = ii[0], Ii[1] = ii[1] + (Wi + mi) / 2, Ii[2] = ii[2], this.system ? (this.budget = Math.min(this.budget + Gi * ei, Gi / 4), vi = Math.floor(this.budget), this.budget -= vi) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Ii,
          half: this.boxHalfExtents
        }), vi = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), vi > 0 && (this.system.moveTo(Ii, this.boxHalfExtents), this.system.emit(vi))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ii;
        null === (ii = this.system) || void 0 === ii || ii.dispose(), this.system = null
      }
      hasRoof(ii) {
        let [ui, Ui, ei] = ii;
        const Ri = Math.floor(ui),
          Wi = Math.floor(ei);
        let mi = 0;
        for (let li = Math.floor(Ui) + 1; li <= Math.floor(Ui) + this.style.box.high; li++)
          if (mi = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Ri, li, Wi)) ? mi + 1 : 0, mi >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65821: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Si,
      f: () => Gi
    });
    var ei = Ui(3983),
      Ri = Ui(65245);

    function Wi(ii, ui, Ui, ei) {
      let [Ri, Wi, mi] = ii;
      return [{
        timeFraction: 0,
        minColor: [Ri, Wi, mi, 0]
      }, {
        timeFraction: Ui,
        minColor: [Ri, Wi, mi, ui]
      }, {
        timeFraction: ei,
        minColor: [Ri, Wi, mi, ui]
      }, {
        timeFraction: 1,
        minColor: [Ri, Wi, mi, 0]
      }]
    }
    const mi = [8, 12],
      li = .3,
      Gi = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: mi[0] / Ri.c,
          maxLifeTime: mi[1] / Ri.c,
          minEmitPower: 1.1 * Ri.c * .8,
          maxEmitPower: 1.1 * Ri.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [li, -1, li],
          colorGradients: Wi([245, 250, 255], .9, .12, .85),
          blendMode: ei.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Ii = [.9, 1.2],
      vi = [.04, .1],
      Si = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: Ii[0] / Ri.c,
          maxLifeTime: Ii[1] / Ri.c,
          minEmitPower: 14 * Ri.c * .9,
          maxEmitPower: 14 * Ri.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [vi[0], -1, vi[0]],
          dir2: [vi[1], -1, vi[1]],
          colorGradients: Wi([190, 210, 235], .6, .08, .9),
          blendMode: ei.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);