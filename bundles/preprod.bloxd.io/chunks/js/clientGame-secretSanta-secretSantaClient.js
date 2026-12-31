export const id = 30;
export const ids = [30];
export const modules = {
  43370: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      d: () => CU,
      e: () => nU,
      g: () => TU,
      j: () => AU,
      k: () => rU,
      l: () => bU
    });
    var EU = aU(40325),
      cU = aU(5128),
      XU = aU(5131),
      dU = aU(13782),
      HU = aU(2010),
      sU = aU(3955),
      hU = aU(76),
      DU = aU(89),
      vU = aU(1455);

    function AU() {
      var UU;
      return (0, HU.e)(cU.h, (0, cU.B)()), (0, vU.jsx)(vU.Fragment, {
        children: null === (UU = (0, cU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function nU(UU) {
      var pU;
      let {
        show: aU
      } = UU;
      (0, HU.e)(cU.h, (0, cU.B)());
      const sU = null === (pU = (0, cU.B)()) || void 0 === pU ? void 0 : pU.menu;
      return (0, hU.useEffect)((() => {
        var UU;
        aU || (null === sU || void 0 === sU || null === (UU = sU.onClose) || void 0 === UU || UU.call(sU), (0, XU.o)())
      }), [aU, sU]), (0, hU.useEffect)((() => aU ? (0, dU.f)(XU.u, XU.h) : void 0), [aU]), (0, vU.jsx)(EU.c, {
        showing: aU,
        globallyUniqueKey: "clientGameMenu",
        children: null === sU || void 0 === sU ? void 0 : sU.content
      })
    }
    const MU = new Map;

    function KU(UU) {
      let pU = MU.get(UU);
      return pU || (pU = new sU.b, MU.set(UU, pU)), pU
    }

    function VU(UU) {
      let {
        placement: pU = "bottom"
      } = UU;
      const aU = (0, hU.useRef)(null);
      return (0, hU.useLayoutEffect)((() => KU(pU).claim(aU.current)), [pU]), (0, vU.jsx)("div", {
        ref: aU,
        id: `clientGameHud-${pU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      return (0, sU.d)(KU(UU))
    }

    function CU(UU) {
      let {
        children: pU,
        placement: aU = "bottom"
      } = UU;
      const EU = bU(aU);
      return EU ? (0, DU.createPortal)(pU, EU) : null
    }
    const rU = new sU.b;

    function TU() {
      const UU = (0, sU.d)(rU);
      return (0, vU.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === UU ? void 0 : {
          "--top-hud-floor": `${UU}px`
        },
        children: (0, vU.jsx)(VU, {
          placement: "topCentre"
        })
      })
    }
  },
  43284: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => ZU,
      h: () => FU,
      i: () => PU,
      l: () => lU,
      m: () => RU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(5093),
      HU = aU(7258),
      sU = aU(31),
      hU = aU(2791),
      DU = aU(43),
      vU = aU(43288),
      AU = aU(2820),
      nU = aU(28),
      MU = aU(2724),
      KU = aU(1944),
      VU = aU(13949),
      bU = aU(2746),
      CU = aU(1609),
      rU = aU(43296),
      TU = aU(1199),
      fU = aU(40552),
      WU = aU(1455);
    const qU = 7e3;

    function lU() {
      const {
        loadingOverlayVisible: UU,
        menuStack: pU
      } = (0, nU.o)(["loadingOverlayVisible", "menuStack"]), aU = (0, HU.e)(), EU = (0, fU.e)();
      return UU || pU.length > 0 || aU || EU
    }

    function RU(UU, pU, aU) {
      const cU = (0, EU.useRef)(aU);
      cU.current = aU;
      const XU = (0, EU.useRef)({
        card: UU,
        ms: 0
      });
      (0, EU.useEffect)((() => {
        if (pU || null === UU) return;
        XU.current.card !== UU && (XU.current = {
          card: UU,
          ms: 0
        });
        const aU = XU.current,
          EU = performance.now(),
          dU = setTimeout((() => {
            cU.current()
          }), qU - aU.ms);
        return () => {
          clearTimeout(dU), aU.ms += performance.now() - EU
        }
      }), [pU, UU])
    }
    const FU = (0, EU.memo)((function() {
      const {
        isTouchScreen: UU
      } = (0, nU.o)(["isTouchScreen"]), pU = (0, KU.z)();
      (0, TU.l)();
      const aU = (0, dU.h)("showBasicMovementControls"),
        [cU, HU] = (0, EU.useState)("movement"),
        hU = "movement" === cU,
        DU = pU && !1 !== aU;
      (0, EU.useEffect)((() => {
        "padActions" !== cU || DU || HU("done")
      }), [cU, DU]);
      const AU = lU();
      RU("done" === cU ? null : cU, AU, (() => {
        HU("movement" === cU && (0, KU.m)() ? "padActions" : "done")
      }));
      const MU = (0, vU.d)() > 2,
        VU = (!UU || pU) && hU && !1 !== aU,
        bU = "padActions" === cU && DU,
        CU = (0, EU.useRef)(null);
      (0, rU.g)(!MU && !AU && VU, CU), (0, rU.g)(!MU && !AU && bU);
      const fU = !MU && VU;
      return (0, EU.useEffect)((() => {
        fU && !AU && sU.n.Ov("controlsTutorialShown", "movement")
      }), [fU, AU]), MU ? (0, WU.jsx)(xU, {
        showingMovementControls: !1
      }) : (0, WU.jsxs)(WU.Fragment, {
        children: [VU ? (0, WU.jsxs)("div", {
          ref: CU,
          className: XU()("ControlsTutorialDiv", {
            Covered: AU
          }),
          children: [(0, WU.jsx)(PU, {}), (0, WU.jsx)(ZU, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, WU.jsx)(ZU, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, bU && (0, WU.jsx)(IU, {
          covered: AU
        }), (0, WU.jsx)(xU, {
          showingMovementControls: "done" !== cU
        })]
      })
    }));

    function PU() {
      const UU = (0, KU.z)();
      return (0, WU.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, WU.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), UU && (0, WU.jsx)(MU.e, {
          noaAction: "forward"
        }), !UU && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, WU.jsx)(MU.e, {
              noaAction: "forward"
            })
          }), (0, WU.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, WU.jsx)(MU.e, {
              noaAction: "left"
            }), (0, WU.jsx)(MU.e, {
              noaAction: "backward"
            }), (0, WU.jsx)(MU.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function IU(UU) {
      let {
        covered: pU
      } = UU;
      const {
        t: aU
      } = (0, CU.J)(), EU = (0, dU.h)("useInventory");
      return (0, WU.jsxs)("div", {
        className: XU()("ControlsTutorialDiv", {
          Covered: pU
        }),
        children: [(0, WU.jsx)(ZU, {
          header: aU("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, WU.jsx)(ZU, {
          header: aU("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== EU && (0, WU.jsx)(ZU, {
          header: aU("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, WU.jsx)(ZU, {
          header: aU("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function ZU(UU) {
      let {
        header: pU,
        noaAction: aU
      } = UU;
      return (0, WU.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, WU.jsx)("div", {
          className: "KeyHeader",
          children: pU
        }), (0, WU.jsx)(MU.e, {
          noaAction: aU
        })]
      })
    }

    function xU(UU) {
      let {
        showingMovementControls: pU
      } = UU;
      const {
        isTouchScreen: aU
      } = (0, nU.o)(["isTouchScreen"]), cU = (0, KU.z)(), XU = (0, bU.c)("OpenShop"), HU = (0, fU.e)(), [vU, MU] = (0, EU.useState)(!1);
      RU(vU ? "shop" : null, HU, (() => {
        MU(!1)
      }));
      const CU = `SeenShopControls|${(0,AU.j)("connectedGame",(UU=>UU.gameNameWithVariation))}`,
        rU = () => (!(0, KU.m)() || null !== (0, VU.d)("OpenShop")) && !DU.g.getItem(CU) && hU.e.get("shopInfo") && !pU,
        TU = vU && !HU;
      return (0, EU.useEffect)((() => {
        TU && !DU.g.getItem(CU) && (DU.g.setItem(CU, !0), (0, KU.m)() || sU.n.Ov("showShopTouchTutorial"))
      }), [TU, CU]), (0, EU.useEffect)((() => {
        const UU = sU.n.subscribe("showShopTutorial", (() => {
          rU() && MU(!0)
        }));
        return () => {
          sU.n.unsubscribe(UU)
        }
      }), [pU]), (0, dU.g)("currencyAmounts", (UU => {
        if (rU()) {
          let aU = !1;
          const EU = hU.e.get("shopInfo");
          for (const cU in EU) {
            for (const XU in EU[cU].items) {
              var pU;
              const dU = EU[cU].items[XU];
              if (void 0 !== dU.currency && UU[dU.currency] && dU.cost <= UU[dU.currency].amount && (null === (pU = dU.hidden) || void 0 === pU || !pU)) {
                aU = !0;
                break
              }
            }
            if (aU) break
          }
          aU && MU(!0)
        }
      })), !TU || cU && !XU ? null : (0, WU.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: aU && !cU ? null : (0, WU.jsx)(ZU, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40552: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      i: () => dU
    });
    var EU = aU(2820),
      cU = aU(5625),
      XU = aU(7397);

    function dU() {
      const UU = (0, XU.n)(),
        pU = (0, EU.j)("replay", (UU => null !== UU));
      return UU || pU
    }

    function HU() {
      const UU = dU(),
        pU = (0, cU.d)(XU.h),
        aU = (0, EU.j)("connectedGame", (UU => UU.replay));
      return UU || pU || aU
    }
  },
  43356: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => KU,
      d: () => MU,
      e: () => rU,
      i: () => bU,
      l: () => CU,
      p: () => VU,
      s: () => nU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(43353),
      HU = aU(31),
      sU = aU(5065),
      hU = aU(1666),
      DU = aU(7209),
      vU = aU(43358),
      AU = aU(1455);

    function nU(UU, pU) {
      const aU = (0, EU.useRef)(null);
      return (0, EU.useLayoutEffect)((() => (dU.l.set(UU, aU.current, pU), () => {
        dU.l.set(UU, null)
      })), [UU, pU]), aU
    }
    const MU = {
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
      KU = (0, EU.forwardRef)((function(UU, pU) {
        let {
          slot: aU,
          canvasZone: cU = !1,
          lit: dU = !1,
          label: sU,
          className: hU,
          children: vU,
          ...nU
        } = UU;
        return (0, EU.useEffect)((() => (HU.n.Ov(DU.d), DU.q)), []), (0, AU.jsx)("div", {
          ref: pU,
          className: XU()("TouchKeyHit", `TouchSlot${aU}`, hU, {
            CanvasZone: cU
          }),
          ...nU,
          children: (0, AU.jsxs)("div", {
            className: XU()("TouchKey", {
              Lit: dU,
              Labelled: void 0 !== sU
            }),
            children: [vU, void 0 !== sU && (0, AU.jsx)("span", {
              className: "TouchKeyLabel",
              children: sU
            })]
          })
        })
      }));

    function VU(UU, pU) {
      (0, EU.useEffect)((() => () => {
        pU.current && (pU.current = !1, (0, sU.z)(UU, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function bU(UU) {
      const pU = pU => aU => {
        (0, hU.f)(aU.currentTarget, pU), UU(pU, aU.nativeEvent)
      };
      return {
        onPointerDown: pU(!0),
        onPointerUp: pU(!1),
        onPointerCancel: pU(!1)
      }
    }

    function CU(UU, pU) {
      const aU = (0, EU.useRef)(!1);
      VU(UU, aU);
      const cU = (0, EU.useRef)(null),
        XU = (pU, EU) => {
          pU && aU.current && (0, sU.z)(UU, !1, EU), aU.current = pU, (0, sU.z)(UU, pU, EU)
        },
        dU = () => {
          aU.current && (cU.current && (0, hU.f)(cU.current, !1), XU(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, EU.useEffect)((() => {
        pU || dU()
      }), [pU]);
      const HU = (0, vU.d)(dU, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: cU,
        handlers: {
          ...HU,
          ...bU(XU)
        }
      }
    }

    function rU(UU, pU) {
      return UU.filter((UU => null !== UU)).slice(0, pU.length).map(((UU, aU) => {
        const cU = pU[aU];
        return (0, AU.jsx)(EU.Fragment, {
          children: UU.render(cU)
        }, `${UU.id}:${cU}`)
      }))
    }
  },
  40325: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    var EU = aU(7820),
      cU = aU(7807);

    function XU(UU) {
      let {
        children: pU,
        showing: aU,
        globallyUniqueKey: XU,
        alwaysMountChildren: dU = !1,
        doGameplayStartStopOnShow: HU = !0,
        keepsMovement: sU = !1
      } = UU;
      return (0, cU.e)(!0, aU, XU, sU), (0, EU.b)(HU, aU), aU || dU ? pU : null
    }
  },
  43296: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => hU,
      g: () => sU,
      h: () => DU
    });
    var EU = aU(76);
    const cU = new Set,
      XU = new Set;

    function dU() {
      for (const UU of XU) UU()
    }

    function HU() {
      const UU = {
        element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
      };
      return cU.add(UU), dU(), () => {
        cU.delete(UU) && dU()
      }
    }

    function sU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, EU.useEffect)((() => UU ? HU(pU) : void 0), [UU, pU]), (0, EU.useEffect)((() => {
        UU && dU()
      }), [UU, aU])
    }

    function hU() {
      const UU = [];
      for (const {
          element: aU
        }
        of cU) {
        var pU;
        if (null === aU) return {
          anywhere: !0,
          boxes: []
        };
        const EU = null === (pU = aU.current) || void 0 === pU ? void 0 : pU.getBoundingClientRect();
        EU && EU.width > 0 && UU.push(EU)
      }
      return {
        anywhere: !1,
        boxes: UU
      }
    }

    function DU(UU) {
      return XU.add(UU), () => {
        XU.delete(UU)
      }
    }
  },
  43358: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU
    });
    var EU = aU(76);
    const cU = new Set;

    function XU(UU) {
      const pU = new Set(Array.from(UU.touches, (UU => UU.identifier)));
      for (const aU of cU) {
        for (const UU of aU.ids) pU.has(UU) || aU.ids.delete(UU);
        if (0 === aU.ids.size) {
          cU.delete(aU);
          aU.pressesOnPointerDown && "touchstart" === UU.type && Array.from(UU.changedTouches).some((UU => UU.target instanceof Node && aU.element.contains(UU.target))) || aU.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const HU of ["touchstart", "touchmove"]) window.addEventListener(HU, XU, {
        capture: !0,
        passive: !0
      });

    function dU(UU) {
      let {
        pressesOnPointerDown: pU = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aU = (0, EU.useRef)(UU);
      aU.current = UU;
      const XU = (0, EU.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: pU,
        release: () => {
          aU.current()
        }
      });
      (0, EU.useEffect)((() => {
        const UU = XU.current;
        return () => {
          cU.delete(UU), UU.ids.clear()
        }
      }), []);
      const dU = UU => {
        const pU = XU.current;
        for (const aU of Array.from(UU.changedTouches)) pU.ids.delete(aU.identifier);
        0 === pU.ids.size && cU.delete(pU)
      };
      return {
        onTouchStart: UU => {
          const pU = XU.current;
          pU.element = UU.currentTarget;
          for (const aU of Array.from(UU.changedTouches)) aU.target instanceof Node && UU.currentTarget.contains(aU.target) && pU.ids.add(aU.identifier);
          pU.ids.size > 0 && cU.add(pU)
        },
        onTouchEnd: dU,
        onTouchCancel: dU
      }
    }
  },
  43388: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      d: () => cU,
      g: () => XU
    });
    var EU = aU(76);

    function cU(UU) {
      return HU(UU, sU)
    }

    function XU(UU) {
      return HU(UU, hU)
    }

    function dU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function HU(UU, pU) {
      const [, aU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        if (0 === UU) return;
        const EU = window.setInterval((() => {
          const EU = pU(UU);
          aU((pU => (null === pU || void 0 === pU ? void 0 : pU.endsAt) === UU && pU.value === EU ? pU : {
            endsAt: UU,
            value: EU
          }))
        }), 250);
        return () => {
          window.clearInterval(EU)
        }
      }), [UU, pU]), pU(UU)
    }

    function sU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function hU(UU) {
      return Math.max(0, Math.ceil(sU(UU)))
    }
  },
  13949: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      h: () => sU,
      j: () => HU
    });
    aU(31);
    var EU = aU(2751),
      cU = aU(1961),
      XU = aU(1944);
    const dU = UU => {
        var pU, aU;
        return (0, XU.m)() && null !== (pU = null === (aU = (0, cU.g)()) || void 0 === aU ? void 0 : aU.getGlyphForNoaAction(UU)) && void 0 !== pU ? pU : null
      },
      HU = "controllerGlyph:",
      sU = UU => UU.startsWith(HU);
    XU.e, EU.h, EU.d
  },
  13782: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      f: () => cU
    });
    let EU = null;
    const cU = function(UU) {
        const pU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return EU = pU, () => {
          EU === pU && (EU = null)
        }
      },
      XU = () => {
        var UU;
        return null !== (UU = EU) && void 0 !== UU && UU.canCycle() ? EU.cycle : null
      }
  },
  67290: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => vE
    });
    const EU = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var cU = aU(76),
      XU = aU(5128),
      dU = aU(1423),
      HU = aU.n(dU),
      sU = aU(28),
      hU = aU(1944),
      DU = aU(43),
      vU = aU(1609),
      AU = aU(43284),
      nU = aU(2010),
      MU = aU(31);

    function KU(UU, pU, aU, EU, cU) {
      const XU = aU / 3,
        dU = UU => Math.min(2, Math.max(0, Math.floor(UU / XU)));
      return 3 * dU(cU - pU) + 2 - dU(EU - UU)
    }
    var VU = aU(67296),
      bU = aU(67302);
    const CU = 2 * Math.PI * 17;

    function rU(UU, pU, aU) {
      const {
        santaMarketMinX: EU,
        santaMarketMinZ: cU,
        santaMarketSize: XU
      } = UU;
      return (0, bU.d)(pU, aU, {
        mapMinX: EU,
        mapMaxX: EU + XU,
        mapMinZ: cU,
        mapMaxZ: cU + XU
      })
    }

    function TU(UU) {
      const pU = 100 / 3;
      return [UU % 3 * pU, Math.floor(UU / 3) * pU]
    }

    function fU(UU, pU, aU) {
      return KU(UU.santaMarketMinX, UU.santaMarketMinZ, UU.santaMarketSize, pU, aU)
    }

    function WU(UU, pU, aU, EU, cU) {
      if (UU >= 0) {
        const pU = 100 / 3,
          [XU, dU] = TU(UU);
        if (aU >= XU - cU && aU <= XU + pU + cU && EU >= dU - cU && EU <= dU + pU + cU) return UU
      }
      return pU
    }

    function qU(UU) {
      return UU - VU.c
    }
    const lU = "secretSantaDistrictEntered",
      RU = "data-here";
    class FU {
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
      update(UU, pU, aU, EU, cU) {
        const XU = performance.now(),
          dU = 100 / UU.santaMarketSize,
          HU = 4 + .008 * Math.min(1e3, XU - this.lastAt),
          sU = Math.hypot(pU - this.lastLeft, aU - this.lastTop) > HU * dU;
        this.lastLeft = pU, this.lastTop = aU, this.lastAt = XU;
        const hU = sU ? -1 : this.here,
          DU = WU(hU, EU, pU, aU, 1.5 * dU);
        if (DU !== this.here) {
          var vU, AU, nU;
          this.here = DU;
          const pU = UU.santaMarketDistricts[DU];
          hU >= 0 && XU - (null !== (vU = this.bannerAt[DU]) && void 0 !== vU ? vU : -1 / 0) >= 8e3 ? (this.bannerAt[DU] = XU, this.bannerSeq++, this.setBanner({
            key: pU,
            seq: this.bannerSeq,
            at: XU
          })) : (null !== (AU = null === (nU = this.getBanner()) || void 0 === nU ? void 0 : nU.key) && void 0 !== AU ? AU : pU) !== pU && this.setBanner(null)
        }
        var MU, KU;
        this.here !== this.drawnHere && (null === (MU = this.drawnCell) || void 0 === MU || MU.removeAttribute(RU), this.drawnCell = cU.querySelector(`[data-district="${this.here}"]`), null === (KU = this.drawnCell) || void 0 === KU || KU.setAttribute(RU, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(UU) {
        null === UU && null === this.banner || (this.banner = UU, MU.n.Ov(lU, UU))
      }
    }

    function PU(UU, pU) {
      if (!UU || "none" === UU.santaHintState || null === UU.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === UU.santaHintState) return {
        kind: "lost"
      };
      var aU;
      if (null !== UU.santaHintScarf) return {
        kind: "look",
        scarf: UU.santaHintScarf,
        hat: null !== (aU = UU.santaHintHat) && void 0 !== aU ? aU : null
      };
      const EU = null === pU || void 0 === pU ? void 0 : pU.santaMarketDistricts[UU.santaHintDistrict];
      return EU ? {
        kind: "district",
        district: EU
      } : {
        kind: "hunting"
      }
    }
    const IU = {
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
      ZU = ["blend", "clues", "bells", "tree", "coal"],
      xU = "secretSantaGiftedTipNext";

    function zU(UU, pU) {
      if ("caught" === UU || "coaled" === UU) return {
        tip: UU,
        next: pU
      };
      const aU = pU % ZU.length;
      return {
        tip: ZU[aU],
        next: aU + 1
      }
    }
    const BU = "secretSantaTipChanged";
    class uU {
      constructor() {
        this.shown = null, this.count = 0, this.BX = null, this.hideTimer = null
      }
      bA(UU) {
        this.clearTimers(), this.BX = setTimeout((() => {
          var pU;
          this.BX = null;
          const {
            tip: aU,
            next: EU
          } = zU(UU, null !== (pU = DU.g.getItem(xU)) && void 0 !== pU ? pU : 0);
          "gifted" === UU && DU.g.setItem(xU, EU), this.showNow({
            tip: aU,
            id: ++this.count
          })
        }), 700)
      }
      show(UU) {
        this.clearTimers(), this.showNow({
          tip: UU,
          id: ++this.count
        })
      }
      showNaughty(UU, pU) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: PU(UU, pU)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(UU) {
        this.set(UU), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(UU) {
        UU !== this.shown && (this.shown = UU, MU.n.Ov(BU, UU))
      }
      clearTimers() {
        this.BX && (clearTimeout(this.BX), this.BX = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class YU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = UU, this.minSpanMs = pU, this.element = null, this.animation = null
      }
      bind(UU, pU, aU) {
        this.element = UU, this.run(pU, aU)
      }
      run(UU) {
        var pU;
        let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (pU = this.animation) || void 0 === pU || pU.cancel(), this.animation = null, !this.element || null === UU) return;
        const EU = Math.max(1, aU, this.minSpanMs),
          cU = EU - aU,
          XU = UU => Math.max(0, Math.min(1, UU / EU));
        this.animation = this.element.animate([this.at(XU(Math.max(0, UU) + cU)), this.at(XU(cU))], {
          duration: Math.max(1, UU),
          fill: "forwards"
        })
      }
    }

    function NU() {
      return new YU((UU => ({
        opacity: .5 + .5 * UU
      })), 5e3)
    }
    class LU {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(UU, pU, aU) {
        var EU, cU;
        this.forgetOldRoundTrips(UU);
        const XU = UU - this.lastPressAt;
        if (this.lastPressAt = UU, XU < this.quietMs() || this.awaitingTimedOut(UU) || "idle" !== this.state || aU || UU < this.cooldownUntil || null === pU) return 0;
        const dU = Math.max(0, pU.awaySpeed) * ((null !== (EU = this.averageRoundTrip) && void 0 !== EU ? EU : 300) / 1e3);
        return pU.distance + dU > 5 ? 0 : (this.state = "predicted", this.predictedAt = UU, 500 + (null !== (cU = this.averageRoundTrip) && void 0 !== cU ? cU : 0))
      }
      bA(UU, pU, aU) {
        const EU = pU > 0 || !aU,
          cU = "predicted" === this.state;
        return aU && (this.cooldownUntil = UU + 1e3), EU && cU ? this.learnRoundTrip(UU, UU - this.predictedAt) : EU && this.awaitingTimedOut(UU) && (this.timedOutPressAt = null), pU > 0 ? (this.state = "confirmed", cU ? null : {
          kind: "start",
          ms: pU
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: aU
        })
      }
      expired(UU) {
        var pU;
        return !("predicted" !== this.state || UU - this.predictedAt < 1200 + (null !== (pU = this.averageRoundTrip) && void 0 !== pU ? pU : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(UU, UU - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var UU;
        const pU = this.recentRoundTrips.reduce(((UU, pU) => {
          let {
            ms: aU
          } = pU;
          return Math.max(UU, aU)
        }), null !== (UU = this.averageRoundTrip) && void 0 !== UU ? UU : 0);
        return Math.max(300, pU > 0 ? 1.5 * pU + 300 : 1e3)
      }
      awaitingTimedOut(UU) {
        return null !== this.timedOutPressAt && UU - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(UU) {
        for (; this.recentRoundTrips.length > 0 && UU - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(UU, pU) {
        const aU = Math.min(2e3, Math.max(0, pU));
        this.averageRoundTrip = null === this.averageRoundTrip ? aU : this.averageRoundTrip + .3 * (aU - this.averageRoundTrip), this.recentRoundTrips.push({
          at: UU,
          ms: aU
        })
      }
    }

    function GU(UU, pU, aU, EU) {
      const cU = aU[0] - UU[0],
        XU = aU[1] - UU[1],
        dU = aU[2] - UU[2],
        HU = Math.hypot(cU, XU, dU);
      if (0 === HU || EU <= 0) return {
        distance: HU,
        awaySpeed: 0
      };
      return {
        distance: HU,
        awaySpeed: (cU * (aU[0] - pU[0]) + XU * (aU[1] - pU[1]) + dU * (aU[2] - pU[2])) / HU / EU
      }
    }
    const SU = "secretSantaHudChanged",
      iU = "SecretSantaHudShown",
      jU = "SecretSantaMatchOrFinish",
      eU = "SecretSantaNaughtyLock",
      QU = ["Wrapping", "Naughty", "Cancelled"],
      tU = {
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
    class JU {
      constructor(UU) {
        this.onWrapStart = UU, this.view = tU, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new YU((UU => ({
          strokeDashoffset: 1 - UU
        }))), this.targetGlow = NU(), this.circleFade = NU(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new LU, this.district = new FU, this.tips = new uU, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = UU => {
          this.map = UU, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = UU => {
          this.arrow = UU, this.drawnArrow = ""
        }, this.bindCountdown = UU => {
          this.countdown.bind(UU, this.hintMsLeft())
        }, this.bindTargetGlow = UU => {
          this.targetGlow.bind(UU, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = UU => {
          this.circleFade.bind(UU, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = UU => {
          var pU;
          this.stopRing(), this.ring = UU, this.ringFill = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SecretSantaRingFill")) && void 0 !== pU ? pU : null;
          const aU = this.view.naughtyEndsAt - performance.now();
          UU && aU > 0 && this.runRing("Naughty", aU)
        }, this.bindFlash = UU => {
          var pU;
          null === (pU = this.flashAnimation) || void 0 === pU || pU.cancel(), this.flashAnimation = null, this.flash = UU
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(UU) {
        this.district.reset(), this.tips.clear(), this.Ov({
          ...this.view,
          market: UU,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(UU) {
        UU !== this.view.bells && this.Ov({
          ...this.view,
          bells: UU
        })
      }
      receiveHint(UU) {
        const pU = this.view.hint,
          aU = yU(this.view.nextHintAt, performance.now() + UU.santaHintNextInMs, 1e3),
          EU = aU > this.view.nextHintAt,
          cU = !pU || pU.santaHintContract !== UU.santaHintContract || pU.santaHintDistrict !== UU.santaHintDistrict || pU.santaHintCircleX !== UU.santaHintCircleX || pU.santaHintCircleZ !== UU.santaHintCircleZ,
          XU = "hunting" === UU.santaHintState && (EU || cU) ? this.view.pulse + 1 : this.view.pulse;
        XU !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Ov({
          ...this.view,
          hint: UU,
          nextHintAt: aU,
          pulse: XU
        }), this.restartCountdown()
      }
      receiveStatus(UU) {
        var pU, aU;
        const EU = performance.now(),
          cU = yU(this.view.endsAt, EU + UU.santaStatusMsLeft),
          XU = UU.santaStatusNaughtyMs > 0 ? yU(this.view.naughtyEndsAt, EU + UU.santaStatusNaughtyMs) : 0,
          dU = 0 !== XU && 0 === this.view.naughtyEndsAt,
          HU = null !== (pU = UU.santaStatusTreeLitInMs) && void 0 !== pU ? pU : null,
          sU = null === HU ? 0 : yU(this.view.treeLitAt, EU + HU),
          hU = !0 === UU.santaStatusRush,
          DU = hU && 0 === this.view.rushBannerAt ? EU : this.view.rushBannerAt;
        this.Ov({
          ...this.view,
          status: UU,
          endsAt: cU,
          naughtyEndsAt: XU,
          treeLitAt: sU,
          rush: hU,
          rushBannerAt: DU,
          shown: UU.santaStatusMsLeft > 0
        }), this.scheduleEnd(cU - EU), dU ? (this.runRing("Naughty", UU.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === XU && null !== (aU = this.ring) && void 0 !== aU && aU.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(UU, pU) {
        if (!this.view.shown) return;
        const aU = this.wrap.press(UU, pU, this.view.naughtyEndsAt > UU);
        aU > 0 && this.startWrapRing(Math.max(1, aU - (performance.now() - UU)))
      }
      receiveWrap(UU, pU) {
        const aU = this.wrap.bA(performance.now(), UU, pU);
        "start" === (null === aU || void 0 === aU ? void 0 : aU.kind) ? this.startWrapRing(aU.ms): "end" === (null === aU || void 0 === aU ? void 0 : aU.kind) && this.endWrapRing(aU.done)
      }
      snowBlink() {
        var UU, pU, aU;
        null === (UU = this.flashAnimation) || void 0 === UU || UU.cancel();
        this.flashAnimation = null !== (pU = null === (aU = this.flash) || void 0 === aU ? void 0 : aU.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== pU ? pU : null
      }
      frame(UU, pU) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: aU,
          hint: EU
        } = this.view;
        if (!this.view.shown || !aU || !pU || !this.arrow || !this.map) return;
        const [cU, XU] = rU(aU, pU[0], pU[2]), dU = Math.min(100, Math.max(0, cU)), HU = Math.min(100, Math.max(0, XU)), sU = Math.min(95, Math.max(5, dU)), hU = Math.min(95, Math.max(5, HU)), DU = Math.round(180 * qU(UU) / Math.PI), vU = `${sU.toFixed(1)}% ${hU.toFixed(1)}% ${DU}`;
        vU !== this.drawnArrow && (this.drawnArrow = vU, this.arrow.style.left = `${sU.toFixed(1)}%`, this.arrow.style.top = `${hU.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${DU}deg)`), this.district.update(aU, dU, HU, fU(aU, pU[0], pU[2]), this.map);
        const AU = "hunting" === (null === EU || void 0 === EU ? void 0 : EU.santaHintState) ? EU : null,
          nU = null !== AU && kU(AU, pU);
        nU !== this.drawnInCircle && (this.drawnInCircle = nU, this.map.toggleAttribute("data-in-circle", nU))
      }
      dispose() {
        var UU;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(jU), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (UU = this.flashAnimation) || void 0 === UU || UU.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(iU, eU), this.view = tU
      }
      Ov(UU) {
        this.view = UU, document.body.classList.toggle(iU, UU.shown), document.body.classList.toggle(eU, UU.shown && 0 !== UU.naughtyEndsAt), UU.shown && (this.clearFinishEnd(), document.body.classList.add(jU)), MU.n.Ov(SU, UU, !0)
      }
      scheduleEnd(UU) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Ov({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(jU)
          }), 13e3)
        }), UU)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var UU;
        return "hunting" === (null === (UU = this.view.hint) || void 0 === UU ? void 0 : UU.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const UU = this.hintMsLeft();
        this.countdown.run(UU), this.targetGlow.run(UU, this.targetFadeMs()), this.circleFade.run(UU, this.targetFadeMs())
      }
      runRing(UU, pU) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(UU);
        const [aU, EU] = "Wrapping" === UU ? [CU, 0] : [0, CU], cU = [{
          strokeDashoffset: aU
        }, {
          strokeDashoffset: EU
        }], XU = this.ringFill.animate(cU, {
          duration: pU,
          fill: "forwards"
        });
        this.ringAnimation = XU, "Naughty" === UU && (XU.onfinish = () => {
          this.ringAnimation === XU && this.stopRing()
        })
      }
      startWrapRing(UU) {
        this.runRing("Wrapping", UU), this.onWrapStart()
      }
      endWrapRing(UU) {
        const pU = this.ring;
        if (null === pU || void 0 === pU || !pU.classList.contains("Wrapping")) return;
        var aU, EU;
        UU ? null === (aU = this.ringAnimation) || void 0 === aU || aU.finish() : null === (EU = this.ringAnimation) || void 0 === EU || EU.pause();
        pU.classList.toggle("Cancelled", !UU);
        const cU = pU.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: UU ? 1.6 : .8
        }], {
          duration: UU ? 350 : 300,
          easing: UU ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = cU, cU.onfinish = () => {
          this.ringEndAnimation === cU && this.stopRing()
        }
      }
      stopRing() {
        var UU, pU, aU;
        null === (UU = this.ringAnimation) || void 0 === UU || UU.cancel(), null === (pU = this.ringEndAnimation) || void 0 === pU || pU.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (aU = this.ring) || void 0 === aU || aU.classList.remove(...QU)
      }
    }

    function yU(UU, pU) {
      return 0 === UU || pU - UU > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? pU : Math.min(UU, pU)
    }

    function kU(UU, pU) {
      let [aU, , EU] = pU;
      const {
        santaHintCircleX: cU,
        santaHintCircleZ: XU,
        santaHintCircleR: dU
      } = UU;
      return null !== cU && null !== XU && dU > 0 && Math.hypot(aU - cU, EU - XU) <= dU
    }
    var oU = aU(1455);
    const gU = "secretSantaControlsShown",
      mU = (0, cU.memo)((function(UU) {
        let {
          controller: pU
        } = UU;
        const {
          isTouchScreen: aU
        } = (0, sU.o)(["isTouchScreen"]), EU = (0, hU.z)(), {
          t: XU
        } = (0, vU.J)(), dU = (0, nU.e)(SU, pU.getView()).shown, MU = (0, AU.l)(), [KU] = (0, cU.useState)((() => {
          var UU;
          return null !== (UU = DU.g.getItem(gU)) && void 0 !== UU ? UU : 0
        })), [VU, bU] = (0, cU.useState)(KU >= 2), [CU, rU] = (0, cU.useState)(!1), TU = (0, cU.useRef)(!1), fU = aU && !EU, WU = !VU && CU && dU && !fU;
        return (0, cU.useEffect)((() => {
          if (!dU || CU || VU) return;
          const UU = setTimeout((() => {
            rU(!0)
          }), 16500);
          return () => {
            clearTimeout(UU)
          }
        }), [dU, CU, VU]), (0, cU.useEffect)((() => {
          !WU || MU || TU.current || (TU.current = !0, DU.g.setItem(gU, KU + 1))
        }), [WU, MU, KU]), (0, cU.useEffect)((() => {
          !VU && CU && dU && fU && (pU.tips.show("give"), DU.g.setItem(gU, KU + 1), bU(!0))
        }), [VU, CU, dU, fU, pU, KU]), (0, AU.m)(WU ? "secretSanta" : null, MU, (() => {
          bU(!0)
        })), WU ? (0, oU.jsxs)("div", {
          className: HU()("ControlsTutorialDiv", {
            Covered: MU
          }),
          children: [(0, oU.jsx)(AU.i, {}), (0, oU.jsx)(AU.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, oU.jsx)(AU.d, {
            header: XU("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), EU && (0, oU.jsx)(AU.d, {
            header: XU("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var wU = aU(89),
      OU = aU(1932),
      Up = aU(43356),
      pp = aU(7209);

    function ap() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Ep = (0, cU.memo)((function(UU) {
      let {
        controller: pU,
        aim: aU
      } = UU;
      const EU = (0, nU.e)(SU, pU.getView()).shown,
        {
          clientEscMenuOptions: XU
        } = (0, sU.o)(["clientEscMenuOptions"]),
        dU = XU.touchActionButtons ? Up.d.Context : Up.d.Primary,
        [HU, hU] = (0, cU.useState)(ap);
      return (0, nU.c)(pp.d, (() => {
        hU(ap())
      })), EU && null !== HU && void 0 !== HU && HU.isConnected ? (0, wU.createPortal)((0, oU.jsx)(cp, {
        aim: aU,
        slot: dU
      }, dU), HU) : null
    }));

    function cp(UU) {
      let {
        aim: pU,
        slot: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)();
      return (0, oU.jsx)(Up.b, {
        ref: pU.bindKey,
        slot: aU,
        className: "SecretSantaGiveKey",
        label: EU("secretSantaHud:giveKey"),
        ...(0, Up.i)((UU => {
          UU && pU.press()
        })),
        children: (0, oU.jsx)(OU.d, {
          name: "gift"
        })
      })
    }
    var Xp = aU(951);

    function dp(UU, pU, aU) {
      const EU = aU[0] - UU[0],
        cU = aU[2] - UU[2],
        XU = Math.hypot(pU[0], pU[2]);
      let dU = UU[1];
      const HU = XU > 0 ? (EU * pU[0] + cU * pU[2]) / XU : 0;
      HU > 0 && (dU += pU[1] / XU * HU), dU = Math.max(aU[1], Math.min(aU[1] + 1.8, dU));
      const sU = [EU, dU - UU[1], cU],
        hU = Math.hypot(sU[0], sU[1], sU[2]),
        DU = Math.hypot(pU[0], pU[1], pU[2]);
      if (0 === hU || 0 === DU) return 0;
      const vU = (sU[0] * pU[0] + sU[1] * pU[1] + sU[2] * pU[2]) / (hU * DU);
      return 180 * Math.acos(Math.max(-1, Math.min(1, vU))) / Math.PI
    }
    const Hp = [1, .82, .3],
      sp = Xp.f.QM * Xp.f.playerEyeToHeightRatio;

    function hp(UU, pU, aU, EU) {
      var cU, XU;
      let dU = null,
        HU = 1 / 0;
      for (const sU of aU) {
        const aU = dp(UU, pU, sU.feet);
        if (aU > 20) continue;
        (aU < HU || aU === HU && null !== dU && sU.distance < dU.distance) && EU(sU) && (dU = sU, HU = aU)
      }
      return null !== (cU = null === (XU = dU) || void 0 === XU ? void 0 : XU.id) && void 0 !== cU ? cU : null
    }

    function Dp() {
      const UU = [],
        pU = [];
      for (let aU = 0; aU < 40; aU++) {
        const EU = aU / 40 * Math.PI * 2,
          [cU, XU] = [Math.cos(EU), Math.sin(EU)];
        UU.push(.48 * cU, 0, .48 * XU, .66 * cU, 0, .66 * XU);
        const [dU, HU] = [2 * aU, 2 * aU + 1], [sU, hU] = [(aU + 1) % 40 * 2, (aU + 1) % 40 * 2 + 1];
        pU.push(dU, HU, hU, dU, hU, sU, dU, hU, HU, dU, sU, hU)
      }
      return {
        positions: UU,
        indices: pU
      }
    }
    class vp {
      constructor(UU, pU) {
        this.api = UU, this.give = pU, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = UU => {
          this.key = UU, this.shownCheckedAt = -1 / 0, UU || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(UU, pU, aU) {
        this.refreshShown();
        const EU = this.shown && pU && !aU ? this.mM(UU, pU) : null;
        this.setPicked(EU), null !== EU && this.drawRing(EU)
      }
      press() {
        const UU = performance.now();
        null === this.picked || UU - this.lastSentAt < 300 || (this.lastSentAt = UU, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const UU = performance.now();
        if (UU - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = UU;
          const pU = this.key;
          this.setShown(null !== pU && null !== pU.offsetParent && "visible" === getComputedStyle(pU).visibility)
        }
      }
      setShown(UU) {
        UU !== this.shown && (this.shown = UU, document.body.classList.toggle("SecretSantaGiveKeyOn", UU))
      }
      mM(UU, pU) {
        const {
          api: aU,
          drawn: EU,
          eye: cU
        } = this;
        return cU[0] = pU[0], cU[1] = pU[1] + sp, cU[2] = pU[2], this.candidates.length = 0, aU.forEachEntity((XU => {
          if (aU.isLocalPlayer(XU) || !aU.isEntityInteractable(XU) || !aU.isEntityDrawn(XU) || !aU.readDrawnPosition(XU, EU)) return;
          const dU = Math.hypot(EU[0] - pU[0], EU[1] - pU[1], EU[2] - pU[2]);
          if (dU > 5 || dp(cU, UU.cameraDirection, EU) > 90) return;
          const HU = this.feet[this.candidates.length] ??= [0, 0, 0];
          HU[0] = EU[0], HU[1] = EU[1], HU[2] = EU[2], this.candidates.push({
            id: XU,
            feet: HU,
            distance: dU
          })
        })), hp(UU.cameraPosition, UU.cameraDirection, this.candidates, (UU => this.canSee(cU, UU.feet)))
      }
      canSee(UU, pU) {
        const {
          api: aU
        } = this, EU = pU[0] - UU[0], cU = pU[1] + 1.2 - UU[1], XU = pU[2] - UU[2], dU = Math.ceil(Math.hypot(EU, cU, XU) / .25);
        for (let HU = 1; HU < dU; HU++) {
          const pU = HU / dU;
          if (aU.isSolidToPlayerBlockId(aU.getBlockId(Math.floor(UU[0] + EU * pU), Math.floor(UU[1] + cU * pU), Math.floor(UU[2] + XU * pU)))) return !1
        }
        return !0
      }
      setPicked(UU) {
        var pU, aU;
        UU !== this.picked && (this.picked = UU, null === (pU = this.key) || void 0 === pU || null === (aU = pU.firstElementChild) || void 0 === aU || aU.classList.toggle("Lit", null !== UU), null === UU && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(UU) {
        const {
          anchor: pU
        } = this;
        if (!this.api.readDrawnPosition(UU, pU)) return;
        pU[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(Dp(), {
          rgb: Hp,
          alpha: .9
        }, pU));
        const aU = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = aU, this.ringScale[2] = aU, this.api.setGameMesh(this.ring, {
          anchor: pU,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var Ap = aU(43370),
      np = aU(7462),
      Mp = aU(1473),
      Kp = aU(1651),
      Vp = aU(43388);
    const bp = (0, cU.memo)((function(UU) {
      let {
        controller: pU,
        naughtyEndsAt: aU
      } = UU;
      return (0, oU.jsxs)("div", {
        ref: pU.bindRing,
        className: "SecretSantaRing",
        children: [(0, oU.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, oU.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, oU.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: CU,
              strokeDashoffset: CU
            }
          })]
        }), aU > 0 && (0, oU.jsx)(Cp, {
          endsAt: aU
        })]
      })
    }));

    function Cp(UU) {
      let {
        endsAt: pU
      } = UU;
      const {
        t: aU
      } = (0, vU.J)(), EU = (0, Vp.g)(pU);
      return EU <= 0 ? null : (0, oU.jsxs)(Kp.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, oU.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, oU.jsx)(OU.d, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", aU("secretSantaHud:naughty")]
        }), (0, oU.jsx)("span", {
          children: aU("secretSantaHud:naughtyWait", {
            seconds: EU
          })
        })]
      })
    }
    const rp = "user-magnifying-glass",
      Tp = "eyes",
      fp = "tree-christmas",
      Wp = {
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

    function qp(UU) {
      return UU && Wp[UU] || "snowflake"
    }
    const lp = "SecretSantaDistrictBanner",
      Rp = {
        animationDuration: "2200ms"
      },
      Fp = (0, cU.memo)((function(UU) {
        let {
          controller: pU
        } = UU;
        const {
          t: aU
        } = (0, vU.J)(), EU = (0, nU.e)(lU, pU.district.getBanner()), [XU, dU] = (0, cU.useState)(null), sU = Pp(XU);
        return EU && EU.seq !== sU ? (0, oU.jsxs)(Kp.e, {
          level: 3,
          surface: "hud",
          className: HU()(lp, `District-${EU.key}`),
          style: Rp,
          onAnimationEnd: UU => {
            UU.target === UU.currentTarget && dU({
              seq: EU.seq,
              element: UU.currentTarget
            })
          },
          children: [(0, oU.jsx)(Kp.e, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, oU.jsx)(OU.d, {
              name: qp(EU.key)
            })
          }), aU(`secretSantaHud:district_${EU.key}`)]
        }, EU.seq) : null
      }));

    function Pp(UU) {
      const [pU, aU] = (0, cU.useState)(-1);
      return (0, cU.useEffect)((() => {
        if (!UU) return;
        const {
          seq: pU,
          element: EU
        } = UU, cU = () => {
          const UU = null === EU.nextElementSibling;
          return UU && aU(pU), UU
        };
        if (cU() || !EU.parentElement) return;
        const XU = new MutationObserver((() => {
          cU() && XU.disconnect()
        }));
        return XU.observe(EU.parentElement, {
          childList: !0
        }), () => {
          XU.disconnect()
        }
      }), [UU]), pU
    }
    var Ip = aU(2820),
      Zp = aU(1639);
    const xp = "\x01",
      zp = "\x02";

    function Bp(UU) {
      let {
        scarf: pU,
        className: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)();
      return (0, oU.jsxs)("span", {
        className: HU()("SecretSantaScarf", `Scarf-${pU}`, aU),
        children: [(0, oU.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), EU(`secretSantaHud:scarfName_${pU}`)]
      })
    }
    const Yp = {
      santa: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA2OSURBVHic7Z1bbBzVGcf/55y57Xq943ucG5vENAbbQAiBkNL0SlNoUVSgfWh5KJXSQiUqtfBUtUKteIOXPvSlQuoTKq3UQtVWbR8IhXBJTANKIEmJUpLYuRhix85u1rtz5nb6sJes13udmd1ZE/8kP3jGO3P2/Od833++c2YMrBIqJOwGeEDTdf0BADuFEAOEkDkAkwDOJJPJd8NuXLOsKAF0Xe8F8BiAzwMYA5DI75oC8KIQ4kAqlfpnyM1sihUjQCwWG2OMPQXgTgC3VPmzAwCeXEkjgYXdgEbQdf1eSunTAPaUXPWVSADYwBj7t2VZ6TY20TOdLoCm6/r3AfwYwL0AtMKOCCV4ON6FCCW4aDulnxlkjK3VNO0NzrkRSquboGMFiEaja7u6un5FCLkfwO7Sfb2MYl9vN0ZVGROaguPcwlVXFHZrACQAKuf8MAA7lC/QIB0pgK7rdzDGngHwlfJ4P6HJ2NfbjT6JFrdt0xQcMUwYoijCGgBKJBJxDMM40ubmN0WnCaDpuv5NAE8D+DqAntKde2IRPBSPQiZLvYNMCEYUGUe5CbuoARIAejVNO885P92+r9AcHSOAruu9mqY9AeCRvM0sEqEE+3q7sSOiVP18N6PophTHuVW6OQFgQJblI6Zpzraw+Z7pCAFisdgYpfSXAO4DcFfpvnUyw4/6urFOrt/UdTIDAcFH5pKwP0gp3cgYe6sTnVHoAtSymDsiCvb1diNCG79dGVEkzNgOLtluYZMGoEuSpEHDMF7rtKQcpgB1LeaeWMTTgUcVGSfNJc6ohxBiq6raxzl/M6D2B0IoAjRqMb0iE4KbVBmHjSVJ+QYAiqZpac75CX/fIDjaLkCzFtMrEUpwgyzhcNYs3ZwAMKxp2gec8xnfJwmAdgrgyWL6oY9R9DFWyRl1TLmiLQL4tZh+WCczLDhuxXJFPB5/NZPJmNU/3XpaLkBQFtMP1coVjuNEwi5XtPSbx+Pxb1BKfx6UxfTDNk3BoSwvTcpr8kk5GWZSbpUAWjwef5wQ8sOgLaZXZEIwWrlcsSYajX5kGMZ0WxuUJ3ABChYTwLfKQ04QFtMP1coVQog1YZUrAhWgu7v7HkmSngPwQHnICdJi+mGdzGAIgWlraVKmlPYyxv7TbmcUlACarusPEkJ+Vh5yAGBvdxR7A7aYfhhV5UrlCkmSpA3tLlf4FiAaja6NRqOP17KY21pkMf1QoVyxBgBXVVXjnL/Trnb4EiAWi41JkvSLahbzp/1xDEmh1/sqIhOChCwtS8qEkJiqqrOc81PtaIfn3qllMXd3qXi0J9YxIaca3YxWLFcQQja0q1zhRYC6FvNLXVrtI3QQfYwiQihOmuGUK5oSoJbFXCczPNoTC81i+iGhSKGVKxoWoJ7F/F5PLHSL6YewyhUNCaDr+rdXisX0QxjliroCxOPx+wkhT64ki+mVWuUKRVFOmaZ5Luhz1hRA1/U78rNWj5Ru73SL6Ydq5QpCyLCqqu9wzueDPF/NHtQ07R4AT5VOnqwUi+mHauUKQshA0OWKmlmTEBIrTbg7Igr2dkeDOndHs7c7ihFFKt3UA+BOWZafKM+Dfqg5AlRVvRHAzsIIuOy4GFNlxNjKdTvNMK4qlcoVIshyRb0QFCGE3JNfUQAHwJzj4FZVAfsUh6AC7ShX1BSAc76gqmoPgK2FUTDvuBikFMOyhOtAA3QzikHGcNRYWq6glM5RSo/6zQf1bIwty/ICpfRGAOOFjdO2g3FFQtd1EoqGJFapXDHMGPuEc/6en2PX9ZGmac5qmtYL4NbCKOBCwM21AJHrQISM40I4Ls7aDrLXlsD3AGCapp30U7RryMhrmnaGELI2n5ABALOOixGZIUop5DZNrIfBguXgomlBANApxakyayqEuMw5n/RaqmhIAM65oaqqTQgZKU3IKVcgITEolEL6lCUEVwAXTQvz9rV+7aYEaVdgvqReRAgZUFX1tNeE3PCtLOf8YnlCXnBdbJQZFABRxvBpGQjcFbjALWRcd9m+tRLFh5aDknGwxk9CbqaWUDEhn7dd3K7JMF2BCKUr3hklbQcXuYVc0FkOIwQSyX3vEjwn5KaKOdUSMiHAOonBFljRSfmSaWPWsqt0/TWGGMW07QaSkJuuplVLyKOKlD8YgbrCYpErgCnDxFXXaeCvcwSVkJsWoFZCHlUkmEJAJhTSChEh47iYMsyqIacaQSVkT/XkWgk5TikM14VGaceXK0otpheCSMheC/pVE/J2LTcnzIVAtEOTciWL6YUgErLnGZVaCXmDxCAAmEIg2mFJuZbF9ILfhOxrSqtWQlYJgSPQUc6onsX0ip+E7EuAagn5vO3g1vzyFFsIMEJCL1c0ajG94Cch+57UrZSQM0LgqiuKM0qGK0JLyl4sphcqJWRCyDRj7ESthBzErLrNGDvNGLulNCHPOi5USrA2P3Gfdd22lyu8WkwvVEnIGwG8VOu5g0CCcyaTmQHwbP6NVUVez3Ccz682EwDmLRtu6/sCADBn2ZjmJpw2dH6BcUVC/9J8l5Akqea6ncCyYzKZfFcIsUyEv6YNzDq5q8ISAkm7taHAFcAFbmHOav9zd6ZYJvaVep8JdGEP5/yUqqqx0tUUDoAZ28GoIkEiBLYQLStXcFdgmpvIBmQxm+Gy4+IviybSS4f4Kcdx/lgrBAW+sopz/n4kErkFQDS/igAZITDv5EoVyF8pQZcrChazNT6nNsdNG69kTZSN7StCiN85jlPzLS2tWNpmU0qPMsZuArC5sIZmwXVhCoFNcsEZBVeumOEW5uz2d70pBN4yLLxvLgt3VwC8DeC5dDpd8+nLlqwttCwrLcvy/yilNwP4TGH7jOMizgiGWO60lvA3h2C5AucMC4shhZz9Wavc9QDABwD2W5b1k3qdj1Y+qG2a5mw0Gj0nhBgpXV133naxSZbQRQlcH+WKjOPiXAvuahthynbwStYqj/cAcEAI8UIqlXrGsqy6CRitflLeMIxpTdMW87mgmJTPWg7G1VxSdgTgAtBo4yLMWTZmfFQx/XDIsDBpWMviPYBXhRC/TqVSL7R0PqAJtFgstjXviLKEkIFCUuZC4Kx1rVxhNViuKFQxr7TYylbCFAJ/y5iYWn7uDwDsB/BsKpV6vdnjBuoF8y/m2AxgOyFkV9n7nZcxrsjY06UWfx+UpaoicFfgPDdhLffaLWfGdvFK1qzk8w8AeNOyrN/kb0abxpcAuq5vAbCFEDIhhNgJYFedVwsv48H+GDa51xqzRpGXlSuStoNLpt3Wu9oCx00bhwyr0q4DQojnCSFvJ5NJz6/FbEqAaDS6ljG2hVI6BuDLXjp8qKcLE4lBjCcGMZEYxFBPF46+PInkhdxzDzIh6Jeloggz3ELSCSfkHMhalUJOOVMADgJ41XXdE47jnG5mNNQUoNDhjLHRkit8Y/nbrmrRpcmYSAwVO3zz8PKP2tzCu394C/xqFgAQoRQxRnGBWzBE+y2mPhDHh5qC109/jMXKV381rgA4B+AgIWTScZyT9QRZJkA+jm8nhOz20uEAsHN0fc0Or0R6LoWjL0/C4TkDkXXdUOL9xps3YuwLY5DzBuHMx1dwbGoWx6dmMXnyQrOHKwoihHjDdd330un0kof9lgjQ29u723Xd+wBsA/DZRjt+IjGIiU3XrnKvzJ3+BCf+kZtKFQDSTnuj/vjnx7H59s01/6YgxrGzl3BsquG32xTujI9QSv+1sLDwRmFHUYD8ex8eE0JsK38ispzNwz2YSAzirtH1vjq8Ep/89wJO7n8fAGC6oi0hSFZl7Hp4F+KD8aY/e2xqFu+cvIBjU7M483Hde68DhJAjtm3/tjASigLouv4DAN8F8MXyTxU6PHeFD6FLa+3T8KXhaNFxW+Z+9IE4+jb0Y+vdW4shxw+LhoVjU5dyI6S6IK8B+H0ymXweZQK8WOpqto8MY88dW9rS4ZUoiMCN4FYwRONR9K/vR/+G3E8k3trXphUE+fvkqdJwNQXgYDKZ/A7y/+igwHCppfzc+Aas74shY5hwXBeqzKDKUvk5WkZsII7bHtyJoy9Pwsp6uwGTVRnDW4bb1uEFUhmO1KKBZIbDdRxMJAZKBUgAOFP4pW6PcssGL5ldUmUJEVWCKkuQW/ygdlGElyZxJcvrBiJZlZdc4V5iuhcWDROpDMf81SxSi83915SmL+lSQQghUBUJWn50tEKQ2EActz20E4f/fAhpY/lLS/rX92N4ZDiUDk8tGkhlOGzHe4j0FVOEEDC4BSP/WH9BkIiSGyFSQAuyYgNx7Hj4bhz800HEBuLFK7x/Q38gx68Ht2ykFjnmr2Z8d3g5gQb1ckEYo1BlqZg//AgSG4jjq49/LcDWVqfQ4cmMgdQiXxKCg6alWdVxXGQcE5l8WGSMIqLIOUEUCbRDVu7ajlsMKfNXsy3t8HLaZ2vygqSzHOlcyQeyxK6NkDYKUtrhqQzHYoXc0i7aKkA5lu3Asp2iIKosQVWklljeUmvYrFNpJaEKUE4ly+tVkE7t8HI6SoBymrG8QVrDdtLRApRSzfJeTi6uqA4vZ8UIUE5BkPn8JM5KpTMeXbmOWRUgZFYFCJlVAUJmVYCQWRUgZFYFCJlVAUJmVYCQWRUgZFYFCJlVAUJmVYCQ+T9SqbruBWaY5QAAAABJRU5ErkJggg==",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA9mSURBVHic7Z1bbBzXecd/Z2b2Tu0sL6Luomj5EtuyIyuNaFu24zoJDAeIgxoOEgF5cF7aoA9N0YfAaVEkRRAU8EtbIH0o2qAFGtRI6xcngC+xYyduZIFB4kvDWKFki16JomiSu+Tscnd2dmfm9GFnyd3lrrj3XVn8AwSx3DkzZ77/zHe+6yHsoK8Q/Z5AEwgODQ3dpCjKJHBCCHEfcBA4BFwGzkop/1cIcQ64aBjGar8n3AgGnoBwOLxP07QnhRCPAXcAE9sMiQsh5qWUPwF+bhjGb3s01Zag9nsC10I0Gr1ZVdXvCCG+ADwIxBoYFgMOA7cARwKBQMayrPd7MN2WMLAEhMPhfYqifMkT/vEWThEDIkKIS8FgMGdZ1tUuTLNtaL28mK7rNwE3CSGOSSmngL2eoK5KKc8Cb7muO7e+vv6eoijDntqpEL4eVTg1FeT+kyEemApy6IDGmekcL76a4cx0jktX7PLDjwghHpdSXozFYocApJRZx3Hm19fXLwK5Xt5/LXR9DdB1fRh4EngEuK8RHQ6cBV4D/qZ0/C1HfTzznVFOnggSCNSetmm6vP07ix/8m8HPXjfLz1d9zTjwnhDiZ1LKGW/RvtiB220aXX0DIpHIXiHEt6WUx4GHGhw24f3sLxfcrojCnnGF+HweVYFQSCEcUljPuCSSNolVG9OUxeuGRfX5al5DSvmYR8azsVjsx2tra++0ectNo2sEeE/+F5sUfjnqjnFcWM+4rGdcLnxgtTfRIhlPSynvj8Vi3+w1Cd18A4Y9tbNFkKemgpyaCnHqZBA9qvCr6Rxv/trkhVeyXZlIad0AODOdw0i5tQ57SEr5FV3XU71UR10jQEo57jlLAOzbo/LMd0d59JEIilJ57LHb/XzjqSgFW/LTF9f56+8nWUnUFFJDiO4SfOHz4Y2F+tjt/orvZ87leeHVLGemTc5MV6zDp6WUzwPXPwGKogSllBv6d98ejaOTGu/PWQT8gnBIIeTp8OSqTSJpk0q7BAIwNqK2RcCXH4+wZ9xHKCQYiqi4Lhukm6ZLTBc8+scB/ui4SiLp8IcLhdLQCUVRgu3eezPoqRlagpWXWHmHVcPphA6viYItKaQlqfQmkfML+Y2FelCgNHDMxwKm6Q6c8LmRCBhUtK2CwuHwPlVVb1JV9TYp5ZQQ4k4p5QHgSmem+PFGywREo9GvCSEe9LzbQ1LKGEXrB+/3kQ7O82OLlgjQdf37Xozm/gYjlDuog6YJiEajXwMeaNG77QmiUZXxMY2s6WKaLk6VRSvzEplxcDMuMte6udsJNE2Ap3a2CP/Y7X4e8KKUx+7wc2Y6x5ueo1MVoew6NE0Q01ViejHavp5xmXs/hz2fR2ZcZL7MGnJ6OrUtaEUFPVr+4Z/+fpTPPxxhfKwytXD4iSFOPzEEwC/PmLzyi0x7M20Cti1ZXLIrHDw34+Ku9lnaNdAKARXRxU/fE2DNsMlkHEKhoofrurC0YpNM2iS8m96/r3e5n7l4nrl4vmfXawcd84TLPc9B9DgHFTuOWJ/Rl1jQ9YBqBxMYB5aklPPlqdN2r9MzAj73mTATB/2YObeuedhLZC3J7ILLSrpiEnHXdQ/quv4v1Q5mCUIUs22qqsZ1XT8rhJiWUs4YhvFqK/Po6RsQCAgCgaJ5mEjazC8UGhjVGZiWZGbO4fxVh9kFl8srNdl/WQhxukEHs5TWvE8I8XwsFju0trb2783Oq20CZNZFhLdfSrIph/MfWBWWUTeRNSXnzheYvVDg3AWbS/Pb+iJvAJ9owcGckFL+BfCGruuXm30T2iag8LscBARKVEHZpSKiRXPTzbjIdQeZKdrgl8Y11D2+di/XEF5+Pcd/Pdew37EGvAnMA39a/WW5g3npin2t1OlDwGeB3hIAgCVxlx3c5eKTnU/Y2Pn+KfgGTeC1Uk2pEOKclPIvS1+cPBHgz57SefhUCD1a+XZ/46koeLnln7y0zg9/lC7/+jTw7WbmeiNZQeUCn3YcZ9ZxnIvZbPZqLBb7brmDedcdfm6/VWPNsMnnlbISGIdE0iGxarOecXjoPj8//FHFNbaredqCG4IAIcTfOY7zSkngjY4rT52aptsVo+GGIAAgnU6f6fccaqGvBIRCoq8hC6947Ka+TaDXBIRCgnCwqFNDoeLi1q2qiO2g6/q3vMLdg+XlM71GKwRUFLt+9R9SHJ/UOD6hcXxSY29s02qYXXA4v+Ayu+ASGXP4wTNDnZp3W9B1/cfAyUFIm7ZCwLPA06UPi2suL72d56W3i+Hfm/eq+DQ4N1/pbJ0YG4zlRtf1bwEngb4LnxYJeMZz1Wt6jO8vtuflappgbFSFC90JU3hqp0L4hw9oxZ6DqRCnpoIcPqBhWbIiblWCNIuOZcnBbBdNE2AYxmokEvmKpmnf9ByPtvSnpglGR1RGhzVGR1Siu1QefWQXl67YFY0XnYKU8mD55xf/ey+33ewnFFLwaZtl7aW4laKAZUmSiwXy7+XA6azR0JJeyGQyi7quPwM8B0wCU0KI+7yba5gQVYG77ggyFFG2CODwAY3dj4V58N4AiaTN67/qGAkV89OjCotLxThRqWZ1PeOSWLVJJB1suyhwN+N2XPi0YwV5baC/9X6e83q6hhVFiZYKXKWUr1/rHOV1/gA+TRAKCT5aqmy4APD7r3GiDqHkePUyo9exldHzMDe8zFgs9nCz5yilNXsZpu43boiUpJTyKV3Xpa7rA5eovm4IGNYV1NZn2zdHazsMhnHeAD51PMjRycCGebieKZqI/cDllaJzef7qFpM73uy5rhsCSnBdudEZabZBQMn2j+5SME1Jwa6vnaTpsjxf4NmXLWYXXLJW3WOfbXYefSVAWhKZchBRFVGn91c6xWMun5dbrJNQ6NptzuXNgOVNeocOahw+UHnr5Y6XsCTOir3pbDmSpQWHt+eu6WS+4TjOfzZz//SbACwX+6JXwVaW1nRTXipzfbN4NjMuUdXGUppffWKIf/3HPRV/M02XxSWbo5Mq4ZCgYMsNv8M0XRKrDotLBRJJh9z7VjNebhx4VlGUFwzDaLpMZXBUUFla077aXlnhoQNbb8tIO1v6xnyaYO6S1arN/wsp5WulGqFWhM9AEdACfJogPKzUrLJIeNUXpSqMUEhwcH+lN1ewZVsOVyqV+l7Lgz10hQAv0dF1+DTBvZ+OQJnAR4dVRkc0EslieOFai+sgoCMElGWWquNCPYFpupg5iWm6vLuQ55N3hhgd0Rgd0bj1aICCLTfK1AcNLROg6/qn6gXiSn1i3UKpw2XVcHgtt7X91MpXfvZpAn2X2hYBifSWe1ps+WRlaImAaDT6mJcPOO1VhrV4dYGtgrZNCkFRBGoBnKuFCsvIjSi4+ta+g+WVoo9QKicJBZt3oRNpyexCsYzxnQ+dats/7hVytY2mCfCe/KcbKeGrTnTsHlGKCY6cLNrbYYUrwyqaI9kdUhjRBNlFG0URhPyCsF8QCigENEFi3SHZREljdaS1mTDGP79s8dZM/YCglPJ1IcR042esj1begCfrCb9WZqkapWT8muFw+Uqeo5N+Du73MxTZlFDo52kyH3W2r6yZSuzstesE3hBCzBqG8Vz7s2qNgNPlH558fIjPnKov8BJS6c2qsvJExy1HAywsFjZyAeGQguMOpOUSB/4HmO6U8OlEj9hf/XmUgF8QChRf+XBIQVHqC7weyp2kQv1YS7/wZWDOMIzfd3qfuY6YoeUlfAzoriTtQAixsra21pX9RwcyH6CElW0fDdUnCNawgLqFbjmXAxmKUCf8qBN+ZNbFTTm4qw6q5RLd5yM8phEZ0wjqat2C2eX/GycaHcOvp/DrBlqkvR5lKeV/CCHmdV0/C0wDc53aHnkgCShBhBXUsIK618f47Y2Pcx0NKzmKlRwFQA1Y+HUDv27g0w3UQG0zZyXhcu5CgZXkFnN3witfPOV9jgsh5qPR6MtlDXst7UPaKAHlG2d3DD5bkjOcrqsSxwpgLo1jLo2DR0hgNIE/auAzQcvHuHRZ8Mu3FpmJLzeyXdqElHJCCHGKzYa996o2n22IkLoZjRq73NbcdPXNl/ZvGVtvEfbZkmBBErQhWJAoLly4mscfVjZUS2RMw9dAzxleDKiWCvJ9NEFIHm3oHLWQyRWYiS/x69kFZuLLLK01rcLipUaQ7TaGrSBA1/XPbSfwatxy1MeJu/3cc1eAE3f7GRpSNghQCkNo+WG0fIyALYmKd7eMv1Aj9j+y5x6G9oI/WlQbok6soh4BweVP4He2PhitYmktw0x8md/HlztCSHkj3wYBsVjs68BxKeWXGq0iiAR9HJsY586J3Uzdtp/xWAQtkqGgpJHZGIqzuQGhJlbZpf5myzlqEaDH7sXnG90cG8kQHEng11P4dGPj79UECFdDzccIpm+tuHansbSWYXp2wSNkiUyu4TqmuBDieeCdUkurwHvygb/dLr5TLvBjE7uZ3Nv4Xk3tEFANv24QGEni+NKsLIGWH0bND6Pa/Sl/n1tcK3tDGiLkDeB7hmG8WlqEP1tP+McmdnPsyKbQBwF5Qydv6ACE+z0ZYHJvjMm9Mb44dQvAJhkfLjETX641ZKOltfQGfFiudv7k/ts4cfO+jgpcESYR9V00Kto6t7wBmhZlaNcn0bRox67db8zElzn73mVe+M0H5X+OG4ZxpPQGVOj8R+6eQAjBSipL0KcS8Gn4tPZMRVeGSNv3IrDRRBJNWUUTq2haAZ9vtPjjH0GI3jRzdxuZXJ5U1iKVyWHmLI5NjFUTMMG1/AApJTmrQM4q6jMhBAG/RtCnEvT70FqsE5RoFOQ4Badok8d6kj3uPqyCTTJtksrkSGUt7Abj3w17wpWE5FBVhYBPI+C9Ia0Scr3CKtikMhZGNkcqY2EVWstftByKcByXrJMn6/l65YSEAj4UMfD/oKkp2I7LatpsW+DV6FgsqJyQ1bSJT1M33xC/dt0RYjvuhg5PZS0yue7sQde1YFzBdijYDuvev3IpERIKaAR8gxkDTGUtkqlsVwVejZ5JYpOQYiQy4NMI+DfXkH6g9IQb3u9+oG+PolWwK/RoMODrmMlbD+WmYTJtNjCi+xgYXVDP5G2HkHKBN2Ma9hIDQ0A5avkgoYBvW5O33DRcTZsDKfBqDCQB1ZBSks3VNnmzuULHTcNe4rogoBrlJu/lZaOBEYOLG8t9HUDsENBn7BDQZ+wQ0GfsENBn7BDQZ+wQ0GfsENBn7BDQZ+wQ0GfsENBn7BDQZ+wQ0GfsENBn7BDQZ/w/OBa5EPIaUpcAAAAASUVORK5CYII="
    };

    function Np(UU) {
      let {
        hat: pU,
        className: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)();
      return (0, oU.jsxs)("span", {
        className: HU()("SecretSantaHat", `Hat-${pU}`, aU),
        children: [(0, oU.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: Yp[pU],
          alt: "",
          draggable: !1
        }), EU(`secretSantaHud:hatName_${pU}`)]
      })
    }

    function Lp(UU) {
      let {
        district: pU,
        className: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)();
      return (0, oU.jsxs)("span", {
        className: HU()("SecretSantaDistrictName", void 0 !== pU && `District-${pU}`, aU),
        children: [(0, oU.jsx)(OU.d, {
          name: qp(pU)
        }), " ", void 0 !== pU ? EU(`secretSantaHud:district_${pU}`) : "?"]
      })
    }

    function Gp(UU) {
      let {
        scarf: pU,
        hat: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)();
      return (0, oU.jsx)(oU.Fragment, {
        children: Sp(EU("secretSantaHud:lookName", {
          scarf: xp,
          hat: zp
        }), (0, oU.jsx)(Bp, {
          scarf: pU
        }), (0, oU.jsx)(Np, {
          hat: aU
        }))
      })
    }

    function Sp(UU) {
      for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
      const XU = [];
      return UU.split(xp).forEach(((UU, pU) => {
        pU > 0 && XU.push(aU[0]), UU.split(zp).forEach(((UU, pU) => {
          pU > 0 && XU.push(aU[1]), XU.push(UU)
        }))
      })), XU.map(((UU, pU) => (0, oU.jsx)(cU.Fragment, {
        children: UU
      }, pU)))
    }
    const ip = {
        circle: {
          icon: rp,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: rp,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: fp,
          text: "secretSantaHud:targetLit"
        }
      },
      jp = (0, cU.memo)((function(UU) {
        var pU, aU, EU;
        let {
          controller: XU,
          market: dU,
          hint: sU,
          nextHintAt: hU,
          pulse: DU,
          rush: AU
        } = UU;
        const {
          t: nU
        } = (0, vU.J)(), MU = (0, Ip.l)("hiddenPlayerNames"), KU = null !== (pU = null === sU || void 0 === sU ? void 0 : sU.santaHintState) && void 0 !== pU ? pU : "none", VU = null !== (aU = null === sU || void 0 === sU ? void 0 : sU.santaHintTargetName) && void 0 !== aU ? aU : null, bU = null !== VU && (0, oU.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Zp.d)(VU, MU)
        }), CU = "hunting" === KU && null !== sU, rU = CU && !0 === sU.santaHintTreeLit, TU = ep(null !== (EU = null === sU || void 0 === sU ? void 0 : sU.santaHintContract) && void 0 !== EU ? EU : 0, CU && sU.santaHintCircleR > 0 && !rU && !AU), fU = CU && !0 === sU.santaHintCatchUp, WU = PU(sU, dU);
        let qU, lU = `${KU}-${null!==VU&&void 0!==VU?VU:""}`;
        if ("noGiftee" === WU.kind) qU = nU("secretSantaHud:finding");
        else if ("lost" === WU.kind) qU = (0, oU.jsxs)(oU.Fragment, {
          children: [(0, oU.jsx)(OU.d, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", Sp(nU("secretSantaHud:lostLine", {
            name: xp
          }), bU)]
        });
        else if ("look" === WU.kind) {
          var RU;
          lU += `-scarf-${WU.scarf}-${null!==(RU=WU.hat)&&void 0!==RU?RU:""}`, qU = Sp(nU("secretSantaHud:lookingFor", {
            name: xp,
            clue: zp
          }), bU, (0, oU.jsx)(tp, {
            scarf: WU.scarf,
            hat: WU.hat
          }))
        } else {
          const UU = "district" === WU.kind ? WU.district : void 0;
          lU += `-district-${null!==UU&&void 0!==UU?UU:"?"}`, qU = Sp(nU("secretSantaHud:findIn", {
            name: xp,
            district: zp
          }), bU, (0, oU.jsx)(Lp, {
            district: UU,
            className: "SecretSantaClueChip"
          }))
        }
        const [FU, IU] = (0, cU.useState)({
          key: lU,
          pulse: DU
        });
        FU.key !== lU && IU({
          key: lU,
          pulse: DU
        });
        const ZU = FU.key === lU && DU !== FU.pulse;
        return (0, oU.jsxs)(Kp.e, {
          level: 3,
          surface: "hud",
          className: HU()("SecretSantaTarget", `State-${KU}`),
          children: [qU, "hunting" === KU && (0, oU.jsxs)(oU.Fragment, {
            children: [(0, oU.jsx)(Qp, {
              controller: XU,
              nextHintAt: hU,
              note: rU ? "lit" : TU ? fU ? "catchUp" : "circle" : null
            }), ZU && (0, oU.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, DU)]
          })]
        }, lU)
      }));

    function ep(UU, pU) {
      const [aU, EU] = (0, cU.useState)(null);
      pU && (null === aU || void 0 === aU ? void 0 : aU.contract) !== UU && EU({
        contract: UU,
        until: performance.now() + 1e4
      });
      const XU = (null === aU || void 0 === aU ? void 0 : aU.contract) === UU ? aU.until : 0,
        dU = (0, Vp.g)(XU);
      return 0 !== XU && 0 === dU && EU({
        contract: UU,
        until: 0
      }), pU && dU > 0
    }

    function Qp(UU) {
      let {
        controller: pU,
        nextHintAt: aU,
        note: EU
      } = UU;
      const {
        t: XU
      } = (0, vU.J)(), dU = (0, Vp.g)(aU), [HU, sU] = (0, cU.useState)(null), [hU, DU] = (0, cU.useState)(null);
      (0, cU.useLayoutEffect)((() => {
        if (!HU) return;
        const UU = () => {
          const UU = HU.offsetWidth,
            pU = HU.offsetHeight;
          DU((aU => aU && aU.width === UU && aU.height === pU ? aU : {
            width: UU,
            height: pU
          }))
        };
        UU();
        const pU = new ResizeObserver(UU);
        return pU.observe(HU), () => {
          pU.disconnect()
        }
      }), [HU]);
      return (0, oU.jsxs)(oU.Fragment, {
        children: [(0, oU.jsx)("div", {
          ref: sU,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: hU && hU.width > 8 && hU.height > 8 && (0, oU.jsx)("svg", {
            viewBox: `0 0 ${hU.width} ${hU.height}`,
            children: (0, oU.jsx)("path", {
              ref: pU.bindCountdown,
              d: `M${hU.width/2} 2H${hU.width-2}V${hU.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === EU ? (0, oU.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, oU.jsx)(OU.d, {
            name: "arrows-rotate"
          }), " ", XU("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, dU)
          })]
        }) : (0, oU.jsx)(Jp, {
          kind: EU
        }, EU)]
      })
    }

    function tp(UU) {
      let {
        scarf: pU,
        hat: aU
      } = UU;
      return (0, oU.jsxs)(oU.Fragment, {
        children: [(0, oU.jsx)(Bp, {
          scarf: pU,
          className: "SecretSantaClueChip"
        }), null !== aU && (0, oU.jsxs)(oU.Fragment, {
          children: [(0, oU.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, oU.jsx)(Np, {
            hat: aU,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Jp(UU) {
      let {
        kind: pU
      } = UU;
      const {
        t: aU
      } = (0, vU.J)(), {
        icon: EU,
        text: cU
      } = ip[pU];
      return (0, oU.jsxs)("div", {
        className: HU()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${pU}`),
        children: [(0, oU.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, oU.jsx)(OU.d, {
            name: EU
          })
        }), " ", aU(cU)]
      })
    }
    const yp = "SecretSantaTip",
      kp = (0, cU.memo)((function(UU) {
        let {
          controller: pU
        } = UU;
        const {
          t: aU
        } = (0, vU.J)(), EU = (0, nU.e)(BU, pU.tips.getShown());
        return EU ? (0, oU.jsxs)(Kp.e, {
          level: 3,
          surface: "panel",
          className: HU()(yp, {
            Naughty: "naughty" === EU.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, oU.jsx)(Kp.e, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, oU.jsx)(OU.d, {
              name: IU[EU.tip]
            })
          }), (0, oU.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === EU.tip ? (0, oU.jsxs)(oU.Fragment, {
              children: [(0, oU.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: aU("secretSantaHud:naughty")
              }), (0, oU.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, oU.jsx)(op, {
                  clue: EU.clue
                })
              }), (0, oU.jsx)("span", {
                className: "SecretSantaTipRule",
                children: aU("secretSantaHud:naughtyRule")
              })]
            }) : (0, oU.jsxs)(oU.Fragment, {
              children: [(0, oU.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, oU.jsx)(OU.d, {
                  name: "lightbulb"
                }), " ", aU("secretSantaHud:tipTitle")]
              }), (0, oU.jsx)("span", {
                className: "SecretSantaTipLine",
                children: aU(`secretSantaHud:tip_${EU.tip}`)
              })]
            })
          })]
        }, EU.id) : null
      }));

    function op(UU) {
      let {
        clue: pU
      } = UU;
      const {
        t: aU
      } = (0, vU.J)();
      switch (pU.kind) {
        case "look":
          return (0, oU.jsx)(oU.Fragment, {
            children: Sp(aU("secretSantaHud:naughtyLook", {
              clue: xp
            }), null === pU.hat ? (0, oU.jsx)(Bp, {
              scarf: pU.scarf
            }) : (0, oU.jsx)(Gp, {
              scarf: pU.scarf,
              hat: pU.hat
            }))
          });
        case "district":
          return (0, oU.jsx)(oU.Fragment, {
            children: Sp(aU("secretSantaHud:naughtyDistrict", {
              district: xp
            }), (0, oU.jsx)(Lp, {
              district: pU.district
            }))
          });
        case "hunting":
          return (0, oU.jsx)(oU.Fragment, {
            children: aU("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, oU.jsx)(oU.Fragment, {
            children: aU("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, oU.jsx)(oU.Fragment, {
            children: aU("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return pU
      }
    }
    var gp = aU(2724);

    function mp(UU, pU, aU, EU) {
      if (!0 !== (null === UU || void 0 === UU ? void 0 : UU.santaStatusFirstMatch)) return null;
      if (0 !== EU) return {
        kind: "santaClose"
      };
      if ("lost" === (null === pU || void 0 === pU ? void 0 : pU.santaHintState)) return {
        kind: "lost"
      };
      if (!pU || "hunting" !== pU.santaHintState || null === pU.santaHintTargetName) return {
        kind: "blend"
      };
      if (null !== pU.santaHintScarf) return {
        kind: "look",
        scarf: pU.santaHintScarf
      };
      const cU = null === aU || void 0 === aU ? void 0 : aU.santaMarketDistricts[pU.santaHintDistrict];
      return cU ? {
        kind: "district",
        district: cU
      } : {
        kind: "blend"
      }
    }
    const wp = "SecretSantaNextStep",
      Op = (0, cU.memo)((function(UU) {
        let {
          controller: pU
        } = UU;
        const {
          status: aU,
          hint: EU,
          market: cU,
          bells: XU
        } = (0, nU.e)(SU, pU.getView()), dU = mp(aU, EU, cU, XU);
        return dU ? (0, oU.jsxs)(Kp.e, {
          level: 3,
          surface: "hud",
          className: HU()(wp, {
            Danger: "santaClose" === dU.kind
          }),
          children: [(0, oU.jsx)(OU.d, {
            name: "santaClose" === dU.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, oU.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, oU.jsx)(Ua, {
              step: dU
            })
          })]
        }) : null
      }));

    function Ua(UU) {
      let {
        step: pU
      } = UU;
      const {
        t: aU
      } = (0, vU.J)(), {
        isTouchScreen: EU
      } = (0, sU.o)(["isTouchScreen"]), cU = (0, hU.z)();
      switch (pU.kind) {
        case "santaClose":
          return (0, oU.jsx)(oU.Fragment, {
            children: aU("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, oU.jsx)(oU.Fragment, {
            children: aU("secretSantaHud:stepLost")
          });
        case "district":
          return (0, oU.jsx)(oU.Fragment, {
            children: Sp(aU("secretSantaHud:stepDistrict", {
              district: xp
            }), (0, oU.jsxs)("span", {
              className: HU()("SecretSantaDistrictName", `District-${pU.district}`),
              children: [(0, oU.jsx)(OU.d, {
                name: qp(pU.district)
              }), " ", aU(`secretSantaHud:district_${pU.district}`)]
            }))
          });
        case "look":
          return EU && !cU ? (0, oU.jsx)(oU.Fragment, {
            children: Sp(aU("secretSantaHud:stepLookTouch", {
              clue: xp,
              give: aU("secretSantaHud:giveKey")
            }), (0, oU.jsx)(Bp, {
              scarf: pU.scarf
            }))
          }) : (0, oU.jsx)(oU.Fragment, {
            children: Sp(aU("secretSantaHud:stepLookKey", {
              clue: xp,
              key: zp
            }), (0, oU.jsx)(Bp, {
              scarf: pU.scarf
            }), (0, oU.jsx)(gp.e, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, oU.jsx)(oU.Fragment, {
            children: aU("secretSantaHud:stepBlend")
          });
        default:
          return pU
      }
    }
    const pa = "SecretSantaRushBanner",
      aa = {
        animationDuration: "4500ms"
      },
      Ea = (0, cU.memo)((function(UU) {
        let {
          shownAt: pU
        } = UU;
        const {
          t: aU
        } = (0, vU.J)(), EU = (0, Vp.g)(0 === pU ? 0 : pU + 4500);
        return 0 === pU || 0 === EU ? null : (0, oU.jsxs)(Kp.e, {
          level: 3,
          className: pa,
          style: aa,
          children: [(0, oU.jsx)(Kp.e, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, oU.jsx)(OU.d, {
              name: "bells"
            })
          }), (0, oU.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, oU.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: aU("secretSantaHud:rushTitle")
            }), (0, oU.jsx)("span", {
              className: "SecretSantaRushLine",
              children: aU("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function ca(UU) {
      let {
        litAt: pU,
        hunters: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)(), cU = (0, Vp.g)(pU);
      return (0, oU.jsxs)("span", {
        className: HU()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: cU <= 0
        }),
        children: [(0, oU.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, oU.jsx)(OU.d, {
            name: fp
          })
        }), " ", cU > 0 ? EU("secretSantaHud:treeLightsOn", {
          seconds: cU
        }) : EU(aU > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function Xa(UU) {
      let {
        on: pU
      } = UU;
      return (0, oU.jsx)("span", {
        className: HU()("SecretSantaTreeLightString", {
          On: pU
        }),
        "aria-hidden": "true"
      })
    }
    const da = (0, cU.memo)((function(UU) {
      var pU, aU;
      let {
        controller: cU,
        market: XU,
        hint: dU,
        pulse: sU,
        treeLightsOn: hU,
        santaDistricts: DU
      } = UU;
      const {
        t: AU
      } = (0, vU.J)(), nU = null !== (pU = null === dU || void 0 === dU ? void 0 : dU.santaHintState) && void 0 !== pU ? pU : "none", MU = "hunting" === nU && dU ? dU.santaHintDistrict : -1, KU = null !== (aU = null === XU || void 0 === XU ? void 0 : XU.santaMarketDistricts) && void 0 !== aU ? aU : EU, VU = "hunting" === nU && XU && dU ? Ha(XU, dU) : null;
      return (0, oU.jsxs)(Kp.e, {
        level: 3,
        ref: cU.bindMap,
        className: HU()("SecretSantaMinimap", `State-${nU}`, {
          WithCircle: null !== VU
        }),
        children: [(0, oU.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, oU.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: KU.map(((UU, pU) => (0, oU.jsxs)("div", {
            className: HU()("SecretSantaDistrict", `District-${UU}`, {
              Target: pU === MU
            }),
            "data-district": pU,
            children: [(0, oU.jsx)(Kp.e, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, oU.jsx)(OU.d, {
                name: qp(UU)
              })
            }), (0, oU.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: AU(`secretSantaHud:district_${UU}`)
            }), "greatTree" === UU && (0, oU.jsx)(Xa, {
              on: hU
            })]
          }, UU)))
        }), MU >= 0 && (0, oU.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: sa(MU),
          children: [(0, oU.jsx)("div", {
            ref: cU.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, oU.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, sU)]
        }), DU.map((UU => (0, oU.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: sa(UU),
          "aria-label": AU("secretSantaHud:santaArea"),
          children: (0, oU.jsx)(Kp.e, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, oU.jsx)(OU.d, {
              name: Tp
            })
          })
        }, UU))), VU && (0, oU.jsxs)("div", {
          ref: cU.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, oU.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${VU.left}%`,
              top: `${VU.top}%`,
              width: `${VU.size}%`,
              height: `${VU.size}%`
            }
          }, VU.contract), (0, oU.jsx)(Kp.e, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${VU.badgeLeft}%`,
              top: `${VU.badgeTop}%`
            },
            children: (0, oU.jsx)(OU.d, {
              name: rp
            })
          }, `badge-${VU.contract}`)]
        }), (0, oU.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, oU.jsx)("div", {
            ref: cU.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, oU.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, oU.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, oU.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, oU.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === nU && (0, oU.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, oU.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, oU.jsx)(OU.d, {
              name: "snowflake"
            })
          }), (0, oU.jsx)("span", {
            className: "SmallTextBold",
            children: AU("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Ha(UU, pU) {
      const {
        santaHintCircleX: aU,
        santaHintCircleZ: EU,
        santaHintCircleR: cU,
        santaHintContract: XU
      } = pU;
      if (null === aU || null === EU || cU <= 0) return null;
      const [dU, HU] = rU(UU, aU, EU), sU = 200 * cU / UU.santaMarketSize, hU = ha(dU), DU = Math.sqrt(Math.max(0, (sU / 2) ** 2 - (hU - dU) ** 2));
      return {
        left: dU,
        top: HU,
        size: sU,
        contract: XU,
        badgeLeft: hU,
        badgeTop: ha(HU - DU >= 9 ? HU - DU : HU + DU)
      }
    }

    function sa(UU) {
      const [pU, aU] = TU(UU);
      return {
        left: `${pU}%`,
        top: `${aU}%`
      }
    }

    function ha(UU) {
      return Math.min(91, Math.max(9, UU))
    }

    function Da(UU) {
      let {
        bells: pU
      } = UU;
      return (0, oU.jsx)("div", {
        className: HU()("SecretSantaFrost", `Bells-${pU}`),
        "aria-hidden": "true",
        children: (0, oU.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function va(UU) {
      let {
        bells: pU
      } = UU;
      const {
        t: aU
      } = (0, vU.J)();
      return (0, oU.jsxs)("span", {
        className: HU()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${pU}`),
        children: [(0, oU.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, oU.jsx)(OU.d, {
            name: "bell"
          })
        }), " ", aU(2 === pU ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const Aa = [],
      na = [lp, pa, yp, wp];

    function Ma(UU) {
      var pU, aU;
      let {
        controller: EU
      } = UU;
      const cU = (0, nU.e)(SU, EU.getView());
      return (0, oU.jsxs)(oU.Fragment, {
        children: [cU.shown && (0, oU.jsx)(Da, {
          bells: cU.bells
        }), (0, oU.jsx)("div", {
          ref: EU.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, oU.jsx)(bp, {
          controller: EU,
          naughtyEndsAt: cU.naughtyEndsAt
        }), cU.shown && (0, oU.jsxs)(oU.Fragment, {
          children: [(0, oU.jsx)(Ta, {
            controller: EU,
            status: cU.status,
            endsAt: cU.endsAt,
            bells: cU.bells,
            treeLitAt: cU.treeLitAt,
            rush: cU.rush,
            rushBannerAt: cU.rushBannerAt
          }), (0, oU.jsx)(Ka, {
            controller: EU,
            market: cU.market,
            hint: cU.hint,
            pulse: cU.pulse,
            treeLightsOn: 0 !== cU.treeLitAt,
            rush: cU.rush,
            santaDistricts: null !== (pU = null === (aU = cU.status) || void 0 === aU ? void 0 : aU.santaStatusSantaDistricts) && void 0 !== pU ? pU : Aa
          }), (0, oU.jsx)(Ap.d, {
            children: (0, oU.jsx)(jp, {
              controller: EU,
              market: cU.market,
              hint: cU.hint,
              nextHintAt: cU.nextHintAt,
              pulse: cU.pulse,
              rush: cU.rush
            })
          })]
        })]
      })
    }

    function Ka(UU) {
      let {
        controller: pU,
        market: aU,
        hint: EU,
        pulse: XU,
        treeLightsOn: dU,
        rush: sU,
        santaDistricts: hU
      } = UU;
      const {
        t: DU
      } = (0, vU.J)(), [AU, nU] = (0, cU.useState)(null);
      (0, pp.y)(AU, Va);
      const MU = sU ? hU : Aa;
      return (0, oU.jsx)("div", {
        ref: nU,
        className: HU()("SecretSantaMapPanel", {
          WithLegendRoom: sU
        }),
        children: (0, oU.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, oU.jsx)(da, {
            controller: pU,
            market: aU,
            hint: EU,
            pulse: XU,
            treeLightsOn: dU,
            santaDistricts: MU
          }), sU && (0, oU.jsxs)(Kp.e, {
            level: 3,
            surface: "hud",
            className: HU()("SecretSantaMapLegend", {
              Empty: 0 === MU.length
            }),
            children: [(0, oU.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, oU.jsx)(OU.d, {
                name: Tp
              })
            }), (0, oU.jsx)("span", {
              children: DU("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function Va(UU) {
      const pU = () => {
        const pU = UU.getBoundingClientRect();
        let aU = 0;
        for (const UU of ra()) UU.left < pU.right && UU.right > pU.left && (aU = Math.max(aU, UU.bottom));
        const EU = (0, pp.p)(pU.left, pU.right, aU);
        ba(UU, "--ss-map-top", aU + 6), ba(UU, "--ss-map-bottom", null === EU ? null : (0, pp.j)(UU) - EU + 6)
      };
      pU();
      const aU = Ca(pU);
      return {
        layout: pU,
        clear: () => {
          aU(), UU.style.removeProperty("--ss-map-top"), UU.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function ba(UU, pU, aU) {
      const EU = null === aU ? "" : `${Math.ceil(aU)}px`;
      UU.style.getPropertyValue(pU) !== EU && UU.style.setProperty(pU, EU)
    }

    function Ca(UU) {
      const pU = document.querySelector(`.${np.t}`),
        aU = new ResizeObserver(UU);
      for (const XU of [document.querySelector(np.s), pU]) XU && aU.observe(XU);
      const EU = new MutationObserver(UU),
        cU = null === pU || void 0 === pU ? void 0 : pU.querySelector(".TopRightElementsRight");
      return cU && EU.observe(cU, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        aU.disconnect(), EU.disconnect()
      }
    }

    function ra() {
      const UU = `.${np.t}`,
        pU = document.querySelectorAll(`${np.s}, ${UU} .TopRightIcon, ${UU} .CondensedSocialBarInner`);
      return Array.from(pU, (UU => UU.getBoundingClientRect())).filter((UU => UU.width > 0 && UU.height > 0))
    }
    const Ta = (0, cU.memo)((function(UU) {
      let {
        controller: pU,
        status: aU,
        endsAt: EU,
        bells: XU,
        treeLitAt: dU,
        rush: HU,
        rushBannerAt: sU
      } = UU;
      const {
        t: hU
      } = (0, vU.J)(), [DU, AU] = (0, cU.useState)(null);
      return fa(DU), (0, oU.jsxs)("div", {
        ref: AU,
        className: "SecretSantaTop",
        children: [(0, oU.jsxs)(Kp.e, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, oU.jsx)(Wa, {
            endsAt: EU,
            rush: HU
          }), aU && (0, oU.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, oU.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, oU.jsx)(OU.d, {
                name: "star"
              }), " ", aU.santaStatusPoints]
            }, aU.santaStatusPoints), (0, oU.jsx)("span", {
              className: "SecretSantaRank",
              children: hU("secretSantaHud:rank", {
                rank: aU.santaStatusRank,
                players: aU.santaStatusPlayers
              })
            })]
          })]
        }), aU && (0, oU.jsx)(qa, {
          status: aU,
          bells: XU,
          treeLitAt: dU
        }), (0, oU.jsx)(Op, {
          controller: pU
        }), (0, oU.jsx)(Fp, {
          controller: pU
        }), (0, oU.jsx)(Ea, {
          shownAt: sU
        }), (0, oU.jsx)(kp, {
          controller: pU
        })]
      })
    }));

    function fa(UU) {
      (0, cU.useLayoutEffect)((() => {
        if (!UU) return;
        const pU = document.documentElement;
        let aU = 0,
          EU = window.innerWidth;
        const cU = () => {
            UU.style.removeProperty("top");
            const EU = ra(),
              cU = Array.from(UU.children).filter((UU => UU instanceof HTMLElement && !na.some((pU => UU.classList.contains(pU))))),
              XU = UU.getBoundingClientRect(),
              dU = UU => {
                const pU = XU.left + UU.offsetLeft,
                  aU = XU.top + UU.offsetTop;
                return {
                  left: pU,
                  right: pU + UU.offsetWidth,
                  top: aU,
                  bottom: aU + UU.offsetHeight
                }
              },
              HU = cU.map(dU);
            let sU = 0;
            for (let UU = 0; UU < EU.length; UU++) {
              let UU = sU;
              for (const pU of HU)
                for (const aU of EU) {
                  pU.left < aU.right + np.n && pU.right > aU.left - np.n && pU.top + sU < aU.bottom + 4 && pU.bottom + sU > aU.top && (UU = Math.max(UU, Math.ceil(aU.bottom + 4 - pU.top)))
                }
              if (UU === sU) break;
              sU = UU
            }
            sU > 0 && (UU.style.top = `${UU.getBoundingClientRect().top+sU}px`);
            const hU = UU.querySelector(`:scope > .${wp}`),
              DU = Math.max(0, ...[...HU, ...hU ? [dU(hU)] : []].map((UU => UU.bottom - XU.top)));
            (0, Mp.v)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (aU = Math.max(aU, Math.ceil(UU.getBoundingClientRect().top + DU)), pU.style.setProperty("--ss-top-bar-bottom", `${aU}px`))
          },
          XU = () => {
            window.innerWidth !== EU && (EU = window.innerWidth, aU = 0), cU()
          };
        cU();
        const dU = new ResizeObserver(cU);
        dU.observe(UU);
        const HU = Ca(cU),
          sU = new MutationObserver((UU => {
            UU.some((UU => {
              const pU = UU.target instanceof Element ? UU.target : UU.target.parentElement;
              return !(null !== pU && void 0 !== pU && pU.closest(".SecretSantaClock"))
            })) && cU()
          }));
        sU.observe(UU, {
          childList: !0,
          subtree: !0,
          characterData: !0
        });
        const hU = new MutationObserver((UU => {
            UU.some((UU => UU.target instanceof Element && UU.target.classList.contains("Chat"))) && cU()
          })),
          DU = document.querySelector(".TopLeftElements");
        return DU && hU.observe(DU, {
          attributes: !0,
          attributeFilter: ["class"],
          subtree: !0
        }), window.addEventListener("resize", XU), () => {
          dU.disconnect(), HU(), sU.disconnect(), hU.disconnect(), window.removeEventListener("resize", XU), pU.style.removeProperty("--ss-top-bar-bottom")
        }
      }), [UU])
    }

    function Wa(UU) {
      let {
        endsAt: pU,
        rush: aU
      } = UU;
      const EU = (0, Vp.g)(pU);
      return 0 === pU ? (0, oU.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, oU.jsxs)("span", {
        className: HU()("SecretSantaClock", {
          Rush: aU,
          Urgent: EU <= 30
        }),
        children: [(0, oU.jsx)(OU.d, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, oU.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, Vp.c)(EU)
        }, aU ? EU : void 0)]
      })
    }
    const qa = (0, cU.memo)((function(UU) {
      let {
        status: pU,
        bells: aU,
        treeLitAt: EU
      } = UU;
      const {
        t: cU
      } = (0, vU.J)(), XU = Math.min(2, Math.max(0, pU.santaStatusHunters)), dU = pU.santaStatusScarf, HU = (0, oU.jsx)(Gp, {
        scarf: dU,
        hat: pU.santaStatusHat
      });
      let sU = (0, oU.jsx)("span", {
        children: Sp(cU("secretSantaHud:youWearLook", {
          look: xp
        }), HU)
      });
      if (pU.santaStatusKnown) {
        const UU = pU.santaStatusHatKnown ? Sp(cU("secretSantaHud:spottedLook", {
          look: xp
        }), HU) : Sp(cU("secretSantaHud:spottedScarf", {
          scarf: xp
        }), (0, oU.jsx)(Bp, {
          scarf: dU
        }));
        sU = (0, oU.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, oU.jsx)(OU.d, {
            name: "eye"
          }), " ", UU]
        })
      }
      let hU = null;
      return 0 !== EU ? hU = (0, oU.jsx)(ca, {
        litAt: EU,
        hunters: XU
      }) : 0 !== aU ? hU = (0, oU.jsx)(va, {
        bells: aU
      }) : XU > 0 && (hU = (0, oU.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, oU.jsx)(OU.d, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", cU(1 === XU ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, oU.jsxs)(Kp.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [hU, sU]
      }, XU)
    }));
    var la = aU(4816);
    const Ra = [226, 36, 52],
      Fa = [246, 250, 255],
      Pa = [168, 214, 255],
      Ia = [24, 24, 28],
      Za = [44, 44, 50],
      xa = [112, 112, 122],
      za = [255, 112, 36];

    function Ba(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [UU[0], UU[1], UU[2], aU],
        maxColor: [pU[0], pU[1], pU[2], aU]
      }, {
        timeFraction: 1,
        minColor: [UU[0], UU[1], UU[2], 0],
        maxColor: [pU[0], pU[1], pU[2], 0]
      }]
    }

    function ua(UU, pU, aU) {
      let [EU, cU, XU] = UU;
      return {
        pos1: [EU - pU, cU, XU - pU],
        pos2: [EU + pU, cU + aU, XU + pU]
      }
    }

    function Ya(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const aU = .45 * pU;
      return [{
        texture: "square_particle",
        ...ua(UU, aU, 1.4 * pU),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * pU,
        maxSize: .34 * pU,
        manualEmitCount: Math.round(26 * pU),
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
        colorGradients: Ba(Za, xa, .95),
        hideDist: 48,
        blendMode: la.e.Standard
      }, {
        texture: "square_particle",
        ...ua(UU, .6 * aU, 1.2 * pU),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * pU),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Ia[0], Ia[1], Ia[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Ia[0], Ia[1], Ia[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: la.e.Standard
      }, {
        texture: "glint",
        ...ua(UU, .7 * aU, 1.2 * pU),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * pU),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Ba(za, Ra),
        hideDist: 48,
        blendMode: la.e.Add
      }]
    }

    function Na(UU, pU) {
      return {
        texture: "glint",
        ...ua(UU, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: pU,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Ba(Fa, Pa),
        hideDist: 16,
        blendMode: la.e.Add
      }
    }
    var La = aU(106);
    const Ga = "harp_pling",
      Sa = "cloth1",
      ia = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      ja = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      ea = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Qa = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      ta = "keysJingle",
      Ja = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      ya = [.6, 1.35],
      ka = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function oa(UU, pU) {
      return 1 === pU ? UU : {
        ...UU,
        manualEmitCount: Math.max(1, Math.round(UU.manualEmitCount * pU))
      }
    }
    class ga {
      constructor(UU, pU) {
        this.api = UU, this.localPlayerId = pU, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, La.isMobile)() ? .6 : 1, UU.preloadSounds([Ga, ta, Sa])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(UU) {
        const pU = this.hint;
        this.hint = UU, "none" !== UU.santaHintState && (pU && pU.santaHintContract === UU.santaHintContract ? null === pU.santaHintScarf && null !== UU.santaHintScarf ? this.play(ja) : null === pU.santaHintHat && null !== UU.santaHintHat && this.play(ea) : this.play(ia))
      }
      receiveStatus(UU) {
        (UU.santaStatusKnown && !this.spotted || UU.santaStatusHatKnown && !this.hatSpotted) && this.play(Qa), this.spotted = UU.santaStatusKnown, this.hatSpotted = UU.santaStatusHatKnown;
        const pU = !0 === UU.santaStatusRush;
        if (pU !== this.rush) {
          if (this.rush = pU, pU) {
            const [UU, pU] = ya;
            this.api.playSound(this.localPlayerId, ta, UU, pU), this.play(ka)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Sa, .5, 1.2)
      }
      setBells(UU) {
        this.bells = UU;
        const pU = Ja[UU],
          [aU, EU] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((UU, cU) => {
          var XU;
          const [dU, HU] = null !== (XU = pU[cU]) && void 0 !== XU ? XU : [0, 1], sU = Math.min(1, dU * aU), hU = HU * EU;
          var DU;
          (0 === sU && UU.target > 0 && UU.sound && this.stopLater(UU), UU.target = sU, sU > 0 && hU !== UU.rate) && (UU.rate = hU, null === (DU = UU.sound) || void 0 === DU || DU.rate(hU))
        }))
      }
      receiveFx(UU) {
        let {
          santaFxKind: pU,
          santaFxAt: aU
        } = UU;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === pU) aU && this.burst(Ya(aU));
          else if ("toTunnel" === pU) this.later(300, (() => {
          const [UU, pU, aU] = this.ahead();
          this.burst([Na([UU, pU - 1, aU], 36)])
        }));
        else {
          const [UU, pU, aU] = this.ahead();
          this.burst(Ya([UU, pU - .6, aU], .8))
        }
      }
      frame(UU) {
        const {
          cameraPosition: pU,
          cameraDirection: aU
        } = UU;
        this.camera[0] = pU[0], this.camera[1] = pU[1], this.camera[2] = pU[2], this.look[0] = aU[0], this.look[1] = aU[1], this.look[2] = aU[2];
        const EU = performance.now(),
          cU = Math.min(.1, (EU - (this.lastFrameAt || EU)) / 1e3);
        this.lastFrameAt = EU;
        for (const dU of this.layers) {
          if (0 === dU.volume && 0 === dU.target && !dU.sound) continue;
          dU.target > 0 && !dU.sound && (dU.sound = this.api.playSound(this.localPlayerId, ta, 0, dU.rate, void 0, !0));
          const UU = (dU.target > dU.volume ? 3 : 1.2) * cU;
          var XU;
          if (dU.volume = dU.target > dU.volume ? Math.min(dU.target, dU.volume + UU) : Math.max(dU.target, dU.volume - UU), dU.volume <= 0 && 0 === dU.target) this.silence(dU);
          else null === (XU = dU.sound) || void 0 === XU || XU.setRelativeVolume(dU.volume)
        }
      }
      dispose() {
        for (const UU of this.timers) window.clearTimeout(UU);
        this.timers.clear();
        for (const UU of this.layers) UU.target = 0, this.silence(UU)
      }
      silence(UU) {
        var pU;
        null === (pU = UU.sound) || void 0 === pU || pU.stop(), UU.sound = null, UU.volume = 0
      }
      stopLater(UU) {
        const pU = UU.sound,
          aU = window.setTimeout((() => {
            this.timers.delete(aU), UU.sound === pU && 0 === UU.target && this.silence(UU)
          }), UU.volume / 1.2 * 1e3 + 150);
        this.timers.add(aU)
      }
      ahead() {
        const [UU, pU, aU] = this.camera, [EU, cU, XU] = this.look;
        return [UU + 1.8 * EU, pU + 1.8 * cU - .35, aU + 1.8 * XU]
      }
      later(UU, pU) {
        const aU = window.setTimeout((() => {
          this.timers.delete(aU), pU()
        }), UU);
        this.timers.add(aU)
      }
      play(UU) {
        for (const [pU, aU, EU] of UU) 0 === pU ? this.api.playSound(this.localPlayerId, Ga, aU, EU) : this.later(pU, (() => {
          this.api.playSound(this.localPlayerId, Ga, aU, EU)
        }))
      }
      burst(UU) {
        for (const pU of UU) this.api.playParticleEffect(oa(pU, this.particleShare))
      }
    }
    class ma {
      constructor(UU) {
        this.api = UU, this.wait = null
      }
      bA(UU) {
        const pU = performance.now();
        this.wait = {
          min: UU.santaFlyoverMin,
          max: UU.santaFlyoverMax,
          start: UU.santaFlyoverStart,
          until: pU + UU.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: pU
        }
      }
      frame(UU) {
        const pU = this.wait;
        if (!pU) return;
        const aU = performance.now(),
          EU = aU - pU.lastFrameAt;
        pU.lastFrameAt = aU, aU > pU.until ? this.wait = null : null !== pU.loadedAt ? (pU.settledFrames = EU <= 60 ? pU.settledFrames + 1 : 0, pU.settledFrames >= 6 && aU - pU.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : UU && this.isLoaded(pU, UU) && (pU.loadedAt = aU)
      }
      isLoaded(UU, pU) {
        let {
          min: aU,
          max: EU,
          start: cU
        } = UU;
        if (pU[0] < aU[0] || pU[0] > EU[0] || pU[2] < aU[2] || pU[2] > EU[2]) return !1;
        const XU = Xp.f.vA,
          dU = UU => UU.map((UU => Math.floor(UU / XU))),
          HU = [dU(pU), dU(cU)],
          [sU, hU] = [dU(aU), dU(EU)];
        for (let DU = sU[0]; DU <= hU[0]; DU++)
          for (let UU = sU[1]; UU <= hU[1]; UU++)
            for (let pU = sU[2]; pU <= hU[2]; pU++) {
              if (HU.some((aU => {
                  let [EU, cU, XU] = aU;
                  return (DU - EU) ** 2 + (UU - cU) ** 2 + (pU - XU) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(DU * XU, UU * XU, pU * XU)) return !1
            }
        return !0
      }
    }

    function wa(UU, pU) {
      const aU = Math.max(UU, pU);
      return aU < 1400 ? Math.pow(1400 / aU, .45) : 1
    }
    var Oa = aU(1715);
    class UE {
      constructor(UU) {
        this.api = UU, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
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
        var UU, pU, aU;
        const EU = (0, Oa.Bb)().gameRender(),
          cU = null !== (UU = null === EU || void 0 === EU ? void 0 : EU.backing) && void 0 !== UU ? UU : null === EU || void 0 === EU ? void 0 : EU.canvas,
          XU = null !== (pU = null === cU || void 0 === cU ? void 0 : cU.width) && void 0 !== pU ? pU : 0,
          dU = null !== (aU = null === cU || void 0 === cU ? void 0 : cU.height) && void 0 !== aU ? aU : 0;
        if (XU <= 0 || dU <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const HU = window.innerWidth / window.innerHeight,
          sU = wa(XU, dU),
          hU = this.sent;
        if (hU && Math.abs(HU / hU.aspect - 1) < .02 && Math.abs(sU / hU.tagScale - 1) < .02) return;
        this.sent = {
          aspect: HU,
          tagScale: sU
        };
        const DU = {
          santaViewAspect: HU,
          santaTagScale: sU
        };
        this.api.sendMessageToServer("secretSantaView", DU)
      }
    }
    var pE = aU(67172),
      aE = aU(67180),
      EE = aU(4841);
    const cE = [{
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
      XE = (0, cU.memo)((function() {
        const {
          t: UU
        } = (0, vU.J)();
        return (0, oU.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [cE.map((pU => {
            let {
              icon: aU,
              title: EU,
              line: cU,
              points: XU
            } = pU;
            return (0, oU.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, oU.jsx)(Kp.e, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, oU.jsx)(OU.d, {
                  name: aU
                })
              }), (0, oU.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, oU.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: UU(EU)
                }), (0, oU.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: UU(cU, {
                    points: XU
                  })
                })]
              })]
            }, EU)
          })), (0, oU.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, oU.jsx)(OU.d, {
              name: "coins",
              fixedWidth: !0
            }), (0, oU.jsx)("span", {
              children: UU("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      dE = "secretSantaIntroShown";
    class HE {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = UU => {
          this.element = UU, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(UU) {
        this.armedUntil = performance.now() + UU + 3e3
      }
      close() {
        const UU = performance.now();
        this.closable(UU) && this.fadeOut(UU, 1)
      }
      frame(UU) {
        const pU = performance.now(),
          aU = this.snowAlpha(pU);
        if ("off" === this.stage) {
          if (!(aU >= 1 && (!UU || pU < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", pU)
        }
        const EU = Math.min(1, (pU - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (aU >= 1) return void this.draw(EU);
          if (!(pU < this.armedUntil)) return aU > 0 ? void this.draw(EU * aU) : (this.setStage("off", pU), void this.draw(0));
          this.armedUntil = 0, this.startIntro(pU, EU)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(pU)), this.snowCleared ||= aU <= 0, !(pU >= this.introUntil || this.snowCleared && aU > 0)) return void this.draw(EU);
          this.fadeOut(pU, this.drawn)
        }
        const cU = this.outFrom * (1 - (pU - this.stageAt) / 200);
        cU <= 0 && this.setStage("off", pU), this.draw(Math.max(0, cU))
      }
      closable(UU) {
        return "intro" === this.stage && UU - this.stageAt >= 1e3
      }
      setStage(UU, pU) {
        this.stage = UU, this.stageAt = pU, this.drawClosable(!1)
      }
      startIntro(UU, pU) {
        const aU = this.introCount();
        DU.g.setItem(dE, aU + 1), this.introUntil = UU + (aU < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", UU), this.stageAt = UU - 300 * pU
      }
      fadeOut(UU, pU) {
        this.outFrom = Math.max(0, pU), this.setStage("out", UU)
      }
      introCount() {
        var UU;
        return null !== (UU = DU.g.getItem(dE)) && void 0 !== UU ? UU : 0
      }
      snowAlpha(UU) {
        var pU, aU, EU, cU;
        (null === (pU = this.fade) || void 0 === pU || !pU.isConnected) && UU - this.fadeLookedAt >= 250 && (this.fadeLookedAt = UU, this.fade = document.querySelector(`[${EE.c}]`));
        const XU = null === (aU = this.fade) || void 0 === aU ? void 0 : aU.style;
        if (!XU || "none" === XU.display) return 0;
        const dU = null !== (EU = null === (cU = XU.backgroundColor.match(/\d+/g)) || void 0 === cU ? void 0 : cU.slice(0, 3).map(Number)) && void 0 !== EU ? EU : [];
        return 3 === dU.length && dU.every((UU => UU >= 200)) && Number(XU.opacity) || 0
      }
      draw(UU) {
        const pU = Math.round(100 * UU) / 100;
        this.element && pU !== this.drawn && (this.drawn = pU, this.element.style.opacity = String(pU), this.element.style.display = pU > 0 ? "flex" : "none")
      }
      drawClosable(UU) {
        this.element && UU !== this.drawnClosable && (this.drawnClosable = UU, this.element.classList.toggle("Closable", UU))
      }
    }
    const sE = (0, cU.memo)((function(UU) {
        let {
          controller: pU
        } = UU;
        const {
          t: aU
        } = (0, vU.J)(), {
          isTouchScreen: EU
        } = (0, sU.o)(["isTouchScreen"]), XU = (0, hU.z)();
        return (0, cU.useEffect)((() => {
          const UU = () => {
            pU.close()
          };
          return window.addEventListener("pointerdown", UU, !0), () => {
            window.removeEventListener("pointerdown", UU, !0)
          }
        }), [pU]), (0, oU.jsx)("div", {
          ref: pU.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, oU.jsxs)(Kp.e, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, oU.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, oU.jsx)(OU.d, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), aU("secretSantaHud:titleName")]
            }), (0, oU.jsx)(XE, {}), !XU && (0, oU.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, oU.jsx)(OU.d, {
                name: EU ? "hand-back-point-up" : "computer-mouse"
              }), aU(EU ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      hE = "SecretSantaMode";

    function DE(UU) {
      document.body.classList.toggle("SecretSantaPodium", UU)
    }
    const vE = function(UU, pU, aU, EU) {
      let {
        localPlayerId: dU
      } = EU;
      const HU = new JU((() => {
          var UU;
          null === (UU = AU) || void 0 === UU || UU.wrapStarted()
        })),
        sU = new HE,
        hU = [0, 0, 0];
      let DU = null,
        vU = null,
        AU = null,
        nU = null,
        MU = null,
        KU = null,
        VU = null,
        bU = null;
      const CU = UU => {
          DU && null !== UU && UU !== dU && !bU && (bU = {
            target: UU,
            at: performance.now(),
            first: null
          })
        },
        rU = (UU, pU) => {
          bU = null, HU.pressGift(UU.at, pU)
        },
        TU = (UU, pU, aU) => {
          const EU = [0, 0, 0];
          aU && UU.readDrawnPosition(pU.target, EU) ? pU.first ? rU(pU, GU(aU, pU.first.pos, EU, (performance.now() - pU.first.at) / 1e3)) : pU.first = {
            pos: EU,
            at: performance.now()
          } : rU(pU, null)
        };
      return {
        onCreate: UU => {
          DU = UU, document.body.classList.add(hE), AU = new ga(UU, dU), nU = new pE.b(UU, aE.f), MU = new ma(UU), KU = new UE(UU);
          const pU = new vp(UU, (pU => {
            const aU = {
              santaGiveTarget: pU
            };
            UU.sendMessageToServer("secretSantaGive", aU), CU(pU)
          }));
          VU = pU, vU = (0, XU.R)((0, cU.createElement)(cU.Fragment, null, (0, cU.createElement)(Ma, {
            controller: HU
          }), (0, cU.createElement)(Ep, {
            controller: HU,
            aim: pU
          }), (0, cU.createElement)(mU, {
            controller: HU
          }), (0, cU.createElement)(sE, {
            controller: sU
          })))
        },
        onClose: () => {
          var UU, pU, aU, EU, cU;
          document.body.classList.remove(hE), DE(!1), null === (UU = vU) || void 0 === UU || UU(), vU = null, HU.dispose(), null === (pU = AU) || void 0 === pU || pU.dispose(), AU = null, null === (aU = nU) || void 0 === aU || aU.dispose(), nU = null, MU = null, null === (EU = KU) || void 0 === EU || EU.dispose(), KU = null, null === (cU = VU) || void 0 === cU || cU.dispose(), VU = null, DU = null
        },
        onPlayerAltAction: (UU, pU, aU, EU, cU, XU) => {
          CU(XU)
        },
        onPlayerAttackEntity: (UU, pU) => {
          CU(pU)
        },
        onAfterRender: (UU, pU) => {
          var aU, EU, cU, XU, vU;
          const KU = null !== (aU = DU) && void 0 !== aU && aU.readDrawnPosition(dU, hU) ? hU : null;
          bU && DU && TU(DU, bU, KU), null === (EU = VU) || void 0 === EU || EU.frame(pU, KU, HU.getView().naughtyEndsAt > performance.now()), HU.frame(pU.cameraHeading, KU), null === (cU = AU) || void 0 === cU || cU.frame(pU), null === (XU = nU) || void 0 === XU || XU.onAfterRender(pU.cameraPosition), null === (vU = MU) || void 0 === vU || vU.frame(KU), sU.frame(HU.getView().shown)
        },
        onReceivedMessageFromServer: (UU, pU) => {
          var aU;
          if ("secretSantaHint" === UU) HU.receiveHint(pU), null === (aU = AU) || void 0 === aU || aU.receiveHint(pU);
          else if ("secretSantaStatus" === UU) {
            var EU;
            HU.receiveStatus(pU), null === (EU = AU) || void 0 === EU || EU.receiveStatus(pU)
          } else if ("secretSantaWrap" === UU) {
            bU && rU(bU, null);
            const {
              santaWrapMs: UU,
              santaWrapDone: aU
            } = pU;
            HU.receiveWrap(UU, aU)
          } else if ("secretSantaMarket" === UU) {
            var cU;
            null === (cU = AU) || void 0 === cU || cU.reset(), HU.receiveMarket(pU)
          } else if ("secretSantaBells" === UU) {
            var XU;
            const {
              santaBellsLevel: UU
            } = pU;
            HU.receiveBells(UU), null === (XU = AU) || void 0 === XU || XU.setBells(UU)
          } else if ("secretSantaFx" === UU) {
            var dU;
            const UU = pU;
            "toTunnel" === UU.santaFxKind && HU.snowBlink(), null === (dU = AU) || void 0 === dU || dU.receiveFx(UU)
          } else if ("secretSantaTip" === UU) HU.tips.bA(pU.santaTipMoment);
          else if ("secretSantaFlyover" === UU) {
            var hU, vU;
            if (null === (hU = MU) || void 0 === hU || hU.bA(pU), sU.receiveFlyover(pU.santaFlyoverWaitMs), sU.isFirstMatches()) null === (vU = DU) || void 0 === vU || vU.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === UU) {
            const {
              santaPodiumShown: UU
            } = pU;
            var nU;
            if (DE(UU), !UU) null === (nU = KU) || void 0 === nU || nU.resend()
          }
        }
      }
    }
  },
  67296: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      c: () => cU
    });
    var EU = aU(153);
    const cU = (0, EU.zb)([0, 0, -1]),
      XU = [{
        name: "S",
        bearing: (0, EU.zb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, EU.zb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: cU
      }, {
        name: "W",
        bearing: (0, EU.zb)([1, 0, 0])
      }]
  },
  67302: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU,
      g: () => XU,
      k: () => dU
    });
    var EU = aU(67296);

    function cU(UU, pU, aU) {
      return [100 * (aU.mapMaxX - UU) / (aU.mapMaxX - aU.mapMinX), 100 * (pU - aU.mapMinZ) / (aU.mapMaxZ - aU.mapMinZ)]
    }

    function XU(UU) {
      return EU.c - UU
    }

    function dU(UU) {
      let {
        left: pU,
        top: aU,
        rotation: EU
      } = UU;
      return `rotate(${EU}rad) translate(-${pU}%, -${aU}%)`
    }
  },
  66559: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      f: () => sU,
      h: () => cU
    });
    const EU = 1 / .6;

    function cU(UU, pU, aU) {
      return {
        at: UU,
        colours: [pU, aU],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const XU = {
      kind: "smokePuff"
    };

    function dU(UU, pU) {
      var aU, cU;
      return {
        texture: null !== (aU = UU.texture) && void 0 !== aU ? aU : UU.soft ? XU : "square_particle",
        capacity: pU,
        minLifeTime: UU.life[0] / EU,
        maxLifeTime: UU.life[1] / EU,
        minEmitPower: UU.power[0] * EU,
        maxEmitPower: UU.power[1] * EU,
        minSize: UU.size[0],
        maxSize: UU.size[1],
        emitRate: 0,
        gravity: [0, UU.lift * EU * EU, 0],
        dir1: [-UU.spread, 1, -UU.spread],
        dir2: [UU.spread, 1, UU.spread],
        colorGradients: UU.ramp ? (cU = UU.ramp, cU.map((UU => {
          let {
            at: pU,
            colours: [
              [aU, EU, cU],
              [XU, dU, HU]
            ],
            alpha: sU
          } = UU;
          return {
            timeFraction: pU,
            minColor: [aU, EU, cU, sU],
            maxColor: [XU, dU, HU, sU]
          }
        }))) : HU(UU),
        blendMode: UU.blendMode,
        shrinkFrom: UU.shrinkFrom
      }
    }

    function HU(UU) {
      const [
        [pU, aU, EU],
        [cU, XU, dU]
      ] = UU.colours, [HU, sU] = "number" === typeof UU.alpha ? [UU.alpha, UU.alpha] : UU.alpha, hU = {
        minColor: [pU, aU, EU, HU],
        maxColor: [cU, XU, dU, sU]
      }, DU = [{
        timeFraction: 0,
        ...hU
      }];
      return UU.hold && DU.push({
        timeFraction: UU.hold,
        ...hU
      }), DU.push({
        timeFraction: 1,
        minColor: [pU, aU, EU, 0],
        maxColor: [cU, XU, dU, 0]
      }), DU
    }
    class sU {
      constructor(UU, pU, aU) {
        this.style = UU, this.capacity = pU, this.half = aU, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(UU, pU, aU) {
        var EU;
        let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (aU === this.lastFrame) return !1;
        if (this.lastFrame = aU, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const XU = null !== (EU = this.particles) && void 0 !== EU ? EU : this.make(UU, pU, aU);
        return XU && (XU.moveTo(pU, this.half), XU.emit(cU)), !0
      }
      make(UU, pU, aU) {
        if (aU - this.failedFrame < this.retryFrames && aU >= this.failedFrame) return null;
        const EU = UU.createParticles(dU(this.style, this.capacity), {
          pos: pU,
          half: this.half
        });
        return EU.isLive() ? (this.retryFrames = 0, this.particles = EU, EU) : (EU.dispose(), this.failedFrame = aU, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  67172: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(106);
    class cU {
      constructor(UU, pU) {
        this.api = UU, this.style = pU, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, EU.isMobile)() ? pU.touch : pU.desktop;
        const {
          half: aU,
          low: cU,
          high: XU
        } = pU.box;
        this.boxHalfExtents = [aU, (XU - cU) / 2, aU]
      }
      onAfterRender(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const aU = performance.now(),
          EU = 0 === this.lastMs ? 0 : Math.min(aU - this.lastMs, 250) / 1e3;
        this.lastMs = aU;
        const {
          half: cU,
          low: XU,
          high: dU
        } = this.style.box, HU = Math.hypot(UU[0] - this.last[0], UU[1] - this.last[1], UU[2] - this.last[2]) > cU;
        if (this.last[0] = UU[0], this.last[1] = UU[1], this.last[2] = UU[2], HU && this.dispose(), (HU || aU >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = aU + 250, this.roofed = this.hasRoof(UU)), !this.api.particlesEnabled()) return void this.dispose();
        const sU = this.tier.perS * pU;
        if (this.roofed || sU <= 0) return void(this.budget = 0);
        const hU = this.at;
        let DU;
        hU[0] = UU[0], hU[1] = UU[1] + (XU + dU) / 2, hU[2] = UU[2], this.system ? (this.budget = Math.min(this.budget + sU * EU, sU / 4), DU = Math.floor(this.budget), this.budget -= DU) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: hU,
          half: this.boxHalfExtents
        }), DU = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), DU > 0 && (this.system.moveTo(hU, this.boxHalfExtents), this.system.emit(DU))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var UU;
        null === (UU = this.system) || void 0 === UU || UU.dispose(), this.system = null
      }
      hasRoof(UU) {
        let [pU, aU, EU] = UU;
        const cU = Math.floor(pU),
          XU = Math.floor(EU);
        let dU = 0;
        for (let HU = Math.floor(aU) + 1; HU <= Math.floor(aU) + this.style.box.high; HU++)
          if (dU = this.api.isSolidToPlayerBlockId(this.api.getBlockId(cU, HU, XU)) ? dU + 1 : 0, dU >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  67180: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      f: () => sU
    });
    var EU = aU(4816),
      cU = aU(66559);

    function XU(UU, pU, aU, EU) {
      let [cU, XU, dU] = UU;
      return [{
        timeFraction: 0,
        minColor: [cU, XU, dU, 0]
      }, {
        timeFraction: aU,
        minColor: [cU, XU, dU, pU]
      }, {
        timeFraction: EU,
        minColor: [cU, XU, dU, pU]
      }, {
        timeFraction: 1,
        minColor: [cU, XU, dU, 0]
      }]
    }
    const dU = [8, 12],
      HU = .3,
      sU = {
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
          minLifeTime: dU[0] / cU.c,
          maxLifeTime: dU[1] / cU.c,
          minEmitPower: 1.1 * cU.c * .8,
          maxEmitPower: 1.1 * cU.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [HU, -1, HU],
          colorGradients: XU([245, 250, 255], .9, .12, .85),
          blendMode: EU.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      hU = [.9, 1.2],
      DU = [.04, .1],
      vU = {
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
          minLifeTime: hU[0] / cU.c,
          maxLifeTime: hU[1] / cU.c,
          minEmitPower: 14 * cU.c * .9,
          maxEmitPower: 14 * cU.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [DU[0], -1, DU[0]],
          dir2: [DU[1], -1, DU[1]],
          colorGradients: XU([190, 210, 235], .6, .08, .9),
          blendMode: EU.e.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  43288: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      c: () => sU,
      d: () => DU,
      f: () => hU
    });
    var EU = aU(467),
      cU = aU(871),
      XU = aU(43);

    function dU() {
      XU.g.setItem(EU.jc, XU.g.getItem(EU.jc) + 1), (0, cU.is99NightsCrazyGamesBundle)() && XU.g.setItem(EU.ic, XU.g.getItem(EU.ic) + 1)
    }
    const HU = "numReplayPages";

    function sU() {
      XU.g.setItem(HU, XU.g.getItem(HU) + 1)
    }

    function hU() {
      XU.g.setItem(HU, XU.g.getItem(HU) - 1)
    }

    function DU() {
      return XU.g.getItem(EU.jc) - XU.g.getItem(HU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);