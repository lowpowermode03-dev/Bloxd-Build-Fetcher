export const id = 30;
export const ids = [30];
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
  42663: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => sm,
      h: () => Tm,
      i: () => rm,
      m: () => om,
      n: () => Sm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(5871),
      gm = Qm(5067),
      Ym = Qm(7107),
      cm = Qm(23),
      Km = Qm(2724),
      ym = Qm(32),
      em = Qm(42671),
      Fm = Qm(2762),
      bm = Qm(16),
      Vm = Qm(2659),
      Dm = Qm(1851),
      um = Qm(13638),
      Pm = Qm(2683),
      tm = Qm(1469),
      Jm = Qm(42679),
      Am = Qm(39962),
      Zm = Qm(1375);
    const km = 7e3;

    function om() {
      const {
        loadingOverlayVisible: mm,
        menuStack: xm
      } = (0, bm.s)(["loadingOverlayVisible", "menuStack"]), Qm = (0, Ym.h)(), am = (0, Am.d)();
      return mm || xm.length > 0 || Qm || am
    }

    function Sm(mm, xm, Qm) {
      const Xm = (0, am.useRef)(Qm);
      Xm.current = Qm;
      const Om = (0, am.useRef)({
        card: mm,
        ms: 0
      });
      (0, am.useEffect)((() => {
        if (xm || null === mm) return;
        Om.current.card !== mm && (Om.current = {
          card: mm,
          ms: 0
        });
        const Qm = Om.current,
          am = performance.now(),
          nm = setTimeout((() => {
            Xm.current()
          }), km - Qm.ms);
        return () => {
          clearTimeout(nm), Qm.ms += performance.now() - am
        }
      }), [xm, mm])
    }
    const Tm = (0, am.memo)((function() {
      const {
        isTouchScreen: mm
      } = (0, bm.s)(["isTouchScreen"]), xm = (0, Dm.x)();
      (0, nm.d)();
      const Qm = (0, gm.j)("showBasicMovementControls"),
        [Xm, Ym] = (0, am.useState)("movement"),
        Km = "movement" === Xm,
        ym = xm && !1 !== Qm;
      (0, am.useEffect)((() => {
        "padActions" !== Xm || ym || Ym("done")
      }), [Xm, ym]);
      const Fm = om();
      Sm("done" === Xm ? null : Xm, Fm, (() => {
        Ym("movement" === Xm && (0, Dm.k)() ? "padActions" : "done")
      }));
      const Vm = (0, em.i)() > 2,
        um = (!mm || xm) && Km && !1 !== Qm,
        Pm = "padActions" === Xm && ym,
        tm = (0, am.useRef)(null);
      (0, Jm.i)(!Vm && !Fm && um, tm), (0, Jm.i)(!Vm && !Fm && Pm);
      const Am = !Vm && um;
      return (0, am.useEffect)((() => {
        Am && !Fm && cm.k.LK("controlsTutorialShown", "movement")
      }), [Am, Fm]), Vm ? (0, Zm.jsx)(Gm, {
        showingMovementControls: !1
      }) : (0, Zm.jsxs)(Zm.Fragment, {
        children: [um ? (0, Zm.jsxs)("div", {
          ref: tm,
          className: Om()("ControlsTutorialDiv", {
            Covered: Fm
          }),
          children: [(0, Zm.jsx)(rm, {}), (0, Zm.jsx)(sm, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Zm.jsx)(sm, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Pm && (0, Zm.jsx)(dm, {
          covered: Fm
        }), (0, Zm.jsx)(Gm, {
          showingMovementControls: "done" !== Xm
        })]
      })
    }));

    function rm() {
      const mm = (0, Dm.x)();
      return (0, Zm.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Zm.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), mm && (0, Zm.jsx)(Vm.d, {
          noaAction: "forward"
        }), !mm && (0, Zm.jsxs)(Zm.Fragment, {
          children: [(0, Zm.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Zm.jsx)(Vm.d, {
              noaAction: "forward"
            })
          }), (0, Zm.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Zm.jsx)(Vm.d, {
              noaAction: "left"
            }), (0, Zm.jsx)(Vm.d, {
              noaAction: "backward"
            }), (0, Zm.jsx)(Vm.d, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function dm(mm) {
      let {
        covered: xm
      } = mm;
      const {
        t: Qm
      } = (0, tm.A)(), am = (0, gm.j)("useInventory");
      return (0, Zm.jsxs)("div", {
        className: Om()("ControlsTutorialDiv", {
          Covered: xm
        }),
        children: [(0, Zm.jsx)(sm, {
          header: Qm("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Zm.jsx)(sm, {
          header: Qm("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== am && (0, Zm.jsx)(sm, {
          header: Qm("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Zm.jsx)(sm, {
          header: Qm("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function sm(mm) {
      let {
        header: xm,
        noaAction: Qm
      } = mm;
      return (0, Zm.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Zm.jsx)("div", {
          className: "KeyHeader",
          children: xm
        }), (0, Zm.jsx)(Vm.d, {
          noaAction: Qm
        })]
      })
    }

    function Gm(mm) {
      let {
        showingMovementControls: xm
      } = mm;
      const {
        isTouchScreen: Qm
      } = (0, bm.s)(["isTouchScreen"]), Xm = (0, Dm.x)(), Om = (0, Pm.d)("OpenShop"), nm = (0, Am.d)(), [Ym, em] = (0, am.useState)(!1);
      Sm(Ym ? "shop" : null, nm, (() => {
        em(!1)
      }));
      const Vm = `SeenShopControls|${(0,Fm.h)("connectedGame",(mm=>mm.gameNameWithVariation))}`,
        tm = () => (!(0, Dm.k)() || null !== (0, um.b)("OpenShop")) && !ym.f.getItem(Vm) && Km.d.get("shopInfo") && !xm,
        Jm = Ym && !nm;
      return (0, am.useEffect)((() => {
        Jm && !ym.f.getItem(Vm) && (ym.f.setItem(Vm, !0), (0, Dm.k)() || cm.k.LK("showShopTouchTutorial"))
      }), [Jm, Vm]), (0, am.useEffect)((() => {
        const mm = cm.k.subscribe("showShopTutorial", (() => {
          tm() && em(!0)
        }));
        return () => {
          cm.k.unsubscribe(mm)
        }
      }), [xm]), (0, gm.h)("currencyAmounts", (mm => {
        if (tm()) {
          let Qm = !1;
          const am = Km.d.get("shopInfo");
          for (const Xm in am) {
            for (const Om in am[Xm].items) {
              var xm;
              const nm = am[Xm].items[Om];
              if (void 0 !== nm.currency && mm[nm.currency] && nm.cost <= mm[nm.currency].amount && (null === (xm = nm.hidden) || void 0 === xm || !xm)) {
                Qm = !0;
                break
              }
            }
            if (Qm) break
          }
          Qm && em(!0)
        }
      })), !Jm || Xm && !Om ? null : (0, Zm.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Qm && !Xm ? null : (0, Zm.jsx)(sm, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  39962: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      f: () => nm
    });
    var am = Qm(2762),
      Xm = Qm(7239),
      Om = Qm(7234);

    function nm() {
      const mm = (0, Om.j)(),
        xm = (0, am.h)("replay", (mm => null !== mm));
      return mm || xm
    }

    function gm() {
      const mm = nm(),
        xm = (0, Xm.g)(Om.g),
        Qm = (0, am.h)("connectedGame", (mm => mm.replay));
      return mm || xm || Qm
    }
  },
  42751: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Vm,
      h: () => bm,
      l: () => tm,
      o: () => um,
      r: () => Pm,
      t: () => Dm,
      w: () => Fm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(42745),
      gm = Qm(23),
      Ym = Qm(5038),
      cm = Qm(1534),
      Km = Qm(7065),
      ym = Qm(42756),
      em = Qm(1375);

    function Fm(mm, xm) {
      const Qm = (0, am.useRef)(null);
      return (0, am.useLayoutEffect)((() => (nm.l.set(mm, Qm.current, xm), () => {
        nm.l.set(mm, null)
      })), [mm, xm]), Qm
    }
    const bm = {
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
      Vm = (0, am.forwardRef)((function(mm, xm) {
        let {
          slot: Qm,
          canvasZone: Xm = !1,
          lit: nm = !1,
          label: Ym,
          className: cm,
          children: ym,
          ...Fm
        } = mm;
        return (0, am.useEffect)((() => (gm.k.LK(Km.e), Km.q)), []), (0, em.jsx)("div", {
          ref: xm,
          className: Om()("TouchKeyHit", `TouchSlot${Qm}`, cm, {
            CanvasZone: Xm
          }),
          ...Fm,
          children: (0, em.jsxs)("div", {
            className: Om()("TouchKey", {
              Lit: nm,
              Labelled: void 0 !== Ym
            }),
            children: [ym, void 0 !== Ym && (0, em.jsx)("span", {
              className: "TouchKeyLabel",
              children: Ym
            })]
          })
        })
      }));

    function Dm(mm, xm) {
      (0, am.useEffect)((() => () => {
        xm.current && (xm.current = !1, (0, Ym.s)(mm, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function um(mm) {
      const xm = xm => Qm => {
        (0, cm.j)(Qm.currentTarget, xm), mm(xm, Qm.nativeEvent)
      };
      return {
        onPointerDown: xm(!0),
        onPointerUp: xm(!1),
        onPointerCancel: xm(!1)
      }
    }

    function Pm(mm, xm) {
      const Qm = (0, am.useRef)(!1);
      Dm(mm, Qm);
      const Xm = (0, am.useRef)(null),
        Om = (xm, am) => {
          xm && Qm.current && (0, Ym.s)(mm, !1, am), Qm.current = xm, (0, Ym.s)(mm, xm, am)
        },
        nm = () => {
          Qm.current && (Xm.current && (0, cm.j)(Xm.current, !1), Om(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, am.useEffect)((() => {
        xm || nm()
      }), [xm]);
      const gm = (0, ym.e)(nm, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Xm,
        handlers: {
          ...gm,
          ...um(Om)
        }
      }
    }

    function tm(mm, xm) {
      return mm.filter((mm => null !== mm)).slice(0, xm.length).map(((mm, Qm) => {
        const Xm = xm[Qm];
        return (0, em.jsx)(am.Fragment, {
          children: mm.render(Xm)
        }, `${mm.id}:${Xm}`)
      }))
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
  42679: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      i: () => gm,
      m: () => cm
    });
    var am = Qm(54);
    const Xm = new Set,
      Om = new Set;

    function nm() {
      for (const mm of Om) mm()
    }

    function gm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, am.useEffect)((() => mm ? function() {
        const mm = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Xm.add(mm), nm(), () => {
          Xm.delete(mm) && nm()
        }
      }(xm) : void 0), [mm, xm]), (0, am.useEffect)((() => {
        mm && nm()
      }), [mm, Qm])
    }

    function Ym() {
      const mm = [];
      for (const {
          element: Qm
        }
        of Xm) {
        var xm;
        if (null === Qm) return {
          anywhere: !0,
          boxes: []
        };
        const am = null === (xm = Qm.current) || void 0 === xm ? void 0 : xm.getBoundingClientRect();
        am && am.width > 0 && mm.push(am)
      }
      return {
        anywhere: !1,
        boxes: mm
      }
    }

    function cm(mm) {
      return Om.add(mm), () => {
        Om.delete(mm)
      }
    }
  },
  42756: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm
    });
    var am = Qm(54);
    const Xm = new Set;

    function Om(mm) {
      const xm = new Set(Array.from(mm.touches, (mm => mm.identifier)));
      for (const Qm of Xm) {
        for (const mm of Qm.ids) xm.has(mm) || Qm.ids.delete(mm);
        if (0 === Qm.ids.size) {
          Xm.delete(Qm);
          Qm.pressesOnPointerDown && "touchstart" === mm.type && Array.from(mm.changedTouches).some((mm => mm.target instanceof Node && Qm.element.contains(mm.target))) || Qm.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const gm of ["touchstart", "touchmove"]) window.addEventListener(gm, Om, {
        capture: !0,
        passive: !0
      });

    function nm(mm) {
      let {
        pressesOnPointerDown: xm = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Qm = (0, am.useRef)(mm);
      Qm.current = mm;
      const Om = (0, am.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: xm,
        release: () => {
          Qm.current()
        }
      });
      (0, am.useEffect)((() => {
        const mm = Om.current;
        return () => {
          Xm.delete(mm), mm.ids.clear()
        }
      }), []);
      const nm = mm => {
        const xm = Om.current;
        for (const Qm of Array.from(mm.changedTouches)) xm.ids.delete(Qm.identifier);
        0 === xm.ids.size && Xm.delete(xm)
      };
      return {
        onTouchStart: mm => {
          const xm = Om.current;
          xm.element = mm.currentTarget;
          for (const Qm of Array.from(mm.changedTouches)) Qm.target instanceof Node && mm.currentTarget.contains(Qm.target) && xm.ids.add(Qm.identifier);
          xm.ids.size > 0 && Xm.add(xm)
        },
        onTouchEnd: nm,
        onTouchCancel: nm
      }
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
  13638: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      e: () => Ym,
      i: () => gm
    });
    Qm(23);
    var am = Qm(2686),
      Xm = Qm(1872),
      Om = Qm(1851);
    const nm = mm => {
        var xm, Qm;
        return (0, Om.k)() && null !== (xm = null === (Qm = (0, Xm.d)()) || void 0 === Qm ? void 0 : Qm.getGlyphForNoaAction(mm)) && void 0 !== xm ? xm : null
      },
      gm = "controllerGlyph:",
      Ym = mm => mm.startsWith(gm);
    Om.d, am.f, am.d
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
  66400: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => CQ
    });
    const am = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Xm = Qm(54),
      Om = Qm(5094),
      nm = Qm(1349),
      gm = Qm.n(nm),
      Ym = Qm(16),
      cm = Qm(1851),
      Km = Qm(32),
      ym = Qm(1469),
      em = Qm(42663),
      Fm = Qm(1920),
      bm = Qm(23);
    var Vm = Qm(66403),
      Dm = Qm(66406);
    const um = 2 * Math.PI * 17;

    function Pm(mm, xm, Qm) {
      const {
        santaMarketMinX: am,
        santaMarketMinZ: Xm,
        santaMarketSize: Om
      } = mm;
      return (0, Dm.c)(xm, Qm, {
        mapMinX: am,
        mapMaxX: am + Om,
        mapMinZ: Xm,
        mapMaxZ: Xm + Om
      })
    }

    function tm(mm) {
      const xm = 100 / 3;
      return [mm % 3 * xm, Math.floor(mm / 3) * xm]
    }

    function Jm(mm, xm, Qm) {
      return function(mm, xm, Qm, am, Xm) {
        const Om = Qm / 3,
          nm = mm => Math.min(2, Math.max(0, Math.floor(mm / Om)));
        return 3 * nm(Xm - xm) + 2 - nm(am - mm)
      }(mm.santaMarketMinX, mm.santaMarketMinZ, mm.santaMarketSize, xm, Qm)
    }
    const Am = "secretSantaDistrictEntered",
      Zm = "data-here";
    class km {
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
      update(mm, xm, Qm, am, Xm) {
        const Om = performance.now(),
          nm = 100 / mm.santaMarketSize,
          gm = 4 + .008 * Math.min(1e3, Om - this.lastAt),
          Ym = Math.hypot(xm - this.lastLeft, Qm - this.lastTop) > gm * nm;
        this.lastLeft = xm, this.lastTop = Qm, this.lastAt = Om;
        const cm = Ym ? -1 : this.here,
          Km = function(mm, xm, Qm, am, Xm) {
            if (mm >= 0) {
              const xm = 100 / 3,
                [Om, nm] = tm(mm);
              if (Qm >= Om - Xm && Qm <= Om + xm + Xm && am >= nm - Xm && am <= nm + xm + Xm) return mm
            }
            return xm
          }(cm, am, xm, Qm, 1.5 * nm);
        if (Km !== this.here) {
          var ym, em, Fm;
          this.here = Km;
          const xm = mm.santaMarketDistricts[Km];
          cm >= 0 && Om - (null !== (ym = this.bannerAt[Km]) && void 0 !== ym ? ym : -1 / 0) >= 8e3 ? (this.bannerAt[Km] = Om, this.bannerSeq++, this.setBanner({
            key: xm,
            seq: this.bannerSeq,
            at: Om
          })) : (null !== (em = null === (Fm = this.getBanner()) || void 0 === Fm ? void 0 : Fm.key) && void 0 !== em ? em : xm) !== xm && this.setBanner(null)
        }
        var bm, Vm;
        this.here !== this.drawnHere && (null === (bm = this.drawnCell) || void 0 === bm || bm.removeAttribute(Zm), this.drawnCell = Xm.querySelector(`[data-district="${this.here}"]`), null === (Vm = this.drawnCell) || void 0 === Vm || Vm.setAttribute(Zm, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(mm) {
        null === mm && null === this.banner || (this.banner = mm, bm.k.LK(Am, mm))
      }
    }

    function om(mm, xm) {
      if (!mm || "none" === mm.santaHintState || null === mm.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === mm.santaHintState) return {
        kind: "lost"
      };
      var Qm;
      if (null !== mm.santaHintScarf) return {
        kind: "look",
        scarf: mm.santaHintScarf,
        hat: null !== (Qm = mm.santaHintHat) && void 0 !== Qm ? Qm : null
      };
      const am = null === xm || void 0 === xm ? void 0 : xm.santaMarketDistricts[mm.santaHintDistrict];
      return am ? {
        kind: "district",
        district: am
      } : {
        kind: "hunting"
      }
    }
    const Sm = {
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
      Tm = ["blend", "clues", "bells", "tree", "coal"],
      rm = "secretSantaGiftedTipNext";
    const dm = "secretSantaTipChanged";
    class sm {
      constructor() {
        this.shown = null, this.count = 0, this.xn = null, this.hideTimer = null
      }
      Dy(mm) {
        this.clearTimers(), this.xn = setTimeout((() => {
          var xm;
          this.xn = null;
          const {
            tip: Qm,
            next: am
          } = function(mm, xm) {
            if ("caught" === mm || "coaled" === mm) return {
              tip: mm,
              next: xm
            };
            const Qm = xm % Tm.length;
            return {
              tip: Tm[Qm],
              next: Qm + 1
            }
          }(mm, null !== (xm = Km.f.getItem(rm)) && void 0 !== xm ? xm : 0);
          "gifted" === mm && Km.f.setItem(rm, am), this.showNow({
            tip: Qm,
            id: ++this.count
          })
        }), 700)
      }
      show(mm) {
        this.clearTimers(), this.showNow({
          tip: mm,
          id: ++this.count
        })
      }
      showNaughty(mm, xm) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: om(mm, xm)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(mm) {
        this.set(mm), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(mm) {
        mm !== this.shown && (this.shown = mm, bm.k.LK(dm, mm))
      }
      clearTimers() {
        this.xn && (clearTimeout(this.xn), this.xn = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Gm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = mm, this.minSpanMs = xm, this.element = null, this.animation = null
      }
      bind(mm, xm, Qm) {
        this.element = mm, this.run(xm, Qm)
      }
      run(mm) {
        var xm;
        let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (xm = this.animation) || void 0 === xm || xm.cancel(), this.animation = null, !this.element || null === mm) return;
        const am = Math.max(1, Qm, this.minSpanMs),
          Xm = am - Qm,
          Om = mm => Math.max(0, Math.min(1, mm / am));
        this.animation = this.element.animate([this.at(Om(Math.max(0, mm) + Xm)), this.at(Om(Xm))], {
          duration: Math.max(1, mm),
          fill: "forwards"
        })
      }
    }

    function fm() {
      return new Gm((mm => ({
        opacity: .5 + .5 * mm
      })), 5e3)
    }
    class hm {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(mm, xm, Qm) {
        var am, Xm;
        this.forgetOldRoundTrips(mm);
        const Om = mm - this.lastPressAt;
        if (this.lastPressAt = mm, Om < this.quietMs() || this.awaitingTimedOut(mm) || "idle" !== this.state || Qm || mm < this.cooldownUntil || null === xm) return 0;
        const nm = Math.max(0, xm.awaySpeed) * ((null !== (am = this.averageRoundTrip) && void 0 !== am ? am : 300) / 1e3);
        return xm.distance + nm > 5 ? 0 : (this.state = "predicted", this.predictedAt = mm, 500 + (null !== (Xm = this.averageRoundTrip) && void 0 !== Xm ? Xm : 0))
      }
      Dy(mm, xm, Qm) {
        const am = xm > 0 || !Qm,
          Xm = "predicted" === this.state;
        return Qm && (this.cooldownUntil = mm + 1e3), am && Xm ? this.learnRoundTrip(mm, mm - this.predictedAt) : am && this.awaitingTimedOut(mm) && (this.timedOutPressAt = null), xm > 0 ? (this.state = "confirmed", Xm ? null : {
          kind: "start",
          ms: xm
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: Qm
        })
      }
      expired(mm) {
        var xm;
        return !("predicted" !== this.state || mm - this.predictedAt < 1200 + (null !== (xm = this.averageRoundTrip) && void 0 !== xm ? xm : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(mm, mm - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var mm;
        const xm = this.recentRoundTrips.reduce(((mm, xm) => {
          let {
            ms: Qm
          } = xm;
          return Math.max(mm, Qm)
        }), null !== (mm = this.averageRoundTrip) && void 0 !== mm ? mm : 0);
        return Math.max(300, xm > 0 ? 1.5 * xm + 300 : 1e3)
      }
      awaitingTimedOut(mm) {
        return null !== this.timedOutPressAt && mm - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(mm) {
        for (; this.recentRoundTrips.length > 0 && mm - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(mm, xm) {
        const Qm = Math.min(2e3, Math.max(0, xm));
        this.averageRoundTrip = null === this.averageRoundTrip ? Qm : this.averageRoundTrip + .3 * (Qm - this.averageRoundTrip), this.recentRoundTrips.push({
          at: mm,
          ms: Qm
        })
      }
    }
    const Um = "secretSantaHudChanged",
      Nm = "SecretSantaHudShown",
      wm = "SecretSantaMatchOrFinish",
      Im = "SecretSantaNaughtyLock",
      Em = ["Wrapping", "Naughty", "Cancelled"],
      Bm = {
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
    class pm {
      constructor(mm) {
        this.onWrapStart = mm, this.view = Bm, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Gm((mm => ({
          strokeDashoffset: 1 - mm
        }))), this.targetGlow = fm(), this.circleFade = fm(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new hm, this.district = new km, this.tips = new sm, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = mm => {
          this.map = mm, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = mm => {
          this.arrow = mm, this.drawnArrow = ""
        }, this.bindCountdown = mm => {
          this.countdown.bind(mm, this.hintMsLeft())
        }, this.bindTargetGlow = mm => {
          this.targetGlow.bind(mm, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = mm => {
          this.circleFade.bind(mm, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = mm => {
          var xm;
          this.stopRing(), this.ring = mm, this.ringFill = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".SecretSantaRingFill")) && void 0 !== xm ? xm : null;
          const Qm = this.view.naughtyEndsAt - performance.now();
          mm && Qm > 0 && this.runRing("Naughty", Qm)
        }, this.bindFlash = mm => {
          var xm;
          null === (xm = this.flashAnimation) || void 0 === xm || xm.cancel(), this.flashAnimation = null, this.flash = mm
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(mm) {
        this.district.reset(), this.tips.clear(), this.LK({
          ...this.view,
          market: mm,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(mm) {
        mm !== this.view.bells && this.LK({
          ...this.view,
          bells: mm
        })
      }
      receiveHint(mm) {
        const xm = this.view.hint,
          Qm = lm(this.view.nextHintAt, performance.now() + mm.santaHintNextInMs, 1e3),
          am = Qm > this.view.nextHintAt,
          Xm = !xm || xm.santaHintContract !== mm.santaHintContract || xm.santaHintDistrict !== mm.santaHintDistrict || xm.santaHintCircleX !== mm.santaHintCircleX || xm.santaHintCircleZ !== mm.santaHintCircleZ,
          Om = "hunting" === mm.santaHintState && (am || Xm) ? this.view.pulse + 1 : this.view.pulse;
        Om !== this.view.pulse && (this.targetFreshAt = performance.now()), this.LK({
          ...this.view,
          hint: mm,
          nextHintAt: Qm,
          pulse: Om
        }), this.restartCountdown()
      }
      receiveStatus(mm) {
        var xm, Qm;
        const am = performance.now(),
          Xm = lm(this.view.endsAt, am + mm.santaStatusMsLeft),
          Om = mm.santaStatusNaughtyMs > 0 ? lm(this.view.naughtyEndsAt, am + mm.santaStatusNaughtyMs) : 0,
          nm = 0 !== Om && 0 === this.view.naughtyEndsAt,
          gm = null !== (xm = mm.santaStatusTreeLitInMs) && void 0 !== xm ? xm : null,
          Ym = null === gm ? 0 : lm(this.view.treeLitAt, am + gm),
          cm = !0 === mm.santaStatusRush,
          Km = cm && 0 === this.view.rushBannerAt ? am : this.view.rushBannerAt;
        this.LK({
          ...this.view,
          status: mm,
          endsAt: Xm,
          naughtyEndsAt: Om,
          treeLitAt: Ym,
          rush: cm,
          rushBannerAt: Km,
          shown: mm.santaStatusMsLeft > 0
        }), this.scheduleEnd(Xm - am), nm ? (this.runRing("Naughty", mm.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === Om && null !== (Qm = this.ring) && void 0 !== Qm && Qm.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(mm, xm) {
        if (!this.view.shown) return;
        const Qm = this.wrap.press(mm, xm, this.view.naughtyEndsAt > mm);
        Qm > 0 && this.startWrapRing(Math.max(1, Qm - (performance.now() - mm)))
      }
      receiveWrap(mm, xm) {
        const Qm = this.wrap.Dy(performance.now(), mm, xm);
        "start" === (null === Qm || void 0 === Qm ? void 0 : Qm.kind) ? this.startWrapRing(Qm.ms): "end" === (null === Qm || void 0 === Qm ? void 0 : Qm.kind) && this.endWrapRing(Qm.done)
      }
      snowBlink() {
        var mm, xm, Qm;
        null === (mm = this.flashAnimation) || void 0 === mm || mm.cancel();
        this.flashAnimation = null !== (xm = null === (Qm = this.flash) || void 0 === Qm ? void 0 : Qm.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== xm ? xm : null
      }
      frame(mm, xm) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Qm,
          hint: am
        } = this.view;
        if (!this.view.shown || !Qm || !xm || !this.arrow || !this.map) return;
        const [Xm, Om] = Pm(Qm, xm[0], xm[2]), nm = Math.min(100, Math.max(0, Xm)), gm = Math.min(100, Math.max(0, Om)), Ym = Math.min(95, Math.max(5, nm)), cm = Math.min(95, Math.max(5, gm)), Km = Math.round(180 * function(mm) {
          return mm - Vm.g
        }(mm) / Math.PI), ym = `${Ym.toFixed(1)}% ${cm.toFixed(1)}% ${Km}`;
        ym !== this.drawnArrow && (this.drawnArrow = ym, this.arrow.style.left = `${Ym.toFixed(1)}%`, this.arrow.style.top = `${cm.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Km}deg)`), this.district.update(Qm, nm, gm, Jm(Qm, xm[0], xm[2]), this.map);
        const em = "hunting" === (null === am || void 0 === am ? void 0 : am.santaHintState) ? am : null,
          Fm = null !== em && function(mm, xm) {
            let [Qm, , am] = xm;
            const {
              santaHintCircleX: Xm,
              santaHintCircleZ: Om,
              santaHintCircleR: nm
            } = mm;
            return null !== Xm && null !== Om && nm > 0 && Math.hypot(Qm - Xm, am - Om) <= nm
          }(em, xm);
        Fm !== this.drawnInCircle && (this.drawnInCircle = Fm, this.map.toggleAttribute("data-in-circle", Fm))
      }
      dispose() {
        var mm;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(wm), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (mm = this.flashAnimation) || void 0 === mm || mm.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(Nm, Im), this.view = Bm
      }
      LK(mm) {
        this.view = mm, document.body.classList.toggle(Nm, mm.shown), document.body.classList.toggle(Im, mm.shown && 0 !== mm.naughtyEndsAt), mm.shown && (this.clearFinishEnd(), document.body.classList.add(wm)), bm.k.LK(Um, mm, !0)
      }
      scheduleEnd(mm) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.LK({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(wm)
          }), 13e3)
        }), mm)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var mm;
        return "hunting" === (null === (mm = this.view.hint) || void 0 === mm ? void 0 : mm.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const mm = this.hintMsLeft();
        this.countdown.run(mm), this.targetGlow.run(mm, this.targetFadeMs()), this.circleFade.run(mm, this.targetFadeMs())
      }
      runRing(mm, xm) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(mm);
        const [Qm, am] = "Wrapping" === mm ? [um, 0] : [0, um], Xm = [{
          strokeDashoffset: Qm
        }, {
          strokeDashoffset: am
        }], Om = this.ringFill.animate(Xm, {
          duration: xm,
          fill: "forwards"
        });
        this.ringAnimation = Om, "Naughty" === mm && (Om.onfinish = () => {
          this.ringAnimation === Om && this.stopRing()
        })
      }
      startWrapRing(mm) {
        this.runRing("Wrapping", mm), this.onWrapStart()
      }
      endWrapRing(mm) {
        const xm = this.ring;
        if (null === xm || void 0 === xm || !xm.classList.contains("Wrapping")) return;
        var Qm, am;
        mm ? null === (Qm = this.ringAnimation) || void 0 === Qm || Qm.finish() : null === (am = this.ringAnimation) || void 0 === am || am.pause();
        xm.classList.toggle("Cancelled", !mm);
        const Xm = xm.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: mm ? 1.6 : .8
        }], {
          duration: mm ? 350 : 300,
          easing: mm ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = Xm, Xm.onfinish = () => {
          this.ringEndAnimation === Xm && this.stopRing()
        }
      }
      stopRing() {
        var mm, xm, Qm;
        null === (mm = this.ringAnimation) || void 0 === mm || mm.cancel(), null === (xm = this.ringEndAnimation) || void 0 === xm || xm.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Qm = this.ring) || void 0 === Qm || Qm.classList.remove(...Em)
      }
    }

    function lm(mm, xm) {
      return 0 === mm || xm - mm > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? xm : Math.min(mm, xm)
    }
    var Mm = Qm(1375);
    const im = "secretSantaControlsShown",
      Wm = (0, Xm.memo)((function(mm) {
        let {
          controller: xm
        } = mm;
        const {
          isTouchScreen: Qm
        } = (0, Ym.s)(["isTouchScreen"]), am = (0, cm.x)(), {
          t: Om
        } = (0, ym.A)(), nm = (0, Fm.h)(Um, xm.getView()).shown, bm = (0, em.m)(), [Vm] = (0, Xm.useState)((() => {
          var mm;
          return null !== (mm = Km.f.getItem(im)) && void 0 !== mm ? mm : 0
        })), [Dm, um] = (0, Xm.useState)(Vm >= 2), [Pm, tm] = (0, Xm.useState)(!1), Jm = (0, Xm.useRef)(!1), Am = Qm && !am, Zm = !Dm && Pm && nm && !Am;
        return (0, Xm.useEffect)((() => {
          if (!nm || Pm || Dm) return;
          const mm = setTimeout((() => {
            tm(!0)
          }), 16500);
          return () => {
            clearTimeout(mm)
          }
        }), [nm, Pm, Dm]), (0, Xm.useEffect)((() => {
          !Zm || bm || Jm.current || (Jm.current = !0, Km.f.setItem(im, Vm + 1))
        }), [Zm, bm, Vm]), (0, Xm.useEffect)((() => {
          !Dm && Pm && nm && Am && (xm.tips.show("give"), Km.f.setItem(im, Vm + 1), um(!0))
        }), [Dm, Pm, nm, Am, xm, Vm]), (0, em.n)(Zm ? "secretSanta" : null, bm, (() => {
          um(!0)
        })), Zm ? (0, Mm.jsxs)("div", {
          className: gm()("ControlsTutorialDiv", {
            Covered: bm
          }),
          children: [(0, Mm.jsx)(em.i, {}), (0, Mm.jsx)(em.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Mm.jsx)(em.d, {
            header: Om("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), am && (0, Mm.jsx)(em.d, {
            header: Om("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var jm = Qm(63),
      qm = Qm(1835),
      zm = Qm(42751),
      Lm = Qm(7065);

    function Cm() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Rm = (0, Xm.memo)((function(mm) {
      let {
        controller: xm,
        aim: Qm
      } = mm;
      const am = (0, Fm.h)(Um, xm.getView()).shown,
        {
          clientEscMenuOptions: Om
        } = (0, Ym.s)(["clientEscMenuOptions"]),
        nm = Om.touchActionButtons ? zm.h.Context : zm.h.Primary,
        [gm, cm] = (0, Xm.useState)(Cm);
      return (0, Fm.d)(Lm.e, (() => {
        cm(Cm())
      })), am && null !== gm && void 0 !== gm && gm.isConnected ? (0, jm.createPortal)((0, Mm.jsx)(Hm, {
        aim: Qm,
        slot: nm
      }, nm), gm) : null
    }));

    function Hm(mm) {
      let {
        aim: xm,
        slot: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)();
      return (0, Mm.jsx)(zm.e, {
        ref: xm.bindKey,
        slot: Qm,
        className: "SecretSantaGiveKey",
        label: am("secretSantaHud:giveKey"),
        ...(0, zm.o)((mm => {
          mm && xm.press()
        })),
        children: (0, Mm.jsx)(qm.d, {
          name: "gift"
        })
      })
    }
    var mx = Qm(898);

    function xx(mm, xm, Qm) {
      const am = Qm[0] - mm[0],
        Xm = Qm[2] - mm[2],
        Om = Math.hypot(xm[0], xm[2]);
      let nm = mm[1];
      const gm = Om > 0 ? (am * xm[0] + Xm * xm[2]) / Om : 0;
      gm > 0 && (nm += xm[1] / Om * gm), nm = Math.max(Qm[1], Math.min(Qm[1] + 1.8, nm));
      const Ym = [am, nm - mm[1], Xm],
        cm = Math.hypot(Ym[0], Ym[1], Ym[2]),
        Km = Math.hypot(xm[0], xm[1], xm[2]);
      if (0 === cm || 0 === Km) return 0;
      const ym = (Ym[0] * xm[0] + Ym[1] * xm[1] + Ym[2] * xm[2]) / (cm * Km);
      return 180 * Math.acos(Math.max(-1, Math.min(1, ym))) / Math.PI
    }
    const Qx = [1, .82, .3],
      ax = mx.g.rF * mx.g.playerEyeToHeightRatio;
    class Xx {
      constructor(mm, xm) {
        this.api = mm, this.give = xm, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = mm => {
          this.key = mm, this.shownCheckedAt = -1 / 0, mm || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(mm, xm, Qm) {
        this.refreshShown();
        const am = this.shown && xm && !Qm ? this.wF(mm, xm) : null;
        this.setPicked(am), null !== am && this.drawRing(am)
      }
      press() {
        const mm = performance.now();
        null === this.picked || mm - this.lastSentAt < 300 || (this.lastSentAt = mm, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const mm = performance.now();
        if (mm - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = mm;
          const xm = this.key;
          this.setShown(null !== xm && null !== xm.offsetParent && "visible" === getComputedStyle(xm).visibility)
        }
      }
      setShown(mm) {
        mm !== this.shown && (this.shown = mm, document.body.classList.toggle("SecretSantaGiveKeyOn", mm))
      }
      wF(mm, xm) {
        const {
          api: Qm,
          drawn: am,
          eye: Xm
        } = this;
        return Xm[0] = xm[0], Xm[1] = xm[1] + ax, Xm[2] = xm[2], this.candidates.length = 0, Qm.forEachEntity((Om => {
            if (Qm.isLocalPlayer(Om) || !Qm.isEntityInteractable(Om) || !Qm.isEntityDrawn(Om) || !Qm.readDrawnPosition(Om, am)) return;
            const nm = Math.hypot(am[0] - xm[0], am[1] - xm[1], am[2] - xm[2]);
            if (nm > 5 || xx(Xm, mm.cameraDirection, am) > 90) return;
            const gm = this.feet[this.candidates.length] ??= [0, 0, 0];
            gm[0] = am[0], gm[1] = am[1], gm[2] = am[2], this.candidates.push({
              id: Om,
              feet: gm,
              distance: nm
            })
          })),
          function(mm, xm, Qm, am) {
            var Xm, Om;
            let nm = null,
              gm = 1 / 0;
            for (const Ym of Qm) {
              const Qm = xx(mm, xm, Ym.feet);
              Qm > 20 || (Qm < gm || Qm === gm && null !== nm && Ym.distance < nm.distance) && am(Ym) && (nm = Ym, gm = Qm)
            }
            return null !== (Xm = null === (Om = nm) || void 0 === Om ? void 0 : Om.id) && void 0 !== Xm ? Xm : null
          }(mm.cameraPosition, mm.cameraDirection, this.candidates, (mm => this.canSee(Xm, mm.feet)))
      }
      canSee(mm, xm) {
        const {
          api: Qm
        } = this, am = xm[0] - mm[0], Xm = xm[1] + 1.2 - mm[1], Om = xm[2] - mm[2], nm = Math.ceil(Math.hypot(am, Xm, Om) / .25);
        for (let gm = 1; gm < nm; gm++) {
          const xm = gm / nm;
          if (Qm.isSolidToPlayerBlockId(Qm.getBlockId(Math.floor(mm[0] + am * xm), Math.floor(mm[1] + Xm * xm), Math.floor(mm[2] + Om * xm)))) return !1
        }
        return !0
      }
      setPicked(mm) {
        var xm, Qm;
        mm !== this.picked && (this.picked = mm, null === (xm = this.key) || void 0 === xm || null === (Qm = xm.firstElementChild) || void 0 === Qm || Qm.classList.toggle("Lit", null !== mm), null === mm && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(mm) {
        const {
          anchor: xm
        } = this;
        if (!this.api.readDrawnPosition(mm, xm)) return;
        xm[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const mm = [],
            xm = [];
          for (let Qm = 0; Qm < 40; Qm++) {
            const am = Qm / 40 * Math.PI * 2,
              [Xm, Om] = [Math.cos(am), Math.sin(am)];
            mm.push(.48 * Xm, 0, .48 * Om, .66 * Xm, 0, .66 * Om);
            const [nm, gm] = [2 * Qm, 2 * Qm + 1], [Ym, cm] = [(Qm + 1) % 40 * 2, (Qm + 1) % 40 * 2 + 1];
            xm.push(nm, gm, cm, nm, cm, Ym, nm, cm, gm, nm, Ym, cm)
          }
          return {
            positions: mm,
            indices: xm
          }
        }(), {
          rgb: Qx,
          alpha: .9
        }, xm));
        const Qm = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = Qm, this.ringScale[2] = Qm, this.api.setGameMesh(this.ring, {
          anchor: xm,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var Ox = Qm(42764),
      nx = Qm(7309),
      gx = Qm(1391),
      Yx = Qm(1523),
      vx = Qm(42781);
    const cx = (0, Xm.memo)((function(mm) {
      let {
        controller: xm,
        naughtyEndsAt: Qm
      } = mm;
      return (0, Mm.jsxs)("div", {
        ref: xm.bindRing,
        className: "SecretSantaRing",
        children: [(0, Mm.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Mm.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Mm.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: um,
              strokeDashoffset: um
            }
          })]
        }), Qm > 0 && (0, Mm.jsx)(Kx, {
          endsAt: Qm
        })]
      })
    }));

    function Kx(mm) {
      let {
        endsAt: xm
      } = mm;
      const {
        t: Qm
      } = (0, ym.A)(), am = (0, vx.e)(xm);
      return am <= 0 ? null : (0, Mm.jsxs)(Yx.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Mm.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Mm.jsx)(qm.d, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Qm("secretSantaHud:naughty")]
        }), (0, Mm.jsx)("span", {
          children: Qm("secretSantaHud:naughtyWait", {
            seconds: am
          })
        })]
      })
    }
    const yx = "user-magnifying-glass",
      ex = "eyes",
      Fx = "tree-christmas",
      bx = {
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

    function Vx(mm) {
      return mm && bx[mm] || "snowflake"
    }
    const Dx = "SecretSantaDistrictBanner",
      ux = {
        animationDuration: "2200ms"
      },
      Px = (0, Xm.memo)((function(mm) {
        let {
          controller: xm
        } = mm;
        const {
          t: Qm
        } = (0, ym.A)(), am = (0, Fm.h)(Am, xm.district.getBanner()), [Om, nm] = (0, Xm.useState)(null), Ym = function(mm) {
          const [xm, Qm] = (0, Xm.useState)(-1);
          return (0, Xm.useEffect)((() => {
            if (!mm) return;
            const {
              seq: xm,
              element: am
            } = mm, Xm = () => {
              const mm = null === am.nextElementSibling;
              return mm && Qm(xm), mm
            };
            if (Xm() || !am.parentElement) return;
            const Om = new MutationObserver((() => {
              Xm() && Om.disconnect()
            }));
            return Om.observe(am.parentElement, {
              childList: !0
            }), () => {
              Om.disconnect()
            }
          }), [mm]), xm
        }(Om);
        return am && am.seq !== Ym ? (0, Mm.jsxs)(Yx.e, {
          level: 3,
          surface: "hud",
          className: gm()(Dx, `District-${am.key}`),
          style: ux,
          onAnimationEnd: mm => {
            mm.target === mm.currentTarget && nm({
              seq: am.seq,
              element: mm.currentTarget
            })
          },
          children: [(0, Mm.jsx)(Yx.e, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Mm.jsx)(qm.d, {
              name: Vx(am.key)
            })
          }), Qm(`secretSantaHud:district_${am.key}`)]
        }, am.seq) : null
      }));
    var tx = Qm(2762),
      Jx = Qm(1513);
    const Ax = "\x01",
      Zx = "\x02";

    function kx(mm) {
      let {
        scarf: xm,
        className: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)();
      return (0, Mm.jsxs)("span", {
        className: gm()("SecretSantaScarf", `Scarf-${xm}`, Qm),
        children: [(0, Mm.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), am(`secretSantaHud:scarfName_${xm}`)]
      })
    }
    const ox = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA9mSURBVHic7Z1bbBzXecd/Z2b2Tu0sL6Luomj5EtuyIyuNaFu24zoJDAeIgxoOEgF5cF7aoA9N0YfAaVEkRRAU8EtbIH0o2qAFGtRI6xcngC+xYyduZIFB4kvDWKFki16JomiSu+Tscnd2dmfm9GFnyd3lrrj3XVn8AwSx3DkzZ77/zHe+6yHsoK8Q/Z5AEwgODQ3dpCjKJHBCCHEfcBA4BFwGzkop/1cIcQ64aBjGar8n3AgGnoBwOLxP07QnhRCPAXcAE9sMiQsh5qWUPwF+bhjGb3s01Zag9nsC10I0Gr1ZVdXvCCG+ADwIxBoYFgMOA7cARwKBQMayrPd7MN2WMLAEhMPhfYqifMkT/vEWThEDIkKIS8FgMGdZ1tUuTLNtaL28mK7rNwE3CSGOSSmngL2eoK5KKc8Cb7muO7e+vv6eoijDntqpEL4eVTg1FeT+kyEemApy6IDGmekcL76a4cx0jktX7PLDjwghHpdSXozFYocApJRZx3Hm19fXLwK5Xt5/LXR9DdB1fRh4EngEuK8RHQ6cBV4D/qZ0/C1HfTzznVFOnggSCNSetmm6vP07ix/8m8HPXjfLz1d9zTjwnhDiZ1LKGW/RvtiB220aXX0DIpHIXiHEt6WUx4GHGhw24f3sLxfcrojCnnGF+HweVYFQSCEcUljPuCSSNolVG9OUxeuGRfX5al5DSvmYR8azsVjsx2tra++0ectNo2sEeE/+F5sUfjnqjnFcWM+4rGdcLnxgtTfRIhlPSynvj8Vi3+w1Cd18A4Y9tbNFkKemgpyaCnHqZBA9qvCr6Rxv/trkhVeyXZlIad0AODOdw0i5tQ57SEr5FV3XU71UR10jQEo57jlLAOzbo/LMd0d59JEIilJ57LHb/XzjqSgFW/LTF9f56+8nWUnUFFJDiO4SfOHz4Y2F+tjt/orvZ87leeHVLGemTc5MV6zDp6WUzwPXPwGKogSllBv6d98ejaOTGu/PWQT8gnBIIeTp8OSqTSJpk0q7BAIwNqK2RcCXH4+wZ9xHKCQYiqi4Lhukm6ZLTBc8+scB/ui4SiLp8IcLhdLQCUVRgu3eezPoqRlagpWXWHmHVcPphA6viYItKaQlqfQmkfML+Y2FelCgNHDMxwKm6Q6c8LmRCBhUtK2CwuHwPlVVb1JV9TYp5ZQQ4k4p5QHgSmem+PFGywREo9GvCSEe9LzbQ1LKGEXrB+/3kQ7O82OLlgjQdf37Xozm/gYjlDuog6YJiEajXwMeaNG77QmiUZXxMY2s6WKaLk6VRSvzEplxcDMuMte6udsJNE2Ap3a2CP/Y7X4e8KKUx+7wc2Y6x5ueo1MVoew6NE0Q01ViejHavp5xmXs/hz2fR2ZcZL7MGnJ6OrUtaEUFPVr+4Z/+fpTPPxxhfKwytXD4iSFOPzEEwC/PmLzyi0x7M20Cti1ZXLIrHDw34+Ku9lnaNdAKARXRxU/fE2DNsMlkHEKhoofrurC0YpNM2iS8m96/r3e5n7l4nrl4vmfXawcd84TLPc9B9DgHFTuOWJ/Rl1jQ9YBqBxMYB5aklPPlqdN2r9MzAj73mTATB/2YObeuedhLZC3J7ILLSrpiEnHXdQ/quv4v1Q5mCUIUs22qqsZ1XT8rhJiWUs4YhvFqK/Po6RsQCAgCgaJ5mEjazC8UGhjVGZiWZGbO4fxVh9kFl8srNdl/WQhxukEHs5TWvE8I8XwsFju0trb2783Oq20CZNZFhLdfSrIph/MfWBWWUTeRNSXnzheYvVDg3AWbS/Pb+iJvAJ9owcGckFL+BfCGruuXm30T2iag8LscBARKVEHZpSKiRXPTzbjIdQeZKdrgl8Y11D2+di/XEF5+Pcd/Pdew37EGvAnMA39a/WW5g3npin2t1OlDwGeB3hIAgCVxlx3c5eKTnU/Y2Pn+KfgGTeC1Uk2pEOKclPIvS1+cPBHgz57SefhUCD1a+XZ/46koeLnln7y0zg9/lC7/+jTw7WbmeiNZQeUCn3YcZ9ZxnIvZbPZqLBb7brmDedcdfm6/VWPNsMnnlbISGIdE0iGxarOecXjoPj8//FHFNbaredqCG4IAIcTfOY7zSkngjY4rT52aptsVo+GGIAAgnU6f6fccaqGvBIRCoq8hC6947Ka+TaDXBIRCgnCwqFNDoeLi1q2qiO2g6/q3vMLdg+XlM71GKwRUFLt+9R9SHJ/UOD6hcXxSY29s02qYXXA4v+Ayu+ASGXP4wTNDnZp3W9B1/cfAyUFIm7ZCwLPA06UPi2suL72d56W3i+Hfm/eq+DQ4N1/pbJ0YG4zlRtf1bwEngb4LnxYJeMZz1Wt6jO8vtuflappgbFSFC90JU3hqp0L4hw9oxZ6DqRCnpoIcPqBhWbIiblWCNIuOZcnBbBdNE2AYxmokEvmKpmnf9ByPtvSnpglGR1RGhzVGR1Siu1QefWQXl67YFY0XnYKU8mD55xf/ey+33ewnFFLwaZtl7aW4laKAZUmSiwXy7+XA6azR0JJeyGQyi7quPwM8B0wCU0KI+7yba5gQVYG77ggyFFG2CODwAY3dj4V58N4AiaTN67/qGAkV89OjCotLxThRqWZ1PeOSWLVJJB1suyhwN+N2XPi0YwV5baC/9X6e83q6hhVFiZYKXKWUr1/rHOV1/gA+TRAKCT5aqmy4APD7r3GiDqHkePUyo9exldHzMDe8zFgs9nCz5yilNXsZpu43boiUpJTyKV3Xpa7rA5eovm4IGNYV1NZn2zdHazsMhnHeAD51PMjRycCGebieKZqI/cDllaJzef7qFpM73uy5rhsCSnBdudEZabZBQMn2j+5SME1Jwa6vnaTpsjxf4NmXLWYXXLJW3WOfbXYefSVAWhKZchBRFVGn91c6xWMun5dbrJNQ6NptzuXNgOVNeocOahw+UHnr5Y6XsCTOir3pbDmSpQWHt+eu6WS+4TjOfzZz//SbACwX+6JXwVaW1nRTXipzfbN4NjMuUdXGUppffWKIf/3HPRV/M02XxSWbo5Mq4ZCgYMsNv8M0XRKrDotLBRJJh9z7VjNebhx4VlGUFwzDaLpMZXBUUFla077aXlnhoQNbb8tIO1v6xnyaYO6S1arN/wsp5WulGqFWhM9AEdACfJogPKzUrLJIeNUXpSqMUEhwcH+lN1ewZVsOVyqV+l7Lgz10hQAv0dF1+DTBvZ+OQJnAR4dVRkc0EslieOFai+sgoCMElGWWquNCPYFpupg5iWm6vLuQ55N3hhgd0Rgd0bj1aICCLTfK1AcNLROg6/qn6gXiSn1i3UKpw2XVcHgtt7X91MpXfvZpAn2X2hYBifSWe1ps+WRlaImAaDT6mJcPOO1VhrV4dYGtgrZNCkFRBGoBnKuFCsvIjSi4+ta+g+WVoo9QKicJBZt3oRNpyexCsYzxnQ+dats/7hVytY2mCfCe/KcbKeGrTnTsHlGKCY6cLNrbYYUrwyqaI9kdUhjRBNlFG0URhPyCsF8QCigENEFi3SHZREljdaS1mTDGP79s8dZM/YCglPJ1IcR042esj1begCfrCb9WZqkapWT8muFw+Uqeo5N+Du73MxTZlFDo52kyH3W2r6yZSuzstesE3hBCzBqG8Vz7s2qNgNPlH558fIjPnKov8BJS6c2qsvJExy1HAywsFjZyAeGQguMOpOUSB/4HmO6U8OlEj9hf/XmUgF8QChRf+XBIQVHqC7weyp2kQv1YS7/wZWDOMIzfd3qfuY6YoeUlfAzoriTtQAixsra21pX9RwcyH6CElW0fDdUnCNawgLqFbjmXAxmKUCf8qBN+ZNbFTTm4qw6q5RLd5yM8phEZ0wjqat2C2eX/GycaHcOvp/DrBlqkvR5lKeV/CCHmdV0/C0wDc53aHnkgCShBhBXUsIK618f47Y2Pcx0NKzmKlRwFQA1Y+HUDv27g0w3UQG0zZyXhcu5CgZXkFnN3witfPOV9jgsh5qPR6MtlDXst7UPaKAHlG2d3DD5bkjOcrqsSxwpgLo1jLo2DR0hgNIE/auAzQcvHuHRZ8Mu3FpmJLzeyXdqElHJCCHGKzYa996o2n22IkLoZjRq73NbcdPXNl/ZvGVtvEfbZkmBBErQhWJAoLly4mscfVjZUS2RMw9dAzxleDKiWCvJ9NEFIHm3oHLWQyRWYiS/x69kFZuLLLK01rcLipUaQ7TaGrSBA1/XPbSfwatxy1MeJu/3cc1eAE3f7GRpSNghQCkNo+WG0fIyALYmKd7eMv1Aj9j+y5x6G9oI/WlQbok6soh4BweVP4He2PhitYmktw0x8md/HlztCSHkj3wYBsVjs68BxKeWXGq0iiAR9HJsY586J3Uzdtp/xWAQtkqGgpJHZGIqzuQGhJlbZpf5myzlqEaDH7sXnG90cG8kQHEng11P4dGPj79UECFdDzccIpm+tuHansbSWYXp2wSNkiUyu4TqmuBDieeCdUkurwHvygb/dLr5TLvBjE7uZ3Nv4Xk3tEFANv24QGEni+NKsLIGWH0bND6Pa/Sl/n1tcK3tDGiLkDeB7hmG8WlqEP1tP+McmdnPsyKbQBwF5Qydv6ACE+z0ZYHJvjMm9Mb44dQvAJhkfLjETX641ZKOltfQGfFiudv7k/ts4cfO+jgpcESYR9V00Kto6t7wBmhZlaNcn0bRox67db8zElzn73mVe+M0H5X+OG4ZxpPQGVOj8R+6eQAjBSipL0KcS8Gn4tPZMRVeGSNv3IrDRRBJNWUUTq2haAZ9vtPjjH0GI3jRzdxuZXJ5U1iKVyWHmLI5NjFUTMMG1/AApJTmrQM4q6jMhBAG/RtCnEvT70FqsE5RoFOQ4Badok8d6kj3uPqyCTTJtksrkSGUt7Abj3w17wpWE5FBVhYBPI+C9Ia0Scr3CKtikMhZGNkcqY2EVWstftByKcByXrJMn6/l65YSEAj4UMfD/oKkp2I7LatpsW+DV6FgsqJyQ1bSJT1M33xC/dt0RYjvuhg5PZS0yue7sQde1YFzBdijYDuvev3IpERIKaAR8gxkDTGUtkqlsVwVejZ5JYpOQYiQy4NMI+DfXkH6g9IQb3u9+oG+PolWwK/RoMODrmMlbD+WmYTJtNjCi+xgYXVDP5G2HkHKBN2Ma9hIDQ0A5avkgoYBvW5O33DRcTZsDKfBqDCQB1ZBSks3VNnmzuULHTcNe4rogoBrlJu/lZaOBEYOLG8t9HUDsENBn7BDQZ+wQ0GfsENBn7BDQZ+wQ0GfsENBn7BDQZ+wQ0GfsENBn7BDQZ+wQ0GfsENBn7BDQZ/w/OBa5EPIaUpcAAAAASUVORK5CYII="
    };

    function Sx(mm) {
      let {
        hat: xm,
        className: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)();
      return (0, Mm.jsxs)("span", {
        className: gm()("SecretSantaHat", `Hat-${xm}`, Qm),
        children: [(0, Mm.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: ox[xm],
          alt: "",
          draggable: !1
        }), am(`secretSantaHud:hatName_${xm}`)]
      })
    }

    function Tx(mm) {
      let {
        district: xm,
        className: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)();
      return (0, Mm.jsxs)("span", {
        className: gm()("SecretSantaDistrictName", void 0 !== xm && `District-${xm}`, Qm),
        children: [(0, Mm.jsx)(qm.d, {
          name: Vx(xm)
        }), " ", void 0 !== xm ? am(`secretSantaHud:district_${xm}`) : "?"]
      })
    }

    function rx(mm) {
      let {
        scarf: xm,
        hat: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)();
      return (0, Mm.jsx)(Mm.Fragment, {
        children: dx(am("secretSantaHud:lookName", {
          scarf: Ax,
          hat: Zx
        }), (0, Mm.jsx)(kx, {
          scarf: xm
        }), (0, Mm.jsx)(Sx, {
          hat: Qm
        }))
      })
    }

    function dx(mm) {
      for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
      const Om = [];
      return mm.split(Ax).forEach(((mm, xm) => {
        xm > 0 && Om.push(Qm[0]), mm.split(Zx).forEach(((mm, xm) => {
          xm > 0 && Om.push(Qm[1]), Om.push(mm)
        }))
      })), Om.map(((mm, xm) => (0, Mm.jsx)(Xm.Fragment, {
        children: mm
      }, xm)))
    }
    const sx = {
        circle: {
          icon: yx,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: yx,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Fx,
          text: "secretSantaHud:targetLit"
        }
      },
      Gx = (0, Xm.memo)((function(mm) {
        var xm, Qm, am;
        let {
          controller: Om,
          market: nm,
          hint: Ym,
          nextHintAt: cm,
          pulse: Km,
          rush: em
        } = mm;
        const {
          t: Fm
        } = (0, ym.A)(), bm = (0, tx.k)("hiddenPlayerNames"), Vm = null !== (xm = null === Ym || void 0 === Ym ? void 0 : Ym.santaHintState) && void 0 !== xm ? xm : "none", Dm = null !== (Qm = null === Ym || void 0 === Ym ? void 0 : Ym.santaHintTargetName) && void 0 !== Qm ? Qm : null, um = null !== Dm && (0, Mm.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Jx.h)(Dm, bm)
        }), Pm = "hunting" === Vm && null !== Ym, tm = Pm && !0 === Ym.santaHintTreeLit, Jm = function(mm, xm) {
          const [Qm, am] = (0, Xm.useState)(null);
          xm && (null === Qm || void 0 === Qm ? void 0 : Qm.contract) !== mm && am({
            contract: mm,
            until: performance.now() + 1e4
          });
          const Om = (null === Qm || void 0 === Qm ? void 0 : Qm.contract) === mm ? Qm.until : 0,
            nm = (0, vx.e)(Om);
          0 !== Om && 0 === nm && am({
            contract: mm,
            until: 0
          });
          return xm && nm > 0
        }(null !== (am = null === Ym || void 0 === Ym ? void 0 : Ym.santaHintContract) && void 0 !== am ? am : 0, Pm && Ym.santaHintCircleR > 0 && !tm && !em), Am = Pm && !0 === Ym.santaHintCatchUp, Zm = om(Ym, nm);
        let km, Sm = `${Vm}-${null!==Dm&&void 0!==Dm?Dm:""}`;
        if ("noGiftee" === Zm.kind) km = Fm("secretSantaHud:finding");
        else if ("lost" === Zm.kind) km = (0, Mm.jsxs)(Mm.Fragment, {
          children: [(0, Mm.jsx)(qm.d, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", dx(Fm("secretSantaHud:lostLine", {
            name: Ax
          }), um)]
        });
        else if ("look" === Zm.kind) {
          var Tm;
          Sm += `-scarf-${Zm.scarf}-${null!==(Tm=Zm.hat)&&void 0!==Tm?Tm:""}`, km = dx(Fm("secretSantaHud:lookingFor", {
            name: Ax,
            clue: Zx
          }), um, (0, Mm.jsx)(hx, {
            scarf: Zm.scarf,
            hat: Zm.hat
          }))
        } else {
          const mm = "district" === Zm.kind ? Zm.district : void 0;
          Sm += `-district-${null!==mm&&void 0!==mm?mm:"?"}`, km = dx(Fm("secretSantaHud:findIn", {
            name: Ax,
            district: Zx
          }), um, (0, Mm.jsx)(Tx, {
            district: mm,
            className: "SecretSantaClueChip"
          }))
        }
        const [rm, dm] = (0, Xm.useState)({
          key: Sm,
          pulse: Km
        });
        rm.key !== Sm && dm({
          key: Sm,
          pulse: Km
        });
        const sm = rm.key === Sm && Km !== rm.pulse;
        return (0, Mm.jsxs)(Yx.e, {
          level: 3,
          surface: "hud",
          className: gm()("SecretSantaTarget", `State-${Vm}`),
          children: [km, "hunting" === Vm && (0, Mm.jsxs)(Mm.Fragment, {
            children: [(0, Mm.jsx)(fx, {
              controller: Om,
              nextHintAt: cm,
              note: tm ? "lit" : Jm ? Am ? "catchUp" : "circle" : null
            }), sm && (0, Mm.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Km)]
          })]
        }, Sm)
      }));

    function fx(mm) {
      let {
        controller: xm,
        nextHintAt: Qm,
        note: am
      } = mm;
      const {
        t: Om
      } = (0, ym.A)(), nm = (0, vx.e)(Qm), [gm, Ym] = (0, Xm.useState)(null), [cm, Km] = (0, Xm.useState)(null);
      (0, Xm.useLayoutEffect)((() => {
        if (!gm) return;
        const mm = () => {
          const mm = gm.offsetWidth,
            xm = gm.offsetHeight;
          Km((Qm => Qm && Qm.width === mm && Qm.height === xm ? Qm : {
            width: mm,
            height: xm
          }))
        };
        mm();
        const xm = new ResizeObserver(mm);
        return xm.observe(gm), () => {
          xm.disconnect()
        }
      }), [gm]);
      return (0, Mm.jsxs)(Mm.Fragment, {
        children: [(0, Mm.jsx)("div", {
          ref: Ym,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: cm && cm.width > 8 && cm.height > 8 && (0, Mm.jsx)("svg", {
            viewBox: `0 0 ${cm.width} ${cm.height}`,
            children: (0, Mm.jsx)("path", {
              ref: xm.bindCountdown,
              d: `M${cm.width/2} 2H${cm.width-2}V${cm.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === am ? (0, Mm.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Mm.jsx)(qm.d, {
            name: "arrows-rotate"
          }), " ", Om("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, nm)
          })]
        }) : (0, Mm.jsx)(Ux, {
          kind: am
        }, am)]
      })
    }

    function hx(mm) {
      let {
        scarf: xm,
        hat: Qm
      } = mm;
      return (0, Mm.jsxs)(Mm.Fragment, {
        children: [(0, Mm.jsx)(kx, {
          scarf: xm,
          className: "SecretSantaClueChip"
        }), null !== Qm && (0, Mm.jsxs)(Mm.Fragment, {
          children: [(0, Mm.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Mm.jsx)(Sx, {
            hat: Qm,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Ux(mm) {
      let {
        kind: xm
      } = mm;
      const {
        t: Qm
      } = (0, ym.A)(), {
        icon: am,
        text: Xm
      } = sx[xm];
      return (0, Mm.jsxs)("div", {
        className: gm()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${xm}`),
        children: [(0, Mm.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Mm.jsx)(qm.d, {
            name: am
          })
        }), " ", Qm(Xm)]
      })
    }
    const Nx = "SecretSantaTip",
      wx = (0, Xm.memo)((function(mm) {
        let {
          controller: xm
        } = mm;
        const {
          t: Qm
        } = (0, ym.A)(), am = (0, Fm.h)(dm, xm.tips.getShown());
        return am ? (0, Mm.jsxs)(Yx.e, {
          level: 3,
          surface: "panel",
          className: gm()(Nx, {
            Naughty: "naughty" === am.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, Mm.jsx)(Yx.e, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, Mm.jsx)(qm.d, {
              name: Sm[am.tip]
            })
          }), (0, Mm.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === am.tip ? (0, Mm.jsxs)(Mm.Fragment, {
              children: [(0, Mm.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: Qm("secretSantaHud:naughty")
              }), (0, Mm.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, Mm.jsx)(Ix, {
                  clue: am.clue
                })
              }), (0, Mm.jsx)("span", {
                className: "SecretSantaTipRule",
                children: Qm("secretSantaHud:naughtyRule")
              })]
            }) : (0, Mm.jsxs)(Mm.Fragment, {
              children: [(0, Mm.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, Mm.jsx)(qm.d, {
                  name: "lightbulb"
                }), " ", Qm("secretSantaHud:tipTitle")]
              }), (0, Mm.jsx)("span", {
                className: "SecretSantaTipLine",
                children: Qm(`secretSantaHud:tip_${am.tip}`)
              })]
            })
          })]
        }, am.id) : null
      }));

    function Ix(mm) {
      let {
        clue: xm
      } = mm;
      const {
        t: Qm
      } = (0, ym.A)();
      switch (xm.kind) {
        case "look":
          return (0, Mm.jsx)(Mm.Fragment, {
            children: dx(Qm("secretSantaHud:naughtyLook", {
              clue: Ax
            }), null === xm.hat ? (0, Mm.jsx)(kx, {
              scarf: xm.scarf
            }) : (0, Mm.jsx)(rx, {
              scarf: xm.scarf,
              hat: xm.hat
            }))
          });
        case "district":
          return (0, Mm.jsx)(Mm.Fragment, {
            children: dx(Qm("secretSantaHud:naughtyDistrict", {
              district: Ax
            }), (0, Mm.jsx)(Tx, {
              district: xm.district
            }))
          });
        case "hunting":
          return (0, Mm.jsx)(Mm.Fragment, {
            children: Qm("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, Mm.jsx)(Mm.Fragment, {
            children: Qm("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, Mm.jsx)(Mm.Fragment, {
            children: Qm("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return xm
      }
    }
    var Ex = Qm(2659);
    const Bx = "SecretSantaNextStep",
      px = (0, Xm.memo)((function(mm) {
        let {
          controller: xm
        } = mm;
        const {
          status: Qm,
          hint: am,
          market: Xm,
          bells: Om
        } = (0, Fm.h)(Um, xm.getView()), nm = function(mm, xm, Qm, am) {
          if (!0 !== (null === mm || void 0 === mm ? void 0 : mm.santaStatusFirstMatch)) return null;
          if (0 !== am) return {
            kind: "santaClose"
          };
          if ("lost" === (null === xm || void 0 === xm ? void 0 : xm.santaHintState)) return {
            kind: "lost"
          };
          if (!xm || "hunting" !== xm.santaHintState || null === xm.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== xm.santaHintScarf) return {
            kind: "look",
            scarf: xm.santaHintScarf
          };
          const Xm = null === Qm || void 0 === Qm ? void 0 : Qm.santaMarketDistricts[xm.santaHintDistrict];
          return Xm ? {
            kind: "district",
            district: Xm
          } : {
            kind: "blend"
          }
        }(Qm, am, Xm, Om);
        return nm ? (0, Mm.jsxs)(Yx.e, {
          level: 3,
          surface: "hud",
          className: gm()(Bx, {
            Danger: "santaClose" === nm.kind
          }),
          children: [(0, Mm.jsx)(qm.d, {
            name: "santaClose" === nm.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, Mm.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, Mm.jsx)(lx, {
              step: nm
            })
          })]
        }) : null
      }));

    function lx(mm) {
      let {
        step: xm
      } = mm;
      const {
        t: Qm
      } = (0, ym.A)(), {
        isTouchScreen: am
      } = (0, Ym.s)(["isTouchScreen"]), Xm = (0, cm.x)();
      switch (xm.kind) {
        case "santaClose":
          return (0, Mm.jsx)(Mm.Fragment, {
            children: Qm("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, Mm.jsx)(Mm.Fragment, {
            children: Qm("secretSantaHud:stepLost")
          });
        case "district":
          return (0, Mm.jsx)(Mm.Fragment, {
            children: dx(Qm("secretSantaHud:stepDistrict", {
              district: Ax
            }), (0, Mm.jsxs)("span", {
              className: gm()("SecretSantaDistrictName", `District-${xm.district}`),
              children: [(0, Mm.jsx)(qm.d, {
                name: Vx(xm.district)
              }), " ", Qm(`secretSantaHud:district_${xm.district}`)]
            }))
          });
        case "look":
          return am && !Xm ? (0, Mm.jsx)(Mm.Fragment, {
            children: dx(Qm("secretSantaHud:stepLookTouch", {
              clue: Ax,
              give: Qm("secretSantaHud:giveKey")
            }), (0, Mm.jsx)(kx, {
              scarf: xm.scarf
            }))
          }) : (0, Mm.jsx)(Mm.Fragment, {
            children: dx(Qm("secretSantaHud:stepLookKey", {
              clue: Ax,
              key: Zx
            }), (0, Mm.jsx)(kx, {
              scarf: xm.scarf
            }), (0, Mm.jsx)(Ex.d, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, Mm.jsx)(Mm.Fragment, {
            children: Qm("secretSantaHud:stepBlend")
          });
        default:
          return xm
      }
    }
    const Mx = "SecretSantaRushBanner",
      ix = {
        animationDuration: "4500ms"
      },
      Wx = (0, Xm.memo)((function(mm) {
        let {
          shownAt: xm
        } = mm;
        const {
          t: Qm
        } = (0, ym.A)(), am = (0, vx.e)(0 === xm ? 0 : xm + 4500);
        return 0 === xm || 0 === am ? null : (0, Mm.jsxs)(Yx.e, {
          level: 3,
          className: Mx,
          style: ix,
          children: [(0, Mm.jsx)(Yx.e, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, Mm.jsx)(qm.d, {
              name: "bells"
            })
          }), (0, Mm.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, Mm.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: Qm("secretSantaHud:rushTitle")
            }), (0, Mm.jsx)("span", {
              className: "SecretSantaRushLine",
              children: Qm("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function jx(mm) {
      let {
        litAt: xm,
        hunters: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)(), Xm = (0, vx.e)(xm);
      return (0, Mm.jsxs)("span", {
        className: gm()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Xm <= 0
        }),
        children: [(0, Mm.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Mm.jsx)(qm.d, {
            name: Fx
          })
        }), " ", Xm > 0 ? am("secretSantaHud:treeLightsOn", {
          seconds: Xm
        }) : am(Qm > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function qx(mm) {
      let {
        on: xm
      } = mm;
      return (0, Mm.jsx)("span", {
        className: gm()("SecretSantaTreeLightString", {
          On: xm
        }),
        "aria-hidden": "true"
      })
    }
    const zx = (0, Xm.memo)((function(mm) {
      var xm, Qm;
      let {
        controller: Xm,
        market: Om,
        hint: nm,
        pulse: Ym,
        treeLightsOn: cm,
        santaDistricts: Km
      } = mm;
      const {
        t: em
      } = (0, ym.A)(), Fm = null !== (xm = null === nm || void 0 === nm ? void 0 : nm.santaHintState) && void 0 !== xm ? xm : "none", bm = "hunting" === Fm && nm ? nm.santaHintDistrict : -1, Vm = null !== (Qm = null === Om || void 0 === Om ? void 0 : Om.santaMarketDistricts) && void 0 !== Qm ? Qm : am, Dm = "hunting" === Fm && Om && nm ? function(mm, xm) {
        const {
          santaHintCircleX: Qm,
          santaHintCircleZ: am,
          santaHintCircleR: Xm,
          santaHintContract: Om
        } = xm;
        if (null === Qm || null === am || Xm <= 0) return null;
        const [nm, gm] = Pm(mm, Qm, am), Ym = 200 * Xm / mm.santaMarketSize, cm = Cx(nm), Km = Math.sqrt(Math.max(0, (Ym / 2) ** 2 - (cm - nm) ** 2)), ym = Cx(gm - Km >= 9 ? gm - Km : gm + Km);
        return {
          left: nm,
          top: gm,
          size: Ym,
          contract: Om,
          badgeLeft: cm,
          badgeTop: ym
        }
      }(Om, nm) : null;
      return (0, Mm.jsxs)(Yx.e, {
        level: 3,
        ref: Xm.bindMap,
        className: gm()("SecretSantaMinimap", `State-${Fm}`, {
          WithCircle: null !== Dm
        }),
        children: [(0, Mm.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, Mm.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Vm.map(((mm, xm) => (0, Mm.jsxs)("div", {
            className: gm()("SecretSantaDistrict", `District-${mm}`, {
              Target: xm === bm
            }),
            "data-district": xm,
            children: [(0, Mm.jsx)(Yx.e, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, Mm.jsx)(qm.d, {
                name: Vx(mm)
              })
            }), (0, Mm.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: em(`secretSantaHud:district_${mm}`)
            }), "greatTree" === mm && (0, Mm.jsx)(qx, {
              on: cm
            })]
          }, mm)))
        }), bm >= 0 && (0, Mm.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Lx(bm),
          children: [(0, Mm.jsx)("div", {
            ref: Xm.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Mm.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Ym)]
        }), Km.map((mm => (0, Mm.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Lx(mm),
          "aria-label": em("secretSantaHud:santaArea"),
          children: (0, Mm.jsx)(Yx.e, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, Mm.jsx)(qm.d, {
              name: ex
            })
          })
        }, mm))), Dm && (0, Mm.jsxs)("div", {
          ref: Xm.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Mm.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Dm.left}%`,
              top: `${Dm.top}%`,
              width: `${Dm.size}%`,
              height: `${Dm.size}%`
            }
          }, Dm.contract), (0, Mm.jsx)(Yx.e, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Dm.badgeLeft}%`,
              top: `${Dm.badgeTop}%`
            },
            children: (0, Mm.jsx)(qm.d, {
              name: yx
            })
          }, `badge-${Dm.contract}`)]
        }), (0, Mm.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Mm.jsx)("div", {
            ref: Xm.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Mm.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Mm.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Mm.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Mm.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Fm && (0, Mm.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Mm.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Mm.jsx)(qm.d, {
              name: "snowflake"
            })
          }), (0, Mm.jsx)("span", {
            className: "SmallTextBold",
            children: em("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Lx(mm) {
      const [xm, Qm] = tm(mm);
      return {
        left: `${xm}%`,
        top: `${Qm}%`
      }
    }

    function Cx(mm) {
      return Math.min(91, Math.max(9, mm))
    }

    function Rx(mm) {
      let {
        bells: xm
      } = mm;
      return (0, Mm.jsx)("div", {
        className: gm()("SecretSantaFrost", `Bells-${xm}`),
        "aria-hidden": "true",
        children: (0, Mm.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Hx(mm) {
      let {
        bells: xm
      } = mm;
      const {
        t: Qm
      } = (0, ym.A)();
      return (0, Mm.jsxs)("span", {
        className: gm()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${xm}`),
        children: [(0, Mm.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Mm.jsx)(qm.d, {
            name: "bell"
          })
        }), " ", Qm(2 === xm ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const mQ = [],
      xQ = [Dx, Mx, Nx, Bx];

    function QQ(mm) {
      var xm, Qm;
      let {
        controller: am
      } = mm;
      const Xm = (0, Fm.h)(Um, am.getView());
      return (0, Mm.jsxs)(Mm.Fragment, {
        children: [Xm.shown && (0, Mm.jsx)(Rx, {
          bells: Xm.bells
        }), (0, Mm.jsx)("div", {
          ref: am.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Mm.jsx)(cx, {
          controller: am,
          naughtyEndsAt: Xm.naughtyEndsAt
        }), Xm.shown && (0, Mm.jsxs)(Mm.Fragment, {
          children: [(0, Mm.jsx)(YQ, {
            controller: am,
            status: Xm.status,
            endsAt: Xm.endsAt,
            bells: Xm.bells,
            treeLitAt: Xm.treeLitAt,
            rush: Xm.rush,
            rushBannerAt: Xm.rushBannerAt
          }), (0, Mm.jsx)(aQ, {
            controller: am,
            market: Xm.market,
            hint: Xm.hint,
            pulse: Xm.pulse,
            treeLightsOn: 0 !== Xm.treeLitAt,
            rush: Xm.rush,
            santaDistricts: null !== (xm = null === (Qm = Xm.status) || void 0 === Qm ? void 0 : Qm.santaStatusSantaDistricts) && void 0 !== xm ? xm : mQ
          }), (0, Mm.jsx)(Ox.c, {
            children: (0, Mm.jsx)(Gx, {
              controller: am,
              market: Xm.market,
              hint: Xm.hint,
              nextHintAt: Xm.nextHintAt,
              pulse: Xm.pulse,
              rush: Xm.rush
            })
          })]
        })]
      })
    }

    function aQ(mm) {
      let {
        controller: xm,
        market: Qm,
        hint: am,
        pulse: Om,
        treeLightsOn: nm,
        rush: Ym,
        santaDistricts: cm
      } = mm;
      const {
        t: Km
      } = (0, ym.A)(), [em, Fm] = (0, Xm.useState)(null);
      (0, Lm.u)(em, XQ);
      const bm = Ym ? cm : mQ;
      return (0, Mm.jsx)("div", {
        ref: Fm,
        className: gm()("SecretSantaMapPanel", {
          WithLegendRoom: Ym
        }),
        children: (0, Mm.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, Mm.jsx)(zx, {
            controller: xm,
            market: Qm,
            hint: am,
            pulse: Om,
            treeLightsOn: nm,
            santaDistricts: bm
          }), Ym && (0, Mm.jsxs)(Yx.e, {
            level: 3,
            surface: "hud",
            className: gm()("SecretSantaMapLegend", {
              Empty: 0 === bm.length
            }),
            children: [(0, Mm.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, Mm.jsx)(qm.d, {
                name: ex
              })
            }), (0, Mm.jsx)("span", {
              children: Km("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function XQ(mm) {
      const xm = () => {
        const xm = mm.getBoundingClientRect();
        let Qm = 0;
        for (const mm of gQ()) mm.left < xm.right && mm.right > xm.left && (Qm = Math.max(Qm, mm.bottom));
        const am = (0, Lm.p)(xm.left, xm.right, Qm);
        OQ(mm, "--ss-map-top", Qm + 6), OQ(mm, "--ss-map-bottom", null === am ? null : (0, Lm.j)(mm) - am + 6)
      };
      xm();
      const Qm = nQ(xm);
      return {
        layout: xm,
        clear: () => {
          Qm(), mm.style.removeProperty("--ss-map-top"), mm.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function OQ(mm, xm, Qm) {
      const am = null === Qm ? "" : `${Math.ceil(Qm)}px`;
      mm.style.getPropertyValue(xm) !== am && mm.style.setProperty(xm, am)
    }

    function nQ(mm) {
      const xm = document.querySelector(`.${nx.x}`),
        Qm = new ResizeObserver(mm);
      for (const Om of [document.querySelector(nx.u), xm]) Om && Qm.observe(Om);
      const am = new MutationObserver(mm),
        Xm = null === xm || void 0 === xm ? void 0 : xm.querySelector(".TopRightElementsRight");
      return Xm && am.observe(Xm, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Qm.disconnect(), am.disconnect()
      }
    }

    function gQ() {
      const mm = `.${nx.x}`,
        xm = document.querySelectorAll(`${nx.u}, ${mm} .TopRightIcon, ${mm} .CondensedSocialBarInner`);
      return Array.from(xm, (mm => mm.getBoundingClientRect())).filter((mm => mm.width > 0 && mm.height > 0))
    }
    const YQ = (0, Xm.memo)((function(mm) {
      let {
        controller: xm,
        status: Qm,
        endsAt: am,
        bells: Om,
        treeLitAt: nm,
        rush: gm,
        rushBannerAt: Ym
      } = mm;
      const {
        t: cm
      } = (0, ym.A)(), [Km, em] = (0, Xm.useState)(null);
      return function(mm) {
        (0, Xm.useLayoutEffect)((() => {
          if (!mm) return;
          const xm = document.documentElement;
          let Qm = 0,
            am = window.innerWidth;
          const Xm = () => {
              mm.style.removeProperty("top");
              const am = gQ(),
                Xm = Array.from(mm.children).filter((mm => mm instanceof HTMLElement && !xQ.some((xm => mm.classList.contains(xm))))),
                Om = mm.getBoundingClientRect(),
                nm = mm => {
                  const xm = Om.left + mm.offsetLeft,
                    Qm = Om.top + mm.offsetTop;
                  return {
                    left: xm,
                    right: xm + mm.offsetWidth,
                    top: Qm,
                    bottom: Qm + mm.offsetHeight
                  }
                },
                gm = Xm.map(nm);
              let Ym = 0;
              for (let mm = 0; mm < am.length; mm++) {
                let mm = Ym;
                for (const xm of gm)
                  for (const Qm of am) {
                    xm.left < Qm.right + nx.o && xm.right > Qm.left - nx.o && xm.top + Ym < Qm.bottom + 4 && xm.bottom + Ym > Qm.top && (mm = Math.max(mm, Math.ceil(Qm.bottom + 4 - xm.top)))
                  }
                if (mm === Ym) break;
                Ym = mm
              }
              Ym > 0 && (mm.style.top = `${mm.getBoundingClientRect().top+Ym}px`);
              const cm = mm.querySelector(`:scope > .${Bx}`),
                Km = Math.max(0, ...[...gm, ...cm ? [nm(cm)] : []].map((mm => mm.bottom - Om.top)));
              (0, gx.v)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Qm = Math.max(Qm, Math.ceil(mm.getBoundingClientRect().top + Km)), xm.style.setProperty("--ss-top-bar-bottom", `${Qm}px`))
            },
            Om = () => {
              window.innerWidth !== am && (am = window.innerWidth, Qm = 0), Xm()
            };
          Xm();
          const nm = new ResizeObserver(Xm);
          nm.observe(mm);
          const gm = nQ(Xm),
            Ym = new MutationObserver((mm => {
              mm.some((mm => {
                const xm = mm.target instanceof Element ? mm.target : mm.target.parentElement;
                return !(null !== xm && void 0 !== xm && xm.closest(".SecretSantaClock"))
              })) && Xm()
            }));
          Ym.observe(mm, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const cm = new MutationObserver((mm => {
              mm.some((mm => mm.target instanceof Element && mm.target.classList.contains("Chat"))) && Xm()
            })),
            Km = document.querySelector(".TopLeftElements");
          return Km && cm.observe(Km, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Om), () => {
            nm.disconnect(), gm(), Ym.disconnect(), cm.disconnect(), window.removeEventListener("resize", Om), xm.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [mm])
      }(Km), (0, Mm.jsxs)("div", {
        ref: em,
        className: "SecretSantaTop",
        children: [(0, Mm.jsxs)(Yx.e, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, Mm.jsx)(vQ, {
            endsAt: am,
            rush: gm
          }), Qm && (0, Mm.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Mm.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Mm.jsx)(qm.d, {
                name: "star"
              }), " ", Qm.santaStatusPoints]
            }, Qm.santaStatusPoints), (0, Mm.jsx)("span", {
              className: "SecretSantaRank",
              children: cm("secretSantaHud:rank", {
                rank: Qm.santaStatusRank,
                players: Qm.santaStatusPlayers
              })
            })]
          })]
        }), Qm && (0, Mm.jsx)(cQ, {
          status: Qm,
          bells: Om,
          treeLitAt: nm
        }), (0, Mm.jsx)(px, {
          controller: xm
        }), (0, Mm.jsx)(Px, {
          controller: xm
        }), (0, Mm.jsx)(Wx, {
          shownAt: Ym
        }), (0, Mm.jsx)(wx, {
          controller: xm
        })]
      })
    }));

    function vQ(mm) {
      let {
        endsAt: xm,
        rush: Qm
      } = mm;
      const am = (0, vx.e)(xm);
      return 0 === xm ? (0, Mm.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Mm.jsxs)("span", {
        className: gm()("SecretSantaClock", {
          Rush: Qm,
          Urgent: am <= 30
        }),
        children: [(0, Mm.jsx)(qm.d, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, Mm.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, vx.b)(am)
        }, Qm ? am : void 0)]
      })
    }
    const cQ = (0, Xm.memo)((function(mm) {
      let {
        status: xm,
        bells: Qm,
        treeLitAt: am
      } = mm;
      const {
        t: Xm
      } = (0, ym.A)(), Om = Math.min(2, Math.max(0, xm.santaStatusHunters)), nm = xm.santaStatusScarf, gm = (0, Mm.jsx)(rx, {
        scarf: nm,
        hat: xm.santaStatusHat
      });
      let Ym = (0, Mm.jsx)("span", {
        children: dx(Xm("secretSantaHud:youWearLook", {
          look: Ax
        }), gm)
      });
      if (xm.santaStatusKnown) {
        const mm = xm.santaStatusHatKnown ? dx(Xm("secretSantaHud:spottedLook", {
          look: Ax
        }), gm) : dx(Xm("secretSantaHud:spottedScarf", {
          scarf: Ax
        }), (0, Mm.jsx)(kx, {
          scarf: nm
        }));
        Ym = (0, Mm.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Mm.jsx)(qm.d, {
            name: "eye"
          }), " ", mm]
        })
      }
      let cm = null;
      return 0 !== am ? cm = (0, Mm.jsx)(jx, {
        litAt: am,
        hunters: Om
      }) : 0 !== Qm ? cm = (0, Mm.jsx)(Hx, {
        bells: Qm
      }) : Om > 0 && (cm = (0, Mm.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Mm.jsx)(qm.d, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Xm(1 === Om ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Mm.jsxs)(Yx.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [cm, Ym]
      }, Om)
    }));
    var KQ = Qm(4797);
    const yQ = [226, 36, 52],
      eQ = [246, 250, 255],
      FQ = [168, 214, 255],
      bQ = [24, 24, 28],
      VQ = [44, 44, 50],
      DQ = [112, 112, 122],
      uQ = [255, 112, 36];

    function PQ(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [mm[0], mm[1], mm[2], Qm],
        maxColor: [xm[0], xm[1], xm[2], Qm]
      }, {
        timeFraction: 1,
        minColor: [mm[0], mm[1], mm[2], 0],
        maxColor: [xm[0], xm[1], xm[2], 0]
      }]
    }

    function tQ(mm, xm, Qm) {
      let [am, Xm, Om] = mm;
      return {
        pos1: [am - xm, Xm, Om - xm],
        pos2: [am + xm, Xm + Qm, Om + xm]
      }
    }

    function JQ(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Qm = .45 * xm;
      return [{
        texture: "square_particle",
        ...tQ(mm, Qm, 1.4 * xm),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * xm,
        maxSize: .34 * xm,
        manualEmitCount: Math.round(26 * xm),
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
        colorGradients: PQ(VQ, DQ, .95),
        hideDist: 48,
        blendMode: KQ.d.Standard
      }, {
        texture: "square_particle",
        ...tQ(mm, .6 * Qm, 1.2 * xm),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * xm),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [bQ[0], bQ[1], bQ[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [bQ[0], bQ[1], bQ[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: KQ.d.Standard
      }, {
        texture: "glint",
        ...tQ(mm, .7 * Qm, 1.2 * xm),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * xm),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: PQ(uQ, yQ),
        hideDist: 48,
        blendMode: KQ.d.Add
      }]
    }

    function AQ(mm, xm) {
      return {
        texture: "glint",
        ...tQ(mm, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: xm,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: PQ(eQ, FQ),
        hideDist: 16,
        blendMode: KQ.d.Add
      }
    }
    var ZQ = Qm(89);
    const kQ = "harp_pling",
      oQ = "cloth1",
      SQ = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      TQ = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      rQ = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      dQ = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      sQ = "keysJingle",
      GQ = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      fQ = [.6, 1.35],
      hQ = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function UQ(mm, xm) {
      return 1 === xm ? mm : {
        ...mm,
        manualEmitCount: Math.max(1, Math.round(mm.manualEmitCount * xm))
      }
    }
    class NQ {
      constructor(mm, xm) {
        this.api = mm, this.localPlayerId = xm, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, ZQ.isMobile)() ? .6 : 1, mm.preloadSounds([kQ, sQ, oQ])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(mm) {
        const xm = this.hint;
        this.hint = mm, "none" !== mm.santaHintState && (xm && xm.santaHintContract === mm.santaHintContract ? null === xm.santaHintScarf && null !== mm.santaHintScarf ? this.play(TQ) : null === xm.santaHintHat && null !== mm.santaHintHat && this.play(rQ) : this.play(SQ))
      }
      receiveStatus(mm) {
        (mm.santaStatusKnown && !this.spotted || mm.santaStatusHatKnown && !this.hatSpotted) && this.play(dQ), this.spotted = mm.santaStatusKnown, this.hatSpotted = mm.santaStatusHatKnown;
        const xm = !0 === mm.santaStatusRush;
        if (xm !== this.rush) {
          if (this.rush = xm, xm) {
            const [mm, xm] = fQ;
            this.api.playSound(this.localPlayerId, sQ, mm, xm), this.play(hQ)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, oQ, .5, 1.2)
      }
      setBells(mm) {
        this.bells = mm;
        const xm = GQ[mm],
          [Qm, am] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((mm, Xm) => {
          var Om;
          const [nm, gm] = null !== (Om = xm[Xm]) && void 0 !== Om ? Om : [0, 1], Ym = Math.min(1, nm * Qm), cm = gm * am;
          var Km;
          (0 === Ym && mm.target > 0 && mm.sound && this.stopLater(mm), mm.target = Ym, Ym > 0 && cm !== mm.rate) && (mm.rate = cm, null === (Km = mm.sound) || void 0 === Km || Km.rate(cm))
        }))
      }
      receiveFx(mm) {
        let {
          santaFxKind: xm,
          santaFxAt: Qm
        } = mm;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === xm) Qm && this.burst(JQ(Qm));
          else if ("toTunnel" === xm) this.later(300, (() => {
          const [mm, xm, Qm] = this.ahead();
          this.burst([AQ([mm, xm - 1, Qm], 36)])
        }));
        else {
          const [mm, xm, Qm] = this.ahead();
          this.burst(JQ([mm, xm - .6, Qm], .8))
        }
      }
      frame(mm) {
        const {
          cameraPosition: xm,
          cameraDirection: Qm
        } = mm;
        this.camera[0] = xm[0], this.camera[1] = xm[1], this.camera[2] = xm[2], this.look[0] = Qm[0], this.look[1] = Qm[1], this.look[2] = Qm[2];
        const am = performance.now(),
          Xm = Math.min(.1, (am - (this.lastFrameAt || am)) / 1e3);
        this.lastFrameAt = am;
        for (const nm of this.layers) {
          if (0 === nm.volume && 0 === nm.target && !nm.sound) continue;
          nm.target > 0 && !nm.sound && (nm.sound = this.api.playSound(this.localPlayerId, sQ, 0, nm.rate, void 0, !0));
          const mm = (nm.target > nm.volume ? 3 : 1.2) * Xm;
          var Om;
          if (nm.volume = nm.target > nm.volume ? Math.min(nm.target, nm.volume + mm) : Math.max(nm.target, nm.volume - mm), nm.volume <= 0 && 0 === nm.target) this.silence(nm);
          else null === (Om = nm.sound) || void 0 === Om || Om.setRelativeVolume(nm.volume)
        }
      }
      dispose() {
        for (const mm of this.timers) window.clearTimeout(mm);
        this.timers.clear();
        for (const mm of this.layers) mm.target = 0, this.silence(mm)
      }
      silence(mm) {
        var xm;
        null === (xm = mm.sound) || void 0 === xm || xm.stop(), mm.sound = null, mm.volume = 0
      }
      stopLater(mm) {
        const xm = mm.sound,
          Qm = window.setTimeout((() => {
            this.timers.delete(Qm), mm.sound === xm && 0 === mm.target && this.silence(mm)
          }), mm.volume / 1.2 * 1e3 + 150);
        this.timers.add(Qm)
      }
      ahead() {
        const [mm, xm, Qm] = this.camera, [am, Xm, Om] = this.look;
        return [mm + 1.8 * am, xm + 1.8 * Xm - .35, Qm + 1.8 * Om]
      }
      later(mm, xm) {
        const Qm = window.setTimeout((() => {
          this.timers.delete(Qm), xm()
        }), mm);
        this.timers.add(Qm)
      }
      play(mm) {
        for (const [xm, Qm, am] of mm) 0 === xm ? this.api.playSound(this.localPlayerId, kQ, Qm, am) : this.later(xm, (() => {
          this.api.playSound(this.localPlayerId, kQ, Qm, am)
        }))
      }
      burst(mm) {
        for (const xm of mm) this.api.playParticleEffect(UQ(xm, this.particleShare))
      }
    }
    class wQ {
      constructor(mm) {
        this.api = mm, this.wait = null
      }
      Dy(mm) {
        const xm = performance.now();
        this.wait = {
          min: mm.santaFlyoverMin,
          max: mm.santaFlyoverMax,
          start: mm.santaFlyoverStart,
          until: xm + mm.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: xm
        }
      }
      frame(mm) {
        const xm = this.wait;
        if (!xm) return;
        const Qm = performance.now(),
          am = Qm - xm.lastFrameAt;
        xm.lastFrameAt = Qm, Qm > xm.until ? this.wait = null : null !== xm.loadedAt ? (xm.settledFrames = am <= 60 ? xm.settledFrames + 1 : 0, xm.settledFrames >= 6 && Qm - xm.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : mm && this.isLoaded(xm, mm) && (xm.loadedAt = Qm)
      }
      isLoaded(mm, xm) {
        let {
          min: Qm,
          max: am,
          start: Xm
        } = mm;
        if (xm[0] < Qm[0] || xm[0] > am[0] || xm[2] < Qm[2] || xm[2] > am[2]) return !1;
        const Om = mx.g.vy,
          nm = mm => mm.map((mm => Math.floor(mm / Om))),
          gm = [nm(xm), nm(Xm)],
          [Ym, cm] = [nm(Qm), nm(am)];
        for (let Km = Ym[0]; Km <= cm[0]; Km++)
          for (let mm = Ym[1]; mm <= cm[1]; mm++)
            for (let xm = Ym[2]; xm <= cm[2]; xm++) {
              if (gm.some((Qm => {
                  let [am, Xm, Om] = Qm;
                  return (Km - am) ** 2 + (mm - Xm) ** 2 + (xm - Om) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Km * Om, mm * Om, xm * Om)) return !1
            }
        return !0
      }
    }
    var IQ = Qm(1588);
    class EQ {
      constructor(mm) {
        this.api = mm, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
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
        var mm, xm, Qm;
        const am = (0, IQ.vb)().gameRender(),
          Xm = null !== (mm = null === am || void 0 === am ? void 0 : am.backing) && void 0 !== mm ? mm : null === am || void 0 === am ? void 0 : am.canvas,
          Om = null !== (xm = null === Xm || void 0 === Xm ? void 0 : Xm.width) && void 0 !== xm ? xm : 0,
          nm = null !== (Qm = null === Xm || void 0 === Xm ? void 0 : Xm.height) && void 0 !== Qm ? Qm : 0;
        if (Om <= 0 || nm <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const gm = window.innerWidth / window.innerHeight,
          Ym = function(mm, xm) {
            const Qm = Math.max(mm, xm);
            return Qm < 1400 ? Math.pow(1400 / Qm, .45) : 1
          }(Om, nm),
          cm = this.sent;
        if (cm && Math.abs(gm / cm.aspect - 1) < .02 && Math.abs(Ym / cm.tagScale - 1) < .02) return;
        this.sent = {
          aspect: gm,
          tagScale: Ym
        };
        const Km = {
          santaViewAspect: gm,
          santaTagScale: Ym
        };
        this.api.sendMessageToServer("secretSantaView", Km)
      }
    }
    var BQ = Qm(66289),
      pQ = Qm(66293),
      lQ = Qm(4826);
    const MQ = [{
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
      iQ = (0, Xm.memo)((function() {
        const {
          t: mm
        } = (0, ym.A)();
        return (0, Mm.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [MQ.map((xm => {
            let {
              icon: Qm,
              title: am,
              line: Xm,
              points: Om
            } = xm;
            return (0, Mm.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, Mm.jsx)(Yx.e, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, Mm.jsx)(qm.d, {
                  name: Qm
                })
              }), (0, Mm.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, Mm.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: mm(am)
                }), (0, Mm.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: mm(Xm, {
                    points: Om
                  })
                })]
              })]
            }, am)
          })), (0, Mm.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, Mm.jsx)(qm.d, {
              name: "coins",
              fixedWidth: !0
            }), (0, Mm.jsx)("span", {
              children: mm("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      WQ = "secretSantaIntroShown";
    class jQ {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = mm => {
          this.element = mm, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(mm) {
        this.armedUntil = performance.now() + mm + 3e3
      }
      close() {
        const mm = performance.now();
        this.closable(mm) && this.fadeOut(mm, 1)
      }
      frame(mm) {
        const xm = performance.now(),
          Qm = this.snowAlpha(xm);
        if ("off" === this.stage) {
          if (!(Qm >= 1 && (!mm || xm < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", xm)
        }
        const am = Math.min(1, (xm - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Qm >= 1) return void this.draw(am);
          if (!(xm < this.armedUntil)) return Qm > 0 ? void this.draw(am * Qm) : (this.setStage("off", xm), void this.draw(0));
          this.armedUntil = 0, this.startIntro(xm, am)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(xm)), this.snowCleared ||= Qm <= 0, !(xm >= this.introUntil || this.snowCleared && Qm > 0)) return void this.draw(am);
          this.fadeOut(xm, this.drawn)
        }
        const Xm = this.outFrom * (1 - (xm - this.stageAt) / 200);
        Xm <= 0 && this.setStage("off", xm), this.draw(Math.max(0, Xm))
      }
      closable(mm) {
        return "intro" === this.stage && mm - this.stageAt >= 1e3
      }
      setStage(mm, xm) {
        this.stage = mm, this.stageAt = xm, this.drawClosable(!1)
      }
      startIntro(mm, xm) {
        const Qm = this.introCount();
        Km.f.setItem(WQ, Qm + 1), this.introUntil = mm + (Qm < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", mm), this.stageAt = mm - 300 * xm
      }
      fadeOut(mm, xm) {
        this.outFrom = Math.max(0, xm), this.setStage("out", mm)
      }
      introCount() {
        var mm;
        return null !== (mm = Km.f.getItem(WQ)) && void 0 !== mm ? mm : 0
      }
      snowAlpha(mm) {
        var xm, Qm, am, Xm;
        (null === (xm = this.fade) || void 0 === xm || !xm.isConnected) && mm - this.fadeLookedAt >= 250 && (this.fadeLookedAt = mm, this.fade = document.querySelector(`[${lQ.c}]`));
        const Om = null === (Qm = this.fade) || void 0 === Qm ? void 0 : Qm.style;
        if (!Om || "none" === Om.display) return 0;
        const nm = null !== (am = null === (Xm = Om.backgroundColor.match(/\d+/g)) || void 0 === Xm ? void 0 : Xm.slice(0, 3).map(Number)) && void 0 !== am ? am : [];
        return 3 === nm.length && nm.every((mm => mm >= 200)) && Number(Om.opacity) || 0
      }
      draw(mm) {
        const xm = Math.round(100 * mm) / 100;
        this.element && xm !== this.drawn && (this.drawn = xm, this.element.style.opacity = String(xm), this.element.style.display = xm > 0 ? "flex" : "none")
      }
      drawClosable(mm) {
        this.element && mm !== this.drawnClosable && (this.drawnClosable = mm, this.element.classList.toggle("Closable", mm))
      }
    }
    const qQ = (0, Xm.memo)((function(mm) {
        let {
          controller: xm
        } = mm;
        const {
          t: Qm
        } = (0, ym.A)(), {
          isTouchScreen: am
        } = (0, Ym.s)(["isTouchScreen"]), Om = (0, cm.x)();
        return (0, Xm.useEffect)((() => {
          const mm = () => {
            xm.close()
          };
          return window.addEventListener("pointerdown", mm, !0), () => {
            window.removeEventListener("pointerdown", mm, !0)
          }
        }), [xm]), (0, Mm.jsx)("div", {
          ref: xm.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Mm.jsxs)(Yx.e, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, Mm.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Mm.jsx)(qm.d, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Qm("secretSantaHud:titleName")]
            }), (0, Mm.jsx)(iQ, {}), !Om && (0, Mm.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, Mm.jsx)(qm.d, {
                name: am ? "hand-back-point-up" : "computer-mouse"
              }), Qm(am ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      zQ = "SecretSantaMode";

    function LQ(mm) {
      document.body.classList.toggle("SecretSantaPodium", mm)
    }
    const CQ = function(mm, xm, Qm, am) {
      let {
        localPlayerId: nm
      } = am;
      const gm = new pm((() => {
          var mm;
          null === (mm = em) || void 0 === mm || mm.wrapStarted()
        })),
        Ym = new jQ,
        cm = [0, 0, 0];
      let Km = null,
        ym = null,
        em = null,
        Fm = null,
        bm = null,
        Vm = null,
        Dm = null,
        um = null;
      const Pm = mm => {
          Km && null !== mm && mm !== nm && !um && (um = {
            target: mm,
            at: performance.now(),
            first: null
          })
        },
        tm = (mm, xm) => {
          um = null, gm.pressGift(mm.at, xm)
        },
        Jm = (mm, xm, Qm) => {
          const am = [0, 0, 0];
          Qm && mm.readDrawnPosition(xm.target, am) ? xm.first ? tm(xm, function(mm, xm, Qm, am) {
            const Xm = Qm[0] - mm[0],
              Om = Qm[1] - mm[1],
              nm = Qm[2] - mm[2],
              gm = Math.hypot(Xm, Om, nm);
            return 0 === gm || am <= 0 ? {
              distance: gm,
              awaySpeed: 0
            } : {
              distance: gm,
              awaySpeed: (Xm * (Qm[0] - xm[0]) + Om * (Qm[1] - xm[1]) + nm * (Qm[2] - xm[2])) / gm / am
            }
          }(Qm, xm.first.pos, am, (performance.now() - xm.first.at) / 1e3)) : xm.first = {
            pos: am,
            at: performance.now()
          } : tm(xm, null)
        };
      return {
        onCreate: mm => {
          Km = mm, document.body.classList.add(zQ), em = new NQ(mm, nm), Fm = new BQ.d(mm, pQ.h), bm = new wQ(mm), Vm = new EQ(mm);
          const xm = new Xx(mm, (xm => {
            const Qm = {
              santaGiveTarget: xm
            };
            mm.sendMessageToServer("secretSantaGive", Qm), Pm(xm)
          }));
          Dm = xm, ym = (0, Om.P)((0, Xm.createElement)(Xm.Fragment, null, (0, Xm.createElement)(QQ, {
            controller: gm
          }), (0, Xm.createElement)(Rm, {
            controller: gm,
            aim: xm
          }), (0, Xm.createElement)(Wm, {
            controller: gm
          }), (0, Xm.createElement)(qQ, {
            controller: Ym
          })))
        },
        onClose: () => {
          var mm, xm, Qm, am, Xm;
          document.body.classList.remove(zQ), LQ(!1), null === (mm = ym) || void 0 === mm || mm(), ym = null, gm.dispose(), null === (xm = em) || void 0 === xm || xm.dispose(), em = null, null === (Qm = Fm) || void 0 === Qm || Qm.dispose(), Fm = null, bm = null, null === (am = Vm) || void 0 === am || am.dispose(), Vm = null, null === (Xm = Dm) || void 0 === Xm || Xm.dispose(), Dm = null, Km = null
        },
        onPlayerAltAction: (mm, xm, Qm, am, Xm, Om) => {
          Pm(Om)
        },
        onPlayerAttackEntity: (mm, xm) => {
          Pm(xm)
        },
        onAfterRender: (mm, xm) => {
          var Qm, am, Xm, Om, ym;
          const Vm = null !== (Qm = Km) && void 0 !== Qm && Qm.readDrawnPosition(nm, cm) ? cm : null;
          um && Km && Jm(Km, um, Vm), null === (am = Dm) || void 0 === am || am.frame(xm, Vm, gm.getView().naughtyEndsAt > performance.now()), gm.frame(xm.cameraHeading, Vm), null === (Xm = em) || void 0 === Xm || Xm.frame(xm), null === (Om = Fm) || void 0 === Om || Om.onAfterRender(xm.cameraPosition), null === (ym = bm) || void 0 === ym || ym.frame(Vm), Ym.frame(gm.getView().shown)
        },
        onReceivedMessageFromServer: (mm, xm) => {
          var Qm;
          if ("secretSantaHint" === mm) gm.receiveHint(xm), null === (Qm = em) || void 0 === Qm || Qm.receiveHint(xm);
          else if ("secretSantaStatus" === mm) {
            var am;
            gm.receiveStatus(xm), null === (am = em) || void 0 === am || am.receiveStatus(xm)
          } else if ("secretSantaWrap" === mm) {
            um && tm(um, null);
            const {
              santaWrapMs: mm,
              santaWrapDone: Qm
            } = xm;
            gm.receiveWrap(mm, Qm)
          } else if ("secretSantaMarket" === mm) {
            var Xm;
            null === (Xm = em) || void 0 === Xm || Xm.reset(), gm.receiveMarket(xm)
          } else if ("secretSantaBells" === mm) {
            var Om;
            const {
              santaBellsLevel: mm
            } = xm;
            gm.receiveBells(mm), null === (Om = em) || void 0 === Om || Om.setBells(mm)
          } else if ("secretSantaFx" === mm) {
            var nm;
            const mm = xm;
            "toTunnel" === mm.santaFxKind && gm.snowBlink(), null === (nm = em) || void 0 === nm || nm.receiveFx(mm)
          } else if ("secretSantaTip" === mm) gm.tips.Dy(xm.santaTipMoment);
          else if ("secretSantaFlyover" === mm) {
            var cm, ym;
            if (null === (cm = bm) || void 0 === cm || cm.Dy(xm), Ym.receiveFlyover(xm.santaFlyoverWaitMs), Ym.isFirstMatches()) null === (ym = Km) || void 0 === ym || ym.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === mm) {
            const {
              santaPodiumShown: mm
            } = xm;
            var Fm;
            if (LQ(mm), !mm) null === (Fm = Vm) || void 0 === Fm || Fm.resend()
          }
        }
      }
    }
  },
  66403: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      g: () => Xm
    });
    var am = Qm(135);
    const Xm = (0, am.kb)([0, 0, -1]),
      Om = [{
        name: "S",
        bearing: (0, am.kb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, am.kb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Xm
      }, {
        name: "W",
        bearing: (0, am.kb)([1, 0, 0])
      }]
  },
  66406: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm,
      d: () => Om,
      f: () => nm
    });
    var am = Qm(66403);

    function Xm(mm, xm, Qm) {
      return [100 * (Qm.mapMaxX - mm) / (Qm.mapMaxX - Qm.mapMinX), 100 * (xm - Qm.mapMinZ) / (Qm.mapMaxZ - Qm.mapMinZ)]
    }

    function Om(mm) {
      return am.g - mm
    }

    function nm(mm) {
      let {
        left: xm,
        top: Qm,
        rotation: am
      } = mm;
      return `rotate(${am}rad) translate(-${xm}%, -${Qm}%)`
    }
  },
  65747: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      g: () => gm,
      h: () => Xm
    });
    const am = 1 / .6;

    function Xm(mm, xm, Qm) {
      return {
        at: mm,
        colours: [xm, Qm],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Om = {
      kind: "smokePuff"
    };

    function nm(mm) {
      const [
        [xm, Qm, am],
        [Xm, Om, nm]
      ] = mm.colours, [gm, Ym] = "number" === typeof mm.alpha ? [mm.alpha, mm.alpha] : mm.alpha, cm = {
        minColor: [xm, Qm, am, gm],
        maxColor: [Xm, Om, nm, Ym]
      }, Km = [{
        timeFraction: 0,
        ...cm
      }];
      return mm.hold && Km.push({
        timeFraction: mm.hold,
        ...cm
      }), Km.push({
        timeFraction: 1,
        minColor: [xm, Qm, am, 0],
        maxColor: [Xm, Om, nm, 0]
      }), Km
    }
    class gm {
      constructor(mm, xm, Qm) {
        this.style = mm, this.capacity = xm, this.half = Qm, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(mm, xm, Qm) {
        var am;
        let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Qm === this.lastFrame) return !1;
        if (this.lastFrame = Qm, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Om = null !== (am = this.particles) && void 0 !== am ? am : this.make(mm, xm, Qm);
        return Om && (Om.moveTo(xm, this.half), Om.emit(Xm)), !0
      }
      make(mm, xm, Qm) {
        if (Qm - this.failedFrame < this.retryFrames && Qm >= this.failedFrame) return null;
        const Xm = mm.createParticles(function(mm, xm) {
          var Qm, Xm;
          return {
            texture: null !== (Qm = mm.texture) && void 0 !== Qm ? Qm : mm.soft ? Om : "square_particle",
            capacity: xm,
            minLifeTime: mm.life[0] / am,
            maxLifeTime: mm.life[1] / am,
            minEmitPower: mm.power[0] * am,
            maxEmitPower: mm.power[1] * am,
            minSize: mm.size[0],
            maxSize: mm.size[1],
            emitRate: 0,
            gravity: [0, mm.lift * am * am, 0],
            dir1: [-mm.spread, 1, -mm.spread],
            dir2: [mm.spread, 1, mm.spread],
            colorGradients: mm.ramp ? (Xm = mm.ramp, Xm.map((mm => {
              let {
                at: xm,
                colours: [
                  [Qm, am, Xm],
                  [Om, nm, gm]
                ],
                alpha: Ym
              } = mm;
              return {
                timeFraction: xm,
                minColor: [Qm, am, Xm, Ym],
                maxColor: [Om, nm, gm, Ym]
              }
            }))) : nm(mm),
            blendMode: mm.blendMode,
            shrinkFrom: mm.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: xm,
          half: this.half
        });
        return Xm.isLive() ? (this.retryFrames = 0, this.particles = Xm, Xm) : (Xm.dispose(), this.failedFrame = Qm, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var mm;
        null === (mm = this.particles) || void 0 === mm || mm.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66289: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    var am = Qm(89);
    class Xm {
      constructor(mm, xm) {
        this.api = mm, this.style = xm, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, am.isMobile)() ? xm.touch : xm.desktop;
        const {
          half: Qm,
          low: Xm,
          high: Om
        } = xm.box;
        this.boxHalfExtents = [Qm, (Om - Xm) / 2, Qm]
      }
      onAfterRender(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Qm = performance.now(),
          am = 0 === this.lastMs ? 0 : Math.min(Qm - this.lastMs, 250) / 1e3;
        this.lastMs = Qm;
        const {
          half: Xm,
          low: Om,
          high: nm
        } = this.style.box, gm = Math.hypot(mm[0] - this.last[0], mm[1] - this.last[1], mm[2] - this.last[2]) > Xm;
        if (this.last[0] = mm[0], this.last[1] = mm[1], this.last[2] = mm[2], gm && this.dispose(), (gm || Qm >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Qm + 250, this.roofed = this.hasRoof(mm)), !this.api.particlesEnabled()) return void this.dispose();
        const Ym = this.tier.perS * xm;
        if (this.roofed || Ym <= 0) return void(this.budget = 0);
        const cm = this.at;
        let Km;
        cm[0] = mm[0], cm[1] = mm[1] + (Om + nm) / 2, cm[2] = mm[2], this.system ? (this.budget = Math.min(this.budget + Ym * am, Ym / 4), Km = Math.floor(this.budget), this.budget -= Km) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: cm,
          half: this.boxHalfExtents
        }), Km = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Km > 0 && (this.system.moveTo(cm, this.boxHalfExtents), this.system.emit(Km))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var mm;
        null === (mm = this.system) || void 0 === mm || mm.dispose(), this.system = null
      }
      hasRoof(mm) {
        let [xm, Qm, am] = mm;
        const Xm = Math.floor(xm),
          Om = Math.floor(am);
        let nm = 0;
        for (let gm = Math.floor(Qm) + 1; gm <= Math.floor(Qm) + this.style.box.high; gm++)
          if (nm = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Xm, gm, Om)) ? nm + 1 : 0, nm >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66293: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym,
      h: () => Ym
    });
    var am = Qm(4797),
      Xm = Qm(65747);

    function Om(mm, xm, Qm, am) {
      let [Xm, Om, nm] = mm;
      return [{
        timeFraction: 0,
        minColor: [Xm, Om, nm, 0]
      }, {
        timeFraction: Qm,
        minColor: [Xm, Om, nm, xm]
      }, {
        timeFraction: am,
        minColor: [Xm, Om, nm, xm]
      }, {
        timeFraction: 1,
        minColor: [Xm, Om, nm, 0]
      }]
    }
    const nm = [8, 12],
      gm = .3,
      Ym = {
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
          minLifeTime: nm[0] / Xm.c,
          maxLifeTime: nm[1] / Xm.c,
          minEmitPower: 1.1 * Xm.c * .8,
          maxEmitPower: 1.1 * Xm.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [gm, -1, gm],
          colorGradients: Om([245, 250, 255], .9, .12, .85),
          blendMode: am.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      cm = [.9, 1.2],
      Km = [.04, .1],
      ym = {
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
          minLifeTime: cm[0] / Xm.c,
          maxLifeTime: cm[1] / Xm.c,
          minEmitPower: 14 * Xm.c * .9,
          maxEmitPower: 14 * Xm.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Km[0], -1, Km[0]],
          dir2: [Km[1], -1, Km[1]],
          colorGradients: Om([190, 210, 235], .6, .08, .9),
          blendMode: am.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  42671: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => Ym,
      i: () => Km,
      l: () => cm
    });
    var am = Qm(454),
      Xm = Qm(822),
      Om = Qm(32);

    function nm() {
      Om.f.setItem(am.hc, Om.f.getItem(am.hc) + 1), (0, Xm.is99NightsCrazyGamesBundle)() && Om.f.setItem(am.gc, Om.f.getItem(am.gc) + 1)
    }
    const gm = "numReplayPages";

    function Ym() {
      Om.f.setItem(gm, Om.f.getItem(gm) + 1)
    }

    function cm() {
      Om.f.setItem(gm, Om.f.getItem(gm) - 1)
    }

    function Km() {
      return Om.f.getItem(am.hc) - Om.f.getItem(gm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);