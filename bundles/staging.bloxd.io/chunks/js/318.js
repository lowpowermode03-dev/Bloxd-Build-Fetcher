export const id = 318;
export const ids = [318];
export const modules = {
  41932: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => AE,
      g: () => oE,
      i: () => LE,
      k: () => TE,
      m: () => cE,
      q: () => JE,
      t: () => PE
    });
    var uE = XE(38813),
      OE = XE(4274),
      pE = XE(4277),
      lE = XE(12529),
      UE = XE(1979),
      DE = XE(6676),
      qE = XE(86),
      CE = XE(105),
      IE = XE(1412);

    function cE() {
      var EE;
      return (0, UE.f)(OE.g, (0, OE.C)()), (0, IE.jsx)(IE.Fragment, {
        children: null === (EE = (0, OE.C)()) || void 0 === EE ? void 0 : EE.content
      })
    }

    function LE(EE) {
      var mE;
      let {
        show: XE
      } = EE;
      (0, UE.f)(OE.g, (0, OE.C)());
      const DE = null === (mE = (0, OE.C)()) || void 0 === mE ? void 0 : mE.menu;
      return (0, qE.useEffect)((() => {
        var EE;
        XE || (null === DE || void 0 === DE || null === (EE = DE.onClose) || void 0 === EE || EE.call(DE), (0, pE.o)())
      }), [XE, DE]), (0, qE.useEffect)((() => XE ? (0, lE.h)(pE.v, pE.f) : void 0), [XE]), (0, IE.jsx)(uE.c, {
        showing: XE,
        globallyUniqueKey: "clientGameMenu",
        children: null === DE || void 0 === DE ? void 0 : DE.content
      })
    }
    const ME = new Map;

    function eE(EE) {
      let mE = ME.get(EE);
      return mE || (mE = new DE.b, ME.set(EE, mE)), mE
    }

    function AE(EE) {
      let {
        placement: mE = "bottom"
      } = EE;
      const XE = (0, qE.useRef)(null);
      return (0, qE.useLayoutEffect)((() => eE(mE).claim(XE.current)), [mE]), (0, IE.jsx)("div", {
        ref: XE,
        id: `clientGameHud-${mE}`,
        style: {
          display: "contents"
        }
      })
    }

    function PE(EE) {
      return (0, DE.d)(eE(EE))
    }

    function oE(EE) {
      let {
        children: mE,
        placement: XE = "bottom"
      } = EE;
      const uE = PE(XE);
      return uE ? (0, CE.createPortal)(mE, uE) : null
    }
    const JE = new DE.b;

    function TE() {
      const EE = (0, DE.d)(JE);
      return (0, IE.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === EE ? void 0 : {
          "--top-hud-floor": `${EE}px`
        },
        children: (0, IE.jsx)(AE, {
          placement: "topCentre"
        })
      })
    }
  },
  41738: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => SE,
      e: () => jE,
      f: () => zE,
      j: () => HE,
      n: () => hE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(4989),
      UE = XE(452),
      DE = XE(4247),
      qE = XE(6489),
      CE = XE(33),
      IE = XE(2656),
      cE = XE(51),
      LE = XE(2682),
      ME = XE(25),
      eE = XE(2603),
      AE = XE(1912),
      PE = XE(12713),
      oE = XE(2625),
      JE = XE(1530),
      TE = XE(41743),
      yE = XE(1412);
    const bE = 7e3;

    function HE() {
      const {
        loadingOverlayVisible: EE,
        menuStack: mE
      } = (0, ME.m)(["loadingOverlayVisible", "menuStack"]), XE = (0, qE.e)();
      return EE || mE.length > 0 || XE
    }

    function hE(EE, mE, XE) {
      const OE = (0, uE.useRef)(XE);
      OE.current = XE;
      const pE = (0, uE.useRef)({
        card: EE,
        ms: 0
      });
      (0, uE.useEffect)((() => {
        if (mE || null === EE) return;
        pE.current.card !== EE && (pE.current = {
          card: EE,
          ms: 0
        });
        const XE = pE.current,
          uE = performance.now(),
          lE = setTimeout((() => {
            OE.current()
          }), bE - XE.ms);
        return () => {
          clearTimeout(lE), XE.ms += performance.now() - uE
        }
      }), [mE, EE])
    }
    const jE = (0, uE.memo)((function() {
      const {
        isTouchScreen: EE
      } = (0, ME.m)(["isTouchScreen"]), mE = (0, AE.w)();
      (0, lE.b)();
      const XE = (0, DE.l)("showBasicMovementControls"),
        [OE, qE] = (0, uE.useState)("movement"),
        IE = "movement" === OE,
        LE = mE && !1 !== XE;
      (0, uE.useEffect)((() => {
        "padActions" !== OE || LE || qE("done")
      }), [OE, LE]);
      const eE = HE();
      hE("done" === OE ? null : OE, eE, (() => {
        qE("movement" === OE && (0, AE.k)() ? "padActions" : "done")
      }));
      const PE = cE.f.getItem(UE.mc) > 2,
        oE = (!EE || mE) && IE && !1 !== XE,
        JE = "padActions" === OE && LE,
        bE = (0, uE.useRef)(null);
      (0, TE.c)(!PE && !eE && oE, bE), (0, TE.c)(!PE && !eE && JE);
      const jE = !PE && oE;
      return (0, uE.useEffect)((() => {
        jE && !eE && CE.n.DI("controlsTutorialShown", "movement")
      }), [jE, eE]), PE ? (0, yE.jsx)(iE, {
        showingMovementControls: !1
      }) : (0, yE.jsxs)(yE.Fragment, {
        children: [oE ? (0, yE.jsxs)("div", {
          ref: bE,
          className: pE()("ControlsTutorialDiv", {
            Covered: eE
          }),
          children: [(0, yE.jsx)(zE, {}), (0, yE.jsx)(SE, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, yE.jsx)(SE, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, JE && (0, yE.jsx)(QE, {
          covered: eE
        }), (0, yE.jsx)(iE, {
          showingMovementControls: "done" !== OE
        })]
      })
    }));

    function zE() {
      const EE = (0, AE.w)();
      return (0, yE.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, yE.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), EE && (0, yE.jsx)(eE.c, {
          noaAction: "forward"
        }), !EE && (0, yE.jsxs)(yE.Fragment, {
          children: [(0, yE.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, yE.jsx)(eE.c, {
              noaAction: "forward"
            })
          }), (0, yE.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, yE.jsx)(eE.c, {
              noaAction: "left"
            }), (0, yE.jsx)(eE.c, {
              noaAction: "backward"
            }), (0, yE.jsx)(eE.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function QE(EE) {
      let {
        covered: mE
      } = EE;
      const {
        t: XE
      } = (0, JE.F)(), uE = (0, DE.l)("useInventory");
      return (0, yE.jsxs)("div", {
        className: pE()("ControlsTutorialDiv", {
          Covered: mE
        }),
        children: [(0, yE.jsx)(SE, {
          header: XE("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, yE.jsx)(SE, {
          header: XE("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== uE && (0, yE.jsx)(SE, {
          header: XE("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, yE.jsx)(SE, {
          header: XE("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function SE(EE) {
      let {
        header: mE,
        noaAction: XE
      } = EE;
      return (0, yE.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, yE.jsx)("div", {
          className: "KeyHeader",
          children: mE
        }), (0, yE.jsx)(eE.c, {
          noaAction: XE
        })]
      })
    }

    function iE(EE) {
      let {
        showingMovementControls: mE
      } = EE;
      const {
        isTouchScreen: XE
      } = (0, ME.m)(["isTouchScreen"]), OE = (0, AE.w)(), pE = (0, oE.b)("OpenShop"), [lE, UE] = (0, uE.useState)(!1), qE = `SeenShopControls|${(0,LE.j)("connectedGame",(EE=>EE.gameNameWithVariation))}`, eE = () => (!(0, AE.k)() || null !== (0, PE.d)("OpenShop")) && !cE.f.getItem(qE) && IE.d.get("shopInfo") && !mE, JE = () => (UE(!0), cE.f.setItem(qE, !0), (0, AE.k)() || CE.n.DI("showShopTouchTutorial"), setTimeout((() => {
        UE(!1)
      }), 7e3));
      (0, uE.useEffect)((() => {
        let EE;
        const mE = CE.n.subscribe("showShopTutorial", (() => {
          eE() && (EE = JE())
        }));
        return () => {
          clearTimeout(EE), CE.n.unsubscribe(mE)
        }
      }), [mE]);
      const TE = (0, uE.useRef)();
      return (0, DE.h)("currencyAmounts", (EE => {
        if (eE()) {
          let XE = !1;
          const uE = IE.d.get("shopInfo");
          for (const OE in uE) {
            for (const pE in uE[OE].items) {
              var mE;
              const lE = uE[OE].items[pE];
              if (void 0 !== lE.currency && EE[lE.currency] && lE.cost <= EE[lE.currency].amount && (null === (mE = lE.hidden) || void 0 === mE || !mE)) {
                XE = !0;
                break
              }
            }
            if (XE) break
          }
          XE && (TE.current = JE())
        }
      })), (0, uE.useEffect)((() => () => {
        clearTimeout(TE.current)
      }), [mE]), !lE || OE && !pE ? null : (0, yE.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: XE && !OE ? null : (0, yE.jsx)(SE, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  41920: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => eE,
      e: () => ME,
      f: () => JE,
      j: () => PE,
      l: () => oE,
      o: () => AE,
      q: () => LE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(41912),
      UE = XE(33),
      DE = XE(4221),
      qE = XE(1617),
      CE = XE(6448),
      IE = XE(41924),
      cE = XE(1412);

    function LE(EE, mE) {
      const XE = (0, uE.useRef)(null);
      return (0, uE.useLayoutEffect)((() => (lE.h.set(EE, XE.current, mE), () => {
        lE.h.set(EE, null)
      })), [EE, mE]), XE
    }
    const ME = {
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
      eE = (0, uE.forwardRef)((function(EE, mE) {
        let {
          slot: XE,
          canvasZone: OE = !1,
          lit: lE = !1,
          label: DE,
          className: qE,
          children: IE,
          ...LE
        } = EE;
        return (0, uE.useEffect)((() => (UE.n.DI(CE.e), CE.r)), []), (0, cE.jsx)("div", {
          ref: mE,
          className: pE()("TouchKeyHit", `TouchSlot${XE}`, qE, {
            CanvasZone: OE
          }),
          ...LE,
          children: (0, cE.jsxs)("div", {
            className: pE()("TouchKey", {
              Lit: lE,
              Labelled: void 0 !== DE
            }),
            children: [IE, void 0 !== DE && (0, cE.jsx)("span", {
              className: "TouchKeyLabel",
              children: DE
            })]
          })
        })
      }));

    function AE(EE, mE) {
      (0, uE.useEffect)((() => () => {
        mE.current && (mE.current = !1, (0, DE.p)(EE, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function PE(EE) {
      const mE = mE => XE => {
        (0, qE.g)(XE.currentTarget, mE), EE(mE, XE.nativeEvent)
      };
      return {
        onPointerDown: mE(!0),
        onPointerUp: mE(!1),
        onPointerCancel: mE(!1)
      }
    }

    function oE(EE, mE) {
      const XE = (0, uE.useRef)(!1);
      AE(EE, XE);
      const OE = (0, uE.useRef)(null),
        pE = (mE, uE) => {
          mE && XE.current && (0, DE.p)(EE, !1, uE), XE.current = mE, (0, DE.p)(EE, mE, uE)
        },
        lE = () => {
          XE.current && (OE.current && (0, qE.g)(OE.current, !1), pE(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, uE.useEffect)((() => {
        mE || lE()
      }), [mE]);
      const UE = (0, IE.c)(lE, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: OE,
        handlers: {
          ...UE,
          ...PE(pE)
        }
      }
    }

    function JE(EE, mE) {
      return EE.filter((EE => null !== EE)).slice(0, mE.length).map(((EE, XE) => {
        const OE = mE[XE];
        return (0, cE.jsx)(uE.Fragment, {
          children: EE.render(OE)
        }, `${EE.id}:${OE}`)
      }))
    }
  },
  41743: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE,
      c: () => UE,
      g: () => qE
    });
    var uE = XE(86);
    const OE = new Set,
      pE = new Set;

    function lE() {
      for (const EE of pE) EE()
    }

    function UE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, uE.useEffect)((() => EE ? function() {
        const EE = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return OE.add(EE), lE(), () => {
          OE.delete(EE) && lE()
        }
      }(mE) : void 0), [EE, mE]), (0, uE.useEffect)((() => {
        EE && lE()
      }), [EE, XE])
    }

    function DE() {
      const EE = [];
      for (const {
          element: XE
        }
        of OE) {
        var mE;
        if (null === XE) return {
          anywhere: !0,
          boxes: []
        };
        const uE = null === (mE = XE.current) || void 0 === mE ? void 0 : mE.getBoundingClientRect();
        uE && uE.width > 0 && EE.push(uE)
      }
      return {
        anywhere: !1,
        boxes: EE
      }
    }

    function qE(EE) {
      return pE.add(EE), () => {
        pE.delete(EE)
      }
    }
  },
  41924: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(86);
    const OE = new Set;

    function pE(EE) {
      const mE = new Set(Array.from(EE.touches, (EE => EE.identifier)));
      for (const XE of OE) {
        for (const EE of XE.ids) mE.has(EE) || XE.ids.delete(EE);
        if (0 === XE.ids.size) {
          OE.delete(XE);
          XE.pressesOnPointerDown && "touchstart" === EE.type && Array.from(EE.changedTouches).some((EE => EE.target instanceof Node && XE.element.contains(EE.target))) || XE.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const UE of ["touchstart", "touchmove"]) window.addEventListener(UE, pE, {
        capture: !0,
        passive: !0
      });

    function lE(EE) {
      let {
        pressesOnPointerDown: mE = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const XE = (0, uE.useRef)(EE);
      XE.current = EE;
      const pE = (0, uE.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: mE,
        release: () => {
          XE.current()
        }
      });
      (0, uE.useEffect)((() => {
        const EE = pE.current;
        return () => {
          OE.delete(EE), EE.ids.clear()
        }
      }), []);
      const lE = EE => {
        const mE = pE.current;
        for (const XE of Array.from(EE.changedTouches)) mE.ids.delete(XE.identifier);
        0 === mE.ids.size && OE.delete(mE)
      };
      return {
        onTouchStart: EE => {
          const mE = pE.current;
          mE.element = EE.currentTarget;
          for (const XE of Array.from(EE.changedTouches)) XE.target instanceof Node && EE.currentTarget.contains(XE.target) && mE.ids.add(XE.identifier);
          mE.ids.size > 0 && OE.add(mE)
        },
        onTouchEnd: lE,
        onTouchCancel: lE
      }
    }
  },
  41962: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      e: () => OE,
      f: () => pE
    });
    var uE = XE(86);

    function OE(EE) {
      return UE(EE, DE)
    }

    function pE(EE) {
      return UE(EE, qE)
    }

    function lE(EE) {
      return `${Math.floor(EE/60)}:${String(EE%60).padStart(2,"0")}`
    }

    function UE(EE, mE) {
      const [, XE] = (0, uE.useState)(null);
      return (0, uE.useEffect)((() => {
        if (0 === EE) return;
        const uE = window.setInterval((() => {
          const uE = mE(EE);
          XE((mE => (null === mE || void 0 === mE ? void 0 : mE.endsAt) === EE && mE.value === uE ? mE : {
            endsAt: EE,
            value: uE
          }))
        }), 250);
        return () => {
          window.clearInterval(uE)
        }
      }), [EE, mE]), mE(EE)
    }

    function DE(EE) {
      return (EE - performance.now()) / 1e3
    }

    function qE(EE) {
      return Math.max(0, Math.ceil(DE(EE)))
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);