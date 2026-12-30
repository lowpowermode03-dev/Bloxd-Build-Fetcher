export const id = 30;
export const ids = [30];
export const modules = {
  42830: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => RK,
      g: () => PK,
      j: () => sK,
      k: () => YK,
      o: () => vK,
      q: () => uK,
      r: () => cK
    });
    var pK = iK(39786),
      aK = iK(5036),
      AK = iK(5038),
      XK = iK(13716),
      VK = iK(1966),
      rK = iK(7344),
      QK = iK(59),
      WK = iK(78),
      UK = iK(1368);

    function vK() {
      var KK;
      return (0, VK.i)(aK.f, (0, aK.z)()), (0, UK.jsx)(UK.Fragment, {
        children: null === (KK = (0, aK.z)()) || void 0 === KK ? void 0 : KK.content
      })
    }

    function sK(KK) {
      var wK;
      let {
        show: iK
      } = KK;
      (0, VK.i)(aK.f, (0, aK.z)());
      const rK = null === (wK = (0, aK.z)()) || void 0 === wK ? void 0 : wK.menu;
      return (0, QK.useEffect)((() => {
        var KK;
        iK || (null === rK || void 0 === rK || null === (KK = rK.onClose) || void 0 === KK || KK.call(rK), (0, AK.h)())
      }), [iK, rK]), (0, QK.useEffect)((() => iK ? (0, XK.e)(AK.o, AK.c) : void 0), [iK]), (0, UK.jsx)(pK.c, {
        showing: iK,
        globallyUniqueKey: "clientGameMenu",
        children: null === rK || void 0 === rK ? void 0 : rK.content
      })
    }
    const jK = new Map;

    function tK(KK) {
      let wK = jK.get(KK);
      return wK || (wK = new rK.b, jK.set(KK, wK)), wK
    }

    function RK(KK) {
      let {
        placement: wK = "bottom"
      } = KK;
      const iK = (0, QK.useRef)(null);
      return (0, QK.useLayoutEffect)((() => tK(wK).claim(iK.current)), [wK]), (0, UK.jsx)("div", {
        ref: iK,
        id: `clientGameHud-${wK}`,
        style: {
          display: "contents"
        }
      })
    }

    function cK(KK) {
      return (0, rK.e)(tK(KK))
    }

    function PK(KK) {
      let {
        children: wK,
        placement: iK = "bottom"
      } = KK;
      const pK = cK(iK);
      return pK ? (0, WK.createPortal)(wK, pK) : null
    }
    const uK = new rK.b;

    function YK() {
      const KK = (0, rK.e)(uK);
      return (0, UK.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === KK ? void 0 : {
          "--top-hud-floor": `${KK}px`
        },
        children: (0, UK.jsx)(RK, {
          placement: "topCentre"
        })
      })
    }
  },
  42729: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => bK,
      h: () => HK,
      j: () => hK,
      l: () => IK,
      p: () => LK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(5781),
      VK = iK(438),
      rK = iK(4996),
      QK = iK(7103),
      WK = iK(29),
      UK = iK(2765),
      vK = iK(36),
      sK = iK(2796),
      jK = iK(26),
      tK = iK(2720),
      RK = iK(1904),
      cK = iK(13866),
      PK = iK(2735),
      uK = iK(1496),
      YK = iK(42738),
      qK = iK(1368);
    const gK = 7e3;

    function IK() {
      const {
        loadingOverlayVisible: KK,
        menuStack: wK
      } = (0, jK.t)(["loadingOverlayVisible", "menuStack"]), iK = (0, QK.i)();
      return KK || wK.length > 0 || iK
    }

    function LK(KK, wK, iK) {
      const aK = (0, pK.useRef)(iK);
      aK.current = iK;
      const AK = (0, pK.useRef)({
        card: KK,
        ms: 0
      });
      (0, pK.useEffect)((() => {
        if (wK || null === KK) return;
        AK.current.card !== KK && (AK.current = {
          card: KK,
          ms: 0
        });
        const iK = AK.current,
          pK = performance.now(),
          XK = setTimeout((() => {
            aK.current()
          }), gK - iK.ms);
        return () => {
          clearTimeout(XK), iK.ms += performance.now() - pK
        }
      }), [wK, KK])
    }
    const HK = (0, pK.memo)((function() {
      const {
        isTouchScreen: KK
      } = (0, jK.t)(["isTouchScreen"]), wK = (0, RK.A)();
      (0, XK.b)();
      const iK = (0, rK.h)("showBasicMovementControls"),
        [aK, QK] = (0, pK.useState)("movement"),
        UK = "movement" === aK,
        sK = wK && !1 !== iK;
      (0, pK.useEffect)((() => {
        "padActions" !== aK || sK || QK("done")
      }), [aK, sK]);
      const tK = IK();
      LK("done" === aK ? null : aK, tK, (() => {
        QK("movement" === aK && (0, RK.p)() ? "padActions" : "done")
      }));
      const cK = vK.f.getItem(VK.rc) > 2,
        PK = (!KK || wK) && UK && !1 !== iK,
        uK = "padActions" === aK && sK,
        gK = (0, pK.useRef)(null);
      (0, YK.e)(!cK && !tK && PK, gK), (0, YK.e)(!cK && !tK && uK);
      const HK = !cK && PK;
      return (0, pK.useEffect)((() => {
        HK && !tK && WK.m.OU("controlsTutorialShown", "movement")
      }), [HK, tK]), cK ? (0, qK.jsx)(CK, {
        showingMovementControls: !1
      }) : (0, qK.jsxs)(qK.Fragment, {
        children: [PK ? (0, qK.jsxs)("div", {
          ref: gK,
          className: AK()("ControlsTutorialDiv", {
            Covered: tK
          }),
          children: [(0, qK.jsx)(hK, {}), (0, qK.jsx)(bK, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, qK.jsx)(bK, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, uK && (0, qK.jsx)(NK, {
          covered: tK
        }), (0, qK.jsx)(CK, {
          showingMovementControls: "done" !== aK
        })]
      })
    }));

    function hK() {
      const KK = (0, RK.A)();
      return (0, qK.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, qK.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), KK && (0, qK.jsx)(tK.c, {
          noaAction: "forward"
        }), !KK && (0, qK.jsxs)(qK.Fragment, {
          children: [(0, qK.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, qK.jsx)(tK.c, {
              noaAction: "forward"
            })
          }), (0, qK.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, qK.jsx)(tK.c, {
              noaAction: "left"
            }), (0, qK.jsx)(tK.c, {
              noaAction: "backward"
            }), (0, qK.jsx)(tK.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function NK(KK) {
      let {
        covered: wK
      } = KK;
      const {
        t: iK
      } = (0, uK.C)(), pK = (0, rK.h)("useInventory");
      return (0, qK.jsxs)("div", {
        className: AK()("ControlsTutorialDiv", {
          Covered: wK
        }),
        children: [(0, qK.jsx)(bK, {
          header: iK("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, qK.jsx)(bK, {
          header: iK("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== pK && (0, qK.jsx)(bK, {
          header: iK("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, qK.jsx)(bK, {
          header: iK("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function bK(KK) {
      let {
        header: wK,
        noaAction: iK
      } = KK;
      return (0, qK.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, qK.jsx)("div", {
          className: "KeyHeader",
          children: wK
        }), (0, qK.jsx)(tK.c, {
          noaAction: iK
        })]
      })
    }

    function CK(KK) {
      let {
        showingMovementControls: wK
      } = KK;
      const {
        isTouchScreen: iK
      } = (0, jK.t)(["isTouchScreen"]), aK = (0, RK.A)(), AK = (0, PK.e)("OpenShop"), [XK, VK] = (0, pK.useState)(!1), QK = `SeenShopControls|${(0,sK.h)("connectedGame",(KK=>KK.gameNameWithVariation))}`, tK = () => (!(0, RK.p)() || null !== (0, cK.e)("OpenShop")) && !vK.f.getItem(QK) && UK.e.get("shopInfo") && !wK, uK = () => (VK(!0), vK.f.setItem(QK, !0), (0, RK.p)() || WK.m.OU("showShopTouchTutorial"), setTimeout((() => {
        VK(!1)
      }), 7e3));
      (0, pK.useEffect)((() => {
        let KK;
        const wK = WK.m.subscribe("showShopTutorial", (() => {
          tK() && (KK = uK())
        }));
        return () => {
          clearTimeout(KK), WK.m.unsubscribe(wK)
        }
      }), [wK]);
      const YK = (0, pK.useRef)();
      return (0, rK.e)("currencyAmounts", (KK => {
        if (tK()) {
          let iK = !1;
          const pK = UK.e.get("shopInfo");
          for (const aK in pK) {
            for (const AK in pK[aK].items) {
              var wK;
              const XK = pK[aK].items[AK];
              if (void 0 !== XK.currency && KK[XK.currency] && XK.cost <= KK[XK.currency].amount && (null === (wK = XK.hidden) || void 0 === wK || !wK)) {
                iK = !0;
                break
              }
            }
            if (iK) break
          }
          iK && (YK.current = uK())
        }
      })), (0, pK.useEffect)((() => () => {
        clearTimeout(YK.current)
      }), [wK]), !XK || aK && !AK ? null : (0, qK.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: iK && !aK ? null : (0, qK.jsx)(bK, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42813: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => tK,
      g: () => jK,
      j: () => uK,
      m: () => cK,
      n: () => PK,
      q: () => RK,
      s: () => sK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(42807),
      VK = iK(29),
      rK = iK(4969),
      QK = iK(1583),
      WK = iK(7061),
      UK = iK(42820),
      vK = iK(1368);

    function sK(KK, wK) {
      const iK = (0, pK.useRef)(null);
      return (0, pK.useLayoutEffect)((() => (XK.j.set(KK, iK.current, wK), () => {
        XK.j.set(KK, null)
      })), [KK, wK]), iK
    }
    const jK = {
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
      tK = (0, pK.forwardRef)((function(KK, wK) {
        let {
          slot: iK,
          canvasZone: aK = !1,
          lit: XK = !1,
          label: rK,
          className: QK,
          children: UK,
          ...sK
        } = KK;
        return (0, pK.useEffect)((() => (VK.m.OU(WK.d), WK.o)), []), (0, vK.jsx)("div", {
          ref: wK,
          className: AK()("TouchKeyHit", `TouchSlot${iK}`, QK, {
            CanvasZone: aK
          }),
          ...sK,
          children: (0, vK.jsxs)("div", {
            className: AK()("TouchKey", {
              Lit: XK,
              Labelled: void 0 !== rK
            }),
            children: [UK, void 0 !== rK && (0, vK.jsx)("span", {
              className: "TouchKeyLabel",
              children: rK
            })]
          })
        })
      }));

    function RK(KK, wK) {
      (0, pK.useEffect)((() => () => {
        wK.current && (wK.current = !1, (0, rK.y)(KK, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function cK(KK) {
      const wK = wK => iK => {
        (0, QK.d)(iK.currentTarget, wK), KK(wK, iK.nativeEvent)
      };
      return {
        onPointerDown: wK(!0),
        onPointerUp: wK(!1),
        onPointerCancel: wK(!1)
      }
    }

    function PK(KK, wK) {
      const iK = (0, pK.useRef)(!1);
      RK(KK, iK);
      const aK = (0, pK.useRef)(null),
        AK = (wK, pK) => {
          wK && iK.current && (0, rK.y)(KK, !1, pK), iK.current = wK, (0, rK.y)(KK, wK, pK)
        },
        XK = () => {
          iK.current && (aK.current && (0, QK.d)(aK.current, !1), AK(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, pK.useEffect)((() => {
        wK || XK()
      }), [wK]);
      const VK = (0, UK.d)(XK, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: aK,
        handlers: {
          ...VK,
          ...cK(AK)
        }
      }
    }

    function uK(KK, wK) {
      return KK.filter((KK => null !== KK)).slice(0, wK.length).map(((KK, iK) => {
        const aK = wK[iK];
        return (0, vK.jsx)(pK.Fragment, {
          children: KK.render(aK)
        }, `${KK.id}:${aK}`)
      }))
    }
  },
  39786: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK
    });
    var pK = iK(7706),
      aK = iK(7692);

    function AK(KK) {
      let {
        children: wK,
        showing: iK,
        globallyUniqueKey: AK,
        alwaysMountChildren: XK = !1,
        doGameplayStartStopOnShow: VK = !0,
        keepsMovement: rK = !1
      } = KK;
      return (0, aK.b)(!0, iK, AK, rK), (0, pK.d)(VK, iK), iK || XK ? wK : null
    }
  },
  42738: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK,
      e: () => VK,
      g: () => QK
    });
    var pK = iK(59);
    const aK = new Set,
      AK = new Set;

    function XK() {
      for (const KK of AK) KK()
    }

    function VK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, pK.useEffect)((() => KK ? function() {
        const KK = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return aK.add(KK), XK(), () => {
          aK.delete(KK) && XK()
        }
      }(wK) : void 0), [KK, wK]), (0, pK.useEffect)((() => {
        KK && XK()
      }), [KK, iK])
    }

    function rK() {
      const KK = [];
      for (const {
          element: iK
        }
        of aK) {
        var wK;
        if (null === iK) return {
          anywhere: !0,
          boxes: []
        };
        const pK = null === (wK = iK.current) || void 0 === wK ? void 0 : wK.getBoundingClientRect();
        pK && pK.width > 0 && KK.push(pK)
      }
      return {
        anywhere: !1,
        boxes: KK
      }
    }

    function QK(KK) {
      return AK.add(KK), () => {
        AK.delete(KK)
      }
    }
  },
  42820: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK
    });
    var pK = iK(59);
    const aK = new Set;

    function AK(KK) {
      const wK = new Set(Array.from(KK.touches, (KK => KK.identifier)));
      for (const iK of aK) {
        for (const KK of iK.ids) wK.has(KK) || iK.ids.delete(KK);
        if (0 === iK.ids.size) {
          aK.delete(iK);
          iK.pressesOnPointerDown && "touchstart" === KK.type && Array.from(KK.changedTouches).some((KK => KK.target instanceof Node && iK.element.contains(KK.target))) || iK.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const VK of ["touchstart", "touchmove"]) window.addEventListener(VK, AK, {
        capture: !0,
        passive: !0
      });

    function XK(KK) {
      let {
        pressesOnPointerDown: wK = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const iK = (0, pK.useRef)(KK);
      iK.current = KK;
      const AK = (0, pK.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: wK,
        release: () => {
          iK.current()
        }
      });
      (0, pK.useEffect)((() => {
        const KK = AK.current;
        return () => {
          aK.delete(KK), KK.ids.clear()
        }
      }), []);
      const XK = KK => {
        const wK = AK.current;
        for (const iK of Array.from(KK.changedTouches)) wK.ids.delete(iK.identifier);
        0 === wK.ids.size && aK.delete(wK)
      };
      return {
        onTouchStart: KK => {
          const wK = AK.current;
          wK.element = KK.currentTarget;
          for (const iK of Array.from(KK.changedTouches)) iK.target instanceof Node && KK.currentTarget.contains(iK.target) && wK.ids.add(iK.identifier);
          wK.ids.size > 0 && aK.add(wK)
        },
        onTouchEnd: XK,
        onTouchCancel: XK
      }
    }
  },
  42840: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      h: () => aK,
      j: () => AK
    });
    var pK = iK(59);

    function aK(KK) {
      return VK(KK, rK)
    }

    function AK(KK) {
      return VK(KK, QK)
    }

    function XK(KK) {
      return `${Math.floor(KK/60)}:${String(KK%60).padStart(2,"0")}`
    }

    function VK(KK, wK) {
      const [, iK] = (0, pK.useState)(null);
      return (0, pK.useEffect)((() => {
        if (0 === KK) return;
        const pK = window.setInterval((() => {
          const pK = wK(KK);
          iK((wK => (null === wK || void 0 === wK ? void 0 : wK.endsAt) === KK && wK.value === pK ? wK : {
            endsAt: KK,
            value: pK
          }))
        }), 250);
        return () => {
          window.clearInterval(pK)
        }
      }), [KK, wK]), wK(KK)
    }

    function rK(KK) {
      return (KK - performance.now()) / 1e3
    }

    function QK(KK) {
      return Math.max(0, Math.ceil(rK(KK)))
    }
  },
  13866: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      h: () => rK,
      k: () => VK
    });
    iK(29);
    var pK = iK(2737),
      aK = iK(1921),
      AK = iK(1904);
    const XK = KK => {
        var wK, iK;
        return (0, AK.p)() && null !== (wK = null === (iK = (0, aK.f)()) || void 0 === iK ? void 0 : iK.getGlyphForNoaAction(KK)) && void 0 !== wK ? wK : null
      },
      VK = "controllerGlyph:",
      rK = KK => KK.startsWith(VK);
    AK.d, pK.d, pK.c
  },
  13716: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      e: () => aK
    });
    let pK = null;
    const aK = function(KK) {
        const wK = {
          cycle: KK,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pK = wK, () => {
          pK === wK && (pK = null)
        }
      },
      AK = () => {
        var KK;
        return null !== (KK = pK) && void 0 !== KK && KK.canCycle() ? pK.cycle : null
      }
  },
  66679: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => Bi
    });
    const pK = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var aK = iK(59),
      AK = iK(5036),
      XK = iK(1340),
      VK = iK.n(XK),
      rK = iK(26),
      QK = iK(1904),
      WK = iK(36),
      UK = iK(1496),
      vK = iK(42729),
      sK = iK(1966),
      jK = iK(29);
    var tK = iK(66687),
      RK = iK(66692);
    const cK = 2 * Math.PI * 17;

    function PK(KK, wK, iK) {
      const {
        santaMarketMinX: pK,
        santaMarketMinZ: aK,
        santaMarketSize: AK
      } = KK;
      return (0, RK.b)(wK, iK, {
        mapMinX: pK,
        mapMaxX: pK + AK,
        mapMinZ: aK,
        mapMaxZ: aK + AK
      })
    }

    function uK(KK) {
      const wK = 100 / 3;
      return [KK % 3 * wK, Math.floor(KK / 3) * wK]
    }

    function YK(KK, wK, iK) {
      return function(KK, wK, iK, pK, aK) {
        const AK = iK / 3,
          XK = KK => Math.min(2, Math.max(0, Math.floor(KK / AK)));
        return 3 * XK(aK - wK) + 2 - XK(pK - KK)
      }(KK.santaMarketMinX, KK.santaMarketMinZ, KK.santaMarketSize, wK, iK)
    }
    const qK = "secretSantaDistrictEntered",
      gK = "data-here";
    class IK {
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
      update(KK, wK, iK, pK, aK) {
        const AK = performance.now(),
          XK = 100 / KK.santaMarketSize,
          VK = 4 + .008 * Math.min(1e3, AK - this.lastAt),
          rK = Math.hypot(wK - this.lastLeft, iK - this.lastTop) > VK * XK;
        this.lastLeft = wK, this.lastTop = iK, this.lastAt = AK;
        const QK = rK ? -1 : this.here,
          WK = function(KK, wK, iK, pK, aK) {
            if (KK >= 0) {
              const wK = 100 / 3,
                [AK, XK] = uK(KK);
              if (iK >= AK - aK && iK <= AK + wK + aK && pK >= XK - aK && pK <= XK + wK + aK) return KK
            }
            return wK
          }(QK, pK, wK, iK, 1.5 * XK);
        if (WK !== this.here) {
          var UK, vK, sK;
          this.here = WK;
          const wK = KK.santaMarketDistricts[WK];
          QK >= 0 && AK - (null !== (UK = this.bannerAt[WK]) && void 0 !== UK ? UK : -1 / 0) >= 8e3 ? (this.bannerAt[WK] = AK, this.bannerSeq++, this.setBanner({
            key: wK,
            seq: this.bannerSeq,
            at: AK
          })) : (null !== (vK = null === (sK = this.getBanner()) || void 0 === sK ? void 0 : sK.key) && void 0 !== vK ? vK : wK) !== wK && this.setBanner(null)
        }
        var jK, tK;
        this.here !== this.drawnHere && (null === (jK = this.drawnCell) || void 0 === jK || jK.removeAttribute(gK), this.drawnCell = aK.querySelector(`[data-district="${this.here}"]`), null === (tK = this.drawnCell) || void 0 === tK || tK.setAttribute(gK, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(KK) {
        null === KK && null === this.banner || (this.banner = KK, jK.m.OU(qK, KK))
      }
    }

    function LK(KK, wK) {
      if (!KK || "none" === KK.santaHintState || null === KK.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === KK.santaHintState) return {
        kind: "lost"
      };
      var iK;
      if (null !== KK.santaHintScarf) return {
        kind: "look",
        scarf: KK.santaHintScarf,
        hat: null !== (iK = KK.santaHintHat) && void 0 !== iK ? iK : null
      };
      const pK = null === wK || void 0 === wK ? void 0 : wK.santaMarketDistricts[KK.santaHintDistrict];
      return pK ? {
        kind: "district",
        district: pK
      } : {
        kind: "hunting"
      }
    }
    const HK = {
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
      hK = ["blend", "clues", "bells", "tree", "coal"],
      NK = "secretSantaGiftedTipNext";
    const bK = "secretSantaTipChanged";
    class CK {
      constructor() {
        this.shown = null, this.count = 0, this.ba = null, this.hideTimer = null
      }
      BU(KK) {
        this.clearTimers(), this.ba = setTimeout((() => {
          var wK;
          this.ba = null;
          const {
            tip: iK,
            next: pK
          } = function(KK, wK) {
            if ("caught" === KK || "coaled" === KK) return {
              tip: KK,
              next: wK
            };
            const iK = wK % hK.length;
            return {
              tip: hK[iK],
              next: iK + 1
            }
          }(KK, null !== (wK = WK.f.getItem(NK)) && void 0 !== wK ? wK : 0);
          "gifted" === KK && WK.f.setItem(NK, pK), this.showNow({
            tip: iK,
            id: ++this.count
          })
        }), 700)
      }
      show(KK) {
        this.clearTimers(), this.showNow({
          tip: KK,
          id: ++this.count
        })
      }
      showNaughty(KK, wK) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: LK(KK, wK)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(KK) {
        this.set(KK), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(KK) {
        KK !== this.shown && (this.shown = KK, jK.m.OU(bK, KK))
      }
      clearTimers() {
        this.ba && (clearTimeout(this.ba), this.ba = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class DK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = KK, this.minSpanMs = wK, this.element = null, this.animation = null
      }
      bind(KK, wK, iK) {
        this.element = KK, this.run(wK, iK)
      }
      run(KK) {
        var wK;
        let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (wK = this.animation) || void 0 === wK || wK.cancel(), this.animation = null, !this.element || null === KK) return;
        const pK = Math.max(1, iK, this.minSpanMs),
          aK = pK - iK,
          AK = KK => Math.max(0, Math.min(1, KK / pK));
        this.animation = this.element.animate([this.at(AK(Math.max(0, KK) + aK)), this.at(AK(aK))], {
          duration: Math.max(1, KK),
          fill: "forwards"
        })
      }
    }

    function JK() {
      return new DK((KK => ({
        opacity: .5 + .5 * KK
      })), 5e3)
    }
    class MK {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(KK, wK, iK) {
        var pK, aK;
        this.forgetOldRoundTrips(KK);
        const AK = KK - this.lastPressAt;
        if (this.lastPressAt = KK, AK < this.quietMs() || this.awaitingTimedOut(KK) || "idle" !== this.state || iK || KK < this.cooldownUntil || null === wK) return 0;
        const XK = Math.max(0, wK.awaySpeed) * ((null !== (pK = this.averageRoundTrip) && void 0 !== pK ? pK : 300) / 1e3);
        return wK.distance + XK > 5 ? 0 : (this.state = "predicted", this.predictedAt = KK, 500 + (null !== (aK = this.averageRoundTrip) && void 0 !== aK ? aK : 0))
      }
      BU(KK, wK, iK) {
        const pK = wK > 0 || !iK,
          aK = "predicted" === this.state;
        return iK && (this.cooldownUntil = KK + 1e3), pK && aK ? this.learnRoundTrip(KK, KK - this.predictedAt) : pK && this.awaitingTimedOut(KK) && (this.timedOutPressAt = null), wK > 0 ? (this.state = "confirmed", aK ? null : {
          kind: "start",
          ms: wK
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: iK
        })
      }
      expired(KK) {
        var wK;
        return !("predicted" !== this.state || KK - this.predictedAt < 1200 + (null !== (wK = this.averageRoundTrip) && void 0 !== wK ? wK : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(KK, KK - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var KK;
        const wK = this.recentRoundTrips.reduce(((KK, wK) => {
          let {
            ms: iK
          } = wK;
          return Math.max(KK, iK)
        }), null !== (KK = this.averageRoundTrip) && void 0 !== KK ? KK : 0);
        return Math.max(300, wK > 0 ? 1.5 * wK + 300 : 1e3)
      }
      awaitingTimedOut(KK) {
        return null !== this.timedOutPressAt && KK - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(KK) {
        for (; this.recentRoundTrips.length > 0 && KK - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(KK, wK) {
        const iK = Math.min(2e3, Math.max(0, wK));
        this.averageRoundTrip = null === this.averageRoundTrip ? iK : this.averageRoundTrip + .3 * (iK - this.averageRoundTrip), this.recentRoundTrips.push({
          at: KK,
          ms: iK
        })
      }
    }
    const OK = "secretSantaHudChanged",
      dK = "SecretSantaHudShown",
      fK = "SecretSantaMatchOrFinish",
      eK = "SecretSantaNaughtyLock",
      oK = ["Wrapping", "Naughty", "Cancelled"],
      FK = {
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
    class ZK {
      constructor(KK) {
        this.onWrapStart = KK, this.view = FK, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new DK((KK => ({
          strokeDashoffset: 1 - KK
        }))), this.targetGlow = JK(), this.circleFade = JK(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new MK, this.district = new IK, this.tips = new CK, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = KK => {
          this.map = KK, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = KK => {
          this.arrow = KK, this.drawnArrow = ""
        }, this.bindCountdown = KK => {
          this.countdown.bind(KK, this.hintMsLeft())
        }, this.bindTargetGlow = KK => {
          this.targetGlow.bind(KK, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = KK => {
          this.circleFade.bind(KK, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = KK => {
          var wK;
          this.stopRing(), this.ring = KK, this.ringFill = null !== (wK = null === KK || void 0 === KK ? void 0 : KK.querySelector(".SecretSantaRingFill")) && void 0 !== wK ? wK : null;
          const iK = this.view.naughtyEndsAt - performance.now();
          KK && iK > 0 && this.runRing("Naughty", iK)
        }, this.bindFlash = KK => {
          var wK;
          null === (wK = this.flashAnimation) || void 0 === wK || wK.cancel(), this.flashAnimation = null, this.flash = KK
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(KK) {
        this.district.reset(), this.tips.clear(), this.OU({
          ...this.view,
          market: KK,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(KK) {
        KK !== this.view.bells && this.OU({
          ...this.view,
          bells: KK
        })
      }
      receiveHint(KK) {
        const wK = this.view.hint,
          iK = xK(this.view.nextHintAt, performance.now() + KK.santaHintNextInMs, 1e3),
          pK = iK > this.view.nextHintAt,
          aK = !wK || wK.santaHintContract !== KK.santaHintContract || wK.santaHintDistrict !== KK.santaHintDistrict || wK.santaHintCircleX !== KK.santaHintCircleX || wK.santaHintCircleZ !== KK.santaHintCircleZ,
          AK = "hunting" === KK.santaHintState && (pK || aK) ? this.view.pulse + 1 : this.view.pulse;
        AK !== this.view.pulse && (this.targetFreshAt = performance.now()), this.OU({
          ...this.view,
          hint: KK,
          nextHintAt: iK,
          pulse: AK
        }), this.restartCountdown()
      }
      receiveStatus(KK) {
        var wK, iK;
        const pK = performance.now(),
          aK = xK(this.view.endsAt, pK + KK.santaStatusMsLeft),
          AK = KK.santaStatusNaughtyMs > 0 ? xK(this.view.naughtyEndsAt, pK + KK.santaStatusNaughtyMs) : 0,
          XK = 0 !== AK && 0 === this.view.naughtyEndsAt,
          VK = null !== (wK = KK.santaStatusTreeLitInMs) && void 0 !== wK ? wK : null,
          rK = null === VK ? 0 : xK(this.view.treeLitAt, pK + VK),
          QK = !0 === KK.santaStatusRush,
          WK = QK && 0 === this.view.rushBannerAt ? pK : this.view.rushBannerAt;
        this.OU({
          ...this.view,
          status: KK,
          endsAt: aK,
          naughtyEndsAt: AK,
          treeLitAt: rK,
          rush: QK,
          rushBannerAt: WK,
          shown: KK.santaStatusMsLeft > 0
        }), this.scheduleEnd(aK - pK), XK ? (this.runRing("Naughty", KK.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === AK && null !== (iK = this.ring) && void 0 !== iK && iK.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(KK, wK) {
        if (!this.view.shown) return;
        const iK = this.wrap.press(KK, wK, this.view.naughtyEndsAt > KK);
        iK > 0 && this.startWrapRing(Math.max(1, iK - (performance.now() - KK)))
      }
      receiveWrap(KK, wK) {
        const iK = this.wrap.BU(performance.now(), KK, wK);
        "start" === (null === iK || void 0 === iK ? void 0 : iK.kind) ? this.startWrapRing(iK.ms): "end" === (null === iK || void 0 === iK ? void 0 : iK.kind) && this.endWrapRing(iK.done)
      }
      snowBlink() {
        var KK, wK, iK;
        null === (KK = this.flashAnimation) || void 0 === KK || KK.cancel();
        this.flashAnimation = null !== (wK = null === (iK = this.flash) || void 0 === iK ? void 0 : iK.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== wK ? wK : null
      }
      frame(KK, wK) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: iK,
          hint: pK
        } = this.view;
        if (!this.view.shown || !iK || !wK || !this.arrow || !this.map) return;
        const [aK, AK] = PK(iK, wK[0], wK[2]), XK = Math.min(100, Math.max(0, aK)), VK = Math.min(100, Math.max(0, AK)), rK = Math.min(95, Math.max(5, XK)), QK = Math.min(95, Math.max(5, VK)), WK = Math.round(180 * function(KK) {
          return KK - tK.c
        }(KK) / Math.PI), UK = `${rK.toFixed(1)}% ${QK.toFixed(1)}% ${WK}`;
        UK !== this.drawnArrow && (this.drawnArrow = UK, this.arrow.style.left = `${rK.toFixed(1)}%`, this.arrow.style.top = `${QK.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${WK}deg)`), this.district.update(iK, XK, VK, YK(iK, wK[0], wK[2]), this.map);
        const vK = "hunting" === (null === pK || void 0 === pK ? void 0 : pK.santaHintState) ? pK : null,
          sK = null !== vK && function(KK, wK) {
            let [iK, , pK] = wK;
            const {
              santaHintCircleX: aK,
              santaHintCircleZ: AK,
              santaHintCircleR: XK
            } = KK;
            return null !== aK && null !== AK && XK > 0 && Math.hypot(iK - aK, pK - AK) <= XK
          }(vK, wK);
        sK !== this.drawnInCircle && (this.drawnInCircle = sK, this.map.toggleAttribute("data-in-circle", sK))
      }
      dispose() {
        var KK;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(fK), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (KK = this.flashAnimation) || void 0 === KK || KK.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(dK, eK), this.view = FK
      }
      OU(KK) {
        this.view = KK, document.body.classList.toggle(dK, KK.shown), document.body.classList.toggle(eK, KK.shown && 0 !== KK.naughtyEndsAt), KK.shown && (this.clearFinishEnd(), document.body.classList.add(fK)), jK.m.OU(OK, KK, !0)
      }
      scheduleEnd(KK) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.OU({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(fK)
          }), 13e3)
        }), KK)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var KK;
        return "hunting" === (null === (KK = this.view.hint) || void 0 === KK ? void 0 : KK.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const KK = this.hintMsLeft();
        this.countdown.run(KK), this.targetGlow.run(KK, this.targetFadeMs()), this.circleFade.run(KK, this.targetFadeMs())
      }
      runRing(KK, wK) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(KK);
        const [iK, pK] = "Wrapping" === KK ? [cK, 0] : [0, cK], aK = [{
          strokeDashoffset: iK
        }, {
          strokeDashoffset: pK
        }], AK = this.ringFill.animate(aK, {
          duration: wK,
          fill: "forwards"
        });
        this.ringAnimation = AK, "Naughty" === KK && (AK.onfinish = () => {
          this.ringAnimation === AK && this.stopRing()
        })
      }
      startWrapRing(KK) {
        this.runRing("Wrapping", KK), this.onWrapStart()
      }
      endWrapRing(KK) {
        const wK = this.ring;
        if (null === wK || void 0 === wK || !wK.classList.contains("Wrapping")) return;
        var iK, pK;
        KK ? null === (iK = this.ringAnimation) || void 0 === iK || iK.finish() : null === (pK = this.ringAnimation) || void 0 === pK || pK.pause();
        wK.classList.toggle("Cancelled", !KK);
        const aK = wK.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: KK ? 1.6 : .8
        }], {
          duration: KK ? 350 : 300,
          easing: KK ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = aK, aK.onfinish = () => {
          this.ringEndAnimation === aK && this.stopRing()
        }
      }
      stopRing() {
        var KK, wK, iK;
        null === (KK = this.ringAnimation) || void 0 === KK || KK.cancel(), null === (wK = this.ringEndAnimation) || void 0 === wK || wK.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (iK = this.ring) || void 0 === iK || iK.classList.remove(...oK)
      }
    }

    function xK(KK, wK) {
      return 0 === KK || wK - KK > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? wK : Math.min(KK, wK)
    }
    var yK = iK(1368);
    const zK = "secretSantaControlsShown",
      SK = (0, aK.memo)((function(KK) {
        let {
          controller: wK
        } = KK;
        const {
          isTouchScreen: iK
        } = (0, rK.t)(["isTouchScreen"]), pK = (0, QK.A)(), {
          t: AK
        } = (0, UK.C)(), XK = (0, sK.i)(OK, wK.getView()).shown, jK = (0, vK.l)(), [tK] = (0, aK.useState)((() => {
          var KK;
          return null !== (KK = WK.f.getItem(zK)) && void 0 !== KK ? KK : 0
        })), [RK, cK] = (0, aK.useState)(tK >= 2), [PK, uK] = (0, aK.useState)(!1), YK = (0, aK.useRef)(!1), qK = iK && !pK, gK = !RK && PK && XK && !qK;
        return (0, aK.useEffect)((() => {
          if (!XK || PK || RK) return;
          const KK = setTimeout((() => {
            uK(!0)
          }), 16500);
          return () => {
            clearTimeout(KK)
          }
        }), [XK, PK, RK]), (0, aK.useEffect)((() => {
          !gK || jK || YK.current || (YK.current = !0, WK.f.setItem(zK, tK + 1))
        }), [gK, jK, tK]), (0, aK.useEffect)((() => {
          !RK && PK && XK && qK && (wK.tips.show("give"), WK.f.setItem(zK, tK + 1), cK(!0))
        }), [RK, PK, XK, qK, wK, tK]), (0, vK.p)(gK ? "secretSanta" : null, jK, (() => {
          cK(!0)
        })), gK ? (0, yK.jsxs)("div", {
          className: VK()("ControlsTutorialDiv", {
            Covered: jK
          }),
          children: [(0, yK.jsx)(vK.j, {}), (0, yK.jsx)(vK.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, yK.jsx)(vK.e, {
            header: AK("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), pK && (0, yK.jsx)(vK.e, {
            header: AK("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var mK = iK(78),
      TK = iK(1884),
      GK = iK(42813),
      EK = iK(7061);

    function kK() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const lK = (0, aK.memo)((function(KK) {
      let {
        controller: wK,
        aim: iK
      } = KK;
      const pK = (0, sK.i)(OK, wK.getView()).shown,
        {
          clientEscMenuOptions: AK
        } = (0, rK.t)(["clientEscMenuOptions"]),
        XK = AK.touchActionButtons ? GK.g.Context : GK.g.Primary,
        [VK, QK] = (0, aK.useState)(kK);
      return (0, sK.f)(EK.d, (() => {
        QK(kK())
      })), pK && null !== VK && void 0 !== VK && VK.isConnected ? (0, mK.createPortal)((0, yK.jsx)(nK, {
        aim: iK,
        slot: XK
      }, XK), VK) : null
    }));

    function nK(KK) {
      let {
        aim: wK,
        slot: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)();
      return (0, yK.jsx)(GK.e, {
        ref: wK.bindKey,
        slot: iK,
        className: "SecretSantaGiveKey",
        label: pK("secretSantaHud:giveKey"),
        ...(0, GK.m)((KK => {
          KK && wK.press()
        })),
        children: (0, yK.jsx)(TK.b, {
          name: "gift"
        })
      })
    }
    var BK = iK(866);

    function Kw(KK, wK, iK) {
      const pK = iK[0] - KK[0],
        aK = iK[2] - KK[2],
        AK = Math.hypot(wK[0], wK[2]);
      let XK = KK[1];
      const VK = AK > 0 ? (pK * wK[0] + aK * wK[2]) / AK : 0;
      VK > 0 && (XK += wK[1] / AK * VK), XK = Math.max(iK[1], Math.min(iK[1] + 1.8, XK));
      const rK = [pK, XK - KK[1], aK],
        QK = Math.hypot(rK[0], rK[1], rK[2]),
        WK = Math.hypot(wK[0], wK[1], wK[2]);
      if (0 === QK || 0 === WK) return 0;
      const UK = (rK[0] * wK[0] + rK[1] * wK[1] + rK[2] * wK[2]) / (QK * WK);
      return 180 * Math.acos(Math.max(-1, Math.min(1, UK))) / Math.PI
    }
    const ww = [1, .82, .3],
      iw = BK.k.Pj * BK.k.playerEyeToHeightRatio;
    class pw {
      constructor(KK, wK) {
        this.api = KK, this.give = wK, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = KK => {
          this.key = KK, this.shownCheckedAt = -1 / 0, KK || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(KK, wK, iK) {
        this.refreshShown();
        const pK = this.shown && wK && !iK ? this.Lj(KK, wK) : null;
        this.setPicked(pK), null !== pK && this.drawRing(pK)
      }
      press() {
        const KK = performance.now();
        null === this.picked || KK - this.lastSentAt < 300 || (this.lastSentAt = KK, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const KK = performance.now();
        if (KK - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = KK;
          const wK = this.key;
          this.setShown(null !== wK && null !== wK.offsetParent && "visible" === getComputedStyle(wK).visibility)
        }
      }
      setShown(KK) {
        KK !== this.shown && (this.shown = KK, document.body.classList.toggle("SecretSantaGiveKeyOn", KK))
      }
      Lj(KK, wK) {
        const {
          api: iK,
          drawn: pK,
          eye: aK
        } = this;
        return aK[0] = wK[0], aK[1] = wK[1] + iw, aK[2] = wK[2], this.candidates.length = 0, iK.forEachEntity((AK => {
            if (iK.isLocalPlayer(AK) || !iK.isEntityInteractable(AK) || !iK.isEntityDrawn(AK) || !iK.readDrawnPosition(AK, pK)) return;
            const XK = Math.hypot(pK[0] - wK[0], pK[1] - wK[1], pK[2] - wK[2]);
            if (XK > 5 || Kw(aK, KK.cameraDirection, pK) > 90) return;
            const VK = this.feet[this.candidates.length] ??= [0, 0, 0];
            VK[0] = pK[0], VK[1] = pK[1], VK[2] = pK[2], this.candidates.push({
              id: AK,
              feet: VK,
              distance: XK
            })
          })),
          function(KK, wK, iK, pK) {
            var aK, AK;
            let XK = null,
              VK = 1 / 0;
            for (const rK of iK) {
              const iK = Kw(KK, wK, rK.feet);
              iK > 20 || (iK < VK || iK === VK && null !== XK && rK.distance < XK.distance) && pK(rK) && (XK = rK, VK = iK)
            }
            return null !== (aK = null === (AK = XK) || void 0 === AK ? void 0 : AK.id) && void 0 !== aK ? aK : null
          }(KK.cameraPosition, KK.cameraDirection, this.candidates, (KK => this.canSee(aK, KK.feet)))
      }
      canSee(KK, wK) {
        const {
          api: iK
        } = this, pK = wK[0] - KK[0], aK = wK[1] + 1.2 - KK[1], AK = wK[2] - KK[2], XK = Math.ceil(Math.hypot(pK, aK, AK) / .25);
        for (let VK = 1; VK < XK; VK++) {
          const wK = VK / XK;
          if (iK.isSolidToPlayerBlockId(iK.getBlockId(Math.floor(KK[0] + pK * wK), Math.floor(KK[1] + aK * wK), Math.floor(KK[2] + AK * wK)))) return !1
        }
        return !0
      }
      setPicked(KK) {
        var wK, iK;
        KK !== this.picked && (this.picked = KK, null === (wK = this.key) || void 0 === wK || null === (iK = wK.firstElementChild) || void 0 === iK || iK.classList.toggle("Lit", null !== KK), null === KK && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(KK) {
        const {
          anchor: wK
        } = this;
        if (!this.api.readDrawnPosition(KK, wK)) return;
        wK[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const KK = [],
            wK = [];
          for (let iK = 0; iK < 40; iK++) {
            const pK = iK / 40 * Math.PI * 2,
              [aK, AK] = [Math.cos(pK), Math.sin(pK)];
            KK.push(.48 * aK, 0, .48 * AK, .66 * aK, 0, .66 * AK);
            const [XK, VK] = [2 * iK, 2 * iK + 1], [rK, QK] = [(iK + 1) % 40 * 2, (iK + 1) % 40 * 2 + 1];
            wK.push(XK, VK, QK, XK, QK, rK, XK, QK, VK, XK, rK, QK)
          }
          return {
            positions: KK,
            indices: wK
          }
        }(), {
          rgb: ww,
          alpha: .9
        }, wK));
        const iK = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = iK, this.ringScale[2] = iK, this.api.setGameMesh(this.ring, {
          anchor: wK,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var aw = iK(42830),
      Aw = iK(7335),
      Xw = iK(1388),
      Vw = iK(1574),
      rw = iK(42840);
    const Qw = (0, aK.memo)((function(KK) {
      let {
        controller: wK,
        naughtyEndsAt: iK
      } = KK;
      return (0, yK.jsxs)("div", {
        ref: wK.bindRing,
        className: "SecretSantaRing",
        children: [(0, yK.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, yK.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, yK.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: cK,
              strokeDashoffset: cK
            }
          })]
        }), iK > 0 && (0, yK.jsx)(Ww, {
          endsAt: iK
        })]
      })
    }));

    function Ww(KK) {
      let {
        endsAt: wK
      } = KK;
      const {
        t: iK
      } = (0, UK.C)(), pK = (0, rw.j)(wK);
      return pK <= 0 ? null : (0, yK.jsxs)(Vw.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, yK.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, yK.jsx)(TK.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", iK("secretSantaHud:naughty")]
        }), (0, yK.jsx)("span", {
          children: iK("secretSantaHud:naughtyWait", {
            seconds: pK
          })
        })]
      })
    }
    const Uw = "user-magnifying-glass",
      vw = "eyes",
      sw = "tree-christmas",
      jw = {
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

    function tw(KK) {
      return KK && jw[KK] || "snowflake"
    }
    const Rw = "SecretSantaDistrictBanner",
      Pw = {
        animationDuration: "2200ms"
      },
      uw = (0, aK.memo)((function(KK) {
        let {
          controller: wK
        } = KK;
        const {
          t: iK
        } = (0, UK.C)(), pK = (0, sK.i)(qK, wK.district.getBanner()), [AK, XK] = (0, aK.useState)(null), rK = function(KK) {
          const [wK, iK] = (0, aK.useState)(-1);
          return (0, aK.useEffect)((() => {
            if (!KK) return;
            const {
              seq: wK,
              element: pK
            } = KK, aK = () => {
              const KK = null === pK.nextElementSibling;
              return KK && iK(wK), KK
            };
            if (aK() || !pK.parentElement) return;
            const AK = new MutationObserver((() => {
              aK() && AK.disconnect()
            }));
            return AK.observe(pK.parentElement, {
              childList: !0
            }), () => {
              AK.disconnect()
            }
          }), [KK]), wK
        }(AK);
        return pK && pK.seq !== rK ? (0, yK.jsxs)(Vw.d, {
          level: 3,
          surface: "hud",
          className: VK()(Rw, `District-${pK.key}`),
          style: Pw,
          onAnimationEnd: KK => {
            KK.target === KK.currentTarget && XK({
              seq: pK.seq,
              element: KK.currentTarget
            })
          },
          children: [(0, yK.jsx)(Vw.d, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, yK.jsx)(TK.b, {
              name: tw(pK.key)
            })
          }), iK(`secretSantaHud:district_${pK.key}`)]
        }, pK.seq) : null
      }));
    var Yw = iK(2796),
      qw = iK(1552);
    const gw = "\x01",
      Iw = "\x02";

    function Lw(KK) {
      let {
        scarf: wK,
        className: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)();
      return (0, yK.jsxs)("span", {
        className: VK()("SecretSantaScarf", `Scarf-${wK}`, iK),
        children: [(0, yK.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), pK(`secretSantaHud:scarfName_${wK}`)]
      })
    }
    const Hw = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function hw(KK) {
      let {
        hat: wK,
        className: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)();
      return (0, yK.jsxs)("span", {
        className: VK()("SecretSantaHat", `Hat-${wK}`, iK),
        children: [(0, yK.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: Hw[wK],
          alt: "",
          draggable: !1
        }), pK(`secretSantaHud:hatName_${wK}`)]
      })
    }

    function Nw(KK) {
      let {
        district: wK,
        className: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)();
      return (0, yK.jsxs)("span", {
        className: VK()("SecretSantaDistrictName", void 0 !== wK && `District-${wK}`, iK),
        children: [(0, yK.jsx)(TK.b, {
          name: tw(wK)
        }), " ", void 0 !== wK ? pK(`secretSantaHud:district_${wK}`) : "?"]
      })
    }

    function bw(KK) {
      let {
        scarf: wK,
        hat: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)();
      return (0, yK.jsx)(yK.Fragment, {
        children: Cw(pK("secretSantaHud:lookName", {
          scarf: gw,
          hat: Iw
        }), (0, yK.jsx)(Lw, {
          scarf: wK
        }), (0, yK.jsx)(hw, {
          hat: iK
        }))
      })
    }

    function Cw(KK) {
      for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
      const AK = [];
      return KK.split(gw).forEach(((KK, wK) => {
        wK > 0 && AK.push(iK[0]), KK.split(Iw).forEach(((KK, wK) => {
          wK > 0 && AK.push(iK[1]), AK.push(KK)
        }))
      })), AK.map(((KK, wK) => (0, yK.jsx)(aK.Fragment, {
        children: KK
      }, wK)))
    }
    const Dw = {
        circle: {
          icon: Uw,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: Uw,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: sw,
          text: "secretSantaHud:targetLit"
        }
      },
      Jw = (0, aK.memo)((function(KK) {
        var wK, iK, pK;
        let {
          controller: AK,
          market: XK,
          hint: rK,
          nextHintAt: QK,
          pulse: WK,
          rush: vK
        } = KK;
        const {
          t: sK
        } = (0, UK.C)(), jK = (0, Yw.k)("hiddenPlayerNames"), tK = null !== (wK = null === rK || void 0 === rK ? void 0 : rK.santaHintState) && void 0 !== wK ? wK : "none", RK = null !== (iK = null === rK || void 0 === rK ? void 0 : rK.santaHintTargetName) && void 0 !== iK ? iK : null, cK = null !== RK && (0, yK.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, qw.g)(RK, jK)
        }), PK = "hunting" === tK && null !== rK, uK = PK && !0 === rK.santaHintTreeLit, YK = function(KK, wK) {
          const [iK, pK] = (0, aK.useState)(null);
          wK && (null === iK || void 0 === iK ? void 0 : iK.contract) !== KK && pK({
            contract: KK,
            until: performance.now() + 1e4
          });
          const AK = (null === iK || void 0 === iK ? void 0 : iK.contract) === KK ? iK.until : 0,
            XK = (0, rw.j)(AK);
          0 !== AK && 0 === XK && pK({
            contract: KK,
            until: 0
          });
          return wK && XK > 0
        }(null !== (pK = null === rK || void 0 === rK ? void 0 : rK.santaHintContract) && void 0 !== pK ? pK : 0, PK && rK.santaHintCircleR > 0 && !uK && !vK), qK = PK && !0 === rK.santaHintCatchUp, gK = LK(rK, XK);
        let IK, HK = `${tK}-${null!==RK&&void 0!==RK?RK:""}`;
        if ("noGiftee" === gK.kind) IK = sK("secretSantaHud:finding");
        else if ("lost" === gK.kind) IK = (0, yK.jsxs)(yK.Fragment, {
          children: [(0, yK.jsx)(TK.b, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", Cw(sK("secretSantaHud:lostLine", {
            name: gw
          }), cK)]
        });
        else if ("look" === gK.kind) {
          var hK;
          HK += `-scarf-${gK.scarf}-${null!==(hK=gK.hat)&&void 0!==hK?hK:""}`, IK = Cw(sK("secretSantaHud:lookingFor", {
            name: gw,
            clue: Iw
          }), cK, (0, yK.jsx)(Ow, {
            scarf: gK.scarf,
            hat: gK.hat
          }))
        } else {
          const KK = "district" === gK.kind ? gK.district : void 0;
          HK += `-district-${null!==KK&&void 0!==KK?KK:"?"}`, IK = Cw(sK("secretSantaHud:findIn", {
            name: gw,
            district: Iw
          }), cK, (0, yK.jsx)(Nw, {
            district: KK,
            className: "SecretSantaClueChip"
          }))
        }
        const [NK, bK] = (0, aK.useState)({
          key: HK,
          pulse: WK
        });
        NK.key !== HK && bK({
          key: HK,
          pulse: WK
        });
        const CK = NK.key === HK && WK !== NK.pulse;
        return (0, yK.jsxs)(Vw.d, {
          level: 3,
          surface: "hud",
          className: VK()("SecretSantaTarget", `State-${tK}`),
          children: [IK, "hunting" === tK && (0, yK.jsxs)(yK.Fragment, {
            children: [(0, yK.jsx)(Mw, {
              controller: AK,
              nextHintAt: QK,
              note: uK ? "lit" : YK ? qK ? "catchUp" : "circle" : null
            }), CK && (0, yK.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, WK)]
          })]
        }, HK)
      }));

    function Mw(KK) {
      let {
        controller: wK,
        nextHintAt: iK,
        note: pK
      } = KK;
      const {
        t: AK
      } = (0, UK.C)(), XK = (0, rw.j)(iK), [VK, rK] = (0, aK.useState)(null), [QK, WK] = (0, aK.useState)(null);
      (0, aK.useLayoutEffect)((() => {
        if (!VK) return;
        const KK = () => {
          const KK = VK.offsetWidth,
            wK = VK.offsetHeight;
          WK((iK => iK && iK.width === KK && iK.height === wK ? iK : {
            width: KK,
            height: wK
          }))
        };
        KK();
        const wK = new ResizeObserver(KK);
        return wK.observe(VK), () => {
          wK.disconnect()
        }
      }), [VK]);
      return (0, yK.jsxs)(yK.Fragment, {
        children: [(0, yK.jsx)("div", {
          ref: rK,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: QK && QK.width > 8 && QK.height > 8 && (0, yK.jsx)("svg", {
            viewBox: `0 0 ${QK.width} ${QK.height}`,
            children: (0, yK.jsx)("path", {
              ref: wK.bindCountdown,
              d: `M${QK.width/2} 2H${QK.width-2}V${QK.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === pK ? (0, yK.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, yK.jsx)(TK.b, {
            name: "arrows-rotate"
          }), " ", AK("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, XK)
          })]
        }) : (0, yK.jsx)(dw, {
          kind: pK
        }, pK)]
      })
    }

    function Ow(KK) {
      let {
        scarf: wK,
        hat: iK
      } = KK;
      return (0, yK.jsxs)(yK.Fragment, {
        children: [(0, yK.jsx)(Lw, {
          scarf: wK,
          className: "SecretSantaClueChip"
        }), null !== iK && (0, yK.jsxs)(yK.Fragment, {
          children: [(0, yK.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, yK.jsx)(hw, {
            hat: iK,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function dw(KK) {
      let {
        kind: wK
      } = KK;
      const {
        t: iK
      } = (0, UK.C)(), {
        icon: pK,
        text: aK
      } = Dw[wK];
      return (0, yK.jsxs)("div", {
        className: VK()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${wK}`),
        children: [(0, yK.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, yK.jsx)(TK.b, {
            name: pK
          })
        }), " ", iK(aK)]
      })
    }
    const fw = "SecretSantaTip",
      ew = (0, aK.memo)((function(KK) {
        let {
          controller: wK
        } = KK;
        const {
          t: iK
        } = (0, UK.C)(), pK = (0, sK.i)(bK, wK.tips.getShown());
        return pK ? (0, yK.jsxs)(Vw.d, {
          level: 3,
          surface: "panel",
          className: VK()(fw, {
            Naughty: "naughty" === pK.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, yK.jsx)(Vw.d, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, yK.jsx)(TK.b, {
              name: HK[pK.tip]
            })
          }), (0, yK.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === pK.tip ? (0, yK.jsxs)(yK.Fragment, {
              children: [(0, yK.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: iK("secretSantaHud:naughty")
              }), (0, yK.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, yK.jsx)(ow, {
                  clue: pK.clue
                })
              }), (0, yK.jsx)("span", {
                className: "SecretSantaTipRule",
                children: iK("secretSantaHud:naughtyRule")
              })]
            }) : (0, yK.jsxs)(yK.Fragment, {
              children: [(0, yK.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, yK.jsx)(TK.b, {
                  name: "lightbulb"
                }), " ", iK("secretSantaHud:tipTitle")]
              }), (0, yK.jsx)("span", {
                className: "SecretSantaTipLine",
                children: iK(`secretSantaHud:tip_${pK.tip}`)
              })]
            })
          })]
        }, pK.id) : null
      }));

    function ow(KK) {
      let {
        clue: wK
      } = KK;
      const {
        t: iK
      } = (0, UK.C)();
      switch (wK.kind) {
        case "look":
          return (0, yK.jsx)(yK.Fragment, {
            children: Cw(iK("secretSantaHud:naughtyLook", {
              clue: gw
            }), null === wK.hat ? (0, yK.jsx)(Lw, {
              scarf: wK.scarf
            }) : (0, yK.jsx)(bw, {
              scarf: wK.scarf,
              hat: wK.hat
            }))
          });
        case "district":
          return (0, yK.jsx)(yK.Fragment, {
            children: Cw(iK("secretSantaHud:naughtyDistrict", {
              district: gw
            }), (0, yK.jsx)(Nw, {
              district: wK.district
            }))
          });
        case "hunting":
          return (0, yK.jsx)(yK.Fragment, {
            children: iK("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, yK.jsx)(yK.Fragment, {
            children: iK("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, yK.jsx)(yK.Fragment, {
            children: iK("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return wK
      }
    }
    var Fw = iK(2720);
    const Zw = "SecretSantaNextStep",
      xw = (0, aK.memo)((function(KK) {
        let {
          controller: wK
        } = KK;
        const {
          status: iK,
          hint: pK,
          market: aK,
          bells: AK
        } = (0, sK.i)(OK, wK.getView()), XK = function(KK, wK, iK, pK) {
          if (!0 !== (null === KK || void 0 === KK ? void 0 : KK.santaStatusFirstMatch)) return null;
          if (0 !== pK) return {
            kind: "santaClose"
          };
          if ("lost" === (null === wK || void 0 === wK ? void 0 : wK.santaHintState)) return {
            kind: "lost"
          };
          if (!wK || "hunting" !== wK.santaHintState || null === wK.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== wK.santaHintScarf) return {
            kind: "look",
            scarf: wK.santaHintScarf
          };
          const aK = null === iK || void 0 === iK ? void 0 : iK.santaMarketDistricts[wK.santaHintDistrict];
          return aK ? {
            kind: "district",
            district: aK
          } : {
            kind: "blend"
          }
        }(iK, pK, aK, AK);
        return XK ? (0, yK.jsxs)(Vw.d, {
          level: 3,
          surface: "hud",
          className: VK()(Zw, {
            Danger: "santaClose" === XK.kind
          }),
          children: [(0, yK.jsx)(TK.b, {
            name: "santaClose" === XK.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, yK.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, yK.jsx)(yw, {
              step: XK
            })
          })]
        }) : null
      }));

    function yw(KK) {
      let {
        step: wK
      } = KK;
      const {
        t: iK
      } = (0, UK.C)(), {
        isTouchScreen: pK
      } = (0, rK.t)(["isTouchScreen"]), aK = (0, QK.A)();
      switch (wK.kind) {
        case "santaClose":
          return (0, yK.jsx)(yK.Fragment, {
            children: iK("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, yK.jsx)(yK.Fragment, {
            children: iK("secretSantaHud:stepLost")
          });
        case "district":
          return (0, yK.jsx)(yK.Fragment, {
            children: Cw(iK("secretSantaHud:stepDistrict", {
              district: gw
            }), (0, yK.jsxs)("span", {
              className: VK()("SecretSantaDistrictName", `District-${wK.district}`),
              children: [(0, yK.jsx)(TK.b, {
                name: tw(wK.district)
              }), " ", iK(`secretSantaHud:district_${wK.district}`)]
            }))
          });
        case "look":
          return pK && !aK ? (0, yK.jsx)(yK.Fragment, {
            children: Cw(iK("secretSantaHud:stepLookTouch", {
              clue: gw,
              give: iK("secretSantaHud:giveKey")
            }), (0, yK.jsx)(Lw, {
              scarf: wK.scarf
            }))
          }) : (0, yK.jsx)(yK.Fragment, {
            children: Cw(iK("secretSantaHud:stepLookKey", {
              clue: gw,
              key: Iw
            }), (0, yK.jsx)(Lw, {
              scarf: wK.scarf
            }), (0, yK.jsx)(Fw.c, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, yK.jsx)(yK.Fragment, {
            children: iK("secretSantaHud:stepBlend")
          });
        default:
          return wK
      }
    }
    const zw = "SecretSantaRushBanner",
      Sw = {
        animationDuration: "4500ms"
      },
      mw = (0, aK.memo)((function(KK) {
        let {
          shownAt: wK
        } = KK;
        const {
          t: iK
        } = (0, UK.C)(), pK = (0, rw.j)(0 === wK ? 0 : wK + 4500);
        return 0 === wK || 0 === pK ? null : (0, yK.jsxs)(Vw.d, {
          level: 3,
          className: zw,
          style: Sw,
          children: [(0, yK.jsx)(Vw.d, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, yK.jsx)(TK.b, {
              name: "bells"
            })
          }), (0, yK.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, yK.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: iK("secretSantaHud:rushTitle")
            }), (0, yK.jsx)("span", {
              className: "SecretSantaRushLine",
              children: iK("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function Tw(KK) {
      let {
        litAt: wK,
        hunters: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)(), aK = (0, rw.j)(wK);
      return (0, yK.jsxs)("span", {
        className: VK()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: aK <= 0
        }),
        children: [(0, yK.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, yK.jsx)(TK.b, {
            name: sw
          })
        }), " ", aK > 0 ? pK("secretSantaHud:treeLightsOn", {
          seconds: aK
        }) : pK(iK > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function Gw(KK) {
      let {
        on: wK
      } = KK;
      return (0, yK.jsx)("span", {
        className: VK()("SecretSantaTreeLightString", {
          On: wK
        }),
        "aria-hidden": "true"
      })
    }
    const Ew = (0, aK.memo)((function(KK) {
      var wK, iK;
      let {
        controller: aK,
        market: AK,
        hint: XK,
        pulse: rK,
        treeLightsOn: QK,
        santaDistricts: WK
      } = KK;
      const {
        t: vK
      } = (0, UK.C)(), sK = null !== (wK = null === XK || void 0 === XK ? void 0 : XK.santaHintState) && void 0 !== wK ? wK : "none", jK = "hunting" === sK && XK ? XK.santaHintDistrict : -1, tK = null !== (iK = null === AK || void 0 === AK ? void 0 : AK.santaMarketDistricts) && void 0 !== iK ? iK : pK, RK = "hunting" === sK && AK && XK ? function(KK, wK) {
        const {
          santaHintCircleX: iK,
          santaHintCircleZ: pK,
          santaHintCircleR: aK,
          santaHintContract: AK
        } = wK;
        if (null === iK || null === pK || aK <= 0) return null;
        const [XK, VK] = PK(KK, iK, pK), rK = 200 * aK / KK.santaMarketSize, QK = lw(XK), WK = Math.sqrt(Math.max(0, (rK / 2) ** 2 - (QK - XK) ** 2)), UK = lw(VK - WK >= 9 ? VK - WK : VK + WK);
        return {
          left: XK,
          top: VK,
          size: rK,
          contract: AK,
          badgeLeft: QK,
          badgeTop: UK
        }
      }(AK, XK) : null;
      return (0, yK.jsxs)(Vw.d, {
        level: 3,
        ref: aK.bindMap,
        className: VK()("SecretSantaMinimap", `State-${sK}`, {
          WithCircle: null !== RK
        }),
        children: [(0, yK.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, yK.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: tK.map(((KK, wK) => (0, yK.jsxs)("div", {
            className: VK()("SecretSantaDistrict", `District-${KK}`, {
              Target: wK === jK
            }),
            "data-district": wK,
            children: [(0, yK.jsx)(Vw.d, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, yK.jsx)(TK.b, {
                name: tw(KK)
              })
            }), (0, yK.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: vK(`secretSantaHud:district_${KK}`)
            }), "greatTree" === KK && (0, yK.jsx)(Gw, {
              on: QK
            })]
          }, KK)))
        }), jK >= 0 && (0, yK.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: kw(jK),
          children: [(0, yK.jsx)("div", {
            ref: aK.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, yK.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, rK)]
        }), WK.map((KK => (0, yK.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: kw(KK),
          "aria-label": vK("secretSantaHud:santaArea"),
          children: (0, yK.jsx)(Vw.d, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, yK.jsx)(TK.b, {
              name: vw
            })
          })
        }, KK))), RK && (0, yK.jsxs)("div", {
          ref: aK.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, yK.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${RK.left}%`,
              top: `${RK.top}%`,
              width: `${RK.size}%`,
              height: `${RK.size}%`
            }
          }, RK.contract), (0, yK.jsx)(Vw.d, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${RK.badgeLeft}%`,
              top: `${RK.badgeTop}%`
            },
            children: (0, yK.jsx)(TK.b, {
              name: Uw
            })
          }, `badge-${RK.contract}`)]
        }), (0, yK.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, yK.jsx)("div", {
            ref: aK.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, yK.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, yK.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, yK.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, yK.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === sK && (0, yK.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, yK.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, yK.jsx)(TK.b, {
              name: "snowflake"
            })
          }), (0, yK.jsx)("span", {
            className: "SmallTextBold",
            children: vK("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function kw(KK) {
      const [wK, iK] = uK(KK);
      return {
        left: `${wK}%`,
        top: `${iK}%`
      }
    }

    function lw(KK) {
      return Math.min(91, Math.max(9, KK))
    }

    function nw(KK) {
      let {
        bells: wK
      } = KK;
      return (0, yK.jsx)("div", {
        className: VK()("SecretSantaFrost", `Bells-${wK}`),
        "aria-hidden": "true",
        children: (0, yK.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Bw(KK) {
      let {
        bells: wK
      } = KK;
      const {
        t: iK
      } = (0, UK.C)();
      return (0, yK.jsxs)("span", {
        className: VK()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${wK}`),
        children: [(0, yK.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, yK.jsx)(TK.b, {
            name: "bell"
          })
        }), " ", iK(2 === wK ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const Ki = [],
      wi = [Rw, zw, fw, Zw];

    function ii(KK) {
      var wK, iK;
      let {
        controller: pK
      } = KK;
      const aK = (0, sK.i)(OK, pK.getView());
      return (0, yK.jsxs)(yK.Fragment, {
        children: [aK.shown && (0, yK.jsx)(nw, {
          bells: aK.bells
        }), (0, yK.jsx)("div", {
          ref: pK.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, yK.jsx)(Qw, {
          controller: pK,
          naughtyEndsAt: aK.naughtyEndsAt
        }), aK.shown && (0, yK.jsxs)(yK.Fragment, {
          children: [(0, yK.jsx)(Qi, {
            controller: pK,
            status: aK.status,
            endsAt: aK.endsAt,
            bells: aK.bells,
            treeLitAt: aK.treeLitAt,
            rush: aK.rush,
            rushBannerAt: aK.rushBannerAt
          }), (0, yK.jsx)(ai, {
            controller: pK,
            market: aK.market,
            hint: aK.hint,
            pulse: aK.pulse,
            treeLightsOn: 0 !== aK.treeLitAt,
            rush: aK.rush,
            santaDistricts: null !== (wK = null === (iK = aK.status) || void 0 === iK ? void 0 : iK.santaStatusSantaDistricts) && void 0 !== wK ? wK : Ki
          }), (0, yK.jsx)(aw.g, {
            children: (0, yK.jsx)(Jw, {
              controller: pK,
              market: aK.market,
              hint: aK.hint,
              nextHintAt: aK.nextHintAt,
              pulse: aK.pulse,
              rush: aK.rush
            })
          })]
        })]
      })
    }

    function ai(KK) {
      let {
        controller: wK,
        market: iK,
        hint: pK,
        pulse: AK,
        treeLightsOn: XK,
        rush: rK,
        santaDistricts: QK
      } = KK;
      const {
        t: WK
      } = (0, UK.C)(), [vK, sK] = (0, aK.useState)(null);
      (0, EK.w)(vK, Ai);
      const jK = rK ? QK : Ki;
      return (0, yK.jsx)("div", {
        ref: sK,
        className: VK()("SecretSantaMapPanel", {
          WithLegendRoom: rK
        }),
        children: (0, yK.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, yK.jsx)(Ew, {
            controller: wK,
            market: iK,
            hint: pK,
            pulse: AK,
            treeLightsOn: XK,
            santaDistricts: jK
          }), rK && (0, yK.jsxs)(Vw.d, {
            level: 3,
            surface: "hud",
            className: VK()("SecretSantaMapLegend", {
              Empty: 0 === jK.length
            }),
            children: [(0, yK.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, yK.jsx)(TK.b, {
                name: vw
              })
            }), (0, yK.jsx)("span", {
              children: WK("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function Ai(KK) {
      const wK = () => {
        const wK = KK.getBoundingClientRect();
        let iK = 0;
        for (const KK of ri()) KK.left < wK.right && KK.right > wK.left && (iK = Math.max(iK, KK.bottom));
        const pK = (0, EK.n)(wK.left, wK.right, iK);
        Xi(KK, "--ss-map-top", iK + 6), Xi(KK, "--ss-map-bottom", null === pK ? null : (0, EK.i)(KK) - pK + 6)
      };
      wK();
      const iK = Vi(wK);
      return {
        layout: wK,
        clear: () => {
          iK(), KK.style.removeProperty("--ss-map-top"), KK.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function Xi(KK, wK, iK) {
      const pK = null === iK ? "" : `${Math.ceil(iK)}px`;
      KK.style.getPropertyValue(wK) !== pK && KK.style.setProperty(wK, pK)
    }

    function Vi(KK) {
      const wK = document.querySelector(`.${Aw.C}`),
        iK = new ResizeObserver(KK);
      for (const AK of [document.querySelector(Aw.B), wK]) AK && iK.observe(AK);
      const pK = new MutationObserver(KK),
        aK = null === wK || void 0 === wK ? void 0 : wK.querySelector(".TopRightElementsRight");
      return aK && pK.observe(aK, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        iK.disconnect(), pK.disconnect()
      }
    }

    function ri() {
      const KK = `.${Aw.C}`,
        wK = document.querySelectorAll(`${Aw.B}, ${KK} .TopRightIcon, ${KK} .CondensedSocialBarInner`);
      return Array.from(wK, (KK => KK.getBoundingClientRect())).filter((KK => KK.width > 0 && KK.height > 0))
    }
    const Qi = (0, aK.memo)((function(KK) {
      let {
        controller: wK,
        status: iK,
        endsAt: pK,
        bells: AK,
        treeLitAt: XK,
        rush: VK,
        rushBannerAt: rK
      } = KK;
      const {
        t: QK
      } = (0, UK.C)(), [WK, vK] = (0, aK.useState)(null);
      return function(KK) {
        (0, aK.useLayoutEffect)((() => {
          if (!KK) return;
          const wK = document.documentElement;
          let iK = 0,
            pK = window.innerWidth;
          const aK = () => {
              KK.style.removeProperty("top");
              const pK = ri(),
                aK = Array.from(KK.children).filter((KK => KK instanceof HTMLElement && !wi.some((wK => KK.classList.contains(wK))))),
                AK = KK.getBoundingClientRect(),
                XK = KK => {
                  const wK = AK.left + KK.offsetLeft,
                    iK = AK.top + KK.offsetTop;
                  return {
                    left: wK,
                    right: wK + KK.offsetWidth,
                    top: iK,
                    bottom: iK + KK.offsetHeight
                  }
                },
                VK = aK.map(XK);
              let rK = 0;
              for (let KK = 0; KK < pK.length; KK++) {
                let KK = rK;
                for (const wK of VK)
                  for (const iK of pK) {
                    wK.left < iK.right + Aw.v && wK.right > iK.left - Aw.v && wK.top + rK < iK.bottom + 4 && wK.bottom + rK > iK.top && (KK = Math.max(KK, Math.ceil(iK.bottom + 4 - wK.top)))
                  }
                if (KK === rK) break;
                rK = KK
              }
              rK > 0 && (KK.style.top = `${KK.getBoundingClientRect().top+rK}px`);
              const QK = KK.querySelector(`:scope > .${Zw}`),
                WK = Math.max(0, ...[...VK, ...QK ? [XK(QK)] : []].map((KK => KK.bottom - AK.top)));
              (0, Xw.s)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (iK = Math.max(iK, Math.ceil(KK.getBoundingClientRect().top + WK)), wK.style.setProperty("--ss-top-bar-bottom", `${iK}px`))
            },
            AK = () => {
              window.innerWidth !== pK && (pK = window.innerWidth, iK = 0), aK()
            };
          aK();
          const XK = new ResizeObserver(aK);
          XK.observe(KK);
          const VK = Vi(aK),
            rK = new MutationObserver((KK => {
              KK.some((KK => {
                const wK = KK.target instanceof Element ? KK.target : KK.target.parentElement;
                return !(null !== wK && void 0 !== wK && wK.closest(".SecretSantaClock"))
              })) && aK()
            }));
          rK.observe(KK, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const QK = new MutationObserver((KK => {
              KK.some((KK => KK.target instanceof Element && KK.target.classList.contains("Chat"))) && aK()
            })),
            WK = document.querySelector(".TopLeftElements");
          return WK && QK.observe(WK, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", AK), () => {
            XK.disconnect(), VK(), rK.disconnect(), QK.disconnect(), window.removeEventListener("resize", AK), wK.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [KK])
      }(WK), (0, yK.jsxs)("div", {
        ref: vK,
        className: "SecretSantaTop",
        children: [(0, yK.jsxs)(Vw.d, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, yK.jsx)(Wi, {
            endsAt: pK,
            rush: VK
          }), iK && (0, yK.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, yK.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, yK.jsx)(TK.b, {
                name: "star"
              }), " ", iK.santaStatusPoints]
            }, iK.santaStatusPoints), (0, yK.jsx)("span", {
              className: "SecretSantaRank",
              children: QK("secretSantaHud:rank", {
                rank: iK.santaStatusRank,
                players: iK.santaStatusPlayers
              })
            })]
          })]
        }), iK && (0, yK.jsx)(Ui, {
          status: iK,
          bells: AK,
          treeLitAt: XK
        }), (0, yK.jsx)(xw, {
          controller: wK
        }), (0, yK.jsx)(uw, {
          controller: wK
        }), (0, yK.jsx)(mw, {
          shownAt: rK
        }), (0, yK.jsx)(ew, {
          controller: wK
        })]
      })
    }));

    function Wi(KK) {
      let {
        endsAt: wK,
        rush: iK
      } = KK;
      const pK = (0, rw.j)(wK);
      return 0 === wK ? (0, yK.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, yK.jsxs)("span", {
        className: VK()("SecretSantaClock", {
          Rush: iK,
          Urgent: pK <= 30
        }),
        children: [(0, yK.jsx)(TK.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, yK.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, rw.e)(pK)
        }, iK ? pK : void 0)]
      })
    }
    const Ui = (0, aK.memo)((function(KK) {
      let {
        status: wK,
        bells: iK,
        treeLitAt: pK
      } = KK;
      const {
        t: aK
      } = (0, UK.C)(), AK = Math.min(2, Math.max(0, wK.santaStatusHunters)), XK = wK.santaStatusScarf, VK = (0, yK.jsx)(bw, {
        scarf: XK,
        hat: wK.santaStatusHat
      });
      let rK = (0, yK.jsx)("span", {
        children: Cw(aK("secretSantaHud:youWearLook", {
          look: gw
        }), VK)
      });
      if (wK.santaStatusKnown) {
        const KK = wK.santaStatusHatKnown ? Cw(aK("secretSantaHud:spottedLook", {
          look: gw
        }), VK) : Cw(aK("secretSantaHud:spottedScarf", {
          scarf: gw
        }), (0, yK.jsx)(Lw, {
          scarf: XK
        }));
        rK = (0, yK.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, yK.jsx)(TK.b, {
            name: "eye"
          }), " ", KK]
        })
      }
      let QK = null;
      return 0 !== pK ? QK = (0, yK.jsx)(Tw, {
        litAt: pK,
        hunters: AK
      }) : 0 !== iK ? QK = (0, yK.jsx)(Bw, {
        bells: iK
      }) : AK > 0 && (QK = (0, yK.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, yK.jsx)(TK.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", aK(1 === AK ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, yK.jsxs)(Vw.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [QK, rK]
      }, AK)
    }));
    var vi = iK(4738);
    const si = [226, 36, 52],
      ji = [246, 250, 255],
      ti = [168, 214, 255],
      Ri = [24, 24, 28],
      ci = [44, 44, 50],
      Pi = [112, 112, 122],
      ui = [255, 112, 36];

    function Yi(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [KK[0], KK[1], KK[2], iK],
        maxColor: [wK[0], wK[1], wK[2], iK]
      }, {
        timeFraction: 1,
        minColor: [KK[0], KK[1], KK[2], 0],
        maxColor: [wK[0], wK[1], wK[2], 0]
      }]
    }

    function qi(KK, wK, iK) {
      let [pK, aK, AK] = KK;
      return {
        pos1: [pK - wK, aK, AK - wK],
        pos2: [pK + wK, aK + iK, AK + wK]
      }
    }

    function gi(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const iK = .45 * wK;
      return [{
        texture: "square_particle",
        ...qi(KK, iK, 1.4 * wK),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * wK,
        maxSize: .34 * wK,
        manualEmitCount: Math.round(26 * wK),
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
        colorGradients: Yi(ci, Pi, .95),
        hideDist: 48,
        blendMode: vi.d.Standard
      }, {
        texture: "square_particle",
        ...qi(KK, .6 * iK, 1.2 * wK),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * wK),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Ri[0], Ri[1], Ri[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Ri[0], Ri[1], Ri[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: vi.d.Standard
      }, {
        texture: "glint",
        ...qi(KK, .7 * iK, 1.2 * wK),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * wK),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Yi(ui, si),
        hideDist: 48,
        blendMode: vi.d.Add
      }]
    }

    function Ii(KK, wK) {
      return {
        texture: "glint",
        ...qi(KK, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: wK,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Yi(ji, ti),
        hideDist: 16,
        blendMode: vi.d.Add
      }
    }
    var Li = iK(96);
    const Hi = "harp_pling",
      Ni = "cloth1",
      bi = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      Ci = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      Di = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Ji = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      Mi = "keysJingle",
      Oi = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      di = [.6, 1.35],
      fi = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function ei(KK, wK) {
      return 1 === wK ? KK : {
        ...KK,
        manualEmitCount: Math.max(1, Math.round(KK.manualEmitCount * wK))
      }
    }
    class oi {
      constructor(KK, wK) {
        this.api = KK, this.localPlayerId = wK, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Li.isMobile)() ? .6 : 1, KK.preloadSounds([Hi, Mi, Ni])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(KK) {
        const wK = this.hint;
        this.hint = KK, "none" !== KK.santaHintState && (wK && wK.santaHintContract === KK.santaHintContract ? null === wK.santaHintScarf && null !== KK.santaHintScarf ? this.play(Ci) : null === wK.santaHintHat && null !== KK.santaHintHat && this.play(Di) : this.play(bi))
      }
      receiveStatus(KK) {
        (KK.santaStatusKnown && !this.spotted || KK.santaStatusHatKnown && !this.hatSpotted) && this.play(Ji), this.spotted = KK.santaStatusKnown, this.hatSpotted = KK.santaStatusHatKnown;
        const wK = !0 === KK.santaStatusRush;
        if (wK !== this.rush) {
          if (this.rush = wK, wK) {
            const [KK, wK] = di;
            this.api.playSound(this.localPlayerId, Mi, KK, wK), this.play(fi)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Ni, .5, 1.2)
      }
      setBells(KK) {
        this.bells = KK;
        const wK = Oi[KK],
          [iK, pK] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((KK, aK) => {
          var AK;
          const [XK, VK] = null !== (AK = wK[aK]) && void 0 !== AK ? AK : [0, 1], rK = Math.min(1, XK * iK), QK = VK * pK;
          var WK;
          (0 === rK && KK.target > 0 && KK.sound && this.stopLater(KK), KK.target = rK, rK > 0 && QK !== KK.rate) && (KK.rate = QK, null === (WK = KK.sound) || void 0 === WK || WK.rate(QK))
        }))
      }
      receiveFx(KK) {
        let {
          santaFxKind: wK,
          santaFxAt: iK
        } = KK;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === wK) iK && this.burst(gi(iK));
          else if ("toTunnel" === wK) this.later(300, (() => {
          const [KK, wK, iK] = this.ahead();
          this.burst([Ii([KK, wK - 1, iK], 36)])
        }));
        else {
          const [KK, wK, iK] = this.ahead();
          this.burst(gi([KK, wK - .6, iK], .8))
        }
      }
      frame(KK) {
        const {
          cameraPosition: wK,
          cameraDirection: iK
        } = KK;
        this.camera[0] = wK[0], this.camera[1] = wK[1], this.camera[2] = wK[2], this.look[0] = iK[0], this.look[1] = iK[1], this.look[2] = iK[2];
        const pK = performance.now(),
          aK = Math.min(.1, (pK - (this.lastFrameAt || pK)) / 1e3);
        this.lastFrameAt = pK;
        for (const XK of this.layers) {
          if (0 === XK.volume && 0 === XK.target && !XK.sound) continue;
          XK.target > 0 && !XK.sound && (XK.sound = this.api.playSound(this.localPlayerId, Mi, 0, XK.rate, void 0, !0));
          const KK = (XK.target > XK.volume ? 3 : 1.2) * aK;
          var AK;
          if (XK.volume = XK.target > XK.volume ? Math.min(XK.target, XK.volume + KK) : Math.max(XK.target, XK.volume - KK), XK.volume <= 0 && 0 === XK.target) this.silence(XK);
          else null === (AK = XK.sound) || void 0 === AK || AK.setRelativeVolume(XK.volume)
        }
      }
      dispose() {
        for (const KK of this.timers) window.clearTimeout(KK);
        this.timers.clear();
        for (const KK of this.layers) KK.target = 0, this.silence(KK)
      }
      silence(KK) {
        var wK;
        null === (wK = KK.sound) || void 0 === wK || wK.stop(), KK.sound = null, KK.volume = 0
      }
      stopLater(KK) {
        const wK = KK.sound,
          iK = window.setTimeout((() => {
            this.timers.delete(iK), KK.sound === wK && 0 === KK.target && this.silence(KK)
          }), KK.volume / 1.2 * 1e3 + 150);
        this.timers.add(iK)
      }
      ahead() {
        const [KK, wK, iK] = this.camera, [pK, aK, AK] = this.look;
        return [KK + 1.8 * pK, wK + 1.8 * aK - .35, iK + 1.8 * AK]
      }
      later(KK, wK) {
        const iK = window.setTimeout((() => {
          this.timers.delete(iK), wK()
        }), KK);
        this.timers.add(iK)
      }
      play(KK) {
        for (const [wK, iK, pK] of KK) 0 === wK ? this.api.playSound(this.localPlayerId, Hi, iK, pK) : this.later(wK, (() => {
          this.api.playSound(this.localPlayerId, Hi, iK, pK)
        }))
      }
      burst(KK) {
        for (const wK of KK) this.api.playParticleEffect(ei(wK, this.particleShare))
      }
    }
    class Fi {
      constructor(KK) {
        this.api = KK, this.wait = null
      }
      BU(KK) {
        const wK = performance.now();
        this.wait = {
          min: KK.santaFlyoverMin,
          max: KK.santaFlyoverMax,
          start: KK.santaFlyoverStart,
          until: wK + KK.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: wK
        }
      }
      frame(KK) {
        const wK = this.wait;
        if (!wK) return;
        const iK = performance.now(),
          pK = iK - wK.lastFrameAt;
        wK.lastFrameAt = iK, iK > wK.until ? this.wait = null : null !== wK.loadedAt ? (wK.settledFrames = pK <= 60 ? wK.settledFrames + 1 : 0, wK.settledFrames >= 6 && iK - wK.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : KK && this.isLoaded(wK, KK) && (wK.loadedAt = iK)
      }
      isLoaded(KK, wK) {
        let {
          min: iK,
          max: pK,
          start: aK
        } = KK;
        if (wK[0] < iK[0] || wK[0] > pK[0] || wK[2] < iK[2] || wK[2] > pK[2]) return !1;
        const AK = BK.k.TU,
          XK = KK => KK.map((KK => Math.floor(KK / AK))),
          VK = [XK(wK), XK(aK)],
          [rK, QK] = [XK(iK), XK(pK)];
        for (let WK = rK[0]; WK <= QK[0]; WK++)
          for (let KK = rK[1]; KK <= QK[1]; KK++)
            for (let wK = rK[2]; wK <= QK[2]; wK++) {
              if (VK.some((iK => {
                  let [pK, aK, AK] = iK;
                  return (WK - pK) ** 2 + (KK - aK) ** 2 + (wK - AK) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(WK * AK, KK * AK, wK * AK)) return !1
            }
        return !0
      }
    }
    var Zi = iK(1616);
    class xi {
      constructor(KK) {
        this.api = KK, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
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
        var KK, wK, iK;
        const pK = (0, Zi.sb)().gameRender(),
          aK = null !== (KK = null === pK || void 0 === pK ? void 0 : pK.backing) && void 0 !== KK ? KK : null === pK || void 0 === pK ? void 0 : pK.canvas,
          AK = null !== (wK = null === aK || void 0 === aK ? void 0 : aK.width) && void 0 !== wK ? wK : 0,
          XK = null !== (iK = null === aK || void 0 === aK ? void 0 : aK.height) && void 0 !== iK ? iK : 0;
        if (AK <= 0 || XK <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const VK = window.innerWidth / window.innerHeight,
          rK = function(KK, wK) {
            const iK = Math.max(KK, wK);
            return iK < 1400 ? Math.pow(1400 / iK, .45) : 1
          }(AK, XK),
          QK = this.sent;
        if (QK && Math.abs(VK / QK.aspect - 1) < .02 && Math.abs(rK / QK.tagScale - 1) < .02) return;
        this.sent = {
          aspect: VK,
          tagScale: rK
        };
        const WK = {
          santaViewAspect: VK,
          santaTagScale: rK
        };
        this.api.sendMessageToServer("secretSantaView", WK)
      }
    }
    var yi = iK(66537),
      zi = iK(66543),
      Si = iK(4768);
    const mi = [{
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
      Ti = (0, aK.memo)((function() {
        const {
          t: KK
        } = (0, UK.C)();
        return (0, yK.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [mi.map((wK => {
            let {
              icon: iK,
              title: pK,
              line: aK,
              points: AK
            } = wK;
            return (0, yK.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, yK.jsx)(Vw.d, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, yK.jsx)(TK.b, {
                  name: iK
                })
              }), (0, yK.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, yK.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: KK(pK)
                }), (0, yK.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: KK(aK, {
                    points: AK
                  })
                })]
              })]
            }, pK)
          })), (0, yK.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, yK.jsx)(TK.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, yK.jsx)("span", {
              children: KK("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      Gi = "secretSantaIntroShown";
    class Ei {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = KK => {
          this.element = KK, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(KK) {
        this.armedUntil = performance.now() + KK + 3e3
      }
      close() {
        const KK = performance.now();
        this.closable(KK) && this.fadeOut(KK, 1)
      }
      frame(KK) {
        const wK = performance.now(),
          iK = this.snowAlpha(wK);
        if ("off" === this.stage) {
          if (!(iK >= 1 && (!KK || wK < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", wK)
        }
        const pK = Math.min(1, (wK - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (iK >= 1) return void this.draw(pK);
          if (!(wK < this.armedUntil)) return iK > 0 ? void this.draw(pK * iK) : (this.setStage("off", wK), void this.draw(0));
          this.armedUntil = 0, this.startIntro(wK, pK)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(wK)), this.snowCleared ||= iK <= 0, !(wK >= this.introUntil || this.snowCleared && iK > 0)) return void this.draw(pK);
          this.fadeOut(wK, this.drawn)
        }
        const aK = this.outFrom * (1 - (wK - this.stageAt) / 200);
        aK <= 0 && this.setStage("off", wK), this.draw(Math.max(0, aK))
      }
      closable(KK) {
        return "intro" === this.stage && KK - this.stageAt >= 1e3
      }
      setStage(KK, wK) {
        this.stage = KK, this.stageAt = wK, this.drawClosable(!1)
      }
      startIntro(KK, wK) {
        const iK = this.introCount();
        WK.f.setItem(Gi, iK + 1), this.introUntil = KK + (iK < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", KK), this.stageAt = KK - 300 * wK
      }
      fadeOut(KK, wK) {
        this.outFrom = Math.max(0, wK), this.setStage("out", KK)
      }
      introCount() {
        var KK;
        return null !== (KK = WK.f.getItem(Gi)) && void 0 !== KK ? KK : 0
      }
      snowAlpha(KK) {
        var wK, iK, pK, aK;
        (null === (wK = this.fade) || void 0 === wK || !wK.isConnected) && KK - this.fadeLookedAt >= 250 && (this.fadeLookedAt = KK, this.fade = document.querySelector(`[${Si.b}]`));
        const AK = null === (iK = this.fade) || void 0 === iK ? void 0 : iK.style;
        if (!AK || "none" === AK.display) return 0;
        const XK = null !== (pK = null === (aK = AK.backgroundColor.match(/\d+/g)) || void 0 === aK ? void 0 : aK.slice(0, 3).map(Number)) && void 0 !== pK ? pK : [];
        return 3 === XK.length && XK.every((KK => KK >= 200)) && Number(AK.opacity) || 0
      }
      draw(KK) {
        const wK = Math.round(100 * KK) / 100;
        this.element && wK !== this.drawn && (this.drawn = wK, this.element.style.opacity = String(wK), this.element.style.display = wK > 0 ? "flex" : "none")
      }
      drawClosable(KK) {
        this.element && KK !== this.drawnClosable && (this.drawnClosable = KK, this.element.classList.toggle("Closable", KK))
      }
    }
    const ki = (0, aK.memo)((function(KK) {
        let {
          controller: wK
        } = KK;
        const {
          t: iK
        } = (0, UK.C)(), {
          isTouchScreen: pK
        } = (0, rK.t)(["isTouchScreen"]), AK = (0, QK.A)();
        return (0, aK.useEffect)((() => {
          const KK = () => {
            wK.close()
          };
          return window.addEventListener("pointerdown", KK, !0), () => {
            window.removeEventListener("pointerdown", KK, !0)
          }
        }), [wK]), (0, yK.jsx)("div", {
          ref: wK.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, yK.jsxs)(Vw.d, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, yK.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, yK.jsx)(TK.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), iK("secretSantaHud:titleName")]
            }), (0, yK.jsx)(Ti, {}), !AK && (0, yK.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, yK.jsx)(TK.b, {
                name: pK ? "hand-back-point-up" : "computer-mouse"
              }), iK(pK ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      li = "SecretSantaMode";

    function ni(KK) {
      document.body.classList.toggle("SecretSantaPodium", KK)
    }
    const Bi = function(KK, wK, iK, pK) {
      let {
        localPlayerId: XK
      } = pK;
      const VK = new ZK((() => {
          var KK;
          null === (KK = vK) || void 0 === KK || KK.wrapStarted()
        })),
        rK = new Ei,
        QK = [0, 0, 0];
      let WK = null,
        UK = null,
        vK = null,
        sK = null,
        jK = null,
        tK = null,
        RK = null,
        cK = null;
      const PK = KK => {
          WK && null !== KK && KK !== XK && !cK && (cK = {
            target: KK,
            at: performance.now(),
            first: null
          })
        },
        uK = (KK, wK) => {
          cK = null, VK.pressGift(KK.at, wK)
        },
        YK = (KK, wK, iK) => {
          const pK = [0, 0, 0];
          iK && KK.readDrawnPosition(wK.target, pK) ? wK.first ? uK(wK, function(KK, wK, iK, pK) {
            const aK = iK[0] - KK[0],
              AK = iK[1] - KK[1],
              XK = iK[2] - KK[2],
              VK = Math.hypot(aK, AK, XK);
            return 0 === VK || pK <= 0 ? {
              distance: VK,
              awaySpeed: 0
            } : {
              distance: VK,
              awaySpeed: (aK * (iK[0] - wK[0]) + AK * (iK[1] - wK[1]) + XK * (iK[2] - wK[2])) / VK / pK
            }
          }(iK, wK.first.pos, pK, (performance.now() - wK.first.at) / 1e3)) : wK.first = {
            pos: pK,
            at: performance.now()
          } : uK(wK, null)
        };
      return {
        onCreate: KK => {
          WK = KK, document.body.classList.add(li), vK = new oi(KK, XK), sK = new yi.b(KK, zi.c), jK = new Fi(KK), tK = new xi(KK);
          const wK = new pw(KK, (wK => {
            const iK = {
              santaGiveTarget: wK
            };
            KK.sendMessageToServer("secretSantaGive", iK), PK(wK)
          }));
          RK = wK, UK = (0, AK.R)((0, aK.createElement)(aK.Fragment, null, (0, aK.createElement)(ii, {
            controller: VK
          }), (0, aK.createElement)(lK, {
            controller: VK,
            aim: wK
          }), (0, aK.createElement)(SK, {
            controller: VK
          }), (0, aK.createElement)(ki, {
            controller: rK
          })))
        },
        onClose: () => {
          var KK, wK, iK, pK, aK;
          document.body.classList.remove(li), ni(!1), null === (KK = UK) || void 0 === KK || KK(), UK = null, VK.dispose(), null === (wK = vK) || void 0 === wK || wK.dispose(), vK = null, null === (iK = sK) || void 0 === iK || iK.dispose(), sK = null, jK = null, null === (pK = tK) || void 0 === pK || pK.dispose(), tK = null, null === (aK = RK) || void 0 === aK || aK.dispose(), RK = null, WK = null
        },
        onPlayerAltAction: (KK, wK, iK, pK, aK, AK) => {
          PK(AK)
        },
        onPlayerAttackEntity: (KK, wK) => {
          PK(wK)
        },
        onAfterRender: (KK, wK) => {
          var iK, pK, aK, AK, UK;
          const tK = null !== (iK = WK) && void 0 !== iK && iK.readDrawnPosition(XK, QK) ? QK : null;
          cK && WK && YK(WK, cK, tK), null === (pK = RK) || void 0 === pK || pK.frame(wK, tK, VK.getView().naughtyEndsAt > performance.now()), VK.frame(wK.cameraHeading, tK), null === (aK = vK) || void 0 === aK || aK.frame(wK), null === (AK = sK) || void 0 === AK || AK.onAfterRender(wK.cameraPosition), null === (UK = jK) || void 0 === UK || UK.frame(tK), rK.frame(VK.getView().shown)
        },
        onReceivedMessageFromServer: (KK, wK) => {
          var iK;
          if ("secretSantaHint" === KK) VK.receiveHint(wK), null === (iK = vK) || void 0 === iK || iK.receiveHint(wK);
          else if ("secretSantaStatus" === KK) {
            var pK;
            VK.receiveStatus(wK), null === (pK = vK) || void 0 === pK || pK.receiveStatus(wK)
          } else if ("secretSantaWrap" === KK) {
            cK && uK(cK, null);
            const {
              santaWrapMs: KK,
              santaWrapDone: iK
            } = wK;
            VK.receiveWrap(KK, iK)
          } else if ("secretSantaMarket" === KK) {
            var aK;
            null === (aK = vK) || void 0 === aK || aK.reset(), VK.receiveMarket(wK)
          } else if ("secretSantaBells" === KK) {
            var AK;
            const {
              santaBellsLevel: KK
            } = wK;
            VK.receiveBells(KK), null === (AK = vK) || void 0 === AK || AK.setBells(KK)
          } else if ("secretSantaFx" === KK) {
            var XK;
            const KK = wK;
            "toTunnel" === KK.santaFxKind && VK.snowBlink(), null === (XK = vK) || void 0 === XK || XK.receiveFx(KK)
          } else if ("secretSantaTip" === KK) VK.tips.BU(wK.santaTipMoment);
          else if ("secretSantaFlyover" === KK) {
            var QK, UK;
            if (null === (QK = jK) || void 0 === QK || QK.BU(wK), rK.receiveFlyover(wK.santaFlyoverWaitMs), rK.isFirstMatches()) null === (UK = WK) || void 0 === UK || UK.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === KK) {
            const {
              santaPodiumShown: KK
            } = wK;
            var sK;
            if (ni(KK), !KK) null === (sK = tK) || void 0 === sK || sK.resend()
          }
        }
      }
    }
  },
  66687: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      c: () => aK
    });
    var pK = iK(146);
    const aK = (0, pK.qb)([0, 0, -1]),
      AK = [{
        name: "S",
        bearing: (0, pK.qb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, pK.qb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: aK
      }, {
        name: "W",
        bearing: (0, pK.qb)([1, 0, 0])
      }]
  },
  66692: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      c: () => AK,
      d: () => XK
    });
    var pK = iK(66687);

    function aK(KK, wK, iK) {
      return [100 * (iK.mapMaxX - KK) / (iK.mapMaxX - iK.mapMinX), 100 * (wK - iK.mapMinZ) / (iK.mapMaxZ - iK.mapMinZ)]
    }

    function AK(KK) {
      return pK.c - KK
    }

    function XK(KK) {
      let {
        left: wK,
        top: iK,
        rotation: pK
      } = KK;
      return `rotate(${pK}rad) translate(-${wK}%, -${iK}%)`
    }
  },
  66010: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK,
      f: () => VK,
      j: () => aK
    });
    const pK = 1 / .6;

    function aK(KK, wK, iK) {
      return {
        at: KK,
        colours: [wK, iK],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const AK = {
      kind: "smokePuff"
    };

    function XK(KK) {
      const [
        [wK, iK, pK],
        [aK, AK, XK]
      ] = KK.colours, [VK, rK] = "number" === typeof KK.alpha ? [KK.alpha, KK.alpha] : KK.alpha, QK = {
        minColor: [wK, iK, pK, VK],
        maxColor: [aK, AK, XK, rK]
      }, WK = [{
        timeFraction: 0,
        ...QK
      }];
      return KK.hold && WK.push({
        timeFraction: KK.hold,
        ...QK
      }), WK.push({
        timeFraction: 1,
        minColor: [wK, iK, pK, 0],
        maxColor: [aK, AK, XK, 0]
      }), WK
    }
    class VK {
      constructor(KK, wK, iK) {
        this.style = KK, this.capacity = wK, this.half = iK, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(KK, wK, iK) {
        var pK;
        let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (iK === this.lastFrame) return !1;
        if (this.lastFrame = iK, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const AK = null !== (pK = this.particles) && void 0 !== pK ? pK : this.make(KK, wK, iK);
        return AK && (AK.moveTo(wK, this.half), AK.emit(aK)), !0
      }
      make(KK, wK, iK) {
        if (iK - this.failedFrame < this.retryFrames && iK >= this.failedFrame) return null;
        const aK = KK.createParticles(function(KK, wK) {
          var iK, aK;
          return {
            texture: null !== (iK = KK.texture) && void 0 !== iK ? iK : KK.soft ? AK : "square_particle",
            capacity: wK,
            minLifeTime: KK.life[0] / pK,
            maxLifeTime: KK.life[1] / pK,
            minEmitPower: KK.power[0] * pK,
            maxEmitPower: KK.power[1] * pK,
            minSize: KK.size[0],
            maxSize: KK.size[1],
            emitRate: 0,
            gravity: [0, KK.lift * pK * pK, 0],
            dir1: [-KK.spread, 1, -KK.spread],
            dir2: [KK.spread, 1, KK.spread],
            colorGradients: KK.ramp ? (aK = KK.ramp, aK.map((KK => {
              let {
                at: wK,
                colours: [
                  [iK, pK, aK],
                  [AK, XK, VK]
                ],
                alpha: rK
              } = KK;
              return {
                timeFraction: wK,
                minColor: [iK, pK, aK, rK],
                maxColor: [AK, XK, VK, rK]
              }
            }))) : XK(KK),
            blendMode: KK.blendMode,
            shrinkFrom: KK.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: wK,
          half: this.half
        });
        return aK.isLive() ? (this.retryFrames = 0, this.particles = aK, aK) : (aK.dispose(), this.failedFrame = iK, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var KK;
        null === (KK = this.particles) || void 0 === KK || KK.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66537: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(96);
    class aK {
      constructor(KK, wK) {
        this.api = KK, this.style = wK, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, pK.isMobile)() ? wK.touch : wK.desktop;
        const {
          half: iK,
          low: aK,
          high: AK
        } = wK.box;
        this.boxHalfExtents = [iK, (AK - aK) / 2, iK]
      }
      onAfterRender(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const iK = performance.now(),
          pK = 0 === this.lastMs ? 0 : Math.min(iK - this.lastMs, 250) / 1e3;
        this.lastMs = iK;
        const {
          half: aK,
          low: AK,
          high: XK
        } = this.style.box, VK = Math.hypot(KK[0] - this.last[0], KK[1] - this.last[1], KK[2] - this.last[2]) > aK;
        if (this.last[0] = KK[0], this.last[1] = KK[1], this.last[2] = KK[2], VK && this.dispose(), (VK || iK >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = iK + 250, this.roofed = this.hasRoof(KK)), !this.api.particlesEnabled()) return void this.dispose();
        const rK = this.tier.perS * wK;
        if (this.roofed || rK <= 0) return void(this.budget = 0);
        const QK = this.at;
        let WK;
        QK[0] = KK[0], QK[1] = KK[1] + (AK + XK) / 2, QK[2] = KK[2], this.system ? (this.budget = Math.min(this.budget + rK * pK, rK / 4), WK = Math.floor(this.budget), this.budget -= WK) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: QK,
          half: this.boxHalfExtents
        }), WK = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), WK > 0 && (this.system.moveTo(QK, this.boxHalfExtents), this.system.emit(WK))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var KK;
        null === (KK = this.system) || void 0 === KK || KK.dispose(), this.system = null
      }
      hasRoof(KK) {
        let [wK, iK, pK] = KK;
        const aK = Math.floor(wK),
          AK = Math.floor(pK);
        let XK = 0;
        for (let VK = Math.floor(iK) + 1; VK <= Math.floor(iK) + this.style.box.high; VK++)
          if (XK = this.api.isSolidToPlayerBlockId(this.api.getBlockId(aK, VK, AK)) ? XK + 1 : 0, XK >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66543: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK,
      c: () => rK
    });
    var pK = iK(4738),
      aK = iK(66010);

    function AK(KK, wK, iK, pK) {
      let [aK, AK, XK] = KK;
      return [{
        timeFraction: 0,
        minColor: [aK, AK, XK, 0]
      }, {
        timeFraction: iK,
        minColor: [aK, AK, XK, wK]
      }, {
        timeFraction: pK,
        minColor: [aK, AK, XK, wK]
      }, {
        timeFraction: 1,
        minColor: [aK, AK, XK, 0]
      }]
    }
    const XK = [8, 12],
      VK = .3,
      rK = {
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
          minLifeTime: XK[0] / aK.e,
          maxLifeTime: XK[1] / aK.e,
          minEmitPower: 1.1 * aK.e * .8,
          maxEmitPower: 1.1 * aK.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [VK, -1, VK],
          colorGradients: AK([245, 250, 255], .9, .12, .85),
          blendMode: pK.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      QK = [.9, 1.2],
      WK = [.04, .1],
      UK = {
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
          minLifeTime: QK[0] / aK.e,
          maxLifeTime: QK[1] / aK.e,
          minEmitPower: 14 * aK.e * .9,
          maxEmitPower: 14 * aK.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [WK[0], -1, WK[0]],
          dir2: [WK[1], -1, WK[1]],
          colorGradients: AK([190, 210, 235], .6, .08, .9),
          blendMode: pK.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);