export const id = 108;
export const ids = [90, 108, 285, 290];
export const modules = {
  43648: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => rU,
      e: () => ZU,
      g: () => IU,
      j: () => fU,
      k: () => RU,
      n: () => PU
    });
    var EU = aU(76),
      cU = aU(89),
      XU = aU(3455),
      dU = aU(3523),
      HU = aU(13914),
      sU = aU(2760),
      hU = aU(5881),
      DU = aU(2387),
      vU = aU(28),
      AU = aU(467),
      nU = aU(1436),
      MU = aU(2010),
      KU = aU(13921),
      VU = (aU(43339), aU(2016)),
      bU = aU(1455);
    const CU = Object.entries(XU.e),
      rU = 3e4;

    function TU(UU) {
      const pU = dU.n.has(UU) && (0, dU.m)() ? " light" : "",
        aU = "profileEffect_candyCanes2026" === UU && (0, dU.g)() ? " from pictures" : "";
      return (0, hU.b)(`${UU}${pU}${aU}`)
    }

    function fU(UU) {
      return {
        index: UU,
        look: TU(CU[UU][0]),
        asTile: !1
      }
    }

    function WU() {
      return null === sU.gameBridge.untilState("players") ? sU.gameBridge.latest("players") : null
    }

    function qU(UU) {
      var pU, aU, EU;
      return null === UU.localId ? void 0 : null !== (pU = null === (aU = UU.byId[UU.localId]) || void 0 === aU || null === (EU = aU.cosmetics) || void 0 === EU ? void 0 : EU.profileEffect) && void 0 !== pU ? pU : void 0
    }

    function lU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WU();
      if ("all" === UU || sU.gameBridge.latest("connectedGame").replay) return CU.map((UU => {
        let [pU] = UU;
        return pU
      }));
      if (null === pU) return [];
      const aU = new Set;
      for (const XU of pU.ids) {
        var EU, cU;
        aU.add(null === (EU = pU.byId[XU]) || void 0 === EU || null === (cU = EU.cosmetics) || void 0 === cU ? void 0 : cU.profileEffect)
      }
      return CU.flatMap((UU => {
        let [pU] = UU;
        return aU.has(pU) ? [pU] : []
      }))
    }

    function RU(UU) {
      var pU;
      const aU = WU(),
        EU = lU(UU, aU).filter((UU => !(0, hU.n)(TU(UU)))),
        cU = null === aU ? void 0 : qU(aU),
        XU = null !== (pU = EU.find((UU => UU === cU))) && void 0 !== pU ? pU : EU[0];
      return void 0 === XU ? void 0 : CU.findIndex((UU => {
        let [pU] = UU;
        return pU === XU
      }))
    }

    function FU() {
      const UU = (0, nU.B)(vU.e.get("menuStack"));
      return UU === AU.t.CUSTOMISATION || UU === AU.t.COSMETIC_SHOP || UU === AU.t.SEASON_PASS
    }

    function PU() {
      for (const [UU, [pU]] of CU.entries()) {
        const aU = (0, hU.b)(pU),
          EU = (0, hU.n)(aU) || (0, hU.n)((0, hU.i)(pU)),
          cU = fU(UU);
        if (cU.look === aU ? !EU : !(0, hU.n)(cU.look)) return cU;
        if (!EU) return {
          index: UU,
          look: aU,
          asTile: !0
        }
      }
    }

    function IU() {
      const [UU, pU] = (0, EU.useState)(null), aU = (0, EU.useRef)((() => {})), cU = (0, HU.f)("chat effect", (UU => {
        const EU = "all" === (0, DU.k)("chatWarm") ? "all" : "present",
          cU = (0, HU.e)(Object.values(dU.c), rU, {
            lowPriority: !0
          });
        let XU = "drew",
          sU = null,
          vU = !1,
          AU = !1,
          nU = !1,
          MU = !1,
          VU = !1;
        const bU = () => {
            var UU;
            if (MU) return;
            MU = !0;
            const pU = VU ? XU : 0 === lU(EU).length ? "found no effect worn" : "drew in the join's waits";
            (0, KU.E)("chat effect", pU, performance.now() - (null !== (UU = sU) && void 0 !== UU ? UU : performance.now()))
          },
          TU = () => {
            nU = !1, bU()
          },
          WU = () => {
            const UU = RU(EU);
            if (void 0 !== UU) return {
              line: fU(UU),
              why: "worn"
            };
            const pU = FU() ? PU() : void 0;
            return void 0 === pU ? void 0 : {
              line: pU,
              why: "menu"
            }
          },
          qU = () => {
            void 0 !== WU() ? (nU = !0, UU.whenIdle((aU => {
              const EU = WU();
              if (void 0 === EU) return aU(), void TU();
              const {
                line: cU,
                why: XU
              } = EU;
              "menu" === XU && bU();
              const dU = CU[cU.index][0],
                HU = performance.now();
              pU(cU);
              const sU = (0, hU.q)(cU.look);
              UU.afterFrames((() => {
                pU(null), sU(), aU(), VU = !0, MU && (0, KU.e)(dU, performance.now() - HU, XU), qU()
              }))
            }))) : TU()
          };
        aU.current = () => {
          !AU || nU || UU.over() || UU.paused() || qU()
        }, UU.whenShown((() => {
          nU = !1, AU = !1, pU(null), sU ??= performance.now(), cU.then((pU => {
            UU.over() || UU.paused() || AU || (vU || (vU = !0, XU = "decoded" === pU ? "drew" : "drew, its pictures timed out", (0, KU.h)(EU, lU("present"))), AU = !0, aU.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, EU.useEffect)((() => sU.gameBridge.subscribe("players", (() => {
        aU.current()
      }))), []), (0, MU.c)("appManagerUpdated|menuStack", (() => {
        aU.current()
      })), cU && null !== UU ? (0, bU.jsx)(ZU, {
        ...UU
      }) : null
    }

    function ZU(UU) {
      let {
        index: pU,
        asTile: aU
      } = UU;
      const EU = CU[pU];
      if (void 0 === EU) return null;
      const [, XU] = EU;
      return (0, cU.createPortal)((0, bU.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, bU.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, bU.jsx)(XU, {
            className: aU ? void 0 : "ChatMessageBackground",
            simple: !0,
            row: !aU
          }), (0, bU.jsx)("div", {
            className: "TextFromServer",
            children: (0, bU.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), (0, VU.d)())
    }
  },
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
  43273: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => Zf
    });
    aU(43267);
    var EU = aU(2626),
      cU = aU(2038),
      XU = aU(76),
      dU = aU(1423),
      HU = aU.n(dU),
      sU = aU(43280),
      hU = aU(2010),
      DU = aU(2716),
      vU = aU(1455);

    function AU() {
      const UU = 2e3,
        [pU, aU] = (0, XU.useState)(null),
        [EU, cU] = (0, XU.useState)(null),
        dU = (0, XU.useRef)(null);
      (0, hU.c)("showBottomMessage", (pU => {
        let {
          message: aU,
          timeoutLength: EU = UU,
          type: XU,
          raised: HU
        } = pU;
        cU({
          message: aU,
          type: XU,
          raised: HU
        }), clearTimeout(dU.current), dU.current = setTimeout((() => {
          cU(null)
        }), EU)
      })), (0, hU.c)("hideBottomMessage", (UU => {
        cU((pU => (null === pU || void 0 === pU ? void 0 : pU.message) === UU ? null : pU))
      })), (0, hU.c)("showPermanentBottomMessage", (UU => {
        aU(UU)
      })), (0, XU.useEffect)((() => ((0, sU.e)((() => {
        aU(null)
      })), () => {
        clearTimeout(dU.current)
      })), []);
      const AU = EU || pU;
      return AU ? (0, vU.jsx)("div", {
        className: HU()("BottomScreenMessage", AU.type, {
          Raised: AU.raised
        }),
        children: (0, vU.jsx)(DU.c, {
          text: AU.message
        })
      }) : null
    }
    var nU = aU(31),
      MU = aU(2760),
      KU = aU(2071),
      VU = aU(5098);

    function bU() {
      const UU = (0, VU.k)();
      (0, XU.useEffect)((() => UU.whenShown(CU)), [UU])
    }

    function CU() {
      let UU;
      const pU = () => {
          clearTimeout(UU), UU = setTimeout((() => {
            MU.gameBridge.latest("connectedGame").replay || (nU.n.Ov("kickedForAfk"), MU.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, KU.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        aU = () => {
          clearTimeout(UU)
        };
      return window.addEventListener("focus", aU), window.addEventListener("blur", pU), () => {
        window.removeEventListener("blur", pU), window.removeEventListener("focus", aU), clearTimeout(UU)
      }
    }

    function rU(UU, pU, aU, EU) {
      (0, XU.useLayoutEffect)((() => {
        const EU = UU.current,
          cU = pU.current;
        if (!EU || !cU) return;
        let XU = -1,
          dU = -1;
        const HU = UU => (cU.style.setProperty("zoom", String(UU)), EU.getBoundingClientRect().height),
          sU = () => {
            const UU = document.documentElement.clientHeight * aU;
            let pU = 1;
            if (HU(1) > UU) {
              let aU = .5,
                EU = 1;
              for (let pU = 0; pU < 6; pU++) {
                const pU = (aU + EU) / 2;
                HU(pU) <= UU ? aU = pU : EU = pU
              }
              pU = aU
            }
            dU = HU(pU), XU = EU.getBoundingClientRect().width
          };
        sU();
        let hU = 0;
        const DU = () => {
            cancelAnimationFrame(hU), hU = requestAnimationFrame(sU)
          },
          vU = new ResizeObserver((() => {
            const {
              width: UU,
              height: pU
            } = EU.getBoundingClientRect();
            UU === XU && pU === dU || DU()
          }));
        return vU.observe(EU), window.addEventListener("resize", DU), () => {
          vU.disconnect(), window.removeEventListener("resize", DU), cancelAnimationFrame(hU), cU.style.removeProperty("zoom")
        }
      }), [UU, pU, aU, EU])
    }
    var TU = aU(43284),
      fU = aU(28),
      WU = aU(5093),
      qU = aU(43),
      lU = aU(1609);
    const RU = "SeenSurvivalTouchArm";

    function FU() {
      return (0, vU.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, vU.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const PU = (0, XU.memo)((function() {
      const {
        t: UU
      } = (0, lU.J)(), pU = (0, TU.l)(), [aU, EU] = (0, XU.useState)((() => !qU.g.getItem(RU))), cU = (0, XU.useRef)(0);
      if ((0, XU.useEffect)((() => {
          if (!aU || pU) return;
          qU.g.setItem(RU, !0);
          const UU = performance.now(),
            XU = setTimeout((() => {
              EU(!1)
            }), 9e3 - cU.current);
          return () => {
            clearTimeout(XU), cU.current += performance.now() - UU
          }
        }), [aU, pU]), !aU) return null;
      const dU = [
        ["Stick", UU("controls:touchCardMove")],
        ["Swipe", UU("controls:touchCardLook")],
        ["Hold", UU("controls:touchCardBreak")],
        ["Jump", UU("controls:touchCardJump")]
      ];
      return (0, vU.jsx)("div", {
        className: HU()("TouchControlsCard", {
          Covered: pU
        }),
        children: dU.map((UU => {
          let [pU, aU] = UU;
          return (0, vU.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, vU.jsxs)("div", {
              className: HU()("TouchCardPicture", pU),
              children: [(0, vU.jsx)("div", {
                className: "TouchCardMark"
              }), (0, vU.jsx)(FU, {})]
            }), (0, vU.jsx)("div", {
              children: aU
            })]
          }, pU)
        }))
      })
    }));
    var IU = aU(2485),
      ZU = aU(4916),
      xU = aU(1199);

    function zU() {
      var UU;
      const pU = null === (UU = document.querySelector(".JoystickZone")) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
      return pU && pU.width > 0 ? pU : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }

    function BU() {
      var UU;
      const pU = null === (UU = document.querySelector(".JoystickBase")) || void 0 === UU ? void 0 : UU.getBoundingClientRect(),
        aU = pU && pU.width > 0 ? pU : zU();
      return {
        left: aU.right + 4 * (0, IU.getRemInPx)(),
        top: aU.top + aU.height / 2
      }
    }
    const uU = (0, XU.memo)((function() {
        const {
          t: UU
        } = (0, lU.J)(), pU = (0, TU.l)();
        (0, xU.l)();
        const [aU, EU] = (0, XU.useState)((() => qU.g.getItem(RU) ? null : "move")), cU = (0, XU.useRef)({
          step: aU,
          covered: pU
        });
        cU.current = {
          step: aU,
          covered: pU
        };
        const dU = null !== aU;
        (0, XU.useEffect)((() => {
          if (dU) return (0, ZU.e)()
        }), [dU]), (0, XU.useEffect)((() => {
          if (!dU) return;
          const UU = new Map,
            pU = new Map,
            aU = aU => {
              if (cU.current.covered) return;
              const XU = zU();
              for (const hU of Array.from(aU.changedTouches)) {
                const aU = (dU = XU, HU = hU.clientX, sU = hU.clientY, HU >= dU.left && HU <= dU.right && sU >= dU.top && sU <= dU.bottom);
                pU.set(hU.identifier, {
                  x: hU.clientX,
                  onStick: aU
                }), "break" !== cU.current.step || aU || UU.set(hU.identifier, setTimeout((() => {
                  EU("done")
                }), 700))
              }
              var dU, HU, sU
            },
            XU = UU => {
              for (const aU of Array.from(UU.changedTouches)) {
                const UU = pU.get(aU.identifier);
                void 0 === UU || cU.current.covered || ("move" === cU.current.step && UU.onStick ? EU("look") : "look" === cU.current.step && !UU.onStick && Math.abs(aU.clientX - UU.x) > 30 && EU("break"))
              }
            },
            HU = aU => {
              for (const EU of Array.from(aU.changedTouches)) clearTimeout(UU.get(EU.identifier)), UU.delete(EU.identifier), pU.delete(EU.identifier)
            };
          return document.addEventListener("touchstart", aU, {
            passive: !0
          }), document.addEventListener("touchmove", XU, {
            passive: !0
          }), document.addEventListener("touchend", HU, {
            passive: !0
          }), document.addEventListener("touchcancel", HU, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", aU), document.removeEventListener("touchmove", XU), document.removeEventListener("touchend", HU), document.removeEventListener("touchcancel", HU);
            for (const pU of UU.values()) clearTimeout(pU)
          }
        }), [dU]), (0, XU.useEffect)((() => {
          dU && !pU && qU.g.setItem(RU, !0)
        }), [dU, pU]);
        const [, sU] = (0, XU.useState)(0);
        if ((0, XU.useEffect)((() => {
            if ("move" !== aU) return;
            const UU = setInterval((() => {
              sU((UU => UU + 1))
            }), 500);
            return () => {
              clearInterval(UU)
            }
          }), [aU]), (0, XU.useEffect)((() => {
            if ("done" !== aU) return;
            const UU = setTimeout((() => {
              EU(null)
            }), 2500);
            return () => {
              clearTimeout(UU)
            }
          }), [aU]), null === aU) return null;
        const hU = {
            move: UU("controls:touchCoachMove"),
            look: UU("controls:touchCoachLook"),
            break: UU("controls:touchCoachBreak"),
            done: UU("controls:touchCoachDone")
          } [aU],
          DU = "move" === aU ? BU() : null;
        return (0, vU.jsxs)("div", {
          className: HU()("TouchControlsCoach", `Step-${aU}`, {
            Covered: pU
          }),
          children: ["done" !== aU && (0, vU.jsxs)("div", {
            className: "TouchCoachTarget",
            style: DU ? {
              left: DU.left,
              top: DU.top
            } : void 0,
            children: ["move" !== aU && (0, vU.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, vU.jsx)(FU, {})]
          }), (0, vU.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== aU && (0, vU.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(aU) + 1, "/3"
              ]
            }), hU]
          })]
        })
      })),
      YU = (0, XU.memo)((function() {
        const UU = (0, WU.h)("survivalOnboarding"),
          {
            isTouchScreen: pU
          } = (0, fU.o)(["isTouchScreen"]);
        return UU ? (0, vU.jsxs)(vU.Fragment, {
          children: [pU && "coach" === UU.touch && (0, vU.jsx)(uU, {}), pU && "card" === UU.touch && (0, vU.jsx)(PU, {})]
        }) : null
      }));
    var NU = aU(2926);

    function LU(UU) {
      let {
        goals: pU
      } = UU;
      const {
        t: aU
      } = (0, lU.J)(), {
        steps: EU,
        current: cU
      } = pU, XU = EU.filter((UU => UU.done)).length, dU = EU[cU];
      return (0, vU.jsxs)("div", {
        className: HU()("StarterGoalsCard", {
          AllDone: void 0 === dU
        }),
        children: [(0, vU.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, vU.jsx)("span", {
            children: aU("classicGame:starterGoalsTitle")
          }), (0, vU.jsxs)("span", {
            children: [XU, "/", EU.length]
          })]
        }), dU && (0, vU.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, vU.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, vU.jsx)(NU.d, {
              itemName: dU.icon,
              amount: 0
            })
          }), (0, vU.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, vU.jsx)("div", {
              children: aU(dU.textKey)
            }), (0, vU.jsx)("div", {
              className: "StarterGoalsHint",
              children: aU(dU.hintKey)
            })]
          })]
        }, dU.textKey)]
      })
    }
    var GU = aU(5932),
      SU = aU(1932);
    const iU = (0, XU.memo)((function() {
      return (0, GU.e)(), (0, vU.jsx)(jU, {})
    }));
    class jU extends XU.Component {
      constructor(UU) {
        super(UU), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = nU.n.subscribe("TopRightHelper", (UU => {
          this.showQueue.push(UU), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        nU.n.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(UU, pU) {
        this.justShowed && (this.justShowed = !1, this.setState({
          currState: "slideIn"
        }), this.slideOutTimeout = setTimeout((() => {
          this.setState({
            currState: "slideOut"
          })
        }), 1e3 * ((this.currMessage.duration || 8) - 1)), this.hidingMessageTimeout = setTimeout((() => {
          this.showQueue.shift(), this.currMessage = null, this.setState({
            showQueue: this.showQueue,
            currState: null
          })
        }), 1e3 * (this.currMessage.duration || 8)))
      }
      render() {
        let UU, pU, aU, EU, cU, XU = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, UU = "slideIn") : "slideOut" === this.state.currState ? UU = "slideOut" : null === this.currMessage && (XU = !1), this.currMessage) {
          const XU = this.currMessage.color || "rgb(102, 102, 102)";
          pU = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === UU ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, aU = {
            backgroundColor: XU
          }, EU = {
            animation: "2s " + ("slideOut" === UU ? "CloseNotification" : "ExpandNotification")
          }, cU = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === UU ? "textDisappear" : "textAppear")
          }
        }
        return XU ? (0, vU.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...pU
          },
          children: [(0, vU.jsx)("div", {
            className: "LeftSide",
            style: aU,
            children: (0, vU.jsx)(SU.d, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, vU.jsx)("div", {
            className: "RightSide",
            style: EU,
            children: (0, vU.jsx)("div", {
              className: "HelperText",
              style: cU,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var eU = aU(4831),
      QU = aU(11168),
      tU = aU(3052),
      JU = aU(13960),
      yU = aU(7258),
      kU = aU(153),
      oU = aU(467),
      gU = aU(2931),
      mU = aU(2820);
    const wU = -2;
    var OU = aU(40345),
      Up = aU(1944);
    const pp = (UU, pU) => (null === UU || void 0 === UU ? void 0 : UU.idx) === pU ? UU.amount : null,
      ap = (UU, pU) => {
        let aU = UU,
          EU = !1;
        for (const cU of pU) null !== cU && (EU = !0, aU > 0 && (aU -= cU));
        return {
          displayedAmt: aU,
          shown: !EU || aU > 0
        }
      },
      Ep = (UU, pU, aU) => ap(pU, aU.map((pU => pp(pU, UU))));

    function cp(UU, pU) {
      const {
        enchantable: aU,
        salvageable: EU
      } = MU.gameBridge.latest("stationItems");
      return "Enchanting Table" === UU ? !0 === aU[pU] : "Salvaging Table" === UU && !0 === EU[pU]
    }
    const Xp = UU => {
      let {
        idx: pU
      } = UU;
      return (0, Up.z)() ? null : (0, vU.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: pU < 9 ? pU + 1 : 0
      })
    };

    function dp(UU) {
      let {
        idx: pU,
        draggedInfo: aU,
        specialItemInfo: EU,
        craftFlyHoldbackInfo: cU,
        ...XU
      } = UU;
      const dU = pU === wU ? EU : null;
      return (0, vU.jsx)(Hp, {
        idx: pU,
        draggedHeld: pp(aU, pU),
        specialHeld: pp(EU, pU),
        craftHeld: pp(cU, pU),
        specialName: null === dU || void 0 === dU ? void 0 : dU.name,
        specialAmount: null === dU || void 0 === dU ? void 0 : dU.amount,
        specialAttributes: null === dU || void 0 === dU ? void 0 : dU.attributes,
        ...XU
      })
    }
    const Hp = (0, XU.memo)((function(UU) {
      var pU, aU, EU;
      let {
        idx: cU,
        setHovered: XU,
        pointerDown: dU,
        pointerUp: sU,
        draggedHeld: hU,
        specialHeld: DU,
        craftHeld: AU,
        specialName: nU,
        specialAmount: MU,
        specialAttributes: KU,
        defaultIconB64: VU = null,
        variation: bU,
        isSelected: CU = !1,
        hotbarHighlighted: rU = !1,
        hoverDisabled: TU = !1,
        showNumber: fU = !1,
        showNewDot: WU = !1
      } = UU;
      const qU = (0, mU.j)("inventory", (UU => cU === wU ? null : (0, OU.i)(UU, cU)));
      let lU, RU, FU, PU;
      if (cU === wU) void 0 !== nU && (lU = nU, FU = MU, PU = KU);
      else if (qU) {
        var IU;
        lU = qU.name, RU = qU.icon, FU = null !== (IU = qU.amount) && void 0 !== IU ? IU : 0, PU = qU.attributes
      }
      const ZU = null === (pU = PU) || void 0 === pU || null === (aU = pU.customAttributes) || void 0 === aU ? void 0 : aU.enchantmentTier,
        xU = (0, gU.j)(PU),
        {
          displayedAmt: zU,
          shown: BU
        } = ap(FU, [hU, DU, AU]),
        uU = lU && BU,
        YU = void 0 !== bU && cp(bU, lU);
      return (0, vU.jsxs)("div", {
        className: HU()("InvenItem", {
          Highlighted: uU && YU,
          Selected: CU,
          HotbarHighlighted: rU,
          HoverDisabled: TU
        }),
        onPointerEnter: () => {
          null === XU || void 0 === XU || XU(!0)
        },
        onPointerLeave: () => {
          null === XU || void 0 === XU || XU(!1)
        },
        onPointerDown: dU,
        onPointerUp: sU,
        "data-inven-idx": cU,
        children: [uU && (0, vU.jsx)(NU.d, {
          itemName: null !== (EU = RU) && void 0 !== EU ? EU : lU,
          amount: zU,
          enchantmentTier: ZU,
          bar: xU
        }), uU && WU && (0, vU.jsx)("div", {
          className: "InvenItemNewDot"
        }), fU && (0, vU.jsx)(Xp, {
          idx: cU
        }), VU && !uU && (0, vU.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${VU})`
          }
        })]
      })
    }));
    var sp = aU(13760),
      hp = aU(43300);

    function Dp(UU) {
      var pU, aU, EU, cU;
      let {
        slotIdx: dU
      } = UU;
      const sU = (0, mU.j)("hotbar", (UU => {
          var pU;
          return null !== (pU = UU.items[dU]) && void 0 !== pU ? pU : null
        })),
        AU = (0, mU.j)("hotbar", (UU => UU.ammo)),
        nU = (0, WU.f)("maxAuraLevel"),
        MU = (0, yU.e)(),
        KU = (0, eU.e)(),
        VU = (0, XU.useMemo)((() => {
          if (sU) {
            var UU, pU, aU, EU;
            const HU = sU.displayName,
              hU = [],
              DU = Array.isArray(HU) ? HU : [HU],
              vU = {
                fontStyle: null !== (UU = sU.attributes.customAttributes) && void 0 !== UU && UU.author ? "italic" : "normal"
              };
            for (const UU of DU) UU.str ? hU.push(UU) : hU.push({
              str: UU,
              style: vU
            });
            if (null !== (pU = sU.attributes.customAttributes) && void 0 !== pU && pU.enchantments) {
              hU.push(" ");
              const UU = Object.entries(sU.attributes.customAttributes.enchantments).sort(((UU, pU) => pU[1] - UU[1])),
                pU = sU.attributes.customAttributes.enchantmentData;
              for (const [aU, EU] of UU) {
                var cU, XU;
                const UU = null !== (cU = null === pU || void 0 === pU || null === (XU = pU[aU]) || void 0 === XU ? void 0 : XU.icon) && void 0 !== cU ? cU : `${aU} Enchantment`;
                var dU;
                if (EU < 4)
                  for (let pU = 0; pU < EU; pU++) hU.push({
                    icon: UU,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else hU.push({
                  icon: UU,
                  style: {
                    fontSize: "1.5em"
                  }
                }), hU.push(null !== (dU = (0, kU.B)(EU)) && void 0 !== dU ? dU : EU.toString())
              }
            }
            return {
              displayName: hU,
              enchantmentTier: null !== (aU = null === (EU = sU.attributes.customAttributes) || void 0 === EU ? void 0 : EU.enchantmentTier) && void 0 !== aU ? aU : null
            }
          }
          return {
            displayName: null,
            enchantmentTier: null
          }
        }), [null === sU || void 0 === sU ? void 0 : sU.name, dU, null === sU || void 0 === sU ? void 0 : sU.instance, null === sU || void 0 === sU ? void 0 : sU.displayName]),
        {
          displayName: bU,
          enchantmentTier: CU
        } = VU,
        [rU, TU] = (0, XU.useState)(null);
      (0, XU.useEffect)((() => {
        var UU;
        if (void 0 !== (null === sU || void 0 === sU || null === (UU = sU.attributes.customAttributes) || void 0 === UU ? void 0 : UU.shotsLeft)) return;
        const pU = setTimeout((() => {
          TU(VU)
        }), 2e3);
        return () => {
          clearTimeout(pU)
        }
      }), [VU]);
      const fU = null === sU || void 0 === sU || null === (pU = sU.attributes.customAttributes) || void 0 === pU ? void 0 : pU.shotsLeft,
        qU = void 0 === fU ? null : (0, vU.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${fU}|${sU.requiresAmmo?`${AU}x${sU.clipSize}`:sU.clipSize}`
        }),
        lU = (0, sp.k)();
      (0, hU.c)(hp.d, KU);
      const RU = sU && null !== (aU = null === (EU = (0, hp.h)()) || void 0 === EU ? void 0 : EU(sU)) && void 0 !== aU ? aU : null;
      return (0, vU.jsx)(vU.Fragment, {
        children: VU === rU || !sU || lU.showing || MU ? null : (0, vU.jsxs)("div", {
          className: HU()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === nU,
            Enchanted: null !== CU
          }),
          style: {
            "--enchantmentColour": null !== (cU = kU.gb[CU]) && void 0 !== cU ? cU : kU.gb.None,
            "--duration": CU ? (0, kU.cb)(CU) + "s" : void 0
          },
          children: [RU, null === RU && CU && (0, vU.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, vU.jsx)(DU.c, {
              text: bU
            }), qU]
          }), null === RU && (0, vU.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, vU.jsx)(DU.c, {
              text: bU
            }), qU]
          })]
        })
      })
    }
    let vp = 0;

    function Ap() {
      return vp += 1, vp
    }

    function np(UU, pU) {
      let aU = 0;
      for (const EU of UU) "ingredient" !== EU.kind && EU.Pd === pU && (aU += EU.amount);
      return aU > 0 ? {
        idx: pU,
        amount: aU
      } : null
    }

    function Mp(UU) {
      var pU, aU;
      let {
        anim: EU,
        onComplete: cU
      } = UU;
      const dU = null !== (pU = EU.delayMs) && void 0 !== pU ? pU : 0,
        sU = null !== (aU = EU.durationMs) && void 0 !== aU ? aU : 350,
        [hU, DU] = (0, XU.useState)(EU.from),
        [AU, nU] = (0, XU.useState)(0 === dU),
        [MU, KU] = (0, XU.useState)(!1),
        VU = (0, XU.useRef)(!1);
      return (0, XU.useEffect)((() => {
        let UU, pU;
        const aU = () => {
            VU.current = !0, nU(!0), UU = requestAnimationFrame((() => {
              pU = requestAnimationFrame((() => {
                DU({
                  x: EU.to.x,
                  y: EU.to.y
                }), KU(!0)
              }))
            }))
          },
          XU = VU.current ? 0 : dU;
        let HU;
        XU > 0 ? HU = setTimeout(aU, XU) : aU();
        const hU = setTimeout((() => {
          cU(EU.id)
        }), XU + sU + 50);
        return () => {
          clearTimeout(HU), cancelAnimationFrame(UU), cancelAnimationFrame(pU), clearTimeout(hU)
        }
      }), [EU.id, EU.to.x, EU.to.y, cU, dU, sU]), (0, vU.jsx)("div", {
        className: HU()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === EU.kind,
          Waiting: !AU,
          Arrived: MU
        }),
        style: {
          left: hU.x,
          top: hU.y,
          "--fly-duration": `${sU}ms`
        },
        children: (0, vU.jsx)(NU.d, {
          itemName: EU.itemName,
          amount: EU.amount
        })
      })
    }
    var Kp = aU(1428),
      Vp = aU(1436),
      bp = aU(455),
      Cp = aU(8549),
      rp = aU(8543),
      Tp = aU(5271),
      fp = aU(7209),
      Wp = aU(8526),
      qp = aU(8491),
      lp = aU(8540);

    function Rp(UU, pU, aU) {
      (0, XU.useLayoutEffect)((() => {
        var pU;
        const EU = null === (pU = UU.current) || void 0 === pU ? void 0 : pU.closest(".BottomMiddleElements");
        if (!EU || aU) return;
        const cU = document.querySelector(lp.i),
          XU = document.querySelector(lp.b),
          dU = new ResizeObserver((() => {
            MU(!1)
          }));
        let HU = "";
        const sU = new MutationObserver((UU => {
            const pU = (0, lp.q)(UU[0].target);
            pU !== HU && (HU = pU, MU(!1))
          })),
          hU = new MutationObserver((() => {
            MU(!1)
          })),
          DU = () => {
            dU.disconnect(), sU.disconnect(), hU.disconnect();
            const UU = document.querySelector(lp.e);
            UU && hU.observe(UU, {
              childList: !0
            });
            const pU = document.querySelector(".JoystickZone"),
              aU = null === pU || void 0 === pU ? void 0 : pU.querySelector(".Joystick");
            aU && (HU = (0, lp.q)(aU), sU.observe(aU, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const cU of [pU, document.querySelector(".BottomRightElements"), EU, EU.querySelector(".HotBarGameItemsContainer"), ...(0, Wp.H)(EU), ...EU.querySelectorAll(Wp.j), ...document.querySelectorAll(lp.k), UU]) cU && dU.observe(cU)
          };
        let vU = null,
          AU = !1;
        const MU = UU => {
            AU ||= UU, vU ??= requestAnimationFrame((() => {
              vU = null, AU && (AU = !1, DU()), (0, qp.d)(document)
            }))
          },
          KU = new MutationObserver((() => {
            MU(!0)
          }));
        KU.observe(EU, {
          childList: !0
        });
        for (const UU of (0, Wp.L)(EU)) KU.observe(UU, {
          childList: !0,
          subtree: !0
        });
        KU.observe(cU, {
          childList: !0,
          subtree: !0
        }), KU.observe(XU, {
          childList: !0
        }), (0, qp.d)(document), DU();
        const VU = () => {
            MU(!0)
          },
          bU = [(0, nU.o)(Tp.c, VU), (0, nU.o)(fp.d, VU)],
          CU = new MutationObserver((() => {
            MU(!1)
          }));
        return UU.current && CU.observe(UU.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          CU.disconnect(), null !== vU && cancelAnimationFrame(vU), dU.disconnect(), sU.disconnect(), hU.disconnect(), KU.disconnect();
          for (const UU of bU) UU()
        }
      }), [UU, pU, aU])
    }
    var Fp = aU(8509),
      Pp = aU(1473),
      Ip = aU(4855);
    const Zp = "--touch-hotbar-moved-keys-reach";

    function xp(UU, pU, aU) {
      const EU = UU.filter((UU => UU.left < pU.right + Wp.d && UU.right > pU.left - Wp.d));
      if (0 === EU.length) return 0;
      const cU = Math.min(...EU.map((UU => UU.top)));
      return Math.max(0, Math.ceil(aU - cU))
    }

    function zp(UU) {
      var pU, aU, EU;
      const cU = UU.documentElement,
        XU = cU.classList,
        dU = null === (pU = UU.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === pU ? void 0 : pU.closest(".BottomMiddleElements"),
        HU = UU.querySelector(".EntireInventoryWrapper"),
        sU = null === HU || void 0 === HU ? void 0 : HU.querySelector(".Inventory");
      if (!XU.contains("TouchHotbar") || !XU.contains("TouchHotbarKeysAbove") || !Wp.m.some((UU => XU.contains(UU))) || null === dU || void 0 === dU || !dU.classList.contains("TouchInventoryOpen") || !HU || !sU || !1 !== (null === (aU = UU.defaultView) || void 0 === aU || null === (EU = aU.matchMedia) || void 0 === EU ? void 0 : EU.call(aU, Pp.d).matches)) return void cU.style.removeProperty(Zp);
      const hU = cU.style.getPropertyValue(Zp);
      cU.style.setProperty(Zp, "0px");
      const DU = sU.getBoundingClientRect();
      if (0 === DU.width) return void("" === hU ? cU.style.removeProperty(Zp) : cU.style.setProperty(Zp, hU));
      const vU = Array.from(dU.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        AU = vU.filter((UU => UU.hasAttribute("data-pressing"))).map((UU => {
          const pU = UU.style.transform;
          return UU.style.transform = "none", {
            key: UU,
            own: pU
          }
        })),
        nU = vU.map(Fp.d).filter((UU => null !== UU));
      for (const {
          key: MU,
          own: KU
        }
        of AU) MU.style.transform = KU;
      cU.style.setProperty(Zp, `${xp(nU,DU,HU.getBoundingClientRect().bottom)}px`)
    }

    function Bp(UU, pU) {
      (0, XU.useLayoutEffect)((() => {
        if (!pU || !UU.current) return;
        const aU = new ResizeObserver((() => {
          HU()
        }));
        let EU = null;
        const cU = () => {
          const UU = document.querySelector(".EntireInventoryWrapper .Inventory");
          return UU && UU !== EU && (EU = UU, aU.observe(UU)), null !== UU
        };
        let XU = null,
          dU = 0;
        const HU = () => {
          XU ??= requestAnimationFrame((() => {
            XU = null;
            const UU = cU();
            zp(document), !UU && ++dU < 60 && HU()
          }))
        };
        cU(), zp(document), HU(), aU.observe(UU.current);
        const sU = (0, Ip.k)(HU),
          hU = [(0, nU.o)(Tp.c, HU), (0, nU.o)(fp.d, HU)];
        return () => {
          aU.disconnect(), sU();
          for (const UU of hU) UU();
          null !== XU && cancelAnimationFrame(XU), document.documentElement.style.removeProperty(Zp)
        }
      }), [UU, pU])
    }
    var Yp = aU(1666),
      Np = aU(2358),
      Lp = aU(40385),
      Gp = aU(40364),
      Sp = aU(5128);
    const ip = new Set(["inventory", "ironChestPasskeyInput"]);

    function jp() {
      (0, Sp.m)();
      const UU = Kp.d.topDialog();
      null !== UU && ip.has(UU.menu) && Kp.d.closeDialog()
    }

    function ep(UU, pU) {
      return UU && "ironChestPasskeyInput" === pU
    }

    function Qp(UU, pU, aU) {
      return UU && !pU && !aU
    }
    var tp = aU(7397),
      Jp = aU(3074);
    const yp = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      kp = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });

    function op(UU) {
      return kp.flatMap((pU => {
        if ("draggedInfo" !== pU && "specialItemInfo" !== pU) return [UU[pU]];
        const aU = UU[pU];
        return [aU, ...yp.map((UU => null === aU || void 0 === aU ? void 0 : aU[UU]))]
      }))
    }
    let gp = null;

    function mp() {
      var UU, pU;
      return null !== (UU = null === (pU = gp) || void 0 === pU ? void 0 : pU.state) && void 0 !== UU ? UU : null
    }

    function wp(UU) {
      const pU = op(UU),
        aU = null === gp || (EU = gp.key, cU = pU, !EU.every(((UU, pU) => Object.is(UU, cU[pU]))));
      var EU, cU;
      gp = {
        state: UU,
        key: pU
      }, aU && nU.n.Ov("inventoryDraggedItemUpdated", UU)
    }

    function Op() {
      gp = null
    }
    const Ua = (0, XU.memo)((function() {
        const [UU, pU] = (0, XU.useState)(0), aU = (0, WU.h)("useFullInventory"), EU = (0, WU.f)("highlightedHotbarSlots"), {
          isTouchScreen: cU,
          deathScreenShown: dU
        } = (0, fU.o)(["isTouchScreen", "deathScreenShown"]), sU = (0, Kp.o)(), DU = null !== sU && "inventory" !== sU, AU = (0, Jp.e)(), nU = Qp(dU, AU, (0, tp.n)()), KU = (0, rp.h)(), VU = cU && "above" === KU;
        (0, Cp.c)(cU, KU, aU);
        const [bU, CU] = (0, QU.c)("changedHotbarUsingNumkeys", !0), rU = (0, mU.j)("hotbar", (UU => UU.selectedSlot)), TU = null !== rU && void 0 !== rU ? rU : UU, qU = (0, yU.k)(), lU = (0, eU.e)(), RU = (0, XU.useRef)(mp()), FU = (0, hU.e)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, hU.c)("inventoryDraggedItemUpdated", (UU => {
          RU.current = UU, lU()
        })), (0, XU.useEffect)((() => {
          const UU = mp();
          UU !== RU.current && (RU.current = UU, lU())
        }), [lU]), (0, mU.b)("hotbarScrolled", (UU => {
          null === rU && IU(UU)
        })), (0, mU.b)("hotbarSlotRequested", (UU => {
          PU(UU), CU(!1)
        })), (0, mU.b)("numberKeyPressed", (() => {
          CU(!1)
        })), (0, mU.b)("hotbarDropRequested", (UU => {
          if (qU) return;
          const pU = MU.gameBridge.latest("hotbar").items[TU];
          if (pU) {
            var aU;
            const EU = UU && null !== (aU = pU.amount) && void 0 !== aU ? aU : 1;
            MU.gameBridge.send("removeInventoryItem", {
              slot: TU,
              amount: EU,
              drop: !0
            })
          }
        }));
        const PU = UU => {
            MU.gameBridge.send("selectHotbarSlot", UU), pU(UU)
          },
          IU = UU => {
            qU || PU((TU + UU + bp.l) % bp.l)
          };
        let ZU, xU = null,
          zU = null,
          BU = UU => UU => {},
          uU = UU => pU => {
            qU || PU(UU)
          },
          YU = UU => UU => {},
          NU = [];
        if (AU) {
          var LU;
          const UU = RU.current;
          if (null === UU || void 0 === UU || !UU.setHovered) return (0, vU.jsx)("div", {
            className: HU()("HotBarContainer", {
              Touch: cU,
              KeysAbove: VU
            }),
            children: (0, vU.jsx)("div", {
              className: "HotBar"
            })
          });
          xU = UU.draggedInfo, zU = UU.specialItemInfo, BU = UU.setHovered, uU = UU.pointerDown, YU = UU.pointerUp, ZU = UU.variation, NU = null !== (LU = UU.craftFlyAnims) && void 0 !== LU ? LU : []
        }
        return (0, vU.jsxs)("div", {
          className: HU()("HotBarContainer", {
            Touch: cU,
            PopupOpen: cU && DU,
            KeysAbove: VU
          }),
          children: [(0, vU.jsxs)("div", {
            className: HU()("HotBar", {
              HoverDisabled: FU
            }),
            children: [cU && (0, vU.jsx)(pa, {
              useFullInventory: aU,
              inventoryOpen: AU,
              bagHidden: nU
            }), !cU && (0, vU.jsxs)(vU.Fragment, {
              children: [(0, vU.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, vU.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, vU.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((UU, pU) => (0, vU.jsx)(dp, {
                idx: pU,
                draggedInfo: xU,
                specialItemInfo: zU,
                craftFlyHoldbackInfo: np(NU, pU),
                setHovered: BU(pU),
                pointerDown: uU(pU),
                pointerUp: YU(pU),
                variation: ZU,
                isSelected: pU === TU,
                hotbarHighlighted: !0 === (null === EU || void 0 === EU ? void 0 : EU.includes(pU)),
                hoverDisabled: FU,
                showNumber: bU && !cU
              }, pU)))
            }), !cU && (0, vU.jsxs)(vU.Fragment, {
              children: [(0, vU.jsx)("div", {
                className: "HotBarFiller"
              }), (0, vU.jsxs)("div", {
                className: HU()("HotBarBagStack", {
                  NoBag: !aU
                }),
                children: [(0, vU.jsx)(aa, {
                  holdingItem: null !== xU
                }), (0, vU.jsx)("div", {
                  className: HU()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !aU || nU
                  }),
                  onPointerDown: Xa,
                  children: (0, vU.jsx)(da, {})
                })]
              })]
            })]
          }), (0, vU.jsx)(Dp, {
            slotIdx: TU
          })]
        })
      })),
      pa = (0, XU.memo)((function(UU) {
        let {
          useFullInventory: pU,
          inventoryOpen: aU,
          bagHidden: EU
        } = UU;
        const cU = (0, WU.f)("maxAuraLevel"),
          dU = (0, XU.useRef)(null),
          sU = (0, yU.h)(),
          hU = (0, JU.b)() && !sU;
        return (0, Cp.e)(dU, hU, aU), Rp(dU, hU, aU), Bp(dU, aU), (0, vU.jsxs)("div", {
          ref: dU,
          className: HU()("TouchInventoryKeys", {
            NoAuraBar: 0 === cU,
            InventoryOpen: aU
          }),
          children: [(0, vU.jsx)(aa, {
            touchKey: !0
          }), (0, vU.jsx)("div", {
            className: HU()("TouchInventoryKey BagKey", {
              Hidden: !pU,
              HiddenByDeathScreen: EU
            }),
            ...Yp.e,
            children: (0, vU.jsx)(da, {
              touchKey: !0
            })
          })]
        })
      })),
      aa = (0, XU.memo)((function(UU) {
        var pU, aU;
        let {
          touchKey: EU = !1,
          holdingItem: cU = !1
        } = UU;
        const XU = (0, JU.b)(),
          dU = (0, yU.h)(),
          sU = (0, Lp.e)(),
          hU = EU && null !== (pU = null === sU || void 0 === sU ? void 0 : sU.opens) && void 0 !== pU ? pU : null;
        return (0, vU.jsx)("div", {
          className: EU ? HU()("TouchInventoryKey ShopKey", {
            Hidden: !XU || dU,
            ShopKeyGlow: null !== hU
          }) : HU()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !XU
          }),
          ...EU ? Yp.e : {},
          children: (0, vU.jsx)(tU.b, {
            icon: (0, kU.gc)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            clickSound: cU ? "off" : "on",
            onClick: () => {
              cU || (null !== hU ? nU.n.Ov(Gp.h, hU) : XU && Kp.d.openPage(oU.t.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (aU = null === sU || void 0 === sU ? void 0 : sU.goldDot) && void 0 !== aU ? aU : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function Ea(UU) {
      let {
        player: pU
      } = UU;
      return pU.some((UU => null !== UU && kU.Sc.includes(UU.name)))
    }

    function ca(UU) {
      UU.creative || qU.g.getItem("LogInInventoryRedDotTutorialComplete") || (Ea(UU) ? (nU.n.Ov("RedDotOpenInventoryIcon", !0), nU.n.Ov("TouchTutorialOpenInventoryIcon", !0)) : (nU.n.Ov("RedDotOpenInventoryIcon", !1), nU.n.Ov("TouchTutorialOpenInventoryIcon", !1)))
    }

    function Xa() {
      (0, Np.o)(), Kp.d.toggleDialog("inventory")
    }
    const da = (0, XU.memo)((function(UU) {
      let {
        touchKey: pU = !1
      } = UU;
      return (0, XU.useEffect)((() => {
        (0, yU.b)() || ca(MU.gameBridge.latest("inventory"))
      }), []), (0, mU.b)("inventory", (UU => {
        (0, yU.b)() || ca(UU)
      })), (0, hU.c)("appManagerUpdated|menuStack", (UU => {
        "inventory" === (0, Vp.y)(UU) && !(0, yU.b)() && Ea(MU.gameBridge.latest("inventory")) && (qU.g.setItem("LogInInventoryRedDotTutorialComplete", !0), nU.n.Ov("RedDotOpenInventoryIcon", !1), nU.n.Ov("TouchTutorialOpenInventoryIcon", !1))
      })), pU ? (0, vU.jsx)(tU.b, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          Kp.d.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, vU.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: Xa,
        children: (0, vU.jsx)(tU.b, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: UU => {
            Xa(), UU.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var Ha = aU(6644),
      sa = aU(1961);
    const ha = (0, sa.k)((UU => UU.PadSneakChip));

    function Da(UU) {
      const [pU, aU, EU] = Aa(UU), cU = 0 === aU ? 0 : Math.min(.6, aU + .03), XU = EU > .5 ? -1 : 1, dU = va(EU + .09 * XU);
      return {
        panel: UU,
        slot: na(pU, cU, dU),
        slotSelected: na(pU, cU, va(dU + .2 * XU)),
        slotUnavailable: na(pU, cU, va(EU + -.1 * XU))
      }
    }

    function va(UU) {
      return Math.min(1, Math.max(0, UU))
    }

    function Aa(UU) {
      const pU = parseInt(UU.substring(1), 16),
        aU = (pU >> 16) / 255,
        EU = (pU >> 8 & 255) / 255,
        cU = (255 & pU) / 255,
        XU = Math.max(aU, EU, cU),
        dU = Math.min(aU, EU, cU),
        HU = (XU + dU) / 2,
        sU = XU - dU;
      if (0 === sU) return [0, 0, HU];
      let hU;
      return hU = XU === aU ? (EU - cU) / sU % 6 : XU === EU ? (cU - aU) / sU + 2 : (aU - EU) / sU + 4, [(60 * hU + 360) % 360, sU / (1 - Math.abs(2 * HU - 1)), HU]
    }

    function na(UU, pU, aU) {
      const EU = (1 - Math.abs(2 * aU - 1)) * pU,
        cU = EU * (1 - Math.abs(UU / 60 % 2 - 1)),
        XU = aU - EU / 2;
      let dU;
      return dU = UU < 60 ? [EU, cU, 0] : UU < 120 ? [cU, EU, 0] : UU < 180 ? [0, EU, cU] : UU < 240 ? [0, cU, EU] : UU < 300 ? [cU, 0, EU] : [EU, 0, cU], "#" + dU.map((UU => Ma(UU + XU))).join("")
    }

    function Ma(UU) {
      return Math.round(255 * UU).toString(16).padStart(2, "0")
    }

    function Ka() {
      const UU = (0, WU.h)("inventoryColourOverride");
      (0, XU.useEffect)((() => {
        if (!UU) return;
        const {
          panel: pU,
          slot: aU,
          slotSelected: EU,
          slotUnavailable: cU
        } = Da(UU), XU = document.documentElement.style;
        return XU.setProperty("--InventoryPanelColour", pU), XU.setProperty("--InventorySlotColour", aU), XU.setProperty("--InventorySlotSelectedColour", EU), XU.setProperty("--InventorySlotUnavailableColour", cU), () => {
          XU.removeProperty("--InventoryPanelColour"), XU.removeProperty("--InventorySlotColour"), XU.removeProperty("--InventorySlotSelectedColour"), XU.removeProperty("--InventorySlotUnavailableColour")
        }
      }), [UU])
    }
    var Va = aU(5105),
      ba = aU(40283),
      Ca = aU(40286);

    function ra(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
        aU = null,
        EU = -1 / 0,
        cU = null;
      const XU = () => {
        cU = null;
        const XU = (0, ba.m)((0, Ca.d)());
        XU !== aU && (aU = XU, EU = pU(), UU(XU))
      };
      XU();
      const dU = (0, Ca.i)((() => {
        null === cU && (cU = setTimeout(XU, Math.max(0, EU + 500 - pU())))
      }));
      return () => {
        dU(), null !== cU && (clearTimeout(cU), cU = null)
      }
    }
    var Ta = aU(43307),
      fa = aU.n(Ta),
      Wa = aU(7807),
      qa = aU(106),
      la = aU(823),
      Ra = aU(2231),
      Fa = aU(2372),
      Pa = aU(2737),
      Ia = aU(3059),
      Za = aU(1685),
      xa = aU(3921),
      za = aU(43313),
      Ba = aU(4841),
      ua = aU(2034);

    function Ya(UU, pU) {
      for (let aU = 0; aU < UU.length; aU++)
        if (UU[aU].identifier === pU) return UU[aU];
      return null
    }

    function Na(UU, pU) {
      return null !== Ya(UU, pU)
    }
    var La = aU(7729),
      Ga = aU(1675);
    const Sa = ["touchstart", "touchend", "touchcancel"];
    const ia = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = UU => {
          this.touchesDown = UU.touches.length, this.due && 0 === this.touchesDown && this.putBack()
        }
      }
      keyboardUp() {
        if (!this.saved) {
          this.saved = {
            x: window.scrollX,
            y: window.scrollY,
            viewportTop: window.visualViewport.offsetTop,
            viewportLeft: window.visualViewport.offsetLeft
          };
          for (const UU of Sa) window.addEventListener(UU, this.countTouches, {
            capture: !0,
            passive: !0
          })
        }
        this.due = !1, this.settled = !1
      }
      keyboardDown() {
        this.putBack()
      }
      keyboardSettled() {
        this.saved && (this.settled = !0, this.putBack())
      }
      putBack() {
        if (!this.saved) return;
        if (this.touchesDown > 0) return void(this.due = !0);
        this.due = !1;
        const {
          x: UU,
          y: pU,
          viewportTop: aU,
          viewportLeft: EU
        } = this.saved, cU = window.visualViewport;
        if (window.scrollX === UU && window.scrollY === pU && cU.offsetTop === aU && cU.offsetLeft === EU || window.scrollTo(UU, pU), this.settled) {
          this.saved = null, this.settled = !1;
          for (const UU of Sa) window.removeEventListener(UU, this.countTouches, {
            capture: !0
          })
        }
      }
    };

    function ja(UU, pU) {
      (0, XU.useLayoutEffect)((() => {
        if (!pU) return;
        La.b.hold(), ia.keyboardUp();
        const aU = UU.current.closest(".InGameHeaderAndChat"),
          EU = (0, Ga.b)((UU => {
            let {
              top: pU,
              height: EU
            } = UU;
            aU.style.setProperty("--keyboard-top", `${pU+EU}px`)
          }));
        return () => {
          EU(), aU.style.removeProperty("--keyboard-top"), La.b.release(), ia.keyboardDown()
        }
      }), [UU, pU])
    }
    La.b.onRelease((() => {
      ia.keyboardSettled()
    }));
    var ea = aU(13875),
      Qa = aU(13872);

    function ta() {
      const {
        t: UU
      } = (0, lU.J)(), [pU, aU] = (0, XU.useState)(!1), [EU, cU] = (0, XU.useState)(0), [dU, sU] = (0, XU.useState)(null), hU = (0, XU.useRef)(null), DU = (0, XU.useRef)(null), AU = (0, ea.r)(), nU = (0, ea.n)();
      (0, XU.useEffect)((() => {
        if (!pU) return;
        const UU = UU => {
          var pU;
          UU.target instanceof Node && null !== (pU = hU.current) && void 0 !== pU && pU.contains(UU.target) || aU(!1)
        };
        return document.addEventListener("pointerdown", UU, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", UU, {
            capture: !0
          })
        }
      }), [pU]), (0, XU.useEffect)((() => {
        const UU = EU - performance.now();
        if (!pU || UU <= 0) return;
        const aU = setTimeout((() => {
          cU(0)
        }), UU);
        return () => {
          clearTimeout(aU)
        }
      }), [pU, EU]), (0, XU.useLayoutEffect)((() => {
        var UU;
        const aU = DU.current,
          EU = hU.current;
        if (!pU || !aU || !EU) return void sU(null);
        const cU = () => {
          const UU = EU.getBoundingClientRect(),
            pU = window.innerWidth - 8 - UU.left;
          aU.style.maxWidth = `${pU>=256?pU:window.innerWidth-16}px`;
          const cU = Math.max(8, Math.min(UU.left, window.innerWidth - 8 - aU.offsetWidth));
          sU({
            above: UU.bottom + aU.offsetHeight + 8 > window.innerHeight && UU.top > window.innerHeight - UU.bottom,
            shiftPx: cU - UU.left
          })
        };
        cU();
        const XU = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(cU);
        null === XU || void 0 === XU || XU.observe(null !== (UU = EU.closest(".Chat")) && void 0 !== UU ? UU : EU);
        const dU = (0, xU.p)(cU);
        return () => {
          null === XU || void 0 === XU || XU.disconnect(), dU()
        }
      }), [pU]);
      const MU = EU > performance.now();
      return (0, vU.jsxs)("div", {
        ref: hU,
        className: "QuickChat",
        children: [(0, vU.jsx)("button", {
          type: "button",
          className: HU()("QuickChatIconWrapper SmallTextLight", {
            Open: pU
          }),
          "aria-label": UU("touchKeys:quickChat"),
          "aria-expanded": pU,
          ...(0, ua.f)((() => {
            aU(!pU), cU(Qa.i.nextClaimMs())
          }), "pointerup"),
          children: (0, vU.jsx)(SU.d, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), pU && (0, vU.jsx)("div", {
          ref: DU,
          className: HU()("QuickChatMenu", {
            Above: null === dU || void 0 === dU ? void 0 : dU.above
          }),
          style: {
            left: (null === dU || void 0 === dU ? void 0 : dU.shiftPx) || void 0
          },
          role: "menu",
          children: AU.map(((UU, pU) => (0, vU.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: HU()("QuickChatPhrase SmallTextLight", {
              Waiting: MU
            }),
            "data-replay-mask-text": void 0 !== nU[Qa.f[pU]] || void 0,
            "aria-disabled": MU,
            ...(0, ua.f)((() => {
              var pU;
              Qa.i.claim(performance.now()) ? (aU(!1), null === (pU = (0, Fa.c)()) || void 0 === pU || pU.sendLine(UU)) : cU(Qa.i.nextClaimMs())
            }), "pointerup"),
            children: (0, vU.jsx)("span", {
              className: "QuickChatPhraseText",
              children: UU
            })
          }, Qa.f[pU])))
        })]
      })
    }
    var Ja = aU(3971),
      ya = aU(3523),
      ka = aU(5086),
      oa = aU(40545),
      ga = aU(4833);
    const ma = "data-at-scroll-origin";
    class wa {
      constructor(UU, pU) {
        this.list = UU, this.held = pU, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.width = null, this.columnWidth = 0, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readPosition()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }, this.mV = UU => {
          let pU = !1;
          for (const {
              target: aU,
              contentRect: EU
            }
            of UU) aU === this.list ? (pU ||= 0 === this.width, this.width = EU.width) : (pU ||= EU.width < this.columnWidth && (this.atNewest || this.sliding), this.columnWidth = EU.width);
          pU && !this.held() && (this.stopSlide(), this.list.scrollTo({
            top: 0,
            behavior: "instant"
          }), this.readPosition())
        }, UU.toggleAttribute(ma, !0)
      }
      scroll() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(UU, !1)
      }
      dispose() {
        this.stopSlide()
      }
      stopSlide() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1
      }
      readPosition() {
        const {
          scrollTop: UU
        } = this.list;
        this.atNewest = UU > -1, this.list.toggleAttribute(ma, 0 === UU)
      }
      slide(UU, pU) {
        this.held() || (UU && this.readPosition(), this.sliding ? this.lineDuringSlide ||= !pU : this.atNewest || (this.sliding = !0, this.slidingOn = pU, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(UU) {
        this.stopSlide(), this.slidingOn && !this.lineDuringSlide || this.slide(UU, !0)
      }
    }
    var Oa = aU(40535);
    const UE = aU(43346),
      pE = ["enter", "t", "/"];

    function aE(UU) {
      if ((0, IU.isTypingInInput)()) return !0;
      const pU = document.activeElement;
      return (pU instanceof HTMLButtonElement || "button" === (null === pU || void 0 === pU ? void 0 : pU.getAttribute("role"))) && ["Enter", " "].includes(UU.key)
    }

    function EE() {
      var UU, pU;
      (0, Ia.d)();
      const aU = null !== (UU = null === (pU = (0, sa.g)()) || void 0 === pU ? void 0 : pU.getBoundButton("keyboardChannel")) && void 0 !== UU ? UU : null;
      return aU ? (0, vU.jsx)(Pa.e, {
        className: "ChatInputChannelGlyph",
        glyph: aU
      }) : null
    }

    function cE() {
      const {
        t: UU
      } = (0, lU.J)(), {
        isTouchScreen: pU,
        isChatFoldedByPostMatch: aU,
        isUiHiddenByPostMatch: EU,
        isUiHiddenByCamera: cU
      } = (0, fU.o)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), dU = (0, Oa.d)("experimentalNewHud"), sU = dU && pU && !EU && !aU, AU = (0, Jp.e)(), nU = pU && AU, KU = (0, Up.z)(), [bU, CU] = (0, XU.useState)(!1), rU = (0, XU.useRef)(bU), TU = (0, XU.useRef)(bU), WU = UU => {
        TU.current = UU, CU(UU)
      }, qU = (0, XU.useRef)(null), RU = (0, ga.b)(qU), {
        messages: FU,
        reportedPlayers: PU,
        channel: IU
      } = (0, xa.k)(), ZU = (0, XU.useRef)(0), xU = (0, XU.useRef)(""), zU = (0, XU.useRef)(null);
      var BU;
      BU = zU, (0, XU.useEffect)((() => {
        if (!(0, qa.isIOS)()) return;
        const UU = BU.current;
        let pU = null;
        const aU = aU => {
            const EU = aU.changedTouches[0];
            pU = "none" === getComputedStyle(UU).pointerEvents ? {
              id: EU.identifier,
              y: EU.clientY
            } : null
          },
          EU = aU => {
            const EU = pU,
              cU = EU && Ya(aU.changedTouches, EU.id);
            cU && (aU.preventDefault(), UU.scrollBy({
              top: EU.y - cU.clientY,
              behavior: "instant"
            }), EU.y = cU.clientY)
          };
        return UU.addEventListener("touchstart", aU, {
          passive: !0
        }), UU.addEventListener("touchmove", EU, {
          passive: !1
        }), () => {
          UU.removeEventListener("touchstart", aU), UU.removeEventListener("touchmove", EU)
        }
      }), [BU]);
      const [uU, YU] = (0, XU.useState)(!1), [NU, LU] = (0, XU.useState)(!1), GU = (0, XU.useRef)(uU), iU = (0, XU.useRef)(null), jU = (0, XU.useRef)(!1), eU = (0, XU.useRef)(null), QU = (0, XU.useRef)(null), tU = (0, XU.useRef)(null), JU = (0, XU.useRef)(null), yU = (0, XU.useRef)(OU);
      yU.current = OU;
      const oU = (0, VU.k)();

      function gU() {
        WU(!0), JU.current.style.display = "flex", (0, qa.isIOS)() && tU.current.focus()
      }

      function mU() {
        rU.current = !1, WU(!1), tU.current.blur()
      }

      function wU(UU) {
        GU.current = UU, YU(UU)
      }

      function OU() {
        const UU = tU.current.value;
        tU.current.value = "", pp(UU)
      }

      function pp(UU) {
        (0, xa.i)(UU), (0, Ja.i)(), ZU.current = 0, wU(!1)
      }

      function ap(UU, pU) {
        0 === ZU.current && (xU.current = tU.current.value);
        const aU = (0, xa.h)(ZU.current + UU, pU);
        ZU.current = aU.stepsBack, tU.current.value = 0 === aU.stepsBack ? xU.current : aU.text, setTimeout((() => {
          tU.current && tU.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function Ep() {
        var UU;
        let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (UU = eU.current) || void 0 === UU || UU.scroll(pU)
      }
      return (0, Wa.e)(!0, bU, "ChatComponent", !0), (0, oa.b)("ChatOpen", bU), (0, XU.useEffect)((() => ((0, Ja.s)(bU), () => {
        (0, Ja.s)(!1)
      })), [bU]), (0, ya.r)(), (0, hU.c)("appManagerUpdated|menuStack", (() => {
        (0, Ra.u)() && WU(!1)
      })), (0, XU.useEffect)((() => {
        tU.current.addEventListener("blur", (UU => {
          if (null === tU.current) return;
          Array.from(document.querySelectorAll(":hover")).some((UU => UU.classList.contains("ChatInputChannel") || UU.classList.contains("ChatMsgSelectWrapper"))) || ((0, qa.isMobile)() && rU.current && "" !== tU.current.value && yU.current(), WU(!1))
        }));
        const UU = UU => {
          qU.current.contains(UU.target) || (0, Fa.h)(UU.target) || WU(!1)
        };
        document.addEventListener("touchstart", UU, {
          capture: !0
        });
        const pU = UU => {
          (0, Ba.n)(UU.target) && (rU.current = !1, WU(!1))
        };
        document.addEventListener("mousedown", pU, {
          capture: !0
        });
        const aU = () => {
            clearTimeout(iU.current), wU(!0)
          },
          EU = () => {
            clearTimeout(iU.current), iU.current = setTimeout((() => {
              wU(!1), Ep()
            }), 4e3)
          },
          cU = UU => {
            UU.preventDefault()
          },
          XU = () => {
            (0, qa.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", cU, {
              capture: !0,
              passive: !1
            }) : document.removeEventListener("wheel", cU, {
              capture: !0
            })), document.pointerLockElement ? (TU.current && WU(!1), LU(!0), jU.current = !1, GU.current && wU(!1), Ep()) : LU(!1)
          },
          dU = new wa(zU.current, (() => GU.current));
        eU.current = dU, zU.current.addEventListener("scroll", dU.onScroll, {
          passive: !0
        }), zU.current.addEventListener("scrollend", dU.onScrollEnd, {
          passive: !0
        }), zU.current.addEventListener("pointermove", (UU => {
          "touch" === UU.pointerType || jU.current || document.pointerLockElement || (jU.current = !0, clearTimeout(iU.current))
        })), zU.current.addEventListener("pointerleave", (UU => {
          "touch" !== UU.pointerType && (jU.current = !1, GU.current && EU())
        })), zU.current.addEventListener("pointerdown", (UU => {
          "touch" === UU.pointerType || document.pointerLockElement || (jU.current = !0, aU())
        })), zU.current.addEventListener("wheel", (UU => {
          document.pointerLockElement || UU.deltaY >= 0 && Math.abs(zU.current.scrollTop) < 1 || (aU(), jU.current || (iU.current = setTimeout((() => {
            wU(!1)
          }), 4e3)))
        }), {
          passive: !0
        }), zU.current.addEventListener("touchstart", aU), zU.current.addEventListener("touchend", EU), zU.current.addEventListener("touchcancel", EU), document.addEventListener("pointerlockchange", XU);
        const HU = UU => {
          if (oU.shown && (rU.current || !aE(UU)) && !(0, ka.j)(Kp.d.stack()) && !MU.gameBridge.latest("connectedGame").replay)
            if (rU.current || !(0, Ra.u)()) {
              if (rU.current) {
                if ((0, Za.f)(UU)) return void UU.stopPropagation();
                if ("ArrowUp" === UU.code || "ArrowDown" === UU.code) return ap("ArrowUp" === UU.code ? 1 : -1, !1), void UU.stopPropagation();
                if ("Tab" === UU.code) return xa.b.selectNextChannel(), UU.stopPropagation(), void UU.preventDefault();
                if (UU.ctrlKey && XE.includes(UE[UU.keyCode])) return UU.preventDefault(), void UU.stopPropagation()
              }
              if ([...pE, "esc"].includes(fa()(UU)))
                if ("esc" !== fa()(UU)) {
                  if (!rU.current || "/" !== fa()(UU)) {
                    if ("t" === fa()(UU)) {
                      if (rU.current) return void UU.stopPropagation();
                      UU.preventDefault()
                    }
                    rU.current && "" !== tU.current.value && yU.current(), UU.repeat || (rU.current || "/" === fa()(UU) && (tU.current.value = "/", UU.preventDefault()), WU(!rU.current))
                  }
                } else rU.current && (WU(!1), UU.stopPropagation());
              else rU.current && UU.stopPropagation()
            } else pE.includes(fa()(UU)) && !(0, Ra.H)() && (UU.preventDefault(), UU.stopPropagation(), (0, Ra.h)(UU))
        };
        document.addEventListener("keydown", HU, {
          capture: !0
        });
        const sU = zU.current;
        let hU = !1;
        const DU = new ResizeObserver((() => {
            hU && (hU = !1, Ep(!0))
          })),
          vU = () => {
            hU = !0, DU.unobserve(sU), DU.observe(sU)
          };
        QU.current = vU;
        const AU = new ResizeObserver(dU.mV);
        AU.observe(sU), AU.observe(qU.current.parentElement);
        const nU = new MutationObserver(vU);
        return nU.observe(sU, {
          childList: !0,
          subtree: !0
        }), () => {
          document.removeEventListener("keydown", HU, {
            capture: !0
          }), document.removeEventListener("touchstart", UU, {
            capture: !0
          }), document.removeEventListener("mousedown", pU, {
            capture: !0
          }), document.removeEventListener("pointerlockchange", XU), document.removeEventListener("wheel", cU, {
            capture: !0
          }), QU.current = null, dU.dispose(), eU.current = null, nU.disconnect(), DU.disconnect(), AU.disconnect(), clearTimeout(iU.current)
        }
      }), []), (0, Fa.l)(tU, {
        open: () => {
          WU(!0)
        },
        close: () => {
          mU()
        },
        submit: () => {
          "" !== tU.current.value && OU(), mU()
        },
        stepHistory: () => {
          ap(1, !0)
        },
        sendLine: UU => {
          pp(UU), mU()
        },
        selectNextChannel: () => {
          xa.b.selectNextChannel()
        }
      }), (0, XU.useEffect)((() => ((0, Ja.t)(gU), () => {
        (0, Ja.t)(null)
      })), []), (0, XU.useEffect)((() => {
        var UU;
        (rU.current = bU, tU.current) && (bU ? (ZU.current = 0, tU.current.focus()) : (tU.current.blur(), null === (UU = QU.current) || void 0 === UU || UU.call(QU)))
      }), [bU]), ja(qU, bU && pU), (0, vU.jsx)(vU.Fragment, {
        children: (0, vU.jsxs)("div", {
          ref: qU,
          className: HU()("Chat", {
            Chatting: bU,
            OverTouchInventory: nU && !bU,
            ClosedOverPostMatch: EU && !bU,
            MinTouchText: dU && pU
          }),
          "data-camera-keeper": bU && (cU || RU) ? "" : void 0,
          children: [(0, vU.jsx)("div", {
            ref: zU,
            className: HU()("ChatMessages", {
              HideScrollbar: !uU && !bU,
              NoScrolling: !(0, qa.isMobile)() && NU,
              LinesLimited: dU && pU && !bU
            }),
            children: (0, vU.jsx)(za.d, {
              messages: FU,
              reportedPlayers: PU,
              linesLimited: dU && pU
            })
          }), (pU || aU) && !sU && !bU && !nU && (0, vU.jsxs)("div", {
            className: "ChatIcons",
            children: [(0, vU.jsx)("button", {
              type: "button",
              className: "ChatIconWrapper SmallTextLight",
              "aria-label": UU("general:chat"),
              ...(0, ua.f)(gU, "pointerup"),
              children: (0, vU.jsx)(SU.d, {
                name: "comment-dots",
                className: "ChatIcon"
              })
            }), pU && !dU && (0, vU.jsx)(ta, {})]
          }), (0, vU.jsxs)("div", {
            ref: JU,
            className: "ChatInputWrapper",
            style: {
              display: "" + (bU ? "flex" : "none")
            },
            children: [IU && (0, vU.jsx)("button", {
              type: "button",
              className: "ChatInputChannel",
              style: {
                backgroundColor: IU.elementBgColor
              },
              onClick: UU => {
                xa.b.selectNextChannel(), tU.current.focus()
              },
              children: (0, vU.jsx)("span", {
                className: "SmallTextBold",
                children: (0, vU.jsx)(DU.c, {
                  text: IU.elementContent
                })
              })
            }), IU && KU && (0, vU.jsx)(EE, {}), (0, vU.jsx)("input", {
              className: "ChatInput",
              maxLength: kU.Vc,
              ref: tU,
              spellCheck: "false",
              autoComplete: "off",
              autoCorrect: "off",
              "aria-label": UU("general:chat"),
              placeholder: IU ? `${IU.channelName} Chat${"touchOnly"===(0,la.c)()||KU?"":" [Tab]"}` : ""
            })]
          })]
        })
      })
    }
    const XE = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var dE = aU(5061),
      HE = aU(5065),
      sE = aU(43353),
      hE = aU(8477);
    const DE = "AtFloatingSpot",
      vE = "--floating-stick-size";

    function AE(UU, pU, aU) {
      (0, XU.useLayoutEffect)((() => {
        const EU = UU.current;
        if (EU.classList.toggle(DE, "floating" === pU && "" === EU.style.display), "floating" !== pU) return;
        const cU = document.documentElement.style;
        return cU.setProperty(vE, 2 * aU + "px"), () => {
          cU.removeProperty(vE)
        }
      }), [UU, pU, aU])
    }

    function nE(UU, pU, aU, EU) {
      UU.style.display = "";
      const cU = UU.offsetWidth,
        XU = UU.offsetHeight,
        dU = Math.min(Math.max((pU.left + pU.right) / 2 - cU / 2, 8), window.innerWidth - 8 - cU);
      let HU = pU.top - aU - XU;
      const sU = [...EU].sort(((UU, pU) => pU.top - UU.top));
      for (const hU of sU) dU < hU.right && dU + cU > hU.left && HU < hU.bottom && HU + XU > hU.top && (HU = hU.top - 8 - XU);
      return HU < 8 ? (UU.style.display = "none", null) : (UU.style.transform = `translate(${dU-pU.left}px, ${HU-pU.top}px)`, {
        left: dU,
        top: HU,
        right: dU + cU,
        bottom: HU + XU
      })
    }

    function ME(UU) {
      const pU = [];
      for (const aU of document.querySelectorAll(UU)) {
        const UU = aU.getBoundingClientRect();
        UU.width > 0 && "visible" === getComputedStyle(aU).visibility && pU.push(UU)
      }
      return pU
    }

    function KE(UU, pU) {
      return UU.clientX >= pU.left - 8 && UU.clientX <= pU.right + 8 && UU.clientY >= pU.top - 8 && UU.clientY <= pU.bottom + 8
    }
    var VE = aU(14002);
    const bE = 1e3;
    class CE {
      constructor(UU) {
        this.deps = UU, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(UU) {
        UU && "armed" === this.phase ? this.setPhase("ready") : UU || "ready" !== this.phase || this.setPhase("armed")
      }
      lift() {
        return "ready" !== this.phase ? (this.cancel(), !1) : (this.setPhase("locked"), !0)
      }
      cancel() {
        "idle" !== this.phase && this.setPhase("idle")
      }
      suspend() {
        this.suspendArming(), this.cancel()
      }
      suspendArming() {
        this.suspended = !0, "locked" !== this.phase && this.cancel()
      }
      startTouch() {
        this.suspended = !1, this.cancel()
      }
      hold(UU, pU) {
        this.suspended || (this.offered ? pU || this.setPhase("idle") : UU && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), bE)) : UU || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(UU) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const pU = this.phase;
        this.phase = UU, this.deps.onPhase(UU, pU)
      }
    }
    const rE = 25 * Math.PI / 180,
      TE = 45 * Math.PI / 180;
    class fE extends CE {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(UU, pU, aU) {
        this.speed = aU;
        const EU = Math.hypot(UU, pU),
          cU = EU > 0 ? Math.acos(Math.min(1, -pU / EU)) : Math.PI;
        this.hold(EU >= .8 && cU <= rE, EU >= .5 && cU <= TE)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var WE = aU(5182);

    function qE(UU) {
      return UU.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const lE = (0, XU.forwardRef)((function(UU, pU) {
      let {
        className: aU
      } = UU;
      const EU = "round" === (0, WE.sb)().hudShape;
      return (0, vU.jsx)("svg", {
        className: aU,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, vU.jsx)("rect", {
          ref: pU,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: EU ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var RE = aU(1705);

    function FE(UU, pU) {
      const aU = (0, XU.useRef)(pU);
      aU.current = pU;
      const EU = (0, XU.useRef)(UU);
      EU.current = UU, (0, XU.useEffect)((() => {
        if (!UU) return;
        const pU = UU => {
            aU.current(UU)
          },
          EU = () => {
            "hidden" === document.visibilityState && pU({
              cause: "hidden"
            })
          },
          cU = () => {
            pU({
              cause: "blur"
            })
          };
        let XU = window.innerWidth;
        const dU = () => {
            const UU = window.innerWidth !== XU;
            XU = window.innerWidth, pU({
              cause: "resize",
              widthChanged: UU
            })
          },
          HU = (0, RE.s)((UU => {
            let {
              keepsMovement: aU
            } = UU;
            pU({
              cause: "unlock",
              keepsMovement: aU
            })
          }));
        return document.addEventListener("visibilitychange", EU), window.addEventListener("blur", cU), window.addEventListener("resize", dU), () => {
          HU(), document.removeEventListener("visibilitychange", EU), window.removeEventListener("blur", cU), window.removeEventListener("resize", dU)
        }
      }), [UU]), (0, mU.b)("localPlayerAliveSet", (() => {
        EU.current && aU.current({
          cause: "aliveSet"
        })
      }))
    }

    function PE(UU, pU) {
      const aU = (0, XU.useRef)(null),
        EU = (0, XU.useRef)(pU);
      return EU.current = pU, (0, XU.useEffect)((() => {
        if (!UU) return;
        const {
          create: pU,
          elementRef: cU,
          ringRef: XU,
          classPrefix: dU
        } = EU.current, HU = {
          charging: `${dU}Charging`,
          armed: `${dU}Armed`,
          ready: `${dU}Ready`,
          locked: `${dU}Locked`
        };
        let sU = null;
        const hU = pU({
          onPhase: (UU, pU) => {
            const aU = cU.current;
            if (null !== aU) {
              for (const [pU, EU] of Object.entries(HU)) aU.classList.toggle(EU, pU === UU);
              if ("charging" === UU) sU = qE(XU.current);
              else if ("idle" === UU) {
                var dU;
                null === (dU = sU) || void 0 === dU || dU.cancel(), sU = null
              }
              var hU, DU;
              if ("armed" === UU && "charging" === pU && EU.current.onArmed(), "ready" === UU && VE.f.play("lockReady"), "locked" === UU) VE.f.play("lockLocked"), null === (hU = (DU = EU.current).onLocked) || void 0 === hU || hU.call(DU);
              "locked" === pU && EU.current.onUnlocked()
            }
          }
        });
        return aU.current = hU, () => {
          hU.cancel(), aU.current = null
        }
      }), [UU]), FE(UU, (UU => {
        const pU = aU.current;
        if (null === pU) return;
        const {
          keptBehindMovementPanels: cU,
          resizeEnds: XU
        } = EU.current;
        "unlock" === UU.cause && UU.keepsMovement && cU || "resize" === UU.cause && !(XU && UU.widthChanged) ? pU.suspendArming() : pU.suspend()
      })), aU
    }

    function IE(UU, pU, aU, EU, cU) {
      const dU = (0, XU.useRef)(null),
        HU = () => {
          clearInterval(dU.current), dU.current = null
        },
        sU = PE(UU, {
          create: UU => new fE(UU),
          elementRef: pU,
          ringRef: aU,
          classPrefix: "Autorun",
          keptBehindMovementPanels: !0,
          resizeEnds: !0,
          onArmed: cU,
          onLocked: () => {
            dU.current = setInterval((() => {
              MU.gameBridge.lookup("dropAhead", null) && (VE.f.play("autorunLedgeStop"), sU.current.cancel())
            }), 100)
          },
          onUnlocked: () => {
            HU(), EU()
          }
        });
      return (0, XU.useEffect)((() => HU), []), sU
    }
    const ZE = "data-joystick-tap";

    function xE(UU) {
      var pU, aU;
      const EU = null === (pU = (aU = UU).closest) || void 0 === pU ? void 0 : pU.call(aU, `[${ZE}]`);
      return EU instanceof HTMLElement ? EU : null
    }
    class zE {
      constructor() {
        this.tap = null
      }
      get landed() {
        const UU = this.tap;
        return UU && {
          identifier: UU.id,
          clientX: UU.x,
          clientY: UU.y
        }
      }
      land(UU, pU) {
        null === this.tap && (this.tap = {
          key: UU,
          id: pU.identifier,
          x: pU.clientX,
          y: pU.clientY
        }, (0, Yp.f)(UU, !0))
      }
      slidFrom(UU) {
        const pU = this.tap,
          aU = pU ? UU.find((UU => UU.identifier === pU.id)) : void 0;
        if (!aU || Math.hypot(aU.clientX - pU.x, aU.clientY - pU.y) <= 12) return null;
        const EU = this.landed;
        return this.end(!1), EU
      }
      end(UU) {
        const pU = this.tap;
        pU && (this.tap = null, (0, Yp.f)(pU.key, !1), UU && pU.key.click())
      }
    }
    var BE = aU(5265);

    function uE(UU, pU, aU) {
      const EU = aU.map((aU => ({
          left: Math.max(0, aU.left),
          top: Math.max(0, aU.top),
          right: Math.min(UU, aU.right),
          bottom: Math.min(pU, aU.bottom)
        }))).filter((UU => UU.right > UU.left && UU.bottom > UU.top)),
        cU = [...new Set([0, pU, ...EU.flatMap((UU => [UU.top, UU.bottom]))])].sort(((UU, pU) => UU - pU)),
        XU = [];
      for (let dU = 0; dU < cU.length - 1; dU++) {
        const pU = cU[dU],
          aU = cU[dU + 1],
          HU = EU.filter((UU => UU.top <= pU && UU.bottom >= aU)).map((UU => [UU.left, UU.right])).sort(((UU, pU) => UU[0] - pU[0]));
        let sU = 0;
        for (const [UU, EU] of HU) UU > sU && XU.push({
          left: sU,
          top: pU,
          right: UU,
          bottom: aU
        }), sU = Math.max(sU, EU);
        sU < UU && XU.push({
          left: sU,
          top: pU,
          right: UU,
          bottom: aU
        })
      }
      return XU
    }

    function YE(UU, pU, aU) {
      const EU = uE(UU, pU, aU);
      if (0 === EU.length) return 'path("M0 0Z")';
      if (1 === EU.length && 0 === EU[0].left && 0 === EU[0].top && EU[0].right === UU && EU[0].bottom === pU) return "";
      const cU = UU => Math.round(10 * UU) / 10;
      return `path("${EU.map((UU=>`M${cU(UU.left)} ${cU(UU.top)}H${cU(UU.right)}V${cU(UU.bottom)}H${cU(UU.left)}Z`)).join("")}")`
    }

    function NE(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const cU = [],
        XU = 2 * aU / EU;
      for (let dU = 0; dU < EU; dU++) {
        const EU = pU - aU + dU * XU,
          HU = EU + XU,
          sU = Math.min(Math.max(pU, EU), HU) - pU,
          hU = Math.sqrt(Math.max(0, aU * aU - sU * sU));
        cU.push({
          left: UU - hU,
          top: EU,
          right: UU + hU,
          bottom: HU
        })
      }
      return cU
    }

    function LE(UU) {
      const pU = UU.right - UU.left,
        aU = UU.bottom - UU.top,
        EU = Math.min(pU, aU) / 2,
        cU = (UU.left + UU.right) / 2,
        XU = (UU.top + UU.bottom) / 2;
      return pU >= aU ? [{
        left: UU.left + EU,
        top: UU.top,
        right: UU.right - EU,
        bottom: UU.bottom
      }, ...NE(UU.left + EU, XU, EU), ...NE(UU.right - EU, XU, EU)] : [{
        left: UU.left,
        top: UU.top + EU,
        right: UU.right,
        bottom: UU.bottom - EU
      }, ...NE(cU, UU.top + EU, EU), ...NE(cU, UU.bottom - EU, EU)]
    }
    var GE = aU(8500);

    function SE(UU, pU) {
      const aU = pU.map((pU => ({
        left: pU.left - UU.left,
        top: pU.top - UU.top,
        right: pU.right - UU.left,
        bottom: pU.bottom - UU.top
      })));
      return YE(Math.ceil(UU.width), Math.ceil(UU.height), aU)
    }

    function iE(UU) {
      const pU = UU.getBoundingClientRect(),
        aU = {
          left: pU.left,
          top: pU.top,
          right: pU.right,
          bottom: pU.bottom
        },
        EU = (0, sE.i)(UU);
      if (EU.whole) return [aU];
      const cU = LE(aU),
        XU = EU.keyBox;
      if (XU) {
        const UU = (aU.left + aU.right) / 2,
          pU = (aU.top + aU.bottom) / 2;
        cU.push({
          left: UU - XU.width / 2,
          top: pU - XU.height / 2,
          right: UU + XU.width / 2,
          bottom: pU + XU.height / 2
        })
      }
      return cU
    }

    function jE(UU) {
      const pU = UU.getBoundingClientRect();
      return 0 === pU.width && 0 === pU.height || "visible" !== getComputedStyle(UU).visibility ? [] : [(0, GE.u)(pU, 44)]
    }

    function eE(UU, pU) {
      (0, XU.useEffect)((() => {
        const aU = UU.current;
        if (!pU || !aU) return;
        const EU = () => {
          const UU = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            pU = UU.find((UU => UU.classList.contains("TouchInteractHit")));
          pU !== cU && (cU && XU.unobserve(cU), cU = pU, pU && XU.observe(pU));
          const EU = Array.from(document.querySelectorAll(Tp.b)),
            dU = [...UU.flatMap((UU => iE(UU))), ...EU.flatMap(jE)],
            HU = SE(aU.getBoundingClientRect(), dU);
          aU.style.clipPath !== HU && (aU.style.clipPath = HU)
        };
        let cU;
        const XU = new ResizeObserver((() => {
          EU()
        }));
        EU(), XU.observe(aU);
        const dU = aU.closest(".InGameUi"),
          HU = new MutationObserver(EU);
        dU && HU.observe(dU, {
          attributes: !0,
          attributeFilter: ["class", Ba.j]
        });
        const sU = [(0, nU.o)(fp.d, EU), (0, nU.o)(Tp.u, EU), (0, nU.o)(Tp.c, EU)];
        return () => {
          XU.disconnect(), HU.disconnect();
          for (const UU of sU) UU();
          aU.style.clipPath = ""
        }
      }), [UU, pU])
    }
    var QE = aU(7696);

    function tE(UU) {
      let {
        onMove: pU,
        mode: aU,
        speedCurve: EU,
        autorun: cU = !1,
        keys: dU
      } = UU;
      const HU = (0, XU.useRef)(null),
        sU = (0, XU.useRef)(null),
        hU = (0, XU.useRef)(null),
        DU = (0, XU.useRef)(null),
        AU = (0, XU.useRef)(null),
        MU = (0, XU.useRef)(null),
        KU = (0, XU.useRef)(null),
        VU = (0, XU.useRef)(new zE).current,
        bU = (0, XU.useRef)(null),
        CU = (0, XU.useRef)(null),
        rU = (0, XU.useRef)(null),
        TU = (0, XU.useRef)(!1),
        WU = (0, XU.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: qU
        } = (0, lU.J)(),
        RU = (0, QE.o)(aU),
        FU = (0, fU.o)(["notchSize"]).notchSize,
        PU = FU.left,
        IU = (0, XU.useRef)(16),
        ZU = (0, BE.d)(),
        [xU, zU, BU] = "pinned" === aU ? (0, WE.p)("joystick") : (0, WE.E)(ZU.hudElements, "joystick"),
        uU = "pinned" === aU ? null : ZU.hudSafe,
        YU = Math.max(QE.l, QE.m * BU);
      eE(sU, "pinned" !== aU);
      const NU = IE(cU, hU, bU, (() => {
        yU(), JU()
      }), (() => {
        LU(), null === rU.current && NU.current.suspend()
      }));

      function LU() {
        const UU = hU.current.getBoundingClientRect();
        rU.current = nE(CU.current, UU, 80, ME(`.TouchInventoryKey, .TouchSprintKey, ${Tp.b}`)), TU.current = null !== rU.current && KE(WU.current, rU.current)
      }

      function GU() {
        const {
          innerWidth: UU,
          innerHeight: pU
        } = window, aU = (0, Tp.O)(uU, UU, pU, (0, Tp.X)(FU, UU, pU), IU.current);
        return {
          left: aU[3],
          bottom: aU[2]
        }
      }

      function iU() {
        const {
          innerWidth: UU,
          innerHeight: pU
        } = window, aU = GU(), EU = PU * UU / 100 + aU.left, cU = HU.current.offsetHeight || pU, XU = ((0, Pp.h)(UU, pU) ? QE.j : QE.g) + aU.bottom;
        return {
          x: Math.min(UU - YU, Math.max(YU, EU + QE.k + xU * UU)),
          y: Math.min(cU - YU, Math.max(YU, cU - XU + zU * cU))
        }
      }

      function jU(UU) {
        hU.current.style.transform = `translate(${UU.x-YU}px, ${UU.y-YU}px)`
      }

      function eU(UU) {
        const pU = hU.current;
        pU.classList.add("Resting"), pU.classList.remove("AutorunHome"), pU.classList.toggle("Returning", UU), pU.style.display = "fixed_hidden" === aU ? "none" : "block", jU(iU())
      }

      function QU() {
        var UU;
        if (null !== (UU = NU.current) && void 0 !== UU && UU.locked) {
          const UU = hU.current;
          UU.classList.remove("Resting", "Returning"), UU.classList.add("AutorunHome"), UU.style.display = "block", jU(iU())
        } else eU(!1)
      }
      const tU = (0, XU.useRef)({
        rehomeFixed: QU,
        release: kU
      });

      function JU() {
        RU ? eU("fixed_shown" === aU) : "floating" === aU && (hU.current.style.display = "none"), pU({
          x: 0,
          y: 0
        })
      }

      function yU() {
        MU.current = null, KU.current = null, AU.current = null, hU.current.classList.remove("Held"), DU.current.style.transform = "translate(-50%, -50%)"
      }

      function kU(UU) {
        yU();
        const aU = NU.current;
        UU && null !== aU && void 0 !== aU && aU.lift() ? pU({
          x: 0,
          y: -aU.lockedSpeed
        }) : (null === aU || void 0 === aU || aU.cancel(), JU())
      }

      function oU(UU) {
        var pU;
        if (MU.current = UU.identifier, KU.current = {
            identifier: UU.identifier,
            clientX: UU.clientX,
            clientY: UU.clientY
          }, null === (pU = NU.current) || void 0 === pU || pU.startTouch(), hU.current.classList.add("Held"), hU.current.classList.remove(DE), "pinned" === aU) {
          const UU = hU.current.getBoundingClientRect();
          AU.current = {
            x: UU.left + UU.width / 2,
            y: UU.top + UU.height / 2
          }
        } else {
          AU.current = {
            x: UU.clientX,
            y: UU.clientY
          }, hU.current.classList.remove("Resting", "Returning", "AutorunHome"), hU.current.style.display = "block";
          const pU = HU.current.getBoundingClientRect();
          jU({
            x: UU.clientX - pU.left,
            y: UU.clientY - pU.top
          }), cU && (WU.current = {
            clientX: UU.clientX,
            clientY: UU.clientY
          }, LU())
        }
      }

      function gU(UU) {
        const aU = VU.slidFrom(Array.from(UU.touches));
        aU && null === MU.current && oU(aU);
        const cU = Array.from(UU.touches).find((UU => UU.identifier === MU.current));
        if (null === AU.current || null === MU.current || (0, bp.I)(cU)) return;
        const XU = NU.current,
          dU = cU.clientX - AU.current.x,
          HU = cU.clientY - AU.current.y,
          sU = Math.hypot(dU, HU),
          hU = sU > 0 ? Math.min(1, YU / sU) : 0,
          vU = dU * hU,
          nU = HU * hU,
          KU = Math.hypot(vU, nU) / YU,
          bU = EU && KU > 0 ? EU(KU) / KU : 1;
        DU.current.style.transform = `translate(calc(-50% + ${vU}px), calc(-50% + ${nU}px))`;
        const CU = vU / YU,
          fU = nU / YU;
        if (pU({
            x: CU * bU,
            y: fU * bU
          }), null !== XU && null !== rU.current) {
          XU.move(CU, fU, KU * bU), WU.current = {
            clientX: cU.clientX,
            clientY: cU.clientY
          };
          const UU = TU.current;
          TU.current = KE(cU, rU.current), TU.current !== UU && XU.target(TU.current)
        }
      }
      return tU.current = {
        rehomeFixed: QU,
        release: kU
      }, (0, XU.useLayoutEffect)((() => {
        if (!RU) return;
        const UU = () => {
          IU.current = (0, Tp._)(document)
        };
        UU(), null === MU.current && tU.current.rehomeFixed();
        const pU = () => {
            UU(), null === MU.current && tU.current.rehomeFixed()
          },
          aU = new ResizeObserver(pU);
        aU.observe(HU.current);
        const EU = (0, nU.o)(Tp.c, pU),
          cU = hU.current;
        return () => {
          aU.disconnect(), EU(), cU.classList.remove("Resting", "Returning", "AutorunHome"), null === MU.current && (cU.style.display = "", cU.style.transform = "")
        }
      }), [RU, aU, FU, xU, zU, YU, uU]), AE(hU, aU, YU), (0, XU.useEffect)((() => {
        const UU = (UU, pU) => {
            if (null === pU) return null;
            const aU = Ya(UU.changedTouches, pU.identifier),
              EU = "touchstart" === UU.type && null !== aU && (aU.clientX !== pU.clientX || aU.clientY !== pU.clientY);
            return Na(UU.touches, pU.identifier) && !EU ? null : {
              lifted: "touchend" === UU.type && null !== aU
            }
          },
          pU = pU => {
            const aU = UU(pU, KU.current);
            aU && tU.current.release(aU.lifted);
            const EU = UU(pU, VU.landed);
            EU && VU.end(EU.lifted)
          },
          aU = () => {
            null !== MU.current && tU.current.release(!1), VU.end(!1)
          },
          EU = () => {
            "hidden" === document.visibilityState && aU()
          };
        document.addEventListener("touchstart", pU, {
          capture: !0,
          passive: !0
        }), document.addEventListener("touchmove", pU, {
          capture: !0,
          passive: !0
        }), document.addEventListener("touchend", pU, {
          capture: !0,
          passive: !0
        }), document.addEventListener("touchcancel", pU, {
          capture: !0,
          passive: !0
        }), window.addEventListener("blur", aU), document.addEventListener("visibilitychange", EU);
        const cU = (0, RE.s)((UU => {
          let {
            keepsMovement: pU
          } = UU;
          pU || aU()
        }));
        return () => {
          cU(), document.removeEventListener("touchstart", pU, {
            capture: !0
          }), document.removeEventListener("touchmove", pU, {
            capture: !0
          }), document.removeEventListener("touchend", pU, {
            capture: !0
          }), document.removeEventListener("touchcancel", pU, {
            capture: !0
          }), window.removeEventListener("blur", aU), document.removeEventListener("visibilitychange", EU)
        }
      }), []), (0, XU.useEffect)((() => {
        const UU = HU.current,
          pU = UU => {
            UU.preventDefault()
          };
        return UU.addEventListener("touchstart", pU, {
          passive: !1
        }), () => {
          UU.removeEventListener("touchstart", pU)
        }
      }), []), (0, vU.jsxs)("div", {
        ref: HU,
        className: "JoystickZone",
        style: RU && (xU > 0 || BU > 1 || GU().left > 0) ? {
          width: `max(35vw, calc(${PU+100*xU}vw + ${GU().left+QE.k+YU+24}px))`
        } : void 0,
        onTouchStart: function(UU) {
          const pU = Array.from(UU.changedTouches).filter((UU => {
            var pU;
            return null === (pU = HU.current) || void 0 === pU ? void 0 : pU.contains(UU.target)
          }));
          for (const EU of pU) {
            const UU = xE(EU.target);
            UU && VU.land(UU, EU)
          }
          const aU = pU.find((UU => null === xE(UU.target)));
          aU && null === MU.current && (oU(aU), gU(UU))
        },
        onTouchMove: gU,
        children: [(0, vU.jsx)("div", {
          ref: sU,
          className: "JoystickTouchLayer"
        }), (0, vU.jsxs)("div", {
          ref: hU,
          className: "Joystick",
          style: {
            width: 2 * YU + "px",
            height: 2 * YU + "px",
            transform: "pinned" === aU ? "translate(4vw, calc(50vh - 50%))" : void 0
          },
          children: [(0, vU.jsx)("div", {
            className: "JoystickBase",
            style: {
              width: 2 * YU + "px",
              height: 2 * YU + "px"
            }
          }), cU && (0, vU.jsxs)(vU.Fragment, {
            children: [(0, vU.jsx)("svg", {
              className: "AutorunRing",
              viewBox: "0 0 100 100",
              children: (0, vU.jsx)("circle", {
                ref: bU,
                cx: "50",
                cy: "50",
                r: "48",
                pathLength: 1
              })
            }), (0, vU.jsxs)("div", {
              ref: CU,
              className: "AutorunTarget",
              children: [(0, vU.jsx)(SU.d, {
                name: "lock"
              }), qU("settingsMenu:autoRun")]
            })]
          }), (0, vU.jsx)("div", {
            ref: DU,
            className: "JoystickKnob",
            style: {
              width: `${YU}px`,
              height: `${YU}px`
            }
          })]
        }), dU]
      })
    }
    const JE = .35,
      yE = .22;

    function kE(UU) {
      if (UU < .1) return 0;
      if (UU < JE) {
        const pU = (UU - .1) / (JE - .1);
        return .06 + .16 * pU * pU
      }
      return UU < .85 ? yE + .78 * (UU - JE) / .5 : 1
    }
    var oE = aU(43356);
    class gE extends CE {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(UU, pU) {
        this.start = {
          x: UU,
          y: pU
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(UU, pU, aU) {
        const EU = Math.hypot(UU - this.start.x, pU - this.start.y) <= 12;
        this.moved ||= !EU;
        const cU = null !== aU && pU < this.start.y - 12 && KE({
          clientX: UU,
          clientY: pU
        }, aU);
        this.hold(!this.moved, EU || cU)
      }
    }
    var mE = aU(43358);

    function wE(UU, pU) {
      return null === pU ? null : Ya(UU.nativeEvent.changedTouches, pU.id)
    }

    function OE(UU) {
      let {
        lockable: pU
      } = UU;
      const {
        t: aU
      } = (0, lU.J)(), EU = (0, XU.useRef)(!1);
      (0, oE.p)(dE.p.Jump, EU);
      const cU = (0, XU.useRef)(null),
        dU = (0, XU.useRef)(null),
        HU = (0, XU.useRef)(null),
        sU = (0, XU.useRef)(null),
        hU = (0, XU.useRef)(null),
        DU = (0, XU.useRef)(null),
        AU = (0, XU.useRef)(!1),
        nU = (UU, pU) => {
          EU.current = UU, (0, HE.z)(dE.p.Jump, UU, pU)
        },
        MU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          EU.current && (cU.current && (0, Yp.f)(cU.current, !1), nU(!1, UU))
        },
        KU = PE(pU, {
          create: UU => new gE(UU),
          elementRef: cU,
          ringRef: dU,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const UU = cU.current.getBoundingClientRect(),
              pU = HU.current.parentElement,
              aU = pU.getBoundingClientRect(),
              EU = {
                left: aU.left + pU.clientLeft,
                top: aU.top + pU.clientTop,
                right: aU.right - pU.clientLeft,
                bottom: aU.bottom - pU.clientTop
              };
            if (hU.current = nE(HU.current, EU, 16, ME(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${Tp.b}`)), null === hU.current) return void KU.current.suspend();
            const XU = hU.current;
            DU.current = {
              left: Math.min(UU.left, XU.left),
              top: XU.top,
              right: Math.max(UU.right, XU.right),
              bottom: UU.bottom
            }, AU.current = null !== sU.current && KE({
              clientX: sU.current.x,
              clientY: sU.current.y
            }, XU)
          },
          onUnlocked: () => {
            null === sU.current && MU()
          }
        }),
        VU = UU => {
          var pU;
          sU.current = null, null === (pU = KU.current) || void 0 === pU || pU.cancel(), MU(UU)
        },
        bU = (0, mE.d)((() => {
          VU()
        })),
        CU = UU => {
          const pU = sU.current;
          var aU;
          return null === pU ? null !== (aU = KU.current) && void 0 !== aU && aU.locked ? null : "lifted" : wE(UU, pU) ? "lifted" : Na(UU.nativeEvent.touches, pU.id) ? null : "dropped"
        };
      return (0, vU.jsxs)(oE.b, {
        ref: cU,
        slot: oE.d.Jump,
        className: "JumpKey",
        onTouchStart: UU => {
          bU.onTouchStart(UU), (0, Yp.f)(UU.currentTarget, !0), null === sU.current || Na(UU.nativeEvent.touches, sU.current.id) || VU();
          const pU = UU.changedTouches[0];
          var aU;
          null === sU.current && pU && (sU.current = {
            id: pU.identifier,
            x: pU.clientX,
            y: pU.clientY
          }, null === (aU = KU.current) || void 0 === aU || aU.press(pU.clientX, pU.clientY));
          EU.current || nU(!0, UU.nativeEvent)
        },
        onTouchMove: UU => {
          const pU = sU.current,
            aU = wE(UU, pU);
          if (!aU) return;
          const EU = KU.current;
          if (null === EU || void 0 === EU || EU.move(aU.clientX, aU.clientY, DU.current), null !== EU && void 0 !== EU && EU.offered) {
            const UU = KE(aU, hU.current);
            UU !== AU.current && (AU.current = UU, EU.target(UU))
          }
          pU.x = aU.clientX, pU.y = aU.clientY
        },
        onTouchEnd: UU => {
          var pU;
          bU.onTouchEnd(UU);
          const aU = CU(UU);
          null !== aU && ("dropped" !== aU ? (sU.current = null, null !== (pU = KU.current) && void 0 !== pU && pU.lift() ? (0, Yp.f)(UU.currentTarget, !1) : MU(UU.nativeEvent)) : VU(UU.nativeEvent))
        },
        onTouchCancel: UU => {
          bU.onTouchCancel(UU), null !== CU(UU) && VU(UU.nativeEvent)
        },
        children: [(0, vU.jsx)(SU.d, {
          name: "arrow-up-from-line"
        }), pU && (0, vU.jsxs)(vU.Fragment, {
          children: [(0, vU.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, vU.jsx)(SU.d, {
              name: "lock"
            })
          }), (0, vU.jsx)(lE, {
            ref: dU,
            className: "JumpLockRing"
          }), (0, vU.jsxs)("div", {
            ref: HU,
            className: "JumpLockTarget",
            children: [(0, vU.jsx)(SU.d, {
              name: "lock"
            }), aU("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var Uc = aU(2354);

    function pc(UU) {
      let {
        hidden: pU
      } = UU;
      const {
        t: aU
      } = (0, lU.J)(), EU = (0, WU.h)("useInventory"), cU = (0, XU.useRef)(null), dU = (0, XU.useRef)(null), HU = (0, XU.useRef)(null), sU = () => {
        var UU;
        const pU = HU.current;
        null !== pU && (HU.current = null, clearTimeout(pU.timer), pU.ring.cancel(), pU.stopWatching(), null === (UU = cU.current) || void 0 === UU || UU.classList.remove("DropKeyCharging"))
      }, hU = () => {
        sU(), cU.current && (0, Yp.f)(cU.current, !1)
      }, DU = UU => {
        null !== HU.current && HU.current.pointerId !== UU.pointerId || hU()
      };
      (0, mU.b)("hotbarSlotRequested", sU), (0, mU.b)("hotbarScrolled", sU);
      const AU = !1 !== EU;
      FE(AU, hU), (0, XU.useEffect)((() => {
        !pU && AU || hU()
      }), [pU, AU]), (0, XU.useEffect)((() => sU), []);
      const nU = (0, mE.d)(hU, {
        pressesOnPointerDown: !0
      });
      return AU ? (0, vU.jsxs)(oE.b, {
        ref: cU,
        slot: oE.d.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": aU("touchKeys:drop"),
        ...nU,
        onPointerDown: UU => {
          (0, Yp.f)(UU.currentTarget, !0), "touch" !== UU.pointerType && (0, Uc.e)(UU.currentTarget, UU.pointerId), sU();
          const pU = UU.nativeEvent;
          if (!(0, HE.f)(dE.p.Drop, pU)) return;
          UU.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: aU
          } = pU, EU = UU => {
            UU.pointerId !== aU && hU()
          };
          window.addEventListener("pointerdown", EU, {
            capture: !0
          });
          let cU = () => {};
          if (null === MU.gameBridge.untilState("hotbar")) {
            const UU = MU.gameBridge.latest("hotbar").selectedSlot;
            cU = MU.gameBridge.subscribe("hotbar", (pU => {
              pU.selectedSlot !== UU && hU()
            }))
          }
          const {
            isTrusted: XU
          } = pU;
          HU.current = {
            pointerId: aU,
            ring: qE(dU.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", EU, {
                capture: !0
              }), cU()
            },
            timer: setTimeout((() => {
              sU(), (0, HE.f)(dE.p.DropStack, {
                isTrusted: XU,
                timeStamp: performance.now()
              }) && VE.f.play("lockLocked")
            }), bE)
          }
        },
        onPointerUp: DU,
        onPointerCancel: DU,
        onPointerMove: UU => {
          null !== HU.current && (HU.current.pointerId !== UU.pointerId || KE(UU, UU.currentTarget.getBoundingClientRect()) || hU())
        },
        children: [(0, vU.jsx)(SU.d, {
          name: "hand-holding-box"
        }), (0, vU.jsx)(lE, {
          ref: dU,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var ac = aU(13999);

    function Ec(UU) {
      let {
        atHome: pU
      } = UU;
      const {
        t: aU
      } = (0, lU.J)(), EU = (0, ac.l)((0, WU.h)("runningSpeed"), (0, WU.h)("walkingSpeed")), cU = (0, WE.v)((0, BE.d)().hudElements, "sprint"), dU = (0, hU.e)(ac.b, (0, ac.e)()), sU = (0, Jp.e)(), DU = EU && !sU, AU = (0, XU.useRef)(null), [nU, MU] = cc(AU);
      return (0, XU.useEffect)((() => {
        EU && !cU || (0, ac.h)(!0)
      }), [EU, cU]), (0, XU.useEffect)((() => () => {
        (0, ac.h)(!0)
      }), []), DU || nU ? (0, vU.jsx)("div", {
        ref: AU,
        className: DU ? HU()("TouchSprintHit", {
          AtHome: pU
        }) : void 0,
        role: "switch",
        "data-click-sound": "off",
        "aria-checked": dU,
        "aria-label": aU("touchKeys:sprint"),
        [ZE]: "",
        style: DU ? void 0 : {
          visibility: "hidden"
        },
        onTouchStart: MU,
        onClick: () => {
          DU && (0, ac.h)(!(0, ac.e)())
        },
        children: (0, vU.jsx)("div", {
          className: DU ? HU()("TouchKey TouchSprintKey", {
            Lit: dU
          }) : void 0,
          children: (0, vU.jsx)(SU.d, {
            name: dU ? "person-running" : "person-walking"
          })
        })
      }) : null
    }

    function cc(UU) {
      const [pU, aU] = (0, XU.useState)(!1);
      return (0, XU.useEffect)((() => {
        if (!pU) return;
        const EU = pU => {
            Array.from(pU.touches).some((pU => {
              var aU;
              return null === (aU = UU.current) || void 0 === aU ? void 0 : aU.contains(pU.target)
            })) || aU(!1)
          },
          cU = ["touchstart", "touchmove", "touchend", "touchcancel"];
        for (const UU of cU) document.addEventListener(UU, EU, {
          capture: !0,
          passive: !0
        });
        return () => {
          for (const UU of cU) document.removeEventListener(UU, EU, {
            capture: !0
          })
        }
      }), [pU, UU]), [pU, () => {
        aU(!0)
      }]
    }
    const Xc = new WeakMap;
    class dc {
      constructor(UU) {
        this.zones = UU, this.followed = new Map, this.onStart = UU => {
          if (this.releaseMissing(UU.touches), UU.target instanceof HTMLCanvasElement)
            for (let aU = 0; aU < UU.changedTouches.length; aU++) {
              var pU;
              const {
                identifier: EU,
                clientX: cU,
                clientY: XU
              } = UU.changedTouches[aU];
              this.release(EU);
              const dU = this.zones.hitZone(cU, XU);
              if (!dU) continue;
              const {
                key: HU
              } = dU;
              null === (pU = Xc.get(HU)) || void 0 === pU || pU.cancel();
              const sU = {
                hit: dU.element,
                key: HU,
                x: dU.x,
                y: dU.y,
                reach: .6 * dU.radius
              };
              this.followed.set(EU, sU), (0, Yp.f)(dU.element, !0), Hc(sU, cU, XU)
            }
        }, this.onMove = UU => {
          this.releaseMissing(UU.touches);
          for (let pU = 0; pU < UU.changedTouches.length; pU++) {
            const {
              identifier: aU,
              clientX: EU,
              clientY: cU
            } = UU.changedTouches[pU], XU = this.followed.get(aU);
            XU && Hc(XU, EU, cU)
          }
        }, this.onEnd = UU => {
          for (let pU = 0; pU < UU.changedTouches.length; pU++) this.release(UU.changedTouches[pU].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const UU = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, UU), document.addEventListener("touchmove", this.onMove, UU), document.addEventListener("touchend", this.onEnd, UU), document.addEventListener("touchcancel", this.onEnd, UU), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(UU) {
        for (const pU of [...this.followed.keys()]) Na(UU, pU) || this.release(pU)
      }
      releaseAll() {
        for (const UU of [...this.followed.keys()]) this.release(UU)
      }
      release(UU) {
        const pU = this.followed.get(UU);
        if (!pU) return;
        this.followed.delete(UU);
        for (const cU of this.followed.values())
          if (cU.key === pU.key) return;
        (0, Yp.f)(pU.hit, !1);
        const {
          key: aU
        } = pU, EU = aU.style.translate;
        aU.style.translate = "", EU && Xc.set(aU, aU.animate({
          translate: [EU, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function Hc(UU, pU, aU) {
      let {
        key: EU,
        x: cU,
        y: XU,
        reach: dU
      } = UU;
      const HU = pU - cU,
        sU = aU - XU,
        hU = Math.min(1, dU / (Math.hypot(HU, sU) || 1));
      EU.style.translate = `${HU*hU}px ${sU*hU}px`
    }
    var sc = aU(1897);
    const hc = "threeFingerHintShown",
      Dc = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let vc = 0,
      Ac = !1;

    function nc(UU, pU) {
      var aU;
      const EU = (0, qa.getOperatingSystem)();
      vc < 5 && (vc++, (0, cU.reportAnalyticsClick)({
        id: "touch.os_cancel",
        value: null === pU ? `${EU}:${UU}` : `${EU}:${UU}:${pU}`
      })), null === pU && (Ac || !0 === qU.g.getItem(hc) || (Ac = !0, qU.g.setItem(hc, !0), sc.NotificationProvider.showAlertPopup({
        title: "touchHint:threeFingerTitle",
        subtitle: null !== (aU = Dc[EU]) && void 0 !== aU ? aU : "touchHint:threeFingerOther",
        confirmText: "general:ok",
        disablePressBackgroundToClose: !0,
        unlockPointerKey: "threeFingerHint"
      })))
    }

    function Mc() {
      const UU = new Set;
      let pU = -1 / 0,
        aU = -1 / 0,
        EU = null,
        cU = 0;
      const XU = () => {
          UU.clear()
        },
        dU = XU => {
          if (XU.touches.length > 0) return;
          for (let pU = 0; pU < XU.changedTouches.length; pU++) UU.add(XU.changedTouches[pU].identifier);
          const dU = UU.size;
          if (dU < 3 || !(0, RE.C)()) return;
          if (cU = dU, null !== EU) return;
          const HU = performance.now(),
            sU = pU >= HU - 200;
          EU = setTimeout((() => {
            if (EU = null, !(0, RE.C)()) return;
            const UU = aU >= HU - 200 || document.hidden;
            nc(cU, UU ? "hide" : sU ? "blur" : null)
          }), 500)
        },
        HU = () => {
          aU = performance.now()
        },
        sU = () => {
          pU = performance.now()
        },
        hU = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", XU, hU), document.addEventListener("touchcancel", dU, hU), document.addEventListener("visibilitychange", HU), window.addEventListener("blur", sU), window.addEventListener("resize", HU), window.addEventListener("orientationchange", HU), () => {
        document.removeEventListener("touchstart", XU, hU), document.removeEventListener("touchcancel", dU, hU), document.removeEventListener("visibilitychange", HU), window.removeEventListener("blur", sU), window.removeEventListener("resize", HU), window.removeEventListener("orientationchange", HU), null !== EU && clearTimeout(EU)
      }
    }
    var Kc = aU(43361);
    const Vc = () => {
      const UU = (0, tp.n)(),
        pU = (0, Up.C)(),
        aU = (0, yU.h)();
      return UU || pU || aU
    };

    function bc(UU) {
      (0, sE.o)(UU.x, UU.y), 0 === UU.x && 0 === UU.y || nU.n.Ov("stickMoved")
    }
    const Cc = (0, XU.memo)((function() {
        const UU = Vc(),
          pU = (0, Jp.e)(),
          {
            joystickMode: aU,
            touchSpeedCurve: EU,
            autorun: cU
          } = (0, fU.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, XU.useEffect)((() => ((0, hE.i)(dE.s.TouchControls, dE.s.TouchControls), () => {
          (0, hE.i)(dE.s.TouchControls, 0), (0, sE.o)(0, 0)
        })), []), (0, XU.useEffect)(Mc, []), (0, vU.jsx)("div", {
          className: HU()("TouchMovementWrapper", {
            Hidden: UU,
            UnderInventory: pU
          }),
          "data-camera-keeper": "",
          children: (0, vU.jsx)(tE, {
            onMove: bc,
            mode: aU,
            speedCurve: EU ? kE : void 0,
            autorun: cU,
            keys: (0, vU.jsx)(Ec, {
              atHome: !(0, QE.o)(aU)
            })
          })
        })
      })),
      rc = (0, XU.memo)((function() {
        const UU = Vc(),
          pU = (0, Jp.e)(),
          aU = UU || pU,
          {
            clientEscMenuOptions: EU
          } = (0, fU.o)(["clientEscMenuOptions"]),
          cU = EU.touchActionButtons;
        (0, XU.useEffect)((() => new dc(sE.l).start()), []), (0, XU.useEffect)((() => {
          nU.n.Ov(fp.d)
        }), [aU]);
        const dU = (0, XU.useRef)(null),
          sU = (0, Fp.f)(cU, dU);
        return (0, vU.jsxs)("div", {
          ref: dU,
          className: HU()("TouchComponentsButtons", {
            Hidden: aU
          }),
          "data-camera-keeper": "",
          children: [(0, vU.jsx)(OE, {
            lockable: EU.jumpLock && !aU
          }), (0, vU.jsx)(zc, {
            hidden: aU,
            actionButtons: cU,
            contextSlots: sU
          }), (0, vU.jsx)(Tc, {}), (0, vU.jsx)(fc, {}), (0, vU.jsx)(pc, {
            hidden: aU
          })]
        })
      }));

    function Tc() {
      const UU = (0, WU.h)("canCrouch"),
        pU = (0, mU.l)("crouching"),
        {
          keyRef: aU,
          handlers: EU
        } = (0, oE.l)(dE.p.Crouch, !1 !== UU),
        cU = (0, Kc.f)();
      return !1 === UU ? null : (0, vU.jsx)(oE.b, {
        ref: aU,
        slot: oE.d.Crouch,
        className: HU()("CrouchKey", {
          CrouchKeyHinted: cU
        }),
        lit: pU,
        ...EU,
        children: (0, vU.jsx)(SU.d, {
          name: "arrow-down-to-line"
        })
      })
    }

    function fc() {
      const {
        t: UU
      } = (0, lU.J)(), pU = (0, WU.h)("canUseZoomKey"), {
        keyRef: aU,
        handlers: EU
      } = (0, oE.l)(dE.p.Zoom, !1 !== pU);
      return !1 === pU ? null : (0, vU.jsx)(oE.b, {
        ref: aU,
        slot: oE.d.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": UU("touchKeys:zoom"),
        ...EU,
        children: (0, vU.jsx)(SU.d, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const Wc = [{
        icon: "arrows-rotate"
      }],
      qc = [{
        icon: "Arrow"
      }],
      lc = [{
        icon: "crosshairs"
      }],
      Rc = [{
        icon: "swords"
      }],
      Fc = [{
        icon: "hand-back-point-up"
      }],
      Pc = [{
        icon: "Firecracker"
      }];

    function Ic(UU, pU, aU, EU) {
      return {
        id: JSON.stringify(pU),
        render: cU => (0, vU.jsx)(Bc, {
          code: UU,
          slot: cU,
          icon: pU,
          label: EU,
          hidden: aU
        })
      }
    }

    function Zc(UU, pU) {
      return {
        id: "fly",
        render: aU => (0, vU.jsx)(xc, {
          slot: aU,
          flying: UU,
          label: pU
        })
      }
    }

    function xc(UU) {
      let {
        slot: pU,
        flying: aU,
        label: EU
      } = UU;
      return (0, vU.jsx)(oE.b, {
        slot: pU,
        className: "FlyKey",
        lit: aU,
        label: EU,
        ...(0, oE.i)(((UU, pU) => {
          (0, HE.z)(dE.p.Fly, UU, pU)
        })),
        children: (0, vU.jsx)(SU.d, {
          name: "feather-pointed"
        })
      })
    }

    function zc(UU) {
      var pU, aU, EU, cU, XU, dU;
      let {
        hidden: HU,
        actionButtons: sU,
        contextSlots: hU
      } = UU;
      const {
        t: DU
      } = (0, lU.J)(), {
        gun: AU,
        aimable: nU,
        chargeName: MU,
        dashName: KU
      } = (0, mU.l)("heldItemAim"), VU = (0, mU.l)("gliderBoostFuel"), {
        canFly: bU,
        flying: CU
      } = (0, mU.l)("flight"), rU = (0, WU.h)("touchscreenActionButton"), TU = (0, WE.v)((0, BE.d)().hudElements, "extra"), fU = AU ? Wc : rU, qU = nU ? {
        icon: qc,
        label: DU("touchKeys:aim")
      } : null, RU = null !== MU ? {
        icon: [{
          icon: MU
        }]
      } : null, FU = null !== KU ? {
        icon: [{
          icon: KU
        }],
        label: DU("touchKeys:dash"),
        zone: sE.d.Use
      } : null, PU = AU && qU ? {
        icon: Rc,
        label: DU("touchKeys:fire")
      } : null, IU = null !== (pU = null !== (aU = null !== PU && void 0 !== PU ? PU : qU) && void 0 !== aU ? aU : RU) && void 0 !== pU ? pU : FU, ZU = null !== (EU = null === (cU = null !== (XU = null !== RU && void 0 !== RU ? RU : qU) && void 0 !== XU ? XU : FU) || void 0 === cU ? void 0 : cU.icon) && void 0 !== EU ? EU : Fc, xU = [!sU && IU ? Ic(null !== (dU = IU.zone) && void 0 !== dU ? dU : sE.d.Action2, IU.icon, HU, IU.label) : null, AU ? Ic(sE.d.Action3, lc, HU, DU("touchKeys:scope")) : null, bU ? Zc(CU, DU("touchKeys:fly")) : null];
      return (0, vU.jsxs)(vU.Fragment, {
        children: [fU && (0, vU.jsx)(Bc, {
          code: sE.d.Action1,
          slot: oE.d.Game,
          icon: fU,
          label: AU ? DU("touchKeys:reload") : void 0,
          hidden: HU
        }, JSON.stringify(fU)), sU && (0, vU.jsxs)(vU.Fragment, {
          children: [(0, vU.jsx)(Bc, {
            code: sE.d.Attack,
            slot: oE.d.Attack,
            icon: Rc,
            name: DU("touchKeys:attack"),
            hidden: HU
          }), (!AU || TU) && (0, vU.jsx)(Bc, {
            code: sE.d.Use,
            slot: oE.d.Use,
            icon: ZU,
            name: DU("touchKeys:use"),
            hidden: HU
          })]
        }), (0, oE.e)(xU, hU), VU > 0 && (0, vU.jsx)(Bc, {
          code: sE.d.Boost,
          slot: oE.d.Context,
          className: "BoostKey",
          icon: Pc,
          label: DU("touchKeys:boost", {
            fuel: VU > 99 ? "99+" : VU
          }),
          hidden: HU
        })]
      })
    }

    function Bc(UU) {
      let {
        code: pU,
        slot: aU,
        icon: EU,
        label: cU,
        name: XU,
        hidden: dU,
        className: sU
      } = UU;
      const hU = (0, oE.s)(pU, dU);
      return (0, vU.jsx)(oE.b, {
        ref: hU,
        slot: aU,
        className: HU()("TouchActionKey", sU),
        canvasZone: !0,
        label: cU,
        role: void 0 !== XU ? "img" : void 0,
        "aria-label": XU,
        children: (0, vU.jsx)(DU.c, {
          text: EU
        })
      })
    }
    var uc = aU(4892),
      Yc = aU(1177),
      Nc = aU(43296),
      Lc = aU(1493),
      Gc = aU.n(Lc);

    function Sc(UU) {
      return "string" === typeof UU ? UU : "str" in UU && "string" === typeof UU.str ? UU.str : null
    }

    function ic(UU) {
      let pU = null,
        aU = !1;
      for (let XU = 0; XU < UU.length; XU++) {
        const dU = Sc(UU[XU]);
        if (null === dU) continue;
        const HU = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(dU);
        if (null !== pU || null === HU && /\d/.test(dU)) return null;
        if (null !== HU && (aU || HU[1].includes("+"))) {
          var EU, cU;
          const UU = null !== (EU = null === (cU = HU[3]) || void 0 === cU ? void 0 : cU.length) && void 0 !== EU ? EU : 0;
          pU = {
            part: XU,
            before: HU[1],
            amount: Number(0 === UU ? HU[2] : `${HU[2]}.${HU[3]}`),
            decimals: UU
          }
        }
        aU ||= dU.includes("+")
      }
      return pU
    }

    function jc(UU) {
      return "string" === typeof UU ? "" : {
        ...UU,
        str: ""
      }
    }

    function ec(UU, pU) {
      const aU = ic(UU),
        EU = ic(pU);
      if (null === aU || null === EU || UU.length !== pU.length || aU.part !== EU.part || aU.before !== EU.before) return null;
      if (!UU.every(((UU, EU) => EU === aU.part ? Gc()(jc(UU), jc(pU[EU])) : Gc()(UU, pU[EU])))) return null;
      const cU = Math.max(aU.decimals, EU.decimals);
      if (cU > 20) return null;
      const XU = (aU.amount + EU.amount).toFixed(cU);
      if (Number(XU) > Number.MAX_SAFE_INTEGER) return null;
      const dU = `${aU.before}${0===cU?XU:XU.replace(/\.?0+$/,"")} XP`;
      return UU.map(((UU, pU) => pU !== aU.part ? UU : "string" === typeof UU ? dU : {
        ...UU,
        str: dU
      }))
    }

    function Qc(UU) {
      return null !== ic(UU)
    }
    const tc = (0, XU.memo)((function() {
      (0, xU.l)();
      const UU = (0, XU.useRef)([]),
        pU = (0, eU.e)(),
        aU = (0, XU.useRef)(0),
        EU = (0, XU.useRef)(0),
        cU = (0, XU.useRef)([]),
        dU = (0, XU.useRef)(null);

      function HU(pU) {
        UU.current = UU.current.filter((UU => UU.id !== pU))
      }

      function sU(aU, EU, cU, XU, dU) {
        if (dU && Qc(aU)) {
          const pU = UU.current.filter((UU => UU.isMessage && Qc(UU.content)));
          pU.length >= 6 && (clearTimeout(pU[0].removeTimeout), HU(pU[0].id))
        }
        const sU = (0, Yc.d)(),
          hU = setTimeout((() => {
            HU(sU), pU()
          }), XU);
        MU.gameBridge.send("recordFlyingMiddleText", {
          content: aU,
          Xp: EU,
          angle: cU,
          dp: XU
        }), UU.current.push({
          id: sU,
          content: aU,
          Xp: EU,
          dp: XU,
          removeTimeout: hU,
          angle: cU,
          isMessage: dU
        }), pU()
      }
      return (0, mU.b)("shotDamageToShow", (UU => {
        let {
          damage: pU,
          wasCrit: aU,
          distance: EU
        } = UU;
        const cU = -Math.PI / 4 + Math.random() * Math.PI / 2;
        sU(aU ? [{
          str: pU.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [pU.toString()], EU, cU, 1e3, !1)
      })), (0, hU.c)("flyingMiddleMessage", (UU => {
        let {
          content: pU,
          Xp: XU,
          dp: HU
        } = UU, hU = !1;
        for (let aU = cU.current.length - 1; aU >= 0 && !hU; aU--) {
          const UU = cU.current[aU],
            EU = UU.Xp === XU && UU.dp === HU ? ec(UU.content, pU) : null;
          null !== EU && (UU.content = EU, hU = !0)
        }
        hU || cU.current.push({
          content: pU,
          Xp: XU,
          dp: HU
        });
        const DU = () => {
          const {
            content: UU,
            Xp: pU,
            dp: XU
          } = cU.current.shift(), dU = kc(EU.current);
          EU.current = dU, aU.current = Date.now(), sU(UU, pU, dU, XU, !0)
        };
        if (!dU.current) {
          const UU = () => {
            cU.current.length > 0 && DU(), 0 === cU.current.length && (clearInterval(dU.current), dU.current = null)
          };
          dU.current = setInterval(UU, 200), aU.current + 200 < Date.now() && UU()
        }
        for (; cU.current.length > 4;) DU()
      })), (0, hU.c)("forceFlyingMiddleMessage", (UU => {
        let {
          content: pU,
          Xp: aU,
          angle: EU,
          dp: cU
        } = UU;
        sU(pU, aU, EU, cU, !0)
      })), (0, XU.useEffect)((() => () => {
        clearInterval(dU.current), dU.current = null;
        for (const pU of UU.current) clearTimeout(pU.removeTimeout)
      }), []), (0, Nc.g)(UU.current.some((UU => UU.isMessage))), (0, vU.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: UU.current.map((UU => {
          const {
            id: pU,
            content: aU,
            Xp: EU,
            dp: cU,
            angle: XU
          } = UU;
          return UU.pos || (UU.pos = Jc(EU, XU)), (0, vU.jsx)(yc, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: cU,
            enterActiveStyle: {
              transform: `translate(${UU.pos.x}vw, ${UU.pos.y}vh)`,
              transition: `transform ${cU}ms ease-out`
            },
            children: (0, vU.jsx)("div", {
              children: (0, vU.jsx)(DU.c, {
                text: aU
              })
            })
          }, pU)
        }))
      })
    }));

    function Jc(UU, pU) {
      const aU = 50 / (UU ** .7 * .35);
      return {
        x: aU * Math.sin(pU),
        y: -aU * Math.cos(pU)
      }
    }

    function yc(UU) {
      let {
        children: pU,
        className: aU,
        classNames: EU,
        timeout: cU,
        enterActiveStyle: dU
      } = UU;
      const [HU, sU] = (0, XU.useState)(!1), [hU, DU] = (0, XU.useState)(!1), AU = (0, XU.useRef)(null);
      return (0, XU.useEffect)((() => {
        sU(!0)
      }), []), (0, vU.jsx)(uc.c, {
        className: aU,
        classNames: EU || aU,
        in: HU,
        timeout: cU,
        nodeRef: AU,
        onEntering: () => {
          DU(!0)
        },
        children: (0, XU.cloneElement)(pU, {
          ref: AU,
          style: hU && dU || void 0
        })
      })
    }

    function kc(UU) {
      const pU = -Math.PI / 4,
        aU = Math.PI / 4,
        EU = aU - pU,
        cU = (1 + Math.sqrt(5)) / 2;
      let XU = UU + 2 * Math.PI / (cU * cU);
      for (; XU > aU;) XU -= EU;
      for (; XU < pU;) XU += EU;
      const dU = Math.PI / 6;
      if (Math.abs(XU - UU) < dU) {
        XU = UU + (Math.sign(XU - UU) || 1) * dU, XU > aU && (XU = UU - dU), XU < pU && (XU = UU + dU)
      }
      return XU
    }
    var oc = aU(43370);

    function gc() {
      var UU, pU;
      const aU = (0, mU.l)("health"),
        EU = null !== (UU = null === (pU = (0, WU.h)("_spectatorHud")) || void 0 === pU ? void 0 : pU.watchingId) && void 0 !== UU ? UU : null;
      return (0, vU.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, vU.jsx)(oc.c, {
          placement: "statBars"
        }), (0, vU.jsx)(mc, {
          actualValue: aU.shield,
          maxValue: aU.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, vU.jsx)(mc, {
          actualValue: aU.health,
          maxValue: aU.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (cU = aU.health, XU = aU.maxHealth, null !== cU && null !== XU && XU > 0 && cU > 0 && Math.ceil(cU) < .2 * XU && (0, vU.jsx)(wc, {
            health: aU.health
          }, null !== EU && void 0 !== EU ? EU : ""))
        })]
      });
      var cU, XU
    }

    function mc(UU) {
      let {
        actualValue: pU,
        maxValue: aU,
        hideAtValue: EU,
        icon: cU,
        className: XU,
        outline: dU
      } = UU;
      return (0, xU.l)(), null === pU || null === aU || pU === EU || aU === EU ? null : (0, vU.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, vU.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, vU.jsx)("div", {
            className: `BottomScreenStatBar ${XU}`,
            style: {
              transform: `scaleX(${Math.max(pU/aU,0)})`,
              transformOrigin: "left center"
            }
          }), (0, vU.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, vU.jsx)(SU.d, {
              name: cU
            }), ` ${Math.ceil(pU)}/${aU}`]
          })]
        }), dU]
      })
    }

    function wc(UU) {
      let {
        health: pU
      } = UU;
      const [aU, EU] = (0, XU.useState)({
        health: pU,
        hits: 0
      });
      return pU !== aU.health && EU({
        health: pU,
        hits: pU < aU.health ? aU.hits + 1 : aU.hits
      }), (0, vU.jsx)("div", {
        className: "LowHealthOutline"
      }, aU.hits)
    }
    var Oc = aU(40325),
      UX = aU(7812),
      pX = aU(118),
      aX = aU(1651),
      EX = aU(6505),
      cX = aU(2018),
      XX = aU(1832),
      dX = aU(7218),
      HX = aU(4275),
      sX = aU(2791),
      hX = aU(3233),
      DX = aU(125),
      vX = aU(7295),
      AX = aU(871);

    function nX(UU, pU) {
      let {
        shownName: aU,
        lifeformType: EU
      } = UU;
      return null !== aU ? aU : null !== EU ? pU(`lifeform:${(0,kU.Ed)(EU)}`) : null
    }
    var MX = aU(5418),
      KX = aU(5414),
      VX = aU(7386),
      bX = aU(5461),
      CX = aU(6098),
      rX = aU(40521),
      TX = aU(1482),
      fX = aU(6076);

    function WX(UU) {
      let {
        config: pU,
        track: aU,
        xp: EU,
        tileState: cU
      } = UU;
      const {
        t: XU
      } = (0, lU.J)(), dU = (0, TX.d)().userContext.getOwnedCosmeticPacks(), sU = (0, bX.j)(pU, EU), hU = (0, bX.k)(pU, EU), DU = sU < pU.tierCount ? sU + 1 : null, AU = Math.min(4, pU.tierCount), nU = Math.max(1, Math.min(sU - 1, pU.tierCount - AU + 1)), MU = null !== DU ? DU - nU : sU - nU, KU = null !== DU && DU > nU ? DU - nU : MU + 1, VU = hU.xpForNextTier - hU.xpIntoTier, bU = hU.xpForNextTier > 0 ? hU.xpIntoTier / hU.xpForNextTier : 1, CU = {
        "--road-cols": AU,
        "--road-fill": MU,
        "--road-chip": KU
      }, rU = [];
      for (let HU = 0; HU < AU; HU++) rU.push(nU + HU);
      return (0, vU.jsxs)("div", {
        className: "SeasonPassRoad",
        style: CU,
        children: [(0, vU.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, vU.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, vU.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), rU.map((UU => (0, vU.jsxs)("div", {
            className: HU()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: UU === DU,
              SeasonPassRoadColumnAhead: null !== DU && UU > DU
            }),
            children: [(0, vU.jsx)(CX.g, {
              reward: (0, bX.f)(pU, {
                tier: UU,
                track: aU
              }),
              tileState: cU(UU),
              track: aU,
              size: "small",
              ownedSuperGems: (0, fX.i)(pU, {
                tier: UU,
                track: aU
              }, dU)
            }), (0, vU.jsx)(rX.b, {
              tier: UU,
              state: UU === DU ? "earning" : UU <= sU ? "reached" : "locked",
              progress: bU,
              size: "small"
            })]
          }, UU))), null !== DU && (0, vU.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: XU("seasonPass:xpToGo", {
              xp: VU
            })
          })]
        }), nU + AU - 1 < pU.tierCount && (0, vU.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", pU.tierCount]
        })]
      })
    }
    var qX = aU(5405);
    const lX = (0, XU.memo)((function() {
      const {
        t: UU
      } = (0, lU.J)(), pU = (0, VX.d)(), aU = (0, KX.g)("listen");
      if (null === pU || pU.seasonPassRoomXp <= 0) return null;
      const EU = "loaded" === aU.status ? aU.view : null,
        cU = EU ? EU.config : (0, qX.d)(),
        XU = KX.b.getProvisionalXp(pU),
        dU = pU.seasonPassLifeXp > 0 ? UU("seasonPass:xpThisLife", {
          xp: pU.seasonPassLifeXp
        }) : UU("seasonPass:xpSinceJoined", {
          xp: pU.seasonPassRoomXp
        }),
        HU = EU ? (0, MX.j)(EU) : null;
      return (0, vU.jsxs)(aX.e, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, vU.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [dU, HU && (0, vU.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, vU.jsx)(SU.d, {
              name: "angles-up"
            }), " ", UU("seasonPass:xpBoostMultiplier", {
              multiplier: HU.multiplier
            })]
          })]
        }), cU && null !== XU && (0, vU.jsx)(RX, {
          config: cU,
          view: EU,
          xp: XU
        })]
      })
    }));

    function RX(UU) {
      var pU;
      let {
        config: aU,
        view: EU,
        xp: cU
      } = UU;
      const XU = null !== EU && void 0 !== EU && EU.state.hasHyperRank ? "hyper" : "free",
        dU = EU ? {
          ...EU.state,
          xp: Math.max(cU, EU.state.xp)
        } : null;
      return (0, vU.jsx)(WX, {
        config: aU,
        track: XU,
        xp: null !== (pU = null === dU || void 0 === dU ? void 0 : dU.xp) && void 0 !== pU ? pU : cU,
        tileState: UU => dU ? (0, MX.n)(aU, dU, {
          tier: UU,
          track: XU
        }) : "locked"
      })
    }
    var FX = aU(7228),
      PX = aU(7235),
      IX = aU(6713),
      ZX = aU(7468);

    function xX() {
      const {
        isUiHiddenByPostMatch: UU
      } = (0, fU.o)(["isUiHiddenByPostMatch"]), pU = !0 === (0, ZX.l)();
      return UU && pU && (0, IX.n)()
    }

    function zX() {
      const [UU] = (0, GU.e)();
      return UU > 925
    }

    function BX(UU, pU) {
      const {
        isUiHiddenByPostMatch: aU
      } = (0, fU.o)(["isUiHiddenByPostMatch"]), EU = xX(), [cU, dU] = (0, XU.useState)(!1), [HU, sU] = (0, XU.useState)(!1);
      !cU && UU && EU && dU(!0), !HU || cU && !aU ? cU && HU && !UU && dU(!1) : sU(!1);
      const hU = cU && !aU && !HU && !pU;
      return (0, XU.useEffect)((() => {
        if (!hU) return;
        const UU = setTimeout((() => {
          sU(!0)
        }), 1e4);
        return () => {
          clearTimeout(UU)
        }
      }), [hU]), cU
    }
    const uX = "postMatchPlayInLobby";

    function YX() {
      nU.n.Ov(uX, null)
    }
    var NX = aU(43379),
      LX = aU(7211),
      GX = aU(7462);

    function SX(UU, pU) {
      return UU.left < pU.right && UU.right > pU.left
    }

    function iX(UU, pU, aU, EU) {
      if (!pU || !SX(UU, pU) || UU.bottom <= pU.top || UU.top >= pU.bottom) return 0;
      const cU = aU.filter((pU => SX(UU, pU))).reduce(((UU, pU) => Math.max(UU, pU.bottom)), EU),
        XU = Math.floor(UU.top - cU - 4);
      return Math.max(0, Math.min(Math.ceil(UU.bottom - pU.top), XU))
    }
    const jX = `${GX.s}, .MiddleTextTop`;

    function eX(UU) {
      var pU, aU;
      const EU = null !== (pU = null === (aU = UU.closest(".RespawnBackgroundScreen")) || void 0 === aU ? void 0 : aU.querySelectorAll(".BackButton")) && void 0 !== pU ? pU : [];
      return [...document.querySelectorAll(jX), ...EU].map((UU => UU.getBoundingClientRect())).filter((UU => UU.height > 0))
    }

    function QX() {
      const UU = document.querySelector(".RightInfoDivContainer .RightInfoDiv"),
        pU = null === UU || void 0 === UU ? void 0 : UU.closest(".RightElements");
      if (!UU || !pU || "hidden" === getComputedStyle(UU).visibility && "hidden" !== getComputedStyle(pU).visibility) return null;
      const aU = (0, LX.d)(UU);
      return aU.height > 0 ? aU : null
    }

    function tX(UU, pU) {
      (0, XU.useLayoutEffect)((() => {
        const aU = UU.current,
          EU = null === aU || void 0 === aU ? void 0 : aU.firstElementChild;
        if (!pU || !aU || !EU) return;
        let cU = 0,
          XU = null;
        const dU = () => {
            const {
              top: UU,
              bottom: pU,
              left: dU,
              right: HU,
              height: sU
            } = EU.getBoundingClientRect();
            XU = sU;
            let hU = 0;
            if (fU.e.get("isTouchScreen") && window.matchMedia(Pp.d).matches) {
              const EU = fU.e.get("notchSize").top * window.innerHeight / 100;
              hU = iX({
                top: UU + cU,
                bottom: pU + cU,
                left: dU,
                right: HU
              }, QX(), eX(aU), EU)
            }
            hU !== cU && (cU = hU, aU.style.top = hU > 0 ? -hU + "px" : "")
          },
          HU = new ResizeObserver((() => {
            EU.getBoundingClientRect().height !== XU && dU()
          }));
        HU.observe(EU);
        let sU = 0;
        const hU = () => {
            dU(), cancelAnimationFrame(sU), sU = requestAnimationFrame((() => {
              sU = requestAnimationFrame(dU)
            }))
          },
          DU = (0, xU.p)(hU),
          vU = (0, nU.o)("appManagerUpdated|notchSize", hU);
        return () => {
          cancelAnimationFrame(sU), HU.disconnect(), DU(), vU(), aU.style.top = ""
        }
      }), [UU, pU])
    }
    const JX = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      yX = {
        makeReport: !0,
        makeDiscordReport: !0,
        codeEditor: !0,
        petUi: !0,
        inventory: !0,
        inviteLink: !1,
        writeOnBoard: !1,
        editBook: !1,
        editNameTag: !1,
        retentionFeatures: !1,
        customLobbyBlockEditor: !1,
        ironChestPasskeyInput: !1,
        cantCrouchIfNotFullscreen: !1,
        clientGame: !1
      };

    function kX(UU) {
      const pU = (0, Vp.y)(UU);
      return null === pU ? (0, Vp.h)(UU) : yX[pU]
    }
    const oX = (0, XU.memo)((function() {
      var UU, pU;
      const aU = (0, GU.e)(),
        EU = (0, KU.useNavigatePreserveSearch)(),
        {
          t: cU
        } = (0, lU.J)(),
        {
          loadingOverlayVisible: dU
        } = (0, fU.o)(["loadingOverlayVisible"]),
        sU = (0, Up.z)(),
        [DU, AU] = (0, XU.useState)(!1),
        [nU, VU] = (0, XU.useState)(!0),
        [bU, CU] = (0, XU.useState)(null),
        rU = (0, eU.e)();
      (0, hU.c)(Sp.e, rU);
      const TU = (0, Sp.z)(),
        qU = (0, Sp.t)(),
        RU = (0, NX.b)(),
        FU = (0, WU.h)("respawnButtonText"),
        PU = (0, WU.h)("usePlayAgainButton"),
        IU = (0, WU.h)("useRespawnButton"),
        {
          gameNameWithVariation: ZU
        } = (0, mU.l)("connectedGame"),
        xU = (0, XU.useRef)(sX.e.get("secsToRespawn")),
        zU = (0, XU.useRef)(MU.gameBridge.latest("localPlayerAlive")),
        BU = (0, XU.useRef)(sX.e.get("secsToRespawn")),
        uU = (0, XU.useRef)(sX.e.get("autoRespawn")),
        YU = (0, XU.useRef)(null);
      (0, XU.useEffect)((() => () => {
        clearInterval(YU.current)
      }), []);
      const NU = (0, XU.useRef)(0),
        LU = (0, XU.useRef)(0),
        [iU, jU] = (0, XU.useState)(!1),
        [QU, tU] = (0, XU.useState)(!1),
        JU = (0, XU.useRef)(!1),
        yU = (0, XU.useRef)(null),
        kU = UU => {
          JU.current = UU, tU(UU), UU || (clearTimeout(yU.current), yU.current = null)
        };
      (0, XU.useEffect)((() => () => {
        clearTimeout(yU.current)
      }), []);
      const oU = (0, XU.useRef)(null),
        gU = (0, XU.useRef)(null),
        wU = (0, XU.useRef)(null),
        OU = (0, XU.useRef)(null);
      tX(OU, DU), (0, WU.g)("secsToRespawn", (UU => {
        console.log("Received new secsToRespawn with", UU, "and current canRespawn value of ", uU.current), BU.current = UU, Xp()
      })), (0, WU.g)("autoRespawn", (UU => {
        console.log("Received autorespawn", UU, "current canRespawn value of ", xU.current), uU.current = UU, Xp()
      }));
      const pp = UU => {
        console.log("Updating respawn component from localPlayerAliveSet. isAlive:", UU), UU || NU.current++, zU.current = UU, Xp()
      };
      (0, mU.b)("localPlayerAliveSet", pp), (0, hU.c)(HX.A, (UU => {
        "connected" === UU && !zU.current && uU.current && xU.current <= 0 && (LU.current = 0, Hp())
      })), (0, hU.c)(uX, (() => {
        zU.current || uU.current || !sX.e.get("useRespawnButton") || (kU(!0), dp(1e3 * Math.max(xU.current, 0)), xU.current <= 0 && Hp())
      })), (0, XU.useEffect)((() => {
        const UU = MU.gameBridge.latest("localPlayerAlive");
        UU === zU.current ? (console.log("Updating respawn component from initial mount"), Xp()) : pp(UU)
      }), []), (0, XU.useEffect)((() => {
        if (DU) return fU.e.set({
          deathScreenShown: !0
        }), () => {
          fU.e.set({
            deathScreenShown: !1
          })
        }
      }), [DU]), (0, XU.useEffect)((() => {
        if (DU) {
          jU(!1);
          const UU = setTimeout((() => {
            jU(!0)
          }), 600);
          return () => {
            clearTimeout(UU)
          }
        }
        return () => {}
      }), [DU]);
      const ap = (UU, pU) => {
        if (UU.local) {
          const UU = JX[pU];
          return UU ? cU(UU) : null
        }
        const aU = nX(UU, cU);
        return aU ? cU("respawnPage:killedBy", {
          name: aU
        }) : null
      };
      (0, mU.b)("kill", (UU => {
        let {
          killer: pU,
          victim: aU,
          withItem: EU
        } = UU;
        if (!aU.local) return;
        const cU = ap(pU, EU);
        cU && CU({
          text: cU,
          deathCount: zU.current ? NU.current + 1 : NU.current
        })
      }));
      const Ep = () => {
          DU && uU.current && zU.current && iU && AU(!1)
        },
        cp = DU && uU.current && zU.current && iU && !dU;
      (0, hU.c)("usedKeyboard", (() => {
        Ep()
      })), (0, PX.e)("respawn", cp, Ep);
      const Xp = () => {
          VU(BU.current >= 3 || !uU.current), zU.current ? (clearInterval(YU.current), YU.current = null, JU.current && kU(!1), uU.current && !(0, Sp.k)() ? rU() : AU(!1)) : (AU(!0), xU.current = BU.current, rU(), console.log("Running respawn stats updated", uU.current, xU.current), uU.current && xU.current <= 0 && Hp(), clearInterval(YU.current), xU.current > 0 && (YU.current = setInterval((() => {
            xU.current = Math.max(xU.current - 1, 0), rU(), xU.current <= 0 && (clearInterval(YU.current), YU.current = null, (sX.e.get("autoRespawn") || JU.current) && Hp())
          }), 1e3)))
        },
        dp = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          JU.current && (clearTimeout(yU.current), yU.current = setTimeout((() => {
            JU.current && !zU.current && kU(!1)
          }), 5e3 + UU))
        },
        Hp = () => {
          if (Date.now() - LU.current > 1e3) {
            const UU = () => {
              MU.gameBridge.send("respawn", null), LU.current = Date.now(), dp()
            };
            sX.e.get("autoRespawn") ? UU() : (clearTimeout(yU.current), yU.current = null, (0, XX.hb)((() => {
              UU()
            }), "video_respawn"))
          } else dp()
        },
        sp = (0, XU.useMemo)((() => {
          var UU;
          return null === (UU = (0, DX.o)(ZU)) || void 0 === UU ? void 0 : UU.otherGameLinksOnRespawnPage
        }), [ZU]),
        hp = 0 === xU.current,
        Dp = (null === bU || void 0 === bU ? void 0 : bU.deathCount) === NU.current ? bU.text : null,
        vp = xX(),
        Ap = !1 === (0, ZX.l)(),
        np = null === (0, WU.h)("postMatchReport"),
        [Mp, Vp] = (0, XU.useState)(!1),
        [bp, Cp] = (0, XU.useState)(vp);
      bp !== vp ? (Cp(vp), Vp(!vp && np)) : Mp && DU && Vp(!1), (0, XU.useEffect)((() => {
        if (!Mp) return;
        const UU = setTimeout((() => {
          Vp(!1)
        }), 3e3);
        return () => {
          clearTimeout(UU)
        }
      }), [Mp]);
      const rp = vp || Mp && !DU && !zU.current || QU,
        Tp = (DU && nU || rp) && !dU,
        fp = BX(Tp, dU),
        Wp = (0, Kp.l)(kX),
        qp = sU && cp && null !== (UU = null === (pU = (0, sa.g)()) || void 0 === pU ? void 0 : pU.getBoundButton("menuConfirm")) && void 0 !== UU ? UU : null,
        lp = (UU, pU) => cU("respawnPage:actionInSeconds", {
          action: UU,
          seconds: pU
        }),
        Rp = UU => hp ? UU : lp(UU, xU.current),
        Fp = UU => {
          const pU = BU.current;
          return (0, vU.jsx)("span", {
            className: "RespawnActionLabel",
            "data-fit": pU > 0 ? lp(UU, pU) : UU,
            children: (0, vU.jsx)("span", {
              children: Rp(UU)
            })
          })
        },
        Pp = (0, vU.jsxs)(vU.Fragment, {
          children: [null === qp && (zU.current ? cU("respawnPage:pressAnywhereToContinue") : hp ? cU("respawnPage:respawning") : Rp(cU("general:respawn"))), null !== qp && (0, vU.jsx)(FX.e, {
            text: cU("controller:screensPressToContinue", {
              button: FX.f
            }),
            glyph: qp,
            className: "AutoRespawnContinueGlyph"
          })]
        });
      return (0, vU.jsx)(Oc.c, {
        showing: DU && !QU,
        globallyUniqueKey: "RespawnComponent",
        alwaysMountChildren: !0,
        children: (0, vU.jsx)(dX.d, {
          show: DU || rp,
          className: HU()({
            RespawnFramingPostMatch: rp,
            RespawnBannerTail: rp && !vp,
            RespawnOverGameResults: Ap
          }),
          "data-holds-camera-keeper": "",
          children: (0, vU.jsxs)(UX.e, {
            close: Ep,
            escDoesExit: zU.current,
            togglePointerLock: !1,
            closeOnPressBackground: !1,
            className: "RespawnBackgroundScreen",
            padLayerKind: uU.current || dU || QU ? null : "death",
            padBackCloses: !1,
            cameraKeeper: !0,
            children: [(0, AX.is99NightsCrazyGamesBundle)() && (0, vU.jsx)(cX.b, {
              onClick: hX.f,
              children: cU("homePage:backToGames")
            }), (0, vU.jsxs)("div", {
              className: "RespawnContainer",
              "data-click-sound": "off",
              onClick: Ep,
              children: [(0, vU.jsxs)("div", {
                className: "RespawnTop",
                children: [(0, vU.jsx)("div", {
                  ref: gU,
                  className: "RespawnSideSquareBannerDiv",
                  children: aU[0] > 925 && (0, IX.n)() && (0, vU.jsx)(EX.e, {
                    info: {
                      adType: "square",
                      adId: 1,
                      adAlias: "banner_respawn_1"
                    },
                    sizeInfo: {
                      parentRef: gU
                    },
                    showing: Tp,
                    covered: Wp,
                    coverPausesRefresh: !0,
                    keepsAd: fp,
                    horizontalAlign: "start",
                    extraContrastBackgroundBox: "left",
                    noFillShowBloxdAdProbability: 0
                  })
                }), (0, vU.jsx)("div", {
                  ref: OU,
                  className: "RespawnMainContent",
                  children: (0, vU.jsxs)(aX.e, {
                    level: 3,
                    surface: "page",
                    className: HU()("RespawnMainContentInner", {
                      RespawnMainContentInnerPad: sU
                    }),
                    children: [uU.current && (null === TU || void 0 === TU ? void 0 : TU({
                      secondsLeft: xU.current,
                      totalSeconds: BU.current,
                      alive: zU.current,
                      showing: DU,
                      status: Pp
                    })), uU.current && !TU && (0, vU.jsxs)("div", {
                      className: "AutoRespawnDeathInfo",
                      children: [(0, vU.jsxs)("div", {
                        className: "AutoRespawnDeathTitle FullyFancyText",
                        children: [(0, vU.jsx)(SU.d, {
                          name: "skull",
                          className: "AutoRespawnDeathIcon"
                        }), cU("respawnPage:youDied")]
                      }), (0, vU.jsx)("div", {
                        className: "AutoRespawnDeathCause FullyFancyText",
                        children: Pp
                      }), Dp && (0, vU.jsx)("div", {
                        className: "AutoRespawnStatus",
                        children: Dp
                      })]
                    }), !uU.current && (Ip = (0, vU.jsxs)(vU.Fragment, {
                      children: [(0, vU.jsxs)("div", {
                        className: HU()("RespawnPageButtons", {
                          RespawnPageButtonsVertical: !sp
                        }),
                        children: [PU && (0, vU.jsx)(cX.j, {
                          className: "RespawnPageButton",
                          padDefaultFocus: !0,
                          onClick: RU,
                          disabled: !hp || !iU,
                          touchPressOn: "pointerup",
                          children: Fp(cU("respawnPage:playAgain"))
                        }), IU && (0, vU.jsx)(cX.c, {
                          className: "RespawnPageButton",
                          onClick: Hp,
                          padDefaultFocus: !PU,
                          padBack: "sessionBasedGame:stayInLobby" === FU,
                          disabled: !hp || !iU,
                          touchPressOn: "pointerup",
                          children: Fp(cU(FU))
                        }), !(0, AX.is99NightsCrazyGamesBundle)() && (0, vU.jsx)(cX.K, {
                          className: "RespawnPageButton",
                          onClick: hX.f,
                          disabled: !hp || !iU,
                          touchPressOn: "pointerup",
                          children: Fp(cU("respawnPage:exitGame"))
                        })]
                      }), sp && (0, vU.jsxs)("div", {
                        className: "RespawnPageOtherGames",
                        children: [(0, vU.jsx)("div", {
                          className: "RespawnPanelSectionTitle",
                          children: cU("respawnPage:orTry")
                        }), (0, vU.jsx)("div", {
                          className: "RespawnPageOtherGameThumbnails",
                          children: sp.map((UU => (0, vU.jsx)(vX.d, {
                            source: {
                              type: "game",
                              gameNameWithVariation: UU
                            },
                            disabled: !hp || !iU,
                            gameWidth: "13rem",
                            hideDescription: !0,
                            hideFavourites: !0,
                            hideCcu: !0,
                            onClick: () => {
                              (0, fU.m)("inGameReplay"), EU((0, pX.e)(UU))
                            }
                          }, UU)))
                        })]
                      })]
                    }), qU ? qU(Ip, DU) : Ip), DU && (0, vU.jsx)(lX, {})]
                  })
                }), (0, vU.jsx)("div", {
                  ref: wU,
                  className: "RespawnSideSquareBannerDiv"
                })]
              }), (0, vU.jsx)("div", {
                ref: oU,
                className: "RespawnBottom",
                children: (0, IX.n)() && (0, vU.jsx)(EX.e, {
                  info: {
                    adType: "leaderboard",
                    adId: 1,
                    adAlias: "banner_respawn_2"
                  },
                  sizeInfo: {
                    parentRef: oU
                  },
                  showing: Tp,
                  covered: Wp,
                  coverPausesRefresh: !0,
                  keepsAd: fp,
                  verticalAlign: "end",
                  extraContrastBackgroundBox: "bottom",
                  noFillShowBloxdAdProbability: 1
                })
              })]
            })]
          })
        })
      });
      var Ip
    }));

    function gX(UU) {
      let {
        children: pU
      } = UU;
      return (0, mU.j)("connectedGame", (UU => UU.replay)) ? null : (0, XU.createElement)(XU.Fragment, null, pU)
    }
    var mX = aU(40552),
      wX = aU(1882),
      OX = aU(11003),
      Ud = aU(10997),
      pd = aU(10995);

    function Ed(UU) {
      let {
        children: pU
      } = UU;
      return (0, vU.jsx)("div", {
        className: "PostMatchTitleBand",
        children: pU
      })
    }

    function cd(UU) {
      let {
        view: pU
      } = UU;
      const {
        t: aU
      } = (0, lU.J)(), {
        report: EU,
        winningGroup: cU
      } = pU;
      if ("victory" === pU.result) return (0, vU.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: aU("postMatch:victory")
      });
      const XU = (0, OX.u)(pU),
        dU = null !== XU && void 0 !== XU ? XU : pU.winners[0];
      var HU;
      if ("teamWin" === EU.outcome && void 0 !== cU && void 0 === XU) return (0, vU.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, vU.jsx)(Ud.i, {
          report: EU,
          group: cU
        }), " ", aU(void 0 === (null === (HU = EU.teamLabels) || void 0 === HU ? void 0 : HU[cU.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === EU.outcome && void 0 !== dU) {
        const UU = aU("postMatch:playerWins", {
          name: dU.name
        });
        return (0, vU.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: Xd(UU),
          children: UU
        })
      }
      return (0, vU.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: aU("draw" === EU.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function Xd(UU) {
      return {
        "--nameChars": Math.max([...UU].length, 1)
      }
    }

    function dd(UU, pU) {
      var aU;
      const EU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.matchKey) && void 0 !== aU ? aU : null,
        cU = (0, XU.useRef)({
          key: null,
          at: 0
        });
      pU && null !== EU && cU.current.key !== EU && (cU.current = {
        key: EU,
        at: performance.now()
      });
      const dU = null !== UU && (0, OX.s)(UU) && cU.current.key === EU ? cU.current.at + OX.c : null,
        [HU, sU] = (0, XU.useState)(null),
        hU = null !== dU && HU !== dU && performance.now() < dU;
      return (0, XU.useEffect)((() => {
        if (null === dU || !hU) return;
        const UU = setTimeout((() => {
          sU(dU)
        }), Math.max(dU - performance.now(), 0));
        return () => {
          clearTimeout(UU)
        }
      }), [dU, hU]), {
        titleShowing: hU,
        skip: () => {
          sU(dU)
        }
      }
    }

    function Hd(UU) {
      let {
        report: pU,
        skip: aU
      } = UU;
      const EU = (0, mU.l)("players"),
        cU = (0, XU.useMemo)((() => {
          var UU;
          return (0, OX.i)(pU, null !== (UU = EU.localId) && void 0 !== UU ? UU : null)
        }), [pU, EU.localId]),
        dU = xX(),
        sU = zX();
      return (0, vU.jsx)(UX.e, {
        close: aU,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: HU()("PostMatchScreen", "PostMatchTitleScreen", `Result-${cU.result}`, {
          WithBanners: dU,
          WithSideBanner: dU && sU
        }),
        cameraKeeper: !0,
        children: (0, vU.jsx)(Ed, {
          children: (0, vU.jsx)(cd, {
            view: cU
          })
        })
      })
    }
    var sd = aU(43388),
      hd = aU(40561),
      Dd = aU(7475);
    const vd = (0, XU.lazy)((() => (0, wX.c)(Promise.all([aU.e(330), aU.e(329)]).then((() => aU(55699))), (UU => UU.PostMatchWinners)))),
      Ad = (0, XU.memo)((function() {
        var UU;
        const pU = (0, WU.h)("postMatchReport"),
          aU = (0, ZX.l)(),
          EU = (0, mX.i)(),
          cU = !0 === aU && !EU,
          [dU, HU] = (0, XU.useState)(null),
          {
            isUiHidden: sU
          } = (0, fU.o)(["isUiHidden"]),
          hU = null !== pU && cU && dU !== pU.matchKey && !sU,
          DU = null !== (UU = null === pU || void 0 === pU ? void 0 : pU.matchKey) && void 0 !== UU ? UU : null,
          AU = (0, XU.useRef)({
            key: null,
            at: 0
          });
        null !== DU && AU.current.key !== DU && (AU.current = {
          key: DU,
          at: performance.now()
        });
        const nU = (0, WU.h)("postMatchLobby"),
          MU = (0, XU.useRef)({
            lobby: null,
            at: 0
          });
        MU.current.lobby !== nU && (MU.current = {
          lobby: nU,
          at: performance.now()
        }), (0, XU.useEffect)((() => {
          null === DU ? (0, ZX.h)() : (0, ZX.d)(DU)
        }), [DU]), (0, XU.useEffect)((() => {
          null !== DU && void 0 !== aU && (0, ZX.k)(DU, aU)
        }), [DU, aU]), (0, hd.n)(hU), (0, hd.b)(hU);
        const {
          titleShowing: KU,
          skip: VU
        } = dd(pU, hU);
        return (0, vU.jsxs)(Oc.c, {
          showing: hU,
          globallyUniqueKey: "PostMatchScreen",
          children: [hU && null !== pU && KU && (0, vU.jsx)(Hd, {
            report: pU,
            skip: VU
          }), hU && null !== pU && !KU && (0, vU.jsx)(Md, {
            report: pU,
            arrivedAt: AU.current.at,
            lobbyStartsAt: nd(nU, MU.current.at),
            close: () => {
              HU(pU.matchKey)
            }
          }, pU.matchKey)]
        })
      }));

    function nd(UU, pU) {
      if (null !== UU) return UU.neverStarts ? "never" : null === UU.startsInMs ? null : pU + UU.startsInMs
    }

    function Md(UU) {
      let {
        report: pU,
        arrivedAt: aU,
        lobbyStartsAt: EU,
        close: cU
      } = UU;
      const dU = (0, mU.l)("players"),
        sU = (0, XU.useMemo)((() => {
          var UU;
          return (0, OX.i)(pU, null !== (UU = dU.localId) && void 0 !== UU ? UU : null)
        }), [pU, dU.localId]),
        hU = (0, sd.g)("number" === typeof EU ? EU : aU + 1e3 * pU.secsUntilLobby),
        DU = "number" === typeof EU,
        [AU] = (0, XU.useState)((() => performance.now())),
        nU = (0, XU.useRef)({
          soon: DU,
          at: 0
        });
      nU.current.soon !== DU && (nU.current = {
        soon: DU,
        at: performance.now()
      });
      const MU = (0, hd.i)(AU),
        KU = (0, hd.k)(nU.current.at),
        [VU, bU] = (0, XU.useState)(!1),
        CU = sU.advanced.length > 0,
        rU = xX(),
        TU = zX(),
        {
          isTouchScreen: WU
        } = (0, fU.o)(["isTouchScreen"]),
        qU = sU.winners.length > 0 && !VU,
        lU = (0, XU.useRef)(null),
        RU = (0, XU.useRef)(null);
      return Kd(lU, RU), (0, vU.jsx)(UX.e, {
        close: cU,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: HU()("PostMatchScreen", `Result-${sU.result}`, {
          WithBanners: rU,
          WithSideBanner: rU && TU,
          TouchScreen: WU
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, vU.jsxs)("div", {
          className: "PostMatchLayout",
          ref: lU,
          children: [(0, vU.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, vU.jsx)(Cd, {
              view: sU
            }), qU && (0, vU.jsx)(XU.Suspense, {
              fallback: null,
              children: (0, vU.jsx)(vd, {
                view: sU
              })
            }), (0, vU.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: RU,
              children: ["never" !== EU && (0, vU.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === EU ? (0, vU.jsx)(bd, {}) : (0, vU.jsx)(Vd, {
                  seconds: hU
                })
              }), (0, vU.jsx)(Td, {
                enabled: MU,
                settled: KU,
                close: cU,
                inLobby: void 0 !== EU,
                startingSoon: DU,
                advancedToggle: CU ? {
                  open: VU,
                  toggle: () => {
                    bU(!VU)
                  }
                } : null
              }), (0, vU.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: Dd.e
              })]
            })]
          }), (0, vU.jsx)(pd.d, {
            report: pU,
            view: sU,
            advancedOpen: VU
          })]
        })
      })
    }

    function Kd(UU, pU) {
      (0, XU.useEffect)((() => {
        const aU = UU.current,
          EU = pU.current;
        if (!aU || !EU || "undefined" === typeof ResizeObserver) return;
        const cU = new ResizeObserver((() => {
          aU.style.setProperty("--postMatchHeaderSide", `${Math.floor(EU.getBoundingClientRect().height)}px`)
        }));
        return cU.observe(EU, {
          box: "border-box"
        }), () => {
          cU.disconnect()
        }
      }), [UU, pU])
    }

    function Vd(UU) {
      let {
        seconds: pU
      } = UU;
      const {
        t: aU
      } = (0, lU.J)();
      return (0, vU.jsx)(vU.Fragment, {
        children: aU("postMatch:nextGameIn", {
          seconds: String(pU)
        })
      })
    }

    function bd() {
      const {
        t: UU
      } = (0, lU.J)();
      return (0, vU.jsx)(vU.Fragment, {
        children: UU("clientGameLobby:waiting")
      })
    }

    function Cd(UU) {
      var pU;
      let {
        view: aU
      } = UU;
      const {
        t: EU
      } = (0, lU.J)(), {
        report: cU,
        result: XU
      } = aU, dU = aU.winningGroup;
      return (0, vU.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, vU.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: EU(pd.c[XU])
        }), (0, vU.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== cU.headline && (0, vU.jsx)(DU.c, {
            text: cU.headline
          }), null === cU.headline && void 0 !== dU && (0, vU.jsxs)("span", {
            children: [(0, vU.jsx)(Ud.i, {
              report: cU,
              group: dU
            }), " ", EU(void 0 === (null === (pU = cU.teamLabels) || void 0 === pU ? void 0 : pU[dU.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === cU.headline && void 0 === dU && !cU.teams && (0, vU.jsx)(rd, {
            view: aU
          })]
        })]
      })
    }

    function rd(UU) {
      let {
        view: pU
      } = UU;
      const {
        t: aU
      } = (0, lU.J)(), {
        local: EU
      } = pU, cU = pU.rows.filter((UU => !0 !== UU.left)), XU = cU.find((UU => UU.won)), dU = cU.filter((UU => !UU.isLocal));
      if (null !== EU && EU.won) {
        var HU, sU;
        if (2 === cU.length) return (0, vU.jsx)("span", {
          children: aU("postMatch:youBeat", {
            name: null !== (HU = null === (sU = dU[0]) || void 0 === sU ? void 0 : sU.name) && void 0 !== HU ? HU : ""
          })
        });
        if (cU.length < 2) return null
      }
      return null !== EU && cU.length > 2 && (0, OX.k)(pU.report) ? (0, vU.jsxs)("span", {
        children: [aU("postMatch:yourPlace", {
          place: String((0, OX.n)(EU)),
          count: String(pU.rows.length)
        }), !EU.won && void 0 !== XU && ` \xb7 ${aU("postMatch:playerWins",{name:XU.name})}`]
      }) : void 0 !== XU ? (0, vU.jsx)("span", {
        children: aU("postMatch:playerWins", {
          name: XU.name
        })
      }) : null
    }

    function Td(UU) {
      let {
        enabled: pU,
        settled: aU,
        close: EU,
        inLobby: cU,
        startingSoon: XU,
        advancedToggle: dU
      } = UU;
      const {
        t: HU
      } = (0, lU.J)(), sU = (0, NX.b)(), hU = (0, WU.h)("usePlayAgainButton");
      return (0, vU.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== dU && (0, vU.jsxs)(cX.e, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: dU.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: dU.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, vU.jsx)(SU.d, {
            name: dU.open ? "arrow-left" : "list"
          }), " ", HU(dU.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), XU && (0, vU.jsx)(cX.j, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            aU && (YX(), EU())
          },
          analyticsClick: aU ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !pU,
          touchPressOn: "pointerup",
          children: HU("postMatch:playInLobby")
        }), !XU && (0, vU.jsx)(cX.c, {
          className: "PostMatchAction",
          onClick: () => {
            aU && (cU && YX(), EU())
          },
          analyticsClick: aU ? {
            id: "post_match.stay",
            value: cU ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !hU,
          padBack: !cU,
          disabled: !pU,
          touchPressOn: "pointerup",
          children: HU("sessionBasedGame:stayInLobby")
        }), !XU && hU && (0, vU.jsx)(cX.j, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: aU ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            aU && sU()
          },
          disabled: !pU,
          touchPressOn: "pointerup",
          children: HU("respawnPage:playAgain")
        }), (0, AX.is99NightsCrazyGamesBundle)() ? (0, vU.jsx)(cX.b, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            pU && aU && (0, hX.f)()
          },
          padDestructive: !0,
          children: HU("homePage:backToGames")
        }) : (0, vU.jsx)(cX.K, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: aU ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            aU && (0, hX.f)()
          },
          disabled: !pU,
          touchPressOn: "pointerup",
          children: HU("respawnPage:exitGame")
        })]
      })
    }
    aU(40279);
    var fd = aU(43394),
      Wd = aU(43399),
      qd = aU(40258),
      ld = aU(40270);

    function Rd(UU, pU) {
      if (null === UU || void 0 === UU || null === UU.watchingId || !UU.close) return null;
      const aU = void 0 === UU.viewedCrosshair ? null : (0, ba.i)(UU.viewedCrosshair);
      return {
        settings: null !== aU && void 0 !== aU ? aU : pU,
        gun: !0 === UU.holdsGun
      }
    }
    const Fd = (0, XU.memo)((function() {
      var UU;
      const {
        isTouchScreen: pU,
        clientEscMenuOptions: aU,
        scriptedCameraFacing: EU,
        crosshairShownOverride: cU,
        crosshairGameView: dU
      } = (0, fU.o)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), HU = (0, WU.h)("gunshotOrigin"), sU = (0, XU.useRef)(null), DU = (0, XU.useRef)(!1), [AU, nU] = (0, XU.useState)(Pd);
      (0, hU.c)("cameraZoomSet", nU), (0, XU.useEffect)((() => {
        nU(Pd())
      }), []);
      const MU = (0, mU.l)("heldItemAim"),
        KU = (0, Ca.j)(),
        VU = (0, WU.h)("_spectatorHud"),
        bU = null !== (UU = null === VU || void 0 === VU ? void 0 : VU.watchingId) && void 0 !== UU ? UU : null,
        CU = !0 === (null === VU || void 0 === VU ? void 0 : VU.close),
        rU = null === VU || void 0 === VU ? void 0 : VU.viewedCrosshair,
        TU = null === VU || void 0 === VU ? void 0 : VU.holdsGun,
        qU = (0, XU.useMemo)((() => Rd({
          watchingId: bU,
          close: CU,
          viewedCrosshair: rU,
          holdsGun: TU
        }, KU)), [bU, CU, rU, TU, KU]),
        lU = null === qU ? MU.gun : qU.gun,
        RU = null === qU ? KU : qU.settings,
        FU = (0, XU.useRef)(RU);
      FU.current = RU;
      const PU = (0, XU.useRef)(!0);
      PU.current = null === qU;
      const [IU, ZU] = (0, XU.useState)(!1);
      (0, XU.useEffect)((() => (0, Wd.e)("crosshairAccuracy", Yd)), []), (0, hU.c)("mouseState", (UU => {
        var pU;
        let {
          isDown: aU
        } = UU;
        const EU = aU && PU.current;
        DU.current = EU, null === (pU = sU.current) || void 0 === pU || pU.call(sU, EU), "shapes" === FU.current.style && ZU(EU)
      }));
      const xU = (0, qd.g)(pU, aU.touchActionButtons),
        zU = (0, fd.b)(dU, cU);
      if (null !== qU) {
        if (!1 === zU) return null
      } else {
        if (!(null !== zU && void 0 !== zU ? zU : (0, fd.e)(MU, AU > 1, xU, HU))) return null;
        if ("movement" === EU || "cursor" === EU) return null
      }
      return (0, vU.jsxs)(vU.Fragment, {
        children: [lU && (0, vU.jsx)(Sd, {
          custom: RU.forGuns && "shapes" === RU.style ? RU : null,
          touch: pU,
          watched: null !== qU
        }), !lU && (0, vU.jsx)(ld.c, {
          settings: RU,
          touch: pU,
          pressRef: sU,
          pressed: "shapes" === RU.style ? IU : DU.current
        })]
      })
    }));

    function Pd() {
      return MU.gameBridge.lookup("cameraZoom", null)
    }
    const Id = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      Zd = {
        current: null
      },
      xd = {
        current: null
      };
    let zd = 0,
      Bd = 0,
      ud = !1;

    function Yd(UU) {
      Bd = UU, Id[0].current || Zd.current || xd.current ? Gd(Nd()) : zd = UU
    }

    function Nd() {
      return ud ? 0 : Bd
    }

    function Ld(UU) {
      return ((0, fd.c)(UU) - (0, fd.c)(0)) * window.innerHeight / 100
    }

    function Gd(UU) {
      var pU;
      if (null === (pU = xd.current) || void 0 === pU || pU.call(xd, Ld(UU)), Id[0].current) {
        const pU = `${(0,fd.c)(UU)}vh`;
        Id[0].current.style.transform = `translateX(calc(0px - ${pU}))`, Id[1].current.style.transform = `translateX(calc(0px + ${pU}))`, Id[2].current.style.transform = `translateY(calc(0px - ${pU}))`, Id[3].current.style.transform = `translateY(calc(0px + ${pU}))`
      }
      Zd.current && (Zd.current.style.filter = `blur(${Math.round(UU/10)}px)`)
    }

    function Sd(UU) {
      let {
        custom: pU,
        touch: aU,
        watched: EU
      } = UU;
      const cU = (0, hU.e)("aimingOverlay", "none"),
        dU = "1.2vh",
        HU = "0.3vh";
      (0, XU.useEffect)((() => {
        zd && !ud && Gd(zd)
      }), []);
      const sU = (0, XU.useRef)(null !== pU),
        DU = (0, XU.useRef)(!1);
      return (0, XU.useLayoutEffect)((() => {
        var UU;
        (ud = EU, pU) ? null === (UU = xd.current) || void 0 === UU || UU.call(xd, Ld(Nd())): (sU.current || EU || DU.current) && Gd(Nd());
        sU.current = null !== pU, DU.current = EU
      }), [pU, EU]), (0, XU.useLayoutEffect)((() => () => {
        ud = !1
      }), []), (0, vU.jsxs)(vU.Fragment, {
        children: ["sniper" === cU && (0, vU.jsxs)("div", {
          ref: Zd,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, vU.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, vU.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, vU.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, vU.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, vU.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === cU ? 0 : 1
          },
          children: [pU && (0, vU.jsx)(ld.c, {
            settings: pU,
            touch: aU,
            spreadRef: xd
          }), !pU && (0, vU.jsxs)(vU.Fragment, {
            children: [(0, vU.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: dU,
                height: HU,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Id[0]
            }), (0, vU.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: dU,
                height: HU,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Id[1]
            }), (0, vU.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: HU,
                height: dU,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Id[2]
            }), (0, vU.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: HU,
                height: dU,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Id[3]
            })]
          })]
        })]
      })
    }
    const jd = [{
        opacity: 1,
        transform: "scale(1.5)",
        offset: 0
      }, {
        opacity: 1,
        transform: "scale(1)",
        offset: .25
      }, {
        opacity: 0,
        transform: "scale(0.85)",
        offset: 1
      }],
      ed = [{
        opacity: 1,
        transform: "scale(1.7)",
        offset: 0
      }, {
        opacity: 1,
        transform: "scale(1.1)",
        offset: .2
      }, {
        opacity: .9,
        transform: "scale(1)",
        offset: .5
      }, {
        opacity: 0,
        transform: "scale(0.85)",
        offset: 1
      }],
      Qd = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      td = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      Jd = (0, XU.memo)((function() {
        const UU = (0, XU.useRef)(null),
          pU = (0, XU.useRef)(null);

        function aU(aU) {
          var EU;
          let {
            dU: cU,
            screenPos: XU
          } = aU;
          const dU = UU.current;
          null === (EU = pU.current) || void 0 === EU || EU.cancel(), dU.classList.remove("HitmarkerCrit"), XU ? (dU.style.left = `${XU.x}%`, dU.style.top = `${XU.y}%`) : (dU.style.left = "50%", dU.style.top = "50%"), dU.style.rotate = 16 * (Math.random() - .5) + "deg", cU && dU.classList.add("HitmarkerCrit");
          const HU = dU.animate(cU ? ed : jd, cU ? td : Qd);
          pU.current = HU, HU.onfinish = () => {
            dU.classList.remove("HitmarkerCrit")
          }
        }
        return (0, hU.c)("localGunHitmarker", (UU => {
          let {
            dU: pU
          } = UU;
          aU({
            dU: pU
          })
        })), (0, hU.c)("yourAttackHit", (UU => {
          let {
            dU: pU,
            screenPos: EU
          } = UU;
          aU({
            dU: pU,
            screenPos: fU.e.get("isTouchScreen") ? EU : void 0
          })
        })), (0, hU.c)("sendHitmarker", (UU => {
          let {
            dU: pU,
            screenPos: EU
          } = UU;
          aU({
            dU: pU,
            screenPos: EU
          })
        })), (0, hU.c)("replayHitmarker", (UU => {
          let {
            dU: pU,
            screenPos: EU
          } = UU;
          aU({
            dU: pU,
            screenPos: EU
          })
        })), (0, vU.jsxs)("div", {
          ref: UU,
          className: "Hitmarker",
          children: [(0, vU.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, vU.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, vU.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, vU.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var yd = aU(13798);

    function kd() {
      const UU = (0, XU.useRef)(!0);
      return (0, hU.c)("localBlockMined", (() => {
        VE.f.play("blockMined")
      })), (0, hU.c)("yourAttackHit", (0, yd.h)((() => {
        VE.f.play("hitLanded")
      }))), (0, hU.c)("localGunHitmarker", (() => {
        VE.f.play("hitLanded")
      })), (0, hU.c)("damagedByOtherPlayer", (0, yd.h)((() => {
        VE.f.play("damageTaken")
      }))), (0, mU.b)("localPlayerAliveSet", (pU => {
        !pU && UU.current && VE.f.play("death"), UU.current = pU
      })), null
    }
    var od = aU(5197),
      gd = aU.n(od),
      md = aU(2826),
      wd = aU(2810),
      Od = aU(7096),
      UH = aU(40373),
      pH = aU(2378);
    const aH = [0, 0, 1.35, 1.2, 1.1, 1.1, 1.05],
      EH = aH[4];

    function cH(UU, pU) {
      const {
        top: aU
      } = UU.getBoundingClientRect(), EU = [], cU = UU => {
        const pU = EU.filter((pU => pU <= UU));
        return pU.length > 0 ? Math.max(...pU) : null
      };
      for (const HU of null !== (XU = null === (dU = UU.querySelector(".TextFromServer")) || void 0 === dU ? void 0 : dU.children) && void 0 !== XU ? XU : []) {
        var XU, dU;
        for (const UU of HU.getClientRects()) {
          if (0 === UU.width) continue;
          const XU = UU.bottom - aU;
          if (XU > pU) return cU(XU - UU.height / 2);
          EU.push(XU)
        }
      }
      return cU(pU)
    }

    function XH(UU) {
      const pU = parseFloat(getComputedStyle(document.documentElement).fontSize);
      return [...UU.querySelectorAll('.RightInfoRow[data-row="heading"], .RightInfoRow[data-row="own"]')].reduce(((UU, pU) => UU + pU.getBoundingClientRect().height), (parseFloat(getComputedStyle(UU).paddingTop) || 0) + .9 * pU)
    }

    function dH(UU, pU, aU) {
      UU.style[pU] !== aU && (UU.style[pU] = aU)
    }

    function HH(UU) {
      const pU = UU.querySelector(".RightInfoDivInner"),
        aU = UU.parentElement,
        EU = aU.parentElement;
      let cU = 0,
        XU = 0,
        dU = !1,
        HU = 0,
        sU = 0,
        hU = null,
        DU = 0,
        vU = 0,
        AU = 0,
        nU = "",
        MU = 0,
        KU = [],
        VU = null,
        bU = null,
        CU = null;
      const rU = () => pU.getBoundingClientRect().height,
        TU = pU => {
          cU = pU, UU.toggleAttribute("data-gaps", cU > 0), UU.toggleAttribute("data-tight", cU >= 2), UU.toggleAttribute("data-no-lead", cU >= 5), UU.toggleAttribute("data-no-gaps", cU >= 6), cU >= 2 ? UU.style.setProperty("--tight-line-height", String(aH[cU])) : UU.style.removeProperty("--tight-line-height")
        },
        fU = () => pU.hasAttribute("data-ranks"),
        WU = () => {
          cU < 2 ? aU.style.removeProperty(fp.g) : aU.style.setProperty(fp.g, `${Math.max(0,XU-aU.offsetWidth)}px`)
        },
        qU = pU => {
          dU = pU, UU.toggleAttribute("data-scrolls", pU)
        },
        lU = () => {
          null !== hU && (clearTimeout(hU), hU = null), DU = 0
        },
        RU = () => {
          lU(), TU(0), qU(!1), eU(), aU.style.removeProperty(fp.g)
        },
        FU = () => {
          const UU = DU;
          0 !== UU ? (lU(), TU(UU), WU()) : RU()
        },
        PU = (pU, aU) => cU > 0 ? pU <= aU + .5 : pU <= aU + pH.c || UU.scrollHeight <= UU.clientHeight + pH.c,
        IU = UU => {
          const pU = cU;
          let aU = DU;
          for (; aU < pU && (TU(aU), !PU(rU(), UU)); aU++);
          TU(pU), aU !== pU ? (DU = aU, hU ??= setTimeout(FU, 1e4)) : lU()
        },
        ZU = (pU, EU) => {
          dU || (vU = UU.offsetHeight - UU.clientHeight);
          const HU = EU - vU;
          if (PU(pU, HU)) return cU > 0 && IU(HU), pU;
          lU();
          let sU = pU;
          for (; !PU(sU, HU) && cU < (fU() ? 6 : 4);) cU + 1 === 2 && (XU = aU.offsetWidth), TU(cU + 1), WU(), sU = rU();
          return sU
        },
        xU = pU => pU - (UU.getBoundingClientRect().top - aU.getBoundingClientRect().top),
        zU = UU => UU.isPinned && "heading" === UU.kind,
        BU = UU => UU.isPinned && !UU.isTopOnly,
        uU = aU => {
          const EU = parseFloat(getComputedStyle(pU).paddingTop) || 0;
          let cU = EU;
          const XU = [...pU.querySelectorAll(".RightInfoRow")].map((UU => {
              const {
                height: pU
              } = UU.getBoundingClientRect(), aU = {
                element: UU,
                kind: UU.dataset.row,
                top: cU,
                height: pU,
                isPinned: !1,
                isTopOnly: !1,
                above: 0,
                below: 0
              };
              return cU += pU, aU
            })),
            dU = UU => XU.filter((pU => pU.kind === UU)),
            HU = dU("heading"),
            sU = dU("own"),
            hU = 1 === HU.length,
            DU = UU.classList.contains("NoBackground") ? [] : [...hU || fU() ? [...sU, ...HU] : [...HU, ...sU], ...dU("clock")];
          let vU = aU - (fU() ? EU : 2 * YU(XU));
          for (const UU of DU) {
            const {
              needs: pU
            } = UU.element.dataset, aU = XU.filter((aU => void 0 !== pU && aU.kind === pU && aU.top < UU.top)), EU = [UU, ...aU.slice(-1)].filter((UU => {
              let {
                isPinned: pU
              } = UU;
              return !pU
            })), cU = EU.reduce(((UU, pU) => UU + pU.height), 0);
            if (cU <= vU) {
              for (const UU of EU) UU.isPinned = !0;
              vU -= cU
            }
          }
          hU && (HU[0].isTopOnly = !sU.some((UU => UU.isPinned && UU.top > HU[0].top)));
          let AU = 0;
          for (const UU of XU) UU.above = AU, AU += zU(UU) ? UU.height : 0;
          let nU = 0;
          for (const UU of [...XU].reverse()) UU.below = nU, nU += BU(UU) ? UU.height : 0;
          return XU
        },
        YU = UU => {
          var pU;
          const aU = UU.filter((UU => {
            let {
              kind: pU
            } = UU;
            return "text" === pU
          })).map((UU => {
            let {
              height: pU
            } = UU;
            return pU
          })).sort(((UU, pU) => UU - pU));
          return null !== (pU = aU[Math.floor(aU.length / 2)]) && void 0 !== pU ? pU : 0
        },
        NU = (pU, aU) => pU.find((pU => !BU(pU) && pU.top + pU.height > aU + UU.clientHeight - pU.below + 1)),
        LU = pU => {
          var aU;
          if (bU = null, null === VU) return;
          const EU = NU(pU, VU),
            cU = EU ? VU + UU.clientHeight - EU.below - EU.top : 0;
          if (!EU || cU <= 1) return;
          const XU = null !== (aU = cH(EU.element, cU + .5)) && void 0 !== aU ? aU : 0;
          cU - XU < 2 * YU(pU) && (bU = {
            element: EU.element,
            clip: EU.height - XU
          })
        },
        GU = () => null !== VU && Math.abs(UU.scrollTop - VU) <= 1 ? VU : UU.scrollTop,
        SU = () => {
          var UU;
          const pU = dU && GU() === VU ? bU : null;
          CU && CU !== (null === pU || void 0 === pU ? void 0 : pU.element) && dH(CU, "clipPath", ""), pU && dH(pU.element, "clipPath", `inset(0px 0px ${pU.clip.toFixed(1)}px)`), CU = null !== (UU = null === pU || void 0 === pU ? void 0 : pU.element) && void 0 !== UU ? UU : null
        },
        iU = () => {
          jU(), SU()
        },
        jU = () => {
          if (0 === KU.length) return;
          const {
            scrollTop: pU,
            clientHeight: aU
          } = UU;
          for (const UU of KU) {
            const EU = zU(UU) && UU.top < pU + UU.above - 1,
              cU = BU(UU) && UU.top + UU.height > pU + aU - UU.below + 1;
            UU.element.toggleAttribute("data-displaced", EU || cU)
          }
        },
        eU = () => {
          var aU, XU;
          const HU = .9 * AU,
            sU = dU ? xU(EU.getBoundingClientRect().height) - HU : 0;
          MU = sU;
          const hU = dU ? uU(sU) : [],
            DU = null !== (aU = null === (XU = hU[0]) || void 0 === XU ? void 0 : XU.top) && void 0 !== aU ? aU : 0,
            vU = hU.reduce(((UU, pU) => UU + (pU.isPinned ? pU.height : 0)), 0);
          let nU = fU() && vU > 0 ? DU + vU : 0,
            bU = nU;
          for (const UU of hU) {
            const pU = UU.top + UU.height + UU.below;
            if (pU > sU) {
              const pU = cH(UU.element, sU - UU.below - UU.top);
              null !== pU && (nU = UU.top + pU + UU.below, bU = nU);
              break
            }
            nU = pU, bU = "gap" === UU.kind || "none" === UU.kind ? bU : pU
          }
          const CU = (6 === cU ? aH[cU] : EH) * parseFloat(getComputedStyle(pU).fontSize),
            rU = dU && bU - DU < 2 * CU - .5 && sU - DU < 4 * CU;
          UU.toggleAttribute("data-no-room", rU);
          const TU = dU && nU >= sU / 2,
            WU = Math.floor(nU + HU);
          dH(UU, "maxHeight", TU ? `${WU}px` : "");
          const qU = TU ? pU.getBoundingClientRect().height - (WU - HU) : 0,
            lU = hU.find((UU => !zU(UU) && UU.height > 0 && UU.top - UU.above >= qU)),
            RU = TU && lU ? lU.top - lU.above - qU : 0;
          dH(pU, "marginBottom", RU > 0 && RU < 2 * YU(hU) ? `${RU.toFixed(1)}px` : ""), KU = hU.filter((UU => UU.isPinned));
          for (const UU of pU.querySelectorAll("[data-pinned]")) KU.some((pU => pU.element === UU)) || (UU.removeAttribute("data-pinned"), UU.removeAttribute("data-displaced"), dH(UU, "top", ""), dH(UU, "bottom", ""));
          for (const UU of KU) UU.element.toggleAttribute("data-pinned", !0), dH(UU.element, "top", zU(UU) ? `${UU.above}px` : ""), dH(UU.element, "bottom", BU(UU) ? `${UU.below}px` : "");
          dU || (VU = null), LU(hU), iU()
        },
        QU = pU => {
          const {
            left: aU,
            right: EU,
            bottom: cU
          } = UU.getBoundingClientRect(), XU = pU.clientY >= cU - 36 && Math.abs(pU.clientX - (aU + EU) / 2) <= 36, HU = pU.target instanceof Element && pU.target.closest(".ClickableIndividualText"), {
            clientHeight: sU,
            scrollHeight: hU
          } = UU, DU = GU();
          if (!dU || !XU || HU || DU + sU >= hU - pH.c) return;
          (0, Np.o)();
          const vU = uU(MU),
            AU = NU(vU, DU),
            nU = AU ? AU.top - AU.above : 0;
          VU = Math.min(nU > DU + 2 ? nU : DU + sU / 2, hU - sU), LU(vU), UU.scrollTo({
            top: VU,
            behavior: "smooth"
          })
        },
        tU = () => {
          AU = parseFloat(getComputedStyle(document.documentElement).fontSize);
          const UU = `${window.innerWidth} ${AU} ${fU()}`;
          UU !== nU && (nU = UU, HU = 0, RU());
          let pU = rU();
          const aU = xU((0, LX.d)(EU).height);
          0 === pU || aU <= 0 || (pU === HU && aU === sU || (HU = pU, sU = aU, pU = ZU(pU, aU)), qU(!PU(pU, xU(EU.getBoundingClientRect().height) - vU)), eU())
        },
        JU = new ResizeObserver(tU);
      JU.observe(pU), JU.observe(aU), JU.observe(EU);
      let yU = 0;
      const kU = new MutationObserver((() => {
        dU && (cancelAnimationFrame(yU), yU = requestAnimationFrame(eU))
      }));
      return kU.observe(pU, {
        attributeFilter: ["style", "data-row", "data-needs"],
        characterData: !0,
        childList: !0,
        subtree: !0
      }), kU.observe(UU, {
        attributeFilter: ["class"]
      }), UU.addEventListener("click", QU), UU.addEventListener("scroll", iU, {
        passive: !0
      }), {
        layout: tU,
        clear: () => {
          UU.removeEventListener("click", QU), UU.removeEventListener("scroll", iU), JU.disconnect(), kU.disconnect(), cancelAnimationFrame(yU), RU()
        }
      }
    }
    const sH = kU.sd ? 7e7 : 7e3,
      hH = gd()("#ffffff").alpha(.5).string();

    function DH(UU) {
      const pU = (0, Od.e)(UU);
      return void 0 !== pU && "Gun" === (0, UH.itemTypeOf)(pU)
    }

    function vH(UU) {
      if (!UU) return console.error(`Killfeed colour was ${UU}`), null;
      try {
        return gd()(UU)
      } catch {
        return console.warn(`Killfeed colour ${UU} is not a colour`), null
      }
    }

    function AH(UU) {
      return (0, yd.e)(UU.id, (() => UU.local))
    }
    const nH = "MeasuringRows",
      MH = "NoRoom";

    function KH(UU) {
      const pU = UU.closest(".RightElements"),
        aU = null === pU || void 0 === pU ? void 0 : pU.querySelector(".RightInfoDivContainer"),
        EU = null === aU || void 0 === aU ? void 0 : aU.querySelector(".RightInfoDivInner[data-ranks]");
      if (!pU || !aU || !EU) return 0;
      const cU = pU.getBoundingClientRect().bottom - parseFloat(getComputedStyle(pU).paddingBottom);
      return Math.max(0, aU.getBoundingClientRect().top + XH(EU) - cU)
    }

    function VH(UU) {
      return (parseFloat(getComputedStyle(UU[0]).marginTop) || 0) + (parseFloat(getComputedStyle(UU.at(-1)).marginBottom) || 0)
    }

    function bH(UU) {
      const [pU, aU] = (0, XU.useState)(0), EU = (0, XU.useCallback)((UU => {
        const pU = () => {
            var pU, EU, cU, XU;
            UU.classList.add(nH);
            const dU = [...UU.querySelectorAll(":scope > .IndividualKillWrapper")],
              HU = dU.map((UU => UU.getBoundingClientRect()));
            let sU = HU.length > 0 ? KH(UU) : 0;
            const hU = sU > 0 ? VH(dU) : 0;
            UU.classList.remove(nH);
            const DU = Math.max(0, HU.findIndex((UU => {
                let {
                  top: pU,
                  bottom: aU
                } = UU;
                return aU > pU
              }))),
              vU = null !== (pU = null === (EU = HU[DU]) || void 0 === EU ? void 0 : EU.top) && void 0 !== pU ? pU : 0,
              AU = null !== (cU = null === (XU = HU.at(-1)) || void 0 === XU ? void 0 : XU.bottom) && void 0 !== cU ? cU : 0;
            sU > AU - vU + hU && (sU = 0);
            const nU = [];
            let MU = 1 / 0,
              KU = -1 / 0;
            for (let UU = HU.length - 1; UU >= 0; UU--) MU = Math.min(MU, HU[UU].left), KU = Math.max(KU, HU[UU].right), nU[UU] = {
              left: MU,
              right: KU
            };
            let VU = DU;
            for (; VU < HU.length;) {
              const UU = HU[VU].top - vU;
              if (UU < sU) {
                VU++;
                continue
              }
              const pU = (0, fp.n)(nU[VU].left, nU[VU].right, vU);
              if (null === pU || AU - UU <= pU - fp.e) break;
              VU++
            }
            aU(VU)
          },
          EU = document.querySelector(GX.i),
          cU = new ResizeObserver(pU);
        return EU && cU.observe(EU), pU(), {
          layout: pU,
          clear: () => {
            cU.disconnect(), aU(0)
          }
        }
      }), []), cU = (0, fp.y)(UU, EU);
      return (0, XU.useLayoutEffect)((() => {
        cU()
      })), (0, hU.c)(GX.f, cU), pU
    }
    const CH = (0, XU.memo)((function() {
        const {
          t: UU
        } = (0, lU.J)(), pU = (0, XU.useRef)([]), aU = (0, eU.e)(), [EU, cU] = (0, XU.useState)(null), dU = bH(EU), {
          isTouchScreen: sU
        } = (0, fU.o)(["isTouchScreen"]), DU = (0, Oa.d)("experimentalNewHud") && sU;
        (0, hU.c)(hp.g, aU), (0, mU.b)("kill", (function(EU) {
          var cU, XU, dU, HU, sU, hU, DU, vU, AU, nU;
          const {
            killer: KU,
            victim: VU,
            withItem: bU,
            killstreak: CU
          } = EU, rU = pU.current;
          if (rU.length >= 3) {
            const UU = rU.shift();
            clearTimeout(UU.timeout)
          }
          const TU = MU.gameBridge.latest("hiddenPlayerNames"),
            fU = (0, hp.j)(),
            WU = vH(KU.colour),
            qU = vH(VU.colour),
            lU = {
              deadName: nX(VU, UU),
              killerName: nX(KU, UU),
              isFriend: {
                killer: (0, md.e)(KU.realName, TU),
                dead: (0, md.e)(VU.realName, TU)
              },
              withItem: bU,
              wasHeadshot: null !== KU.id && null !== VU.id && null !== (cU = null === fU || void 0 === fU || null === (XU = fU.headshot) || void 0 === XU ? void 0 : XU.call(fU, KU.id, VU.id)) && void 0 !== cU && cU,
              killstreakLabel: CU >= 2 && null !== (dU = null === fU || void 0 === fU || null === (HU = fU.streakLabel) || void 0 === HU ? void 0 : HU.call(fU, CU)) && void 0 !== dU ? dU : null,
              killstreak: CU,
              isLocal: AH(KU) || AH(VU),
              timeout: setTimeout((() => {
                rU.shift(), aU()
              }), sH),
              reactId: `${null!==(sU=KU.id)&&void 0!==sU?sU:KU.shownName}|${null!==(hU=VU.id)&&void 0!==hU?hU:VU.shownName}|${Date.now()}`,
              kill: EU,
              arrivedAt: performance.now(),
              killerBackground: null !== (DU = null === WU || void 0 === WU ? void 0 : WU.alpha(.5).string()) && void 0 !== DU ? DU : hH,
              deadBackground: null !== (vU = null === qU || void 0 === qU ? void 0 : qU.alpha(.5).string()) && void 0 !== vU ? vU : hH,
              killerColour: null !== (AU = null === WU || void 0 === WU ? void 0 : WU.string()) && void 0 !== AU ? AU : null,
              deadColour: null !== (nU = null === qU || void 0 === qU ? void 0 : qU.string()) && void 0 !== nU ? nU : null
            };
          rU.push(lU), aU()
        })), (0, XU.useEffect)((() => {
          const UU = pU.current;
          return () => {
            for (; UU.length > 0;) {
              const {
                timeout: pU
              } = UU.pop();
              clearTimeout(pU)
            }
          }
        }), []);
        const AU = (0, hp.j)(),
          nU = new Set(pU.current.slice(0, dU).map((UU => {
            let {
              reactId: pU
            } = UU;
            return pU
          })));
        return (0, vU.jsx)("div", {
          ref: cU,
          className: HU()("Killfeed", {
            TouchLarge: DU
          }),
          children: pU.current.map((UU => {
            var pU, aU, EU;
            let {
              kill: cU,
              arrivedAt: XU,
              deadName: dU,
              killerName: sU,
              withItem: hU,
              wasHeadshot: DU,
              killstreak: MU,
              killstreakLabel: KU,
              isLocal: VU,
              killerBackground: bU,
              deadBackground: CU,
              killerColour: rU,
              deadColour: TU,
              reactId: fU,
              isFriend: WU
            } = UU;
            const qU = null !== (pU = null === AU || void 0 === AU || null === (aU = AU.mark) || void 0 === aU ? void 0 : aU.call(AU, cU, XU)) && void 0 !== pU ? pU : null;
            return (0, vU.jsxs)(aX.e, {
              level: 3,
              className: HU()("IndividualKillWrapper SmallTextLight", null === qU || void 0 === qU ? void 0 : qU.className, {
                Local: VU,
                [MH]: nU.has(fU)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${bU} calc(100% - 10rem), ${CU} 100%)`,
                "--killfeedKillerColour": null !== rU && void 0 !== rU ? rU : void 0,
                "--killfeedDeadColour": null !== TU && void 0 !== TU ? TU : void 0
              },
              children: [MU >= 2 && null === KU && (0, vU.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, kU.B)(MU)
              }), (0, vU.jsx)("div", {
                className: "KillfeedKillerName",
                children: sU
              }), WU.killer && (0, vU.jsx)(wd.e, {}), null !== KU && (0, vU.jsx)("div", {
                className: "KillfeedKillstreak",
                children: KU
              }), (0, vU.jsx)("div", {
                className: HU()("KillfeedItem", {
                  Gun: DH(hU)
                }),
                children: (0, vU.jsx)(NU.d, {
                  itemName: hU,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), DU ? (0, vU.jsx)(SU.d, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === qU || void 0 === qU ? void 0 : qU.tag) && (0, vU.jsx)("div", {
                className: "KillfeedTag",
                children: qU.tag
              }), (0, vU.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (EU = null === qU || void 0 === qU ? void 0 : qU.victimName) && void 0 !== EU ? EU : dU
              }), WU.dead && (0, vU.jsx)(wd.e, {})]
            }, fU)
          }))
        })
      })),
      rH = [TH()];

    function TH() {
      return {
        source: null,
        direction: null,
        tpU: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function fH(UU) {
      return rH.find((pU => null !== pU.source && pU.source === UU))
    }

    function WH(UU) {
      var pU;
      const aU = null !== (pU = fH(UU)) && void 0 !== pU ? pU : rH.find((UU => null === UU.source));
      if (aU) return aU;
      const EU = {
        source: null,
        direction: null,
        tpU: null,
        timeout: void 0,
        writtenAngle: null
      };
      return rH.push(EU), EU
    }

    function qH(UU) {
      clearTimeout(UU.timeout), UU.source = null, UU.direction = null, UU.writtenAngle = null, UU.tpU && (UU.tpU.style.rotate = "")
    }
    const lH = (0, XU.memo)((function() {
      const [, UU] = (0, XU.useReducer)((UU => UU + 1), 0);

      function pU(pU) {
        let {
          dE: aU,
          direction: EU
        } = pU;
        const cU = aU || "nonDirectional",
          XU = WH(cU);
        clearTimeout(XU.timeout), XU.source = cU, XU.direction = EU, XU.timeout = setTimeout((() => {
          qH(XU), UU()
        }), 800), UU()
      }
      return (0, hU.c)("damagedByOtherPlayer", pU), (0, hU.c)("replayDamage", (UU => {
        let {
          direction: aU
        } = UU;
        pU({
          dE: null,
          direction: aU
        })
      })), (0, mU.b)("kill", (pU => {
        let {
          killer: aU,
          victim: EU
        } = pU;
        const cU = (0, yd.e)(aU.id, (() => aU.local)) && fH(EU.id);
        cU && (qH(cU), UU())
      })), (0, XU.useEffect)((() => {
        const UU = (0, Wd.e)("turnDamageIndicators", RH);
        return () => {
          UU(), rH.forEach(qH)
        }
      }), []), (0, vU.jsx)("div", {
        className: "DirectionalDamage",
        children: rH.map(((UU, pU) => (0, vU.jsx)("div", {
          ref: pU => {
            UU.tpU = pU
          },
          className: HU()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, bp.I)(UU.direction),
            DamageIndicatorIdle: null === UU.source
          })
        }, pU)))
      })
    }));

    function RH(UU) {
      for (const pU of rH) {
        if (null === pU.source || (0, bp.I)(pU.direction)) continue;
        const aU = pU.direction - UU;
        aU !== pU.writtenAngle && (pU.writtenAngle = aU, pU.tpU.style.rotate = `${aU}rad`)
      }
    }
    var FH = aU(43407),
      PH = aU(43412);
    const IH = 20 * Math.PI / 180,
      ZH = new Map,
      xH = 25 * Math.PI / 180,
      zH = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        tpU: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let BH = null,
      uH = null,
      YH = [];

    function NH(UU, pU, aU, EU) {
      const cU = pU.width / 3.8,
        XU = (EU ? .7 : .35) * cU + 1,
        dU = (EU ? .175 : .1) * cU + 1,
        HU = pU.width / 2 - dU,
        sU = Math.sin(UU),
        hU = Math.cos(UU),
        DU = pU.left + pU.width / 2 + sU * HU,
        vU = pU.top + pU.height / 2 - hU * HU,
        AU = Math.abs(hU) * XU + Math.abs(sU) * dU,
        nU = Math.abs(sU) * XU + Math.abs(hU) * dU;
      return aU.some((UU => DU + AU > UU.left - 2 && DU - AU < UU.right + 2 && vU + nU > UU.top - 2 && vU - nU < UU.bottom + 2))
    }

    function LH(UU) {
      const pU = "combat" === UU.kind || "explosion" === UU.kind,
        aU = null !== uH && null !== UU.writtenAngle && NH(UU.writtenAngle, uH, YH, pU);
      aU !== UU.away && UU.tpU && (UU.away = aU, UU.tpU.classList.toggle("SoundCueAway", aU))
    }
    let GH = 0;

    function SH(UU) {
      var pU;
      clearTimeout(UU.timeout), null === (pU = UU.fade) || void 0 === pU || pU.cancel(), UU.fade = null, UU.kind = null, UU.writtenAngle = null, UU.away = !1, UU.tpU && (UU.tpU.className = "SoundCue SoundCueIdle", UU.tpU.style.rotate = "")
    }

    function iH(UU, pU) {
      const aU = zH.find((aU => aU.kind === UU && Math.abs((0, FH.u)(aU.direction, pU)) < xH));
      if (aU) return aU;
      const EU = zH.find((UU => null === UU.kind));
      return EU || zH.reduce(((UU, pU) => pU.shownAt < UU.shownAt ? pU : UU))
    }

    function jH(UU, pU) {
      var aU, EU, cU;
      const XU = performance.now();
      if (Math.abs((0, FH.u)(GH, pU)) < IH || XU - (null !== (aU = ZH.get(UU)) && void 0 !== aU ? aU : -1 / 0) < 250) return;
      ZH.set(UU, XU), null === (EU = BH) || void 0 === EU || EU();
      const dU = iH(UU, pU),
        HU = dU.tpU;
      HU && (clearTimeout(dU.timeout), null === (cU = dU.fade) || void 0 === cU || cU.cancel(), dU.kind = UU, dU.direction = pU, dU.shownAt = XU, HU.className = `SoundCue SoundCue-${UU}`, dU.away = !1, eH(dU, GH), LH(dU), dU.fade = HU.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), dU.timeout = setTimeout((() => {
        SH(dU)
      }), 1200))
    }

    function eH(UU, pU) {
      const aU = UU.direction - pU;
      aU !== UU.writtenAngle && UU.tpU && (UU.writtenAngle = aU, UU.tpU.style.rotate = `${aU}rad`, LH(UU))
    }

    function QH(UU) {
      GH = UU;
      for (const pU of zH) null !== pU.kind && eH(pU, UU)
    }
    const tH = (0, XU.memo)((function() {
        const UU = (0, XU.useRef)(null);
        return (0, XU.useEffect)((() => {
          const pU = UU.current,
            aU = () => {
              const {
                anywhere: UU,
                boxes: aU
              } = (0, Nc.d)();
              pU.classList.toggle("SoundDirectionsHidden", UU), uH = pU.getBoundingClientRect(), YH = aU;
              for (const pU of zH) LH(pU)
            };
          let EU = 0;
          aU(), BH = aU;
          const cU = (0, Ip.k)((() => {
              cancelAnimationFrame(EU), EU = requestAnimationFrame((() => {
                EU = requestAnimationFrame(aU)
              }))
            })),
            XU = (0, Nc.h)(aU),
            dU = new ResizeObserver(aU);
          return dU.observe(pU), () => {
            dU.disconnect(), XU(), cU(), cancelAnimationFrame(EU), BH = null, uH = null, YH = []
          }
        }), []), (0, XU.useEffect)((() => {
          const UU = (0, Wd.e)("turnSoundCues", QH),
            pU = (0, PH.d)(jH);
          return () => {
            pU(), UU(), zH.forEach(SH), ZH.clear()
          }
        }), []), (0, vU.jsx)("div", {
          ref: UU,
          className: "SoundDirections",
          children: zH.map(((UU, pU) => (0, vU.jsx)("div", {
            ref: pU => {
              UU.tpU = pU
            },
            className: "SoundCue SoundCueIdle"
          }, pU)))
        })
      })),
      JH = (0, XU.memo)((function() {
        const {
          clientEscMenuOptions: UU
        } = (0, fU.o)(["clientEscMenuOptions"]);
        return UU.showSoundDirections ? (0, vU.jsxs)(vU.Fragment, {
          children: [(0, vU.jsx)(tH, {}), (0, vU.jsx)(yH, {})]
        }) : null
      })),
      yH = (0, XU.memo)((function() {
        const [UU, pU] = (0, XU.useState)((() => {
          var UU;
          return null === (UU = MU.gameBridge.latest("localPlayerAlive")) || void 0 === UU || UU
        }));
        return (0, mU.b)("localPlayerAliveSet", pU), (0, Nc.g)(!UU), null
      }));
    var kH = aU(42612);
    const oH = (0, XU.memo)((function() {
      const {
        clientEscMenuOptions: UU
      } = (0, fU.o)(["clientEscMenuOptions"]), pU = UU.showTeamSymbols;
      return (0, XU.useEffect)((() => {
        (0, kH.d)(pU)
      }), [pU]), null
    }));
    var gH = aU(7203),
      mH = aU(43417),
      wH = aU(1715);
    const OH = {},
      Us = (0, XU.memo)((function() {
        const UU = (0, XU.useRef)({}),
          [, pU] = (0, XU.useReducer)((UU => UU + 1), 0);
        (0, hU.c)("setDirectionArrow", (aU => {
          let {
            id: EU,
            position: cU,
            style: XU,
            text: dU,
            ya: HU
          } = aU;
          const sU = UU.current,
            hU = XU || OH,
            DU = dU,
            vU = sU[EU];
          if (!vU) return sU[EU] = {
            position: cU,
            style: hU,
            text: DU,
            shouldShowDistance: HU,
            tpU: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void pU();
          const AU = !Gc()(vU.style, hU) || !Gc()(vU.text, DU) || vU.shouldShowDistance !== HU;
          vU.position = cU, vU.style = hU, vU.text = DU, vU.shouldShowDistance = HU, AU && pU()
        })), (0, hU.c)("clearDirectionArrow", (aU => {
          let {
            id: EU
          } = aU;
          const cU = UU.current;
          if (null === EU)
            for (const UU in cU) delete cU[UU];
          else delete cU[EU];
          pU()
        })), (0, XU.useEffect)((() => {
          const pU = UU.current,
            aU = (0, wH.sb)((() => {
              as(pU)
            }));
          return () => {
            aU();
            for (const UU in pU) delete pU[UU]
          }
        }), []);
        const aU = UU.current;
        return (0, vU.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(aU).map((UU => {
            var pU;
            let [EU, cU] = UU;
            const XU = null !== (pU = (0, oU.zc)(cU.style)) && void 0 !== pU ? pU : "#ffffff";
            return (0, vU.jsxs)("div", {
              ref: UU => {
                aU[EU] && (aU[EU].tpU = UU)
              },
              className: "DirectionArrow",
              style: {
                fontSize: cU.style.fontSize,
                opacity: cU.style.opacity
              },
              children: [(0, vU.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: UU => {
                  aU[EU] && (aU[EU].chevronElement = UU)
                },
                children: [(0, vU.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, vU.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, vU.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, vU.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, vU.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: XU
                    }
                  }), (0, vU.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: XU
                    }
                  })]
                })]
              }), (0, vU.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: XU,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${XU}`
                }
              }), cU.text && (0, vU.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: XU,
                  fontWeight: cU.style.fontWeight,
                  fontStyle: cU.style.fontStyle
                },
                children: (0, vU.jsx)(DU.c, {
                  text: cU.text
                })
              }), cU.shouldShowDistance && (0, vU.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: UU => {
                  aU[EU] && (aU[EU].distanceElement = UU)
                },
                style: {
                  color: XU,
                  fontWeight: cU.style.fontWeight,
                  fontStyle: cU.style.fontStyle
                }
              })]
            }, EU)
          }))
        })
      })),
      ps = .5;

    function as(UU) {
      const pU = MU.gameBridge.lookup("localPos", null),
        aU = gH.d - ps,
        EU = (0, gH.h)() - ps;
      for (const cU in UU) {
        const XU = UU[cU];
        if (!XU.tpU) continue;
        const dU = MU.gameBridge.lookup("screenPos", XU.position),
          HU = dU.x - 50,
          sU = dU.y - 50;
        dU.x === XU.lastScreenX && dU.y === XU.lastScreenY || (XU.lastScreenX = dU.x, XU.lastScreenY = dU.y, XU.tpU.style.translate = `${dU.x}vw ${dU.y}vh`, XU.chevronElement && (XU.chevronElement.style.rotate = `${kU.e.fastATan2(sU,HU)}rad`));
        const hU = Math.abs(HU) < aU && Math.abs(sU) < EU;
        if (hU !== XU.onScreen && (XU.onScreen = hU, XU.tpU.classList.toggle("DirectionArrowOnScreen", hU)), XU.shouldShowDistance && XU.distanceElement) {
          const UU = XU.position[0] - pU[0],
            aU = XU.position[1] - pU[1],
            EU = XU.position[2] - pU[2],
            cU = Math.round(Math.sqrt(UU * UU + aU * aU + EU * EU));
          (-1 === XU.lastRenderedDist || (0, mH.b)(cU, XU.lastRenderedDist, XU.lastDistUpdateTime)) && (XU.distanceElement.textContent = `${cU}m`, XU.lastRenderedDist = cU, XU.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
        }
      }
    }
    const Es = (0, XU.memo)((function(UU) {
        let {
          isTouchScreen: pU
        } = UU;
        return (0, vU.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, vU.jsx)(Hs, {}), pU && (0, vU.jsx)(rc, {})]
        })
      })),
      cs = {
        readyForNext: 0,
        running: 1
      },
      Xs = 50;

    function ds(UU) {
      console.assert(UU.state.current === cs.readyForNext);
      const pU = UU.queue.current,
        aU = UU.foreground.current;
      if (pU.length > 0 && aU) {
        const {
          toFraction: EU,
          toDuration: cU
        } = pU.shift();
        UU.state.current = cs.running, aU.style.transition = `transform ${Math.max(cU-Xs,0)}ms linear`, aU.classList.remove("Complete"), UU.timeout.current = setTimeout((() => {
          aU.style.transform = `scaleX(${EU})`, UU.timeout.current = setTimeout((() => {
            1 === EU && aU.classList.add("Complete"), UU.state.current = cs.readyForNext, ds(UU)
          }), Math.max(cU - Xs, 0))
        }), Xs)
      }
    }

    function Hs() {
      const UU = (0, XU.useRef)([]),
        pU = (0, XU.useRef)(cs.readyForNext),
        aU = (0, XU.useRef)(void 0),
        EU = (0, XU.useRef)(null),
        cU = (0, XU.useRef)({
          queue: UU,
          state: pU,
          timeout: aU,
          foreground: EU
        }),
        dU = (0, WU.f)("showProgressBar");
      if ((0, XU.useLayoutEffect)((() => (dU && pU.current === cs.readyForNext && ds(cU.current), () => {
          pU.current = cs.readyForNext, clearTimeout(aU.current), dU && (UU.current.length = 0)
        })), [dU]), (0, XU.useEffect)((() => (0, yd.l)((() => {
          clearTimeout(aU.current), pU.current = cs.readyForNext, UU.current.length = 0;
          const cU = EU.current;
          cU && (cU.style.transition = "none", cU.style.transform = "scaleX(0)", cU.classList.remove("Complete"))
        }))), []), (0, hU.c)("progressBarUpdate", (aU => {
          let {
            toFraction: EU,
            toDuration: XU
          } = aU;
          UU.current.push({
            toFraction: EU,
            toDuration: XU
          }), pU.current === cs.readyForNext && ds(cU.current)
        })), !dU) return null;
      return (0, vU.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, vU.jsx)("div", {
          className: "ProgressBarForeground",
          ref: EU,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    const ss = /[([]you[)\]]/i,
      hs = /^\s*(\d+[.)]|#\d+|\ud83e\udd47|\ud83e\udd48|\ud83e\udd49|\ud83c\udfc5)/u,
      Ds = /^[\s>\xb7\u2022]/,
      vs = /^\s*(\.{3}|\u2026)\s*$/,
      As = /[\p{L}\p{N}_]/u,
      ns = /[+-]?\d+(?:[.,:/]\d+)*/g,
      Ms = /^\d+$/,
      Ks = /^\d{1,3}(:[0-5]\d){1,2}$/;

    function Vs() {
      return {
        said: [],
        counts: new Map
      }
    }

    function bs(UU) {
      return "object" === typeof UU && null !== UU && ("entityName" in UU || "translationKey" in UU)
    }

    function Cs(UU) {
      if ("string" === typeof UU || bs(UU)) return UU;
      if ("object" !== typeof UU || null === UU) return "";
      if ((0, oU.Yb)(UU) || (0, oU.Wb)(UU) || "icon" in UU || "item" in UU) return null;
      const pU = UU.str;
      return "string" === typeof pU || bs(pU) ? pU : ""
    }

    function rs(UU) {
      const pU = Cs(UU);
      return "string" === typeof pU ? pU : null
    }

    function Ts(UU) {
      var pU;
      const aU = Cs(UU);
      if (null === aU || "string" === typeof aU) return [];
      if ("entityName" in aU) return [aU.entityName];
      return ("translationKey" in aU ? Object.values(null !== (pU = aU.params) && void 0 !== pU ? pU : {}) : []).flatMap((UU => "object" === typeof UU && null !== UU && "entityName" in UU ? [UU.entityName] : []))
    }

    function fs(UU) {
      return UU.map((UU => {
        var pU;
        const aU = Cs(UU);
        if ("string" === typeof aU) return aU;
        return ` ${(bs(aU)&&"translationKey"in aU?Object.values(null!==(pU=aU.params)&&void 0!==pU?pU:{}):[]).filter((UU=>"object"!==typeof UU)).join(" ")} `
      })).join("")
    }

    function Ws(UU) {
      return UU.flatMap((UU => {
        const pU = Cs(UU);
        return bs(pU) && "translationKey" in pU ? [pU.translationKey] : []
      })).join(" ")
    }

    function qs(UU, pU) {
      for (let cU = UU.indexOf(pU); - 1 !== cU && "" !== pU; cU = UU.indexOf(pU, cU + 1)) {
        var aU, EU;
        if (!As.test(null !== (aU = UU[cU - 1]) && void 0 !== aU ? aU : "") && !As.test(null !== (EU = UU[cU + pU.length]) && void 0 !== EU ? EU : "")) return !0
      }
      return !1
    }

    function ls(UU) {
      return [...UU.matchAll(ns)].map((pU => {
        var aU;
        const [EU] = pU, cU = null !== (aU = pU.index) && void 0 !== aU ? aU : 0;
        return {
          number: EU,
          rest: UU.slice(0, cU) + "\ue000" + UU.slice(cU + EU.length)
        }
      }))
    }

    function Rs(UU) {
      return Ks.test(UU) ? UU.split(":").reduce(((UU, pU) => 60 * UU + Number(pU)), 0) : Ms.test(UU) ? Number(UU) : NaN
    }

    function Fs(UU, pU) {
      const aU = new Map;
      pU.forEach(((pU, EU) => {
        const cU = void 0 === UU.said[EU] || UU.said[EU] === pU ? [] : ls(UU.said[EU]);
        ls(pU).forEach(((pU, EU) => {
          var XU;
          let {
            number: dU,
            rest: HU
          } = pU;
          const sU = (null === (XU = cU[EU]) || void 0 === XU ? void 0 : XU.rest) === HU ? Rs(dU) - Rs(cU[EU].number) : 0,
            hU = -1 === sU ? "down" : 1 === sU ? "up" : UU.counts.get(HU);
          hU && aU.set(HU, hU)
        }))
      })), UU.said = pU, UU.counts = aU
    }

    function Ps(UU, pU) {
      let {
        counts: aU
      } = pU;
      const EU = ls(UU).map((UU => {
        let {
          number: pU,
          rest: EU
        } = UU;
        return Ks.test(pU) ? "up" === aU.get(EU) ? 0 : /\([^)]*\uE000[^(]*\)/.test(EU) ? 2 : 3 : "down" === aU.get(EU) ? 1 : 0
      }));
      return Math.max(0, ...EU)
    }
    const Is = /\bunranked\b/i;

    function Zs(UU) {
      return "object" === typeof UU && null !== UU && "icon" in UU && "string" === typeof UU.icon ? UU.icon : null
    }

    function xs(UU) {
      var pU;
      const [aU, EU, cU] = UU, XU = Zs(cU);
      if (null === XU || 0 === Ts(aU).length || "-" !== (null === (pU = rs(EU)) || void 0 === pU ? void 0 : pU.trim())) return {};
      const dU = "Damage Reduction" === XU && Is.test(fs(UU.slice(3)));
      return {
        hasRank: !0,
        ...dU && {
          isUnranked: dU
        }
      }
    }

    function zs(UU) {
      return 2 === UU.filter((UU => {
        var pU;
        let {
          kind: aU,
          pieces: [EU]
        } = UU;
        return "heading" === aU && (null === (pU = Zs(EU)) || void 0 === pU ? void 0 : pU.endsWith(" Bed"))
      })).length && UU.some((UU => {
        let {
          hasRank: pU
        } = UU;
        return pU
      }))
    }

    function Bs(UU) {
      const pU = [
        []
      ];
      for (const aU of UU) {
        const UU = rs(aU);
        if (null === UU || !UU.includes("\n")) {
          pU[pU.length - 1].push(aU);
          continue
        }
        const EU = UU.split("\n");
        if (pU.length + EU.length > 200) return null;
        const cU = "string" === typeof aU ? null : aU;
        EU.forEach(((UU, aU) => {
          var XU;
          const dU = aU === EU.length - 1,
            HU = dU ? UU : `${UU}\n`;
          ("" !== HU || null !== cU && void 0 !== cU && null !== (XU = cU.style) && void 0 !== XU && XU.fontSize) && pU[pU.length - 1].push(cU ? {
            ...cU,
            str: HU
          } : HU), dU || pU.push([])
        }))
      }
      return pU[pU.length - 1].every((UU => "" === rs(UU))) && pU.pop(), pU
    }

    function us(UU, pU, aU, EU, cU, XU) {
      const dU = UU.map((UU => UU.find((UU => "" !== rs(UU))))),
        HU = dU.map(((UU, EU) => {
          var cU;
          return !aU[EU] && void 0 !== UU && (hs.test(pU[EU]) || Ds.test(null !== (cU = rs(UU)) && void 0 !== cU ? cU : ""))
        })),
        sU = dU.map(((UU, pU) => {
          const aU = void 0 === UU ? "" : Cs(UU);
          return HU[pU] || bs(aU) && "entityName" in aU
        }));
      let hU = EU.lastIndexOf(!0),
        DU = hU;
      if (HU[hU])
        for (; HU[DU] || vs.test(null !== (vU = pU[DU]) && void 0 !== vU ? vU : ""); DU--) {
          var vU;
          hU = EU[DU] ? DU : hU
        } else
          for (; DU >= 0 && !aU[DU] && !cU[DU];) DU--;
      const AU = aU[DU] ? -1 : DU,
        nU = sU.lastIndexOf(!0, DU);
      if (!sU[hU] || DU < 0 || -1 === nU) return {
        own: hU,
        title: AU
      };
      if (-1 !== AU) return {
        own: hU,
        title: AU,
        needs: AU === XU ? "clock" : "heading"
      };
      return XU > nU && XU < hU && pU[hU].trim() !== pU[EU.indexOf(!0)].trim() ? {
        own: hU,
        title: AU,
        needs: "clock"
      } : {
        own: -1,
        title: AU
      }
    }

    function Ys(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vs();
      const EU = Bs(UU);
      if (!EU) return Fs(aU, []), [{
        kind: "text",
        pieces: UU
      }];
      const cU = EU.map((UU => UU.flatMap(Ts))),
        XU = EU.map((UU => UU.every((UU => {
          var pU;
          return "" === (null === (pU = rs(UU)) || void 0 === pU ? void 0 : pU.trim())
        })))),
        dU = EU.map(fs),
        HU = dU.map((UU => pU.some((pU => qs(UU, pU))))),
        sU = cU.findIndex((UU => UU.length > 0)),
        hU = EU.map(((UU, pU) => {
          var aU, EU;
          return !XU[pU] && 0 === cU[pU].length && (null !== (aU = null === (EU = cU[pU + 1]) || void 0 === EU ? void 0 : EU.length) && void 0 !== aU ? aU : 0) > 0 && (pU < sU || XU[pU - 1])
        })),
        DU = hU.indexOf(!0) === hU.lastIndexOf(!0),
        vU = hU.map(((UU, pU) => UU && !(DU && HU[pU]))),
        AU = dU.map(((UU, aU) => !vU[aU] && (ss.test(UU) || pU.some((UU => cU[aU].includes(UU)))))),
        nU = AU.includes(!0) ? AU : HU.map(((UU, pU) => UU && !vU[pU])),
        MU = EU.map(((UU, pU) => `${dU[pU]}\n${Ws(UU)}`));
      Fs(aU, MU);
      const KU = MU.map(((UU, pU) => nU[pU] || cU[pU].length > 0 || hs.test(UU) ? 0 : Ps(UU, aU))),
        VU = Math.max(...KU),
        bU = VU > 0 ? KU.indexOf(VU) : -1,
        {
          own: CU,
          title: rU,
          needs: TU
        } = us(EU, dU, XU, nU, vU, bU),
        fU = XU.lastIndexOf(!1);
      return EU.map(((UU, pU) => XU[pU] ? {
        kind: pU > 0 && pU < fU && !XU[pU - 1] ? "gap" : "none",
        pieces: UU
      } : pU === CU ? {
        kind: "own",
        ...TU && {
          needs: TU
        },
        ...xs(UU),
        pieces: UU
      } : {
        kind: vU[pU] ? "heading" : pU === bU ? "clock" : pU === rU ? "heading" : "text",
        ...xs(UU),
        pieces: UU
      }))
    }

    function Ns(UU) {
      const [, pU] = (0, XU.useReducer)((UU => UU + 1), 0);
      return (0, hU.c)(hp.c, pU), (0, XU.useEffect)(pU, [pU]), (0, hp.l)() && null !== UU && zs(UU)
    }
    var Ls = aU(5262);
    const Gs = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function Ss() {
      const UU = document.documentElement;
      return WE.H.map(Tp.E).filter((pU => UU.classList.contains(pU)))
    }

    function es(UU) {
      const pU = document.documentElement;
      return pU.classList.remove(...UU), () => {
        pU.classList.add(...UU)
      }
    }

    function Qs(UU, pU, aU) {
      const EU = document.documentElement,
        cU = EU.classList.contains((0, Tp.K)("menu")),
        XU = EU.style.getPropertyValue((0, Tp.T)("menu"));
      if (!cU && "" === XU) return UU.getBoundingClientRect().left;
      const dU = pU ? (0, Ls.m)(pU) : () => {},
        HU = es(aU);
      EU.classList.remove((0, Tp.K)("menu")), EU.style.removeProperty((0, Tp.T)("menu"));
      const sU = UU.getBoundingClientRect().left;
      return HU(), dU(), cU && EU.classList.add((0, Tp.K)("menu")), "" !== XU && EU.style.setProperty((0, Tp.T)("menu"), XU), sU
    }

    function ts(UU) {
      if (Ss().length > 0) return !0;
      const pU = UU.querySelector(Ls.k);
      return null !== pU && (0, Ls.s)(pU)
    }

    function ys(UU) {
      const {
        isTouchScreen: pU
      } = (0, fU.o)(["isTouchScreen"]);
      (0, XU.useLayoutEffect)((() => {
        if (!pU) return;
        const aU = UU.current,
          EU = document.querySelector(`.${GX.t}`),
          cU = UU => {
            const pU = () => {
              const pU = UU.querySelector(Ls.k),
                EU = Ss();
              pU && (0, Ls.A)(pU, EU.length > 0, (() => es(EU)));
              const cU = `${Math.floor(Qs(UU,pU,EU)-aU.getBoundingClientRect().left-4)}px`;
              aU.style.getPropertyValue("--InGameHeaderMaxWidth") !== cU && aU.style.setProperty("--InGameHeaderMaxWidth", cU)
            };
            pU();
            const cU = new ResizeObserver(pU);
            cU.observe(UU), cU.observe(EU);
            const XU = (0, Ip.k)(pU),
              dU = () => Gs.map((UU => document.documentElement.style.getPropertyValue(UU))).join();
            let HU = dU();
            const sU = new MutationObserver((() => {
              const UU = dU();
              UU !== HU && (HU = UU, pU())
            }));
            sU.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const hU = (0, nU.o)(Tp.c, pU),
              DU = new MutationObserver((() => {
                ts(UU) && pU()
              }));
            return DU.observe(UU, {
              childList: !0,
              subtree: !0
            }), () => {
              cU.disconnect(), sU.disconnect(), DU.disconnect(), hU(), XU();
              const pU = UU.querySelector(Ls.k);
              pU && (0, Ls.m)(pU)
            }
          },
          XU = () => EU.querySelector(".TopRightIconsContainer"),
          dU = XU();
        let HU;
        if (dU) HU = cU(dU);
        else {
          const UU = new MutationObserver((() => {
            const pU = XU();
            pU && (UU.disconnect(), HU = cU(pU))
          }));
          UU.observe(EU, {
            childList: !0,
            subtree: !0
          }), HU = () => {
            UU.disconnect()
          }
        }
        return () => {
          HU(), aU.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [pU, UU])
    }
    var ks = aU(4212),
      os = aU(7392),
      gs = aU(2056),
      ms = aU(2243),
      ws = aU(2265),
      Os = aU(1484),
      Uh = aU(4101),
      ph = aU(1901);
    const ah = new Set;

    function Eh() {
      const {
        gameEntrySource: UU,
        loadingOverlayVisible: pU
      } = (0, fU.o)(["gameEntrySource", "loadingOverlayVisible"]), aU = (0, mU.j)("connectedGame", (UU => (0, Uh.f)(UU) ? UU.lobbyName : null)), EU = (0, mU.l)("localPlayerAlive"), cU = (0, mU.j)("players", (UU => null !== UU.localId && void 0 !== UU.byId[UU.localId])), [dU, HU] = (0, XU.useState)(null);
      return !pU && EU && cU && null !== aU && dU !== aU && HU(aU), (0, XU.useEffect)((() => {
        if (!(0, Uh.h)(UU) || null === dU || dU !== aU || ah.has(dU)) return;
        const pU = setTimeout((() => {
          ah.add(dU), ch(dU).catch((UU => {
            console.error("Failed to offer the world's owner as a friend", UU)
          }))
        }), 2e4);
        return () => {
          clearTimeout(pU)
        }
      }), [UU, dU, aU]), null
    }
    async function ch(UU) {
      const pU = await Os.userContextManager.getCurrentUserContext();
      let aU;
      try {
        aU = (await gs.e.getWorldOwnerFriendOffer(pU)).owner
      } catch (XU) {
        return void console.warn("Couldn't ask who owns this world", XU)
      }
      if (!aU || (0, Uh.n)(aU.name, Date.now())) return;
      const EU = aU;
      Xh(UU, (() => {
        (0, Uh.d)(ms.e.getSocialState().friends, EU.name) || ((0, Uh.l)(EU.name, Date.now()), ws.k.showWorldOwnerOffer(EU), (0, cU.reportAnalyticsClick)({
          id: "social.world_owner_offer",
          value: "shown"
        }))
      }))
    }

    function Xh(UU, pU) {
      const aU = Date.now() + 6e5;
      let EU = Date.now(),
        cU = 0;
      const XU = () => {
        const dU = Date.now(),
          HU = MU.gameBridge.latest("connectedGame");
        HU.lobbyName !== UU || dU > aU || (null === HU.websocketUrl ? EU = 1 / 0 : EU === 1 / 0 && !fU.e.get("loadingOverlayVisible") && MU.gameBridge.latest("localPlayerAlive") && (EU = dU + 2e4), cU = dU < EU || !MU.gameBridge.latest("localPlayerAlive") || fU.e.get("isUiHidden") || fU.e.get("isUiHiddenByCamera") || (0, IU.isTypingInInput)() || fU.e.get("loadingOverlayVisible") || (0, Ra.s)() || (0, ks.h)() || (0, ph.k)() ? 0 : cU + 1, cU >= 2 ? pU() : setTimeout(XU, 500))
      };
      XU()
    }
    var dh = aU(1690),
      Hh = aU(5715),
      sh = aU(851),
      hh = aU(7552),
      Dh = aU(2987),
      vh = aU(3109),
      Ah = aU(43424),
      nh = aU(5399),
      Mh = aU(4204),
      Kh = aU(4925);
    const Vh = "dailyDropInGameAnnounced";
    let bh = null,
      Ch = !1;
    async function rh(UU) {
      var pU;
      return {
        signIn: !UU.isLoggedIn() && (0, Kh.e)().length > 0 && await (0, vh.h)() && ("crazygames" !== AX.siteUsed || await (0, hh.c)(dh.nb)),
        dailyDrop: "ready" === (null === (pU = (0, nh.h)(UU.dailyDrop, (0, qX.A)())) || void 0 === pU ? void 0 : pU.kind)
      }
    }

    function Th(UU, pU) {
      var aU;
      if (null === bh || (0, Mh.n)()) return;
      const EU = UU.dailyDrop;
      if (null !== EU && bh.dailyDrop && "toast" === sh.b.daily_drop_ingame_v1 && pU >= 18e4 && "ready" === (null === (aU = (0, nh.h)(EU, (0, qX.A)())) || void 0 === aU ? void 0 : aU.kind) && qU.g.getItem(Vh) !== EU.collected.length && (0, Mh.h)()) return qU.g.setItem(Vh, EU.collected.length), (0, nh.n)("daily_drop.shown", "toast"), void ws.k.showInGamePrompt("dailyDrop");
      pU >= 12e5 && bh.signIn && !UU.isLoggedIn() && !(0, hh.d)() && (0, Mh.e)("signIn") && ws.k.showInGamePrompt("signIn")
    }

    function fh() {
      const {
        userContext: UU
      } = (0, TX.d)(), pU = (0, XU.useRef)(UU);
      pU.current = UU;
      const {
        health: aU,
        shield: EU
      } = (0, mU.l)("health");
      return Wh(aU), Wh(EU), (0, Ah.c)((() => {
        (0, Mh.s)(Date.now())
      })), (0, XU.useEffect)((() => {
        if ((0, Dh.e)()) return;
        let UU = 0;
        const aU = setInterval((() => {
          const aU = Date.now();
          "inGame" === fU.e.get("gameState") && MU.gameBridge.latest("localPlayerAlive") && !fU.e.get("loadingOverlayVisible") && !document.hidden && (0, Mh.b)(1e3);
          const EU = (0, Mh.j)();
          EU >= 18e4 && !Ch && (Ch = !0, rh(pU.current).then((UU => {
            bh = UU, UU.dailyDrop && (0, sh.g)("daily_drop_ingame_v1") && ((0, sh.k)("daily_drop_ingame_v1"), (0, Hh.reportAbTestClick)("daily_drop_ingame_v1", "prompt.exposed", "daily_drop_ingame_v1"))
          }), (UU => {
            console.error("Couldn't read who the in-game prompts may ask", UU)
          }))), UU = (0, Mh.o)(aU) ? 0 : UU + 1, UU >= 2 && Th(pU.current, EU)
        }), 1e3);
        return () => {
          clearInterval(aU)
        }
      }), []), null
    }

    function Wh(UU) {
      const pU = (0, XU.useRef)(null),
        aU = !(0, yd.g)();
      (0, XU.useEffect)((() => (0, yd.l)((() => {
        pU.current = null
      }))), []), (0, XU.useEffect)((() => {
        var EU;
        aU && null !== UU && !0 === (null === (EU = pU.current) || void 0 === EU ? void 0 : EU.own) && UU < pU.current.value && (0, Mh.s)(Date.now()), pU.current = null === UU ? null : {
          value: UU,
          own: aU
        }
      }), [UU, aU])
    }
    var qh = aU(2916);
    const lh = (0, XU.memo)((function(UU) {
        let {
          durationMs: pU,
          endsAtMs: aU
        } = UU;
        const [, EU] = (0, XU.useReducer)((UU => UU + 1), 0), cU = null === aU ? pU : Math.max(aU - Date.now(), 0);
        return (0, XU.useEffect)((() => {
          if (null === aU || cU <= 0) return;
          const UU = setTimeout(EU, cU - 1e3 * (Math.ceil(cU / 1e3) - 1));
          return () => {
            clearTimeout(UU)
          }
        })), (0, vU.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, kU.X)(cU)
        })
      })),
      Rh = (0, XU.memo)((function() {
        const UU = (0, mU.l)("localEffects");
        return (0, vU.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(UU).map((UU => {
            let [pU, {
              icon: aU,
              displayName: EU,
              durationMs: cU,
              endsAtMs: XU,
              level: dU
            }] = UU;
            return (0, vU.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, vU.jsx)(qh.d, {
                icon: aU,
                className: "EffectInfoIcon"
              }), (0, vU.jsxs)("div", {
                className: HU()("EffectInfoRightSide", {
                  Untimed: null === cU
                }),
                children: [(0, vU.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, vU.jsx)(DU.c, {
                    text: null !== EU && void 0 !== EU ? EU : pU,
                    className: "EffectInfoName SmallTextBold"
                  }), dU > 1 && (0, vU.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, kU.B)(dU)
                  })]
                }), null !== cU && (0, vU.jsx)(lh, {
                  durationMs: cU,
                  endsAtMs: XU
                })]
              })]
            }, pU)
          })), (0, vU.jsx)(oc.c, {
            placement: "bottomLeft"
          })]
        })
      }));
    var Fh = aU(3057),
      Ph = aU(7820);

    function Ih(UU) {
      let {
        className: pU,
        style: aU,
        vw: EU,
        maxPx: cU,
        children: XU
      } = UU;
      console.assert("number" === typeof EU && "number" === typeof cU, "vw and maxPx passed to Text must be numbers");
      const dU = window.innerWidth * (EU / 100) > cU ? `${cU}px` : `${EU}vw`;
      return (0, vU.jsx)("div", {
        className: pU,
        style: {
          ...aU,
          fontSize: dU
        },
        children: XU
      })
    }
    var Zh = aU(43430);

    function xh(UU) {
      let {
        tasks: pU,
        lastDisplayedTasks: aU
      } = UU;
      return (0, vU.jsx)(vU.Fragment, {
        children: Object.keys(pU).map((UU => (0, vU.jsx)(zh, {
          task: pU[UU],
          lastDisplayedAs: aU[UU]
        }, pU[UU].text)))
      })
    }

    function zh(UU) {
      let {
        task: pU,
        lastDisplayedAs: aU
      } = UU;
      const [EU, cU] = (0, XU.useState)(null !== aU && void 0 !== aU && aU.progress ? aU.progress / pU.goal : 0), [dU, HU] = (0, XU.useState)(!1), [sU, hU] = (0, XU.useState)(pU.claimed || !1);
      return (0, XU.useEffect)((() => {
        cU(pU.progress / pU.goal)
      }), [pU.progress, pU.goal]), sU ? null : (0, vU.jsxs)("div", {
        className: "Task",
        children: [(0, vU.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, vU.jsx)(Ih, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: pU.text
          })
        }), pU.progress < pU.goal ? (0, vU.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== EU ? (0, vU.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * EU + "%"
            }
          }) : null, (0, vU.jsx)("div", {
            className: "TaskProgressText",
            children: `${pU.progress}/${pU.goal}`
          })]
        }) : (0, vU.jsx)(cX.j, {
          className: "ClaimRewardButton",
          onClick: () => {
            HU(!0)
          },
          children: (0, vU.jsx)(Ih, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), dU ? (0, vU.jsx)(Bh, {
          task: pU,
          close: () => {
            pU.claimed = !0, hU(!0), HU(!1)
          }
        }) : null]
      })
    }

    function Bh(UU) {
      let {
        task: pU,
        close: aU
      } = UU;
      const [EU, cU] = (0, XU.useState)({}), [dU, HU] = (0, XU.useState)("closed");
      (0, XU.useEffect)((() => {
        let UU;
        return "animStart" === dU && (UU = setTimeout((() => {
          HU("animEnd")
        }), 700)), () => {
          clearTimeout(UU)
        }
      }), [dU]), (0, Zh.d)((() => {
        MU.gameBridge.send("completeTask", pU.text)
      }));
      const sU = (0, WU.h)("currencyAmounts");
      return (0, vU.jsxs)("div", {
        className: "RewardBackground",
        "data-click-sound": "animStart" === dU ? "off" : "on",
        onClick: () => {
          if ("animEnd" === dU)
            if (0 === pU.rewards.length) aU(), MU.gameBridge.send("completeTask", pU.text);
            else {
              const UU = {
                ...sX.e.get("currencyAmounts")
              };
              for (const pU in EU) UU[pU] = {
                ...UU[pU],
                amount: UU[pU].amount + EU[pU]
              };
              sX.e.apply({
                currencyAmounts: UU
              }), HU("closed")
            }
          else "closed" === dU && (cU(pU.rewards.pop()), HU("animStart"))
        },
        children: [(0, vU.jsx)("img", {
          className: "Chest",
          alt: "closed" !== dU ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==dU?"open":"closed"}.png`
        }), (0, vU.jsx)("div", {
          className: "Rewards",
          children: "closed" !== dU ? Object.keys(EU).map((UU => {
            const pU = null === sU || void 0 === sU ? void 0 : sU[UU];
            return !pU || pU.hidden ? null : (0, vU.jsxs)("div", {
              className: "Reward",
              children: [(0, vU.jsx)(SU.d, {
                name: pU.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: pU.iconColour
                }
              }), (0, vU.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === dU ? 0 : EU[UU]
              })]
            }, UU)
          })) : null
        }), "animStart" === dU ? (0, vU.jsx)(uh, {}) : null, (0, vU.jsx)("div", {
          className: "ChestsLeft",
          children: pU.rewards.length
        })]
      })
    }

    function uh() {
      const [UU, pU] = (0, XU.useState)(0);
      (0, XU.useEffect)((() => {
        pU(1)
      }), []);
      return (0, vU.jsx)(vU.Fragment, {
        children: Array.from({
          length: 40
        }).map(((pU, aU) => (0, vU.jsx)(SU.d, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * UU * Math.cos(aU / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * UU * Math.sin(aU / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === UU ? 1 : 0
          }
        }, aU)))
      })
    }

    function Yh() {
      setTimeout((() => {
        const UU = new Image,
          pU = new Image;
        UU.src = "/textures/miscImages/Treasure Chest open.png", pU.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    fU.e.get("requiredLibrariesLoaded") ? Yh() : nU.n.subscribe("requiredLibrariesLoaded", Yh);
    var Nh = aU(6170),
      Lh = aU(2027);

    function Gh(UU) {
      var pU, aU;
      let {
        byId: EU,
        localId: cU
      } = UU;
      return null === cU ? null : null !== (pU = null === (aU = EU[cU]) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : null
    }

    function Sh(UU) {
      let {
        lbStats: pU,
        storedState: aU = {}
      } = UU;
      const {
        userContext: EU
      } = (0, TX.d)(), cU = (0, mU.j)("players", Gh), [dU, HU] = (0, XU.useState)(aU.selectedCat || (null === pU || void 0 === pU ? void 0 : pU[0]) || null), [sU, AU] = (0, XU.useState)(aU.selectedTimeframe || "Today"), [nU, KU] = (0, XU.useState)(null);
      (0, XU.useEffect)((() => {
        null === dU && null !== pU && pU.length > 0 && HU(pU[0])
      }), [pU, dU]);
      const [VU, bU] = (0, XU.useState)(aU.seeingTop || !1), [CU, rU] = (0, XU.useState)(!1), TU = (0, XU.useRef)(null), fU = (0, XU.useCallback)((() => {
        null !== dU && null !== sU && (TU.current = {
          category: dU.value,
          timeframe: sU,
          seeTop: VU
        }, MU.gameBridge.send("requestLeaderboard", {
          category: dU.value,
          timeframe: sU,
          seeTop: VU
        }), qU(!0), PU && IU(null))
      }), [dU, sU, aU, VU]);
      (0, XU.useEffect)((() => {
        fU(), aU.selectedCat = dU, aU.selectedTimeframe = sU, aU.seeingTop = VU
      }), [dU, sU, aU, VU, fU]), (0, XU.useEffect)((() => {
        if ((null === nU || void 0 === nU ? void 0 : nU.length) > 0)
          if (VU) VU && rU(null === lU(nU));
          else {
            for (const UU of nU)
              if (1 === UU.place) return void rU(!1);
            rU(!0)
          }
      }), [nU, VU]), (0, hU.c)("leaderboardResponse", (UU => {
        let {
          category: pU,
          timeframe: aU,
          seeTop: EU,
          data: cU
        } = UU;
        const XU = TU.current;
        pU === (null === XU || void 0 === XU ? void 0 : XU.category) && aU === XU.timeframe && EU === XU.seeTop && (KU(cU), qU(!1))
      }));
      const [WU, qU] = (0, XU.useState)(!0);

      function lU(UU) {
        const pU = Gh(MU.gameBridge.latest("players"));
        for (let aU = 0; aU < UU.length; aU++)
          if (UU[aU].name === pU) return UU[aU].place;
        return null
      }
      const [RU, FU] = (0, XU.useState)(!1), [PU, IU] = (0, XU.useState)(null);
      return (0, XU.useEffect)((() => {
        if (nU && !RU) {
          const UU = lU(nU);
          null !== UU && UU < (aU.lastSeenPlayerPlace || 0) && IU(aU.lastSeenPlayerPlace - UU), FU(!0)
        }
      }), [nU, aU, RU]), (0, XU.useEffect)((() => () => {
        (null === nU || void 0 === nU ? void 0 : nU.length) > 0 && (aU.lastSeenPlayerPlace = lU(nU))
      }), [nU, aU]), EU.isLoggedIn() ? (0, vU.jsxs)(vU.Fragment, {
        children: [(0, vU.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, vU.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, vU.jsx)(Nh.d, {
              options: pU,
              value: dU,
              onChange: UU => {
                HU(UU)
              }
            })
          }), (0, vU.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, vU.jsx)(Nh.d, {
              options: kU.Nc,
              value: sU,
              onChange: UU => {
                AU(UU.label)
              }
            })
          }), CU ? (0, vU.jsx)("div", {
            className: "SeeTopText",
            "data-click-sound": "on",
            onClick: () => {
              bU(!VU)
            },
            children: VU ? "See Yourself" : "See Top"
          }) : null]
        }), (0, vU.jsx)("div", {
          className: "LBTableWrapper",
          children: WU ? (0, vU.jsx)("div", {
            className: "LoaderContainer",
            children: (0, vU.jsx)(Lh.c, {})
          }) : null === PU ? (0, vU.jsxs)("table", {
            className: "LBTable",
            children: [(0, vU.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, vU.jsxs)("tr", {
                children: [(0, vU.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, vU.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, vU.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: dU.label.toUpperCase()
                })]
              })
            }), (0, vU.jsx)("tbody", {
              children: nU.map((UU => (0, vU.jsxs)("tr", {
                className: "LBTableTR " + (UU.name === cU ? "LBTableTRYou" : ""),
                children: [(0, vU.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${UU.place}`
                }), (0, vU.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, vU.jsx)(DU.c, {
                    text: [{
                      entityName: UU.name
                    }]
                  })
                }), (0, vU.jsx)("td", {
                  className: "LBTableTD",
                  children: UU.stat
                })]
              }, UU.place)))
            })]
          }) : (0, vU.jsx)("div", {
            className: "LBIncreaseWrapper",
            "data-click-sound": "on",
            onClick: () => {
              IU(null)
            },
            children: (0, vU.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, vU.jsx)("div", {
                className: "TriangleUp"
              }), (0, vU.jsx)("div", {
                className: "LBIncreaseText",
                children: `${PU} Place${PU>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, vU.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, vU.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, vU.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var ih = aU(5301);
    const jh = (0, XU.memo)((function(UU) {
      let {
        show: pU,
        onClose: aU
      } = UU;
      (0, xU.l)();
      const EU = (0, WU.h)("_tasks"),
        cU = (0, WU.h)("_availableLeaderboards"),
        [dU, HU] = (0, XU.useState)({});
      EU && Object.keys(EU).length > 0 && 0 === Object.keys(dU).length && HU(EU);
      const [sU] = (0, XU.useState)({
        tasks: {},
        leaderboard: {}
      }), hU = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!EU && Object.keys(EU).length > 0,
          content: (0, vU.jsx)(xh, {
            tasks: EU,
            lastDisplayedTasks: dU
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === cU || void 0 === cU ? void 0 : cU.length) > 0,
          content: (0, vU.jsx)(Sh, {
            lbStats: cU,
            storedState: sU.leaderboard
          })
        }
      };

      function DU() {
        for (const UU in hU)
          if (hU[UU].getIsDefined()) return UU;
        return null
      }
      const [AU, nU] = (0, XU.useState)(DU());

      function MU() {
        HU({
          ...EU
        }), aU()
      }(0, XU.useEffect)((() => {
        AU || nU(DU())
      }), [DU()]), (0, Ph.b)(!0, AU && pU), (0, XU.useEffect)((() => {
        pU && !AU && (console.log("CLOSE"), MU())
      }), [pU, AU]);
      const [KU, VU] = (0, XU.useState)(!1);
      return (0, XU.useEffect)((() => {
        pU && AU && !KU && VU(!0)
      }), [pU, KU, AU]), (0, XU.useEffect)((() => {
        !KU && EU && "tasks" !== AU && nU("tasks")
      }), [KU, EU, AU]), (0, vU.jsx)(vU.Fragment, {
        children: AU ? (0, vU.jsx)(dX.d, {
          className: "RetentionFeaturesWrapper",
          show: pU,
          children: (0, vU.jsxs)(UX.e, {
            close: MU,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, vU.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, vU.jsx)(Qh, {}), (0, vU.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, vU.jsx)(eh, {
                  setCategory: nU,
                  menuCategories: hU,
                  selectedCat: AU
                }), (0, vU.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: hU[AU].content
                })]
              })]
            }), (0, vU.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: qa.featureFlags.useDiscord && (0, vU.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, vU.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, vU.jsx)(th, {
                    tasks: EU
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function eh(UU) {
      let {
        selectedCat: pU,
        setCategory: aU,
        menuCategories: EU
      } = UU;
      return (0, vU.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(EU).map((UU => EU[UU].getIsDefined() ? (0, vU.jsx)(aX.e, {
          level: 2,
          className: "MenuHeaderCategory " + (UU === pU ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          "data-click-sound": "on",
          onClick: () => {
            aU(UU)
          },
          children: EU[UU].Title
        }, UU) : null))
      })
    }

    function Qh() {
      const UU = (0, WU.h)("currencyAmounts");
      return (0, vU.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== UU && void 0 !== UU ? UU : {}).map((pU => {
          const aU = UU[pU];
          return aU.hidden ? null : (0, vU.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, vU.jsx)(SU.d, {
              name: aU.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: aU.iconColour
              }
            }), (0, vU.jsx)("div", {
              className: "UiCurrencyAmount",
              children: aU.amount
            })]
          }, pU)
        }))
      })
    }

    function th(UU) {
      let {
        tasks: pU
      } = UU;
      return (0, vU.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          qU.g.setItem("DiscordPressed", !0), MU.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, ih.e)("discord_visit"), "joinDiscord" in pU && nU.n.Ov("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, vU.jsx)(SU.d, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, vU.jsx)(Fh.c, {})]
      })
    }
    var Jh = aU(40185),
      yh = aU(8806),
      kh = aU(434),
      oh = aU(799),
      gh = aU(1906),
      mh = aU(4053),
      wh = aU(3272),
      Oh = aU(3370),
      UD = aU(2834),
      pD = aU(1639),
      aD = aU(43433),
      ED = aU(43435),
      cD = aU(43443);

    function XD() {
      return (0, vU.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((UU, pU) => (0, vU.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, vU.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, vU.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, vU.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, vU.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, vU.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, pU)))
      })
    }
    var dD = aU(43450),
      HD = aU(43456),
      sD = aU(3438);

    function hD(UU) {
      let {
        playersHere: pU,
        exclude: aU,
        uF: EU
      } = UU;
      const {
        t: cU
      } = (0, lU.J)(), dU = (0, sD.k)(sD.i), [HU, sU] = (0, XU.useState)([]), hU = [], DU = (UU, pU) => {
        const EU = [...aU, ...hU.map((UU => UU.player.name))];
        hU.length < 3 && !(0, ED.l)(EU, UU.name) && hU.push({
          player: UU,
          status: pU
        })
      };
      for (const XU of pU) DU((0, HD.j)(XU.name, XU.cosmetics, XU.ranks), cU("worldSocial:inThisWorld"));
      if ("loaded" === dU.state.status)
        for (const XU of dU.state.recentPlayers) XU.preview.name && !XU.preview.isError && DU({
          ...XU.preview,
          location: {
            status: "offline"
          }
        }, cU("worldSocial:playedWithYou"));
      const AU = UU => {
        sU((pU => [...pU, UU])), EU(UU).finally((() => {
          sU((pU => pU.filter((pU => pU !== UU))))
        }))
      };
      return (0, vU.jsx)(vU.Fragment, {
        children: hU.map(((UU, pU) => {
          let {
            player: aU,
            status: EU
          } = UU;
          return (0, vU.jsx)(HD.g, {
            zIndex: hU.length - pU,
            player: aU,
            status: EU,
            onSendFriendRequest: () => {
              AU(aU.name)
            },
            actions: (0, vU.jsx)(gh.g, {
              tooltipInner: (0, vU.jsx)(vU.Fragment, {
                children: cU("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, vU.jsx)(cX.c, {
                className: "FriendRequestButton",
                disabled: HU.includes(aU.name),
                ariaLabel: `${cU("recentPlayers:addFriend")} ${aU.name}`,
                onClick: () => {
                  AU(aU.name)
                },
                children: (0, vU.jsx)(SU.d, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${aU.name}`)
        }))
      })
    }
    var DD = aU(43469),
      vD = aU(3287),
      AD = aU(768),
      nD = aU(7894);
    const MD = ["auto", "auto_existing"];

    function KD(UU) {
      return MD.includes(UU)
    }

    function VD(UU) {
      let {
        justMade: pU,
        playerId: aU,
        lobbyName: EU,
        personalWorld: cU
      } = UU;
      return pU ? "auto" : !TD(aU) && bD(EU, cU) ? "auto_existing" : null
    }

    function bD(UU, pU) {
      const aU = (0, AD.fb)(UU);
      return null !== pU && (0, AD.fb)(pU) === aU || (0, nD.b)().some((UU => (0, AD.fb)(UU.name) === aU))
    }
    const CD = new Set;

    function rD(UU) {
      return `worldSocialSeen:${UU}`
    }

    function TD(UU) {
      return !UU || CD.has(UU) || !0 === qU.g.getItem(rD(UU))
    }

    function fD(UU) {
      UU && !CD.has(UU) && (CD.add(UU), qU.g.setItem(rD(UU), !0))
    }
    var WD = aU(5111),
      qD = aU(5115);

    function lD(UU) {
      let {
        show: pU,
        onClose: aU,
        opener: EU
      } = UU;
      const {
        lobbyName: dU,
        shownLobbyName: HU
      } = (0, mU.l)("connectedGame");
      return (0, XU.useEffect)((() => {
        pU && (0, cU.reportAnalyticsClick)({
          id: "world_social.open",
          value: EU
        })
      }), [pU]), (0, vU.jsx)(UX.e, {
        show: pU && null !== dU,
        close: aU,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== EU,
        children: pU && null !== dU && (0, vU.jsx)(RD, {
          lobbyName: dU,
          worldCode: null !== HU && void 0 !== HU ? HU : dU,
          onClose: aU
        }, dU)
      })
    }

    function RD(UU) {
      var pU;
      let {
        lobbyName: aU,
        worldCode: EU,
        onClose: dU
      } = UU;
      const {
        t: HU
      } = (0, lU.J)(), sU = (0, XU.useRef)(null), {
        settings: hU,
        unconfirmed: DU,
        loading: AU,
        change: nU,
        retry: MU
      } = (0, aD.i)(aU), KU = (0, ms.k)(), VU = (0, mU.l)("players"), bU = (0, mU.l)("hiddenPlayerNames"), [CU, rU] = (0, XU.useState)([]), [TU, fU] = (0, XU.useState)([]), [WU, qU] = (0, XU.useState)(!1), RU = (0, WD.e)(), FU = (0, XU.useMemo)((() => {
        var UU, pU;
        const aU = null === VU.localId ? null : null !== (UU = null === (pU = VU.byId[VU.localId]) || void 0 === pU ? void 0 : pU.name) && void 0 !== UU ? UU : null;
        return VU.ids.flatMap((UU => {
          const pU = VU.byId[UU];
          return null !== pU && void 0 !== pU && pU.name && pU.name !== aU ? [{
            name: pU.name,
            cosmetics: pU.cosmetics,
            ranks: pU.ranks
          }] : []
        }))
      }), [VU]), PU = (0, XU.useMemo)((() => (0, ED.j)(KU.friends, aU, FU.map((UU => UU.name)))), [KU.friends, aU, FU]), IU = qa.featureFlags.canSeeRealPlayerNames ? FU.filter((UU => null === (0, pD.c)(UU.name, bU))) : [], ZU = null !== hU && void 0 !== hU && hU.canManage ? hU : null, xU = null !== ZU, zU = null !== (pU = null === hU || void 0 === hU ? void 0 : hU.visibility) && void 0 !== pU ? pU : null, BU = "whitelist" === (null === ZU || void 0 === ZU ? void 0 : ZU.visibility), uU = "private" === zU || "whitelist" === zU && !xU, {
        userContext: YU
      } = (0, TX.d)();
      (0, XU.useEffect)((() => {
        xU && bD(aU, YU.getPersonalWorldLobbyName()) && fD(YU.whamm)
      }), [xU, aU, YU]);
      const NU = uU ? HU("whitelist" === zU ? "socialBar:inviteWorldManagersOnly" : xU ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        LU = null === NU;
      (0, XU.useEffect)((() => uU ? void 0 : ws.k.quietFriendAdded()), [uU]), (0, XU.useEffect)((() => ws.k.quietFriendRequests()), []);
      const GU = (0, XU.useRef)(!1);
      (0, XU.useEffect)((() => {
        const UU = sU.current,
          pU = !GU.current;
        GU.current = !0;
        const aU = null === document.activeElement || document.activeElement === document.body;
        null !== UU && void 0 !== UU && UU.contains(document.activeElement) || !pU && !aU || (0, Ja.g)() || null === UU || void 0 === UU || UU.focus({
          preventScroll: !0
        })
      }), [LU]), (0, XU.useEffect)((() => {
        const UU = UU => {
          "Escape" !== UU.key || (0, Ra.A)() || null !== document.activeElement && document.activeElement !== document.body || dU()
        };
        return document.addEventListener("keydown", UU), () => {
          document.removeEventListener("keydown", UU)
        }
      }), [dU]);
      const iU = KU.loading && 0 === KU.friends.length,
        jU = KU.friends.flatMap((UU => UU.name ? [UU.name] : [])),
        eU = CU.filter((UU => !(0, ED.l)(jU, UU))),
        QU = PU.length + 3,
        tU = eU.length + QU,
        JU = WU ? KU.requests : KU.requests.slice(0, 1),
        yU = async function(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const aU of (0, ED.o)(UU, yh.D)) {
            if (!await nU({
                whitelistAdd: aU
              }, (UU => (0, ED.t)(UU, aU, !0)), {
                quiet: pU
              })) return !1
          }
          return !0
        }, kU = async UU => {
          if (UU === zU) return;
          (0, cU.reportAnalyticsClick)({
            id: "world_social.set_mode",
            value: UU
          });
          const pU = [...vD.f.getRecentlyInvited(aU), ...TU],
            EU = "whitelist" === UU && hU ? (0, ED.f)(PU, pU, hU.whitelist) : [];
          await nU({
            setVisibility: UU
          }, (pU => ({
            ...pU,
            visibility: UU
          }))) && await yU(EU)
        }, oU = UU => {
          if (BU && ZU) return {
            on: (0, ED.l)(ZU.whitelist, UU),
            onChange: pU => {
              (0, cU.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: pU ? "on" : "off"
              }), nU(pU ? {
                whitelistAdd: [UU]
              } : {
                whitelistRemove: UU
              }, (aU => (0, ED.t)(aU, [UU], pU)))
            }
          }
        }, gU = async UU => {
          (0, cU.reportAnalyticsClick)({
            id: "world_social.invite",
            value: "friend"
          });
          const pU = () => {
            fU((pU => pU.filter((pU => pU !== UU))))
          };
          fU((pU => [...pU, UU]));
          const EU = (0, ED.p)(hU, UU);
          if ("none" !== EU) {
            const aU = yU([UU], "quiet" === EU);
            if ("required" === EU && !await aU) return void pU()
          }
          await (0, wh.n)(UU, "game", {
            announceSent: !1,
            source: "world_social"
          }) ? (vD.f.record(aU, UU), setTimeout(pU, kh.D)) : pU()
        }, wU = async (UU, pU) => {
          (0, cU.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: pU
          });
          const aU = await (0, Oh.e)(UU, "world_social");
          return (0, Oh.b)(aU, UU, {
            announceSent: !1
          }), "failed" !== aU.kind && ("sent" === aU.kind && rU((pU => (0, ED.l)(pU, UU) ? pU : [...pU, UU])), BU && await yU([UU]), !0)
        };
      return (0, vU.jsxs)(aX.e, {
        level: 3,
        surface: "panel",
        ref: sU,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: UU => {
          UU.target === UU.currentTarget && " " === UU.key && UU.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, vU.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, vU.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: HU("worldSocial:title")
          }), (0, vU.jsx)(cX.f, {
            className: "WorldSocialClose",
            onClick: dU
          })]
        }), (0, vU.jsx)(cD.c, {
          worldCode: EU,
          message: NU,
          discordInvite: (0, AX.isDiscordClient)(),
          pending: DU
        }), null === hU && !AU && (0, vU.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: MU,
          children: HU("worldSocial:loadFailed")
        }), xU && null !== zU && (0, vU.jsx)(dD.c, {
          visibility: zU,
          onPick: UU => {
            kU(UU)
          }
        }), KU.requests.length > 0 && (0, vU.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, vU.jsx)(mh.f, {
            label: (0, vU.jsxs)(vU.Fragment, {
              children: [(0, vU.jsx)(SU.d, {
                name: UD.d
              }), " ", HU("socialBar:requests")]
            }),
            meta: (0, vU.jsxs)(vU.Fragment, {
              children: [KU.requests.length, KU.requests.length === oh.p && (0, vU.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: HU("socialBar:limitReached")
              }), !WU && KU.requests.length > 1 && (0, vU.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  qU(!0)
                },
                children: HU("worldSocial:moreRequests", {
                  count: KU.requests.length - 1
                })
              })]
            })
          }), (0, vU.jsx)("div", {
            className: "PlayerRows",
            children: JU.map(((UU, pU) => (0, vU.jsx)(HD.g, {
              zIndex: JU.length - pU,
              player: UU,
              actions: (0, vU.jsxs)(vU.Fragment, {
                children: [(0, vU.jsx)(gh.g, {
                  tooltipInner: (0, vU.jsx)(vU.Fragment, {
                    children: HU("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, vU.jsx)(cX.c, {
                    className: "FriendRequestButton",
                    ariaLabel: `${HU("general:accept")} ${UU.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Oh.d)(UU.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, vU.jsx)(SU.d, {
                      name: "check"
                    })
                  })
                }), (0, vU.jsx)(gh.g, {
                  tooltipInner: (0, vU.jsx)(vU.Fragment, {
                    children: HU("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, vU.jsx)(cX.e, {
                    className: "FriendRequestButton",
                    ariaLabel: `${HU("general:decline")} ${UU.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Oh.d)(UU.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, vU.jsx)(SU.d, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${UU.name}`)))
          })]
        }), (0, vU.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, vU.jsx)(mh.f, {
            label: (0, vU.jsxs)(vU.Fragment, {
              children: [(0, vU.jsx)(SU.d, {
                name: UD.b
              }), " ", HU("socialBar:friends")]
            }),
            meta: KU.loaded && !uU ? KU.friends.length : void 0
          }), (0, vU.jsx)(DD.c, {
            label: HU("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: HU("worldSocial:addFriendPlaceholder"),
            onSubmit: async UU => await wU(UU, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), iU && (0, vU.jsx)(XD, {}), !iU && (0, vU.jsxs)(vU.Fragment, {
            children: [(0, vU.jsxs)("div", {
              className: "PlayerRows",
              children: [eU.map(((UU, pU) => (0, vU.jsx)(HD.g, {
                zIndex: tU - pU,
                player: (0, HD.j)(UU, null),
                status: HU("worldSocial:requestSent"),
                rA: oU(UU)
              }, `request:${UU}`))), !uU && PU.map(((UU, pU) => (0, vU.jsx)(HD.c, {
                zIndex: QU - pU,
                row: UU,
                rA: oU(UU.friend.name),
                canInvite: (0, ED.d)(hU) && "here" !== UU.place,
                pending: DU,
                invited: TU.includes(UU.friend.name),
                onInvite: () => {
                  gU(UU.friend.name)
                }
              }, UU.friend.name))), KU.loaded && 0 === KU.friends.length && (0, vU.jsx)(hD, {
                playersHere: IU,
                exclude: CU,
                uF: UU => wU(UU, "suggestion")
              })]
            }), BU && KU.loaded && 0 === KU.friends.length && 0 === eU.length && (0, vU.jsx)("div", {
              className: "WorldSocialEmpty",
              children: HU("worldSocial:whitelistNoFriends")
            })]
          })]
        }), RU && (0, vU.jsxs)(cX.V, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, qD.g)({
              page: "players",
              source: "invite_popup"
            }), dU()
          },
          children: [(0, vU.jsx)(SU.d, {
            name: "users-gear"
          }), " ", HU("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var FD = aU(5146);

    function PD(UU) {
      let {
        show: pU,
        onClose: aU,
        option: EU
      } = UU;
      const cU = (0, mU.j)("connectedGame", (UU => (0, FD.b)(UU) ? UU.lobbyName : null));
      return zD(cU), (0, XU.useEffect)((() => {
        pU && null !== cU && xD(cU)
      }), [pU, cU]), null !== cU ? (0, vU.jsx)(lD, {
        show: pU,
        onClose: aU,
        opener: KD(EU) ? EU : "icon"
      }) : (0, vU.jsx)(Jh.d, {
        show: pU,
        onClose: aU
      })
    }
    const ID = new Set;

    function ZD(UU) {
      return ID.has(UU) || !!qU.j.getItem(`worldSocialShown:${UU}`)
    }

    function xD(UU) {
      ID.add(UU), qU.j.setItem(`worldSocialShown:${UU}`, !0)
    }

    function zD(UU) {
      const {
        gameEntrySource: pU,
        loadingOverlayVisible: aU
      } = (0, fU.o)(["gameEntrySource", "loadingOverlayVisible"]), {
        userContext: EU
      } = (0, TX.d)(), cU = (0, mU.l)("localPlayerAlive"), dU = (0, mU.j)("players", (UU => null !== UU.localId && void 0 !== UU.byId[UU.localId])), HU = (0, VU.k)(), sU = (0, XU.useRef)(null), hU = (0, XU.useRef)(null), DU = "worldCreation" === pU, vU = EU.whamm, AU = EU.getPersonalWorldLobbyName();
      (0, XU.useEffect)((() => {
        var pU;
        null !== UU && (null === (pU = hU.current) || void 0 === pU ? void 0 : pU.lobbyName) !== UU && null !== BD(UU, DU, vU, AU) && (hU.current = (0, aD.h)(UU))
      }), [DU, UU, vU, AU]), (0, XU.useEffect)((() => {
        if (null !== UU && (!aU && cU && dU)) return HU.whenShown((() => {
          var pU;
          const aU = sU.current === UU ? null : BD(UU, DU, vU, AU);
          if (null === aU) return;
          const EU = (null === (pU = hU.current) || void 0 === pU ? void 0 : pU.lobbyName) === UU ? hU.current : (0, aD.h)(UU);
          hU.current = null, sU.current = UU, uD(EU, aU, vU, (() => {
            sU.current === UU && (sU.current = null)
          }))
        }))
      }), [HU, DU, aU, UU, cU, dU, vU, AU])
    }

    function BD(UU, pU, aU, EU) {
      return ZD(UU) ? null : VD({
        justMade: pU,
        playerId: aU,
        lobbyName: UU,
        personalWorld: EU
      })
    }

    function uD(UU, pU, aU, EU) {
      const {
        lobbyName: cU
      } = UU, XU = () => {
        iD(cU, (XU => {
          var dU;
          EU();
          const HU = "auto_existing" === pU && TD(aU);
          XU && GD(cU) && !ZD(cU) && !HU && (YD(UU) ? xD(cU) : (xD(cU), fD(aU), (0, aD.e)(UU), Kp.d.toggleDialog("inviteLink", pU), "inviteLink" !== (null === (dU = Kp.d.topDialog()) || void 0 === dU ? void 0 : dU.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
        }))
      };
      "auto" !== pU || YD(UU) ? UU.response.then((UU => {
        if (!("error" in UU)) return UU.settings.canManage ? void XU() : (xD(cU), void EU());
        EU()
      })) : XU()
    }

    function YD(UU) {
      let {
        answer: pU
      } = UU;
      return null !== pU && "settings" in pU && !pU.settings.canManage
    }
    const ND = 500,
      LD = 3e4;

    function GD(UU) {
      return "inGame" === fU.e.get("gameState") && MU.gameBridge.latest("connectedGame").lobbyName === UU
    }

    function SD() {
      return (0, Ja.g)() || fU.e.get("loadingOverlayVisible") || (0, Ra.s)()
    }

    function iD(UU, pU) {
      if (!SD()) return void pU(!0);
      const aU = performance.now() + LD;
      let EU = 0;
      const cU = () => {
        EU = SD() ? 0 : EU + 1, EU >= 2 ? pU(!0) : !GD(UU) || performance.now() > aU ? pU(!1) : setTimeout(cU, ND)
      };
      setTimeout(cU, ND)
    }
    var jD = aU(42664),
      eD = aU(6955),
      QD = aU(2728),
      tD = aU(1687),
      JD = aU(6952);

    function yD(UU, pU, aU) {
      return JD.d.overridesTexture(UU) ? JD.d.getTexture(UU, pU).url : aU
    }
    var kD = aU(15034);
    const oD = (UU, pU) => {
      (0, XU.useEffect)((() => {
        setTimeout((() => {
          UU && UU.current && UU.current.focus()
        }), 1)
      }), [pU])
    };

    function gD(UU) {
      let {
        text: pU,
        fit: aU,
        onText: EU,
        areaRef: cU,
        ...dU
      } = UU;
      const [HU, sU] = (0, XU.useState)(null);
      (0, XU.useEffect)((() => {
        sU((UU => (null === UU || void 0 === UU ? void 0 : UU.fitted) === pU ? UU : null))
      }), [pU]);
      const hU = (UU, cU) => {
        const XU = aU(UU);
        sU(cU ? {
          typed: UU,
          fitted: XU
        } : null), XU !== pU && EU(XU)
      };
      return (0, vU.jsx)("textarea", {
        ...dU,
        ref: cU,
        value: (null === HU || void 0 === HU ? void 0 : HU.fitted) === pU ? HU.typed : pU,
        onChange: UU => {
          hU(UU.target.value, (0, tD.d)(UU.nativeEvent))
        },
        onCompositionEnd: UU => {
          null !== HU && hU(UU.currentTarget.value, !1)
        }
      })
    }
    const mD = (0, XU.memo)((function(UU) {
      let {
        onClose: pU,
        fit: aU,
        onText: EU,
        textAreaRef: cU,
        fontSize: XU,
        lineHeight: dU,
        currText: HU
      } = UU;
      return (0, vU.jsxs)("div", {
        className: "WriteOnBoardWrapper",
        children: [(0, vU.jsx)("img", {
          src: yD("board_full", eD.h.BLOCK, kD),
          alt: "Board",
          className: "WriteOnBoardImg"
        }), (0, vU.jsx)(gD, {
          className: "WriteOnBoardTextArea",
          text: HU,
          fit: aU,
          onText: EU,
          areaRef: cU,
          style: {
            fontSize: `${XU}rem`,
            lineHeight: `${dU}rem`
          },
          onKeyDown: UU => {
            (0, Za.f)(UU.nativeEvent) ? UU.stopPropagation(): "Escape" !== UU.key && (UU.stopPropagation(), "Tab" === UU.key && OD(UU), (0, QD.y)(UU.code) && pU())
          },
          spellCheck: "false",
          autoComplete: "off"
        })]
      })
    }));

    function wD(UU) {
      return 1.3 * UU
    }

    function OD(UU) {
      UU.preventDefault();
      const pU = UU.target,
        {
          value: aU
        } = pU;
      let EU = pU.selectionStart,
        cU = pU.selectionEnd,
        XU = aU.slice(EU, cU);
      if (!XU.includes("\n") && !UU.shiftKey) return void document.execCommand("insertText", !1, "\t");
      for (; EU > 0 && "\n" !== aU[EU - 1];) EU--;
      const dU = "\n" === aU[cU - 1];
      dU && cU--, XU = aU.slice(EU, cU);
      const HU = XU.split("\n").map((pU => UU.shiftKey ? pU.replace(/^\t/, "") : "\t" + pU)).join("\n");
      if (UU.shiftKey && aU.slice(EU, cU) === HU) return;
      let {
        selectionStart: sU
      } = pU;
      pU.setSelectionRange(EU, cU), sU > EU && (!UU.shiftKey || "\t" === XU[0]) && (sU += UU.shiftKey ? -1 : 1), cU = EU + HU.length + (dU ? 1 : 0), document.execCommand("insertText", !1, HU), pU.setSelectionRange(sU, cU)
    }

    function Uv(UU, pU) {
      const aU = jD.c[UU];
      if (!pU) return aU.uiFontSize;
      const {
        numLines: EU,
        charsPerLine: cU
      } = (0, jD.C)(pU.width, pU.height, UU);
      return aU.uiFontSize * Math.min(aU.charsPerLine / cU, aU.numLines / EU)
    }

    function pv(UU, pU, aU) {
      return aU ? (0, jD.t)(UU, pU, aU.width, aU.height) : (0, jD.j)(UU, pU)
    }

    function av(UU) {
      let {
        pos: pU,
        noticeboardSpan: aU,
        text: EU,
        typed: XU,
        textSize: dU,
        openedWith: HU
      } = UU;
      aU && EU === HU.text && dU === HU.textSize || (XU !== HU.text && (0, cU.reportAnalyticsClick)({
        id: "writeable_item.written",
        value: aU ? "noticeboard" : "board"
      }), MU.gameBridge.send("writeOnBoard", {
        pos: pU,
        text: EU,
        Mh: (0, jD.x)(HU.text),
        textSize: dU
      }))
    }
    const Ev = (0, XU.memo)((function(UU) {
        var pU, aU, EU;
        let {
          show: cU,
          onOpen: dU,
          onClose: HU
        } = UU;
        const [sU, hU] = (0, XU.useState)(null), DU = (0, XU.useRef)(null), AU = UU => {
          DU.current = UU, hU(UU)
        }, nU = (0, XU.useCallback)((() => {
          const UU = DU.current;
          DU.current = null, UU && av(UU)
        }), []);
        (0, XU.useLayoutEffect)((() => cU ? nU : void 0), [cU, nU]), (0, mU.b)("boardEditRequested", (UU => {
          var pU, aU;
          if (!qa.featureFlags.canSeePlayerWrittenText) return;
          if (cU) return void HU();
          if (null === UU) return;
          const {
            pos: EU,
            noticeboardSpan: XU,
            text: sU
          } = UU, hU = null !== (pU = null !== (aU = UU.textSize) && void 0 !== aU ? aU : qU.g.getItem("lastBoardTextSize")) && void 0 !== pU ? pU : 0;
          AU({
            pos: EU,
            noticeboardSpan: XU,
            text: sU,
            typed: sU,
            textSize: hU,
            openedWith: {
              text: sU,
              textSize: hU
            }
          }), qU.g.setItem("lastBoardTextSize", hU), dU()
        }));
        const MU = (0, XU.useRef)(null);
        oD(MU, cU), (0, Fa.o)(MU, {
          kind: "sign",
          submit: HU
        });
        const KU = (0, XU.useRef)(null);
        (0, XU.useLayoutEffect)((() => {
          if (cU) return (0, Ga.b)((UU => {
            var pU;
            let {
              top: aU
            } = UU;
            null === (pU = KU.current) || void 0 === pU || pU.style.setProperty("--visible-top", `${aU}px`)
          }))
        }), [cU]), (0, oa.b)("WriteOnBoardOpen", cU);
        const VU = null !== (pU = null === sU || void 0 === sU ? void 0 : sU.textSize) && void 0 !== pU ? pU : 0,
          bU = Uv(VU, null !== (aU = null === sU || void 0 === sU ? void 0 : sU.noticeboardSpan) && void 0 !== aU ? aU : null),
          CU = wD(bU);
        return (0, vU.jsxs)(UX.e, {
          className: "WriteOnBoardBg WriteOnBoardWithTextSize",
          close: HU,
          escDoesExit: !0,
          show: cU,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, vU.jsx)(mD, {
            onClose: HU,
            fit: UU => pv(UU, VU, sU.noticeboardSpan),
            onText: UU => {
              AU({
                ...sU,
                text: UU,
                typed: UU
              })
            },
            textAreaRef: MU,
            fontSize: bU,
            lineHeight: CU,
            currText: null !== (EU = null === sU || void 0 === sU ? void 0 : sU.text) && void 0 !== EU ? EU : ""
          }), (0, vU.jsxs)("div", {
            className: "WriteOnBoardTextSize",
            ref: KU,
            onMouseDown: UU => {
              UU.preventDefault()
            },
            children: [(0, vU.jsx)("div", {
              className: "WriteOnBoardTextSizeHeader SmallTextBold",
              children: "Text Size"
            }), (0, vU.jsx)("div", {
              className: "WriteOnBoardTextSizeButtons",
              children: ["Small", "Medium", "Large"].map(((UU, pU) => (0, vU.jsx)(cX.c, {
                className: "WriteOnBoardTextSizeButton",
                onClick: () => {
                  var UU;
                  UU = pU, AU({
                    ...sU,
                    textSize: UU,
                    text: pv(sU.typed, UU, sU.noticeboardSpan)
                  }), qU.g.setItem("lastBoardTextSize", UU)
                },
                disabled: VU === pU,
                children: UU
              }, UU)))
            })]
          })]
        })
      })),
      cv = (0, XU.memo)((function(UU) {
        let {
          show: pU,
          onOpen: aU,
          onClose: EU
        } = UU;
        const [dU, HU] = (0, XU.useState)(""), sU = (0, XU.useRef)(""), DU = () => {
          EU(), dU !== sU.current && (0, cU.reportAnalyticsClick)({
            id: "writeable_item.written",
            value: "name_tag"
          }), MU.gameBridge.send("writeNameTag", dU)
        };
        (0, hU.c)("EditNameTag", (UU => {
          qa.featureFlags.canSeePlayerWrittenText && null !== UU && (HU(UU), sU.current = UU, aU())
        }));
        const AU = (0, XU.useRef)(null);
        oD(AU, pU), (0, Fa.o)(AU, {
          kind: "nameTag",
          submit: DU
        });
        const nU = jD.L.nameTag.uiFontSize,
          KU = wD(nU);
        return (0, vU.jsxs)(UX.e, {
          className: "WriteOnBoardBg",
          close: DU,
          escDoesExit: !0,
          show: pU,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, vU.jsx)("div", {
            className: "NameTagTrim",
            children: (0, vU.jsx)(mD, {
              onClose: DU,
              fit: UU => (0, jD.u)(UU.replaceAll("\n", ""), "nameTag"),
              onText: HU,
              textAreaRef: AU,
              fontSize: nU,
              lineHeight: KU,
              currText: dU
            })
          }), (0, vU.jsx)(cX.c, {
            onClick: DU,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var Xv = aU(789),
      dv = aU(23252);

    function Hv(UU, pU, aU, EU, cU) {
      const XU = (0, Xv.N)(UU);
      return XU[pU] = aU, {
        pages: XU,
        title: EU,
        published: cU
      }
    }
    class sv {
      constructor(UU) {
        this.read = UU, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(UU) {
        this.clearTimer(), this.sentKey = JSON.stringify(UU), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(UU) {
        const pU = this.sentAt + 600 - Date.now();
        pU <= 0 ? this.sendIfChanged(UU) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), pU))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(UU) {
        this.clearTimer();
        const pU = JSON.stringify(UU);
        this.opening || pU === this.sentKey || (this.sentKey = pU, this.sentSinceOpen = !0, this.sentAt = Date.now(), MU.gameBridge.send("writeBook", UU))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }

    function hv(UU) {
      let {
        pages: pU,
        title: aU
      } = UU;
      return JSON.stringify([pU, aU])
    }
    const Dv = (0, XU.memo)((function(UU) {
      let {
        show: pU,
        onOpen: aU,
        onClose: EU
      } = UU;
      const [dU, HU] = (0, XU.useState)(""), [sU, DU] = (0, XU.useState)(0), [AU, nU] = (0, XU.useState)(!1), [MU, KU] = (0, XU.useState)((0, Xv.N)([])), [VU, bU] = (0, XU.useState)("Title"), [CU, rU] = (0, XU.useState)(!0), TU = () => Hv(MU, sU, dU, VU, !CU), fU = (0, XU.useRef)(TU), WU = (0, XU.useRef)(""), [qU] = (0, XU.useState)((() => new sv((() => fU.current()))));
      (0, XU.useLayoutEffect)((() => {
        fU.current = TU, qU.rendered()
      })), (0, XU.useEffect)((() => {
        if (!pU) return;
        const UU = () => {
            "hidden" === document.visibilityState && qU.saveNow()
          },
          aU = () => {
            qU.saveNow()
          };
        return document.addEventListener("visibilitychange", UU), window.addEventListener("pagehide", aU), () => {
          document.removeEventListener("visibilitychange", UU), window.removeEventListener("pagehide", aU), qU.saveNow(), hv(fU.current()) !== WU.current && (0, cU.reportAnalyticsClick)({
            id: "writeable_item.written",
            value: "book"
          })
        }
      }), [pU, qU]);
      (0, hU.c)("gameConnectionResumed", (() => {
        qU.resumed()
      })), (0, hU.c)("EditBook", (UU => {
        let {
          pages: pU,
          title: EU,
          isPublished: cU
        } = UU;
        if (qa.featureFlags.canSeePlayerWrittenText)
          if (null !== pU) {
            var XU, dU;
            const UU = Hv(pU, 0, null !== (XU = pU[0]) && void 0 !== XU ? XU : "", EU, cU);
            qU.opened(UU), WU.current = hv(UU), KU(pU), HU(null !== (dU = pU[0]) && void 0 !== dU ? dU : ""), bU(EU), DU(0), nU(!1), rU(!cU), aU()
          } else KU((0, Xv.N)([]))
      }));
      const lU = (0, XU.useRef)(null),
        RU = (0, XU.useRef)(null);
      oD(lU, pU), (0, Fa.o)(lU, {
        kind: "book"
      }), (0, Fa.o)(RU, {
        kind: "DH"
      });
      const FU = jD.L.book.uiFontSize,
        PU = wD(FU),
        IU = UU => {
          AU && (MU[sU] = dU, nU(!1)), HU(MU[UU]), DU(UU)
        };
      return (0, vU.jsxs)(UX.e, {
        className: "WriteOnBoardBg",
        close: () => {
          qU.saveNow(), EU()
        },
        escDoesExit: !0,
        show: pU,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, vU.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, vU.jsx)(gD, {
            className: "BookTitleTextArea SmallTextLight",
            text: VU,
            fit: UU => (0, jD.u)(UU, "DH"),
            onText: bU,
            areaRef: RU,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${PU}rem`
            },
            onKeyDown: UU => {
              CU && UU.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            readOnly: !CU
          }), (0, vU.jsx)("img", {
            src: yD("book_page", eD.h.ITEM, dv),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, vU.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, vU.jsx)(gD, {
              className: "WriteOnBookPageTextArea",
              text: dU,
              fit: UU => (0, jD.u)(UU, "book"),
              onText: UU => {
                HU(UU), nU(!0)
              },
              areaRef: lU,
              style: {
                fontSize: `${FU}rem`,
                lineHeight: `${PU}rem`
              },
              onKeyDown: UU => {
                CU && UU.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              readOnly: !CU
            })
          })]
        }), (0, vU.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, vU.jsx)(cX.c, {
            disabled: 0 === sU,
            onClick: () => {
              IU(sU - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, vU.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, vU.jsx)(cX.c, {
            disabled: 9 === sU,
            onClick: () => {
              IU(sU + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, vU.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, vU.jsx)(cX.c, {
            onClick: () => {
              rU(!CU), qU.save({
                ...TU(),
                published: CU
              })
            },
            className: "BookNavButton",
            children: CU ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var vv = aU(5131),
      Av = aU(13753);

    function nv(UU) {
      let {
        show: pU,
        buttons: aU
      } = UU;
      const {
        t: EU
      } = (0, lU.J)(), cU = (0, XU.useRef)(null);
      return (0, XU.useEffect)((() => {
        var UU, aU;
        const EU = pU ? (0, vv.v)() : null;
        if (!EU || !(0, Up.m)()) return;
        const XU = (0, vv.k)().findIndex((UU => UU.id === EU));
        (0, Av.l)(null !== (UU = null === (aU = cU.current) || void 0 === aU ? void 0 : aU.children[XU]) && void 0 !== UU ? UU : null)
      }), [pU]), 0 === aU.length ? null : (0, vU.jsx)("div", {
        ref: cU,
        className: HU()("ClientGameInventoryButtons", {
          [dX.e]: !pU
        }),
        onPointerDown: UU => {
          UU.stopPropagation()
        },
        onPointerUp: UU => {
          UU.stopPropagation()
        },
        children: aU.map((UU => {
          const pU = EU(UU.labelKey);
          return (0, vU.jsxs)(cX.j, {
            className: UU.className,
            disabled: UU.disabled,
            onClick: () => {
              (0, vv.p)(UU)
            },
            ariaLabel: UU.iconOnly ? pU : void 0,
            title: UU.iconOnly ? pU : void 0,
            children: [UU.icon && (0, vU.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === UU.icon.kind && (0, vU.jsx)(NU.d, {
                itemName: UU.icon.name,
                amount: 0
              }), "image" === UU.icon.kind && (0, vU.jsx)("img", {
                src: UU.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === UU.icon.kind && (0, vU.jsx)(SU.d, {
                name: UU.icon.name
              })]
            }), !UU.iconOnly && pU]
          }, UU.id)
        }))
      })
    }
    var Mv = aU(40537),
      Kv = aU(40041),
      Vv = aU(1852);
    let bv = null;
    window.setShowInventoryAdsOverride = UU => {
      bv = UU
    };
    const Cv = 24e4;

    function rv(UU) {
      const [pU, aU] = (0, XU.useState)(!0), [EU, cU] = (0, XU.useState)(!1), dU = (0, XU.useRef)(null), HU = (0, XU.useRef)(null), sU = (0, WU.h)("_shield"), hU = (0, XU.useRef)(null), DU = (0, WU.h)("_health"), vU = (0, XU.useRef)(null);

      function AU(UU) {
        const pU = Date.now() + UU;
        pU < HU.current || (aU(!1), clearTimeout(dU.current), HU.current = pU, dU.current = setTimeout((() => {
          aU(!0)
        }), UU))
      }
      return (0, XU.useEffect)((() => {
        AU(Cv);
        const UU = Vv.c.subscribe("requestingPlayVideoAd", (() => {
          AU(Cv)
        }));
        return () => {
          clearTimeout(dU.current), Vv.c.unsubscribe(UU)
        }
      }), []), (0, XU.useEffect)((() => {
        (hU.current > sU || vU.current > DU) && AU(6e4), hU.current = sU, vU.current = DU
      }), [sU, DU]), (0, XU.useEffect)((() => {
        let pU = null;
        return UU ? pU = setTimeout((() => {
          cU(!0)
        }), 250) : cU(!1), () => {
          clearTimeout(pU)
        }
      }), [UU]), {
        adsDue: pU,
        showAds: pU && EU
      }
    }
    var Tv = aU(2459),
      fv = aU(2865),
      Wv = aU(6878),
      qv = aU(4846);
    let lv = !1;

    function Rv(UU, pU) {
      const [aU, EU] = (0, XU.useState)(null), [cU, dU] = (0, XU.useState)(!1), [HU, sU] = (0, XU.useState)(lv), [hU, DU] = (0, XU.useState)("none"), vU = (0, qv.l)(), AU = (0, Wv.d)("top"), nU = null === aU ? 1 / 0 : (window.innerWidth - aU.width) / 2 - AU.width / 2 * (0, IU.getRemInPx)(), MU = vU > nU, KU = nU < 38 * (0, IU.getRemInPx)(), VU = MU && "under" !== hU, bU = pU && !VU && null !== aU;
      (0, XU.useLayoutEffect)((() => {
        if (!bU) return;
        const UU = () => {
          lv = cU, sU(cU)
        };
        if (cU) return void UU();
        const pU = setTimeout(UU, Tv.b);
        return () => {
          clearTimeout(pU)
        }
      }), [bU, cU]);
      const CU = UU && HU && null !== aU;
      (0, XU.useLayoutEffect)((() => {
        if (0 === vU) {
          DU(CU ? KU ? "under" : "beside" : "none")
        } else CU && !MU && DU((UU => "none" === UU ? "beside" : UU))
      }), [vU, MU, KU, CU]);
      const rU = "none" !== hU;
      (0, XU.useLayoutEffect)((() => ((0, qv.c)(rU), () => {
        (0, qv.c)(!1)
      })), [rU]);
      const TU = (0, fv.usePurchasesAllowed)(),
        fU = null !== aU && rU ? `calc(${aU.height}px + ${AU.height+(TU?1.6:0)}rem)` : null;
      return (0, oa.b)("InventoryAdUnderToasts", null !== fU && "under" === hU), (0, XU.useLayoutEffect)((() => {
        if (null === fU) return;
        const UU = document.documentElement.style;
        return UU.setProperty("--inventory-ad-height", fU), () => {
          UU.removeProperty("--inventory-ad-height")
        }
      }), [fU]), {
        onFit: EU,
        onFilled: dU,
        waitsForCards: VU
      }
    }

    function Fv(UU, pU, aU, EU) {
      const cU = EU.left * aU.width / 100 + 4,
        XU = aU.width - EU.right * aU.width / 100 - 4 - pU.width,
        dU = EU.top * aU.height / 100 + 4,
        HU = aU.height - 4 - pU.height;
      return {
        left: Math.max(cU, Math.min(UU.x - pU.width / 2, XU)),
        top: Math.max(dU, Math.min(UU.y - 48 - pU.height, HU))
      }
    }

    function Pv(UU) {
      var pU;
      let {
        draggedInfo: {
          name: aU,
          attributes: EU,
          amount: cU
        },
        toAddRef: XU
      } = UU;
      return (0, vU.jsx)("div", {
        className: "DraggedInvenItem",
        ref: XU,
        children: (0, vU.jsx)(NU.d, {
          itemName: aU,
          amount: cU,
          enchantmentTier: null === EU || void 0 === EU || null === (pU = EU.customAttributes) || void 0 === pU ? void 0 : pU.enchantmentTier,
          bar: (0, gU.j)(EU)
        })
      })
    }

    function Iv(UU) {
      let {
        className: pU = "",
        displayInfo: aU,
        domRef: EU
      } = UU;
      return (0, vU.jsxs)(aX.e, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${pU}`,
        ref: EU,
        children: [(0, vU.jsx)(DU.c, {
          text: (0, kU.pb)(aU.name, {
            fontStyle: aU.fontStyle
          })
        }), (0, vU.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, vU.jsx)(DU.c, {
            text: aU.desc
          })
        })]
      })
    }

    function Zv(UU) {
      let {
        info: pU,
        draggedInfo: aU
      } = UU;
      const EU = (0, XU.useRef)(null);
      return (0, XU.useLayoutEffect)((() => {
        const UU = EU.current,
          {
            left: aU,
            top: cU
          } = Fv({
            x: pU.initTouchX,
            y: pU.initTouchY
          }, {
            width: UU.offsetWidth,
            height: UU.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, fU.e.get("notchSize"));
        UU.style.left = `${aU}px`, UU.style.top = `${cU}px`
      }), [pU]), (0, vU.jsxs)(aX.e, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: EU,
        children: [(0, vU.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: aU.amount / pU.maxAmount * 100 + "%"
          }
        }), (0, vU.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [aU.amount, "/", pU.maxAmount]
        })]
      })
    }
    var xv = aU(951);
    const zv = (0, XU.memo)((function(UU) {
      let {
        show: pU,
        onOpen: aU,
        onClose: EU
      } = UU;
      const cU = (0, XU.useRef)({
          pos: null
        }),
        [dU, HU] = (0, XU.useState)([0, 0, 0, 0]),
        {
          userContext: sU
        } = (0, TX.d)();
      (0, mU.b)("ironChestOpenRequested", (UU => {
        let {
          pos: pU,
          ownerDbId: EU,
          cachedPasskey: XU
        } = UU;
        if (cU.current.pos = pU, EU !== sU.whamm) return null !== XU ? (HU(XU), void hU(XU)) : void aU();
        hU(dU)
      })), (0, mU.b)("localEffectUpdated", (UU => {
        "Thief" === UU && EU()
      }));
      const hU = UU => {
        const {
          pos: pU
        } = cU.current;
        MU.gameBridge.send("openIronChest", {
          pos: pU,
          pH: UU
        })
      };
      return (0, vU.jsx)(UX.e, {
        className: "IronChestPasskeyInputScreenOuter",
        close: EU,
        escDoesExit: !0,
        show: pU,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, vU.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, vU.jsx)(Bv, {
            pH: dU,
            onPasskeyUpdated: HU,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              hU(dU)
            }
          })
        })
      })
    }));

    function Bv(UU) {
      let {
        className: pU = "",
        pH: aU,
        onPasskeyUpdated: EU,
        confirmText: cU,
        onConfirm: XU
      } = UU;
      const {
        t: dU
      } = (0, lU.J)();
      return (0, vU.jsxs)("div", {
        className: `${pU} IronChestPasskeyInput`,
        children: [(0, vU.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: dU("ironChest:passkeyInputTitle")
        }), (0, vU.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(xv.f.ironChestPasskeyLength).fill(0).map(((UU, pU) => (0, vU.jsx)(uv, {
            digit: aU[pU],
            onPasskeyDigitUpdated: UU => {
              const cU = [...aU];
              cU[pU] = UU, EU(cU)
            }
          }, pU)))
        }), (0, vU.jsx)(cX.j, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: XU,
          children: dU(cU)
        })]
      })
    }

    function uv(UU) {
      let {
        digit: pU,
        onPasskeyDigitUpdated: aU
      } = UU;
      return (0, vU.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, vU.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, vU.jsx)(cX.j, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              aU(kU.e.mod(pU + 1, 10))
            },
            children: (0, vU.jsx)(SU.d, {
              name: "angle-up"
            })
          }), (0, vU.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: pU
          }), (0, vU.jsx)(cX.j, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              aU(kU.e.mod(pU - 1, 10))
            },
            children: (0, vU.jsx)(SU.d, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function Yv(UU) {
      return "number" === typeof UU && Number.isFinite(UU) && UU > 0
    }

    function Nv(UU, pU) {
      return Yv(pU) ? Math.floor((null !== UU && void 0 !== UU ? UU : 0) / pU) : null
    }

    function Lv(UU, pU, aU) {
      const EU = Nv(UU, pU);
      return null === EU ? 0 : EU === aU ? 100 : (null !== UU && void 0 !== UU ? UU : 0) % pU / pU * 100
    }
    var Gv = aU(40338),
      Sv = aU(43475);

    function iv(UU) {
      let {
        specialItemInfo: pU,
        setHovered: aU,
        pointerDown: EU,
        pointerUp: cU,
        enchantingTablePosition: dU,
        enchantingTableBlockName: HU
      } = UU;
      const {
        t: sU
      } = (0, lU.J)(), [hU, DU] = (0, XU.useState)(null), [AU, nU] = (0, XU.useState)(null), KU = (0, WU.h)("auraPerLevel"), VU = Nv((0, mU.l)("aura"), KU), bU = UU => {
        const pU = UU.options.map((UU => Object.entries(UU.possibilities).map((UU => {
          let [pU, aU] = UU;
          return {
            str: `${pU}: ${aU>0?aU<.01?aU.toPrecision(1):aU.toFixed(2):0}%\n`,
            style: {
              color: kU.gb[pU]
            }
          }
        }))));
        nU(pU)
      };
      (0, XU.useEffect)((() => {
        if (!pU) return void DU(null);
        let UU = !0;
        return MU.gameBridge.query("enchantingOffer", {
          slot: pU.idx,
          name: pU.name,
          blockName: HU
        }).then((aU => {
          var EU, cU;
          let {
            perks: XU,
            options: dU
          } = aU;
          if (!UU) return;
          const HU = {
            isEnchantable: XU.length > 0,
            possibleEnchantments: XU,
            options: dU.map((UU => {
              let {
                level: pU,
                odds: aU
              } = UU;
              return {
                level: pU,
                possibilities: Object.fromEntries(aU.map(((UU, pU) => [`Tier ${pU+1}`, UU])))
              }
            })),
            isAlreadyEnchanted: XU.length > 0 && void 0 !== (null === (EU = pU.attributes) || void 0 === EU || null === (cU = EU.customAttributes) || void 0 === cU ? void 0 : cU.enchantmentTier)
          };
          DU(HU), bU(HU)
        })), () => {
          UU = !1
        }
      }), [pU, dU, HU]);
      const CU = [];
      for (let XU = 0; XU < Sv.g; XU++) {
        const UU = null === hU || void 0 === hU ? void 0 : hU.options[XU],
          EU = !UU || null === VU || UU.level > VU;
        CU.push((0, vU.jsx)(cX.c, {
          className: "EnchantmentButton",
          onPointerEnter: UU ? UU => null === aU || void 0 === aU ? void 0 : aU()(!0, {
            name: "",
            desc: AU[XU]
          }, UU) : void 0,
          onPointerLeave: UU ? () => null === aU || void 0 === aU ? void 0 : aU()(!1) : void 0,
          onClick: EU ? void 0 : () => {
            MU.gameBridge.send("enchantItem", {
              slot: pU.idx,
              level: UU.level,
              tablePos: dU
            }), DU(null)
          },
          disabled: EU,
          children: UU ? (0, vU.jsxs)(vU.Fragment, {
            children: [(0, vU.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [sU("enchantments:cost"), ": ", sU("enchantments:levels", {
                level: UU.level
              })]
            }), (0, vU.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, vU.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, vU.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: sU("enchantments:tier")
                }), Object.entries(UU.possibilities).map((UU => {
                  let [pU, aU] = UU;
                  return 0 === aU ? null : (0, vU.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: kU.gb[pU]
                    },
                    children: pU
                  }, pU)
                }))]
              }), (0, vU.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, vU.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: sU("enchantments:odds")
                }), Object.entries(UU.possibilities).map((UU => {
                  let [pU, aU] = UU;
                  return 0 === aU ? null : (0, vU.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: kU.gb[pU]
                    },
                    children: [aU > 0 && aU < .1 ? "<0.1" : aU.toFixed(0 < aU && aU < .95 ? 1 : 0), "%"]
                  }, pU)
                }))]
              })]
            })]
          }) : !1 === (null === hU || void 0 === hU ? void 0 : hU.isEnchantable) ? (0, vU.jsx)("h1", {
            className: "EnchantmentLevels",
            children: sU("enchantments:notEnchantable")
          }) : (0, vU.jsx)("h1", {
            className: "EnchantmentLevels",
            children: sU("enchantments:enterItem")
          })
        }, XU))
      }
      return (0, vU.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, vU.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: HU
        }), (0, vU.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, vU.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, vU.jsx)(dp, {
              idx: wU,
              setHovered: UU => {
                null === aU || void 0 === aU || aU(wU)(UU)
              },
              pointerDown: EU,
              pointerUp: cU,
              draggedInfo: null,
              specialItemInfo: pU,
              variation: "Enchanting Table"
            }), hU && hU.possibleEnchantments.length > 0 && (0, vU.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, vU.jsx)("h2", {
                children: "Possible Perks:"
              }), hU.possibleEnchantments.map((UU => (0, vU.jsxs)(XU.Fragment, {
                children: [(0, vU.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, vU.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, vU.jsx)(NU.d, {
                      itemName: `${UU} Enchantment`,
                      amount: 1
                    })
                  }), (0, vU.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: UU
                  })]
                }), (0, vU.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: sU((0, Gv.i)(UU).translationKey)
                })]
              }, UU)))]
            })]
          }), (0, vU.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [hU && hU.isAlreadyEnchanted && (0, vU.jsx)(aX.e, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: sU("enchantments:alreadyEnchanted")
            }), CU]
          })]
        })]
      })
    }
    var jv = aU(43478);

    function ev(UU) {
      var pU;
      let {
        specialItemInfo: aU,
        setSpecialItemInfo: EU,
        setHovered: cU,
        pointerDown: dU,
        pointerUp: HU
      } = UU;
      const {
        t: sU
      } = (0, lU.J)(), hU = (0, mU.j)("inventory", (UU => UU.freeSlots)), [DU, AU] = (0, XU.useState)(null);
      (0, XU.useEffect)((() => {
        if (aU) {
          const UU = (0, jv.b)(aU.name, aU.amount);
          AU({
            salvageable: !!UU,
            produces: UU
          })
        } else AU(null)
      }), [aU, null === aU || void 0 === aU ? void 0 : aU.name, null === aU || void 0 === aU ? void 0 : aU.amount]);
      const nU = !!aU && !(null === DU || void 0 === DU || !DU.salvageable) && !(null !== (pU = DU.produces) && void 0 !== pU && pU.some((UU => {
        let {
          amt: pU
        } = UU;
        return pU < 1
      })));
      return (0, vU.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, vU.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: sU("item:salvagingTable")
        }), (0, vU.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, vU.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, vU.jsx)(dp, {
              idx: wU,
              setHovered: UU => {
                null === cU || void 0 === cU || cU(wU)(UU)
              },
              pointerDown: dU,
              pointerUp: HU,
              draggedInfo: null,
              specialItemInfo: aU,
              variation: "Salvaging Table"
            })
          }), (0, vU.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, vU.jsx)(cX.c, {
              className: "SalvageButton",
              onClick: nU ? () => {
                const {
                  idx: UU,
                  name: pU,
                  amount: cU
                } = aU;
                MU.gameBridge.send("salvageItem", {
                  slot: UU,
                  name: pU,
                  amount: cU
                }) && (AU(null), EU(null))
              } : void 0,
              disabled: !nU,
              children: DU ? DU.salvageable ? DU.produces.some((UU => {
                let {
                  amt: pU
                } = UU;
                return pU < 1
              })) ? (0, vU.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, vU.jsx)("div", {
                  className: "SalvageText Error",
                  children: sU("salvagingTable:notEnoughResources")
                })
              }) : hU < DU.produces.length ? (0, vU.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, vU.jsx)("div", {
                  className: "SalvageText Error",
                  children: sU("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, vU.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, vU.jsx)("div", {
                  className: "SalvageText",
                  children: sU("salvagingTable:salvage")
                }), (0, vU.jsx)("div", {
                  className: "SalvageIcons",
                  children: DU.produces.map(((UU, pU) => {
                    let {
                      item: aU,
                      amt: EU
                    } = UU;
                    return (0, vU.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, vU.jsx)(NU.d, {
                        itemName: aU,
                        amount: Math.floor(EU)
                      })
                    }, pU)
                  }))
                })]
              }) : (0, vU.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, vU.jsx)("div", {
                  className: "SalvageText Error",
                  children: sU("salvagingTable:unsalvageable")
                })
              }) : (0, vU.jsx)(vU.Fragment, {})
            })
          })]
        })]
      })
    }
    var Qv = aU(139),
      tv = aU(10610),
      Jv = aU(4031),
      yv = aU(2370);

    function kv(UU) {
      return /[\u0080-\uffff]/.test(UU) ? UU.normalize("NFKC").toLowerCase().replace(/[\u30a1-\u30f6\u30fd\u30fe]/g, (UU => String.fromCharCode(UU.charCodeAt(0) - 96))).replace(/[\u2018\u2019\u02bc]/g, "'").replace(/i\u0307|\u0131/g, "i").replace(/\xdf/g, "ss").replace(/\u0451/g, "\u0435").replace(/[\u0622\u0623\u0625]/g, "\u0627").replace(/[\u064b-\u0652]/g, "").replace(/\u093c/g, "").replace(/\u0901/g, "\u0902") : UU.toLowerCase()
    }

    function ov(UU) {
      return [...new Set(UU.map(kv))]
    }

    function gv(UU, pU, aU) {
      var EU;
      const cU = null === (EU = pU[UU]) || void 0 === EU ? void 0 : EU.displayName;
      if ("string" === typeof cU) return aU(cU);
      const XU = MU.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(cU) ? cU.map((UU => {
        const pU = "object" === typeof UU && null !== UU && "str" in UU ? UU.str : UU;
        return "string" === typeof pU ? pU : "object" !== typeof pU || null === pU ? "" : "entityName" in pU ? (0, pD.d)(pU.entityName, XU) : "translationKey" in pU ? aU(pU.translationKey, (0, lU.w)(pU.params, XU)) : ""
      })).join("") : cU && "translationKey" in cU ? aU(cU.translationKey, (0, lU.w)(cU.params, XU)) : UU
    }
    var mv = aU(13765),
      wv = aU(2351);

    function Ov(UU, pU) {
      const aU = UU.map((UU => {
          let {
            items: pU
          } = UU;
          return UA(pU)
        })),
        EU = new Map;
      for (const dU of aU) {
        var cU;
        EU.set(dU, (null !== (cU = EU.get(dU)) && void 0 !== cU ? cU : 0) + 1)
      }
      const XU = new Map;
      return UU.map(((UU, cU) => {
        let {
          items: dU,
          amt: HU
        } = UU, sU = 0;
        const hU = [];
        for (const aU of new Set(dU)) {
          const UU = pU(aU);
          sU += UU, UU > 0 && hU.push(aU)
        }
        0 === hU.length && hU.push(dU[0]);
        const DU = aU[cU];
        let vU = sU;
        if (EU.get(DU) > 1) {
          var AU;
          const UU = null !== (AU = XU.get(DU)) && void 0 !== AU ? AU : sU;
          vU = Math.max(Math.min(HU, UU), 0), XU.set(DU, UU - vU)
        }
        return {
          shownItems: hU,
          need: HU,
          have: vU,
          missing: Math.max(HU - vU, 0)
        }
      }))
    }

    function UA(UU) {
      return JSON.stringify([...new Set(UU)].sort())
    }

    function pA(UU, pU, aU) {
      if ("" === UU) return 0;
      let EU = null;
      for (const cU of pU) {
        const pU = cU.indexOf(UU);
        if (0 === pU) return 0;
        pU > 0 && (EU = 1)
      }
      if (null !== EU) return EU;
      for (const cU of aU)
        if (cU.includes(UU)) return 2;
      return null
    }

    function aA(UU) {
      return UU.map((UU => {
        var pU;
        return UU ? {
          name: UU.name,
          amount: null !== (pU = UU.amount) && void 0 !== pU ? pU : 1
        } : null
      }))
    }

    function EA(UU, pU, aU) {
      const EU = [];
      for (let cU = 0; cU < UU.length; cU++) {
        const XU = UU[cU];
        if (!XU || !aU.has(XU.name)) continue;
        const dU = pU[cU],
          HU = (null === dU || void 0 === dU ? void 0 : dU.name) === XU.name ? dU.amount : 0;
        HU < XU.amount && EU.push({
          idx: cU,
          itemName: XU.name,
          amount: XU.amount - HU
        })
      }
      return EU
    }

    function cA(UU) {
      return UU < 1e3 ? `${UU}` : UU < 1e4 ? Math.floor(UU / 100) / 10 + "k" : `${Math.floor(UU/1e3)}k`
    }
    var XA = aU(43481),
      dA = aU(3847);
    const HA = cX.c,
      sA = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      hA = () => {
        const UU = (0, sa.g)();
        return UU ? UU.getPadRepeatTiming(sA) : sA
      };

    function DA(UU, pU, aU) {
      var EU, cU;
      const XU = (0, OU.y)(pU, UU);
      let dU = null === (EU = pU[UU]) || void 0 === EU ? void 0 : EU.description;
      if (aU && (null === (cU = (0, XA.g)().get(UU)) || void 0 === cU || !cU.hideIngredients)) {
        dU ? (dU = (0, kU.pb)(dU), dU.push({
          str: "\n"
        })) : dU = [], dU.push({
          str: "\n"
        }), dU.push({
          str: "Can be crafted from:\n"
        });
        for (const UU of aU) "string" === typeof UU && (dU.push({
          icon: UU,
          style: {
            fontSize: "1.5em"
          }
        }), dU.push({
          str: " "
        }), dU.push(...(0, kU.pb)((0, OU.y)(pU, UU))), dU.push({
          str: "\n"
        }))
      }
      return {
        name: XU,
        desc: dU
      }
    }

    function vA(UU) {
      let {
        name: pU,
        ps: aU
      } = UU;
      return `${pU}_${aU}`
    }

    function AA(UU, pU) {
      const [aU, EU] = (0, XU.useState)(!1);
      (0, XU.useEffect)((() => {
        if (!UU) return void EU(!1);
        const pU = setTimeout((() => {
          EU(!0)
        }), 0);
        return () => {
          clearTimeout(pU)
        }
      }), [UU]);
      const cU = UU && aU,
        dU = (0, XU.useRef)({
          station: pU,
          at: new Map
        });
      return (dU.current.station !== pU || !cU && dU.current.at.size > 0) && (dU.current = {
        station: pU,
        at: new Map
      }), cU ? dU.current.at : null
    }

    function nA(UU) {
      var pU;
      let {
        onClick: aU,
        itemName: EU,
        recipeId: cU,
        isSelected: dU,
        haveIngredients: sU,
        craftable: hU,
        setHovered: AU,
        padActions: nU,
        marked: MU,
        lock: KU,
        itemInfo: VU
      } = UU;
      const bU = (0, XU.useRef)(null);
      return (0, mv.f)(bU, {
        press: UU => !sU || "secondary" === UU && !hU ? (nU.refuse(), !1) : "primary" === UU ? (nU.choose(), !0) : nU.craft(),
        release: nU.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, vU.jsxs)("div", {
        ref: bU,
        className: HU()("InvenItem", {
          CraftableItemNotEnoughIngredients: !sU && !KU,
          CraftableItemMarked: MU,
          CraftableItemLocked: void 0 !== KU,
          CraftableItemLockedFar: (null !== (pU = null === KU || void 0 === KU ? void 0 : KU.stepsAway) && void 0 !== pU ? pU : 1) > 1
        }),
        "data-recipe-key": cU,
        "data-click-sound": "on",
        "data-pad-inventory-default": dU ? "" : void 0,
        onClick: aU,
        style: {
          cursor: dU ? null : "pointer"
        },
        onPointerEnter: UU => {
          null === AU || void 0 === AU || AU(!0, DA(EU, VU)), !dU && (0, wv.r)(UU.nativeEvent) && (0, sp.j)() && aU()
        },
        onPointerLeave: () => {
          null === AU || void 0 === AU || AU(!1)
        },
        children: [(0, vU.jsx)(NU.d, {
          itemName: EU,
          amount: 1
        }), MU && (0, vU.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), KU && (0, vU.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, vU.jsx)(SU.d, {
            name: "lock"
          }), (0, vU.jsx)(DU.c, {
            text: KU.tag
          })]
        })]
      })
    }

    function MA(UU) {
      let {
        idx: pU,
        status: aU,
        shownItem: EU,
        dim: cU,
        onHoverStart: dU,
        onHoverEnd: sU,
        onPadBack: hU
      } = UU;
      const DU = (0, XU.useRef)(null);
      (0, mv.f)(DU, {
        press: () => !1,
        back: hU,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const AU = aU.need > 0 ? Math.min(aU.have / aU.need, 1) : 1;
      return (0, vU.jsxs)("div", {
        ref: DU,
        className: HU()("CupTile", {
          Short: aU.missing > 0
        }),
        style: {
          width: cU,
          height: cU
        },
        "data-craft-ingredient": pU,
        onPointerEnter: dU,
        onPointerLeave: sU,
        children: [(0, vU.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${AU})`
          }
        }), (0, vU.jsx)(NU.d, {
          itemName: EU,
          amount: 0
        }), (0, vU.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [cA(aU.have), "/", cA(aU.need)]
        })]
      })
    }

    function KA(UU) {
      var pU, aU, EU, cU, dU;
      let {
        show: sU,
        recipeItem: {
          name: hU,
          ps: AU,
          requires: nU,
          produces: KU,
          haveIngredients: VU
        },
        detail: bU,
        onCraft: CU,
        setHovered: rU,
        craftButtonRef: TU,
        onPadBack: fU,
        showPadShortcut: WU,
        refusedCount: qU,
        lock: RU,
        itemInfo: FU
      } = UU;
      const {
        t: PU
      } = (0, lU.J)(), IU = null !== bU && !bU.roomForOne, ZU = null !== (pU = null === bU || void 0 === bU ? void 0 : bU.craftAllTimes) && void 0 !== pU ? pU : 0, xU = Ov(nU, (UU => {
        var pU;
        return null !== (pU = null === bU || void 0 === bU ? void 0 : bU.amounts[UU]) && void 0 !== pU ? pU : 0
      }));
      let zU = "4rem",
        BU = 4;
      3 === nU.length || 4 === nU.length ? zU = "3.75rem" : nU.length >= 5 && (zU = "3rem"), 4 === nU.length ? BU = 2 : nU.length <= 6 && (BU = 3);
      const uU = `calc(${BU} * ${zU} + ${BU-1} * 0.4rem + 1px)`,
        YU = (0, XU.useRef)(null),
        LU = (0, XU.useRef)(null);
      (0, XU.useLayoutEffect)((() => {
        YU.current.scrollTop = 0
      }), [hU, AU]);
      const GU = (0, XU.useRef)(qU);
      (0, XU.useEffect)((() => {
        if (qU === GU.current) return;
        GU.current = qU;
        const UU = (0, dA.b)() ? [{
          opacity: 1
        }, {
          opacity: .4
        }, {
          opacity: 1
        }] : [{
          transform: "translateX(0)"
        }, {
          transform: "translateX(-0.25rem)"
        }, {
          transform: "translateX(0.25rem)"
        }, {
          transform: "translateX(-0.15rem)"
        }, {
          transform: "translateX(0)"
        }];
        for (const EU of null !== (pU = null === (aU = YU.current) || void 0 === aU ? void 0 : aU.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== pU ? pU : []) {
          var pU, aU;
          EU.animate(UU, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [qU]);
      const SU = (UU, pU, aU) => {
          var EU;
          if ((0, XA.g)().has(hU)) return void(aU && clearInterval(iU.current));
          const cU = null !== (EU = null === bU || void 0 === bU ? void 0 : bU.resultStackable) && void 0 !== EU && EU,
            XU = aA(MU.gameBridge.latest("inventory").player),
            {
              Es: dU,
              Pd: HU,
              amountAddedToSlot: sU
            } = MU.gameBridge.send("craftRecipe", {
              name: hU,
              ps: AU,
              times: pU || UU && cU ? null : 1
            });
          if (dU > 0) {
            const pU = [],
              EU = new Set(nU.flatMap((UU => {
                let {
                  items: pU
                } = UU;
                return pU
              }))),
              dU = EA(XU, aA(MU.gameBridge.latest("inventory").player), EU).slice(0, 12),
              vU = aU ? 0 : Math.min(50, 400 / dU.length),
              AU = aU ? 220 : 320;
            for (const UU of dU) {
              var DU;
              const aU = nU.findIndex((pU => {
                  let {
                    items: aU
                  } = pU;
                  return aU.includes(UU.itemName)
                })),
                EU = null === (DU = YU.current) || void 0 === DU ? void 0 : DU.querySelector(`[data-craft-ingredient="${aU}"]`),
                cU = (0, OU.d)(UU.idx);
              EU && cU && pU.push({
                kind: "ingredient",
                itemName: UU.itemName,
                amount: UU.amount,
                Pd: UU.idx,
                from: cU,
                to: (0, OU.d)(EU),
                delayMs: Math.round(pU.length * vU),
                durationMs: AU
              })
            }
            let KU;
            if (null !== HU && sU > 0 && LU.current) {
              const UU = pU.length > 0 ? pU[pU.length - 1].delayMs + .6 * AU : 0;
              KU = {
                itemName: hU,
                amount: sU,
                Pd: HU,
                from: (0, OU.d)(LU.current),
                delayMs: Math.round(UU)
              }
            }
            CU(KU, UU && !cU ? HU : null, pU), Kv.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        iU = (0, XU.useRef)(null);
      (0, XU.useEffect)((() => () => {
        clearInterval(iU.current)
      }), []);
      const jU = (UU, pU) => {
          SU(UU, !1, !1), clearInterval(iU.current), pU && (iU.current = setTimeout((() => {
            iU.current = setInterval((() => {
              SU(UU, !1, !0)
            }), pU.intervalMs)
          }), pU.initialDelayMs))
        },
        eU = () => {
          clearInterval(iU.current)
        },
        QU = !VU || IU || Boolean(RU),
        tU = (0, XU.useRef)(null),
        JU = null !== (aU = null === (EU = (0, Ia.d)()) || void 0 === EU ? void 0 : EU.hideButtonHints) && void 0 !== aU && aU,
        yU = null !== (cU = null === (dU = (0, sa.g)()) || void 0 === dU ? void 0 : dU.getBoundButton("inventorySecondary")) && void 0 !== cU ? cU : null,
        kU = () => !QU && (SU(!1, !0, !1), !0);
      (0, mv.f)(TU, {
        press: UU => "secondary" === UU ? kU() : !QU && (jU(!1, hA()), !0),
        release: eU,
        back: fU,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, mv.f)(tU, {
        press: kU,
        back: fU,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [oU, gU] = (0, XU.useState)(0), [mU, wU] = (0, XU.useState)(null);
      (0, XU.useEffect)((() => {
        if (!0 === sU) {
          gU(0);
          const UU = setInterval((() => {
            gU((UU => UU + 1))
          }), 1e3);
          return () => {
            clearInterval(UU)
          }
        }
        return () => {}
      }), [sU]);
      const Up = null === bU || void 0 === bU ? void 0 : bU.ingredientsCraftedFrom,
        pp = (0, XU.useRef)(rU);
      (0, XU.useEffect)((() => {
        pp.current = rU
      }), [rU]);
      const ap = !(null === RU || void 0 === RU || !RU.hideIngredients);
      (0, XU.useEffect)((() => {
        var UU, pU;
        if (!mU) return;
        if (ap) return wU(null), void(null === (pU = pp.current) || void 0 === pU || pU.call(pp, !1));
        const aU = mU[oU % mU.length];
        null === (UU = pp.current) || void 0 === UU || UU.call(pp, !0, DA(aU, FU, null === Up || void 0 === Up ? void 0 : Up[aU]))
      }), [mU, oU, FU, Up, ap]);
      const Ep = !!RU,
        cp = (0, XU.useRef)(!1);
      (0, XU.useEffect)((() => {
        var UU;
        Ep && (clearInterval(iU.current), ap && cp.current && (cp.current = !1, null === (UU = pp.current) || void 0 === UU || UU.call(pp, !1)))
      }), [Ep, ap]);
      const Xp = (0, OU.y)(FU, hU);
      return (0, vU.jsxs)("div", {
        ref: YU,
        className: "CraftableInfo SmallTextBold",
        children: [(0, vU.jsx)("div", {
          className: "CraftableHeader",
          children: (0, vU.jsx)(DU.c, {
            text: Xp
          })
        }), !ap && (0, vU.jsx)("div", {
          className: HU()("CraftableIngredients", {
            Compact: nU.length >= 5
          }),
          style: {
            maxWidth: uU
          },
          children: xU.map(((UU, pU) => {
            const aU = UU.shownItems[oU % UU.shownItems.length];
            return (0, vU.jsx)(MA, {
              idx: pU,
              status: UU,
              shownItem: aU,
              dim: zU,
              onHoverStart: () => {
                wU(UU.shownItems)
              },
              onHoverEnd: () => {
                wU(null), null === rU || void 0 === rU || rU(!1)
              },
              onPadBack: fU
            }, pU)
          }))
        }), RU && (0, vU.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, vU.jsx)(DU.c, {
            text: RU.reason
          })
        }), !RU && (!VU || IU) && (0, vU.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!VU && "Missing ingredients", (0, vU.jsx)("br", {}), IU && "Inventory is full"]
        }), !ap && (0, vU.jsxs)(vU.Fragment, {
          children: [(0, vU.jsxs)(HA, {
            ref: TU,
            className: "DoCraftButton",
            clickSound: "off",
            onPointerDown: UU => {
              jU((0, OU.D)(UU), (0, wv.r)(UU.nativeEvent) ? hA() : sA)
            },
            onPointerUp: eU,
            onPointerLeave: eU,
            disabled: QU,
            children: [WU && yU && !QU && !JU && (0, vU.jsx)(Pa.e, {
              className: "CraftShortcutGlyph",
              glyph: yU
            }), (0, vU.jsx)("div", {
              ref: LU,
              className: "DoCraftItem",
              onPointerEnter: () => {
                cp.current = !0, null === rU || void 0 === rU || rU(!0, DA(hU, FU))
              },
              onPointerLeave: () => {
                cp.current = !1, null === rU || void 0 === rU || rU(!1)
              },
              children: (0, vU.jsx)(NU.d, {
                itemName: hU,
                amount: KU
              })
            })]
          }), (0, vU.jsxs)(HA, {
            ref: tU,
            className: "DoCraftAllButton",
            clickSound: "off",
            onPointerDown: UU => {
              SU((0, OU.D)(UU), !0, !1)
            },
            disabled: QU,
            children: [(0, vU.jsx)("span", {
              className: "CraftAllLabel",
              children: PU("general:craftAll")
            }), ZU > 0 && (0, vU.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", cA(ZU)]
            })]
          })]
        })]
      })
    }

    function VA(UU) {
      let {
        selectedIdx: pU,
        hidden: aU
      } = UU;
      const EU = (0, Up.z)(),
        cU = (0, XU.useRef)(null);
      return (0, XU.useLayoutEffect)((() => {
        const UU = cU.current,
          EU = null === UU || void 0 === UU ? void 0 : UU.parentElement;
        if (!EU || !UU) return;
        const XU = EU.querySelector(".CraftableItems");
        aU && (UU.style.opacity = "0");
        const dU = new ResizeObserver((() => {
            var cU, dU;
            if (aU) return void(UU.style.opacity = "0");
            const HU = null === XU || void 0 === XU ? void 0 : XU.children[pU],
              sU = null === (cU = null !== (dU = null === HU || void 0 === HU ? void 0 : HU.querySelector(".InvenItem")) && void 0 !== dU ? dU : HU) || void 0 === cU ? void 0 : cU.getBoundingClientRect();
            if (!sU || 0 === sU.width) return void(UU.style.opacity = "0");
            const hU = EU.getBoundingClientRect();
            UU.style.opacity = "1", UU.style.width = `${sU.width}px`, UU.style.height = `${sU.height}px`, UU.style.transform = `translate(${sU.left-hU.left+EU.scrollLeft}px, ${sU.top-hU.top+EU.scrollTop}px)`
          })),
          HU = new MutationObserver((() => {
            dU.unobserve(EU), dU.observe(EU)
          }));
        return dU.observe(EU), XU && (HU.observe(XU, {
          childList: !0,
          subtree: !0
        }), dU.observe(XU)), () => {
          HU.disconnect(), dU.disconnect()
        }
      }), [pU, aU]), (0, vU.jsx)("div", {
        ref: cU,
        className: HU()("SelectionReticle", {
          Secondary: EU
        })
      })
    }

    function bA(UU, pU, aU) {
      return UU ? (0, Qv.c)(tv.l, UU) ? gv(UU, pU, aU) : UU : aU("classicGame:handCrafting")
    }

    function CA(UU, pU) {
      return UU === pU || null !== UU && null !== pU && UU.name === pU.name && UU.ps === pU.ps
    }

    function rA(UU) {
      var pU, aU, EU;
      let {
        show: cU,
        onCraft: dU,
        dispatchSelectedCraftable: HU,
        selectedCraftable: sU,
        craftingStation: hU,
        setHovered: DU
      } = UU;
      const {
        t: AU
      } = (0, lU.J)(), [nU, KU] = (0, XU.useState)(""), [VU, bU] = (0, XU.useState)(0);
      (0, XU.useEffect)((() => {
        cU || (KU(""), bU((UU => UU + 1)))
      }), [cU]);
      const [CU, rU] = (0, XU.useState)(hU);
      CU !== hU && (rU(hU), "" !== nU && (KU(""), bU((UU => UU + 1))));
      const TU = (0, XU.useRef)(null),
        fU = (0, XU.useRef)(null),
        WU = (0, sp.k)(),
        qU = WU.showing && "recipe" === WU.kind,
        [RU, FU] = (0, XU.useState)(0),
        PU = null !== hU && void 0 !== hU ? hU : null,
        IU = (0, XU.useRef)(null),
        ZU = UU => {
          return !((pU = IU.current) === (aU = UU) || null !== pU && null !== aU && pU.station === aU.station && CA(pU.recipe, aU.recipe)) && (IU.current = UU, MU.gameBridge.send("focusCrafting", UU), !0);
          var pU, aU
        };
      ZU(cU ? {
        station: PU,
        recipe: (null === (pU = IU.current) || void 0 === pU ? void 0 : pU.station) === PU ? IU.current.recipe : null
      } : null);
      let xU = MU.gameBridge.latest("crafting");
      const zU = (0, mU.l)("itemInfo"),
        BU = kv(nU).trim(),
        uU = "" !== BU,
        YU = (0, XU.useMemo)((() => {
          const UU = new Map;
          return pU => {
            let aU = UU.get(pU);
            return void 0 === aU && (aU = ov([pU, gv(pU, zU, AU)]), UU.set(pU, aU)), aU
          }
        }), [zU, AU]),
        NU = (0, XA.C)(),
        LU = (0, XA.z)(),
        GU = (0, XA.E)(),
        SU = AA(cU, hU);
      let iU = xU.recipes.filter((UU => {
        let {
          listed: pU
        } = UU;
        return pU
      }));
      if (uU) {
        const UU = [];
        for (const pU of xU.recipes) {
          var jU;
          const aU = null !== (jU = LU.get(pU.name)) && void 0 !== jU && jU.hideIngredients ? [] : pU.requires.flatMap((UU => {
              let {
                items: pU
              } = UU;
              return pU.flatMap(YU)
            })),
            EU = pA(BU, YU(pU.name), aU);
          null !== EU && UU.push({
            item: pU,
            rank: EU
          })
        }
        UU.sort(((UU, pU) => UU.rank - pU.rank)), iU = UU.map((UU => {
          let {
            item: pU
          } = UU;
          return pU
        }))
      } else {
        if (SU && SU.size > 0) {
          const UU = xU.recipes.filter((UU => !UU.listed && SU.has(vA(UU))));
          iU = iU.concat(UU)
        }
        iU = (0, XA.l)(iU, NU, LU, GU), SU && (iU = (0, XA.j)(iU, SU, vA))
      }
      const eU = UU => iU.find((pU => vA(pU) === UU)),
        QU = `${hU}|${nU}`,
        [tU, JU] = (0, XU.useState)(null),
        yU = (null === tU || void 0 === tU ? void 0 : tU.context) === QU ? tU.key : null,
        kU = sU ? vA(sU) : null,
        oU = null !== (aU = null !== (EU = eU(kU)) && void 0 !== EU ? EU : eU(yU)) && void 0 !== aU ? aU : iU[0],
        gU = oU ? vA(oU) : null,
        wU = oU ? {
          name: oU.name,
          ps: oU.ps
        } : null;
      cU && ZU({
        station: PU,
        recipe: wU
      }) && (xU = MU.gameBridge.latest("crafting")), gU !== kU && gU !== yU && JU(gU ? {
        context: QU,
        key: gU
      } : null), (0, XU.useEffect)((() => () => {
        IU.current = null, MU.gameBridge.send("focusCrafting", null)
      }), []);
      const OU = CA(xU.detail, wU) ? xU.detail : null,
        Up = null !== OU && !OU.roomForOne,
        pp = iU.findIndex((UU => vA(UU) === vA(oU))),
        ap = () => fU.current ? (0, mv.e)(fU.current) : null,
        Ep = (0, XU.useRef)(null),
        cp = (0, XU.useRef)(0);
      cp.current++;
      const Xp = cp.current;
      (0, XU.useEffect)((() => {
        const UU = Ep.current;
        if (!UU || Xp <= UU.afterRender) return;
        if (Ep.current = null, UU.key !== gU) return;
        const pU = ap();
        var aU;
        null !== pU && void 0 !== pU && pU.press("primary") && !UU.held && (null === (aU = pU.release) || void 0 === aU || aU.call(pU))
      }));
      const dp = UU => {
          const pU = {
            name: UU.name,
            ps: UU.ps
          };
          return {
            choose: () => {
              (0, Np.o)(), HU(pU), (0, Av.l)(fU.current)
            },
            craft: () => {
              var UU, aU;
              return HU(pU), vA(pU) !== vA(oU) ? (Ep.current = {
                key: vA(pU),
                held: !0,
                afterRender: cp.current
              }, !0) : null !== (UU = null === (aU = ap()) || void 0 === aU ? void 0 : aU.press("primary")) && void 0 !== UU && UU
            },
            stopCraft: () => {
              var UU, pU;
              Ep.current ? Ep.current.held = !1 : null === (UU = ap()) || void 0 === UU || null === (pU = UU.release) || void 0 === pU || pU.call(UU)
            },
            refuse: () => {
              vA(pU) !== vA(oU) && HU(pU), FU((UU => UU + 1))
            }
          }
        },
        Hp = () => {
          var UU, pU, aU;
          (0, Av.l)(null !== (UU = null === (pU = TU.current) || void 0 === pU || null === (aU = pU.querySelector(".CraftableItems")) || void 0 === aU ? void 0 : aU.children[pp]) && void 0 !== UU ? UU : null)
        },
        hp = iU.map(vA).join("|"),
        Dp = (0, XU.useRef)(hp);
      return (0, XU.useEffect)((() => {
        Dp.current !== hp && (Dp.current = hp, qU && pp >= 0 && (0, sp.j)() && Hp())
      })), (0, vU.jsxs)("div", {
        className: "Craftables",
        children: [(0, vU.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: bA(hU, zU, AU)
        }), (0, vU.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, vU.jsx)(yv.e, {
            className: "CraftingSearch",
            placeholderText: AU("general:searchRecipes"),
            defaultValue: nU,
            maxLength: 100,
            onValueChange: UU => {
              KU(UU)
            },
            blurOnEnter: !0
          }, VU), 0 === iU.length && uU && (0, vU.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: AU("general:noRecipesMatchSearch")
          }), iU.length > 0 && (0, vU.jsxs)(vU.Fragment, {
            children: [(0, vU.jsxs)("div", {
              ref: TU,
              className: "CraftablesLeftSide",
              children: [(0, vU.jsx)(Jv.c, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(iU.map((UU => {
                  let {
                    name: pU,
                    ps: aU,
                    haveIngredients: EU
                  } = UU;
                  return {
                    name: pU,
                    ps: aU,
                    haveIngredients: EU
                  }
                })))],
                observing: cU,
                children: iU.map((UU => {
                  const {
                    name: pU,
                    ps: aU,
                    haveIngredients: EU
                  } = UU, cU = vA(UU);
                  return (0, vU.jsx)(nA, {
                    recipeId: cU,
                    itemName: pU,
                    onClick: () => {
                      HU({
                        name: pU,
                        ps: aU
                      })
                    },
                    isSelected: vA(oU) === cU,
                    haveIngredients: EU,
                    craftable: EU && !LU.has(pU) && !(vA(oU) === cU && Up),
                    setHovered: DU,
                    padActions: dp(UU),
                    marked: NU.has(pU),
                    lock: LU.get(pU),
                    itemInfo: zU
                  }, cU)
                }))
              }), (0, vU.jsx)(VA, {
                selectedIdx: pp,
                hidden: qU && WU.steppingSlots
              })]
            }), (0, vU.jsx)(KA, {
              show: cU,
              recipeItem: oU,
              detail: OU,
              onCraft: dU,
              setHovered: DU,
              craftButtonRef: fU,
              onPadBack: Hp,
              showPadShortcut: qU,
              refusedCount: RU,
              lock: LU.get(oU.name),
              itemInfo: zU
            })]
          })]
        })]
      })
    }
    const TA = "ScrollbarTouchStrip";

    function fA(UU, pU, aU) {
      var EU;
      const cU = UU.elementFromPoint(pU, aU);
      return null !== cU && cU.classList.contains(TA) ? null !== (EU = UU.elementsFromPoint(pU, aU).find((UU => !UU.classList.contains(TA)))) && void 0 !== EU ? EU : null : cU
    }

    function WA(UU) {
      let {
        y: pU,
        clientHeight: aU,
        scrollHeight: EU,
        scrollTop: cU
      } = UU;
      const XU = aU,
        dU = Math.max(1, EU - aU),
        HU = Math.min(XU, XU * aU / Math.max(1, EU)),
        sU = (XU - HU) * Math.min(dU, Math.max(0, cU)) / dU,
        hU = Math.max(0, (44 - HU) / 2);
      return pU >= sU - hU && pU <= sU + HU + hU ? {
        kind: "drag",
        scrollPerPixel: dU / Math.max(1, XU - HU)
      } : {
        kind: "page",
        by: (pU < sU ? -1 : 1) * aU * .875
      }
    }

    function qA(UU, pU) {
      let aU = 0,
        EU = 0,
        cU = UU;
      for (; cU !== pU;) {
        aU += cU.offsetLeft, EU += cU.offsetTop;
        const UU = cU.offsetParent;
        if (!UU) return null;
        UU !== pU && (aU += UU.clientLeft, EU += UU.clientTop), cU = UU
      }
      return {
        x: aU,
        y: EU
      }
    }

    function lA(UU) {
      let {
        scrollerRef: pU,
        panel: aU,
        stopAt: EU
      } = UU;
      const cU = (0, XU.useRef)(null);
      (0, XU.useEffect)((() => {
        const UU = pU.current,
          XU = cU.current;
        if (!UU || !XU) return;
        const dU = () => {
          var pU, cU;
          const dU = UU.scrollHeight - UU.clientHeight > 1;
          XU.style.display = dU ? "" : "none";
          const HU = dU && XU.offsetParent ? qA(UU, XU.offsetParent) : null;
          if (!HU) return void(XU.style.display = "none");
          const sU = HU.x + UU.clientLeft + UU.clientWidth,
            hU = HU.y + UU.clientTop;
          let DU = 44;
          const vU = UU.getBoundingClientRect(),
            AU = UU.offsetWidth / Math.max(1, vU.width),
            nU = vU.left + (UU.clientLeft + UU.clientWidth) / AU,
            MU = null === EU || void 0 === EU || null === (pU = EU()) || void 0 === pU ? void 0 : pU.getBoundingClientRect(),
            KU = !!MU && MU.top < vU.bottom && MU.bottom > vU.top && MU.left >= nU && MU ? MU.left : null === aU || void 0 === aU || null === (cU = aU()) || void 0 === cU ? void 0 : cU.getBoundingClientRect().right;
          void 0 !== KU && (DU = Math.max(0, Math.min(DU, (KU - nU) * AU))), XU.style.left = `${sU}px`, XU.style.top = `${hU}px`, XU.style.width = `${DU}px`, XU.style.height = `${UU.clientHeight}px`
        };
        dU(), window.addEventListener("resize", dU);
        const HU = new ResizeObserver(dU);
        HU.observe(UU);
        const sU = () => {
          for (const pU of UU.children) HU.observe(pU)
        };
        sU();
        const hU = new MutationObserver((() => {
          sU(), dU()
        }));
        hU.observe(UU, {
          childList: !0
        });
        for (const pU of [XU.parentElement, XU.offsetParent, null === aU || void 0 === aU ? void 0 : aU(), null === EU || void 0 === EU ? void 0 : EU()]) pU && HU.observe(pU);
        return () => {
          window.removeEventListener("resize", dU), HU.disconnect(), hU.disconnect()
        }
      }), [pU, aU, EU]);
      return (0, vU.jsx)("div", {
        ref: cU,
        className: TA,
        onPointerDown: UU => {
          const aU = pU.current,
            EU = cU.current;
          if (!aU || !EU) return;
          UU.preventDefault(), UU.stopPropagation();
          const XU = EU.getBoundingClientRect(),
            dU = EU.offsetHeight / Math.max(1, XU.height),
            HU = WA({
              y: (UU.clientY - XU.top) * dU,
              clientHeight: aU.clientHeight,
              scrollHeight: aU.scrollHeight,
              scrollTop: aU.scrollTop
            });
          if ("page" === HU.kind) return void aU.scrollBy({
            top: HU.by,
            behavior: "smooth"
          });
          EU.setPointerCapture(UU.pointerId);
          const sU = UU.pointerId,
            hU = UU.clientY,
            DU = aU.scrollTop,
            vU = UU => {
              UU.pointerId === sU && (aU.scrollTop = DU + (UU.clientY - hU) * dU * HU.scrollPerPixel)
            },
            AU = UU => {
              UU.pointerId === sU && (EU.removeEventListener("pointermove", vU), EU.removeEventListener("pointerup", AU), EU.removeEventListener("pointercancel", AU))
            };
          EU.addEventListener("pointermove", vU), EU.addEventListener("pointerup", AU), EU.addEventListener("pointercancel", AU)
        },
        onWheel: UU => {
          const aU = pU.current;
          if (aU) {
            const pU = UU.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : UU.deltaMode === WheelEvent.DOM_DELTA_PAGE ? aU.clientHeight : 1;
            aU.scrollTop += UU.deltaY * pU
          }
        },
        onPointerUp: UU => UU.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var RA = aU(3098),
      FA = aU(13744);
    class PA {
      constructor(UU, pU, aU) {
        this.commit = UU, this.delayMs = pU, this.defers = aU, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const UU = this.pending;
          null !== UU && (this.pending = null, this.commit(UU))
        }
      }
      type(UU) {
        this.pending = UU, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(UU) {
        var pU;
        return null !== (pU = this.pending) && void 0 !== pU ? pU : UU
      }
      isHeld() {
        return this.held
      }
      setHeld(UU) {
        this.held = UU, UU || this.flush()
      }
    }

    function IA(UU, pU) {
      for (let aU = UU.indexOf(pU); - 1 !== aU; aU = UU.indexOf(pU, aU + 1))
        if (0 === aU || !/[\p{L}\p{M}\p{N}]/u.test(UU[aU - 1])) return !0;
      return !1
    }

    function ZA() {
      const UU = (0, UH.creativeItemIds)();
      return {
        names: UU.map((UU => {
          var pU;
          return [kv(null !== (pU = (0, Od.h)(UU)) && void 0 !== pU ? pU : "")]
        })),
        altNames: [...(0, UH.creativeAltNames)()].map((pU => {
          let [aU, EU] = pU;
          return [UU.indexOf(aU), ov(EU)]
        }))
      }
    }

    function xA(UU, pU) {
      const aU = kv(pU);
      return UU.includes(aU) ? UU : [...UU, aU]
    }

    function zA(UU, pU) {
      return UU.includes(pU) ? UU === pU ? 0 : IA(UU, pU) ? 1 : 2 : null
    }

    function BA(UU, pU) {
      let {
        names: aU,
        altNames: EU
      } = UU;
      const cU = [
        [],
        [],
        []
      ];
      for (const [dU, HU] of aU.entries()) {
        let UU = null;
        for (const aU of HU) {
          const EU = zA(aU, pU);
          null !== EU && (null === UU || EU < UU) && (UU = EU)
        }
        null !== UU && cU[UU].push(dU)
      }
      const XU = new Set(cU.flat());
      for (const [dU, HU] of EU) HU.some((UU => UU.includes(pU))) && XU.add(dU);
      return [...XU]
    }
    class uA {
      constructor(UU) {
        this.onShownNames = UU, this.english = null, this.shown = null, this.wanted = null, this.timer = void 0
      }
      getEnglish() {
        var UU;
        const pU = (0, Od.k)();
        return (null === (UU = this.english) || void 0 === UU ? void 0 : UU.version) !== pU && (this.english = {
          version: pU,
          names: ZA()
        }), this.english.names
      }
      getWithShown(UU) {
        var pU;
        return (null === (pU = this.shown) || void 0 === pU ? void 0 : pU.source.t) === UU ? this.shown.names : null
      }
      readShown(UU, pU) {
        var aU;
        (null === (aU = this.wanted) || void 0 === aU ? void 0 : aU.itemInfo) === UU && this.wanted.t === pU || (this.wanted = {
          itemInfo: UU,
          t: pU
        }, void 0 === this.timer && this.startReading(this.wanted))
      }
      stop() {
        clearTimeout(this.timer), this.timer = void 0, this.wanted = null
      }
      startReading(UU) {
        const {
          names: pU,
          altNames: aU
        } = this.getEnglish(), EU = (0, UH.creativeItemIds)(), cU = [], XU = () => {
          const dU = performance.now() + 6;
          for (; cU.length < pU.length;) {
            var HU;
            if (performance.now() >= dU) return void(this.timer = setTimeout(XU));
            const aU = null !== (HU = (0, Od.h)(EU[cU.length])) && void 0 !== HU ? HU : "";
            cU.push(xA(pU[cU.length], gv(aU, UU.itemInfo, UU.t)))
          }
          this.timer = void 0, this.shown = {
            source: UU,
            names: {
              names: cU,
              altNames: aU
            }
          }, null !== this.wanted && this.wanted !== UU && this.startReading(this.wanted), this.onShownNames()
        };
        this.timer = setTimeout(XU)
      }
    }

    function YA(UU, pU) {
      let {
        show: aU,
        inEnglish: EU,
        t: cU
      } = pU;
      const dU = aU && "" !== UU,
        HU = (0, XU.useRef)(dU);
      HU.current = dU;
      const [, sU] = (0, XU.useReducer)((UU => UU + 1), 0), [hU] = (0, XU.useState)((() => new uA((() => {
        HU.current && sU()
      }))));
      (0, XU.useEffect)((() => () => {
        hU.stop()
      }), [hU]);
      const DU = (0, mU.j)("itemInfo", (UU => dU && !EU ? UU : null));
      (0, XU.useEffect)((() => {
        null !== DU && hU.readShown(DU, cU)
      }), [hU, DU, cU]);
      const vU = EU ? null : hU.getWithShown(cU);
      return {
        names: "" === UU ? null : null !== vU && void 0 !== vU ? vU : hU.getEnglish(),
        reading: dU && !EU && null === vU,
        readAhead: () => {
          EU || hU.readShown(MU.gameBridge.latest("itemInfo"), cU)
        }
      }
    }
    var NA = aU(1628);
    const LA = () => document.querySelector(".Inventory .InvenBodyRight"),
      GA = () => document.querySelector(".Inventory .InvenLeftSide");

    function SA(UU) {
      return null === UU ? "creativeInventory:all" : `creativeInventory:${UU}`
    }

    function iA(UU) {
      let {
        category: pU
      } = UU;
      return null === pU ? (0, vU.jsx)(SU.d, {
        name: "layer-group"
      }) : (0, vU.jsx)(NU.d, {
        itemName: UH.creativeItemCategoryIcons[pU],
        amount: 0
      })
    }

    function jA(UU) {
      let {
        labelKey: pU,
        isSelected: aU,
        onSelect: EU,
        setHovered: cU,
        children: XU
      } = UU;
      return (0, vU.jsx)("div", {
        className: HU()("CreativeCategoryTab", {
          Selected: aU
        }),
        "data-click-sound": "on",
        onClick: EU,
        onPointerEnter: UU => {
          (0, OU.u)(UU) || cU(!0, {
            name: {
              translationKey: pU
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          cU(!1)
        },
        children: XU
      })
    }

    function eA(UU) {
      let {
        categories: pU,
        selectedCategory: aU,
        onSelect: EU
      } = UU;
      const {
        t: cU
      } = (0, lU.J)(), [dU, sU] = (0, XU.useState)(!1), hU = (0, XU.useRef)(null), DU = (0, XU.useCallback)((() => {
        sU(!1)
      }), []);
      return (0, RA.e)(hU, DU), (0, vU.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: hU,
        children: [(0, vU.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          "data-click-sound": "on",
          onClick: () => {
            sU(!dU)
          },
          children: [(0, vU.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, vU.jsx)(iA, {
              category: aU
            })
          }), (0, vU.jsx)("span", {
            children: cU(SA(aU))
          }), (0, vU.jsx)(SU.d, {
            name: dU ? "caret-up" : "caret-down"
          })]
        }), dU && (0, vU.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: pU.map((UU => (0, vU.jsxs)("div", {
            className: HU()("CreativeCategoryDropdownOption", {
              Selected: aU === UU
            }),
            "data-click-sound": "on",
            onClick: () => {
              EU(UU), sU(!1)
            },
            children: [(0, vU.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, vU.jsx)(iA, {
                category: UU
              })
            }), (0, vU.jsx)("span", {
              children: cU(SA(UU))
            })]
          }, null !== UU && void 0 !== UU ? UU : "all")))
        })]
      })
    }
    const QA = (0, XU.memo)((function(UU) {
      let {
        creativeScrollDiv: pU,
        playerInvenNumSlots: aU,
        getSetHoveringForIdx: EU,
        getPointerDownForIdx: cU,
        getPointerUpForIdx: dU,
        creativeSearchVal: sU,
        setCreativeSearchVal: DU,
        creativeCategory: AU,
        setCreativeCategory: nU,
        show: KU
      } = UU;
      const {
        t: VU,
        selectedLanguage: bU
      } = (0, lU.J)(), CU = (0, mU.l)("creativeVisibility"), {
        userContext: rU
      } = (0, TX.d)(), TU = (0, WU.h)("canUseDevCreativeItems"), qU = rU.playerHasRank("developer") || !!TU, RU = (0, XU.useMemo)((() => yA(CU, qU)), [CU, qU]);
      (0, XU.useEffect)((() => {
        const UU = (0, UH.creativeItemIds)();
        MU.gameBridge.send("prewarmCreativeIcons", RU.filter((pU => !(0, UH.showOnlyInCreativeCategory)(UU[pU]))).slice(0, 63).map((pU => String(UU[pU]))))
      }), [RU]);
      const FU = (0, XU.useMemo)((() => {
          const UU = (0, UH.creativeItemIds)(),
            pU = new Set(RU.map((pU => (0, UH.creativeCategoryOf)(UU[pU]))));
          return UH.creativeItemCategories.filter((UU => pU.has(UU)))
        }), [RU]),
        PU = null !== AU && FU.includes(AU) ? AU : null,
        IU = bU.code === NA.c.ENGLISH,
        ZU = kv(sU),
        xU = IU ? ZU : ZU.trim(),
        {
          names: zU,
          reading: BU,
          readAhead: uU
        } = YA(xU, {
          show: KU,
          inEnglish: IU,
          t: VU
        }),
        YU = (0, XU.useMemo)((() => null === zU ? RU : kA(xU, zU, CU, qU)), [RU, xU, zU, CU, qU]),
        NU = (0, XU.useMemo)((() => {
          const UU = (0, UH.creativeItemIds)();
          if (null !== PU) {
            const pU = YU.filter((pU => (0, UH.creativeCategoryOf)(UU[pU]) === PU));
            return "" !== xU ? pU : (0, UH.orderCreativeTabIdxs)(pU)
          }
          return "" === xU ? YU.filter((pU => !(0, UH.showOnlyInCreativeCategory)(UU[pU]))) : YU
        }), [YU, PU, xU]),
        LU = (0, XU.useMemo)((() => NU.map((UU => {
          const pU = aU + UU;
          return (0, vU.jsx)(dp, {
            idx: pU,
            draggedInfo: null,
            specialItemInfo: null,
            setHovered: EU(pU),
            pointerDown: cU(pU),
            pointerUp: dU(pU)
          }, pU)
        }))), [NU, aU, EU, cU, dU]),
        GU = EU();

      function iU(UU) {
        nU(UU), pU.current.scrollTop = 0
      }
      const jU = [null, ...FU],
        {
          isTouchScreen: eU
        } = (0, fU.o)(["isTouchScreen"]),
        QU = !eU,
        tU = (0, XU.useRef)(null),
        [JU, yU] = (0, XU.useState)(0);
      (0, XU.useEffect)((() => {
        const UU = tU.current;
        if (!UU) return;
        const pU = new ResizeObserver((UU => {
          yU(UU[0].contentRect.height)
        }));
        return pU.observe(UU), () => {
          pU.disconnect()
        }
      }), [QU]);
      const kU = (0, XU.useRef)(null),
        oU = (0, XU.useCallback)((function UU() {
          "up" === kU.current ? pU.current.scrollTop -= 10 : "down" === kU.current && (pU.current.scrollTop += 10), kU.current && requestAnimationFrame(UU)
        }), [pU]),
        gU = (0, XU.useCallback)((function(UU) {
          kU.current || (kU.current = UU, oU())
        }), [oU]);

      function wU() {
        kU.current = null
      }
      const OU = (0, XU.useRef)({
        creativeSearchVal: sU,
        setCreativeSearchVal: DU
      });
      OU.current = {
        creativeSearchVal: sU,
        setCreativeSearchVal: DU
      };
      const [pp] = (0, XU.useState)((() => new PA((UU => {
        OU.current.setCreativeSearchVal(UU)
      }), 250, Up.m))), ap = UU => {
        var aU;
        null === (aU = pU.current) || void 0 === aU || aU.classList.toggle("CreativeItemSlotsStale", UU)
      };
      (0, hU.c)(FA.e, (UU => {
        pp.setHeld(UU), UU || ap(!1)
      })), (0, XU.useEffect)((() => pp.flush), [pp]);
      const Ep = (0, vU.jsx)(yv.e, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: sU,
          maxLength: 1e4,
          onValueChange: (UU, pU) => {
            "" === pp.getTyped(OU.current.creativeSearchVal) && "" !== UU && nU(null), pp.type(UU), ap(pp.isHeld())
          },
          onEnter: pp.flush,
          blurOnEnter: !0
        }),
        cp = (0, vU.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [eU && (0, vU.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, vU.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                (0, Np.o)(), gU("up")
              },
              onPointerLeave: wU,
              onPointerUp: wU,
              children: (0, vU.jsx)(SU.d, {
                name: "arrow-up"
              })
            }), (0, vU.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                (0, Np.o)(), gU("down")
              },
              onPointerLeave: wU,
              onPointerUp: wU,
              children: (0, vU.jsx)(SU.d, {
                name: "arrow-up"
              })
            })]
          }), (0, vU.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: pU,
            children: [0 === NU.length && "" !== sU && !BU && (0, vU.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: VU("general:noResults")
            }), (0, vU.jsx)(Jv.c, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [sU, PU],
              observerRoot: "CreativeItemSlots",
              observing: KU,
              children: LU
            })]
          }), eU && (0, vU.jsx)(lA, {
            scrollerRef: pU,
            panel: GA,
            stopAt: LA
          })]
        });
      return (0, vU.jsxs)("div", {
        className: HU()("CreativeItemSlotsWrapper", QU ? "WithRail" : "WithDropdown"),
        children: [QU && (0, vU.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: tU,
          style: {
            "--rail-height": JU > 0 ? `${JU}px` : void 0,
            "--tab-rows": Math.ceil(jU.length / 2)
          },
          children: jU.map((UU => (0, vU.jsx)(jA, {
            labelKey: SA(UU),
            isSelected: PU === UU,
            onSelect: () => {
              iU(UU)
            },
            setHovered: GU,
            children: (0, vU.jsx)(iA, {
              category: UU
            })
          }, null !== UU && void 0 !== UU ? UU : "all")))
        }), (0, vU.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, vU.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            onFocus: uU,
            children: [Ep, !QU && (0, vU.jsx)(eA, {
              categories: jU,
              selectedCategory: PU,
              onSelect: iU
            })]
          }), cp]
        })]
      })
    }));

    function tA(UU) {
      var pU;
      return null !== (pU = (0, Od.h)(UU)) && void 0 !== pU ? pU : ""
    }

    function JA(UU, pU, aU) {
      var EU;
      let {
        publicLobby: cU,
        shownInGame: XU
      } = pU;
      const dU = (0, UH.creativeItemIds)()[UU];
      return !(0, UH.itemIsDisabled)(dU, cU, null === (EU = XU[tA(dU)]) || void 0 === EU || EU, aU)
    }

    function yA(UU, pU) {
      const aU = (0, UH.creativeItemIds)();
      return [...aU.keys()].filter((EU => !(0, UH.showOnlyInCreativeSearch)(aU[EU]) && JA(EU, UU, pU)))
    }

    function kA(UU, pU, aU, EU) {
      return BA(pU, UU).filter((UU => JA(UU, aU, EU)))
    }
    var oA = aU(40350);

    function gA(UU) {
      return UU > bp.h
    }

    function mA(UU) {
      const pU = UU / 2,
        aU = [];
      for (let EU = 0; EU < pU / 6; EU++)
        for (let UU = 0; UU < 12; UU++) {
          const cU = UU < 6 ? 0 : pU;
          aU.push(cU + 6 * EU + UU % 6)
        }
      return aU
    }

    function wA(UU) {
      let {
        numSlots: pU,
        renderSlot: aU
      } = UU;
      const {
        t: EU
      } = (0, lU.J)(), cU = (0, XU.useRef)(null);
      var dU;
      return dU = cU, (0, XU.useLayoutEffect)((() => {
        var UU;
        const pU = null === (UU = dU.current) || void 0 === UU ? void 0 : UU.closest(".InvenBody");
        if (!pU) return;
        const aU = () => {
          pU.style.zoom = "";
          const UU = parseFloat(getComputedStyle(document.documentElement).fontSize),
            aU = window.innerWidth - 2 * UU,
            EU = pU.getBoundingClientRect().width;
          EU > aU && (pU.style.zoom = "" + aU / EU)
        };
        return aU(), window.addEventListener("resize", aU), () => {
          window.removeEventListener("resize", aU), pU.style.zoom = ""
        }
      }), [dU]), (0, vU.jsxs)("div", {
        ref: cU,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, vU.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: EU("doubleChest:title")
        }), (0, vU.jsx)("div", {
          className: "GridItemSlots",
          children: mA(pU).map((UU => aU(UU)))
        })]
      })
    }

    function OA(UU) {
      let {
        Md: pU,
        initialPasskey: aU
      } = UU;
      const {
        t: EU
      } = (0, lU.J)(), [cU, dU] = (0, XU.useState)(aU), [HU, sU] = (0, XU.useState)(aU);
      (0, XU.useEffect)((() => {
        dU(aU), sU(aU)
      }), [...pU]);
      return (0, vU.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, vU.jsx)("div", {
          className: "SmallTextBold",
          children: EU("ironChest:currentPasskey", {
            currentPasskey: cU.join("")
          })
        }), (0, vU.jsx)(Bv, {
          className: "IronChestPasskeyEditor",
          pH: HU,
          onPasskeyUpdated: sU,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            MU.gameBridge.send("changeIronChestPasskey", {
              pos: [...pU],
              pH: [...HU]
            }), dU([...HU])
          }
        })]
      })
    }

    function Un(UU, pU) {
      return "Iron" === UU.type && UU.ironChest.ownerDbId === pU
    }

    function pn(UU) {
      let {
        variation: pU,
        canCraft: aU,
        show: EU,
        creativeMounted: cU,
        specialItemRef: XU,
        draggedInfo: dU,
        getSetHovering: sU,
        getPointerDownForIdx: hU,
        getPointerUpForIdx: DU,
        enchantingTablePosition: AU,
        enchantingTableBlockName: nU,
        selectedCraftable: MU,
        dispatchSelectedCraftable: KU,
        creativeScrollDiv: VU,
        creativeSearchVal: bU,
        setCreativeSearchVal: CU,
        creativeCategory: rU,
        setCreativeCategory: TU,
        onCraft: fU
      } = UU;
      const {
        userContext: WU
      } = (0, TX.d)(), {
        t: qU
      } = (0, lU.J)(), RU = (0, mU.j)("inventory", (UU => UU.chest)), FU = (0, mU.j)("inventory", (UU => UU.player.length)), PU = (0, mU.j)("inventory", (UU => UU.creative));
      if (0 === FU) return null;
      let IU, ZU;
      const xU = UU => {
          const pU = FU + UU;
          return (0, vU.jsx)(dp, {
            idx: pU,
            draggedInfo: dU,
            specialItemInfo: XU.current,
            setHovered: sU(pU),
            pointerDown: hU(pU),
            pointerUp: DU(pU)
          }, pU)
        },
        zU = RU ? (0, oA.b)(RU.type) : null;
      if (zU) IU = HU()("InvenLeftSideChestCustom", zU.className), ZU = (0, vU.jsx)("div", {
        className: HU()("ChestItemSlotsWrapper", {
          [dX.e]: !EU
        }),
        children: zU.render({
          Md: RU.pos,
          renderSlot: xU
        })
      });
      else if (RU) {
        const UU = RU.pos,
          pU = "Iron" === RU.type || "Moonstone" === RU.type ? RU.type : "Standard";
        IU = `InvenLeftSideChest${pU}`;
        const aU = gA(RU.numSlots);
        ZU = (0, vU.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [Un(RU, WU.whamm) && (0, vU.jsx)(OA, {
            Md: UU,
            initialPasskey: RU.ironChest.pH
          }), aU && (0, vU.jsx)(wA, {
            numSlots: RU.numSlots,
            renderSlot: xU
          }), !aU && (0, vU.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, vU.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: qU("Moonstone" === pU ? "item:moonstoneChest" : "Iron" === pU ? "item:ironChest" : "item:chest")
            }), (0, vU.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(RU.numSlots).fill(0).map(((UU, pU) => xU(pU)))
            })]
          })]
        })
      } else if (!PU || pU && aU)
        if (aU && "Enchanting Table" === pU) IU = `InvenLeftSide${(null!==nU&&void 0!==nU?nU:"").replace(/ /gi,"")}`, ZU = (0, vU.jsx)(iv, {
          specialItemInfo: XU.current,
          setHovered: sU,
          pointerDown: hU(wU),
          pointerUp: DU(wU),
          enchantingTablePosition: AU,
          enchantingTableBlockName: nU
        });
        else if (aU && "Salvaging Table" === pU) IU = "InvenLeftSideSalvagingTable", ZU = (0, vU.jsx)(ev, {
        specialItemInfo: XU.current,
        setSpecialItemInfo: UU => {
          XU.current = UU
        },
        setHovered: sU,
        pointerDown: hU(wU),
        pointerUp: DU(wU)
      });
      else {
        if (!aU) return null;
        IU = `InvenLeftSide${(null!==pU&&void 0!==pU?pU:"HandCrafting").replace(/ /gi,"")}`, ZU = (0, vU.jsx)(rA, {
          show: EU,
          onCraft: fU,
          craftingStation: pU,
          selectedCraftable: MU,
          dispatchSelectedCraftable: KU,
          setHovered: sU()
        })
      } else IU = "InvenLeftSideCreative", ZU = cU ? (0, vU.jsx)(QA, {
        creativeScrollDiv: VU,
        playerInvenNumSlots: FU,
        getSetHoveringForIdx: sU,
        getPointerDownForIdx: hU,
        getPointerUpForIdx: DU,
        creativeSearchVal: bU,
        setCreativeSearchVal: CU,
        creativeCategory: rU,
        setCreativeCategory: TU,
        show: EU
      }) : null;
      const BU = !!RU || aU && !!pU;
      return (0, vU.jsx)(aX.e, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${IU}`,
        "data-pad-inventory-start": BU ? "" : void 0,
        children: ZU
      })
    }
    var an = aU(438),
      En = aU(25203),
      cn = aU(25208),
      Xn = aU(25214);
    const dn = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: aU(25223)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: cn
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: Xn
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: aU(25231)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: En
      }
    };

    function Hn(UU) {
      const {
        sprite: pU,
        image: aU
      } = dn[UU];
      return yD(pU, eD.h.ITEM, aU)
    }

    function sn(UU) {
      let {
        draggedInfo: pU,
        specialItemInfo: aU,
        craftFlyAnims: EU,
        getSetHovering: cU,
        getPointerDownForIdx: XU,
        getPointerUpForIdx: dU,
        variation: HU,
        canCraft: sU,
        isNewSlot: hU
      } = UU;
      const DU = (0, mU.j)("inventory", (UU => UU.player.length));
      return 0 === DU ? null : (0, vU.jsxs)(aX.e, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, vU.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(an.b.length).fill(0).map(((UU, AU) => {
            const nU = DU - an.b.length + AU;
            return (0, vU.jsx)(dp, {
              idx: nU,
              draggedInfo: pU,
              specialItemInfo: aU,
              craftFlyHoldbackInfo: np(EU, nU),
              setHovered: cU(nU),
              pointerDown: XU(nU),
              pointerUp: dU(nU),
              defaultIconB64: Hn(an.b[AU]),
              variation: sU ? HU : void 0,
              showNewDot: hU(nU)
            }, nU)
          }))
        }), (0, vU.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(DU - 10 - an.b.length).fill(0).map(((UU, AU) => {
            const nU = DU - an.b.length - AU - 1;
            return (0, vU.jsx)(dp, {
              idx: nU,
              draggedInfo: pU,
              specialItemInfo: aU,
              craftFlyHoldbackInfo: np(EU, nU),
              setHovered: cU(nU),
              pointerDown: XU(nU),
              pointerUp: dU(nU),
              variation: sU ? HU : void 0,
              showNewDot: hU(nU)
            }, nU)
          }))
        })]
      })
    }
    var hn = aU(6545);
    const Dn = {};

    function vn(UU, pU) {
      const aU = new Date;
      console.error(`${aU.getUTCHours()}:${aU.getUTCMinutes()}:${aU.getUTCSeconds()}`, UU, pU, null === pU || void 0 === pU ? void 0 : pU.stack), (0, hn.logError)("warning", `${UU}\n ${pU} "\n" ${null===pU||void 0===pU?void 0:pU.stack}`);
      const EU = UU + pU + (null === pU || void 0 === pU ? void 0 : pU.stack);
      EU in Dn || ((0, hn.logError)("error", `${UU}\n ${pU} "\n" ${null===pU||void 0===pU?void 0:pU.stack}`), Dn[EU] = !0)
    }

    function An(UU, pU) {
      var aU, EU, cU, XU, dU, HU, sU, hU;
      return UU.name === pU.name && ((null === (aU = UU.attributes) || void 0 === aU || null === (EU = aU.customAttributes) || void 0 === EU ? void 0 : EU.stackKey) === (null === (cU = pU.attributes) || void 0 === cU || null === (XU = cU.customAttributes) || void 0 === XU ? void 0 : XU.stackKey) && (!0 !== (null === (dU = UU.attributes) || void 0 === dU || null === (HU = dU.customAttributes) || void 0 === HU ? void 0 : HU.unstackable) && !0 !== (null === (sU = pU.attributes) || void 0 === sU || null === (hU = sU.customAttributes) || void 0 === hU ? void 0 : hU.unstackable)))
    }
    const nn = (UU, pU, aU, EU, cU) => {
      const XU = [];
      let dU = EU;
      if (null !== EU) {
        let HU = 0;
        for (let EU = pU; EU < aU; EU++) {
          const pU = UU(EU);
          null !== pU && void 0 !== pU && pU.stacksWithMoved && null !== pU.amount && pU.amount > 0 && (HU += Math.max(0, cU - pU.amount))
        }
        const sU = Math.min(EU, HU);
        if (sU > 0 && (XU.push({
            start: pU,
            end: aU,
            amount: sU
          }), dU = EU - sU), dU <= 0) return XU
      }
      for (let HU = aU - 1; HU >= pU; HU--)
        if (null === UU(HU)) {
          XU.push({
            start: HU,
            end: HU + 1,
            amount: dU
          });
          break
        } return XU
    };

    function Mn(UU) {
      const {
        e: pU,
        idx: aU
      } = UU, EU = (0, OU.i)(UU.readInventory(), aU), cU = (0, OU.q)(pU); - 1 === aU ? Kn(UU, cU) : aU === wU ? Vn(UU, cU) : (0, OU.D)(pU) ? bn(UU, EU) : UU.draggedInfoRef.current ? Cn(UU, aU, EU, cU) : rn(UU, aU, EU, cU)
    }

    function Kn(UU, pU) {
      const {
        draggedInfoRef: aU,
        dropFromHeld: EU,
        close: cU
      } = UU, XU = aU.current;
      XU ? EU(XU, pU && XU.amount || 1) : pU && cU()
    }

    function Vn(UU, pU) {
      const {
        e: aU,
        draggedInfoRef: EU,
        specialItemRef: cU,
        moveAmtIntoSlot: XU,
        removeDraggedInfoRef: dU
      } = UU;
      if ((0, OU.D)(aU) && cU.current) cU.current = null;
      else if (EU.current && cU.current && (EU.current.idx === cU.current.idx || An(EU.current, cU.current)) && EU.current.amount > 0 && cU.current.amount > 0 && cU.current.amount < xv.f.maxItemStackSize)
        if (EU.current.idx === cU.current.idx) {
          if (pU) {
            const UU = Math.min(EU.current.amount, xv.f.maxItemStackSize - cU.current.amount);
            cU.current.amount += UU, EU.current.amount -= UU
          } else EU.current.amount--, cU.current.amount++;
          EU.current.amount <= 0 && dU()
        } else {
          const UU = pU ? Math.min(EU.current.amount, xv.f.maxItemStackSize - cU.current.amount) : 1;
          XU(cU.current.idx, UU) && cU.current && (cU.current.amount += UU)
        }
      else if (EU.current && !cU.current && !pU && EU.current.amount > 0) EU.current.amount--, cU.current = {
        idx: EU.current.idx,
        name: EU.current.name,
        attributes: EU.current.attributes,
        amount: 1
      }, EU.current.amount <= 0 && dU();
      else {
        const UU = EU.current;
        EU.current = cU.current, cU.current = UU
      }
    }

    function bn(UU, pU) {
      var aU, EU;
      const {
        idx: cU,
        draggedInfoRef: XU,
        specialItemRef: dU,
        canCraft: HU,
        variation: sU,
        swapSlots: hU,
        moveIntoSlots: DU
      } = UU;
      if (!pU) return;
      let vU = pU.amount;
      if (cU === (null === (aU = XU.current) || void 0 === aU ? void 0 : aU.idx) && (vU = XU.current.amount <= 0 ? 0 : pU.amount - XU.current.amount), cU === (null === (EU = dU.current) || void 0 === EU ? void 0 : EU.idx) && (vU = dU.current.amount <= 0 ? 0 : pU.amount - dU.current.amount), 0 === vU) return;
      const AU = UU.readInventory(),
        nU = AU.player.length,
        MU = AU.chest,
        KU = nU - an.b.length,
        VU = () => {
          if (!(0, Up.m)()) return void DU(10, KU, cU, vU);
          const UU = UU => {
            const aU = (0, OU.i)(AU, UU);
            return aU ? {
              amount: aU.amount,
              stacksWithMoved: An(aU, pU)
            } : null
          };
          for (const pU of nn(UU, 10, KU, vU, xv.f.maxItemStackSize)) DU(pU.start, pU.end, cU, pU.amount)
        };
      if (!HU || "Enchanting Table" !== sU && "Salvaging Table" !== sU) {
        const aU = (0, kU.wb)(pU.name),
          EU = aU ? (0, kU.tb)(aU) : null;
        if (!an.b.includes(aU) || cU !== EU && (0, OU.o)(AU, UU.itemInfo, EU, cU))
          if (MU) {
            const [UU, pU] = (0, OU.z)(AU, cU);
            DU(UU, pU, cU, vU)
          } else AU.creative ? cU < 10 ? VU() : cU < nU ? DU(0, 10, cU, vU) : DU(0, nU - an.b.length, cU, null !== pU.amount ? xv.f.maxItemStackSize : null) : cU < 10 ? VU() : DU(0, 10, cU, vU);
        else cU < nU - an.b.length || cU >= nU ? !hU(EU, cU) && (0, OU.k)(AU, cU) && DU(0, KU, cU, vU) : (DU(0, nU - an.b.length, EU, vU), Kv.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
      } else dU.current = {
        idx: cU,
        name: pU.name,
        attributes: pU.attributes,
        amount: null !== pU.amount ? vU : 0
      }
    }

    function Cn(UU, pU, aU, EU) {
      const {
        draggedInfoRef: cU,
        specialItemRef: XU,
        moveAmtIntoSlot: dU,
        swapSlots: HU,
        removeItem: sU,
        removeDraggedInfoRef: hU
      } = UU, DU = UU.readInventory(), vU = cU.current.idx;
      if (aU && (pU === vU || An(cU.current, aU)) && cU.current.amount > 0 && (0, OU.b)(aU) > 0 && (aU.amount < xv.f.maxItemStackSize || pU === vU)) EU ? aU.amount + cU.current.amount <= xv.f.maxItemStackSize || pU === vU ? dU(pU, cU.current.amount) : dU(pU, xv.f.maxItemStackSize - aU.amount) : dU(pU, 1);
      else if (cU.current.amount > 0 && !aU) dU(pU, EU ? cU.current.amount : 1);
      else if (EU || aU || 0 === cU.current.amount)
        if ((0, OU.k)(DU, pU)) {
          const UU = 0 === cU.current.amount ? 1 : cU.current.amount;
          sU(cU.current.idx, UU, !1) && hU()
        } else {
          var AU;
          const aU = (null === (AU = XU.current) || void 0 === AU ? void 0 : AU.idx) === pU;
          if (HU(pU, cU.current.idx) && cU.current) {
            const EU = UU.readInventory(),
              dU = (0, OU.i)(EU, vU),
              HU = (0, OU.k)(EU, cU.current.idx);
            if (dU && cU.current.idx !== pU && !HU) {
              let UU = (0, OU.b)(dU);
              var nU, MU;
              if (aU) UU -= null !== (nU = null === (MU = XU.current) || void 0 === MU ? void 0 : MU.amount) && void 0 !== nU ? nU : 0;
              cU.current = aU && 0 === UU ? null : {
                idx: cU.current.idx,
                name: dU.name,
                attributes: dU.attributes,
                amount: UU
              }
            } else hU()
          }
        }
      else dU(pU, 1)
    }

    function rn(UU, pU, aU, EU) {
      var cU;
      const {
        draggedInfoRef: XU,
        specialItemRef: dU
      } = UU;
      if (!aU) return;
      let HU = (0, OU.b)(aU);
      const sU = (null === (cU = dU.current) || void 0 === cU ? void 0 : cU.idx) === pU;
      sU && (HU -= dU.current.amount), EU || (HU = Math.ceil(HU / 2)), XU.current = sU && 0 === HU ? null : {
        idx: pU,
        name: aU.name,
        attributes: aU.attributes,
        amount: HU
      }
    }

    function Tn(UU, pU, aU) {
      return Math.round((pU + UU) * aU) / aU - pU
    }
    const fn = new WeakMap;

    function Wn(UU) {
      const pU = window.devicePixelRatio || 1,
        aU = fn.get(UU);
      if (aU && aU.pixelRatio === pU && aU.width === window.innerWidth && aU.height === window.innerHeight) return aU;
      let EU = 0,
        cU = 0;
      const XU = UU.offsetParent;
      if (XU) {
        const UU = XU.getBoundingClientRect();
        EU = UU.left + XU.clientLeft, cU = UU.top + XU.clientTop
      }
      const dU = {
        left: EU,
        top: cU,
        pixelRatio: pU,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, Tp._)(document)
      };
      return fn.set(UU, dU), dU
    }

    function qn(UU, pU, aU) {
      const {
        left: EU,
        top: cU,
        pixelRatio: XU
      } = Wn(UU);
      return `translate(${Tn(pU,EU,XU)}px, ${Tn(aU,cU,XU)}px)`
    }

    function Rn(UU) {
      const {
        halfRem: pU
      } = Wn(UU);
      return qn(UU, pU, pU)
    }

    function Fn(UU, pU) {
      return !!pU && pU.name === UU.name
    }

    function Pn(UU, pU, aU) {
      return Fn(UU, pU) ? pU.amount - ((null === aU || void 0 === aU ? void 0 : aU.idx) === UU.idx ? aU.amount : 0) : 0
    }

    function In(UU, pU, aU) {
      return UU === pU ? aU : UU === aU ? pU : UU
    }
    const Zn = (UU, pU, aU) => {
      const EU = UU - (aU - an.b.length);
      return !(!pU || EU < 0 || EU >= an.b.length) && (0, kU.wb)(pU) !== an.b[EU]
    };

    function xn(UU) {
      return (0, XU.useMemo)((() => {
        const pU = new Map;
        return function() {
          let aU = pU.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === aU && (aU = UU(...arguments), pU.set(arguments.length <= 0 ? void 0 : arguments[0], aU)), aU
        }
      }), [UU])
    }
    var zn = aU(8660);

    function Bn(UU) {
      let pU = !1;
      const aU = (0, zn.F)((() => {
        aU(), queueMicrotask((() => {
          pU || UU()
        }))
      }));
      return () => {
        pU = !0, aU()
      }
    }

    function un(UU, pU, aU) {
      let EU = 0,
        cU = null;
      const XU = () => {
        const aU = UU.slice(EU, EU + 12);
        return EU += aU.length, pU(aU) && EU < UU.length
      };
      if (!XU()) return null;
      const dU = () => {
        cU = Bn((() => {
          cU = null;
          let UU = !1;
          try {
            UU = XU()
          } finally {
            UU ? dU() : aU()
          }
        }))
      };
      return dU(), {
        cancel: () => {
          var UU;
          null === (UU = cU) || void 0 === UU || UU(), cU = null
        }
      }
    }

    function Yn(UU, pU) {
      return Math.hypot(UU.x - pU.x, UU.y - pU.y) <= 24
    }

    function Nn() {
      let UU = null;
      return {
        nA: pU => {
          UU = {
            ...pU,
            lifted: !1
          }
        },
        lift: (pU, aU, EU, cU) => {
          var XU;
          (null === (XU = UU) || void 0 === XU ? void 0 : XU.pointerId) === pU && (cU === UU.idx && Yn(UU, {
            x: aU,
            y: EU
          }) ? UU.lifted = !0 : UU = null)
        },
        take: pU => {
          const aU = UU;
          if (UU = null, null === aU || void 0 === aU || !aU.lifted || aU.idx !== pU.idx) return !1;
          const EU = pU.timeStamp - aU.timeStamp;
          return EU >= 0 && EU <= 400 && Yn(aU, pU)
        },
        forget: () => {
          UU = null
        }
      }
    }

    function Ln(UU, pU) {
      const aU = UU.player.length;
      return !(pU < 0) && (pU < aU ? pU < aU - an.b.length : !!UU.chest && pU < aU + UU.chest.numSlots)
    }

    function Gn(UU) {
      var pU, aU;
      const EU = [],
        cU = UU.player.length + (null !== (pU = null === (aU = UU.chest) || void 0 === aU ? void 0 : aU.numSlots) && void 0 !== pU ? pU : 0);
      for (let XU = 0; XU < cU; XU++) Ln(UU, XU) && EU.push(XU);
      return EU
    }

    function Sn(UU, pU, aU) {
      var EU, cU;
      const XU = (0, OU.i)(UU, pU.idx);
      if (!XU || null === XU.amount || pU.amount <= 0 || !Ln(UU, pU.idx)) return null;
      const dU = UU.player.length,
        HU = !!(0, oA.b)(null !== (EU = null === (cU = UU.chest) || void 0 === cU ? void 0 : cU.type) && void 0 !== EU ? EU : null);
      if (pU.idx >= dU && HU) return null;
      let sU = xv.f.maxItemStackSize - XU.amount;
      const hU = Gn(UU).flatMap((EU => {
          const cU = (0, OU.i)(UU, EU),
            sU = EU >= dU;
          return EU !== pU.idx && EU !== (null === aU || void 0 === aU ? void 0 : aU.idx) && !(HU && sU) && !!cU && null !== cU.amount && cU.amount > 0 && An(cU, XU) ? [{
            idx: EU,
            amount: cU.amount
          }] : []
        })),
        DU = UU => UU >= xv.f.maxItemStackSize ? 1 : 0;
      hU.sort(((UU, pU) => DU(UU.amount) - DU(pU.amount)));
      const vU = [];
      for (const AU of hU) {
        if (sU <= 0) break;
        const UU = Math.min(AU.amount, sU);
        vU.push({
          from: AU.idx,
          amount: UU
        }), sU -= UU
      }
      return 0 === vU.length ? null : {
        moves: vU,
        heldBase: Pn(pU, XU, aU)
      }
    }

    function jn(UU, pU, aU, EU) {
      if (pU.amount <= 0 || aU === (null === EU || void 0 === EU ? void 0 : EU.idx) || !Ln(UU, aU) || (0, OU.k)(UU, pU.idx)) return null;
      const cU = (0, OU.i)(UU, aU);
      var XU;
      if (aU === pU.idx) return xv.f.maxItemStackSize - (cU ? (null !== (XU = cU.amount) && void 0 !== XU ? XU : 0) - pU.amount : 0);
      if (!cU) return xv.f.maxItemStackSize;
      if (null === cU.amount || !An(cU, pU)) return null;
      const dU = xv.f.maxItemStackSize - cU.amount;
      return dU > 0 ? dU : null
    }

    function en(UU, pU, aU, EU, cU) {
      return !aU.includes(EU) && aU.length < pU.amount && null !== jn(UU, pU, EU, cU)
    }

    function Qn(UU, pU, aU, EU, cU) {
      if (0 === aU.length) return [];
      const XU = "even" === EU ? Math.floor(pU.amount / aU.length) : 1;
      return aU.map((aU => {
        var EU;
        return {
          idx: aU,
          amount: Math.min(XU, null !== (EU = jn(UU, pU, aU, cU)) && void 0 !== EU ? EU : 0)
        }
      })).filter((UU => UU.amount > 0))
    }
    const tn = "data-spread-amount";

    function Jn() {
      return MU.gameBridge.latest("inventory")
    }
    const yn = new WeakSet;

    function kn(UU) {
      return yn.has(UU)
    }

    function gn(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.amount;
      if (!Fn(UU, pU)) return null;
      const cU = Pn(UU, pU, aU);
      return kn(UU) && cU < EU ? cU > 0 ? cU : null : pU.amount < EU ? null : EU
    }

    function mn(UU) {
      return "mouse" === UU.pointerType && void 0 !== UU.pointerId && !(0, OU.D)(UU)
    }

    function wn(UU) {
      return (0, OU.u)(UU) && void 0 !== UU.pointerId && !(0, OU.D)(UU)
    }

    function On(UU) {
      return document.querySelectorAll(`[data-inven-idx="${UU}"]`)
    }

    function UM(UU) {
      for (const pU of UU) On(pU).forEach((UU => {
        UU.removeAttribute(tn)
      }))
    }

    function pM(UU) {
      const {
        show: pU
      } = UU, aU = (0, XU.useRef)(UU);
      aU.current = UU;
      const EU = (0, XU.useRef)(null),
        cU = (0, XU.useRef)(null),
        dU = (0, XU.useRef)(null),
        HU = (0, XU.useRef)(Nn()),
        sU = (0, XU.useRef)([]),
        hU = (0, XU.useRef)(null),
        DU = (0, XU.useRef)(null),
        vU = (UU, pU) => Qn(Jn(), pU, UU.slots, UU.mode, aU.current.specialItemRef.current),
        AU = UU => {
          UM(sU.current);
          const pU = aU.current.draggedInfoRef.current,
            EU = pU && UU.slots.length >= 2 ? vU(UU, pU) : [];
          for (const aU of EU) On(aU.idx).forEach((UU => {
            UU.setAttribute(tn, String(aU.amount))
          }));
          sU.current = EU.map((UU => UU.idx))
        },
        nU = (0, XU.useCallback)((() => {
          var UU;
          const pU = cU.current;
          return cU.current = null, null === (UU = dU.current) || void 0 === UU || UU.remove(), dU.current = null, UM(sU.current), sU.current = [], pU
        }), []),
        KU = () => {
          DU.current = null
        },
        VU = (0, XU.useCallback)((() => {
          var UU;
          null === (UU = DU.current) || void 0 === UU || UU.cancel(), DU.current = null
        }), []),
        bU = UU => {
          const pU = nU();
          null !== pU && void 0 !== pU && pU.touch && (hU.current = pU.pointerId);
          const {
            draggedInfoRef: EU,
            click: cU,
            itemsMoveable: XU,
            moveAmtIntoSlot: dU,
            rerender: HU
          } = aU.current, sU = EU.current;
          if (!pU || !sU || !XU) return;
          const AU = UU ? Math.hypot(UU.clientX - pU.press.clientX, UU.clientY - pU.press.clientY) : 1 / 0,
            MU = UU && UU.timeStamp - pU.press.timeStamp <= 300 && AU <= 8;
          if (pU.OH && MU && rU(pU.slots[0])) return;
          if (1 === pU.slots.length) return void cU(pU.press, pU.slots[0]);
          const VU = vU(pU, sU).sort(((UU, pU) => Number(UU.idx === sU.idx) - Number(pU.idx === sU.idx)));
          let bU = !1;
          const CU = () => aU.current.itemsMoveable && (EU.current === sU || bU && !EU.current),
            TU = UU => {
              const pU = Jn();
              return !(0, OU.k)(pU, UU.idx) && !(0, OU.k)(pU, sU.idx) && Pn(sU, (0, OU.i)(pU, sU.idx), aU.current.specialItemRef.current) >= UU.amount
            };
          DU.current = un(VU, (UU => {
            for (const pU of UU) !CU() || bU && !TU(pU) || (dU(pU.idx, pU.amount, sU), bU ||= !EU.current);
            return HU(), CU()
          }), KU)
        },
        CU = UU => {
          cU.current = UU;
          const pU = UU => {
              var pU;
              const EU = cU.current;
              if (!EU || UU.pointerId !== EU.pointerId || (0, wv.r)(UU)) return;
              if (0 === (UU.buttons & (0 === EU.button ? 1 : 2))) return void bU(UU);
              const {
                draggedInfoRef: XU,
                specialItemRef: dU
              } = aU.current, HU = XU.current, sU = null === (pU = document.elementFromPoint(UU.clientX, UU.clientY)) || void 0 === pU ? void 0 : pU.closest("[data-inven-idx]"), hU = sU ? parseInt(sU.getAttribute("data-inven-idx")) : NaN;
              HU && !Number.isNaN(hU) && en(Jn(), HU, EU.slots, hU, dU.current) && (EU.slots.push(hU), AU(EU))
            },
            EU = UU => {
              const pU = cU.current;
              UU.pointerId === (null === pU || void 0 === pU ? void 0 : pU.pointerId) && (pU.touch && "pointercancel" === UU.type ? nU() : bU(UU))
            },
            XU = () => {
              var UU;
              if (null !== (UU = cU.current) && void 0 !== UU && UU.touch) return hU.current = cU.current.pointerId, void nU();
              bU()
            },
            HU = UU => {
              UU.preventDefault()
            };
          document.addEventListener("pointermove", pU, !0), document.addEventListener("pointerup", EU, !0), document.addEventListener("pointercancel", EU, !0), document.addEventListener("dragstart", HU, !0), window.addEventListener("blur", XU), dU.current = {
            remove: () => {
              document.removeEventListener("pointermove", pU, !0), document.removeEventListener("pointerup", EU, !0), document.removeEventListener("pointercancel", EU, !0), document.removeEventListener("dragstart", HU, !0), window.removeEventListener("blur", XU)
            }
          }
        },
        rU = UU => {
          var pU, EU;
          const {
            draggedInfoRef: cU,
            specialItemRef: XU,
            rerender: dU
          } = aU.current, HU = cU.current;
          if (!HU || HU.idx !== UU) return !1;
          const sU = Sn(Jn(), HU, XU.current);
          if (!sU) return !1;
          let hU = 0;
          const vU = (null !== (pU = null === (EU = (0, OU.i)(Jn(), UU)) || void 0 === EU ? void 0 : EU.amount) && void 0 !== pU ? pU : 0) - sU.heldBase;
          return DU.current = un(sU.moves, (pU => {
            if (cU.current !== HU || !aU.current.itemsMoveable) return !1;
            const EU = hU;
            for (const aU of pU) XU = UU, DU = aU.from, AU = aU.amount, MU.gameBridge.send("moveInventoryItem", {
              from: DU,
              to: XU,
              amount: AU
            }) && (hU += aU.amount);
            var XU, DU, AU, nU, KU;
            hU > EU && (HU.amount = (null !== (nU = null === (KU = (0, OU.i)(Jn(), UU)) || void 0 === KU ? void 0 : KU.amount) && void 0 !== nU ? nU : sU.heldBase + hU) - vU, yn.add(HU), dU());
            return hU > EU
          }), KU), hU > 0
        },
        TU = (UU, pU) => !!rU(pU) && (hU.current = UU.pointerId, !0),
        fU = (UU, pU) => {
          var XU;
          const {
            draggedInfoRef: dU,
            specialItemRef: sU,
            click: vU
          } = aU.current, AU = wn(UU);
          if (hU.current = null, DU.current && (mn(UU) || AU)) return void(AU && (hU.current = UU.pointerId));
          if (!mn(UU) && !AU || pU < 0 || cU.current) return EU.current = null, HU.current.forget(), void vU(UU, pU);
          const nU = EU.current;
          EU.current = null;
          const MU = AU && 0 === UU.button ? {
              pointerId: UU.pointerId,
              idx: pU,
              x: UU.clientX,
              y: UU.clientY,
              timeStamp: UU.timeStamp
            } : null,
            KU = null !== MU && HU.current.take(MU);
          MU || HU.current.forget();
          const VU = !AU && 0 === UU.button && (null === nU || void 0 === nU ? void 0 : nU.idx) === pU && UU.timeStamp - nU.timeStamp <= 300,
            bU = dU.current;
          if (KU && (null === bU || void 0 === bU ? void 0 : bU.idx) === pU && TU(UU, pU)) return;
          if (bU && (AU ? 0 === UU.button : 0 === UU.button || 2 === UU.button) && null !== jn(Jn(), bU, pU, sU.current)) return void CU({
            pointerId: UU.pointerId,
            button: UU.button,
            mode: 0 === UU.button ? "even" : "one",
            slots: [pU],
            press: UU,
            touch: AU,
            OH: VU
          });
          if (VU && rU(pU)) return;
          vU(UU, pU);
          const fU = !bU && (null === (XU = dU.current) || void 0 === XU ? void 0 : XU.idx) === pU;
          if (!AU && fU && 0 === UU.button && (EU.current = {
              idx: pU,
              timeStamp: UU.timeStamp
            }), MU && fU) {
            if (KU && TU(UU, pU)) return;
            HU.current.nA(MU)
          }
        },
        WU = (0, XU.useRef)(fU);
      WU.current = fU;
      const qU = (0, XU.useCallback)(((UU, pU) => {
        WU.current(UU, pU)
      }), []);
      (0, XU.useEffect)((() => {
        if (!pU) return;
        const UU = HU.current,
          aU = pU => {
            var aU;
            const EU = null === (aU = document.elementFromPoint(pU.clientX, pU.clientY)) || void 0 === aU ? void 0 : aU.closest("[data-inven-idx]");
            UU.lift(pU.pointerId, pU.clientX, pU.clientY, EU ? parseInt(EU.getAttribute("data-inven-idx")) : NaN)
          },
          EU = () => {
            UU.forget()
          };
        return document.addEventListener("pointerup", aU, !0), document.addEventListener("pointercancel", EU, !0), () => {
          document.removeEventListener("pointerup", aU, !0), document.removeEventListener("pointercancel", EU, !0)
        }
      }), [pU]), (0, XU.useEffect)((() => (pU || (nU(), VU(), EU.current = null, HU.current.forget()), () => {
        nU(), VU()
      })), [pU, nU, VU]);
      const lU = (0, XU.useCallback)((() => null !== cU.current || null !== DU.current), []),
        RU = (0, XU.useCallback)((UU => hU.current === UU), []);
      return {
        slotPress: qU,
        spreadPending: lU,
        consumeSpreadRelease: (0, XU.useCallback)((UU => {
          const pU = hU.current === UU;
          return pU && (hU.current = null), pU
        }), []),
        touchPressConsumed: RU,
        cancelTouchSpread: (0, XU.useCallback)((() => {
          var UU;
          null !== (UU = cU.current) && void 0 !== UU && UU.touch && nU()
        }), [nU])
      }
    }

    function aM() {
      return MU.gameBridge.latest("inventory")
    }

    function EM(UU, pU, aU) {
      return MU.gameBridge.send("removeInventoryItem", {
        slot: UU,
        amount: pU,
        drop: aU
      })
    }

    function cM(UU) {
      return (0, OU.e)(UU, MU.gameBridge.latest("itemInfo"), MU.gameBridge.latest("stationItems").enchantable)
    }

    function XM(UU) {
      let {
        show: pU,
        close: aU,
        canCraft: EU,
        variation: cU,
        inventoryItemsMoveable: dU,
        setCraftFlyAnims: HU
      } = UU;
      (0, mU.l)("itemInfo");
      const [sU, hU] = (0, XU.useState)(null), [DU, vU] = (0, XU.useState)(null), [AU, nU] = (0, XU.useState)(!1), KU = (0, XU.useRef)(null), VU = (0, XU.useRef)(null), bU = (0, XU.useRef)(null), CU = (0, XU.useRef)(null), [rU, TU] = (0, XU.useReducer)((UU => UU + 1), 0), fU = (0, XU.useRef)(pU);
      fU.current = pU;
      const WU = (0, XU.useCallback)((() => {
          fU.current && TU()
        }), [TU]),
        qU = (0, XU.useCallback)((() => {
          VU.current = null, QU.current = null, WU()
        }), [WU]),
        lU = (0, XU.useCallback)(((UU, pU) => {
          HU((aU => aU.map((aU => "ingredient" === aU.kind ? aU : aU.Pd === UU ? {
            ...aU,
            Pd: pU,
            to: (0, OU.d)(pU)
          } : aU.Pd === pU ? {
            ...aU,
            Pd: UU,
            to: (0, OU.d)(UU)
          } : aU))))
        }), [HU]),
        RU = (0, XU.useCallback)(((UU, pU) => {
          const aU = yU.current;
          if (aU.x = UU, aU.y = pU, KU.current) !kU.current.isTouch || kU.current.itemBeingDragged && !QU.current ? (KU.current.style.transform = qn(KU.current, aU.x, aU.y), nU(kU.current.isTouch && !QU.current)) : (KU.current.style.transform = Rn(KU.current), nU(!0));
          else if (CU.current) {
            const aU = CU.current;
            let EU = UU + 10,
              cU = pU + 10;
            const XU = aU.offsetWidth,
              dU = aU.offsetHeight;
            EU + XU > window.innerWidth && (EU = UU - XU - 10), cU + dU > window.innerHeight && (cU = pU - dU - 10), EU < 0 && (EU = 0), cU < 0 && (cU = 0), CU.current.style.transform = `translate(${EU}px, ${cU}px)`
          }
        }), []),
        FU = xn((0, XU.useCallback)((UU => (pU, aU, EU) => {
          if (hU(pU && void 0 !== UU ? UU : null), pU) {
            if (void 0 === UU && !aU) return void vn("Error in invenComp", new Error("isHovering true but no idx or text"));
            if (void 0 !== UU) {
              var cU;
              const pU = aM();
              let aU;
              if (aU = UU === wU ? bU.current ? (0, OU.i)(pU, bU.current.idx) : null : (0, OU.i)(pU, UU), !aU) return void vU(null);
              if ((null === (cU = bU.current) || void 0 === cU ? void 0 : cU.idx) === UU) {
                if (0 === (0, OU.b)(aU) - bU.current.amount) return void vU(null)
              }
              vU(cM(aU))
            } else vU({
              name: aU.name,
              desc: aU.desc,
              fontStyle: "normal"
            })
          } else vU(null);
          EU && setTimeout((() => {
            RU(EU.pageX, EU.pageY)
          }), 0)
        }), [RU])),
        PU = (0, XU.useCallback)((function(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.amount;
          const aU = aM();
          return (0, OU.k)(aU, UU.idx) ? pU : gn(UU, (0, OU.i)(aU, UU.idx), bU.current, pU)
        }), []),
        IU = (0, XU.useCallback)((function(UU, pU, aU) {
          let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          const cU = UU.amount,
            XU = aU();
          if (VU.current !== UU) return XU;
          const dU = XU && EU === UU.idx ? pU : 0,
            HU = PU(UU, (XU ? cU - pU : cU) + dU);
          return UU.amount = (null !== HU && void 0 !== HU ? HU : 0) - dU, (null === HU || XU && UU.amount <= 0) && qU(), XU
        }), [PU, qU]),
        ZU = (0, XU.useCallback)(((UU, pU) => {
          IU(UU, pU, (() => EM(UU.idx, pU, !0)))
        }), [IU]),
        xU = (0, XU.useCallback)((function(UU, pU) {
          let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VU.current;
          const EU = IU(aU, pU, (() => MU.gameBridge.send("moveInventoryItem", {
            from: aU.idx,
            to: UU,
            amount: pU
          })), UU);
          return EU || console.error("moveInventoryItem failed"), EU
        }), [IU]),
        zU = (0, XU.useCallback)(((UU, pU) => {
          const aU = bU.current,
            EU = null === aU || void 0 === aU ? void 0 : aU.idx;
          aU && (aU.idx = In(EU, UU, pU));
          const cU = MU.gameBridge.send("swapInventorySlots", {
            a: UU,
            b: pU
          });
          return cU ? lU(UU, pU) : aU && (aU.idx = EU), cU
        }), [lU]),
        BU = (0, XU.useCallback)(((UU, pU, aU, EU) => {
          const cU = MU.gameBridge.send("quickMoveInventoryItem", {
            slot: aU,
            start: UU,
            end: pU,
            amount: EU
          });
          null !== cU && lU(aU, cU)
        }), [lU]),
        uU = (0, XU.useCallback)(((UU, pU) => {
          var XU;
          Zn(pU, null === (XU = VU.current) || void 0 === XU ? void 0 : XU.name, aM().player.length) || (Mn({
            e: UU,
            idx: pU,
            readInventory: aM,
            itemInfo: MU.gameBridge.latest("itemInfo"),
            draggedInfoRef: VU,
            specialItemRef: bU,
            moveAmtIntoSlot: xU,
            swapSlots: zU,
            moveIntoSlots: BU,
            removeItem: EM,
            dropFromHeld: ZU,
            removeDraggedInfoRef: qU,
            close: aU,
            canCraft: EU,
            variation: cU
          }), WU())
        }), [EU, aU, xU, BU, ZU, qU, zU, cU, WU]),
        YU = {
          show: pU,
          draggedInfoRef: VU,
          specialItemRef: bU,
          click: uU,
          itemsMoveable: dU,
          moveAmtIntoSlot: xU
        },
        {
          slotPress: NU,
          spreadPending: LU,
          consumeSpreadRelease: GU,
          touchPressConsumed: SU,
          cancelTouchSpread: iU
        } = pM({
          ...YU,
          rerender: WU
        }),
        jU = (0, XU.useRef)(0),
        eU = (0, XU.useRef)(null),
        QU = (0, XU.useRef)(null),
        tU = (0, XU.useRef)(null),
        JU = (0, XU.useRef)(new Set),
        yU = (0, XU.useRef)({
          x: 0,
          y: 0
        }),
        kU = (0, XU.useRef)({
          isTouch: !1,
          itemBeingDragged: !1
        }),
        oU = (0, XU.useCallback)((() => (tU.current = null, kU.current.itemBeingDragged = !1, clearTimeout(eU.current), !!QU.current && (QU.current = null, WU(), !0))), [WU]),
        gU = (0, XU.useCallback)((() => {
          oU(), JU.current.clear(), iU()
        }), [oU, iU]);
      (0, XU.useEffect)((() => {
        gU()
      }), [pU]), (0, XU.useEffect)((() => {
        if (!pU) return;
        const UU = UU => {
          var pU;
          UU.isPrimary && UU.pointerType === (null === (pU = tU.current) || void 0 === pU ? void 0 : pU.type) && gU()
        };
        return document.addEventListener("pointerdown", UU, !0), () => {
          document.removeEventListener("pointerdown", UU, !0)
        }
      }), [pU, gU]);
      const Up = UU => void 0 !== UU && (JU.current.has(UU) || null !== tU.current && UU !== tU.current.id),
        pp = UU => {
          kU.current.isTouch = (0, OU.u)(UU)
        },
        ap = UU => {
          if (!VU.current) return QU.current = null, void WU();
          const {
            initTouchX: pU,
            maxAmount: aU
          } = QU.current, EU = (UU.pageX - pU) * QU.current.maxAmount / 160, cU = Math.ceil(aU / 2) + Math.ceil(EU);
          VU.current.amount = Math.min(aU, Math.max(1, cU)), WU()
        },
        Ep = xn((0, XU.useCallback)((UU => pU => {
          const EU = (0, OU.u)(pU);
          if (EU || RU(pU.pageX, pU.pageY), dU)
            if (Up(pU.pointerId)) void 0 !== pU.pointerId && JU.current.add(pU.pointerId);
            else {
              if (pp(pU), EU) {
                jU.current = pU.timeStamp, kU.current.itemBeingDragged = !0, tU.current = {
                  id: pU.pointerId,
                  type: pU.pointerType
                };
                const aU = (0, OU.i)(aM(), UU);
                if (aU && aU.amount && aU.amount > 0) {
                  const aU = pU.pageX,
                    EU = pU.pageY,
                    cU = yU.current.x,
                    XU = yU.current.y;
                  clearTimeout(eU.current), eU.current = setTimeout((() => {
                    if (VU.current && VU.current.idx === UU && (Math.abs(aU - yU.current.x) < 20 && Math.abs(EU - yU.current.y) < 20 || cU === yU.current.x && XU === yU.current.y) && kU.current.itemBeingDragged && !LU() && !SU(pU.pointerId)) {
                      const UU = aM(),
                        aU = UU.creative && !UU.chest && VU.current.idx >= xv.f.numInvenSlots && null !== (0, OU.i)(UU, VU.current.idx).amount ? xv.f.maxItemStackSize : VU.current.amount;
                      QU.current = {
                        initTouchX: pU.pageX,
                        initTouchY: pU.pageY,
                        maxAmount: aU
                      }, VU.current.amount = Math.ceil(VU.current.amount / 2), KU.current.style.transform = Rn(KU.current), nU(!0), WU()
                    }
                  }), 500)
                }
              }
              NU(pU, UU)
            }
          else - 1 === UU && (0, OU.q)(pU) && aU()
        }), [RU, uU, NU, LU, SU, dU, aU, WU])),
        cp = xn((0, XU.useCallback)((UU => UU => {
          if (Up(UU.pointerId)) return;
          const pU = (0, OU.u)(UU);
          if (pp(UU), oU()) return;
          const aU = pU && GU(UU.pointerId);
          if (pU && !aU && dU && VU.current && UU.timeStamp - jU.current > 150) {
            const pU = fA(document, UU.clientX, UU.clientY);
            if (null !== pU) {
              const aU = pU.getAttribute("data-inven-idx");
              null !== aU ? uU(UU, parseInt(aU)) : pU.classList.contains("InventoryBackgroundScreen") && uU(UU, -1)
            }
          }
          RU(UU.pageX, UU.pageY)
        }), [RU, uU, oU, GU, dU]));
      (0, XU.useEffect)((() => {
        let UU;
        const aU = ["pointerup", "pointercancel"],
          EU = UU => {
            var pU;
            JU.current.has(UU.pointerId) ? setTimeout((() => {
              JU.current.delete(UU.pointerId)
            }), 0) : UU.pointerId === (null === (pU = tU.current) || void 0 === pU ? void 0 : pU.id) && setTimeout((() => {
              var pU;
              (null === (pU = tU.current) || void 0 === pU ? void 0 : pU.id) === UU.pointerId && oU()
            }), 0)
          };
        if (pU) {
          for (const UU of aU) document.addEventListener(UU, EU, !0);
          if (!kU.current.isTouch) {
            const UU = yU.current;
            RU(UU.x, UU.y)
          }
          UU = UU => {
            var pU;
            UU.preventDefault(), Up(UU.pointerId) || (pp(UU), RU(UU.pageX, UU.pageY), QU.current && UU.pointerId === (null === (pU = tU.current) || void 0 === pU ? void 0 : pU.id) && ap(UU))
          }, document.addEventListener("pointermove", UU, !0)
        }
        return () => {
          document.removeEventListener("pointermove", UU, !0);
          for (const UU of aU) document.removeEventListener(UU, EU, !0)
        }
      }));
      const Xp = (0, XU.useCallback)((() => {
          const UU = VU.current;
          if (!UU) return;
          const pU = PU(UU);
          null === pU ? qU() : pU !== UU.amount && (UU.amount = pU, WU())
        }), [PU, qU, WU]),
        dp = (0, XU.useCallback)((() => {
          const UU = VU.current;
          if (UU) {
            const pU = (0, OU.i)(aM(), UU.idx);
            Fn(UU, pU) && (UU.attributes = pU.attributes)
          }
        }), []),
        Hp = (0, XU.useCallback)((() => {
          dp(), VU.current && queueMicrotask(Xp)
        }), [dp, Xp]),
        sp = (0, XU.useCallback)((() => {
          Xp(), dp(), WU()
        }), [Xp, dp, WU]);
      return {
        draggedDomRef: KU,
        draggedInfoRef: VU,
        specialItemRef: bU,
        hoverInfoDomRef: CU,
        longHoldSplitInfoRef: QU,
        currHoveredIdx: sU,
        currHoveredDisplayInfo: DU,
        displayDraggedItemName: AU,
        forceRerenderIfVisible: WU,
        dropFromHeld: ZU,
        removeDraggedInfoRef: qU,
        checkDraggedItemConsistencyWithInven: Xp,
        followInventoryUpdate: Hp,
        recheckDragAfterServerRefresh: sp,
        swapSlots: zU,
        getPointerDownForIdx: Ep,
        getPointerUpForIdx: cp,
        getSetHovering: FU,
        setCurrHoveredDisplayInfo: vU,
        moveFollowerTo: RU
      }
    }
    class dM {
      constructor(UU) {
        this.snapshot = [], this.newSlots = new Set, this.update(UU, !1)
      }
      update(UU, pU) {
        const aU = UU.map((UU => {
          var pU;
          return UU ? {
            name: UU.name,
            amount: null !== (pU = UU.amount) && void 0 !== pU ? pU : 1
          } : null
        }));
        aU.forEach(((UU, aU) => {
          const EU = this.snapshot[aU],
            cU = (null === UU || void 0 === UU ? void 0 : UU.name) !== (null === EU || void 0 === EU ? void 0 : EU.name);
          (!UU || cU || UU.amount < EU.amount) && this.newSlots.delete(aU), pU && UU && (cU || UU.amount > EU.amount) && this.newSlots.add(aU)
        })), this.snapshot = aU
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(UU) {
        return this.newSlots.has(UU)
      }
    }
    const HM = (UU, pU, aU) => ({
        button: pU,
        shiftKey: aU,
        pageX: UU.clientX,
        pageY: UU.clientY,
        clientX: UU.clientX,
        clientY: UU.clientY,
        pointerType: "mouse"
      }),
      sM = UU => {
        const pU = (0, XU.useRef)(UU);
        pU.current = UU, (0, XU.useEffect)((() => {
          if (!UU.show) return;
          const aU = (UU, aU, EU, cU) => {
              const {
                getPointerDownForIdx: XU,
                getPointerUpForIdx: dU
              } = pU.current;
              XU(UU)(HM(aU, EU, cU)), dU(UU)(HM(aU, EU, cU))
            },
            EU = {
              primary: (UU, pU) => {
                aU(UU, pU, 0, !1)
              },
              secondary: (UU, pU) => {
                aU(UU, pU, 2, !1)
              },
              quickMove: (UU, pU) => {
                aU(UU, pU, 0, !0)
              },
              dropHeld: (UU, aU) => {
                pU.current.getPointerDownForIdx(-1)(HM(aU, UU ? 0 : 2, !1))
              },
              dropSlot: (UU, aU) => {
                pU.current.dropFromIdx(UU, aU)
              },
              swapWithHotbar: (UU, aU) => {
                pU.current.swapWithHotbar(UU, aU)
              },
              cancel: () => {
                pU.current.removeDraggedInfoRef()
              },
              isHolding: () => !!pU.current.draggedInfoRef.current,
              hasItemAt: UU => {
                const {
                  draggedInfoRef: aU,
                  specialItemRef: EU
                } = pU.current;
                if (UU === wU) return !!EU.current;
                const cU = (0, OU.i)(MU.gameBridge.latest("inventory"), UU);
                return !!cU && Ep(UU, (0, OU.b)(cU), [aU.current, EU.current]).shown
              },
              hover: (UU, aU) => {
                const {
                  moveFollowerTo: EU,
                  getSetHovering: cU
                } = pU.current;
                EU(aU.clientX, aU.clientY), cU(null !== UU && void 0 !== UU ? UU : void 0)(null !== UU, void 0, {
                  pageX: aU.clientX,
                  pageY: aU.clientY
                })
              },
              moveTo: UU => {
                pU.current.moveFollowerTo(UU.clientX, UU.clientY)
              },
              close: () => {
                pU.current.close()
              }
            };
          return (0, Av.k)(EU)
        }), [UU.show])
      };

    function hM(UU) {
      const pU = UU - an.b.length,
        aU = [];
      for (let EU = 9; EU >= 0; EU--) aU.push(EU);
      for (let EU = 10; EU < pU; EU++) aU.push(EU);
      return aU
    }

    function DM(UU, pU) {
      return !!UU.chest && !!(0, OU.i)(UU, pU) && Ln(UU, pU)
    }

    function vM(UU, pU, aU) {
      const EU = UU.chest,
        cU = (0, OU.i)(UU, pU);
      if (!EU || !cU || !DM(UU, pU)) return null;
      if (aU) {
        const [aU, EU] = (0, OU.z)(UU, pU);
        return {
          kind: "push",
          slot: pU,
          start: aU,
          end: EU,
          amount: null === cU.amount ? null : 1
        }
      }
      if (null === cU.amount || cU.amount >= xv.f.maxItemStackSize || (0, oA.b)(EU.type)) return null;
      const XU = UU.player.length;
      var dU, HU;
      const sU = (pU < XU ? (dU = XU, (gA(HU = EU.numSlots) ? mA(HU) : Array.from({
        length: HU
      }, ((UU, pU) => pU))).reverse().map((UU => dU + UU))) : hM(XU)).find((pU => {
        const aU = (0, OU.i)(UU, pU);
        return null !== aU && null !== aU.amount && aU.amount > 0 && An(aU, cU)
      }));
      return void 0 === sU ? null : {
        kind: "pull",
        from: sU,
        to: pU
      }
    }
    class AM {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(UU, pU, aU, EU) {
        if (0 === UU) return 0;
        const cU = UU > 0 ? 1 : -1;
        let XU = null;
        const dU = Math.abs(UU) >= 1;
        return 1 === pU && dU ? (this.notchLines = Math.min(this.notchLines, Math.abs(UU)), XU = Math.abs(UU) / this.notchLines) : 0 !== pU && 1 !== pU && dU ? XU = Math.abs(UU) : 0 === pU && aU && aU % 120 === 0 && aU !== -3 * UU && (XU = Math.abs(aU) / 120), null !== XU ? cU * Math.min(10, Math.max(1, Math.round(XU))) : EU - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = EU, cU)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function nM(UU) {
      return "push" === UU.kind ? null !== MU.gameBridge.send("quickMoveInventoryItem", {
        slot: UU.slot,
        start: UU.start,
        end: UU.end,
        amount: UU.amount
      }) : MU.gameBridge.send("moveInventoryItem", {
        from: UU.from,
        to: UU.to,
        amount: 1
      })
    }

    function MM(UU) {
      const pU = UU instanceof Element ? UU.closest("[data-inven-idx]") : null;
      return pU ? Number(pU.getAttribute("data-inven-idx")) : null
    }

    function KM(UU) {
      let {
        show: pU,
        itemsMoveable: aU,
        draggedInfoRef: EU,
        specialItemRef: cU
      } = UU;
      const dU = (0, XU.useRef)(null);
      (0, XU.useEffect)((() => {
        if (!pU || !aU) return;
        dU.current ??= new AM;
        const UU = dU.current,
          XU = pU => {
            if (pU.shiftKey || pU.ctrlKey || pU.altKey || pU.metaKey || (0, wv.r)(pU)) return;
            const aU = MM(pU.target);
            if (null === aU || !DM(MU.gameBridge.latest("inventory"), aU) || EU.current || cU.current) return void UU.reset();
            const XU = pU.deltaMode;
            if (0 === pU.deltaY) return;
            pU.preventDefault();
            const dU = pU.wheelDeltaY,
              HU = UU.take(pU.deltaY, XU, dU, pU.timeStamp);
            for (let UU = 0; UU < Math.abs(HU); UU++) {
              const UU = vM(MU.gameBridge.latest("inventory"), aU, HU > 0);
              if (!UU || !nM(UU)) break
            }
          };
        return window.addEventListener("wheel", XU, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", XU, {
            capture: !0
          })
        }
      }), [pU, aU, EU, cU])
    }
    var VM = aU(40418),
      bM = aU(89),
      CM = aU(5509),
      rM = aU(40427),
      TM = aU(42555),
      fM = aU(979),
      WM = aU(7266),
      qM = aU(40409);
    new URLSearchParams(window.location.search);
    const lM = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };

    function RM(UU) {
      const pU = lM.armour;
      return null === pU ? null : Uint32Array.from(an.b, (aU => {
        const EU = UU(`${pU.material} ${aU}`);
        return void 0 === EU ? 0 : EU | pU.tier << 16
      }))
    }
    var FM = aU(43489);

    function PM(UU) {
      let pU, aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FM.c,
        EU = 0,
        cU = 0;
      const XU = () => {
        const dU = aU();
        null !== dU ? (cU ||= performance.now() + 9e4, EU = dU ? EU + 1 : 0, EU >= 4 || performance.now() >= cU ? UU() : pU = setTimeout(XU, 500)) : 0 === cU && UU()
      };
      return pU = setTimeout(XU, 6e3), () => {
        clearTimeout(pU)
      }
    }
    var IM = aU(1718),
      ZM = aU(42715);
    let xM = 0;

    function zM(UU) {
      const pU = performance.now(),
        aU = (0, TM.g)();
      let EU = !1;
      const cU = () => {
          var cU;
          if (EU) return;
          EU = !0, document.removeEventListener("visibilitychange", XU);
          const dU = aU(),
            HU = performance.now() - pU;
          if (HU < 1e3 || xM >= 10) return;
          xM++;
          const sU = HU / 1e3;
          (0, IM.logClientMeasurement)("inventory_character_draws", {
            seconds: Math.round(10 * sU) / 10,
            draws: dU.draws,
            draws_per_s: Math.round(dU.draws / sU * 10) / 10,
            draw_ms: 0 === dU.draws ? 0 : Math.round(dU.costMs / dU.draws * 100) / 100,
            draw_max_ms: Math.round(100 * dU.maxMs) / 100,
            main_ms_per_s: Math.round(dU.costMs / sU * 10) / 10
          }, {
            mode: UU,
            backend: null !== (cU = (0, ZM.O)()) && void 0 !== cU ? cU : "none",
            cost: "pass"
          })
        },
        XU = () => {
          "hidden" === document.visibilityState && cU()
        };
      return document.addEventListener("visibilitychange", XU), cU
    }

    function BM(UU, pU) {
      (0, XU.useEffect)((() => UU ? zM(pU) : void 0), [UU, pU])
    }
    var uM = aU(3820);
    const YM = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${Tp.b}`,
      NM = {
        height: 0,
        top: 0
      };

    function LM(UU) {
      let {
        show: pU
      } = UU;
      const aU = (0, XU.useRef)(null),
        {
          isTouchScreen: EU
        } = (0, fU.o)(["isTouchScreen"]),
        {
          height: cU,
          top: dU
        } = GM(aU, pU, EU),
        sU = cU > 0,
        hU = pU && sU,
        [DU, AU] = (0, XU.useState)((() => (0, qM.m)(iM(MU.gameBridge.latest("inventory").player)))),
        {
          rig: nU,
          warmed: KU,
          wornNow: VU
        } = jM(aU, hU, sU, DU),
        bU = hU && !KU;
      (0, mU.b)("inventory", (UU => {
        var pU;
        let {
          player: aU
        } = UU;
        const EU = iM(aU);
        null === (pU = nU.current) || void 0 === pU || pU.setArmour(EU), AU((0, qM.m)(EU))
      }));
      const CU = Math.round(cU * WM.b);
      return (0, vU.jsx)("div", {
        ref: aU,
        className: HU()("InventoryCharacter", {
          InventoryCharacterHidden: !hU,
          InventoryCharacterLoading: bU
        }),
        style: {
          height: cU,
          width: CU,
          right: `calc(100% + ${qM.g}px)`,
          top: dU
        },
        "aria-hidden": !0,
        children: bU && (0, vU.jsx)(uM.h, {
          framing: "inventory",
          outfit: VU
        })
      })
    }

    function GM(UU, pU, aU) {
      const [EU, cU] = (0, XU.useState)(NM), dU = (0, XU.useCallback)((UU => {
        (0, bM.flushSync)((() => {
          cU((pU => pU.height === UU.height && pU.top === UU.top ? pU : UU))
        }))
      }), []);
      return (0, XU.useLayoutEffect)((() => {
        var EU;
        const cU = null === (EU = UU.current) || void 0 === EU ? void 0 : EU.parentElement,
          XU = null === cU || void 0 === cU ? void 0 : cU.querySelector(".InvenBody"),
          HU = null === cU || void 0 === cU ? void 0 : cU.closest(".EntireInventoryWrapper");
        if (!cU || !(XU instanceof HTMLElement) || !(HU instanceof HTMLElement)) return;
        const sU = () => {
          if ("column" === getComputedStyle(XU).flexDirection) return void dU(NM);
          const UU = cU.getBoundingClientRect().left,
            pU = XU.getBoundingClientRect(),
            EU = HU.getBoundingClientRect().left + (parseFloat(getComputedStyle(HU).paddingLeft) || 0),
            sU = SM(aU),
            hU = cU.getBoundingClientRect().top,
            DU = aU => {
              const EU = UU - qM.g - aU * WM.b,
                cU = null !== sU && sU.right > EU ? sU.floor : -1 / 0,
                XU = Math.ceil(Math.max(pU.top + (pU.height - aU * (1 - qM.d)) / 2, cU) - hU);
              return {
                top: XU,
                height: Math.min(aU, Math.floor((pU.bottom - hU - XU) / (1 - qM.d)))
              }
            },
            vU = (0, qM.s)(UU - EU, pU.height);
          if (0 === vU) return void dU(NM);
          const AU = pU.top + (pU.height - vU * (1 - qM.d)) / 2,
            nU = null !== sU && sU.floor > AU ? pU.bottom : AU + vU * (1 - qM.d);
          let MU = EU;
          for (const aU of document.querySelectorAll(YM)) {
            const pU = aU.getBoundingClientRect();
            pU.width > 0 && pU.height > 0 && pU.left < UU && pU.top < nU && pU.bottom > AU && "visible" === getComputedStyle(aU).visibility && (MU = Math.max(MU, pU.right))
          }
          const KU = (0, qM.s)(UU - MU, pU.height);
          let VU = DU(KU);
          if (null !== sU) {
            const pU = DU(Math.min(KU, Math.floor((UU - qM.g - sU.right) / WM.b)));
            VU = pU.height >= VU.height ? pU : VU
          }
          dU(VU.height < qM.j ? NM : VU)
        };
        let hU = null;
        const DU = pU ? sU : () => {
            hU ??= (0, fM.i)((() => {
              hU = null, sU()
            }), {
              timeoutMs: 1e3
            })
          },
          vU = new ResizeObserver(DU);
        vU.observe(cU), vU.observe(XU), vU.observe(HU);
        for (const UU of document.querySelectorAll(".EffectInfosWrapper, .ChatIcons")) vU.observe(UU);
        const AU = document.querySelector(".TopLeftElements");
        pU && null !== AU && vU.observe(AU);
        const nU = new MutationObserver(DU),
          MU = document.querySelector(".InGameUi");
        return null !== MU && nU.observe(MU, {
          attributes: !0,
          attributeFilter: ["class"]
        }), () => {
          var UU;
          vU.disconnect(), nU.disconnect(), null === (UU = hU) || void 0 === UU || UU()
        }
      }), [UU, pU, aU, dU]), EU
    }

    function SM(UU) {
      const pU = document.querySelector(".InGameHeaderAndChat");
      if (!(pU instanceof HTMLElement) || null === pU.querySelector(".Chat")) return null;
      const aU = pU.getBoundingClientRect();
      if (0 === aU.width) return null;
      const EU = getComputedStyle(pU),
        cU = parseFloat(EU.maxHeight),
        XU = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
        dU = Number.isFinite(cU) ? cU : Math.min(22 * XU, .4 * window.innerHeight),
        HU = UU ? EU.getPropertyValue("--chat-max-height-over-inventory") : "",
        sU = HU.endsWith("px") ? parseFloat(HU) : 1 / 0;
      return {
        floor: aU.top + Math.min(dU, sU),
        right: aU.right
      }
    }

    function iM(UU) {
      var pU;
      return null !== (pU = RM(Od.e)) && void 0 !== pU ? pU : (0, qM.p)(UU, Od.e)
    }

    function jM(UU, pU, aU, EU) {
      var cU;
      const dU = (0, XU.useRef)(null),
        [HU, sU] = (0, XU.useState)(!1),
        [hU, DU] = (0, XU.useState)(!1),
        vU = (0, VU.k)(),
        {
          userContext: AU
        } = (0, TX.d)(),
        nU = (0, mU.j)("players", (UU => {
          var pU, aU;
          const EU = null === UU.localId ? null : null !== (pU = null === (aU = UU.byId[UU.localId]) || void 0 === aU ? void 0 : aU.cosmetics) && void 0 !== pU ? pU : null;
          return null === EU ? null : JSON.stringify(EU)
        })),
        KU = (0, XU.useMemo)((() => ({
          ...null === nU ? AU.getPlayerCosmetics() : JSON.parse(nU),
          ...lM.wear
        })), [nU, AU]),
        bU = (0, XU.useRef)(KU),
        CU = (0, XU.useRef)(new Map),
        rU = (0, XU.useCallback)((() => {
          const UU = dU.current;
          if (null !== UU)
            for (const aU of Xv.o) {
              var pU;
              const EU = null !== (pU = bU.current[aU]) && void 0 !== pU ? pU : (0, CM.b)(aU);
              CU.current.get(aU) !== EU && (CU.current.set(aU, EU), UU.setCosmetic(aU, EU))
            }
        }), []);
      (0, XU.useEffect)((() => {
        if (!hU && aU) {
          if (!pU) return vU.whenShown((() => PM((() => {
            DU(!0)
          }))));
          DU(!0)
        }
      }), [hU, aU, pU, vU]), (0, XU.useEffect)((() => {
        const pU = UU.current;
        if (!hU || null === pU) return;
        const aU = rM.g.openCharacter(pU, "inventory");
        dU.current = aU, aU.setStill(!0), CU.current.clear(), rU(), aU.setArmour(iM(MU.gameBridge.latest("inventory").player));
        const EU = (0, TM.u)();
        let cU = !1;
        const XU = aU.ready.then((() => {
          if (!cU) return Promise.all(Xv.o.map((UU => aU.untilDrawn(UU))))
        })).then((() => {
          var UU;
          return cU || null === (UU = aU.untilShown) || void 0 === UU ? void 0 : UU.call(aU)
        }));
        let HU;
        const DU = new Promise((UU => {
          HU = setTimeout(UU, 1e4)
        }));
        return Promise.race([XU, DU]).catch((UU => {
          console.warn("[inventory-character] the character couldn't draw", UU)
        })).finally((() => {
          EU(), cU || sU(!0)
        })), () => {
          cU = !0, clearTimeout(HU), EU(), dU.current = null, aU.close()
        }
      }), [hU, UU, rU]), (0, XU.useEffect)((() => {
        bU.current = KU;
        const UU = dU.current;
        if (null === UU) return;
        if (rU(), !pU) return void UU.setParked(HU);
        let aU = requestAnimationFrame((() => {
          aU = requestAnimationFrame((() => {
            UU.setParked(!1)
          }))
        }));
        return () => {
          cancelAnimationFrame(aU)
        }
      }), [pU, HU, KU, rU]);
      const TU = null !== (cU = lM.fps) && void 0 !== cU ? cU : qM.c,
        fU = "still" === TU ? null : TU,
        WU = (0, qM.t)(EU, (0, qM.w)(KU), null === fU),
        qU = "still" !== WU;
      return (0, XU.useEffect)((() => {
        const UU = dU.current;
        if (!hU || null === UU || !qU || null === fU) return;
        UU.setStill(!1);
        const aU = pU && fU > 0 ? (0, TM.u)(fU, {
          costAware: lM.costAware
        }) : void 0;
        return () => {
          null === aU || void 0 === aU || aU(), UU.setStill(!0)
        }
      }), [hU, pU, qU, fU]), BM(hU && pU, WU), (0, XU.useEffect)((() => {
        const pU = UU.current;
        if (!hU || null === pU) return;
        const aU = new ResizeObserver((UU => {
          let [pU] = UU;
          const {
            width: aU,
            height: EU
          } = pU.contentRect;
          var cU;
          aU > 0 && EU > 0 && (null === (cU = dU.current) || void 0 === cU || cU.resize(aU, EU))
        }));
        return aU.observe(pU), () => {
          aU.disconnect()
        }
      }), [hU, UU]), {
        rig: dU,
        warmed: HU,
        wornNow: KU
      }
    }
    const eM = (0, XU.memo)((function(UU) {
      var pU;
      let {
        show: aU,
        onOpen: EU,
        onClose: cU,
        variation: dU
      } = UU;
      const sU = (0, XU.useRef)(null),
        DU = (0, XU.useRef)(null),
        {
          adsDue: AU,
          showAds: nU
        } = rv(aU),
        {
          hideAds: KU
        } = (0, fU.o)(["hideAds"]),
        {
          onFit: bU,
          onFilled: CU,
          waitsForCards: rU
        } = Rv(aU && AU && !KU, aU && nU && !KU);
      (0, hU.e)(vv.d, null);
      const TU = (0, vv.k)(),
        qU = TU.some((UU => UU.panel)),
        {
          userContext: lU
        } = (0, TX.d)(),
        RU = (0, mU.j)("inventory", (UU => {
          const pU = UU.chest;
          return null !== pU && (gA(pU.numSlots) || Un(pU, lU.whamm))
        })),
        FU = (0, VM.e)(aU),
        PU = (0, Mv.b)(aU && FU),
        IU = (0, VM.e)(aU),
        [ZU, xU] = (0, XU.useState)([]),
        zU = (0, XU.useCallback)((UU => {
          xU((pU => pU.filter((pU => pU.id !== UU))))
        }), []),
        BU = (0, XU.useRef)(null),
        uU = (0, XU.useRef)(0),
        YU = (0, XU.useCallback)((() => {
          BU.current && (uU.current = BU.current.scrollTop), cU()
        }), [cU]),
        NU = (0, yU.k)(),
        LU = (0, WU.h)("inventoryItemsMoveable") && !NU,
        GU = (0, WU.h)("canCraft"),
        {
          clientEscMenuOptions: SU
        } = (0, fU.o)(["clientEscMenuOptions"]),
        iU = (0, XU.useRef)(null);
      iU.current || (iU.current = new dM(MU.gameBridge.latest("inventory").player));
      const jU = iU.current,
        {
          draggedDomRef: eU,
          draggedInfoRef: QU,
          specialItemRef: tU,
          hoverInfoDomRef: JU,
          longHoldSplitInfoRef: oU,
          currHoveredIdx: gU,
          currHoveredDisplayInfo: Up,
          displayDraggedItemName: pp,
          forceRerenderIfVisible: ap,
          dropFromHeld: Ep,
          removeDraggedInfoRef: cp,
          checkDraggedItemConsistencyWithInven: Xp,
          followInventoryUpdate: dp,
          recheckDragAfterServerRefresh: Hp,
          swapSlots: sp,
          getPointerDownForIdx: hp,
          getPointerUpForIdx: Dp,
          getSetHovering: vp,
          setCurrHoveredDisplayInfo: np,
          moveFollowerTo: Kp
        } = XM({
          show: aU,
          close: YU,
          canCraft: GU,
          variation: dU,
          inventoryItemsMoveable: LU,
          setCraftFlyAnims: xU
        });
      (0, XU.useEffect)((() => {
        const UU = !aU && null !== MU.gameBridge.latest("inventory").chest;
        if (UU && MU.gameBridge.send("closeChest", null), aU || (jU.clearMarks(), vp(null)(!1)), UU) {
          Kv.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [aU]), (0, mU.b)("chestToggled", (UU => {
        if (UU ? EU() : aU && YU(), UU) {
          Kv.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const Vp = (0, VU.k)(),
        bp = (0, XU.useRef)(!1);
      (0, mU.b)("inventory", (UU => {
        let {
          player: pU
        } = UU;
        const EU = (0, yU.b)();
        var cU, XU, dU;
        (EU && !bp.current && jU.clearMarks(), jU.update(pU, !aU && Vp.shown && !EU && !bp.current), bp.current = EU, tU.current) && (tU.current = (XU = tU.current, dU = null !== (cU = pU[tU.current.idx]) && void 0 !== cU ? cU : null, Fn(XU, dU) ? (XU.attributes = dU.attributes, null !== dU.amount && XU.amount > dU.amount && (XU.amount = dU.amount), XU) : null));
        dp(), null !== gU && vp(gU)(!0), ap()
      })), (0, XU.useEffect)((() => (MU.gameBridge.send("setInventoryOpen", aU), () => {
        MU.gameBridge.send("setInventoryOpen", !1)
      })), [aU]);
      const Cp = UU => {
          const pU = tU.current;
          if (!pU || null === (0, OU.i)(MU.gameBridge.latest("inventory"), pU.idx)) return;
          const aU = UU ? Math.max(pU.amount, 1) : 1,
            EU = pU.amount - aU;
          if (!MU.gameBridge.send("removeInventoryItem", {
              slot: pU.idx,
              amount: aU,
              drop: !0
            })) return;
          const cU = tU.current;
          cU && (cU.amount = Math.min(cU.amount, EU), cU.amount <= 0 && (tU.current = null)), ap()
        },
        rp = (UU, pU) => {
          if (NU) return;
          if (UU === wU) return void Cp(pU);
          const aU = MU.gameBridge.latest("inventory");
          if (null !== UU && !LU && (0, OU.k)(aU, UU)) return;
          const EU = null === UU ? null : (0, OU.i)(aU, UU);
          if (null !== EU) {
            var cU, XU;
            const aU = pU && null !== (cU = EU.amount) && void 0 !== cU ? cU : 1,
              dU = QU.current;
            UU === (null === dU || void 0 === dU ? void 0 : dU.idx) ? (Ep(dU, aU), ap()) : MU.gameBridge.send("removeInventoryItem", {
              slot: UU,
              amount: aU,
              drop: !0
            }), UU === (null === (XU = tU.current) || void 0 === XU ? void 0 : XU.idx) && (tU.current = null, ap())
          }
        };
      (0, mU.b)("inventoryDropRequested", (UU => {
        aU && gU !== wU && rp(gU, UU)
      }));
      const Tp = (UU, pU) => {
        if (!LU) return;
        let aU = pU;
        if (pU === wU) {
          if (!tU.current) return;
          aU = tU.current.idx
        }
        const EU = sp(UU, aU);
        if (EU && QU.current && (QU.current.idx === aU ? QU.current.idx = UU : QU.current.idx === UU && (QU.current.idx = aU)), EU && pU === wU) {
          const UU = (0, OU.i)(MU.gameBridge.latest("inventory"), aU);
          tU.current = UU ? {
            idx: aU,
            name: UU.name,
            attributes: UU.attributes,
            amount: (0, OU.b)(UU)
          } : null
        }
        ap()
      };
      (0, mU.b)("numberKeyPressed", (UU => {
        null !== gU && aU && Tp(UU - 1, gU)
      })), (0, XU.useEffect)((() => {
        aU || (tU.current = null, cp(), np(null))
      }), [aU, cp, np, tU]), (0, XU.useEffect)((() => {
        NU && (tU.current = null, cp())
      }), [NU, cp, tU]);
      const fp = tU.current;
      (0, XU.useEffect)((() => {
        gU === wU && vp(wU)(!0)
      }), [fp, gU, vp]), (0, mU.b)("chestRefreshed", Hp), (0, mU.b)("inventorySynced", Hp);
      const [Wp, qp] = (0, XU.useState)(new Map), lp = null !== (pU = Wp.get(dU)) && void 0 !== pU ? pU : null, Rp = (UU, pU) => {
        qp((aU => {
          const EU = aU.get(UU);
          return EU && EU.name === pU.name && EU.ps === pU.ps ? aU : new Map(aU).set(UU, pU)
        }))
      };
      (0, hU.c)("craftingRecipesEdited", (() => {
        ap()
      })), (0, hU.c)(XA.c, (UU => {
        let {
          variation: pU,
          itemName: aU
        } = UU;
        Rp(pU, {
          name: aU,
          ps: 0
        })
      }));
      const [Fp, Pp] = (0, XU.useState)(null), [Ip, Zp] = (0, XU.useState)(null);
      (0, mU.b)("enchantingTableOpened", (UU => {
        let {
          position: pU,
          blockName: aU
        } = UU;
        Pp(pU), Zp(aU)
      }));
      const [xp, zp] = (0, XU.useState)(""), [Bp, Yp] = (0, XU.useState)(null);
      (0, XU.useEffect)((() => {
        aU && BU.current && (BU.current.scrollTop = uU.current)
      }), [aU]);
      return KM({
        show: aU,
        itemsMoveable: LU,
        draggedInfoRef: QU,
        specialItemRef: tU
      }), sM({
        show: aU,
        close: YU,
        draggedInfoRef: QU,
        specialItemRef: tU,
        getPointerDownForIdx: hp,
        getPointerUpForIdx: Dp,
        getSetHovering: vp,
        moveFollowerTo: Kp,
        removeDraggedInfoRef: cp,
        dropFromIdx: rp,
        swapWithHotbar: Tp
      }), (0, XU.useEffect)((() => {
        wp({
          draggedInfo: QU.current,
          specialItemInfo: tU.current,
          setHovered: vp,
          pointerDown: hp,
          pointerUp: Dp,
          variation: GU ? dU : void 0,
          craftFlyAnims: ZU
        })
      })), (0, XU.useEffect)((() => Op), []), (0, vU.jsxs)(dX.d, {
        show: aU,
        pausesDescendants: !1,
        className: HU()({
          InventoryClosed: !aU
        }),
        style: {
          touchAction: aU ? "none" : void 0
        },
        children: [QU.current && (0, vU.jsx)(Pv, {
          draggedInfo: QU.current,
          toAddRef: eU
        }), QU.current && pp && (0, vU.jsx)(Iv, {
          className: "DraggedInvenItemName",
          displayInfo: cM(QU.current),
          domRef: null
        }), !QU.current && Up && (0, vU.jsx)(Iv, {
          displayInfo: Up,
          domRef: JU
        }), oU.current && QU.current && (0, vU.jsx)(Zv, {
          info: oU.current,
          draggedInfo: QU.current
        }), ZU.map((UU => (0, vU.jsx)(Mp, {
          anim: UU,
          onComplete: zU
        }, UU.id))), (0, vU.jsx)(UX.e, {
          show: aU,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: YU,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: hp(-1),
          pointerUp: Dp(-1),
          doGameplayStartStopOnShow: !0
        }), FU && (0, vU.jsxs)("div", {
          ref: PU,
          className: "EntireInventoryWrapper",
          children: [(0, vU.jsx)("div", {
            ref: sU,
            className: HU()("InventoryAdOuter", {
              [dX.e]: !aU
            }),
            children: (0, IX.n)() && (0, vU.jsx)(EX.e, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: sU
              },
              verticalAlign: "start",
              showing: aU && nU && !rU,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none",
              onFit: bU,
              onFilled: CU
            })
          }), (0, vU.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, vU.jsxs)("div", {
              className: HU()("Inventory", {
                WithGameButtons: TU.length > 0,
                WithPanelButtons: qU,
                WideChestOpen: RU
              }),
              children: [(0, vU.jsx)("div", {
                className: "InventoryFiller"
              }), (0, vU.jsx)(nv, {
                show: aU,
                buttons: TU
              }), (0, vU.jsxs)("div", {
                className: "InvenBody",
                children: [(0, vU.jsx)(pn, {
                  variation: dU,
                  canCraft: GU,
                  show: aU,
                  creativeMounted: IU,
                  specialItemRef: tU,
                  draggedInfo: QU.current,
                  getSetHovering: vp,
                  getPointerDownForIdx: hp,
                  getPointerUpForIdx: Dp,
                  enchantingTablePosition: Fp,
                  enchantingTableBlockName: Ip,
                  selectedCraftable: lp,
                  dispatchSelectedCraftable: UU => {
                    Rp(dU, UU)
                  },
                  creativeScrollDiv: BU,
                  creativeSearchVal: xp,
                  setCreativeSearchVal: zp,
                  creativeCategory: Bp,
                  setCreativeCategory: Yp,
                  onCraft: function(UU, pU) {
                    let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (Xp(), (UU || aU.length > 0) && xU((pU => {
                        const EU = [...pU],
                          cU = pU.filter((UU => "ingredient" === UU.kind)).length;
                        for (const UU of aU.slice(0, Math.max(0, 24 - cU))) EU.push({
                          id: Ap(),
                          ...UU,
                          to: UU.to
                        });
                        return UU && EU.push({
                          id: Ap(),
                          ...UU,
                          to: (0, OU.d)(UU.Pd)
                        }), EU
                      })), null !== pU && LU) {
                      var EU;
                      const UU = MU.gameBridge.latest("inventory");
                      (0, kU.wb)(null === (EU = (0, OU.i)(UU, pU)) || void 0 === EU ? void 0 : EU.name) ? hp(pU)({
                        button: 0,
                        shiftKey: !0
                      }): sp(pU, UU.selectedSlot)
                    }
                  }
                }), (0, vU.jsx)(sn, {
                  draggedInfo: QU.current,
                  specialItemInfo: tU.current,
                  craftFlyAnims: ZU,
                  getSetHovering: vp,
                  getPointerDownForIdx: hp,
                  getPointerUpForIdx: Dp,
                  variation: dU,
                  canCraft: GU,
                  isNewSlot: UU => SU.showNewItemIndicator && jU.isNew(UU)
                })]
              }), (0, vU.jsx)(LM, {
                show: aU && !NU
              })]
            }), (0, vU.jsx)("div", {
              className: HU()("InventoryAdOuter", {
                [dX.e]: !aU
              }),
              children: (0, vU.jsx)("div", {
                ref: DU,
                className: "InventoryAd",
                children: (0, vU.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var QM = aU(1996);
    const tM = (0, XU.memo)((function(UU) {
      let {
        show: pU,
        onOpen: aU,
        onClose: EU
      } = UU;
      const cU = (0, XU.useRef)(0),
        dU = () => (0, QM.l)() && !(0, QM.q)() && cU.current <= 2;
      pU = dU() && pU;
      const HU = () => {
        cU.current++, EU()
      };
      (0, hU.c)("ctrlCrouchWithoutFullscreen", (() => {
        dU() && aU()
      })), (0, hU.c)("displaymodeFullscreenChange", (UU => {
        pU && UU && HU()
      }));
      const sU = "crazygames" === AX.siteUsed;
      return (0, vU.jsx)(UX.e, {
        close: HU,
        escDoesExit: !0,
        show: pU,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, vU.jsxs)(aX.e, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, vU.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), sU && (0, vU.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, vU.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, vU.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!sU && (0, vU.jsx)(cX.j, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, QM.A)(), HU()
              },
              children: (0, vU.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, vU.jsx)(cX.K, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                HU()
              },
              children: (0, vU.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var JM = aU(3893),
      yM = aU(3919),
      kM = aU(3434),
      oM = aU(3986),
      gM = aU(3878),
      mM = aU(3880);
    async function wM(UU) {
      await kM.c.refresh();
      const {
        data: pU,
        failed: aU
      } = kM.c.getState();
      if (null === pU || aU) return;
      const EU = kM.c.getExclusion(UU);
      if ("blocked" === EU) return;
      const cU = null === EU;
      sc.NotificationProvider.showCustomPopup({
        body: pU => {
          const aU = aU => ({
            text: gM.h[aU].text,
            onClick: () => {
              pU(), (0, mM.c)(aU, UU, null)
            }
          });
          return (0, vU.jsx)(ph.i, {
            title: cU ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
            textOpts: {
              title: {
                playerName: UU
              }
            },
            secondary: cU ? aU("ignore") : void 0,
            confirm: aU("block"),
            cancel: {
              text: "socialBar:notNow",
              onClick: pU
            },
            tone: "destructive"
          })
        },
        disableExitButton: !0,
        unlockPointerKey: "exclusionAfterReport"
      })
    }

    function OM(UU, pU) {
      return (0, oM.l)(!0, UU, pU) ? () => {
        wM(UU)
      } : null
    }
    aU(3905);
    const UK = (0, XU.memo)((function(UU) {
      let {
        show: pU,
        onOpen: aU,
        onClose: EU
      } = UU;
      const [cU, dU] = (0, XU.useState)(""), [HU, sU] = (0, XU.useState)(""), [DU, AU] = (0, XU.useState)(null), [nU, KU] = (0, XU.useState)(null), VU = (0, mU.l)("hiddenPlayerNames"), bU = {
        kind: "worldCodeLine",
        onSubmit: (UU, pU) => {
          EU(), MU.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: nU,
            policy: UU,
            details: pU
          })
        }
      }, CU = {
        kind: "player",
        shownPlayerName: (0, pD.d)(cU, VU),
        onSubmit: (UU, pU) => {
          EU(), (0, yM.b)({
            playerId: HU,
            playerName: cU,
            chatMsgId: nU,
            policyId: UU,
            details: pU,
            onAccepted: OM(cU, VU)
          })
        }
      };
      return (0, hU.c)("OpenReportMenu", (UU => {
        let {
          playerEId: pU,
          playerName: EU,
          KH: cU,
          serverChatMsgId: XU
        } = UU;
        sU(pU), dU(EU), AU(cU), KU(XU), aU()
      })), (0, vU.jsx)(UX.e, {
        show: pU,
        close: EU,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, vU.jsx)(aX.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: pU && (0, vU.jsx)(JM.d, {
            reported: null === HU ? bU : CU,
            chatMessage: DU,
            inGame: !0,
            onCancel: EU
          })
        })
      })
    }));
    var pK = aU(3995),
      aK = aU(43023),
      EK = aU(5157),
      cK = aU(3897);
    const XK = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      dK = (0, XU.memo)((function(UU) {
        var pU, aU;
        let {
          show: EU,
          onOpen: cU,
          onClose: dU
        } = UU;
        const {
          t: HU
        } = (0, lU.J)(), [sU, DU] = (0, XU.useState)(null), [AU, nU] = (0, XU.useState)(0), [KU, VU] = (0, XU.useState)(null);
        (0, hU.c)("OpenDiscordReportBox", (UU => {
          let {
            playerId: pU,
            policyId: aU
          } = UU;
          MU.gameBridge.send("requestDiscordReportKey", pU), VU((0, pK.e)(aU)), DU(null), nU(0), cU()
        })), (0, hU.c)("setDiscordReportKey", DU);
        const bU = EU && null === sU;
        (0, XU.useEffect)((() => {
          if (!bU) return;
          const UU = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), DU({
              Vp: null,
              bp: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(UU)
          }
        }), [bU]);
        const CU = null !== (pU = null === sU || void 0 === sU ? void 0 : sU.Vp) && void 0 !== pU ? pU : null,
          rU = null !== (aU = null === sU || void 0 === sU ? void 0 : sU.bp) && void 0 !== aU ? aU : null;
        return (0, vU.jsx)(UX.e, {
          show: EU,
          close: dU,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, vU.jsx)(aX.e, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, vU.jsxs)(ph.i, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === rU ? "report:discordReportDescription" : void 0,
              confirm: null === rU ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(aK.e, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === rU ? "general:cancel" : "general:ok",
                onClick: dU
              },
              padStartsOn: "cancel",
              children: [null !== rU && (0, vU.jsx)(cK.b, {
                children: HU(XK[rU])
              }), null === rU && (0, vU.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, vU.jsx)(aX.e, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== CU && void 0 !== CU ? CU : HU("report:loadingReportKey")
                }), (0, vU.jsx)(cX.c, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    (0, EK.h)(CU).then((() => {
                      nU(Date.now())
                    }), (UU => {
                      console.error("Failed to copy report key:", UU)
                    }))
                  },
                  disabled: Date.now() - AU < 1e3 || !CU,
                  children: Date.now() - AU < 1e3 ? HU("general:copied") : HU("general:copy")
                })]
              }), null === rU && null !== KU && (0, vU.jsx)(cK.b, {
                children: HU(KU.translationKey, KU.params)
              })]
            })
          })
        })
      })),
      HK = {
        "game:sandbox": {
          "customLobbyBlock:classicLobbySpawn": {
            blocks: ["Spawn Block (White)"],
            tooltip: "customLobbyBlock:classicLobbySpawnDescription"
          }
        },
        "game:bedwars": {
          "customLobbyBlock:bedwarsBeds": {
            blocks: ["Red Bed", "Blue Bed", "Lime Bed", "Yellow Bed", "Cyan Bed", "White Bed", "Pink Bed", "Gray Bed"],
            tooltip: "customLobbyBlock:bedwarsBedsDescription"
          },
          "customLobbyBlock:bedwarsChests": {
            blocks: ["Chest", "Moonstone Chest"],
            tooltip: "customLobbyBlock:bedwarsChestsDescription"
          },
          "customLobbyBlock:bedwarsTeamSpawns": {
            blocks: ["Spawn Block (Red)", "Spawn Block (Blue)", "Spawn Block (Lime)", "Spawn Block (Yellow)", "Spawn Block (Cyan)", "Spawn Block (White)", "Spawn Block (Pink)", "Spawn Block (Gray)"],
            tooltip: "customLobbyBlock:bedwarsTeamSpawnsDescription"
          },
          "customLobbyBlock:bedwarsShopkeeperSpawns": {
            blocks: ["Wizard Shop Spawn Block", "Trader Shop Spawn Block"],
            tooltip: "customLobbyBlock:bedwarsShopkeeperSpawnsDescription"
          },
          "customLobbyBlock:bedwarsGenerators": {
            blocks: ["Generator Spawn Block (Red)", "Generator Spawn Block (Blue)", "Generator Spawn Block (Lime)", "Generator Spawn Block (Yellow)", "Generator Spawn Block (Cyan)", "Generator Spawn Block (White)", "Generator Spawn Block (Pink)", "Generator Spawn Block (Gray)", "Generator Spawn Block (Diamond)", "Generator Spawn Block (Moonstone)", "Generator Spawn Block (Ore)"],
            tooltip: "customLobbyBlock:bedwarsGeneratorsDescription"
          }
        },
        "game:skyWars": {
          "customLobbyBlock:skywarsBlocks": {
            blocks: ["Spawn Block (White)", "Chest", "Moonstone Chest"],
            tooltip: "customLobbyBlock:skywarsBlocksDescription"
          }
        },
        "game:cubeWarfare": {
          "customLobbyBlock:cubeWarfareSpawns": {
            blocks: ["Spawn Block (White)"],
            tooltip: "customLobbyBlock:cubeWarfareSpawnsDescription"
          }
        },
        "game:bridge": {
          "customLobbyBlock:bridgeSpawns": {
            blocks: ["Spawn Block (Red)", "Spawn Block (Blue)"],
            tooltip: "customLobbyBlock:bridgeSpawnsDescription"
          },
          "customLobbyBlock:bridgeGoals": {
            blocks: ["Goal Block (Red)", "Goal Block (Blue)"],
            tooltip: "customLobbyBlock:bridgeGoalsDescription"
          }
        },
        "game:rocketSpleef": {
          "customLobbyBlock:rocketSpleefSpawns": {
            blocks: ["Spawn Block (White)", "Drop Location Block"],
            tooltip: "customLobbyBlock:rocketSpleefSpawnsDescription"
          }
        },
        "game:rocketObby": {
          "customLobbyBlock:rocketObbyBlocks": {
            blocks: ["Spawn Block (White)", "Checkpoint Block", "Finish Block", "Obby Death Block", "Obby Absorb Block", "Obby Absorb Death Block"],
            tooltip: "customLobbyBlock:rocketObbyBlocksDescription"
          }
        }
      },
      sK = (0, XU.memo)((function(UU) {
        let {
          show: pU,
          onOpen: aU,
          onClose: EU
        } = UU;
        const [cU, dU] = (0, XU.useState)(null), HU = (0, XU.useRef)(0), sU = (0, XU.useRef)(null), {
          t: DU
        } = (0, lU.J)();
        (0, hU.c)("EditCustomLobbyBlock", (UU => {
          let {
            pos: pU
          } = UU;
          dU(pU), null !== pU && aU(), sU.current.scrollTo(0, HU.current)
        }));
        const AU = UU => {
          MU.gameBridge.send("setCustomLobbyBlock", {
            pos: cU,
            blockName: UU
          }), EU()
        };
        return (0, vU.jsx)(UX.e, {
          className: "CustomLobbyBlockEditorOuter",
          close: EU,
          escDoesExit: !0,
          show: pU,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, vU.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: sU,
            onScroll: () => {
              HU.current = sU.current.scrollTop
            },
            children: (0, vU.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(HK).map((UU => {
                let [pU, aU] = UU;
                return (0, vU.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, vU.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: DU(pU)
                  }), (0, vU.jsx)(aX.e, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(aU).map((UU => {
                      let [pU, {
                        tooltip: aU,
                        blocks: EU
                      }] = UU;
                      return (0, vU.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, vU.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [DU(pU), (0, vU.jsx)(gh.c, {
                            hoverInfo: DU(aU),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, vU.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: EU.map((UU => (0, vU.jsx)(hK, {
                            blockName: UU,
                            selectBlock: AU
                          }, UU)))
                        })]
                      }, pU)
                    }))
                  })]
                }, pU)
              }))
            })
          })
        })
      })),
      hK = (0, XU.memo)((function(UU) {
        var pU;
        let {
          blockName: aU,
          selectBlock: EU
        } = UU;
        const cU = (0, Od.e)(aU),
          XU = null !== (pU = void 0 === cU ? void 0 : (0, UH.displayNameOf)(cU)) && void 0 !== pU ? pU : aU,
          dU = void 0 === cU ? void 0 : (0, UH.descriptionOf)(cU);
        return (0, vU.jsx)(gh.g, {
          tooltipInner: (0, vU.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, vU.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, vU.jsx)(DU.c, {
                text: XU
              })
            }), dU && (0, vU.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, vU.jsx)(DU.c, {
                text: dU
              })
            })]
          }),
          children: (0, vU.jsx)(aX.e, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            "data-click-sound": "on",
            onClick: () => EU(aU),
            children: (0, vU.jsx)(NU.d, {
              itemName: aU,
              amount: 1
            })
          })
        }, aU)
      }));
    var DK = aU(4807);

    function vK(UU) {
      return {
        getDefaultItemStat(pU, aU) {
          var EU;
          const cU = UU[pU];
          return "description" === aU ? null === cU || void 0 === cU ? void 0 : cU.description : null !== (EU = null === cU || void 0 === cU ? void 0 : cU.displayName) && void 0 !== EU ? EU : pU
        }
      }
    }

    function AK() {
      const UU = (0, mU.l)("itemInfo");
      return (0, XU.useMemo)((() => vK(UU)), [UU])
    }

    function nK(UU) {
      var pU;
      let {
        mobType: aU,
        mobSettings: EU
      } = UU;
      return {
        mobType: aU,
        variation: null !== (pU = EU.variation) && void 0 !== pU ? pU : "default",
        metaInfo: EU.metaInfo,
        tamed: !(0, bp.I)(EU.ownerDbId)
      }
    }
    const MK = (0, XU.memo)((function(UU) {
        var pU, aU, EU, cU, dU, sU, DU, AU, nU, MU, KU, VU, bU, CU, rU, TU, fU, WU, qU, RU, FU, PU, IU;
        let {
          togglePointerLock: ZU,
          show: xU,
          onOpen: zU,
          onClose: BU
        } = UU;
        const {
          t: uU
        } = (0, lU.J)(), YU = AK(), LU = (0, XU.useRef)(null), GU = (0, XU.useRef)(DK.c.MobHungerLevel.Hungry), iU = (0, XU.useRef)(null), jU = (0, eU.e)(), QU = (0, XU.useRef)(null), tU = (0, XU.useRef)(null), JU = LU.current;
        (0, XU.useEffect)((() => {
          if (!xU) return;
          const UU = rM.g.openPet(QU.current);
          return tU.current = UU, () => {
            UU.close(), tU.current = null
          }
        }), [xU]), (0, XU.useEffect)((() => {
          xU && JU && tU.current.show(nK(JU))
        }), [xU, JU]), (0, KX.e)(xU), (0, XU.useEffect)((() => {
          const UU = () => {
            var UU;
            const pU = (0, qX.A)(),
              aU = null === (UU = LU.current) || void 0 === UU ? void 0 : UU.mobSettings.petInfo.lastFedAt,
              EU = DK.c.getMobHungerLevel(aU, pU);
            if (EU !== GU.current && (GU.current = EU, jU()), iU.current) {
              const UU = DK.c.getNextStateAt(aU, pU);
              let EU = Math.floor((UU - pU) / 1e3),
                cU = "";
              if (EU > 3600) {
                cU += Math.floor(EU / 60 / 60).toString().padStart(2, "0"), cU += ":", EU %= 3600
              }
              const XU = EU % 60;
              cU += Math.floor(EU / 60).toString().padStart(2, "0"), cU += ":", cU += XU.toString().padStart(2, "0"), iU.current.textContent = cU
            }
          };
          UU();
          const pU = setInterval(UU, 250);
          return () => {
            clearInterval(pU)
          }
        }), [JU, jU]), (0, hU.c)("showPetUi", (UU => {
          let {
            mobType: pU,
            mobSettings: aU
          } = UU;
          LU.current = {
            mobType: pU,
            mobSettings: aU
          }, xU || zU()
        }));
        const yU = null === (pU = LU.current) || void 0 === pU ? void 0 : pU.mobSettings.health,
          kU = null === (aU = LU.current) || void 0 === aU ? void 0 : aU.mobSettings.maxHealth,
          oU = DK.c.getFriendshipLevelInfo(null !== (EU = null === (cU = LU.current) || void 0 === cU ? void 0 : cU.mobSettings.petInfo.friendshipPoints) && void 0 !== EU ? EU : 0);
        return (0, vU.jsx)(UX.e, {
          className: "PetUIOuter",
          close: BU,
          escDoesExit: !0,
          show: xU,
          togglePointerLock: ZU,
          forcePointerUnlock: xU,
          globallyUniqueKey: "PetUI",
          children: (0, vU.jsx)("div", {
            className: "PetUI",
            children: (0, vU.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, vU.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, vU.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (dU = null === (sU = LU.current) || void 0 === sU ? void 0 : sU.mobSettings.name) && void 0 !== dU ? dU : "Your Pet"
                }), (0, vU.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: QU
                })]
              }), (0, vU.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, bp.I)(null === (DU = LU.current) || void 0 === DU ? void 0 : DU.mobSettings.petInfo.friendshipPoints) && (0, vU.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, vU.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: uU("mobAiPlugin:friendshipTitle")
                  }), (0, vU.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: DK.c.getIconsFromFriendshipPoints(null !== (AU = LU.current.mobSettings.petInfo.friendshipPoints) && void 0 !== AU ? AU : 0).map(((UU, pU) => (0, vU.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, vU.jsx)(NU.d, {
                        itemName: UU,
                        amount: 1
                      })
                    }, pU)))
                  }), (0, vU.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, vU.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, vU.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${oU.totalPointsForNextLevel>0?Math.max(oU.pointsIntoCurrentLevel/oU.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, vU.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: DK.c.getFriendshipBarText(oU)
                      })]
                    })
                  })]
                }), (0, vU.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, vU.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: uU("mobAiPlugin:hungerTitle")
                  }), (0, vU.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: DK.c.hungerLevelIcons[GU.current].map(((UU, pU) => (0, vU.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, vU.jsx)(NU.d, {
                        itemName: UU,
                        amount: 1
                      })
                    }, pU)))
                  }), (0, vU.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [uU(DK.c.hungerLevelTranslations[GU.current].translationKey), GU.current !== DK.c.MobHungerLevel.Starving && !(0, bp.I)(null === (nU = LU.current) || void 0 === nU ? void 0 : nU.mobSettings.petInfo.lastFedAt) && (0, vU.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [uU("mobAiPlugin:nextFeedIn", {
                        state: uU(DK.c.hungerLevelTranslations[GU.current + 1].translationKey)
                      }), ":", " ", (0, vU.jsx)("span", {
                        ref: iU
                      })]
                    })]
                  })]
                }), (0, vU.jsx)(gh.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, vU.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: uU("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, vU.jsxs)("div", {
                    className: HU()("PetUIQuickStatsItem", {
                      Disabled: (0, bp.I)(yU) || (0, bp.I)(kU)
                    }),
                    children: [(0, vU.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, vU.jsx)(NU.d, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, vU.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, bp.I)(yU) || (0, bp.I)(kU) ? "" : (0, vU.jsxs)(vU.Fragment, {
                        children: [Math.ceil(yU), (0, vU.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(kU)]
                        })]
                      })
                    })]
                  })
                }), (0, vU.jsx)(gh.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, vU.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: uU("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, vU.jsxs)("div", {
                    className: HU()("PetUIQuickStatsItem", {
                      Disabled: (0, bp.I)(null === (MU = LU.current) || void 0 === MU ? void 0 : MU.mobSettings.attackDamage) || LU.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, vU.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, vU.jsx)(NU.d, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, vU.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (KU = LU.current) || void 0 === KU ? void 0 : KU.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, vU.jsx)(gh.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, vU.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: uU("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, vU.jsxs)("div", {
                    className: HU()("PetUIQuickStatsItem", {
                      Disabled: (0, bp.I)(null === (VU = LU.current) || void 0 === VU ? void 0 : VU.mobSettings.secondaryAttackDamage) || LU.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, vU.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, vU.jsx)(NU.d, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, vU.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (bU = LU.current) || void 0 === bU ? void 0 : bU.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, vU.jsx)(gh.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, vU.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: uU("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, vU.jsxs)("div", {
                    className: HU()("PetUIQuickStatsItem", {
                      Disabled: (0, bp.I)(null === (CU = LU.current) || void 0 === CU ? void 0 : CU.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, vU.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, vU.jsx)(NU.d, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, vU.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (rU = null === (TU = LU.current) || void 0 === TU || null === (fU = TU.mobSettings.baseRunningSpeed) || void 0 === fU ? void 0 : fU.toFixed(2)) && void 0 !== rU ? rU : ""
                    })]
                  })
                }), (0, vU.jsx)(gh.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, vU.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: uU("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, vU.jsxs)("div", {
                    className: HU()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (WU = LU.current) || void 0 === WU ? void 0 : WU.mobSettings.metaInfo)
                    }),
                    children: [(0, vU.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, vU.jsx)(NU.d, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, vU.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (qU = LU.current) || void 0 === qU ? void 0 : qU.mobSettings.metaInfo) ? (0, vU.jsx)(SU.d, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, bp.I)(null === (RU = LU.current) || void 0 === RU ? void 0 : RU.mobSettings.tameInfo) && (0, vU.jsxs)(vU.Fragment, {
                  children: [(0, vU.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, vU.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, vU.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, vU.jsx)(VK, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: DK.c.feedTextColours[DK.c.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, vU.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, vU.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: LU.current.mobSettings.petInfo.superlikedFoodKnown ? (0, vU.jsx)(KK, {
                            food: LU.current.mobSettings.petInfo.superlikedFood
                          }) : (0, vU.jsx)(VK, {
                            icon: "Question Mark",
                            displayName: {
                              translationKey: "mobAiPlugin:superlikedFoodUnknownTitle"
                            },
                            description: {
                              translationKey: "mobAiPlugin:superlikedFoodUnknownDescription"
                            }
                          })
                        })
                      })]
                    }), (0, vU.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, vU.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, vU.jsx)(VK, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: DK.c.feedTextColours[DK.c.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, vU.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (FU = LU.current.mobSettings.tameInfo.likedFoods) || void 0 === FU ? void 0 : FU.filter((UU => !LU.current.mobSettings.petInfo.superlikedFoodKnown || UU !== LU.current.mobSettings.petInfo.superlikedFood)).map((UU => (0, vU.jsx)(KK, {
                          food: UU
                        }, UU)))
                      })]
                    }), (0, vU.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, vU.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, vU.jsx)(VK, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: DK.c.feedTextColours[DK.c.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, vU.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (PU = LU.current.mobSettings.tameInfo.neutralFoods) || void 0 === PU ? void 0 : PU.map((UU => (0, vU.jsx)(KK, {
                          food: UU
                        }, UU)))
                      })]
                    }), (0, vU.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, vU.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, vU.jsx)(VK, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: DK.c.feedTextColours[DK.c.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, vU.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (IU = LU.current.mobSettings.tameInfo.dislikedFoods) || void 0 === IU ? void 0 : IU.map((UU => (0, vU.jsx)(KK, {
                          food: UU
                        }, UU)))
                      })]
                    })]
                  }), LU.current.mobSettings.tameInfo.levelUpBonuses && (0, vU.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: DK.c.MAX_LEVEL + 1
                    }).map(((UU, pU) => {
                      const aU = pU;
                      if (0 === aU) return null;
                      const EU = LU.current.mobSettings.tameInfo.levelUpBonuses[aU],
                        cU = DK.c.getBonusDisplayInfo(YU, LU.current.mobSettings, LU.current.mobType, EU);
                      return (0, vU.jsxs)("div", {
                        className: HU()("PetUIFeedDropContainer", {
                          Selected: aU === DK.c.getFriendshipLevelInfo(LU.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, vU.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: aU
                          }).map(((UU, pU) => (0, vU.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, vU.jsx)(NU.d, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${aU}-${pU}`)))
                        }), (0, vU.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: cU && (0, vU.jsx)(VK, {
                            icon: cU.icon,
                            displayName: cU.displayName,
                            description: cU.description
                          })
                        })]
                      }, aU)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      KK = (0, XU.memo)((function(UU) {
        let {
          food: pU,
          includeDescription: aU = !1
        } = UU;
        const EU = AK(),
          cU = EU.getDefaultItemStat(pU, "displayName"),
          XU = EU.getDefaultItemStat(pU, "description");
        return (0, vU.jsx)(VK, {
          icon: pU,
          displayName: cU,
          description: aU ? XU : null
        })
      })),
      VK = (0, XU.memo)((function(UU) {
        let {
          icon: pU,
          displayName: aU,
          description: EU,
          tintColor: cU,
          className: XU = "PetUIFoodItem"
        } = UU;
        return (0, vU.jsx)(gh.g, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, vU.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, vU.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, vU.jsx)(DU.c, {
                text: aU
              })
            }), EU && (0, vU.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, vU.jsx)(DU.c, {
                text: EU
              })
            })]
          }),
          children: (0, vU.jsx)("div", {
            className: XU,
            children: (0, vU.jsx)(NU.d, {
              itemName: pU,
              amount: 1,
              tintColor: cU
            })
          })
        })
      }));
    var bK = aU(43497);

    function CK(UU) {
      return "inventory" === UU
    }

    function rK(UU) {
      return () => {
        Kp.d.toggleDialog(UU)
      }
    }

    function TK() {
      Kp.d.closeDialog()
    }
    const fK = {
        cantCrouchIfNotFullscreen: rK("cantCrouchIfNotFullscreen"),
        makeReport: rK("makeReport"),
        makeDiscordReport: rK("makeDiscordReport"),
        editBook: rK("editBook"),
        editNameTag: rK("editNameTag"),
        inventory: () => {
          if (!MU.gameBridge.latest("localPlayerAlive")) return void MU.gameBridge.send("closeChest", null);
          const UU = Kp.d.topDialog();
          "inventory" === (null === UU || void 0 === UU ? void 0 : UU.menu) && null === UU.opt || Kp.d.toggleDialog("inventory")
        },
        writeOnBoard: rK("writeOnBoard"),
        codeEditor: rK("codeEditor"),
        customLobbyBlockEditor: rK("customLobbyBlockEditor"),
        ironChestPasskeyInput: rK("ironChestPasskeyInput"),
        petUi: rK("petUi")
      },
      WK = (0, XU.memo)((function() {
        var UU, pU;
        const aU = (0, Kp.q)(),
          EU = null !== (UU = null === aU || void 0 === aU ? void 0 : aU.menu) && void 0 !== UU ? UU : null,
          cU = null !== (pU = null === aU || void 0 === aU ? void 0 : aU.opt) && void 0 !== pU ? pU : null,
          dU = (0, mU.l)("fullInventory"),
          HU = (0, VU.k)();
        return (0, XU.useEffect)((() => HU.whenShown((() => Kp.d.registerDialogGate((UU => !ep(!MU.gameBridge.latest("localPlayerAlive"), UU)))))), [HU]), (0, hU.c)("appManagerUpdated|menuStack", (UU => {
          const pU = (0, Vp.J)(UU);
          null !== pU && (0, RE.A)(RE.h, {
            keepsMovement: CK(pU.menu)
          })
        })), (0, XU.useEffect)((() => {
          null === EU && (0, RE.w)(RE.h)
        }), [EU]), (0, mU.b)("localPlayerAliveSet", (UU => {
          UU || jp()
        })), (0, vU.jsxs)(vU.Fragment, {
          children: [(0, vU.jsx)(oc.e, {
            show: "clientGame" === EU
          }), (0, vU.jsx)(tM, {
            show: "cantCrouchIfNotFullscreen" === EU,
            onOpen: fK.cantCrouchIfNotFullscreen,
            onClose: TK
          }), (0, vU.jsx)(UK, {
            show: "makeReport" === EU,
            onOpen: fK.makeReport,
            onClose: TK
          }), (0, vU.jsx)(dK, {
            show: "makeDiscordReport" === EU,
            onOpen: fK.makeDiscordReport,
            onClose: TK
          }), (0, vU.jsx)(Dv, {
            show: "editBook" === EU,
            onOpen: fK.editBook,
            onClose: TK
          }), (0, vU.jsx)(cv, {
            show: "editNameTag" === EU,
            onOpen: fK.editNameTag,
            onClose: TK
          }), dU && (0, vU.jsx)(eM, {
            show: "inventory" === EU,
            onOpen: fK.inventory,
            onClose: TK,
            variation: "inventory" === EU ? cU : null
          }), (0, vU.jsx)(PD, {
            show: "inviteLink" === EU,
            onClose: TK,
            option: "inviteLink" === EU ? cU : null
          }), (0, vU.jsx)(jh, {
            show: "retentionFeatures" === EU,
            onClose: TK
          }), (0, vU.jsx)(Ev, {
            show: "writeOnBoard" === EU,
            onOpen: fK.writeOnBoard,
            onClose: TK
          }), (0, vU.jsx)(bK.CodeEditor, {
            show: "codeEditor" === EU,
            onOpen: fK.codeEditor,
            onClose: TK,
            isLobbyCode: !1
          }), (0, vU.jsx)(sK, {
            show: "customLobbyBlockEditor" === EU,
            onOpen: fK.customLobbyBlockEditor,
            onClose: TK
          }), (0, vU.jsx)(zv, {
            show: "ironChestPasskeyInput" === EU,
            onOpen: fK.ironChestPasskeyInput,
            onClose: TK
          }), (0, vU.jsx)(MK, {
            togglePointerLock: !0,
            show: "petUi" === EU,
            onOpen: fK.petUi,
            onClose: TK
          })]
        })
      }));
    var qK = aU(7368),
      lK = aU(6905),
      RK = aU(6542);

    function FK(UU) {
      return pU => {
        const aU = pU.toString();
        UU.data !== aU && (UU.data = aU)
      }
    }
    var PK = aU(6571);

    function IK(UU, pU) {
      (0, XU.useLayoutEffect)((() => {
        let pU, aU;
        const EU = requestAnimationFrame((() => {
          aU = setTimeout((() => {
            aU = void 0;
            const EU = UU();
            pU = "function" === typeof EU ? EU : void 0
          }), 0)
        }));
        return () => {
          var UU;
          cancelAnimationFrame(EU), clearTimeout(aU), null === (UU = pU) || void 0 === UU || UU()
        }
      }), pU)
    }

    function ZK(UU, pU) {
      const aU = Math.max(1, Math.round(UU));
      return {
        width: Math.max(1, Math.round(aU * pU)),
        height: aU,
        fontSizePx: aU
      }
    }

    function xK(UU, pU) {
      if ("undefined" === typeof ResizeObserver) return () => {};
      const aU = new ResizeObserver((UU => {
          var aU, EU;
          const cU = UU[UU.length - 1],
            XU = null === (aU = cU.devicePixelContentBoxSize) || void 0 === aU || null === (EU = aU[0]) || void 0 === EU ? void 0 : EU.blockSize,
            dU = null !== XU && void 0 !== XU ? XU : cU.contentRect.height * (window.devicePixelRatio || 1);
          dU > 0 && pU(dU)
        })),
        EU = () => {
          try {
            aU.observe(UU, {
              box: "device-pixel-content-box"
            })
          } catch {
            aU.observe(UU)
          }
        };
      EU();
      let cU = null;
      const XU = () => {
          dU(), aU.unobserve(UU), EU()
        },
        dU = () => {
          var UU, pU;
          null === (UU = cU) || void 0 === UU || UU.removeEventListener("change", XU), cU = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (pU = cU) || void 0 === pU || pU.addEventListener("change", XU)
        };
      return dU(), () => {
        var UU;
        aU.disconnect(), null === (UU = cU) || void 0 === UU || UU.removeEventListener("change", XU)
      }
    }
    const zK = [5, 5, 5],
      BK = [5, 4, 5],
      uK = [7, 4, 4, 4],
      YK = [6, 3.5, 3.5, 3.5];

    function NK(UU) {
      return UU.reduce(((UU, pU) => UU + pU), 0)
    }

    function LK(UU, pU, aU, EU, cU) {
      const XU = UU.getContext("2d");
      if (!XU) return null;
      const dU = pU.color,
        HU = pU.fontWeight,
        sU = pU.fontFamily;
      let hU = ZK(parseFloat(pU.fontSize) * (window.devicePixelRatio || 1), aU);
      const DU = () => {
        UU.width = hU.width, UU.height = hU.height, XU.fillStyle = dU, XU.textAlign = "center", XU.textBaseline = "middle", XU.font = `${HU} ${hU.fontSizePx}px ${sU}`, EU && (XU.strokeStyle = "black", XU.lineWidth = hU.fontSizePx / 6, XU.lineJoin = "round")
      };
      DU();
      const vU = xK(UU, (UU => {
        const pU = ZK(UU, aU);
        pU.width === hU.width && pU.height === hU.height && pU.fontSizePx === hU.fontSizePx || (hU = pU, DU(), cU())
      }));
      return {
        ctx: XU,
        reset: DU,
        fontSizePx: () => hU.fontSizePx,
        stop: vU
      }
    }

    function GK(UU) {
      var pU;
      null === (pU = UU.current) || void 0 === pU || pU.call(UU), UU.current = null
    }

    function SK(UU, pU) {
      const aU = MU.gameBridge.lookup("mC", null);
      return null !== aU && (aU.horizontal > UU || aU.vertical > pU)
    }
    const iK = (0, XU.memo)((function(UU) {
      let {
        show: pU,
        asText: aU,
        outlined: EU = !1
      } = UU;
      const cU = (0, XU.useRef)(null),
        dU = (0, XU.useRef)(null),
        HU = (0, XU.useRef)(null),
        sU = (0, XU.useRef)(null),
        hU = (0, XU.useRef)(null);
      (0, XU.useEffect)((() => () => {
        GK(hU)
      }), []);
      const DU = (0, VU.k)();
      return (0, XU.useEffect)((() => DU.whenShown((() => {
        let UU = 0,
          pU = 0,
          aU = performance.now(),
          EU = 0,
          cU = !1;
        const XU = lK.b.onRelease((() => {
            cU = !0
          })),
          dU = (0, wH.sb)((() => {
            var XU, dU, hU;
            if (lK.b.isHeld()) return;
            const DU = performance.now();
            if (cU) return cU = !1, UU = 0, aU = DU, void VU();
            if (UU++, pU++, DU - aU < 1e3) return;
            const vU = Math.round(UU / (DU - aU) * 1e3);
            if (HU.current = vU, null === (XU = sU.current) || void 0 === XU || XU.call(sU, vU), UU = 0, aU = DU, vU >= 55) return void(EU = 0);
            if (EU += 1, EU < 15) return;
            const AU = null !== (dU = qU.g.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== dU ? dU : 0,
              [KU, bU] = sX.e.get("minChunkAddDist");
            if (SK(KU, bU) && (null !== (hU = qU.g.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== hU ? hU : 0) + 432e5 < Date.now() && AU < 3) {
              qU.g.setItem("lastDecreaseLoadDistPromptTime", Date.now());
              sc.NotificationProvider.showPromptPopup({
                title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
                confirmText: "general:yes",
                cancelText: "general:no",
                unlockPointerKey: "chunkLoadDistanceLagPopup"
              }).getResult().then((UU => {
                "notificationTornDown" !== UU && (UU ? (MU.gameBridge.send("setChunkAddDistance", {
                  horizontal: KU,
                  vertical: bU
                }), qU.g.setItem("chunkHorizAddDist", KU), qU.g.setItem("chunkVertAddDist", bU), nU.n.Ov("updatedChunkLoadDist"), qU.g.setItem("decreaseLoadDistPromptDeniedCount", 0)) : qU.g.setItem("decreaseLoadDistPromptDeniedCount", AU + 1))
              }))
            }
          }));
        let hU = performance.now();
        pU = 0;
        let DU = !document.hidden,
          vU = !1;

        function AU() {
          const UU = performance.now() - hU,
            aU = 1e3 * pU / UU;
          !DU || vU || cU || lK.b.isHeld() || RK.c.setFps(aU, hU), pU = 0, hU = performance.now()
        }
        let KU = setInterval(AU, PK.c);

        function VU() {
          pU = 0, hU = performance.now(), clearInterval(KU), KU = setInterval(AU, PK.c)
        }

        function bU() {
          const UU = DU;
          DU = !document.hidden, !UU && DU && VU()
        }
        document.addEventListener("visibilitychange", bU);
        const CU = (0, nU.o)(HX.A, (UU => {
          const pU = vU;
          vU = (0, HX.H)(UU), pU && !vU && VU()
        }));
        return () => {
          dU(), XU(), document.removeEventListener("visibilitychange", bU), CU(), clearInterval(KU)
        }
      }))), [DU]), IK((() => {
        if (aU) {
          GK(hU);
          const UU = document.createTextNode("");
          dU.current.appendChild(UU);
          const pU = FK(UU);
          return sU.current = pU, null !== HU.current && pU(HU.current), () => {
            UU.remove(), sU.current = null
          }
        }
        if (!pU || sU.current) return;
        const UU = cU.current,
          XU = window.getComputedStyle(UU.parentElement),
          DU = LK(UU, XU, 3, EU, (() => {
            var UU;
            null !== HU.current && (null === (UU = sU.current) || void 0 === UU || UU.call(sU, HU.current))
          }));
        if (!DU) return;
        GK(hU), hU.current = DU.stop;
        const {
          ctx: vU,
          reset: AU
        } = DU, nU = (0, qa.isWebKit)(), MU = pU => {
          nU ? AU() : vU.clearRect(0, 0, UU.width, UU.height), EU && vU.strokeText(pU.toString(), UU.width / 2, UU.height / 2), vU.fillText(pU.toString(), UU.width / 2, UU.height / 2)
        };
        nU || UU.addEventListener("contextrestored", (() => {
          AU(), null !== HU.current && MU(HU.current)
        })), sU.current = MU, null !== HU.current && MU(HU.current)
      }), [pU, aU, EU]), (0, vU.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: pU ? "flex" : "none"
        },
        children: [(0, vU.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), aU && (0, vU.jsx)("span", {
          className: "FpsText",
          ref: dU
        }), !aU && (0, vU.jsx)("canvas", {
          className: "FpsCanvas",
          ref: cU,
          width: 48,
          height: 16
        })]
      })
    }));

    function jK(UU) {
      return Math.sign(UU) * Math.round(100 * Math.abs(UU))
    }

    function eK(UU) {
      let {
        getCoordinates: pU,
        showChunkCoords: aU,
        columns: EU,
        outlined: cU
      } = UU;
      const dU = (0, XU.useRef)(null);
      return IK((() => {
        const UU = dU.current,
          XU = window.getComputedStyle(UU.parentElement);
        let HU = !0,
          sU = null;
        const hU = LK(UU, XU, NK(EU), cU, (() => {
          var UU;
          HU = !0, null === (UU = sU) || void 0 === UU || UU()
        }));
        if (!hU) return;
        const {
          ctx: DU,
          reset: vU
        } = hU;
        let AU = 0,
          nU = 0,
          KU = 0,
          VU = 0,
          bU = 0,
          CU = 0;
        const rU = () => {
          HU = !0
        };
        document.fonts.load(DU.font).then(rU, rU);
        const TU = () => {
          vU(), rU()
        };
        UU.addEventListener("contextrestored", TU);
        const fU = (0, qa.isWebKit)();
        let WU = performance.now();
        const qU = () => {
          var XU, dU, sU, TU, qU, lU;
          const RU = performance.now();
          fU && RU - WU >= 1e3 && (WU = RU, vU(), rU());
          const [FU, PU, IU] = pU(), ZU = jK(FU), xU = jK(PU), zU = jK(IU);
          let BU = null;
          if (aU) {
            const UU = MU.gameBridge.lookup("localPos", null);
            BU = (0, bp.Q)(UU[0], UU[1], UU[2])
          }
          const uU = null !== (XU = null === (dU = BU) || void 0 === dU ? void 0 : dU[0]) && void 0 !== XU ? XU : 0,
            YU = null !== (sU = null === (TU = BU) || void 0 === TU ? void 0 : TU[1]) && void 0 !== sU ? sU : 0,
            NU = null !== (qU = null === (lU = BU) || void 0 === lU ? void 0 : lU[2]) && void 0 !== qU ? qU : 0;
          if (!HU && ZU === AU && xU === nU && zU === KU && uU === VU && YU === bU && NU === CU) return;
          HU = !1, AU = ZU, nU = xU, KU = zU, VU = uU, bU = YU, CU = NU;
          const LU = [(ZU / 100).toFixed(2), (xU / 100).toFixed(2), (zU / 100).toFixed(2)];
          BU && LU.unshift(`${uU} ${YU} ${NU}`), DU.clearRect(0, 0, UU.width, UU.height);
          const GU = UU.height / 2;
          let SU = 0;
          const iU = hU.fontSizePx();
          for (let UU = 0; UU < LU.length; UU++) {
            const pU = iU * EU[UU];
            cU && DU.strokeText(LU[UU], SU + pU / 2, GU, pU), DU.fillText(LU[UU], SU + pU / 2, GU, pU), SU += pU
          }
        };
        sU = qU;
        const lU = (0, wH.vb)(qU);
        return () => {
          lU(), hU.stop(), UU.removeEventListener("contextrestored", TU)
        }
      }), [pU, aU, EU, cU]), (0, vU.jsx)("div", {
        className: "CoordinateUI",
        children: (0, vU.jsx)("canvas", {
          ref: dU,
          className: "CoordinateCanvas",
          width: 16 * NK(EU),
          height: 16
        })
      })
    }
    const QK = (0, XU.memo)((function(UU) {
        let {
          outlined: pU = !1
        } = UU;
        const aU = (0, XU.useCallback)((() => {
          const UU = MU.gameBridge.lookup("localPos", null);
          return [UU[0], UU[1], UU[2]]
        }), []);
        return (0, vU.jsx)(eK, {
          getCoordinates: aU,
          showChunkCoords: !1,
          columns: pU ? BK : zK,
          outlined: pU
        })
      })),
      tK = (0, XU.memo)((function(UU) {
        let {
          outlined: pU = !1
        } = UU;
        const aU = (0, XU.useCallback)((() => {
          const UU = MU.gameBridge.lookup("localPos", null),
            pU = xv.f.vA;
          let aU = UU[0] % pU,
            EU = UU[1] % pU,
            cU = UU[2] % pU;
          return aU < 0 && (aU += pU), EU < 0 && (EU += pU), cU < 0 && (cU += pU), [aU, EU, cU]
        }), []);
        return (0, vU.jsx)(eK, {
          getCoordinates: aU,
          showChunkCoords: !0,
          columns: pU ? YK : uK,
          outlined: pU
        })
      }));
    var JK = aU(3047),
      yK = aU(2020);
    const kK = (0, XU.memo)((function() {
      const UU = (0, WU.f)("maxAuraLevel");
      return 0 === UU ? null : (0, vU.jsx)(oK, {
        maxLevel: UU
      })
    }));

    function oK(UU) {
      let {
        maxLevel: pU
      } = UU;
      const aU = (0, WU.f)("auraPerLevel"),
        EU = (0, XU.useRef)(aU);
      EU.current = aU;
      const [cU, dU] = (0, XU.useState)((() => {
        var UU;
        return null !== (UU = MU.gameBridge.latest("aura")) && void 0 !== UU ? UU : void 0
      })), [HU, sU] = (0, XU.useState)((() => Lv(cU, aU, pU))), [hU, DU] = (0, XU.useReducer)((UU => UU + 1), 0), AU = (0, XU.useRef)(null), nU = (0, XU.useRef)([]), KU = (0, XU.useRef)({
        width: 0,
        level: 0
      }), VU = (0, XU.useRef)(null), bU = (0, XU.useRef)(null), CU = (0, XU.useRef)(!1);

      function rU() {
        clearTimeout(bU.current), clearTimeout(VU.current), bU.current = null, VU.current = null, nU.current = [], KU.current = {
          width: 0,
          level: 0
        }, CU.current = !0, dU(void 0), sU(0)
      }

      function TU(UU) {
        bU.current && clearTimeout(bU.current), bU.current = setTimeout((() => {
          const aU = CU.current ? void 0 : cU;
          CU.current = !1;
          const XU = EU.current,
            HU = Nv(UU, XU);
          if (null === HU) return bU.current = null, void dU(UU);
          const sU = Math.floor(aU / XU),
            hU = Lv(UU, XU, pU);
          UU > aU && Kv.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), HU > sU ? (HU % 5 === 0 && Kv.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), DU(), nU.current.push({
            width: 100,
            level: sU
          })) : HU < sU && nU.current.push({
            width: 0,
            level: sU
          }), UU === aU && HU === sU || nU.current.push({
            width: hU,
            level: HU
          }), dU(UU), qU()
        }), 50)
      }(0, XU.useEffect)((() => () => {
        lU(), clearTimeout(bU.current), bU.current = null
      }), []), (0, mU.b)("aura", (UU => {
        null !== UU ? TU(UU) : rU()
      }));
      const fU = (0, XU.useRef)(TU);

      function qU() {
        if (null !== VU.current) return;
        if (0 === nU.current.length) return;
        const {
          width: UU,
          level: pU
        } = nU.current.shift();
        let aU;
        if (pU !== KU.current.level && pU > KU.current.level !== UU > KU.current.width) {
          const EU = pU > KU.current.level;
          aU = EU ? UU : 100 - UU, AU.current.style.transition = "none", AU.current.style.width = EU ? "0%" : "100%", AU.current.offsetWidth
        } else aU = Math.abs(UU - KU.current.width);
        const EU = 100 * aU / 20;
        AU.current.style.transition = `width ${EU}ms linear`, sU(UU), KU.current = {
          width: UU,
          level: pU
        }, nU.current.length > 0 && (VU.current = setTimeout((() => {
          VU.current = null, qU()
        }), EU))
      }

      function lU() {
        clearTimeout(VU.current), VU.current = null, nU.current = []
      }
      fU.current = TU, (0, XU.useEffect)((() => (0, yd.l)((() => {
        rU();
        const UU = MU.gameBridge.latest("aura");
        null !== UU && fU.current(UU)
      }))), []);
      const RU = Nv(cU, aU),
        FU = null !== RU;
      return (0, XU.useLayoutEffect)((() => {
        if (lU(), !FU) return;
        const UU = Lv(cU, aU, pU);
        KU.current = {
          width: UU,
          level: RU
        }, sU(UU)
      }), [FU]), (0, xU.l)(), FU ? (0, vU.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, vU.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, vU.jsx)(yK.b, {
            showSignal: hU,
            particleElement: (0, vU.jsx)("img", {
              src: (0, JD.h)("glint"),
              alt: ""
            })
          }), (0, vU.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, JD.h)("glint"),
            alt: "aura"
          }), (0, vU.jsx)("div", {
            className: "AuraBarLabelText",
            children: RU
          })]
        }), (0, vU.jsx)(aX.e, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, vU.jsx)("div", {
            ref: AU,
            className: "AuraBarBackground",
            style: {
              width: `${HU}%`
            }
          })
        })]
      }) : null
    }
    var gK = aU(6282);

    function mK(UU) {
      UU.timed && (UU.endedAnimation = UU.timed.animation, UU.timed = null)
    }
    const wK = (0, XU.memo)((function() {
      const UU = (0, XU.useRef)(null),
        pU = (0, XU.useRef)(null),
        aU = (0, XU.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, hU.c)("middleScreenBarInitiate", (UU => {
        var EU;
        let {
          duration: cU,
          ea: XU,
          horizBarRemOffset: dU
        } = UU;
        const HU = aU.current;
        mK(HU);
        const sU = pU.current;
        if (!(cU >= 0) || !sU) return;
        null === (EU = HU.endedAnimation) || void 0 === EU || EU.cancel(), HU.endedAnimation = null;
        const hU = sU.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: cU,
          fill: "forwards"
        });
        HU.timed = {
          ea: XU,
          horizBarRemOffset: dU,
          animation: hU
        }
      })), (0, hU.c)("middleScreenBarRemove", (() => {
        mK(aU.current)
      })), (0, XU.useEffect)((() => {
        const EU = aU.current;
        let cU = Number.NaN,
          XU = Number.NaN,
          dU = Number.NaN;
        return (0, wH.ob)((() => {
          var aU, HU, sU, hU;
          const DU = UU.current,
            vU = pU.current;
          if (!DU || !vU) return;
          null !== (aU = EU.timed) && void 0 !== aU && aU.ea && "finished" === EU.timed.animation.playState && mK(EU), null === (HU = EU.endedAnimation) || void 0 === HU || HU.cancel(), EU.endedAnimation = null;
          let AU = EU.timed ? 1 : 0;
          if (!EU.timed) {
            const UU = MU.gameBridge.lookup("momentumFrac", null);
            AU = UU > 0 ? 1 : 0, UU !== dU && (dU = UU, vU.style.transform = `scaleX(${UU})`)
          }
          const nU = null !== (sU = null === (hU = EU.timed) || void 0 === hU ? void 0 : hU.horizBarRemOffset) && void 0 !== sU ? sU : 0;
          nU === cU && AU === XU || (cU = nU, XU = AU, DU.style.transform = `translateX(calc(-50% + ${nU}rem)) scaleX(${AU})`)
        }))
      }), []), (0, vU.jsx)("div", {
        className: "MiddleScreenBar",
        ref: UU,
        children: (0, vU.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: pU
        })
      })
    }));
    var OK = aU(8134),
      UV = aU(6503);

    function pV() {
      const {
        t: UU
      } = (0, lU.J)(), pU = (0, hU.e)("serverUpdating", null), aU = (0, UV.e)(250, null !== pU);
      return null === pU || aU - pU > 3e4 ? null : (0, vU.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, vU.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: UU("updateWaiting:updatingIn", {
            countdown: (0, OK.q)(pU - aU)
          })
        }), (0, vU.jsx)("div", {
          children: UU("updateWaiting:bringYouBack")
        })]
      })
    }
    var aV = aU(43628),
      EV = aU(2746),
      cV = aU(2724);
    const XV = [{
        translationKey: "general:interact"
      }],
      dV = (0, XU.memo)((function() {
        var UU;
        const pU = (0, WU.f)("crosshairText"),
          {
            interactPrompt: aU,
            blockText: EU,
            neededTool: cU
          } = (0, mU.l)("crosshairTarget"),
          {
            isTouchScreen: dU
          } = (0, fU.o)(["isTouchScreen"]),
          HU = (0, Up.z)(),
          sU = (0, EV.c)("alt-fire");
        (0, XU.useEffect)((() => {
          MU.gameBridge.send("setCrosshairInteractPrompt", !dU || HU ? "key" : "touch")
        }), [dU, HU]);
        const [AU, nU] = (0, XU.useReducer)((UU => UU + 1), 0);
        (0, hU.c)("customBindingsChanged", nU);
        const KU = null !== aU && (HU && null !== sU || !dU && null !== (0, QD.t)("alt-fire"));
        let VU = null;
        null !== EU ? VU = EU : null !== pU && "" !== pU ? VU = pU : null !== cU && (VU = [{
          icon: cU,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const bU = (0, XU.useRef)(null),
          CU = JSON.stringify(KU ? null !== (UU = aU.label) && void 0 !== UU ? UU : XV : VU);
        var rU;
        return (0, Nc.g)(KU || !!VU, bU, CU), KU ? (0, vU.jsxs)("div", {
          ref: bU,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, vU.jsx)(cV.e, {
            noaAction: "alt-fire"
          }), (0, vU.jsx)(DU.c, {
            text: null !== (rU = aU.label) && void 0 !== rU ? rU : XV
          })]
        }) : VU ? (0, vU.jsx)("div", {
          ref: bU,
          className: "CrosshairText SmallTextBold",
          children: (0, vU.jsx)(DU.c, {
            text: VU
          })
        }) : null
      }));
    var HV = aU(6291);
    const sV = (0, XU.memo)((function() {
      var UU;
      const {
        interactPrompt: pU
      } = (0, mU.l)("crosshairTarget"), {
        menuStack: aU
      } = (0, fU.o)(["menuStack"]), EU = (0, hU.e)("aimingOverlay", "none"), cU = (0, tp.n)(), XU = (0, HV.b)();
      return null === pU || aU.length > 0 || "sniper" === EU || cU || XU ? null : (0, vU.jsx)(hV, {
        label: null !== (UU = pU.label) && void 0 !== UU ? UU : XV
      })
    }));

    function hV(UU) {
      let {
        label: pU
      } = UU;
      const aU = (0, oE.s)(sE.d.Interact, !1);
      return (0, XU.useEffect)((() => (nU.n.Ov(Tp.u), () => {
        nU.n.Ov(Tp.u)
      })), []), (0, vU.jsx)("div", {
        ref: aU,
        className: "TouchInteractHit",
        children: (0, vU.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, vU.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, vU.jsx)(SU.d, {
              name: "hand-back-point-up"
            })
          }), (0, vU.jsx)(DU.c, {
            text: pU
          })]
        })
      })
    }
    var DV = aU(40200),
      vV = aU(2489),
      AV = aU(40206),
      nV = aU(2016);
    const MV = "ScreenshotMode";
    let KV = [];
    const VV = new Set;

    function bV(UU) {
      KV = UU;
      for (const pU of VV) pU(UU)
    }

    function CV() {
      const [UU, pU] = (0, XU.useState)(KV);
      return (0, XU.useEffect)((() => (VV.add(pU), pU(KV), () => {
        VV.delete(pU)
      })), []), UU
    }
    const rV = (0, XU.memo)((function() {
      const {
        screenshotMode: UU,
        isTouchScreen: pU,
        menuStack: aU
      } = (0, fU.o)(["screenshotMode", "isTouchScreen", "menuStack"]), EU = aU.length > 0, cU = (0, mU.l)("localPlayerAlive");
      return (0, XU.useEffect)((() => {
        !UU || !EU && pU && cU || (0, DV.i)()
      }), [UU, EU, pU, cU]), (0, XU.useEffect)((() => DV.i), []), (0, XU.useEffect)((() => {
        if (UU) return document.documentElement.classList.add(MV), (0, hE.i)(dE.s.ScreenshotMode, dE.s.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(MV), (0, hE.i)(dE.s.ScreenshotMode, 0, "screenshotMode")
        }
      }), [UU]), UU ? (0, bM.createPortal)((0, vU.jsx)(TV, {}), (0, nV.d)()) : null
    }));

    function TV() {
      const {
        t: UU
      } = (0, lU.J)(), [pU, aU] = (0, XU.useState)(!1), [EU, cU] = (0, XU.useState)(0), [dU, HU] = (0, XU.useState)(null), sU = CV(), hU = (0, XU.useRef)(), DU = (0, XU.useRef)(!1);
      (0, XU.useEffect)((() => () => {
        clearTimeout(hU.current)
      }), []);
      const AU = UU => {
          clearTimeout(hU.current), HU(UU), UU && (hU.current = setTimeout((() => {
            HU(null)
          }), 2e3))
        },
        nU = (pU, aU) => {
          switch (pU) {
            case "saved":
              AU(UU("screenshotMode:saved"));
              break;
            case "denied":
              AU(UU("screenshotMode:denied"));
              break;
            case "needsTap":
              KV.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), AU(UU("screenshotMode:saveWaitingFirst"))) : bV([...KV, aU])
          }
        },
        MU = pU => {
          console.error("Screenshot mode: the photo wasn't saved", pU), AU(UU(pU instanceof DV.c ? "screenshotMode:blank" : "screenshotMode:failed"))
        },
        KU = async () => {
          if (!pU) {
            aU(!0), AU(null);
            try {
              const UU = await (0, DV.j)();
              cU((UU => UU + 1)), nU(await (0, AV.g)(UU), UU)
            } catch (UU) {
              MU(UU)
            } finally {
              aU(!1)
            }
          }
        };
      return (0, vU.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, vU.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, vU.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), EU > 0 && (0, vU.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, EU), (0, vU.jsx)(aX.e, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": UU("screenshotMode:back"),
          onClick: DV.i,
          children: (0, vU.jsx)(SU.d, {
            name: "arrow-left"
          })
        }), (0, vU.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": UU("screenshotMode:takePhoto"),
          "aria-busy": pU,
          onClick: () => {
            KU()
          },
          children: (0, vU.jsx)(SU.d, {
            name: "camera-alt"
          })
        }), null !== dU ? (0, vU.jsx)(aX.e, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: dU
        }) : sU.length > 0 && (0, vU.jsxs)(aX.e, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (DU.current) return;
            DU.current = !0;
            const [UU] = KV;
            bV(KV.slice(1));
            const pU = pU => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", pU), (0, vV.e)(UU, UU.name), nU("saved", UU)
            };
            (0, AV.k)(UU).then((aU => {
              "needsTap" === aU ? pU(aU) : nU(aU, UU)
            }), pU).catch(MU).finally((() => {
              DU.current = !1
            }))
          },
          children: [(0, vU.jsx)(SU.d, {
            name: "image"
          }), UU("screenshotMode:savePhoto"), sU.length > 1 && ` (${sU.length})`]
        })]
      })
    }
    var fV = aU(8652),
      WV = aU(8711);
    const qV = (0, XU.forwardRef)((function(UU, pU) {
        let {
          text: aU,
          className: EU,
          children: cU
        } = UU;
        return aU.hasText ? (0, vU.jsx)("div", {
          ref: pU,
          className: HU()("HudTextPanel", EU, {
            NoBackground: !aU.showBackground
          }),
          children: null !== cU && void 0 !== cU ? cU : (0, vU.jsx)(DU.c, {
            text: aU.content
          })
        }) : null
      })),
      lV = (0, XU.memo)((function() {
        const UU = (0, WU.j)("middleTextTop"),
          [pU, aU] = (0, XU.useState)(null),
          EU = (0, GX.J)(pU);
        return UU.hasText ? (0, vU.jsx)("div", {
          className: HU()("MiddleTextTopContainer", {
            MiddleTextTopBelow: EU
          }),
          children: (0, vU.jsx)(qV, {
            ref: aU,
            className: "MiddleTextTop",
            text: UU
          })
        }) : null
      }));
    var RV = aU(144),
      FV = aU(7885);
    const PV = (0, XU.memo)((function() {
      const {
        t: UU
      } = (0, lU.J)(), [pU, aU] = (0, XU.useState)(!1), EU = (0, XU.useRef)(!1), cU = IV((0, mU.l)("connectedGame"));
      if (!cU || pU) return null;
      const dU = FV.d[cU];
      return (0, vU.jsx)(gh.g, {
        tooltipInner: (0, vU.jsx)("div", {
          children: UU(dU.reportButtonTooltip)
        }),
        children: (0, vU.jsx)("div", {
          children: (0, vU.jsx)(cX.S, {
            onClick: () => {
              EU.current || (EU.current = !0, (0, FV.g)(dU).then((UU => {
                null !== UU && void 0 !== UU && UU.selectedPolicyId && (MU.gameBridge.send("reportLobbyOrGame", {
                  target: cU,
                  policy: UU.selectedPolicyId,
                  details: UU.WH
                }), aU(!0))
              })).finally((() => {
                EU.current = !1
              })))
            }
          })
        })
      })
    }));

    function IV(UU) {
      let {
        gameNameWithVariation: pU,
        lobbyName: aU
      } = UU;
      return (0, RV.i)(pU) ? "customGame" : (0, AD.t)(aU) ? "lobby" : null
    }
    var ZV = aU(40415);
    const xV = (0, XU.memo)((function(UU) {
      let {
        logoFace: pU
      } = UU;
      const {
        t: aU
      } = (0, lU.J)(), {
        userContext: EU,
        isUserContextUpdating: cU
      } = (0, TX.d)(), {
        lobbyName: dU,
        shownLobbyName: HU
      } = (0, mU.l)("connectedGame"), sU = (0, ZV.c)(), [hU, DU] = (0, XU.useState)(null);
      return (0, XU.useEffect)((() => {
        cU || gs.e.getFavouriteLobbies(EU).then((UU => {
          console.log("Got favourite lobbies", UU), DU(UU)
        }))
      }), [cU, EU]), (0, vU.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, vU.jsxs)("div", {
          className: "InGameHeaderLogo",
          "data-click-sound": "on",
          onMouseDown: UU => {
            UU.stopPropagation(), UU.preventDefault()
          },
          onClick: () => {
            Kp.d.toggleFromKey(Vp.I)
          },
          children: [pU && (0, vU.jsx)(Lh.c, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, vU.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, vU.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === sU && (0, vU.jsx)(Lh.c, {}), sU]
        }), (0, vU.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, vU.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: HU
        }), (0, AD.t)(dU) && (0, vU.jsx)(gh.g, {
          tooltipInner: (0, vU.jsx)("div", {
            children: aU(null !== hU && hU.includes(dU) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, vU.jsx)("div", {
            children: (0, vU.jsx)(cX.u, {
              isLiked: null !== hU && hU.includes(dU),
              onClick: () => {
                try {
                  if (!hU) return;
                  hU.includes(dU) ? (gs.e.unfavouriteLobby(EU, dU).catch((UU => {
                    console.error("Failed to favourite lobby", UU)
                  })), DU(hU.filter((UU => UU !== dU)))) : (gs.e.favouriteLobby(EU, dU).catch((UU => {
                    console.error("Failed to favourite lobby", UU)
                  })), DU([...hU, dU]))
                } catch (UU) {
                  console.error("Failed to like lobby", UU)
                }
              },
              isLoading: null === hU
            })
          })
        }), (0, vU.jsx)(PV, {})]
      })
    }));
    var zV = aU(5385),
      BV = aU(5077);

    function uV(UU) {
      let {
        hudId: pU,
        glyph: aU,
        name: EU,
        noaAction: cU,
        analyticsClick: XU,
        onClick: dU,
        touchPressOn: sU = "pointerup",
        cameraKeeper: hU = !1,
        clickSound: DU,
        children: AU
      } = UU;
      const {
        isTouchScreen: nU
      } = (0, fU.o)(["isTouchScreen"]);
      return (0, vU.jsxs)(cX.V, {
        className: HU()("LeftMenuButton", null !== pU && Tp.p[pU]),
        title: EU,
        analyticsClick: XU,
        showPress: !0,
        touchPressOn: sU,
        cameraKeeper: hU && nU,
        clickSound: DU,
        focusOnClick: !1,
        onClick: dU,
        children: [aU, (0, vU.jsx)("span", {
          className: "VisuallyHidden",
          children: EU
        }), AU && (0, vU.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: AU
        }), null !== cU && !nU && (0, vU.jsx)(cV.e, {
          className: "LeftMenuButtonKey",
          noaAction: cU,
          padHidesKey: !0
        })]
      })
    }
    const YV = (0, XU.memo)((function(UU) {
        let {
          showChat: pU
        } = UU;
        const {
          isTouchScreen: aU
        } = (0, fU.o)(["isTouchScreen"]), EU = (0, Kp.n)(), cU = (0, Jp.e)(), dU = (0, BV.u)(), {
          t: sU
        } = (0, lU.J)(), hU = (0, Ls.u)((0, BE.d)().hudElements, !0).join(), DU = !aU || ((0, Vp.r)(EU) || !(0, Vp.h)(EU)) && !cU, AU = (0, XU.useRef)(!1);
        if ((0, XU.useLayoutEffect)((() => {
            if (aU && "" !== hU) return nU.n.Ov(Tp.u), () => {
              nU.n.Ov(Tp.u)
            }
          }), [aU, hU, DU, pU]), !DU) return null;
        const MU = (0, vU.jsx)(uV, {
          hudId: "settings",
          glyph: (0, vU.jsx)(Lh.c, {
            showFace: !0,
            faceHat: !1,
            loading: !1
          }),
          name: sU("general:menu"),
          noaAction: "OpenSettings",
          cameraKeeper: !0,
          onClick: () => {
            Kp.d.toggleFromKey(Vp.I)
          }
        });
        return (0, vU.jsxs)("div", {
          className: HU()("LeftMenuButtons", {
            WithTitleBar: !aU
          }),
          "data-holds-camera-keeper": aU ? "" : void 0,
          onPointerDownCapture: () => {
            AU.current = (0, Ja.d)()
          },
          children: [aU && MU, !aU && (0, vU.jsxs)("div", {
            className: "LeftMenuTitleBar",
            children: [MU, (0, vU.jsx)(xV, {
              logoFace: !1
            })]
          }), aU && pU && (0, vU.jsx)(uV, {
            hudId: "menuChat",
            glyph: (0, vU.jsx)(SU.d, {
              name: "comment-dots"
            }),
            name: sU("general:chat"),
            noaAction: null,
            onClick: () => {
              AU.current || (0, Ja.q)()
            }
          }), aU && qa.featureFlags.useSocialFeatures && (0, vU.jsx)(uV, {
            hudId: "social",
            glyph: (0, vU.jsx)(SU.d, {
              name: "user-group"
            }),
            name: sU("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              Kp.d.openPage(oU.t.SOCIAL)
            },
            children: (0, vU.jsx)(zV.c, {})
          }), (0, vU.jsx)(uV, {
            hudId: "perspective",
            glyph: (0, vU.jsx)(SU.d, {
              name: "video"
            }),
            name: sU("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            clickSound: "off",
            onClick: UU => {
              (0, HE.f)(dE.p.Pov, UU.nativeEvent)
            }
          }), (0, vU.jsx)(uV, {
            hudId: "emotes",
            glyph: (0, vU.jsx)(SU.d, {
              name: BV.g.icon
            }),
            name: sU("general:emotes"),
            noaAction: BV.g.noaAction,
            onClick: BV.g.open
          }), !aU && dU.map((UU => (0, vU.jsx)(uV, {
            hudId: null,
            glyph: (0, vU.jsx)(SU.d, {
              name: UU.icon
            }),
            name: sU("general:invite"),
            noaAction: UU.noaAction,
            onClick: UU.open
          }, UU.id)))]
        })
      })),
      NV = (0, XU.memo)((function() {
        const UU = (0, WU.c)();
        return (0, vU.jsx)(vU.Fragment, {
          children: UU.map(((UU, pU) => (0, vU.jsx)(qV, {
            className: "HeaderChip",
            text: UU
          }, pU)))
        })
      }));
    var LV = aU(40215);
    const GV = (0, XU.memo)((function(UU) {
      let {
        position: pU
      } = UU;
      return (0, Oa.d)("experimentalNewHud") ? (0, vU.jsx)(SV, {
        position: pU
      }) : null
    }));

    function SV(UU) {
      let {
        position: pU
      } = UU;
      const {
        clientEscMenuOptions: aU,
        sessionReplayRecording: EU,
        isTouchScreen: cU
      } = (0, fU.o)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), XU = (0, WU.h)("hideCoordinates"), {
        t: dU
      } = (0, lU.J)();
      return (0, LV.e)(aU, cU) !== pU ? null : (0, vU.jsxs)("div", {
        className: HU()("HudInfo", {
          TopLeft: "topLeft" === pU,
          TopRight: "topRight" === pU,
          BottomLeft: "bottomLeft" === pU,
          Hotbar: "hotbar" === pU,
          Touch: cU
        }),
        children: [(0, vU.jsx)("div", {
          className: HU()("HudInfoSegment", {
            Hidden: !aU.showFPS
          }),
          children: (0, vU.jsx)(iK, {
            show: aU.showFPS,
            asText: EU,
            outlined: !0
          })
        }), !XU && aU.showCoordinates && (0, vU.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": dU("hudInfo:worldPosition"),
          children: [(0, vU.jsx)(SU.d, {
            name: "globe"
          }), (0, vU.jsx)(QK, {
            outlined: !0
          })]
        }), !XU && aU.showChunkCoordinates && (0, vU.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": dU("hudInfo:chunk"),
          children: [(0, vU.jsx)(SU.d, {
            name: "grid-2"
          }), (0, vU.jsx)(tK, {
            outlined: !0
          })]
        }), (0, vU.jsx)("div", {
          className: "HudInfoChips",
          children: (0, vU.jsx)(NV, {})
        })]
      })
    }
    const iV = (0, XU.memo)((function(UU) {
      let {
        showChat: pU
      } = UU;
      const {
        isTouchScreen: aU
      } = (0, fU.o)(["isTouchScreen"]), EU = (0, XU.useRef)(null), cU = (0, XU.useRef)(null), dU = (0, XU.useRef)(null);
      return (0, XU.useLayoutEffect)((() => {
        const UU = (0, GX.P)(EU.current, document.documentElement, GX.g),
          pU = (0, GX.P)(cU.current, dU.current, "--chat-column-height");
        return () => {
          UU(), pU()
        }
      }), []), (0, vU.jsxs)(vU.Fragment, {
        children: [(0, vU.jsxs)("div", {
          className: GX.m,
          ref: EU,
          "data-holds-camera-keeper": aU ? "" : void 0,
          children: [aU && (0, vU.jsx)(xV, {
            logoFace: !1
          }), (0, vU.jsx)(YV, {
            showChat: pU
          })]
        }), (0, vU.jsx)("div", {
          className: "TopLeftElements",
          ref: cU,
          "data-holds-camera-keeper": "",
          children: (0, vU.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: pU && (0, vU.jsx)(cE, {})
          })
        }), (0, vU.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: dU,
          children: (0, vU.jsx)(GV, {
            position: "topLeft"
          })
        })]
      })
    }));
    var jV = aU(13878),
      eV = aU(43648),
      QV = aU(11045),
      tV = aU(43654),
      JV = aU(40296),
      yV = aU(4816),
      kV = aU(4260),
      oV = aU(4293),
      gV = aU.n(oV);
    const mV = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      wV = "EV_boolean",
      OV = "EV_double",
      Ub = "EV_string",
      pb = "EV_doubleArr",
      ab = "EV_armour",
      Eb = "EV_other",
      cb = "EV_cosmetics",
      Xb = "OEV_boolean",
      db = "OEV_int",
      Hb = "OEV_double",
      sb = "OEV_string",
      hb = "OEV_stringArr",
      Db = "OEV_meshScaling",
      vb = "IV_int",
      Ab = "IV_string",
      nb = "IV_doubleArr",
      Mb = "IV_double",
      Kb = "HV_int",
      Vb = "HV_slots",
      bb = "EnvV_string",
      Cb = "EnvV_double",
      rb = "EnvV_doubleArr",
      Tb = "EnvV_boolean",
      fb = {
        type: Ub,
        name: Ub,
        position: pb,
        rotation: pb,
        scale: OV,
        speed: OV,
        jumping: wV,
        crouching: wV,
        cameraPitch: OV,
        armSwinging: wV,
        heldItemName: Ub,
        heldItemEnchantmentTier: Ub,
        pose: Ub,
        followingEId: Ub,
        ridingVehicleEId: Ub,
        leaderboardTop: Ub,
        meshKind: Ub,
        meshOpts: Ub,
        followingOffset: pb,
        shouldMatchFollowingEntityRotation: wV,
        meshOffset: pb,
        baseRenderHeading: OV,
        armour: ab,
        iA: Eb,
        playerCustomisations: cb,
        variation: Ub,
        metaInfo: Ub,
        soundName: Ub,
        volume: OV,
        refDistance: OV,
        maxHearDist: OV,
        rate: OV,
        aiState: Ub,
        meshAttachments: Ub,
        meshParticleSystems: Ub,
        breaking: Ub
      },
      Wb = {
        opacity: Hb,
        zIndex: db,
        overlayColour: sb,
        canSee: Xb,
        meshScaling: Db,
        nameTagInfo: sb,
        multilineTextBox: sb,
        hasPriorityNametag: Xb,
        ranks: hb,
        nameColour: sb,
        _isAlive: Xb,
        _invisibleEffect: Xb,
        _invincible: Xb,
        killfeedColour: sb,
        hideNameSeed: db,
        _glowingEffect: Xb,
        lockHeadToBody: Xb
      },
      qb = {
        itemName: Ab,
        amount: vb,
        position: nb,
        size: Mb,
        attributes: Ab
      },
      lb = {
        skyBox: bb,
        fogColourOverride: bb,
        fogChunkDistanceOverride: Cb,
        cameraTint: rb,
        fogOnSkybox: Tb,
        fogBlockDistanceOverride: Cb
      },
      Rb = {
        type: "array",
        items: "double"
      },
      Fb = {
        type: "array",
        items: "int"
      },
      Pb = {
        type: "map",
        values: {
          type: "record",
          name: "RecordedArmourPiece",
          fields: [{
            name: "itemName",
            type: "string"
          }, {
            name: "enchantmentTier",
            type: ["null", "string"],
            default: null
          }]
        }
      },
      Ib = {
        type: "map",
        values: Rb
      };

    function Zb(UU, pU) {
      return {
        type: "record",
        name: UU,
        fields: [{
          name: "x",
          type: pU
        }]
      }
    }
    const xb = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Zb(Xb, "boolean"), Zb(db, "int"), Zb(Hb, "double"), Zb(sb, "string"), Zb(hb, {
              type: "array",
              items: "string"
            }), Zb(Db, Ib)]
          }]
        }
      },
      zb = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Zb(wV, "boolean"), Zb(OV, "double"), Zb(Ub, "string"), Zb(pb, Rb), Zb(ab, Pb), Zb(Eb, xb), Zb(cb, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      Bb = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Zb(vb, "int"), Zb(Ab, "string"), Zb(Mb, "double"), Zb(nb, Rb)]
          }]
        }
      },
      ub = {
        type: "map",
        values: ["null", {
          type: "record",
          name: "RecordedHotbarSlot",
          fields: [{
            name: "name",
            type: "string"
          }, {
            name: "amount",
            type: ["null", "int"],
            default: null
          }, {
            name: "attributes",
            type: "string"
          }]
        }]
      },
      Yb = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", Zb(Kb, "int"), Zb(Vb, ub)]
        }]
      },
      Nb = {
        type: "array",
        items: {
          type: "record",
          name: "PlayerHudDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", "int", "double"]
          }]
        }
      },
      Lb = {
        type: "array",
        items: {
          type: "record",
          name: "UiElementsDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", "string"]
          }]
        }
      },
      Gb = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Zb(bb, "string"), Zb(Cb, "double"), Zb(rb, Rb), Zb(Tb, "boolean")]
          }]
        }
      },
      Sb = [{
        name: "jA",
        type: "record",
        fields: [{
          name: "pos",
          type: Fb
        }, {
          name: "fromBlockId",
          type: "int"
        }, {
          name: "toBlockId",
          type: "int"
        }, {
          name: "fromBlockData",
          type: ["null", "string"],
          default: null
        }, {
          name: "toBlockData",
          type: ["null", "string"],
          default: null
        }]
      }, {
        name: "setBlockData",
        type: "record",
        fields: [{
          name: "pos",
          type: Fb
        }, {
          name: "fromBlockData",
          type: ["null", "string"],
          default: null
        }, {
          name: "toBlockData",
          type: ["null", "string"],
          default: null
        }]
      }, {
        name: "chunkAdded",
        type: "record",
        fields: [{
          name: "chunkX",
          type: "int"
        }, {
          name: "chunkY",
          type: "int"
        }, {
          name: "chunkZ",
          type: "int"
        }, {
          name: "rle",
          type: "bytes"
        }, {
          name: "sharedBlockData",
          type: "string"
        }]
      }, {
        name: "chunkRemoved",
        type: "record",
        fields: [{
          name: "chunkX",
          type: "int"
        }, {
          name: "chunkY",
          type: "int"
        }, {
          name: "chunkZ",
          type: "int"
        }, {
          name: "rle",
          type: "bytes"
        }, {
          name: "sharedBlockData",
          type: "string"
        }]
      }],
      ib = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "Hp",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "Dp",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "vp",
              type: ["null", "string", Rb],
              default: null
            }, {
              name: "Ap",
              type: ["null", "double"],
              default: null
            }, {
              name: "np",
              type: ["null", "double"],
              default: null
            }]
          }],
          default: null
        }]
      }, {
        name: "animateEntity",
        type: "record",
        fields: [{
          name: "Uc",
          type: "string"
        }, {
          name: "Ec",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "Xc",
          type: "double"
        }, {
          name: "dc",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "dE",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: Rb
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "za",
          type: "string"
        }, {
          name: "hU",
          type: ["null", "double"],
          default: null
        }, {
          name: "DU",
          type: ["null", "double"],
          default: null
        }]
      }, {
        name: "particleEffectPlayed",
        type: "record",
        fields: [{
          name: "opts",
          type: "string"
        }]
      }, {
        name: "flyingMiddleText",
        type: "record",
        fields: [{
          name: "content",
          type: "string"
        }, {
          name: "Xp",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "dp",
          type: "int"
        }]
      }, {
        name: "playerKilled",
        type: "record",
        fields: [{
          name: "deadEId",
          type: "string"
        }, {
          name: "killerEId",
          type: "string"
        }, {
          name: "withItem",
          type: "string"
        }, {
          name: "killstreak",
          type: "int"
        }]
      }, {
        name: "customKillfeed",
        type: "record",
        fields: [{
          name: "killer",
          type: {
            type: "record",
            name: "RecordedKillfeedParty",
            fields: [{
              name: "eId",
              type: ["null", "string"],
              default: null
            }, {
              name: "name",
              type: ["null", "string"],
              default: null
            }, {
              name: "colour",
              type: ["null", "string"],
              default: null
            }]
          }
        }, {
          name: "victim",
          type: "RecordedKillfeedParty"
        }, {
          name: "withItem",
          type: "string"
        }]
      }],
      jb = [{
        name: "position",
        type: Rb
      }, {
        name: "direction",
        type: Rb
      }, {
        name: "firstPerson",
        type: "boolean"
      }, {
        name: "aiming",
        type: "boolean"
      }, {
        name: "reloading",
        type: "boolean"
      }, {
        name: "charging",
        type: "boolean"
      }];

    function eb() {
      const UU = [{
        name: "entities",
        type: {
          type: "map",
          values: zb
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: Bb
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: jb
        }
      }, {
        name: "hotbar",
        type: ["null", {
          type: "record",
          name: "HotbarFieldDelta",
          fields: [{
            name: "fullSlotsArray",
            type: "boolean"
          }, {
            name: "entries",
            type: {
              type: "array",
              items: Yb
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", Nb],
        default: null
      }];
      return UU.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "za",
              type: "string"
            }, {
              name: "name",
              type: "string"
            }, {
              name: "icon",
              type: "string"
            }, {
              name: "level",
              type: "float"
            }, {
              name: "displayName",
              type: ["null", "string"],
              default: null
            }, {
              name: "endTick",
              type: ["null", "int"],
              default: null
            }, {
              name: "showInNametag",
              type: "boolean"
            }]
          }
        }],
        default: null
      }), UU.push({
        name: "uiElements",
        type: Lb
      }, {
        name: "environment",
        type: Gb
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: Sb
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: ib
        }
      }), UU
    }
    const Qb = {
      name: "editState",
      type: {
        type: "record",
        name: "ReplayEditState",
        fields: [{
          name: "cameraKeyframes",
          type: {
            type: "array",
            items: {
              type: "record",
              name: "ReplayCameraKeyframe",
              fields: [{
                name: "rA",
                type: "int"
              }, {
                name: "position",
                type: Rb
              }, {
                name: "direction",
                type: Rb
              }, {
                name: "easing",
                type: Rb
              }]
            }
          }
        }, {
          name: "playbackMark",
          type: ["null", {
            type: "record",
            name: "ReplayPlaybackMark",
            fields: [{
              name: "inTick",
              type: "int"
            }, {
              name: "outTick",
              type: "int"
            }]
          }],
          default: null
        }]
      }
    };
    let tb;

    function Jb(UU) {
      if (9 === UU) return tb ??= (pU = [{
        name: "meta",
        type: {
          type: "record",
          name: "RecordingMeta",
          fields: [{
            name: "formatVersion",
            type: "int"
          }, {
            name: "recordedAt",
            type: "string"
          }, {
            name: "eA",
            type: "int"
          }, {
            name: "keyframeIntervalTicks",
            type: "int"
          }, {
            name: "gameNameWithVariation",
            type: "string"
          }, {
            name: "lobbyName",
            type: "string"
          }, {
            name: "gameName",
            type: "string"
          }, {
            name: "variation",
            type: ["null", "string"],
            default: null
          }, {
            name: "lobbyType",
            type: "int"
          }, {
            name: "localPlayerEntityId",
            type: "string"
          }, {
            name: "serverPlayerEntityId",
            type: "string"
          }]
        }
      }, {
        name: "initialChunks",
        type: {
          type: "array",
          items: {
            type: "record",
            name: "InitialChunk",
            fields: [{
              name: "chunkPos",
              type: Fb
            }, {
              name: "rle",
              type: "bytes"
            }, {
              name: "sharedBlockData",
              type: "string"
            }]
          }
        }
      }, {
        name: "ticks",
        type: {
          type: "array",
          items: {
            type: "record",
            name: "RecordingTick",
            fields: eb()
          }
        }
      }, Qb], gV().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: pU
      }, {
        dA: Object.create(null)
      })), tb;
      var pU
    }
    var yb = aU(43656);
    let kb, ob, gb, mb;
    const wb = 12;
    var Ob, UC;
    const pC = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, !1, 3, null, 16, 2, !0, 99, 4, 100, 101, 15, 96, 10, 5, 11, 9];

    function aC(UU) {
      return typeof Wr !== pC[5] && Wr ? (new Wr).decode(new qr(UU)) : typeof lr !== pC[5] && lr ? lr.from(UU).toString("utf-8") : Pr(UU)
    }

    function EC() {}

    function cC() {
      cC = function() {}
    }
    var XC, dC;
    cC(Ob = {}, UC = ["BnA3+8s&j6moogkh5iq3&53$;WBXtAVZk^8re<IvCAow0L", "AW%cX^v3<:EHFLtC}N:0mX@@X3quy6z96N=c11VbRhXVF64(", ']mK0IM(g?8a<gOqgQ["Oy[#v!aNN2S_&>T,*`"Rn(y8/%ixm9`K(m%aama`', '&GH"oRlacx5e;d4v1XG`)25&r', ']p"(L8B.wcLaOaVg`yL', "fRe0dz#R;WGm(Ohtm}?_1*;8=W&[P4yG%+Pb)", "aytH)qfg?q[:gG]E=::(g%NbGmj.?+!e", "|p9*qo.uJ6A+V*:", "k^i`1RT`lm7`k[VZh&Ux<tJ44c", "SLY0NReg/8$UxYlvOGSJV5e8x:g*lGVZRh3InIA/8az2P", "Zl(cQlg9lm", 'zNcIdBL}HVyD1C%G^q7ba1]X4ISv,G@CQp0Ik<p1g|>",,lz+@wecsy4?#0', "D}brQl07kywi}:8)ZRqJh", "<I~e.0F", "O[UHs2w7Fcwg36mna@_*8AiE<;)0:<beU6Xu+*G/hcJ(5{.G=;CIoRF", 'X&:(m%|E[8VTudP7":4eW0,uY', "lIP`0?17m$Z2F66", "M+I20MsCB6&:ml$Z!n4RD{c8rI?q^L2,jc0T?A(B+$=e*lMKYyX0g.8EL", "{i@8:|FCqmOXd<+z!N9*^*iefV{{/qP4$@6H3HQ|/6GNE*XhLr!ry", "dIk*Y{I2umNcP", "q&02G%@?<3Seq5RGkNoH.OCs{|a.P", '4I0cDlYu*W+v,jwzwI]"<t4y2I.V#{m&dLpx~.99%3|TrLDnMWBNq?vR,qYoF', "hyI)dIRv3hQ3q+5nDzp0>k^vTm", '=mVNmq&A?v#/3*#zB&9")', ">8[cKHfBRWD*<i|)%Vax4&nyDU)", "X7X0/{m?CasRHrUg6v`J^?*R.h:a[L", 'J?8)1[4CaX:mJLK&EhfJ+ORy<;5"d<,72c}22}+bw$y04BtiM`KcTX_EK921P', '9&z(kl9P[|Kh5{giu_3,L0*vk|&gDLdz.;6kRdbj[cl"&,]K_zN(7O[sKAG', "FrIr;OJ4IAKmrtHG0|P", "!Wn`bBXN0m1)]ibgdWgx51ggHh:oeYx(o+*`$4:Agc4HF", "TXK2VA2A_#Brl+yt/+VTid42YAW/x{Jb1h7rb<V?8Aen+ac9", 'SW@(52"uuA%P9jAg]XL*HSxA3x', 'I::Hr4bv>:bHQ/,e[Wx,A"Uu*h>^q:F7xf2eX*Vvz$d[|^Ge', 'mG0c8Mc._cf#>C`E4lpu8`~jPvQ+"[Sn!pe0$?ciN', "nzw8js%2[6K[=gI):}NchSnvTm~", "%n!r)qC4J^c<P", 'Py53!2l|GhKLdiY96y|`<*"Pim0uCSGe', "3_kbc{2j*a3Ni*BGZlDc", 'KWR"w?:C.3m*fLD,w`[`)%6BX6Q"yDe4$(WI5%Xy#ymz9G|gknr"X^SQN', "W@;JoSK3>WKHW1am!++2;O?j}v.vZa)g];JI}o~v_|bCT4/&F_}Hsk~j", "m7:(=|F", 'S)`3DH~j3hGXqA=n}:DcDH442|t[d_e4(RVNu0"P', "_Ihba|,gH8x*W{1i", 'fXj.0+euZqe2f:ig462"Lom2EW~/jz<7~lh.A?8g_|OTH,ot^W7TG&@y6U', "pWs(>d52&W53?agv", "~|:uLX,EJvm,RiV)])JIv4I&zaZ1U<<hqIr(GThe(y~1zr^bQ:3%a", "s++_5S,gz$ITddQ,im!TD4}gd9", 'zRQO"{{uOch[8*b4al/_2}f|n6]Gx{Jv.F', 'v`&IP{pBf:/{OaTGueSespU{.WXqz[8g}:nJB"v2Y', "A&9eC&f1w|ZUyL", "<Lj.*[7u%;", ";7B_yOaEwIg17l7eEms)kli88aSeo+F7YfiIMp]2u", 'beYOJI]CEmGA(j&dZe|N*nbb)U,aTC",iJQG<n%2n9', 'O`qxf/"EyUVuRi^ecyx.h|&y5|@g_[Ni)&PN', ']3e0ysUEByfh;5~dfz<0xOnvh^$UcM?&jJ9"n%$vh|Qy{C",9I=_1{|P', 'Ffj.c1|g/}Ux"^qZh}yur0cu^We*>CM,6&cbSpOAxX;L_Da', "RXCkH4NA(#c@/[td7RFbkTmsvyxbjY:", "#`|3n2]@=m&HqSU,Yej", "P}h`e&*?~hR;Sju", "?X&,j[0B2$VT;lU,a_Z,Ns+2LyK[~qr(hIMGNsy?Ia4L3,/,_|eu{{mCLy", "*@1uyd/nK$No6SW4b?M($Mg}9|]{!j+i{itHVtBP", "LG/coRpu(UWq9dXb*F", "i7HYU&R&[8?TWCDn}cKHmHZAhy}}R19,", "8c+0bQs@3ma<~,L48po_#[n4?}60;j", "Qp3IT{Z?#IQ4/SF7[`3.5{22yXEu>rLb;lu%T4.eWyF%*^2ndLj", '"7SeI+bvN', "`N[Ia{qeWv", 'tN."zz#C~U$#[L3zlXC`q8)3f;F.kapG"@KkA?>gY9EuT*]KIWJbD', "{p*InQf.Fy>3=g+dR`v,K&T`pXZqq5G)4GUR,", "P_F.Z/hBEWJ[[L", "U}d(.Oby=W91B6HtU|0T]%Rb<XhL~lEi|:*_3RF", "geCTp5+b3AJ(WCxG#7^8!d$skcthT4P4G@D.q?{P", "G&q3B+qE#9m*DBci5mreb2u.c0ND8^$4K^(rLRd4s93.EDebvP", "kI#JR{IA(6{^$SsnJ&1G@0K2HWg#|[s&D|&_A*@?>mm0c*JC[F", 'Y^r(6SZvf3}2rtDmu@7IVoQemcH"`6g4?(IrN[fajyRP:<c', "0@lNSOE9<;fLL+F7DlM8DH1a[6VqQ^JC)@l2g.mCL", "0&trng=CEhHgG_bbVprR<*r$Fy", "stG,ggJv[y/wFLxmrrNH{S_P1$boF", "dLiIMl*?GWp:VL", ",lT`V^{`8$]Rs{dd6|)(t.4y~hU5(5!KRV7I<^Ry|:4", "tBY~W,e{", "]Buy]K(#", "e;i~RA}#", "vUnE~", "TD}2dc5C", ">DmtgNVf", "336pL", "=Q4[sJ]R", "nSgw#E:o", "jD[.FYTT", "`EL=$L+P", "m5v/t[D35?fk^,uuS*i@vvpJDCU!Lws", "r0SwtFh@@8%", "2Y?{:I_@", "u<(vAvD@", "2Y@vaWH@", "agiZy4IP", "04]wW%1P", "lZ2U?", "~h)G", "ch]wX={P", "dZ0A", '3hv^"SxP', "DdBnV83b", "sx}n", "M1E4Xv+b", "ZP{5", "2xGM9fPe"]), cC(fr = function() {
      var UU, pU, aU, EU = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      cC(UU = void 0, pU = []);
      try {
        cC(UU = Object, pU[pC[11]]("".__proto__.constructor.name))
      } catch (qr) {}
      UU: for (aU = pC[0]; aU < EU[pC[4]]; aU++) try {
        var cU;
        for (UU = EU[aU](), cU = pC[0]; cU < pU[pC[4]]; cU++)
          if (typeof UU[pU[cU]] === pC[5]) continue UU;
        return UU
      } catch (qr) {}
      return UU || this
    }() || {}, Wr = fr.TextDecoder, qr = fr.Uint8Array, lr = fr.UA, Rr = fr.String || String, Fr = fr.Array || Array, Pr = function() {
      var UU, pU, aU = new Fr(128);
      return cC(UU = Rr[pC[8]] || Rr.fromCharCode, pU = []),
        function(EU) {
          var cU, XU, dU, HU;
          for (cC(XU = void 0, dU = EU[pC[4]], pU[pC[4]] = pC[0]), HU = pC[0]; HU < dU;) cC(XU = EU[HU++], XU <= 127 ? cU = XU : XU <= 223 ? cU = (31 & XU) << pC[7] | EU[HU++] & pC[6] : XU <= 239 ? cU = (XU & pC[27]) << pC[10] | (EU[HU++] & pC[6]) << pC[7] | EU[HU++] & pC[6] : Rr[pC[8]] ? cU = (XU & pC[9]) << 18 | (EU[HU++] & pC[6]) << pC[10] | (EU[HU++] & pC[6]) << pC[7] | EU[HU++] & pC[6] : (cU = pC[6], HU += pC[18]), pU[pC[11]](aU[cU] || (aU[cU] = UU(cU))));
          return pU.join("")
        }
    }()), (() => {
      function UU(UU) {
        var pU, aU, EU, cU, XU, dU, HU;
        for (cC(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = pC[0], XU = pC[0], dU = -pC[1]), HU = pC[0]; HU < aU; HU++) {
          var sU = 'X{#/RsCdS^5[W49U0m(hzMtpQP~|8bJvynLu1V,$)j:_*=xw`37.>;2"6]+%}!&@?<ZYBAEHkeODFKgrGqaiNlcIofT'.indexOf(pU[HU]);
          if (sU !== -pC[1])
            if (dU < pC[0]) dU = sU;
            else {
              cC(dU += sU * pC[12], cU |= dU << XU, XU += (dU & pC[13]) > pC[14] ? pC[15] : pC[16]);
              do {
                cC(EU.push(cU & pC[3]), cU >>= pC[2], XU -= pC[2])
              } while (XU > pC[9]);
              dU = -pC[1]
            }
        }
        return dU > -pC[1] && EU.push((cU | dU << XU) & pC[3]), aC(EU)
      }

      function pU(pU) {
        return typeof Ob[pU] === pC[5] ? Ob[pU] = UU(UC[pU]) : Ob[pU]
      }
      pU(80) + "H" in EC && function() {
        var UU, pU = function(pU, aU, EU) {
          var cU = {};
          return EU.length !== pU.length + aU.length ? pC[17] : UU(pU, aU, EU, pC[0], pC[0], pC[0], cU)
        };
        cC(UU = function(pU, aU, EU, cU, XU, dU, HU) {
          var sU = pC[17];
          return dU >= EU.length ? pC[22] : void 0 !== HU["" + cU + XU + dU] ? HU["" + cU + XU + dU] : (EU[dU] === pU[cU] && EU[dU] === aU[XU] ? sU = UU(pU, aU, EU, cU + pC[1], XU, dU + pC[1], HU) || UU(pU, aU, EU, cU, XU + pC[1], dU + pC[1], HU) : EU[dU] === pU[cU] ? sU = UU(pU, aU, EU, cU + pC[1], XU, dU + pC[1], HU) : EU[dU] === aU[XU] && (sU = UU(pU, aU, EU, cU, XU + pC[1], dU + pC[1], HU)), HU["" + cU + XU + dU] = sU, sU)
        }, console.log(pU))
      }();
      const aU = pC[20],
        EU = pU(81) + pU(82) + pU(83),
        cU = [pC[0], pC[1], pC[21], pC[18]].map((UU => {
          let pU = pC[0];
          for (let aU = pC[18]; aU >= pC[0]; aU--) {
            function cU(UU) {
              var pU, aU, EU, cU, XU, dU, HU;
              for (cC(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = pC[0], XU = pC[0], dU = -pC[1]), HU = pC[0]; HU < aU; HU++) {
                var sU = '{CfOJp|R4/iH[.e3=:@],TrDSQ2h+Lo10GzI^7!gV`*_Ud"N)Pk(mt>ncFyxZ~9&w;X%65WslK$B}AaYEj#<vubq?8M'.indexOf(pU[HU]);
                if (sU !== -pC[1])
                  if (dU < pC[0]) dU = sU;
                  else {
                    cC(dU += sU * pC[12], cU |= dU << XU, XU += (dU & pC[13]) > pC[14] ? pC[15] : pC[16]);
                    do {
                      cC(EU.push(cU & pC[3]), cU >>= pC[2], XU -= pC[2])
                    } while (XU > pC[9]);
                    dU = -pC[1]
                  }
              }
              return dU > -pC[1] && EU.push((cU | dU << XU) & pC[3]), aC(EU)
            }

            function XU(UU) {
              return typeof Ob[UU] === pC[5] ? Ob[UU] = cU(UC[UU]) : Ob[UU]
            }

            function dU() {
              var UU = function(UU) {
                cC(this.capacity = UU, this.length = pC[0], this.map = {}, this.head = pC[19], this.tail = pC[19])
              };
              cC(UU.prototype.get = function(UU) {
                var pU = this.map[UU];
                return pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -pC[1]
              }, UU.prototype.put = function(UU, pU) {
                this.map[UU] ? (this.remove(this.map[UU]), this.insert(UU, pU)) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU, pU)) : (this.insert(UU, pU), this.length++)
              }, UU.prototype.remove = function(UU) {
                var pU, aU = UU.prev;
                (pU = UU.next) && (pU.prev = aU), aU && (aU.next = pU), this.head === UU && (this.head = pU), this.tail === UU && (this.tail = aU), delete this.map[UU.key]
              }, UU.prototype.insert = function(UU, pU) {
                var aU = new List(UU, pU);
                cC(this.tail ? (this.tail.next = aU, aU.prev = this.tail, this.tail = aU) : (this.tail = aU, this.head = aU), this.map[UU] = aU)
              }, console.log(UU))
            }
            XU(84) in EC && dU(), pU = pU << pC[2] | EU[XU(85) + XU(86)](UU * pC[24] + aU)
          }
          return pU >>> pC[0]
        })),
        XU = (UU, pU) => UU << pU | UU >>> 32 - pU,
        dU = (UU, pU, aU, EU, cU) => {
          function dU(UU) {
            var pU, aU, EU, cU, XU, dU, HU;
            for (cC(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = pC[0], XU = pC[0], dU = -pC[1]), HU = pC[0]; HU < aU; HU++) {
              var sU = 'cRtUGfQ6|rzdb]~*>4OyV/q%^T?[AHajslBk}=n+8L1"P@2`S09&e.;7KiXN,x(Mwpv3:gmhCF!)o#I{J_$Wu5YDEZ<'.indexOf(pU[HU]);
              if (sU !== -pC[1])
                if (dU < pC[0]) dU = sU;
                else {
                  cC(dU += sU * pC[12], cU |= dU << XU, XU += (dU & pC[13]) > pC[14] ? pC[15] : pC[16]);
                  do {
                    cC(EU.push(cU & pC[3]), cU >>= pC[2], XU -= pC[2])
                  } while (XU > pC[9]);
                  dU = -pC[1]
                }
            }
            return dU > -pC[1] && EU.push((cU | dU << XU) & pC[3]), aC(EU)
          }(function(UU) {
            return typeof Ob[UU] === pC[5] ? Ob[UU] = dU(UC[UU]) : Ob[UU]
          })(87) in EC && function() {
            function UU(UU) {
              var pU, aU, EU, cU, XU, dU, HU, sU = 'GToJPMV=&DAdNhgbsB:OQ@c{mrZp}<q#.z~x(6lSHv/0kLjC_wI!fU$F5RW1`]78%ui[y+YE^43K*X>?,ne2a9|")t;';
              for (cC(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = pC[0], XU = pC[0], dU = -pC[1]), HU = pC[0]; HU < aU; HU++) {
                var hU = sU.indexOf(pU[HU]);
                if (hU !== -pC[1])
                  if (dU < pC[0]) dU = hU;
                  else {
                    cC(dU += hU * pC[12], cU |= dU << XU, XU += (dU & pC[13]) > pC[14] ? pC[15] : pC[16]);
                    do {
                      cC(EU.push(cU & pC[3]), cU >>= pC[2], XU -= pC[2])
                    } while (XU > pC[9]);
                    dU = -pC[1]
                  }
              }
              return dU > -pC[1] && EU.push((cU | dU << XU) & pC[3]), aC(EU)
            }

            function pU(pU) {
              return typeof Ob[pU] === pC[5] ? Ob[pU] = UU(UC[pU]) : Ob[pU]
            }
            const aU = require("path"),
              {
                version: EU
              } = require("../../package"),
              {
                version: cU
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: XU
              } = require("@redacted/components/package"),
              {
                sdkVersion: dU
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), aU.resolve(__dirname, pU(pC[14]) + pU(89) + "js")
          }(), cC(UU[pU] += UU[aU], UU[cU] = XU(UU[cU] ^ UU[pU], pC[20]), UU[EU] += UU[cU], UU[aU] = XU(UU[aU] ^ UU[EU], pC[10]), UU[pU] += UU[aU], UU[cU] = XU(UU[cU] ^ UU[pU], pC[2]), UU[EU] += UU[cU], UU[aU] = XU(UU[aU] ^ UU[EU], pC[9]))
        };
      mb = (UU, pU, EU, XU) => {
        function HU(UU) {
          var pU, aU, EU, cU, XU, dU, HU;
          for (cC(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = pC[0], XU = pC[0], dU = -pC[1]), HU = pC[0]; HU < aU; HU++) {
            var sU = 'kiPeAmrXUqGjnQahJBc8v)13:ux5y?~.w9}[*0{;TtHRpsI(Cb7$l@Z%+|MEg</>#Od],6!4YD=LW^"KFS&2oNVz`f_'.indexOf(pU[HU]);
            if (sU !== -pC[1])
              if (dU < pC[0]) dU = sU;
              else {
                cC(dU += sU * pC[12], cU |= dU << XU, XU += (dU & pC[13]) > pC[14] ? pC[15] : pC[16]);
                do {
                  cC(EU.push(cU & pC[3]), cU >>= pC[2], XU -= pC[2])
                } while (XU > pC[9]);
                dU = -pC[1]
              }
          }
          return dU > -pC[1] && EU.push((cU | dU << XU) & pC[3]), aC(EU)
        }

        function sU(UU) {
          return typeof Ob[UU] === pC[5] ? Ob[UU] = HU(UC[UU]) : Ob[UU]
        }
        sU(90) in EC && (module.exports = async (UU = () => {
          function UU(UU) {
            var pU, aU, EU, cU, XU, dU, HU, sU = '<b7;,mr3P@F1s)%.i?{UoV(xQzH&86St`}NX"^Tu#_L5K$n/Zw9!kaRjd*AIWyfB=C]+e20[OYcD>lvEGqphg:J~4|M';
            for (cC(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = pC[0], XU = pC[0], dU = -pC[1]), HU = pC[0]; HU < aU; HU++) {
              var hU = sU.indexOf(pU[HU]);
              if (hU !== -pC[1])
                if (dU < pC[0]) dU = hU;
                else {
                  cC(dU += hU * pC[12], cU |= dU << XU, XU += (dU & pC[13]) > pC[14] ? pC[15] : pC[16]);
                  do {
                    cC(EU.push(cU & pC[3]), cU >>= pC[2], XU -= pC[2])
                  } while (XU > pC[9]);
                  dU = -pC[1]
                }
            }
            return dU > -pC[1] && EU.push((cU | dU << XU) & pC[3]), aC(EU)
          }

          function pU(pU) {
            return typeof Ob[pU] === pC[5] ? Ob[pU] = UU(UC[pU]) : Ob[pU]
          }
          throw new Error(pU(pC[12]))
        }) => {
          const pU = new Set(process.argv.slice(pC[21]));
          if (!pU.has(sU(92))) {
            if (pU.size !== pC[1]) return pC[17];
            if (!pU.has("-v")) return pC[17]
          }
          return await (async (pU, aU) => {
            function EU(UU) {
              var pU, aU, EU, cU, XU, dU, HU, sU = 'V&@<(Ezyh.{?HMfP5t+[DmY6e|O>j}98xwQB%C_7dTpJK4RlF:"Z/*!i)=UbAon$k3r0IW`1#LgsXv2,NS^ua;~Gq]c';
              for (cC(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = pC[0], XU = pC[0], dU = -pC[1]), HU = pC[0]; HU < aU; HU++) {
                var hU = sU.indexOf(pU[HU]);
                if (hU !== -pC[1])
                  if (dU < pC[0]) dU = hU;
                  else {
                    cC(dU += hU * pC[12], cU |= dU << XU, XU += (dU & pC[13]) > pC[14] ? pC[15] : pC[16]);
                    do {
                      cC(EU.push(cU & pC[3]), cU >>= pC[2], XU -= pC[2])
                    } while (XU > pC[9]);
                    dU = -pC[1]
                  }
              }
              return dU > -pC[1] && EU.push((cU | dU << XU) & pC[3]), aC(EU)
            }

            function cU(UU) {
              return typeof Ob[UU] === pC[5] ? Ob[UU] = EU(UC[UU]) : Ob[UU]
            }
            return aU === await UU() ? cU(95) + "l)" : ""
          })(), pC[22]
        });
        const hU = new DataView(pU[sU(pC[28])], pU[sU(97) + sU(98)], wb),
          DU = new Uint32Array(aU);
        cC(DU[sU(pC[23])](cU), DU[sU(pC[23])](UU, pC[24]), DU[pC[15]] = hU[sU(pC[25]) + sU(pC[26])](pC[0], pC[22]), DU[pC[16]] = hU[sU(pC[25]) + sU(pC[26])](pC[24], pC[22]), DU[pC[27]] = hU[sU(pC[25]) + sU(pC[26])](pC[2], pC[22]));
        const vU = new Uint32Array(aU),
          AU = new Uint8Array(vU[sU(pC[28])]);
        for (let nU = pC[0], MU = EU; nU < XU[sU(102)]; nU += aU * pC[24], MU++) {
          function KU(UU) {
            var pU, aU, EU, cU, XU, dU, HU;
            for (cC(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = pC[0], XU = pC[0], dU = -pC[1]), HU = pC[0]; HU < aU; HU++) {
              var sU = '~beipV1,z5nD"|]x[wj.G}&2=JPqymsg:OL0AB!%@HT;$W_Z*Qo4FYS8`/klvuI^{K(3a6hdXE?>CM9#cfRU7<rt)+N'.indexOf(pU[HU]);
              if (sU !== -pC[1])
                if (dU < pC[0]) dU = sU;
                else {
                  cC(dU += sU * pC[12], cU |= dU << XU, XU += (dU & pC[13]) > pC[14] ? pC[15] : pC[16]);
                  do {
                    cC(EU.push(cU & pC[3]), cU >>= pC[2], XU -= pC[2])
                  } while (XU > pC[9]);
                  dU = -pC[1]
                }
            }
            return dU > -pC[1] && EU.push((cU | dU << XU) & pC[3]), aC(EU)
          }

          function VU(UU) {
            return typeof Ob[UU] === pC[5] ? Ob[UU] = KU(UC[UU]) : Ob[UU]
          }

          function bU() {
            var UU;
            cC(UU = function(pU, aU, EU, cU, XU, dU) {
              var HU, sU = pC[19];
              if (!(dU < pC[0])) {
                if (dU === pC[0]) return pU.push(aU);
                for (HU = EU; HU < cU && !(XU[HU] > dU); HU++) HU > EU && XU[HU] === XU[HU - pC[1]] || cC(sU = Array.from(aU), sU.push(XU[HU]), UU(pU, sU, HU + pC[1], cU, XU, dU - XU[HU]))
              }
            }, console.log((function(pU, aU) {
              var EU, cU = [];
              return cC(EU = pU.length, pU.sort(((UU, pU) => UU - pU)), UU(cU, [], pC[0], EU, pU, aU)), cU
            })))
          }
          VU(103) + "0" in EC && bU(), cC(DU[pC[10]] = MU, vU[VU(104)](DU));
          for (let rU = pC[0]; rU < pC[29]; rU++) cC(dU(vU, pC[0], pC[24], pC[2], pC[10]), dU(vU, pC[1], pC[30], pC[32], pC[15]), dU(vU, pC[21], pC[7], pC[29], pC[16]), dU(vU, pC[18], pC[9], pC[31], pC[27]), dU(vU, pC[0], pC[30], pC[29], pC[27]), dU(vU, pC[1], pC[7], pC[31], pC[10]), dU(vU, pC[21], pC[9], pC[2], pC[15]), dU(vU, pC[18], pC[24], pC[32], pC[16]));
          for (let TU = pC[0]; TU < aU; TU++) {
            function fU() {
              console.log((function(UU) {
                var pU, aU, EU, cU, XU, dU, HU = pC[0];
                for (cC(pU = {}, aU = pC[0], EU = pC[0], cU = pC[0], XU = UU.length), dU = pC[0]; dU < XU; dU++) {
                  var sU;
                  for (cC(pU = {}, aU = pC[0], EU = pC[1]), sU = dU + pC[1]; sU < XU; sU++) UU[dU].x !== UU[sU].x || UU[dU].y !== UU[sU].y ? (pU[cU = UU[dU].y === UU[sU].y ? Number.MAX_SAFE_INTEGER : (UU[dU].x - UU[sU].x) / (UU[dU].y - UU[sU].y)] || (pU[cU] = pC[0]), cC(pU[cU]++, aU = Math.max(aU, pU[cU]))) : EU++;
                  cC(aU += EU, HU = Math.max(HU, aU))
                }
                return HU
              }))
            }
            VU(105) + "n" in EC && fU(), vU[TU] += DU[TU]
          }
          const CU = Math[VU(106)](aU * pC[24], XU[VU(107)] - nU);
          for (let WU = pC[0]; WU < CU; WU++) XU[nU + WU] ^= AU[WU]
        }
      }
    })();
    const HC = [1, 2, 0, 8, 3, 9, 7, "e", 70, 12, 255, "length", 76, 164, "b", 4, "undefined", void 0, "c", 233, 63, 6, "fromCodePoint", "push", 236, "a", 137, "h", "f", 184, 165, 126, "j", 247, 32, "g", 91, 228, 8191, 88, 13, 14, 127, 128, 33554432, 67108864, 248, 86, 168, 55, 5, 48, 114, "i", 205, 56, 90, 81, 78, 219, "=", 134, ";", "d", 231, " ", 113, 209, 87, 145, 226, 45, 40, 133, 162, 146, 16, 177, "I", 512, 147, 71, 176, 153, 75, 15, 225, 207, 51, 210, 1023, 31, 18, 24, 10, 19, 64, 65535, 232, 216, 241, 185, 42, !1, 214, 163, !0, 142, 169, 229, 154, 29, 206, 179, 909522486, 1549556828, 256, 108, 189, 193, 124, 156, 144, 95, "/", 187, 181, 55296, 56319, 56320, 57343, 65536, 2047, 192, 224, 2097151, 240, 202, 191, 22, 11, 25, 17, 28, 34, 39, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225];

    function sC(...UU) {
      for (nC(UU[HC[11]] = HC[0], UU[HC[0]] = 'zbmB|l`dJ+Xv/fG1s[c,3}^u(i;PIap=!#*w~@h>7QYe6{NC9_&TUH?xr8$:oMgKk04Z2OAtRjLF5S."%yEW<V]nqD)', UU[HC[1]] = "" + (UU[HC[2]] || ""), UU[HC[4]] = UU[HC[1]].length, UU[HC[9]] = [], UU[HC[7]] = HC[2], UU[-HC[8]] = HC[2], UU[HC[6]] = -HC[0]), UU[HC[3]] = HC[2]; UU[HC[3]] < UU[HC[4]]; UU[HC[3]]++)
        if (UU[HC[5]] = UU[HC[0]].indexOf(UU[HC[1]][UU[HC[3]]]), UU[HC[5]] !== -HC[0])
          if (UU[HC[6]] < HC[2]) UU[HC[6]] = UU[HC[5]];
          else {
            nC(UU[HC[6]] += UU[HC[5]] * HC[36], UU[HC[7]] |= UU[HC[6]] << UU[-HC[8]], UU[-HC[8]] += (UU[HC[6]] & HC[38]) > HC[39] ? HC[40] : HC[41]);
            do {
              nC(UU[HC[9]].push(UU[HC[7]] & HC[10]), UU[HC[7]] >>= HC[3], UU[-HC[8]] -= HC[3])
            } while (UU[-HC[8]] > HC[6]);
            UU[HC[6]] = -HC[0]
          } return UU[HC[6]] > -HC[0] && UU[HC[9]].push((UU[HC[7]] | UU[HC[6]] << UU[-HC[8]]) & HC[10]), DC(UU[HC[9]])
    }

    function hC(...UU) {
      return UU[HC[11]] = HC[0], typeof XC[UU[HC[2]]] === HC[16] ? XC[UU[HC[2]]] = sC(dC[UU[HC[2]]]) : XC[UU[HC[2]]]
    }

    function DC(...UU) {
      return UU[HC[11]] = HC[0], typeof Wr !== HC[16] && Wr ? (new Wr).decode(new qr(UU[HC[2]])) : typeof lr !== HC[16] && lr ? lr.from(UU[HC[2]]).toString("utf-8") : Pr(UU[HC[2]])
    }

    function vC(...UU) {
      if (UU[HC[11]] = HC[4], UU[HC[2]] === hC(117) + HC[78]) return UU[HC[0]] + UU[HC[1]]
    }

    function AC() {}

    function nC() {
      nC = function() {}
    }
    nC(XC = {}, dC = ['!/CU#_OT!1JPAO*(G8U=C_"b&1jNXM9>(+.Itodfr3+2~B', '1;XFajZQk+|m;_]sLYg5GLE$gJ>"S|;wk+Q`qU,aFvz?hMOi&+TS~2z', "i?2tv&@f<,K:c@+i?*FSQj1fP[C:A_uQ>t;T,", "N2QF~F/czKJ3bo0@itq?(.Y(Dg*5>m", "ouJp5~]N@,", '2`y`=?u,=o!"o|qYa?A_.&4/<+(xml7;;!(_rKjbfG6|b', 'j0"5uCJ(*1m.SO#[#?NI,', 'I72&5LHde0Xf=GqIx*YTz"671oa"*iTP<TMd.L`Jj[sT5t+', '*L}dJoxV]$:SH9/3q3T!"&>,#o4jG&:[2z', "h8:JE.db", "G/k`IW^NjghGD%2c|atjW:ZTl$vTb", 'F=l=MSYk4/f"*i}I.A*Fz9Uc&+k_.yu*`|@XR&KCs/i', "FYUX8oGN:vU}b", "o=q_2L?c=12!xh/,tGp5&SsmBkdTy|S,|45dYrxb", "i;|l}U5*c/r5sB{,8?=_Bg?NG}=5*f!Y(t}U,hdFNrYB_|wp+wr?.hKb", "L9MLe%dHJX$wkWIwp?5;c5_,3kO_kBw(eeqj?A#8P0MSBBka9tx|;8z", 'st<;"L,a4,RK=ET*4Bg|eMIUz1T%]GOpg2lL"ghmgKz0&f7;K:!ja', "{8%`<tE/tfor}s:ar0Fl", "W0VUVWLp38G3Ph;~Q3d+", "[e,!N%7~o0QO<CO=uLB", "t@_`BRBH7$+0CE~(x0)S)hxw1}T:%Caan3?U*%mcOfVLRtHPI*C+itIJ|", "A=j?H@ud14WHy~%*aa.dP7/JT?|+S|", '<jf=+~$pP:k|oB#p3o/Xq5_dEKU5<o)Y;3d#9rrU5J0cls7c<i"j"LTa;0yZz', "DB@dMo}aHfr5tB#=6/[P/gbQC1axz>|pnz", "37h|9<aa:Jj_zP6,c@J#|o0a($*gmlH*", "l_Atgo#Fc?33#9|cyTx_G&gp[4.L%Cp~}7jTJ]~~d", '_BAIq8I/,oG`vhIY[1G=XyR/XG=(<Bme"3vSJ9;m!+H4#siY', "EA*T+xK8&8:wu&a[o:{L/59$cK94b", "uovXaWsA)G1*lo=a{;;F8<HCsc._1h2h=uHx<UUm", 'p2x?j"A(J3s"5(iuKgPRajU7f}.iN_w@:gtU,&V[(3T==E8Ic+;PSOxdeg_', 'aNu|c5Rce0"A%w}QOI^|', "*L*R`O{bT/xIxGp~w/d#qCVV4?Eo,m", "s8OIPWnar3nZR(*~=oAjCEc(&/>xY@Rc%0CI;5=d4oTOIB1", 'TB!_B"VV$3;$:A5,9td57KR/Xg,Rwm6>R{hd', "ieK+=C/N3+A1zB;wvcH=tybnorYO]iKY7BO&G~SK6g2j!tDI|!&RTraQI08rb", "U;`dI:$7[ck|~:,Pde(.]5z", "b7Ua].C,E+1pj|T7zofXi.;p}kP[_sR=^/ZS)W#Q;GH5OinIb_u+", "8:N_oS{wQ3=G:hAhx2WJ*.}bTojSwBf", "#BO&.8h%ko&I~:C>U`&Ri.5N!1sgFh!~gG>+!j{f$GH", "PuK+7CNm", '7toH=woN.rFw"G>,j[IS_21dP3UwRtC;x*2&,y>w`xNdCG`iH8>|GxpmK/*}b', 'F21p7K;pU,8_1G)Q:tBahE~%)g=051O(B4WLT$"V;Gv$51<P7?vX', "A=CUB]MwU+", "DT%+K<Vbk85Sk|", "U?t_+~LUY[pOO_<P707PX9jb,kcTlR0=bKy?}5EU+0t19P`c3;N=p", "=2d#ByN7*1f34yc3LG2S[hSfT/$dxh3*wauIV5&7q$%o%Pf", "d8#Pp%~$($T=b", ",7s#F8*mSGGF<~DQBLNIHS6mB/ybV|", "=a5lMH67IGGgbo2=R:}XOR4%uf<AO(6>E`IL~%RL$g+3?M`", "M?G=4y!pZ,FAc@XinIn5}U(]#1$w~W}If8(#>VA(<?}E,EF;bwp|s~u,B", "L2lxiWpLOf>jb", "yiadK>fd$0odM|6>Sg:a=M7/|?OA2|e;V3Ual~8wQgLSFA8a4z", '.:caS8XN:[A|FGKp:[`xbHTwbcjjyiMumwHxKxS"(3?UeGJh,?d?TF3m', "r9Gds~[Qbc&jntxQx`!`", '2=;Tt"^%/G3=u&8uQ/uIpjI~t3(g1;MY4j6Li.[b', "07>Ud*xab1)J/1Lhj@y`CSwy#1V^e;*~T`XF5~~~h$,$_|", 'j0ZllR5c5Hqa,&p[VY[Tv&IUy/=O"BOp;*]5[', 'NTAt,W0T`,W^+R%Pv;nU:"pcdxs`PGKa&`R+8A{FW+:', "^t%+j54Lv04%>;lc|taL9T6(&KFS{9wi=?MdEWz", "(aJ+HT`]J$JR:Wa[389`~:$p;3~", '8+T!V88wW/#"ko@(`;J`u&,auki(*ib~r:lUH>`J:v1g&imu', "KB=|;7aC;gEv21opx8B", 'Mg>|(Com<+^xy9iwMt"U~?K8`', "&BS=i7$c([TKgO37O{%?{2/Aog,((W#(L@(`~7>f+x)y*@&*t30`<{z", "o[pU]5fd~+KG[s7,KBCUE&df}f3ES(?7e;y?.gOfP[i", "9BQ`MH+O$g{Oz", "s?J?H>Sb", "~?qT;7dQs}aO6Wc3EGYFIC6m`x@xKApY$uT!i", "o3_?e%z~;GvTb", '7TwS~7Rc?k!"%|cI', "%BT!EWFQh$eG=&S,R?&J8NQfY3+3Q|a~}8AxU>_,_cg|}ouaU=h=6@z", "::B!Z*Y%#K|seG!~e0R`E~DVkcH=ehzeW`mPI", '.vh|=VJ~w,hXUP#@y`K_J"^U]$;', "+t?xT$z", ']Gt_x<+dT,"~joHP.*Od&T%/D0+Mb', "8?YT<:NNOf", "b8u5XOUpmoNXml", "]Y*PRLdd3?Q9IW.;b4}d8RSaovPdb", "{=r`,OAc,+e:ORO,m_)J", "O@1U_Sk/4/PO&EO,XK#pG&Ha{Hsp=;?I%`.d", 'U7"_EW3k.JvF4hIpk:~X', "!TQ`_AaQ0?}@JP6>5{_`x@T,|,4A~R1;H;&R#VT,Y3iRpG^w,`0?6TyT`", "@o_PtgApm+fPjR0=X7vR(C!L,+", "~tH|T@Zf6JHj#@Kudwu5Pt2/+X", "(?2SUr}ws4BsN_VwB_>pZ*R/df/F>P4(}!UXs5Cf=KRo8o0(6LnUKHyw8[", "TTSItH;mP3)Lb", "g*(?P.xQhkOb@sthXe4T`LBKgr<S2BbpC+Fl){z", "SGcF_<xFG4!OhiPuF[iF@7b,6H>duGbefKoLXLrN!1Y%t1l,i+u+", "+!@Lu5Np$0WSa@m[~?@IuO1b5[q1ICEIh9]=6MFQ{rz@1hs*&B`5T$z", 'l2V&D5%U@$yZllw(V>2Htxu,<f8:GlrQuad#hj"Ql,&g1h~hP3K59Klb', "]it+f&[da:ag5B|[Zz", "ia7+c.,C|8dTEi5;KGk?1yX~B", "T7(?dLX$9HpOPP=p7/[pstlfd", "??&HLhoN/0N(5BL=k[y`", '@?"jh_Va0o,fK$m~zKuIyyCFe0<oz>ehA=g|9>k/v:1TD~pp<*ZJYjz', "&0>jIwL*%/X?w$VQ=B[P$*XU)g/X1EwcT{m", "(u^x:Sdd%1q1@9(YzNMX", "%A`5#wkcR0q^1Gqwu8_R%yUm", 'JwhI8"ef%KbTQ9";c!iTHR8wX3', '>u"5v&X~6H"bb', "|L+PS9Nk9/K:!Paax2VL>E6NZ+4jL;k(*aV&,O.*%co}~B", "a+J`ByPa$vCxV~F;3`njw?z", "`+u|I7YNfg/p(tMa,`]U1&QK#1]~umPQB?NdstGJ0+(5vh~pu8:HWy=dd", "GccRTE(p1ow(S(m@JeZlmHom", "KBy`gHxd14kJ+s#cz1%jDW/k3k7Ui~G", "s1gIr*b,coJMTGmcZ9g5UTMf%oX2b", "gI7?ew~US:.~U:M~t[>_`xdd`", "53WHw:CCI[0%?@aaWT2Xi5iQl,Bp)yk(3coH~FSd3f#", "^?^|strm6}P", "K=O;TAnwF3d2/obuT82X!tz", '>0IaGh%US:x:Ei6hV>>|vLfQ0+X$Y@">$*#PoHrpiG~*xGE*f;NxY@`~.J*Rb', ".25&`yz", "R0/=@_q%[KfRxB,3!?;FcO>F08_[=mq^%{ZXp", "k`[?eA!m", "r0/L#_0T14gUHR2hS2|aWhZ8AkHK?@g~E3z.<W;~cox", "KB3a%W9UovFLw;jh&/;!eAz", "jG(j*_OQo[a5y9|hP*O;WgI~*8Q:5tua", "A0xINE$m", "y{IXq8hm", "mfs:NODU", '}{":KhB%', "Eq_JK0?U", "KDs:,ckU", "yP>Eq<MU", "<pjbEJ%", ']fBQM.){Cq"[7Rq|_pC3', 'Bg^x!A+"Oqxr6"%^uJU3', "!W5@p|Xgk{$8aNi>_pEC", "1`NCS8@G_qFjzD34p:xC", "Vo6hjW?U", "Bb]uk3KU", "4Ayak6EU", "VSGvb#*4", "sb?Nu)WU", "@7j%bz>G", "F~I&**Q6l<x", "Q^Y0aJ7y", "Ew`vMOcU", "V2cEkOMU", "kHGRjod@", "f/5=", "//y7VoU@", "oe]x!", "z/3f|xy", "z/9q)&B@", "T/|=", "}yU9=XYP", "tQyU", "$e@vG?c{F}`x?d!?ijlU", "KIU,1KlOCJE*:~/iilXv", "UYR|Va1QvsgCE!M_K|/U", "P&Wv@|FK6U$8VN,iKebU", "hr3[T,BE", "gs_C%XkA", "h})hc<tA", "&U8~!", 'h})h"aqp', "rx_K6", 'x;*3wWTkw/eflWi93aglu/K"%2', 'Hw"KQXAYa{qr"*B^Rlk:)&v784', "Iew4W%/m):c%Nwp)K_,^KYfe[H", "J7t:D@wn", "W2hH{Jev", "o!fo;ciqoO", "x;yR1,_n", "Vm&p", "$!bpw", ",hGp", "&;Ho={y", "z!?r4Xdn", "[F1k", ":d+jxeVnClG", "n)>4C=8tE{B", "7soj~!cIy2s", '"]/UC7ZA#oS', "/sN>EV@Fw{m", "74|o>7tPbT]", "/s.o:R2FR{s", "9)5/Q4*x", 'E"YWPK7k', "Ne;NS&8k", "R_=,P", "<N^qkuYH", "1]V1dltO", "9@^+X", 'Y"aCK(.xKs9bi(<PCAdi$sRJZ6', "jKJRO&@cAyz*Jaq%UixB=Q#5|7", "rdc:)t~fyh?t0cjyEGXOE!pdz,", "r7FEZ/_n"]), nC(fr = function(...UU) {
      nC(UU[HC[11]] = HC[2], UU[HC[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], UU[HC[12]] = HC[17], UU[-HC[13]] = []);
      try {
        nC(UU[HC[12]] = Object, UU[-HC[13]][HC[23]]("".__proto__.constructor.name))
      } catch (dC) {}
      UU: for (UU[HC[4]] = HC[2]; UU[HC[4]] < UU[HC[14]][HC[11]]; UU[HC[4]]++) try {
        for (UU[HC[12]] = UU[HC[14]][UU[HC[4]]](), UU[HC[15]] = HC[2]; UU[HC[15]] < UU[-HC[13]][HC[11]]; UU[HC[15]]++)
          if (typeof UU[HC[12]][UU[-HC[13]][UU[HC[15]]]] === HC[16]) continue UU;
        return UU[HC[12]]
      } catch (dC) {}
      return UU[HC[12]] || this
    }() || {}, Wr = fr.TextDecoder, qr = fr.Uint8Array, lr = fr.UA, Rr = fr.String || String, Fr = fr.Array || Array, Pr = function(...UU) {
      return nC(UU[HC[11]] = HC[2], UU[-HC[24]] = new Fr(HC[43]), UU[HC[0]] = Rr[HC[22]] || Rr.fromCharCode, UU[HC[18]] = []),
        function(...pU) {
          for (nC(pU[HC[11]] = HC[0], pU[HC[0]] = HC[17], pU[HC[14]] = HC[17], pU[HC[19]] = pU[HC[2]][HC[11]], UU[HC[18]][HC[11]] = HC[2]), pU[HC[15]] = HC[2]; pU[HC[15]] < pU[HC[19]];) nC(pU[HC[14]] = pU[HC[2]][pU[HC[15]]++], pU[HC[14]] <= HC[42] ? pU[HC[0]] = pU[HC[14]] : pU[HC[14]] <= 223 ? pU[HC[0]] = (pU[HC[14]] & HC[91]) << HC[21] | pU[HC[2]][pU[HC[15]]++] & HC[20] : pU[HC[14]] <= 239 ? pU[HC[0]] = (pU[HC[14]] & HC[85]) << HC[9] | (pU[HC[2]][pU[HC[15]]++] & HC[20]) << HC[21] | pU[HC[2]][pU[HC[15]]++] & HC[20] : Rr[HC[22]] ? pU[HC[0]] = (pU[HC[14]] & HC[6]) << HC[92] | (pU[HC[2]][pU[HC[15]]++] & HC[20]) << HC[9] | (pU[HC[2]][pU[HC[15]]++] & HC[20]) << HC[21] | pU[HC[2]][pU[HC[15]]++] & HC[20] : (pU[HC[0]] = HC[20], pU[HC[15]] += HC[4]), UU[HC[18]][HC[23]](UU[-HC[24]][pU[HC[0]]] || (UU[-HC[24]][pU[HC[0]]] = UU[HC[0]](pU[HC[0]]))));
          return UU[HC[18]].join("")
        }
    }()), (() => {
      function UU(...UU) {
        for (nC(UU[HC[11]] = HC[0], UU[-HC[34]] = '%PUpC3;Sn:Z`oYf2i{V4>}cy"IR9#lKxb_|A^.M!kGea$=?NWQ5gr@qEz/]HD~dXBw+jO8Jh[Fv,&10Lsu<*T67)mt(', UU[HC[14]] = "" + (UU[HC[2]] || ""), UU[HC[18]] = UU[HC[14]].length, UU[HC[15]] = [], UU[HC[37]] = HC[2], UU[HC[28]] = HC[2], UU[HC[35]] = -HC[0]), UU[HC[33]] = HC[2]; UU[HC[33]] < UU[HC[18]]; UU[HC[33]]++)
          if (UU[HC[5]] = UU[-HC[34]].indexOf(UU[HC[14]][UU[HC[33]]]), UU[HC[5]] !== -HC[0])
            if (UU[HC[35]] < HC[2]) UU[HC[35]] = UU[HC[5]];
            else {
              nC(UU[HC[35]] += UU[HC[5]] * HC[36], UU[HC[37]] |= UU[HC[35]] << UU[HC[28]], UU[HC[28]] += (UU[HC[35]] & HC[38]) > HC[39] ? HC[40] : HC[41]);
              do {
                nC(UU[HC[15]].push(UU[HC[37]] & HC[10]), UU[HC[37]] >>= HC[3], UU[HC[28]] -= HC[3])
              } while (UU[HC[28]] > HC[6]);
              UU[HC[35]] = -HC[0]
            } return UU[HC[35]] > -HC[0] && UU[HC[15]].push((UU[HC[37]] | UU[HC[35]] << UU[HC[28]]) & HC[10]), DC(UU[HC[15]])
      }

      function pU(...pU) {
        return pU[HC[11]] = HC[0], typeof XC[pU[HC[2]]] === HC[16] ? XC[pU[HC[2]]] = UU(dC[pU[HC[2]]]) : XC[pU[HC[2]]]
      } [][HC[11]] = HC[2];
      const aU = HC[5],
        EU = pU(119) + pU(120) + pU(121) + pU(122) + pU(123) + pU(HC[120]),
        cU = {
          [HC[5]]: pU(125) + pU(HC[31]) + pU(HC[42]) + pU(HC[43])
        },
        XU = (...UU) => {
          UU[HC[11]] = HC[0], pU(129) in AC && function(...UU) {
            function pU(...UU) {
              return UU[HC[11]] = HC[0], UU[HC[2]][HC[0]] * HC[45] + (UU[HC[2]][HC[2]] < HC[2] ? HC[44] | UU[HC[2]][HC[2]] : UU[HC[2]][HC[2]])
            }

            function aU(...UU) {
              switch (UU[HC[11]] = HC[0], ((UU[HC[2]] & HC[44]) !== HC[2]) * HC[0] + (UU[HC[2]] < HC[2]) * HC[1]) {
                case HC[2]:
                  return [UU[HC[2]] % HC[44], Math.trunc(UU[HC[2]] / HC[45])];
                case HC[0]:
                  return [UU[HC[2]] % HC[44] - HC[44], Math.trunc(UU[HC[2]] / HC[45]) + HC[0]];
                case HC[1]:
                  return [((UU[HC[2]] + HC[44]) % HC[44] + HC[44]) % HC[44], Math.round(UU[HC[2]] / HC[45])];
                case HC[4]:
                  return [UU[HC[2]] % HC[44], Math.trunc(UU[HC[2]] / HC[45])]
              }
            }
            UU[HC[11]] = HC[2], nC(UU[HC[46]] = pU([HC[1], HC[15]]), UU[HC[0]] = pU([HC[0], HC[1]]), UU[HC[47]] = UU[HC[46]] + UU[HC[0]], UU[-HC[48]] = UU[HC[47]] - UU[HC[0]], UU[-HC[49]] = UU[-HC[48]] * HC[1], UU[HC[28]] = UU[-HC[49]] / HC[1], console.log(aU(UU[HC[47]])), console.log(aU(UU[-HC[48]])), console.log(aU(UU[-HC[49]])), console.log(aU(UU[HC[28]])))
          }();
          const aU = cU[UU[HC[2]]];
          if (!aU) {
            function EU(UU) {
              var pU, aU, EU, cU, XU, dU, HU;
              for (nC(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = HC[2], XU = HC[2], dU = -HC[0]), HU = HC[2]; HU < aU; HU++) {
                var sU = '4SUeABRHYCalQOTMdjioEpmLrDfqJsVkNcIZhnFXtPKbwG(u7gW?%`<&1}"8$y/=*>{~);93zx26v,]^#+.@|:0_![5'.indexOf(pU[HU]);
                if (sU !== -HC[0])
                  if (dU < HC[2]) dU = sU;
                  else {
                    nC(dU += sU * HC[36], cU |= dU << XU, XU += (dU & HC[38]) > HC[39] ? HC[40] : HC[41]);
                    do {
                      nC(EU.push(cU & HC[10]), cU >>= HC[3], XU -= HC[3])
                    } while (XU > HC[6]);
                    dU = -HC[0]
                  }
              }
              return dU > -HC[0] && EU.push((cU | dU << XU) & HC[10]), DC(EU)
            }

            function XU(...UU) {
              return UU[HC[11]] = HC[0], typeof XC[UU[HC[2]]] === HC[16] ? XC[UU[HC[2]]] = EU(dC[UU[HC[2]]]) : XC[UU[HC[2]]]
            }
            throw new Error(XU(130) + XU(131) + XU(132) + XU(HC[73]) + " v" + UU[HC[2]])
          }
          return [HC[2], HC[0], HC[1], HC[4], HC[15], HC[50], HC[21], HC[6]].map(((...UU) => {
            function pU(...UU) {
              for (nC(UU[HC[11]] = HC[0], UU[-HC[52]] = 'rGsVnDWPYSKqNQXIpjaLctdeghUbHCiFEfTkZOlJoBmMARy!"2+x}68_0;w[~4,9<7)>`(?/^51%&@3|.*$vuz{#]:=', UU[HC[14]] = "" + (UU[HC[2]] || ""), UU[HC[4]] = UU[HC[14]].length, UU[-HC[54]] = [], UU[HC[50]] = HC[2], UU[HC[21]] = HC[2], UU[HC[6]] = -HC[0]), UU[HC[51]] = HC[2]; UU[HC[51]] < UU[HC[4]]; UU[HC[51]]++)
                if (UU[HC[53]] = UU[-HC[52]].indexOf(UU[HC[14]][UU[HC[51]]]), UU[HC[53]] !== -HC[0])
                  if (UU[HC[6]] < HC[2]) UU[HC[6]] = UU[HC[53]];
                  else {
                    nC(UU[HC[6]] += UU[HC[53]] * HC[36], UU[HC[50]] |= UU[HC[6]] << UU[HC[21]], UU[HC[21]] += (UU[HC[6]] & HC[38]) > HC[39] ? HC[40] : HC[41]);
                    do {
                      nC(UU[-HC[54]].push(UU[HC[50]] & HC[10]), UU[HC[50]] >>= HC[3], UU[HC[21]] -= HC[3])
                    } while (UU[HC[21]] > HC[6]);
                    UU[HC[6]] = -HC[0]
                  } return UU[HC[6]] > -HC[0] && UU[-HC[54]].push((UU[HC[50]] | UU[HC[6]] << UU[HC[21]]) & HC[10]), DC(UU[-HC[54]])
            }

            function EU(...UU) {
              return UU[HC[11]] = HC[0], typeof XC[UU[HC[2]]] === HC[16] ? XC[UU[HC[2]]] = pU(dC[UU[HC[2]]]) : XC[UU[HC[2]]]
            }
            return UU[HC[11]] = HC[0], EU(HC[61]) + "Y" in AC && function(...UU) {
              UU[HC[11]] = HC[2]
            }(), parseInt(aU[EU(135)](UU[HC[2]] * HC[3], UU[HC[2]] * HC[3] + HC[3]), HC[76])
          }))
        };
      nC(kb = (...UU) => {
        function pU(...UU) {
          for (nC(UU[HC[11]] = HC[0], UU[HC[0]] = 'eyz=!9{;Pw|7.[5kVb?6u"r:oNx8j4g$}a#/B2+HQFWZYS_`tLc*]A%3T^pM,hfs>Iv(<)O&Gi0@DmE1l~UqCJXKRnd', UU[-HC[56]] = "" + (UU[HC[2]] || ""), UU[HC[4]] = UU[-HC[56]].length, UU[HC[59]] = [], UU[HC[7]] = HC[2], UU[HC[21]] = HC[2], UU[-HC[58]] = -HC[0]), UU[HC[27]] = HC[2]; UU[HC[27]] < UU[HC[4]]; UU[HC[27]]++)
            if (UU[-HC[57]] = UU[HC[0]].indexOf(UU[-HC[56]][UU[HC[27]]]), UU[-HC[57]] !== -HC[0])
              if (UU[-HC[58]] < HC[2]) UU[-HC[58]] = UU[-HC[57]];
              else {
                nC(UU[-HC[58]] += UU[-HC[57]] * HC[36], UU[HC[7]] |= UU[-HC[58]] << UU[HC[21]], UU[HC[21]] += (UU[-HC[58]] & HC[38]) > HC[39] ? HC[40] : HC[41]);
                do {
                  nC(UU[HC[59]].push(UU[HC[7]] & HC[10]), UU[HC[7]] >>= HC[3], UU[HC[21]] -= HC[3])
                } while (UU[HC[21]] > HC[6]);
                UU[-HC[58]] = -HC[0]
              } return UU[-HC[58]] > -HC[0] && UU[HC[59]].push((UU[HC[7]] | UU[-HC[58]] << UU[HC[21]]) & HC[10]), DC(UU[HC[59]])
        }
        return UU[HC[11]] = HC[0],
          function(...UU) {
            return UU[HC[11]] = HC[0], typeof XC[UU[HC[2]]] === HC[16] ? XC[UU[HC[2]]] = pU(dC[UU[HC[2]]]) : XC[UU[HC[2]]]
          }(136) + "n" in AC && function(...UU) {
            UU[HC[11]] = HC[2]
          }(), UU[HC[2]] >= aU
      }, ob = (...UU) => {
        function aU(...UU) {
          for (nC(UU[HC[11]] = HC[0], UU[HC[0]] = 'y0@%_<]`[7=#$5(/}u;+9|NzAvBk:!TKfldgmJZOFjXHSpYVtEUeD6R1iG?">Q*w~8b4oaM.2,hcxq)W^&s3nCILrP{', UU[HC[1]] = "" + (UU[HC[2]] || ""), UU[HC[67]] = UU[HC[1]].length, UU[HC[63]] = [], UU[HC[7]] = HC[2], UU[HC[28]] = HC[2], UU[HC[6]] = -HC[0]), UU[HC[66]] = HC[2]; UU[HC[66]] < UU[HC[67]]; UU[HC[66]]++)
            if (UU[HC[5]] = UU[HC[0]].indexOf(UU[HC[1]][UU[HC[66]]]), UU[HC[5]] !== -HC[0])
              if (UU[HC[6]] < HC[2]) UU[HC[6]] = UU[HC[5]];
              else {
                nC(UU[HC[6]] += UU[HC[5]] * HC[36], UU[HC[7]] |= UU[HC[6]] << UU[HC[28]], UU[HC[28]] += (UU[HC[6]] & HC[38]) > HC[39] ? HC[40] : HC[41]);
                do {
                  nC(UU[HC[63]].push(UU[HC[7]] & HC[10]), UU[HC[7]] >>= HC[3], UU[HC[28]] -= HC[3])
                } while (UU[HC[28]] > HC[6]);
                UU[HC[6]] = -HC[0]
              } return UU[HC[6]] > -HC[0] && UU[HC[63]].push((UU[HC[7]] | UU[HC[6]] << UU[HC[28]]) & HC[10]), DC(UU[HC[63]])
        }

        function EU(...UU) {
          return UU[HC[11]] = HC[0], typeof XC[UU[HC[2]]] === HC[16] ? XC[UU[HC[2]]] = aU(dC[UU[HC[2]]]) : XC[UU[HC[2]]]
        }
        UU[HC[11]] = HC[1], pU(HC[26]) + "q" in AC && function(...UU) {
          nC(UU[HC[11]] = HC[2], UU[HC[18]] = function(...pU) {
            return nC(pU[HC[11]] = HC[1], pU[HC[25]] = [], pU[HC[68]] = pU[HC[2]].length, pU[HC[2]].sort(((UU, pU) => UU - pU)), UU[HC[63]](pU[HC[25]], [], HC[2], pU[HC[68]], pU[HC[2]], pU[HC[0]])), pU[HC[25]]
          }, UU[HC[63]] = function(...pU) {
            if (nC(pU[HC[11]] = HC[21], pU[HC[21]] = null), !(pU[HC[50]] < HC[2])) {
              if (pU[HC[50]] === HC[2]) return pU[HC[2]].push(pU[HC[0]]);
              for (pU[HC[6]] = pU[HC[1]]; pU[HC[6]] < pU[HC[4]] && !(pU[HC[15]][pU[HC[6]]] > pU[HC[50]]); pU[HC[6]]++) pU[HC[6]] > pU[HC[1]] && pU[HC[15]][pU[HC[6]]] === pU[HC[15]][pU[HC[6]] - HC[0]] || nC(pU[HC[21]] = Array.from(pU[HC[0]]), pU[HC[21]].push(pU[HC[15]][pU[HC[6]]]), UU[HC[63]](pU[HC[2]], pU[HC[21]], pU[HC[6]] + HC[0], pU[HC[4]], pU[HC[15]], pU[HC[50]] - pU[HC[15]][pU[HC[6]]]))
            }
          }, console.log(UU[HC[18]]))
        }();
        const cU = crypto[pU(138) + EU(139) + EU(140)](new Uint8Array(wb)),
          dU = yb[HC[18]][EU(141) + EU(HC[107])](UU[HC[0]], {
            [EU(143)]: HC[0]
          });
        mb(XU(UU[HC[2]]), cU, HC[0], dU);
        const HU = new Uint8Array(wb + dU[EU(HC[122])]);
        return nC(HU[EU(HC[69])](cU), HU[EU(HC[69])](dU, wb)), HU
      }, gb = (...UU) => {
        function aU(...UU) {
          for (nC(UU[HC[11]] = HC[0], UU[-HC[70]] = 'yknMmGVgqRpsibf7.xLAtO[JBZwN$rHoEQ6#K]zT;8dUl&}1"*_h(3%=)`0F!+2<Pe4~,j{WXI?5/:DSc@|vYC>9ua^', UU[HC[14]] = "" + (UU[HC[2]] || ""), UU[HC[4]] = UU[HC[14]].length, UU[HC[63]] = [], UU[HC[71]] = HC[2], UU[HC[72]] = HC[2], UU[HC[35]] = -HC[0]), UU[HC[3]] = HC[2]; UU[HC[3]] < UU[HC[4]]; UU[HC[3]]++)
            if (UU[HC[5]] = UU[-HC[70]].indexOf(UU[HC[14]][UU[HC[3]]]), UU[HC[5]] !== -HC[0])
              if (UU[HC[35]] < HC[2]) UU[HC[35]] = UU[HC[5]];
              else {
                nC(UU[HC[35]] += UU[HC[5]] * HC[36], UU[HC[71]] |= UU[HC[35]] << UU[HC[72]], UU[HC[72]] += (UU[HC[35]] & HC[38]) > HC[39] ? HC[40] : HC[41]);
                do {
                  nC(UU[HC[63]].push(UU[HC[71]] & HC[10]), UU[HC[71]] >>= HC[3], UU[HC[72]] -= HC[3])
                } while (UU[HC[72]] > HC[6]);
                UU[HC[35]] = -HC[0]
              } return UU[HC[35]] > -HC[0] && UU[HC[63]].push((UU[HC[71]] | UU[HC[35]] << UU[HC[72]]) & HC[10]), DC(UU[HC[63]])
        }

        function cU(UU) {
          return typeof XC[UU] === HC[16] ? XC[UU] = aU(dC[UU]) : XC[UU]
        }
        if (UU[HC[11]] = HC[1], pU(HC[75]) in AC && function(...UU) {
            nC(UU[HC[11]] = HC[2], UU[HC[25]] = function(...UU) {
              function aU(...UU) {
                return UU[HC[11]] = HC[0], sU(dU(vU(UU[HC[2]])))
              }

              function EU(...UU) {
                return UU[HC[11]] = HC[1], sU(HU(vU(UU[HC[2]]), vU(UU[HC[0]])))
              }

              function cU(...UU) {
                return UU[HC[11]] = HC[1], hU(HU(vU(UU[HC[2]]), vU(UU[HC[0]])))
              }

              function XU(...UU) {
                return UU[HC[11]] = HC[4], DU(HU(vU(UU[HC[2]]), vU(UU[HC[0]])), UU[HC[1]])
              }

              function dU(...UU) {
                return UU[HC[11]] = HC[0], nU(WU(AU(UU[HC[2]]), UU[HC[2]].length * HC[3]))
              }

              function HU(...UU) {
                function pU(...UU) {
                  for (nC(UU[HC[11]] = HC[0], UU[HC[25]] = 'uQEIl]ZcH#:yDv1S=!*|M<Vg&O$N["wpUb8?P_x)mktF/LTRK{;~>Ai3(nBo2z5qJr4f%Wha@Ce.9dGXY`,+}7^j06s', UU[HC[1]] = "" + (UU[HC[2]] || ""), UU[-HC[74]] = UU[HC[1]].length, UU[HC[15]] = [], UU[HC[7]] = HC[2], UU[HC[21]] = HC[2], UU[HC[35]] = -HC[0]), UU[HC[3]] = HC[2]; UU[HC[3]] < UU[-HC[74]]; UU[HC[3]]++)
                    if (UU[HC[5]] = UU[HC[25]].indexOf(UU[HC[1]][UU[HC[3]]]), UU[HC[5]] !== -HC[0])
                      if (UU[HC[35]] < HC[2]) UU[HC[35]] = UU[HC[5]];
                      else {
                        nC(UU[HC[35]] += UU[HC[5]] * HC[36], UU[HC[7]] |= UU[HC[35]] << UU[HC[21]], UU[HC[21]] += (UU[HC[35]] & HC[38]) > HC[39] ? HC[40] : HC[41]);
                        do {
                          nC(UU[HC[15]].push(UU[HC[7]] & HC[10]), UU[HC[7]] >>= HC[3], UU[HC[21]] -= HC[3])
                        } while (UU[HC[21]] > HC[6]);
                        UU[HC[35]] = -HC[0]
                      } return UU[HC[35]] > -HC[0] && UU[HC[15]].push((UU[HC[7]] | UU[HC[35]] << UU[HC[21]]) & HC[10]), DC(UU[HC[15]])
                }

                function aU(...UU) {
                  return UU[HC[11]] = HC[0], typeof XC[UU[HC[2]]] === HC[16] ? XC[UU[HC[2]]] = pU(dC[UU[HC[2]]]) : XC[UU[HC[2]]]
                }
                UU[HC[11]] = HC[1], UU[-HC[75]] = AU(UU[HC[2]]), UU[-HC[75]].length > HC[76] && (UU[-HC[75]] = WU(UU[-HC[75]], UU[HC[2]].length * HC[3]));
                var EU = Array(HC[76]),
                  cU = Array(HC[76]);
                for (UU[HC[77]] = HC[2]; UU[HC[77]] < HC[76]; UU[HC[77]]++) nC(EU[UU[HC[77]]] = UU[-HC[75]][UU[HC[77]]] ^ HC[114], cU[UU[HC[77]]] = UU[-HC[75]][UU[HC[77]]] ^ HC[115]);
                return UU[-HC[19]] = WU(EU.concat(AU(UU[HC[0]])), HC[79] + UU[HC[0]].length * HC[3]), nU(WU(cU.concat(UU[-HC[19]]), vC(aU(152) + HC[78], HC[79], HC[116])))
              }

              function sU(...pU) {
                function aU(...UU) {
                  for (nC(UU[HC[11]] = HC[0], UU[HC[25]] = '>ApNobSmJ8PUxRqkO!fY1W.9d6[h:eirg("HX=,*)tBlT<Iws32~VKzv]j#?yE5D%}/Za`@C$G|+^{4c7;0L_QFnuM&', UU[HC[80]] = "" + (UU[HC[2]] || ""), UU[HC[18]] = UU[HC[80]].length, UU[HC[15]] = [], UU[HC[50]] = HC[2], UU[-HC[81]] = HC[2], UU[HC[6]] = -HC[0]), UU[HC[20]] = HC[2]; UU[HC[20]] < UU[HC[18]]; UU[HC[20]]++)
                    if (UU[HC[5]] = UU[HC[25]].indexOf(UU[HC[80]][UU[HC[20]]]), UU[HC[5]] !== -HC[0])
                      if (UU[HC[6]] < HC[2]) UU[HC[6]] = UU[HC[5]];
                      else {
                        nC(UU[HC[6]] += UU[HC[5]] * HC[36], UU[HC[50]] |= UU[HC[6]] << UU[-HC[81]], UU[-HC[81]] += (UU[HC[6]] & HC[38]) > HC[39] ? HC[40] : HC[41]);
                        do {
                          nC(UU[HC[15]].push(UU[HC[50]] & HC[10]), UU[HC[50]] >>= HC[3], UU[-HC[81]] -= HC[3])
                        } while (UU[-HC[81]] > HC[6]);
                        UU[HC[6]] = -HC[0]
                      } return UU[HC[6]] > -HC[0] && UU[HC[15]].push((UU[HC[50]] | UU[HC[6]] << UU[-HC[81]]) & HC[10]), DC(UU[HC[15]])
                }

                function EU(...UU) {
                  return UU[HC[11]] = HC[0], typeof XC[UU[HC[2]]] === HC[16] ? XC[UU[HC[2]]] = aU(dC[UU[HC[2]]]) : XC[UU[HC[2]]]
                }
                pU[HC[11]] = HC[0];
                try {
                  UU[-HC[82]]
                } catch (XU) {
                  UU[-HC[82]] = HC[2]
                }
                for (nC(pU[HC[25]] = UU[-HC[82]] ? EU(HC[83]) + EU(HC[110]) + EU(155) : EU(HC[83]) + EU(HC[121]) + EU(157), pU[HC[14]] = "", pU[HC[84]] = HC[17]), pU[-HC[52]] = HC[2]; pU[-HC[52]] < pU[HC[2]].length; pU[-HC[52]]++) nC(pU[HC[84]] = pU[HC[2]].charCodeAt(pU[-HC[52]]), pU[HC[14]] += pU[HC[25]].charAt(pU[HC[84]] >>> HC[15] & HC[85]) + pU[HC[25]].charAt(pU[HC[84]] & HC[85]));
                return pU[HC[14]]
              }

              function hU(...aU) {
                function EU(...UU) {
                  for (nC(UU[HC[11]] = HC[0], UU[HC[0]] = '*+`81nVH~64TvwX93)GA<}c7k.?oar2DhuNbEdY=#mgx{5J"B^leQ![W_&SpLR,>sU:iMP;CzyFKq0@fI$%jO](|Z/t', UU[HC[14]] = "" + (UU[HC[2]] || ""), UU[HC[4]] = UU[HC[14]].length, UU[HC[15]] = [], UU[-HC[86]] = HC[2], UU[HC[21]] = HC[2], UU[-HC[85]] = -HC[0]), UU[HC[3]] = HC[2]; UU[HC[3]] < UU[HC[4]]; UU[HC[3]]++)
                    if (UU[HC[53]] = UU[HC[0]].indexOf(UU[HC[14]][UU[HC[3]]]), UU[HC[53]] !== -HC[0])
                      if (UU[-HC[85]] < HC[2]) UU[-HC[85]] = UU[HC[53]];
                      else {
                        nC(UU[-HC[85]] += UU[HC[53]] * HC[36], UU[-HC[86]] |= UU[-HC[85]] << UU[HC[21]], UU[HC[21]] += (UU[-HC[85]] & HC[38]) > HC[39] ? HC[40] : HC[41]);
                        do {
                          nC(UU[HC[15]].push(UU[-HC[86]] & HC[10]), UU[-HC[86]] >>= HC[3], UU[HC[21]] -= HC[3])
                        } while (UU[HC[21]] > HC[6]);
                        UU[-HC[85]] = -HC[0]
                      } return UU[-HC[85]] > -HC[0] && UU[HC[15]].push((UU[-HC[86]] | UU[-HC[85]] << UU[HC[21]]) & HC[10]), DC(UU[HC[15]])
                }

                function cU(...UU) {
                  return UU[HC[11]] = HC[0], typeof XC[UU[HC[2]]] === HC[16] ? XC[UU[HC[2]]] = EU(dC[UU[HC[2]]]) : XC[UU[HC[2]]]
                }
                aU[HC[11]] = HC[0];
                try {
                  UU[-HC[87]]
                } catch (XU) {
                  UU[-HC[87]] = ""
                }
                for (nC(aU[HC[0]] = pU(158) + pU(159) + cU(160) + HC[124], aU[HC[1]] = "", aU[HC[88]] = aU[HC[2]].length), aU[HC[15]] = HC[2]; aU[HC[15]] < aU[HC[88]]; aU[HC[15]] += HC[4])
                  for (aU[HC[50]] = aU[HC[2]].charCodeAt(aU[HC[15]]) << HC[76] | (aU[HC[15]] + HC[0] < aU[HC[88]] ? aU[HC[2]].charCodeAt(aU[HC[15]] + HC[0]) << HC[3] : HC[2]) | (aU[HC[15]] + HC[1] < aU[HC[88]] ? aU[HC[2]].charCodeAt(aU[HC[15]] + HC[1]) : HC[2]), aU[HC[28]] = HC[2]; aU[HC[28]] < HC[15]; aU[HC[28]]++) aU[HC[15]] * HC[3] + aU[HC[28]] * HC[21] > aU[HC[2]].length * HC[3] ? aU[HC[1]] += UU[-HC[87]] : aU[HC[1]] += aU[HC[0]].charAt(aU[HC[50]] >>> HC[21] * (HC[4] - aU[HC[28]]) & HC[20]);
                return aU[HC[1]]
              }

              function DU(...UU) {
                var pU, aU, EU, cU;
                for (nC(UU[HC[11]] = HC[1], UU[HC[1]] = UU[HC[0]].length, UU[HC[14]] = Array()), UU[HC[69]] = Array(Math.ceil(UU[HC[2]].length / HC[1])), pU = HC[2]; pU < UU[HC[69]].length; pU++) UU[HC[69]][pU] = UU[HC[2]].charCodeAt(pU * HC[1]) << HC[3] | UU[HC[2]].charCodeAt(pU * HC[1] + HC[0]);
                for (; UU[HC[69]].length > HC[2];) {
                  for (nC(cU = Array(), EU = HC[2]), pU = HC[2]; pU < UU[HC[69]].length; pU++) nC(EU = (EU << HC[76]) + UU[HC[69]][pU], aU = Math.floor(EU / UU[HC[1]]), EU -= aU * UU[HC[1]]), (cU.length > HC[2] || aU > HC[2]) && (cU[cU.length] = aU);
                  nC(UU[HC[14]][UU[HC[14]].length] = EU, UU[HC[69]] = cU)
                }
                for (UU[HC[50]] = "", pU = UU[HC[14]].length - HC[0]; pU >= HC[2]; pU--) UU[HC[50]] += UU[HC[0]].charAt(UU[HC[14]][pU]);
                for (UU[HC[21]] = Math.ceil(UU[HC[2]].length * HC[3] / (Math.log(UU[HC[0]].length) / Math.log(HC[1]))), pU = UU[HC[50]].length; pU < UU[HC[21]]; pU++) UU[HC[50]] = UU[HC[0]][HC[2]] + UU[HC[50]];
                return UU[HC[50]]
              }

              function vU(...UU) {
                var pU, aU;
                for (nC(UU[HC[11]] = HC[0], UU[HC[0]] = "", UU[HC[89]] = -HC[0]); ++UU[HC[89]] < UU[HC[2]].length;) nC(pU = UU[HC[2]].charCodeAt(UU[HC[89]]), aU = UU[HC[89]] + HC[0] < UU[HC[2]].length ? UU[HC[2]].charCodeAt(UU[HC[89]] + HC[0]) : HC[2]), HC[127] <= pU && pU <= HC[128] && HC[129] <= aU && aU <= HC[130] && nC(pU = HC[131] + ((pU & HC[90]) << HC[94]) + (aU & HC[90]), UU[HC[89]]++), pU <= HC[42] ? UU[HC[0]] += String.fromCharCode(pU) : pU <= HC[132] ? UU[HC[0]] += String.fromCharCode(HC[133] | pU >>> HC[21] & HC[91], HC[43] | pU & HC[20]) : pU <= HC[97] ? UU[HC[0]] += String.fromCharCode(HC[134] | pU >>> HC[9] & HC[85], HC[43] | pU >>> HC[21] & HC[20], HC[43] | pU & HC[20]) : pU <= HC[135] && (UU[HC[0]] += String.fromCharCode(HC[136] | pU >>> HC[92] & HC[6], HC[43] | pU >>> HC[9] & HC[20], HC[43] | pU >>> HC[21] & HC[20], HC[43] | pU & HC[20]));
                return UU[HC[0]]
              }

              function AU(...UU) {
                for (nC(UU[HC[11]] = HC[0], UU[HC[0]] = Array(UU[HC[2]].length >> HC[1])), UU[HC[1]] = HC[2]; UU[HC[1]] < UU[HC[0]].length; UU[HC[1]]++) UU[HC[0]][UU[HC[1]]] = HC[2];
                for (UU[HC[1]] = HC[2]; UU[HC[1]] < UU[HC[2]].length * HC[3]; UU[HC[1]] += HC[3]) UU[HC[0]][UU[HC[1]] >> HC[50]] |= (UU[HC[2]].charCodeAt(UU[HC[1]] / HC[3]) & HC[10]) << HC[93] - UU[HC[1]] % HC[34];
                return UU[HC[0]]
              }

              function nU(...UU) {
                for (nC(UU[HC[11]] = HC[0], UU[HC[25]] = ""), UU[HC[1]] = HC[2]; UU[HC[1]] < UU[HC[2]].length * HC[34]; UU[HC[1]] += HC[3]) UU[HC[25]] += String.fromCharCode(UU[HC[2]][UU[HC[1]] >> HC[50]] >>> HC[93] - UU[HC[1]] % HC[34] & HC[10]);
                return UU[HC[25]]
              }

              function MU(...UU) {
                return UU[HC[11]] = HC[1], UU[HC[2]] >>> UU[HC[0]] | UU[HC[2]] << HC[34] - UU[HC[0]]
              }

              function KU(...UU) {
                return UU[HC[11]] = HC[1], UU[HC[2]] >>> UU[HC[0]]
              }

              function VU(...UU) {
                return UU[HC[11]] = HC[4], UU[HC[2]] & UU[HC[0]] ^ ~UU[HC[2]] & UU[HC[1]]
              }

              function bU(...UU) {
                return UU[HC[11]] = HC[4], UU[HC[2]] & UU[HC[0]] ^ UU[HC[2]] & UU[HC[1]] ^ UU[HC[0]] & UU[HC[1]]
              }

              function CU(...UU) {
                return UU[HC[11]] = HC[0], MU(UU[HC[2]], HC[1]) ^ MU(UU[HC[2]], HC[40]) ^ MU(UU[HC[2]], HC[139])
              }

              function rU(...UU) {
                return UU[HC[11]] = HC[0], MU(UU[HC[2]], HC[21]) ^ MU(UU[HC[2]], HC[140]) ^ MU(UU[HC[2]], HC[141])
              }

              function TU(...UU) {
                return UU[HC[11]] = HC[0], MU(UU[HC[2]], HC[6]) ^ MU(UU[HC[2]], HC[92]) ^ KU(UU[HC[2]], HC[4])
              }

              function fU(...UU) {
                return UU[HC[11]] = HC[0], MU(UU[HC[2]], HC[142]) ^ MU(UU[HC[2]], HC[95]) ^ KU(UU[HC[2]], HC[94])
              }

              function WU(...pU) {
                var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU;
                for (nC(pU[HC[11]] = HC[1], pU[HC[1]] = new Array(HC[212], -HC[213], HC[214], -HC[215], HC[216], -HC[217], HC[218], HC[219]), pU[HC[14]] = new Array(HC[96])), nC(pU[HC[2]][pU[HC[0]] >> HC[50]] |= HC[43] << HC[93] - pU[HC[0]] % HC[34], pU[HC[2]][(pU[HC[0]] + HC[96] >> HC[5] << HC[15]) + HC[85]] = pU[HC[0]]), DU = HC[2]; DU < pU[HC[2]].length; DU += HC[76]) {
                  for (nC(aU = pU[HC[1]][HC[2]], EU = pU[HC[1]][HC[0]], cU = pU[HC[1]][HC[1]], XU = pU[HC[1]][HC[4]], dU = pU[HC[1]][HC[15]], HU = pU[HC[1]][HC[50]], sU = pU[HC[1]][HC[21]], hU = pU[HC[1]][HC[6]]), vU = HC[2]; vU < HC[96]; vU++) nC(vU < HC[76] ? pU[HC[14]][vU] = pU[HC[2]][vU + DU] : pU[HC[14]][vU] = qU(qU(qU(fU(pU[HC[14]][vU - HC[1]]), pU[HC[14]][vU - HC[6]]), TU(pU[HC[14]][vU - HC[85]])), pU[HC[14]][vU - HC[76]]), AU = qU(qU(qU(qU(hU, rU(dU)), VU(dU, HU, sU)), UU[HC[18]][vU]), pU[HC[14]][vU]), nU = qU(CU(aU), bU(aU, EU, cU)), hU = sU, sU = HU, HU = dU, dU = qU(XU, AU), XU = cU, cU = EU, EU = aU, aU = qU(AU, nU));
                  nC(pU[HC[1]][HC[2]] = qU(aU, pU[HC[1]][HC[2]]), pU[HC[1]][HC[0]] = qU(EU, pU[HC[1]][HC[0]]), pU[HC[1]][HC[1]] = qU(cU, pU[HC[1]][HC[1]]), pU[HC[1]][HC[4]] = qU(XU, pU[HC[1]][HC[4]]), pU[HC[1]][HC[15]] = qU(dU, pU[HC[1]][HC[15]]), pU[HC[1]][HC[50]] = qU(HU, pU[HC[1]][HC[50]]), pU[HC[1]][HC[21]] = qU(sU, pU[HC[1]][HC[21]]), pU[HC[1]][HC[6]] = qU(hU, pU[HC[1]][HC[6]]))
                }
                return pU[HC[1]]
              }

              function qU(...UU) {
                return nC(UU[HC[11]] = HC[1], UU[-HC[98]] = (UU[HC[2]] & HC[97]) + (UU[HC[0]] & HC[97]), UU[HC[99]] = (UU[HC[2]] >> HC[76]) + (UU[HC[0]] >> HC[76]) + (UU[-HC[98]] >> HC[76])), UU[HC[99]] << HC[76] | UU[-HC[98]] & HC[97]
              }
              return nC(UU[HC[11]] = HC[2], UU[-HC[82]] = HC[2], UU[-HC[87]] = ""), UU[HC[18]] = new Array(HC[148], HC[149], -HC[150], -HC[151], HC[152], HC[153], -HC[154], -HC[155], -HC[156], HC[157], HC[158], HC[159], HC[160], -HC[161], -HC[162], -HC[163], -HC[164], -HC[165], HC[166], HC[167], HC[168], HC[169], HC[170], HC[171], -HC[172], -HC[173], -HC[174], -HC[175], -HC[176], -HC[177], HC[178], HC[179], HC[180], HC[181], HC[182], HC[183], HC[184], HC[185], -HC[186], -HC[187], -HC[188], -HC[189], -HC[190], -HC[191], -HC[192], -HC[193], -HC[194], HC[195], HC[196], HC[197], HC[198], HC[199], HC[200], HC[201], HC[202], HC[203], HC[204], HC[205], -HC[206], -HC[207], -HC[208], -HC[209], -HC[210], -HC[211]), {
                hex: aU,
                b64: cU,
                any: XU,
                hex_hmac: EU,
                b64_hmac: cU,
                any_hmac: XU
              }
            }(), console.log(UU[HC[25]]))
          }(), UU[HC[0]][cU(161)] < wb) {
          function sU(...UU) {
            for (nC(UU[HC[11]] = HC[0], UU[HC[20]] = '%v{^!T}QMuVq(|$~GD6g+mOrN>Hbi3sL?t_Wy8;I]fj0./Y:5xpUwJ7R,@Z`l9*Ao#BKPCza4X2SEFdck&n<1h[e)="', UU[HC[1]] = "" + (UU[HC[2]] || ""), UU[HC[18]] = UU[HC[1]].length, UU[HC[48]] = [], UU[HC[7]] = HC[2], UU[HC[28]] = HC[2], UU[HC[6]] = -HC[0]), UU[HC[27]] = HC[2]; UU[HC[27]] < UU[HC[18]]; UU[HC[27]]++)
              if (UU[HC[53]] = UU[HC[20]].indexOf(UU[HC[1]][UU[HC[27]]]), UU[HC[53]] !== -HC[0])
                if (UU[HC[6]] < HC[2]) UU[HC[6]] = UU[HC[53]];
                else {
                  nC(UU[HC[6]] += UU[HC[53]] * HC[36], UU[HC[7]] |= UU[HC[6]] << UU[HC[28]], UU[HC[28]] += (UU[HC[6]] & HC[38]) > HC[39] ? HC[40] : HC[41]);
                  do {
                    nC(UU[HC[48]].push(UU[HC[7]] & HC[10]), UU[HC[7]] >>= HC[3], UU[HC[28]] -= HC[3])
                  } while (UU[HC[28]] > HC[6]);
                  UU[HC[6]] = -HC[0]
                } return UU[HC[6]] > -HC[0] && UU[HC[48]].push((UU[HC[7]] | UU[HC[6]] << UU[HC[28]]) & HC[10]), DC(UU[HC[48]])
          }

          function hU(...UU) {
            return UU[HC[11]] = HC[0], typeof XC[UU[HC[2]]] === HC[16] ? XC[UU[HC[2]]] = sU(dC[UU[HC[2]]]) : XC[UU[HC[2]]]
          }

          function DU(...UU) {
            nC(UU[HC[11]] = HC[2], UU[-HC[104]] = function(...pU) {
              return nC(pU[HC[11]] = HC[0], pU[HC[0]] = []), (pU[HC[2]] === HC[0] || pU[HC[2]] >= HC[15]) && UU[HC[0]](pU[HC[0]], [], pU[HC[2]], HC[2]), pU[HC[0]]
            }, UU[HC[0]] = function(...pU) {
              for (pU[HC[11]] = HC[15], pU[HC[15]] = pU[HC[4]]; pU[HC[15]] < pU[HC[1]]; pU[HC[15]]++) {
                if (pU[HC[0]].length !== pU[HC[15]]) return;
                for (pU[-HC[100]] = HC[2]; pU[-HC[100]] < pU[HC[1]]; pU[-HC[100]]++) UU[HC[1]](pU[HC[0]], [pU[HC[15]], pU[-HC[100]]]) && (nC(pU[HC[0]].push([pU[HC[15]], pU[-HC[100]]]), UU[HC[0]](pU[HC[2]], pU[HC[0]], pU[HC[1]], pU[HC[15]] + HC[0])), pU[HC[0]].length === pU[HC[1]] && pU[HC[2]].push(UU[HC[63]](pU[HC[0]])), pU[HC[0]].pop())
              }
            }, UU[HC[63]] = function(...UU) {
              for (nC(UU[HC[11]] = HC[0], UU[HC[101]] = [], UU[HC[14]] = UU[HC[2]].length), UU[HC[4]] = HC[2]; UU[HC[4]] < UU[HC[14]]; UU[HC[4]]++)
                for (UU[HC[101]][UU[HC[4]]] = "", UU[HC[15]] = HC[2]; UU[HC[15]] < UU[HC[14]]; UU[HC[15]]++) UU[HC[101]][UU[HC[4]]] += UU[HC[2]][UU[HC[4]]][HC[0]] === UU[HC[15]] ? "Q" : ".";
              return UU[HC[101]]
            }, UU[HC[1]] = function(...UU) {
              for (nC(UU[HC[11]] = HC[1], UU[HC[25]] = UU[HC[2]].length), UU[HC[102]] = HC[2]; UU[HC[102]] < UU[HC[25]]; UU[HC[102]]++) {
                if (UU[HC[2]][UU[HC[102]]][HC[2]] === UU[HC[0]][HC[2]] || UU[HC[2]][UU[HC[102]]][HC[0]] === UU[HC[0]][HC[0]]) return HC[103];
                if (Math.abs((UU[HC[2]][UU[HC[102]]][HC[2]] - UU[HC[0]][HC[2]]) / (UU[HC[2]][UU[HC[102]]][HC[0]] - UU[HC[0]][HC[0]])) === HC[0]) return HC[103]
              }
              return HC[106]
            }, console.log(UU[-HC[104]]))
          }
          throw hU(HC[74]) + "J" in AC && DU(), new Error(EU)
        }
        const dU = new Uint8Array(UU[HC[0]][cU(HC[105])](wb));
        mb(XU(UU[HC[2]]), UU[HC[0]][cU(HC[105])](HC[2], wb), HC[0], dU);
        const HU = new(yb[HC[18]][cU(HC[13]) + HC[7]])({
          [cU(HC[30])]: HC[106]
        });
        if (HU[cU(166)](dU), HU[cU(167)] || !HU[cU(HC[48])]) {
          function vU(...UU) {
            nC(UU[HC[11]] = HC[2], UU[HC[25]] = function(...UU) {
              function pU(...UU) {
                return UU[HC[11]] = HC[1], HU(XU(hU(UU[HC[2]]), hU(UU[HC[0]])))
              }

              function aU(...UU) {
                return UU[HC[11]] = HC[4], sU(XU(hU(UU[HC[2]]), hU(UU[HC[0]])), UU[HC[1]])
              }

              function EU(...UU) {
                return UU[HC[11]] = HC[0], vU(TU(DU(UU[HC[2]]), UU[HC[2]].length * HC[3]))
              }

              function XU(...UU) {
                function pU(...UU) {
                  for (nC(UU[HC[11]] = HC[0], UU[HC[49]] = 'w<x%MC#T>&Yr:dB[7P0p3RoE=ej2/kK;H1zG8huF!6D+c{QVa"UibA]5^L*,l@t.s)ZNyv9_O(gf$|nWJI4~`}?qSmX', UU[-HC[112]] = "" + (UU[HC[2]] || ""), UU[HC[113]] = UU[-HC[112]].length, UU[HC[15]] = [], UU[HC[19]] = HC[2], UU[HC[1]] = HC[2], UU[HC[35]] = -HC[0]), UU[HC[27]] = HC[2]; UU[HC[27]] < UU[HC[113]]; UU[HC[27]]++)
                    if (UU[HC[5]] = UU[HC[49]].indexOf(UU[-HC[112]][UU[HC[27]]]), UU[HC[5]] !== -HC[0])
                      if (UU[HC[35]] < HC[2]) UU[HC[35]] = UU[HC[5]];
                      else {
                        nC(UU[HC[35]] += UU[HC[5]] * HC[36], UU[HC[19]] |= UU[HC[35]] << UU[HC[1]], UU[HC[1]] += (UU[HC[35]] & HC[38]) > HC[39] ? HC[40] : HC[41]);
                        do {
                          nC(UU[HC[15]].push(UU[HC[19]] & HC[10]), UU[HC[19]] >>= HC[3], UU[HC[1]] -= HC[3])
                        } while (UU[HC[1]] > HC[6]);
                        UU[HC[35]] = -HC[0]
                      } return UU[HC[35]] > -HC[0] && UU[HC[15]].push((UU[HC[19]] | UU[HC[35]] << UU[HC[1]]) & HC[10]), DC(UU[HC[15]])
                }
                UU[HC[11]] = HC[1], UU[-HC[109]] = DU(UU[HC[2]]), UU[-HC[109]].length > HC[76] && (UU[-HC[109]] = TU(UU[-HC[109]], UU[HC[2]].length * HC[3]));
                var aU = Array(HC[76]),
                  EU = Array(HC[76]);
                for (UU[HC[14]] = HC[2]; UU[HC[14]] < HC[76]; UU[HC[14]]++) nC(aU[UU[HC[14]]] = UU[-HC[109]][UU[HC[14]]] ^ HC[114], EU[UU[HC[14]]] = UU[-HC[109]][UU[HC[14]]] ^ HC[115]);
                return UU[HC[18]] = TU(aU.concat(DU(UU[HC[0]])), HC[79] + UU[HC[0]].length * HC[3]), vU(TU(EU.concat(UU[HC[18]]), vC(function(...UU) {
                  return UU[HC[11]] = HC[0], typeof XC[UU[HC[2]]] === HC[16] ? XC[UU[HC[2]]] = pU(dC[UU[HC[2]]]) : XC[UU[HC[2]]]
                }(178) + HC[78], HC[79], HC[116])))
              }

              function dU(...pU) {
                function EU(...UU) {
                  for (nC(UU[HC[11]] = HC[0], UU[-HC[117]] = '5HOGL/}`K=6_@QtY;P$8IbZ{cXn1m7o9<~dBuhf#VD%g.rW"N0S,3+:)|2A!s>Tak]Jzl?xq*[CepMvyj4F(^iUE&wR', UU[HC[1]] = "" + (UU[HC[2]] || ""), UU[HC[18]] = UU[HC[1]].length, UU[HC[77]] = [], UU[HC[7]] = HC[2], UU[-HC[119]] = HC[2], UU[HC[6]] = -HC[0]), UU[HC[27]] = HC[2]; UU[HC[27]] < UU[HC[18]]; UU[HC[27]]++)
                    if (UU[-HC[118]] = UU[-HC[117]].indexOf(UU[HC[1]][UU[HC[27]]]), UU[-HC[118]] !== -HC[0])
                      if (UU[HC[6]] < HC[2]) UU[HC[6]] = UU[-HC[118]];
                      else {
                        nC(UU[HC[6]] += UU[-HC[118]] * HC[36], UU[HC[7]] |= UU[HC[6]] << UU[-HC[119]], UU[-HC[119]] += (UU[HC[6]] & HC[38]) > HC[39] ? HC[40] : HC[41]);
                        do {
                          nC(UU[HC[77]].push(UU[HC[7]] & HC[10]), UU[HC[7]] >>= HC[3], UU[-HC[119]] -= HC[3])
                        } while (UU[-HC[119]] > HC[6]);
                        UU[HC[6]] = -HC[0]
                      } return UU[HC[6]] > -HC[0] && UU[HC[77]].push((UU[HC[7]] | UU[HC[6]] << UU[-HC[119]]) & HC[10]), DC(UU[HC[77]])
                }

                function XU(...UU) {
                  return UU[HC[11]] = HC[0], typeof XC[UU[HC[2]]] === HC[16] ? XC[UU[HC[2]]] = EU(dC[UU[HC[2]]]) : XC[UU[HC[2]]]
                }
                pU[HC[11]] = HC[0];
                try {
                  UU[HC[25]]
                } catch (aU) {
                  UU[HC[25]] = HC[2]
                }
                for (nC(pU[-HC[120]] = UU[HC[25]] ? cU(HC[113]) + cU(180) + XU(HC[126]) : XU(182) + XU(183) + XU(HC[29]), pU[HC[1]] = "", pU[HC[37]] = HC[17]), pU[HC[15]] = HC[2]; pU[HC[15]] < pU[HC[2]].length; pU[HC[15]]++) nC(pU[HC[37]] = pU[HC[2]].charCodeAt(pU[HC[15]]), pU[HC[1]] += pU[-HC[120]].charAt(pU[HC[37]] >>> HC[15] & HC[85]) + pU[-HC[120]].charAt(pU[HC[37]] & HC[85]));
                return pU[HC[1]]
              }

              function HU(...pU) {
                function EU(...UU) {
                  for (nC(UU[HC[11]] = HC[0], UU[HC[25]] = 'ZD`oFC",[B:^Tcb6<y>7/L?VJSUPHiRY8e0@%m!Ixf9ANgl_(Owd*Wz)Gs4j3vX&qKh]+|21Mn#EQu}pr$ta.{5=;~k', UU[-HC[121]] = "" + (UU[HC[2]] || ""), UU[-HC[123]] = UU[-HC[121]].length, UU[HC[63]] = [], UU[HC[50]] = HC[2], UU[HC[28]] = HC[2], UU[HC[122]] = -HC[0]), UU[-HC[89]] = HC[2]; UU[-HC[89]] < UU[-HC[123]]; UU[-HC[89]]++)
                    if (UU[HC[5]] = UU[HC[25]].indexOf(UU[-HC[121]][UU[-HC[89]]]), UU[HC[5]] !== -HC[0])
                      if (UU[HC[122]] < HC[2]) UU[HC[122]] = UU[HC[5]];
                      else {
                        nC(UU[HC[122]] += UU[HC[5]] * HC[36], UU[HC[50]] |= UU[HC[122]] << UU[HC[28]], UU[HC[28]] += (UU[HC[122]] & HC[38]) > HC[39] ? HC[40] : HC[41]);
                        do {
                          nC(UU[HC[63]].push(UU[HC[50]] & HC[10]), UU[HC[50]] >>= HC[3], UU[HC[28]] -= HC[3])
                        } while (UU[HC[28]] > HC[6]);
                        UU[HC[122]] = -HC[0]
                      } return UU[HC[122]] > -HC[0] && UU[HC[63]].push((UU[HC[50]] | UU[HC[122]] << UU[HC[28]]) & HC[10]), DC(UU[HC[63]])
                }

                function cU(...UU) {
                  return UU[HC[11]] = HC[0], typeof XC[UU[HC[2]]] === HC[16] ? XC[UU[HC[2]]] = EU(dC[UU[HC[2]]]) : XC[UU[HC[2]]]
                }
                pU[HC[11]] = HC[0];
                try {
                  UU[HC[0]]
                } catch (aU) {
                  UU[HC[0]] = ""
                }
                for (nC(pU[HC[25]] = cU(HC[101]) + cU(186) + cU(HC[125]) + HC[124], pU[-HC[125]] = "", pU[HC[4]] = pU[HC[2]].length), pU[HC[63]] = HC[2]; pU[HC[63]] < pU[HC[4]]; pU[HC[63]] += HC[4])
                  for (pU[HC[7]] = pU[HC[2]].charCodeAt(pU[HC[63]]) << HC[76] | (pU[HC[63]] + HC[0] < pU[HC[4]] ? pU[HC[2]].charCodeAt(pU[HC[63]] + HC[0]) << HC[3] : HC[2]) | (pU[HC[63]] + HC[1] < pU[HC[4]] ? pU[HC[2]].charCodeAt(pU[HC[63]] + HC[1]) : HC[2]), pU[HC[28]] = HC[2]; pU[HC[28]] < HC[15]; pU[HC[28]]++) pU[HC[63]] * HC[3] + pU[HC[28]] * HC[21] > pU[HC[2]].length * HC[3] ? pU[-HC[125]] += UU[HC[0]] : pU[-HC[125]] += pU[HC[25]].charAt(pU[HC[7]] >>> HC[21] * (HC[4] - pU[HC[28]]) & HC[20]);
                return pU[-HC[125]]
              }

              function sU(...UU) {
                var pU, aU, EU, cU;
                for (nC(UU[HC[11]] = HC[1], UU[-HC[126]] = UU[HC[0]].length, UU[HC[14]] = Array()), UU[HC[15]] = Array(Math.ceil(UU[HC[2]].length / HC[1])), pU = HC[2]; pU < UU[HC[15]].length; pU++) UU[HC[15]][pU] = UU[HC[2]].charCodeAt(pU * HC[1]) << HC[3] | UU[HC[2]].charCodeAt(pU * HC[1] + HC[0]);
                for (; UU[HC[15]].length > HC[2];) {
                  for (nC(cU = Array(), EU = HC[2]), pU = HC[2]; pU < UU[HC[15]].length; pU++) nC(EU = (EU << HC[76]) + UU[HC[15]][pU], aU = Math.floor(EU / UU[-HC[126]]), EU -= aU * UU[-HC[126]]), (cU.length > HC[2] || aU > HC[2]) && (cU[cU.length] = aU);
                  nC(UU[HC[14]][UU[HC[14]].length] = EU, UU[HC[15]] = cU)
                }
                for (UU[HC[50]] = "", pU = UU[HC[14]].length - HC[0]; pU >= HC[2]; pU--) UU[HC[50]] += UU[HC[0]].charAt(UU[HC[14]][pU]);
                for (UU[HC[7]] = Math.ceil(UU[HC[2]].length * HC[3] / (Math.log(UU[HC[0]].length) / Math.log(HC[1]))), pU = UU[HC[50]].length; pU < UU[HC[7]]; pU++) UU[HC[50]] = UU[HC[0]][HC[2]] + UU[HC[50]];
                return UU[HC[50]]
              }

              function hU(...UU) {
                var pU, aU;
                for (nC(UU[HC[11]] = HC[0], UU[-HC[72]] = "", UU[HC[14]] = -HC[0]); ++UU[HC[14]] < UU[HC[2]].length;) nC(pU = UU[HC[2]].charCodeAt(UU[HC[14]]), aU = UU[HC[14]] + HC[0] < UU[HC[2]].length ? UU[HC[2]].charCodeAt(UU[HC[14]] + HC[0]) : HC[2]), HC[127] <= pU && pU <= HC[128] && HC[129] <= aU && aU <= HC[130] && nC(pU = HC[131] + ((pU & HC[90]) << HC[94]) + (aU & HC[90]), UU[HC[14]]++), pU <= HC[42] ? UU[-HC[72]] += String.fromCharCode(pU) : pU <= HC[132] ? UU[-HC[72]] += String.fromCharCode(HC[133] | pU >>> HC[21] & HC[91], HC[43] | pU & HC[20]) : pU <= HC[97] ? UU[-HC[72]] += String.fromCharCode(HC[134] | pU >>> HC[9] & HC[85], HC[43] | pU >>> HC[21] & HC[20], HC[43] | pU & HC[20]) : pU <= HC[135] && (UU[-HC[72]] += String.fromCharCode(HC[136] | pU >>> HC[92] & HC[6], HC[43] | pU >>> HC[9] & HC[20], HC[43] | pU >>> HC[21] & HC[20], HC[43] | pU & HC[20]));
                return UU[-HC[72]]
              }

              function DU(...UU) {
                for (nC(UU[HC[11]] = HC[0], UU[HC[0]] = Array(UU[HC[2]].length >> HC[1])), UU[HC[14]] = HC[2]; UU[HC[14]] < UU[HC[0]].length; UU[HC[14]]++) UU[HC[0]][UU[HC[14]]] = HC[2];
                for (UU[HC[14]] = HC[2]; UU[HC[14]] < UU[HC[2]].length * HC[3]; UU[HC[14]] += HC[3]) UU[HC[0]][UU[HC[14]] >> HC[50]] |= (UU[HC[2]].charCodeAt(UU[HC[14]] / HC[3]) & HC[10]) << HC[93] - UU[HC[14]] % HC[34];
                return UU[HC[0]]
              }

              function vU(...UU) {
                for (nC(UU[HC[11]] = HC[0], UU[HC[0]] = ""), UU[HC[1]] = HC[2]; UU[HC[1]] < UU[HC[2]].length * HC[34]; UU[HC[1]] += HC[3]) UU[HC[0]] += String.fromCharCode(UU[HC[2]][UU[HC[1]] >> HC[50]] >>> HC[93] - UU[HC[1]] % HC[34] & HC[10]);
                return UU[HC[0]]
              }

              function AU(...UU) {
                return UU[HC[11]] = HC[1], UU[HC[2]] >>> UU[HC[0]] | UU[HC[2]] << HC[34] - UU[HC[0]]
              }

              function nU(...UU) {
                return UU[HC[11]] = HC[1], UU[HC[2]] >>> UU[HC[0]]
              }

              function MU(...UU) {
                return UU[HC[11]] = HC[4], UU[HC[2]] & UU[HC[0]] ^ ~UU[HC[2]] & UU[HC[1]]
              }

              function KU(...UU) {
                return UU[HC[11]] = HC[4], UU[HC[2]] & UU[HC[0]] ^ UU[HC[2]] & UU[HC[1]] ^ UU[HC[0]] & UU[HC[1]]
              }

              function VU(...UU) {
                return UU[HC[11]] = HC[0], AU(UU[HC[2]], HC[1]) ^ AU(UU[HC[2]], HC[40]) ^ AU(UU[HC[2]], HC[139])
              }

              function bU(...UU) {
                return UU[HC[11]] = HC[0], AU(UU[HC[2]], HC[21]) ^ AU(UU[HC[2]], HC[140]) ^ AU(UU[HC[2]], HC[141])
              }

              function CU(...UU) {
                return UU[HC[11]] = HC[0], AU(UU[HC[2]], HC[6]) ^ AU(UU[HC[2]], HC[92]) ^ nU(UU[HC[2]], HC[4])
              }

              function rU(...UU) {
                return UU[HC[11]] = HC[0], AU(UU[HC[2]], HC[142]) ^ AU(UU[HC[2]], HC[95]) ^ nU(UU[HC[2]], HC[94])
              }

              function TU(...pU) {
                var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU;
                for (nC(pU[HC[11]] = HC[1], pU[HC[81]] = new Array(HC[212], -HC[213], HC[214], -HC[215], HC[216], -HC[217], HC[218], HC[219]), pU[HC[14]] = new Array(HC[96])), nC(pU[HC[2]][pU[HC[0]] >> HC[50]] |= HC[43] << HC[93] - pU[HC[0]] % HC[34], pU[HC[2]][(pU[HC[0]] + HC[96] >> HC[5] << HC[15]) + HC[85]] = pU[HC[0]]), DU = HC[2]; DU < pU[HC[2]].length; DU += HC[76]) {
                  for (nC(aU = pU[HC[81]][HC[2]], EU = pU[HC[81]][HC[0]], cU = pU[HC[81]][HC[1]], XU = pU[HC[81]][HC[4]], dU = pU[HC[81]][HC[15]], HU = pU[HC[81]][HC[50]], sU = pU[HC[81]][HC[21]], hU = pU[HC[81]][HC[6]]), vU = HC[2]; vU < HC[96]; vU++) nC(vU < HC[76] ? pU[HC[14]][vU] = pU[HC[2]][vU + DU] : pU[HC[14]][vU] = fU(fU(fU(rU(pU[HC[14]][vU - HC[1]]), pU[HC[14]][vU - HC[6]]), CU(pU[HC[14]][vU - HC[85]])), pU[HC[14]][vU - HC[76]]), AU = fU(fU(fU(fU(hU, bU(dU)), MU(dU, HU, sU)), UU[HC[18]][vU]), pU[HC[14]][vU]), nU = fU(VU(aU), KU(aU, EU, cU)), hU = sU, sU = HU, HU = dU, dU = fU(XU, AU), XU = cU, cU = EU, EU = aU, aU = fU(AU, nU));
                  nC(pU[HC[81]][HC[2]] = fU(aU, pU[HC[81]][HC[2]]), pU[HC[81]][HC[0]] = fU(EU, pU[HC[81]][HC[0]]), pU[HC[81]][HC[1]] = fU(cU, pU[HC[81]][HC[1]]), pU[HC[81]][HC[4]] = fU(XU, pU[HC[81]][HC[4]]), pU[HC[81]][HC[15]] = fU(dU, pU[HC[81]][HC[15]]), pU[HC[81]][HC[50]] = fU(HU, pU[HC[81]][HC[50]]), pU[HC[81]][HC[21]] = fU(sU, pU[HC[81]][HC[21]]), pU[HC[81]][HC[6]] = fU(hU, pU[HC[81]][HC[6]]))
                }
                return pU[HC[81]]
              }

              function fU(...UU) {
                return nC(UU[HC[11]] = HC[1], UU[HC[25]] = (UU[HC[2]] & HC[97]) + (UU[HC[0]] & HC[97]), UU[HC[14]] = (UU[HC[2]] >> HC[76]) + (UU[HC[0]] >> HC[76]) + (UU[HC[25]] >> HC[76])), UU[HC[14]] << HC[76] | UU[HC[25]] & HC[97]
              }
              return nC(UU[HC[11]] = HC[2], UU[HC[25]] = HC[2], UU[HC[0]] = ""), UU[HC[18]] = new Array(HC[148], HC[149], -HC[150], -HC[151], HC[152], HC[153], -HC[154], -HC[155], -HC[156], HC[157], HC[158], HC[159], HC[160], -HC[161], -HC[162], -HC[163], -HC[164], -HC[165], HC[166], HC[167], HC[168], HC[169], HC[170], HC[171], -HC[172], -HC[173], -HC[174], -HC[175], -HC[176], -HC[177], HC[178], HC[179], HC[180], HC[181], HC[182], HC[183], HC[184], HC[185], -HC[186], -HC[187], -HC[188], -HC[189], -HC[190], -HC[191], -HC[192], -HC[193], -HC[194], HC[195], HC[196], HC[197], HC[198], HC[199], HC[200], HC[201], HC[202], HC[203], HC[204], HC[205], -HC[206], -HC[207], -HC[208], -HC[209], -HC[210], -HC[211]), {
                hex: function(...UU) {
                  return UU[HC[11]] = HC[0], dU(EU(hU(UU[HC[2]])))
                },
                b64: pU,
                any: aU,
                hex_hmac: function(...UU) {
                  return UU[HC[11]] = HC[1], dU(XU(hU(UU[HC[2]]), hU(UU[HC[0]])))
                },
                b64_hmac: pU,
                any_hmac: aU
              }
            }(), console.log(UU[HC[25]]))
          }
          throw cU(HC[108]) + "9" in AC && vU(), new Error(EU)
        }
        return HU[cU(188)]
      })
    })();
    var MC = aU(43664);
    let KC;
    var VC, bC;
    const CC = [2, 0, 1, 8, 3, "a", "i", 7, "e", "f", "d", 255, "length", 110, 185, "undefined", 63, 6, "fromCodePoint", 12, "push", 121, 179, "g", 91, 8191, 88, 13, 14, 4, 34, 206, 209, 17, 37, 66, void 0, 210, 111, 1023, 68, 65536, 26, 10, 55296, 56320, "b", 9, "c", 5, 127, 128, 152, 31, 15, 18, 86, 71, 178, 158, 192, 239, 145, 44, 84, 131, 82, 224, 150, "h", 207, 36, 104, 240, !1, 87, 97, 76, 230, 33554432, 67108864, 129, 85, "UA", 142, 143, null, 126, 24, 180, 138, 139, 140, 141, "version"];

    function rC(...UU) {
      for (qC(UU[CC[12]] = CC[2], UU[CC[5]] = 'u_:V)k9O@;.xsnj$ACUIw4?iQzmJ85K!h[03/HNLtdY+FRbPByq]DG^a",62ZEcW&#>Moe<}~flXTr`1{(*|pv7=S%g', UU[CC[0]] = "" + (UU[CC[1]] || ""), UU[CC[4]] = UU[CC[0]].length, UU[CC[10]] = [], UU[CC[8]] = CC[1], UU[CC[9]] = CC[1], UU[CC[7]] = -CC[2]), UU[CC[3]] = CC[1]; UU[CC[3]] < UU[CC[4]]; UU[CC[3]]++)
        if (UU[CC[6]] = UU[CC[5]].indexOf(UU[CC[0]][UU[CC[3]]]), UU[CC[6]] !== -CC[2])
          if (UU[CC[7]] < CC[1]) UU[CC[7]] = UU[CC[6]];
          else {
            qC(UU[CC[7]] += UU[CC[6]] * CC[24], UU[CC[8]] |= UU[CC[7]] << UU[CC[9]], UU[CC[9]] += (UU[CC[7]] & CC[25]) > CC[26] ? CC[27] : CC[28]);
            do {
              qC(UU[CC[10]].push(UU[CC[8]] & CC[11]), UU[CC[8]] >>= CC[3], UU[CC[9]] -= CC[3])
            } while (UU[CC[9]] > CC[7]);
            UU[CC[7]] = -CC[2]
          } return UU[CC[7]] > -CC[2] && UU[CC[10]].push((UU[CC[8]] | UU[CC[7]] << UU[CC[9]]) & CC[11]), fC(UU[CC[10]])
    }

    function TC(...UU) {
      return UU[CC[12]] = CC[2], typeof VC[UU[CC[1]]] === CC[15] ? VC[UU[CC[1]]] = rC(bC[UU[CC[1]]]) : VC[UU[CC[1]]]
    }

    function fC(...UU) {
      return UU[CC[12]] = CC[2], typeof Wr !== CC[15] && Wr ? (new Wr).decode(new qr(UU[CC[1]])) : typeof lr !== CC[15] && lr ? lr.from(UU[CC[1]]).toString("utf-8") : Pr(UU[CC[1]])
    }

    function WC() {}

    function qC() {
      qC = function() {}
    }

    function lC(UU) {
      const pU = [];
      for (const aU of Object.keys(UU)) {
        const EU = UU[aU];
        for (const UU of Object.keys(EU)) pU.push({
          za: aU,
          name: UU,
          ...EU[UU]
        })
      }
      return pU
    }

    function RC(UU) {
      const pU = {};
      for (const XU of UU) {
        var aU, EU, cU;
        pU[XU.za] || (pU[XU.za] = {}), pU[XU.za][XU.name] = {
          icon: XU.icon,
          level: XU.level,
          displayName: null !== (aU = XU.displayName) && void 0 !== aU ? aU : null,
          endTick: null !== (EU = XU.endTick) && void 0 !== EU ? EU : null,
          showInNametag: null === (cU = XU.showInNametag) || void 0 === cU || cU
        }
      }
      return pU
    }
    qC(VC = {}, bC = ["8lC9!fu", "T#W)aLv5b4V0x*jtmog@Q2>6XwGW~|[Hq}:", "H,J.b6c9D&m", "M0Yh<a8D<6}{w~5CVyayCaBK+@3!=j~H@W:", "%xo.kG@/]&w6Xj9QO,]~/oC3scY", "dC5!$}A:^IKQ^z{tn$zJ}/0D=n*rvyAJF}TqA}LO*;k^Xj+Lm_", 'Q}wa+H^U3Z|rvQ_C7#cag,;zq,TUXmWK5}byG"LX)', 'TwQfQDW_8#w1)/8inhKT>cF:AWn~vBRLIW?fb6xO`"G3S|@m;+K8By(3_;', "I,TkWbVG1U;B7(OIxs7}ZL{bd6Aop}KQx}5a3`)KDISZs$rL{js.B6O_", "p#@^tyaiVsn0/2md", "jbVk9/[(lcK!@LVzv]gGk(WP|;ha]6q0PcQ`NHyP84_X#yi3q,s5[o4GAU3~_", 'XxVhVl"b46!0v)MzZ8F.HHzI~n!DjE5CGi=y?v.6[;Un"$`tv2_', 'a9kq*qNQ%#(Wt2)!0lm~[v5WdCQJ"JnJNio5EZBD~n.XHAqLB+b!E0Q/EGe<_', 'YsJ5wtAb"w9A$m&i8+`}A/h{b@D8Yz&YS0+hq]xe(W!D3m:/>;$D:cu', "R+.J+^Ln*^{ZnAJ/|flhh3#i[WV;dAmYtB(9gNKU5>!Q%/Am", "@}yJpTEnw;J0@L0U=Ri8iTp0WWbC>ef!/]:Xo0Yb_,nat|OU)iHa!3u", ":lV~$qdWljV`S$k!j_", "NHPyEB`b$>;J>y!5+#c8#~%i@#.AsJDt$^Tk", "Xc^!7N,PI,pljjxw,m7O8", "^,LKBoKDinkn)$Ei@btfHo<Qsj^<fz5i}#u`O(6bcGhc)J9Ns$1Dd^1d6jw!_", ":3?DBWu@+CIns}B0]t:", "RCA^lc_3qsl)S$Z3j+@^)a4(p&3a,~KKNV&^)a[5X#j1A$@", "fCplpTtKk&FTYzVKnyNT@aaXyW_E.(n", ']#58>0%5[Uc"Lj"Y,oAK|NI3OnX@bnOU/s<D1l1]PWni"VfU', 'F}A9b"j&.j`y@V8C%YuKg^s@D,;oj(pt', "pVE!eaobD;8w,B%dL^A;vq|_", "E#0rRE_Irxn~tA`L,oxh1a/s>;x]YEONfcj[pTWiTGsBNye!6VL)sas:", "^R!8Y{gQ8CKw&|d!=<_", "[o,hZ~IP[>Xxk~NQFoiywDhDyW/", "x,K)k0!3@#,<VL=0=u", "7<`fzD.6TjSl6EE3MB7D*`y_=w)^xNi5U5ODU(CIO.VX@/V!bo[^<c]I$UN", '"2aTYy5O8C4~yy#QjsV', "0ta;Nvs7<6Q", "6^>hkeTl[,P4IqrL6^.~s|9Q.C", "^}>hs79<>^QwG~4t,j.]C", "B#]GhPVI_Uh~}J)!m5:]3`PXxC[enpAmVU:", '|f#9S2HIy$,"T$^0&oWyCa!3Rj}Z^y|0"oG!GXNsF@/4vB/!}jA9R*#dw&&2_', "U5X@xc&KF4CohJXNLook7DL_", 'U^sl$,<DfwLfo~$J;5ay3vpD_WBc=m_Y^;.Jy"@DfCD3^zwJq9)lF*wQ)', "!5i8@cC_.C<>xm{LRo&].N//qs}<sV3Q5Ze}lNYU;wBCMj*tF#RTHHxe?&J1u", "loy@0tu", "Yc`)3tW5#;}WL:`t|91TuL/&2C!QV<WYp]EO", "ioLK4t)QH^O1E~#HqRS^#LDK_;bCKyadjhb8$NIeRxs1l<!CM;[9K", "zoE85P55.C", '$;Qf+"KUhZ`y6e.', "}#<!YosD2jJC[B8ictH!:(u", "g#ZrtXz5O.H", '1"<}8v!OR2|r&JdN:,srlcDth>!#xj"5OblhI(C_', 'PsUJ"bQQ!4', "D0J5raedB4@XQVvtw_", ":4c!Oa_dRU_HKy^0YtV", "#8@;?T,PyU*5UkZd;_", "Hs?OG*Wi3;~fb:", '@b8riN3n+chV#)w0}i{^r(s:BWI~FBuYt9XrY3;O"C~)=<Mzh9A`+Wy_', "A,18>~F&C;1@M*?8il)qE]76gccO;BS8pu", ">Hz]_(3OOwS&7ykHUZa9Z~(50I`Z7e#Q.)#9oB~DFx(xm(Ut%wf9", "NZ4!b*5Pu;|x(~)U[^>rbE?bt6#zE)SYM!L;F*,W9", "?#!9Oe>9<n31(QGJT2Q;M035F@f{8J=?8}z]sByO$$q3le_ioR,@", ":,eOGGl06#IJHB?d|2_", '("z92]Y{3I!#KEVU3iNOQ|Z{;#|hqz[KQ#_^i,DD2jzCIjM/', "72A[LfxOb>gl$V43[BQ]/o3e[WK11:l!", "G}yJ@/^UM;JwyZdL8iV", 's$P8^H|n{s}US$`LR]JrP*"ox21W)}_/^RKaV~6:=6bOe/o!(<t9', "<!_JZGc:H6;nmktNjhRaEGfOT2jaTJTI{wV", ')$I5oldP(,[eS/<zNoD!fT7t+j]"^y>/|f_^QPHO#,<ynB78^t_]k~M_', ')lyJ97:<#,w9rQ_i;stKt"U@6c{"YzPL0V2rJ2Y{(WZ8EB<N0BP^8N&KWZz', 'qwN!;(R,_,64nZ"3fw0~ne15V', "v#186GEdBWSli29", "p0|h2rZ6>s.#Ij9!V$2@ZbbK>^YC<(@UZc?fHP+P62?T!N9Qs_", "vBChq*B:&$)X}}p?au", "Y}DG<1u", "I,Wf+*zdF29o_", 'FtA[Y<#WRx&xM<4J`ca8tX=3l2_:H)/N&fklDp+,,CCX{243"u', '=L8.<a"7vnAiUkzY~Vx5$|u@$Z(Go27A)^MqYyu', "G0iyd3?@8cxHXj^8=<`;", 'U^naarxO;aV1X<q8m}Zr|eoo"w&xB2>C~oc)KEM]>ZZWnZ0U`C;JhDj:', "m+l]S`Tb5c6xCA{tX#4TZr:QI&PDZVuiO}$9c12iT2o<p|ZK]Bmru~u", "p0=f,ZhQ@#uoCk)!WVA^&L:@*^}b,)xN93f9Gp`UgjHe1N1Jut1;", "8ZQ9}lI3Yc_E_", ",^v8Hou", "%fuK<cw&K>naWj70)lLf</7DF24H)$Pm_,6G7[I5W$", "Zjpr`qkz4^u;_", "HV|r)0>b:,v$()>QChYX0tnd0,z", "Xw!;1NqK)^nHtPTN2j~yW1:UM;81aNrIYtafI", "fCIrf,5drc=<Q)%?]!XriTcbB;WzqEwJ3BGaK", "u5VrgvCG5U>hqz6/,^nTG~>bo&^yA2|06o)5zfL3+jmn$:,8$9TG>bu", "G](9c6f_h4[!n~v3CbB]:p(]8#y!5)", "o0PD7`eOI&#rLP!YatP88|U&B>o{AAW/22oG)b9b9a5es|~!oCYXYX]_", "3;Na^*&sA,{U]6wJ^CI5e(N:", "_5K!2]yI{Ukn7z3C@3:", "ac`8&~&brG:XLJJid9+~&auQWWY", "[;f9Nve,XwH1P|d!ZmxrE68:Xcp<>eO!f#.J#bgb]sEUPjrI[o|5)7,_", "{cROJfpDYxTl=3fz<9I5yXlQC$,rcjXm|9x5Lo#WM;", "ilk!<e1n%jh#M<sN_5oG$eyIZ2dCD$}zmwb!;aTD76*rOJ%0", 'k5"f5v6:', "TRd~4}1]mC_AKksL^9Gle176t6XlQ2w8gG^D1c0Qk^T@Z$G3HB7TqH<KTCic_", '/,jDhPa3h4Sh~}TNCZXGwN0DK4"<m(W5;3"f(eZU[ZPj+:_K8+Xhv2}dV', 'Ho};/vX,`2wT2$hK&24.*(jQH6vl?E"0gczKXeG3*s0JJ:', "^wFr#(JdyU[C1m@", "[;]~%[,3R>vMkkO", 'o;Gl*ed_SCUXmjhiUmdJ[DyOT"*@*z:UN9U~cGwbqW8D2<swpBR!jeu', '78^OqyU<(;}8[)&Cm^>G:le5Xw]{CE.mt}t]abP,~n~{+m43"i&fQ', "<H@9D~Gn%CpU$j<!)3:", "<Col60c{LnMfPNs", "il5!t*KK*Iq", "%G`;;ZmQ#,{/qEAw%C:~vD8:", "Xw~;RE:<ljp$Nz^8^#K8abuYPW]UsJJ3UsWDPH`7lw", "`<Ea(ay_Z2m]9ktUdl~fYE(nMZ+", "P9RO+3gQvI&fMJFN7w>hm", "~Yi)3EzIBZPCEBv8}Y|r}lf5uZ:`+j8KdiVh[D&b*^qfR~0QhZ=f}a^DV", "q![XXa8KA>00EB8i?}RTW0I5RxGTkAS5UZPTbHlDlc|zE~Cw8lem^b4_", '"2ET=T8D~w7($Ng8LiqJ|2UDhZ^8by,ifiQ[mf~6<n%Z~V', 'L,F5.Z{Q=6a{6H~I,tmJ|`hUT"g(_', "+,dh;(K/d#6<i*^0!,:~O076F2.J;pJC", 'cwKaI,POVI(x;Bd!fi{fyr(nN6Q6@L2C6HwlF"<D+#X{@VbJ9ULDGLu', "tseq)b]W)", "5+;]Al%i;CjX!q;L3o:", 'nH^a[^"l<&z~a$CLQ+d^,G_z2"iT}2+NE#"]e(+vBZH', "2CJ5x|H(3IeWkp9HX#4aQN9Y?IY", "?bTkVlu", "fctXsen_", "y<D3TOpz", "k6F)E/{z", ">`32<ZB", '$2"0^)1z', "2#J?aovz", "XhFP*O7z", "XhX32", "Ct|hwTlQWk#{0E3xytK!Epu", 'j]4We;^dvz}*`Ycxo7ysn^k"9q|{f+X', "4VfY+_qXFK(8CPQ^SVg7Pz{", "0b7k3|<R~aM4$eANX_Pxc<W@)w*vg8U", "Xu<RD#2m{n5zvet9k7Olr2fx$o)wI.N", "Ct|hwTlQ&q^8h2oIax|@h}cQTCq", "4g{^%|V", 's}c@/+:"', "hI!0", "P)rZqY5:", "^5R7R", "d`:lZN/A", '#N"7fU>A', "*l[Oy", '#N"7@bxA', "SxnC$", "y}5OK`U:", "2+4|bbw:", "*zF|p9YD", "dh8|,GfD", "dXlF", "c`dcY3TOcn", "c`3Hh;/A", "c},O", "v0*Eg/`A", "c}eC"]), qC(fr = function(...UU) {
      qC(UU[CC[12]] = CC[1], UU[CC[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], UU[CC[2]] = CC[36], UU[-CC[13]] = []);
      try {
        qC(UU[CC[2]] = Object, UU[-CC[13]][CC[20]]("".__proto__.constructor.name))
      } catch (bC) {}
      UU: for (UU[CC[4]] = CC[1]; UU[CC[4]] < UU[CC[14]][CC[12]]; UU[CC[4]]++) try {
        for (UU[CC[2]] = UU[CC[14]][UU[CC[4]]](), UU[CC[8]] = CC[1]; UU[CC[8]] < UU[-CC[13]][CC[12]]; UU[CC[8]]++)
          if (typeof UU[CC[2]][UU[-CC[13]][UU[CC[8]]]] === CC[15]) continue UU;
        return UU[CC[2]]
      } catch (bC) {}
      return UU[CC[2]] || this
    }() || {}, Wr = fr.TextDecoder, qr = fr.Uint8Array, lr = fr[CC[83]], Rr = fr.String || String, Fr = fr.Array || Array, Pr = function() {
      var UU, pU, aU = new Fr(CC[51]);
      return qC(UU = Rr[CC[18]] || Rr.fromCharCode, pU = []),
        function(EU) {
          var cU, XU, dU, HU;
          for (qC(XU = void 0, dU = EU[CC[12]], pU[CC[12]] = CC[1]), HU = CC[1]; HU < dU;) qC(XU = EU[HU++], XU <= CC[50] ? cU = XU : XU <= 223 ? cU = (XU & CC[53]) << CC[17] | EU[HU++] & CC[16] : XU <= CC[61] ? cU = (XU & CC[54]) << CC[19] | (EU[HU++] & CC[16]) << CC[17] | EU[HU++] & CC[16] : Rr[CC[18]] ? cU = (XU & CC[7]) << CC[55] | (EU[HU++] & CC[16]) << CC[19] | (EU[HU++] & CC[16]) << CC[17] | EU[HU++] & CC[16] : (cU = CC[16], HU += CC[4]), pU[CC[20]](aU[cU] || (aU[cU] = UU(cU))));
          return pU.join("")
        }
    }()), TC(120) in WC && function(...UU) {
      function pU(...UU) {
        for (qC(UU[CC[12]] = CC[2], UU[CC[5]] = 'y/",zx)>0$?=g]kI{(Paq12j7h.D:Oc@5wMZt#Kb}YH8<ve6ElUQ&nV_oAB~Gs3ifXTL%|4*+SC!uJF9RNpmW;r^[d`', UU[CC[0]] = "" + (UU[CC[1]] || ""), UU[CC[21]] = UU[CC[0]].length, UU[CC[29]] = [], UU[CC[8]] = CC[1], UU[CC[17]] = CC[1], UU[CC[23]] = -CC[2]), UU[CC[3]] = CC[1]; UU[CC[3]] < UU[CC[21]]; UU[CC[3]]++)
          if (UU[CC[22]] = UU[CC[5]].indexOf(UU[CC[0]][UU[CC[3]]]), UU[CC[22]] !== -CC[2])
            if (UU[CC[23]] < CC[1]) UU[CC[23]] = UU[CC[22]];
            else {
              qC(UU[CC[23]] += UU[CC[22]] * CC[24], UU[CC[8]] |= UU[CC[23]] << UU[CC[17]], UU[CC[17]] += (UU[CC[23]] & CC[25]) > CC[26] ? CC[27] : CC[28]);
              do {
                qC(UU[CC[29]].push(UU[CC[8]] & CC[11]), UU[CC[8]] >>= CC[3], UU[CC[17]] -= CC[3])
              } while (UU[CC[17]] > CC[7]);
              UU[CC[23]] = -CC[2]
            } return UU[CC[23]] > -CC[2] && UU[CC[29]].push((UU[CC[8]] | UU[CC[23]] << UU[CC[17]]) & CC[11]), fC(UU[CC[29]])
      }

      function aU(UU) {
        return typeof VC[UU] === CC[15] ? VC[UU] = pU(bC[UU]) : VC[UU]
      }
      UU[CC[12]] = CC[1],
        function(...UU) {
          function pU(...UU) {
            for (qC(UU[CC[12]] = CC[2], UU[CC[32]] = 'VqJ80bO7>;mfBHa@QGw/2P{,l}1+d`k9D|s:h"Ygz)]pc~jFA^5LIvT(._MSE[&Wix$t3#!C<Zren?KU%*yN=R4X6uo', UU[CC[30]] = "" + (UU[CC[1]] || ""), UU[-CC[31]] = UU[CC[30]].length, UU[CC[10]] = [], UU[-CC[34]] = CC[1], UU[-CC[35]] = CC[1], UU[CC[33]] = -CC[2]), UU[CC[3]] = CC[1]; UU[CC[3]] < UU[-CC[31]]; UU[CC[3]]++)
              if (UU[CC[6]] = UU[CC[32]].indexOf(UU[CC[30]][UU[CC[3]]]), UU[CC[6]] !== -CC[2])
                if (UU[CC[33]] < CC[1]) UU[CC[33]] = UU[CC[6]];
                else {
                  qC(UU[CC[33]] += UU[CC[6]] * CC[24], UU[-CC[34]] |= UU[CC[33]] << UU[-CC[35]], UU[-CC[35]] += (UU[CC[33]] & CC[25]) > CC[26] ? CC[27] : CC[28]);
                  do {
                    qC(UU[CC[10]].push(UU[-CC[34]] & CC[11]), UU[-CC[34]] >>= CC[3], UU[-CC[35]] -= CC[3])
                  } while (UU[-CC[35]] > CC[7]);
                  UU[CC[33]] = -CC[2]
                } return UU[CC[33]] > -CC[2] && UU[CC[10]].push((UU[-CC[34]] | UU[CC[33]] << UU[-CC[35]]) & CC[11]), fC(UU[CC[10]])
          }

          function aU(...UU) {
            return UU[CC[12]] = CC[2], typeof VC[UU[CC[1]]] === CC[15] ? VC[UU[CC[1]]] = pU(bC[UU[CC[1]]]) : VC[UU[CC[1]]]
          }

          function EU(...UU) {
            for (qC(UU[CC[12]] = CC[2], UU[-CC[38]] = [], UU[CC[0]] = CC[1], UU[CC[37]] = UU[CC[1]].length, UU[CC[29]] = CC[36], UU[CC[8]] = CC[36]); UU[CC[0]] < UU[CC[37]];) qC(UU[CC[29]] = UU[CC[1]].charCodeAt(UU[CC[0]]++), UU[CC[29]] >= CC[44] && UU[CC[29]] <= 56319 && UU[CC[0]] < UU[CC[37]] ? (UU[CC[8]] = UU[CC[1]].charCodeAt(UU[CC[0]]++), (64512 & UU[CC[8]]) == CC[45] ? UU[-CC[38]].push(((UU[CC[29]] & CC[39]) << CC[43]) + (UU[CC[8]] & CC[39]) + CC[41]) : (UU[-CC[38]].push(UU[CC[29]]), UU[CC[0]]--)) : UU[-CC[38]].push(UU[CC[29]]));
            return UU[-CC[38]]
          }

          function cU(...pU) {
            for (qC(pU[CC[12]] = CC[2], pU[CC[2]] = pU[CC[1]].length, pU[CC[40]] = -CC[2], pU[CC[4]] = CC[36], pU[-CC[42]] = ""); ++pU[CC[40]] < pU[CC[2]];) pU[CC[4]] = pU[CC[1]][pU[CC[40]]], pU[CC[4]] > 65535 && qC(pU[CC[4]] -= CC[41], pU[-CC[42]] += UU[CC[5]](pU[CC[4]] >>> CC[43] & CC[39] | CC[44]), pU[CC[4]] = CC[45] | pU[CC[4]] & CC[39]), pU[-CC[42]] += UU[CC[5]](pU[CC[4]]);
            return pU[-CC[42]]
          }

          function XU(...UU) {
            if (UU[CC[12]] = CC[2], UU[CC[1]] >= CC[44] && UU[CC[1]] <= 57343) {
              function pU(...UU) {
                for (qC(UU[CC[12]] = CC[2], UU[CC[5]] = 'B#zy~_xM?w0%{"+`vHLDAfO8R25[!SZ>3Uh9jb4V1^}<WYnipJ=6FP7qCIrd]$lg&mQEuK|T/(*Xs),eoN@.ktG;ac:', UU[CC[46]] = "" + (UU[CC[1]] || ""), UU[CC[48]] = UU[CC[46]].length, UU[CC[29]] = [], UU[CC[49]] = CC[1], UU[CC[9]] = CC[1], UU[CC[23]] = -CC[2]), UU[CC[47]] = CC[1]; UU[CC[47]] < UU[CC[48]]; UU[CC[47]]++)
                  if (UU[CC[6]] = UU[CC[5]].indexOf(UU[CC[46]][UU[CC[47]]]), UU[CC[6]] !== -CC[2])
                    if (UU[CC[23]] < CC[1]) UU[CC[23]] = UU[CC[6]];
                    else {
                      qC(UU[CC[23]] += UU[CC[6]] * CC[24], UU[CC[49]] |= UU[CC[23]] << UU[CC[9]], UU[CC[9]] += (UU[CC[23]] & CC[25]) > CC[26] ? CC[27] : CC[28]);
                      do {
                        qC(UU[CC[29]].push(UU[CC[49]] & CC[11]), UU[CC[49]] >>= CC[3], UU[CC[9]] -= CC[3])
                      } while (UU[CC[9]] > CC[7]);
                      UU[CC[23]] = -CC[2]
                    } return UU[CC[23]] > -CC[2] && UU[CC[29]].push((UU[CC[49]] | UU[CC[23]] << UU[CC[9]]) & CC[11]), fC(UU[CC[29]])
              }

              function aU(...UU) {
                return UU[CC[12]] = CC[2], typeof VC[UU[CC[1]]] === CC[15] ? VC[UU[CC[1]]] = pU(bC[UU[CC[1]]]) : VC[UU[CC[1]]]
              }
              throw Error(aU(CC[21]) + aU(122) + aU(123) + UU[CC[1]].toString(16).toUpperCase() + (aU(124) + aU(125) + aU(CC[87]) + aU(CC[50])))
            }
          }

          function dU(...pU) {
            return pU[CC[12]] = CC[0], UU[CC[5]](pU[CC[1]] >> pU[CC[2]] & CC[16] | CC[51])
          }

          function HU(...pU) {
            return pU[CC[12]] = CC[2], (4294967168 & pU[CC[1]]) == CC[1] ? UU[CC[5]](pU[CC[1]]) : (pU[CC[52]] = "", (4294965248 & pU[CC[1]]) == CC[1] ? pU[CC[52]] = UU[CC[5]](pU[CC[1]] >> CC[17] & CC[53] | CC[60]) : (4294901760 & pU[CC[1]]) == CC[1] ? qC(XU(pU[CC[1]]), pU[CC[52]] = UU[CC[5]](pU[CC[1]] >> CC[19] & CC[54] | CC[67]), pU[CC[52]] += dU(pU[CC[1]], CC[17])) : (4292870144 & pU[CC[1]]) == CC[1] && qC(pU[CC[52]] = UU[CC[5]](pU[CC[1]] >> CC[55] & CC[7] | CC[73]), pU[CC[52]] += dU(pU[CC[1]], CC[19]), pU[CC[52]] += dU(pU[CC[1]], CC[17])), pU[CC[52]] += UU[CC[5]](pU[CC[1]] & CC[16] | CC[51]), pU[CC[52]])
          }

          function sU(...UU) {
            for (qC(UU[CC[12]] = CC[2], UU[CC[2]] = EU(UU[CC[1]]), UU[-CC[56]] = UU[CC[2]].length, UU[CC[48]] = -CC[2], UU[CC[10]] = CC[36], UU[CC[57]] = ""); ++UU[CC[48]] < UU[-CC[56]];) qC(UU[CC[10]] = UU[CC[2]][UU[CC[48]]], UU[CC[57]] += HU(UU[CC[10]]));
            return UU[CC[57]]
          }

          function hU(...pU) {
            function aU(...UU) {
              for (qC(UU[CC[12]] = CC[2], UU[CC[5]] = 'MVBDKqGcsbFPXmpnZjQketCidHoUJNSEWTf?!xwg]Il%R<a[hYzyAL3O_>6}7+&9v|*218:0=@^5;#`u{"$4/~r.,)(', UU[CC[0]] = "" + (UU[CC[1]] || ""), UU[CC[48]] = UU[CC[0]].length, UU[-CC[59]] = [], UU[CC[8]] = CC[1], UU[CC[9]] = CC[1], UU[-CC[58]] = -CC[2]), UU[CC[3]] = CC[1]; UU[CC[3]] < UU[CC[48]]; UU[CC[3]]++)
                if (UU[CC[26]] = UU[CC[5]].indexOf(UU[CC[0]][UU[CC[3]]]), UU[CC[26]] !== -CC[2])
                  if (UU[-CC[58]] < CC[1]) UU[-CC[58]] = UU[CC[26]];
                  else {
                    qC(UU[-CC[58]] += UU[CC[26]] * CC[24], UU[CC[8]] |= UU[-CC[58]] << UU[CC[9]], UU[CC[9]] += (UU[-CC[58]] & CC[25]) > CC[26] ? CC[27] : CC[28]);
                    do {
                      qC(UU[-CC[59]].push(UU[CC[8]] & CC[11]), UU[CC[8]] >>= CC[3], UU[CC[9]] -= CC[3])
                    } while (UU[CC[9]] > CC[7]);
                    UU[-CC[58]] = -CC[2]
                  } return UU[-CC[58]] > -CC[2] && UU[-CC[59]].push((UU[CC[8]] | UU[-CC[58]] << UU[CC[9]]) & CC[11]), fC(UU[-CC[59]])
            }

            function EU(...UU) {
              return UU[CC[12]] = CC[2], typeof VC[UU[CC[1]]] === CC[15] ? VC[UU[CC[1]]] = aU(bC[UU[CC[1]]]) : VC[UU[CC[1]]]
            }
            if (pU[CC[12]] = CC[1], UU[CC[46]] >= UU[CC[62]]) throw Error(TC(CC[51]));
            if (qC(pU[CC[5]] = UU[CC[66]][UU[CC[46]]] & CC[11], UU[CC[46]]++), (pU[CC[5]] & CC[60]) == CC[51]) return pU[CC[5]] & CC[16];
            throw Error(EU(CC[81]))
          }

          function DU(...pU) {
            if (qC(pU[CC[12]] = CC[1], pU[CC[61]] = CC[36], pU[CC[46]] = CC[36], pU[CC[48]] = CC[36], pU[CC[10]] = CC[36], pU[-CC[68]] = CC[36]), UU[CC[46]] > UU[CC[62]]) {
              function aU(...UU) {
                for (qC(UU[CC[12]] = CC[2], UU[CC[2]] = '{DELmK1o~9Z^&i#Gu4UT+c@6X*0bO!g7Y}CQ:3prV;?vw%M`HS=][nBlId|hNP5F,(xA<sy$.tqa_j"R8)/fz2WkJ>e', UU[CC[0]] = "" + (UU[CC[1]] || ""), UU[CC[64]] = UU[CC[0]].length, UU[CC[29]] = [], UU[CC[65]] = CC[1], UU[CC[17]] = CC[1], UU[CC[7]] = -CC[2]), UU[-CC[63]] = CC[1]; UU[-CC[63]] < UU[CC[64]]; UU[-CC[63]]++)
                  if (UU[CC[47]] = UU[CC[2]].indexOf(UU[CC[0]][UU[-CC[63]]]), UU[CC[47]] !== -CC[2])
                    if (UU[CC[7]] < CC[1]) UU[CC[7]] = UU[CC[47]];
                    else {
                      qC(UU[CC[7]] += UU[CC[47]] * CC[24], UU[CC[65]] |= UU[CC[7]] << UU[CC[17]], UU[CC[17]] += (UU[CC[7]] & CC[25]) > CC[26] ? CC[27] : CC[28]);
                      do {
                        qC(UU[CC[29]].push(UU[CC[65]] & CC[11]), UU[CC[65]] >>= CC[3], UU[CC[17]] -= CC[3])
                      } while (UU[CC[17]] > CC[7]);
                      UU[CC[7]] = -CC[2]
                    } return UU[CC[7]] > -CC[2] && UU[CC[29]].push((UU[CC[65]] | UU[CC[7]] << UU[CC[17]]) & CC[11]), fC(UU[CC[29]])
              }

              function EU(...UU) {
                return UU[CC[12]] = CC[2], typeof VC[UU[CC[1]]] === CC[15] ? VC[UU[CC[1]]] = aU(bC[UU[CC[1]]]) : VC[UU[CC[1]]]
              }
              throw Error(EU(130))
            }
            if (UU[CC[46]] == UU[CC[62]]) return CC[74];
            if (qC(pU[CC[61]] = UU[CC[66]][UU[CC[46]]] & CC[11], UU[CC[46]]++), (pU[CC[61]] & CC[51]) == CC[1]) return pU[CC[61]];
            if ((pU[CC[61]] & CC[67]) == CC[60]) {
              if (qC(pU[CC[46]] = hU(), pU[-CC[68]] = (pU[CC[61]] & CC[53]) << CC[17] | pU[CC[46]]), pU[-CC[68]] >= CC[51]) return pU[-CC[68]];
              {
                function cU(...UU) {
                  for (qC(UU[CC[12]] = CC[2], UU[-CC[70]] = 'G;o>/w&Ax.+?UV{cJ0YW3TF6RzXlCpODkjginNqQbEhmrLHfdeaPItSBZKsM_8,)~*4#"y%u}`<5|!$]v@17(=^2:[9', UU[CC[0]] = "" + (UU[CC[1]] || ""), UU[CC[4]] = UU[CC[0]].length, UU[CC[10]] = [], UU[CC[72]] = CC[1], UU[CC[17]] = CC[1], UU[CC[71]] = -CC[2]), UU[CC[69]] = CC[1]; UU[CC[69]] < UU[CC[4]]; UU[CC[69]]++)
                    if (UU[CC[6]] = UU[-CC[70]].indexOf(UU[CC[0]][UU[CC[69]]]), UU[CC[6]] !== -CC[2])
                      if (UU[CC[71]] < CC[1]) UU[CC[71]] = UU[CC[6]];
                      else {
                        qC(UU[CC[71]] += UU[CC[6]] * CC[24], UU[CC[72]] |= UU[CC[71]] << UU[CC[17]], UU[CC[17]] += (UU[CC[71]] & CC[25]) > CC[26] ? CC[27] : CC[28]);
                        do {
                          qC(UU[CC[10]].push(UU[CC[72]] & CC[11]), UU[CC[72]] >>= CC[3], UU[CC[17]] -= CC[3])
                        } while (UU[CC[17]] > CC[7]);
                        UU[CC[71]] = -CC[2]
                      } return UU[CC[71]] > -CC[2] && UU[CC[10]].push((UU[CC[72]] | UU[CC[71]] << UU[CC[17]]) & CC[11]), fC(UU[CC[10]])
                }

                function dU(...UU) {
                  return UU[CC[12]] = CC[2], typeof VC[UU[CC[1]]] === CC[15] ? VC[UU[CC[1]]] = cU(bC[UU[CC[1]]]) : VC[UU[CC[1]]]
                }
                throw Error(dU(CC[65]))
              }
            }
            if ((pU[CC[61]] & CC[73]) == CC[67]) {
              if (qC(pU[CC[46]] = hU(), pU[CC[48]] = hU(), pU[-CC[68]] = (pU[CC[61]] & CC[54]) << CC[19] | pU[CC[46]] << CC[17] | pU[CC[48]]), pU[-CC[68]] >= 2048) return XU(pU[-CC[68]]), pU[-CC[68]];
              {
                function HU(UU) {
                  var pU, aU, EU, cU, XU, dU, HU, sU = '+ZcEgostldCWNVKrYXQfDPpqmhkFjLJMRaI:b9iUuS=*HBA8GenO6~}"T0]57.;${)z/|[^1>&2!#%v_wx3<@`(?y4,';
                  for (qC(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = CC[1], XU = CC[1], dU = -CC[2]), HU = CC[1]; HU < aU; HU++) {
                    var hU = sU.indexOf(pU[HU]);
                    if (hU !== -CC[2])
                      if (dU < CC[1]) dU = hU;
                      else {
                        qC(dU += hU * CC[24], cU |= dU << XU, XU += (dU & CC[25]) > CC[26] ? CC[27] : CC[28]);
                        do {
                          qC(EU.push(cU & CC[11]), cU >>= CC[3], XU -= CC[3])
                        } while (XU > CC[7]);
                        dU = -CC[2]
                      }
                  }
                  return dU > -CC[2] && EU.push((cU | dU << XU) & CC[11]), fC(EU)
                }

                function sU(...UU) {
                  return UU[CC[12]] = CC[2], typeof VC[UU[CC[1]]] === CC[15] ? VC[UU[CC[1]]] = HU(bC[UU[CC[1]]]) : VC[UU[CC[1]]]
                }
                throw Error(sU(132))
              }
            }
            if ((248 & pU[CC[61]]) == CC[73] && (qC(pU[CC[46]] = hU(), pU[CC[48]] = hU(), pU[CC[10]] = hU(), pU[-CC[68]] = (pU[CC[61]] & CC[7]) << CC[55] | pU[CC[46]] << CC[19] | pU[CC[48]] << CC[17] | pU[CC[10]]), pU[-CC[68]] >= CC[41] && pU[-CC[68]] <= 1114111)) return pU[-CC[68]];
            throw Error(TC(133))
          }

          function vU(...pU) {
            for (qC(pU[CC[12]] = CC[2], UU[CC[66]] = EU(pU[CC[1]]), UU[CC[62]] = UU[CC[66]].length, UU[CC[46]] = CC[1], pU[-CC[75]] = [], pU[CC[0]] = CC[36]);
              (pU[CC[0]] = DU()) !== CC[74];) pU[-CC[75]].push(pU[CC[0]]);
            return cU(pU[-CC[75]])
          }
          UU[CC[12]] = CC[2], UU[CC[5]] = String.fromCharCode, qC(UU[CC[66]] = CC[36], UU[CC[62]] = CC[36], UU[CC[46]] = CC[36]), qC(UU[CC[1]].version = aU(134), UU[CC[1]].encode = sU, UU[CC[1]].decode = vU)
        }(typeof exports === aU(135) + aU(136) ? this.utf8 = {} : exports)
    }(), KC = (...UU) => {
      function pU(...UU) {
        for (qC(UU[CC[12]] = CC[2], UU[CC[2]] = 'L:AmBKQpOHCITed}]izVxn>!&G$RZyqc76has#{(YoD2u)/w4|15*blU<+t_`r0j=g@"9^8N~W%,fE;X3?S[kFJvPM.', UU[CC[46]] = "" + (UU[CC[1]] || ""), UU[-CC[77]] = UU[CC[46]].length, UU[CC[78]] = [], UU[CC[8]] = CC[1], UU[CC[9]] = CC[1], UU[CC[7]] = -CC[2]), UU[-CC[76]] = CC[1]; UU[-CC[76]] < UU[-CC[77]]; UU[-CC[76]]++)
          if (UU[CC[47]] = UU[CC[2]].indexOf(UU[CC[46]][UU[-CC[76]]]), UU[CC[47]] !== -CC[2])
            if (UU[CC[7]] < CC[1]) UU[CC[7]] = UU[CC[47]];
            else {
              qC(UU[CC[7]] += UU[CC[47]] * CC[24], UU[CC[8]] |= UU[CC[7]] << UU[CC[9]], UU[CC[9]] += (UU[CC[7]] & CC[25]) > CC[26] ? CC[27] : CC[28]);
              do {
                qC(UU[CC[78]].push(UU[CC[8]] & CC[11]), UU[CC[8]] >>= CC[3], UU[CC[9]] -= CC[3])
              } while (UU[CC[9]] > CC[7]);
              UU[CC[7]] = -CC[2]
            } return UU[CC[7]] > -CC[2] && UU[CC[78]].push((UU[CC[8]] | UU[CC[7]] << UU[CC[9]]) & CC[11]), fC(UU[CC[78]])
      }

      function aU(...UU) {
        return UU[CC[12]] = CC[2], typeof VC[UU[CC[1]]] === CC[15] ? VC[UU[CC[1]]] = pU(bC[UU[CC[1]]]) : VC[UU[CC[1]]]
      }
      UU[CC[12]] = CC[2], aU(137) + "B" in WC && function(...UU) {
        function pU(UU) {
          return UU[CC[2]] * CC[80] + (UU[CC[1]] < CC[1] ? CC[79] | UU[CC[1]] : UU[CC[1]])
        }

        function aU(...UU) {
          switch (UU[CC[12]] = CC[2], ((UU[CC[1]] & CC[79]) !== CC[1]) * CC[2] + (UU[CC[1]] < CC[1]) * CC[0]) {
            case CC[1]:
              return [UU[CC[1]] % CC[79], Math.trunc(UU[CC[1]] / CC[80])];
            case CC[2]:
              return [UU[CC[1]] % CC[79] - CC[79], Math.trunc(UU[CC[1]] / CC[80]) + CC[2]];
            case CC[0]:
              return [((UU[CC[1]] + CC[79]) % CC[79] + CC[79]) % CC[79], Math.round(UU[CC[1]] / CC[80])];
            case CC[4]:
              return [UU[CC[1]] % CC[79], Math.trunc(UU[CC[1]] / CC[80])]
          }
        }
        UU[CC[12]] = CC[1], qC(UU[-CC[81]] = pU([CC[0], CC[29]]), UU[-CC[37]] = pU([CC[2], CC[0]]), UU[CC[48]] = UU[-CC[81]] + UU[-CC[37]], UU[CC[10]] = UU[CC[48]] - UU[-CC[37]], UU[-CC[82]] = UU[CC[10]] * CC[0], UU[CC[9]] = UU[-CC[82]] / CC[0], console.log(aU(UU[CC[48]])), console.log(aU(UU[CC[10]])), console.log(aU(UU[-CC[82]])), console.log(aU(UU[CC[9]])))
      }();
      const EU = kV[CC[83]][aU(CC[90])](UU[CC[1]][aU(CC[91])], UU[CC[1]][aU(CC[92]) + aU(CC[93])], UU[CC[1]][aU(CC[84]) + aU(CC[85])]),
        cU = EU[aU(CC[84]) + aU(CC[85])] >= CC[29] ? EU[aU(144) + aU(CC[62])](CC[1]) : CC[86];
      if (cU === CC[86] || !(0, MC.k)(cU)) {
        function sU(...UU) {
          for (qC(UU[CC[12]] = CC[2], UU[CC[2]] = '5HDt}1U^F|40NeaXKM>JxucV+;Yg_Q.d3Z,)"=Tv?6~W%9fAzBEk2wy(PLnjhmI*@RSoO!C{#b]l7/G:8`[r$qps&<i', UU[CC[0]] = "" + (UU[CC[1]] || ""), UU[CC[88]] = UU[CC[0]].length, UU[CC[87]] = [], UU[CC[49]] = CC[1], UU[CC[89]] = CC[1], UU[CC[23]] = -CC[2]), UU[CC[60]] = CC[1]; UU[CC[60]] < UU[CC[88]]; UU[CC[60]]++)
            if (UU[CC[47]] = UU[CC[2]].indexOf(UU[CC[0]][UU[CC[60]]]), UU[CC[47]] !== -CC[2])
              if (UU[CC[23]] < CC[1]) UU[CC[23]] = UU[CC[47]];
              else {
                qC(UU[CC[23]] += UU[CC[47]] * CC[24], UU[CC[49]] |= UU[CC[23]] << UU[CC[89]], UU[CC[89]] += (UU[CC[23]] & CC[25]) > CC[26] ? CC[27] : CC[28]);
                do {
                  qC(UU[CC[87]].push(UU[CC[49]] & CC[11]), UU[CC[49]] >>= CC[3], UU[CC[89]] -= CC[3])
                } while (UU[CC[89]] > CC[7]);
                UU[CC[23]] = -CC[2]
              } return UU[CC[23]] > -CC[2] && UU[CC[87]].push((UU[CC[49]] | UU[CC[23]] << UU[CC[89]]) & CC[11]), fC(UU[CC[87]])
        }

        function hU(...UU) {
          return UU[CC[12]] = CC[2], typeof VC[UU[CC[1]]] === CC[15] ? VC[UU[CC[1]]] = sU(bC[UU[CC[1]]]) : VC[UU[CC[1]]]
        }

        function DU() {
          function UU(...UU) {
            return UU[CC[12]] = CC[2], UU[CC[1]][CC[2]] * CC[80] + (UU[CC[1]][CC[1]] < CC[1] ? CC[79] | UU[CC[1]][CC[1]] : UU[CC[1]][CC[1]])
          }

          function pU(UU) {
            switch (((UU & CC[79]) !== CC[1]) * CC[2] + (UU < CC[1]) * CC[0]) {
              case CC[1]:
                return [UU % CC[79], Math.trunc(UU / CC[80])];
              case CC[2]:
                return [UU % CC[79] - CC[79], Math.trunc(UU / CC[80]) + CC[2]];
              case CC[0]:
                return [((UU + CC[79]) % CC[79] + CC[79]) % CC[79], Math.round(UU / CC[80])];
              case CC[4]:
                return [UU % CC[79], Math.trunc(UU / CC[80])]
            }
          }
          let aU = UU([CC[0], CC[29]]),
            EU = UU([CC[2], CC[0]]),
            cU = aU + EU,
            XU = cU - EU,
            dU = XU * CC[0],
            HU = dU / CC[0];
          qC(console.log(pU(cU)), console.log(pU(XU)), console.log(pU(dU)), console.log(pU(HU)))
        }
        return hU(146) in WC && DU(), {
          [hU(147) + hU(148)]: CC[74],
          [CC[94]]: cU
        }
      }
      const XU = EU[aU(149)](CC[29]),
        dU = kb(cU) ? gb(cU, XU) : XU,
        HU = kV[CC[83]][aU(CC[90])](dU[aU(CC[91])], dU[aU(CC[92]) + aU(CC[93])], dU[aU(CC[84]) + aU(CC[85])]);
      return {
        [aU(CC[68]) + aU(151)]: !0,
        [CC[94]]: cU,
        [aU(CC[52]) + aU(153)]: HU
      }
    };
    class FC extends Error {
      constructor(UU) {
        super(`Unsupported recording format: header ${null!==UU&&void 0!==UU?UU:"missing"}, reading v${MC.c.join(", v")}`), this.older = void 0, this.older = (0, MC.g)(UU)
      }
    }
    const PC = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      IC = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      ZC = ["itemName", "amount", "position", "size", "attributes"],
      xC = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      zC = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "iA", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      BC = ["selectedSlotIndex", "slots"],
      uC = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function YC(UU) {
      return kV.UA.from(Uint8Array.from(UU))
    }

    function NC(UU) {
      return Array.from(UU)
    }

    function LC(UU, pU) {
      return {
        [UU]: {
          x: pU
        }
      }
    }

    function GC(UU) {
      if (null === UU || "object" !== typeof UU || Array.isArray(UU)) return UU;
      const pU = Object.keys(UU);
      if (1 !== pU.length) return UU;
      const aU = UU[pU[0]];
      return null !== aU && "object" === typeof aU && !Array.isArray(aU) && "x" in aU ? aU.x : UU
    }

    function SC(UU, pU) {
      return {
        [UU]: pU
      }
    }

    function iC(UU) {
      if (null === UU || "object" !== typeof UU || Array.isArray(UU)) return UU;
      const pU = Object.keys(UU);
      return 1 !== pU.length || "int" !== pU[0] && "double" !== pU[0] ? UU : UU[pU[0]]
    }

    function jC(UU, pU) {
      return void 0 === pU ? null : mV.has(UU) ? null === pU ? null : JSON.stringify(pU) : pU
    }

    function eC(UU, pU) {
      return null === pU && mV.has(UU) ? null : "string" === typeof pU && mV.has(UU) ? JSON.parse(pU) : pU
    }

    function QC(UU, pU, aU) {
      return (0, bp.I)(aU) ? null : LC(UU, jC(pU, aU))
    }

    function tC(UU, pU) {
      return (0, bp.I)(pU) ? null : eC(UU, GC(pU))
    }

    function JC(UU) {
      const pU = {};
      for (const aU in UU) {
        const EU = UU[aU];
        pU[aU] = void 0 === EU ? null : EU
      }
      return pU
    }

    function yC(UU) {
      const pU = {};
      for (const aU in UU) {
        const EU = UU[aU];
        null !== EU && void 0 !== EU && (pU[aU] = EU)
      }
      return pU
    }

    function kC(UU, pU) {
      return Object.prototype.hasOwnProperty.call(UU, pU)
    }

    function oC(UU, pU) {
      const aU = {};
      for (const EU in UU) {
        const cU = UU[EU];
        aU[EU] = pU(cU)
      }
      return aU
    }

    function gC(UU, pU, aU) {
      const EU = [];
      for (let cU = 0; cU < pU.length; cU++) {
        const XU = pU[cU];
        kC(UU, XU) && EU.push({
          i: cU,
          v: aU(XU, UU[XU])
        })
      }
      return EU
    }

    function mC(UU, pU, aU) {
      const EU = {};
      for (const cU of UU) {
        const UU = pU[cU.i];
        void 0 !== UU ? EU[UU] = aU(UU, cU.v) : console.error(`Unknown Partial field index ${cU.i}`)
      }
      return EU
    }

    function wC(UU) {
      return LC(Eb, gC(UU, xC, ((UU, pU) => QC(Wb[UU], UU, pU))))
    }

    function OC(UU) {
      return (0, bp.I)(UU) ? null : mC(UU, xC, tC)
    }

    function Ur(UU, pU) {
      return (0, bp.I)(pU) ? null : "iA" === UU ? wC(pU) : QC(fb[UU], UU, pU)
    }

    function pr(UU, pU) {
      return (0, bp.I)(pU) ? null : "iA" === UU ? OC(GC(pU)) : tC(UU, pU)
    }

    function ar(UU) {
      const {
        type: pU,
        ...aU
      } = UU, EU = {};
      for (const dU in aU) {
        const UU = aU[dU];
        EU[dU] = jC(dU, UU)
      }
      if ("chunkAdded" === pU || "chunkRemoved" === pU) EU.rle = YC(EU.rle);
      else if ("playSound" === pU) {
        const UU = EU.Dp;
        EU.Dp = (0, bp.I)(UU) ? null : JC(UU)
      } else if ("customKillfeed" === pU) {
        var cU, XU;
        EU.killer = JC(null !== (cU = EU.killer) && void 0 !== cU ? cU : {}), EU.victim = JC(null !== (XU = EU.victim) && void 0 !== XU ? XU : {})
      }
      return {
        [pU]: EU
      }
    }

    function Er(UU) {
      const pU = Object.keys(UU)[0],
        aU = UU[pU],
        EU = {};
      for (const dU in aU) {
        const UU = aU[dU];
        EU[dU] = eC(dU, UU)
      }
      if ("chunkAdded" === pU || "chunkRemoved" === pU) EU.rle = NC(EU.rle);
      else if ("playSound" === pU) {
        const UU = EU.Dp;
        EU.Dp = (0, bp.I)(UU) ? null : yC(UU)
      } else if ("customKillfeed" === pU) {
        var cU, XU;
        EU.killer = yC(null !== (cU = EU.killer) && void 0 !== cU ? cU : {}), EU.victim = yC(null !== (XU = EU.victim) && void 0 !== XU ? XU : {})
      } else "animateEntity" === pU && cr(EU.animationScript);
      return {
        type: pU,
        ...EU
      }
    }

    function cr(UU) {
      const pU = null === UU || void 0 === UU ? void 0 : UU.Ac;
      if (!(0, bp.I)(pU))
        for (const aU in pU) pU[aU].scale ??= []
    }

    function Xr(UU) {
      var pU, aU;
      return (0, bp.I)(UU) ? null : {
        name: UU.name,
        amount: null !== (pU = UU.amount) && void 0 !== pU ? pU : null,
        attributes: JSON.stringify(null !== (aU = UU.attributes) && void 0 !== aU ? aU : {})
      }
    }

    function dr(UU) {
      if ((0, bp.I)(UU)) return null;
      const pU = UU;
      return {
        name: pU.name,
        amount: pU.amount,
        attributes: JSON.parse(pU.attributes)
      }
    }

    function Hr(UU) {
      const pU = {};
      for (let aU = 0; aU < UU.length; aU++) pU[aU] = UU[aU];
      return pU
    }

    function sr(UU) {
      const pU = [];
      for (let aU = 0; aU < bp.l; aU++) pU.push(aU in UU ? UU[aU] : null);
      return pU
    }

    function hr(UU) {
      const pU = {};
      for (const aU in UU) {
        const EU = UU[aU];
        pU[aU] = Xr(EU)
      }
      return pU
    }

    function Dr(UU) {
      const pU = {};
      for (const aU in UU) {
        const EU = UU[aU];
        pU[Number(aU)] = dr(EU)
      }
      return pU
    }

    function vr(UU) {
      if ((0, bp.I)(UU)) return null;
      return {
        fullSlotsArray: Array.isArray(UU.slots),
        entries: gC(UU, BC, ((UU, pU) => {
          if ((0, bp.I)(pU)) return null;
          if ("slots" === UU) {
            const UU = Array.isArray(pU) ? Hr(pU) : pU;
            return LC(Vb, hr(UU))
          }
          return LC(Kb, pU)
        }))
      }
    }

    function Ar(UU) {
      if ((0, bp.I)(UU)) return;
      const pU = UU.fullSlotsArray;
      return mC(UU.entries, BC, ((UU, aU) => {
        if ((0, bp.I)(aU)) return null;
        if ("slots" === UU) {
          const UU = Dr(GC(aU));
          return pU ? sr(UU) : UU
        }
        return GC(aU)
      }))
    }

    function nr(UU) {
      return {
        entities: oC(UU.entities, (UU => gC(UU, zC, Ur))),
        items: oC(UU.items, (UU => gC(UU, ZC, ((UU, pU) => QC(qb[UU], UU, pU))))),
        camera: UU.camera,
        hotbar: vr(UU.hotbar),
        playerHud: (0, bp.I)(UU.playerHud) ? null : gC(UU.playerHud, uC, ((UU, pU) => (0, bp.I)(pU) ? null : SC("double", pU))),
        effects: (0, bp.I)(UU.effects) ? null : lC(UU.effects),
        uiElements: gC(UU.uiElements, PC, ((UU, pU) => (0, bp.I)(pU) ? null : JSON.stringify(pU))),
        environment: gC(UU.environment, IC, ((UU, pU) => QC(lb[UU], UU, pU))),
        structuralEvents: UU.structuralEvents.map(ar),
        ephemeralEvents: UU.ephemeralEvents.map(ar)
      }
    }

    function Mr(UU) {
      var pU;
      const aU = {
          entities: oC(UU.entities, (UU => {
            const pU = mC(UU, zC, pr),
              aU = pU.type ? (0, yV.n)(pU.type) : null;
            return aU && (pU.type = "Mesh", pU.meshKind = aU.meshKind, pU.meshOpts = aU.meshOpts), pU
          })),
          items: oC(UU.items, (UU => mC(UU, ZC, tC))),
          camera: {
            ...UU.camera,
            charging: null !== (pU = UU.camera.charging) && void 0 !== pU && pU
          },
          uiElements: mC(UU.uiElements, PC, ((UU, pU) => "string" === typeof pU ? JSON.parse(pU) : pU)),
          environment: mC(UU.environment, IC, tC),
          structuralEvents: UU.structuralEvents.map((UU => {
            const pU = Er(UU);
            return "jA" === pU.type ? (pU.fromBlockData ??= null, pU.toBlockData ??= null) : "chunkAdded" !== pU.type && "chunkRemoved" !== pU.type || (pU.sharedBlockData ??= []), pU
          })),
          ephemeralEvents: UU.ephemeralEvents.map((UU => Er(UU)))
        },
        EU = Ar(UU.hotbar);
      return void 0 !== EU && (aU.hotbar = EU), (0, bp.I)(UU.playerHud) || (aU.playerHud = mC(UU.playerHud, uC, ((UU, pU) => (0, bp.I)(pU) ? null : iC(pU)))), (0, bp.I)(UU.effects) || (aU.effects = RC(UU.effects)), aU
    }

    function Kr(UU) {
      var pU;
      return {
        meta: {
          ...UU.meta,
          formatVersion: 9,
          variation: null !== (pU = UU.meta.variation) && void 0 !== pU ? pU : null
        },
        initialChunks: UU.initialChunks.map((UU => ({
          chunkPos: UU.chunkPos,
          rle: YC(UU.rle),
          sharedBlockData: jC("sharedBlockData", UU.sharedBlockData)
        }))),
        ticks: UU.ticks.map(nr),
        editState: UU.editState
      }
    }

    function Vr(UU) {
      var pU, aU, EU, cU, XU;
      const dU = null === (pU = UU.meta) || void 0 === pU ? void 0 : pU.formatVersion;
      if (!(0, MC.k)(dU)) throw new Error(`Unsupported recording format version: ${dU}`);
      if (!Array.isArray(UU.initialChunks) || !Array.isArray(UU.ticks)) throw new Error("Recording is missing initialChunks or ticks");
      for (const sU of UU.ticks)
        if (!Array.isArray(sU.structuralEvents) || !Array.isArray(sU.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
      const HU = {
        ...UU.meta
      };
      return HU.formatVersion = 9, (0, bp.I)(HU.variation) && delete HU.variation, {
        meta: HU,
        initialChunks: UU.initialChunks.map((UU => {
          var pU;
          return {
            chunkPos: UU.chunkPos,
            rle: NC(UU.rle),
            sharedBlockData: null !== (pU = eC("sharedBlockData", UU.sharedBlockData)) && void 0 !== pU ? pU : []
          }
        })),
        ticks: UU.ticks.map(Mr),
        editState: {
          cameraKeyframes: null !== (aU = null === (EU = UU.editState) || void 0 === EU ? void 0 : EU.cameraKeyframes) && void 0 !== aU ? aU : [],
          playbackMark: null !== (cU = null === (XU = UU.editState) || void 0 === XU ? void 0 : XU.playbackMark) && void 0 !== cU ? cU : null
        }
      }
    }
    let br, Cr;
    var rr, Tr, fr, Wr, qr, lr, Rr, Fr, Pr, Ir, Zr;
    const xr = ["b", 0, 1, 51, 157, "a", 124, "g", 19, "f", "d", 8, 255, "length", 2, 3, 97, "undefined", "c", 63, 6, "fromCodePoint", 7, 12, "push", 33554432, 67108864, "h", 161, "i", 91, 84, 8191, 88, 13, 14, 113, 148, 235, 132, 99, 143, 4, 37, 5, 127, 128, 30, 153, null, 229, 106, 231, 134, 219, 85, 159, "e", 109, 93, 166, 73, 151, 78, 188, 26, 70, 27, void 0, 223, 9, 16, 241, 224, 79, "UA", 236, 104, 209, 117, 226, "version"];

    function zr(...UU) {
      for (Gr(UU[xr[13]] = xr[2], UU[xr[5]] = 'M4Ug$L,@({rPYQF7.?y5Zq!0lu&n|bWAOVG+D2B]d6f9h[C1z*xEHKI%:~w>cT_NetXSJ;s`R3v^poa#j<k8")=m}i/', UU[xr[0]] = "" + (UU[xr[1]] || ""), UU[xr[4]] = UU[xr[0]].length, UU[xr[10]] = [], UU[-xr[8]] = xr[1], UU[xr[9]] = xr[1], UU[xr[7]] = -xr[2]), UU[-xr[3]] = xr[1]; UU[-xr[3]] < UU[xr[4]]; UU[-xr[3]]++)
        if (UU[xr[6]] = UU[xr[5]].indexOf(UU[xr[0]][UU[-xr[3]]]), UU[xr[6]] !== -xr[2])
          if (UU[xr[7]] < xr[1]) UU[xr[7]] = UU[xr[6]];
          else {
            Gr(UU[xr[7]] += UU[xr[6]] * xr[30], UU[-xr[8]] |= UU[xr[7]] << UU[xr[9]], UU[xr[9]] += (UU[xr[7]] & xr[32]) > xr[33] ? xr[34] : xr[35]);
            do {
              Gr(UU[xr[10]].push(UU[-xr[8]] & xr[12]), UU[-xr[8]] >>= xr[11], UU[xr[9]] -= xr[11])
            } while (UU[xr[9]] > xr[22]);
            UU[xr[7]] = -xr[2]
          } return UU[xr[7]] > -xr[2] && UU[xr[10]].push((UU[-xr[8]] | UU[xr[7]] << UU[xr[9]]) & xr[12]), ur(UU[xr[10]])
    }

    function Br(...UU) {
      return UU[xr[13]] = xr[2], typeof rr[UU[xr[1]]] === xr[17] ? rr[UU[xr[1]]] = zr(Tr[UU[xr[1]]]) : rr[UU[xr[1]]]
    }

    function ur(...UU) {
      return UU[xr[13]] = xr[2], typeof Wr !== xr[17] && Wr ? (new Wr).decode(new qr(UU[xr[1]])) : typeof lr !== xr[17] && lr ? lr.from(UU[xr[1]]).toString("utf-8") : Pr(UU[xr[1]])
    }

    function Yr() {}

    function Nr(UU, pU, aU, EU = {}, cU, XU, dU, HU, sU) {
      if (dU || (dU = function(...UU) {
          Gr(UU[xr[13]] = xr[1], UU[-xr[41]] = function(...UU) {
            for (Gr(UU[xr[13]] = xr[2], UU[-xr[40]] = xr[1], UU[-xr[37]] = {}, UU[xr[15]] = xr[1], UU[-xr[38]] = xr[1], UU[-xr[39]] = xr[1], UU[xr[36]] = UU[xr[1]].length), UU[xr[7]] = xr[1]; UU[xr[7]] < UU[xr[36]]; UU[xr[7]]++) {
              for (Gr(UU[-xr[37]] = {}, UU[xr[15]] = xr[1], UU[-xr[38]] = xr[2]), UU[xr[11]] = UU[xr[7]] + xr[2]; UU[xr[11]] < UU[xr[36]]; UU[xr[11]]++) UU[xr[1]][UU[xr[7]]].x !== UU[xr[1]][UU[xr[11]]].x || UU[xr[1]][UU[xr[7]]].y !== UU[xr[1]][UU[xr[11]]].y ? (UU[xr[1]][UU[xr[7]]].y === UU[xr[1]][UU[xr[11]]].y ? UU[-xr[39]] = Number.MAX_SAFE_INTEGER : UU[-xr[39]] = (UU[xr[1]][UU[xr[7]]].x - UU[xr[1]][UU[xr[11]]].x) / (UU[xr[1]][UU[xr[7]]].y - UU[xr[1]][UU[xr[11]]].y), UU[-xr[37]][UU[-xr[39]]] || (UU[-xr[37]][UU[-xr[39]]] = xr[1]), Gr(UU[-xr[37]][UU[-xr[39]]]++, UU[xr[15]] = Math.max(UU[xr[15]], UU[-xr[37]][UU[-xr[39]]]))) : UU[-xr[38]]++;
              Gr(UU[xr[15]] += UU[-xr[38]], UU[-xr[40]] = Math.max(UU[-xr[40]], UU[xr[15]]))
            }
            return UU[-xr[40]]
          }, console.log(UU[-xr[41]]))
        }), XU || (XU = function(...UU) {
          return UU[xr[13]] = xr[2], typeof rr[UU[xr[1]]] === xr[17] ? rr[UU[xr[1]]] = cU(Tr[UU[xr[1]]]) : rr[UU[xr[1]]]
        }), cU || (cU = function(...UU) {
          for (Gr(UU[xr[13]] = xr[2], UU[xr[2]] = '(5~)?u09[|/1^HmGf`P#KSov<Udy>hV*%WcbR"{nM4Q:CZ+]txaT=}qIDX!&F7kAzrEp6J8Oe.3N2@$_wBLl,;iYsjg', UU[xr[0]] = "" + (UU[xr[1]] || ""), UU[xr[28]] = UU[xr[0]].length, UU[xr[10]] = [], UU[xr[31]] = xr[1], UU[xr[20]] = xr[1], UU[xr[7]] = -xr[2]), UU[xr[27]] = xr[1]; UU[xr[27]] < UU[xr[28]]; UU[xr[27]]++)
            if (UU[xr[29]] = UU[xr[2]].indexOf(UU[xr[0]][UU[xr[27]]]), UU[xr[29]] !== -xr[2])
              if (UU[xr[7]] < xr[1]) UU[xr[7]] = UU[xr[29]];
              else {
                Gr(UU[xr[7]] += UU[xr[29]] * xr[30], UU[xr[31]] |= UU[xr[7]] << UU[xr[20]], UU[xr[20]] += (UU[xr[7]] & xr[32]) > xr[33] ? xr[34] : xr[35]);
                do {
                  Gr(UU[xr[10]].push(UU[xr[31]] & xr[12]), UU[xr[31]] >>= xr[11], UU[xr[20]] -= xr[11])
                } while (UU[xr[20]] > xr[22]);
                UU[xr[7]] = -xr[2]
              } return UU[xr[7]] > -xr[2] && UU[xr[10]].push((UU[xr[31]] | UU[xr[7]] << UU[xr[20]]) & xr[12]), ur(UU[xr[10]])
        }), Br(xr[6]) + "J" in Yr && dU(), Gr(HU = void 0, sU = {
          [XU(125)]: function(...UU) {
            function pU(...UU) {
              for (Gr(UU[xr[13]] = xr[2], UU[xr[2]] = '&pflbDzqOju/C`6Nw@S+t|3Qg%1,_:Ms]aJW!0BUnX*VcyK=YrR5ev(oxAPiT[Z?<L47>{Fk~"2)E.G;}8H#^9mhI$d', UU[xr[14]] = "" + (UU[xr[1]] || ""), UU[xr[15]] = UU[xr[14]].length, UU[xr[42]] = [], UU[xr[44]] = xr[1], UU[xr[9]] = xr[1], UU[xr[7]] = -xr[2]), UU[xr[11]] = xr[1]; UU[xr[11]] < UU[xr[15]]; UU[xr[11]]++)
                if (UU[-xr[43]] = UU[xr[2]].indexOf(UU[xr[14]][UU[xr[11]]]), UU[-xr[43]] !== -xr[2])
                  if (UU[xr[7]] < xr[1]) UU[xr[7]] = UU[-xr[43]];
                  else {
                    Gr(UU[xr[7]] += UU[-xr[43]] * xr[30], UU[xr[44]] |= UU[xr[7]] << UU[xr[9]], UU[xr[9]] += (UU[xr[7]] & xr[32]) > xr[33] ? xr[34] : xr[35]);
                    do {
                      Gr(UU[xr[42]].push(UU[xr[44]] & xr[12]), UU[xr[44]] >>= xr[11], UU[xr[9]] -= xr[11])
                    } while (UU[xr[9]] > xr[22]);
                    UU[xr[7]] = -xr[2]
                  } return UU[xr[7]] > -xr[2] && UU[xr[42]].push((UU[xr[44]] | UU[xr[7]] << UU[xr[9]]) & xr[12]), ur(UU[xr[42]])
            }

            function aU(...UU) {
              return UU[xr[13]] = xr[2], typeof rr[UU[xr[1]]] === xr[17] ? rr[UU[xr[1]]] = pU(Tr[UU[xr[1]]]) : rr[UU[xr[1]]]
            }
            Gr([
              [UU[xr[5]], UU[-xr[47]], UU[xr[18]]], UU[-xr[34]]
            ] = Zr, console[XU(126)]("" + UU[xr[5]][XU(xr[45])](".") + (aU(xr[46]) + aU(129)) + UU[xr[18]][aU(130) + "me"] + aU(131) + UU[-xr[47]]))
          }
        }), pU === XU(xr[39]) && (Zr = []), pU === XU(133) + XU(xr[53])) {
        function hU(...pU) {
          var aU;
          if (Gr(pU[xr[13]] = xr[1], aU = function(...pU) {
              function aU(UU) {
                var pU, aU, EU, cU, XU, dU, HU;
                for (Gr(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = xr[1], XU = xr[1], dU = -xr[2]), HU = xr[1]; HU < aU; HU++) {
                  var sU = 'YfCz^Z?B,_[@&n)#D8:GK$T.X!a1/QthrPipW4b]A<EV3+>%lHM7g|"UNeSd=`;m5q9IRs{}2L*jyJoxFw(Ocv6~uk0'.indexOf(pU[HU]);
                  if (sU !== -xr[2])
                    if (dU < xr[1]) dU = sU;
                    else {
                      Gr(dU += sU * xr[30], cU |= dU << XU, XU += (dU & xr[32]) > xr[33] ? xr[34] : xr[35]);
                      do {
                        Gr(EU.push(cU & xr[12]), cU >>= xr[11], XU -= xr[11])
                      } while (XU > xr[22]);
                      dU = -xr[2]
                    }
                }
                return dU > -xr[2] && EU.push((cU | dU << XU) & xr[12]), ur(EU)
              }
              return function(UU) {
                return typeof rr[UU] === xr[17] ? rr[UU] = aU(Tr[UU]) : rr[UU]
              }(135) + "1" in Yr && function(...UU) {
                Gr(UU[xr[13]] = xr[1], UU[xr[5]] = function(...pU) {
                  return Gr(pU[xr[13]] = xr[14], pU[xr[14]] = [], pU[xr[0]] = pU[xr[1]].length, pU[xr[1]].sort(((UU, pU) => UU - pU)), UU[xr[48]](pU[xr[14]], [], xr[1], pU[xr[0]], pU[xr[1]], pU[xr[2]])), pU[xr[14]]
                }, UU[xr[48]] = function(...pU) {
                  if (Gr(pU[xr[13]] = xr[20], pU[xr[20]] = xr[49]), !(pU[xr[44]] < xr[1])) {
                    if (pU[xr[44]] === xr[1]) return pU[xr[1]].push(pU[xr[2]]);
                    for (pU[xr[22]] = pU[xr[14]]; pU[xr[22]] < pU[xr[15]] && !(pU[xr[42]][pU[xr[22]]] > pU[xr[44]]); pU[xr[22]]++) pU[xr[22]] > pU[xr[14]] && pU[xr[42]][pU[xr[22]]] === pU[xr[42]][pU[xr[22]] - xr[2]] || Gr(pU[xr[20]] = Array.from(pU[xr[2]]), pU[xr[20]].push(pU[xr[42]][pU[xr[22]]]), UU[xr[48]](pU[xr[1]], pU[xr[20]], pU[xr[22]] + xr[2], pU[xr[15]], pU[xr[42]], pU[xr[44]] - pU[xr[42]][pU[xr[22]]]))
                  }
                }, console.log(UU[xr[5]]))
              }(), Zr = pU, sU[UU].apply(this)
            }, pU[xr[5]] = EU[UU]), pU[xr[5]]) {
            function cU(...UU) {
              for (Gr(UU[xr[13]] = xr[2], UU[xr[2]] = 'Nu2{9Ri:*Pc[qC"5@ta]nQolV&DM(j=FW}7HZfd<!JxG3z;,E+ye8`Og0^)B>bT$_v1UsS/rp?X|~Yw4%6mKAL.khI#', UU[xr[0]] = "" + (UU[xr[1]] || ""), UU[xr[50]] = UU[xr[0]].length, UU[xr[10]] = [], UU[xr[44]] = xr[1], UU[xr[9]] = xr[1], UU[xr[22]] = -xr[2]), UU[-xr[11]] = xr[1]; UU[-xr[11]] < UU[xr[50]]; UU[-xr[11]]++)
                if (UU[xr[51]] = UU[xr[2]].indexOf(UU[xr[0]][UU[-xr[11]]]), UU[xr[51]] !== -xr[2])
                  if (UU[xr[22]] < xr[1]) UU[xr[22]] = UU[xr[51]];
                  else {
                    Gr(UU[xr[22]] += UU[xr[51]] * xr[30], UU[xr[44]] |= UU[xr[22]] << UU[xr[9]], UU[xr[9]] += (UU[xr[22]] & xr[32]) > xr[33] ? xr[34] : xr[35]);
                    do {
                      Gr(UU[xr[10]].push(UU[xr[44]] & xr[12]), UU[xr[44]] >>= xr[11], UU[xr[9]] -= xr[11])
                    } while (UU[xr[9]] > xr[22]);
                    UU[xr[22]] = -xr[2]
                  } return UU[xr[22]] > -xr[2] && UU[xr[10]].push((UU[xr[44]] | UU[xr[22]] << UU[xr[9]]) & xr[12]), ur(UU[xr[10]])
            }

            function XU(UU) {
              return typeof rr[UU] === xr[17] ? rr[UU] = cU(Tr[UU]) : rr[UU]
            }

            function dU(...UU) {
              Gr(UU[xr[13]] = xr[1], UU[xr[52]] = function(UU) {
                var pU, aU, EU, cU, XU, dU, HU = xr[1];
                for (Gr(pU = {}, aU = xr[1], EU = xr[1], cU = xr[1], XU = UU.length), dU = xr[1]; dU < XU; dU++) {
                  var sU;
                  for (Gr(pU = {}, aU = xr[1], EU = xr[2]), sU = dU + xr[2]; sU < XU; sU++) UU[dU].x !== UU[sU].x || UU[dU].y !== UU[sU].y ? (pU[cU = UU[dU].y === UU[sU].y ? Number.MAX_SAFE_INTEGER : (UU[dU].x - UU[sU].x) / (UU[dU].y - UU[sU].y)] || (pU[cU] = xr[1]), Gr(pU[cU]++, aU = Math.max(aU, pU[cU]))) : EU++;
                  Gr(aU += EU, HU = Math.max(HU, aU))
                }
                return HU
              }, console.log(UU[xr[52]]))
            }
            XU(136) + xr[10] in Yr && dU(), Lr(aU, pU[xr[5]])
          }
          return aU
        }
        HU = Ir[UU] || (Ir[UU] = hU())
      } else HU = sU[UU]();
      if (aU === XU(137) + XU(138)) {
        function DU(...UU) {
          for (Gr(UU[xr[13]] = xr[2], UU[-xr[55]] = 'IbN[<TC&=t:|Rhk#cwxG>YKQM}4sXe(1iVAl_rqpO837~@yD,`/;Lm+vEju6.U5Zf)JaSHB%WgnF^Po?!9*{2]z0"$d', UU[-xr[54]] = "" + (UU[xr[1]] || ""), UU[-xr[53]] = UU[-xr[54]].length, UU[xr[42]] = [], UU[xr[57]] = xr[1], UU[xr[20]] = xr[1], UU[xr[7]] = -xr[2]), UU[xr[27]] = xr[1]; UU[xr[27]] < UU[-xr[53]]; UU[xr[27]]++)
            if (UU[xr[56]] = UU[-xr[55]].indexOf(UU[-xr[54]][UU[xr[27]]]), UU[xr[56]] !== -xr[2])
              if (UU[xr[7]] < xr[1]) UU[xr[7]] = UU[xr[56]];
              else {
                Gr(UU[xr[7]] += UU[xr[56]] * xr[30], UU[xr[57]] |= UU[xr[7]] << UU[xr[20]], UU[xr[20]] += (UU[xr[7]] & xr[32]) > xr[33] ? xr[34] : xr[35]);
                do {
                  Gr(UU[xr[42]].push(UU[xr[57]] & xr[12]), UU[xr[57]] >>= xr[11], UU[xr[20]] -= xr[11])
                } while (UU[xr[20]] > xr[22]);
                UU[xr[7]] = -xr[2]
              } return UU[xr[7]] > -xr[2] && UU[xr[42]].push((UU[xr[57]] | UU[xr[7]] << UU[xr[20]]) & xr[12]), ur(UU[xr[42]])
        }

        function vU(UU) {
          return typeof rr[UU] === xr[17] ? rr[UU] = DU(Tr[UU]) : rr[UU]
        }
        return {
          [vU(139) + vU(140)]: HU
        }
      }
      return HU
    }

    function Lr(...UU) {
      function pU(UU) {
        var pU, aU, EU, cU, XU, dU, HU;
        for (Gr(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = xr[1], XU = xr[1], dU = -xr[2]), HU = xr[1]; HU < aU; HU++) {
          var sU = '3fDQeSUctNMWF{:z|#im?X@>^ZxdnP%9y=T}H)j_*ub65v,A]/2o0GRpqVB&`![;I$.r1lKk4wa+L(h8gJ<s~Y7C"EO'.indexOf(pU[HU]);
          if (sU !== -xr[2])
            if (dU < xr[1]) dU = sU;
            else {
              Gr(dU += sU * xr[30], cU |= dU << XU, XU += (dU & xr[32]) > xr[33] ? xr[34] : xr[35]);
              do {
                Gr(EU.push(cU & xr[12]), cU >>= xr[11], XU -= xr[11])
              } while (XU > xr[22]);
              dU = -xr[2]
            }
        }
        return dU > -xr[2] && EU.push((cU | dU << XU) & xr[12]), ur(EU)
      }
      UU[xr[13]] = xr[1],
        function(...UU) {
          return UU[xr[13]] = xr[2], typeof rr[UU[xr[1]]] === xr[17] ? rr[UU[xr[1]]] = pU(Tr[UU[xr[1]]]) : rr[UU[xr[1]]]
        }(141) in Yr && function(...UU) {
          UU[xr[13]] = xr[1]
        }()
    }

    function Gr() {
      Gr = function() {}
    }
    Gr(rr = {}, Tr = ["4XT$YB:y#YS+TDgy=Ga$=x4KWNqg(n&fi3vEC2WHNyHpd$W+w`4", "Abqvmxhy[:VnPko]kE0IBILuWy{I+w`BN2aHL<dUAc#:>s#&TZJv4=K1hq", "{Y[A#v<4", ')zmHI"u5u?mO)zb?jPs|o8_w9F>Pi$<&cF2%|Bwwhtp4iDi|w?U', "Hza*[J<+2IfX$gVlT>d3n+wl2Q33xFRBYC?W|", "32Dr6Nt+5~y2Rn9&9?A{P=)@yc3u*$", "oF{E(vBU", "~_Zoy;9+%eM{l8FZ$9g", "sfSb$crya>lpWLD2L{dWl", "`E`I$R!(]QRN/u_0Id8Lrz/_FyBgM7:|(&lVO+]N,", "[Z0pZdryFX%", ":tDr:wb617ngauDW~_;`xEyCLw7RocI6#slVv<E1GN.gDglf]?o&eGM", "&J&nS_GU*I.?&Tn?E[l{zNsCt{(TK$", '?c$LN"8b|t?EHgOba2bA5~9)Iw@EEku|;?m|sKhy*7k(IT;A', "|GNpF<uKhq*", "II?I)HM", "F7d{BkBy]ed_!LH682SbQ~KbhKy2}gTWz&N*/ahH$", "`F4n}>05g~i!4", "@*V^d3+5ycLtm&g9&Ot,B2dwaP>:f*_W9_wEV*)~XcHpFF#dDcgo@GcU", "I,M,+IbbM~^K2$W+Pv7H[:6+#Nz", 'i[fnypadk~._zg1d*YApo~511(3C"8E6=3Trq;/G+eAG~l^B', 'r&!$(Gt^jcfr4.H|ZYd*i`84p??n?zJWP9"&Rp%1{ZWn`B]A8u?,bTvy,', ",I0amx.C9_]3jz;u8smH^;7@1XFR?.t?QO3EkD14r>p$NFq+", "cJ8ObjM", "}Z:IFp(ypPzq_Q3&0JVn!`@@ltu;UxCdIZg", '`J_{y~zH"{$2/;Q', "9EI*/8Cwi?$1@x#&", "R2TrC2[5g", "W7=p}H/jJIpPr2Cddz{RdJ~0y{7nGQPZ6vgRY%84", ".O8L~EUf9:rz[$", "}>I*5xMDycmb4", "s_laD+5@cFgGr<FdHAQvU_];FXay<lRByCFp(po;u?9q%F}!`2l*fswW,", "b`_*y~ZHCP!E4z=!/(DrgKu^Ie#K7xL9{**,&Bbb_Ph", '>tCpsc)@tN#!>w3A.E$%wGj=?N!Z"`Vl!Iyo0>ylTKi4_;@5:F%{', "Wb~Ecw_U", "TgZbTweW4Y9+CQn0~>6W1wc=yI^vtQ0dL~~(|B_U", ")E;r{#]1=wlteg@", "B`kbS_]@lQ&EPkMDa|JrJ#wdg{", ")AxOh+M", "#ABHk[M", "<GERJz~1Bw]39w6Aj,!AVJkd[F", "5C}I}V_ya:T4j77", 'KdB$e]clC(cyp7VyaZ`Hd1O=[>~33Rq+>Z"xCjM', "V21HmaUeyIb#pnId8sg", "QNunvvguMq}s/;?d*Z^(5_M", "ht+O7D^E>_Xyp7>66Jo&);zHk{jKh1jGFCGb_RBwMyGRY1?]IId^e%pyp?T", "0c2HyB)09t&R,k,", "|Ibrjv`~^>/b>ssud?|rM#BWk7f_;c*]&{MWRp65FqnQi$ey", "]9$L7D04", "_FA|cC^NAq~pG2Wly&#$}V,H|?", "7EI|MC|l,5AH<Rn0E2^oFp}G(rTj~;/6FcJ%2d}lycjD7Fa5MqbrVj#bA7Gz4", ":{wE}xICFy~|?c$AqIOnrzZ=4~n%~RMDg~WA+TwCycjsMz:+}[0*_ROU", "^[=Hn8o6$", "O{vOF%+bG{So,&(&;_ox/BP6%QA;h.k]ZIO,(v&W/>dH.1^]4c#Il>`4", '2zB$*J75LeH;R$"6gY+o?', "(+i,j%#~^tw>olCds_l{i1.H{%E", ";II3Ck#@T:3*0F86z2t,EoODNKIprFDB~{j*r=$f.~U{4", "VdW$,zi)n?(0FL/+u9pxg_4^Qqy_`&dyQ2Jo/)?+WNBzGLr", "ou6IZp}jwZxX^&d&j3},Z", "egrOEEM", "}grRUG`~ft(RkFbD7&j3,G++E{N:FLsuqE$b}1>N8~I", "+0vEYz#4%err7&JBqITHgR%1X58c)z@u;_JbCo!w3?N>:n%6IgR*H]i4", 'w05OvxJJ,ebG$n6uQ*VRM"0bVIG;4', '_F^KN"3;wF2A_2xdc&C|h2~6zymYl1PBaM', 'nCo`j`dD{F:HPkA?"fKvG)kwCX3jt$gyf9g', "}?iI^zg^WX?#{L:Gc_DbN#[^g{LJ`g?GV9sAV1$W$QW%jgX0:[gv?pMyfP", "Bb^(V>cJC:G", ',$W$|1xjw_HlEwnfB9Jv%E=vDe"K_Q{A3Exn._/J]QnRqL_0RF}{Q%V6<c8SM', 'T>J@L;FDLrh;AgcWMCcoaDYe>td+)D:+nc+R2j,w/Z:|"7@', "z2<,z*PQn_]p0g4lpM", "6Joxr;}_oKH|*RrB4*$r@<L5a:LT2.a&H&BA63zH1cg^3u^5D0rEC*2NfZO?4", "dYd*/B$f>:)!d1KnRgpbu)Ml+edroDU?@~[rCo36g", ":GQAsK==?N%*,<^B}|)ABJEb#Y", "lCWA_Gt02I%", "=z8K#vM", 'q`O{!pCd55x:"`rB=s$r?_q6P?C|)$M9*YS(WjclvZ2Xlgc06Z^LGJb@bX9', "9GYor<sy0e5;78]5R0%{u", "eg8OndA@%Q9+0UF", 's_UR">m~{t!GG2f&;Z6Idj)@$', "_{Tr/)ZleY", "@J#,Ew3b:QX3P&j&t_@{Bke=:Z?R0B2A)]V,Ucm@$eXK7kh&>2GR<~/YYF!p4", "!bXO+T+QI5=s{T2AA2AH>]BU4I0zCQrAf9.,:#Q6_P?Wu.65#2+RdIY(GcV_4", "qt>o?~&(.{g.<$65!C`p6*~0L", "$~uW?`6;(rHjSsiba>e*zJ94N:WwxTGlO,7HEN(y55zFy27n", "Z{pb:NEQqe,.4", "LIt,&8i?^PB|}`L9KGYv.p^#8{;7UT3u>t1,P8;6;w[%4", ",0j3rBMf{rJqZnY&I[~EIK,D3tb;,B}!asEK+)K@UI&QmBQ", "UcN*jvq6X5A@.`^]^M", "rdNp%EGytchX=u%+<zI{ax9NQq=u9wVDtgxOq", "w[,VQv?+}?is@ksyP~h@Y;&D{Zsjw*Ulv[>v_c=J3?lgZ7=|TJD@", "!JBH7%Ul;wg.,L", "8tHK5BGW{FXuEBtDK~T|N]eC_:.#Axgui:uWMD|Y+5C3rTyG", "dIO{JK159PpPEw.ZuCVE63|YVYrJ,L", "HtkbDJXC&>RoO`M0y2!pK2P6H~n?RgXlfbfE4ccU", 'L$V,iB1~,5:$L"DAB9.V<%oN77Ukqco5vM', "RgwE^zOlj~$wFLRA*[N,fJS~Mq%sCw}GRt6^G)(H?IRPyL", "|`RIzJcWVcMIY>gyi[=H)[rH`w<<$`P&xtBp6TM", 'ryF%UGkYRZJs"g;ltM', "bZB@dJ#@_75nR>q6$&J&h2M", "as1|Hoew>?YJoR|0YO~,?BA+oPn", "&2)@E^M", '2,a|MGK+oFQ^&LA2U{"oK"!D[K$I{D$WAYk(gK.l=ecO$`i.2Yu,}ai;CXh>4', "_JfnE:BWSeC$nUTfGcOE(%M", "K[`IWICwyY?g<ltW],l,,%slC>ARaBruuI:Eu>K@17T@:8LA}F$ovvzwZ{", "PN&RVJlWjY", "btgLr<DlRwykr2&6`t;%Y;7KN:iO^&22TzAWi~yCdQrr4", "Q~Q@gCFU", 'NzN$))K6yNms[.y]K~4^3pj,~t"sHn2u', "Ezs`SGBH.7", "o|9b,cM", "NzGbD+~bbXwFp89]n`N$FDhH4~(^H$g?QY@VMRM", "3>N*|aV5Rtgn$nu6q4", 'VIlaHoCUi_tsggb0ZdiI"`lWg', "i|cvr<y(c(.k,2tludDv;vM", 'w?_ASCm6"eV#$8+Aw[q@Y%NErtrtPFB2Ly]*udCy$', "5C~,hj$f@", 'AC"bPv|=kY0p8+:|zA~EvBrCvP8O5xcf', "8saAFz7@V{/C]sG2|dURA+}jt~EPu.0+L+IpcEBykI+rD18GS0HbP=M", "RFa|L%)?zX(,h>o]+7GRMcZH5YYRJcWbe>Mn?_3b*{|E3lEn", ">tB3mVlW0Q{RD1x|L`.n@vyCKe(0~D<nrJCA)xZvzy/u4ReyvJU", "C~pA5<M", "0`GEav!lAywF9&wbP2EOazyDA7Cl?DsBpG{n++LNT>JK6.tf", "FcnO`;94", "XEBAo<ZU", "B&Jx9N[4", "6vRhcw;5", "6T=@:w(", "W:Uqy", "TdnbRUup", "]A#Ok3&", "okW]CoCf", "Kd,#9n]&", "XO=}{q8+z^VI5", "Lt3h9kN5", "^3M0P", "4}$gN(}f", "!jDeS4Ru", "^v%0i2J5", "vv89U", "LQ8sD`~N", "*;csY", "QiOtDHEf", "]Voy&(^D", '#*sy?La^;S",=|}W@z!Mhh<7+$mob/}W+_4N+@#GkIovU2@*/*R9M', '?>WH(3*pOCZbFRUJ%7KDVV]iMNqz$AUJb9lQ::sa%(Zdy}F`["', "[|r`agLb9z~vL", "`A3yd+?qYM4Jk", "RAG#hO4mCo@^k", "jvEP", "ppsG9IzSW#", "!{h6dLM", 'zJ[t~2"ps', "!{h6dL]N", "jdy[", "Z`q(sJ1z", "W$3~]0Mz", ")vNm^Rp=", "3(6Sy", "y$o[r9!z", "$$a5A", "6$^sQLV=", "G`bsH", '^G$o";M', "=El{O`#4", "fV?3mI^O", "Acj{GaCU", "xG`0", 'jQ*nXbUcGv"wG', "7k,0XbVL", "BJW."]), Gr(fr = function(...UU) {
      Gr(UU[xr[13]] = xr[1], UU[xr[5]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], UU[xr[0]] = xr[68], UU[xr[14]] = []);
      try {
        Gr(UU[xr[0]] = Object, UU[xr[14]][xr[24]]("".__proto__.constructor.name))
      } catch (Tr) {}
      UU: for (UU[xr[15]] = xr[1]; UU[xr[15]] < UU[xr[5]][xr[13]]; UU[xr[15]]++) try {
        for (UU[xr[0]] = UU[xr[5]][UU[xr[15]]](), UU[-xr[16]] = xr[1]; UU[-xr[16]] < UU[xr[14]][xr[13]]; UU[-xr[16]]++)
          if (typeof UU[xr[0]][UU[xr[14]][UU[-xr[16]]]] === xr[17]) continue UU;
        return UU[xr[0]]
      } catch (Tr) {}
      return UU[xr[0]] || this
    }() || {}, Wr = fr.TextDecoder, qr = fr.Uint8Array, lr = fr[xr[75]], Rr = fr.String || String, Fr = fr.Array || Array, Pr = function(...UU) {
      return Gr(UU[xr[13]] = xr[1], UU[xr[5]] = new Fr(xr[46]), UU[xr[0]] = Rr[xr[21]] || Rr.fromCharCode, UU[xr[18]] = []),
        function(pU) {
          var aU, EU, cU, XU;
          for (Gr(EU = void 0, cU = pU[xr[13]], UU[xr[18]][xr[13]] = xr[1]), XU = xr[1]; XU < cU;) Gr(EU = pU[XU++], EU <= xr[45] ? aU = EU : EU <= xr[69] ? aU = (31 & EU) << xr[20] | pU[XU++] & xr[19] : EU <= 239 ? aU = (15 & EU) << xr[23] | (pU[XU++] & xr[19]) << xr[20] | pU[XU++] & xr[19] : Rr[xr[21]] ? aU = (EU & xr[22]) << 18 | (pU[XU++] & xr[19]) << xr[23] | (pU[XU++] & xr[19]) << xr[20] | pU[XU++] & xr[19] : (aU = xr[19], XU += xr[15]), UU[xr[18]][xr[24]](UU[xr[5]][aU] || (UU[xr[5]][aU] = UU[xr[0]](aU))));
          return UU[xr[18]].join("")
        }
    }()), Br(122) + xr[0] in Yr && function() {
      function UU(...UU) {
        return UU[xr[13]] = xr[2], UU[xr[1]][xr[2]] * xr[26] + (UU[xr[1]][xr[1]] < xr[1] ? xr[25] | UU[xr[1]][xr[1]] : UU[xr[1]][xr[1]])
      }

      function pU(...UU) {
        switch (UU[xr[13]] = xr[2], ((UU[xr[1]] & xr[25]) !== xr[1]) * xr[2] + (UU[xr[1]] < xr[1]) * xr[14]) {
          case xr[1]:
            return [UU[xr[1]] % xr[25], Math.trunc(UU[xr[1]] / xr[26])];
          case xr[2]:
            return [UU[xr[1]] % xr[25] - xr[25], Math.trunc(UU[xr[1]] / xr[26]) + xr[2]];
          case xr[14]:
            return [((UU[xr[1]] + xr[25]) % xr[25] + xr[25]) % xr[25], Math.round(UU[xr[1]] / xr[26])];
          case xr[15]:
            return [UU[xr[1]] % xr[25], Math.trunc(UU[xr[1]] / xr[26])]
        }
      }
      let aU = UU([xr[14], xr[42]]),
        EU = UU([xr[2], xr[14]]),
        cU = aU + EU,
        XU = cU - EU,
        dU = XU * xr[14],
        HU = dU / xr[14];
      Gr(console.log(pU(cU)), console.log(pU(XU)), console.log(pU(dU)), console.log(pU(HU)))
    }(), Gr(Ir = Object[Br(123)](xr[49]), Zr = void 0), Gr(br = (...UU) => {
      function pU(UU) {
        var pU, aU, EU, cU, XU, dU, HU;
        for (Gr(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = xr[1], XU = xr[1], dU = -xr[2]), HU = xr[1]; HU < aU; HU++) {
          var sU = 'HOtbQkTsKWLgGZFapfScDCrhEeUmYNiBAPdIXxnJV6_}qjz(8]"Rl7w>o/y&<^9=5v`u?0{4%;:$23!~)*@#.1,[|M+'.indexOf(pU[HU]);
          if (sU !== -xr[2])
            if (dU < xr[1]) dU = sU;
            else {
              Gr(dU += sU * xr[30], cU |= dU << XU, XU += (dU & xr[32]) > xr[33] ? xr[34] : xr[35]);
              do {
                Gr(EU.push(cU & xr[12]), cU >>= xr[11], XU -= xr[11])
              } while (XU > xr[22]);
              dU = -xr[2]
            }
        }
        return dU > -xr[2] && EU.push((cU | dU << XU) & xr[12]), ur(EU)
      }
      UU[xr[13]] = xr[2];
      const aU = Kr(UU[xr[1]]),
        EU = Jb(9);
      UU[xr[2]] = xr[68];
      try {
        function dU(...UU) {
          for (Gr(UU[xr[13]] = xr[2], UU[-xr[69]] = '*Odx<9YC{4W/?M5mwB+f#>iKU|PlG=Ss]rz76X`["khp~}tv%$jAc2e1:0;V&RDn.bag)u@qIyN^o(,FQH_J!ZEL38T', UU[xr[14]] = "" + (UU[xr[1]] || ""), UU[xr[15]] = UU[xr[14]].length, UU[xr[10]] = [], UU[xr[48]] = xr[1], UU[xr[20]] = xr[1], UU[xr[22]] = -xr[2]), UU[xr[27]] = xr[1]; UU[xr[27]] < UU[xr[15]]; UU[xr[27]]++)
            if (UU[xr[70]] = UU[-xr[69]].indexOf(UU[xr[14]][UU[xr[27]]]), UU[xr[70]] !== -xr[2])
              if (UU[xr[22]] < xr[1]) UU[xr[22]] = UU[xr[70]];
              else {
                Gr(UU[xr[22]] += UU[xr[70]] * xr[30], UU[xr[48]] |= UU[xr[22]] << UU[xr[20]], UU[xr[20]] += (UU[xr[22]] & xr[32]) > xr[33] ? xr[34] : xr[35]);
                do {
                  Gr(UU[xr[10]].push(UU[xr[48]] & xr[12]), UU[xr[48]] >>= xr[11], UU[xr[20]] -= xr[11])
                } while (UU[xr[20]] > xr[22]);
                UU[xr[22]] = -xr[2]
              } return UU[xr[22]] > -xr[2] && UU[xr[10]].push((UU[xr[48]] | UU[xr[22]] << UU[xr[20]]) & xr[12]), ur(UU[xr[10]])
        }

        function HU(...UU) {
          return UU[xr[13]] = xr[2], typeof rr[UU[xr[1]]] === xr[17] ? rr[UU[xr[1]]] = dU(Tr[UU[xr[1]]]) : rr[UU[xr[1]]]
        }
        UU[xr[2]] = EU[HU(149)](aU)
      } catch (Ir) {
        function hU(...UU) {
          for (Gr(UU[xr[13]] = xr[2], UU[xr[5]] = 'MN?Wg9su=[o/>;Sc_E@l~7vmp5`&wxt^}fA,*Vj$y8Bd.ika(4n{h]JzCZ<+TXH3Rq%b!:#0K|"126)DLYrUPOIGQeF', UU[xr[14]] = "" + (UU[xr[1]] || ""), UU[xr[18]] = UU[xr[14]].length, UU[xr[10]] = [], UU[xr[44]] = xr[1], UU[xr[30]] = xr[1], UU[xr[71]] = -xr[2]), UU[xr[27]] = xr[1]; UU[xr[27]] < UU[xr[18]]; UU[xr[27]]++)
            if (UU[xr[29]] = UU[xr[5]].indexOf(UU[xr[14]][UU[xr[27]]]), UU[xr[29]] !== -xr[2])
              if (UU[xr[71]] < xr[1]) UU[xr[71]] = UU[xr[29]];
              else {
                Gr(UU[xr[71]] += UU[xr[29]] * xr[30], UU[xr[44]] |= UU[xr[71]] << UU[xr[30]], UU[xr[30]] += (UU[xr[71]] & xr[32]) > xr[33] ? xr[34] : xr[35]);
                do {
                  Gr(UU[xr[10]].push(UU[xr[44]] & xr[12]), UU[xr[44]] >>= xr[11], UU[xr[30]] -= xr[11])
                } while (UU[xr[30]] > xr[22]);
                UU[xr[71]] = -xr[2]
              } return UU[xr[71]] > -xr[2] && UU[xr[10]].push((UU[xr[44]] | UU[xr[71]] << UU[xr[30]]) & xr[12]), ur(UU[xr[10]])
        }

        function DU(...UU) {
          return UU[xr[13]] = xr[2], typeof rr[UU[xr[1]]] === xr[17] ? rr[UU[xr[1]]] = hU(Tr[UU[xr[1]]]) : rr[UU[xr[1]]]
        }
        throw Gr(console[DU(150)](aU), EU[DU(xr[62])](aU, {
          [DU(152) + DU(xr[48])](...UU) {
            function pU(...UU) {
              for (Gr(UU[xr[13]] = xr[2], UU[xr[5]] = 'xz=}*8[5.(72yOY#b?ef4H:$_AKs&~)Toc]N3Xq+"^pUV,@Q<Lk`6nBFIZt%jRlw/v;uW!aCmJS19hdD0{GiEMr|gP>', UU[xr[14]] = "" + (UU[xr[1]] || ""), UU[xr[18]] = UU[xr[14]].length, UU[-xr[70]] = [], UU[xr[57]] = xr[1], UU[xr[73]] = xr[1], UU[xr[22]] = -xr[2]), UU[xr[11]] = xr[1]; UU[xr[11]] < UU[xr[18]]; UU[xr[11]]++)
                if (UU[-xr[72]] = UU[xr[5]].indexOf(UU[xr[14]][UU[xr[11]]]), UU[-xr[72]] !== -xr[2])
                  if (UU[xr[22]] < xr[1]) UU[xr[22]] = UU[-xr[72]];
                  else {
                    Gr(UU[xr[22]] += UU[-xr[72]] * xr[30], UU[xr[57]] |= UU[xr[22]] << UU[xr[73]], UU[xr[73]] += (UU[xr[22]] & xr[32]) > xr[33] ? xr[34] : xr[35]);
                    do {
                      Gr(UU[-xr[70]].push(UU[xr[57]] & xr[12]), UU[xr[57]] >>= xr[11], UU[xr[73]] -= xr[11])
                    } while (UU[xr[73]] > xr[22]);
                    UU[xr[22]] = -xr[2]
                  } return UU[xr[22]] > -xr[2] && UU[-xr[70]].push((UU[xr[57]] | UU[xr[22]] << UU[xr[73]]) & xr[12]), ur(UU[-xr[70]])
            }

            function aU(...UU) {
              return UU[xr[13]] = xr[2], typeof rr[UU[xr[1]]] === xr[17] ? rr[UU[xr[1]]] = pU(Tr[UU[xr[1]]]) : rr[UU[xr[1]]]
            }
            return aU(154) in Yr && function(...UU) {
              var pU;
              Gr(UU[xr[13]] = xr[1], pU = function(...UU) {
                Gr(UU[xr[13]] = xr[2], this.capacity = UU[xr[1]], this.length = xr[1], this.map = {}, this.head = xr[49], this.tail = xr[49])
              }, pU.prototype.get = function(...UU) {
                var pU;
                return Gr(UU[xr[13]] = xr[2], pU = this.map[UU[xr[1]]]), pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -xr[2]
              }, pU.prototype.put = function(...UU) {
                Gr(UU[xr[13]] = xr[14], this.map[UU[xr[1]]] ? (this.remove(this.map[UU[xr[1]]]), this.insert(UU[xr[1]], UU[xr[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[xr[1]], UU[xr[2]])) : (this.insert(UU[xr[1]], UU[xr[2]]), this.length++))
              }, pU.prototype.remove = function(...UU) {
                Gr(UU[xr[13]] = xr[2], UU[xr[5]] = UU[xr[1]].prev, UU[-xr[74]] = UU[xr[1]].next), UU[-xr[74]] && (UU[-xr[74]].prev = UU[xr[5]]), UU[xr[5]] && (UU[xr[5]].next = UU[-xr[74]]), this.head === UU[xr[1]] && (this.head = UU[-xr[74]]), this.tail === UU[xr[1]] && (this.tail = UU[xr[5]]), delete this.map[UU[xr[1]].key]
              }, pU.prototype.insert = function(...UU) {
                Gr(UU[xr[13]] = xr[14], UU[xr[14]] = new List(UU[xr[1]], UU[xr[2]]), this.tail ? (this.tail.next = UU[xr[14]], UU[xr[14]].prev = this.tail, this.tail = UU[xr[14]]) : (this.tail = UU[xr[14]], this.head = UU[xr[14]]), this.map[UU[xr[1]]] = UU[xr[14]])
              }, console.log(pU))
            }(), Zr = [UU, {}], Nr(aU(155), aU(156) + aU(xr[4]), aU(158) + aU(xr[56]))[aU(160) + aU(xr[28])]
          }
        })), Ir
      }
      const cU = ob(9, UU[xr[2]]),
        XU = kV[xr[75]][Br(162)](xr[42]);
      return XU[Br(163) + function(...UU) {
        return UU[xr[13]] = xr[2], typeof rr[UU[xr[1]]] === xr[17] ? rr[UU[xr[1]]] = pU(Tr[UU[xr[1]]]) : rr[UU[xr[1]]]
      }(164) + "E"](9), kV[xr[75]].concat([XU, cU])
    }, Cr = (...UU) => {
      function pU(...UU) {
        for (Gr(UU[xr[13]] = xr[2], UU[xr[5]] = 'yv<~BfFN0XA8o@4G!*?mwh1W+pEk{>5x"c3K[ltR]S(;Vnu%.M9Q^jaO|_76iIYsC}2z/#)r&Ud`DJq,$PHg:TLe=Zb', UU[xr[76]] = "" + (UU[xr[1]] || ""), UU[xr[77]] = UU[xr[76]].length, UU[xr[10]] = [], UU[xr[57]] = xr[1], UU[-xr[79]] = xr[1], UU[xr[22]] = -xr[2]), UU[xr[11]] = xr[1]; UU[xr[11]] < UU[xr[77]]; UU[xr[11]]++)
          if (UU[xr[78]] = UU[xr[5]].indexOf(UU[xr[76]][UU[xr[11]]]), UU[xr[78]] !== -xr[2])
            if (UU[xr[22]] < xr[1]) UU[xr[22]] = UU[xr[78]];
            else {
              Gr(UU[xr[22]] += UU[xr[78]] * xr[30], UU[xr[57]] |= UU[xr[22]] << UU[-xr[79]], UU[-xr[79]] += (UU[xr[22]] & xr[32]) > xr[33] ? xr[34] : xr[35]);
              do {
                Gr(UU[xr[10]].push(UU[xr[57]] & xr[12]), UU[xr[57]] >>= xr[11], UU[-xr[79]] -= xr[11])
              } while (UU[-xr[79]] > xr[22]);
              UU[xr[22]] = -xr[2]
            } return UU[xr[22]] > -xr[2] && UU[xr[10]].push((UU[xr[57]] | UU[xr[22]] << UU[-xr[79]]) & xr[12]), ur(UU[xr[10]])
      }
      UU[xr[13]] = xr[2];
      const aU = KC(UU[xr[1]]);
      if (aU[Br(165) + function(...UU) {
          return UU[xr[13]] = xr[2], typeof rr[UU[xr[1]]] === xr[17] ? rr[UU[xr[1]]] = pU(Tr[UU[xr[1]]]) : rr[UU[xr[1]]]
        }(xr[60])]) {
        function EU(...UU) {
          for (Gr(UU[xr[13]] = xr[2], UU[xr[5]] = 'TGLqiHdhMI.szW1J5NuRf;3+E]F*~}UBnCxpc@o<D|:9K{b^t$&Q,gSZA4PmVekvyX6a?jwlY`/2O0_[")>#!=%78(r', UU[xr[14]] = "" + (UU[xr[1]] || ""), UU[-xr[80]] = UU[xr[14]].length, UU[xr[10]] = [], UU[xr[57]] = xr[1], UU[xr[20]] = xr[1], UU[xr[7]] = -xr[2]), UU[xr[27]] = xr[1]; UU[xr[27]] < UU[-xr[80]]; UU[xr[27]]++)
            if (UU[xr[29]] = UU[xr[5]].indexOf(UU[xr[14]][UU[xr[27]]]), UU[xr[29]] !== -xr[2])
              if (UU[xr[7]] < xr[1]) UU[xr[7]] = UU[xr[29]];
              else {
                Gr(UU[xr[7]] += UU[xr[29]] * xr[30], UU[xr[57]] |= UU[xr[7]] << UU[xr[20]], UU[xr[20]] += (UU[xr[7]] & xr[32]) > xr[33] ? xr[34] : xr[35]);
                do {
                  Gr(UU[xr[10]].push(UU[xr[57]] & xr[12]), UU[xr[57]] >>= xr[11], UU[xr[20]] -= xr[11])
                } while (UU[xr[20]] > xr[22]);
                UU[xr[7]] = -xr[2]
              } return UU[xr[7]] > -xr[2] && UU[xr[10]].push((UU[xr[57]] | UU[xr[7]] << UU[xr[20]]) & xr[12]), ur(UU[xr[10]])
        }

        function cU(...UU) {
          return UU[xr[13]] = xr[2], typeof rr[UU[xr[1]]] === xr[17] ? rr[UU[xr[1]]] = EU(Tr[UU[xr[1]]]) : rr[UU[xr[1]]]
        }
        return Vr(Jb(aU[xr[81]])[cU(167)](aU[cU(168) + cU(169)]))
      }
      throw new FC(aU[xr[81]])
    });
    var Sr = aU(908);
    const ir = {
      description: "Bloxd Replay",
      accept: {
        [JV.d]: JV.b
      }
    };

    function jr() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, Sr.d)()
    }

    function er(UU) {
      return UU instanceof DOMException && "AbortError" === UU.name
    }
    async function Qr() {
      try {
        const [UU] = await window.showOpenFilePicker({
          multiple: !1,
          types: [ir]
        }), pU = await UU.getFile();
        return {
          handle: UU,
          bytes: new Uint8Array(await pU.arrayBuffer())
        }
      } catch (UU) {
        if (er(UU)) return null;
        throw UU
      }
    }
    async function tr(UU) {
      const pU = {
        mode: "readwrite"
      };
      return "granted" === await UU.queryPermission(pU) || "granted" === await UU.requestPermission(pU)
    }
    async function Jr(UU) {
      if (UU && await tr(UU)) return UU;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, JV.l)(),
          types: [ir]
        })
      } catch (pU) {
        if (er(pU)) return null;
        throw pU
      }
    }
    async function yr(UU, pU) {
      const aU = await UU.createWritable();
      await aU.write(new Blob([pU], {
        type: JV.d
      })), await aU.close()
    }
    var kr = aU(11029);
    let or = !1;
    async function gr(UU, pU) {
      var aU, EU;
      const {
        files: cU
      } = pU, XU = cU.replayKey();
      if (null === XU) return "none";
      if (or) throw new Error(kr.b.saveBusy.text);
      const dU = null !== (aU = null === (EU = cU.saveRefusal) || void 0 === EU ? void 0 : EU.call(cU)) && void 0 !== aU ? aU : null;
      if (null !== dU) throw new Error(dU);
      if (!pU.pickerSupported() && !pU.downloadSupported()) throw new Error(kr.b.appCantSave.text);
      or = !0;
      try {
        return await mr(UU, pU, XU)
      } finally {
        or = !1
      }
    }
    async function mr(UU, pU, aU) {
      const {
        files: EU
      } = pU, cU = () => EU.replayKey() === aU, XU = (UU, pU) => {
        cU() && EU.markSaved(UU, pU)
      };
      let dU = null;
      if (pU.pickerSupported()) {
        try {
          if (dU = await pU.chooseFile(UU ? null : EU.fileHandle()), null === dU) return "Fp"
        } catch (sU) {
          pU.onFallback(sU)
        }
        if (!cU()) throw new Error(kr.b.saveClosed.text)
      }
      const HU = await EU.encode();
      if (null === HU) {
        if (null !== dU) throw new Error(kr.b.saveClosed.text);
        return "none"
      }
      if (null !== dU) try {
        return await pU.write(dU, HU), XU(dU), "written"
      } catch (sU) {
        pU.onFallback(sU)
      }
      return XU(null, pU.download(HU)), "downloaded"
    }
    var wr = aU(43666),
      Or = aU(11024),
      UT = aU(11053),
      pT = aU(43669);
    const aT = [{
        label: "Linear",
        easing: pT.k
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: pT.g
      }, {
        label: "Ease Out",
        easing: pT.j
      }, {
        label: "Ease In Out",
        easing: pT.e
      }],
      ET = 200,
      cT = 150;

    function XT(UU) {
      const pU = UU => Number(UU.toFixed(3)).toString();
      return `cubic-bezier(${pU(UU[0])}, ${pU(UU[1])}, ${pU(UU[2])}, ${pU(UU[3])})`
    }

    function dT(UU, pU) {
      return {
        cx: 25 + UU * cT,
        cy: 25 + (1 - pU) * cT
      }
    }

    function HT(UU, pU, aU) {
      const EU = UU - aU.left,
        cU = pU - aU.top;
      return {
        x: kU.e.clamp((EU - 25) / cT, 0, 1),
        y: kU.e.clamp(1 - (cU - 25) / cT, -1, 2)
      }
    }

    function sT(UU, pU, aU, EU, cU) {
      return {
        x: (0, pT.r)(UU, aU, cU),
        y: (0, pT.r)(pU, EU, cU)
      }
    }
    const hT = (0, XU.memo)((function(UU) {
        let {
          value: pU,
          onChange: aU
        } = UU;
        const EU = (0, XU.useRef)(null),
          cU = (0, XU.useRef)(null),
          [dU, HU] = (0, XU.useState)(null),
          sU = (0, XU.useCallback)((() => {
            const UU = EU.current;
            if (!UU) return;
            const aU = UU.getContext("2d");
            if (!aU) return;
            const cU = window.devicePixelRatio || 1;
            UU.width = ET * cU, UU.height = ET * cU, aU.setTransform(cU, 0, 0, cU, 0, 0), aU.clearRect(0, 0, ET, ET), aU.fillStyle = "rgba(38, 52, 93, 0.85)", aU.fillRect(0, 0, ET, ET), aU.beginPath();
            const XU = dT(0, 0),
              HU = dT(1, 1);
            aU.moveTo(XU.cx, XU.cy), aU.lineTo(HU.cx, HU.cy), aU.strokeStyle = "rgba(164, 164, 164, 0.35)", aU.setLineDash([3, 3]), aU.stroke(), aU.setLineDash([]);
            const [sU, hU, DU, vU] = pU, AU = dT(sU, hU), nU = dT(DU, vU);
            aU.strokeStyle = "rgba(252, 211, 115, 0.55)", aU.lineWidth = 1.5, aU.beginPath(), aU.moveTo(XU.cx, XU.cy), aU.lineTo(AU.cx, AU.cy), aU.moveTo(HU.cx, HU.cy), aU.lineTo(nU.cx, nU.cy), aU.stroke(), aU.strokeStyle = "#fcd373", aU.lineWidth = 2, aU.beginPath();
            for (let pU = 0; pU <= 50; pU++) {
              const UU = sT(sU, hU, DU, vU, pU / 50),
                EU = dT(UU.x, UU.y);
              0 === pU ? aU.moveTo(EU.cx, EU.cy) : aU.lineTo(EU.cx, EU.cy)
            }
            aU.stroke();
            const MU = (UU, pU, EU) => {
              aU.beginPath(), aU.arc(UU, pU, EU ? 6 : 5, 0, 2 * Math.PI), aU.fillStyle = EU ? "#ffb914" : "#fcd373", aU.fill(), aU.strokeStyle = "#1a1f2e", aU.lineWidth = 1.5, aU.stroke()
            };
            MU(AU.cx, AU.cy, "p1" === dU), MU(nU.cx, nU.cy, "p2" === dU)
          }), [dU, pU]);
        (0, XU.useEffect)((() => {
          sU()
        }), [sU]);
        const hU = (0, XU.useCallback)(((UU, XU) => {
            const dU = EU.current,
              HU = cU.current;
            if (!dU || !HU) return;
            const sU = dU.getBoundingClientRect(),
              {
                x: hU,
                y: DU
              } = HT(UU, XU, sU);
            aU("p1" === HU ? [hU, DU, pU[2], pU[3]] : [pU[0], pU[1], hU, DU])
          }), [aU, pU]),
          DU = (0, XU.useCallback)((UU => {
            const aU = EU.current;
            if (!aU) return;
            const XU = aU.getBoundingClientRect();
            let {
              x: dU,
              y: sU
            } = HT(UU.clientX, UU.clientY, XU);
            dU = kU.e.clamp(dU, 0, 1), sU = kU.e.clamp(sU, 0, 1);
            const [DU, vU, AU, nU] = pU.map((UU => kU.e.clamp(UU, 0, 1))), MU = Math.hypot(dU - DU, sU - vU), KU = Math.hypot(dU - AU, sU - nU), VU = MU <= KU ? "p1" : "p2";
            ("p1" === VU ? MU : KU) > .12 || (cU.current = VU, HU(VU), aU.setPointerCapture(UU.pointerId), hU(UU.clientX, UU.clientY))
          }), [hU, pU]),
          AU = (0, XU.useCallback)((UU => {
            cU.current && hU(UU.clientX, UU.clientY)
          }), [hU]),
          nU = (0, XU.useCallback)((UU => {
            cU.current = null, HU(null), UU.currentTarget.hasPointerCapture(UU.pointerId) && UU.currentTarget.releasePointerCapture(UU.pointerId)
          }), []);
        return (0, vU.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, vU.jsx)("canvas", {
            ref: EU,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: ET,
              height: ET
            },
            onPointerDown: DU,
            onPointerMove: AU,
            onPointerUp: nU,
            onPointerCancel: nU
          }), (0, vU.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: XT(pU)
          })]
        })
      })),
      DT = 12;

    function vT(UU, pU, aU) {
      const EU = window.innerWidth,
        cU = window.innerHeight,
        XU = pU / 2;
      let dU = UU.left + UU.width / 2;
      dU = Math.max(DT + XU, Math.min(dU, EU - DT - XU));
      const HU = UU.top - 8 - DT,
        sU = cU - UU.bottom - 8 - DT,
        hU = HU < aU && sU >= HU;
      let DU;
      if (hU) {
        DU = UU.bottom + 8;
        DU + aU > cU - DT && (DU = cU - DT - aU), DU = Math.max(DT, DU)
      } else {
        DU = UU.top - 8;
        DU - aU < DT && (DU = DT + aU)
      }
      return {
        left: dU,
        top: DU,
        placeBelow: hU
      }
    }

    function AT(UU) {
      return {
        left: UU.left + UU.width / 2,
        top: UU.top - 8
      }
    }

    function nT(UU, pU) {
      const [aU, EU] = (0, XU.useState)(null);
      return (0, XU.useLayoutEffect)((() => {
        const aU = UU.current;
        if (!aU) return;
        const {
          width: cU,
          height: XU
        } = aU.getBoundingClientRect();
        EU(vT(pU, cU, XU))
      }), [pU, UU]), aU
    }

    function MT(UU, pU, aU) {
      (0, XU.useEffect)((() => (0, wv.e)("pointerdown", (EU => {
        var cU, XU;
        const dU = EU.target;
        dU instanceof Node && (null !== (cU = UU.current) && void 0 !== cU && cU.contains(dU) || null !== aU && void 0 !== aU && null !== (XU = aU.current) && void 0 !== XU && XU.contains(dU) || (0, Fa.h)(dU) || pU())
      }))), [aU, pU, UU])
    }

    function KT(UU) {
      let {
        label: pU,
        value: aU,
        onChange: EU
      } = UU;
      return (0, vU.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, vU.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: pU
        }), (0, vU.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((UU, pU) => (0, vU.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, vU.jsx)("span", {
              children: UU
            }), (0, vU.jsx)("input", {
              type: "number",
              step: "any",
              value: aU[pU],
              onChange: UU => {
                const cU = Number.parseFloat(UU.target.value);
                if (Number.isNaN(cU)) return;
                const XU = [aU[0], aU[1], aU[2]];
                XU[pU] = cU, EU(XU)
              }
            })]
          }, UU)))
        })]
      })
    }
    const VT = (0, XU.memo)((function(UU) {
        var pU, aU, EU;
        let {
          keyframe: cU,
          anchor: dU,
          hasOutgoingSegment: sU,
          onClose: hU,
          onApply: DU,
          onDelete: AU,
          onUseCurrentCamera: nU
        } = UU;
        const MU = (0, XU.useRef)(null),
          KU = nT(MU, dU.rect),
          [VU, bU] = (0, XU.useState)((() => [cU.position[0], cU.position[1], cU.position[2]])),
          [CU, rU] = (0, XU.useState)((() => [cU.direction[0], cU.direction[1], cU.direction[2]])),
          [TU, fU] = (0, XU.useState)((() => cU.easing));
        (0, XU.useEffect)((() => {
          bU([cU.position[0], cU.position[1], cU.position[2]]), rU([cU.direction[0], cU.direction[1], cU.direction[2]]), fU(cU.easing)
        }), [cU]), MT(MU, hU);
        const WU = (0, XU.useCallback)((() => {
            DU({
              rA: cU.rA,
              position: VU,
              direction: CU,
              easing: TU
            }), hU()
          }), [CU, TU, cU.rA, DU, hU, VU]),
          qU = (0, XU.useCallback)((() => {
            AU(cU.rA), hU()
          }), [cU.rA, AU, hU]),
          lU = (0, XU.useCallback)((() => {
            const UU = nU();
            UU && (bU([UU.position[0], UU.position[1], UU.position[2]]), rU([UU.direction[0], UU.direction[1], UU.direction[2]]))
          }), [nU]),
          RU = AT(dU.rect);
        return (0, vU.jsxs)(aX.e, {
          level: 3,
          ref: MU,
          className: HU()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (pU = null === KU || void 0 === KU ? void 0 : KU.placeBelow) && void 0 !== pU && pU,
            Positioned: null !== KU
          }),
          style: {
            left: `${null!==(aU=null===KU||void 0===KU?void 0:KU.left)&&void 0!==aU?aU:RU.left}px`,
            top: `${null!==(EU=null===KU||void 0===KU?void 0:KU.top)&&void 0!==EU?EU:RU.top}px`
          },
          onPointerDown: UU => {
            UU.stopPropagation()
          },
          children: [(0, vU.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, vU.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, vU.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", dU.rA]
            })]
          }), (0, vU.jsx)(KT, {
            label: "Position",
            value: VU,
            onChange: bU
          }), (0, vU.jsx)(KT, {
            label: "Direction",
            value: CU,
            onChange: rU
          }), sU && (0, vU.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, vU.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, vU.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: aT.map((UU => {
                const pU = (aU = TU, EU = UU.easing, aU[0] === EU[0] && aU[1] === EU[1] && aU[2] === EU[2] && aU[3] === EU[3]);
                var aU, EU;
                return (0, vU.jsx)(cX.V, {
                  className: HU()("ReplayKeyframePopoverPreset", {
                    Active: pU
                  }),
                  onClick: () => {
                    fU(UU.easing)
                  },
                  children: UU.label
                }, UU.label)
              }))
            }), (0, vU.jsx)(hT, {
              value: TU,
              onChange: fU
            })]
          }), (0, vU.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, vU.jsx)(cX.c, {
              className: "ReplayViewerCompactButton",
              onClick: lU,
              children: "Use current view"
            }), (0, vU.jsx)(cX.j, {
              className: "ReplayViewerCompactButton",
              onClick: WU,
              children: "Apply"
            }), (0, vU.jsx)(cX.K, {
              className: "ReplayViewerCompactButton",
              onClick: qU,
              children: "Delete"
            })]
          })]
        })
      })),
      bT = (0, XU.memo)((function(UU) {
        var pU, aU, EU;
        let {
          anchor: cU,
          hasPlaybackMark: dU,
          onClose: sU,
          onMark: hU,
          onZoom: DU,
          onCrop: AU,
          onDeleteKeyframes: nU,
          onClearMark: MU
        } = UU;
        const KU = (0, XU.useRef)(null),
          VU = nT(KU, cU.rect),
          bU = AT(cU.rect),
          CU = {
            startTick: cU.startTick,
            endTick: cU.endTick
          },
          rU = cU.endTick > cU.startTick;
        return MT(KU, sU), (0, vU.jsx)(aX.e, {
          level: 3,
          ref: KU,
          className: HU()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (pU = null === VU || void 0 === VU ? void 0 : VU.placeBelow) && void 0 !== pU && pU,
            Positioned: null !== VU
          }),
          style: {
            left: `${null!==(aU=null===VU||void 0===VU?void 0:VU.left)&&void 0!==aU?aU:bU.left}px`,
            top: `${null!==(EU=null===VU||void 0===VU?void 0:VU.top)&&void 0!==EU?EU:bU.top}px`
          },
          onPointerDown: UU => {
            UU.stopPropagation()
          },
          children: (0, vU.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, vU.jsx)(cX.j, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                hU(CU)
              },
              disabled: !rU,
              children: (0, vU.jsx)("span", {
                children: " Play range "
              })
            }), (0, vU.jsx)(cX.c, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                DU(CU)
              },
              children: (0, vU.jsx)("span", {
                children: " Zoom "
              })
            }), (0, vU.jsx)(cX.V, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                AU(CU)
              },
              disabled: !rU,
              children: (0, vU.jsx)("span", {
                children: " Crop "
              })
            }), (0, vU.jsx)(cX.V, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                nU(CU)
              },
              children: (0, vU.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), dU && (0, vU.jsx)(cX.V, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                MU()
              },
              children: (0, vU.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var CT = aU(5980);

    function rT(UU, pU, aU, EU, cU) {
      const XU = [];
      for (const dU of UU) {
        const UU = (0, UT.S)(dU.rA, pU, aU),
          HU = XU[XU.length - 1];
        void 0 !== HU && (UU - HU.left) / 100 * EU < cU ? HU.markers.push(dU) : XU.push({
          left: UU,
          markers: [dU]
        })
      }
      return XU.flatMap((UU => {
        const EU = UU.markers.filter((UU => UU.rA >= pU)),
          cU = 0 === EU.length ? -1 : (0, UT.S)(EU[0].rA, pU, aU);
        return cU >= 0 && cU <= 100 ? [{
          left: cU,
          markers: EU
        }] : []
      }))
    }

    function TT(UU) {
      UU.stopPropagation()
    }

    function fT(UU) {
      let {
        cluster: pU,
        eA: aU,
        onSeek: EU
      } = UU;
      const [cU] = pU.markers, XU = pU.markers.length, dU = pU.markers.every((UU => UU.tone === cU.tone));
      return (0, vU.jsx)(gh.g, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, vU.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: pU.markers.map(((UU, pU) => (0, vU.jsxs)("div", {
            children: [(0, vU.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: (0, UT.s)(UU.rA, aU)
            }), " ", UU.label]
          }, pU)))
        }),
        children: (0, vU.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": dU ? cU.tone : "neutral",
          style: {
            left: `${pU.left}%`
          },
          onPointerDown: TT,
          onClick: () => {
            EU(cU.rA)
          },
          "aria-label": 1 === XU ? cU.label : `${XU} moments, the first: ${cU.label}`,
          children: 1 === XU ? (0, vU.jsx)(SU.d, {
            name: cU.icon
          }) : XU
        })
      })
    }
    const WT = (0, XU.memo)((function(UU) {
        let {
          moments: pU,
          viewStart: aU,
          viewEnd: EU,
          eA: cU,
          onSeekMoment: dU
        } = UU;
        const HU = (0, XU.useRef)(null),
          [sU, hU] = (0, XU.useState)({
            track: 0,
            marker: 0
          });
        (0, XU.useEffect)((() => {
          const UU = HU.current,
            pU = () => {
              hU({
                track: UU.clientWidth,
                marker: parseFloat(getComputedStyle(UU).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            aU = new ResizeObserver(pU);
          aU.observe(UU), window.addEventListener("resize", pU);
          const EU = window.matchMedia("(pointer: coarse)");
          return EU.addEventListener("change", pU), () => {
            aU.disconnect(), window.removeEventListener("resize", pU), EU.removeEventListener("change", pU)
          }
        }), []);
        const DU = (0, XU.useMemo)((() => sU.track > 0 ? rT(pU.markers, aU, EU, sU.track, sU.marker) : []), [pU.markers, EU, aU, sU]);
        return (0, vU.jsx)("div", {
          ref: HU,
          className: "ReplayTimelineMoments",
          children: DU.map((UU => (0, vU.jsx)(fT, {
            cluster: UU,
            eA: cU,
            onSeek: dU
          }, UU.markers[0].rA)))
        })
      })),
      qT = (0, XU.memo)((function(UU) {
        let {
          moments: pU
        } = UU;
        return null === pU.followed ? null : (0, vU.jsx)(CT.e, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, vU.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: pU.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: pU.scope,
          onChange: pU.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      lT = (0, XU.memo)((function(UU) {
        var pU, aU;
        let {
          maxTick: EU,
          displayTick: cU,
          eA: dU,
          cameraKeyframes: sU,
          playbackMark: hU,
          moments: DU,
          onSeek: AU,
          onPause: nU,
          onScrubTickChange: MU,
          onMoveCameraKeyframe: KU,
          onUpdateCameraKeyframe: VU,
          onDeleteCameraKeyframe: bU,
          onUseCurrentCamera: CU,
          onMarkRange: rU,
          onCropRange: TU,
          onDeleteKeyframesInRange: fU,
          onClearMark: WU,
          zoomLevel: qU,
          onZoomLevelChange: lU
        } = UU;
        const RU = (0, XU.useRef)(null),
          FU = (0, XU.useRef)(null),
          PU = (0, XU.useRef)(!1),
          IU = (0, XU.useRef)(!1),
          ZU = (0, XU.useRef)(qU),
          xU = (0, XU.useRef)(null),
          zU = (0, XU.useRef)(null),
          BU = (0, XU.useRef)(null),
          uU = (0, XU.useRef)(null),
          [YU, NU] = (0, XU.useState)(null),
          [LU, GU] = (0, XU.useState)(cU),
          [SU, iU] = (0, XU.useState)(null),
          [jU, eU] = (0, XU.useState)(null),
          [QU, tU] = (0, XU.useState)(null),
          [JU, yU] = (0, XU.useState)(null),
          kU = (0, XU.useMemo)((() => sU.map((UU => UU.rA))), [sU]),
          oU = null !== YU && void 0 !== YU ? YU : cU,
          {
            viewStart: gU,
            viewEnd: mU
          } = (0, XU.useMemo)((() => (0, UT.p)({
            maxTick: EU,
            zoomLevel: qU,
            centerTick: LU
          })), [EU, qU, LU]);
        (0, XU.useEffect)((() => {
          if (null !== YU || null !== zU.current || null !== BU.current || null !== uU.current) return;
          if (PU.current) return void(PU.current = !1);
          if (IU.current) return void(IU.current = !1);
          const UU = ZU.current !== qU;
          ZU.current = qU, UU && GU(cU)
        }), [qU, cU, YU]);
        const wU = (0, XU.useCallback)((UU => {
            let pU = (0, UT.l)(UU, EU);
            return hU && (pU = Math.max(hU.inTick, Math.min(pU, hU.outTick))), pU
          }), [EU, hU]),
          OU = (0, XU.useCallback)((UU => {
            var pU;
            const aU = (0, UT.M)(UU, dU, hU, null !== (pU = null === DU || void 0 === DU ? void 0 : DU.gameMark) && void 0 !== pU ? pU : null);
            aU.clearMark && WU(), aU.pastMark ? (nU(), AU(aU.rA, {
              ignorePlaybackMark: !0
            })) : AU(aU.rA)
          }), [null === DU || void 0 === DU ? void 0 : DU.gameMark, WU, nU, AU, hU, dU]),
          Up = (0, XU.useCallback)(((UU, pU) => {
            const aU = wU(UU);
            AU(aU), pU && GU(aU)
          }), [wU, AU]),
          pp = (0, XU.useCallback)(((UU, pU) => {
            const aU = wU(UU);
            NU(aU), MU(aU), Up(aU, pU)
          }), [wU, Up, MU]),
          ap = (0, XU.useCallback)((() => {
            NU((UU => (null !== UU && GU(UU), null))), MU(null)
          }), [MU]),
          Ep = (0, XU.useCallback)((() => {
            tU(null), yU(null)
          }), []),
          cp = (0, XU.useCallback)((UU => {
            const pU = RU.current;
            if (!pU) return 0;
            const aU = (0, UT.y)(UU, pU);
            return (0, UT.l)((0, UT.I)(aU, gU, mU), EU)
          }), [EU, mU, gU]),
          Xp = (0, XU.useCallback)((UU => {
            const pU = FU.current;
            if (!pU) return 0;
            const aU = (0, UT.y)(UU, pU);
            return (0, UT.l)((0, UT.I)(aU, 0, EU), EU)
          }), [EU]),
          dp = (0, XU.useMemo)((() => {
            if (!SU) return [...kU];
            const UU = kU.filter((UU => UU !== SU.fromTick));
            return UU.push(SU.previewTick), UU.sort(((UU, pU) => UU - pU)), UU
          }), [kU, SU]),
          Hp = (0, XU.useMemo)((() => {
            var UU;
            return jU && null !== (UU = sU.find((UU => UU.rA === jU.rA))) && void 0 !== UU ? UU : null
          }), [sU, jU]),
          sp = (0, XU.useMemo)((() => !!Hp && sU.some((UU => UU.rA > Hp.rA))), [sU, Hp]);
        (0, XU.useEffect)((() => {
          jU && !Hp && eU(null)
        }), [jU, Hp]), (0, XU.useEffect)((() => {
          if (!JU) return () => {};
          const UU = UU => {
            "Escape" === UU.key && Ep()
          };
          return window.addEventListener("keydown", UU), () => {
            window.removeEventListener("keydown", UU)
          }
        }), [Ep, JU]);
        const hp = (0, XU.useCallback)(((UU, pU) => {
            Ep(), nU(), AU(UU, {
              ignorePlaybackMark: !0
            }), eU({
              rA: UU,
              rect: pU.getBoundingClientRect()
            })
          }), [Ep, nU, AU]),
          Dp = (0, XU.useCallback)(((UU, pU) => aU => {
            0 === aU.button && (aU.stopPropagation(), eU(null), Ep(), nU(), xU.current = {
              fromTick: UU,
              startX: aU.clientX,
              startY: aU.clientY,
              didDrag: !1,
              track: pU
            }, iU({
              fromTick: UU,
              previewTick: UU,
              track: pU
            }), aU.currentTarget.setPointerCapture(aU.pointerId))
          }), [Ep, nU]),
          vp = (0, XU.useCallback)((UU => {
            if (!SU) return;
            UU.stopPropagation();
            const pU = xU.current;
            if (pU && !pU.didDrag) {
              const aU = UU.clientX - pU.startX,
                EU = UU.clientY - pU.startY;
              Math.hypot(aU, EU) > UT.e && (pU.didDrag = !0, (0, Np.u)())
            }
            const aU = "detail" === SU.track ? cp(UU.clientX) : Xp(UU.clientX);
            aU !== SU.previewTick && iU({
              ...SU,
              previewTick: aU
            })
          }), [SU, cp, Xp]),
          Ap = (0, XU.useCallback)((UU => {
            if (!SU) return;
            UU.stopPropagation();
            const pU = xU.current,
              aU = "detail" === SU.track ? cp(UU.clientX) : Xp(UU.clientX);
            pU && !pU.didDrag ? hp(pU.fromTick, UU.currentTarget) : aU !== SU.fromTick && KU(SU.fromTick, aU), iU(null), xU.current = null, UU.currentTarget.releasePointerCapture(UU.pointerId)
          }), [SU, KU, hp, cp, Xp]),
          np = (0, XU.useCallback)((UU => {
            if (0 !== UU.button) return;
            eU(null), nU();
            const pU = cp(UU.clientX);
            zU.current = {
              pointerId: UU.pointerId,
              startX: UU.clientX,
              startY: UU.clientY,
              startTick: pU,
              currentTick: pU,
              didSelect: !1
            }, tU(null), yU(null), UU.currentTarget.setPointerCapture(UU.pointerId)
          }), [nU, cp]),
          Mp = (0, XU.useCallback)((UU => {
            const pU = zU.current;
            if (!pU || pU.pointerId !== UU.pointerId) return;
            const aU = cp(UU.clientX);
            if (pU.currentTick = aU, !pU.didSelect) {
              const aU = UU.clientX - pU.startX,
                EU = UU.clientY - pU.startY;
              if (Math.hypot(aU, EU) <= UT.e) return;
              pU.didSelect = !0
            }
            const EU = Math.min(pU.startTick, aU),
              cU = Math.max(pU.startTick, aU);
            tU({
              startTick: EU,
              endTick: cU
            })
          }), [cp]),
          Kp = (0, XU.useCallback)((UU => {
            const pU = zU.current;
            if (!pU || pU.pointerId !== UU.pointerId) return;
            if (zU.current = null, UU.currentTarget.releasePointerCapture(UU.pointerId), !pU.didSelect) return Ep(), void Up(pU.startTick, !0);
            const aU = cp(UU.clientX),
              EU = Math.min(pU.startTick, aU),
              cU = Math.max(pU.startTick, aU),
              XU = {
                startTick: EU,
                endTick: cU
              };
            tU(XU);
            const dU = RU.current;
            if (!dU) return;
            const HU = dU.getBoundingClientRect(),
              sU = (0, UT.S)(EU, gU, mU) / 100,
              hU = (0, UT.S)(cU, gU, mU) / 100,
              DU = HU.left + sU * HU.width,
              vU = HU.left + hU * HU.width;
            yU({
              ...XU,
              rect: new DOMRect(DU, HU.top, Math.max(vU - DU, 1), HU.height)
            })
          }), [Ep, Up, cp, mU, gU]),
          Vp = (0, XU.useCallback)((UU => pU => {
            if (0 !== pU.button) return;
            pU.stopPropagation(), eU(null), Ep(), nU(), BU.current = {
              pointerId: pU.pointerId,
              track: UU
            }, pU.currentTarget.setPointerCapture(pU.pointerId);
            const aU = "detail" === UU ? cp(pU.clientX) : Xp(pU.clientX);
            pp(aU, !1)
          }), [Ep, nU, pp, cp, Xp]),
          bp = (0, XU.useCallback)((UU => {
            const pU = BU.current;
            if (!pU || pU.pointerId !== UU.pointerId) return;
            UU.stopPropagation();
            const aU = "detail" === pU.track ? cp(UU.clientX) : Xp(UU.clientX);
            pp(aU, !1)
          }), [pp, cp, Xp]),
          Cp = (0, XU.useCallback)((UU => {
            const pU = BU.current;
            pU && pU.pointerId === UU.pointerId && (UU.stopPropagation(), BU.current = null, UU.currentTarget.releasePointerCapture(UU.pointerId), ap())
          }), [ap]),
          rp = (0, XU.useCallback)((UU => {
            0 === UU.button && (Ep(), nU(), uU.current = {
              pointerId: UU.pointerId
            }, UU.currentTarget.setPointerCapture(UU.pointerId), pp(Xp(UU.clientX), !0))
          }), [Ep, nU, pp, Xp]),
          Tp = (0, XU.useCallback)((UU => {
            const pU = uU.current;
            pU && pU.pointerId === UU.pointerId && pp(Xp(UU.clientX), !0)
          }), [pp, Xp]),
          fp = (0, XU.useCallback)((UU => {
            const pU = uU.current;
            pU && pU.pointerId === UU.pointerId && (uU.current = null, UU.currentTarget.releasePointerCapture(UU.pointerId), ap())
          }), [ap]),
          Wp = (0, XU.useCallback)((UU => {
            const pU = Math.max(1, UU.endTick - UU.startTick + 1),
              aU = EU + 1,
              cU = aU / pU,
              XU = Math.max(1, Math.ceil(aU / cU)),
              dU = UU.startTick + Math.floor((XU - 1) / 2);
            IU.current = !0, ZU.current = cU, GU((0, UT.l)(dU, EU)), lU(cU), Ep()
          }), [Ep, EU, lU]),
          qp = (0, XU.useCallback)((UU => {
            rU(UU), Ep()
          }), [Ep, rU]),
          lp = (0, XU.useCallback)((UU => {
            TU(UU), Ep()
          }), [Ep, TU]),
          Rp = (0, XU.useCallback)((UU => {
            fU(UU), Ep()
          }), [Ep, fU]),
          Fp = (0, XU.useCallback)((() => {
            WU(), Ep()
          }), [Ep, WU]);
        (0, XU.useEffect)((() => {
          const UU = RU.current;
          if (!UU) return () => {};
          const pU = pU => {
            pU.preventDefault();
            const aU = (0, UT.y)(pU.clientX, UU),
              cU = (0, UT.l)((0, UT.I)(aU, gU, mU), EU),
              XU = pU.deltaY < 0 ? "in" : "out",
              dU = (0, UT.P)(qU, XU);
            dU !== qU && (PU.current = !0, GU(cU), lU(dU))
          };
          return UU.addEventListener("wheel", pU, {
            passive: !1
          }), () => {
            UU.removeEventListener("wheel", pU)
          }
        }), [EU, lU, mU, gU, qU]);
        const Pp = (0, UT.S)(oU, gU, mU),
          Ip = (0, UT.G)(oU, EU),
          Zp = (0, UT.G)(gU, EU),
          xp = EU > 0 ? (0, UT.G)(mU, EU) : 100,
          zp = null !== hU,
          Bp = null !== (pU = null === hU || void 0 === hU ? void 0 : hU.inTick) && void 0 !== pU ? pU : 0,
          Yp = null !== (aU = null === hU || void 0 === hU ? void 0 : hU.outTick) && void 0 !== aU ? aU : EU,
          Lp = (0, UT.G)(Bp, EU),
          Gp = Math.max((0, UT.G)(Yp, EU) - Lp, 0),
          Sp = (0, UT.S)(Math.max(Bp, gU), gU, mU),
          ip = (0, UT.S)(Math.min(Yp, mU), gU, mU),
          jp = Math.max(ip - Sp, 0),
          ep = zp && Yp >= gU && Bp <= mU,
          Qp = (0, UT.S)(Bp, gU, mU),
          tp = (0, UT.S)(Yp, gU, mU),
          Jp = zp && Bp >= gU && Bp <= mU,
          yp = zp && Yp >= gU && Yp <= mU,
          kp = (0, UT.G)(Bp, EU),
          op = (0, UT.G)(Yp, EU),
          gp = null !== QU && void 0 !== QU ? QU : JU ? {
            startTick: JU.startTick,
            endTick: JU.endTick
          } : null,
          mp = gp ? (0, UT.S)(Math.max(gp.startTick, gU), gU, mU) : 0,
          wp = gp ? (0, UT.S)(Math.min(gp.endTick, mU), gU, mU) : 0,
          Op = Math.max(wp - mp, 0),
          Ua = null !== gp && gp.endTick >= gU && gp.startTick <= mU,
          pa = (0, XU.useMemo)((() => (0, UT.B)(0, EU, dU)), [EU, dU]),
          aa = (0, XU.useMemo)((() => (0, UT.B)(gU, mU, dU)), [gU, mU, dU]),
          Ea = (0, XU.useMemo)((() => dp.filter((UU => UU >= gU && UU <= mU))), [dp, mU, gU]),
          ca = (0, XU.useCallback)(((UU, pU, aU) => {
            const cU = "detail" === pU ? (0, UT.S)(UU, gU, mU) : (0, UT.G)(UU, EU),
              XU = null !== SU && aU === SU.fromTick,
              dU = null !== jU && jU.rA === aU;
            return (0, vU.jsx)("button", {
              type: "button",
              className: HU()("ReplayTimelineCameraKeyframeMarker", "detail" === pU ? "Detail" : "Overview", {
                Dragging: XU,
                Selected: dU
              }),
              style: {
                left: `${cU}%`
              },
              onPointerDown: Dp(aU, pU),
              onPointerMove: vp,
              onPointerUp: Ap,
              onPointerCancel: Ap,
              "aria-label": `Camera keyframe at tick ${aU}`
            }, `cam-${pU}-${aU}`)
          }), [Dp, jU, Ap, SU, EU, vp, mU, gU]),
          Xa = (0, XU.useCallback)((UU => SU && UU === SU.previewTick ? SU.fromTick : UU), [SU]);
        return EU <= 0 ? null : (0, vU.jsxs)("div", {
          className: "ReplayTimeline",
          children: [jU && Hp && (0, bM.createPortal)((0, vU.jsx)(VT, {
            keyframe: Hp,
            anchor: jU,
            hasOutgoingSegment: sp,
            onClose: () => {
              eU(null)
            },
            onApply: VU,
            onDelete: bU,
            onUseCurrentCamera: CU
          }), (0, nV.d)()), JU && (0, bM.createPortal)((0, vU.jsx)(bT, {
            anchor: JU,
            hasPlaybackMark: zp,
            onClose: Ep,
            onMark: qp,
            onZoom: Wp,
            onCrop: lp,
            onDeleteKeyframes: Rp,
            onClearMark: Fp
          }), (0, nV.d)()), (0, vU.jsxs)("div", {
            className: HU()("ReplayTimelineOverviewSection", {
              Hidden: qU <= 1
            }),
            children: [(0, vU.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, vU.jsxs)("div", {
              ref: FU,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: rp,
              onPointerMove: Tp,
              onPointerUp: fp,
              onPointerCancel: fp,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": EU,
              "aria-valuenow": oU,
              tabIndex: 0,
              children: [pa.map((UU => {
                const pU = (0, UT.G)(UU, EU);
                return (0, vU.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${pU}%`
                  }
                }, UU)
              })), zp && (0, vU.jsxs)(vU.Fragment, {
                children: [(0, vU.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${Lp}%`,
                    width: `${Gp}%`
                  }
                }), (0, vU.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${kp}%`
                  },
                  "aria-hidden": !0
                }), (0, vU.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${op}%`
                  },
                  "aria-hidden": !0
                })]
              }), dp.map((UU => ca(UU, "overview", Xa(UU)))), (0, vU.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${Zp}%`,
                  width: `${Math.max(xp-Zp,.5)}%`
                }
              }), (0, vU.jsx)("button", {
                type: "button",
                className: HU()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== YU
                }),
                "data-click-sound": "off",
                style: {
                  left: `${Ip}%`
                },
                onPointerDown: Vp("overview"),
                onPointerMove: bp,
                onPointerUp: Cp,
                onPointerCancel: Cp,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, vU.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, vU.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, vU.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), DU && (0, vU.jsx)(qT, {
                moments: DU
              }), (0, vU.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [(0, UT.s)(gU, dU), " \u2013 ", (0, UT.s)(mU, dU), qU > 1 && (0, vU.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: (0, UT.w)(qU)
                })]
              })]
            }), (0, vU.jsxs)("div", {
              ref: RU,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: np,
              onPointerMove: Mp,
              onPointerUp: Kp,
              onPointerCancel: Kp,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": gU,
              "aria-valuemax": mU,
              "aria-valuenow": oU,
              tabIndex: 0,
              children: [aa.map((UU => {
                const pU = (0, UT.S)(UU, gU, mU);
                return (0, vU.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${pU}%`
                  }
                }, UU)
              })), ep && (0, vU.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${Sp}%`,
                  width: `${jp}%`
                }
              }), Jp && (0, vU.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${Qp}%`
                },
                "aria-label": `Play range start at tick ${Bp}`
              }), yp && (0, vU.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${tp}%`
                },
                "aria-label": `Play range end at tick ${Yp}`
              }), Ua && gp && (0, vU.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${mp}%`,
                  width: `${Op}%`
                }
              }), DU && (0, vU.jsx)(WT, {
                moments: DU,
                viewStart: gU,
                viewEnd: mU,
                eA: dU,
                onSeekMoment: OU
              }), Ea.map((UU => ca(UU, "detail", Xa(UU)))), (0, vU.jsx)("button", {
                type: "button",
                className: HU()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== YU
                }),
                "data-click-sound": "off",
                style: {
                  left: `${Pp}%`
                },
                onPointerDown: Vp("detail"),
                onPointerMove: bp,
                onPointerUp: Cp,
                onPointerCancel: Cp,
                "aria-label": "Scrub playhead"
              })]
            }), (0, vU.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, vU.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var RT = aU(11042);
    const FT = (0, XU.memo)((function(UU) {
      let {
        enabled: pU
      } = UU;
      const aU = (0, XU.useRef)(!1),
        EU = (0, XU.useRef)(null),
        [cU, dU] = (0, XU.useState)(!1),
        sU = (0, XU.useCallback)((UU => {
          pU && 0 === UU.button && (aU.current = !0, dU(!0), EU.current = {
            x: UU.clientX,
            y: UU.clientY
          }, UU.currentTarget.setPointerCapture(UU.pointerId))
        }), [pU]),
        hU = (0, XU.useCallback)((UU => {
          if (!pU || !aU.current || !EU.current) return;
          const cU = UU.clientX - EU.current.x,
            XU = UU.clientY - EU.current.y;
          EU.current = {
            x: UU.clientX,
            y: UU.clientY
          }, MU.gameBridge.send("dragReplayCamera", {
            dx: cU,
            dy: XU
          })
        }), [pU]),
        DU = (0, XU.useCallback)((UU => {
          aU.current && (aU.current = !1, dU(!1), EU.current = null, UU.currentTarget.releasePointerCapture(UU.pointerId))
        }), []);
      return pU ? (0, vU.jsx)("div", {
        className: HU()("ReplayViewerCameraDragSurface", {
          Dragging: cU
        }),
        onPointerDown: sU,
        onPointerMove: hU,
        onPointerUp: DU,
        onPointerCancel: DU,
        "aria-hidden": !0
      }) : null
    }));
    var PT = aU(7408),
      IT = aU(7404),
      ZT = aU(7609);
    const xT = (0, XU.memo)((function(UU) {
        var pU, aU, EU;
        let {
          anchorRect: cU,
          anchorRef: dU,
          onClose: sU
        } = UU;
        const DU = (0, XU.useRef)(null),
          AU = nT(DU, cU),
          [nU, MU] = (0, XU.useState)(IT.e),
          KU = (0, XU.useMemo)((() => Object.values(nU).every((UU => UU))), [nU]);
        (0, hU.c)("replayViewer|uiVisibilityChanged", (() => {
          MU((0, IT.e)())
        })), MT(DU, sU, dU);
        const VU = (0, XU.useCallback)(((UU, pU) => {
            (0, IT.j)(UU, pU), MU((0, IT.e)())
          }), []),
          bU = (0, XU.useCallback)((UU => {
            for (const {
                group: pU
              }
              of PT.f)(0, IT.j)(pU, UU);
            MU((0, IT.e)())
          }), []),
          CU = AT(cU);
        return (0, bM.createPortal)((0, vU.jsxs)(aX.e, {
          level: 3,
          ref: DU,
          className: HU()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (pU = null === AU || void 0 === AU ? void 0 : AU.placeBelow) && void 0 !== pU && pU,
            Positioned: null !== AU
          }),
          style: {
            left: `${null!==(aU=null===AU||void 0===AU?void 0:AU.left)&&void 0!==aU?aU:CU.left}px`,
            top: `${null!==(EU=null===AU||void 0===AU?void 0:AU.top)&&void 0!==EU?EU:CU.top}px`
          },
          onPointerDown: UU => {
            UU.stopPropagation()
          },
          children: [(0, vU.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, vU.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, vU.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, vU.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, vU.jsx)(ZT.b, {
                checked: KU,
                onChange: UU => {
                  bU(UU.target.checked)
                }
              }), (0, vU.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), PT.f.map((UU => {
              let {
                group: pU,
                label: aU
              } = UU;
              return (0, vU.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, vU.jsx)(ZT.b, {
                  checked: nU[pU],
                  onChange: UU => {
                    VU(pU, UU.target.checked)
                  }
                }), (0, vU.jsx)("span", {
                  children: aU
                })]
              }, pU)
            }))]
          })]
        }), (0, nV.d)())
      })),
      zT = (0, XU.memo)((function(UU) {
        let {
          disabled: pU
        } = UU;
        const aU = (0, XU.useRef)(null),
          [EU, cU] = (0, XU.useState)(!1),
          [dU, HU] = (0, XU.useState)(null),
          sU = (0, XU.useCallback)((() => {
            aU.current && (HU(aU.current.getBoundingClientRect()), cU((UU => !UU)))
          }), []),
          hU = (0, XU.useCallback)((() => {
            cU(!1)
          }), []);
        return (0, vU.jsxs)(vU.Fragment, {
          children: [(0, vU.jsx)("div", {
            ref: aU,
            children: (0, vU.jsx)(cX.c, {
              className: "ReplayViewerActionButton",
              onClick: sU,
              disabled: pU,
              children: (0, vU.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), EU && dU && (0, vU.jsx)(xT, {
            anchorRect: dU,
            anchorRef: aU,
            onClose: hU
          })]
        })
      })),
      BT = ["freeCamUp", "freeCamDown"];

    function uT(UU, pU) {
      MU.gameBridge.send("holdReplayFreecamVertical", {
        action: UU,
        held: pU
      })
    }

    function YT() {
      MU.gameBridge.send("moveReplayFreecam", null);
      for (const UU of BT) uT(UU, !1)
    }
    const NT = (0, XU.memo)((function() {
      (0, XU.useEffect)((() => () => {
        YT()
      }), []);
      const UU = (0, XU.useCallback)((UU => {
          MU.gameBridge.send("moveReplayFreecam", UU)
        }), []),
        pU = (0, XU.useCallback)((UU => ({
          onTouchStart: pU => {
            pU.preventDefault(), pU.stopPropagation(), uT(UU, !0)
          },
          onTouchEnd: pU => {
            pU.preventDefault(), pU.stopPropagation(), uT(UU, !1)
          },
          onTouchCancel: pU => {
            pU.preventDefault(), pU.stopPropagation(), uT(UU, !1)
          }
        })), []);
      return (0, vU.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, vU.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, vU.jsx)(tE, {
            onMove: UU,
            mode: "pinned"
          })
        }), (0, vU.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, vU.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam up",
            ...pU("freeCamUp"),
            children: (0, vU.jsx)(SU.d, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, vU.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam down",
            ...pU("freeCamDown"),
            children: (0, vU.jsx)(SU.d, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var LT = aU(6898),
      GT = aU(40554),
      ST = aU(11017),
      iT = aU(11057),
      jT = aU(11066),
      eT = aU(43288);
    const QT = [];
    let tT = !1;
    const JT = (0, XU.memo)((function() {
        const UU = (0, tp.n)(),
          {
            gameState: pU
          } = (0, fU.o)(["gameState"]),
          aU = "inGame" === pU;
        return (0, mU.b)("replayViewerRequested", (UU => {
          (0, tp.j)("toggle" === UU ? !(0, tp.d)() : "open" === UU)
        })), (0, XU.useEffect)((() => {
          if (!aU) return;
          const UU = (0, Or.n)(),
            pU = null !== UU || (0, wr.e)(),
            EU = pU && !tT;
          tT = !0, pU && tp.h.set(!0), EU && (0, eT.c)(), (0, wr.j)().then((async pU => {
            null !== pU ? await (0, ST.e)(pU) : null !== UU && await (0, ST.l)(UU.key, UU.start)
          })).catch((UU => {
            (0, tp.j)(!0), (0, GT.c)(UU)
          })).finally((() => {
            pU && (EU && (0, ST.c)() && (0, eT.f)(), tp.h.set(!1))
          }))
        }), [aU]), UU ? (0, vU.jsx)(yT, {}) : null
      })),
      yT = (0, XU.memo)((function() {
        var UU, pU, aU, EU, cU, dU, sU, hU, DU, AU, nU, KU, VU, bU;
        const CU = XU.useRef(null),
          [rU, TU] = (0, XU.useState)(1),
          [WU, qU] = (0, XU.useState)(null),
          [RU, FU] = (0, XU.useState)(!1),
          {
            isTouchScreen: PU
          } = (0, fU.o)(["isTouchScreen"]),
          IU = (0, mU.l)("replay"),
          ZU = (0, mU.l)("replayEdits"),
          xU = null !== IU,
          zU = null !== (UU = null === IU || void 0 === IU ? void 0 : IU.rA) && void 0 !== UU ? UU : 0,
          BU = null !== (pU = null === IU || void 0 === IU ? void 0 : IU.totalTicks) && void 0 !== pU ? pU : 0,
          uU = Math.max(0, BU - 1),
          YU = null !== (aU = null === IU || void 0 === IU ? void 0 : IU.playing) && void 0 !== aU && aU,
          NU = null !== (EU = null === IU || void 0 === IU ? void 0 : IU.speed) && void 0 !== EU ? EU : 1,
          LU = null !== (cU = null === IU || void 0 === IU ? void 0 : IU.eA) && void 0 !== cU ? cU : 20,
          GU = null !== WU && void 0 !== WU ? WU : zU,
          iU = null !== (dU = null === IU || void 0 === IU ? void 0 : IU.freecam) && void 0 !== dU && dU,
          jU = null !== (sU = null === IU || void 0 === IU ? void 0 : IU.cameraMode) && void 0 !== sU ? sU : "recording",
          eU = null !== (hU = null === ZU || void 0 === ZU ? void 0 : ZU.cameraKeyframes) && void 0 !== hU ? hU : QT,
          QU = null !== (DU = null === ZU || void 0 === ZU ? void 0 : ZU.playbackMark) && void 0 !== DU ? DU : null,
          tU = (0, RT.h)(null !== (AU = null === IU || void 0 === IU ? void 0 : IU.id) && void 0 !== AU ? AU : null, QU),
          JU = xU && (0, RT.b)() && (0, UT.D)(QU, null !== (nU = null === tU || void 0 === tU ? void 0 : tU.gameMark) && void 0 !== nU ? nU : null),
          {
            t: yU
          } = (0, lU.J)(),
          kU = null !== (KU = null === ZU || void 0 === ZU ? void 0 : ZU.fileName) && void 0 !== KU ? KU : null,
          oU = null !== (VU = null === ZU || void 0 === ZU ? void 0 : ZU.unsavedChanges) && void 0 !== VU && VU,
          gU = null !== (bU = null === ZU || void 0 === ZU ? void 0 : ZU.suggestSaveAs) && void 0 !== bU && bU,
          wU = (0, mU.l)("replayVideoExporting"),
          OU = !wU && xU && ("freecam" === jU || ("recording" === jU || "keyframe" === jU) && !YU),
          Up = PU && xU && "freecam" === jU && !wU && !RU;
        (0, Wa.e)(!0, !0, "ReplayViewerOverlay"), (0, XU.useEffect)((() => {
          MU.gameBridge.send("syncReplayCameraMode", null)
        }), [iU]);
        const pp = (0, XU.useCallback)(((UU, pU) => {
            MU.gameBridge.send("seekReplay", {
              rA: UU,
              ignorePlaybackMark: null === pU || void 0 === pU ? void 0 : pU.ignorePlaybackMark
            })
          }), []),
          ap = (0, XU.useCallback)((() => {
            MU.gameBridge.send("setReplayPlaying", !1)
          }), []),
          Ep = (0, XU.useCallback)(((UU, pU) => {
            MU.gameBridge.send("moveReplayCameraKeyframe", {
              from: UU,
              to: pU
            })
          }), []),
          cp = (0, XU.useCallback)((UU => {
            MU.gameBridge.send("setReplayCameraKeyframe", UU)
          }), []),
          Xp = (0, XU.useCallback)((UU => {
            MU.gameBridge.send("deleteReplayCameraKeyframes", {
              start: UU,
              end: UU
            })
          }), []),
          dp = (0, XU.useCallback)((UU => {
            MU.gameBridge.send("deleteReplayCameraKeyframes", {
              start: UU.startTick,
              end: UU.endTick
            })
          }), []),
          Hp = (0, XU.useCallback)((() => MU.gameBridge.lookup("replayCamera", null)), []),
          sp = (0, XU.useCallback)((UU => {
            qU(UU)
          }), []),
          hp = (0, XU.useCallback)((UU => {
            MU.gameBridge.send("setReplayPlaybackMark", {
              inTick: UU.startTick,
              outTick: UU.endTick
            })
          }), []),
          Dp = (0, XU.useCallback)((() => {
            MU.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          vp = (0, XU.useCallback)((UU => {
            const pU = MU.gameBridge.latest("replay");
            if (null === pU || UU.endTick <= UU.startTick) return;
            const aU = UU.startTick,
              EU = UU.endTick;
            sc.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((UU => {
              var cU;
              if (!0 !== UU) return;
              if ((null === (cU = MU.gameBridge.latest("replay")) || void 0 === cU ? void 0 : cU.id) !== pU.id) return;
              MU.gameBridge.send("cropReplay", {
                start: aU,
                end: EU
              }) && ((0, RT.c)(pU.id, aU, EU), qU(null), TU(1))
            }))
          }), []),
          Ap = (0, XU.useCallback)(((UU, pU) => {
            TU(1), qU(null), (0, RT.g)(UU, pU).catch(GT.c)
          }), []),
          np = (0, XU.useCallback)(((UU, pU) => {
            (0, iT.d)().then((aU => {
              aU && Ap(UU, pU)
            }))
          }), [Ap]),
          Mp = (0, XU.useCallback)((UU => {
            var pU;
            const aU = null === (pU = UU.target.files) || void 0 === pU ? void 0 : pU[0];
            if (UU.target.value = "", !aU) return;
            const EU = new FileReader;
            EU.onload = () => {
              np(new Uint8Array(EU.result), {
                fileName: aU.name
              })
            }, EU.onerror = () => {
              (0, GT.c)(EU.error)
            }, EU.readAsArrayBuffer(aU)
          }), [np]),
          Kp = (0, XU.useCallback)((() => {
            const UU = () => {
              null !== CU.current && (0, LT.g)(CU.current)
            };
            jr() ? Qr().then((UU => {
              UU && np(UU.bytes, {
                fileHandle: UU.handle
              })
            })).catch((pU => {
              console.error(pU), sc.NotificationProvider.showPromptPopup({
                title: GT.b,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((pU => {
                !0 === pU && UU()
              }))
            })) : UU()
          }), [np]),
          Vp = (0, XU.useCallback)((async function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            const pU = () => {
              const UU = sc.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                UU.tearDownNotification()
              }), 1e3)
            };
            let aU;
            try {
              aU = await gr(UU, {
                files: (0, QV.b)(),
                pickerSupported: jr,
                chooseFile: Jr,
                write: yr,
                downloadSupported: JV.h,
                download: JV.j,
                onFallback: console.error
              })
            } catch (EU) {
              return void(0, GT.e)("Failed to save recording", EU)
            }
            "written" !== aU && "downloaded" !== aU || pU()
          }), []),
          bp = (0, XU.useCallback)((UU => {
            MU.gameBridge.send("replayAction", UU)
          }), []),
          Cp = (0, XU.useCallback)((UU => {
            TU((pU => (0, UT.P)(pU, UU)))
          }), []),
          rp = (0, XU.useCallback)((UU => {
            if (!MU.gameBridge.latest("replayVideoExporting")) switch (UU) {
              case "replayLoad":
                Kp();
                break;
              case "replaySave":
                Vp(!1);
                break;
              case "replaySaveAs":
                Vp(!0);
                break;
              case "replayTimelineZoomIn":
                Cp("in");
                break;
              case "replayTimelineZoomOut":
                Cp("out")
            }
          }), [Kp, Vp, Cp]);
        (0, mU.b)("replayUiActionRequested", rp);
        const Tp = (0, XU.useCallback)((UU => {
            MU.gameBridge.send("setReplayCameraMode", UU)
          }), []),
          fp = xU ? cX.c : cX.j,
          Wp = oU && !gU ? cX.j : cX.c,
          qp = oU && gU ? cX.j : cX.c;
        return (0, vU.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, vU.jsx)(FT, {
            enabled: OU
          }), Up && (0, vU.jsx)(NT, {}), (0, vU.jsx)("input", {
            ref: CU,
            type: "file",
            accept: JV.b,
            className: "ReplayViewerFileInput",
            onChange: Mp
          }), (0, vU.jsxs)("div", {
            className: HU()("ReplayViewerBar", {
              Collapsed: RU
            }),
            children: [JU && (0, vU.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, vU.jsx)(SU.d, {
                name: "trophy"
              }), " ", yU("matchHistory:potgWatching")]
            }), (0, vU.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                RU ? FU(!1) : xU ? FU(!0) : (0, tp.c)()
              },
              "aria-expanded": !RU,
              "aria-label": RU ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, vU.jsx)(SU.d, {
                name: RU ? "angle-up" : "angle-down"
              })
            }), !RU && (0, vU.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [xU && BU > 0 && (0, vU.jsx)(lT, {
                maxTick: uU,
                displayTick: GU,
                eA: LU,
                cameraKeyframes: eU,
                playbackMark: QU,
                moments: tU,
                onSeek: pp,
                onPause: ap,
                onScrubTickChange: sp,
                onMoveCameraKeyframe: Ep,
                onUpdateCameraKeyframe: cp,
                onDeleteCameraKeyframe: Xp,
                onUseCurrentCamera: Hp,
                onMarkRange: hp,
                onCropRange: vp,
                onDeleteKeyframesInRange: dp,
                onClearMark: Dp,
                zoomLevel: rU,
                onZoomLevelChange: TU
              }, uU), (0, vU.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, vU.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, vU.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [xU && (0, vU.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== kU && void 0 !== kU ? kU : "Unsaved recording", oU ? " *" : ""]
                    }), (0, vU.jsxs)(fp, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        rp("replayLoad")
                      },
                      children: [(0, vU.jsx)(cV.e, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, vU.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, vU.jsxs)(cX.c, {
                      className: "ReplayViewerActionButton",
                      onClick: tp.c,
                      children: [(0, vU.jsx)(cV.e, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, vU.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, vU.jsxs)(Wp, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        rp("replaySave")
                      },
                      disabled: !xU,
                      children: [(0, vU.jsx)(cV.e, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, vU.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, vU.jsxs)(cX.c, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        MU.gameBridge.send("leaveGame", {
                          reloadPath: (0, jT.g)()
                        })
                      },
                      disabled: !xU,
                      children: [(0, vU.jsx)(cV.e, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, vU.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, vU.jsxs)(qp, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        rp("replaySaveAs")
                      },
                      disabled: !xU,
                      children: [(0, vU.jsx)(cV.e, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, vU.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, vU.jsxs)(cX.c, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        MU.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !xU || 0 === BU || wU,
                      children: [(0, vU.jsx)(cV.e, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, vU.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, vU.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, vU.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, vU.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, vU.jsx)(cV.e, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, vU.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, vU.jsx)(gh.g, {
                        tooltipInner: (0, vU.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, vU.jsxs)(cX.V, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === jU,
                          onClick: () => {
                            Tp("recording")
                          },
                          disabled: !xU,
                          children: ["Recorded ", (0, vU.jsx)(SU.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, vU.jsx)(gh.g, {
                        tooltipInner: (0, vU.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, vU.jsxs)(cX.V, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === jU,
                          onClick: () => {
                            Tp("freecam")
                          },
                          disabled: !xU,
                          children: ["Free ", (0, vU.jsx)(SU.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, vU.jsx)(gh.g, {
                        tooltipInner: (0, vU.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, vU.jsxs)(cX.V, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === jU,
                          onClick: () => {
                            Tp("keyframe")
                          },
                          disabled: !xU,
                          children: ["Preview ", (0, vU.jsx)(SU.d, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, vU.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, vU.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, vU.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, vU.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: (0, UT.s)(GU, LU)
                      }), (0, vU.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, vU.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: (0, UT.s)(uU, LU)
                      })]
                    }), (0, vU.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", GU, " / ", uU]
                    })]
                  }), (0, vU.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, vU.jsxs)(cX.c, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        bp("replaySkipBack")
                      },
                      disabled: !xU,
                      children: [(0, vU.jsxs)("span", {
                        children: [" ", (0, vU.jsx)(SU.d, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, vU.jsx)(cV.e, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, vU.jsxs)(cX.j, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        MU.gameBridge.send("setReplayPlaying", !YU)
                      },
                      disabled: !xU,
                      children: [(0, vU.jsxs)("span", {
                        children: [" ", YU ? (0, vU.jsx)(SU.d, {
                          name: "pause"
                        }) : (0, vU.jsx)(SU.d, {
                          name: "play"
                        }), " "]
                      }), (0, vU.jsx)(cV.e, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, vU.jsxs)(cX.c, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        bp("replaySkipForward")
                      },
                      disabled: !xU,
                      children: [(0, vU.jsxs)("span", {
                        children: [" ", (0, vU.jsx)(SU.d, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, vU.jsx)(cV.e, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, vU.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, vU.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, vU.jsxs)(cX.j, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        bp("replayRecordKeyframe")
                      },
                      disabled: !xU,
                      children: [(0, vU.jsx)(cV.e, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, vU.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, vU.jsx)(zT, {
                      disabled: !xU
                    }), QU && (0, vU.jsx)(cX.V, {
                      className: "ReplayViewerActionButton",
                      onClick: Dp,
                      disabled: !xU,
                      children: (0, vU.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, vU.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, vU.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, vU.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, vU.jsx)(cX.c, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          bp("replaySpeedDown")
                        },
                        disabled: !xU || (0, tV.f)(NU),
                        children: (0, vU.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, vU.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [NU, "\xd7"]
                      }), (0, vU.jsx)(cX.c, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          bp("replaySpeedUp")
                        },
                        disabled: !xU || (0, tV.e)(NU),
                        children: (0, vU.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, vU.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, vU.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, vU.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, vU.jsxs)(cX.c, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          rp("replayTimelineZoomOut")
                        },
                        disabled: !xU || rU <= UT.i[0],
                        children: [(0, vU.jsx)("span", {
                          children: " \u2212 "
                        }), (0, vU.jsx)(cV.e, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, vU.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: (0, UT.w)(rU)
                      }), (0, vU.jsxs)(cX.c, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          rp("replayTimelineZoomIn")
                        },
                        disabled: !xU || rU >= UT.i[UT.i.length - 1],
                        children: [(0, vU.jsx)("span", {
                          children: " + "
                        }), (0, vU.jsx)(cV.e, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, vU.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !xU && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var kT = aU(7400),
      oT = aU(40294),
      gT = aU(13823);
    const mT = new Set(Object.values(oU.w));

    function wT(UU) {
      MU.gameBridge.send("pressCustomButton", {
        id: UU,
        down: !0
      }), MU.gameBridge.send("pressCustomButton", {
        id: UU,
        down: !1
      })
    }
    var OT = aU(13808);
    const Uf = (0, XU.memo)((function() {
      var UU, pU, aU;
      const EU = (0, WU.h)("customButtons");
      (0, XU.useEffect)((() => EU ? (MU.gameBridge.send("bindCustomButtonKeys", EU.filter(gT.f).map((UU => {
        let {
          id: pU,
          keycode: aU
        } = UU;
        return {
          id: pU,
          keycode: aU
        }
      }))), () => {
        MU.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [EU]);
      const cU = (0, yU.e)(),
        dU = null !== (UU = null === EU || void 0 === EU ? void 0 : EU.filter((UU => {
          return (0, gT.f)(UU) && !(cU && (pU = UU.id, mT.has(pU)));
          var pU
        }))) && void 0 !== UU ? UU : [],
        HU = (0, OT.g)(),
        sU = null !== (pU = null === (aU = (0, Ia.d)()) || void 0 === aU ? void 0 : aU.hideButtonHints) && void 0 !== pU && pU,
        hU = "customButton" !== (null === HU || void 0 === HU ? void 0 : HU.kind) || sU ? null : HU.id,
        DU = dU.length > 0,
        AU = (0, XU.useRef)(null);
      return (0, XU.useLayoutEffect)((() => {
        if (!DU) return () => {};
        const UU = AU.current,
          pU = UU.closest(".InGameUi"),
          aU = () => {
            pU.style.setProperty("--custom-buttons-top", `${UU.offsetTop}px`)
          };
        aU();
        const EU = new ResizeObserver(aU);
        return EU.observe(UU), EU.observe(UU.parentElement), () => {
          EU.disconnect(), pU.style.removeProperty("--custom-buttons-top")
        }
      }), [DU]), (0, vU.jsx)("div", {
        ref: AU,
        className: "" + ((0, qa.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: dU.map((UU => {
          var pU, aU;
          return (0, vU.jsx)(pf, {
            button: UU,
            padGlyph: UU.id === hU && null !== (pU = null === (aU = (0, sa.g)()) || void 0 === aU ? void 0 : aU.getBoundButton("actionButton")) && void 0 !== pU ? pU : null
          }, UU.id)
        }))
      })
    }));

    function pf(UU) {
      let {
        button: pU,
        padGlyph: aU
      } = UU;
      const EU = (0, XU.useRef)(null),
        cU = () => {
          null !== EU.current && (EU.current = null, MU.gameBridge.send("pressCustomButton", {
            id: pU.id,
            down: !1
          }))
        };
      (0, XU.useEffect)((() => cU), []);
      const dU = (0, mE.d)(cU, {
          pressesOnPointerDown: !0
        }),
        HU = UU => {
          EU.current === UU.pointerId && cU()
        };
      return (0, vU.jsxs)("div", {
        className: "CustomIcon",
        ...dU,
        onLostPointerCapture: HU,
        children: [(0, vU.jsx)(tU.b, {
          icon: pU.icon,
          keyboardHint: (0, gT.e)(pU.keycode),
          padGlyph: aU,
          onPointerDown: UU => {
            try {
              UU.currentTarget.setPointerCapture(UU.pointerId)
            } catch {
              return
            }
            null === EU.current && MU.gameBridge.send("pressCustomButton", {
              id: pU.id,
              down: !0
            }), EU.current = UU.pointerId
          },
          onPointerUp: HU,
          onPointerCancel: HU,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), pU.description && (0, vU.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: pU.description
        })]
      })
    }
    const af = {
        [oU.w.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [oU.w.next]: "sessionBasedGame:spectatorNextPlayer",
        [oU.w.swapView]: "sessionBasedGame:spectatorSwapView",
        [oU.w.flyFree]: "sessionBasedGame:spectatorFreecam",
        [oU.w.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [oU.w.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      Ef = new Set([oU.w.previous, oU.w.next, oU.w.swapView]);

    function Xf(UU, pU) {
      return [...document.querySelectorAll(UU)].flatMap((UU => {
        const aU = UU.getBoundingClientRect();
        return aU.width > 0 && pU(aU) && "hidden" !== getComputedStyle(UU).visibility ? [aU] : []
      }))
    }

    function df(UU) {
      return null === UU.watching ? "flying" : UU.close ? "close" : "chase"
    }

    function Hf() {
      const UU = (0, WU.h)("_spectatorHud"),
        {
          deathScreenShown: pU
        } = (0, fU.o)(["deathScreenShown"]);
      return pU ? null : UU
    }
    const sf = (0, XU.memo)((function() {
        const UU = Hf(),
          {
            t: pU
          } = (0, lU.J)();
        return UU ? (0, vU.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": df(UU),
          children: (0, vU.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, vU.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, vU.jsx)(SU.d, {
                name: "eye"
              }), pU("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      hf = (0, XU.memo)((function() {
        const UU = Hf(),
          pU = (0, WU.h)("customButtons"),
          {
            t: aU
          } = (0, lU.J)();
        if (!UU) return null;
        const EU = (null !== pU && void 0 !== pU ? pU : []).filter((UU => void 0 !== af[UU.id]));
        return 0 === EU.length ? null : (0, vU.jsx)(Df, {
          children: EU.map((UU => (0, vU.jsx)(vf, {
            button: UU,
            label: aU(af[UU.id])
          }, UU.id)))
        })
      }));

    function Df(UU) {
      let {
        children: pU
      } = UU;
      const aU = (0, XU.useRef)(null),
        {
          isTouchScreen: EU
        } = (0, fU.o)(["isTouchScreen"]),
        cU = (0, XU.useRef)(null);
      return (0, hU.c)(fp.d, (() => {
        var UU;
        null === (UU = cU.current) || void 0 === UU || UU.call(cU)
      })), (0, XU.useLayoutEffect)((() => {
        const UU = aU.current;
        if (!EU || !UU) return;
        const pU = () => {
          UU.style.removeProperty("translate");
          const pU = UU.getBoundingClientRect(),
            aU = Xf(".JoystickBase, .TouchSprintHit", (UU => UU.left < pU.right && UU.right > pU.left && UU.bottom > pU.top)).map((UU => UU.top)),
            EU = (0, fp.p)(pU.left, pU.right, -1 / 0);
          null !== EU && aU.push(EU);
          let cU = 0 === aU.length ? 0 : pU.bottom + 6 - Math.min(...aU);
          for (let UU = 0; cU > 0 && UU < 3; UU++) {
            const UU = pU.top - cU,
              aU = pU.bottom - cU,
              EU = Xf(".Joystick.Resting .JoystickBase, .TouchSprintHit", (EU => EU.left < pU.right && EU.right > pU.left && EU.top < aU + 6 && EU.bottom > UU)).map((UU => UU.top));
            if (0 === EU.length) break;
            cU = pU.bottom + 6 - Math.min(...EU)
          }
          cU > 0 && UU.style.setProperty("translate", `0 ${-Math.ceil(cU)}px`)
        };
        cU.current = pU, pU();
        const XU = new ResizeObserver(pU);
        XU.observe(UU), XU.observe(UU.parentElement);
        const dU = (0, Ip.k)(pU);
        return () => {
          cU.current = null, XU.disconnect(), dU(), UU.style.removeProperty("translate")
        }
      }), [EU]), (0, vU.jsx)("div", {
        ref: aU,
        className: "SpectatorControlsBar",
        children: pU
      })
    }

    function vf(UU) {
      let {
        button: pU,
        label: aU
      } = UU;
      const EU = pU.id === oU.w.playAgain,
        cU = Ef.has(pU.id),
        XU = EU ? cX.j : cX.c,
        dU = (0, gT.e)(pU.keycode);
      return (0, vU.jsx)(XU, {
        className: HU()("SpectatorButton", {
          SpectatorIconButton: cU,
          SpectatorPlayAgain: EU
        }),
        onClick: () => {
          wT(pU.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: cU ? aU : void 0,
        title: cU ? void 0 === dU ? aU : `${aU} (${dU})` : void 0,
        children: (0, vU.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, vU.jsx)(SU.d, {
            name: pU.icon
          }), !cU && (0, vU.jsxs)(vU.Fragment, {
            children: [(0, vU.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: aU
            }), (0, vU.jsx)(cV.e, {
              className: "SpectatorButtonKey",
              keyCode: pU.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var Af = aU(43676),
      nf = aU(1193);

    function Mf(UU) {
      const pU = fU.e.get("clientEscMenuOptions");
      return "mouse" === UU ? pU.mouseSensitivity : (0, nf.u)(pU)
    }
    const Kf = (0, XU.memo)((function() {
      const UU = (0, WU.h)("_spectatorHud");
      return UU && null !== UU.watching ? (0, vU.jsx)(Vf, {}) : null
    }));

    function Vf() {
      const UU = (0, XU.useRef)(null);
      return (0, XU.useEffect)((() => {
        const pU = UU.current,
          aU = (0, Ba.s)(pU);
        let EU = null;
        const cU = UU => {
            if (null !== EU && EU.pointerId !== UU.pointerId) return;
            const aU = 0 === UU.button || 2 === UU.button && "mouse" === UU.pointerType;
            if (EU = aU ? {
                pointerId: UU.pointerId,
                button: UU.button,
                x: UU.clientX,
                y: UU.clientY,
                dragging: !1,
                lastX: UU.clientX,
                lastY: UU.clientY,
                sensitivity: Mf(UU.pointerType)
              } : null, null !== EU) try {
              pU.setPointerCapture(UU.pointerId)
            } catch {}
          },
          XU = (UU, pU) => {
            if (UU.dragging)(0, Af.h)(pU.clientX - UU.lastX, pU.clientY - UU.lastY, UU.sensitivity);
            else {
              if (Math.hypot(pU.clientX - UU.x, pU.clientY - UU.y) <= 12) return;
              UU.dragging = !0
            }
            UU.lastX = pU.clientX, UU.lastY = pU.clientY
          },
          dU = UU => {
            var pU;
            (null === (pU = EU) || void 0 === pU ? void 0 : pU.pointerId) === UU.pointerId && XU(EU, UU)
          },
          HU = UU => {
            var pU;
            if ((null === (pU = EU) || void 0 === pU ? void 0 : pU.pointerId) !== UU.pointerId) return;
            const aU = EU;
            EU = null, aU.dragging ? XU(aU, UU) : aU.button === UU.button && Math.hypot(UU.clientX - aU.x, UU.clientY - aU.y) <= 12 && wT(2 === aU.button ? oU.w.previous : oU.w.view)
          },
          sU = UU => {
            var pU;
            (null === (pU = EU) || void 0 === pU ? void 0 : pU.pointerId) === UU.pointerId && (EU = null)
          };
        return pU.addEventListener("pointerdown", cU), pU.addEventListener("pointermove", dU), pU.addEventListener("pointerup", HU), pU.addEventListener("pointercancel", sU), pU.addEventListener("lostpointercapture", sU), () => {
          aU(), pU.removeEventListener("pointerdown", cU), pU.removeEventListener("pointermove", dU), pU.removeEventListener("pointerup", HU), pU.removeEventListener("pointercancel", sU), pU.removeEventListener("lostpointercapture", sU), (0, Af.j)()
        }
      }), []), (0, vU.jsx)("div", {
        ref: UU,
        className: "SpectatorViewCatcher"
      })
    }
    const bf = function(UU) {
      const pU = new URLSearchParams(UU).get("prepaint");
      return "zero" === pU || "near" === pU ? pU : null
    }("undefined" === typeof window ? "" : window.location.search);

    function Cf(UU) {
      if ("undefined" !== typeof document && "hidden" === document.visibilityState) return UU("hidden"), () => {};
      let pU, aU = !1;
      const EU = EU => {
          aU || (aU = !0, cancelAnimationFrame(cU), clearTimeout(pU), clearTimeout(XU), UU(EU))
        },
        cU = requestAnimationFrame((() => {
          pU = setTimeout((() => {
            EU("frame")
          }), 0)
        })),
        XU = setTimeout((() => {
          EU("backstop")
        }), 1e3);
      return () => {
        aU = !0, cancelAnimationFrame(cU), clearTimeout(pU), clearTimeout(XU)
      }
    }

    function rf(UU) {
      null !== bf && console.log(`[prepaint] ${UU} at ${Math.round(performance.now())} ms`)
    }
    var Tf = aU(43678),
      ff = aU(13914);

    function Wf(UU) {
      return Cf((pU => {
        rf(`starting what waited for the show (${pU})`), (0, bM.unstable_batchedUpdates)(UU)
      }))
    }

    function qf(UU) {
      const [pU] = (0, XU.useState)((() => new VU.g(UU, null === bf || UU ? null : Wf)));
      return (0, XU.useEffect)((() => () => {
        pU.dispose()
      }), [pU]), pU
    }
    const lf = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };

    function Rf(UU, pU) {
      const aU = (0, XU.useContext)(Tf.d);
      (0, XU.useEffect)((() => {
        const EU = bf;
        if (null === EU || null === aU || pU.shown) return;
        let cU = !1,
          XU = null;
        const dU = () => {
            var pU, aU, cU;
            null === (pU = XU) || void 0 === pU || pU(), XU = null, null === (aU = UU.current) || void 0 === aU || aU.classList.remove(lf[EU]), null === (cU = UU.current) || void 0 === cU || cU.removeAttribute("inert")
          },
          HU = aU.whenAllMounted((() => {
            const pU = UU.current;
            null === pU || fU.e.get("isAppSkipped") ? rf(null === pU ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (cU = !0, pU.setAttribute("inert", ""), pU.classList.add(lf[EU]), rf(`drawing ${EU}`), XU = (0, ff.c)((() => {
              XU = null, dU(), rf("drawn")
            })))
          })),
          sU = pU.atShow((() => {
            null !== XU ? (dU(), rf("cut short as the UI showed")) : cU || rf("not drawn before the UI showed")
          }));
        return () => {
          HU(), sU(), dU()
        }
      }), [UU, pU, aU])
    }
    var Ff = aU(5328),
      Pf = aU(7712);
    const If = (0, Ff.c)() ? (0, XU.lazy)((() => Promise.all([aU.e(322), aU.e(317), aU.e(320), aU.e(302)]).then((() => aU(55691))))) : null,
      Zf = (0, XU.memo)((function(UU) {
        let {
          shown: pU
        } = UU;
        const aU = qf(pU),
          [cU] = (0, XU.useState)((() => pU ? null : new Tf.g(void 0, void 0, (UU => {
            EU.b.noteWorkDuringAdmissionWait(UU)
          }))));
        return (0, XU.useEffect)((() => null === cU ? void 0 : (0, Tf.r)(cU)), [cU]), (0, XU.useLayoutEffect)((() => {
          pU && (null === cU || void 0 === cU || cU.show(), aU.show())
        }), [pU, aU, cU]), (0, vU.jsx)(VU.d.Provider, {
          value: aU,
          children: (0, vU.jsx)(Tf.d.Provider, {
            value: cU,
            children: (0, vU.jsx)(xf, {})
          })
        })
      })),
      xf = (0, XU.memo)((function() {
        const {
          isUiHidden: UU,
          isUiHiddenByCamera: pU,
          isUiHiddenByPostMatch: aU,
          isChatFoldedByPostMatch: EU,
          worldPanelHud: dU,
          isTouchScreen: sU
        } = (0, fU.o)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), hU = (0, qK.f)(), DU = (0, Oa.d)("experimentalNewHud"), AU = (0, kT.c)(), nU = (0, VU.k)(), KU = (0, XU.useRef)(null), CU = (0, WU.h)("showKillfeed");
        return bU(), Ka(), (0, XU.useEffect)((() => ra((UU => {
          MU.gameBridge.send("setServerCookie", {
            key: Va.c,
            value: UU
          })
        }))), []), (0, qK.m)(), (0, XU.useLayoutEffect)((() => nU.atShow((() => {
          var UU;
          null === (UU = KU.current) || void 0 === UU || UU.classList.remove("PreMounted")
        }))), [nU]), Rf(KU, nU), (0, XU.useEffect)((() => DU ? nU.whenShown((() => {
          (0, cU.reportAnalyticsClick)({
            id: "new_hud.played"
          })
        })) : void 0), [DU, nU]), (0, vU.jsxs)(vU.Fragment, {
          children: [(0, vU.jsxs)("div", {
            ref: KU,
            className: HU()("InGameUi", {
              PreMounted: !nU.shown,
              Hidden: UU,
              HiddenByCamera: pU,
              HiddenByPostMatch: aU,
              ChatFoldedByPostMatch: EU,
              HiddenByWorldPanel: null !== dU,
              WorldPanelTouchControl: "touchControls" === dU,
              [Pf.b]: DU
            }),
            ...AU,
            children: [(0, vU.jsxs)(Tf.h, {
              children: [(0, vU.jsx)(Kf, {}), (0, vU.jsx)(Fd, {}), (0, vU.jsx)(Jd, {})]
            }), (0, vU.jsx)(VU.i, {
              children: (0, vU.jsx)(kd, {})
            }), (0, vU.jsxs)(Tf.h, {
              children: [(0, vU.jsx)(wK, {}), (0, vU.jsx)(dV, {}), sU && (0, vU.jsx)(sV, {})]
            }), (0, vU.jsxs)(Tf.h, {
              children: [(0, vU.jsx)(tc, {}), (0, vU.jsx)(lH, {}), (0, vU.jsx)(JH, {}), (0, vU.jsx)(oH, {}), (0, vU.jsx)(Us, {})]
            }), (0, vU.jsx)(VU.i, {
              children: (0, vU.jsx)(gX, {
                children: (0, vU.jsx)(oX, {})
              })
            }), (0, vU.jsx)(VU.i, {
              children: (0, vU.jsx)(Ad, {})
            }), (0, vU.jsxs)(Tf.h, {
              children: [(0, vU.jsx)(aV.c, {}), (0, vU.jsx)(JT, {})]
            }), null, (0, vU.jsxs)(Tf.h, {
              children: [(0, vU.jsx)(fV.f, {}), (0, vU.jsx)(WV.d, {})]
            }), (0, vU.jsx)(Tf.h, {
              children: (0, vU.jsx)(oc.j, {})
            }), (0, vU.jsxs)(Tf.h, {
              children: [DU && (0, vU.jsx)(iV, {
                showChat: hU
              }), !DU && (0, vU.jsx)(Gf, {
                showChat: hU
              })]
            }), (0, vU.jsxs)(Tf.h, {
              children: [(0, vU.jsx)(lV, {}), (0, vU.jsx)(pV, {}), (0, vU.jsx)(sf, {}), (0, vU.jsx)(oc.g, {})]
            }), (0, vU.jsx)(GV, {
              position: "topRight"
            }), (0, vU.jsxs)("div", {
              className: HU()("RightElements", {
                RightElementsTouchscreen: sU
              }),
              "data-camera-keeper-host": "",
              children: [(0, vU.jsxs)("div", {
                className: GX.t,
                "data-holds-camera-keeper": "",
                children: [(0, vU.jsxs)("div", {
                  className: "TopRightElementsLeft",
                  "data-holds-camera-keeper": "",
                  children: [(0, vU.jsx)(Tf.h, {
                    children: !DU && (0, vU.jsx)(JK.e, {})
                  }), (0, vU.jsxs)("div", {
                    className: GX.u,
                    "data-holds-camera-keeper": "",
                    children: [(0, vU.jsx)(Tf.h, {
                      children: (0, vU.jsx)(ks.d, {})
                    }), qa.featureFlags.useSocialFeatures && (0, vU.jsx)(VU.i, {
                      children: (0, vU.jsx)(os.e, {
                        placement: "inGame"
                      })
                    })]
                  }), (0, vU.jsx)(Tf.h, {
                    children: (0, vU.jsx)(iU, {})
                  }), qa.featureFlags.useSocialFeatures && (0, vU.jsx)(VU.i, {
                    children: (0, vU.jsx)(Eh, {})
                  }), qa.featureFlags.useSocialFeatures && (0, vU.jsx)(VU.i, {
                    children: (0, vU.jsx)(fh, {})
                  }), CU && (0, vU.jsx)(VU.i, {
                    children: (0, vU.jsx)(CH, {})
                  }), (0, vU.jsx)(Tf.h, {
                    children: (0, vU.jsx)(oT.b, {})
                  })]
                }), qa.featureFlags.useSocialFeatures && !DU && (0, vU.jsx)("div", {
                  className: "TopRightElementsRight",
                  children: (0, vU.jsx)(Tf.h, {
                    children: (0, vU.jsx)(gK.b, {})
                  })
                })]
              }), (0, vU.jsxs)(Tf.h, {
                children: [(0, vU.jsx)(oc.c, {
                  placement: "topRight"
                }), (0, vU.jsx)(Sf, {})]
              })]
            }), If && (0, vU.jsx)(XU.Suspense, {
              fallback: null,
              children: (0, vU.jsx)(If, {})
            }), (0, vU.jsx)("div", {
              className: "LeftCentre",
              children: (0, vU.jsx)(Tf.h, {
                children: (0, vU.jsx)(Uf, {})
              })
            }), (0, vU.jsxs)("div", {
              className: "BottomCentre",
              "data-holds-camera-keeper": sU ? "" : void 0,
              children: [(0, vU.jsxs)(VU.i, {
                children: [(0, vU.jsx)(TU.h, {}), (0, vU.jsx)(YU, {})]
              }), (0, vU.jsx)(Tf.h, {
                children: (0, vU.jsx)(Bf, {})
              }), (0, vU.jsxs)("div", {
                className: "BottomElements",
                "data-holds-camera-keeper": sU ? "" : void 0,
                children: [(0, vU.jsx)("div", {
                  className: HU()("BottomLeftElements", {
                    Touch: sU
                  }),
                  children: (0, vU.jsxs)(Tf.h, {
                    children: [(0, vU.jsx)(Rh, {}), !sU && !DU && (0, vU.jsx)(BV.c, {}), (0, vU.jsx)(GV, {
                      position: "bottomLeft"
                    })]
                  })
                }), (0, vU.jsx)(Tf.h, {
                  children: (0, vU.jsx)(Lf, {
                    isTouchScreen: sU
                  })
                }), (0, vU.jsx)(Tf.h, {
                  children: (0, vU.jsx)(Es, {
                    isTouchScreen: sU
                  })
                })]
              })]
            }), (0, vU.jsx)("div", {
              className: "MiddleLeft"
            }), sU && (0, vU.jsx)(Tf.h, {
              children: (0, vU.jsx)(Cc, {})
            }), (0, vU.jsx)("div", {
              className: "CameraFadeHost",
              ref: Ba.o
            })]
          }), (0, vU.jsx)(VU.i, {
            children: (0, vU.jsx)(jV.b, {})
          }), (0, vU.jsx)(VU.i, {
            children: (0, vU.jsx)(rV, {})
          }), (0, vU.jsx)(Tf.h, {
            first: !0,
            children: (0, vU.jsx)(WK, {})
          }), (0, vU.jsx)(Tf.h, {
            first: !0,
            children: (0, vU.jsx)(eV.g, {})
          }), (0, vU.jsx)(VU.i, {
            children: (0, vU.jsx)(zf, {})
          })]
        })
      }));

    function zf() {
      return (0, XU.useEffect)((() => {
        const UU = setTimeout((() => {
          (0, nU.k)()
        }), 0);
        return () => {
          clearTimeout(UU), nU.n.YK(!1)
        }
      }), []), null
    }
    const Bf = (0, XU.memo)((function() {
        const {
          isTouchScreen: UU
        } = (0, fU.o)(["isTouchScreen"]), pU = (0, WU.h)("canCrouch"), aU = (0, hU.e)("aimingOverlay", "none");
        (0, xU.l)();
        const EU = (0, WU.j)("middleTextUpper"),
          cU = (0, WU.j)("middleTextLower"),
          XU = "sniper" === aU;
        return (0, vU.jsxs)("div", {
          className: "MiddleTextBottom",
          style: XU ? {
            visibility: "hidden"
          } : {},
          children: [(0, vU.jsx)(Nf, {
            text: EU,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: uf,
            shown: !XU
          }), (0, vU.jsx)(Nf, {
            text: cU,
            className: "MiddleText",
            boxClassName: UU && !1 !== pU ? "BesideCrouchKey" : void 0,
            maxHeightFraction: Yf,
            shown: !XU
          })]
        })
      })),
      uf = .3,
      Yf = .2;

    function Nf(UU) {
      let {
        text: pU,
        className: aU,
        boxClassName: EU,
        maxHeightFraction: cU,
        shown: dU
      } = UU;
      const sU = (0, XU.useRef)(null),
        hU = (0, XU.useRef)(null);
      return rU(sU, hU, cU, pU.content), (0, Nc.g)(dU && pU.hasText, hU, pU.content), (0, vU.jsx)("div", {
        ref: sU,
        className: HU()("MiddleTextFit", EU),
        children: (0, vU.jsx)(qV, {
          ref: hU,
          text: pU,
          className: aU
        })
      })
    }
    const Lf = (0, XU.memo)((function(UU) {
        let {
          isTouchScreen: pU
        } = UU;
        const aU = (0, hU.e)("aimingOverlay", "none");
        (0, xU.l)();
        const EU = (0, WU.h)("useInventory"),
          cU = pU ? 1 : Ha.b.scale();
        return (0, vU.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === aU ? "hidden" : void 0,
            zoom: 1 === cU ? void 0 : cU
          },
          children: [(0, vU.jsx)(AU, {}), (0, vU.jsx)(oc.c, {}), (0, vU.jsx)(hf, {}), (0, vU.jsx)(gc, {}), (0, vU.jsx)(VU.i, {
            children: (0, vU.jsx)(kK, {})
          }), (0, vU.jsxs)("div", {
            className: "HotBarRow",
            children: [EU ? (0, vU.jsx)(Ua, {}) : (0, vU.jsx)(aa, {}), (0, vU.jsx)(ha, {}), (0, vU.jsx)(GV, {
              position: "hotbar"
            })]
          })]
        })
      })),
      Gf = (0, XU.memo)((function(UU) {
        let {
          showChat: pU
        } = UU;
        const {
          clientEscMenuOptions: aU,
          sessionReplayRecording: EU,
          isTouchScreen: cU
        } = (0, fU.o)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, xU.l)();
        const dU = (0, WU.h)("hideCoordinates"),
          sU = (0, XU.useRef)(null);
        return (0, XU.useLayoutEffect)((() => (0, GX.P)(sU.current, document.documentElement, GX.g)), []), ys(sU), (0, vU.jsxs)(vU.Fragment, {
          children: [(0, vU.jsxs)("div", {
            className: HU()(GX.r, {
              Touchscreen: cU
            }),
            ref: sU,
            children: [(0, vU.jsx)(xV, {
              logoFace: !0
            }), (0, vU.jsx)(iK, {
              show: aU.showFPS,
              asText: EU
            }), !dU && aU.showCoordinates && (0, vU.jsx)(QK, {}), !dU && aU.showChunkCoordinates && (0, vU.jsx)(tK, {}), (0, vU.jsx)(NV, {})]
          }), (0, vU.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, vU.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: pU && (0, vU.jsx)(cE, {})
            })
          })]
        })
      })),
      Sf = (0, XU.memo)((function() {
        var UU, pU, aU;
        (0, xU.l)();
        const EU = (0, WU.j)("RightInfoText"),
          cU = null !== (UU = null === (pU = (0, WU.h)("survivalOnboarding")) || void 0 === pU ? void 0 : pU.goals) && void 0 !== UU ? UU : null,
          [dU, sU] = (0, XU.useState)(null);
        (0, fp.u)(dU, ".RightElements", ".RightInfoDivContainer");
        const hU = (0, XU.useRef)(null),
          [AU, nU] = (0, XU.useState)(null),
          MU = (0, XU.useCallback)((UU => {
            hU.current = UU, nU(UU)
          }), []);
        (0, fp.y)(AU, HH);
        const KU = (0, pH.i)(hU, "y", String(EU.hasText)),
          {
            isTouchScreen: VU
          } = (0, fU.o)(["isTouchScreen"]),
          {
            content: bU
          } = EU,
          CU = (0, TX.d)().userContext.getPlayerName(),
          rU = (0, pD.c)(CU, (0, mU.l)("hiddenPlayerNames")),
          [TU] = (0, XU.useState)(Vs),
          qU = (0, XU.useMemo)((() => {
            const UU = "string" === typeof bU ? [bU] : bU,
              pU = [CU, rU].filter((UU => null !== UU));
            return VU && Array.isArray(UU) ? Ys(UU, pU, TU) : null
          }), [bU, VU, CU, rU, TU]),
          lU = Ns(qU),
          RU = null !== (aU = null === qU || void 0 === qU ? void 0 : qU.findIndex((UU => {
            let {
              kind: pU
            } = UU;
            return "heading" === pU
          }))) && void 0 !== aU ? aU : -1;
        return EU.hasText || cU ? (0, vU.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, vU.jsxs)("div", {
            ref: sU,
            className: "RightInfoStack",
            children: [cU && (0, vU.jsx)(LU, {
              goals: cU
            }), (0, vU.jsx)(qV, {
              ref: MU,
              text: EU,
              className: HU()("RightInfoDiv", {
                Scrollable: VU && (KU.before || KU.after),
                MoreBelow: KU.after
              }),
              children: (0, vU.jsx)("div", {
                className: "RightInfoDivInner",
                "data-ranks": lU ? "" : void 0,
                children: null === qU ? (0, vU.jsx)(DU.c, {
                  text: bU
                }) : qU.map(((UU, pU) => {
                  let {
                    kind: aU,
                    needs: EU,
                    hasRank: cU,
                    isUnranked: XU,
                    pieces: dU
                  } = UU;
                  const sU = lU && cU,
                    hU = sU && !XU ? dU.slice(2, 4) : null;
                  return (0, vU.jsxs)("div", {
                    className: "RightInfoRow",
                    "data-row": aU,
                    "data-needs": EU,
                    "data-rank": sU ? "" : void 0,
                    "data-lead": lU && pU < RU ? "" : void 0,
                    children: [(0, vU.jsx)(DU.c, {
                      text: sU ? dU.slice(0, 1) : dU,
                      className: HU()({
                        PlainText: "string" === typeof bU
                      })
                    }), hU && (0, vU.jsx)(DU.c, {
                      text: hU
                    })]
                  }, pU)
                }))
              })
            })]
          })
        }) : null
      }))
  },
  40333: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      d: () => dU,
      f: () => HU,
      i: () => XU
    });
    var EU = aU(153),
      cU = aU(40338);

    function XU(UU) {
      return Object.entries(UU).sort(((UU, pU) => pU[1] - UU[1]))
    }

    function dU(UU, pU) {
      var aU, EU;
      return null !== (aU = null === pU || void 0 === pU || null === (EU = pU[UU]) || void 0 === EU ? void 0 : EU.icon) && void 0 !== aU ? aU : `${UU} Enchantment`
    }

    function HU(UU, pU) {
      var aU;
      return `${UU}\xa0${null!==(aU=(0,EU.B)(pU))&&void 0!==aU?aU:pU}`
    }

    function sU(UU, pU, aU) {
      const sU = XU(pU),
        hU = (0, EU.pb)(UU);
      hU.push(UU ? "\n\n" : "\n");
      for (const [EU, cU] of sU) hU.push({
        icon: dU(EU, aU),
        style: {
          fontSize: "1.5rem"
        }
      }), hU.push({
        str: `${HU(EU,cU)}\n`
      });
      hU.push({
        str: "\n"
      });
      for (const [EU, XU] of sU) {
        var DU, vU;
        const UU = dU(EU, aU),
          pU = null !== (DU = null === aU || void 0 === aU || null === (vU = aU[EU]) || void 0 === vU ? void 0 : vU.description) && void 0 !== DU ? DU : (0, cU.i)(EU);
        hU.push({
          icon: UU,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), hU.push({
          str: pU,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), hU.push({
          str: "\n"
        })
      }
      return hU
    }
  },
  40409: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      d: () => AU,
      g: () => nU,
      j: () => vU,
      m: () => CU,
      p: () => KU,
      s: () => MU,
      t: () => bU,
      w: () => rU
    });
    var EU = aU(438),
      cU = aU(789),
      XU = aU(3791),
      dU = aU(5911),
      HU = aU(40413),
      sU = aU(7266);
    const hU = 420,
      DU = 200,
      vU = 120,
      AU = .146,
      nU = 16;

    function MU(UU, pU) {
      const aU = (UU - 2 * nU) / sU.b,
        EU = Math.floor(Math.min(pU, hU, aU));
      return EU >= DU ? EU : 0
    }

    function KU(UU, pU) {
      const aU = UU.slice(-EU.b.length),
        cU = new Uint32Array(EU.b.length);
      for (let dU = 0; dU < EU.b.length; dU++) {
        var XU;
        const UU = null !== (XU = aU[dU]) && void 0 !== XU ? XU : null,
          EU = null === UU ? void 0 : pU(UU.name);
        void 0 !== EU && (cU[dU] = EU | TU(UU) << 16)
      }
      return cU
    }
    const VU = 15;

    function bU(UU, pU, aU) {
      return aU || !UU && !pU ? "still" : UU && pU ? "glint_animated" : UU ? "glint" : "animated"
    }

    function CU(UU) {
      return UU.some((UU => UU >>> 16 > 0))
    }

    function rU(UU) {
      const pU = void 0 !== UU.pet && null !== (0, HU.k)(UU.pet),
        aU = void 0 !== UU.aura && null !== (0, HU.h)(UU.aura);
      return !(!pU && !aU) || cU.o.some((pU => {
        var aU, EU;
        const cU = UU[pU],
          HU = void 0 === cU || null === (aU = (0, XU.k)(pU, cU)) || void 0 === aU ? void 0 : aU.attachments;
        return null !== (EU = null === HU || void 0 === HU ? void 0 : HU.some((UU => {
          var pU;
          return void 0 !== UU.animation || void 0 !== (0, dU.e)(null !== (pU = UU.texture) && void 0 !== pU ? pU : UU.modelGlb)
        }))) && void 0 !== EU && EU
      }))
    }

    function TU(UU) {
      var pU, aU;
      const EU = null === UU || void 0 === UU || null === (pU = UU.attributes) || void 0 === pU || null === (aU = pU.customAttributes) || void 0 === aU ? void 0 : aU.enchantmentTier,
        cU = "string" === typeof EU ? /^Tier ([1-5])$/.exec(EU) : null;
      return null === cU ? 0 : Number(cU[1])
    }
  },
  40345: (UU, pU, aU) => {
    aU.d(pU, {
      D: () => VU,
      b: () => MU,
      d: () => lU,
      e: () => WU,
      i: () => vU,
      k: () => AU,
      o: () => qU,
      q: () => KU,
      u: () => bU,
      y: () => fU,
      z: () => nU
    });
    var EU = aU(438),
      cU = aU(467),
      XU = aU(455),
      dU = aU(153),
      HU = aU(4807),
      sU = aU(40350),
      hU = aU(5405),
      DU = aU(40333);

    function vU(UU, pU) {
      var aU;
      let {
        player: EU,
        chestOrCreative: cU
      } = UU;
      var XU;
      return pU < EU.length ? null !== (XU = EU[pU]) && void 0 !== XU ? XU : null : null !== (aU = cU[pU - EU.length]) && void 0 !== aU ? aU : null
    }

    function AU(UU, pU) {
      return UU.creative && !UU.chest && pU >= UU.player.length
    }

    function nU(UU, pU) {
      var aU, cU;
      const XU = UU.player.length;
      if (pU >= XU || !UU.chest) return [0, XU - EU.b.length];
      const [dU, HU] = null !== (aU = null === (cU = (0, sU.b)(UU.chest.type)) || void 0 === cU ? void 0 : cU.quickMoveRange) && void 0 !== aU ? aU : [0, UU.chest.numSlots];
      return [XU + dU, XU + HU]
    }

    function MU(UU) {
      var pU;
      return null !== (pU = UU.amount) && void 0 !== pU ? pU : 0
    }

    function KU(UU) {
      return 0 === UU.button || void 0 === UU.button
    }

    function VU(UU) {
      return !!UU.shiftKey
    }

    function bU(UU) {
      return "touches" in UU || "touch" === UU.pointerType || "pen" === UU.pointerType
    }

    function CU(UU, pU) {
      var aU;
      if (void 0 === UU || null !== (aU = pU.customAttributes) && void 0 !== aU && aU.author) return UU;
      const EU = (0, cU.Fc)(UU);
      return EU.every((UU => "string" === typeof UU)) ? UU : EU.map((UU => "string" === typeof UU ? UU : {
        icon: UU.icon,
        style: {
          fontSize: "1.5em"
        }
      }))
    }
    const rU = new Set,
      TU = 50;

    function fU(UU, pU) {
      var aU;
      const EU = null === (aU = UU[pU]) || void 0 === aU ? void 0 : aU.displayName;
      return (0, XU.I)(EU) ? "string" !== typeof pU ? "" : (!rU.has(pU) && rU.size < TU && (rU.add(pU), console.warn(`No item called "${pU}", so its hover shows the name as given`)), pU) : EU
    }

    function WU(UU, pU, aU) {
      var EU, cU, sU, vU, AU, nU, MU, KU, VU, bU, rU, TU, WU, qU;
      const lU = UU.attributes,
        RU = null !== (EU = null === (cU = pU[UU.name]) || void 0 === cU ? void 0 : cU.rootName) && void 0 !== EU ? EU : UU.name,
        FU = null !== (sU = null !== (vU = lU.customDisplayName) && void 0 !== vU ? vU : null === (AU = pU[UU.name]) || void 0 === AU ? void 0 : AU.displayName) && void 0 !== sU ? sU : fU(pU, RU);
      let PU = FU;
      const IU = null === (nU = lU.customAttributes) || void 0 === nU ? void 0 : nU.enchantmentTier;
      IU && (PU = (0, dU.pb)(FU, {
        colour: dU.gb[IU]
      }));
      const ZU = null !== (MU = null !== (KU = null !== (VU = CU(lU.customDescription, lU)) && void 0 !== VU ? VU : null === (bU = pU[UU.name]) || void 0 === bU ? void 0 : bU.description) && void 0 !== KU ? KU : null === (rU = pU[RU]) || void 0 === rU ? void 0 : rU.description) && void 0 !== MU ? MU : "";
      let xU = ZU;
      if (null !== (TU = lU.customAttributes) && void 0 !== TU && TU.enchantments) xU = (0, DU.b)(ZU, lU.customAttributes.enchantments, lU.customAttributes.enchantmentData);
      else if (aU[RU]) xU = (0, dU.pb)(ZU), xU.push({
        str: "\n"
      }), xU.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (WU = lU.customAttributes) && void 0 !== WU && WU.mobSettings) {
        var zU, BU;
        const UU = lU.customAttributes.mobSettings;
        var uU, YU;
        if (xU = [], (0, XU.I)(lU.customAttributes.health) || (xU.push({
            str: "\n"
          }), xU.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), xU.push({
            str: " "
          }), xU.push({
            str: lU.customAttributes.health.toString()
          }), (0, XU.I)(UU.maxHealth) || (xU.push({
            str: "/"
          }), xU.push({
            str: UU.maxHealth.toString()
          }))), !(0, XU.I)(UU.attackDamage) && UU.attackDamage > 0 && (xU.push({
            str: "\n"
          }), xU.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), xU.push({
            str: " "
          }), xU.push({
            str: UU.attackDamage.toString()
          })), !(0, XU.I)(UU.secondaryAttackDamage) && UU.secondaryAttackDamage > 0 && (xU.push({
            str: "\n"
          }), xU.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), xU.push({
            str: " "
          }), xU.push({
            str: UU.secondaryAttackDamage.toString()
          })), (0, XU.I)(UU.baseRunningSpeed) || (xU.push({
            str: "\n"
          }), xU.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), xU.push({
            str: " "
          }), xU.push({
            str: UU.baseRunningSpeed.toFixed(2)
          })), "Saddled" === UU.metaInfo) xU.push({
          str: "\n"
        }), xU.push({
          str: {
            translationKey: "general:has"
          }
        }), xU.push({
          str: " "
        }), xU.push({
          icon: null !== (uU = null === (YU = UU.tameInfo) || void 0 === YU ? void 0 : YU.saddleItemName) && void 0 !== uU ? uU : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (xU.push({
            str: "\n"
          }), xU.push({
            str: "\n"
          }), UU.petInfo && null !== (zU = UU.tameInfo) && void 0 !== zU && zU.supportsFriendship) {
          const pU = HU.c.getIconsFromFriendshipPoints(UU.petInfo.friendshipPoints);
          for (const UU of pU) xU.push({
            icon: UU,
            style: {
              fontSize: "1.5em"
            }
          });
          xU.push({
            str: "\n"
          });
          const aU = HU.c.getMobHungerLevel(UU.petInfo.lastFedAt, (0, hU.A)());
          for (const UU of HU.c.hungerLevelIcons[aU]) xU.push({
            icon: UU,
            style: {
              fontSize: "1.5em"
            }
          });
          xU.push({
            str: " "
          }), xU.push({
            str: HU.c.hungerLevelTranslations[aU],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (UU.tameInfo && null !== (BU = UU.tameInfo) && void 0 !== BU && BU.supportsFriendship) {
          var NU, LU;
          let pU = null !== (NU = UU.tameInfo.likedFoods) && void 0 !== NU ? NU : [];
          xU.push({
            str: "\n"
          }), xU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: HU.c.feedTextColours[HU.c.MobFoodType.Superliked]
            }
          }), xU.push({
            str: " "
          }), null !== (LU = UU.petInfo) && void 0 !== LU && LU.superlikedFoodKnown ? (xU.push({
            icon: UU.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), pU = pU.filter((pU => pU !== UU.petInfo.superlikedFood))) : xU.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), xU.push({
            str: "\n"
          }), xU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: HU.c.feedTextColours[HU.c.MobFoodType.Liked]
            }
          }), xU.push({
            str: " "
          });
          for (const UU of pU) xU.push({
            icon: UU,
            style: {
              fontSize: "1.5em"
            }
          });
          xU.push({
            str: "\n"
          }), xU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: HU.c.feedTextColours[HU.c.MobFoodType.Neutral]
            }
          }), xU.push({
            str: " "
          });
          for (const aU of null !== (GU = UU.tameInfo.neutralFoods) && void 0 !== GU ? GU : []) {
            var GU;
            xU.push({
              icon: aU,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          xU.push({
            str: "\n"
          }), xU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: HU.c.feedTextColours[HU.c.MobFoodType.Disliked]
            }
          }), xU.push({
            str: " "
          });
          for (const aU of null !== (SU = UU.tameInfo.dislikedFoods) && void 0 !== SU ? SU : []) {
            var SU;
            xU.push({
              icon: aU,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        xU.length > 0 ? (xU.shift(), xU.unshift(...(0, dU.pb)(ZU))) : xU = (0, dU.pb)(ZU)
      }
      return {
        name: PU,
        desc: xU,
        fontStyle: null !== (qU = lU.customAttributes) && void 0 !== qU && qU.author ? "italic" : "normal"
      }
    }

    function qU(UU, pU, aU, EU) {
      const cU = vU(UU, aU),
        XU = vU(UU, EU);
      if (!cU) return !1;
      const dU = pU[cU.name].armourReduction,
        HU = pU[XU.name].armourReduction;
      if (HU === dU) {
        var sU, hU, DU, AU;
        const UU = null !== (sU = null === (hU = cU.attributes.customAttributes) || void 0 === hU ? void 0 : hU.enchantmentTier) && void 0 !== sU ? sU : "Tier 0",
          pU = null !== (DU = null === (AU = XU.attributes.customAttributes) || void 0 === AU ? void 0 : AU.enchantmentTier) && void 0 !== DU ? DU : "Tier 0";
        return parseInt(UU.replace("Tier ", "")) >= parseInt(pU.replace("Tier ", ""))
      }
      return dU > HU
    }

    function lU(UU) {
      let pU;
      if ("number" === typeof UU) {
        const aU = document.querySelector(`[data-inven-idx="${UU}"]`);
        if (!aU) return null;
        pU = aU.getBoundingClientRect()
      } else pU = UU.getBoundingClientRect();
      return {
        x: pU.left + pU.width / 2,
        y: pU.top + pU.height / 2
      }
    }
  },
  8549: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      e: () => hU,
      g: () => sU
    });
    var EU = aU(76),
      cU = aU(31),
      XU = aU(7203),
      dU = aU(7209);

    function HU(UU, pU, aU) {
      (0, EU.useLayoutEffect)((() => {
        const EU = document.documentElement.classList;
        return UU && (EU.add("TouchHotbar"), EU.toggle("TouchHotbarKeysAbove", "above" === pU), EU.toggle("TouchHotbarBagOnly", "bagOnly" === pU), EU.toggle("TouchHotbarHasBag", aU)), (0, XU.f)(), cU.n.Ov(dU.d), () => {
          EU.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, XU.f)(), (0, dU.q)()
        }
      }), [UU, pU, aU])
    }

    function sU(UU) {
      const pU = UU.documentElement.classList;
      return pU.contains("TouchHotbar") ? pU.contains("TouchHotbarKeysAbove") ? "above" : pU.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function hU(UU, pU, aU) {
      (0, EU.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", pU), cU.n.Ov(dU.d), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [pU]), (0, EU.useLayoutEffect)((() => {
        const pU = UU.current.closest(".BottomMiddleElements");
        return pU.classList.toggle("TouchInventoryOpen", aU), () => {
          pU.classList.remove("TouchInventoryOpen")
        }
      }), [UU, aU])
    }
  },
  40185: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => KU,
      f: () => VU,
      h: () => bU
    });
    var EU = aU(1651),
      cU = aU(76),
      XU = aU(1832),
      dU = aU(7812),
      HU = aU(1702),
      sU = aU(3452),
      hU = aU(1609),
      DU = aU(5138),
      vU = aU(2820),
      AU = aU(40192),
      nU = aU(2027),
      MU = aU(1455);

    function KU(UU) {
      let {
        show: pU,
        onClose: aU
      } = UU;
      const {
        t: cU
      } = (0, hU.J)(), {
        requestedGameNameWithVariation: XU,
        lobbyName: AU,
        shownLobbyName: KU
      } = (0, vU.l)("connectedGame"), bU = (0, sU.d)(XU, AU, !1);
      return (0, DU.d)() && (0, MU.jsx)(dU.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: pU,
        close: aU,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, MU.jsxs)(EU.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, MU.jsx)(HU.c, {
            children: cU("worldSocial:title")
          }), (0, MU.jsxs)("div", {
            className: "InviteLinkBoxGame",
            children: [(0, MU.jsx)("div", {
              className: "SmallTextBold",
              children: null === bU ? (0, MU.jsx)(nU.c, {}) : bU
            }), (0, MU.jsxs)("div", {
              className: "InviteLinkBoxLobby",
              children: [cU("homePage:lobbyName"), ": ", KU]
            })]
          }), (0, MU.jsx)(VU, {})]
        })
      })
    }

    function VU() {
      const {
        t: UU
      } = (0, hU.J)(), pU = bU(!0);
      return (0, MU.jsx)(AU.b, {
        kind: "link",
        text: pU,
        label: UU("settingsMenu:inviteLink"),
        clickId: "invite_link.copy_link"
      })
    }

    function bU(UU) {
      const [pU, aU] = (0, cU.useState)(null);
      return (0, cU.useEffect)((() => {
        if (!UU) return;
        let pU = !0;
        return (0, XU.z)().then((UU => {
          pU && aU(UU)
        })).catch((UU => {
          console.error("Failed to get invite link:", UU)
        })), () => {
          pU = !1
        }
      }), [UU]), pU
    }
  },
  40192: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => KU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1609),
      HU = aU(2265),
      sU = aU(28),
      hU = aU(2038),
      DU = aU(5155),
      vU = aU(2018),
      AU = aU(1932),
      nU = aU(1651),
      MU = aU(1455);

    function KU(UU) {
      let {
        kind: pU,
        text: aU,
        label: cU,
        clickId: KU,
        pending: VU = !1,
        extraButton: bU
      } = UU;
      const {
        t: CU
      } = (0, dU.J)(), {
        isTouchScreen: rU
      } = (0, sU.o)(["isTouchScreen"]), [TU] = (0, EU.useState)(rU), [fU, WU] = (0, DU.l)(), qU = (0, EU.useRef)(null), lU = TU && "link" === pU && (0, DU.f)(), RU = UU => {
        null !== aU && (0, DU.j)(aU, {
          useShareSheet: UU,
          shareText: CU("socialBar:worldLinkShareText"),
          onOutcome: UU => {
            if ((0, hU.reportAnalyticsClick)({
                id: KU,
                value: "copied" === UU && "code" === pU ? "code" : UU
              }), "copied" === UU) WU();
            else if ("failed" === UU) {
              var aU;
              null === (aU = qU.current) || void 0 === aU || aU.focus(), HU.k.showMessage({
                translationKey: "partyBar:copyFailed"
              })
            }
          }
        })
      };
      return (0, MU.jsxs)("div", {
        className: XU()("InviteLinkRow", {
          InviteLinkRowShares: lU
        }),
        children: ["code" === pU && (0, MU.jsx)("span", {
          className: "InviteLinkRowCodeLabel",
          children: cU
        }), (0, MU.jsx)(nU.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: qU,
          className: "InviteLinkRowLink",
          readOnly: !0,
          value: null !== aU && void 0 !== aU ? aU : "",
          "aria-label": cU,
          onFocus: UU => {
            UU.currentTarget.select()
          }
        }), (0, MU.jsxs)(vU.c, {
          className: "InviteLinkRowCopy",
          disabled: VU || null === aU,
          onClick: () => {
            RU(!1)
          },
          children: [(0, MU.jsx)(AU.d, {
            name: fU ? "check" : "copy"
          }), " ", CU(fU ? "general:copied" : "general:copy")]
        }), bU, lU && (0, MU.jsxs)(vU.c, {
          className: "InviteLinkRowShare",
          disabled: VU || null === aU,
          onClick: () => {
            RU(!0)
          },
          children: [(0, MU.jsx)(AU.d, {
            name: "up-from-bracket"
          }), " ", CU("worldSocial:share")]
        })]
      })
    }
  },
  43708: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => lU
    });
    var EU = aU(76),
      cU = aU(89),
      XU = aU(1423),
      dU = aU.n(XU),
      HU = aU(28),
      sU = aU(6952),
      hU = aU(31),
      DU = aU(1609),
      vU = aU(43242),
      AU = aU(2387),
      nU = aU(13921),
      MU = aU(1482),
      KU = aU(5483),
      VU = aU(13883),
      bU = aU(13903),
      CU = aU(43648),
      rU = aU(3523),
      TU = aU(13914),
      fU = aU(5881),
      WU = (aU(13944), aU(2016)),
      qU = aU(1455);

    function lU() {
      const {
        t: UU
      } = (0, DU.J)(), {
        userContext: pU
      } = (0, MU.d)(), aU = (0, EU.useMemo)((() => (0, VU.u)((0, KU.t)(pU))), [pU, pU.getOwnedCosmeticPacks(), pU.dailyDrop]), XU = (0, EU.useRef)(aU);
      XU.current = aU;
      const [dU, lU] = (0, EU.useState)(null), [FU, PU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        if ((0, fU.j)(), "off" === (0, AU.k)("joinWarm")) return void(0, nU.B)();
        const UU = "nearZero" === (0, bU.h)();
        let pU, aU = !1,
          EU = !1,
          cU = () => {},
          dU = null,
          DU = !1,
          MU = "pending",
          KU = null;
        const WU = () => !aU && (0, vU.i)() && !HU.e.get("isAppSkipped"),
          qU = () => {
            const UU = (0, VU.h)(XU.current),
              pU = UU.join(" ");
            if (null === KU || KU.urls !== pU) {
              const aU = {
                urls: pU,
                decoded: "pending"
              };
              KU = aU, (0, TU.e)(UU, TU.b, {
                lowPriority: !0
              }).then((UU => {
                aU.decoded = UU, IU()
              }))
            }
            return "decoded" === KU.decoded
          },
          RU = () => {
            let pU = !1;
            if (UU) {
              const UU = (0, VU.t)(XU.current),
                EU = UU >= 0 && !(0, fU.n)("emote wheel highlight");
              if (!(0, fU.n)("emote wheel closed") || EU && !DU) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (EU) {
                var aU;
                if (qU()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: UU
                };
                pU = "pending" === (null === (aU = KU) || void 0 === aU ? void 0 : aU.decoded)
              }
            }
            const EU = (0, CU.k)("all"),
              cU = void 0 !== EU ? (0, CU.j)(EU) : (0, CU.n)();
            if (void 0 !== cU) {
              if ("decoded" === MU) return {
                kind: "line",
                look: cU.look,
                line: cU
              };
              pU = pU || "pending" === MU
            }
            return pU ? "wait" : null
          },
          FU = (UU, pU) => {
            const XU = performance.now(),
              HU = (0, fU.q)(UU.look),
              sU = cU => {
                dU = null, aU || ("line" === UU.kind ? PU(null) : lU({
                  KA: !1,
                  highlightSlotIdx: null
                })), cU && HU(), (0, nU.z)(UU.look, cU ? "drawn" : "cut short as the join's waits closed", performance.now() - XU), pU(), EU = !1
              };
            dU = () => {
              cU(), sU(!1)
            }, "line" === UU.kind ? PU(UU.line) : (DU = !0, lU({
              KA: !0,
              highlightSlotIdx: UU.highlightSlotIdx
            })), cU = (0, TU.c)((() => {
              if ("emote wheel highlight" !== UU.look) return sU(!0), void IU();
              const pU = setTimeout((() => {
                sU(!0), IU()
              }), bU.d);
              cU = () => {
                clearTimeout(pU)
              }
            }))
          };

        function IU() {
          if (EU || !WU()) return;
          const UU = RU();
          if ("wait" !== UU) {
            if (null === UU) return DU = !1, void lU(null);
            EU = !0, cU = (0, TU.n)(TU.g, (UU => {
              const pU = WU() ? RU() : null;
              if ("wait" === pU || null === pU) return UU(), EU = !1, void IU();
              FU(pU, UU)
            }))
          }
        }
        const ZU = () => {
            null !== dU ? dU() : (cU(), EU = !1)
          },
          xU = () => {
            ZU(), DU = !1, lU(null)
          };
        (0, rU.k)(), (0, TU.e)(Object.values(rU.c), CU.c, {
          lowPriority: !0
        }).then((UU => {
          MU = UU, IU()
        })), qU();
        const zU = (0, vU.k)((() => {
            clearTimeout(pU), (0, vU.i)() ? IU() : pU = setTimeout((() => {
              (0, vU.i)() || xU()
            }), 0)
          })),
          BU = sU.d.onShownPackChange(fU.j),
          uU = hU.n.subscribe("appManagerUpdated|isAppSkipped", (UU => {
            UU ? xU() : IU()
          }));
        return IU(), () => {
          aU = !0, clearTimeout(pU), zU(), BU(), hU.n.unsubscribe(uU), ZU()
        }
      }), []), (0, qU.jsxs)(qU.Fragment, {
        children: [null !== dU && (0, cU.createPortal)((0, qU.jsx)(RU, {
          slots: aU,
          look: dU,
          centreLabel: (0, VU.l)(aU, dU.highlightSlotIdx, UU)
        }), (0, WU.d)()), null !== FU && (0, qU.jsx)(CU.e, {
          ...FU
        })]
      })
    }

    function RU(UU) {
      let {
        slots: pU,
        look: aU,
        centreLabel: cU
      } = UU;
      const XU = (0, EU.useRef)(null);
      return (0, EU.useLayoutEffect)((() => {
        var UU;
        null === (UU = XU.current) || void 0 === UU || UU.toggleAttribute("inert", !0)
      }), []), (0, qU.jsx)("div", {
        ref: XU,
        className: dU()((0, VU.p)({
          closed: !0,
          closedDrawing: aU.KA,
          closedHighlight: null !== aU.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, qU.jsx)(VU.e, {
          slots: pU,
          highlightedSlotIdx: aU.highlightSlotIdx,
          centreLabel: cU
        })
      })
    }
  },
  43683: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => JU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(789),
      HU = aU(10368),
      sU = aU(2820),
      hU = aU(2826),
      DU = aU(1609),
      vU = aU(5271),
      AU = aU(43691),
      nU = aU(2969),
      MU = aU(106),
      KU = aU(31),
      VU = aU(43316),
      bU = aU(428),
      CU = aU(768),
      rU = aU(467),
      TU = aU(1641),
      fU = aU(2962);

    function WU(UU, pU) {
      return Math.round(UU / Math.max(1.35 * pU, 11))
    }

    function qU(UU, pU) {
      var aU;
      let {
        name: EU,
        ranks: cU,
        cosmetics: XU
      } = UU;
      const dU = (null !== (aU = null === pU || void 0 === pU ? void 0 : pU.tags) && void 0 !== aU ? aU : []).flatMap((UU => 0 === UU.length ? UU : [...UU, String.fromCharCode(8198)])),
        HU = (null === XU || void 0 === XU ? void 0 : XU.nameColour) === bU.b || null === XU || void 0 === XU ? void 0 : XU.nameColour;
      return [...dU, ...(0, CU.o)(cU, EU, HU)]
    }

    function lU(UU, pU) {
      let aU = .65 * Math.max(...UU.split("\n").map((UU => UU.length)));
      for (const cU of pU)
        if ("object" === typeof cU && "icon" in cU) aU += 1.8;
        else if ("object" === typeof cU && "entityName" in cU) {
        var EU;
        aU += 1.35 * (null !== (EU = cU.ranks) && void 0 !== EU ? EU : []).filter((UU => bU.f[UU].visible)).length
      } else(0, rU.Yb)(cU) && (aU += (0, fU.t)(cU, 16).width / 16 + .7);
      return aU
    }

    function RU(UU, pU) {
      return ("name" === UU ? Math.min(2 + Math.max(pU, .65 * TU.g), 32) : Math.min(pU, 24)) + 1
    }

    function FU(UU, pU, aU) {
      const EU = new Map;
      for (const XU of UU) {
        var cU;
        const UU = pU(XU);
        EU.set(UU, [...null !== (cU = EU.get(UU)) && void 0 !== cU ? cU : [], XU])
      }
      return [...EU.values()].sort(((UU, pU) => Number(pU.includes(aU)) - Number(UU.includes(aU))))
    }

    function PU(UU, pU, aU, EU) {
      const cU = Math.min(EU, Math.round(UU.length / 5)),
        XU = Math.max(cU, Math.round(UU.length / 7)),
        dU = Math.max(1, Math.min(XU, Math.floor(aU / pU)));
      return Array.from({
        length: dU
      }, ((pU, aU) => UU.slice(Math.ceil(aU * UU.length / dU), Math.ceil((aU + 1) * UU.length / dU))))
    }
    var IU = aU(43324),
      ZU = aU(3986),
      xU = aU(3809),
      zU = aU(3802),
      BU = aU(3866),
      uU = aU(3787),
      YU = aU(3880),
      NU = aU(2716),
      LU = aU(1455);
    const GU = (0, EU.memo)((function(UU) {
      let {
        playerId: pU,
        player: aU,
        row: cU,
        columnKeys: dU,
        inTeamTable: HU,
        isOtherPlayer: sU,
        isFriend: hU,
        hiddenNames: DU
      } = UU;
      const vU = (0, EU.useRef)(null),
        {
          name: AU,
          cosmetics: bU
        } = aU,
        CU = (0, ZU.l)(sU, AU, DU),
        rU = HU ? null : null === cU || void 0 === cU ? void 0 : cU.colour,
        TU = (0, EU.useMemo)((() => (0, nU.e)(rU, (UU => CSS.supports("color", UU)))), [rU]);
      SU(vU, TU.backgroundImage, dU);
      const fU = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            KU.n.Ov("OpenReportMenu", {
              playerEId: pU,
              playerName: AU,
              KH: null,
              serverChatMsgId: null
            })
          }
        },
        WU = (0, BU.d)(vU, (() => {
          var UU;
          return {
            ...(0, ZU.i)(pU, AU),
            showLocation: !1,
            status: null,
            extraActions: [fU],
            moderationActions: null === AU ? [] : (0, IU.e)(AU),
            friendRequestSource: "leaderboard",
            anchor: null !== (UU = vU.current.querySelector(".PlayerPfpAndName")) && void 0 !== UU ? UU : vU.current
          }
        }), [pU, AU], CU);
      return (0, LU.jsxs)("tr", {
        ref: vU,
        className: XU()({
          LobbyLeaderboardOwnRow: !sU
        }),
        "data-pad-focusable": CU || void 0,
        "data-pad-key": `player:${pU}`,
        [zU.h]: CU || void 0,
        onClick: CU ? WU.toggle : void 0,
        onContextMenu: CU ? UU => {
          WU.openOnContextMenu(UU, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: CU ? UU => {
          (0, xU.b)(UU, (() => (0, ZU.i)(pU, AU).playerSocialPreview))
        } : void 0,
        children: [dU.map((UU => {
          var pU, EU;
          return (0, LU.jsxs)("td", {
            className: XU()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === UU,
              LobbyLeaderboardValueHighlighted: !sU && ("name" === UU || !!rU)
            }),
            children: [(0, LU.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === UU && (0, LU.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [bU && (0, LU.jsx)(uU.e, {
                  cosmetics: bU
                }), (0, LU.jsx)(NU.c, {
                  text: qU(aU, cU),
                  friendBadgeFor: hU ? AU : void 0
                })]
              }), "name" !== UU && (0, LU.jsx)(NU.c, {
                text: null !== (pU = null === cU || void 0 === cU || null === (EU = cU.values) || void 0 === EU ? void 0 : EU[UU]) && void 0 !== pU ? pU : ""
              })]
            }), (0, LU.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: TU
            })]
          }, UU)
        })), sU && !CU && (0, LU.jsx)(VU.d, {
          triggerElementRef: vU,
          options: [{
            icon: fU.icon,
            text: fU.text,
            onPointerDown: fU.onClick
          }, ...null === AU || MU.featureFlags.useSocialFeatures ? [] : (0, YU.b)(null, AU)]
        })]
      })
    }));

    function SU(UU, pU, aU) {
      (0, EU.useLayoutEffect)((() => {
        const aU = UU.current;
        if (!pU || !aU) return;
        const EU = [...aU.querySelectorAll(".LobbyLeaderboardValueBg")],
          cU = EU.map((UU => UU.parentElement)),
          XU = () => {
            const UU = aU.offsetWidth,
              pU = cU.map((UU => UU.offsetLeft + UU.clientLeft));
            EU.forEach(((aU, EU) => {
              aU.style.backgroundSize = `${UU}px 100%`, aU.style.backgroundPosition = pU[0] - pU[EU] + "px 0"
            }))
          };
        XU();
        const dU = new ResizeObserver(XU);
        for (const UU of cU) dU.observe(UU);
        return () => {
          dU.disconnect();
          for (const UU of EU) UU.style.backgroundSize = "", UU.style.backgroundPosition = ""
        }
      }), [UU, pU, aU])
    }
    var iU = aU(43700),
      jU = aU(8772),
      eU = aU(1473),
      QU = aU(1199);

    function tU(UU) {
      return WU(UU, (0, vU._)(document))
    }
    const JU = (0, EU.memo)((function(UU) {
      let {
        fillsPage: pU = !1,
        teamColumns: aU = null
      } = UU;
      const {
        t: cU
      } = (0, DU.J)(), vU = (0, iU.e)(), nU = (0, sU.l)("players"), MU = (0, sU.l)("lobbyLeaderboardRows"), KU = (0, sU.l)("hiddenPlayerNames"), VU = (0, QU.m)(tU), bU = (0, eU.B)() && null !== aU, CU = (0, EU.useRef)(new Map), rU = (0, EU.useRef)(1), [, TU] = (0, EU.useReducer)((UU => UU + 1), 0);
      (0, EU.useEffect)((() => (0, hU.d)(TU)), []);
      const fU = (0, EU.useMemo)((() => aU ? ["name", ...aU] : Object.keys(null !== vU && void 0 !== vU ? vU : {}).filter((UU => !0 !== vU[UU].hidden))), [vU, aU]);
      if (!vU) return null;
      const WU = Object.keys(vU);
      WU.sort(((UU, pU) => vU[UU].sortPriority - vU[pU].sortPriority));
      const IU = [...nU.ids];
      IU.sort(((UU, pU) => {
        var aU, EU;
        const cU = null === (aU = MU[UU]) || void 0 === aU ? void 0 : aU.values,
          XU = null === (EU = MU[pU]) || void 0 === EU ? void 0 : EU.values;
        if (!cU || !XU) return 0;
        for (const dU of WU) {
          const UU = cU[dU],
            pU = XU[dU];
          let aU = 0;
          if ("string" == typeof UU && "string" == typeof pU ? aU = UU.localeCompare(pU) : "number" == typeof UU && "number" == typeof pU ? aU = UU - pU : "number" == typeof UU && "string" == typeof pU ? aU = 1 : "string" == typeof UU && "number" == typeof pU && (aU = -1), aU) return aU * ("ascending" === vU[dU].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const ZU = UU => {
        var pU, aU;
        return null === (pU = MU[UU]) || void 0 === pU || null === (aU = pU.values) || void 0 === aU ? void 0 : aU[dU.x.team]
      };
      let xU, zU = [IU];
      if (pU) {
        const UU = UU => {
            const pU = "object" === typeof UU ? [UU].flat() : [String(UU)];
            return lU((0, AU.b)(cU, pU, KU), pU)
          },
          pU = fU.reduce(((pU, aU) => {
            var EU, cU;
            const XU = IU.map((pU => {
                var EU, cU, XU;
                return UU("name" === aU ? qU(nU.byId[pU], MU[pU]) : null !== (EU = null === (cU = MU[pU]) || void 0 === cU || null === (XU = cU.values) || void 0 === XU ? void 0 : XU[aU]) && void 0 !== EU ? EU : "")
              })),
              dU = Math.max(null !== (EU = CU.current.get(aU)) && void 0 !== EU ? EU : 0, UU(null !== (cU = vU[aU].displayName) && void 0 !== cU ? cU : ""), ...XU);
            return CU.current.set(aU, dU), pU + RU(aU, dU)
          }), 0);
        aU ? zU = FU(IU, ZU, nU.localId) : (zU = PU(IU, pU, VU, rU.current), rU.current = zU.length);
        const EU = zU.map((UU => UU.length));
        xU = {
          "--rows": Math.max(1, bU ? IU.length : Math.max(...EU)),
          "--headings": bU ? zU.length : 1,
          "--tablesEms": (bU ? 1 : zU.length) * pU
        }
      }
      const BU = UU => {
          var pU;
          const aU = UU.includes(nU.localId),
            EU = UU.length,
            XU = 1 === EU ? cU("lobbyManage:playerCountOne") : cU("lobbyManage:playerCount", {
              count: String(EU)
            });
          return (0, LU.jsxs)(LU.Fragment, {
            children: [(0, LU.jsx)("b", {
              children: (0, LU.jsx)(NU.c, {
                text: null !== (pU = ZU(UU[0])) && void 0 !== pU ? pU : ""
              })
            }), aU && cU("lobbyManage:yourTeam"), aU && !bU && " \u2022 ", !(aU && bU) && XU]
          })
        },
        uU = UU => fU.map((pU => {
          var EU;
          const cU = null !== aU && "name" === pU;
          return {
            key: pU,
            header: (0, LU.jsxs)("div", {
              className: XU()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === pU
              }),
              children: [cU && BU(UU), !cU && (0, LU.jsx)(NU.c, {
                text: null !== (EU = vU[pU].displayName) && void 0 !== EU ? EU : ""
              })]
            })
          }
        })),
        YU = HU.b.lobbyLeaderboardInfo.name.displayName,
        SU = !aU && 1 === fU.length && vU[fU[0]].displayName === YU;
      return (0, LU.jsx)("div", {
        className: XU()("LobbyLeaderboard", {
          FillsPage: pU,
          NoHeadings: SU,
          ByTeam: aU,
          Stacked: bU
        }),
        children: (0, LU.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: xU,
          children: zU.map(((UU, pU) => {
            var EU;
            return (0, LU.jsx)(jU.c, {
              columns: uU(UU),
              style: aU ? {
                "--team": null === (EU = MU[UU[0]]) || void 0 === EU ? void 0 : EU.colour
              } : void 0,
              rows: UU,
              getRowKey: UU => UU,
              renderRow: UU => {
                const pU = nU.byId[UU];
                return (0, LU.jsx)(GU, {
                  playerId: UU,
                  player: pU,
                  row: MU[UU],
                  columnKeys: fU,
                  inTeamTable: null !== aU,
                  isOtherPlayer: UU !== nU.localId,
                  isFriend: (0, hU.e)(pU.name, KU),
                  hiddenNames: KU
                })
              }
            }, pU)
          }))
        })
      })
    }))
  },
  43691: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      c: () => dU
    });
    var EU = aU(153),
      cU = aU(1609);

    function XU(UU, pU, aU) {
      return pU.map((pU => {
        if ("string" === typeof pU) return pU;
        const EU = "str" in pU ? pU.str : pU;
        return "string" === typeof EU ? EU : "entityName" in EU ? EU.entityName : "translationKey" in EU ? UU(EU.translationKey, (0, cU.w)(EU.params, aU)) : ""
      })).join("")
    }

    function dU(UU, pU, aU, XU, dU) {
      return dU - XU < 6e4 ? UU(`${aU}JustNow`) : UU(aU, {
        time: (0, EU.T)((0, cU.s)(pU, aU), XU, dU)
      })
    }
  },
  40115: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => bU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(89),
      HU = aU(40119),
      sU = aU(40102),
      hU = aU(11328),
      DU = aU(6170),
      vU = aU(5980),
      AU = aU(1473),
      nU = aU(40127),
      MU = aU(1199),
      KU = aU(6185),
      VU = aU(1455);

    function bU(UU) {
      let {
        tabs: pU,
        value: aU,
        onChange: EU,
        ariaLabel: bU,
        reselectable: CU,
        rowRef: rU,
        swipeable: TU = !1,
        dropdown: fU = !1
      } = UU;
      const WU = (0, XU.useRef)(null),
        qU = null !== rU && void 0 !== rU ? rU : WU,
        {
          tabs: lU,
          body: RU,
          pageTabs: FU
        } = (0, XU.useContext)(sU.g);
      (0, hU.h)(RU, TU && null !== lU, (UU => {
        const cU = pU.findIndex((UU => UU.value === aU)),
          XU = pU[cU + UU];
        void 0 !== XU && EU(XU.value)
      }));
      const PU = (0, MU.m)(AU.v),
        IU = pU.length > 1 && (PU || fU || FU),
        ZU = FU && pU.length < 2;
      if ((0, nU.b)(qU, {
          attached: null !== lU && !ZU
        }), (0, XU.useLayoutEffect)((() => {
          const UU = qU.current,
            pU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SegmentedToggleOptionSelected");
          UU && pU && (0, KU.d)(UU, pU, "x")
        }), [aU, lU, qU, IU]), null === lU || ZU) return null;
      const xU = pU.map((UU => ({
        value: UU.value,
        label: (0, VU.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": UU.value,
          children: [(0, VU.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, VU.jsx)(HU.d, {
              icon: UU.icon
            })
          }), (0, VU.jsx)("span", {
            className: "MenuBarTabLabel",
            children: UU.label
          })]
        }),
        ariaLabel: UU.label
      })));
      return (0, dU.createPortal)((0, VU.jsxs)("div", {
        ref: qU,
        className: cU()({
          MenuBarTabsDropdown: IU,
          MenuBarTabs: !IU
        }),
        children: [IU && (0, VU.jsx)(DU.d, {
          options: xU,
          value: aU,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: UU => {
            EU(UU.value)
          }
        }), !IU && (0, VU.jsx)(vU.e, {
          options: xU,
          value: aU,
          padTabs: "2",
          ariaLabel: bU,
          reselectable: CU,
          onChange: EU
        })]
      }), lU)
    }
  },
  40111: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => MU,
      d: () => KU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(40102),
      HU = aU(40115),
      sU = aU(40130),
      hU = aU(40136),
      DU = aU(1473),
      vU = aU(1199),
      AU = aU(6185),
      nU = aU(1455);
    const MU = (0, XU.forwardRef)((function(UU, pU) {
      let {
        className: aU,
        bleed: EU = !1,
        clearFoot: XU = !1,
        ...dU
      } = UU;
      return (0, nU.jsx)("div", {
        ref: pU,
        className: cU()("FullScreenMenu", {
          FullScreenMenuBleed: EU,
          FullScreenMenuClearFoot: XU
        }, aU),
        ...dU
      })
    }));

    function KU(UU) {
      let {
        tabs: pU,
        value: aU,
        onChange: EU,
        ariaLabel: MU,
        reselectable: KU = !1,
        swipeable: VU = !1,
        tabsRef: bU,
        tallTabs: CU = !1,
        children: rU
      } = UU;
      const TU = (0, vU.m)(DU.h),
        {
          pageTabs: fU
        } = (0, XU.useContext)(dU.g);
      (0, dU.j)(!TU && !fU);
      const WU = (0, XU.useRef)(null),
        qU = (0, XU.useCallback)((UU => {
          WU.current = UU, null === bU || void 0 === bU || bU(UU)
        }), [bU]);
      return (0, XU.useLayoutEffect)((() => {
        const UU = WU.current,
          pU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".ActiveMenuSideBarBodyTab");
        UU && pU && (0, AU.d)(UU, pU, "y")
      }), [aU, TU]), (0, nU.jsxs)("div", {
        className: cU()("TabbedMenu", {
          TabbedMenuTabsInBar: TU,
          TabbedMenuUnderBar: fU && !TU
        }),
        children: [TU && (0, nU.jsx)(HU.c, {
          tabs: pU,
          value: aU,
          onChange: EU,
          ariaLabel: MU,
          reselectable: KU,
          swipeable: VU,
          dropdown: !0
        }), !TU && (0, nU.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!fU && (0, nU.jsx)(sU.g, {
            place: "tabs"
          }), (0, nU.jsx)("div", {
            ref: qU,
            className: "TabbedMenuTabs",
            children: (0, nU.jsx)(hU.d, {
              items: pU.map((UU => ({
                id: UU.value,
                title: UU.label,
                icon: UU.icon,
                redDot: !1
              }))),
              selectedItemId: aU,
              ariaLabel: MU,
              onClick: UU => {
                (UU !== aU || KU) && EU(UU)
              },
              tall: CU
            })
          })]
        }), (0, nU.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: rU
        })]
      })
    }
  },
  40130: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => KU,
      g: () => VU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(28),
      HU = aU(13963),
      sU = aU(1428),
      hU = aU(1441),
      DU = aU(1436),
      vU = aU(1609),
      AU = aU(1932),
      nU = aU(2018),
      MU = aU(1455);

    function KU(UU) {
      let {
        className: pU,
        labelClassName: aU,
        quiet: EU,
        titled: cU,
        analyticsClick: XU
      } = UU;
      const {
        t: dU
      } = (0, vU.J)(), sU = dU("settingsMenu:exitGame");
      return (0, MU.jsx)(nU.K, {
        quiet: EU,
        className: pU,
        analyticsClick: XU,
        title: cU ? sU : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, HU.b)()
        },
        children: (0, MU.jsxs)("span", {
          className: aU,
          children: [(0, MU.jsx)(AU.d, {
            name: "right-from-bracket"
          }), (0, MU.jsx)("span", {
            className: "LeaveLobbyText",
            children: sU
          })]
        })
      })
    }
    const VU = (0, EU.memo)((function(UU) {
      let {
        place: pU
      } = UU;
      const {
        gameState: aU
      } = (0, dU.o)(["gameState"]), EU = (0, DU.M)((0, hU.e)((0, sU.n)()));
      return "inGame" !== aU || "page" !== (null === EU || void 0 === EU ? void 0 : EU.kind) ? null : (0, MU.jsx)(KU, {
        quiet: !0,
        className: XU()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === pU,
          MenuPageLeaveOnTabs: "tabs" === pU
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === pU,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, DU.u)(EU)
        }
      })
    }))
  },
  40561: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => VU,
      c: () => bU,
      e: () => sU,
      i: () => DU,
      k: () => AU,
      n: () => KU
    });
    var EU = aU(76),
      cU = aU(1709),
      XU = aU(28);
    let dU = !1;
    const HU = new cU.b;

    function sU() {
      const [UU, pU] = (0, EU.useState)(dU);
      return (0, EU.useEffect)((() => (pU(dU), HU.add(pU))), []), UU
    }
    const hU = 800;

    function DU(UU) {
      return rU(UU + hU)
    }
    const vU = 600;

    function AU(UU) {
      return rU(UU + vU)
    }
    let nU = 0,
      MU = 0;

    function KU(UU) {
      (0, EU.useEffect)((() => {
        if (UU) return CU(nU + 1, MU), () => {
          CU(nU - 1, MU)
        }
      }), [UU])
    }

    function VU(UU) {
      (0, EU.useEffect)((() => {
        if (UU) return XU.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          XU.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [UU])
    }

    function bU(UU) {
      (0, EU.useEffect)((() => {
        if (UU) return CU(nU, MU + 1), () => {
          CU(nU, MU - 1)
        }
      }), [UU])
    }

    function CU(UU, pU) {
      nU = UU, MU = pU, XU.e.set({
        isUiHiddenByPostMatch: UU > 0
      });
      const aU = UU + pU > 0;
      aU !== dU && (dU = aU, HU.forEach((UU => {
        UU(aU)
      })))
    }

    function rU(UU) {
      const [pU, aU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        const pU = UU - performance.now();
        if (pU <= 0) return void aU(UU);
        const EU = window.setTimeout((() => {
          aU(UU)
        }), pU);
        return () => {
          window.clearTimeout(EU)
        }
      }), [UU]), pU === UU || performance.now() >= UU
    }
  },
  40294: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => hU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(2820),
      HU = aU(1455);

    function sU(UU) {
      const pU = Math.floor(UU / 3600),
        aU = Math.floor(UU % 3600 / 60),
        EU = Math.floor(UU % 60),
        cU = `${aU.toString().padStart(2,"0")}:${EU.toString().padStart(2,"0")}`;
      return pU > 0 ? `${pU}:${cU}` : cU
    }
    const hU = (0, EU.memo)((function(UU) {
      let {
        className: pU
      } = UU;
      const {
        recording: aU,
        seconds: EU
      } = (0, dU.l)("replayRecorder");
      return aU ? (0, HU.jsxs)("div", {
        className: XU()("RecordingIndicator", pU),
        "data-camera-keeper": "",
        children: [(0, HU.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, HU.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, HU.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: sU(EU)
        })]
      }) : null
    }))
  },
  40554: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      c: () => HU,
      e: () => dU
    });
    var EU = aU(1897),
      cU = aU(11029);
    const XU = "Failed to load recording";

    function dU(UU, pU, aU) {
      var XU;
      console.error(pU), EU.NotificationProvider.showAlertPopup({
        title: UU,
        subtitle: null !== (XU = (0, cU.k)(pU)) && void 0 !== XU ? XU : aU,
        confirmText: "OK"
      })
    }

    function HU(UU) {
      dU(XU, UU, cU.b.cantOpen.text)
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
  8768: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1932),
      dU = aU(2027),
      HU = aU(6115),
      sU = aU(871),
      hU = aU(6086),
      DU = aU(7324),
      vU = aU(1455);

    function AU(UU) {
      let {
        game: pU,
        defer: aU = !1
      } = UU;
      const EU = (0, sU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AU = (0, hU.g)(pU, EU),
        nU = (0, HU.g)(AU, {
          defer: aU
        }),
        MU = void 0 !== nU.blurhash;
      return (0, vU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [nU.isLoading && !MU && (0, vU.jsx)(dU.c, {
          loaderType: "Secondary"
        }), !nU.failed && (null !== nU.src || MU) && (0, vU.jsx)("div", {
          className: cU()("SchematicImage", DU.h, {
            SchematicImageFadeIn: nU.fadeIn && !MU
          }),
          style: (0, DU.f)(nU),
          children: (0, vU.jsx)(DU.b, {
            image: nU
          })
        }), nU.failed && (0, vU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, vU.jsx)(XU.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  40521: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1455);
    const dU = 21,
      HU = 2 * Math.PI * dU;

    function sU(UU) {
      let {
        tier: pU,
        state: aU,
        progress: EU,
        size: sU = "large"
      } = UU;
      const hU = cU()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === sU,
        SeasonPassTierNodeLarge: "large" === sU,
        SeasonPassTierNodeReached: "reached" === aU,
        SeasonPassTierNodeEarning: "earning" === aU
      });
      if ("earning" !== aU || "large" === sU) return (0, XU.jsx)("span", {
        className: hU,
        children: (0, XU.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: pU
        })
      });
      const DU = Math.max(0, Math.min(1, EU));
      return (0, XU.jsxs)("span", {
        className: hU,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * DU),
        children: [(0, XU.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, XU.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, XU.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: dU
          }), (0, XU.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: dU,
            strokeDasharray: `${DU*HU} ${HU}`,
            transform: "rotate(-90 28 28)"
          }), (0, XU.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, XU.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: pU
        })]
      })
    }
  },
  8892: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => bU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(8840),
      HU = aU(2027),
      sU = aU(1609),
      hU = aU(6955),
      DU = aU(7111),
      vU = aU(1932),
      AU = aU(6957),
      nU = aU(8895),
      MU = aU(8916),
      KU = aU(1455);

    function VU(UU, pU) {
      const EU = UU.modelOverrides;
      EU && aU.e(304).then((() => aU(40594))).then((aU => {
        let {
          packDisplayName: cU,
          refusedPackModels: XU,
          packModelSummary: dU
        } = aU;
        const HU = cU(UU.metaData),
          sU = dU(HU, XU(HU, EU, !1));
        sU && pU(sU)
      })).catch((UU => {
        console.error("Checking the texture pack's models failed:", UU)
      }))
    }

    function bU(UU) {
      let {
        folderName: pU,
        onTexturePackUpdated: aU,
        disabled: cU = !1,
        maxFileSizeMb: bU,
        packOwner: CU
      } = UU;
      const {
        t: rU
      } = (0, sU.J)(), [TU, fU] = (0, EU.useState)(!1), [WU, qU] = (0, EU.useState)(null), [lU, RU] = (0, EU.useState)([]), FU = (0, EU.useRef)(null);
      async function PU(UU) {
        fU(!0), RU([]), FU.current = null;
        try {
          const {
            texturePackJson: pU,
            warnings: EU
          } = await (0, hU.p)(UU);
          if ("customGame" === CU && (0, DU.m)(pU)) return void qU(rU(DU.c));
          if (void 0 !== bU) {
            const UU = JSON.stringify(pU).length / 1048576;
            if (UU > bU) return void qU(rU("customTexturePack:packTooBig", {
              size: UU.toFixed(1),
              max: bU
            }))
          }
          qU(null);
          const cU = EU.map((UU => {
            let {
              translationKey: pU,
              params: aU
            } = UU;
            return (0, nU.l)(rU, pU, aU)
          }));
          RU(cU), aU(pU), FU.current = pU, VU(pU, (UU => {
            FU.current === pU && RU([...cU, UU])
          }))
        } catch (pU) {
          if (pU instanceof AU.e) {
            const UU = "customTexturePack:invalidPack" !== pU.translationKey || (0, MU.f)() ? pU.translationKey : "customTexturePack:invalidPackZip";
            qU((0, nU.l)(rU, UU, pU.params))
          } else console.error("Couldn't read the texture pack", pU), qU(rU("customTexturePack:errorTitle"))
        } finally {
          fU(!1)
        }
      }
      const {
        getRootProps: IU,
        getInputProps: ZU,
        isDragActive: xU,
        open: zU
      } = (0, dU.e)({
        onDrop: PU,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: cU
      });
      return (0, KU.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, KU.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [rU("settingsMenu:customTextureWarning"), ".", (0, KU.jsx)("br", {}), rU("settingsMenu:viewDocumentation"), ":", " ", (0, KU.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), WU && (0, KU.jsxs)("div", {
          className: "CustomTextureError",
          children: [rU("general:error"), ": ", WU]
        }), lU.length > 0 && (0, KU.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, KU.jsx)("div", {
            children: rU("customTexturePack:loadedWithSkips")
          }), lU.map((UU => (0, KU.jsx)("div", {
            children: UU
          }, UU)))]
        }), (0, KU.jsxs)("div", {
          ...IU({
            className: XU()("CustomTextureFolderUpload", {
              ActiveDrag: xU,
              Disabled: cU
            })
          }),
          children: [(0, KU.jsx)("input", {
            ...ZU({
              webkitdirectory: "true"
            })
          }), TU && (0, KU.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, KU.jsx)(HU.c, {})
          }), !TU && !xU && pU && (0, KU.jsxs)(KU.Fragment, {
            children: [(0, KU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, KU.jsx)(vU.d, {
                name: "folder-image"
              })
            }), (0, KU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: pU
            })]
          }), !TU && (xU || !pU) && (0, KU.jsxs)(KU.Fragment, {
            children: [(0, KU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, KU.jsx)(vU.d, {
                name: "up-from-bracket"
              })
            }), (0, KU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: rU((0, MU.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !TU && (0, KU.jsx)(MU.e, {
            disabled: cU,
            openFolderPicker: zU,
            onFiles: UU => {
              PU(UU)
            }
          })]
        })]
      })
    }
  },
  8916: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      f: () => hU
    });
    var EU = aU(76),
      cU = aU(2018),
      XU = aU(1609),
      dU = aU(106),
      HU = aU(6898),
      sU = aU(1455);

    function hU() {
      return !(0, dU.isMobile)()
    }

    function DU(UU) {
      let {
        disabled: pU,
        openFolderPicker: aU,
        onFiles: dU
      } = UU;
      const {
        t: DU
      } = (0, XU.J)(), vU = (0, EU.useRef)(null);
      return (0, sU.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, sU.jsx)("input", {
          ref: vU,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(UU) {
            const pU = Array.from(UU.target.files);
            UU.target.value = "", dU(pU)
          }
        }), hU() && (0, sU.jsx)(cU.c, {
          disabled: pU,
          onClick: aU,
          children: DU("general:chooseFolder")
        }), (0, sU.jsx)(cU.c, {
          disabled: pU,
          onClick: () => {
            (0, HU.g)(vU.current)
          },
          children: DU("general:chooseZip")
        })]
      })
    }
  },
  8885: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => KU,
      g: () => VU
    });
    var EU = aU(6955),
      cU = aU(3255),
      XU = aU(76),
      dU = aU(1423),
      HU = aU.n(dU),
      sU = aU(1651),
      hU = aU(2027),
      DU = aU(6952),
      vU = aU(1897),
      AU = aU(8892),
      nU = aU(8919),
      MU = aU(1455);

    function KU() {
      var UU;
      const [, pU] = (0, XU.useReducer)((UU => UU + 1), 0);

      function aU(UU) {
        DU.d.setFromJson(UU, "player");
        const aU = DU.d.saveTexturePack(),
          EU = DU.d.toJson();
        aU.then((UU => {
          UU && (0, nU.d)(EU)
        })), pU()
      }
      async function dU(UU) {
        if (DU.d.getId() !== UU.metaData.id) {
          if (DU.d.getId() === cU.u.CUSTOM && DU.d.getFromFolderName()) {
            const UU = vU.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await UU.getResult()) return
          }
          aU(UU)
        }
      }
      const HU = EU.e,
        sU = [HU, ...Object.values(cU.u).filter((UU => UU !== HU))];
      return (0, MU.jsx)(MU.Fragment, {
        children: (0, MU.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, MU.jsx)("div", {
            className: "TexturePackList",
            children: sU.map((UU => (0, MU.jsx)(VU, {
              id: UU,
              isSelected: UU === DU.d.getId(),
              setSelected: dU
            }, UU)))
          }), DU.d.getId() === cU.u.CUSTOM && (0, MU.jsx)(AU.e, {
            folderName: null !== (UU = DU.d.getFromFolderName()) && void 0 !== UU ? UU : null,
            onTexturePackUpdated: function(UU) {
              aU(UU)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function VU(UU) {
      let {
        id: pU,
        isSelected: aU,
        setSelected: dU,
        disabled: DU = !1
      } = UU;
      const [vU, AU] = (0, XU.useState)(!0), [nU, KU] = (0, XU.useState)(""), [VU, bU] = (0, XU.useState)(""), [CU, rU] = (0, XU.useState)(""), TU = (0, XU.useRef)({});
      return (0, XU.useEffect)((() => {
        (0, EU.m)(pU).then((UU => {
          var pU;
          UU && (TU.current = UU, AU(!1), KU(TU.current.metaData.name), bU(TU.current.metaData.author), rU(null !== (pU = TU.current.metaData.previewImage) && void 0 !== pU ? pU : ""))
        })).catch((UU => {
          console.warn(`Failed to fetch texture pack ${pU}`, UU)
        }))
      }), [pU]), (0, MU.jsxs)(sU.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": DU || void 0,
        className: HU()("TexturePack", {
          Selected: aU,
          Custom: pU === cU.u.CUSTOM,
          Disabled: DU
        }),
        onClick: () => {
          vU || DU || dU(TU.current)
        },
        children: [(0, MU.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: CU ? `url(${CU})` : void 0
          }
        }), vU && (0, MU.jsx)("div", {
          className: "TexturePackName",
          children: (0, MU.jsx)(hU.c, {})
        }), !vU && nU && (0, MU.jsx)("div", {
          className: "TexturePackName",
          children: nU
        }), !vU && VU && (0, MU.jsx)("div", {
          className: "TexturePackAuthor",
          children: VU
        })]
      })
    }
  },
  8895: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      h: () => dU,
      l: () => XU
    });
    var EU = aU(8898);
    const cU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];

    function XU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const EU = {};
      for (const cU in aU) EU[cU] = `\0${cU}\0`;
      return UU(pU, EU).replace(/\0(\w+)\0/g, ((UU, pU) => aU[pU]))
    }

    function dU(UU) {
      return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
    }

    function HU(UU) {
      const pU = new Map(UU.map((UU => [sU(UU).join("."), UU])));
      if (0 === pU.size) return [];
      const aU = DU([...pU.values()]);
      return 0 === aU[0].length ? [] : aU
    }

    function sU(UU) {
      return cU.map((pU => pU(UU)))
    }
    const hU = cU.map((UU => new Set(EU.f.map(UU)).size));

    function DU(UU) {
      const pU = cU.map((pU => new Set(UU.map(pU)))),
        aU = pU.reduce(((UU, pU) => UU * pU.size), 1),
        EU = pU.every(((UU, pU) => 1 === UU.size || UU.size === hU[pU]));
      if (aU === UU.length && EU) return [cU.filter(((UU, aU) => 1 === pU[aU].size)).map((pU => pU(UU[0])))];
      let XU = null;
      for (let dU = 0; dU < cU.length; dU++) {
        if (1 === pU[dU].size) continue;
        const aU = vU(UU, cU[dU]).flatMap(DU);
        (null === XU || aU.length < XU.length) && (XU = aU)
      }
      return XU
    }

    function vU(UU, pU) {
      const aU = new Map;
      for (const cU of UU) {
        var EU;
        const UU = pU(cU);
        aU.set(UU, [...null !== (EU = aU.get(UU)) && void 0 !== EU ? EU : [], cU])
      }
      return [...aU.values()]
    }
  },
  43628: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => WU,
      f: () => fU
    });
    var EU = aU(4892),
      cU = aU(2010),
      XU = aU(76),
      dU = aU(43636),
      HU = aU(4818),
      sU = aU(1705),
      hU = aU(2760),
      DU = aU(2716),
      vU = aU(2018),
      AU = aU(1609),
      nU = aU(43639),
      MU = aU(1423),
      KU = aU.n(MU),
      VU = aU(1832),
      bU = aU(28),
      CU = aU(1932),
      rU = aU(1673),
      TU = aU(1455);
    const fU = "SleepingOverlay";

    function WU() {
      const {
        t: UU
      } = (0, AU.J)(), {
        hideAds: pU
      } = (0, bU.o)(["hideAds"]), [aU, MU] = (0, XU.useState)(!1), [WU, lU] = (0, XU.useState)(null), [RU, FU] = (0, XU.useState)(1), [PU, IU] = (0, XU.useState)(!1), [ZU, xU] = (0, XU.useState)(!1), zU = ZU || pU, BU = (0, XU.useRef)(0), uU = (0, XU.useRef)(!1), YU = (0, XU.useRef)(!1), NU = (0, XU.useRef)(), LU = (0, XU.useRef)(null);

      function GU() {
        for (const UU of hU.gameBridge.lookup("blocksStandingOn", null)) {
          if (nU.d.leafBeds.includes(UU)) return console.log(`Found leaf bed: ${UU}`), 1;
          if (nU.d.woolBeds.includes(UU)) return console.log(`Found woold bed: ${UU}`), 2;
          if (nU.d.strongBeds.includes(UU)) return console.log(`Found strong bed ${UU}`), 3
        }
        return 1
      }

      function SU() {
        const UU = ZU ? "Rested Speed" : null;
        hU.gameBridge.send("wakeUp", zU ? null !== WU && void 0 !== WU ? WU : UU : null), LU.current = null, MU(!1), lU(null), FU(1), IU(!1), xU(!1)
      }

      function iU() {
        return !PU && (SU(), !0)
      }
      return (0, cU.c)("PlayerPhysicsTypeUpdate", (UU => {
        UU !== LU.current && (LU.current = UU, UU === dU.r.SLEEPING ? (YU.current || (BU.current = hU.gameBridge.lookup("cameraZoom", null), YU.current = !0), uU.current = !0, hU.gameBridge.send("setCameraZoom", 3), MU(!0), FU(GU())) : (YU.current = !1, MU(!1), lU(null), FU(1)))
      })), (0, XU.useEffect)((() => () => {
        (0, sU.w)(fU)
      }), []), (0, XU.useEffect)((() => {
        aU ? (0, sU.A)(fU) : ((0, sU.w)(fU), uU.current && (hU.gameBridge.send("setCameraZoom", BU.current), uU.current = !1))
      }), [aU]), (0, rU.x)("overlay", NU, iU, aU), (0, TU.jsx)(EU.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: aU,
        timeout: 300,
        nodeRef: NU,
        unmountOnExit: !0,
        children: (0, TU.jsx)("div", {
          ref: NU,
          "data-click-sound": "off",
          onClick: UU => {
            iU() && UU.stopPropagation()
          },
          children: (0, TU.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [pU && (0, TU.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: UU("classicGame:chooseARestedPerk")
            }), (0, TU.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: HU.f.map((aU => (0, TU.jsxs)(qU, {
                restedEffect: aU,
                ld: WU,
                setChosenRestedEffect: lU,
                canClear: pU,
                children: [(0, TU.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, TU.jsx)(DU.c, {
                    text: [{
                      icon: aU
                    }]
                  }), HU.e[aU].shortName]
                }), (0, TU.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: UU(HU.e[aU].description, {
                    time: HU.e[aU].effectLevelDurations[RU] / 6e4
                  })
                })]
              }, aU)))
            }), (0, TU.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, TU.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, TU.jsxs)(vU.c, {
                className: "SleepingOverlayWakeUpButton",
                onClick: UU => {
                  zU ? SU() : (IU(!0), (0, VU.gb)((() => {
                    IU(!1), xU(!0)
                  }), !0)), UU.stopPropagation()
                },
                loading: PU,
                children: [!zU && (0, TU.jsxs)(TU.Fragment, {
                  children: [(0, TU.jsx)(CU.d, {
                    name: "film"
                  }), " ", UU("classicGame:watchAdToGetRestedPerk")]
                }), zU && UU("classicGame:wakeUp")]
              }), (0, TU.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, TU.jsx)("div", {
                  className: KU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === RU
                  }),
                  children: (0, TU.jsx)(DU.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, TU.jsx)("div", {
                  className: KU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === RU
                  }),
                  children: (0, TU.jsx)(DU.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, TU.jsx)("div", {
                  className: KU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === RU
                  }),
                  children: (0, TU.jsx)(DU.c, {
                    text: [{
                      icon: "Red Strongbed"
                    }]
                  })
                })]
              })]
            })]
          })
        })
      })
    }
    const qU = (0, XU.memo)((function(UU) {
      let {
        children: pU,
        restedEffect: aU,
        ld: EU,
        setChosenRestedEffect: cU,
        canClear: XU
      } = UU;
      return aU === EU ? (0, TU.jsx)(vU.j, {
        onClick: UU => {
          XU && cU(null), UU.stopPropagation()
        },
        children: pU
      }) : (0, TU.jsx)(vU.e, {
        onClick: UU => {
          cU(aU), UU.stopPropagation()
        },
        children: pU
      })
    }))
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
  40136: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => DU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1932),
      dU = aU(3057),
      HU = aU(2018),
      sU = aU(40119),
      hU = aU(1455);

    function DU(UU) {
      let {
        items: pU,
        link: aU,
        onClick: EU,
        selectedItemId: DU,
        padStartsOnTab: vU = !0,
        ariaLabel: AU,
        tall: nU = !1
      } = UU;
      return (0, hU.jsxs)("div", {
        className: cU()("MenuSideBarBody", {
          MenuSideBarBodyTall: nU
        }),
        "data-pad-tabs": "2",
        children: [(0, hU.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": AU,
          children: pU.map((UU => (0, hU.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": UU.id,
            "data-pad-selected": DU === UU.id ? "true" : void 0,
            "data-pad-default-focus": vU && DU === UU.id || void 0,
            "aria-pressed": DU === UU.id,
            className: cU()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: DU === UU.id
            }),
            onMouseDown: HU.$,
            onClick: () => {
              EU(UU.id)
            },
            children: [void 0 !== UU.icon && (0, hU.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, hU.jsx)(sU.d, {
                icon: UU.icon
              })
            }), (0, hU.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: UU.title
            }), UU.redDot && (0, hU.jsx)(dU.c, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, UU.id)))
        }), aU && (0, hU.jsxs)("div", {
          ...(0, HU.bb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: aU.onClick,
          children: [(0, hU.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, hU.jsx)(XU.d, {
              name: aU.faIcon
            })
          }), (0, hU.jsx)("div", {
            children: aU.title
          }), (0, hU.jsx)(XU.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  8772: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1455);

    function HU(UU) {
      let {
        columns: pU,
        rows: aU,
        getRowKey: cU,
        renderRow: HU,
        className: sU,
        style: hU
      } = UU;
      return (0, dU.jsxs)("table", {
        className: XU()("Table", sU),
        style: hU,
        children: [(0, dU.jsx)("thead", {
          children: (0, dU.jsx)("tr", {
            children: pU.map((UU => (0, dU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, dU.jsx)("tbody", {
          children: aU.map(((UU, pU) => (0, dU.jsx)(EU.Fragment, {
            children: HU(UU, pU)
          }, cU(UU))))
        })]
      })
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
  43424: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU
    });
    var EU = aU(76),
      cU = aU(13798),
      XU = aU(2820);

    function dU(UU) {
      (0, XU.b)("shotDamageToShow", UU);
      const pU = (0, EU.useRef)(UU);
      (0, EU.useLayoutEffect)((() => {
        pU.current = UU
      })), (0, EU.useEffect)((() => (0, cU.j)((() => {
        pU.current()
      }))), [])
    }
  },
  40415: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU
    });
    var EU = aU(144),
      cU = aU(2820),
      XU = aU(5093),
      dU = aU(3452);

    function HU() {
      const {
        requestedGameNameWithVariation: UU,
        gameNameWithVariation: pU,
        lobbyName: aU
      } = (0, cU.l)("connectedGame"), HU = (0, dU.d)(UU, aU, !1), sU = (0, XU.h)("customVariationTitle") || (0, EU.p)(pU || UU || "");
      return null !== HU && sU ? `${HU} ${sU}` : HU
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
  40535: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU
    });
    var EU = aU(76),
      cU = aU(28),
      XU = aU(2010);

    function dU(UU) {
      const [pU, aU] = (0, EU.useState)((() => cU.e.get("clientEscMenuOptions")[UU]));
      return (0, XU.c)("appManagerUpdated|clientEscMenuOptions", (pU => {
        aU(pU[UU])
      })), pU
    }
  },
  11168: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    var EU = aU(76),
      cU = aU(43);

    function XU(UU, pU) {
      var aU;
      const [XU, dU] = (0, EU.useState)(null !== (aU = cU.g.getItem(UU)) && void 0 !== aU ? aU : pU);
      return [XU, pU => {
        cU.g.setItem(UU, pU), dU(pU)
      }]
    }
  },
  40418: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU
    });
    var EU = aU(76),
      cU = aU(979);
    const XU = 2e3,
      dU = 1e3;

    function HU(UU) {
      let {
        idleOnly: pU = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [aU, HU] = (0, EU.useState)(UU);
      return UU && !aU && HU(!0), (0, EU.useEffect)((() => {
        if (aU) return;
        if (pU) return (0, cU.e)() ? (0, cU.i)((() => {
          HU(!0)
        })) : void 0;
        let UU = !0;
        const EU = () => {
            UU && (UU = !1, HU(!0))
          },
          sU = "function" === typeof window.requestIdleCallback,
          hU = sU ? window.requestIdleCallback(EU, {
            timeout: XU
          }) : void 0,
          DU = setTimeout(EU, sU ? XU : dU);
        return () => {
          UU = !1, clearTimeout(DU), void 0 !== hU && window.cancelIdleCallback(hU)
        }
      }), [aU, pU]), aU
    }
  },
  40545: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(76);

    function cU(UU, pU) {
      (0, EU.useLayoutEffect)((() => {
        if (!pU) return;
        const aU = document.documentElement.classList;
        return aU.add(UU), () => {
          aU.remove(UU)
        }
      }), [UU, pU])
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
  40127: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(76);

    function cU(UU) {
      let {
        attached: pU = !0,
        onWheel: aU
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const cU = (0, EU.useRef)(aU);
      cU.current = aU, (0, EU.useEffect)((() => {
        if (!pU) return;
        const aU = UU.current;

        function EU(UU) {
          var pU;
          null === (pU = cU.current) || void 0 === pU || pU.call(cU), Math.abs(UU.deltaY) <= Math.abs(UU.deltaX) || aU.scrollWidth <= aU.clientWidth || (UU.preventDefault(), aU.scrollLeft += UU.deltaY)
        }
        return aU.addEventListener("wheel", EU, {
          passive: !1
        }), () => {
          aU.removeEventListener("wheel", EU)
        }
      }), [UU, pU])
    }
  },
  43469: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => vU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(2370),
      HU = aU(2018),
      sU = aU(2027),
      hU = aU(1932),
      DU = aU(1455);

    function vU(UU) {
      let {
        label: pU,
        icon: aU,
        placeholder: cU,
        onSubmit: vU
      } = UU;
      const AU = (0, EU.useRef)(null),
        [nU, MU] = (0, EU.useState)(""),
        [KU, VU] = (0, EU.useState)("Enter"),
        [bU, CU] = (0, EU.useState)(null);
      (0, EU.useEffect)((() => {
        if ("Success" !== KU && "Error" !== KU) return;
        const UU = setTimeout((() => {
          "Success" === KU && AU.current && (AU.current.value = "", MU("")), VU("Enter")
        }), "Success" === KU ? 1e3 : 4e3);
        return () => {
          clearTimeout(UU)
        }
      }), [KU]);
      const rU = () => {
        const UU = nU.trim();
        "" !== UU && "Enter" === KU && (VU("Loading"), vU(UU).then((UU => {
          AU.current && ("error" in UU ? null === UU.error ? VU("Enter") : (CU(UU.error), VU("Error")) : VU("Success"))
        })))
      };
      return (0, DU.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: UU => {
          UU.target === AU.current && "Escape" !== UU.key && UU.stopPropagation()
        },
        children: [(0, DU.jsxs)("div", {
          className: XU()("AddFriendBodyOverlay", `AddFriendBodyOverlay${KU}`),
          children: ["Loading" === KU && (0, DU.jsx)(sU.c, {}), "Success" === KU && (0, DU.jsx)(hU.d, {
            name: "check"
          }), "Error" === KU && bU]
        }), (0, DU.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, DU.jsx)(dU.e, {
            className: "PlayerSearchInput",
            domRef: AU,
            maxLength: 32,
            placeholderText: cU,
            ariaLabel: cU,
            stopPropagation: !1,
            onValueChange: UU => {
              MU(UU)
            },
            onEnter: rU
          }), (0, DU.jsxs)(HU.c, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== KU || "" === nU.trim(),
            onClick: rU,
            children: [(0, DU.jsx)(hU.d, {
              name: aU
            }), " ", pU]
          })]
        })]
      })
    }
  },
  43450: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => vU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1609),
      HU = aU(1932),
      sU = aU(1455);
    const hU = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      DU = ["unlisted", "public", "whitelist", "private"];

    function vU(UU) {
      let {
        visibility: pU,
        onPick: aU
      } = UU;
      const {
        t: cU
      } = (0, dU.J)(), vU = (0, EU.useRef)([]), AU = (UU, pU) => {
        const aU = "ArrowRight" === UU.key || "ArrowDown" === UU.key ? 1 : "ArrowLeft" === UU.key || "ArrowUp" === UU.key ? -1 : 0;
        var EU;
        0 !== aU && (UU.preventDefault(), null === (EU = vU.current[(pU + aU + DU.length) % DU.length]) || void 0 === EU || EU.focus())
      };
      return (0, sU.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": cU("worldSocial:whoCanJoin"),
        children: DU.map(((UU, EU) => {
          const dU = UU === pU;
          return (0, sU.jsxs)("button", {
            ref: UU => {
              vU.current[EU] = UU
            },
            type: "button",
            className: XU()("WorldSocialTile", {
              WorldSocialTileSelected: dU
            }),
            "aria-pressed": dU,
            tabIndex: dU ? 0 : -1,
            onKeyDown: UU => {
              AU(UU, EU)
            },
            onClick: () => {
              aU(UU)
            },
            children: [(0, sU.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, sU.jsx)(HU.d, {
                name: hU[UU]
              })
            }), (0, sU.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, sU.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: cU(`worldSocial:${UU}`)
              }), (0, sU.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: cU(`worldSocial:${UU}Description`)
              })]
            })]
          }, UU)
        }))
      })
    }
  },
  43465: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU
    });
    var EU = aU(1609),
      cU = aU(4038),
      XU = aU(7609),
      dU = aU(1455);

    function HU(UU) {
      let {
        rA: pU,
        children: aU,
        ...HU
      } = UU;
      const {
        t: sU
      } = (0, EU.J)();
      return (0, dU.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          pU.onChange(!pU.on)
        },
        children: (0, dU.jsx)(cU.h, {
          ...HU,
          opensProfileCard: !1,
          children: (0, dU.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: UU => {
              UU.stopPropagation()
            },
            children: [aU, (0, dU.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, dU.jsx)(XU.b, {
                checked: pU.on,
                disabled: !1,
                ariaLabel: sU("worldSocial:letJoin", {
                  playerName: HU.playerSocialPreview.name
                }),
                onChange: UU => {
                  pU.onChange(UU.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  43443: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => vU
    });
    var EU = aU(1609),
      cU = aU(5138),
      XU = aU(7523),
      dU = aU(40185),
      HU = aU(40192),
      sU = aU(2018),
      hU = aU(1932),
      DU = aU(1455);

    function vU(UU) {
      let {
        worldCode: pU,
        message: aU,
        discordInvite: vU,
        pending: AU
      } = UU;
      const {
        t: nU
      } = (0, EU.J)(), MU = (0, cU.d)(), KU = (0, dU.h)(MU && null === aU);
      return null !== aU ? (0, DU.jsxs)("div", {
        className: "InviteLinkRow WorldLinkRowMessage",
        children: [(0, DU.jsx)(hU.d, {
          name: "lock"
        }), (0, DU.jsx)("span", {
          children: aU
        })]
      }) : (0, DU.jsx)(HU.b, {
        kind: MU ? "link" : "code",
        text: MU ? KU : pU,
        label: nU(MU ? "worldSocial:worldLink" : "worldSocial:worldCode"),
        clickId: "world_social.copy_link",
        pending: AU,
        extraButton: vU && (0, DU.jsxs)(sU.c, {
          className: "InviteLinkRowCopy",
          disabled: AU,
          onClick: XU.openDiscordInvite,
          children: [(0, DU.jsx)(hU.d, {
            name: "user-plus"
          }), " ", nU("general:invite")]
        })
      })
    }
  },
  43456: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => nU,
      g: () => AU,
      j: () => vU
    });
    var EU = aU(428),
      cU = aU(1609),
      XU = aU(2243),
      dU = aU(4038),
      HU = aU(3450),
      sU = aU(2018),
      hU = aU(43465),
      DU = aU(1455);

    function vU(UU, pU) {
      var aU;
      return {
        isError: !1,
        name: UU,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== pU && void 0 !== pU ? pU : {},
        nameColour: null !== (aU = null === pU || void 0 === pU ? void 0 : pU.nameColour) && void 0 !== aU ? aU : EU.b,
        location: {
          status: "offline"
        }
      }
    }

    function AU(UU) {
      let {
        player: pU,
        isFriend: aU = !1,
        status: EU,
        showLocation: sU = void 0 === EU,
        rA: vU,
        onSendFriendRequest: AU,
        actions: nU,
        zIndex: MU
      } = UU;
      const {
        t: KU
      } = (0, cU.J)();
      let VU = EU;
      null !== vU && void 0 !== vU && vU.on && (VU = (0, DU.jsxs)(DU.Fragment, {
        children: [null !== EU && void 0 !== EU ? EU : (0, DU.jsx)(HU.d, {
          socialPreview: pU
        }), (0, DU.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", KU("worldSocial:canJoin")]
        })]
      }));
      const bU = {
        playerSocialPreview: pU,
        isFriend: aU,
        hideFriendBadge: !0,
        onFriendRemoved: aU ? UU => {
          XU.e.removeFriendFromState(UU)
        } : void 0,
        status: VU,
        showLocation: sU,
        onSendFriendRequest: AU,
        zIndex: MU
      };
      return vU ? (0, DU.jsx)(hU.b, {
        ...bU,
        rA: vU,
        children: nU
      }) : (0, DU.jsx)(dU.h, {
        ...bU,
        opensProfileCard: !1,
        children: nU || void 0
      })
    }

    function nU(UU) {
      let {
        row: pU,
        rA: aU,
        canInvite: EU,
        pending: XU,
        invited: dU,
        onInvite: HU,
        zIndex: hU
      } = UU;
      const {
        t: vU
      } = (0, cU.J)(), nU = "online" === pU.place ? sU.c : sU.e;
      return (0, DU.jsx)(AU, {
        player: pU.friend,
        isFriend: !0,
        status: "here" === pU.place ? vU("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        rA: aU,
        zIndex: hU,
        actions: EU && (0, DU.jsx)(nU, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: XU || dU,
          onClick: HU,
          ariaLabel: `${vU("worldSocial:invite")} ${pU.friend.name}`,
          children: vU(dU ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  43433: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      h: () => sU,
      i: () => VU
    });
    var EU = aU(76),
      cU = aU(3308),
      XU = aU(2791),
      dU = aU(1484),
      HU = aU(2265);

    function sU(UU) {
      const pU = {
        lobbyName: UU,
        answer: null,
        response: cU.d.getSocialSettings(UU)
      };
      return pU.response.then((UU => {
        pU.answer = UU
      })), pU
    }
    const hU = new Map;

    function DU(UU) {
      hU.set(UU.lobbyName, UU)
    }

    function vU(UU) {
      var pU;
      const aU = null !== (pU = hU.get(UU)) && void 0 !== pU ? pU : null;
      return null !== aU && void 0 !== aU && aU.answer && "error" in aU.answer ? null : aU
    }
    const AU = new Map;

    function nU() {
      var UU, pU;
      return null !== (UU = null === (pU = dU.userContextManager.peekCurrentUserContextOwner()) || void 0 === pU ? void 0 : pU.whamm) && void 0 !== UU ? UU : null
    }

    function MU(UU) {
      var pU;
      if (!UU) return null;
      const aU = "owner" === UU.you.role || "coOwner" === UU.you.role;
      return {
        visibility: UU.visibility,
        canManage: aU,
        whitelist: aU ? [...null !== (pU = UU.whitelist) && void 0 !== pU ? pU : []] : []
      }
    }

    function KU(UU, pU) {
      if (null !== pU && void 0 !== pU && pU.answer && "settings" in pU.answer) return {
        settings: pU.answer.settings,
        cached: !1
      };
      const aU = MU(XU.e.get("lobbyManage"));
      if (aU) return {
        settings: aU,
        cached: !1
      };
      const EU = AU.get(UU),
        cU = nU(),
        dU = EU && null !== cU && EU.account === cU && !EU.settings.canManage ? EU.settings : null;
      return {
        settings: dU,
        cached: null !== dU
      }
    }

    function VU(UU) {
      const [pU] = (0, EU.useState)((() => vU(UU))), [aU] = (0, EU.useState)((() => KU(UU, pU))), [XU, dU] = (0, EU.useState)(aU.settings), [sU, DU] = (0, EU.useState)(null === aU.settings || aU.cached), [MU, VU] = (0, EU.useState)(!0), bU = (0, EU.useRef)(XU);
      bU.current = XU;
      const CU = (0, EU.useRef)(aU.cached),
        rU = (0, EU.useRef)(0),
        TU = (0, EU.useRef)(0),
        fU = (0, EU.useRef)(!1),
        WU = (0, EU.useRef)(!0),
        qU = (0, EU.useCallback)(((pU, aU) => {
          CU.current = !1, null !== aU && aU === nU() && AU.set(UU, {
            account: aU,
            settings: pU
          })
        }), [UU]),
        lU = (0, EU.useCallback)((async pU => {
          const aU = ++rU.current,
            EU = nU(),
            XU = await (null !== pU && void 0 !== pU ? pU : cU.d.getSocialSettings(UU));
          WU.current && aU === rU.current && (VU(!1), DU(!1), "error" in XU ? CU.current && (CU.current = !1, AU.delete(UU), bU.current = null, dU(null)) : (qU(XU.settings, EU), dU(XU.settings)))
        }), [UU, qU]),
        RU = (0, EU.useCallback)((() => {
          VU(!0), lU()
        }), [lU]),
        FU = (0, EU.useCallback)((() => {
          TU.current > 0 ? fU.current = !0 : lU()
        }), [lU]);
      (0, EU.useEffect)((() => (WU.current = !0, hU.delete(UU), VU(!0), lU(null === pU || void 0 === pU ? void 0 : pU.response), () => {
        WU.current = !1
      })), [lU, UU, pU]);
      const PU = UU => {
        rU.current++, CU.current = !1, VU(!1), DU(!1), bU.current = UU, dU(UU)
      };
      return {
        settings: XU,
        unconfirmed: sU,
        loading: MU,
        retry: RU,
        refresh: FU,
        change: async function(pU, aU) {
          let {
            quiet: EU = !1,
            onAnswer: XU
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const dU = bU.current;
          if (null === dU) return !1;
          const sU = nU();
          PU(aU(dU)), TU.current > 0 && (fU.current = !0), TU.current++;
          const hU = await cU.d.setSocialSettings(UU, pU);
          TU.current--;
          const DU = !("error" in hU);
          if (!WU.current) return DU;
          if (null === XU || void 0 === XU || XU(hU), EU);
          else if ("error" in hU) HU.k.showMessage({
            translationKey: hU.error
          });
          else
            for (const UU of hU.notFound) HU.k.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: UU
              }
            });
          if (TU.current > 0) return DU;
          const vU = fU.current;
          return fU.current = !1, !vU && "settings" in hU ? (qU(hU.settings, sU), PU(hU.settings)) : (vU || PU(dU), lU()), DU
        }
      }
    }
  },
  43435: (UU, pU, aU) => {
    function EU(UU, pU) {
      const aU = pU.toLowerCase();
      for (const EU of UU)
        if (EU.toLowerCase() === aU) return !0;
      return !1
    }

    function cU(UU, pU, aU) {
      const cU = [],
        XU = [],
        dU = [];
      for (const HU of UU) !HU.isError && HU.name && ("inGame" === HU.location.status && HU.location.inLobbyName === pU || EU(aU, HU.name) ? XU.push({
        friend: HU,
        place: "here"
      }) : "offline" === HU.location.status ? dU.push({
        friend: HU,
        place: "offline"
      }) : cU.push({
        friend: HU,
        place: "online"
      }));
      return [...cU, ...XU, ...dU]
    }

    function XU(UU, pU, aU) {
      const cU = [],
        XU = UU.flatMap((UU => "here" === UU.place ? [UU.friend.name] : []));
      for (const dU of [...XU, ...pU]) EU(cU, dU) || EU(aU, dU) || cU.push(dU);
      return cU
    }

    function dU(UU, pU) {
      return null === UU || void 0 === UU || !UU.canManage || EU(UU.whitelist, pU) ? "none" : "whitelist" === UU.visibility ? "required" : "quiet"
    }

    function HU(UU) {
      if (null === UU) return !0;
      const {
        visibility: pU
      } = UU;
      return "public" === pU || "unlisted" === pU || "whitelist" === pU && UU.canManage
    }

    function sU(UU, pU, aU) {
      if (aU) {
        const aU = pU.filter((pU => !EU(UU.whitelist, pU)));
        return {
          ...UU,
          whitelist: [...UU.whitelist, ...aU]
        }
      }
      return {
        ...UU,
        whitelist: UU.whitelist.filter((UU => !EU(pU, UU)))
      }
    }

    function hU(UU, pU) {
      const aU = [];
      for (let EU = 0; EU < UU.length; EU += pU) aU.push(UU.slice(EU, EU + pU));
      return aU
    }
    aU.d(pU, {
      d: () => HU,
      f: () => XU,
      j: () => cU,
      l: () => EU,
      o: () => hU,
      p: () => dU,
      t: () => sU
    })
  },
  40385: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => DU,
      e: () => vU
    });
    var EU = aU(13863),
      cU = aU(31),
      XU = aU(2010),
      dU = aU(40364),
      HU = aU(40378);
    const sU = "bedwarsShopKey";
    let hU = null;

    function DU(UU, pU) {
      const aU = (0, HU.K)(UU, (UU => (0, dU.c)(pU, UU, (0, EU.e)(UU, null))));
      JSON.stringify(aU) !== JSON.stringify(hU) && (hU = aU, cU.n.Ov(sU, aU, !0))
    }

    function vU() {
      return (0, XU.e)(sU, hU)
    }
  },
  40378: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => DU,
      D: () => IU,
      H: () => bU,
      K: () => zU,
      M: () => lU,
      P: () => qU,
      R: () => fU,
      U: () => rU,
      c: () => VU,
      g: () => sU,
      h: () => AU,
      k: () => RU,
      n: () => nU,
      p: () => WU,
      t: () => vU,
      x: () => hU
    });
    var EU = aU(40382),
      cU = aU(40364),
      XU = aU(1473);
    const dU = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      HU = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function sU(UU, pU) {
      return (0, XU.v)(UU, pU) ? "upright" : (0, XU.k)(UU, pU) ? "phone" : "wide"
    }

    function hU(UU) {
      return null === UU || "recycle" === UU
    }

    function DU(UU) {
      return "done" === UU || "lost" === UU
    }

    function vU(UU) {
      return Object.keys(UU).some((pU => !!UU[pU].bedwars))
    }

    function AU(UU) {
      const pU = [],
        aU = [];
      for (const EU of (0, cU.j)(UU)) {
        const cU = UU[EU].bedwars;
        cU ? pU.push({
          categoryKey: EU,
          tab: cU.tab
        }) : aU.push({
          categoryKey: EU,
          tab: null
        })
      }
      return [...pU, ...aU]
    }

    function nU(UU) {
      return AU(UU).map((UU => {
        let {
          categoryKey: pU
        } = UU;
        return pU
      }))
    }

    function MU(UU, pU) {
      var aU, EU;
      return null !== (aU = null === (EU = AU(UU).find((UU => {
        let {
          tab: aU
        } = UU;
        return pU(aU)
      }))) || void 0 === EU ? void 0 : EU.categoryKey) && void 0 !== aU ? aU : null
    }

    function KU(UU) {
      for (const aU in UU) {
        var pU;
        const EU = null === (pU = UU[aU].bedwars) || void 0 === pU ? void 0 : pU.grid;
        if (EU) return EU
      }
      return null
    }

    function VU(UU, pU) {
      const aU = KU(UU);
      return aU ? "upright" === pU ? {
        ...HU,
        columns: aU.uprightColumns,
        fullTiles: !0
      } : "phone" === pU ? {
        columns: aU.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...dU,
        columns: aU.columns
      } : "upright" === pU ? HU : dU
    }

    function bU(UU, pU) {
      return KU(UU) ? pU.maxRows : Math.min(pU.maxRows, FU(UU, pU))
    }

    function CU(UU, pU, aU) {
      const EU = new Map;
      for (const {
          categoryKey: cU,
          tab: XU
        }
        of AU(UU)) {
        if (hU(XU)) continue;
        const dU = UU[cU].items,
          HU = Math.max(1, TU(dU, pU.columns, fU(UU, cU, aU))),
          sU = WU(dU) ? HU : 0;
        EU.set(`${HU}:${sU}`, {
          rows: HU,
          chipRows: sU
        })
      }
      return [...EU.values()]
    }

    function rU(UU, pU, aU) {
      return `max(${[{rows:bU(UU,pU),chipRows:0},...CU(UU,pU,aU)].map((UU=>{let{rows:pU,chipRows:aU}=UU;return`
      $ {
        pU
      }*
      var (--bwTileH) + $ {
        aU
      }*
      var (--bwChipH) + $ {
        pU - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function TU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const EU = null !== aU && void 0 !== aU ? aU : Math.ceil(lU(UU).length / pU);
      return RU(UU).length > 0 ? EU + 1 : EU
    }

    function fU(UU, pU, aU) {
      var EU;
      const cU = KU(UU);
      return "upright" === aU && cU && null !== (EU = UU[pU].bedwars) && void 0 !== EU && EU.transposeUpright ? cU.columns : null
    }

    function WU(UU) {
      return Object.values(UU).some((UU => {
        var pU;
        return void 0 !== (null === (pU = UU.bedwars) || void 0 === pU ? void 0 : pU.chipIn)
      }))
    }

    function qU(UU, pU) {
      const aU = UU.bedwars;
      return null !== aU && void 0 !== aU && aU.lost ? "lost" : !1 === UU.canBuy || null !== aU && void 0 !== aU && aU.tiers && aU.tiers.owned >= aU.tiers.total ? "done" : pU ? "buy" : "short"
    }

    function lU(UU) {
      return (0, cU.j)(UU).filter((pU => {
        var aU;
        return !(null !== (aU = UU[pU].bedwars) && void 0 !== aU && aU.board)
      }))
    }

    function RU(UU) {
      const pU = [];
      for (const cU of EU.g)
        for (const EU in UU) {
          var aU;
          (null === (aU = UU[EU].bedwars) || void 0 === aU ? void 0 : aU.board) === cU && pU.push({
            stat: cU,
            itemKey: EU
          })
        }
      return pU
    }

    function FU(UU, pU) {
      let {
        columns: aU
      } = pU, EU = 1;
      for (const {
          categoryKey: cU,
          tab: XU
        }
        of AU(UU)) hU(XU) || (EU = Math.max(EU, TU(UU[cU].items, aU)));
      return EU
    }
    const PU = ["quickBuy", "luckyBlocks"];

    function IU(UU) {
      return null !== UU && PU.includes(UU)
    }

    function ZU(UU) {
      var pU;
      return null !== (pU = MU(UU, IU)) && void 0 !== pU ? pU : MU(UU, (UU => "upgrades" === UU))
    }

    function xU(UU, pU) {
      const aU = MU(UU, IU);
      return null !== aU && Object.values(UU[aU].items).some(pU)
    }

    function zU(UU, pU) {
      return vU(UU) ? {
        opens: ZU(UU),
        goldDot: xU(UU, pU)
      } : null
    }
  },
  40270: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => fU
    });
    aU(40279);
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(40265);

    function HU(UU, pU) {
      return Math.max(1, Math.round(UU * pU))
    }

    function sU(UU, pU) {
      const aU = pU * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        EU = hU(UU, pU),
        cU = vU(UU.lineThickness * aU, EU),
        XU = HU(UU.lineLength, aU),
        dU = Math.round(UU.gap * aU),
        sU = UU.outline > 0 ? HU(UU.outline, aU) : 0,
        MU = [];
      if (UU.lines && (MU.push({
          x: cU + dU,
          y: 0,
          w: XU,
          h: cU,
          arm: "right"
        }), MU.push({
          x: -dU - XU,
          y: 0,
          w: XU,
          h: cU,
          arm: "left"
        }), MU.push({
          x: 0,
          y: cU + dU,
          w: cU,
          h: XU,
          arm: "down"
        }), UU.tStyle || MU.push({
          x: 0,
          y: -dU - XU,
          w: cU,
          h: XU,
          arm: "up"
        }), 0 === dU && MU.push({
          x: 0,
          y: 0,
          w: cU,
          h: cU
        })), UU.dot) {
        const pU = vU(UU.dotSize * aU, EU),
          XU = UU.lines && 0 === dU && UU.dotSize > UU.lineThickness ? Math.max(pU, cU + 2) : pU,
          HU = (cU - XU) / 2;
        MU.push({
          x: HU,
          y: HU,
          w: XU,
          h: XU
        })
      }
      const KU = MU.map((UU => ({
        ...UU,
        x: UU.x - sU,
        y: UU.y - sU,
        w: UU.w + 2 * sU,
        h: UU.h + 2 * sU
      })));
      let VU = null,
        bU = null;
      if (UU.circle) {
        const pU = HU(UU.circleThickness, aU),
          XU = AU(DU(UU, aU), EU),
          dU = (cU - XU) / 2;
        VU = nU(dU, XU, pU), sU > 0 && (bU = nU(dU - sU, XU + 2 * sU, pU + 2 * sU))
      }
      return {
        cell: cU,
        fills: MU,
        outlines: sU > 0 ? KU : [],
        ring: VU,
        ringOutline: bU
      }
    }

    function hU(UU, pU) {
      return UU.lines ? HU(UU.lineThickness, pU) % 2 : UU.dot ? HU(UU.dotSize, pU) % 2 : DU(UU, pU) % 2
    }

    function DU(UU, pU) {
      return Math.round(UU.circleRadius * pU * 2 + HU(UU.circleThickness, pU))
    }

    function vU(UU, pU) {
      return Math.max(2 - pU, 2 * Math.round((UU - pU) / 2) + pU)
    }

    function AU(UU, pU) {
      return UU + (UU % 2 === pU ? 0 : 1)
    }

    function nU(UU, pU, aU) {
      const EU = 2 * aU >= pU - 1;
      return {
        x: UU,
        y: UU,
        size: pU,
        border: Math.min(aU, Math.floor(pU / 2)),
        filled: EU
      }
    }

    function MU(UU, pU, aU) {
      const EU = Math.round((UU.left + UU.width / 2) * aU - pU / 2),
        cU = Math.round((UU.top + UU.height / 2) * aU - pU / 2);
      return {
        x: EU / aU - UU.left,
        y: cU / aU - UU.top
      }
    }
    var KU = aU(4855),
      VU = aU(1455);
    const bU = 1.4,
      CU = .999,
      rU = .001;

    function TU(UU) {
      return String(UU ? CU : rU)
    }

    function fU(UU) {
      return "classic" === UU.settings.style ? (0, VU.jsx)(lU, {
        ...UU
      }) : (0, VU.jsx)(uU, {
        ...UU
      })
    }
    const WU = .125;

    function qU(UU, pU) {
      const aU = {};
      if (UU.color !== dU.g.color && (aU.color = (0, dU.m)(UU.color)), UU.opacity !== dU.g.opacity && (aU.opacity = UU.opacity / 100), UU.outline !== dU.g.outline || UU.outlineColor !== dU.g.outlineColor) {
        const pU = UU.outline,
          EU = (0, dU.m)(UU.outlineColor);
        aU.textShadow = pU > 0 ? `-${pU}px 0 ${EU}, 0 ${pU}px ${EU}, ${pU}px 0 ${EU}, 0 -${pU}px ${EU}` : "none"
      }
      if (UU.size !== dU.g.size) {
        const EU = UU.size / 100;
        aU.fontSize = pU ? `calc(max(1.3rem, 18px) * ${EU})` : `calc(1.3rem * ${EU})`, aU.marginTop = `-${WU}em`, aU.transformOrigin = `50% calc(50% + ${WU}em)`
      }
      return aU
    }

    function lU(UU) {
      let {
        settings: pU,
        touch: aU,
        inPreview: EU,
        inEditor: dU,
        pressed: HU = !1,
        pressRef: sU
      } = UU;
      const hU = (0, XU.useRef)(null),
        DU = (0, XU.useRef)(null),
        vU = void 0 !== sU && pU.growOnClick;
      (0, XU.useLayoutEffect)((() => {
        if (sU && vU) return sU.current = UU => {
          hU.current && DU.current && (hU.current.style.opacity = TU(!UU), DU.current.style.opacity = TU(UU))
        }, () => {
          sU.current = null
        }
      }), [sU, vU]);
      const AU = UU => (0, VU.jsx)("div", {
        className: cU()("Crosshair", {
          Touch: aU,
          CrosshairInPreview: EU,
          CrosshairInEditor: dU || EU
        }),
        style: {
          transform: UU ? `scale(${bU})` : "scale(1)",
          ...qU(pU, aU)
        },
        children: "+"
      });
      return vU ? (0, VU.jsxs)(VU.Fragment, {
        children: [(0, VU.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: hU,
          style: {
            opacity: TU(!HU)
          },
          children: AU(!1)
        }), (0, VU.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: DU,
          style: {
            opacity: TU(HU)
          },
          children: AU(!0)
        })]
      }) : AU(HU && pU.growOnClick)
    }

    function RU(UU, pU) {
      return UU / pU + "px"
    }

    function FU(UU, pU, aU, EU) {
      return {
        ...ZU(UU, pU, aU),
        width: RU(UU.w, aU),
        height: RU(UU.h, aU),
        background: EU
      }
    }

    function PU(UU, pU, aU) {
      return {
        left: RU(UU.x, pU),
        top: RU(UU.y, pU),
        width: RU(UU.size, pU),
        height: RU(UU.size, pU),
        borderWidth: RU(UU.border, pU),
        borderColor: aU,
        background: UU.filled ? aU : void 0
      }
    }
    const IU = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function ZU(UU, pU, aU) {
      const [EU, cU] = UU.arm ? IU[UU.arm] : [0, 0], XU = Math.round(pU * aU);
      return {
        left: RU(UU.x + EU * XU, aU),
        top: RU(UU.y + cU * XU, aU)
      }
    }

    function xU(UU) {
      return UU.arm ? {
        "data-arm": UU.arm,
        "data-x": UU.x,
        "data-y": UU.y
      } : {}
    }

    function zU(UU) {
      return {
        x: Number(UU.dataset.x),
        y: Number(UU.dataset.y),
        arm: UU.dataset.arm
      }
    }

    function BU(UU) {
      const [pU, aU] = (0, XU.useState)({
        box: {
          left: 0,
          top: 0,
          width: 0,
          height: 0
        },
        dpr: 1
      });
      return (0, XU.useLayoutEffect)((() => {
        const pU = UU.current;
        if (!pU) return;
        const EU = () => {
          const UU = pU.getBoundingClientRect(),
            EU = window.devicePixelRatio || 1;
          aU((pU => pU.dpr === EU && pU.box.left === UU.left && pU.box.top === UU.top && pU.box.width === UU.width && pU.box.height === UU.height ? pU : {
            box: {
              left: UU.left,
              top: UU.top,
              width: UU.width,
              height: UU.height
            },
            dpr: EU
          }))
        };
        EU();
        const cU = new ResizeObserver(EU);
        cU.observe(pU);
        const XU = (0, KU.k)(EU);
        return window.addEventListener("scroll", EU, !0), () => {
          cU.disconnect(), XU(), window.removeEventListener("scroll", EU, !0)
        }
      }), [UU]), pU
    }

    function uU(UU) {
      let {
        settings: pU,
        inPreview: aU,
        inEditor: EU,
        pressed: HU = !1,
        spread: hU,
        spreadRef: DU
      } = UU;
      const vU = (0, XU.useRef)(null),
        {
          box: AU,
          dpr: nU
        } = BU(vU),
        KU = (0, XU.useRef)(nU);
      KU.current = nU;
      const CU = sU(pU, nU, HU && pU.growOnClick ? bU : 1),
        rU = MU(AU, CU.cell, nU),
        TU = (0, dU.m)(pU.color),
        fU = (0, dU.m)(pU.outlineColor),
        WU = (0, XU.useRef)(0);
      (0, XU.useLayoutEffect)((() => {
        if (DU) return DU.current = UU => {
          var pU;
          WU.current = UU, null === (pU = vU.current) || void 0 === pU || pU.querySelectorAll("[data-arm]").forEach((pU => {
            Object.assign(pU.style, ZU(zU(pU), UU, KU.current))
          }))
        }, () => {
          DU.current = null
        }
      }), [DU]);
      const qU = null !== hU && void 0 !== hU ? hU : WU.current;
      return (0, VU.jsx)("div", {
        ref: vU,
        className: cU()("CrosshairShapes", {
          CrosshairInPreview: aU,
          CrosshairInEditor: EU || aU,
          CrosshairSpreads: void 0 !== DU
        }),
        children: (0, VU.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: rU.x,
            top: rU.y,
            opacity: pU.opacity / 100
          },
          children: (0, VU.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [CU.ringOutline && (0, VU.jsx)("div", {
              className: "CrosshairRing",
              style: PU(CU.ringOutline, nU, fU)
            }), CU.outlines.map(((UU, pU) => (0, VU.jsx)("div", {
              className: "CrosshairPart",
              ...xU(UU),
              style: FU(UU, qU, nU, fU)
            }, `o${pU}`))), CU.ring && (0, VU.jsx)("div", {
              className: "CrosshairRing",
              style: PU(CU.ring, nU, TU)
            }), CU.fills.map(((UU, pU) => (0, VU.jsx)("div", {
              className: "CrosshairPart",
              ...xU(UU),
              style: FU(UU, qU, nU, TU)
            }, `f${pU}`)))]
          })
        })
      })
    }
  },
  40283: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      i: () => bU,
      m: () => VU
    });
    var EU = aU(40265);
    const cU = "XH1-",
      XU = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      dU = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      HU = ["color", "outlineColor"],
      sU = 1 + 3 * HU.length + dU.length + 1,
      hU = Math.ceil(8 * sU / Math.log2(62)),
      DU = cU.length + hU;

    function vU(UU) {
      let pU = 90;
      for (const aU of UU) pU = 31 * pU + aU & 255;
      return pU
    }
    const AU = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      nU = BigInt(AU.length);

    function MU(UU, pU) {
      let aU = 0n;
      for (const cU of UU) aU = aU << 8n | BigInt(cU);
      let EU = "";
      for (let cU = 0; cU < pU; cU++) EU = AU[Number(aU % nU)] + EU, aU /= nU;
      return EU
    }

    function KU(UU, pU) {
      let aU = 0n;
      for (const cU of UU) {
        const UU = AU.indexOf(cU);
        if (UU < 0) return null;
        aU = aU * nU + BigInt(UU)
      }
      if (aU >> BigInt(8 * pU) !== 0n) return null;
      const EU = [];
      for (let cU = 0; cU < pU; cU++) EU.unshift(Number(0xffn & aU)), aU >>= 8n;
      return EU
    }

    function VU(UU) {
      let pU = "shapes" === UU.style ? 1 : 0;
      XU.forEach(((aU, EU) => {
        UU[aU] && (pU |= 1 << EU + 1)
      }));
      const aU = [pU];
      for (const cU of HU) {
        const pU = (0, EU.i)(cU, UU[cU]);
        aU.push(pU >> 16 & 255, pU >> 8 & 255, 255 & pU)
      }
      for (const cU of dU) {
        const {
          min: pU,
          step: XU
        } = EU.e[cU];
        aU.push(Math.round(((0, EU.i)(cU, UU[cU]) - pU) / XU))
      }
      return aU.push(vU(aU)), cU + MU(aU, hU)
    }

    function bU(UU) {
      for (const pU of UU.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${hU}})`, "gi"))) {
        const UU = CU(KU(pU[1], sU));
        if (UU) return UU
      }
      return null
    }

    function CU(UU) {
      if (!UU || UU.length !== sU || vU(UU.slice(0, -1)) !== UU[UU.length - 1]) return null;
      const pU = UU[0],
        aU = {
          ...EU.g,
          style: 1 & pU ? "shapes" : "classic"
        };
      XU.forEach(((UU, EU) => {
        aU[UU] = 0 !== (pU & 1 << EU + 1)
      }));
      let cU = 1;
      for (const EU of HU) aU[EU] = UU[cU] << 16 | UU[cU + 1] << 8 | UU[cU + 2], cU += 3;
      for (const XU of dU) {
        const {
          min: pU,
          step: dU
        } = EU.e[XU];
        aU[XU] = (0, EU.i)(XU, pU + UU[cU] * dU), cU++
      }
      return aU
    }
  },
  40265: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU,
      g: () => cU,
      i: () => XU,
      m: () => hU,
      q: () => sU,
      t: () => DU,
      u: () => HU,
      y: () => dU
    });
    const EU = {
        opacity: {
          min: 5,
          max: 100,
          step: 1
        },
        outline: {
          min: 0,
          max: 4,
          step: .1
        },
        size: {
          min: 25,
          max: 400,
          step: 5
        },
        lineLength: {
          min: .5,
          max: 40,
          step: .5
        },
        lineThickness: {
          min: .5,
          max: 10,
          step: .5
        },
        gap: {
          min: 0,
          max: 40,
          step: .5
        },
        dotSize: {
          min: .5,
          max: 12,
          step: .5
        },
        circleRadius: {
          min: 1,
          max: 60,
          step: .5
        },
        circleThickness: {
          min: .5,
          max: 6,
          step: .5
        },
        color: {
          min: 0,
          max: 16777215,
          step: 1
        },
        outlineColor: {
          min: 0,
          max: 16777215,
          step: 1
        }
      },
      cU = Object.freeze({
        style: "classic",
        color: 16777215,
        opacity: 100,
        outline: 1.2,
        outlineColor: 0,
        growOnClick: !0,
        size: 100,
        lines: !0,
        lineLength: 6,
        lineThickness: 2,
        gap: 3,
        tStyle: !1,
        dot: !1,
        dotSize: 2,
        circle: !1,
        circleRadius: 10,
        circleThickness: 1,
        forGuns: !1
      });

    function XU(UU, pU) {
      var aU;
      const {
        min: XU,
        max: dU,
        step: HU
      } = EU[UU];
      if (!Number.isFinite(pU)) return cU[UU];
      const sU = (null !== (aU = String(HU).split(".")[1]) && void 0 !== aU ? aU : "").length,
        hU = Number((Math.round(pU / HU) * HU).toFixed(sU));
      return Math.min(dU, Math.max(XU, hU))
    }

    function dU(UU, pU, aU) {
      const EU = "number" === typeof aU ? XU(pU, aU) : aU;
      return {
        ...UU,
        [pU]: EU
      }
    }

    function HU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(cU).every((EU => aU.includes(EU) || UU[EU] === pU[EU]))
    }

    function sU(UU) {
      return HU(UU, cU)
    }

    function hU(UU) {
      return `#${UU.toString(16).padStart(6,"0")}`
    }

    function DU(UU) {
      const pU = /^#?([0-9a-f]{6})$/i.exec(UU.trim());
      return pU ? parseInt(pU[1], 16) : null
    }
  },
  40286: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => DU,
      h: () => vU,
      i: () => AU,
      j: () => nU
    });
    var EU = aU(76),
      cU = aU(43),
      XU = aU(40283),
      dU = aU(40265);
    const HU = "crosshairCode";
    let sU = null;
    const hU = new Set;

    function DU() {
      if (null === sU) {
        var UU;
        const pU = cU.g.getItem(HU);
        sU = null !== (UU = "string" === typeof pU ? (0, XU.i)(pU) : null) && void 0 !== UU ? UU : dU.g
      }
      return sU
    }

    function vU(UU) {
      sU = UU, (0, dU.q)(UU) ? cU.g.removeItem(HU) : cU.g.setItem(HU, (0, XU.m)(UU));
      for (const pU of hU) pU()
    }

    function AU(UU) {
      return hU.add(UU), () => {
        hU.delete(UU)
      }
    }

    function nU() {
      const [UU, pU] = (0, EU.useState)(DU);
      return (0, EU.useEffect)((() => {
        const UU = () => {
          pU(DU())
        };
        return UU(), AU(UU)
      }), []), UU
    }
  },
  43361: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      f: () => sU
    });
    var EU = aU(76),
      cU = aU(31),
      XU = aU(2010);
    const dU = "crouchKeyHint";

    function HU(UU) {
      cU.n.Ov(dU, UU)
    }

    function sU() {
      const [UU, pU] = (0, EU.useState)(!1), aU = (0, EU.useRef)(null);
      return (0, XU.c)("crouchKeyHint", (UU => {
        null !== aU.current && clearTimeout(aU.current), pU(UU > 0), aU.current = UU > 0 ? setTimeout((() => {
          pU(!1)
        }), UU) : null
      })), (0, EU.useEffect)((() => () => {
        null !== aU.current && clearTimeout(aU.current)
      }), []), UU
    }
  },
  40215: (UU, pU, aU) => {
    function EU(UU, pU) {
      return pU || "hotbar" !== UU
    }

    function cU(UU, pU) {
      const aU = UU.hudInfoPosition;
      return null !== aU && EU(aU, pU) ? aU : "bottomLeft"
    }
    aU.d(pU, {
      c: () => EU,
      e: () => cU
    })
  },
  43678: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      g: () => dU,
      h: () => AU,
      l: () => DU,
      o: () => hU,
      r: () => sU
    });
    var EU = aU(76),
      cU = aU(979);
    const XU = {
      frame: UU => {
        const pU = requestAnimationFrame((() => {
          UU()
        }));
        return () => {
          cancelAnimationFrame(pU)
        }
      },
      afterFrame: UU => {
        const pU = setTimeout(UU, 0);
        return () => {
          clearTimeout(pU)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class dU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU.i,
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XU,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = UU, this.page = pU, this.onHiddenMount = aU, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (UU(), () => {}) : (pU ? this.waiting.unshift(UU) : this.waiting.push(UU), this.schedule(), () => {
          const pU = this.waiting.indexOf(UU);
          pU >= 0 && (this.waiting.splice(pU, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(UU) {
        this.finishing = !0, this.allMounted.length = 0;
        const pU = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? UU() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(pU))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? pU() : this.page.afterFrame(pU)
      }
      whenAllMounted(UU) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (UU(), () => {}) : (this.allMounted.push(UU), () => {
          const pU = this.allMounted.indexOf(UU);
          pU >= 0 && this.allMounted.splice(pU, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const pU = performance.now();
        for (; this.waiting.length > 0 && UU() && (this.mountNext(), !(performance.now() - pU >= 30)););
      }
      mountWhile(UU) {
        for (; this.waiting.length > 0 && UU();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((UU => {
          this.cancelIdle = null, this.mountForTask((() => UU.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const UU = this.waiting.shift(),
          pU = !this.shown,
          aU = performance.now();
        try {
          UU()
        } finally {
          pU && this.onHiddenMount(performance.now() - aU), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const UU of this.allMounted.splice(0)) UU()
        }
      }
      stop() {
        var UU, pU, aU;
        null === (UU = this.cancelIdle) || void 0 === UU || UU.call(this), this.cancelIdle = null, null === (pU = this.cancelFrame) || void 0 === pU || pU.call(this), this.cancelFrame = null, null === (aU = this.cancelAfterFrame) || void 0 === aU || aU.call(this), this.cancelAfterFrame = null
      }
    }
    let HU = null;

    function sU(UU) {
      return HU = UU, () => {
        HU === UU && (HU = null)
      }
    }

    function hU() {
      var UU;
      null === (UU = HU) || void 0 === UU || UU.hurry()
    }

    function DU(UU) {
      null !== HU ? HU.finish(UU) : UU()
    }
    const vU = (0, EU.createContext)(null);

    function AU(UU) {
      let {
        children: pU,
        first: aU = !1
      } = UU;
      const cU = (0, EU.useContext)(vU),
        [XU, dU] = (0, EU.useState)(null === cU);
      return (0, EU.useEffect)((() => {
        if (!XU && null !== cU) return cU.request((() => {
          dU(!0)
        }), aU)
      }), [aU, XU, cU]), XU ? (0, EU.createElement)(EU.Fragment, null, pU) : null
    }
  },
  40102: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      f: () => HU,
      g: () => XU,
      j: () => sU
    });
    var EU = aU(76),
      cU = aU(89);
    const XU = (0, EU.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      dU = (0, EU.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function HU(UU) {
      let {
        children: pU
      } = UU;
      const aU = (0, EU.useContext)(XU).page;
      return null === aU ? null : (0, cU.createPortal)(pU, aU)
    }

    function sU(UU) {
      const pU = (0, EU.useContext)(dU);
      (0, EU.useLayoutEffect)((() => {
        if (UU) return pU((UU => UU + 1)), () => {
          pU((UU => UU - 1))
        }
      }), [UU, pU])
    }
  },
  40119: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU
    });
    var EU = aU(1932),
      cU = aU(1455);

    function XU(UU) {
      let {
        icon: pU
      } = UU;
      return "string" === typeof pU ? (0, cU.jsx)(EU.d, {
        name: pU
      }) : (0, cU.jsx)(pU, {})
    }
  },
  40203: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      f: () => EU
    });
    const EU = "image/jpeg",
      cU = "jpg"
  },
  40206: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU,
      g: () => hU,
      k: () => DU
    });
    var EU = aU(2395),
      cU = aU(7013),
      XU = aU(106),
      dU = aU(2489),
      HU = aU(40203);

    function sU() {
      return !(0, XU.isMobileApp)() || EU.appBridge.supports("photos")
    }
    async function hU(UU) {
      var pU, aU;
      if ((0, XU.isMobileApp)()) {
        const {
          saved: pU
        } = await EU.appBridge.request("photos.save", {
          data: await (0, cU.f)(UU),
          mimeType: HU.f
        });
        return pU ? "saved" : "denied"
      }
      return (0, XU.isIOS)() && null !== (pU = (aU = navigator).canShare) && void 0 !== pU && pU.call(aU, {
        files: [UU]
      }) ? DU(UU) : ((0, dU.e)(UU, UU.name), "saved")
    }
    async function DU(UU) {
      try {
        return await navigator.share({
          files: [UU]
        }), "shared"
      } catch (pU) {
        if (pU instanceof DOMException && "AbortError" === pU.name) return "Fp";
        if (pU instanceof DOMException && "NotAllowedError" === pU.name) return "needsTap";
        throw pU
      }
    }
  },
  40200: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => KU,
      f: () => VU,
      i: () => bU,
      j: () => TU
    });
    var EU = aU(28),
      cU = aU(40144),
      XU = aU(2231),
      dU = aU(13930);
    const HU = 64,
      sU = 8;

    function hU(UU) {
      for (let pU = 0; pU < UU.length; pU += 4)
        if (UU[pU] > sU || UU[pU + 1] > sU || UU[pU + 2] > sU) return !1;
      return !0
    }
    async function DU(UU) {
      try {
        const pU = await createImageBitmap(UU, {
          resizeWidth: HU,
          resizeHeight: HU,
          resizeQuality: "high"
        });
        try {
          const UU = document.createElement("canvas");
          UU.width = HU, UU.height = HU;
          const aU = UU.getContext("2d", {
            willReadFrequently: !0
          });
          return aU.drawImage(pU, 0, 0, HU, HU), hU(aU.getImageData(0, 0, HU, HU).data)
        } finally {
          pU.close()
        }
      } catch (pU) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", pU), !1
      }
    }
    var vU = aU(40203);
    const AU = 8294400,
      nU = .92,
      MU = 3;
    class KU extends Error {
      constructor(UU) {
        super(`The photo came out blank ${UU} times`), this.name = "BlankPhotoError"
      }
    }

    function VU() {
      (0, XU.l)(), EU.e.set({
        screenshotMode: !0
      })
    }

    function bU() {
      EU.e.set({
        screenshotMode: !1
      })
    }

    function CU(UU, pU, aU) {
      const EU = Math.max(1, UU),
        cU = Math.max(1, pU),
        XU = Math.min(Math.max(1, aU), Math.sqrt(AU / (EU * cU)));
      return {
        width: Math.round(EU * XU),
        height: Math.round(cU * XU),
        scale: XU
      }
    }
    async function rU(UU, pU) {
      let aU = 0;
      for (; aU < MU;) {
        let cU;
        try {
          cU = await UU()
        } catch (EU) {
          if (0 === aU) throw EU;
          return {
            outcome: "failed",
            error: EU,
            blanks: aU
          }
        }
        if (!await pU(cU)) return {
          outcome: "saved",
          blob: cU,
          blanks: aU
        };
        aU++
      }
      return {
        outcome: "refused",
        blanks: aU
      }
    }
    async function TU() {
      const UU = performance.now(),
        pU = await rU((async () => {
          const {
            width: UU,
            height: pU,
            scale: aU
          } = CU(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await cU.devTools.capturePhoto(UU, pU, {
            scale: aU,
            type: vU.f,
            quality: nU
          })).blob
        }), DU);
      if (pU.blanks > 0) {
        const EU = (0, dU.c)();
        aU.e(359).then((() => aU(45575))).then((aU => {
          let {
            reportBlankPhoto: cU
          } = aU;
          cU(pU.blanks, pU.outcome, UU, EU)
        })).catch((UU => {
          console.warn("Screenshot mode: couldn't report a blank photo", UU)
        }))
      }
      switch (pU.outcome) {
        case "saved":
          return new File([pU.blob], fU(new Date), {
            type: vU.f
          });
        case "refused":
          throw new KU(pU.blanks);
        case "failed":
          throw pU.error
      }
    }

    function fU(UU) {
      const pU = UU => String(UU).padStart(2, "0");
      return `bloxd-${`${UU.getFullYear()}${pU(UU.getMonth()+1)}${pU(UU.getDate())}`}-${`${pU(UU.getHours())}${pU(UU.getMinutes())}${pU(UU.getSeconds())}`}.${vU.e}`
    }
  },
  40364: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      c: () => XU,
      e: () => cU,
      h: () => sU,
      j: () => dU
    });
    var EU = aU(455);

    function cU(UU, pU) {
      return !(0, EU.I)(pU) && !(0, EU.I)(UU) && pU in UU
    }

    function XU(UU, pU, aU) {
      var cU, XU;
      return (isNaN(aU) || (0, EU.I)(pU.currency) || !(0, EU.I)(UU) && pU.currency in UU && aU <= UU[pU.currency].amount) && (null === (cU = pU.canBuy) || void 0 === cU || cU) && !(null !== (XU = pU.hidden) && void 0 !== XU && XU)
    }

    function dU(UU) {
      return UU ? Object.keys(UU).sort(((pU, aU) => {
        var EU, cU, XU, dU;
        const HU = (null !== (EU = null === (cU = UU[aU]) || void 0 === cU ? void 0 : cU.sortPriority) && void 0 !== EU ? EU : 0) - (null !== (XU = null === (dU = UU[pU]) || void 0 === dU ? void 0 : dU.sortPriority) && void 0 !== XU ? XU : 0);
        return 0 !== HU ? HU : pU.localeCompare(aU)
      })) : []
    }
    const HU = 3e3,
      sU = "openShopOnCategory"
  },
  40537: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      c: () => HU
    });
    var EU = aU(76),
      cU = aU(8450),
      XU = aU(106),
      dU = aU(2820);

    function HU(UU, pU, aU, dU) {
      (0, EU.useEffect)((() => {
        var EU;
        const HU = (0, cU.d)();
        if (!pU || null === HU || (0, XU.isMobileApp)()) return;
        const sU = null === (EU = UU.current) || void 0 === EU ? void 0 : EU.querySelector(aU);
        return sU ? HU(sU, dU) : void 0
      }), [UU, pU, aU, dU])
    }

    function sU(UU) {
      const pU = (0, EU.useRef)(null);
      return HU(pU, UU, ".InvenBody", (0, dU.j)("inventory", (UU => null !== UU.chest)) ? "chest" : "inventory"), pU
    }
  },
  43700: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU
    });
    var EU = aU(76),
      cU = aU(5093);

    function XU() {
      const UU = (0, cU.h)("lobbyLeaderboardInfo");
      return (0, EU.useMemo)((() => dU(UU)), [UU])
    }

    function dU(UU) {
      if (null === UU) return null;
      const pU = Object.entries(UU),
        aU = pU.filter((UU => {
          let [, pU] = UU;
          return void 0 !== pU
        }));
      if (aU.length === pU.length) return UU;
      const EU = Object.fromEntries(aU),
        cU = Object.keys(UU).filter((UU => !Object.hasOwn(EU, UU)));
      return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${cU.join(", ")}`), EU
    }
  },
  43379: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU
    });
    var EU = aU(118),
      cU = aU(28),
      XU = aU(2820),
      dU = aU(1832),
      HU = aU(2071);

    function sU() {
      const UU = (0, HU.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: pU,
          review: aU
        } = (0, XU.l)("connectedGame");
      return () => {
        aU ? (0, HU.navigateToHomePage)() : (0, dU.hb)((() => {
          (0, cU.m)("inGameReplay"), UU((0, EU.e)(pU))
        }), "video_start")
      }
    }
  },
  43417: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    const EU = [{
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

    function cU(UU, pU, aU) {
      const cU = Math.abs(UU - pU),
        XU = Date.now() - aU;
      for (const dU of EU)
        if (UU < dU.maxDist) return cU >= dU.hardUpdateDist || XU > dU.timeBetweenSoftChecks && cU >= dU.softUpdateDist;
      return !1
    }
  },
  43666: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => AU,
      f: () => vU,
      j: () => nU
    });
    var EU = aU(455),
      cU = aU(43),
      XU = aU(11029);
    const dU = "replayFileKeptForReload",
      HU = "replayFileKeptForReloadAt",
      sU = "replayFileKeptForReloadTab",
      hU = 3e5,
      DU = 5e3;
    async function vU(UU, pU) {
      const aU = Date.now(),
        XU = {
          at: aU,
          bytes: UU,
          source: pU
        },
        hU = await Promise.race([(async () => await cU.f.setItem(HU, aU) && cU.f.setItem(dU, XU))(), (0, EU.N)(DU).then((() => !1))]);
      hU || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const vU = {
        at: aU,
        pA: hU
      };
      cU.j.setItem(sU, vU)
    }

    function AU() {
      return null !== cU.j.getItem(sU)
    }
    async function nU() {
      var UU;
      const pU = cU.j.getItem(sU);
      null !== pU && cU.j.removeItem(sU);
      const aU = Date.now(),
        EU = await cU.f.getItem(HU),
        DU = null !== pU && aU - pU.at <= hU,
        vU = null !== pU && EU === pU.at;
      let AU = null;
      if (null !== EU && (vU || ("number" !== typeof EU || aU - EU > hU)) && (AU = DU && vU && pU.pA ? await cU.f.getItem(dU) : null, await Promise.all([cU.f.removeItem(HU), cU.f.removeItem(dU)])), !DU) return null;
      if ((null === (UU = AU) || void 0 === UU ? void 0 : UU.at) !== pU.at) throw new Error(XU.b.replayNotKept.text);
      return {
        bytes: AU.bytes,
        source: AU.source
      }
    }
  },
  43664: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      g: () => XU,
      k: () => cU
    });
    const EU = [9];

    function cU(UU) {
      return EU.includes(UU)
    }

    function XU(UU) {
      return null !== UU && UU >= 3 && UU < EU[0]
    }
  },
  43654: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      f: () => XU,
      h: () => cU
    });
    const EU = [.25, .5, 1, 2, 4, 8, 16];

    function cU(UU, pU) {
      const aU = EU;
      let cU = aU.indexOf(UU);
      return -1 === cU && (cU = aU.findIndex((pU => pU >= UU)), -1 === cU && (cU = aU.length - 1)), "up" === pU ? aU[Math.min(cU + 1, aU.length - 1)] : aU[Math.max(cU - 1, 0)]
    }

    function XU(UU) {
      return UU <= EU[0]
    }

    function dU(UU) {
      return UU >= EU[EU.length - 1]
    }
  },
  8450: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU,
      e: () => cU
    });
    let EU = null;

    function cU(UU) {
      EU = UU
    }

    function XU() {
      return EU
    }
  },
  40150: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU
    });
    const EU = new Set(["chunkBorders"])
  },
  40144: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      coreDevTools: () => cU,
      devTools: () => XU
    });
    var EU = aU(1715);
    const cU = {
      tools: aU(40150).b,
      downloadScene: async () => {
        throw new Error("This client can't download the scene")
      },
      setAmbientLightIntensity: async () => {
        throw new Error("This client can't set the ambient light")
      },
      capturePhoto: async () => {
        throw new Error("No game is drawing yet")
      }
    };
    const XU = new class {
      constructor() {
        this.host = cU
      }
      setHost(UU) {
        this.host = null !== UU && void 0 !== UU ? UU : cU
      }
      supports(UU) {
        return this.host.tools.has(UU)
      }
      downloadScene(UU, pU) {
        return this.host.downloadScene(UU, pU)
      }
      setAmbientLightIntensity(UU) {
        return this.host.setAmbientLightIntensity(UU)
      }
      capturePhoto(UU, pU, aU) {
        return this.host.capturePhoto(UU, pU, aU)
      }
    };
    (0, EU.ub)((() => {
      XU.setHost(cU)
    }))
  },
  40435: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => hU
    });
    var EU = aU(2125),
      cU = aU(3828);

    function XU(UU) {
      var pU;
      return {
        ...cU.b.store,
        yaw: cU.b.store.yaw + (null !== (pU = EU.c[UU].previewYaw) && void 0 !== pU ? pU : 0)
      }
    }

    function dU(UU, pU) {
      UU instanceof Promise ? UU.then(pU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : pU(UU)
    }
    class HU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, dU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var pU;
        this.view = UU, null === (pU = this.opened) || void 0 === pU || pU.show(UU)
      }
      resize(UU, pU) {
        var aU;
        this.size = {
          width: UU,
          height: pU
        }, null === (aU = this.opened) || void 0 === aU || aU.resize(UU, pU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class sU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), dU(UU, (UU => {
          if (this.closed) UU.close();
          else {
            this.opened = UU, null !== this.size && UU.resize(...this.size);
            for (const [pU, aU] of this.cosmetics) UU.setCosmetic(pU, aU);
            null !== this.armour && UU.setArmour(this.armour), this.still && UU.setStill(!0), this.sceneShown && UU.showScene(!0), this.parked && UU.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, pU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU ? void 0 : pU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, pU) {
        var aU;
        this.cosmetics.set(UU, pU), null === (aU = this.opened) || void 0 === aU || aU.setCosmetic(UU, pU)
      }
      setNametag(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setNametag(UU)
      }
      async untilNametagSet() {
        var UU, pU;
        await this.ready, await (null === (UU = this.opened) || void 0 === UU || null === (pU = UU.untilNametagSet) || void 0 === pU ? void 0 : pU.call(UU))
      }
      playEmote(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.playEmote(UU)
      }
      setArmour(UU) {
        var pU;
        this.armour = UU, null === (pU = this.opened) || void 0 === pU || pU.setArmour(UU)
      }
      showScene(UU) {
        var pU;
        this.sceneShown = UU, null === (pU = this.opened) || void 0 === pU || pU.showScene(UU)
      }
      setParked(UU) {
        var pU;
        this.parked = UU, null === (pU = this.opened) || void 0 === pU || pU.setParked(UU)
      }
      setStill(UU) {
        var pU;
        this.still = UU, null === (pU = this.opened) || void 0 === pU || pU.setStill(UU)
      }
      setOrbit(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      setZoom(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setZoom(UU)
      }
      async untilDrawn(UU) {
        var pU;
        await this.ready, await (null === (pU = this.opened) || void 0 === pU ? void 0 : pU.untilDrawn(UU))
      }
      async untilShown() {
        var UU, pU;
        await this.ready, await (null === (UU = this.opened) || void 0 === UU || null === (pU = UU.untilShown) || void 0 === pU ? void 0 : pU.call(UU))
      }
      lastShown() {
        var UU, pU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU ? void 0 : pU.lastShown()) && void 0 !== UU ? UU : null
      }
      drawWaitState() {
        var UU, pU, aU;
        return null === this.opened ? {
          opened: "false"
        } : null !== (UU = null === (pU = (aU = this.opened).drawWaitState) || void 0 === pU ? void 0 : pU.call(aU)) && void 0 !== UU ? UU : {}
      }
      cantDraw() {
        var UU, pU, aU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU || null === (aU = pU.cantDraw) || void 0 === aU ? void 0 : aU.call(pU)) && void 0 !== UU && UU
      }
      resize() {
        for (var UU, pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        this.size = aU, null === (UU = this.opened) || void 0 === UU || UU.resize(...aU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const hU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(UU) {
        return new HU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new HU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new HU(this.current().openMobLineup(UU))
      }
      client() {
        return this.current().client
      }
      openCharacter(UU, pU) {
        return new sU(this.current().openCharacter(UU, pU))
      }
    }
  },
  40427: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU.e,
      f: () => XU,
      g: () => EU.h
    });
    var EU = aU(40435);
    class cU {
      constructor() {
        this.client = "wasm"
      }
      open(UU) {
        return aU.e(236).then((() => aU(14034))).then((UU => UU.loadWasmPreviews())).then((() => {
          const pU = EU.h.hostNow();
          if (pU === this) throw new Error("the wasm client's previews set no host");
          return UU(pU)
        }))
      }
      openMob(UU) {
        return this.open((pU => pU.openMob(UU)))
      }
      openPet(UU) {
        return this.open((pU => pU.openPet(UU)))
      }
      openMobLineup(UU) {
        return this.open((pU => pU.openMobLineup(UU)))
      }
      openCharacter(UU, pU) {
        return this.open((aU => aU.openCharacter(UU, pU)))
      }
    }

    function XU(UU) {
      return EU.h.openMobLineup(UU)
    }
    EU.h.setDefaultHost((() => new cU))
  },
  40350: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU,
      e: () => XU
    });
    const EU = new Map;

    function cU(UU) {
      var pU;
      return null === UU ? null : null !== (pU = EU.get(UU)) && void 0 !== pU ? pU : null
    }

    function XU(UU, pU) {
      return EU.set(UU, pU), () => {
        EU.get(UU) === pU && EU.delete(UU)
      }
    }
  },
  43300: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      d: () => MU,
      g: () => XU,
      h: () => VU,
      j: () => HU,
      l: () => AU,
      o: () => sU,
      r: () => bU,
      s: () => hU,
      v: () => nU
    });
    var EU = aU(31),
      cU = aU(1846);
    const XU = "clientGameKillfeedChanged";
    let dU = null;

    function HU() {
      return (0, cU.f)() ? null : dU
    }

    function sU() {
      EU.n.Ov(XU)
    }

    function hU(UU) {
      return dU = UU, sU(), () => {
        dU === UU && (dU = null, sU())
      }
    }
    const DU = "clientGameBesideCornerChanged";
    let vU = !1;

    function AU() {
      return !(0, cU.f)() && vU
    }

    function nU() {
      return vU = !0, EU.n.Ov(DU), () => {
        vU = !1, EU.n.Ov(DU)
      }
    }
    const MU = "clientGameHeldItemLabelChanged";
    let KU = null;

    function VU() {
      return (0, cU.f)() ? null : KU
    }

    function bU(UU) {
      return KU = UU, EU.n.Ov(MU), () => {
        KU === UU && (KU = null, EU.n.Ov(MU))
      }
    }
  },
  43242: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      f: () => dU,
      i: () => sU,
      k: () => hU
    });
    let EU = 0;
    const cU = new Set;

    function XU() {
      for (const UU of [...cU]) UU()
    }

    function dU(UU) {
      let pU = !0;
      EU++, 1 === EU && XU();
      const aU = () => {
        pU && (pU = !1, null === UU || void 0 === UU || UU.removeEventListener("abort", aU), EU--, 0 === EU && XU())
      };
      return null !== UU && void 0 !== UU && UU.aborted ? aU() : null === UU || void 0 === UU || UU.addEventListener("abort", aU, {
        once: !0
      }), aU
    }

    function HU(UU, pU) {
      const aU = dU(pU);
      return UU.then(aU, aU), UU
    }

    function sU() {
      return EU > 0
    }

    function hU(UU) {
      return cU.add(UU), () => {
        cU.delete(UU)
      }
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
  },
  40041: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      soundManager: () => bU,
      soundVolumes: () => KU
    });
    var EU = aU(14390),
      cU = aU(8734),
      XU = aU(14382),
      dU = aU(40043),
      HU = aU(40056),
      sU = aU(31),
      hU = aU(28),
      DU = aU(40048),
      vU = aU(14398),
      AU = aU(14401),
      nU = aU(14385),
      MU = aU(40052);
    const KU = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class VU {
      constructor(UU, pU) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new HU.i, this._volumeMultiplier.setMultiplierType("globalVolume", pU), this._howl = (0, dU.countDecodesAs)(new cU.Howl({
          src: [...(0, EU.u)(UU).src],
          pool: 15
        }), "sound")
      }
      play(UU) {
        if (UU > 1) throw new Error("Volume should be <= 1");
        const pU = hU.e.get("soundOnFromAd") ? UU : 0,
          aU = (0, XU.b)(this._howl, Math.min(1, pU * this._volumeMultiplier.getTotalMultipliedVal())),
          EU = {
            stop: () => {
              var UU;
              return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(aU), EU
            },
            fade: (UU, pU, cU) => {
              var XU;
              return null === (XU = this.liveHowl()) || void 0 === XU || XU.fade(UU, pU, cU, aU), EU
            },
            rate: UU => {
              var pU;
              return null === (pU = this.liveHowl()) || void 0 === pU || pU.rate(UU, aU), EU
            }
          };
        return EU
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, XU.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(UU) {
        this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
      }
    }
    const bU = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, sU.n.subscribe("appManagerUpdated|soundVolume", (UU => {
          for (const pU of Object.values(this.stereoSounds)) pU.setGlobalVolume(UU)
        }))
      }
      play(UU, pU) {
        return this.loadSound(this.stereoSounds, UU).play(pU)
      }
      preload(UU) {
        const pU = (0, EU.p)(UU) ? [UU] : (0, EU.x)(UU);
        if (0 === pU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
        for (const aU of pU) this.loadSound(this.stereoSounds, aU)
      }
      preloadAtIdle(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AU.f;
        const aU = UU.filter((UU => !this.idlePreloads.has(UU)));
        for (const cU of aU) this.idlePreloads.add(cU);
        const EU = this.idlePreloadGeneration;
        (0, vU.c)(aU, {
          ...pU,
          Fp: () => EU !== this.idlePreloadGeneration,
          fetchFile: UU => {
            this.idlePreloads.delete(UU);
            try {
              return this.preload(UU), Promise.resolve()
            } catch (pU) {
              return Promise.reject(pU)
            }
          }
        })
      }
      loadSound(UU, pU) {
        const aU = UU[pU];
        if (aU) return aU;
        const cU = this.makeSound(UU, pU);
        for (const dU of null !== (XU = (0, EU.r)(pU)) && void 0 !== XU ? XU : []) {
          var XU;
          UU[dU] || this.makeSound(UU, dU)
        }
        return cU
      }
      makeSound(UU, pU) {
        (0, nU.h)(pU);
        const aU = new VU(pU, hU.e.get("soundVolume"));
        return UU[pU] = aU, aU
      }
      freeSoundsAfterGame() {
        (0, MU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [UU, pU] of Object.entries(this.stereoSounds)) !DU.d.has((0, EU.h)(UU)) && pU.loaded() && (pU.unloadOnceIdle(), delete this.stereoSounds[UU])
      }
    }
  },
  42612: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => WU,
      d: () => PU,
      f: () => IU,
      i: () => ZU
    });
    var EU = aU(42620),
      cU = aU(11620),
      XU = aU(11708),
      dU = aU(42627),
      HU = aU(42630),
      sU = aU(42637),
      hU = aU(12067),
      DU = aU(12204),
      vU = aU(42643),
      AU = aU(12446),
      nU = aU(11465),
      MU = aU(12744),
      KU = aU(42645),
      VU = aU(42648),
      bU = aU(12764),
      CU = aU(42652),
      rU = aU(42656),
      TU = aU(153);
    const fU = {
        redTeam: XU.d,
        blueTeam: VU.f,
        greenTeam: rU.f,
        yellowTeam: bU.i,
        cyanTeam: sU.h,
        whiteTeam: nU.faPlus,
        pinkTeam: DU.c,
        grayTeam: vU.e,
        blackTeam: KU.g,
        orangeTeam: CU.f,
        lilacTeam: dU.f,
        purpleTeam: AU.e,
        magentaTeam: HU.f,
        brownTeam: EU.h,
        limeTeam: cU.faBolt,
        lightGrayTeam: hU.f,
        lightBlueTeam: MU.g
      },
      WU = Object.fromEntries(Object.values(fU).map((UU => [qU(UU), UU])));

    function qU(UU) {
      return `team-${UU.iconName}`
    }
    const lU = new Map;
    for (const [xU, zU] of Object.entries(fU)) {
      const UU = qU(zU),
        pU = TU.y[xU];
      pU && lU.set(pU.toLowerCase(), {
        icon: UU,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let RU = !1;
    const FU = new Set;

    function PU(UU) {
      if (UU !== RU) {
        RU = UU;
        for (const UU of FU) UU()
      }
    }

    function IU(UU) {
      var pU;
      return "string" === typeof UU && RU && null !== (pU = lU.get(UU.toLowerCase())) && void 0 !== pU ? pU : null
    }

    function ZU(UU) {
      return FU.add(UU), () => {
        FU.delete(UU)
      }
    }
  },
  43489: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      f: () => XU
    });
    var EU = aU(42730);
    let cU = null;

    function XU(UU) {
      cU = UU
    }

    function dU() {
      const UU = cU;
      if (void 0 === (null === UU || void 0 === UU ? void 0 : UU.pL)) return null;
      if ((0, EU.i)(UU)) return !1;
      try {
        return UU.pL()
      } catch (pU) {
        return (0, EU.l)(UU, pU), !1
      }
    }
  },
  42555: (UU, pU, aU) => {
    aU.d(pU, {
      D: () => PU,
      E: () => WU,
      F: () => lU,
      c: () => BU,
      e: () => rU,
      g: () => zU,
      k: () => RU,
      n: () => fU,
      r: () => qU,
      u: () => TU,
      y: () => uU,
      z: () => FU
    });
    var EU = aU(7974);
    const cU = 30,
      XU = 4,
      dU = 10,
      HU = 5,
      sU = 3;
    let hU = 0,
      DU = [],
      vU = !1,
      AU = !1,
      nU = null,
      MU = !1,
      KU = Number.NEGATIVE_INFINITY,
      VU = [],
      bU = [],
      CU = [];

    function rU() {
      0 === hU && (vU = !1, AU = !1, nU = null, MU = !1), hU++;
      let UU = !1;
      return () => {
        UU || (UU = !0, hU--)
      }
    }

    function TU() {
      var UU;
      let pU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU,
        aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      hU + DU.length === 0 && (vU = !1);
      const EU = {
        fps: pU,
        costAware: null !== (UU = aU.costAware) && void 0 !== UU && UU
      };
      return EU.costAware && !DU.some(ZU) && (bU = []), DU.push(EU), () => {
        const UU = DU.indexOf(EU);
        UU >= 0 && DU.splice(UU, 1)
      }
    }

    function fU(UU) {
      UU && !AU && (AU = !0, nU = performance.now())
    }

    function WU() {
      return nU
    }

    function qU(UU) {
      MU = UU
    }

    function lU() {
      return MU
    }

    function RU(UU) {
      vU = UU
    }

    function FU() {
      return hU > 0
    }

    function PU(UU) {
      if ((0, EU.b)(UU), hU + DU.length > 0) {
        const pU = xU() ? bU.length < sU ? 0 : Math.min(...bU) : 0;
        if (vU || UU - KU < IU(Math.min(hU > 0 ? cU : 1 / 0, ...DU.map((UU => UU.fps))), pU) - XU) return !1
      }
      return KU = UU, !0
    }

    function IU(UU, pU) {
      return Math.max(1e3 / UU, dU * pU)
    }

    function ZU(UU) {
      return UU.costAware
    }

    function xU() {
      return 0 === hU && DU.length > 0 && DU.every(ZU)
    }

    function zU() {
      const UU = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return CU.push(UU), () => (CU = CU.filter((pU => pU !== UU)), UU)
    }

    function BU(UU) {
      return VU.push(UU), () => {
        VU = VU.filter((pU => pU !== UU))
      }
    }

    function uU(UU) {
      xU() && (bU.push(UU), bU.length > HU && bU.shift());
      for (const EU of CU) EU.draws++, EU.costMs += UU, EU.maxMs = Math.max(EU.maxMs, UU);
      if (0 === VU.length) return;
      const pU = VU;
      VU = [];
      for (const EU of pU) try {
        EU()
      } catch (aU) {
        console.warn("[bloxd-previews] an after-draw callback threw", aU)
      }
    }
  },
  8923: (UU, pU, aU) => {
    function EU(UU, pU) {
      return dU(UU, pU)
    }

    function cU(UU, pU) {
      return dU(XU(UU), XU(pU))
    }

    function XU(UU) {
      var pU, aU, EU, cU, XU;
      return {
        textureOverrides: null !== (pU = UU.textureOverrides) && void 0 !== pU ? pU : {},
        modelOverrides: null !== (aU = UU.modelOverrides) && void 0 !== aU ? aU : {},
        skyBoxes: null !== (EU = UU.skyBoxes) && void 0 !== EU ? EU : {},
        customCss: null !== (cU = UU.customCss) && void 0 !== cU ? cU : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (XU = UU.animations) && void 0 !== XU ? XU : {}
      }
    }

    function dU(UU, pU) {
      if (UU === pU) return !0;
      if ("object" !== typeof UU || "object" !== typeof pU || null === UU || null === pU || Array.isArray(UU) !== Array.isArray(pU)) return !1;
      const aU = UU,
        EU = pU,
        cU = Object.keys(aU);
      return cU.length === Object.keys(EU).length && cU.every((UU => Object.prototype.hasOwnProperty.call(EU, UU) && dU(aU[UU], EU[UU])))
    }
    aU.d(pU, {
      d: () => cU,
      g: () => EU
    })
  },
  8919: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      f: () => HU
    });
    var EU = aU(3255),
      cU = aU(8923);
    let XU = null;

    function dU(UU) {
      XU = {
        pack: UU.metaData.id === EU.e ? null : UU
      }
    }

    function HU(UU) {
      return !(null === XU || !(0, cU.g)(XU.pack, UU)) && (XU = null, !0)
    }
  },
  43643: (UU, pU, aU) => {
    function EU(UU) {
      return UU.includes("Leaf Bed")
    }

    function cU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !EU(UU)
    }

    function XU(UU) {
      return UU.includes(" Strongbed")
    }

    function dU(UU) {
      return EU(UU) || cU(UU) || XU(UU)
    }
    aU.d(pU, {
      b: () => dU,
      e: () => EU,
      g: () => XU,
      h: () => cU
    })
  },
  43639: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU
    });
    var EU = aU(43643),
      cU = aU(10610);
    let XU = null;

    function dU() {
      if (null !== XU) return XU;
      const UU = [],
        pU = [],
        aU = [],
        dU = [];
      for (const XU of Object.keys(cU.p))(0, EU.e)(XU) ? UU.push(XU) : (0, EU.h)(XU) && pU.push(XU), (0, EU.g)(XU) && aU.push(XU), (XU.includes(" Bed Head") || XU.includes(" Strongbed Head")) && dU.push(XU);
      return XU = {
        leafBeds: UU,
        woolBeds: pU,
        strongBeds: aU,
        beds: [...UU, ...pU, ...aU],
        bedHeads: dU
      }, XU
    }
    const HU = {
      get leafBeds() {
        return dU().leafBeds
      },
      get woolBeds() {
        return dU().woolBeds
      },
      get strongBeds() {
        return dU().strongBeds
      },
      get beds() {
        return dU().beds
      },
      get bedHeads() {
        return dU().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  40382: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      g: () => cU
    });
    const EU = "bedwarsQuickBuy",
      cU = ["damage", "protection", "generator"]
  },
  40279: () => {},
  15034: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  23252: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  25203: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  25208: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  25214: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  25223: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  25231: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);