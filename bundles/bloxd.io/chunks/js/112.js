export const id = 112;
export const ids = [90, 112, 282];
export const modules = {
  43094: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => uK,
      c: () => NK,
      d: () => hK,
      f: () => qK,
      j: () => LK,
      l: () => HK
    });
    var pK = iK(59),
      aK = iK(78),
      AK = iK(3423),
      XK = iK(3493),
      VK = iK(13840),
      rK = iK(2742),
      QK = iK(5740),
      WK = iK(2373),
      UK = iK(26),
      vK = iK(438),
      sK = iK(1353),
      jK = iK(1966),
      tK = iK(13844),
      RK = (iK(42797), iK(1969)),
      cK = iK(1368);
    const PK = Object.entries(AK.g),
      uK = 3e4;

    function YK(KK) {
      return (0, QK.b)("profileEffect_candyCanes2026" === KK && (0, XK.k)() ? `${KK} from pictures` : KK)
    }

    function qK(KK) {
      return {
        index: KK,
        look: YK(PK[KK][0]),
        asTile: !1
      }
    }

    function gK() {
      return null === rK.gameBridge.untilState("players") ? rK.gameBridge.latest("players") : null
    }

    function IK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gK();
      if ("all" === KK || rK.gameBridge.latest("connectedGame").replay) return PK.map((KK => {
        let [wK] = KK;
        return wK
      }));
      if (null === wK) return [];
      const iK = new Set;
      for (const AK of wK.ids) {
        var pK, aK;
        iK.add(null === (pK = wK.byId[AK]) || void 0 === pK || null === (aK = pK.cosmetics) || void 0 === aK ? void 0 : aK.profileEffect)
      }
      return PK.flatMap((KK => {
        let [wK] = KK;
        return iK.has(wK) ? [wK] : []
      }))
    }

    function LK(KK) {
      var wK;
      const iK = gK(),
        pK = IK(KK, iK).filter((KK => !(0, QK.j)(YK(KK)))),
        aK = null === iK ? void 0 : function(KK) {
          var wK, iK, pK;
          return null === KK.localId ? void 0 : null !== (wK = null === (iK = KK.byId[KK.localId]) || void 0 === iK || null === (pK = iK.cosmetics) || void 0 === pK ? void 0 : pK.profileEffect) && void 0 !== wK ? wK : void 0
        }(iK),
        AK = null !== (wK = pK.find((KK => KK === aK))) && void 0 !== wK ? wK : pK[0];
      return void 0 === AK ? void 0 : PK.findIndex((KK => {
        let [wK] = KK;
        return wK === AK
      }))
    }

    function HK() {
      for (const [KK, [wK]] of PK.entries()) {
        const iK = (0, QK.b)(wK),
          pK = (0, QK.j)(iK) || (0, QK.j)((0, QK.e)(wK)),
          aK = qK(KK);
        if (aK.look === iK ? !pK : !(0, QK.j)(aK.look)) return aK;
        if (!pK) return {
          index: KK,
          look: iK,
          asTile: !0
        }
      }
    }

    function hK() {
      const [KK, wK] = (0, pK.useState)(null), iK = (0, pK.useRef)((() => {})), aK = (0, VK.o)("chat effect", (KK => {
        const pK = "all" === (0, WK.m)("chatWarm") ? "all" : "present",
          aK = (0, VK.m)(Object.values(XK.e), uK, {
            lowPriority: !0
          });
        let AK = "drew",
          rK = null,
          jK = !1,
          RK = !1,
          cK = !1,
          YK = !1,
          gK = !1;
        const hK = () => {
            var KK;
            if (YK) return;
            YK = !0;
            const wK = gK ? AK : 0 === IK(pK).length ? "found no effect worn" : "drew in the join's waits";
            (0, tK.E)("chat effect", wK, performance.now() - (null !== (KK = rK) && void 0 !== KK ? KK : performance.now()))
          },
          NK = () => {
            cK = !1, hK()
          },
          bK = () => {
            const KK = LK(pK);
            if (void 0 !== KK) return {
              line: qK(KK),
              why: "worn"
            };
            const wK = function() {
              const KK = (0, sK.B)(UK.e.get("menuStack"));
              return KK === vK.q.CUSTOMISATION || KK === vK.q.COSMETIC_SHOP || KK === vK.q.SEASON_PASS
            }() ? HK() : void 0;
            return void 0 === wK ? void 0 : {
              line: wK,
              why: "menu"
            }
          },
          CK = () => {
            void 0 !== bK() ? (cK = !0, KK.whenIdle((iK => {
              const pK = bK();
              if (void 0 === pK) return iK(), void NK();
              const {
                line: aK,
                why: AK
              } = pK;
              "menu" === AK && hK();
              const XK = PK[aK.index][0],
                VK = performance.now();
              wK(aK);
              const rK = (0, QK.k)(aK.look);
              KK.afterFrames((() => {
                wK(null), rK(), iK(), gK = !0, YK && (0, tK.d)(XK, performance.now() - VK, AK), CK()
              }))
            }))) : NK()
          };
        iK.current = () => {
          !RK || cK || KK.over() || KK.paused() || CK()
        }, KK.whenShown((() => {
          cK = !1, RK = !1, wK(null), rK ??= performance.now(), aK.then((wK => {
            KK.over() || KK.paused() || RK || (jK || (jK = !0, AK = "decoded" === wK ? "drew" : "drew, its pictures timed out", (0, tK.f)(pK, IK("present"))), RK = !0, iK.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, pK.useEffect)((() => rK.gameBridge.subscribe("players", (() => {
        iK.current()
      }))), []), (0, jK.f)("appManagerUpdated|menuStack", (() => {
        iK.current()
      })), aK && null !== KK ? (0, cK.jsx)(NK, {
        ...KK
      }) : null
    }

    function NK(KK) {
      let {
        index: wK,
        asTile: iK
      } = KK;
      const pK = PK[wK];
      if (void 0 === pK) return null;
      const [, AK] = pK;
      return (0, aK.createPortal)((0, cK.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, cK.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, cK.jsx)(AK, {
            className: iK ? void 0 : "ChatMessageBackground",
            simple: !0
          }), (0, cK.jsx)("div", {
            className: "TextFromServer",
            children: (0, cK.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), (0, RK.f)())
    }
  },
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
  42717: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => ZP
    });
    iK(42714);
    var pK = iK(2616),
      aK = iK(2004),
      AK = iK(59),
      XK = iK(1340),
      VK = iK.n(XK),
      rK = iK(42725),
      QK = iK(1966),
      WK = iK(2713),
      UK = iK(1368);

    function vK() {
      const KK = 2e3,
        [wK, iK] = (0, AK.useState)(null),
        [pK, aK] = (0, AK.useState)(null),
        XK = (0, AK.useRef)(null);
      (0, QK.f)("showBottomMessage", (wK => {
        let {
          message: iK,
          timeoutLength: pK = KK,
          type: AK,
          raised: VK
        } = wK;
        aK({
          message: iK,
          type: AK,
          raised: VK
        }), clearTimeout(XK.current), XK.current = setTimeout((() => {
          aK(null)
        }), pK)
      })), (0, QK.f)("hideBottomMessage", (KK => {
        aK((wK => (null === wK || void 0 === wK ? void 0 : wK.message) === KK ? null : wK))
      })), (0, QK.f)("showPermanentBottomMessage", (KK => {
        iK(KK)
      })), (0, AK.useEffect)((() => ((0, rK.b)((() => {
        iK(null)
      })), () => {
        clearTimeout(XK.current)
      })), []);
      const vK = pK || wK;
      return vK ? (0, UK.jsx)("div", {
        className: VK()("BottomScreenMessage", vK.type, {
          Raised: vK.raised
        }),
        children: (0, UK.jsx)(WK.b, {
          text: vK.message
        })
      }) : null
    }
    var sK = iK(29),
      jK = iK(2742),
      tK = iK(2029),
      RK = iK(5003);

    function cK() {
      let KK;
      const wK = () => {
          clearTimeout(KK), KK = setTimeout((() => {
            jK.gameBridge.latest("connectedGame").replay || (sK.m.OU("kickedForAfk"), jK.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, tK.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        iK = () => {
          clearTimeout(KK)
        };
      return window.addEventListener("focus", iK), window.addEventListener("blur", wK), () => {
        window.removeEventListener("blur", wK), window.removeEventListener("focus", iK), clearTimeout(KK)
      }
    }
    var PK = iK(42729),
      uK = iK(26),
      YK = iK(4996),
      qK = iK(36),
      gK = iK(1496);
    const IK = "SeenSurvivalTouchArm";

    function LK() {
      return (0, UK.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, UK.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const HK = (0, AK.memo)((function() {
      const {
        t: KK
      } = (0, gK.C)(), wK = (0, PK.l)(), [iK, pK] = (0, AK.useState)((() => !qK.f.getItem(IK))), aK = (0, AK.useRef)(0);
      if ((0, AK.useEffect)((() => {
          if (!iK || wK) return;
          qK.f.setItem(IK, !0);
          const KK = performance.now(),
            AK = setTimeout((() => {
              pK(!1)
            }), 9e3 - aK.current);
          return () => {
            clearTimeout(AK), aK.current += performance.now() - KK
          }
        }), [iK, wK]), !iK) return null;
      const XK = [
        ["Stick", KK("controls:touchCardMove")],
        ["Swipe", KK("controls:touchCardLook")],
        ["Hold", KK("controls:touchCardBreak")],
        ["Jump", KK("controls:touchCardJump")]
      ];
      return (0, UK.jsx)("div", {
        className: VK()("TouchControlsCard", {
          Covered: wK
        }),
        children: XK.map((KK => {
          let [wK, iK] = KK;
          return (0, UK.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, UK.jsxs)("div", {
              className: VK()("TouchCardPicture", wK),
              children: [(0, UK.jsx)("div", {
                className: "TouchCardMark"
              }), (0, UK.jsx)(LK, {})]
            }), (0, UK.jsx)("div", {
              children: iK
            })]
          }, wK)
        }))
      })
    }));
    var hK = iK(5781),
      NK = iK(2477),
      bK = iK(4829);

    function CK() {
      var KK;
      const wK = null === (KK = document.querySelector(".JoystickZone")) || void 0 === KK ? void 0 : KK.getBoundingClientRect();
      return wK && wK.width > 0 ? wK : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const DK = (0, AK.memo)((function() {
        const {
          t: KK
        } = (0, gK.C)(), wK = (0, PK.l)();
        (0, hK.b)();
        const [iK, pK] = (0, AK.useState)((() => qK.f.getItem(IK) ? null : "move")), aK = (0, AK.useRef)({
          step: iK,
          covered: wK
        });
        aK.current = {
          step: iK,
          covered: wK
        };
        const XK = null !== iK;
        (0, AK.useEffect)((() => {
          if (XK) return (0, bK.h)()
        }), [XK]), (0, AK.useEffect)((() => {
          if (!XK) return;
          const KK = new Map,
            wK = new Map,
            iK = iK => {
              if (aK.current.covered) return;
              const AK = CK();
              for (const QK of Array.from(iK.changedTouches)) {
                const iK = (XK = AK, VK = QK.clientX, rK = QK.clientY, VK >= XK.left && VK <= XK.right && rK >= XK.top && rK <= XK.bottom);
                wK.set(QK.identifier, {
                  x: QK.clientX,
                  onStick: iK
                }), "break" !== aK.current.step || iK || KK.set(QK.identifier, setTimeout((() => {
                  pK("done")
                }), 700))
              }
              var XK, VK, rK
            },
            AK = KK => {
              for (const iK of Array.from(KK.changedTouches)) {
                const KK = wK.get(iK.identifier);
                void 0 === KK || aK.current.covered || ("move" === aK.current.step && KK.onStick ? pK("look") : "look" === aK.current.step && !KK.onStick && Math.abs(iK.clientX - KK.x) > 30 && pK("break"))
              }
            },
            VK = iK => {
              for (const pK of Array.from(iK.changedTouches)) clearTimeout(KK.get(pK.identifier)), KK.delete(pK.identifier), wK.delete(pK.identifier)
            };
          return document.addEventListener("touchstart", iK, {
            passive: !0
          }), document.addEventListener("touchmove", AK, {
            passive: !0
          }), document.addEventListener("touchend", VK, {
            passive: !0
          }), document.addEventListener("touchcancel", VK, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", iK), document.removeEventListener("touchmove", AK), document.removeEventListener("touchend", VK), document.removeEventListener("touchcancel", VK);
            for (const wK of KK.values()) clearTimeout(wK)
          }
        }), [XK]), (0, AK.useEffect)((() => {
          XK && !wK && qK.f.setItem(IK, !0)
        }), [XK, wK]);
        const [, rK] = (0, AK.useState)(0);
        if ((0, AK.useEffect)((() => {
            if ("move" !== iK) return;
            const KK = setInterval((() => {
              rK((KK => KK + 1))
            }), 500);
            return () => {
              clearInterval(KK)
            }
          }), [iK]), (0, AK.useEffect)((() => {
            if ("done" !== iK) return;
            const KK = setTimeout((() => {
              pK(null)
            }), 2500);
            return () => {
              clearTimeout(KK)
            }
          }), [iK]), null === iK) return null;
        const QK = {
            move: KK("controls:touchCoachMove"),
            look: KK("controls:touchCoachLook"),
            break: KK("controls:touchCoachBreak"),
            done: KK("controls:touchCoachDone")
          } [iK],
          WK = "move" === iK ? function() {
            var KK;
            const wK = null === (KK = document.querySelector(".JoystickBase")) || void 0 === KK ? void 0 : KK.getBoundingClientRect(),
              iK = wK && wK.width > 0 ? wK : CK();
            return {
              left: iK.right + 4 * (0, NK.getRemInPx)(),
              top: iK.top + iK.height / 2
            }
          }() : null;
        return (0, UK.jsxs)("div", {
          className: VK()("TouchControlsCoach", `Step-${iK}`, {
            Covered: wK
          }),
          children: ["done" !== iK && (0, UK.jsxs)("div", {
            className: "TouchCoachTarget",
            style: WK ? {
              left: WK.left,
              top: WK.top
            } : void 0,
            children: ["move" !== iK && (0, UK.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, UK.jsx)(LK, {})]
          }), (0, UK.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== iK && (0, UK.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(iK) + 1, "/3"
              ]
            }), QK]
          })]
        })
      })),
      JK = (0, AK.memo)((function() {
        const KK = (0, YK.h)("survivalOnboarding"),
          {
            isTouchScreen: wK
          } = (0, uK.t)(["isTouchScreen"]);
        return KK ? (0, UK.jsxs)(UK.Fragment, {
          children: [wK && "coach" === KK.touch && (0, UK.jsx)(DK, {}), wK && "card" === KK.touch && (0, UK.jsx)(HK, {})]
        }) : null
      }));
    var MK = iK(2908);

    function OK(KK) {
      let {
        goals: wK
      } = KK;
      const {
        t: iK
      } = (0, gK.C)(), {
        steps: pK,
        current: aK
      } = wK, AK = pK.filter((KK => KK.done)).length, XK = pK[aK];
      return (0, UK.jsxs)("div", {
        className: VK()("StarterGoalsCard", {
          AllDone: void 0 === XK
        }),
        children: [(0, UK.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, UK.jsx)("span", {
            children: iK("classicGame:starterGoalsTitle")
          }), (0, UK.jsxs)("span", {
            children: [AK, "/", pK.length]
          })]
        }), XK && (0, UK.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, UK.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, UK.jsx)(MK.e, {
              itemName: XK.icon,
              amount: 0
            })
          }), (0, UK.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, UK.jsx)("div", {
              children: iK(XK.textKey)
            }), (0, UK.jsx)("div", {
              className: "StarterGoalsHint",
              children: iK(XK.hintKey)
            })]
          })]
        }, XK.textKey)]
      })
    }
    var dK = iK(1884);
    const fK = (0, AK.memo)((function() {
      return (0, hK.b)(), (0, UK.jsx)(eK, {})
    }));
    class eK extends AK.Component {
      constructor(KK) {
        super(KK), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = sK.m.subscribe("TopRightHelper", (KK => {
          this.showQueue.push(KK), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        sK.m.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(KK, wK) {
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
        let KK, wK, iK, pK, aK, AK = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, KK = "slideIn") : "slideOut" === this.state.currState ? KK = "slideOut" : null === this.currMessage && (AK = !1), this.currMessage) {
          const AK = this.currMessage.color || "rgb(102, 102, 102)";
          wK = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === KK ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, iK = {
            backgroundColor: AK
          }, pK = {
            animation: "2s " + ("slideOut" === KK ? "CloseNotification" : "ExpandNotification")
          }, aK = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === KK ? "textDisappear" : "textAppear")
          }
        }
        return AK ? (0, UK.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...wK
          },
          children: [(0, UK.jsx)("div", {
            className: "LeftSide",
            style: iK,
            children: (0, UK.jsx)(dK.b, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, UK.jsx)("div", {
            className: "RightSide",
            style: pK,
            children: (0, UK.jsx)("div", {
              className: "HelperText",
              style: aK,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var oK = iK(4756),
      FK = iK(11174),
      ZK = iK(3011),
      xK = iK(13875),
      yK = iK(7103),
      zK = iK(146),
      SK = iK(438),
      mK = iK(2916),
      TK = iK(2796);
    const GK = -2;
    var EK = iK(39805),
      kK = iK(1904);
    const lK = (KK, wK) => (null === KK || void 0 === KK ? void 0 : KK.idx) === wK ? KK.amount : null,
      nK = (KK, wK) => {
        let iK = KK,
          pK = !1;
        for (const aK of wK) null !== aK && (pK = !0, iK > 0 && (iK -= aK));
        return {
          displayedAmt: iK,
          shown: !pK || iK > 0
        }
      };
    const BK = KK => {
      let {
        idx: wK
      } = KK;
      return (0, kK.A)() ? null : (0, UK.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: wK < 9 ? wK + 1 : 0
      })
    };

    function Kw(KK) {
      let {
        idx: wK,
        draggedInfo: iK,
        specialItemInfo: pK,
        craftFlyHoldbackInfo: aK,
        ...AK
      } = KK;
      const XK = wK === GK ? pK : null;
      return (0, UK.jsx)(ww, {
        idx: wK,
        draggedHeld: lK(iK, wK),
        specialHeld: lK(pK, wK),
        craftHeld: lK(aK, wK),
        specialName: null === XK || void 0 === XK ? void 0 : XK.name,
        specialAmount: null === XK || void 0 === XK ? void 0 : XK.amount,
        specialAttributes: null === XK || void 0 === XK ? void 0 : XK.attributes,
        ...AK
      })
    }
    const ww = (0, AK.memo)((function(KK) {
      var wK, iK, pK;
      let {
        idx: aK,
        setHovered: AK,
        pointerDown: XK,
        pointerUp: rK,
        draggedHeld: QK,
        specialHeld: WK,
        craftHeld: vK,
        specialName: sK,
        specialAmount: tK,
        specialAttributes: RK,
        defaultIconB64: cK = null,
        variation: PK,
        isSelected: uK = !1,
        hotbarHighlighted: YK = !1,
        hoverDisabled: qK = !1,
        showNumber: gK = !1,
        showNewDot: IK = !1
      } = KK;
      const LK = (0, TK.h)("inventory", (KK => aK === GK ? null : (0, EK.j)(KK, aK)));
      let HK, hK, NK, bK;
      if (aK === GK) void 0 !== sK && (HK = sK, NK = tK, bK = RK);
      else if (LK) {
        var CK;
        HK = LK.name, hK = LK.icon, NK = null !== (CK = LK.amount) && void 0 !== CK ? CK : 0, bK = LK.attributes
      }
      const DK = null === (wK = bK) || void 0 === wK || null === (iK = wK.customAttributes) || void 0 === iK ? void 0 : iK.enchantmentTier,
        JK = (0, mK.k)(bK),
        {
          displayedAmt: OK,
          shown: dK
        } = nK(NK, [QK, WK, vK]),
        fK = HK && dK,
        eK = void 0 !== PK && function(KK, wK) {
          const {
            enchantable: iK,
            salvageable: pK
          } = jK.gameBridge.latest("stationItems");
          return "Enchanting Table" === KK ? !0 === iK[wK] : "Salvaging Table" === KK && !0 === pK[wK]
        }(PK, HK);
      return (0, UK.jsxs)("div", {
        className: VK()("InvenItem", {
          Highlighted: fK && eK,
          Selected: uK,
          HotbarHighlighted: YK,
          HoverDisabled: qK
        }),
        onPointerEnter: () => {
          null === AK || void 0 === AK || AK(!0)
        },
        onPointerLeave: () => {
          null === AK || void 0 === AK || AK(!1)
        },
        onPointerDown: XK,
        onPointerUp: rK,
        "data-inven-idx": aK,
        children: [fK && (0, UK.jsx)(MK.e, {
          itemName: null !== (pK = hK) && void 0 !== pK ? pK : HK,
          amount: OK,
          enchantmentTier: DK,
          bar: JK
        }), fK && IK && (0, UK.jsx)("div", {
          className: "InvenItemNewDot"
        }), gK && (0, UK.jsx)(BK, {
          idx: aK
        }), cK && !fK && (0, UK.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${cK})`
          }
        })]
      })
    }));
    var iw = iK(13689),
      pw = iK(42746);

    function aw(KK) {
      var wK, iK, pK, aK;
      let {
        slotIdx: XK
      } = KK;
      const rK = (0, TK.h)("hotbar", (KK => {
          var wK;
          return null !== (wK = KK.items[XK]) && void 0 !== wK ? wK : null
        })),
        vK = (0, TK.h)("hotbar", (KK => KK.ammo)),
        sK = (0, YK.d)("maxAuraLevel"),
        jK = (0, yK.i)(),
        tK = (0, oK.e)(),
        RK = (0, AK.useMemo)((() => {
          if (rK) {
            var KK, wK, iK, pK;
            const VK = rK.displayName,
              QK = [],
              WK = Array.isArray(VK) ? VK : [VK],
              UK = {
                fontStyle: null !== (KK = rK.attributes.customAttributes) && void 0 !== KK && KK.author ? "italic" : "normal"
              };
            for (const KK of WK) KK.str ? QK.push(KK) : QK.push({
              str: KK,
              style: UK
            });
            if (null !== (wK = rK.attributes.customAttributes) && void 0 !== wK && wK.enchantments) {
              QK.push(" ");
              const KK = Object.entries(rK.attributes.customAttributes.enchantments).sort(((KK, wK) => wK[1] - KK[1])),
                wK = rK.attributes.customAttributes.enchantmentData;
              for (const [iK, pK] of KK) {
                var aK, AK;
                const KK = null !== (aK = null === wK || void 0 === wK || null === (AK = wK[iK]) || void 0 === AK ? void 0 : AK.icon) && void 0 !== aK ? aK : `${iK} Enchantment`;
                var XK;
                if (pK < 4)
                  for (let wK = 0; wK < pK; wK++) QK.push({
                    icon: KK,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else QK.push({
                  icon: KK,
                  style: {
                    fontSize: "1.5em"
                  }
                }), QK.push(null !== (XK = (0, zK.A)(pK)) && void 0 !== XK ? XK : pK.toString())
              }
            }
            return {
              displayName: QK,
              enchantmentTier: null !== (iK = null === (pK = rK.attributes.customAttributes) || void 0 === pK ? void 0 : pK.enchantmentTier) && void 0 !== iK ? iK : null
            }
          }
          return {
            displayName: null,
            enchantmentTier: null
          }
        }), [null === rK || void 0 === rK ? void 0 : rK.name, XK, null === rK || void 0 === rK ? void 0 : rK.instance, null === rK || void 0 === rK ? void 0 : rK.displayName]),
        {
          displayName: cK,
          enchantmentTier: PK
        } = RK,
        [uK, qK] = (0, AK.useState)(null);
      (0, AK.useEffect)((() => {
        var KK;
        if (void 0 !== (null === rK || void 0 === rK || null === (KK = rK.attributes.customAttributes) || void 0 === KK ? void 0 : KK.shotsLeft)) return;
        const wK = setTimeout((() => {
          qK(RK)
        }), 2e3);
        return () => {
          clearTimeout(wK)
        }
      }), [RK]);
      const gK = null === rK || void 0 === rK || null === (wK = rK.attributes.customAttributes) || void 0 === wK ? void 0 : wK.shotsLeft,
        IK = void 0 === gK ? null : (0, UK.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${gK}|${rK.requiresAmmo?`${vK}x${rK.clipSize}`:rK.clipSize}`
        }),
        LK = (0, iw.i)();
      (0, QK.f)(pw.g, tK);
      const HK = rK && null !== (iK = null === (pK = (0, pw.n)()) || void 0 === pK ? void 0 : pK(rK)) && void 0 !== iK ? iK : null;
      return (0, UK.jsx)(UK.Fragment, {
        children: RK === uK || !rK || LK.showing || jK ? null : (0, UK.jsxs)("div", {
          className: VK()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === sK,
            Enchanted: null !== PK
          }),
          style: {
            "--enchantmentColour": null !== (aK = zK.bb[PK]) && void 0 !== aK ? aK : zK.bb.None,
            "--duration": PK ? (0, zK.$)(PK) + "s" : void 0
          },
          children: [HK, null === HK && PK && (0, UK.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, UK.jsx)(WK.b, {
              text: cK
            }), IK]
          }), null === HK && (0, UK.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, UK.jsx)(WK.b, {
              text: cK
            }), IK]
          })]
        })
      })
    }
    let Aw = 0;

    function Xw() {
      return Aw += 1, Aw
    }

    function Vw(KK, wK) {
      let iK = 0;
      for (const pK of KK) "ingredient" !== pK.kind && pK.cr === wK && (iK += pK.amount);
      return iK > 0 ? {
        idx: wK,
        amount: iK
      } : null
    }

    function rw(KK) {
      var wK, iK;
      let {
        anim: pK,
        onComplete: aK
      } = KK;
      const XK = null !== (wK = pK.delayMs) && void 0 !== wK ? wK : 0,
        rK = null !== (iK = pK.durationMs) && void 0 !== iK ? iK : 350,
        [QK, WK] = (0, AK.useState)(pK.from),
        [vK, sK] = (0, AK.useState)(0 === XK),
        [jK, tK] = (0, AK.useState)(!1),
        RK = (0, AK.useRef)(!1);
      return (0, AK.useEffect)((() => {
        let KK, wK;
        const iK = () => {
            RK.current = !0, sK(!0), KK = requestAnimationFrame((() => {
              wK = requestAnimationFrame((() => {
                WK({
                  x: pK.to.x,
                  y: pK.to.y
                }), tK(!0)
              }))
            }))
          },
          AK = RK.current ? 0 : XK;
        let VK;
        AK > 0 ? VK = setTimeout(iK, AK) : iK();
        const QK = setTimeout((() => {
          aK(pK.id)
        }), AK + rK + 50);
        return () => {
          clearTimeout(VK), cancelAnimationFrame(KK), cancelAnimationFrame(wK), clearTimeout(QK)
        }
      }), [pK.id, pK.to.x, pK.to.y, aK, XK, rK]), (0, UK.jsx)("div", {
        className: VK()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === pK.kind,
          Waiting: !vK,
          Arrived: jK
        }),
        style: {
          left: QK.x,
          top: QK.y,
          "--fly-duration": `${rK}ms`
        },
        children: (0, UK.jsx)(MK.e, {
          itemName: pK.itemName,
          amount: pK.amount
        })
      })
    }
    var Qw = iK(1342),
      Ww = iK(1353),
      Uw = iK(430),
      vw = iK(8487),
      sw = iK(8478),
      jw = iK(5157),
      tw = iK(7061),
      Rw = iK(8465),
      Pw = iK(8427),
      uw = iK(8476);
    var Yw = iK(8438),
      qw = iK(1388);
    const gw = "--touch-hotbar-moved-keys-reach";

    function Iw(KK) {
      var wK, iK, pK;
      const aK = KK.documentElement,
        AK = aK.classList,
        XK = null === (wK = KK.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === wK ? void 0 : wK.closest(".BottomMiddleElements"),
        VK = KK.querySelector(".EntireInventoryWrapper"),
        rK = null === VK || void 0 === VK ? void 0 : VK.querySelector(".Inventory");
      if (!AK.contains("TouchHotbar") || !AK.contains("TouchHotbarKeysAbove") || !Rw.n.some((KK => AK.contains(KK))) || null === XK || void 0 === XK || !XK.classList.contains("TouchInventoryOpen") || !VK || !rK || !1 !== (null === (iK = KK.defaultView) || void 0 === iK || null === (pK = iK.matchMedia) || void 0 === pK ? void 0 : pK.call(iK, qw.f).matches)) return void aK.style.removeProperty(gw);
      const QK = aK.style.getPropertyValue(gw);
      aK.style.setProperty(gw, "0px");
      const WK = rK.getBoundingClientRect();
      if (0 === WK.width) return void("" === QK ? aK.style.removeProperty(gw) : aK.style.setProperty(gw, QK));
      const UK = Array.from(XK.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        vK = UK.filter((KK => KK.hasAttribute("data-pressing"))).map((KK => {
          const wK = KK.style.transform;
          return KK.style.transform = "none", {
            key: KK,
            own: wK
          }
        })),
        sK = UK.map(Yw.d).filter((KK => null !== KK));
      for (const {
          key: jK,
          own: tK
        }
        of vK) jK.style.transform = tK;
      aK.style.setProperty(gw, `${function(KK,wK,iK){const pK=KK.filter((KK=>KK.left<wK.right+Rw.e&&KK.right>wK.left-Rw.e));if(0===pK.length)return 0;const aK=Math.min(...pK.map((KK=>KK.top)));return Math.max(0,Math.ceil(iK-aK))}(sK,WK,VK.getBoundingClientRect().bottom)}px`)
    }
    var Lw = iK(1583),
      Hw = iK(2319),
      hw = iK(39835),
      Nw = iK(39816),
      bw = iK(5036);
    const Cw = new Set(["inventory", "ironChestPasskeyInput"]);
    var Dw = iK(7251),
      Jw = iK(3036);
    const Mw = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      Ow = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let dw = null;

    function fw() {
      var KK, wK;
      return null !== (KK = null === (wK = dw) || void 0 === wK ? void 0 : wK.state) && void 0 !== KK ? KK : null
    }

    function ew(KK) {
      const wK = function(KK) {
          return Ow.flatMap((wK => {
            if ("draggedInfo" !== wK && "specialItemInfo" !== wK) return [KK[wK]];
            const iK = KK[wK];
            return [iK, ...Mw.map((KK => null === iK || void 0 === iK ? void 0 : iK[KK]))]
          }))
        }(KK),
        iK = null === dw || (pK = dw.key, aK = wK, !pK.every(((KK, wK) => Object.is(KK, aK[wK]))));
      var pK, aK;
      dw = {
        state: KK,
        key: wK
      }, iK && sK.m.OU("inventoryDraggedItemUpdated", KK)
    }

    function ow() {
      dw = null
    }
    const Fw = (0, AK.memo)((function() {
        const [KK, wK] = (0, AK.useState)(0), iK = (0, YK.h)("useFullInventory"), pK = (0, YK.d)("highlightedHotbarSlots"), {
          isTouchScreen: aK,
          deathScreenShown: XK
        } = (0, uK.t)(["isTouchScreen", "deathScreenShown"]), rK = (0, Qw.p)(), WK = null !== rK && "inventory" !== rK, vK = (0, Jw.d)(), sK = function(KK, wK, iK) {
          return KK && !wK && !iK
        }(XK, vK, (0, Dw.l)()), tK = (0, sw.n)(), RK = aK && "above" === tK;
        (0, vw.b)(aK, tK, iK);
        const [cK, PK] = (0, FK.b)("changedHotbarUsingNumkeys", !0), qK = (0, TK.h)("hotbar", (KK => KK.selectedSlot)), gK = null !== qK && void 0 !== qK ? qK : KK, IK = (0, yK.n)(), LK = (0, oK.e)(), HK = (0, AK.useRef)(fw()), hK = (0, QK.i)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, QK.f)("inventoryDraggedItemUpdated", (KK => {
          HK.current = KK, LK()
        })), (0, AK.useEffect)((() => {
          const KK = fw();
          KK !== HK.current && (HK.current = KK, LK())
        }), [LK]), (0, TK.c)("hotbarScrolled", (KK => {
          null === qK && bK(KK)
        })), (0, TK.c)("hotbarSlotRequested", (KK => {
          NK(KK), PK(!1)
        })), (0, TK.c)("numberKeyPressed", (() => {
          PK(!1)
        })), (0, TK.c)("hotbarDropRequested", (KK => {
          if (IK) return;
          const wK = jK.gameBridge.latest("hotbar").items[gK];
          if (wK) {
            var iK;
            const pK = KK && null !== (iK = wK.amount) && void 0 !== iK ? iK : 1;
            jK.gameBridge.send("removeInventoryItem", {
              slot: gK,
              amount: pK,
              drop: !0
            })
          }
        }));
        const NK = KK => {
            jK.gameBridge.send("selectHotbarSlot", KK), wK(KK)
          },
          bK = KK => {
            IK || NK((gK + KK + Uw.j) % Uw.j)
          };
        let CK, DK = null,
          JK = null,
          MK = KK => KK => {},
          OK = KK => wK => {
            IK || NK(KK)
          },
          dK = KK => KK => {},
          fK = [];
        if (vK) {
          var eK;
          const KK = HK.current;
          if (null === KK || void 0 === KK || !KK.setHovered) return (0, UK.jsx)("div", {
            className: VK()("HotBarContainer", {
              Touch: aK,
              KeysAbove: RK
            }),
            children: (0, UK.jsx)("div", {
              className: "HotBar"
            })
          });
          DK = KK.draggedInfo, JK = KK.specialItemInfo, MK = KK.setHovered, OK = KK.pointerDown, dK = KK.pointerUp, CK = KK.variation, fK = null !== (eK = KK.craftFlyAnims) && void 0 !== eK ? eK : []
        }
        return (0, UK.jsxs)("div", {
          className: VK()("HotBarContainer", {
            Touch: aK,
            PopupOpen: aK && WK,
            KeysAbove: RK
          }),
          children: [(0, UK.jsxs)("div", {
            className: VK()("HotBar", {
              HoverDisabled: hK
            }),
            children: [aK && (0, UK.jsx)(Zw, {
              useFullInventory: iK,
              inventoryOpen: vK,
              bagHidden: sK
            }), !aK && (0, UK.jsxs)(UK.Fragment, {
              children: [(0, UK.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, UK.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, UK.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((KK, wK) => (0, UK.jsx)(Kw, {
                idx: wK,
                draggedInfo: DK,
                specialItemInfo: JK,
                craftFlyHoldbackInfo: Vw(fK, wK),
                setHovered: MK(wK),
                pointerDown: OK(wK),
                pointerUp: dK(wK),
                variation: CK,
                isSelected: wK === gK,
                hotbarHighlighted: !0 === (null === pK || void 0 === pK ? void 0 : pK.includes(wK)),
                hoverDisabled: hK,
                showNumber: cK && !aK
              }, wK)))
            }), !aK && (0, UK.jsxs)(UK.Fragment, {
              children: [(0, UK.jsx)("div", {
                className: "HotBarFiller"
              }), (0, UK.jsxs)("div", {
                className: VK()("HotBarBagStack", {
                  NoBag: !iK
                }),
                children: [(0, UK.jsx)(xw, {
                  holdingItem: null !== DK
                }), (0, UK.jsx)("div", {
                  className: VK()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !iK || sK
                  }),
                  onPointerDown: Sw,
                  children: (0, UK.jsx)(mw, {})
                })]
              })]
            })]
          }), (0, UK.jsx)(aw, {
            slotIdx: gK
          })]
        })
      })),
      Zw = (0, AK.memo)((function(KK) {
        let {
          useFullInventory: wK,
          inventoryOpen: iK,
          bagHidden: pK
        } = KK;
        const aK = (0, YK.d)("maxAuraLevel"),
          XK = (0, AK.useRef)(null),
          rK = (0, yK.k)(),
          QK = (0, xK.d)() && !rK;
        return (0, vw.e)(XK, QK, iK),
          function(KK, wK, iK) {
            (0, AK.useLayoutEffect)((() => {
              var wK;
              const pK = null === (wK = KK.current) || void 0 === wK ? void 0 : wK.closest(".BottomMiddleElements");
              if (!pK || iK) return;
              const aK = document.querySelector(uw.h),
                AK = document.querySelector(uw.e),
                XK = new ResizeObserver((() => {
                  jK(!1)
                }));
              let VK = "";
              const rK = new MutationObserver((KK => {
                  const wK = (0, uw.o)(KK[0].target);
                  wK !== VK && (VK = wK, jK(!1))
                })),
                QK = new MutationObserver((() => {
                  jK(!1)
                })),
                WK = () => {
                  XK.disconnect(), rK.disconnect(), QK.disconnect();
                  const KK = document.querySelector(uw.f);
                  KK && QK.observe(KK, {
                    childList: !0
                  });
                  const wK = document.querySelector(".JoystickZone"),
                    iK = null === wK || void 0 === wK ? void 0 : wK.querySelector(".Joystick");
                  iK && (VK = (0, uw.o)(iK), rK.observe(iK, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const aK of [wK, document.querySelector(".BottomRightElements"), pK, pK.querySelector(".HotBarGameItemsContainer"), ...(0, Rw.I)(pK), ...pK.querySelectorAll(Rw.l), ...document.querySelectorAll(uw.j), KK]) aK && XK.observe(aK)
                };
              let UK = null,
                vK = !1;
              const jK = KK => {
                  vK ||= KK, UK ??= requestAnimationFrame((() => {
                    UK = null, vK && (vK = !1, WK()), (0, Pw.i)(document)
                  }))
                },
                tK = new MutationObserver((() => {
                  jK(!0)
                }));
              tK.observe(pK, {
                childList: !0
              });
              for (const KK of (0, Rw.L)(pK)) tK.observe(KK, {
                childList: !0,
                subtree: !0
              });
              tK.observe(aK, {
                childList: !0,
                subtree: !0
              }), tK.observe(AK, {
                childList: !0
              }), (0, Pw.i)(document), WK();
              const RK = () => {
                  jK(!0)
                },
                cK = [(0, sK.o)(jw.g, RK), (0, sK.o)(tw.d, RK)],
                PK = new MutationObserver((() => {
                  jK(!1)
                }));
              return KK.current && PK.observe(KK.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                PK.disconnect(), null !== UK && cancelAnimationFrame(UK), XK.disconnect(), rK.disconnect(), QK.disconnect(), tK.disconnect();
                for (const KK of cK) KK()
              }
            }), [KK, wK, iK])
          }(XK, QK, iK),
          function(KK, wK) {
            (0, AK.useLayoutEffect)((() => {
              if (!wK || !KK.current) return;
              const iK = new ResizeObserver((() => {
                VK()
              }));
              let pK = null;
              const aK = () => {
                const KK = document.querySelector(".EntireInventoryWrapper .Inventory");
                return KK && KK !== pK && (pK = KK, iK.observe(KK)), null !== KK
              };
              let AK = null,
                XK = 0;
              const VK = () => {
                AK ??= requestAnimationFrame((() => {
                  AK = null;
                  const KK = aK();
                  Iw(document), !KK && ++XK < 60 && VK()
                }))
              };
              aK(), Iw(document), VK(), iK.observe(KK.current), window.addEventListener("resize", VK);
              const rK = [(0, sK.o)(jw.g, VK), (0, sK.o)(tw.d, VK)];
              return () => {
                iK.disconnect(), window.removeEventListener("resize", VK);
                for (const KK of rK) KK();
                null !== AK && cancelAnimationFrame(AK), document.documentElement.style.removeProperty(gw)
              }
            }), [KK, wK])
          }(XK, iK), (0, UK.jsxs)("div", {
            ref: XK,
            className: VK()("TouchInventoryKeys", {
              NoAuraBar: 0 === aK,
              InventoryOpen: iK
            }),
            children: [(0, UK.jsx)(xw, {
              touchKey: !0
            }), (0, UK.jsx)("div", {
              className: VK()("TouchInventoryKey BagKey", {
                Hidden: !wK,
                HiddenByDeathScreen: pK
              }),
              ...Lw.c,
              children: (0, UK.jsx)(mw, {
                touchKey: !0
              })
            })]
          })
      })),
      xw = (0, AK.memo)((function(KK) {
        var wK, iK;
        let {
          touchKey: pK = !1,
          holdingItem: aK = !1
        } = KK;
        const AK = (0, xK.d)(),
          XK = (0, yK.k)(),
          rK = (0, hw.c)(),
          QK = pK && null !== (wK = null === rK || void 0 === rK ? void 0 : rK.opens) && void 0 !== wK ? wK : null;
        return (0, UK.jsx)("div", {
          className: pK ? VK()("TouchInventoryKey ShopKey", {
            Hidden: !AK || XK,
            ShopKeyGlow: null !== QK
          }) : VK()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !AK
          }),
          ...pK ? Lw.c : {},
          children: (0, UK.jsx)(ZK.d, {
            icon: (0, zK.Ob)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            clickSound: aK ? "off" : "on",
            onClick: () => {
              aK || (null !== QK ? sK.m.OU(Nw.n, QK) : AK && Qw.h.openPage(SK.q.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (iK = null === rK || void 0 === rK ? void 0 : rK.goldDot) && void 0 !== iK ? iK : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function yw(KK) {
      let {
        player: wK
      } = KK;
      return wK.some((KK => null !== KK && zK.qc.includes(KK.name)))
    }

    function zw(KK) {
      KK.creative || qK.f.getItem("LogInInventoryRedDotTutorialComplete") || (yw(KK) ? (sK.m.OU("RedDotOpenInventoryIcon", !0), sK.m.OU("TouchTutorialOpenInventoryIcon", !0)) : (sK.m.OU("RedDotOpenInventoryIcon", !1), sK.m.OU("TouchTutorialOpenInventoryIcon", !1)))
    }

    function Sw() {
      (0, Hw.p)(), Qw.h.toggleDialog("inventory")
    }
    const mw = (0, AK.memo)((function(KK) {
      let {
        touchKey: wK = !1
      } = KK;
      return (0, AK.useEffect)((() => {
        (0, yK.e)() || zw(jK.gameBridge.latest("inventory"))
      }), []), (0, TK.c)("inventory", (KK => {
        (0, yK.e)() || zw(KK)
      })), (0, QK.f)("appManagerUpdated|menuStack", (KK => {
        "inventory" === (0, Ww.z)(KK) && !(0, yK.e)() && yw(jK.gameBridge.latest("inventory")) && (qK.f.setItem("LogInInventoryRedDotTutorialComplete", !0), sK.m.OU("RedDotOpenInventoryIcon", !1), sK.m.OU("TouchTutorialOpenInventoryIcon", !1))
      })), wK ? (0, UK.jsx)(ZK.d, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          Qw.h.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, UK.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: Sw,
        children: (0, UK.jsx)(ZK.d, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: KK => {
            Sw(), KK.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var Tw = iK(6492),
      Gw = iK(1921);
    const Ew = (0, Gw.h)((KK => KK.PadSneakChip));

    function kw(KK) {
      const [wK, iK, pK] = function(KK) {
        const wK = parseInt(KK.substring(1), 16),
          iK = (wK >> 16) / 255,
          pK = (wK >> 8 & 255) / 255,
          aK = (255 & wK) / 255,
          AK = Math.max(iK, pK, aK),
          XK = Math.min(iK, pK, aK),
          VK = (AK + XK) / 2,
          rK = AK - XK;
        if (0 === rK) return [0, 0, VK];
        const QK = rK / (1 - Math.abs(2 * VK - 1));
        let WK;
        WK = AK === iK ? (pK - aK) / rK % 6 : AK === pK ? (aK - iK) / rK + 2 : (iK - pK) / rK + 4;
        return [(60 * WK + 360) % 360, QK, VK]
      }(KK), aK = 0 === iK ? 0 : Math.min(.6, iK + .03), AK = pK > .5 ? -1 : 1, XK = lw(pK + .09 * AK);
      return {
        panel: KK,
        slot: nw(wK, aK, XK),
        slotSelected: nw(wK, aK, lw(XK + .2 * AK)),
        slotUnavailable: nw(wK, aK, lw(pK + -.1 * AK))
      }
    }

    function lw(KK) {
      return Math.min(1, Math.max(0, KK))
    }

    function nw(KK, wK, iK) {
      const pK = (1 - Math.abs(2 * iK - 1)) * wK,
        aK = pK * (1 - Math.abs(KK / 60 % 2 - 1)),
        AK = iK - pK / 2;
      let XK;
      return XK = KK < 60 ? [pK, aK, 0] : KK < 120 ? [aK, pK, 0] : KK < 180 ? [0, pK, aK] : KK < 240 ? [0, aK, pK] : KK < 300 ? [aK, 0, pK] : [pK, 0, aK], "#" + XK.map((KK => function(KK) {
        return Math.round(255 * KK).toString(16).padStart(2, "0")
      }(KK + AK))).join("")
    }
    var Bw = iK(5008),
      Ki = iK(39736),
      wi = iK(39744);

    function ii() {
      (0, AK.useEffect)((() => function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          iK = null,
          pK = -1 / 0,
          aK = null;
        const AK = () => {
          aK = null;
          const AK = (0, Ki.f)((0, wi.c)());
          AK !== iK && (iK = AK, pK = wK(), KK(AK))
        };
        AK();
        const XK = (0, wi.i)((() => {
          null === aK && (aK = setTimeout(AK, Math.max(0, pK + 500 - wK())))
        }));
        return () => {
          XK(), null !== aK && (clearTimeout(aK), aK = null)
        }
      }((KK => {
        jK.gameBridge.send("setServerCookie", {
          key: Bw.b,
          value: KK
        })
      }))), [])
    }
    var ai = iK(42751),
      Ai = iK.n(ai),
      Xi = iK(7692),
      Vi = iK(96),
      ri = iK(732),
      Qi = iK(2190),
      Wi = iK(2344),
      Ui = iK(2733),
      vi = iK(3021),
      si = iK(3886),
      ji = iK(42758),
      ti = iK(4768),
      Ri = iK(1998);

    function ci(KK, wK) {
      for (let iK = 0; iK < KK.length; iK++)
        if (KK[iK].identifier === wK) return KK[iK];
      return null
    }

    function Pi(KK, wK) {
      return null !== ci(KK, wK)
    }
    var ui = iK(7617),
      Yi = iK(1594);
    const qi = ["touchstart", "touchend", "touchcancel"];
    const gi = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = KK => {
          this.touchesDown = KK.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const KK of qi) window.addEventListener(KK, this.countTouches, {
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
          x: KK,
          y: wK,
          viewportTop: iK,
          viewportLeft: pK
        } = this.saved, aK = window.visualViewport;
        if (window.scrollX === KK && window.scrollY === wK && aK.offsetTop === iK && aK.offsetLeft === pK || window.scrollTo(KK, wK), this.settled) {
          this.saved = null, this.settled = !1;
          for (const KK of qi) window.removeEventListener(KK, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    ui.c.onRelease((() => {
      gi.keyboardSettled()
    }));
    var Ii = iK(13793),
      Li = iK(13785),
      Hi = iK(1135);

    function Ni() {
      const {
        t: KK
      } = (0, gK.C)(), [wK, iK] = (0, AK.useState)(!1), [pK, aK] = (0, AK.useState)(0), [XK, rK] = (0, AK.useState)(null), QK = (0, AK.useRef)(null), WK = (0, AK.useRef)(null), vK = (0, Ii.t)(), sK = (0, Ii.p)();
      (0, AK.useEffect)((() => {
        if (!wK) return;
        const KK = KK => {
          var wK;
          KK.target instanceof Node && null !== (wK = QK.current) && void 0 !== wK && wK.contains(KK.target) || iK(!1)
        };
        return document.addEventListener("pointerdown", KK, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", KK, {
            capture: !0
          })
        }
      }), [wK]), (0, AK.useEffect)((() => {
        const KK = pK - performance.now();
        if (!wK || KK <= 0) return;
        const iK = setTimeout((() => {
          aK(0)
        }), KK);
        return () => {
          clearTimeout(iK)
        }
      }), [wK, pK]), (0, AK.useLayoutEffect)((() => {
        var KK;
        const iK = WK.current,
          pK = QK.current;
        if (!wK || !iK || !pK) return void rK(null);
        const aK = () => {
          const KK = pK.getBoundingClientRect(),
            wK = window.innerWidth - 8 - KK.left;
          iK.style.maxWidth = `${wK>=256?wK:window.innerWidth-16}px`;
          const aK = Math.max(8, Math.min(KK.left, window.innerWidth - 8 - iK.offsetWidth));
          rK({
            above: KK.bottom + iK.offsetHeight + 8 > window.innerHeight && KK.top > window.innerHeight - KK.bottom,
            shiftPx: aK - KK.left
          })
        };
        aK();
        const AK = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(aK);
        null === AK || void 0 === AK || AK.observe(null !== (KK = pK.closest(".Chat")) && void 0 !== KK ? KK : pK);
        const XK = (0, Hi.p)(aK);
        return () => {
          null === AK || void 0 === AK || AK.disconnect(), XK()
        }
      }), [wK]);
      const jK = pK > performance.now();
      return (0, UK.jsxs)("div", {
        ref: QK,
        className: "QuickChat",
        children: [(0, UK.jsx)("button", {
          type: "button",
          className: VK()("QuickChatIconWrapper SmallTextLight", {
            Open: wK
          }),
          "aria-label": KK("touchKeys:quickChat"),
          "aria-expanded": wK,
          ...(0, Ri.g)((() => {
            iK(!wK), aK(Li.m.nextClaimMs())
          }), "pointerup"),
          children: (0, UK.jsx)(dK.b, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), wK && (0, UK.jsx)("div", {
          ref: WK,
          className: VK()("QuickChatMenu", {
            Above: null === XK || void 0 === XK ? void 0 : XK.above
          }),
          style: {
            left: (null === XK || void 0 === XK ? void 0 : XK.shiftPx) || void 0
          },
          role: "menu",
          children: vK.map(((KK, wK) => (0, UK.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: VK()("QuickChatPhrase SmallTextLight", {
              Waiting: jK
            }),
            "data-replay-mask-text": void 0 !== sK[Li.i[wK]] || void 0,
            "aria-disabled": jK,
            ...(0, Ri.g)((() => {
              var wK;
              Li.m.claim(performance.now()) ? (iK(!1), null === (wK = (0, Wi.d)()) || void 0 === wK || wK.sendLine(KK)) : aK(Li.m.nextClaimMs())
            }), "pointerup"),
            children: (0, UK.jsx)("span", {
              className: "QuickChatPhraseText",
              children: KK
            })
          }, Li.i[wK])))
        })]
      })
    }
    var bi = iK(42792),
      Ci = iK(3493),
      Di = iK(4986),
      Ji = iK(40011),
      Mi = iK(4765);
    const Oi = "data-at-scroll-origin";
    class di {
      constructor(KK, wK) {
        this.list = KK, this.held = wK, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.width = null, this.columnWidth = 0, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readPosition()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }, this.Mq = KK => {
          let wK = !1;
          for (const {
              target: iK,
              contentRect: pK
            }
            of KK) iK === this.list ? (wK ||= 0 === this.width, this.width = pK.width) : (wK ||= pK.width < this.columnWidth && (this.atNewest || this.sliding), this.columnWidth = pK.width);
          wK && !this.held() && (this.stopSlide(), this.list.scrollTo({
            top: 0,
            behavior: "instant"
          }), this.readPosition())
        }, KK.toggleAttribute(Oi, !0)
      }
      scroll() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(KK, !1)
      }
      dispose() {
        this.stopSlide()
      }
      stopSlide() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1
      }
      readPosition() {
        const {
          scrollTop: KK
        } = this.list;
        this.atNewest = KK > -1, this.list.toggleAttribute(Oi, 0 === KK)
      }
      slide(KK, wK) {
        this.held() || (KK && this.readPosition(), this.sliding ? this.lineDuringSlide ||= !wK : this.atNewest || (this.sliding = !0, this.slidingOn = wK, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(KK) {
        this.stopSlide(), this.slidingOn && !this.lineDuringSlide || this.slide(KK, !0)
      }
    }
    var fi = iK(40001);
    const ei = iK(42799),
      oi = ["enter", "t", "/"];

    function Fi() {
      var KK, wK;
      (0, vi.b)();
      const iK = null !== (KK = null === (wK = (0, Gw.f)()) || void 0 === wK ? void 0 : wK.getBoundButton("keyboardChannel")) && void 0 !== KK ? KK : null;
      return iK ? (0, UK.jsx)(Ui.c, {
        className: "ChatInputChannelGlyph",
        glyph: iK
      }) : null
    }

    function Zi() {
      const {
        t: KK
      } = (0, gK.C)(), {
        isTouchScreen: wK,
        isChatFoldedByPostMatch: iK,
        isUiHiddenByPostMatch: pK,
        isUiHiddenByCamera: aK
      } = (0, uK.t)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), XK = (0, fi.b)("experimentalNewHud"), rK = XK && wK && !pK && !iK, vK = (0, Jw.d)(), sK = wK && vK, tK = (0, kK.A)(), [cK, PK] = (0, AK.useState)(!1), YK = (0, AK.useRef)(cK), qK = (0, AK.useRef)(cK), IK = KK => {
        qK.current = KK, PK(KK)
      }, LK = (0, AK.useRef)(null), HK = (0, Mi.b)(LK), {
        messages: hK,
        reportedPlayers: bK,
        channel: CK
      } = (0, si.l)(), DK = (0, AK.useRef)(0), JK = (0, AK.useRef)(""), MK = (0, AK.useRef)(null);
      var OK;
      OK = MK, (0, AK.useEffect)((() => {
        if (!(0, Vi.isIOS)()) return;
        const KK = OK.current;
        let wK = null;
        const iK = iK => {
            const pK = iK.changedTouches[0];
            wK = "none" === getComputedStyle(KK).pointerEvents ? {
              id: pK.identifier,
              y: pK.clientY
            } : null
          },
          pK = iK => {
            const pK = wK,
              aK = pK && ci(iK.changedTouches, pK.id);
            aK && (iK.preventDefault(), KK.scrollBy({
              top: pK.y - aK.clientY,
              behavior: "instant"
            }), pK.y = aK.clientY)
          };
        return KK.addEventListener("touchstart", iK, {
          passive: !0
        }), KK.addEventListener("touchmove", pK, {
          passive: !1
        }), () => {
          KK.removeEventListener("touchstart", iK), KK.removeEventListener("touchmove", pK)
        }
      }), [OK]);
      const [fK, eK] = (0, AK.useState)(!1), [oK, FK] = (0, AK.useState)(!1), ZK = (0, AK.useRef)(fK), xK = (0, AK.useRef)(null), yK = (0, AK.useRef)(!1), SK = (0, AK.useRef)(null), mK = (0, AK.useRef)(null), TK = (0, AK.useRef)(null), GK = (0, AK.useRef)(null), EK = (0, AK.useRef)(ww);
      EK.current = ww;
      const lK = (0, RK.p)();

      function nK() {
        IK(!0), GK.current.style.display = "flex", (0, Vi.isIOS)() && TK.current.focus()
      }

      function BK() {
        YK.current = !1, IK(!1), TK.current.blur()
      }

      function Kw(KK) {
        ZK.current = KK, eK(KK)
      }

      function ww() {
        const KK = TK.current.value;
        TK.current.value = "", iw(KK)
      }

      function iw(KK) {
        (0, si.k)(KK), (0, bi.i)(), DK.current = 0, Kw(!1)
      }

      function pw(KK, wK) {
        0 === DK.current && (JK.current = TK.current.value);
        const iK = (0, si.i)(DK.current + KK, wK);
        DK.current = iK.stepsBack, TK.current.value = 0 === iK.stepsBack ? JK.current : iK.text, setTimeout((() => {
          TK.current && TK.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function aw() {
        var KK;
        let wK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (KK = SK.current) || void 0 === KK || KK.scroll(wK)
      }
      return (0, Xi.b)(!0, cK, "ChatComponent", !0), (0, Ji.c)("ChatOpen", cK), (0, AK.useEffect)((() => ((0, bi.n)(cK), () => {
          (0, bi.n)(!1)
        })), [cK]), (0, Ci.r)(), (0, QK.f)("appManagerUpdated|menuStack", (() => {
          (0, Qi.w)() && IK(!1)
        })), (0, AK.useEffect)((() => {
          TK.current.addEventListener("blur", (KK => {
            if (null === TK.current) return;
            Array.from(document.querySelectorAll(":hover")).some((KK => KK.classList.contains("ChatInputChannel") || KK.classList.contains("ChatMsgSelectWrapper"))) || ((0, Vi.isMobile)() && YK.current && "" !== TK.current.value && EK.current(), IK(!1))
          }));
          const KK = KK => {
            LK.current.contains(KK.target) || (0, Wi.l)(KK.target) || IK(!1)
          };
          document.addEventListener("touchstart", KK, {
            capture: !0
          });
          const wK = KK => {
            (0, ti.h)(KK.target) && (YK.current = !1, IK(!1))
          };
          document.addEventListener("mousedown", wK, {
            capture: !0
          });
          const iK = () => {
              clearTimeout(xK.current), Kw(!0)
            },
            pK = () => {
              clearTimeout(xK.current), xK.current = setTimeout((() => {
                Kw(!1), aw()
              }), 4e3)
            },
            aK = KK => {
              KK.preventDefault()
            },
            AK = () => {
              (0, Vi.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", aK, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", aK, {
                capture: !0
              })), document.pointerLockElement ? (qK.current && IK(!1), FK(!0), yK.current = !1, ZK.current && Kw(!1), aw()) : FK(!1)
            },
            XK = new di(MK.current, (() => ZK.current));
          SK.current = XK, MK.current.addEventListener("scroll", XK.onScroll, {
            passive: !0
          }), MK.current.addEventListener("scrollend", XK.onScrollEnd, {
            passive: !0
          }), MK.current.addEventListener("pointermove", (KK => {
            "touch" === KK.pointerType || yK.current || document.pointerLockElement || (yK.current = !0, clearTimeout(xK.current))
          })), MK.current.addEventListener("pointerleave", (KK => {
            "touch" !== KK.pointerType && (yK.current = !1, ZK.current && pK())
          })), MK.current.addEventListener("pointerdown", (KK => {
            "touch" === KK.pointerType || document.pointerLockElement || (yK.current = !0, iK())
          })), MK.current.addEventListener("wheel", (KK => {
            document.pointerLockElement || KK.deltaY >= 0 && Math.abs(MK.current.scrollTop) < 1 || (iK(), yK.current || (xK.current = setTimeout((() => {
              Kw(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), MK.current.addEventListener("touchstart", iK), MK.current.addEventListener("touchend", pK), MK.current.addEventListener("touchcancel", pK), document.addEventListener("pointerlockchange", AK);
          const VK = KK => {
            if (lK.shown && (YK.current || ! function(KK) {
                if ((0, NK.isTypingInInput)()) return !0;
                const wK = document.activeElement;
                return (wK instanceof HTMLButtonElement || "button" === (null === wK || void 0 === wK ? void 0 : wK.getAttribute("role"))) && ["Enter", " "].includes(KK.key)
              }(KK)) && !(0, Di.o)(Qw.h.stack()) && !jK.gameBridge.latest("connectedGame").replay)
              if (YK.current || !(0, Qi.w)()) {
                if (YK.current) {
                  if ("ArrowUp" === KK.code || "ArrowDown" === KK.code) return pw("ArrowUp" === KK.code ? 1 : -1, !1), void KK.stopPropagation();
                  if ("Tab" === KK.code) return si.d.selectNextChannel(), KK.stopPropagation(), void KK.preventDefault();
                  if (KK.ctrlKey && xi.includes(ei[KK.keyCode])) return KK.preventDefault(), void KK.stopPropagation()
                }
                if ([...oi, "esc"].includes(Ai()(KK)))
                  if ("esc" !== Ai()(KK)) {
                    if (!YK.current || "/" !== Ai()(KK)) {
                      if ("t" === Ai()(KK)) {
                        if (YK.current) return void KK.stopPropagation();
                        KK.preventDefault()
                      }
                      YK.current && "" !== TK.current.value && EK.current(), KK.repeat || (YK.current || "/" === Ai()(KK) && (TK.current.value = "/", KK.preventDefault()), IK(!YK.current))
                    }
                  } else YK.current && (IK(!1), KK.stopPropagation());
                else YK.current && KK.stopPropagation()
              } else oi.includes(Ai()(KK)) && !(0, Qi.J)() && (KK.preventDefault(), KK.stopPropagation(), (0, Qi.f)(KK))
          };
          document.addEventListener("keydown", VK, {
            capture: !0
          });
          const rK = MK.current;
          let QK = !1;
          const WK = new ResizeObserver((() => {
              QK && (QK = !1, aw(!0))
            })),
            UK = () => {
              QK = !0, WK.unobserve(rK), WK.observe(rK)
            };
          mK.current = UK;
          const vK = new ResizeObserver(XK.Mq);
          vK.observe(rK), vK.observe(LK.current.parentElement);
          const sK = new MutationObserver(UK);
          return sK.observe(rK, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", VK, {
              capture: !0
            }), document.removeEventListener("touchstart", KK, {
              capture: !0
            }), document.removeEventListener("mousedown", wK, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", AK), document.removeEventListener("wheel", aK, {
              capture: !0
            }), mK.current = null, XK.dispose(), SK.current = null, sK.disconnect(), WK.disconnect(), vK.disconnect(), clearTimeout(xK.current)
          }
        }), []), (0, Wi.p)(TK, {
          open: () => {
            IK(!0)
          },
          close: () => {
            BK()
          },
          submit: () => {
            "" !== TK.current.value && ww(), BK()
          },
          stepHistory: () => {
            pw(1, !0)
          },
          sendLine: KK => {
            iw(KK), BK()
          },
          selectNextChannel: () => {
            si.d.selectNextChannel()
          }
        }), (0, AK.useEffect)((() => ((0, bi.r)(nK), () => {
          (0, bi.r)(null)
        })), []), (0, AK.useEffect)((() => {
          var KK;
          (YK.current = cK, TK.current) && (cK ? (DK.current = 0, TK.current.focus()) : (TK.current.blur(), null === (KK = mK.current) || void 0 === KK || KK.call(mK)))
        }), [cK]),
        function(KK, wK) {
          (0, AK.useLayoutEffect)((() => {
            if (!wK) return;
            ui.c.hold(), gi.keyboardUp();
            const iK = KK.current.closest(".InGameHeaderAndChat"),
              pK = (0, Yi.b)((KK => {
                let {
                  top: wK,
                  height: pK
                } = KK;
                iK.style.setProperty("--keyboard-top", `${wK+pK}px`)
              }));
            return () => {
              pK(), iK.style.removeProperty("--keyboard-top"), ui.c.release(), gi.keyboardDown()
            }
          }), [KK, wK])
        }(LK, cK && wK), (0, UK.jsx)(UK.Fragment, {
          children: (0, UK.jsxs)("div", {
            ref: LK,
            className: VK()("Chat", {
              Chatting: cK,
              OverTouchInventory: sK && !cK,
              ClosedOverPostMatch: pK && !cK,
              MinTouchText: XK && wK
            }),
            "data-camera-keeper": cK && (aK || HK) ? "" : void 0,
            children: [(0, UK.jsx)("div", {
              ref: MK,
              className: VK()("ChatMessages", {
                HideScrollbar: !fK && !cK,
                NoScrolling: !(0, Vi.isMobile)() && oK,
                LinesLimited: XK && wK && !cK
              }),
              children: (0, UK.jsx)(ji.d, {
                messages: hK,
                reportedPlayers: bK,
                linesLimited: XK && wK
              })
            }), (wK || iK) && !rK && !cK && !sK && (0, UK.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, UK.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": KK("general:chat"),
                ...(0, Ri.g)(nK, "pointerup"),
                children: (0, UK.jsx)(dK.b, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), wK && !XK && (0, UK.jsx)(Ni, {})]
            }), (0, UK.jsxs)("div", {
              ref: GK,
              className: "ChatInputWrapper",
              style: {
                display: "" + (cK ? "flex" : "none")
              },
              children: [CK && (0, UK.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: CK.elementBgColor
                },
                onClick: KK => {
                  si.d.selectNextChannel(), TK.current.focus()
                },
                children: (0, UK.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, UK.jsx)(WK.b, {
                    text: CK.elementContent
                  })
                })
              }), CK && tK && (0, UK.jsx)(Fi, {}), (0, UK.jsx)("input", {
                className: "ChatInput",
                maxLength: zK.tc,
                ref: TK,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": KK("general:chat"),
                placeholder: CK ? `${CK.channelName} Chat${"touchOnly"===(0,ri.b)()||tK?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const xi = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var yi = iK(4964),
      zi = iK(4969),
      Si = iK(42807),
      mi = iK(8414);
    const Ti = "AtFloatingSpot",
      Gi = "--floating-stick-size";

    function Ei(KK, wK, iK, pK) {
      KK.style.display = "";
      const aK = KK.offsetWidth,
        AK = KK.offsetHeight,
        XK = Math.min(Math.max((wK.left + wK.right) / 2 - aK / 2, 8), window.innerWidth - 8 - aK);
      let VK = wK.top - iK - AK;
      const rK = [...pK].sort(((KK, wK) => wK.top - KK.top));
      for (const QK of rK) XK < QK.right && XK + aK > QK.left && VK < QK.bottom && VK + AK > QK.top && (VK = QK.top - 8 - AK);
      return VK < 8 ? (KK.style.display = "none", null) : (KK.style.transform = `translate(${XK-wK.left}px, ${VK-wK.top}px)`, {
        left: XK,
        top: VK,
        right: XK + aK,
        bottom: VK + AK
      })
    }

    function ki(KK) {
      const wK = [];
      for (const iK of document.querySelectorAll(KK)) {
        const KK = iK.getBoundingClientRect();
        KK.width > 0 && "visible" === getComputedStyle(iK).visibility && wK.push(KK)
      }
      return wK
    }

    function li(KK, wK) {
      return KK.clientX >= wK.left - 8 && KK.clientX <= wK.right + 8 && KK.clientY >= wK.top - 8 && KK.clientY <= wK.bottom + 8
    }
    var ni = iK(13919);
    const Bi = 1e3;
    class Kp {
      constructor(KK) {
        this.deps = KK, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(KK) {
        KK && "armed" === this.phase ? this.setPhase("ready") : KK || "ready" !== this.phase || this.setPhase("armed")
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
      hold(KK, wK) {
        this.suspended || (this.offered ? wK || this.setPhase("idle") : KK && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), Bi)) : KK || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(KK) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const wK = this.phase;
        this.phase = KK, this.deps.onPhase(KK, wK)
      }
    }
    const wp = 25 * Math.PI / 180,
      ip = 45 * Math.PI / 180;
    class pp extends Kp {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(KK, wK, iK) {
        this.speed = iK;
        const pK = Math.hypot(KK, wK),
          aK = pK > 0 ? Math.acos(Math.min(1, -wK / pK)) : Math.PI;
        this.hold(pK >= .8 && aK <= wp, pK >= .5 && aK <= ip)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var ap = iK(5068);

    function Ap(KK) {
      return KK.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const Xp = (0, AK.forwardRef)((function(KK, wK) {
      let {
        className: iK
      } = KK;
      const pK = "round" === (0, ap.pb)().hudShape;
      return (0, UK.jsx)("svg", {
        className: iK,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, UK.jsx)("rect", {
          ref: wK,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: pK ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var Vp = iK(1610);

    function rp(KK, wK) {
      const iK = (0, AK.useRef)(wK);
      iK.current = wK;
      const pK = (0, AK.useRef)(KK);
      pK.current = KK, (0, AK.useEffect)((() => {
        if (!KK) return;
        const wK = KK => {
            iK.current(KK)
          },
          pK = () => {
            "hidden" === document.visibilityState && wK({
              cause: "hidden"
            })
          },
          aK = () => {
            wK({
              cause: "blur"
            })
          };
        let AK = window.innerWidth;
        const XK = () => {
            const KK = window.innerWidth !== AK;
            AK = window.innerWidth, wK({
              cause: "resize",
              widthChanged: KK
            })
          },
          VK = (0, Vp.o)((KK => {
            let {
              keepsMovement: iK
            } = KK;
            wK({
              cause: "unlock",
              keepsMovement: iK
            })
          }));
        return document.addEventListener("visibilitychange", pK), window.addEventListener("blur", aK), window.addEventListener("resize", XK), () => {
          VK(), document.removeEventListener("visibilitychange", pK), window.removeEventListener("blur", aK), window.removeEventListener("resize", XK)
        }
      }), [KK]), (0, TK.c)("localPlayerAliveSet", (() => {
        pK.current && iK.current({
          cause: "aliveSet"
        })
      }))
    }

    function Qp(KK, wK) {
      const iK = (0, AK.useRef)(null),
        pK = (0, AK.useRef)(wK);
      return pK.current = wK, (0, AK.useEffect)((() => {
        if (!KK) return;
        const {
          create: wK,
          elementRef: aK,
          ringRef: AK,
          classPrefix: XK
        } = pK.current, VK = {
          charging: `${XK}Charging`,
          armed: `${XK}Armed`,
          ready: `${XK}Ready`,
          locked: `${XK}Locked`
        };
        let rK = null;
        const QK = wK({
          onPhase: (KK, wK) => {
            const iK = aK.current;
            if (null !== iK) {
              for (const [wK, pK] of Object.entries(VK)) iK.classList.toggle(pK, wK === KK);
              if ("charging" === KK) rK = Ap(AK.current);
              else if ("idle" === KK) {
                var XK;
                null === (XK = rK) || void 0 === XK || XK.cancel(), rK = null
              }
              var QK, WK;
              if ("armed" === KK && "charging" === wK && pK.current.onArmed(), "ready" === KK && ni.i.play("lockReady"), "locked" === KK) ni.i.play("lockLocked"), null === (QK = (WK = pK.current).onLocked) || void 0 === QK || QK.call(WK);
              "locked" === wK && pK.current.onUnlocked()
            }
          }
        });
        return iK.current = QK, () => {
          QK.cancel(), iK.current = null
        }
      }), [KK]), rp(KK, (KK => {
        const wK = iK.current;
        if (null === wK) return;
        const {
          keptBehindMovementPanels: aK,
          resizeEnds: AK
        } = pK.current;
        "unlock" === KK.cause && KK.keepsMovement && aK || "resize" === KK.cause && !(AK && KK.widthChanged) ? wK.suspendArming() : wK.suspend()
      })), iK
    }
    const Wp = "data-joystick-tap";

    function Up(KK) {
      var wK, iK;
      const pK = null === (wK = (iK = KK).closest) || void 0 === wK ? void 0 : wK.call(iK, `[${Wp}]`);
      return pK instanceof HTMLElement ? pK : null
    }
    class vp {
      constructor() {
        this.tap = null
      }
      get landed() {
        const KK = this.tap;
        return KK && {
          identifier: KK.id,
          clientX: KK.x,
          clientY: KK.y
        }
      }
      land(KK, wK) {
        null === this.tap && (this.tap = {
          key: KK,
          id: wK.identifier,
          x: wK.clientX,
          y: wK.clientY
        }, (0, Lw.d)(KK, !0))
      }
      slidFrom(KK) {
        const wK = this.tap,
          iK = wK ? KK.find((KK => KK.identifier === wK.id)) : void 0;
        if (!iK || Math.hypot(iK.clientX - wK.x, iK.clientY - wK.y) <= 12) return null;
        const pK = this.landed;
        return this.end(!1), pK
      }
      end(KK) {
        const wK = this.tap;
        wK && (this.tap = null, (0, Lw.d)(wK.key, !1), KK && wK.key.click())
      }
    }
    var sp = iK(5151);

    function jp(KK, wK, iK) {
      const pK = function(KK, wK, iK) {
        const pK = iK.map((iK => ({
            left: Math.max(0, iK.left),
            top: Math.max(0, iK.top),
            right: Math.min(KK, iK.right),
            bottom: Math.min(wK, iK.bottom)
          }))).filter((KK => KK.right > KK.left && KK.bottom > KK.top)),
          aK = [...new Set([0, wK, ...pK.flatMap((KK => [KK.top, KK.bottom]))])].sort(((KK, wK) => KK - wK)),
          AK = [];
        for (let XK = 0; XK < aK.length - 1; XK++) {
          const wK = aK[XK],
            iK = aK[XK + 1],
            VK = pK.filter((KK => KK.top <= wK && KK.bottom >= iK)).map((KK => [KK.left, KK.right])).sort(((KK, wK) => KK[0] - wK[0]));
          let rK = 0;
          for (const [KK, pK] of VK) KK > rK && AK.push({
            left: rK,
            top: wK,
            right: KK,
            bottom: iK
          }), rK = Math.max(rK, pK);
          rK < KK && AK.push({
            left: rK,
            top: wK,
            right: KK,
            bottom: iK
          })
        }
        return AK
      }(KK, wK, iK);
      if (0 === pK.length) return 'path("M0 0Z")';
      if (1 === pK.length && 0 === pK[0].left && 0 === pK[0].top && pK[0].right === KK && pK[0].bottom === wK) return "";
      const aK = KK => Math.round(10 * KK) / 10;
      return `path("${pK.map((KK=>`M${aK(KK.left)} ${aK(KK.top)}H${aK(KK.right)}V${aK(KK.bottom)}H${aK(KK.left)}Z`)).join("")}")`
    }

    function tp(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const aK = [],
        AK = 2 * iK / pK;
      for (let XK = 0; XK < pK; XK++) {
        const pK = wK - iK + XK * AK,
          VK = pK + AK,
          rK = Math.min(Math.max(wK, pK), VK) - wK,
          QK = Math.sqrt(Math.max(0, iK * iK - rK * rK));
        aK.push({
          left: KK - QK,
          top: pK,
          right: KK + QK,
          bottom: VK
        })
      }
      return aK
    }
    var Rp = iK(8429);

    function cp(KK) {
      const wK = KK.getBoundingClientRect(),
        iK = {
          left: wK.left,
          top: wK.top,
          right: wK.right,
          bottom: wK.bottom
        },
        pK = (0, Si.h)(KK);
      if (pK.whole) return [iK];
      const aK = function(KK) {
          const wK = KK.right - KK.left,
            iK = KK.bottom - KK.top,
            pK = Math.min(wK, iK) / 2,
            aK = (KK.left + KK.right) / 2,
            AK = (KK.top + KK.bottom) / 2;
          return wK >= iK ? [{
            left: KK.left + pK,
            top: KK.top,
            right: KK.right - pK,
            bottom: KK.bottom
          }, ...tp(KK.left + pK, AK, pK), ...tp(KK.right - pK, AK, pK)] : [{
            left: KK.left,
            top: KK.top + pK,
            right: KK.right,
            bottom: KK.bottom - pK
          }, ...tp(aK, KK.top + pK, pK), ...tp(aK, KK.bottom - pK, pK)]
        }(iK),
        AK = pK.keyBox;
      if (AK) {
        const KK = (iK.left + iK.right) / 2,
          wK = (iK.top + iK.bottom) / 2;
        aK.push({
          left: KK - AK.width / 2,
          top: wK - AK.height / 2,
          right: KK + AK.width / 2,
          bottom: wK + AK.height / 2
        })
      }
      return aK
    }

    function Pp(KK) {
      const wK = KK.getBoundingClientRect();
      return 0 === wK.width && 0 === wK.height || "visible" !== getComputedStyle(KK).visibility ? [] : [(0, Rp.s)(wK, 44)]
    }

    function Yp(KK, wK) {
      (0, AK.useEffect)((() => {
        const iK = KK.current;
        if (!wK || !iK) return;
        const pK = () => {
          const KK = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            wK = KK.find((KK => KK.classList.contains("TouchInteractHit")));
          wK !== aK && (aK && AK.unobserve(aK), aK = wK, wK && AK.observe(wK));
          const pK = Array.from(document.querySelectorAll(jw.c)),
            XK = [...KK.flatMap((KK => cp(KK))), ...pK.flatMap(Pp)],
            VK = function(KK, wK) {
              const iK = wK.map((wK => ({
                left: wK.left - KK.left,
                top: wK.top - KK.top,
                right: wK.right - KK.left,
                bottom: wK.bottom - KK.top
              })));
              return jp(Math.ceil(KK.width), Math.ceil(KK.height), iK)
            }(iK.getBoundingClientRect(), XK);
          iK.style.clipPath !== VK && (iK.style.clipPath = VK)
        };
        let aK;
        const AK = new ResizeObserver((() => {
          pK()
        }));
        pK(), AK.observe(iK);
        const XK = iK.closest(".InGameUi"),
          VK = new MutationObserver(pK);
        XK && VK.observe(XK, {
          attributes: !0,
          attributeFilter: ["class", ti.g]
        });
        const rK = [(0, sK.o)(tw.d, pK), (0, sK.o)(jw.z, pK), (0, sK.o)(jw.g, pK)];
        return () => {
          AK.disconnect(), VK.disconnect();
          for (const KK of rK) KK();
          iK.style.clipPath = ""
        }
      }), [KK, wK])
    }
    var qp = iK(7581);

    function gp(KK) {
      let {
        onMove: wK,
        mode: iK,
        speedCurve: pK,
        autorun: aK = !1,
        keys: XK
      } = KK;
      const VK = (0, AK.useRef)(null),
        rK = (0, AK.useRef)(null),
        QK = (0, AK.useRef)(null),
        WK = (0, AK.useRef)(null),
        vK = (0, AK.useRef)(null),
        tK = (0, AK.useRef)(null),
        RK = (0, AK.useRef)(null),
        cK = (0, AK.useRef)(new vp).current,
        PK = (0, AK.useRef)(null),
        YK = (0, AK.useRef)(null),
        qK = (0, AK.useRef)(null),
        IK = (0, AK.useRef)(!1),
        LK = (0, AK.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: HK
        } = (0, gK.C)(),
        hK = (0, qp.u)(iK),
        NK = (0, uK.t)(["notchSize"]).notchSize,
        bK = NK.left,
        CK = (0, AK.useRef)(16),
        DK = (0, sp.c)(),
        [JK, MK, OK] = "pinned" === iK ? (0, ap.r)("joystick") : (0, ap.E)(DK.hudElements, "joystick"),
        fK = "pinned" === iK ? null : DK.hudSafe,
        eK = Math.max(qp.m, qp.q * OK);
      Yp(rK, "pinned" !== iK);
      const oK = function(KK, wK, iK, pK, aK) {
        const XK = (0, AK.useRef)(null),
          VK = () => {
            clearInterval(XK.current), XK.current = null
          },
          rK = Qp(KK, {
            create: KK => new pp(KK),
            elementRef: wK,
            ringRef: iK,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: aK,
            onLocked: () => {
              XK.current = setInterval((() => {
                jK.gameBridge.lookup("dropAhead", null) && (ni.i.play("autorunLedgeStop"), rK.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              VK(), pK()
            }
          });
        return (0, AK.useEffect)((() => VK), []), rK
      }(aK, QK, PK, (() => {
        GK(), TK()
      }), (() => {
        FK(), null === qK.current && oK.current.suspend()
      }));

      function FK() {
        const KK = QK.current.getBoundingClientRect();
        qK.current = Ei(YK.current, KK, 80, ki(`.TouchInventoryKey, .TouchSprintKey, ${jw.c}`)), IK.current = null !== qK.current && li(LK.current, qK.current)
      }

      function ZK() {
        const {
          innerWidth: KK,
          innerHeight: wK
        } = window, iK = (0, jw.M)(fK, KK, wK, (0, jw.S)(NK, KK, wK), CK.current);
        return {
          left: iK[3],
          bottom: iK[2]
        }
      }

      function xK() {
        const {
          innerWidth: KK,
          innerHeight: wK
        } = window, iK = ZK(), pK = bK * KK / 100 + iK.left, aK = VK.current.offsetHeight || wK, AK = ((0, qw.h)(KK, wK) ? qp.g : qp.e) + iK.bottom;
        return {
          x: Math.min(KK - eK, Math.max(eK, pK + qp.k + JK * KK)),
          y: Math.min(aK - eK, Math.max(eK, aK - AK + MK * aK))
        }
      }

      function yK(KK) {
        QK.current.style.transform = `translate(${KK.x-eK}px, ${KK.y-eK}px)`
      }

      function zK(KK) {
        const wK = QK.current;
        wK.classList.add("Resting"), wK.classList.remove("AutorunHome"), wK.classList.toggle("Returning", KK), wK.style.display = "fixed_hidden" === iK ? "none" : "block", yK(xK())
      }

      function SK() {
        var KK;
        if (null !== (KK = oK.current) && void 0 !== KK && KK.locked) {
          const KK = QK.current;
          KK.classList.remove("Resting", "Returning"), KK.classList.add("AutorunHome"), KK.style.display = "block", yK(xK())
        } else zK(!1)
      }
      const mK = (0, AK.useRef)({
        rehomeFixed: SK,
        release: EK
      });

      function TK() {
        hK ? zK("fixed_shown" === iK) : "floating" === iK && (QK.current.style.display = "none"), wK({
          x: 0,
          y: 0
        })
      }

      function GK() {
        tK.current = null, RK.current = null, vK.current = null, QK.current.classList.remove("Held"), WK.current.style.transform = "translate(-50%, -50%)"
      }

      function EK(KK) {
        GK();
        const iK = oK.current;
        KK && null !== iK && void 0 !== iK && iK.lift() ? wK({
          x: 0,
          y: -iK.lockedSpeed
        }) : (null === iK || void 0 === iK || iK.cancel(), TK())
      }

      function kK(KK) {
        var wK;
        if (tK.current = KK.identifier, RK.current = {
            identifier: KK.identifier,
            clientX: KK.clientX,
            clientY: KK.clientY
          }, null === (wK = oK.current) || void 0 === wK || wK.startTouch(), QK.current.classList.add("Held"), QK.current.classList.remove(Ti), "pinned" === iK) {
          const KK = QK.current.getBoundingClientRect();
          vK.current = {
            x: KK.left + KK.width / 2,
            y: KK.top + KK.height / 2
          }
        } else {
          vK.current = {
            x: KK.clientX,
            y: KK.clientY
          }, QK.current.classList.remove("Resting", "Returning", "AutorunHome"), QK.current.style.display = "block";
          const wK = VK.current.getBoundingClientRect();
          yK({
            x: KK.clientX - wK.left,
            y: KK.clientY - wK.top
          }), aK && (LK.current = {
            clientX: KK.clientX,
            clientY: KK.clientY
          }, FK())
        }
      }

      function lK(KK) {
        const iK = cK.slidFrom(Array.from(KK.touches));
        iK && null === tK.current && kK(iK);
        const aK = Array.from(KK.touches).find((KK => KK.identifier === tK.current));
        if (null === vK.current || null === tK.current || (0, Uw.K)(aK)) return;
        const AK = oK.current,
          XK = aK.clientX - vK.current.x,
          VK = aK.clientY - vK.current.y,
          rK = Math.hypot(XK, VK),
          QK = rK > 0 ? Math.min(1, eK / rK) : 0,
          UK = XK * QK,
          sK = VK * QK,
          jK = Math.hypot(UK, sK) / eK,
          RK = pK && jK > 0 ? pK(jK) / jK : 1;
        WK.current.style.transform = `translate(calc(-50% + ${UK}px), calc(-50% + ${sK}px))`;
        const PK = UK / eK,
          uK = sK / eK;
        if (wK({
            x: PK * RK,
            y: uK * RK
          }), null !== AK && null !== qK.current) {
          AK.move(PK, uK, jK * RK), LK.current = {
            clientX: aK.clientX,
            clientY: aK.clientY
          };
          const KK = IK.current;
          IK.current = li(aK, qK.current), IK.current !== KK && AK.target(IK.current)
        }
      }
      return mK.current = {
          rehomeFixed: SK,
          release: EK
        }, (0, AK.useLayoutEffect)((() => {
          if (!hK) return;
          const KK = () => {
            CK.current = (0, jw._)(document)
          };
          KK(), null === tK.current && mK.current.rehomeFixed();
          const wK = () => {
              KK(), null === tK.current && mK.current.rehomeFixed()
            },
            iK = new ResizeObserver(wK);
          iK.observe(VK.current);
          const pK = (0, sK.o)(jw.g, wK),
            aK = QK.current;
          return () => {
            iK.disconnect(), pK(), aK.classList.remove("Resting", "Returning", "AutorunHome"), null === tK.current && (aK.style.display = "", aK.style.transform = "")
          }
        }), [hK, iK, NK, JK, MK, eK, fK]),
        function(KK, wK, iK) {
          (0, AK.useLayoutEffect)((() => {
            const pK = KK.current;
            if (pK.classList.toggle(Ti, "floating" === wK && "" === pK.style.display), "floating" !== wK) return;
            const aK = document.documentElement.style;
            return aK.setProperty(Gi, 2 * iK + "px"), () => {
              aK.removeProperty(Gi)
            }
          }), [KK, wK, iK])
        }(QK, iK, eK), (0, AK.useEffect)((() => {
          const KK = (KK, wK) => {
              if (null === wK) return null;
              const iK = ci(KK.changedTouches, wK.identifier),
                pK = "touchstart" === KK.type && null !== iK && (iK.clientX !== wK.clientX || iK.clientY !== wK.clientY);
              return Pi(KK.touches, wK.identifier) && !pK ? null : {
                lifted: "touchend" === KK.type && null !== iK
              }
            },
            wK = wK => {
              const iK = KK(wK, RK.current);
              iK && mK.current.release(iK.lifted);
              const pK = KK(wK, cK.landed);
              pK && cK.end(pK.lifted)
            },
            iK = () => {
              null !== tK.current && mK.current.release(!1), cK.end(!1)
            },
            pK = () => {
              "hidden" === document.visibilityState && iK()
            };
          document.addEventListener("touchstart", wK, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", wK, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", wK, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", wK, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", iK), document.addEventListener("visibilitychange", pK);
          const aK = (0, Vp.o)((KK => {
            let {
              keepsMovement: wK
            } = KK;
            wK || iK()
          }));
          return () => {
            aK(), document.removeEventListener("touchstart", wK, {
              capture: !0
            }), document.removeEventListener("touchmove", wK, {
              capture: !0
            }), document.removeEventListener("touchend", wK, {
              capture: !0
            }), document.removeEventListener("touchcancel", wK, {
              capture: !0
            }), window.removeEventListener("blur", iK), document.removeEventListener("visibilitychange", pK)
          }
        }), []), (0, AK.useEffect)((() => {
          const KK = VK.current,
            wK = KK => {
              KK.preventDefault()
            };
          return KK.addEventListener("touchstart", wK, {
            passive: !1
          }), () => {
            KK.removeEventListener("touchstart", wK)
          }
        }), []), (0, UK.jsxs)("div", {
          ref: VK,
          className: "JoystickZone",
          style: hK && (JK > 0 || OK > 1 || ZK().left > 0) ? {
            width: `max(35vw, calc(${bK+100*JK}vw + ${ZK().left+qp.k+eK+24}px))`
          } : void 0,
          onTouchStart: function(KK) {
            const wK = Array.from(KK.changedTouches).filter((KK => {
              var wK;
              return null === (wK = VK.current) || void 0 === wK ? void 0 : wK.contains(KK.target)
            }));
            for (const pK of wK) {
              const KK = Up(pK.target);
              KK && cK.land(KK, pK)
            }
            const iK = wK.find((KK => null === Up(KK.target)));
            iK && null === tK.current && (kK(iK), lK(KK))
          },
          onTouchMove: lK,
          children: [(0, UK.jsx)("div", {
            ref: rK,
            className: "JoystickTouchLayer"
          }), (0, UK.jsxs)("div", {
            ref: QK,
            className: "Joystick",
            style: {
              width: 2 * eK + "px",
              height: 2 * eK + "px",
              transform: "pinned" === iK ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, UK.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * eK + "px",
                height: 2 * eK + "px"
              }
            }), aK && (0, UK.jsxs)(UK.Fragment, {
              children: [(0, UK.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, UK.jsx)("circle", {
                  ref: PK,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, UK.jsxs)("div", {
                ref: YK,
                className: "AutorunTarget",
                children: [(0, UK.jsx)(dK.b, {
                  name: "lock"
                }), HK("settingsMenu:autoRun")]
              })]
            }), (0, UK.jsx)("div", {
              ref: WK,
              className: "JoystickKnob",
              style: {
                width: `${eK}px`,
                height: `${eK}px`
              }
            })]
          }), XK]
        })
    }
    const Ip = .35,
      Lp = .22;

    function Hp(KK) {
      if (KK < .1) return 0;
      if (KK < Ip) {
        const wK = (KK - .1) / (Ip - .1);
        return .06 + .16 * wK * wK
      }
      return KK < .85 ? Lp + .78 * (KK - Ip) / .5 : 1
    }
    var hp = iK(42813);
    class Np extends Kp {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(KK, wK) {
        this.start = {
          x: KK,
          y: wK
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(KK, wK, iK) {
        const pK = Math.hypot(KK - this.start.x, wK - this.start.y) <= 12;
        this.moved ||= !pK;
        const aK = null !== iK && wK < this.start.y - 12 && li({
          clientX: KK,
          clientY: wK
        }, iK);
        this.hold(!this.moved, pK || aK)
      }
    }
    var bp = iK(42820);

    function Cp(KK, wK) {
      return null === wK ? null : ci(KK.nativeEvent.changedTouches, wK.id)
    }

    function Dp(KK) {
      let {
        lockable: wK
      } = KK;
      const {
        t: iK
      } = (0, gK.C)(), pK = (0, AK.useRef)(!1);
      (0, hp.q)(yi.t.Jump, pK);
      const aK = (0, AK.useRef)(null),
        XK = (0, AK.useRef)(null),
        VK = (0, AK.useRef)(null),
        rK = (0, AK.useRef)(null),
        QK = (0, AK.useRef)(null),
        WK = (0, AK.useRef)(null),
        vK = (0, AK.useRef)(!1),
        sK = (KK, wK) => {
          pK.current = KK, (0, zi.y)(yi.t.Jump, KK, wK)
        },
        jK = function() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          pK.current && (aK.current && (0, Lw.d)(aK.current, !1), sK(!1, KK))
        },
        tK = Qp(wK, {
          create: KK => new Np(KK),
          elementRef: aK,
          ringRef: XK,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const KK = aK.current.getBoundingClientRect(),
              wK = VK.current.parentElement,
              iK = wK.getBoundingClientRect(),
              pK = {
                left: iK.left + wK.clientLeft,
                top: iK.top + wK.clientTop,
                right: iK.right - wK.clientLeft,
                bottom: iK.bottom - wK.clientTop
              };
            if (QK.current = Ei(VK.current, pK, 16, ki(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${jw.c}`)), null === QK.current) return void tK.current.suspend();
            const AK = QK.current;
            WK.current = {
              left: Math.min(KK.left, AK.left),
              top: AK.top,
              right: Math.max(KK.right, AK.right),
              bottom: KK.bottom
            }, vK.current = null !== rK.current && li({
              clientX: rK.current.x,
              clientY: rK.current.y
            }, AK)
          },
          onUnlocked: () => {
            null === rK.current && jK()
          }
        }),
        RK = KK => {
          var wK;
          rK.current = null, null === (wK = tK.current) || void 0 === wK || wK.cancel(), jK(KK)
        },
        cK = (0, bp.d)((() => {
          RK()
        })),
        PK = KK => {
          const wK = rK.current;
          var iK;
          return null === wK ? null !== (iK = tK.current) && void 0 !== iK && iK.locked ? null : "lifted" : Cp(KK, wK) ? "lifted" : Pi(KK.nativeEvent.touches, wK.id) ? null : "dropped"
        };
      return (0, UK.jsxs)(hp.e, {
        ref: aK,
        slot: hp.g.Jump,
        className: "JumpKey",
        onTouchStart: KK => {
          cK.onTouchStart(KK), (0, Lw.d)(KK.currentTarget, !0), null === rK.current || Pi(KK.nativeEvent.touches, rK.current.id) || RK();
          const wK = KK.changedTouches[0];
          var iK;
          null === rK.current && wK && (rK.current = {
            id: wK.identifier,
            x: wK.clientX,
            y: wK.clientY
          }, null === (iK = tK.current) || void 0 === iK || iK.press(wK.clientX, wK.clientY));
          pK.current || sK(!0, KK.nativeEvent)
        },
        onTouchMove: KK => {
          const wK = rK.current,
            iK = Cp(KK, wK);
          if (!iK) return;
          const pK = tK.current;
          if (null === pK || void 0 === pK || pK.move(iK.clientX, iK.clientY, WK.current), null !== pK && void 0 !== pK && pK.offered) {
            const KK = li(iK, QK.current);
            KK !== vK.current && (vK.current = KK, pK.target(KK))
          }
          wK.x = iK.clientX, wK.y = iK.clientY
        },
        onTouchEnd: KK => {
          var wK;
          cK.onTouchEnd(KK);
          const iK = PK(KK);
          null !== iK && ("dropped" !== iK ? (rK.current = null, null !== (wK = tK.current) && void 0 !== wK && wK.lift() ? (0, Lw.d)(KK.currentTarget, !1) : jK(KK.nativeEvent)) : RK(KK.nativeEvent))
        },
        onTouchCancel: KK => {
          cK.onTouchCancel(KK), null !== PK(KK) && RK(KK.nativeEvent)
        },
        children: [(0, UK.jsx)(dK.b, {
          name: "arrow-up-from-line"
        }), wK && (0, UK.jsxs)(UK.Fragment, {
          children: [(0, UK.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, UK.jsx)(dK.b, {
              name: "lock"
            })
          }), (0, UK.jsx)(Xp, {
            ref: XK,
            className: "JumpLockRing"
          }), (0, UK.jsxs)("div", {
            ref: VK,
            className: "JumpLockTarget",
            children: [(0, UK.jsx)(dK.b, {
              name: "lock"
            }), iK("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var Jp = iK(2315);

    function Mp(KK) {
      let {
        hidden: wK
      } = KK;
      const {
        t: iK
      } = (0, gK.C)(), pK = (0, YK.h)("useInventory"), aK = (0, AK.useRef)(null), XK = (0, AK.useRef)(null), VK = (0, AK.useRef)(null), rK = () => {
        var KK;
        const wK = VK.current;
        null !== wK && (VK.current = null, clearTimeout(wK.timer), wK.ring.cancel(), wK.stopWatching(), null === (KK = aK.current) || void 0 === KK || KK.classList.remove("DropKeyCharging"))
      }, QK = () => {
        rK(), aK.current && (0, Lw.d)(aK.current, !1)
      }, WK = KK => {
        null !== VK.current && VK.current.pointerId !== KK.pointerId || QK()
      };
      (0, TK.c)("hotbarSlotRequested", rK), (0, TK.c)("hotbarScrolled", rK);
      const vK = !1 !== pK;
      rp(vK, QK), (0, AK.useEffect)((() => {
        !wK && vK || QK()
      }), [wK, vK]), (0, AK.useEffect)((() => rK), []);
      const sK = (0, bp.d)(QK, {
        pressesOnPointerDown: !0
      });
      return vK ? (0, UK.jsxs)(hp.e, {
        ref: aK,
        slot: hp.g.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": iK("touchKeys:drop"),
        ...sK,
        onPointerDown: KK => {
          (0, Lw.d)(KK.currentTarget, !0), "touch" !== KK.pointerType && (0, Jp.b)(KK.currentTarget, KK.pointerId), rK();
          const wK = KK.nativeEvent;
          if (!(0, zi.i)(yi.t.Drop, wK)) return;
          KK.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: iK
          } = wK, pK = KK => {
            KK.pointerId !== iK && QK()
          };
          window.addEventListener("pointerdown", pK, {
            capture: !0
          });
          let aK = () => {};
          if (null === jK.gameBridge.untilState("hotbar")) {
            const KK = jK.gameBridge.latest("hotbar").selectedSlot;
            aK = jK.gameBridge.subscribe("hotbar", (wK => {
              wK.selectedSlot !== KK && QK()
            }))
          }
          const {
            isTrusted: AK
          } = wK;
          VK.current = {
            pointerId: iK,
            ring: Ap(XK.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", pK, {
                capture: !0
              }), aK()
            },
            timer: setTimeout((() => {
              rK(), (0, zi.i)(yi.t.DropStack, {
                isTrusted: AK,
                timeStamp: performance.now()
              }) && ni.i.play("lockLocked")
            }), Bi)
          }
        },
        onPointerUp: WK,
        onPointerCancel: WK,
        onPointerMove: KK => {
          null !== VK.current && (VK.current.pointerId !== KK.pointerId || li(KK, KK.currentTarget.getBoundingClientRect()) || QK())
        },
        children: [(0, UK.jsx)(dK.b, {
          name: "hand-holding-box"
        }), (0, UK.jsx)(Xp, {
          ref: XK,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var Op = iK(13912);

    function dp(KK) {
      let {
        atHome: wK
      } = KK;
      const {
        t: iK
      } = (0, gK.C)(), pK = (0, Op.m)((0, YK.h)("runningSpeed"), (0, YK.h)("walkingSpeed")), aK = (0, ap.z)((0, sp.c)().hudElements, "sprint"), XK = (0, QK.i)(Op.b, (0, Op.f)()), rK = (0, Jw.d)(), WK = pK && !rK, vK = (0, AK.useRef)(null), [sK, jK] = function(KK) {
        const [wK, iK] = (0, AK.useState)(!1);
        return (0, AK.useEffect)((() => {
          if (!wK) return;
          const pK = wK => {
              Array.from(wK.touches).some((wK => {
                var iK;
                return null === (iK = KK.current) || void 0 === iK ? void 0 : iK.contains(wK.target)
              })) || iK(!1)
            },
            aK = ["touchstart", "touchmove", "touchend", "touchcancel"];
          for (const KK of aK) document.addEventListener(KK, pK, {
            capture: !0,
            passive: !0
          });
          return () => {
            for (const KK of aK) document.removeEventListener(KK, pK, {
              capture: !0
            })
          }
        }), [wK, KK]), [wK, () => {
          iK(!0)
        }]
      }(vK);
      return (0, AK.useEffect)((() => {
        pK && !aK || (0, Op.i)(!0)
      }), [pK, aK]), (0, AK.useEffect)((() => () => {
        (0, Op.i)(!0)
      }), []), WK || sK ? (0, UK.jsx)("div", {
        ref: vK,
        className: WK ? VK()("TouchSprintHit", {
          AtHome: wK
        }) : void 0,
        role: "switch",
        "data-click-sound": "off",
        "aria-checked": XK,
        "aria-label": iK("touchKeys:sprint"),
        [Wp]: "",
        style: WK ? void 0 : {
          visibility: "hidden"
        },
        onTouchStart: jK,
        onClick: () => {
          WK && (0, Op.i)(!(0, Op.f)())
        },
        children: (0, UK.jsx)("div", {
          className: WK ? VK()("TouchKey TouchSprintKey", {
            Lit: XK
          }) : void 0,
          children: (0, UK.jsx)(dK.b, {
            name: XK ? "person-running" : "person-walking"
          })
        })
      }) : null
    }
    const fp = new WeakMap;
    class ep {
      constructor(KK) {
        this.zones = KK, this.followed = new Map, this.onStart = KK => {
          if (this.releaseMissing(KK.touches), KK.target instanceof HTMLCanvasElement)
            for (let iK = 0; iK < KK.changedTouches.length; iK++) {
              var wK;
              const {
                identifier: pK,
                clientX: aK,
                clientY: AK
              } = KK.changedTouches[iK];
              this.release(pK);
              const XK = this.zones.hitZone(aK, AK);
              if (!XK) continue;
              const {
                key: VK
              } = XK;
              null === (wK = fp.get(VK)) || void 0 === wK || wK.cancel();
              const rK = {
                hit: XK.element,
                key: VK,
                x: XK.x,
                y: XK.y,
                reach: .6 * XK.radius
              };
              this.followed.set(pK, rK), (0, Lw.d)(XK.element, !0), op(rK, aK, AK)
            }
        }, this.onMove = KK => {
          this.releaseMissing(KK.touches);
          for (let wK = 0; wK < KK.changedTouches.length; wK++) {
            const {
              identifier: iK,
              clientX: pK,
              clientY: aK
            } = KK.changedTouches[wK], AK = this.followed.get(iK);
            AK && op(AK, pK, aK)
          }
        }, this.onEnd = KK => {
          for (let wK = 0; wK < KK.changedTouches.length; wK++) this.release(KK.changedTouches[wK].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const KK = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, KK), document.addEventListener("touchmove", this.onMove, KK), document.addEventListener("touchend", this.onEnd, KK), document.addEventListener("touchcancel", this.onEnd, KK), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(KK) {
        for (const wK of [...this.followed.keys()]) Pi(KK, wK) || this.release(wK)
      }
      releaseAll() {
        for (const KK of [...this.followed.keys()]) this.release(KK)
      }
      release(KK) {
        const wK = this.followed.get(KK);
        if (!wK) return;
        this.followed.delete(KK);
        for (const aK of this.followed.values())
          if (aK.key === wK.key) return;
        (0, Lw.d)(wK.hit, !1);
        const {
          key: iK
        } = wK, pK = iK.style.translate;
        iK.style.translate = "", pK && fp.set(iK, iK.animate({
          translate: [pK, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function op(KK, wK, iK) {
      let {
        key: pK,
        x: aK,
        y: AK,
        reach: XK
      } = KK;
      const VK = wK - aK,
        rK = iK - AK,
        QK = Math.min(1, XK / (Math.hypot(VK, rK) || 1));
      pK.style.translate = `${VK*QK}px ${rK*QK}px`
    }
    var Fp = iK(1854);
    const Zp = "threeFingerHintShown",
      xp = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let yp = 0,
      zp = !1;

    function Sp() {
      const KK = new Set;
      let wK = -1 / 0,
        iK = -1 / 0,
        pK = null,
        AK = 0;
      const XK = () => {
          KK.clear()
        },
        VK = XK => {
          if (XK.touches.length > 0) return;
          for (let wK = 0; wK < XK.changedTouches.length; wK++) KK.add(XK.changedTouches[wK].identifier);
          const VK = KK.size;
          if (VK < 3 || !(0, Vp.z)()) return;
          if (AK = VK, null !== pK) return;
          const rK = performance.now(),
            QK = wK >= rK - 200;
          pK = setTimeout((() => {
            if (pK = null, !(0, Vp.z)()) return;
            const KK = iK >= rK - 200 || document.hidden;
            ! function(KK, wK) {
              var iK;
              const pK = (0, Vi.getOperatingSystem)();
              yp < 5 && (yp++, (0, aK.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === wK ? `${pK}:${KK}` : `${pK}:${KK}:${wK}`
              })), null === wK && (zp || !0 === qK.f.getItem(Zp) || (zp = !0, qK.f.setItem(Zp, !0), Fp.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (iK = xp[pK]) && void 0 !== iK ? iK : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(AK, KK ? "hide" : QK ? "blur" : null)
          }), 500)
        },
        rK = () => {
          iK = performance.now()
        },
        QK = () => {
          wK = performance.now()
        },
        WK = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", XK, WK), document.addEventListener("touchcancel", VK, WK), document.addEventListener("visibilitychange", rK), window.addEventListener("blur", QK), window.addEventListener("resize", rK), window.addEventListener("orientationchange", rK), () => {
        document.removeEventListener("touchstart", XK, WK), document.removeEventListener("touchcancel", VK, WK), document.removeEventListener("visibilitychange", rK), window.removeEventListener("blur", QK), window.removeEventListener("resize", rK), window.removeEventListener("orientationchange", rK), null !== pK && clearTimeout(pK)
      }
    }
    var mp = iK(42822);
    const Tp = () => {
      const KK = (0, Dw.l)(),
        wK = (0, kK.D)(),
        iK = (0, yK.k)();
      return KK || wK || iK
    };

    function Gp(KK) {
      (0, Si.m)(KK.x, KK.y), 0 === KK.x && 0 === KK.y || sK.m.OU("stickMoved")
    }
    const Ep = (0, AK.memo)((function() {
        const KK = Tp(),
          wK = (0, Jw.d)(),
          {
            joystickMode: iK,
            touchSpeedCurve: pK,
            autorun: aK
          } = (0, uK.t)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, AK.useEffect)((() => ((0, mi.g)(yi.u.TouchControls, yi.u.TouchControls), () => {
          (0, mi.g)(yi.u.TouchControls, 0), (0, Si.m)(0, 0)
        })), []), (0, AK.useEffect)(Sp, []), (0, UK.jsx)("div", {
          className: VK()("TouchMovementWrapper", {
            Hidden: KK,
            UnderInventory: wK
          }),
          "data-camera-keeper": "",
          children: (0, UK.jsx)(gp, {
            onMove: Gp,
            mode: iK,
            speedCurve: pK ? Hp : void 0,
            autorun: aK,
            keys: (0, UK.jsx)(dp, {
              atHome: !(0, qp.u)(iK)
            })
          })
        })
      })),
      kp = (0, AK.memo)((function() {
        const KK = Tp(),
          wK = (0, Jw.d)(),
          iK = KK || wK,
          {
            clientEscMenuOptions: pK
          } = (0, uK.t)(["clientEscMenuOptions"]),
          aK = pK.touchActionButtons;
        (0, AK.useEffect)((() => new ep(Si.j).start()), []), (0, AK.useEffect)((() => {
          sK.m.OU(tw.d)
        }), [iK]);
        const XK = (0, AK.useRef)(null),
          rK = (0, Yw.e)(aK, XK);
        return (0, UK.jsxs)("div", {
          ref: XK,
          className: VK()("TouchComponentsButtons", {
            Hidden: iK
          }),
          "data-camera-keeper": "",
          children: [(0, UK.jsx)(Dp, {
            lockable: pK.jumpLock && !iK
          }), (0, UK.jsx)(ra, {
            hidden: iK,
            actionButtons: aK,
            contextSlots: rK
          }), (0, UK.jsx)(lp, {}), (0, UK.jsx)(np, {}), (0, UK.jsx)(Mp, {
            hidden: iK
          })]
        })
      }));

    function lp() {
      const KK = (0, YK.h)("canCrouch"),
        wK = (0, TK.k)("crouching"),
        {
          keyRef: iK,
          handlers: pK
        } = (0, hp.n)(yi.t.Crouch, !1 !== KK),
        aK = (0, mp.c)();
      return !1 === KK ? null : (0, UK.jsx)(hp.e, {
        ref: iK,
        slot: hp.g.Crouch,
        className: VK()("CrouchKey", {
          CrouchKeyHinted: aK
        }),
        lit: wK,
        ...pK,
        children: (0, UK.jsx)(dK.b, {
          name: "arrow-down-to-line"
        })
      })
    }

    function np() {
      const {
        t: KK
      } = (0, gK.C)(), wK = (0, YK.h)("canUseZoomKey"), {
        keyRef: iK,
        handlers: pK
      } = (0, hp.n)(yi.t.Zoom, !1 !== wK);
      return !1 === wK ? null : (0, UK.jsx)(hp.e, {
        ref: iK,
        slot: hp.g.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": KK("touchKeys:zoom"),
        ...pK,
        children: (0, UK.jsx)(dK.b, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const Bp = [{
        icon: "arrows-rotate"
      }],
      Ka = [{
        icon: "Arrow"
      }],
      wa = [{
        icon: "crosshairs"
      }],
      ia = [{
        icon: "swords"
      }],
      pa = [{
        icon: "hand-back-point-up"
      }],
      aa = [{
        icon: "Firecracker"
      }];

    function Aa(KK, wK, iK, pK) {
      return {
        id: JSON.stringify(wK),
        render: aK => (0, UK.jsx)(Qa, {
          code: KK,
          slot: aK,
          icon: wK,
          label: pK,
          hidden: iK
        })
      }
    }

    function Xa(KK, wK) {
      return {
        id: "fly",
        render: iK => (0, UK.jsx)(Va, {
          slot: iK,
          flying: KK,
          label: wK
        })
      }
    }

    function Va(KK) {
      let {
        slot: wK,
        flying: iK,
        label: pK
      } = KK;
      return (0, UK.jsx)(hp.e, {
        slot: wK,
        className: "FlyKey",
        lit: iK,
        label: pK,
        ...(0, hp.m)(((KK, wK) => {
          (0, zi.y)(yi.t.Fly, KK, wK)
        })),
        children: (0, UK.jsx)(dK.b, {
          name: "feather-pointed"
        })
      })
    }

    function ra(KK) {
      var wK, iK, pK, aK, AK, XK;
      let {
        hidden: VK,
        actionButtons: rK,
        contextSlots: QK
      } = KK;
      const {
        t: WK
      } = (0, gK.C)(), {
        gun: vK,
        aimable: sK,
        chargeName: jK,
        dashName: tK
      } = (0, TK.k)("heldItemAim"), RK = (0, TK.k)("gliderBoostFuel"), {
        canFly: cK,
        flying: PK
      } = (0, TK.k)("flight"), uK = (0, YK.h)("touchscreenActionButton"), qK = (0, ap.z)((0, sp.c)().hudElements, "extra"), IK = vK ? Bp : uK, LK = sK ? {
        icon: Ka,
        label: WK("touchKeys:aim")
      } : null, HK = null !== jK ? {
        icon: [{
          icon: jK
        }]
      } : null, hK = null !== tK ? {
        icon: [{
          icon: tK
        }],
        label: WK("touchKeys:dash"),
        zone: Si.d.Use
      } : null, NK = vK && LK ? {
        icon: ia,
        label: WK("touchKeys:fire")
      } : null, bK = null !== (wK = null !== (iK = null !== NK && void 0 !== NK ? NK : LK) && void 0 !== iK ? iK : HK) && void 0 !== wK ? wK : hK, CK = null !== (pK = null === (aK = null !== (AK = null !== HK && void 0 !== HK ? HK : LK) && void 0 !== AK ? AK : hK) || void 0 === aK ? void 0 : aK.icon) && void 0 !== pK ? pK : pa, DK = [!rK && bK ? Aa(null !== (XK = bK.zone) && void 0 !== XK ? XK : Si.d.Action2, bK.icon, VK, bK.label) : null, vK ? Aa(Si.d.Action3, wa, VK, WK("touchKeys:scope")) : null, cK ? Xa(PK, WK("touchKeys:fly")) : null];
      return (0, UK.jsxs)(UK.Fragment, {
        children: [IK && (0, UK.jsx)(Qa, {
          code: Si.d.Action1,
          slot: hp.g.Game,
          icon: IK,
          label: vK ? WK("touchKeys:reload") : void 0,
          hidden: VK
        }, JSON.stringify(IK)), rK && (0, UK.jsxs)(UK.Fragment, {
          children: [(0, UK.jsx)(Qa, {
            code: Si.d.Attack,
            slot: hp.g.Attack,
            icon: ia,
            name: WK("touchKeys:attack"),
            hidden: VK
          }), (!vK || qK) && (0, UK.jsx)(Qa, {
            code: Si.d.Use,
            slot: hp.g.Use,
            icon: CK,
            name: WK("touchKeys:use"),
            hidden: VK
          })]
        }), (0, hp.j)(DK, QK), RK > 0 && (0, UK.jsx)(Qa, {
          code: Si.d.Boost,
          slot: hp.g.Context,
          className: "BoostKey",
          icon: aa,
          label: WK("touchKeys:boost", {
            fuel: RK > 99 ? "99+" : RK
          }),
          hidden: VK
        })]
      })
    }

    function Qa(KK) {
      let {
        code: wK,
        slot: iK,
        icon: pK,
        label: aK,
        name: AK,
        hidden: XK,
        className: rK
      } = KK;
      const QK = (0, hp.s)(wK, XK);
      return (0, UK.jsx)(hp.e, {
        ref: QK,
        slot: iK,
        className: VK()("TouchActionKey", rK),
        canvasZone: !0,
        label: aK,
        role: void 0 !== AK ? "img" : void 0,
        "aria-label": AK,
        children: (0, UK.jsx)(WK.b, {
          text: pK
        })
      })
    }
    var Wa = iK(4806),
      Ua = iK(1105),
      va = iK(42738),
      sa = iK(1409),
      ja = iK.n(sa);

    function ta(KK) {
      return "string" === typeof KK ? KK : "str" in KK && "string" === typeof KK.str ? KK.str : null
    }

    function Ra(KK) {
      let wK = null,
        iK = !1;
      for (let AK = 0; AK < KK.length; AK++) {
        const XK = ta(KK[AK]);
        if (null === XK) continue;
        const VK = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(XK);
        if (null !== wK || null === VK && /\d/.test(XK)) return null;
        if (null !== VK && (iK || VK[1].includes("+"))) {
          var pK, aK;
          const KK = null !== (pK = null === (aK = VK[3]) || void 0 === aK ? void 0 : aK.length) && void 0 !== pK ? pK : 0;
          wK = {
            part: AK,
            before: VK[1],
            amount: Number(0 === KK ? VK[2] : `${VK[2]}.${VK[3]}`),
            decimals: KK
          }
        }
        iK ||= XK.includes("+")
      }
      return wK
    }

    function ca(KK) {
      return "string" === typeof KK ? "" : {
        ...KK,
        str: ""
      }
    }

    function Pa(KK, wK) {
      const iK = Ra(KK),
        pK = Ra(wK);
      if (null === iK || null === pK || KK.length !== wK.length || iK.part !== pK.part || iK.before !== pK.before) return null;
      if (!KK.every(((KK, pK) => pK === iK.part ? ja()(ca(KK), ca(wK[pK])) : ja()(KK, wK[pK])))) return null;
      const aK = Math.max(iK.decimals, pK.decimals);
      if (aK > 20) return null;
      const AK = (iK.amount + pK.amount).toFixed(aK);
      if (Number(AK) > Number.MAX_SAFE_INTEGER) return null;
      const XK = `${iK.before}${0===aK?AK:AK.replace(/\.?0+$/,"")} XP`;
      return KK.map(((KK, wK) => wK !== iK.part ? KK : "string" === typeof KK ? XK : {
        ...KK,
        str: XK
      }))
    }

    function ua(KK) {
      return null !== Ra(KK)
    }
    const Ya = (0, AK.memo)((function() {
      (0, hK.b)();
      const KK = (0, AK.useRef)([]),
        wK = (0, oK.e)(),
        iK = (0, AK.useRef)(0),
        pK = (0, AK.useRef)(0),
        aK = (0, AK.useRef)([]),
        XK = (0, AK.useRef)(null);

      function VK(wK) {
        KK.current = KK.current.filter((KK => KK.id !== wK))
      }

      function rK(iK, pK, aK, AK, XK) {
        if (XK && ua(iK)) {
          const wK = KK.current.filter((KK => KK.isMessage && ua(KK.content)));
          wK.length >= 6 && (clearTimeout(wK[0].removeTimeout), VK(wK[0].id))
        }
        const rK = (0, Ua.d)(),
          QK = setTimeout((() => {
            VK(rK), wK()
          }), AK);
        jK.gameBridge.send("recordFlyingMiddleText", {
          content: iK,
          pp: pK,
          angle: aK,
          ap: AK
        }), KK.current.push({
          id: rK,
          content: iK,
          pp: pK,
          ap: AK,
          removeTimeout: QK,
          angle: aK,
          isMessage: XK
        }), wK()
      }
      return (0, TK.c)("shotDamageToShow", (KK => {
        let {
          damage: wK,
          wasCrit: iK,
          distance: pK
        } = KK;
        const aK = -Math.PI / 4 + Math.random() * Math.PI / 2;
        rK(iK ? [{
          str: wK.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [wK.toString()], pK, aK, 1e3, !1)
      })), (0, QK.f)("flyingMiddleMessage", (KK => {
        let {
          content: wK,
          pp: AK,
          ap: VK
        } = KK, QK = !1;
        for (let iK = aK.current.length - 1; iK >= 0 && !QK; iK--) {
          const KK = aK.current[iK],
            pK = KK.pp === AK && KK.ap === VK ? Pa(KK.content, wK) : null;
          null !== pK && (KK.content = pK, QK = !0)
        }
        QK || aK.current.push({
          content: wK,
          pp: AK,
          ap: VK
        });
        const WK = () => {
          const {
            content: KK,
            pp: wK,
            ap: AK
          } = aK.current.shift(), XK = function(KK) {
            const wK = -Math.PI / 4,
              iK = Math.PI / 4,
              pK = iK - wK,
              aK = (1 + Math.sqrt(5)) / 2,
              AK = 2 * Math.PI / (aK * aK);
            let XK = KK + AK;
            for (; XK > iK;) XK -= pK;
            for (; XK < wK;) XK += pK;
            const VK = Math.PI / 6;
            if (Math.abs(XK - KK) < VK) {
              XK = KK + (Math.sign(XK - KK) || 1) * VK, XK > iK && (XK = KK - VK), XK < wK && (XK = KK + VK)
            }
            return XK
          }(pK.current);
          pK.current = XK, iK.current = Date.now(), rK(KK, wK, XK, AK, !0)
        };
        if (!XK.current) {
          const KK = () => {
            aK.current.length > 0 && WK(), 0 === aK.current.length && (clearInterval(XK.current), XK.current = null)
          };
          XK.current = setInterval(KK, 200), iK.current + 200 < Date.now() && KK()
        }
        for (; aK.current.length > 4;) WK()
      })), (0, QK.f)("forceFlyingMiddleMessage", (KK => {
        let {
          content: wK,
          pp: iK,
          angle: pK,
          ap: aK
        } = KK;
        rK(wK, iK, pK, aK, !0)
      })), (0, AK.useEffect)((() => () => {
        clearInterval(XK.current), XK.current = null;
        for (const wK of KK.current) clearTimeout(wK.removeTimeout)
      }), []), (0, va.e)(KK.current.some((KK => KK.isMessage))), (0, UK.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: KK.current.map((KK => {
          const {
            id: wK,
            content: iK,
            pp: pK,
            ap: aK,
            angle: AK
          } = KK;
          return KK.pos || (KK.pos = function(KK, wK) {
            const iK = 50 / (KK ** .7 * .35);
            return {
              x: iK * Math.sin(wK),
              y: -iK * Math.cos(wK)
            }
          }(pK, AK)), (0, UK.jsx)(qa, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: aK,
            enterActiveStyle: {
              transform: `translate(${KK.pos.x}vw, ${KK.pos.y}vh)`,
              transition: `transform ${aK}ms ease-out`
            },
            children: (0, UK.jsx)("div", {
              children: (0, UK.jsx)(WK.b, {
                text: iK
              })
            })
          }, wK)
        }))
      })
    }));

    function qa(KK) {
      let {
        children: wK,
        className: iK,
        classNames: pK,
        timeout: aK,
        enterActiveStyle: XK
      } = KK;
      const [VK, rK] = (0, AK.useState)(!1), [QK, WK] = (0, AK.useState)(!1), vK = (0, AK.useRef)(null);
      return (0, AK.useEffect)((() => {
        rK(!0)
      }), []), (0, UK.jsx)(Wa.c, {
        className: iK,
        classNames: pK || iK,
        in: VK,
        timeout: aK,
        nodeRef: vK,
        onEntering: () => {
          WK(!0)
        },
        children: (0, AK.cloneElement)(wK, {
          ref: vK,
          style: QK && XK || void 0
        })
      })
    }
    var ga = iK(42830);

    function Ia() {
      var KK, wK;
      const iK = (0, TK.k)("health"),
        pK = null !== (KK = null === (wK = (0, YK.h)("_spectatorHud")) || void 0 === wK ? void 0 : wK.watchingId) && void 0 !== KK ? KK : null;
      return (0, UK.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, UK.jsx)(ga.c, {
          placement: "statBars"
        }), (0, UK.jsx)(La, {
          actualValue: iK.shield,
          maxValue: iK.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, UK.jsx)(La, {
          actualValue: iK.health,
          maxValue: iK.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (aK = iK.health, AK = iK.maxHealth, null !== aK && null !== AK && AK > 0 && aK > 0 && Math.ceil(aK) < .2 * AK && (0, UK.jsx)(Ha, {
            health: iK.health
          }, null !== pK && void 0 !== pK ? pK : ""))
        })]
      });
      var aK, AK
    }

    function La(KK) {
      let {
        actualValue: wK,
        maxValue: iK,
        hideAtValue: pK,
        icon: aK,
        className: AK,
        outline: XK
      } = KK;
      return (0, hK.e)(), null === wK || null === iK || wK === pK || iK === pK ? null : (0, UK.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, UK.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, UK.jsx)("div", {
            className: `BottomScreenStatBar ${AK}`,
            style: {
              transform: `scaleX(${Math.max(wK/iK,0)})`,
              transformOrigin: "left center"
            }
          }), (0, UK.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, UK.jsx)(dK.b, {
              name: aK
            }), ` ${Math.ceil(wK)}/${iK}`]
          })]
        }), XK]
      })
    }

    function Ha(KK) {
      let {
        health: wK
      } = KK;
      const [iK, pK] = (0, AK.useState)({
        health: wK,
        hits: 0
      });
      return wK !== iK.health && pK({
        health: wK,
        hits: wK < iK.health ? iK.hits + 1 : iK.hits
      }), (0, UK.jsx)("div", {
        className: "LowHealthOutline"
      }, iK.hits)
    }
    var ha = iK(39786),
      Na = iK(7700),
      ba = iK(110),
      Ca = iK(1574),
      Da = iK(6351),
      Ja = iK(1974),
      Ma = iK(1777),
      Oa = iK(7069),
      da = iK(4197),
      fa = iK(2765),
      ea = iK(3174),
      oa = iK(117),
      Fa = iK(7142),
      Za = iK(775);

    function xa(KK, wK) {
      let {
        shownName: iK,
        lifeformType: pK
      } = KK;
      return null !== iK ? iK : null !== pK ? wK(`lifeform:${(0,zK.id)(pK)}`) : null
    }
    var ya = iK(5315),
      za = iK(5309),
      Sa = iK(7236),
      ma = iK(5356),
      Ta = iK(5948),
      Ga = iK(39992),
      Ea = iK(1397),
      ka = iK(5921);

    function la(KK) {
      let {
        config: wK,
        track: iK,
        xp: pK,
        tileState: aK
      } = KK;
      const {
        t: AK
      } = (0, gK.C)(), XK = (0, Ea.c)().userContext.getOwnedCosmeticPacks(), rK = (0, ma.l)(wK, pK), QK = (0, ma.m)(wK, pK), WK = rK < wK.tierCount ? rK + 1 : null, vK = Math.min(4, wK.tierCount), sK = Math.max(1, Math.min(rK - 1, wK.tierCount - vK + 1)), jK = null !== WK ? WK - sK : rK - sK, tK = null !== WK && WK > sK ? WK - sK : jK + 1, RK = QK.xpForNextTier - QK.xpIntoTier, cK = QK.xpForNextTier > 0 ? QK.xpIntoTier / QK.xpForNextTier : 1, PK = {
        "--road-cols": vK,
        "--road-fill": jK,
        "--road-chip": tK
      }, uK = [];
      for (let VK = 0; VK < vK; VK++) uK.push(sK + VK);
      return (0, UK.jsxs)("div", {
        className: "SeasonPassRoad",
        style: PK,
        children: [(0, UK.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, UK.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, UK.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), uK.map((KK => (0, UK.jsxs)("div", {
            className: VK()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: KK === WK,
              SeasonPassRoadColumnAhead: null !== WK && KK > WK
            }),
            children: [(0, UK.jsx)(Ta.c, {
              reward: (0, ma.g)(wK, {
                tier: KK,
                track: iK
              }),
              tileState: aK(KK),
              track: iK,
              size: "small",
              ownedSuperGems: (0, ka.j)(wK, {
                tier: KK,
                track: iK
              }, XK)
            }), (0, UK.jsx)(Ga.c, {
              tier: KK,
              state: KK === WK ? "earning" : KK <= rK ? "reached" : "locked",
              progress: cK,
              size: "small"
            })]
          }, KK))), null !== WK && (0, UK.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: AK("seasonPass:xpToGo", {
              xp: RK
            })
          })]
        }), sK + vK - 1 < wK.tierCount && (0, UK.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", wK.tierCount]
        })]
      })
    }
    var na = iK(5300);
    const Ba = (0, AK.memo)((function() {
      const {
        t: KK
      } = (0, gK.C)(), wK = (0, Sa.c)(), iK = (0, za.k)("listen");
      if (null === wK || wK.seasonPassRoomXp <= 0) return null;
      const pK = "loaded" === iK.status ? iK.view : null,
        aK = pK ? pK.config : (0, na.d)(),
        AK = za.c.getProvisionalXp(wK),
        XK = wK.seasonPassLifeXp > 0 ? KK("seasonPass:xpThisLife", {
          xp: wK.seasonPassLifeXp
        }) : KK("seasonPass:xpSinceJoined", {
          xp: wK.seasonPassRoomXp
        }),
        VK = pK ? (0, ya.k)(pK) : null;
      return (0, UK.jsxs)(Ca.d, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, UK.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [XK, VK && (0, UK.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, UK.jsx)(dK.b, {
              name: "angles-up"
            }), " ", KK("seasonPass:xpBoostMultiplier", {
              multiplier: VK.multiplier
            })]
          })]
        }), aK && null !== AK && (0, UK.jsx)(KA, {
          config: aK,
          view: pK,
          xp: AK
        })]
      })
    }));

    function KA(KK) {
      var wK;
      let {
        config: iK,
        view: pK,
        xp: aK
      } = KK;
      const AK = null !== pK && void 0 !== pK && pK.state.hasHyperRank ? "hyper" : "free",
        XK = pK ? {
          ...pK.state,
          xp: Math.max(aK, pK.state.xp)
        } : null;
      return (0, UK.jsx)(la, {
        config: iK,
        track: AK,
        xp: null !== (wK = null === XK || void 0 === XK ? void 0 : XK.xp) && void 0 !== wK ? wK : aK,
        tileState: KK => XK ? (0, ya.o)(iK, XK, {
          tier: KK,
          track: AK
        }) : "locked"
      })
    }
    var wA = iK(7080),
      iA = iK(7084),
      pA = iK(6544),
      aA = iK(7338);

    function AA() {
      const {
        isUiHiddenByPostMatch: KK
      } = (0, uK.t)(["isUiHiddenByPostMatch"]), wK = !0 === (0, aA.o)();
      return KK && wK && (0, pA.m)()
    }

    function XA() {
      const [KK] = (0, hK.b)();
      return KK > 925
    }
    const VA = "postMatchPlayInLobby";

    function rA() {
      sK.m.OU(VA, null)
    }
    var QA = iK(42834),
      WA = iK(7066),
      UA = iK(7335);

    function vA(KK, wK) {
      return KK.left < wK.right && KK.right > wK.left
    }
    const sA = `${UA.B}, .MiddleTextTop`;

    function jA(KK, wK) {
      (0, AK.useLayoutEffect)((() => {
        const iK = KK.current,
          pK = null === iK || void 0 === iK ? void 0 : iK.firstElementChild;
        if (!wK || !iK || !pK) return;
        let aK = 0,
          AK = null;
        const XK = () => {
            const {
              top: KK,
              bottom: wK,
              left: XK,
              right: VK,
              height: rK
            } = pK.getBoundingClientRect();
            AK = rK;
            let QK = 0;
            if (uK.e.get("isTouchScreen") && window.matchMedia(qw.f).matches) {
              const pK = uK.e.get("notchSize").top * window.innerHeight / 100;
              QK = function(KK, wK, iK, pK) {
                if (!wK || !vA(KK, wK) || KK.bottom <= wK.top || KK.top >= wK.bottom) return 0;
                const aK = iK.filter((wK => vA(KK, wK))).reduce(((KK, wK) => Math.max(KK, wK.bottom)), pK),
                  AK = Math.floor(KK.top - aK - 4);
                return Math.max(0, Math.min(Math.ceil(KK.bottom - wK.top), AK))
              }({
                top: KK + aK,
                bottom: wK + aK,
                left: XK,
                right: VK
              }, function() {
                const KK = document.querySelector(".RightInfoDivContainer .RightInfoDiv"),
                  wK = null === KK || void 0 === KK ? void 0 : KK.closest(".RightElements");
                if (!KK || !wK || "hidden" === getComputedStyle(KK).visibility && "hidden" !== getComputedStyle(wK).visibility) return null;
                const iK = (0, WA.e)(KK);
                return iK.height > 0 ? iK : null
              }(), function(KK) {
                var wK, iK;
                const pK = null !== (wK = null === (iK = KK.closest(".RespawnBackgroundScreen")) || void 0 === iK ? void 0 : iK.querySelectorAll(".BackButton")) && void 0 !== wK ? wK : [];
                return [...document.querySelectorAll(sA), ...pK].map((KK => KK.getBoundingClientRect())).filter((KK => KK.height > 0))
              }(iK), pK)
            }
            QK !== aK && (aK = QK, iK.style.top = QK > 0 ? -QK + "px" : "")
          },
          VK = new ResizeObserver((() => {
            pK.getBoundingClientRect().height !== AK && XK()
          }));
        VK.observe(pK);
        let rK = 0;
        const QK = () => {
            XK(), cancelAnimationFrame(rK), rK = requestAnimationFrame((() => {
              rK = requestAnimationFrame(XK)
            }))
          },
          WK = (0, Hi.p)(QK),
          UK = (0, sK.o)("appManagerUpdated|notchSize", QK);
        return () => {
          cancelAnimationFrame(rK), VK.disconnect(), WK(), UK(), iK.style.top = ""
        }
      }), [KK, wK])
    }
    const tA = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      RA = {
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

    function cA(KK) {
      const wK = (0, Ww.z)(KK);
      return null === wK ? (0, Ww.f)(KK) : RA[wK]
    }
    const PA = (0, AK.memo)((function() {
      var KK, wK;
      const iK = (0, hK.b)(),
        pK = (0, tK.useNavigatePreserveSearch)(),
        {
          t: aK
        } = (0, gK.C)(),
        {
          loadingOverlayVisible: XK
        } = (0, uK.t)(["loadingOverlayVisible"]),
        rK = (0, kK.A)(),
        [WK, vK] = (0, AK.useState)(!1),
        [sK, RK] = (0, AK.useState)(!0),
        [cK, PK] = (0, AK.useState)(null),
        qK = (0, oK.e)();
      (0, QK.f)(bw.e, qK);
      const IK = (0, bw.w)(),
        LK = (0, bw.o)(),
        HK = (0, QA.c)(),
        NK = (0, YK.h)("respawnButtonText"),
        bK = (0, YK.h)("usePlayAgainButton"),
        CK = (0, YK.h)("useRespawnButton"),
        {
          gameNameWithVariation: DK
        } = (0, TK.k)("connectedGame"),
        JK = (0, AK.useRef)(fa.e.get("secsToRespawn")),
        MK = (0, AK.useRef)(jK.gameBridge.latest("localPlayerAlive")),
        OK = (0, AK.useRef)(fa.e.get("secsToRespawn")),
        fK = (0, AK.useRef)(fa.e.get("autoRespawn")),
        eK = (0, AK.useRef)(null);
      (0, AK.useEffect)((() => () => {
        clearInterval(eK.current)
      }), []);
      const FK = (0, AK.useRef)(0),
        ZK = (0, AK.useRef)(0),
        [xK, yK] = (0, AK.useState)(!1),
        [zK, SK] = (0, AK.useState)(!1),
        mK = (0, AK.useRef)(!1),
        GK = (0, AK.useRef)(null),
        EK = KK => {
          mK.current = KK, SK(KK), KK || (clearTimeout(GK.current), GK.current = null)
        };
      (0, AK.useEffect)((() => () => {
        clearTimeout(GK.current)
      }), []);
      const lK = (0, AK.useRef)(null),
        nK = (0, AK.useRef)(null),
        BK = (0, AK.useRef)(null),
        Kw = (0, AK.useRef)(null);
      jA(Kw, WK), (0, YK.e)("secsToRespawn", (KK => {
        console.log("Received new secsToRespawn with", KK, "and current canRespawn value of ", fK.current), OK.current = KK, aw()
      })), (0, YK.e)("autoRespawn", (KK => {
        console.log("Received autorespawn", KK, "current canRespawn value of ", JK.current), fK.current = KK, aw()
      }));
      const ww = KK => {
        console.log("Updating respawn component from localPlayerAliveSet. isAlive:", KK), KK || FK.current++, MK.current = KK, aw()
      };
      (0, TK.c)("localPlayerAliveSet", ww), (0, QK.f)(da.H, (KK => {
        "connected" === KK && !MK.current && fK.current && JK.current <= 0 && (ZK.current = 0, Xw())
      })), (0, QK.f)(VA, (() => {
        MK.current || fK.current || !fa.e.get("useRespawnButton") || (EK(!0), Aw(1e3 * Math.max(JK.current, 0)), JK.current <= 0 && Xw())
      })), (0, AK.useEffect)((() => {
        const KK = jK.gameBridge.latest("localPlayerAlive");
        KK === MK.current ? (console.log("Updating respawn component from initial mount"), aw()) : ww(KK)
      }), []), (0, AK.useEffect)((() => {
        if (WK) return uK.e.set({
          deathScreenShown: !0
        }), () => {
          uK.e.set({
            deathScreenShown: !1
          })
        }
      }), [WK]), (0, AK.useEffect)((() => {
        if (WK) {
          yK(!1);
          const KK = setTimeout((() => {
            yK(!0)
          }), 600);
          return () => {
            clearTimeout(KK)
          }
        }
        return () => {}
      }), [WK]);
      (0, TK.c)("kill", (KK => {
        let {
          killer: wK,
          victim: iK,
          withItem: pK
        } = KK;
        if (!iK.local) return;
        const AK = ((KK, wK) => {
          if (KK.local) {
            const KK = tA[wK];
            return KK ? aK(KK) : null
          }
          const iK = xa(KK, aK);
          return iK ? aK("respawnPage:killedBy", {
            name: iK
          }) : null
        })(wK, pK);
        AK && PK({
          text: AK,
          deathCount: MK.current ? FK.current + 1 : FK.current
        })
      }));
      const iw = () => {
          WK && fK.current && MK.current && xK && vK(!1)
        },
        pw = WK && fK.current && MK.current && xK && !XK;
      (0, QK.f)("usedKeyboard", (() => {
        iw()
      })), (0, iA.d)("respawn", pw, iw);
      const aw = () => {
          RK(OK.current >= 3 || !fK.current), MK.current ? (clearInterval(eK.current), eK.current = null, mK.current && EK(!1), fK.current && !(0, bw.g)() ? qK() : vK(!1)) : (vK(!0), JK.current = OK.current, qK(), console.log("Running respawn stats updated", fK.current, JK.current), fK.current && JK.current <= 0 && Xw(), clearInterval(eK.current), JK.current > 0 && (eK.current = setInterval((() => {
            JK.current = Math.max(JK.current - 1, 0), qK(), JK.current <= 0 && (clearInterval(eK.current), eK.current = null, (fa.e.get("autoRespawn") || mK.current) && Xw())
          }), 1e3)))
        },
        Aw = function() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          mK.current && (clearTimeout(GK.current), GK.current = setTimeout((() => {
            mK.current && !MK.current && EK(!1)
          }), 5e3 + KK))
        },
        Xw = () => {
          if (Date.now() - ZK.current > 1e3) {
            const KK = () => {
              jK.gameBridge.send("respawn", null), ZK.current = Date.now(), Aw()
            };
            fa.e.get("autoRespawn") ? KK() : (clearTimeout(GK.current), GK.current = null, (0, Ma.kb)((() => {
              KK()
            }), "video_respawn"))
          } else Aw()
        },
        Vw = (0, AK.useMemo)((() => {
          var KK;
          return null === (KK = (0, oa.s)(DK)) || void 0 === KK ? void 0 : KK.otherGameLinksOnRespawnPage
        }), [DK]),
        rw = 0 === JK.current,
        Ww = (null === cK || void 0 === cK ? void 0 : cK.deathCount) === FK.current ? cK.text : null,
        Uw = AA(),
        vw = !1 === (0, aA.o)(),
        sw = null === (0, YK.h)("postMatchReport"),
        [jw, tw] = (0, AK.useState)(!1),
        [Rw, Pw] = (0, AK.useState)(Uw);
      Rw !== Uw ? (Pw(Uw), tw(!Uw && sw)) : jw && WK && tw(!1), (0, AK.useEffect)((() => {
        if (!jw) return;
        const KK = setTimeout((() => {
          tw(!1)
        }), 3e3);
        return () => {
          clearTimeout(KK)
        }
      }), [jw]);
      const uw = Uw || jw && !WK && !MK.current || zK,
        Yw = (WK && sK || uw) && !XK,
        qw = function(KK, wK) {
          const {
            isUiHiddenByPostMatch: iK
          } = (0, uK.t)(["isUiHiddenByPostMatch"]), pK = AA(), [aK, XK] = (0, AK.useState)(!1), [VK, rK] = (0, AK.useState)(!1);
          !aK && KK && pK && XK(!0), !VK || aK && !iK ? aK && VK && !KK && XK(!1) : rK(!1);
          const QK = aK && !iK && !VK && !wK;
          return (0, AK.useEffect)((() => {
            if (!QK) return;
            const KK = setTimeout((() => {
              rK(!0)
            }), 1e4);
            return () => {
              clearTimeout(KK)
            }
          }), [QK]), aK
        }(Yw, XK),
        gw = (0, Qw.m)(cA),
        Iw = rK && pw && null !== (KK = null === (wK = (0, Gw.f)()) || void 0 === wK ? void 0 : wK.getBoundButton("menuConfirm")) && void 0 !== KK ? KK : null,
        Lw = (KK, wK) => aK("respawnPage:actionInSeconds", {
          action: KK,
          seconds: wK
        }),
        Hw = KK => rw ? KK : Lw(KK, JK.current),
        hw = KK => {
          const wK = OK.current;
          return (0, UK.jsx)("span", {
            className: "RespawnActionLabel",
            "data-fit": wK > 0 ? Lw(KK, wK) : KK,
            children: (0, UK.jsx)("span", {
              children: Hw(KK)
            })
          })
        },
        Nw = (0, UK.jsxs)(UK.Fragment, {
          children: [null === Iw && (MK.current ? aK("respawnPage:pressAnywhereToContinue") : rw ? aK("respawnPage:respawning") : Hw(aK("general:respawn"))), null !== Iw && (0, UK.jsx)(wA.c, {
            text: aK("controller:screensPressToContinue", {
              button: wA.g
            }),
            glyph: Iw,
            className: "AutoRespawnContinueGlyph"
          })]
        });
      return (0, UK.jsx)(ha.c, {
        showing: WK && !zK,
        globallyUniqueKey: "RespawnComponent",
        alwaysMountChildren: !0,
        children: (0, UK.jsx)(Oa.b, {
          show: WK || uw,
          className: VK()({
            RespawnFramingPostMatch: uw,
            RespawnBannerTail: uw && !Uw,
            RespawnOverGameResults: vw
          }),
          "data-holds-camera-keeper": "",
          children: (0, UK.jsxs)(Na.b, {
            close: iw,
            escDoesExit: MK.current,
            togglePointerLock: !1,
            closeOnPressBackground: !1,
            className: "RespawnBackgroundScreen",
            padLayerKind: fK.current || XK || zK ? null : "death",
            padBackCloses: !1,
            cameraKeeper: !0,
            children: [(0, Za.is99NightsCrazyGamesBundle)() && (0, UK.jsx)(Ja.b, {
              onClick: ea.i,
              children: aK("homePage:backToGames")
            }), (0, UK.jsxs)("div", {
              className: "RespawnContainer",
              "data-click-sound": "off",
              onClick: iw,
              children: [(0, UK.jsxs)("div", {
                className: "RespawnTop",
                children: [(0, UK.jsx)("div", {
                  ref: nK,
                  className: "RespawnSideSquareBannerDiv",
                  children: iK[0] > 925 && (0, pA.m)() && (0, UK.jsx)(Da.b, {
                    info: {
                      adType: "square",
                      adId: 1,
                      adAlias: "banner_respawn_1"
                    },
                    sizeInfo: {
                      parentRef: nK
                    },
                    showing: Yw,
                    covered: gw,
                    coverPausesRefresh: !0,
                    keepsAd: qw,
                    horizontalAlign: "start",
                    extraContrastBackgroundBox: "left",
                    noFillShowBloxdAdProbability: 0
                  })
                }), (0, UK.jsx)("div", {
                  ref: Kw,
                  className: "RespawnMainContent",
                  children: (0, UK.jsxs)(Ca.d, {
                    level: 3,
                    surface: "page",
                    className: VK()("RespawnMainContentInner", {
                      RespawnMainContentInnerPad: rK
                    }),
                    children: [fK.current && (null === IK || void 0 === IK ? void 0 : IK({
                      secondsLeft: JK.current,
                      totalSeconds: OK.current,
                      alive: MK.current,
                      showing: WK,
                      status: Nw
                    })), fK.current && !IK && (0, UK.jsxs)("div", {
                      className: "AutoRespawnDeathInfo",
                      children: [(0, UK.jsxs)("div", {
                        className: "AutoRespawnDeathTitle FullyFancyText",
                        children: [(0, UK.jsx)(dK.b, {
                          name: "skull",
                          className: "AutoRespawnDeathIcon"
                        }), aK("respawnPage:youDied")]
                      }), (0, UK.jsx)("div", {
                        className: "AutoRespawnDeathCause FullyFancyText",
                        children: Nw
                      }), Ww && (0, UK.jsx)("div", {
                        className: "AutoRespawnStatus",
                        children: Ww
                      })]
                    }), !fK.current && (Cw = (0, UK.jsxs)(UK.Fragment, {
                      children: [(0, UK.jsxs)("div", {
                        className: VK()("RespawnPageButtons", {
                          RespawnPageButtonsVertical: !Vw
                        }),
                        children: [bK && (0, UK.jsx)(Ja.k, {
                          className: "RespawnPageButton",
                          padDefaultFocus: !0,
                          onClick: HK,
                          disabled: !rw || !xK,
                          touchPressOn: "pointerup",
                          children: hw(aK("respawnPage:playAgain"))
                        }), CK && (0, UK.jsx)(Ja.f, {
                          className: "RespawnPageButton",
                          onClick: Xw,
                          padDefaultFocus: !bK,
                          padBack: "sessionBasedGame:stayInLobby" === NK,
                          disabled: !rw || !xK,
                          touchPressOn: "pointerup",
                          children: hw(aK(NK))
                        }), !(0, Za.is99NightsCrazyGamesBundle)() && (0, UK.jsx)(Ja.R, {
                          className: "RespawnPageButton",
                          onClick: ea.i,
                          disabled: !rw || !xK,
                          touchPressOn: "pointerup",
                          children: hw(aK("respawnPage:exitGame"))
                        })]
                      }), Vw && (0, UK.jsxs)("div", {
                        className: "RespawnPageOtherGames",
                        children: [(0, UK.jsx)("div", {
                          className: "RespawnPanelSectionTitle",
                          children: aK("respawnPage:orTry")
                        }), (0, UK.jsx)("div", {
                          className: "RespawnPageOtherGameThumbnails",
                          children: Vw.map((KK => (0, UK.jsx)(Fa.i, {
                            source: {
                              type: "game",
                              gameNameWithVariation: KK
                            },
                            disabled: !rw || !xK,
                            gameWidth: "13rem",
                            hideDescription: !0,
                            hideFavourites: !0,
                            hideCcu: !0,
                            onClick: () => {
                              (0, uK.p)("inGameReplay"), pK((0, ba.d)(KK))
                            }
                          }, KK)))
                        })]
                      })]
                    }), LK ? LK(Cw, WK) : Cw), WK && (0, UK.jsx)(Ba, {})]
                  })
                }), (0, UK.jsx)("div", {
                  ref: BK,
                  className: "RespawnSideSquareBannerDiv"
                })]
              }), (0, UK.jsx)("div", {
                ref: lK,
                className: "RespawnBottom",
                children: (0, pA.m)() && (0, UK.jsx)(Da.b, {
                  info: {
                    adType: "leaderboard",
                    adId: 1,
                    adAlias: "banner_respawn_2"
                  },
                  sizeInfo: {
                    parentRef: lK
                  },
                  showing: Yw,
                  covered: gw,
                  coverPausesRefresh: !0,
                  keepsAd: qw,
                  verticalAlign: "end",
                  extraContrastBackgroundBox: "bottom",
                  noFillShowBloxdAdProbability: 1
                })
              })]
            })]
          })
        })
      });
      var Cw
    }));

    function uA(KK) {
      let {
        children: wK
      } = KK;
      return (0, TK.h)("connectedGame", (KK => KK.replay)) ? null : (0, AK.createElement)(AK.Fragment, null, wK)
    }
    var YA = iK(40025),
      qA = iK(1838),
      gA = iK(10973),
      IA = iK(10967),
      LA = iK(10960);

    function HA(KK) {
      let {
        children: wK
      } = KK;
      return (0, UK.jsx)("div", {
        className: "PostMatchTitleBand",
        children: wK
      })
    }

    function hA(KK) {
      let {
        view: wK
      } = KK;
      const {
        t: iK
      } = (0, gK.C)(), {
        report: pK,
        winningGroup: aK
      } = wK;
      if ("victory" === wK.result) return (0, UK.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: iK("postMatch:victory")
      });
      const AK = (0, gA.x)(wK),
        XK = null !== AK && void 0 !== AK ? AK : wK.winners[0];
      var VK;
      if ("teamWin" === pK.outcome && void 0 !== aK && void 0 === AK) return (0, UK.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, UK.jsx)(IA.j, {
          report: pK,
          group: aK
        }), " ", iK(void 0 === (null === (VK = pK.teamLabels) || void 0 === VK ? void 0 : VK[aK.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === pK.outcome && void 0 !== XK) {
        const KK = iK("postMatch:playerWins", {
          name: XK.name
        });
        return (0, UK.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: NA(KK),
          children: KK
        })
      }
      return (0, UK.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: iK("draw" === pK.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function NA(KK) {
      return {
        "--nameChars": Math.max([...KK].length, 1)
      }
    }

    function bA(KK) {
      let {
        report: wK,
        skip: iK
      } = KK;
      const pK = (0, TK.k)("players"),
        aK = (0, AK.useMemo)((() => {
          var KK;
          return (0, gA.i)(wK, null !== (KK = pK.localId) && void 0 !== KK ? KK : null)
        }), [wK, pK.localId]),
        XK = AA(),
        rK = XA();
      return (0, UK.jsx)(Na.b, {
        close: iK,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: VK()("PostMatchScreen", "PostMatchTitleScreen", `Result-${aK.result}`, {
          WithBanners: XK,
          WithSideBanner: XK && rK
        }),
        cameraKeeper: !0,
        children: (0, UK.jsx)(HA, {
          children: (0, UK.jsx)(hA, {
            view: aK
          })
        })
      })
    }
    var CA = iK(42840),
      DA = iK(40032),
      JA = iK(7340);
    const MA = (0, AK.lazy)((() => (0, qA.b)(Promise.all([iK.e(326), iK.e(325)]).then((() => iK(55257))), (KK => KK.PostMatchWinners)))),
      OA = (0, AK.memo)((function() {
        var KK;
        const wK = (0, YK.h)("postMatchReport"),
          iK = (0, aA.o)(),
          pK = (0, YA.c)(),
          aK = !0 === iK && !pK,
          [XK, VK] = (0, AK.useState)(null),
          {
            isUiHidden: rK
          } = (0, uK.t)(["isUiHidden"]),
          QK = null !== wK && aK && XK !== wK.matchKey && !rK,
          WK = null !== (KK = null === wK || void 0 === wK ? void 0 : wK.matchKey) && void 0 !== KK ? KK : null,
          vK = (0, AK.useRef)({
            key: null,
            at: 0
          });
        null !== WK && vK.current.key !== WK && (vK.current = {
          key: WK,
          at: performance.now()
        });
        const sK = (0, YK.h)("postMatchLobby"),
          jK = (0, AK.useRef)({
            lobby: null,
            at: 0
          });
        jK.current.lobby !== sK && (jK.current = {
          lobby: sK,
          at: performance.now()
        }), (0, AK.useEffect)((() => {
          null === WK ? (0, aA.g)() : (0, aA.e)(WK)
        }), [WK]), (0, AK.useEffect)((() => {
          null !== WK && void 0 !== iK && (0, aA.k)(WK, iK)
        }), [WK, iK]), (0, DA.o)(QK), (0, DA.e)(QK);
        const {
          titleShowing: tK,
          skip: RK
        } = function(KK, wK) {
          var iK;
          const pK = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.matchKey) && void 0 !== iK ? iK : null,
            aK = (0, AK.useRef)({
              key: null,
              at: 0
            });
          wK && null !== pK && aK.current.key !== pK && (aK.current = {
            key: pK,
            at: performance.now()
          });
          const XK = null !== KK && (0, gA.u)(KK) && aK.current.key === pK ? aK.current.at + gA.g : null,
            [VK, rK] = (0, AK.useState)(null),
            QK = null !== XK && VK !== XK && performance.now() < XK;
          return (0, AK.useEffect)((() => {
            if (null === XK || !QK) return;
            const KK = setTimeout((() => {
              rK(XK)
            }), Math.max(XK - performance.now(), 0));
            return () => {
              clearTimeout(KK)
            }
          }), [XK, QK]), {
            titleShowing: QK,
            skip: () => {
              rK(XK)
            }
          }
        }(wK, QK);
        return (0, UK.jsxs)(ha.c, {
          showing: QK,
          globallyUniqueKey: "PostMatchScreen",
          children: [QK && null !== wK && tK && (0, UK.jsx)(bA, {
            report: wK,
            skip: RK
          }), QK && null !== wK && !tK && (0, UK.jsx)(fA, {
            report: wK,
            arrivedAt: vK.current.at,
            lobbyStartsAt: dA(sK, jK.current.at),
            close: () => {
              VK(wK.matchKey)
            }
          }, wK.matchKey)]
        })
      }));

    function dA(KK, wK) {
      if (null !== KK) return KK.neverStarts ? "never" : null === KK.startsInMs ? null : wK + KK.startsInMs
    }

    function fA(KK) {
      let {
        report: wK,
        arrivedAt: iK,
        lobbyStartsAt: pK,
        close: aK
      } = KK;
      const XK = (0, TK.k)("players"),
        rK = (0, AK.useMemo)((() => {
          var KK;
          return (0, gA.i)(wK, null !== (KK = XK.localId) && void 0 !== KK ? KK : null)
        }), [wK, XK.localId]),
        QK = (0, CA.j)("number" === typeof pK ? pK : iK + 1e3 * wK.secsUntilLobby),
        WK = "number" === typeof pK,
        [vK] = (0, AK.useState)((() => performance.now())),
        sK = (0, AK.useRef)({
          soon: WK,
          at: 0
        });
      sK.current.soon !== WK && (sK.current = {
        soon: WK,
        at: performance.now()
      });
      const jK = (0, DA.l)(vK),
        tK = (0, DA.m)(sK.current.at),
        [RK, cK] = (0, AK.useState)(!1),
        PK = rK.advanced.length > 0,
        YK = AA(),
        qK = XA(),
        {
          isTouchScreen: gK
        } = (0, uK.t)(["isTouchScreen"]),
        IK = rK.winners.length > 0 && !RK,
        LK = (0, AK.useRef)(null),
        HK = (0, AK.useRef)(null);
      return function(KK, wK) {
        (0, AK.useEffect)((() => {
          const iK = KK.current,
            pK = wK.current;
          if (!iK || !pK || "undefined" === typeof ResizeObserver) return;
          const aK = new ResizeObserver((() => {
            iK.style.setProperty("--postMatchHeaderSide", `${Math.floor(pK.getBoundingClientRect().height)}px`)
          }));
          return aK.observe(pK, {
            box: "border-box"
          }), () => {
            aK.disconnect()
          }
        }), [KK, wK])
      }(LK, HK), (0, UK.jsx)(Na.b, {
        close: aK,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: VK()("PostMatchScreen", `Result-${rK.result}`, {
          WithBanners: YK,
          WithSideBanner: YK && qK,
          TouchScreen: gK
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, UK.jsxs)("div", {
          className: "PostMatchLayout",
          ref: LK,
          children: [(0, UK.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, UK.jsx)(FA, {
              view: rK
            }), IK && (0, UK.jsx)(AK.Suspense, {
              fallback: null,
              children: (0, UK.jsx)(MA, {
                view: rK
              })
            }), (0, UK.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: HK,
              children: ["never" !== pK && (0, UK.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === pK ? (0, UK.jsx)(oA, {}) : (0, UK.jsx)(eA, {
                  seconds: QK
                })
              }), (0, UK.jsx)(xA, {
                enabled: jK,
                settled: tK,
                close: aK,
                inLobby: void 0 !== pK,
                startingSoon: WK,
                advancedToggle: PK ? {
                  open: RK,
                  toggle: () => {
                    cK(!RK)
                  }
                } : null
              }), (0, UK.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: JA.c
              })]
            })]
          }), (0, UK.jsx)(LA.h, {
            report: wK,
            view: rK,
            advancedOpen: RK
          })]
        })
      })
    }

    function eA(KK) {
      let {
        seconds: wK
      } = KK;
      const {
        t: iK
      } = (0, gK.C)();
      return (0, UK.jsx)(UK.Fragment, {
        children: iK("postMatch:nextGameIn", {
          seconds: String(wK)
        })
      })
    }

    function oA() {
      const {
        t: KK
      } = (0, gK.C)();
      return (0, UK.jsx)(UK.Fragment, {
        children: KK("clientGameLobby:waiting")
      })
    }

    function FA(KK) {
      var wK;
      let {
        view: iK
      } = KK;
      const {
        t: pK
      } = (0, gK.C)(), {
        report: aK,
        result: AK
      } = iK, XK = iK.winningGroup;
      return (0, UK.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, UK.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: pK(LA.e[AK])
        }), (0, UK.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== aK.headline && (0, UK.jsx)(WK.b, {
            text: aK.headline
          }), null === aK.headline && void 0 !== XK && (0, UK.jsxs)("span", {
            children: [(0, UK.jsx)(IA.j, {
              report: aK,
              group: XK
            }), " ", pK(void 0 === (null === (wK = aK.teamLabels) || void 0 === wK ? void 0 : wK[XK.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === aK.headline && void 0 === XK && !aK.teams && (0, UK.jsx)(ZA, {
            view: iK
          })]
        })]
      })
    }

    function ZA(KK) {
      let {
        view: wK
      } = KK;
      const {
        t: iK
      } = (0, gK.C)(), {
        local: pK
      } = wK, aK = wK.rows.filter((KK => !0 !== KK.left)), AK = aK.find((KK => KK.won)), XK = aK.filter((KK => !KK.isLocal));
      if (null !== pK && pK.won) {
        var VK, rK;
        if (2 === aK.length) return (0, UK.jsx)("span", {
          children: iK("postMatch:youBeat", {
            name: null !== (VK = null === (rK = XK[0]) || void 0 === rK ? void 0 : rK.name) && void 0 !== VK ? VK : ""
          })
        });
        if (aK.length < 2) return null
      }
      return null !== pK && aK.length > 2 && (0, gA.m)(wK.report) ? (0, UK.jsxs)("span", {
        children: [iK("postMatch:yourPlace", {
          place: String((0, gA.q)(pK)),
          count: String(wK.rows.length)
        }), !pK.won && void 0 !== AK && ` \xb7 ${iK("postMatch:playerWins",{name:AK.name})}`]
      }) : void 0 !== AK ? (0, UK.jsx)("span", {
        children: iK("postMatch:playerWins", {
          name: AK.name
        })
      }) : null
    }

    function xA(KK) {
      let {
        enabled: wK,
        settled: iK,
        close: pK,
        inLobby: aK,
        startingSoon: AK,
        advancedToggle: XK
      } = KK;
      const {
        t: VK
      } = (0, gK.C)(), rK = (0, QA.c)(), QK = (0, YK.h)("usePlayAgainButton");
      return (0, UK.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== XK && (0, UK.jsxs)(Ja.h, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: XK.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: XK.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, UK.jsx)(dK.b, {
            name: XK.open ? "arrow-left" : "list"
          }), " ", VK(XK.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), AK && (0, UK.jsx)(Ja.k, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            iK && (rA(), pK())
          },
          analyticsClick: iK ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !wK,
          touchPressOn: "pointerup",
          children: VK("postMatch:playInLobby")
        }), !AK && (0, UK.jsx)(Ja.f, {
          className: "PostMatchAction",
          onClick: () => {
            iK && (aK && rA(), pK())
          },
          analyticsClick: iK ? {
            id: "post_match.stay",
            value: aK ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !QK,
          padBack: !aK,
          disabled: !wK,
          touchPressOn: "pointerup",
          children: VK("sessionBasedGame:stayInLobby")
        }), !AK && QK && (0, UK.jsx)(Ja.k, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: iK ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            iK && rK()
          },
          disabled: !wK,
          touchPressOn: "pointerup",
          children: VK("respawnPage:playAgain")
        }), (0, Za.is99NightsCrazyGamesBundle)() ? (0, UK.jsx)(Ja.b, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            wK && iK && (0, ea.i)()
          },
          padDestructive: !0,
          children: VK("homePage:backToGames")
        }) : (0, UK.jsx)(Ja.R, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: iK ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            iK && (0, ea.i)()
          },
          disabled: !wK,
          touchPressOn: "pointerup",
          children: VK("respawnPage:exitGame")
        })]
      })
    }
    iK(39733);
    var yA = iK(42844),
      zA = iK(42846),
      SA = iK(39716),
      mA = iK(39729);
    const TA = (0, AK.memo)((function() {
      var KK;
      const {
        isTouchScreen: wK,
        clientEscMenuOptions: iK,
        scriptedCameraFacing: pK,
        crosshairShownOverride: aK,
        crosshairGameView: XK
      } = (0, uK.t)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), VK = (0, YK.h)("gunshotOrigin"), rK = (0, AK.useRef)(null), WK = (0, AK.useRef)(!1), [vK, sK] = (0, AK.useState)(GA);
      (0, QK.f)("cameraZoomSet", sK), (0, AK.useEffect)((() => {
        sK(GA())
      }), []);
      const jK = (0, TK.k)("heldItemAim"),
        tK = (0, wi.j)(),
        RK = (0, YK.h)("_spectatorHud"),
        cK = null !== (KK = null === RK || void 0 === RK ? void 0 : RK.watchingId) && void 0 !== KK ? KK : null,
        PK = !0 === (null === RK || void 0 === RK ? void 0 : RK.close),
        qK = null === RK || void 0 === RK ? void 0 : RK.viewedCrosshair,
        gK = null === RK || void 0 === RK ? void 0 : RK.holdsGun,
        IK = (0, AK.useMemo)((() => function(KK, wK) {
          if (null === KK || void 0 === KK || null === KK.watchingId || !KK.close) return null;
          const iK = void 0 === KK.viewedCrosshair ? null : (0, Ki.e)(KK.viewedCrosshair);
          return {
            settings: null !== iK && void 0 !== iK ? iK : wK,
            gun: !0 === KK.holdsGun
          }
        }({
          watchingId: cK,
          close: PK,
          viewedCrosshair: qK,
          holdsGun: gK
        }, tK)), [cK, PK, qK, gK, tK]),
        LK = null === IK ? jK.gun : IK.gun,
        HK = null === IK ? tK : IK.settings,
        hK = (0, AK.useRef)(HK);
      hK.current = HK;
      const NK = (0, AK.useRef)(!0);
      NK.current = null === IK;
      const [bK, CK] = (0, AK.useState)(!1);
      (0, AK.useEffect)((() => (0, zA.h)("crosshairAccuracy", wX)), []), (0, QK.f)("mouseState", (KK => {
        var wK;
        let {
          isDown: iK
        } = KK;
        const pK = iK && NK.current;
        WK.current = pK, null === (wK = rK.current) || void 0 === wK || wK.call(rK, pK), "shapes" === hK.current.style && CK(pK)
      }));
      const DK = (0, SA.h)(wK, iK.touchActionButtons),
        JK = (0, yA.e)(XK, aK);
      if (null !== IK) {
        if (!1 === JK) return null
      } else {
        if (!(null !== JK && void 0 !== JK ? JK : (0, yA.j)(jK, vK > 1, DK, VK))) return null;
        if ("movement" === pK || "cursor" === pK) return null
      }
      return (0, UK.jsxs)(UK.Fragment, {
        children: [LK && (0, UK.jsx)(AX, {
          custom: HK.forGuns && "shapes" === HK.style ? HK : null,
          touch: wK,
          watched: null !== IK
        }), !LK && (0, UK.jsx)(mA.c, {
          settings: HK,
          touch: wK,
          pressRef: rK,
          pressed: "shapes" === HK.style ? bK : WK.current
        })]
      })
    }));

    function GA() {
      return jK.gameBridge.lookup("cameraZoom", null)
    }
    const EA = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      kA = {
        current: null
      },
      lA = {
        current: null
      };
    let nA = 0,
      BA = 0,
      KX = !1;

    function wX(KK) {
      BA = KK, EA[0].current || kA.current || lA.current ? aX(iX()) : nA = KK
    }

    function iX() {
      return KX ? 0 : BA
    }

    function pX(KK) {
      return ((0, yA.f)(KK) - (0, yA.f)(0)) * window.innerHeight / 100
    }

    function aX(KK) {
      var wK;
      if (null === (wK = lA.current) || void 0 === wK || wK.call(lA, pX(KK)), EA[0].current) {
        const wK = `${(0,yA.f)(KK)}vh`;
        EA[0].current.style.transform = `translateX(calc(0px - ${wK}))`, EA[1].current.style.transform = `translateX(calc(0px + ${wK}))`, EA[2].current.style.transform = `translateY(calc(0px - ${wK}))`, EA[3].current.style.transform = `translateY(calc(0px + ${wK}))`
      }
      kA.current && (kA.current.style.filter = `blur(${Math.round(KK/10)}px)`)
    }

    function AX(KK) {
      let {
        custom: wK,
        touch: iK,
        watched: pK
      } = KK;
      const aK = (0, QK.i)("aimingOverlay", "none"),
        XK = "1.2vh",
        VK = "0.3vh";
      (0, AK.useEffect)((() => {
        nA && !KX && aX(nA)
      }), []);
      const rK = (0, AK.useRef)(null !== wK),
        WK = (0, AK.useRef)(!1);
      return (0, AK.useLayoutEffect)((() => {
        var KK;
        (KX = pK, wK) ? null === (KK = lA.current) || void 0 === KK || KK.call(lA, pX(iX())): (rK.current || pK || WK.current) && aX(iX());
        rK.current = null !== wK, WK.current = pK
      }), [wK, pK]), (0, AK.useLayoutEffect)((() => () => {
        KX = !1
      }), []), (0, UK.jsxs)(UK.Fragment, {
        children: ["sniper" === aK && (0, UK.jsxs)("div", {
          ref: kA,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, UK.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, UK.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, UK.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, UK.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, UK.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === aK ? 0 : 1
          },
          children: [wK && (0, UK.jsx)(mA.c, {
            settings: wK,
            touch: iK,
            spreadRef: lA
          }), !wK && (0, UK.jsxs)(UK.Fragment, {
            children: [(0, UK.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: XK,
                height: VK,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: EA[0]
            }), (0, UK.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: XK,
                height: VK,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: EA[1]
            }), (0, UK.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: VK,
                height: XK,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: EA[2]
            }), (0, UK.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: VK,
                height: XK,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: EA[3]
            })]
          })]
        })]
      })
    }
    const XX = [{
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
      VX = [{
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
      rX = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      QX = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      WX = (0, AK.memo)((function() {
        const KK = (0, AK.useRef)(null),
          wK = (0, AK.useRef)(null);

        function iK(iK) {
          var pK;
          let {
            DA: aK,
            screenPos: AK
          } = iK;
          const XK = KK.current;
          null === (pK = wK.current) || void 0 === pK || pK.cancel(), XK.classList.remove("HitmarkerCrit"), AK ? (XK.style.left = `${AK.x}%`, XK.style.top = `${AK.y}%`) : (XK.style.left = "50%", XK.style.top = "50%"), XK.style.rotate = 16 * (Math.random() - .5) + "deg", aK && XK.classList.add("HitmarkerCrit");
          const VK = XK.animate(aK ? VX : XX, aK ? QX : rX);
          wK.current = VK, VK.onfinish = () => {
            XK.classList.remove("HitmarkerCrit")
          }
        }
        return (0, QK.f)("localGunHitmarker", (KK => {
          let {
            DA: wK
          } = KK;
          iK({
            DA: wK
          })
        })), (0, QK.f)("yourAttackHit", (KK => {
          let {
            DA: wK,
            screenPos: pK
          } = KK;
          iK({
            DA: wK,
            screenPos: uK.e.get("isTouchScreen") ? pK : void 0
          })
        })), (0, QK.f)("sendHitmarker", (KK => {
          let {
            DA: wK,
            screenPos: pK
          } = KK;
          iK({
            DA: wK,
            screenPos: pK
          })
        })), (0, UK.jsxs)("div", {
          ref: KK,
          className: "Hitmarker",
          children: [(0, UK.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, UK.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, UK.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, UK.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var UX = iK(13733);

    function vX() {
      const KK = (0, AK.useRef)(!0);
      return (0, QK.f)("localBlockMined", (() => {
        ni.i.play("blockMined")
      })), (0, QK.f)("yourAttackHit", (0, UX.g)((() => {
        ni.i.play("hitLanded")
      }))), (0, QK.f)("localGunHitmarker", (() => {
        ni.i.play("hitLanded")
      })), (0, QK.f)("damagedByOtherPlayer", (0, UX.g)((() => {
        ni.i.play("damageTaken")
      }))), (0, TK.c)("localPlayerAliveSet", (wK => {
        !wK && KK.current && ni.i.play("death"), KK.current = wK
      })), null
    }
    var sX = iK(5079),
      jX = iK.n(sX),
      tX = iK(2803),
      RX = iK(2787),
      cX = iK(6918),
      PX = iK(39822),
      uX = iK(2357);
    const YX = [0, 0, 1.35, 1.2, 1.1, 1.1, 1.05],
      qX = YX[4];

    function gX(KK, wK) {
      const {
        top: iK
      } = KK.getBoundingClientRect(), pK = [], aK = KK => {
        const wK = pK.filter((wK => wK <= KK));
        return wK.length > 0 ? Math.max(...wK) : null
      };
      for (const VK of null !== (AK = null === (XK = KK.querySelector(".TextFromServer")) || void 0 === XK ? void 0 : XK.children) && void 0 !== AK ? AK : []) {
        var AK, XK;
        for (const KK of VK.getClientRects()) {
          if (0 === KK.width) continue;
          const AK = KK.bottom - iK;
          if (AK > wK) return aK(AK - KK.height / 2);
          pK.push(AK)
        }
      }
      return aK(wK)
    }

    function IX(KK, wK, iK) {
      KK.style[wK] !== iK && (KK.style[wK] = iK)
    }

    function LX(KK) {
      const wK = KK.querySelector(".RightInfoDivInner"),
        iK = KK.parentElement,
        pK = iK.parentElement;
      let aK = 0,
        AK = 0,
        XK = !1,
        VK = 0,
        rK = 0,
        QK = null,
        WK = 0,
        UK = 0,
        vK = 0,
        sK = "",
        jK = 0,
        tK = [],
        RK = null,
        cK = null,
        PK = null;
      const uK = () => wK.getBoundingClientRect().height,
        YK = wK => {
          aK = wK, KK.toggleAttribute("data-gaps", aK > 0), KK.toggleAttribute("data-tight", aK >= 2), KK.toggleAttribute("data-no-lead", aK >= 5), KK.toggleAttribute("data-no-gaps", aK >= 6), aK >= 2 ? KK.style.setProperty("--tight-line-height", String(YX[aK])) : KK.style.removeProperty("--tight-line-height")
        },
        qK = () => wK.hasAttribute("data-ranks"),
        gK = () => {
          aK < 2 ? iK.style.removeProperty(tw.h) : iK.style.setProperty(tw.h, `${Math.max(0,AK-iK.offsetWidth)}px`)
        },
        IK = wK => {
          XK = wK, KK.toggleAttribute("data-scrolls", wK)
        },
        LK = () => {
          null !== QK && (clearTimeout(QK), QK = null), WK = 0
        },
        HK = () => {
          LK(), YK(0), IK(!1), ZK(), iK.style.removeProperty(tw.h)
        },
        hK = () => {
          const KK = WK;
          0 !== KK ? (LK(), YK(KK), gK()) : HK()
        },
        NK = (wK, iK) => aK > 0 ? wK <= iK + .5 : wK <= iK + uX.b || KK.scrollHeight <= KK.clientHeight + uX.b,
        bK = (wK, pK) => {
          XK || (UK = KK.offsetHeight - KK.clientHeight);
          const VK = pK - UK;
          if (NK(wK, VK)) return aK > 0 && (KK => {
            const wK = aK;
            let iK = WK;
            for (; iK < wK && (YK(iK), !NK(uK(), KK)); iK++);
            YK(wK), iK !== wK ? (WK = iK, QK ??= setTimeout(hK, 1e4)) : LK()
          })(VK), wK;
          LK();
          let rK = wK;
          for (; !NK(rK, VK) && aK < (qK() ? 6 : 4);) aK + 1 === 2 && (AK = iK.offsetWidth), YK(aK + 1), gK(), rK = uK();
          return rK
        },
        CK = wK => wK - (KK.getBoundingClientRect().top - iK.getBoundingClientRect().top),
        DK = KK => KK.isPinned && "heading" === KK.kind,
        JK = KK => KK.isPinned && !KK.isTopOnly,
        MK = iK => {
          const pK = parseFloat(getComputedStyle(wK).paddingTop) || 0;
          let aK = pK;
          const AK = [...wK.querySelectorAll(".RightInfoRow")].map((KK => {
              const {
                height: wK
              } = KK.getBoundingClientRect(), iK = {
                element: KK,
                kind: KK.dataset.row,
                top: aK,
                height: wK,
                isPinned: !1,
                isTopOnly: !1,
                above: 0,
                below: 0
              };
              return aK += wK, iK
            })),
            XK = KK => AK.filter((wK => wK.kind === KK)),
            VK = XK("heading"),
            rK = XK("own"),
            QK = 1 === VK.length,
            WK = KK.classList.contains("NoBackground") ? [] : [...QK || qK() ? [...rK, ...VK] : [...VK, ...rK], ...XK("clock")];
          let UK = iK - (qK() ? pK : 2 * OK(AK));
          for (const KK of WK) {
            const {
              needs: wK
            } = KK.element.dataset, iK = AK.filter((iK => void 0 !== wK && iK.kind === wK && iK.top < KK.top)), pK = [KK, ...iK.slice(-1)].filter((KK => {
              let {
                isPinned: wK
              } = KK;
              return !wK
            })), aK = pK.reduce(((KK, wK) => KK + wK.height), 0);
            if (aK <= UK) {
              for (const KK of pK) KK.isPinned = !0;
              UK -= aK
            }
          }
          QK && (VK[0].isTopOnly = !rK.some((KK => KK.isPinned && KK.top > VK[0].top)));
          let vK = 0;
          for (const KK of AK) KK.above = vK, vK += DK(KK) ? KK.height : 0;
          let sK = 0;
          for (const KK of [...AK].reverse()) KK.below = sK, sK += JK(KK) ? KK.height : 0;
          return AK
        },
        OK = KK => {
          var wK;
          const iK = KK.filter((KK => {
            let {
              kind: wK
            } = KK;
            return "text" === wK
          })).map((KK => {
            let {
              height: wK
            } = KK;
            return wK
          })).sort(((KK, wK) => KK - wK));
          return null !== (wK = iK[Math.floor(iK.length / 2)]) && void 0 !== wK ? wK : 0
        },
        dK = (wK, iK) => wK.find((wK => !JK(wK) && wK.top + wK.height > iK + KK.clientHeight - wK.below + 1)),
        fK = wK => {
          var iK;
          if (cK = null, null === RK) return;
          const pK = dK(wK, RK),
            aK = pK ? RK + KK.clientHeight - pK.below - pK.top : 0;
          if (!pK || aK <= 1) return;
          const AK = null !== (iK = gX(pK.element, aK + .5)) && void 0 !== iK ? iK : 0;
          aK - AK < 2 * OK(wK) && (cK = {
            element: pK.element,
            clip: pK.height - AK
          })
        },
        eK = () => null !== RK && Math.abs(KK.scrollTop - RK) <= 1 ? RK : KK.scrollTop,
        oK = () => {
          FK(), (() => {
            var KK;
            const wK = XK && eK() === RK ? cK : null;
            PK && PK !== (null === wK || void 0 === wK ? void 0 : wK.element) && IX(PK, "clipPath", ""), wK && IX(wK.element, "clipPath", `inset(0px 0px ${wK.clip.toFixed(1)}px)`), PK = null !== (KK = null === wK || void 0 === wK ? void 0 : wK.element) && void 0 !== KK ? KK : null
          })()
        },
        FK = () => {
          if (0 === tK.length) return;
          const {
            scrollTop: wK,
            clientHeight: iK
          } = KK;
          for (const KK of tK) {
            const pK = DK(KK) && KK.top < wK + KK.above - 1,
              aK = JK(KK) && KK.top + KK.height > wK + iK - KK.below + 1;
            KK.element.toggleAttribute("data-displaced", pK || aK)
          }
        },
        ZK = () => {
          var iK, AK;
          const VK = .9 * vK,
            rK = XK ? CK(pK.getBoundingClientRect().height) - VK : 0;
          jK = rK;
          const QK = XK ? MK(rK) : [],
            WK = null !== (iK = null === (AK = QK[0]) || void 0 === AK ? void 0 : AK.top) && void 0 !== iK ? iK : 0,
            UK = QK.reduce(((KK, wK) => KK + (wK.isPinned ? wK.height : 0)), 0);
          let sK = qK() && UK > 0 ? WK + UK : 0,
            cK = sK;
          for (const KK of QK) {
            const wK = KK.top + KK.height + KK.below;
            if (wK > rK) {
              const wK = gX(KK.element, rK - KK.below - KK.top);
              null !== wK && (sK = KK.top + wK + KK.below, cK = sK);
              break
            }
            sK = wK, cK = "gap" === KK.kind || "none" === KK.kind ? cK : wK
          }
          const PK = (6 === aK ? YX[aK] : qX) * parseFloat(getComputedStyle(wK).fontSize),
            uK = XK && cK - WK < 2 * PK - .5 && rK - WK < 4 * PK;
          KK.toggleAttribute("data-no-room", uK);
          const YK = XK && sK >= rK / 2,
            gK = Math.floor(sK + VK);
          IX(KK, "maxHeight", YK ? `${gK}px` : "");
          const IK = YK ? wK.getBoundingClientRect().height - (gK - VK) : 0,
            LK = QK.find((KK => !DK(KK) && KK.height > 0 && KK.top - KK.above >= IK)),
            HK = YK && LK ? LK.top - LK.above - IK : 0;
          IX(wK, "marginBottom", HK > 0 && HK < 2 * OK(QK) ? `${HK.toFixed(1)}px` : ""), tK = QK.filter((KK => KK.isPinned));
          for (const KK of wK.querySelectorAll("[data-pinned]")) tK.some((wK => wK.element === KK)) || (KK.removeAttribute("data-pinned"), KK.removeAttribute("data-displaced"), IX(KK, "top", ""), IX(KK, "bottom", ""));
          for (const KK of tK) KK.element.toggleAttribute("data-pinned", !0), IX(KK.element, "top", DK(KK) ? `${KK.above}px` : ""), IX(KK.element, "bottom", JK(KK) ? `${KK.below}px` : "");
          XK || (RK = null), fK(QK), oK()
        },
        xK = wK => {
          const {
            left: iK,
            right: pK,
            bottom: aK
          } = KK.getBoundingClientRect(), AK = wK.clientY >= aK - 36 && Math.abs(wK.clientX - (iK + pK) / 2) <= 36, VK = wK.target instanceof Element && wK.target.closest(".ClickableIndividualText"), {
            clientHeight: rK,
            scrollHeight: QK
          } = KK, WK = eK();
          if (!XK || !AK || VK || WK + rK >= QK - uX.b) return;
          (0, Hw.p)();
          const UK = MK(jK),
            vK = dK(UK, WK),
            sK = vK ? vK.top - vK.above : 0;
          RK = Math.min(sK > WK + 2 ? sK : WK + rK / 2, QK - rK), fK(UK), KK.scrollTo({
            top: RK,
            behavior: "smooth"
          })
        },
        yK = () => {
          vK = parseFloat(getComputedStyle(document.documentElement).fontSize);
          const KK = `${window.innerWidth} ${vK} ${qK()}`;
          KK !== sK && (sK = KK, VK = 0, HK());
          let wK = uK();
          const iK = CK((0, WA.e)(pK).height);
          0 === wK || iK <= 0 || (wK === VK && iK === rK || (VK = wK, rK = iK, wK = bK(wK, iK)), IK(!NK(wK, CK(pK.getBoundingClientRect().height) - UK)), ZK())
        },
        zK = new ResizeObserver(yK);
      zK.observe(wK), zK.observe(iK), zK.observe(pK);
      let SK = 0;
      const mK = new MutationObserver((() => {
        XK && (cancelAnimationFrame(SK), SK = requestAnimationFrame(ZK))
      }));
      return mK.observe(wK, {
        attributeFilter: ["style", "data-row", "data-needs"],
        characterData: !0,
        childList: !0,
        subtree: !0
      }), mK.observe(KK, {
        attributeFilter: ["class"]
      }), KK.addEventListener("click", xK), KK.addEventListener("scroll", oK, {
        passive: !0
      }), {
        layout: yK,
        clear: () => {
          KK.removeEventListener("click", xK), KK.removeEventListener("scroll", oK), zK.disconnect(), mK.disconnect(), cancelAnimationFrame(SK), HK()
        }
      }
    }
    const HX = zK.Wc ? 7e7 : 7e3,
      hX = jX()("#ffffff").alpha(.5).string();

    function NX(KK) {
      const wK = (0, cX.b)(KK);
      return void 0 !== wK && "Gun" === (0, PX.itemTypeOf)(wK)
    }

    function bX(KK) {
      if (!KK) return console.error(`Killfeed colour was ${KK}`), null;
      try {
        return jX()(KK)
      } catch {
        return console.warn(`Killfeed colour ${KK} is not a colour`), null
      }
    }

    function CX(KK) {
      return (0, UX.d)(KK.id, (() => KK.local))
    }
    const DX = "MeasuringRows",
      JX = "NoRoom";

    function MX(KK) {
      const wK = KK.closest(".RightElements"),
        iK = null === wK || void 0 === wK ? void 0 : wK.querySelector(".RightInfoDivContainer"),
        pK = null === iK || void 0 === iK ? void 0 : iK.querySelector(".RightInfoDivInner[data-ranks]");
      if (!wK || !iK || !pK) return 0;
      const aK = wK.getBoundingClientRect().bottom - parseFloat(getComputedStyle(wK).paddingBottom);
      return Math.max(0, iK.getBoundingClientRect().top + function(KK) {
        const wK = parseFloat(getComputedStyle(document.documentElement).fontSize);
        return [...KK.querySelectorAll('.RightInfoRow:is([data-row="heading"], [data-row="own"])')].reduce(((KK, wK) => KK + wK.getBoundingClientRect().height), (parseFloat(getComputedStyle(KK).paddingTop) || 0) + .9 * wK)
      }(pK) - aK)
    }

    function OX(KK) {
      const [wK, iK] = (0, AK.useState)(0), pK = (0, AK.useCallback)((KK => {
        const wK = () => {
            var wK, pK, aK, AK;
            KK.classList.add(DX);
            const XK = [...KK.querySelectorAll(":scope > .IndividualKillWrapper")],
              VK = XK.map((KK => KK.getBoundingClientRect()));
            let rK = VK.length > 0 ? MX(KK) : 0;
            const QK = rK > 0 ? function(KK) {
              return (parseFloat(getComputedStyle(KK[0]).marginTop) || 0) + (parseFloat(getComputedStyle(KK.at(-1)).marginBottom) || 0)
            }(XK) : 0;
            KK.classList.remove(DX);
            const WK = Math.max(0, VK.findIndex((KK => {
                let {
                  top: wK,
                  bottom: iK
                } = KK;
                return iK > wK
              }))),
              UK = null !== (wK = null === (pK = VK[WK]) || void 0 === pK ? void 0 : pK.top) && void 0 !== wK ? wK : 0,
              vK = null !== (aK = null === (AK = VK.at(-1)) || void 0 === AK ? void 0 : AK.bottom) && void 0 !== aK ? aK : 0;
            rK > vK - UK + QK && (rK = 0);
            const sK = [];
            let jK = 1 / 0,
              tK = -1 / 0;
            for (let KK = VK.length - 1; KK >= 0; KK--) jK = Math.min(jK, VK[KK].left), tK = Math.max(tK, VK[KK].right), sK[KK] = {
              left: jK,
              right: tK
            };
            let RK = WK;
            for (; RK < VK.length;) {
              const KK = VK[RK].top - UK;
              if (KK < rK) {
                RK++;
                continue
              }
              const wK = (0, tw.j)(sK[RK].left, sK[RK].right, UK);
              if (null === wK || vK - KK <= wK - tw.e) break;
              RK++
            }
            iK(RK)
          },
          pK = document.querySelector(UA.m),
          aK = new ResizeObserver(wK);
        return pK && aK.observe(pK), wK(), {
          layout: wK,
          clear: () => {
            aK.disconnect(), iK(0)
          }
        }
      }), []), aK = (0, tw.w)(KK, pK);
      return (0, AK.useLayoutEffect)((() => {
        aK()
      })), (0, QK.f)(UA.e, aK), wK
    }
    const dX = (0, AK.memo)((function() {
        const {
          t: KK
        } = (0, gK.C)(), wK = (0, AK.useRef)([]), iK = (0, oK.e)(), [pK, aK] = (0, AK.useState)(null), XK = OX(pK), {
          isTouchScreen: rK
        } = (0, uK.t)(["isTouchScreen"]), WK = (0, fi.b)("experimentalNewHud") && rK;
        (0, QK.f)(pw.k, iK), (0, TK.c)("kill", (function(pK) {
          var aK, AK, XK, VK, rK, QK, WK, UK, vK, sK;
          const {
            killer: tK,
            victim: RK,
            withItem: cK,
            killstreak: PK
          } = pK, uK = wK.current;
          if (uK.length >= 3) {
            const KK = uK.shift();
            clearTimeout(KK.timeout)
          }
          const YK = jK.gameBridge.latest("hiddenPlayerNames"),
            qK = (0, pw.o)(),
            gK = bX(tK.colour),
            IK = bX(RK.colour),
            LK = {
              deadName: xa(RK, KK),
              killerName: xa(tK, KK),
              isFriend: {
                killer: (0, tX.d)(tK.realName, YK),
                dead: (0, tX.d)(RK.realName, YK)
              },
              withItem: cK,
              wasHeadshot: null !== tK.id && null !== RK.id && null !== (aK = null === qK || void 0 === qK || null === (AK = qK.headshot) || void 0 === AK ? void 0 : AK.call(qK, tK.id, RK.id)) && void 0 !== aK && aK,
              killstreakLabel: PK >= 2 && null !== (XK = null === qK || void 0 === qK || null === (VK = qK.streakLabel) || void 0 === VK ? void 0 : VK.call(qK, PK)) && void 0 !== XK ? XK : null,
              killstreak: PK,
              isLocal: CX(tK) || CX(RK),
              timeout: setTimeout((() => {
                uK.shift(), iK()
              }), HX),
              reactId: `${null!==(rK=tK.id)&&void 0!==rK?rK:tK.shownName}|${null!==(QK=RK.id)&&void 0!==QK?QK:RK.shownName}|${Date.now()}`,
              kill: pK,
              arrivedAt: performance.now(),
              killerBackground: null !== (WK = null === gK || void 0 === gK ? void 0 : gK.alpha(.5).string()) && void 0 !== WK ? WK : hX,
              deadBackground: null !== (UK = null === IK || void 0 === IK ? void 0 : IK.alpha(.5).string()) && void 0 !== UK ? UK : hX,
              killerColour: null !== (vK = null === gK || void 0 === gK ? void 0 : gK.string()) && void 0 !== vK ? vK : null,
              deadColour: null !== (sK = null === IK || void 0 === IK ? void 0 : IK.string()) && void 0 !== sK ? sK : null
            };
          uK.push(LK), iK()
        })), (0, AK.useEffect)((() => {
          const KK = wK.current;
          return () => {
            for (; KK.length > 0;) {
              const {
                timeout: wK
              } = KK.pop();
              clearTimeout(wK)
            }
          }
        }), []);
        const vK = (0, pw.o)(),
          sK = new Set(wK.current.slice(0, XK).map((KK => {
            let {
              reactId: wK
            } = KK;
            return wK
          })));
        return (0, UK.jsx)("div", {
          ref: aK,
          className: VK()("Killfeed", {
            TouchLarge: WK
          }),
          children: wK.current.map((KK => {
            var wK, iK, pK;
            let {
              kill: aK,
              arrivedAt: AK,
              deadName: XK,
              killerName: rK,
              withItem: QK,
              wasHeadshot: WK,
              killstreak: jK,
              killstreakLabel: tK,
              isLocal: RK,
              killerBackground: cK,
              deadBackground: PK,
              killerColour: uK,
              deadColour: YK,
              reactId: qK,
              isFriend: gK
            } = KK;
            const IK = null !== (wK = null === vK || void 0 === vK || null === (iK = vK.mark) || void 0 === iK ? void 0 : iK.call(vK, aK, AK)) && void 0 !== wK ? wK : null;
            return (0, UK.jsxs)(Ca.d, {
              level: 3,
              className: VK()("IndividualKillWrapper SmallTextLight", null === IK || void 0 === IK ? void 0 : IK.className, {
                Local: RK,
                [JX]: sK.has(qK)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${cK} calc(100% - 10rem), ${PK} 100%)`,
                "--killfeedKillerColour": null !== uK && void 0 !== uK ? uK : void 0,
                "--killfeedDeadColour": null !== YK && void 0 !== YK ? YK : void 0
              },
              children: [jK >= 2 && null === tK && (0, UK.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, zK.A)(jK)
              }), (0, UK.jsx)("div", {
                className: "KillfeedKillerName",
                children: rK
              }), gK.killer && (0, UK.jsx)(RX.d, {}), null !== tK && (0, UK.jsx)("div", {
                className: "KillfeedKillstreak",
                children: tK
              }), (0, UK.jsx)("div", {
                className: VK()("KillfeedItem", {
                  Gun: NX(QK)
                }),
                children: (0, UK.jsx)(MK.e, {
                  itemName: QK,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), WK ? (0, UK.jsx)(dK.b, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === IK || void 0 === IK ? void 0 : IK.tag) && (0, UK.jsx)("div", {
                className: "KillfeedTag",
                children: IK.tag
              }), (0, UK.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (pK = null === IK || void 0 === IK ? void 0 : IK.victimName) && void 0 !== pK ? pK : XK
              }), gK.dead && (0, UK.jsx)(RX.d, {})]
            }, qK)
          }))
        })
      })),
      fX = [eX()];

    function eX() {
      return {
        source: null,
        direction: null,
        LiK: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function oX(KK) {
      return fX.find((wK => null !== wK.source && wK.source === KK))
    }

    function FX(KK) {
      clearTimeout(KK.timeout), KK.source = null, KK.direction = null, KK.writtenAngle = null, KK.LiK && (KK.LiK.style.rotate = "")
    }
    const ZX = (0, AK.memo)((function() {
      const [, KK] = (0, AK.useReducer)((KK => KK + 1), 0);
      return (0, QK.f)("damagedByOtherPlayer", (wK => {
        let {
          nA: iK,
          direction: pK
        } = wK;
        const aK = iK || "nonDirectional",
          AK = function(KK) {
            var wK;
            const iK = null !== (wK = oX(KK)) && void 0 !== wK ? wK : fX.find((KK => null === KK.source));
            if (iK) return iK;
            const pK = {
              source: null,
              direction: null,
              LiK: null,
              timeout: void 0,
              writtenAngle: null
            };
            return fX.push(pK), pK
          }(aK);
        clearTimeout(AK.timeout), AK.source = aK, AK.direction = pK, AK.timeout = setTimeout((() => {
          FX(AK), KK()
        }), 800), KK()
      })), (0, TK.c)("kill", (wK => {
        let {
          killer: iK,
          victim: pK
        } = wK;
        const aK = (0, UX.d)(iK.id, (() => iK.local)) && oX(pK.id);
        aK && (FX(aK), KK())
      })), (0, AK.useEffect)((() => {
        const KK = (0, zA.h)("turnDamageIndicators", xX);
        return () => {
          KK(), fX.forEach(FX)
        }
      }), []), (0, UK.jsx)("div", {
        className: "DirectionalDamage",
        children: fX.map(((KK, wK) => (0, UK.jsx)("div", {
          ref: wK => {
            KK.LiK = wK
          },
          className: VK()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, Uw.K)(KK.direction),
            DamageIndicatorIdle: null === KK.source
          })
        }, wK)))
      })
    }));

    function xX(KK) {
      for (const wK of fX) {
        if (null === wK.source || (0, Uw.K)(wK.direction)) continue;
        const iK = wK.direction - KK;
        iK !== wK.writtenAngle && (wK.writtenAngle = iK, wK.LiK.style.rotate = `${iK}rad`)
      }
    }
    var yX = iK(42848),
      zX = iK(42850);
    const SX = 20 * Math.PI / 180,
      mX = new Map,
      TX = 25 * Math.PI / 180,
      GX = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        LiK: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let EX = null,
      kX = null,
      lX = [];

    function nX(KK) {
      const wK = "combat" === KK.kind || "explosion" === KK.kind,
        iK = null !== kX && null !== KK.writtenAngle && function(KK, wK, iK, pK) {
          const aK = wK.width / 3.8,
            AK = (pK ? .7 : .35) * aK + 1,
            XK = (pK ? .175 : .1) * aK + 1,
            VK = wK.width / 2 - XK,
            rK = Math.sin(KK),
            QK = Math.cos(KK),
            WK = wK.left + wK.width / 2 + rK * VK,
            UK = wK.top + wK.height / 2 - QK * VK,
            vK = Math.abs(QK) * AK + Math.abs(rK) * XK,
            sK = Math.abs(rK) * AK + Math.abs(QK) * XK;
          return iK.some((KK => WK + vK > KK.left - 2 && WK - vK < KK.right + 2 && UK + sK > KK.top - 2 && UK - sK < KK.bottom + 2))
        }(KK.writtenAngle, kX, lX, wK);
      iK !== KK.away && KK.LiK && (KK.away = iK, KK.LiK.classList.toggle("SoundCueAway", iK))
    }
    let BX = 0;

    function KV(KK) {
      var wK;
      clearTimeout(KK.timeout), null === (wK = KK.fade) || void 0 === wK || wK.cancel(), KK.fade = null, KK.kind = null, KK.writtenAngle = null, KK.away = !1, KK.LiK && (KK.LiK.className = "SoundCue SoundCueIdle", KK.LiK.style.rotate = "")
    }

    function wV(KK, wK) {
      var iK, pK, aK;
      const AK = performance.now();
      if (Math.abs((0, yX.B)(BX, wK)) < SX || AK - (null !== (iK = mX.get(KK)) && void 0 !== iK ? iK : -1 / 0) < 250) return;
      mX.set(KK, AK), null === (pK = EX) || void 0 === pK || pK();
      const XK = function(KK, wK) {
          const iK = GX.find((iK => iK.kind === KK && Math.abs((0, yX.B)(iK.direction, wK)) < TX));
          if (iK) return iK;
          return GX.find((KK => null === KK.kind)) || GX.reduce(((KK, wK) => wK.shownAt < KK.shownAt ? wK : KK))
        }(KK, wK),
        VK = XK.LiK;
      VK && (clearTimeout(XK.timeout), null === (aK = XK.fade) || void 0 === aK || aK.cancel(), XK.kind = KK, XK.direction = wK, XK.shownAt = AK, VK.className = `SoundCue SoundCue-${KK}`, XK.away = !1, iV(XK, BX), nX(XK), XK.fade = VK.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), XK.timeout = setTimeout((() => {
        KV(XK)
      }), 1200))
    }

    function iV(KK, wK) {
      const iK = KK.direction - wK;
      iK !== KK.writtenAngle && KK.LiK && (KK.writtenAngle = iK, KK.LiK.style.rotate = `${iK}rad`, nX(KK))
    }

    function pV(KK) {
      BX = KK;
      for (const wK of GX) null !== wK.kind && iV(wK, KK)
    }
    const aV = (0, AK.memo)((function() {
        const KK = (0, AK.useRef)(null);
        return (0, AK.useEffect)((() => {
          const wK = KK.current,
            iK = () => {
              const {
                anywhere: KK,
                boxes: iK
              } = (0, va.c)();
              wK.classList.toggle("SoundDirectionsHidden", KK), kX = wK.getBoundingClientRect(), lX = iK;
              for (const wK of GX) nX(wK)
            };
          let pK = 0;
          const aK = () => {
            cancelAnimationFrame(pK), pK = requestAnimationFrame((() => {
              pK = requestAnimationFrame(iK)
            }))
          };
          iK(), EX = iK, window.addEventListener("resize", aK);
          const AK = (0, va.g)(iK),
            XK = new ResizeObserver(iK);
          return XK.observe(wK), () => {
            XK.disconnect(), AK(), window.removeEventListener("resize", aK), cancelAnimationFrame(pK), EX = null, kX = null, lX = []
          }
        }), []), (0, AK.useEffect)((() => {
          const KK = (0, zA.h)("turnSoundCues", pV),
            wK = (0, zX.e)(wV);
          return () => {
            wK(), KK(), GX.forEach(KV), mX.clear()
          }
        }), []), (0, UK.jsx)("div", {
          ref: KK,
          className: "SoundDirections",
          children: GX.map(((KK, wK) => (0, UK.jsx)("div", {
            ref: wK => {
              KK.LiK = wK
            },
            className: "SoundCue SoundCueIdle"
          }, wK)))
        })
      })),
      AV = (0, AK.memo)((function() {
        const {
          clientEscMenuOptions: KK
        } = (0, uK.t)(["clientEscMenuOptions"]);
        return KK.showSoundDirections ? (0, UK.jsxs)(UK.Fragment, {
          children: [(0, UK.jsx)(aV, {}), (0, UK.jsx)(XV, {})]
        }) : null
      })),
      XV = (0, AK.memo)((function() {
        const [KK, wK] = (0, AK.useState)((() => {
          var KK;
          return null === (KK = jK.gameBridge.latest("localPlayerAlive")) || void 0 === KK || KK
        }));
        return (0, TK.c)("localPlayerAliveSet", wK), (0, va.e)(!KK), null
      }));
    var VV = iK(42105);
    const rV = (0, AK.memo)((function() {
      const {
        clientEscMenuOptions: KK
      } = (0, uK.t)(["clientEscMenuOptions"]), wK = KK.showTeamSymbols;
      return (0, AK.useEffect)((() => {
        (0, VV.f)(wK)
      }), [wK]), null
    }));
    var QV = iK(7056),
      WV = iK(42857),
      UV = iK(1616);
    const vV = {},
      sV = (0, AK.memo)((function() {
        const KK = (0, AK.useRef)({}),
          [, wK] = (0, AK.useReducer)((KK => KK + 1), 0);
        (0, QK.f)("setDirectionArrow", (iK => {
          let {
            id: pK,
            position: aK,
            style: AK,
            text: XK,
            Ra: VK
          } = iK;
          const rK = KK.current,
            QK = AK || vV,
            WK = XK,
            UK = rK[pK];
          if (!UK) return rK[pK] = {
            position: aK,
            style: QK,
            text: WK,
            shouldShowDistance: VK,
            LiK: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void wK();
          const vK = !ja()(UK.style, QK) || !ja()(UK.text, WK) || UK.shouldShowDistance !== VK;
          UK.position = aK, UK.style = QK, UK.text = WK, UK.shouldShowDistance = VK, vK && wK()
        })), (0, QK.f)("clearDirectionArrow", (iK => {
          let {
            id: pK
          } = iK;
          const aK = KK.current;
          if (null === pK)
            for (const KK in aK) delete aK[KK];
          else delete aK[pK];
          wK()
        })), (0, AK.useEffect)((() => {
          const wK = KK.current,
            iK = (0, UV.fb)((() => {
              ! function(KK) {
                const wK = jK.gameBridge.lookup("localPos", null),
                  iK = QV.c - jV,
                  pK = (0, QV.h)() - jV;
                for (const aK in KK) {
                  const AK = KK[aK];
                  if (!AK.LiK) continue;
                  const XK = jK.gameBridge.lookup("screenPos", AK.position),
                    VK = XK.x - 50,
                    rK = XK.y - 50;
                  XK.x === AK.lastScreenX && XK.y === AK.lastScreenY || (AK.lastScreenX = XK.x, AK.lastScreenY = XK.y, AK.LiK.style.translate = `${XK.x}vw ${XK.y}vh`, AK.chevronElement && (AK.chevronElement.style.rotate = `${zK.b.fastATan2(rK,VK)}rad`));
                  const QK = Math.abs(VK) < iK && Math.abs(rK) < pK;
                  if (QK !== AK.onScreen && (AK.onScreen = QK, AK.LiK.classList.toggle("DirectionArrowOnScreen", QK)), AK.shouldShowDistance && AK.distanceElement) {
                    const KK = AK.position[0] - wK[0],
                      iK = AK.position[1] - wK[1],
                      pK = AK.position[2] - wK[2],
                      aK = Math.round(Math.sqrt(KK * KK + iK * iK + pK * pK));
                    (-1 === AK.lastRenderedDist || (0, WV.e)(aK, AK.lastRenderedDist, AK.lastDistUpdateTime)) && (AK.distanceElement.textContent = `${aK}m`, AK.lastRenderedDist = aK, AK.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(wK)
            }));
          return () => {
            iK();
            for (const KK in wK) delete wK[KK]
          }
        }), []);
        const iK = KK.current;
        return (0, UK.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(iK).map((KK => {
            var wK;
            let [pK, aK] = KK;
            const AK = null !== (wK = (0, SK.Hc)(aK.style)) && void 0 !== wK ? wK : "#ffffff";
            return (0, UK.jsxs)("div", {
              ref: KK => {
                iK[pK] && (iK[pK].LiK = KK)
              },
              className: "DirectionArrow",
              style: {
                fontSize: aK.style.fontSize,
                opacity: aK.style.opacity
              },
              children: [(0, UK.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: KK => {
                  iK[pK] && (iK[pK].chevronElement = KK)
                },
                children: [(0, UK.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, UK.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, UK.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, UK.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, UK.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: AK
                    }
                  }), (0, UK.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: AK
                    }
                  })]
                })]
              }), (0, UK.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: AK,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${AK}`
                }
              }), aK.text && (0, UK.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: AK,
                  fontWeight: aK.style.fontWeight,
                  fontStyle: aK.style.fontStyle
                },
                children: (0, UK.jsx)(WK.b, {
                  text: aK.text
                })
              }), aK.shouldShowDistance && (0, UK.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: KK => {
                  iK[pK] && (iK[pK].distanceElement = KK)
                },
                style: {
                  color: AK,
                  fontWeight: aK.style.fontWeight,
                  fontStyle: aK.style.fontStyle
                }
              })]
            }, pK)
          }))
        })
      })),
      jV = .5;
    const tV = (0, AK.memo)((function(KK) {
        let {
          isTouchScreen: wK
        } = KK;
        return (0, UK.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, UK.jsx)(uV, {}), wK && (0, UK.jsx)(kp, {})]
        })
      })),
      RV = {
        readyForNext: 0,
        running: 1
      },
      cV = 50;

    function PV(KK) {
      console.assert(KK.state.current === RV.readyForNext);
      const wK = KK.queue.current,
        iK = KK.foreground.current;
      if (wK.length > 0 && iK) {
        const {
          toFraction: pK,
          toDuration: aK
        } = wK.shift();
        KK.state.current = RV.running, iK.style.transition = `transform ${Math.max(aK-cV,0)}ms linear`, iK.classList.remove("Complete"), KK.timeout.current = setTimeout((() => {
          iK.style.transform = `scaleX(${pK})`, KK.timeout.current = setTimeout((() => {
            1 === pK && iK.classList.add("Complete"), KK.state.current = RV.readyForNext, PV(KK)
          }), Math.max(aK - cV, 0))
        }), cV)
      }
    }

    function uV() {
      const KK = (0, AK.useRef)([]),
        wK = (0, AK.useRef)(RV.readyForNext),
        iK = (0, AK.useRef)(void 0),
        pK = (0, AK.useRef)(null),
        aK = (0, AK.useRef)({
          queue: KK,
          state: wK,
          timeout: iK,
          foreground: pK
        }),
        XK = (0, YK.d)("showProgressBar");
      if ((0, AK.useLayoutEffect)((() => (XK && wK.current === RV.readyForNext && PV(aK.current), () => {
          wK.current = RV.readyForNext, clearTimeout(iK.current), XK && (KK.current.length = 0)
        })), [XK]), (0, AK.useEffect)((() => (0, UX.j)((() => {
          clearTimeout(iK.current), wK.current = RV.readyForNext, KK.current.length = 0;
          const aK = pK.current;
          aK && (aK.style.transition = "none", aK.style.transform = "scaleX(0)", aK.classList.remove("Complete"))
        }))), []), (0, QK.f)("progressBarUpdate", (iK => {
          let {
            toFraction: pK,
            toDuration: AK
          } = iK;
          KK.current.push({
            toFraction: pK,
            toDuration: AK
          }), wK.current === RV.readyForNext && PV(aK.current)
        })), !XK) return null;
      return (0, UK.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, UK.jsx)("div", {
          className: "ProgressBarForeground",
          ref: pK,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    const YV = /[([]you[)\]]/i,
      qV = /^\s*(\d+[.)]|#\d+|\ud83e\udd47|\ud83e\udd48|\ud83e\udd49|\ud83c\udfc5)/u,
      gV = /^[\s>\xb7\u2022]/,
      IV = /^\s*(\.{3}|\u2026)\s*$/,
      LV = /[\p{L}\p{N}_]/u,
      HV = /[+-]?\d+(?:[.,:/]\d+)*/g,
      hV = /^\d+$/,
      NV = /^\d{1,3}(:[0-5]\d){1,2}$/;

    function bV() {
      return {
        said: [],
        counts: new Map
      }
    }

    function CV(KK) {
      return "object" === typeof KK && null !== KK && ("entityName" in KK || "translationKey" in KK)
    }

    function DV(KK) {
      if ("string" === typeof KK || CV(KK)) return KK;
      if ("object" !== typeof KK || null === KK) return "";
      if ((0, SK.ec)(KK) || (0, SK.ac)(KK) || "icon" in KK || "item" in KK) return null;
      const wK = KK.str;
      return "string" === typeof wK || CV(wK) ? wK : ""
    }

    function JV(KK) {
      const wK = DV(KK);
      return "string" === typeof wK ? wK : null
    }

    function MV(KK) {
      var wK;
      const iK = DV(KK);
      if (null === iK || "string" === typeof iK) return [];
      if ("entityName" in iK) return [iK.entityName];
      return ("translationKey" in iK ? Object.values(null !== (wK = iK.params) && void 0 !== wK ? wK : {}) : []).flatMap((KK => "object" === typeof KK && null !== KK && "entityName" in KK ? [KK.entityName] : []))
    }

    function OV(KK) {
      return KK.map((KK => {
        var wK;
        const iK = DV(KK);
        if ("string" === typeof iK) return iK;
        return ` ${(CV(iK)&&"translationKey"in iK?Object.values(null!==(wK=iK.params)&&void 0!==wK?wK:{}):[]).filter((KK=>"object"!==typeof KK)).join(" ")} `
      })).join("")
    }

    function dV(KK) {
      return [...KK.matchAll(HV)].map((wK => {
        var iK;
        const [pK] = wK, aK = null !== (iK = wK.index) && void 0 !== iK ? iK : 0;
        return {
          number: pK,
          rest: KK.slice(0, aK) + "\ue000" + KK.slice(aK + pK.length)
        }
      }))
    }

    function fV(KK) {
      return NV.test(KK) ? KK.split(":").reduce(((KK, wK) => 60 * KK + Number(wK)), 0) : hV.test(KK) ? Number(KK) : NaN
    }

    function eV(KK, wK) {
      const iK = new Map;
      wK.forEach(((wK, pK) => {
        const aK = void 0 === KK.said[pK] || KK.said[pK] === wK ? [] : dV(KK.said[pK]);
        dV(wK).forEach(((wK, pK) => {
          var AK;
          let {
            number: XK,
            rest: VK
          } = wK;
          const rK = (null === (AK = aK[pK]) || void 0 === AK ? void 0 : AK.rest) === VK ? fV(XK) - fV(aK[pK].number) : 0,
            QK = -1 === rK ? "down" : 1 === rK ? "up" : KK.counts.get(VK);
          QK && iK.set(VK, QK)
        }))
      })), KK.said = wK, KK.counts = iK
    }
    const oV = /\bunranked\b/i;

    function FV(KK) {
      return "object" === typeof KK && null !== KK && "icon" in KK && "string" === typeof KK.icon ? KK.icon : null
    }

    function ZV(KK) {
      var wK;
      const [iK, pK, aK] = KK, AK = FV(aK);
      if (null === AK || 0 === MV(iK).length || "-" !== (null === (wK = JV(pK)) || void 0 === wK ? void 0 : wK.trim())) return {};
      const XK = "Damage Reduction" === AK && oV.test(OV(KK.slice(3)));
      return {
        hasRank: !0,
        ...XK && {
          isUnranked: XK
        }
      }
    }

    function xV(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bV();
      const pK = function(KK) {
        const wK = [
          []
        ];
        for (const iK of KK) {
          const KK = JV(iK);
          if (null === KK || !KK.includes("\n")) {
            wK[wK.length - 1].push(iK);
            continue
          }
          const pK = KK.split("\n");
          if (wK.length + pK.length > 200) return null;
          const aK = "string" === typeof iK ? null : iK;
          pK.forEach(((KK, iK) => {
            var AK;
            const XK = iK === pK.length - 1,
              VK = XK ? KK : `${KK}\n`;
            ("" !== VK || null !== aK && void 0 !== aK && null !== (AK = aK.style) && void 0 !== AK && AK.fontSize) && wK[wK.length - 1].push(aK ? {
              ...aK,
              str: VK
            } : VK), XK || wK.push([])
          }))
        }
        return wK[wK.length - 1].every((KK => "" === JV(KK))) && wK.pop(), wK
      }(KK);
      if (!pK) return eV(iK, []), [{
        kind: "text",
        pieces: KK
      }];
      const aK = pK.map((KK => KK.flatMap(MV))),
        AK = pK.map((KK => KK.every((KK => {
          var wK;
          return "" === (null === (wK = JV(KK)) || void 0 === wK ? void 0 : wK.trim())
        })))),
        XK = pK.map(OV),
        VK = XK.map((KK => wK.some((wK => function(KK, wK) {
          for (let aK = KK.indexOf(wK); - 1 !== aK && "" !== wK; aK = KK.indexOf(wK, aK + 1)) {
            var iK, pK;
            if (!LV.test(null !== (iK = KK[aK - 1]) && void 0 !== iK ? iK : "") && !LV.test(null !== (pK = KK[aK + wK.length]) && void 0 !== pK ? pK : "")) return !0
          }
          return !1
        }(KK, wK))))),
        rK = aK.findIndex((KK => KK.length > 0)),
        QK = pK.map(((KK, wK) => {
          var iK, pK;
          return !AK[wK] && 0 === aK[wK].length && (null !== (iK = null === (pK = aK[wK + 1]) || void 0 === pK ? void 0 : pK.length) && void 0 !== iK ? iK : 0) > 0 && (wK < rK || AK[wK - 1])
        })),
        WK = QK.indexOf(!0) === QK.lastIndexOf(!0),
        UK = QK.map(((KK, wK) => KK && !(WK && VK[wK]))),
        vK = XK.map(((KK, iK) => !UK[iK] && (YV.test(KK) || wK.some((KK => aK[iK].includes(KK)))))),
        sK = vK.includes(!0) ? vK : VK.map(((KK, wK) => KK && !UK[wK])),
        jK = pK.map(((KK, wK) => `${XK[wK]}\n${function(KK){return KK.flatMap((KK=>{const wK=DV(KK);return CV(wK)&&"translationKey"in wK?[wK.translationKey]:[]})).join(" ")}(KK)}`));
      eV(iK, jK);
      const tK = jK.map(((KK, wK) => sK[wK] || aK[wK].length > 0 || qV.test(KK) ? 0 : function(KK, wK) {
          let {
            counts: iK
          } = wK;
          const pK = dV(KK).map((KK => {
            let {
              number: wK,
              rest: pK
            } = KK;
            return NV.test(wK) ? "up" === iK.get(pK) ? 0 : /\([^)]*\uE000[^(]*\)/.test(pK) ? 2 : 3 : "down" === iK.get(pK) ? 1 : 0
          }));
          return Math.max(0, ...pK)
        }(KK, iK))),
        RK = Math.max(...tK),
        cK = RK > 0 ? tK.indexOf(RK) : -1,
        {
          own: PK,
          title: uK,
          needs: YK
        } = function(KK, wK, iK, pK, aK, AK) {
          const XK = KK.map((KK => KK.find((KK => "" !== JV(KK))))),
            VK = XK.map(((KK, pK) => {
              var aK;
              return !iK[pK] && void 0 !== KK && (qV.test(wK[pK]) || gV.test(null !== (aK = JV(KK)) && void 0 !== aK ? aK : ""))
            })),
            rK = XK.map(((KK, wK) => {
              const iK = void 0 === KK ? "" : DV(KK);
              return VK[wK] || CV(iK) && "entityName" in iK
            }));
          let QK = pK.lastIndexOf(!0),
            WK = QK;
          if (VK[QK])
            for (; VK[WK] || IV.test(null !== (UK = wK[WK]) && void 0 !== UK ? UK : ""); WK--) {
              var UK;
              QK = pK[WK] ? WK : QK
            } else
              for (; WK >= 0 && !iK[WK] && !aK[WK];) WK--;
          const vK = iK[WK] ? -1 : WK,
            sK = rK.lastIndexOf(!0, WK);
          return !rK[QK] || WK < 0 || -1 === sK ? {
            own: QK,
            title: vK
          } : -1 !== vK ? {
            own: QK,
            title: vK,
            needs: vK === AK ? "clock" : "heading"
          } : AK > sK && AK < QK && wK[QK].trim() !== wK[pK.indexOf(!0)].trim() ? {
            own: QK,
            title: vK,
            needs: "clock"
          } : {
            own: -1,
            title: vK
          }
        }(pK, XK, AK, sK, UK, cK),
        qK = AK.lastIndexOf(!1);
      return pK.map(((KK, wK) => AK[wK] ? {
        kind: wK > 0 && wK < qK && !AK[wK - 1] ? "gap" : "none",
        pieces: KK
      } : wK === PK ? {
        kind: "own",
        ...YK && {
          needs: YK
        },
        ...ZV(KK),
        pieces: KK
      } : {
        kind: UK[wK] ? "heading" : wK === cK ? "clock" : wK === uK ? "heading" : "text",
        ...ZV(KK),
        pieces: KK
      }))
    }

    function yV(KK) {
      const [, wK] = (0, AK.useReducer)((KK => KK + 1), 0);
      return (0, QK.f)(pw.d, wK), (0, AK.useEffect)(wK, [wK]), (0, pw.r)() && null !== KK && function(KK) {
        return 2 === KK.filter((KK => {
          var wK;
          let {
            kind: iK,
            pieces: [pK]
          } = KK;
          return "heading" === iK && (null === (wK = FV(pK)) || void 0 === wK ? void 0 : wK.endsWith(" Bed"))
        })).length && KK.some((KK => {
          let {
            hasRank: wK
          } = KK;
          return wK
        }))
      }(KK)
    }
    var zV = iK(5142);
    const SV = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function mV() {
      const KK = document.documentElement;
      return ap.H.map(jw.H).filter((wK => KK.classList.contains(wK)))
    }

    function TV(KK) {
      const wK = document.documentElement;
      return wK.classList.remove(...KK), () => {
        wK.classList.add(...KK)
      }
    }

    function GV(KK) {
      const {
        isTouchScreen: wK
      } = (0, uK.t)(["isTouchScreen"]);
      (0, AK.useLayoutEffect)((() => {
        if (!wK) return;
        const iK = KK.current,
          pK = document.querySelector(`.${UA.C}`),
          aK = KK => {
            const wK = () => {
              const wK = KK.querySelector(zV.g),
                pK = mV();
              wK && (0, zV.u)(wK, pK.length > 0, (() => TV(pK)));
              const aK = `${Math.floor(function(KK,wK,iK){const pK=document.documentElement,aK=pK.classList.contains((0,jw.K)("menu")),AK=pK.style.getPropertyValue((0,jw.Q)("menu"));if(!aK&&""===AK)return KK.getBoundingClientRect().left;const XK=wK?(0,zV.h)(wK):()=>{},VK=TV(iK);pK.classList.remove((0,jw.K)("menu")),pK.style.removeProperty((0,jw.Q)("menu"));const rK=KK.getBoundingClientRect().left;return VK(),XK(),aK&&pK.classList.add((0,jw.K)("menu")),""!==AK&&pK.style.setProperty((0,jw.Q)("menu"),AK),rK}(KK,wK,pK)-iK.getBoundingClientRect().left-4)}px`;
              iK.style.getPropertyValue("--InGameHeaderMaxWidth") !== aK && iK.style.setProperty("--InGameHeaderMaxWidth", aK)
            };
            wK();
            const aK = new ResizeObserver(wK);
            aK.observe(KK), aK.observe(pK), window.addEventListener("resize", wK);
            const AK = () => SV.map((KK => document.documentElement.style.getPropertyValue(KK))).join();
            let XK = AK();
            const VK = new MutationObserver((() => {
              const KK = AK();
              KK !== XK && (XK = KK, wK())
            }));
            VK.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const rK = (0, sK.o)(jw.g, wK),
              QK = new MutationObserver((() => {
                (function(KK) {
                  if (mV().length > 0) return !0;
                  const wK = KK.querySelector(zV.g);
                  return null !== wK && (0, zV.n)(wK)
                })(KK) && wK()
              }));
            return QK.observe(KK, {
              childList: !0,
              subtree: !0
            }), () => {
              aK.disconnect(), VK.disconnect(), QK.disconnect(), rK(), window.removeEventListener("resize", wK);
              const iK = KK.querySelector(zV.g);
              iK && (0, zV.h)(iK)
            }
          },
          AK = () => pK.querySelector(".TopRightIconsContainer"),
          XK = AK();
        let VK;
        if (XK) VK = aK(XK);
        else {
          const KK = new MutationObserver((() => {
            const wK = AK();
            wK && (KK.disconnect(), VK = aK(wK))
          }));
          KK.observe(pK, {
            childList: !0,
            subtree: !0
          }), VK = () => {
            KK.disconnect()
          }
        }
        return () => {
          VK(), iK.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [wK, KK])
    }
    var EV = iK(4127),
      kV = iK(7246),
      lV = iK(2018),
      nV = iK(2198),
      BV = iK(2219),
      Kr = iK(1403),
      wr = iK(4010),
      ir = iK(1856);
    const pr = 2e4,
      ar = 6e5,
      Ar = new Set;

    function Xr() {
      const {
        gameEntrySource: KK,
        loadingOverlayVisible: wK
      } = (0, uK.t)(["gameEntrySource", "loadingOverlayVisible"]), iK = (0, TK.h)("connectedGame", (KK => (0, wr.j)(KK) ? KK.lobbyName : null)), pK = (0, TK.k)("localPlayerAlive"), XK = (0, TK.h)("players", (KK => null !== KK.localId && void 0 !== KK.byId[KK.localId])), [VK, rK] = (0, AK.useState)(null);
      return !wK && pK && XK && null !== iK && VK !== iK && rK(iK), (0, AK.useEffect)((() => {
        if (!(0, wr.l)(KK) || null === VK || VK !== iK || Ar.has(VK)) return;
        const wK = setTimeout((() => {
          Ar.add(VK), async function(KK) {
            const wK = await Kr.userContextManager.getCurrentUserContext();
            let iK;
            try {
              iK = (await lV.e.getWorldOwnerFriendOffer(wK)).owner
            } catch (AK) {
              return void console.warn("Couldn't ask who owns this world", AK)
            }
            if (!iK || (0, wr.q)(iK.name, Date.now())) return;
            const pK = iK;
            ! function(KK, wK) {
              const iK = Date.now() + ar;
              let pK = Date.now(),
                aK = 0;
              const AK = () => {
                const XK = Date.now(),
                  VK = jK.gameBridge.latest("connectedGame");
                VK.lobbyName !== KK || XK > iK || (null === VK.websocketUrl ? pK = 1 / 0 : pK === 1 / 0 && !uK.e.get("loadingOverlayVisible") && jK.gameBridge.latest("localPlayerAlive") && (pK = XK + pr), aK = XK < pK || !jK.gameBridge.latest("localPlayerAlive") || uK.e.get("isUiHidden") || uK.e.get("isUiHiddenByCamera") || (0, NK.isTypingInInput)() || uK.e.get("loadingOverlayVisible") || (0, Qi.s)() || (0, EV.e)() || (0, ir.k)() ? 0 : aK + 1, aK >= 2 ? wK() : setTimeout(AK, 500))
              };
              AK()
            }(KK, (() => {
              (0, wr.f)(nV.c.getSocialState().friends, pK.name) || ((0, wr.m)(pK.name, Date.now()), BV.i.showWorldOwnerOffer(pK), (0, aK.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(VK).catch((KK => {
            console.error("Failed to offer the world's owner as a friend", KK)
          }))
        }), pr);
        return () => {
          clearTimeout(wK)
        }
      }), [KK, VK, iK]), null
    }
    iK(4839);
    var Vr = iK(78),
      rr = iK(755),
      Qr = iK(3075),
      Wr = iK(42866),
      Ur = iK(5292),
      vr = iK(4097),
      sr = iK(4831),
      jr = iK(7359),
      tr = iK(1969);
    const Rr = "dailyDropInGameAnnounced";

    function cr(KK) {
      const wK = rr.c.save_prompt_where_v1;
      return KK.signIn && ("hud_chip" === wK || "exit_sheet" === wK) && (0, Qr.d)("signIn")
    }

    function Pr() {
      const {
        userContext: KK
      } = (0, Ea.c)(), wK = (0, AK.useRef)(KK);
      wK.current = KK;
      const {
        health: iK,
        shield: pK
      } = (0, TK.k)("health");
      ur(iK), ur(pK), (0, Wr.c)((() => {
        (0, vr.C)(Date.now())
      })), (0, AK.useEffect)((() => {
        let KK = 0;
        const iK = setInterval((() => {
          const iK = Date.now();
          "inGame" === uK.e.get("gameState") && jK.gameBridge.latest("localPlayerAlive") && !uK.e.get("loadingOverlayVisible") && !document.hidden && (0, vr.c)(1e3);
          const pK = (0, vr.t)();
          pK >= 18e4 && (0, vr.i)() && async function(KK) {
              var wK;
              return {
                signIn: !KK.isLoggedIn() && (0, sr.f)().length > 0 && await (0, Qr.h)(),
                appDownload: null !== (0, Qr.k)(),
                dailyDrop: "ready" === (null === (wK = (0, Ur.n)(KK.dailyDrop, (0, na.B)())) || void 0 === wK ? void 0 : wK.kind)
              }
            }(wK.current).then((KK => {
              (0, vr.I)(KK),
              function(KK) {
                cr(KK) || KK.dailyDrop && (0, vr.n)("daily_drop_ingame_v1")
              }(KK)
            }), (KK => {
              console.error("Couldn't read who the in-game prompts may ask", KK)
            })), KK = (0, vr.z)(iK) ? 0 : KK + 1,
            function(KK, wK, iK) {
              var pK;
              const aK = (0, vr.q)();
              if (null === aK || (0, vr.u)()) return;
              const AK = !KK.isLoggedIn(),
                XK = rr.c.save_prompt_where_v1;
              if (aK.signIn && AK && "hud_chip" === XK && wK >= 3e5 && !(0, vr.f)() && (0, vr.g)("signIn", "hud")) return void(0, vr.L)(!0);
              if (AK && cr(aK)) return;
              if (!iK) return;
              const VK = KK.dailyDrop;
              if (null !== VK && aK.dailyDrop && "toast" === rr.c.daily_drop_ingame_v1 && wK >= 18e4 && "ready" === (null === (pK = (0, Ur.n)(VK, (0, na.B)())) || void 0 === pK ? void 0 : pK.kind) && qK.f.getItem(Rr) !== VK.collected.length && (0, vr.l)()) return qK.f.setItem(Rr, VK.collected.length), (0, Ur.t)("daily_drop.shown", "toast"), void BV.i.showInGamePrompt("dailyDrop");
              if (wK < 6e5) return;
              const rK = aK.signIn && AK && (0, Qr.d)("signIn");
              rK && (0, vr.n)("save_prompt_where_v1"), rK && "in_game" === XK && (0, vr.g)("signIn", "in_game") ? BV.i.showInGamePrompt("signIn") : aK.appDownload && !rK && ((0, vr.n)("app_prompt_ingame_v1"), "in_game" === rr.c.app_prompt_ingame_v1 && (0, vr.g)("appDownload", "in_game") && BV.i.showInGamePrompt("appDownload"))
            }(wK.current, pK, KK >= 2)
        }), 1e3);
        return () => {
          clearInterval(iK)
        }
      }), []), (0, AK.useEffect)((() => (0, jr.g)()), []);
      const [aK, XK] = (0, AK.useState)(vr.A);
      return (0, AK.useEffect)((() => (XK((0, vr.A)()), (0, vr.E)((() => {
        XK((0, vr.A)())
      })))), []), !aK || KK.isLoggedIn() ? null : (0, UK.jsx)(Yr, {})
    }

    function ur(KK) {
      const wK = (0, AK.useRef)(null),
        iK = !(0, UX.e)();
      (0, AK.useEffect)((() => (0, UX.j)((() => {
        wK.current = null
      }))), []), (0, AK.useEffect)((() => {
        var pK;
        iK && null !== KK && !0 === (null === (pK = wK.current) || void 0 === pK ? void 0 : pK.own) && KK < wK.current.value && (0, vr.C)(Date.now()), wK.current = null === KK ? null : {
          value: KK,
          own: iK
        }
      }), [KK, iK])
    }

    function Yr() {
      const {
        t: KK
      } = (0, gK.C)(), {
        menuStack: wK,
        isTouchScreen: iK
      } = (0, uK.t)(["menuStack", "isTouchScreen"]), pK = wK.length > 0;
      if (pK && iK) return null;
      const aK = (0, UK.jsxs)("div", {
        className: pK ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, UK.jsxs)(Ja.k, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, vr.m)() && (0, vr.F)("prompt.accept", "hud", "signIn"), (0, sr.k)("hud")
          },
          children: [(0, UK.jsx)(dK.b, {
            name: "shield"
          }), KK("savePrompt:chip")]
        }), (0, UK.jsx)(Ja._, {
          className: "SaveProgressChipClose",
          ariaLabel: KK("savePrompt:close"),
          onClick: () => {
            (0, vr.F)("prompt.dismiss", "hud", "signIn"), (0, vr.L)(!1)
          },
          children: (0, UK.jsx)(dK.b, {
            name: "xmark"
          })
        })]
      });
      return pK ? (0, Vr.createPortal)(aK, (0, tr.f)()) : aK
    }
    var qr = iK(2901);
    const gr = (0, AK.memo)((function(KK) {
        let {
          durationMs: wK,
          endsAtMs: iK
        } = KK;
        const [, pK] = (0, AK.useReducer)((KK => KK + 1), 0), aK = null === iK ? wK : Math.max(iK - Date.now(), 0);
        return (0, AK.useEffect)((() => {
          if (null === iK || aK <= 0) return;
          const KK = setTimeout(pK, aK - 1e3 * (Math.ceil(aK / 1e3) - 1));
          return () => {
            clearTimeout(KK)
          }
        })), (0, UK.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, zK.V)(aK)
        })
      })),
      Ir = (0, AK.memo)((function() {
        const KK = (0, TK.k)("localEffects");
        return (0, UK.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(KK).map((KK => {
            let [wK, {
              icon: iK,
              displayName: pK,
              durationMs: aK,
              endsAtMs: AK,
              level: XK
            }] = KK;
            return (0, UK.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, UK.jsx)(qr.c, {
                icon: iK,
                className: "EffectInfoIcon"
              }), (0, UK.jsxs)("div", {
                className: VK()("EffectInfoRightSide", {
                  Untimed: null === aK
                }),
                children: [(0, UK.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, UK.jsx)(WK.b, {
                    text: null !== pK && void 0 !== pK ? pK : wK,
                    className: "EffectInfoName SmallTextBold"
                  }), XK > 1 && (0, UK.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, zK.A)(XK)
                  })]
                }), null !== aK && (0, UK.jsx)(gr, {
                  durationMs: aK,
                  endsAtMs: AK
                })]
              })]
            }, wK)
          })), (0, UK.jsx)(ga.c, {
            placement: "bottomLeft"
          })]
        })
      }));
    var Lr = iK(3014),
      Hr = iK(7706);

    function hr(KK) {
      let {
        className: wK,
        style: iK,
        vw: pK,
        maxPx: aK,
        children: AK
      } = KK;
      console.assert("number" === typeof pK && "number" === typeof aK, "vw and maxPx passed to Text must be numbers");
      const XK = window.innerWidth * (pK / 100) > aK ? `${aK}px` : `${pK}vw`;
      return (0, UK.jsx)("div", {
        className: wK,
        style: {
          ...iK,
          fontSize: XK
        },
        children: AK
      })
    }
    var Nr = iK(42871);

    function br(KK) {
      let {
        tasks: wK,
        lastDisplayedTasks: iK
      } = KK;
      return (0, UK.jsx)(UK.Fragment, {
        children: Object.keys(wK).map((KK => (0, UK.jsx)(Cr, {
          task: wK[KK],
          lastDisplayedAs: iK[KK]
        }, wK[KK].text)))
      })
    }

    function Cr(KK) {
      let {
        task: wK,
        lastDisplayedAs: iK
      } = KK;
      const [pK, aK] = (0, AK.useState)(null !== iK && void 0 !== iK && iK.progress ? iK.progress / wK.goal : 0), [XK, VK] = (0, AK.useState)(!1), [rK, QK] = (0, AK.useState)(wK.claimed || !1);
      return (0, AK.useEffect)((() => {
        aK(wK.progress / wK.goal)
      }), [wK.progress, wK.goal]), rK ? null : (0, UK.jsxs)("div", {
        className: "Task",
        children: [(0, UK.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, UK.jsx)(hr, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: wK.text
          })
        }), wK.progress < wK.goal ? (0, UK.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== pK ? (0, UK.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * pK + "%"
            }
          }) : null, (0, UK.jsx)("div", {
            className: "TaskProgressText",
            children: `${wK.progress}/${wK.goal}`
          })]
        }) : (0, UK.jsx)(Ja.k, {
          className: "ClaimRewardButton",
          onClick: () => {
            VK(!0)
          },
          children: (0, UK.jsx)(hr, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), XK ? (0, UK.jsx)(Dr, {
          task: wK,
          close: () => {
            wK.claimed = !0, QK(!0), VK(!1)
          }
        }) : null]
      })
    }

    function Dr(KK) {
      let {
        task: wK,
        close: iK
      } = KK;
      const [pK, aK] = (0, AK.useState)({}), [XK, VK] = (0, AK.useState)("closed");
      (0, AK.useEffect)((() => {
        let KK;
        return "animStart" === XK && (KK = setTimeout((() => {
          VK("animEnd")
        }), 700)), () => {
          clearTimeout(KK)
        }
      }), [XK]), (0, Nr.c)((() => {
        jK.gameBridge.send("completeTask", wK.text)
      }));
      const rK = (0, YK.h)("currencyAmounts");
      return (0, UK.jsxs)("div", {
        className: "RewardBackground",
        "data-click-sound": "animStart" === XK ? "off" : "on",
        onClick: () => {
          if ("animEnd" === XK)
            if (0 === wK.rewards.length) iK(), jK.gameBridge.send("completeTask", wK.text);
            else {
              const KK = {
                ...fa.e.get("currencyAmounts")
              };
              for (const wK in pK) KK[wK] = {
                ...KK[wK],
                amount: KK[wK].amount + pK[wK]
              };
              fa.e.apply({
                currencyAmounts: KK
              }), VK("closed")
            }
          else "closed" === XK && (aK(wK.rewards.pop()), VK("animStart"))
        },
        children: [(0, UK.jsx)("img", {
          className: "Chest",
          alt: "closed" !== XK ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==XK?"open":"closed"}.png`
        }), (0, UK.jsx)("div", {
          className: "Rewards",
          children: "closed" !== XK ? Object.keys(pK).map((KK => {
            const wK = null === rK || void 0 === rK ? void 0 : rK[KK];
            return !wK || wK.hidden ? null : (0, UK.jsxs)("div", {
              className: "Reward",
              children: [(0, UK.jsx)(dK.b, {
                name: wK.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: wK.iconColour
                }
              }), (0, UK.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === XK ? 0 : pK[KK]
              })]
            }, KK)
          })) : null
        }), "animStart" === XK ? (0, UK.jsx)(Jr, {}) : null, (0, UK.jsx)("div", {
          className: "ChestsLeft",
          children: wK.rewards.length
        })]
      })
    }

    function Jr() {
      const [KK, wK] = (0, AK.useState)(0);
      (0, AK.useEffect)((() => {
        wK(1)
      }), []);
      return (0, UK.jsx)(UK.Fragment, {
        children: Array.from({
          length: 40
        }).map(((wK, iK) => (0, UK.jsx)(dK.b, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * KK * Math.cos(iK / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * KK * Math.sin(iK / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === KK ? 1 : 0
          }
        }, iK)))
      })
    }

    function Mr() {
      setTimeout((() => {
        const KK = new Image,
          wK = new Image;
        KK.src = "/textures/miscImages/Treasure Chest open.png", wK.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    uK.e.get("requiredLibrariesLoaded") ? Mr() : sK.m.subscribe("requiredLibrariesLoaded", Mr);
    var Or = iK(6021),
      dr = iK(1988);

    function fr(KK) {
      var wK, iK;
      let {
        byId: pK,
        localId: aK
      } = KK;
      return null === aK ? null : null !== (wK = null === (iK = pK[aK]) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : null
    }

    function er(KK) {
      let {
        lbStats: wK,
        storedState: iK = {}
      } = KK;
      const {
        userContext: pK
      } = (0, Ea.c)(), aK = (0, TK.h)("players", fr), [XK, VK] = (0, AK.useState)(iK.selectedCat || (null === wK || void 0 === wK ? void 0 : wK[0]) || null), [rK, vK] = (0, AK.useState)(iK.selectedTimeframe || "Today"), [sK, tK] = (0, AK.useState)(null);
      (0, AK.useEffect)((() => {
        null === XK && null !== wK && wK.length > 0 && VK(wK[0])
      }), [wK, XK]);
      const [RK, cK] = (0, AK.useState)(iK.seeingTop || !1), [PK, uK] = (0, AK.useState)(!1), YK = (0, AK.useRef)(null), qK = (0, AK.useCallback)((() => {
        null !== XK && null !== rK && (YK.current = {
          category: XK.value,
          timeframe: rK,
          seeTop: RK
        }, jK.gameBridge.send("requestLeaderboard", {
          category: XK.value,
          timeframe: rK,
          seeTop: RK
        }), IK(!0), NK && bK(null))
      }), [XK, rK, iK, RK]);
      (0, AK.useEffect)((() => {
        qK(), iK.selectedCat = XK, iK.selectedTimeframe = rK, iK.seeingTop = RK
      }), [XK, rK, iK, RK, qK]), (0, AK.useEffect)((() => {
        if ((null === sK || void 0 === sK ? void 0 : sK.length) > 0)
          if (RK) RK && uK(null === LK(sK));
          else {
            for (const KK of sK)
              if (1 === KK.place) return void uK(!1);
            uK(!0)
          }
      }), [sK, RK]), (0, QK.f)("leaderboardResponse", (KK => {
        let {
          category: wK,
          timeframe: iK,
          seeTop: pK,
          data: aK
        } = KK;
        const AK = YK.current;
        wK === (null === AK || void 0 === AK ? void 0 : AK.category) && iK === AK.timeframe && pK === AK.seeTop && (tK(aK), IK(!1))
      }));
      const [gK, IK] = (0, AK.useState)(!0);

      function LK(KK) {
        const wK = fr(jK.gameBridge.latest("players"));
        for (let iK = 0; iK < KK.length; iK++)
          if (KK[iK].name === wK) return KK[iK].place;
        return null
      }
      const [HK, hK] = (0, AK.useState)(!1), [NK, bK] = (0, AK.useState)(null);
      return (0, AK.useEffect)((() => {
        if (sK && !HK) {
          const KK = LK(sK);
          null !== KK && KK < (iK.lastSeenPlayerPlace || 0) && bK(iK.lastSeenPlayerPlace - KK), hK(!0)
        }
      }), [sK, iK, HK]), (0, AK.useEffect)((() => () => {
        (null === sK || void 0 === sK ? void 0 : sK.length) > 0 && (iK.lastSeenPlayerPlace = LK(sK))
      }), [sK, iK]), pK.isLoggedIn() ? (0, UK.jsxs)(UK.Fragment, {
        children: [(0, UK.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, UK.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, UK.jsx)(Or.d, {
              options: wK,
              value: XK,
              onChange: KK => {
                VK(KK)
              }
            })
          }), (0, UK.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, UK.jsx)(Or.d, {
              options: zK.oc,
              value: rK,
              onChange: KK => {
                vK(KK.label)
              }
            })
          }), PK ? (0, UK.jsx)("div", {
            className: "SeeTopText",
            "data-click-sound": "on",
            onClick: () => {
              cK(!RK)
            },
            children: RK ? "See Yourself" : "See Top"
          }) : null]
        }), (0, UK.jsx)("div", {
          className: "LBTableWrapper",
          children: gK ? (0, UK.jsx)("div", {
            className: "LoaderContainer",
            children: (0, UK.jsx)(dr.e, {})
          }) : null === NK ? (0, UK.jsxs)("table", {
            className: "LBTable",
            children: [(0, UK.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, UK.jsxs)("tr", {
                children: [(0, UK.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, UK.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, UK.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: XK.label.toUpperCase()
                })]
              })
            }), (0, UK.jsx)("tbody", {
              children: sK.map((KK => (0, UK.jsxs)("tr", {
                className: "LBTableTR " + (KK.name === aK ? "LBTableTRYou" : ""),
                children: [(0, UK.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${KK.place}`
                }), (0, UK.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, UK.jsx)(WK.b, {
                    text: [{
                      entityName: KK.name
                    }]
                  })
                }), (0, UK.jsx)("td", {
                  className: "LBTableTD",
                  children: KK.stat
                })]
              }, KK.place)))
            })]
          }) : (0, UK.jsx)("div", {
            className: "LBIncreaseWrapper",
            "data-click-sound": "on",
            onClick: () => {
              bK(null)
            },
            children: (0, UK.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, UK.jsx)("div", {
                className: "TriangleUp"
              }), (0, UK.jsx)("div", {
                className: "LBIncreaseText",
                children: `${NK} Place${NK>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, UK.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, UK.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, UK.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var or = iK(5183);
    const Fr = (0, AK.memo)((function(KK) {
      let {
        show: wK,
        onClose: iK
      } = KK;
      (0, hK.b)();
      const pK = (0, YK.h)("_tasks"),
        aK = (0, YK.h)("_availableLeaderboards"),
        [XK, VK] = (0, AK.useState)({});
      pK && Object.keys(pK).length > 0 && 0 === Object.keys(XK).length && VK(pK);
      const [rK] = (0, AK.useState)({
        tasks: {},
        leaderboard: {}
      }), QK = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!pK && Object.keys(pK).length > 0,
          content: (0, UK.jsx)(br, {
            tasks: pK,
            lastDisplayedTasks: XK
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === aK || void 0 === aK ? void 0 : aK.length) > 0,
          content: (0, UK.jsx)(er, {
            lbStats: aK,
            storedState: rK.leaderboard
          })
        }
      };

      function WK() {
        for (const KK in QK)
          if (QK[KK].getIsDefined()) return KK;
        return null
      }
      const [vK, sK] = (0, AK.useState)(WK());

      function jK() {
        VK({
          ...pK
        }), iK()
      }(0, AK.useEffect)((() => {
        vK || sK(WK())
      }), [WK()]), (0, Hr.d)(!0, vK && wK), (0, AK.useEffect)((() => {
        wK && !vK && (console.log("CLOSE"), jK())
      }), [wK, vK]);
      const [tK, RK] = (0, AK.useState)(!1);
      return (0, AK.useEffect)((() => {
        wK && vK && !tK && RK(!0)
      }), [wK, tK, vK]), (0, AK.useEffect)((() => {
        !tK && pK && "tasks" !== vK && sK("tasks")
      }), [tK, pK, vK]), (0, UK.jsx)(UK.Fragment, {
        children: vK ? (0, UK.jsx)(Oa.b, {
          className: "RetentionFeaturesWrapper",
          show: wK,
          children: (0, UK.jsxs)(Na.b, {
            close: jK,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, UK.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, UK.jsx)(xr, {}), (0, UK.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, UK.jsx)(Zr, {
                  setCategory: sK,
                  menuCategories: QK,
                  selectedCat: vK
                }), (0, UK.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: QK[vK].content
                })]
              })]
            }), (0, UK.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: Vi.featureFlags.useDiscord && (0, UK.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, UK.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, UK.jsx)(yr, {
                    tasks: pK
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function Zr(KK) {
      let {
        selectedCat: wK,
        setCategory: iK,
        menuCategories: pK
      } = KK;
      return (0, UK.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(pK).map((KK => pK[KK].getIsDefined() ? (0, UK.jsx)(Ca.d, {
          level: 2,
          className: "MenuHeaderCategory " + (KK === wK ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          "data-click-sound": "on",
          onClick: () => {
            iK(KK)
          },
          children: pK[KK].Title
        }, KK) : null))
      })
    }

    function xr() {
      const KK = (0, YK.h)("currencyAmounts");
      return (0, UK.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== KK && void 0 !== KK ? KK : {}).map((wK => {
          const iK = KK[wK];
          return iK.hidden ? null : (0, UK.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, UK.jsx)(dK.b, {
              name: iK.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: iK.iconColour
              }
            }), (0, UK.jsx)("div", {
              className: "UiCurrencyAmount",
              children: iK.amount
            })]
          }, wK)
        }))
      })
    }

    function yr(KK) {
      let {
        tasks: wK
      } = KK;
      return (0, UK.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          qK.f.setItem("DiscordPressed", !0), jK.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, or.d)("discord_visit"), "joinDiscord" in wK && sK.m.OU("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, UK.jsx)(dK.b, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, UK.jsx)(Lr.d, {})]
      })
    }
    var zr = iK(39660),
      Sr = iK(8773),
      mr = iK(414),
      Tr = iK(1525),
      Gr = iK(1862),
      Er = iK(3985),
      kr = iK(3219),
      lr = iK(3319),
      nr = iK(2809),
      Br = iK(1552),
      KQ = iK(42877),
      wQ = iK(42880),
      iQ = iK(42888);

    function pQ() {
      return (0, UK.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((KK, wK) => (0, UK.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, UK.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, UK.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, UK.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, UK.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, UK.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, wK)))
      })
    }
    var aQ = iK(42891),
      AQ = iK(42895),
      XQ = iK(3395);

    function VQ(KK) {
      let {
        playersHere: wK,
        exclude: iK,
        cD: pK
      } = KK;
      const {
        t: aK
      } = (0, gK.C)(), XK = (0, XQ.k)(XQ.j), [VK, rK] = (0, AK.useState)([]), QK = [], WK = (KK, wK) => {
        const pK = [...iK, ...QK.map((KK => KK.player.name))];
        QK.length < 3 && !(0, wQ.k)(pK, KK.name) && QK.push({
          player: KK,
          status: wK
        })
      };
      for (const AK of wK) WK((0, AQ.h)(AK.name, AK.cosmetics, AK.ranks), aK("worldSocial:inThisWorld"));
      if ("loaded" === XK.state.status)
        for (const AK of XK.state.recentPlayers) AK.preview.name && !AK.preview.isError && WK({
          ...AK.preview,
          location: {
            status: "offline"
          }
        }, aK("worldSocial:playedWithYou"));
      const vK = KK => {
        rK((wK => [...wK, KK])), pK(KK).finally((() => {
          rK((wK => wK.filter((wK => wK !== KK))))
        }))
      };
      return (0, UK.jsx)(UK.Fragment, {
        children: QK.map(((KK, wK) => {
          let {
            player: iK,
            status: pK
          } = KK;
          return (0, UK.jsx)(AQ.e, {
            zIndex: QK.length - wK,
            player: iK,
            status: pK,
            onSendFriendRequest: () => {
              vK(iK.name)
            },
            actions: (0, UK.jsx)(Gr.d, {
              tooltipInner: (0, UK.jsx)(UK.Fragment, {
                children: aK("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, UK.jsx)(Ja.f, {
                className: "FriendRequestButton",
                disabled: VK.includes(iK.name),
                ariaLabel: `${aK("recentPlayers:addFriend")} ${iK.name}`,
                onClick: () => {
                  vK(iK.name)
                },
                children: (0, UK.jsx)(dK.b, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${iK.name}`)
        }))
      })
    }
    var rQ = iK(42903),
      QQ = iK(3240),
      WQ = iK(710),
      UQ = iK(7782);
    const vQ = ["auto", "auto_existing"];

    function sQ(KK) {
      return vQ.includes(KK)
    }

    function jQ(KK, wK) {
      const iK = (0, WQ.eb)(KK);
      return null !== wK && (0, WQ.eb)(wK) === iK || (0, UQ.c)().some((KK => (0, WQ.eb)(KK.name) === iK))
    }
    const tQ = new Set;

    function RQ(KK) {
      return `worldSocialSeen:${KK}`
    }

    function cQ(KK) {
      return !KK || tQ.has(KK) || !0 === qK.f.getItem(RQ(KK))
    }

    function PQ(KK) {
      KK && !tQ.has(KK) && (tQ.add(KK), qK.f.setItem(RQ(KK), !0))
    }
    var uQ = iK(5014),
      YQ = iK(5021);

    function qQ(KK) {
      let {
        show: wK,
        onClose: iK,
        opener: pK
      } = KK;
      const {
        lobbyName: XK,
        shownLobbyName: VK
      } = (0, TK.k)("connectedGame");
      return (0, AK.useEffect)((() => {
        wK && (0, aK.reportAnalyticsClick)({
          id: "world_social.open",
          value: pK
        })
      }), [wK]), (0, UK.jsx)(Na.b, {
        show: wK && null !== XK,
        close: iK,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== pK,
        children: wK && null !== XK && (0, UK.jsx)(gQ, {
          lobbyName: XK,
          worldCode: null !== VK && void 0 !== VK ? VK : XK,
          onClose: iK
        }, XK)
      })
    }

    function gQ(KK) {
      var wK;
      let {
        lobbyName: iK,
        worldCode: pK,
        onClose: XK
      } = KK;
      const {
        t: VK
      } = (0, gK.C)(), rK = (0, AK.useRef)(null), {
        settings: QK,
        unconfirmed: WK,
        loading: vK,
        change: sK,
        retry: jK
      } = (0, KQ.j)(iK), tK = (0, nV.h)(), RK = (0, TK.k)("players"), cK = (0, TK.k)("hiddenPlayerNames"), [PK, uK] = (0, AK.useState)([]), [YK, qK] = (0, AK.useState)([]), [IK, LK] = (0, AK.useState)(!1), HK = (0, uQ.b)(), hK = (0, AK.useMemo)((() => {
        var KK, wK;
        const iK = null === RK.localId ? null : null !== (KK = null === (wK = RK.byId[RK.localId]) || void 0 === wK ? void 0 : wK.name) && void 0 !== KK ? KK : null;
        return RK.ids.flatMap((KK => {
          const wK = RK.byId[KK];
          return null !== wK && void 0 !== wK && wK.name && wK.name !== iK ? [{
            name: wK.name,
            cosmetics: wK.cosmetics,
            ranks: wK.ranks
          }] : []
        }))
      }), [RK]), NK = (0, AK.useMemo)((() => (0, wQ.g)(tK.friends, iK, hK.map((KK => KK.name)))), [tK.friends, iK, hK]), bK = Vi.featureFlags.canSeeRealPlayerNames ? hK.filter((KK => null === (0, Br.c)(KK.name, cK))) : [], CK = null !== QK && void 0 !== QK && QK.canManage ? QK : null, DK = null !== CK, JK = null !== (wK = null === QK || void 0 === QK ? void 0 : QK.visibility) && void 0 !== wK ? wK : null, MK = "whitelist" === (null === CK || void 0 === CK ? void 0 : CK.visibility), OK = "private" === JK || "whitelist" === JK && !DK, {
        userContext: fK
      } = (0, Ea.c)();
      (0, AK.useEffect)((() => {
        DK && jQ(iK, fK.getPersonalWorldLobbyName()) && PQ(fK.whamm)
      }), [DK, iK, fK]);
      const eK = OK ? VK("whitelist" === JK ? "socialBar:inviteWorldManagersOnly" : DK ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        oK = null === eK;
      (0, AK.useEffect)((() => OK ? void 0 : BV.i.quietFriendAdded()), [OK]), (0, AK.useEffect)((() => BV.i.quietFriendRequests()), []);
      const FK = (0, AK.useRef)(!1);
      (0, AK.useEffect)((() => {
        const KK = rK.current,
          wK = !FK.current;
        FK.current = !0;
        const iK = null === document.activeElement || document.activeElement === document.body;
        null !== KK && void 0 !== KK && KK.contains(document.activeElement) || !wK && !iK || (0, bi.h)() || null === KK || void 0 === KK || KK.focus({
          preventScroll: !0
        })
      }), [oK]), (0, AK.useEffect)((() => {
        const KK = KK => {
          "Escape" !== KK.key || null !== document.activeElement && document.activeElement !== document.body || XK()
        };
        return document.addEventListener("keydown", KK), () => {
          document.removeEventListener("keydown", KK)
        }
      }), [XK]);
      const ZK = tK.loading && 0 === tK.friends.length,
        xK = tK.friends.flatMap((KK => KK.name ? [KK.name] : [])),
        yK = PK.filter((KK => !(0, wQ.k)(xK, KK))),
        zK = NK.length + 3,
        SK = yK.length + zK,
        mK = IK ? tK.requests : tK.requests.slice(0, 1),
        GK = async function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const iK of (0, wQ.l)(KK, Sr.I)) {
            if (!await sK({
                whitelistAdd: iK
              }, (KK => (0, wQ.q)(KK, iK, !0)), {
                quiet: wK
              })) return !1
          }
          return !0
        }, EK = KK => {
          if (MK && CK) return {
            on: (0, wQ.k)(CK.whitelist, KK),
            onChange: wK => {
              (0, aK.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: wK ? "on" : "off"
              }), sK(wK ? {
                whitelistAdd: [KK]
              } : {
                whitelistRemove: KK
              }, (iK => (0, wQ.q)(iK, [KK], wK)))
            }
          }
        }, kK = async (KK, wK) => {
          (0, aK.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: wK
          });
          const iK = await (0, lr.e)(KK, "world_social");
          return (0, lr.b)(iK, KK, {
            announceSent: !1
          }), "failed" !== iK.kind && ("sent" === iK.kind && uK((wK => (0, wQ.k)(wK, KK) ? wK : [...wK, KK])), MK && await GK([KK]), !0)
        };
      return (0, UK.jsxs)(Ca.d, {
        level: 3,
        surface: "panel",
        ref: rK,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: KK => {
          KK.target === KK.currentTarget && " " === KK.key && KK.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, UK.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, UK.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: VK("worldSocial:title")
          }), (0, UK.jsx)(Ja.j, {
            className: "WorldSocialClose",
            onClick: XK
          })]
        }), (0, UK.jsx)(iQ.c, {
          worldCode: pK,
          message: eK,
          discordInvite: (0, Za.isDiscordClient)(),
          pending: WK
        }), null === QK && !vK && (0, UK.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: jK,
          children: VK("worldSocial:loadFailed")
        }), DK && null !== JK && (0, UK.jsx)(aQ.b, {
          visibility: JK,
          onPick: KK => {
            (async KK => {
              if (KK === JK) return;
              (0, aK.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: KK
              });
              const wK = [...QQ.e.getRecentlyInvited(iK), ...YK],
                pK = "whitelist" === KK && QK ? (0, wQ.f)(NK, wK, QK.whitelist) : [];
              await sK({
                setVisibility: KK
              }, (wK => ({
                ...wK,
                visibility: KK
              }))) && await GK(pK)
            })(KK)
          }
        }), tK.requests.length > 0 && (0, UK.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, UK.jsx)(Er.e, {
            label: (0, UK.jsxs)(UK.Fragment, {
              children: [(0, UK.jsx)(dK.b, {
                name: nr.e
              }), " ", VK("socialBar:requests")]
            }),
            meta: (0, UK.jsxs)(UK.Fragment, {
              children: [tK.requests.length, tK.requests.length === Tr.s && (0, UK.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: VK("socialBar:limitReached")
              }), !IK && tK.requests.length > 1 && (0, UK.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  LK(!0)
                },
                children: VK("worldSocial:moreRequests", {
                  count: tK.requests.length - 1
                })
              })]
            })
          }), (0, UK.jsx)("div", {
            className: "PlayerRows",
            children: mK.map(((KK, wK) => (0, UK.jsx)(AQ.e, {
              zIndex: mK.length - wK,
              player: KK,
              actions: (0, UK.jsxs)(UK.Fragment, {
                children: [(0, UK.jsx)(Gr.d, {
                  tooltipInner: (0, UK.jsx)(UK.Fragment, {
                    children: VK("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, UK.jsx)(Ja.f, {
                    className: "FriendRequestButton",
                    ariaLabel: `${VK("general:accept")} ${KK.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, lr.c)(KK.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, UK.jsx)(dK.b, {
                      name: "check"
                    })
                  })
                }), (0, UK.jsx)(Gr.d, {
                  tooltipInner: (0, UK.jsx)(UK.Fragment, {
                    children: VK("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, UK.jsx)(Ja.h, {
                    className: "FriendRequestButton",
                    ariaLabel: `${VK("general:decline")} ${KK.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, lr.c)(KK.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, UK.jsx)(dK.b, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${KK.name}`)))
          })]
        }), (0, UK.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, UK.jsx)(Er.e, {
            label: (0, UK.jsxs)(UK.Fragment, {
              children: [(0, UK.jsx)(dK.b, {
                name: nr.d
              }), " ", VK("socialBar:friends")]
            }),
            meta: tK.loaded && !OK ? tK.friends.length : void 0
          }), (0, UK.jsx)(rQ.d, {
            label: VK("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: VK("worldSocial:addFriendPlaceholder"),
            onSubmit: async KK => await kK(KK, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), ZK && (0, UK.jsx)(pQ, {}), !ZK && (0, UK.jsxs)(UK.Fragment, {
            children: [(0, UK.jsxs)("div", {
              className: "PlayerRows",
              children: [yK.map(((KK, wK) => (0, UK.jsx)(AQ.e, {
                zIndex: SK - wK,
                player: (0, AQ.h)(KK, null),
                status: VK("worldSocial:requestSent"),
                wv: EK(KK)
              }, `request:${KK}`))), !OK && NK.map(((KK, wK) => (0, UK.jsx)(AQ.b, {
                zIndex: zK - wK,
                row: KK,
                wv: EK(KK.friend.name),
                canInvite: (0, wQ.d)(QK) && "here" !== KK.place,
                pending: WK,
                invited: YK.includes(KK.friend.name),
                onInvite: () => {
                  (async KK => {
                    (0, aK.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const wK = () => {
                      qK((wK => wK.filter((wK => wK !== KK))))
                    };
                    qK((wK => [...wK, KK]));
                    const pK = (0, wQ.p)(QK, KK);
                    if ("none" !== pK) {
                      const iK = GK([KK], "quiet" === pK);
                      if ("required" === pK && !await iK) return void wK()
                    }
                    await (0, kr.m)(KK, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (QQ.e.record(iK, KK), setTimeout(wK, mr.D)) : wK()
                  })(KK.friend.name)
                }
              }, KK.friend.name))), tK.loaded && 0 === tK.friends.length && (0, UK.jsx)(VQ, {
                playersHere: bK,
                exclude: PK,
                cD: KK => kK(KK, "suggestion")
              })]
            }), MK && tK.loaded && 0 === tK.friends.length && 0 === yK.length && (0, UK.jsx)("div", {
              className: "WorldSocialEmpty",
              children: VK("worldSocial:whitelistNoFriends")
            })]
          })]
        }), HK && (0, UK.jsxs)(Ja._, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, YQ.f)({
              page: "players",
              source: "invite_popup"
            }), XK()
          },
          children: [(0, UK.jsx)(dK.b, {
            name: "users-gear"
          }), " ", VK("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var IQ = iK(5045);

    function LQ(KK) {
      let {
        show: wK,
        onClose: iK,
        option: pK
      } = KK;
      const aK = (0, TK.h)("connectedGame", (KK => (0, IQ.c)(KK) ? KK.lobbyName : null));
      return function(KK) {
        const {
          gameEntrySource: wK,
          loadingOverlayVisible: iK
        } = (0, uK.t)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: pK
        } = (0, Ea.c)(), aK = (0, TK.k)("localPlayerAlive"), XK = (0, TK.h)("players", (KK => null !== KK.localId && void 0 !== KK.byId[KK.localId])), VK = (0, RK.p)(), rK = (0, AK.useRef)(null), QK = (0, AK.useRef)(null), WK = "worldCreation" === wK, UK = pK.whamm, vK = pK.getPersonalWorldLobbyName();
        (0, AK.useEffect)((() => {
          var wK;
          null !== KK && (null === (wK = QK.current) || void 0 === wK ? void 0 : wK.lobbyName) !== KK && null !== bQ(KK, WK, UK, vK) && (QK.current = (0, KQ.f)(KK))
        }), [WK, KK, UK, vK]), (0, AK.useEffect)((() => {
          if (null !== KK && (!iK && aK && XK)) return VK.whenShown((() => {
            var wK;
            const iK = rK.current === KK ? null : bQ(KK, WK, UK, vK);
            if (null === iK) return;
            const pK = (null === (wK = QK.current) || void 0 === wK ? void 0 : wK.lobbyName) === KK ? QK.current : (0, KQ.f)(KK);
            QK.current = null, rK.current = KK,
              function(KK, wK, iK, pK) {
                const {
                  lobbyName: aK
                } = KK, AK = () => {
                  ! function(KK, wK) {
                    if (!OQ()) return void wK(!0);
                    const iK = performance.now() + JQ;
                    let pK = 0;
                    const aK = () => {
                      pK = OQ() ? 0 : pK + 1, pK >= 2 ? wK(!0) : !MQ(KK) || performance.now() > iK ? wK(!1) : setTimeout(aK, DQ)
                    };
                    setTimeout(aK, DQ)
                  }(aK, (AK => {
                    var XK;
                    pK();
                    const VK = "auto_existing" === wK && cQ(iK);
                    AK && MQ(aK) && !hQ(aK) && !VK && (CQ(KK) ? NQ(aK) : (NQ(aK), PQ(iK), (0, KQ.e)(KK), Qw.h.toggleDialog("inviteLink", wK), "inviteLink" !== (null === (XK = Qw.h.topDialog()) || void 0 === XK ? void 0 : XK.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === wK && !CQ(KK)) return void AK();
                KK.response.then((KK => {
                  if (!("error" in KK)) return KK.settings.canManage ? void AK() : (NQ(aK), void pK());
                  pK()
                }))
              }(pK, iK, UK, (() => {
                rK.current === KK && (rK.current = null)
              }))
          }))
        }), [VK, WK, iK, KK, aK, XK, UK, vK])
      }(aK), (0, AK.useEffect)((() => {
        wK && null !== aK && NQ(aK)
      }), [wK, aK]), null !== aK ? (0, UK.jsx)(qQ, {
        show: wK,
        onClose: iK,
        opener: sQ(pK) ? pK : "icon"
      }) : (0, UK.jsx)(zr.d, {
        show: wK,
        onClose: iK
      })
    }
    const HQ = new Set;

    function hQ(KK) {
      return HQ.has(KK) || !!qK.g.getItem(`worldSocialShown:${KK}`)
    }

    function NQ(KK) {
      HQ.add(KK), qK.g.setItem(`worldSocialShown:${KK}`, !0)
    }

    function bQ(KK, wK, iK, pK) {
      return hQ(KK) ? null : function(KK) {
        let {
          justMade: wK,
          playerId: iK,
          lobbyName: pK,
          personalWorld: aK
        } = KK;
        return wK ? "auto" : !cQ(iK) && jQ(pK, aK) ? "auto_existing" : null
      }({
        justMade: wK,
        playerId: iK,
        lobbyName: KK,
        personalWorld: pK
      })
    }

    function CQ(KK) {
      let {
        answer: wK
      } = KK;
      return null !== wK && "settings" in wK && !wK.settings.canManage
    }
    const DQ = 500,
      JQ = 3e4;

    function MQ(KK) {
      return "inGame" === uK.e.get("gameState") && jK.gameBridge.latest("connectedGame").lobbyName === KK
    }

    function OQ() {
      return (0, bi.h)() || uK.e.get("loadingOverlayVisible") || (0, Qi.s)()
    }
    var dQ = iK(42153),
      fQ = iK(6783),
      eQ = iK(2722),
      oQ = iK(6776);

    function FQ(KK, wK, iK) {
      return oQ.c.overridesTexture(KK) ? oQ.c.getTexture(KK, wK).url : iK
    }
    var ZQ = iK(15052);
    const xQ = (KK, wK) => {
        (0, AK.useEffect)((() => {
          setTimeout((() => {
            KK && KK.current && KK.current.focus()
          }), 1)
        }), [wK])
      },
      yQ = (0, AK.memo)((function(KK) {
        let {
          isInputActive: wK,
          onClose: iK,
          onChange: pK,
          textAreaRef: aK,
          fontSize: AK,
          lineHeight: XK,
          currText: VK
        } = KK;
        return (0, UK.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, UK.jsx)("img", {
            src: FQ("board_full", fQ.i.BLOCK, ZQ),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, UK.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: VK,
            ref: aK,
            style: {
              fontSize: `${AK}rem`,
              lineHeight: `${XK}rem`
            },
            onKeyDown: KK => {
              "Escape" !== KK.key && (KK.stopPropagation(), "Tab" === KK.key && function(KK) {
                KK.preventDefault();
                const wK = KK.target,
                  {
                    value: iK
                  } = wK;
                let pK = wK.selectionStart,
                  aK = wK.selectionEnd,
                  AK = iK.slice(pK, aK);
                if (!AK.includes("\n") && !KK.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; pK > 0 && "\n" !== iK[pK - 1];) pK--;
                const XK = "\n" === iK[aK - 1];
                XK && aK--;
                AK = iK.slice(pK, aK);
                const VK = AK.split("\n").map((wK => KK.shiftKey ? wK.replace(/^\t/, "") : "\t" + wK)).join("\n");
                if (KK.shiftKey && iK.slice(pK, aK) === VK) return;
                let {
                  selectionStart: rK
                } = wK;
                wK.setSelectionRange(pK, aK), rK > pK && (!KK.shiftKey || "\t" === AK[0]) && (rK += KK.shiftKey ? -1 : 1);
                aK = pK + VK.length + (XK ? 1 : 0), document.execCommand("insertText", !1, VK), wK.setSelectionRange(rK, aK)
              }(KK), (0, eQ.y)(KK.code) && iK())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: pK
          })]
        })
      }));

    function zQ(KK) {
      return 1.3 * KK
    }

    function SQ(KK, wK, iK) {
      return iK ? (0, dQ.q)(KK, wK, iK.width, iK.height) : (0, dQ.g)(KK, wK)
    }
    const mQ = (0, AK.memo)((function(KK) {
        var wK, iK, pK;
        let {
          show: aK,
          onOpen: XK,
          onClose: VK
        } = KK;
        const [rK, QK] = (0, AK.useState)(null), WK = (0, AK.useRef)(null), vK = KK => {
          WK.current = KK, QK(KK)
        }, sK = (0, AK.useCallback)((() => {
          const KK = WK.current;
          WK.current = null, KK && function(KK) {
            let {
              pos: wK,
              noticeboardSpan: iK,
              text: pK,
              textSize: aK,
              openedWith: AK
            } = KK;
            iK && pK === AK.text && aK === AK.textSize || jK.gameBridge.send("writeOnBoard", {
              pos: wK,
              text: pK,
              er: (0, dQ.w)(AK.text),
              textSize: aK
            })
          }(KK)
        }), []);
        (0, AK.useLayoutEffect)((() => aK ? sK : void 0), [aK, sK]), (0, TK.c)("boardEditRequested", (KK => {
          var wK, iK;
          if (!Vi.featureFlags.canSeePlayerWrittenText) return;
          if (aK) return void VK();
          if (null === KK) return;
          const {
            pos: pK,
            noticeboardSpan: AK,
            text: rK
          } = KK, QK = null !== (wK = null !== (iK = KK.textSize) && void 0 !== iK ? iK : qK.f.getItem("lastBoardTextSize")) && void 0 !== wK ? wK : 0;
          vK({
            pos: pK,
            noticeboardSpan: AK,
            text: rK,
            typed: rK,
            textSize: QK,
            openedWith: {
              text: rK,
              textSize: QK
            }
          }), qK.f.setItem("lastBoardTextSize", QK), XK()
        }));
        const tK = (0, AK.useRef)(null);
        xQ(tK, aK), (0, Wi.s)(tK, {
          kind: "sign",
          submit: VK
        });
        const RK = (0, AK.useRef)(null);
        (0, AK.useLayoutEffect)((() => {
          if (aK) return (0, Yi.b)((KK => {
            var wK;
            let {
              top: iK
            } = KK;
            null === (wK = RK.current) || void 0 === wK || wK.style.setProperty("--visible-top", `${iK}px`)
          }))
        }), [aK]), (0, Ji.c)("WriteOnBoardOpen", aK);
        const cK = null !== (wK = null === rK || void 0 === rK ? void 0 : rK.textSize) && void 0 !== wK ? wK : 0,
          PK = function(KK, wK) {
            const iK = dQ.c[KK];
            if (!wK) return iK.uiFontSize;
            const {
              numLines: pK,
              charsPerLine: aK
            } = (0, dQ.B)(wK.width, wK.height, KK);
            return iK.uiFontSize * Math.min(iK.charsPerLine / aK, iK.numLines / pK)
          }(cK, null !== (iK = null === rK || void 0 === rK ? void 0 : rK.noticeboardSpan) && void 0 !== iK ? iK : null),
          uK = zQ(PK);
        return (0, UK.jsxs)(Na.b, {
          className: "WriteOnBoardBg WriteOnBoardWithTextSize",
          close: VK,
          escDoesExit: !0,
          show: aK,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, UK.jsx)(yQ, {
            isInputActive: () => aK,
            onClose: VK,
            onChange: KK => {
              const wK = SQ(KK.target.value, cK, rK.noticeboardSpan);
              wK !== rK.text && vK({
                ...rK,
                text: wK,
                typed: wK
              })
            },
            textAreaRef: tK,
            fontSize: PK,
            lineHeight: uK,
            currText: null !== (pK = null === rK || void 0 === rK ? void 0 : rK.text) && void 0 !== pK ? pK : ""
          }), (0, UK.jsxs)("div", {
            className: "WriteOnBoardTextSize",
            ref: RK,
            onMouseDown: KK => {
              KK.preventDefault()
            },
            children: [(0, UK.jsx)("div", {
              className: "WriteOnBoardTextSizeHeader SmallTextBold",
              children: "Text Size"
            }), (0, UK.jsx)("div", {
              className: "WriteOnBoardTextSizeButtons",
              children: ["Small", "Medium", "Large"].map(((KK, wK) => (0, UK.jsx)(Ja.f, {
                className: "WriteOnBoardTextSizeButton",
                onClick: () => {
                  var KK;
                  KK = wK, vK({
                    ...rK,
                    textSize: KK,
                    text: SQ(rK.typed, KK, rK.noticeboardSpan)
                  }), qK.f.setItem("lastBoardTextSize", KK)
                },
                disabled: cK === wK,
                children: KK
              }, KK)))
            })]
          })]
        })
      })),
      TQ = (0, AK.memo)((function(KK) {
        let {
          show: wK,
          onOpen: iK,
          onClose: pK
        } = KK;
        const [aK, XK] = (0, AK.useState)(""), VK = () => {
          pK(), jK.gameBridge.send("writeNameTag", aK)
        };
        (0, QK.f)("EditNameTag", (KK => {
          Vi.featureFlags.canSeePlayerWrittenText && null !== KK && (XK(KK), iK())
        }));
        const rK = (0, AK.useRef)(null);
        xQ(rK, wK), (0, Wi.s)(rK, {
          kind: "nameTag",
          submit: VK
        });
        const WK = dQ.I.nameTag.uiFontSize,
          vK = zQ(WK);
        return (0, UK.jsxs)(Na.b, {
          className: "WriteOnBoardBg",
          close: VK,
          escDoesExit: !0,
          show: wK,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, UK.jsx)("div", {
            className: "NameTagTrim",
            children: (0, UK.jsx)(yQ, {
              isInputActive: () => wK,
              onClose: VK,
              onChange: KK => {
                const wK = KK.target.value.replaceAll("\n", "");
                XK((0, dQ.s)(wK, "nameTag"))
              },
              textAreaRef: rK,
              fontSize: WK,
              lineHeight: vK,
              currText: aK
            })
          }), (0, UK.jsx)(Ja.f, {
            onClick: VK,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var GQ = iK(722),
      EQ = iK(23039);

    function kQ(KK, wK, iK, pK, aK) {
      const AK = (0, GQ.Z)(KK);
      return AK[wK] = iK, {
        pages: AK,
        title: pK,
        published: aK
      }
    }
    class lQ {
      constructor(KK) {
        this.read = KK, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(KK) {
        this.clearTimer(), this.sentKey = JSON.stringify(KK), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(KK) {
        const wK = this.sentAt + 600 - Date.now();
        wK <= 0 ? this.sendIfChanged(KK) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), wK))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(KK) {
        this.clearTimer();
        const wK = JSON.stringify(KK);
        this.opening || wK === this.sentKey || (this.sentKey = wK, this.sentSinceOpen = !0, this.sentAt = Date.now(), jK.gameBridge.send("writeBook", KK))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const nQ = (0, AK.memo)((function(KK) {
      let {
        show: wK,
        onOpen: iK,
        onClose: pK
      } = KK;
      const [aK, XK] = (0, AK.useState)(""), [VK, rK] = (0, AK.useState)(0), [WK, vK] = (0, AK.useState)(!1), [sK, jK] = (0, AK.useState)((0, GQ.Z)([])), [tK, RK] = (0, AK.useState)("Title"), [cK, PK] = (0, AK.useState)(!0), uK = () => kQ(sK, VK, aK, tK, !cK), YK = (0, AK.useRef)(uK), [qK] = (0, AK.useState)((() => new lQ((() => YK.current()))));
      (0, AK.useLayoutEffect)((() => {
        YK.current = uK, qK.rendered()
      })), (0, AK.useEffect)((() => {
        if (!wK) return;
        const KK = () => {
            "hidden" === document.visibilityState && qK.saveNow()
          },
          iK = () => {
            qK.saveNow()
          };
        return document.addEventListener("visibilitychange", KK), window.addEventListener("pagehide", iK), () => {
          document.removeEventListener("visibilitychange", KK), window.removeEventListener("pagehide", iK), qK.saveNow()
        }
      }), [wK, qK]);
      (0, QK.f)("gameConnectionResumed", (() => {
        qK.resumed()
      })), (0, QK.f)("EditBook", (KK => {
        let {
          pages: wK,
          title: pK,
          isPublished: aK
        } = KK;
        var AK, VK;
        Vi.featureFlags.canSeePlayerWrittenText && (null !== wK ? (qK.opened(kQ(wK, 0, null !== (AK = wK[0]) && void 0 !== AK ? AK : "", pK, aK)), jK(wK), XK(null !== (VK = wK[0]) && void 0 !== VK ? VK : ""), RK(pK), rK(0), vK(!1), PK(!aK), iK()) : jK((0, GQ.Z)([])))
      }));
      const gK = (0, AK.useRef)(null),
        IK = (0, AK.useRef)(null);
      xQ(gK, wK), (0, Wi.s)(gK, {
        kind: "book"
      }), (0, Wi.s)(IK, {
        kind: "BX"
      });
      const LK = dQ.I.book.uiFontSize,
        HK = zQ(LK),
        hK = KK => {
          WK && (sK[VK] = aK, vK(!1)), XK(sK[KK]), rK(KK)
        };
      return (0, UK.jsxs)(Na.b, {
        className: "WriteOnBoardBg",
        close: () => {
          qK.saveNow(), pK()
        },
        escDoesExit: !0,
        show: wK,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, UK.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, UK.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: tK,
            ref: IK,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${HK}rem`
            },
            onKeyDown: KK => {
              cK && KK.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: KK => {
              let wK = KK.target.value;
              wK = (0, dQ.s)(wK, "BX"), RK(wK)
            },
            readOnly: !cK
          }), (0, UK.jsx)("img", {
            src: FQ("book_page", fQ.i.ITEM, EQ),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, UK.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, UK.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: aK,
              ref: gK,
              style: {
                fontSize: `${LK}rem`,
                lineHeight: `${HK}rem`
              },
              onKeyDown: KK => {
                cK && KK.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: KK => {
                const wK = KK.target.value;
                XK((0, dQ.s)(wK, "book")), vK(!0)
              },
              readOnly: !cK
            })
          })]
        }), (0, UK.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, UK.jsx)(Ja.f, {
            disabled: 0 === VK,
            onClick: () => {
              hK(VK - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, UK.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, UK.jsx)(Ja.f, {
            disabled: 9 === VK,
            onClick: () => {
              hK(VK + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, UK.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, UK.jsx)(Ja.f, {
            onClick: () => {
              PK(!cK), qK.save({
                ...uK(),
                published: cK
              })
            },
            className: "BookNavButton",
            children: cK ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var BQ = iK(5038),
      KW = iK(13682);

    function wW(KK) {
      let {
        show: wK,
        buttons: iK
      } = KK;
      const {
        t: pK
      } = (0, gK.C)(), aK = (0, AK.useRef)(null);
      return (0, AK.useEffect)((() => {
        var KK, iK;
        const pK = wK ? (0, BQ.s)() : null;
        if (!pK || !(0, kK.p)()) return;
        const AK = (0, BQ.f)().findIndex((KK => KK.id === pK));
        (0, KW.k)(null !== (KK = null === (iK = aK.current) || void 0 === iK ? void 0 : iK.children[AK]) && void 0 !== KK ? KK : null)
      }), [wK]), 0 === iK.length ? null : (0, UK.jsx)("div", {
        ref: aK,
        className: "ClientGameInventoryButtons",
        onPointerDown: KK => {
          KK.stopPropagation()
        },
        onPointerUp: KK => {
          KK.stopPropagation()
        },
        children: iK.map((KK => {
          const wK = pK(KK.labelKey);
          return (0, UK.jsxs)(Ja.k, {
            className: KK.className,
            disabled: KK.disabled,
            onClick: () => {
              (0, BQ.j)(KK)
            },
            ariaLabel: KK.iconOnly ? wK : void 0,
            title: KK.iconOnly ? wK : void 0,
            children: [KK.icon && (0, UK.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === KK.icon.kind && (0, UK.jsx)(MK.e, {
                itemName: KK.icon.name,
                amount: 0
              }), "image" === KK.icon.kind && (0, UK.jsx)("img", {
                src: KK.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === KK.icon.kind && (0, UK.jsx)(dK.b, {
                name: KK.icon.name
              })]
            }), !KK.iconOnly && wK]
          }, KK.id)
        }))
      })
    }
    var iW = iK(40007),
      pW = iK(39513),
      aW = iK(1798);
    let AW = null;
    window.setShowInventoryAdsOverride = KK => {
      AW = KK
    };
    const XW = 24e4;
    var VW = iK(2467),
      rW = iK(2836),
      QW = iK(6688),
      WW = iK(4785);
    let UW = !1;

    function vW(KK) {
      var wK;
      let {
        draggedInfo: {
          name: iK,
          attributes: pK,
          amount: aK
        },
        toAddRef: AK
      } = KK;
      return (0, UK.jsx)("div", {
        className: "DraggedInvenItem",
        ref: AK,
        children: (0, UK.jsx)(MK.e, {
          itemName: iK,
          amount: aK,
          enchantmentTier: null === pK || void 0 === pK || null === (wK = pK.customAttributes) || void 0 === wK ? void 0 : wK.enchantmentTier,
          bar: (0, mK.k)(pK)
        })
      })
    }

    function sW(KK) {
      let {
        className: wK = "",
        displayInfo: iK,
        domRef: pK
      } = KK;
      return (0, UK.jsxs)(Ca.d, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${wK}`,
        ref: pK,
        children: [(0, UK.jsx)(WK.b, {
          text: (0, zK.ib)(iK.name, {
            fontStyle: iK.fontStyle
          })
        }), (0, UK.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, UK.jsx)(WK.b, {
            text: iK.desc
          })
        })]
      })
    }

    function jW(KK) {
      let {
        info: wK,
        draggedInfo: iK
      } = KK;
      const pK = (0, AK.useRef)(null);
      return (0, AK.useLayoutEffect)((() => {
        const KK = pK.current,
          {
            left: iK,
            top: aK
          } = function(KK, wK, iK, pK) {
            const aK = pK.left * iK.width / 100 + 4,
              AK = iK.width - pK.right * iK.width / 100 - 4 - wK.width,
              XK = pK.top * iK.height / 100 + 4,
              VK = iK.height - 4 - wK.height;
            return {
              left: Math.max(aK, Math.min(KK.x - wK.width / 2, AK)),
              top: Math.max(XK, Math.min(KK.y - 48 - wK.height, VK))
            }
          }({
            x: wK.initTouchX,
            y: wK.initTouchY
          }, {
            width: KK.offsetWidth,
            height: KK.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, uK.e.get("notchSize"));
        KK.style.left = `${iK}px`, KK.style.top = `${aK}px`
      }), [wK]), (0, UK.jsxs)(Ca.d, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: pK,
        children: [(0, UK.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: iK.amount / wK.maxAmount * 100 + "%"
          }
        }), (0, UK.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [iK.amount, "/", wK.maxAmount]
        })]
      })
    }
    var tW = iK(866);
    const RW = (0, AK.memo)((function(KK) {
      let {
        show: wK,
        onOpen: iK,
        onClose: pK
      } = KK;
      const aK = (0, AK.useRef)({
          pos: null
        }),
        [XK, VK] = (0, AK.useState)([0, 0, 0, 0]),
        {
          userContext: rK
        } = (0, Ea.c)();
      (0, TK.c)("ironChestOpenRequested", (KK => {
        let {
          pos: wK,
          ownerDbId: pK,
          cachedPasskey: AK
        } = KK;
        if (aK.current.pos = wK, pK !== rK.whamm) return null !== AK ? (VK(AK), void QK(AK)) : void iK();
        QK(XK)
      })), (0, TK.c)("localEffectUpdated", (KK => {
        "Thief" === KK && pK()
      }));
      const QK = KK => {
        const {
          pos: wK
        } = aK.current;
        jK.gameBridge.send("openIronChest", {
          pos: wK,
          Vr: KK
        })
      };
      return (0, UK.jsx)(Na.b, {
        className: "IronChestPasskeyInputScreenOuter",
        close: pK,
        escDoesExit: !0,
        show: wK,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, UK.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, UK.jsx)(cW, {
            Vr: XK,
            onPasskeyUpdated: VK,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              QK(XK)
            }
          })
        })
      })
    }));

    function cW(KK) {
      let {
        className: wK = "",
        Vr: iK,
        onPasskeyUpdated: pK,
        confirmText: aK,
        onConfirm: AK
      } = KK;
      const {
        t: XK
      } = (0, gK.C)();
      return (0, UK.jsxs)("div", {
        className: `${wK} IronChestPasskeyInput`,
        children: [(0, UK.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: XK("ironChest:passkeyInputTitle")
        }), (0, UK.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(tW.k.ironChestPasskeyLength).fill(0).map(((KK, wK) => (0, UK.jsx)(PW, {
            digit: iK[wK],
            onPasskeyDigitUpdated: KK => {
              const aK = [...iK];
              aK[wK] = KK, pK(aK)
            }
          }, wK)))
        }), (0, UK.jsx)(Ja.k, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: AK,
          children: XK(aK)
        })]
      })
    }

    function PW(KK) {
      let {
        digit: wK,
        onPasskeyDigitUpdated: iK
      } = KK;
      return (0, UK.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, UK.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, UK.jsx)(Ja.k, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              iK(zK.b.mod(wK + 1, 10))
            },
            children: (0, UK.jsx)(dK.b, {
              name: "angle-up"
            })
          }), (0, UK.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: wK
          }), (0, UK.jsx)(Ja.k, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              iK(zK.b.mod(wK - 1, 10))
            },
            children: (0, UK.jsx)(dK.b, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function uW(KK, wK) {
      return function(KK) {
        return "number" === typeof KK && Number.isFinite(KK) && KK > 0
      }(wK) ? Math.floor((null !== KK && void 0 !== KK ? KK : 0) / wK) : null
    }

    function YW(KK, wK, iK) {
      const pK = uW(KK, wK);
      return null === pK ? 0 : pK === iK ? 100 : (null !== KK && void 0 !== KK ? KK : 0) % wK / wK * 100
    }
    var qW = iK(39802),
      gW = iK(42909);

    function IW(KK) {
      let {
        specialItemInfo: wK,
        setHovered: iK,
        pointerDown: pK,
        pointerUp: aK,
        enchantingTablePosition: XK,
        enchantingTableBlockName: VK
      } = KK;
      const {
        t: rK
      } = (0, gK.C)(), [QK, WK] = (0, AK.useState)(null), [vK, sK] = (0, AK.useState)(null), tK = (0, YK.h)("auraPerLevel"), RK = uW((0, TK.k)("aura"), tK);
      (0, AK.useEffect)((() => {
        if (!wK) return void WK(null);
        let KK = !0;
        return jK.gameBridge.query("enchantingOffer", {
          slot: wK.idx,
          name: wK.name,
          blockName: VK
        }).then((iK => {
          var pK, aK;
          let {
            perks: AK,
            options: XK
          } = iK;
          if (!KK) return;
          const VK = {
            isEnchantable: AK.length > 0,
            possibleEnchantments: AK,
            options: XK.map((KK => {
              let {
                level: wK,
                odds: iK
              } = KK;
              return {
                level: wK,
                possibilities: Object.fromEntries(iK.map(((KK, wK) => [`Tier ${wK+1}`, KK])))
              }
            })),
            isAlreadyEnchanted: AK.length > 0 && void 0 !== (null === (pK = wK.attributes) || void 0 === pK || null === (aK = pK.customAttributes) || void 0 === aK ? void 0 : aK.enchantmentTier)
          };
          WK(VK), (KK => {
            const wK = KK.options.map((KK => Object.entries(KK.possibilities).map((KK => {
              let [wK, iK] = KK;
              return {
                str: `${wK}: ${iK>0?iK<.01?iK.toPrecision(1):iK.toFixed(2):0}%\n`,
                style: {
                  color: zK.bb[wK]
                }
              }
            }))));
            sK(wK)
          })(VK)
        })), () => {
          KK = !1
        }
      }), [wK, XK, VK]);
      const cK = [];
      for (let AK = 0; AK < gW.f; AK++) {
        const KK = null === QK || void 0 === QK ? void 0 : QK.options[AK],
          pK = !KK || null === RK || KK.level > RK;
        cK.push((0, UK.jsx)(Ja.f, {
          className: "EnchantmentButton",
          onPointerEnter: KK ? KK => null === iK || void 0 === iK ? void 0 : iK()(!0, {
            name: "",
            desc: vK[AK]
          }, KK) : void 0,
          onPointerLeave: KK ? () => null === iK || void 0 === iK ? void 0 : iK()(!1) : void 0,
          onClick: pK ? void 0 : () => {
            jK.gameBridge.send("enchantItem", {
              slot: wK.idx,
              level: KK.level,
              tablePos: XK
            }), WK(null)
          },
          disabled: pK,
          children: KK ? (0, UK.jsxs)(UK.Fragment, {
            children: [(0, UK.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [rK("enchantments:cost"), ": ", rK("enchantments:levels", {
                level: KK.level
              })]
            }), (0, UK.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, UK.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, UK.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: rK("enchantments:tier")
                }), Object.entries(KK.possibilities).map((KK => {
                  let [wK, iK] = KK;
                  return 0 === iK ? null : (0, UK.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: zK.bb[wK]
                    },
                    children: wK
                  }, wK)
                }))]
              }), (0, UK.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, UK.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: rK("enchantments:odds")
                }), Object.entries(KK.possibilities).map((KK => {
                  let [wK, iK] = KK;
                  return 0 === iK ? null : (0, UK.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: zK.bb[wK]
                    },
                    children: [iK > 0 && iK < .1 ? "<0.1" : iK.toFixed(0 < iK && iK < .95 ? 1 : 0), "%"]
                  }, wK)
                }))]
              })]
            })]
          }) : !1 === (null === QK || void 0 === QK ? void 0 : QK.isEnchantable) ? (0, UK.jsx)("h1", {
            className: "EnchantmentLevels",
            children: rK("enchantments:notEnchantable")
          }) : (0, UK.jsx)("h1", {
            className: "EnchantmentLevels",
            children: rK("enchantments:enterItem")
          })
        }, AK))
      }
      return (0, UK.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, UK.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: VK
        }), (0, UK.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, UK.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, UK.jsx)(Kw, {
              idx: GK,
              setHovered: KK => {
                null === iK || void 0 === iK || iK(GK)(KK)
              },
              pointerDown: pK,
              pointerUp: aK,
              draggedInfo: null,
              specialItemInfo: wK,
              variation: "Enchanting Table"
            }), QK && QK.possibleEnchantments.length > 0 && (0, UK.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, UK.jsx)("h2", {
                children: "Possible Perks:"
              }), QK.possibleEnchantments.map((KK => (0, UK.jsxs)(AK.Fragment, {
                children: [(0, UK.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, UK.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, UK.jsx)(MK.e, {
                      itemName: `${KK} Enchantment`,
                      amount: 1
                    })
                  }), (0, UK.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: KK
                  })]
                }), (0, UK.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: rK((0, qW.f)(KK).translationKey)
                })]
              }, KK)))]
            })]
          }), (0, UK.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [QK && QK.isAlreadyEnchanted && (0, UK.jsx)(Ca.d, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: rK("enchantments:alreadyEnchanted")
            }), cK]
          })]
        })]
      })
    }
    var LW = iK(42912);

    function HW(KK) {
      var wK;
      let {
        specialItemInfo: iK,
        setSpecialItemInfo: pK,
        setHovered: aK,
        pointerDown: XK,
        pointerUp: VK
      } = KK;
      const {
        t: rK
      } = (0, gK.C)(), QK = (0, TK.h)("inventory", (KK => KK.freeSlots)), [WK, vK] = (0, AK.useState)(null);
      (0, AK.useEffect)((() => {
        if (iK) {
          const KK = (0, LW.b)(iK.name, iK.amount);
          vK({
            salvageable: !!KK,
            produces: KK
          })
        } else vK(null)
      }), [iK, null === iK || void 0 === iK ? void 0 : iK.name, null === iK || void 0 === iK ? void 0 : iK.amount]);
      const sK = !!iK && !(null === WK || void 0 === WK || !WK.salvageable) && !(null !== (wK = WK.produces) && void 0 !== wK && wK.some((KK => {
        let {
          amt: wK
        } = KK;
        return wK < 1
      })));
      return (0, UK.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, UK.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: rK("item:salvagingTable")
        }), (0, UK.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, UK.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, UK.jsx)(Kw, {
              idx: GK,
              setHovered: KK => {
                null === aK || void 0 === aK || aK(GK)(KK)
              },
              pointerDown: XK,
              pointerUp: VK,
              draggedInfo: null,
              specialItemInfo: iK,
              variation: "Salvaging Table"
            })
          }), (0, UK.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, UK.jsx)(Ja.f, {
              className: "SalvageButton",
              onClick: sK ? () => {
                const {
                  idx: KK,
                  name: wK,
                  amount: aK
                } = iK;
                jK.gameBridge.send("salvageItem", {
                  slot: KK,
                  name: wK,
                  amount: aK
                }) && (vK(null), pK(null))
              } : void 0,
              disabled: !sK,
              children: WK ? WK.salvageable ? WK.produces.some((KK => {
                let {
                  amt: wK
                } = KK;
                return wK < 1
              })) ? (0, UK.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, UK.jsx)("div", {
                  className: "SalvageText Error",
                  children: rK("salvagingTable:notEnoughResources")
                })
              }) : QK < WK.produces.length ? (0, UK.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, UK.jsx)("div", {
                  className: "SalvageText Error",
                  children: rK("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, UK.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, UK.jsx)("div", {
                  className: "SalvageText",
                  children: rK("salvagingTable:salvage")
                }), (0, UK.jsx)("div", {
                  className: "SalvageIcons",
                  children: WK.produces.map(((KK, wK) => {
                    let {
                      item: iK,
                      amt: pK
                    } = KK;
                    return (0, UK.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, UK.jsx)(MK.e, {
                        itemName: iK,
                        amount: Math.floor(pK)
                      })
                    }, wK)
                  }))
                })]
              }) : (0, UK.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, UK.jsx)("div", {
                  className: "SalvageText Error",
                  children: rK("salvagingTable:unsalvageable")
                })
              }) : (0, UK.jsx)(UK.Fragment, {})
            })
          })]
        })]
      })
    }
    var hW = iK(137),
      NW = iK(10591),
      bW = iK(3969),
      CW = iK(2337),
      DW = iK(13691),
      JW = iK(2309);

    function MW(KK, wK) {
      const iK = KK.map((KK => {
          let {
            items: wK
          } = KK;
          return function(KK) {
            return JSON.stringify([...new Set(KK)].sort())
          }(wK)
        })),
        pK = new Map;
      for (const XK of iK) {
        var aK;
        pK.set(XK, (null !== (aK = pK.get(XK)) && void 0 !== aK ? aK : 0) + 1)
      }
      const AK = new Map;
      return KK.map(((KK, aK) => {
        let {
          items: XK,
          amt: VK
        } = KK, rK = 0;
        const QK = [];
        for (const iK of new Set(XK)) {
          const KK = wK(iK);
          rK += KK, KK > 0 && QK.push(iK)
        }
        0 === QK.length && QK.push(XK[0]);
        const WK = iK[aK];
        let UK = rK;
        if (pK.get(WK) > 1) {
          var vK;
          const KK = null !== (vK = AK.get(WK)) && void 0 !== vK ? vK : rK;
          UK = Math.max(Math.min(VK, KK), 0), AK.set(WK, KK - UK)
        }
        return {
          shownItems: QK,
          need: VK,
          have: UK,
          missing: Math.max(VK - UK, 0)
        }
      }))
    }

    function OW(KK, wK, iK) {
      const pK = KK.trim().toLowerCase();
      if ("" === pK) return 0;
      let aK = null;
      for (const AK of wK) {
        const KK = AK.toLowerCase().indexOf(pK);
        if (0 === KK) return 0;
        KK > 0 && (aK = 1)
      }
      if (null !== aK) return aK;
      for (const AK of iK)
        if (AK.toLowerCase().includes(pK)) return 2;
      return null
    }

    function dW(KK) {
      return KK.map((KK => {
        var wK;
        return KK ? {
          name: KK.name,
          amount: null !== (wK = KK.amount) && void 0 !== wK ? wK : 1
        } : null
      }))
    }

    function fW(KK) {
      return KK < 1e3 ? `${KK}` : KK < 1e4 ? Math.floor(KK / 100) / 10 + "k" : `${Math.floor(KK/1e3)}k`
    }
    var eW = iK(42914),
      oW = iK(3815);
    const FW = Ja.f,
      ZW = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      xW = () => {
        const KK = (0, Gw.f)();
        return KK ? KK.getPadRepeatTiming(ZW) : ZW
      };

    function yW(KK, wK, iK) {
      var pK, aK;
      const AK = (0, EK.w)(wK, KK);
      let XK = null === (pK = wK[KK]) || void 0 === pK ? void 0 : pK.description;
      if (iK && (null === (aK = (0, eW.i)().get(KK)) || void 0 === aK || !aK.hideIngredients)) {
        XK ? (XK = (0, zK.ib)(XK), XK.push({
          str: "\n"
        })) : XK = [], XK.push({
          str: "\n"
        }), XK.push({
          str: "Can be crafted from:\n"
        });
        for (const KK of iK) "string" === typeof KK && (XK.push({
          icon: KK,
          style: {
            fontSize: "1.5em"
          }
        }), XK.push({
          str: " "
        }), XK.push(...(0, zK.ib)((0, EK.w)(wK, KK))), XK.push({
          str: "\n"
        }))
      }
      return {
        name: AK,
        desc: XK
      }
    }

    function zW(KK) {
      let {
        name: wK,
        Nr: iK
      } = KK;
      return `${wK}_${iK}`
    }

    function SW(KK) {
      var wK;
      let {
        onClick: iK,
        itemName: pK,
        recipeId: aK,
        isSelected: XK,
        haveIngredients: rK,
        craftable: QK,
        setHovered: vK,
        padActions: sK,
        marked: jK,
        lock: tK,
        itemInfo: RK
      } = KK;
      const cK = (0, AK.useRef)(null);
      return (0, DW.e)(cK, {
        press: KK => !rK || "secondary" === KK && !QK ? (sK.refuse(), !1) : "primary" === KK ? (sK.choose(), !0) : sK.craft(),
        release: sK.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, UK.jsxs)("div", {
        ref: cK,
        className: VK()("InvenItem", {
          CraftableItemNotEnoughIngredients: !rK && !tK,
          CraftableItemMarked: jK,
          CraftableItemLocked: void 0 !== tK,
          CraftableItemLockedFar: (null !== (wK = null === tK || void 0 === tK ? void 0 : tK.stepsAway) && void 0 !== wK ? wK : 1) > 1
        }),
        "data-recipe-key": aK,
        "data-click-sound": "on",
        "data-pad-inventory-default": XK ? "" : void 0,
        onClick: iK,
        style: {
          cursor: XK ? null : "pointer"
        },
        onPointerEnter: KK => {
          null === vK || void 0 === vK || vK(!0, yW(pK, RK)), !XK && (0, JW.q)(KK.nativeEvent) && (0, iw.f)() && iK()
        },
        onPointerLeave: () => {
          null === vK || void 0 === vK || vK(!1)
        },
        children: [(0, UK.jsx)(MK.e, {
          itemName: pK,
          amount: 1
        }), jK && (0, UK.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), tK && (0, UK.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, UK.jsx)(dK.b, {
            name: "lock"
          }), (0, UK.jsx)(WK.b, {
            text: tK.tag
          })]
        })]
      })
    }

    function mW(KK) {
      let {
        idx: wK,
        status: iK,
        shownItem: pK,
        dim: aK,
        onHoverStart: XK,
        onHoverEnd: rK,
        onPadBack: QK
      } = KK;
      const WK = (0, AK.useRef)(null);
      (0, DW.e)(WK, {
        press: () => !1,
        back: QK,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const vK = iK.need > 0 ? Math.min(iK.have / iK.need, 1) : 1;
      return (0, UK.jsxs)("div", {
        ref: WK,
        className: VK()("CupTile", {
          Short: iK.missing > 0
        }),
        style: {
          width: aK,
          height: aK
        },
        "data-craft-ingredient": wK,
        onPointerEnter: XK,
        onPointerLeave: rK,
        children: [(0, UK.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${vK})`
          }
        }), (0, UK.jsx)(MK.e, {
          itemName: pK,
          amount: 0
        }), (0, UK.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [fW(iK.have), "/", fW(iK.need)]
        })]
      })
    }

    function TW(KK) {
      var wK, iK, pK, aK, XK;
      let {
        show: rK,
        recipeItem: {
          name: QK,
          Nr: vK,
          requires: sK,
          produces: tK,
          haveIngredients: RK
        },
        detail: cK,
        onCraft: PK,
        setHovered: uK,
        craftButtonRef: YK,
        onPadBack: qK,
        showPadShortcut: IK,
        refusedCount: LK,
        lock: HK,
        itemInfo: hK
      } = KK;
      const {
        t: NK
      } = (0, gK.C)(), bK = null !== cK && !cK.roomForOne, CK = null !== (wK = null === cK || void 0 === cK ? void 0 : cK.craftAllTimes) && void 0 !== wK ? wK : 0, DK = MW(sK, (KK => {
        var wK;
        return null !== (wK = null === cK || void 0 === cK ? void 0 : cK.amounts[KK]) && void 0 !== wK ? wK : 0
      }));
      let JK = "4rem",
        OK = 4;
      3 === sK.length || 4 === sK.length ? JK = "3.75rem" : sK.length >= 5 && (JK = "3rem"), 4 === sK.length ? OK = 2 : sK.length <= 6 && (OK = 3);
      const dK = `calc(${OK} * ${JK} + ${OK-1} * 0.4rem + 1px)`,
        fK = (0, AK.useRef)(null),
        eK = (0, AK.useRef)(null);
      (0, AK.useLayoutEffect)((() => {
        fK.current.scrollTop = 0
      }), [QK, vK]);
      const oK = (0, AK.useRef)(LK);
      (0, AK.useEffect)((() => {
        if (LK === oK.current) return;
        oK.current = LK;
        const KK = (0, oW.b)() ? [{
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
        for (const pK of null !== (wK = null === (iK = fK.current) || void 0 === iK ? void 0 : iK.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== wK ? wK : []) {
          var wK, iK;
          pK.animate(KK, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [LK]);
      const FK = (KK, wK, iK) => {
          var pK;
          if ((0, eW.i)().has(QK)) return void(iK && clearInterval(ZK.current));
          const aK = null !== (pK = null === cK || void 0 === cK ? void 0 : cK.resultStackable) && void 0 !== pK && pK,
            AK = dW(jK.gameBridge.latest("inventory").player),
            {
              br: XK,
              cr: VK,
              amountAddedToSlot: rK
            } = jK.gameBridge.send("craftRecipe", {
              name: QK,
              Nr: vK,
              times: wK || KK && aK ? null : 1
            });
          if (XK > 0) {
            const wK = [],
              pK = new Set(sK.flatMap((KK => {
                let {
                  items: wK
                } = KK;
                return wK
              }))),
              XK = function(KK, wK, iK) {
                const pK = [];
                for (let aK = 0; aK < KK.length; aK++) {
                  const AK = KK[aK];
                  if (!AK || !iK.has(AK.name)) continue;
                  const XK = wK[aK],
                    VK = (null === XK || void 0 === XK ? void 0 : XK.name) === AK.name ? XK.amount : 0;
                  VK < AK.amount && pK.push({
                    idx: aK,
                    itemName: AK.name,
                    amount: AK.amount - VK
                  })
                }
                return pK
              }(AK, dW(jK.gameBridge.latest("inventory").player), pK).slice(0, 12),
              UK = iK ? 0 : Math.min(50, 400 / XK.length),
              vK = iK ? 220 : 320;
            for (const KK of XK) {
              var WK;
              const iK = sK.findIndex((wK => {
                  let {
                    items: iK
                  } = wK;
                  return iK.includes(KK.itemName)
                })),
                pK = null === (WK = fK.current) || void 0 === WK ? void 0 : WK.querySelector(`[data-craft-ingredient="${iK}"]`),
                aK = (0, EK.e)(KK.idx);
              pK && aK && wK.push({
                kind: "ingredient",
                itemName: KK.itemName,
                amount: KK.amount,
                cr: KK.idx,
                from: aK,
                to: (0, EK.e)(pK),
                delayMs: Math.round(wK.length * UK),
                durationMs: vK
              })
            }
            let tK;
            if (null !== VK && rK > 0 && eK.current) {
              const KK = wK.length > 0 ? wK[wK.length - 1].delayMs + .6 * vK : 0;
              tK = {
                itemName: QK,
                amount: rK,
                cr: VK,
                from: (0, EK.e)(eK.current),
                delayMs: Math.round(KK)
              }
            }
            PK(tK, KK && !aK ? VK : null, wK), pW.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        ZK = (0, AK.useRef)(null);
      (0, AK.useEffect)((() => () => {
        clearInterval(ZK.current)
      }), []);
      const xK = (KK, wK) => {
          FK(KK, !1, !1), clearInterval(ZK.current), wK && (ZK.current = setTimeout((() => {
            ZK.current = setInterval((() => {
              FK(KK, !1, !0)
            }), wK.intervalMs)
          }), wK.initialDelayMs))
        },
        yK = () => {
          clearInterval(ZK.current)
        },
        zK = !RK || bK || Boolean(HK),
        SK = (0, AK.useRef)(null),
        mK = null !== (iK = null === (pK = (0, vi.b)()) || void 0 === pK ? void 0 : pK.hideButtonHints) && void 0 !== iK && iK,
        TK = null !== (aK = null === (XK = (0, Gw.f)()) || void 0 === XK ? void 0 : XK.getBoundButton("inventorySecondary")) && void 0 !== aK ? aK : null,
        GK = () => !zK && (FK(!1, !0, !1), !0);
      (0, DW.e)(YK, {
        press: KK => "secondary" === KK ? GK() : !zK && (xK(!1, xW()), !0),
        release: yK,
        back: qK,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, DW.e)(SK, {
        press: GK,
        back: qK,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [kK, lK] = (0, AK.useState)(0), [nK, BK] = (0, AK.useState)(null);
      (0, AK.useEffect)((() => {
        if (!0 === rK) {
          lK(0);
          const KK = setInterval((() => {
            lK((KK => KK + 1))
          }), 1e3);
          return () => {
            clearInterval(KK)
          }
        }
        return () => {}
      }), [rK]);
      const Kw = null === cK || void 0 === cK ? void 0 : cK.ingredientsCraftedFrom,
        ww = (0, AK.useRef)(uK);
      (0, AK.useEffect)((() => {
        ww.current = uK
      }), [uK]);
      const iw = !(null === HK || void 0 === HK || !HK.hideIngredients);
      (0, AK.useEffect)((() => {
        var KK, wK;
        if (!nK) return;
        if (iw) return BK(null), void(null === (wK = ww.current) || void 0 === wK || wK.call(ww, !1));
        const iK = nK[kK % nK.length];
        null === (KK = ww.current) || void 0 === KK || KK.call(ww, !0, yW(iK, hK, null === Kw || void 0 === Kw ? void 0 : Kw[iK]))
      }), [nK, kK, hK, Kw, iw]);
      const pw = !!HK,
        aw = (0, AK.useRef)(!1);
      (0, AK.useEffect)((() => {
        var KK;
        pw && (clearInterval(ZK.current), iw && aw.current && (aw.current = !1, null === (KK = ww.current) || void 0 === KK || KK.call(ww, !1)))
      }), [pw, iw]);
      const Aw = (0, EK.w)(hK, QK);
      return (0, UK.jsxs)("div", {
        ref: fK,
        className: "CraftableInfo SmallTextBold",
        children: [(0, UK.jsx)("div", {
          className: "CraftableHeader",
          children: (0, UK.jsx)(WK.b, {
            text: Aw
          })
        }), !iw && (0, UK.jsx)("div", {
          className: VK()("CraftableIngredients", {
            Compact: sK.length >= 5
          }),
          style: {
            maxWidth: dK
          },
          children: DK.map(((KK, wK) => {
            const iK = KK.shownItems[kK % KK.shownItems.length];
            return (0, UK.jsx)(mW, {
              idx: wK,
              status: KK,
              shownItem: iK,
              dim: JK,
              onHoverStart: () => {
                BK(KK.shownItems)
              },
              onHoverEnd: () => {
                BK(null), null === uK || void 0 === uK || uK(!1)
              },
              onPadBack: qK
            }, wK)
          }))
        }), HK && (0, UK.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, UK.jsx)(WK.b, {
            text: HK.reason
          })
        }), !HK && (!RK || bK) && (0, UK.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!RK && "Missing ingredients", (0, UK.jsx)("br", {}), bK && "Inventory is full"]
        }), !iw && (0, UK.jsxs)(UK.Fragment, {
          children: [(0, UK.jsxs)(FW, {
            ref: YK,
            className: "DoCraftButton",
            clickSound: "off",
            onPointerDown: KK => {
              xK((0, EK.A)(KK), (0, JW.q)(KK.nativeEvent) ? xW() : ZW)
            },
            onPointerUp: yK,
            onPointerLeave: yK,
            disabled: zK,
            children: [IK && TK && !zK && !mK && (0, UK.jsx)(Ui.c, {
              className: "CraftShortcutGlyph",
              glyph: TK
            }), (0, UK.jsx)("div", {
              ref: eK,
              className: "DoCraftItem",
              onPointerEnter: () => {
                aw.current = !0, null === uK || void 0 === uK || uK(!0, yW(QK, hK))
              },
              onPointerLeave: () => {
                aw.current = !1, null === uK || void 0 === uK || uK(!1)
              },
              children: (0, UK.jsx)(MK.e, {
                itemName: QK,
                amount: tK
              })
            })]
          }), (0, UK.jsxs)(FW, {
            ref: SK,
            className: "DoCraftAllButton",
            clickSound: "off",
            onPointerDown: KK => {
              FK((0, EK.A)(KK), !0, !1)
            },
            disabled: zK,
            children: [(0, UK.jsx)("span", {
              className: "CraftAllLabel",
              children: NK("general:craftAll")
            }), CK > 0 && (0, UK.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", fW(CK)]
            })]
          })]
        })]
      })
    }

    function GW(KK) {
      let {
        selectedIdx: wK,
        hidden: iK
      } = KK;
      const pK = (0, kK.A)(),
        aK = (0, AK.useRef)(null);
      return (0, AK.useLayoutEffect)((() => {
        const KK = aK.current,
          pK = null === KK || void 0 === KK ? void 0 : KK.parentElement;
        if (!pK || !KK) return;
        const AK = pK.querySelector(".CraftableItems");
        iK && (KK.style.opacity = "0");
        const XK = new ResizeObserver((() => {
            var aK, XK;
            if (iK) return void(KK.style.opacity = "0");
            const VK = null === AK || void 0 === AK ? void 0 : AK.children[wK],
              rK = null === (aK = null !== (XK = null === VK || void 0 === VK ? void 0 : VK.querySelector(".InvenItem")) && void 0 !== XK ? XK : VK) || void 0 === aK ? void 0 : aK.getBoundingClientRect();
            if (!rK || 0 === rK.width) return void(KK.style.opacity = "0");
            const QK = pK.getBoundingClientRect();
            KK.style.opacity = "1", KK.style.width = `${rK.width}px`, KK.style.height = `${rK.height}px`, KK.style.transform = `translate(${rK.left-QK.left+pK.scrollLeft}px, ${rK.top-QK.top+pK.scrollTop}px)`
          })),
          VK = new MutationObserver((() => {
            XK.unobserve(pK), XK.observe(pK)
          }));
        return XK.observe(pK), AK && (VK.observe(AK, {
          childList: !0,
          subtree: !0
        }), XK.observe(AK)), () => {
          VK.disconnect(), XK.disconnect()
        }
      }), [wK, iK]), (0, UK.jsx)("div", {
        ref: aK,
        className: VK()("SelectionReticle", {
          Secondary: pK
        })
      })
    }

    function EW(KK, wK, iK) {
      return KK ? (0, hW.b)(NW.k, KK) ? kW(KK, wK, iK) : KK : iK("classicGame:handCrafting")
    }

    function kW(KK, wK, iK) {
      var pK;
      const aK = null === (pK = wK[KK]) || void 0 === pK ? void 0 : pK.displayName;
      if ("string" === typeof aK) return iK(aK);
      const AK = jK.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(aK) ? aK.map((KK => {
        if ("string" === typeof KK) return KK;
        if ("translationKey" in KK) return iK(KK.translationKey, (0, gK.p)(KK.params, AK));
        if ("str" in KK) {
          if ("string" === typeof KK.str) return KK.str;
          if ("translationKey" in KK.str) return iK(KK.str.translationKey, (0, gK.p)(KK.str.params, AK))
        }
        return ""
      })).join("") : aK && "translationKey" in aK ? iK(aK.translationKey, (0, gK.p)(aK.params, AK)) : KK
    }

    function lW(KK, wK) {
      return KK === wK || null !== KK && null !== wK && KK.name === wK.name && KK.Nr === wK.Nr
    }

    function nW(KK) {
      var wK, iK, pK;
      let {
        show: aK,
        onCraft: XK,
        dispatchSelectedCraftable: VK,
        selectedCraftable: rK,
        craftingStation: QK,
        setHovered: WK
      } = KK;
      const {
        t: vK
      } = (0, gK.C)(), [sK, tK] = (0, AK.useState)(""), [RK, cK] = (0, AK.useState)(0);
      (0, AK.useEffect)((() => {
        aK || (tK(""), cK((KK => KK + 1)))
      }), [aK]);
      const [PK, uK] = (0, AK.useState)(QK);
      PK !== QK && (uK(QK), "" !== sK && (tK(""), cK((KK => KK + 1))));
      const YK = (0, AK.useRef)(null),
        qK = (0, AK.useRef)(null),
        IK = (0, iw.i)(),
        LK = IK.showing && "recipe" === IK.kind,
        [HK, hK] = (0, AK.useState)(0),
        NK = null !== QK && void 0 !== QK ? QK : null,
        bK = (0, AK.useRef)(null),
        CK = KK => {
          return !((wK = bK.current) === (iK = KK) || null !== wK && null !== iK && wK.station === iK.station && lW(wK.recipe, iK.recipe)) && (bK.current = KK, jK.gameBridge.send("focusCrafting", KK), !0);
          var wK, iK
        };
      CK(aK ? {
        station: NK,
        recipe: (null === (wK = bK.current) || void 0 === wK ? void 0 : wK.station) === NK ? bK.current.recipe : null
      } : null);
      let DK = jK.gameBridge.latest("crafting");
      const JK = (0, TK.k)("itemInfo"),
        MK = "" !== sK.trim(),
        OK = (0, eW.D)(),
        dK = (0, eW.z)(),
        fK = (0, eW.E)(),
        eK = function(KK, wK) {
          const [iK, pK] = (0, AK.useState)(!1);
          (0, AK.useEffect)((() => {
            if (!KK) return void pK(!1);
            const wK = setTimeout((() => {
              pK(!0)
            }), 0);
            return () => {
              clearTimeout(wK)
            }
          }), [KK]);
          const aK = KK && iK,
            XK = (0, AK.useRef)({
              station: wK,
              at: new Map
            });
          return (XK.current.station !== wK || !aK && XK.current.at.size > 0) && (XK.current = {
            station: wK,
            at: new Map
          }), aK ? XK.current.at : null
        }(aK, QK);
      let oK = DK.recipes.filter((KK => {
        let {
          listed: wK
        } = KK;
        return wK
      }));
      if (MK) {
        const KK = [];
        for (const wK of DK.recipes) {
          var FK;
          const iK = null !== (FK = dK.get(wK.name)) && void 0 !== FK && FK.hideIngredients ? [] : wK.requires.flatMap((KK => {
              let {
                items: wK
              } = KK;
              return wK.flatMap((KK => [KK, kW(KK, JK, vK)]))
            })),
            pK = OW(sK, [wK.name, kW(wK.name, JK, vK)], iK);
          null !== pK && KK.push({
            item: wK,
            rank: pK
          })
        }
        KK.sort(((KK, wK) => KK.rank - wK.rank)), oK = KK.map((KK => {
          let {
            item: wK
          } = KK;
          return wK
        }))
      } else {
        if (eK && eK.size > 0) {
          const KK = DK.recipes.filter((KK => !KK.listed && eK.has(zW(KK))));
          oK = oK.concat(KK)
        }
        oK = (0, eW.m)(oK, OK, dK, fK), eK && (oK = (0, eW.k)(oK, eK, zW))
      }
      const ZK = KK => oK.find((wK => zW(wK) === KK)),
        xK = `${QK}|${sK}`,
        [yK, zK] = (0, AK.useState)(null),
        SK = (null === yK || void 0 === yK ? void 0 : yK.context) === xK ? yK.key : null,
        mK = rK ? zW(rK) : null,
        GK = null !== (iK = null !== (pK = ZK(mK)) && void 0 !== pK ? pK : ZK(SK)) && void 0 !== iK ? iK : oK[0],
        EK = GK ? zW(GK) : null,
        kK = GK ? {
          name: GK.name,
          Nr: GK.Nr
        } : null;
      aK && CK({
        station: NK,
        recipe: kK
      }) && (DK = jK.gameBridge.latest("crafting")), EK !== mK && EK !== SK && zK(EK ? {
        context: xK,
        key: EK
      } : null), (0, AK.useEffect)((() => () => {
        bK.current = null, jK.gameBridge.send("focusCrafting", null)
      }), []);
      const lK = lW(DK.detail, kK) ? DK.detail : null,
        nK = null !== lK && !lK.roomForOne,
        BK = oK.findIndex((KK => zW(KK) === zW(GK))),
        Kw = () => qK.current ? (0, DW.b)(qK.current) : null,
        ww = (0, AK.useRef)(null),
        pw = (0, AK.useRef)(0);
      pw.current++;
      const aw = pw.current;
      (0, AK.useEffect)((() => {
        const KK = ww.current;
        if (!KK || aw <= KK.afterRender) return;
        if (ww.current = null, KK.key !== EK) return;
        const wK = Kw();
        var iK;
        null !== wK && void 0 !== wK && wK.press("primary") && !KK.held && (null === (iK = wK.release) || void 0 === iK || iK.call(wK))
      }));
      const Aw = KK => {
          const wK = {
            name: KK.name,
            Nr: KK.Nr
          };
          return {
            choose: () => {
              (0, Hw.p)(), VK(wK), (0, KW.k)(qK.current)
            },
            craft: () => {
              var KK, iK;
              return VK(wK), zW(wK) !== zW(GK) ? (ww.current = {
                key: zW(wK),
                held: !0,
                afterRender: pw.current
              }, !0) : null !== (KK = null === (iK = Kw()) || void 0 === iK ? void 0 : iK.press("primary")) && void 0 !== KK && KK
            },
            stopCraft: () => {
              var KK, wK;
              ww.current ? ww.current.held = !1 : null === (KK = Kw()) || void 0 === KK || null === (wK = KK.release) || void 0 === wK || wK.call(KK)
            },
            refuse: () => {
              zW(wK) !== zW(GK) && VK(wK), hK((KK => KK + 1))
            }
          }
        },
        Xw = () => {
          var KK, wK, iK;
          (0, KW.k)(null !== (KK = null === (wK = YK.current) || void 0 === wK || null === (iK = wK.querySelector(".CraftableItems")) || void 0 === iK ? void 0 : iK.children[BK]) && void 0 !== KK ? KK : null)
        },
        Vw = oK.map(zW).join("|"),
        rw = (0, AK.useRef)(Vw);
      return (0, AK.useEffect)((() => {
        rw.current !== Vw && (rw.current = Vw, LK && BK >= 0 && (0, iw.f)() && Xw())
      })), (0, UK.jsxs)("div", {
        className: "Craftables",
        children: [(0, UK.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: EW(QK, JK, vK)
        }), (0, UK.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, UK.jsx)(CW.d, {
            className: "CraftingSearch",
            placeholderText: vK("general:searchRecipes"),
            defaultValue: sK,
            maxLength: 100,
            onValueChange: KK => {
              tK(KK)
            },
            blurOnEnter: !0
          }, RK), 0 === oK.length && MK && (0, UK.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: vK("general:noRecipesMatchSearch")
          }), oK.length > 0 && (0, UK.jsxs)(UK.Fragment, {
            children: [(0, UK.jsxs)("div", {
              ref: YK,
              className: "CraftablesLeftSide",
              children: [(0, UK.jsx)(bW.b, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(oK.map((KK => {
                  let {
                    name: wK,
                    Nr: iK,
                    haveIngredients: pK
                  } = KK;
                  return {
                    name: wK,
                    Nr: iK,
                    haveIngredients: pK
                  }
                })))],
                observing: aK,
                children: oK.map((KK => {
                  const {
                    name: wK,
                    Nr: iK,
                    haveIngredients: pK
                  } = KK, aK = zW(KK);
                  return (0, UK.jsx)(SW, {
                    recipeId: aK,
                    itemName: wK,
                    onClick: () => {
                      VK({
                        name: wK,
                        Nr: iK
                      })
                    },
                    isSelected: zW(GK) === aK,
                    haveIngredients: pK,
                    craftable: pK && !dK.has(wK) && !(zW(GK) === aK && nK),
                    setHovered: WK,
                    padActions: Aw(KK),
                    marked: OK.has(wK),
                    lock: dK.get(wK),
                    itemInfo: JK
                  }, aK)
                }))
              }), (0, UK.jsx)(GW, {
                selectedIdx: BK,
                hidden: LK && IK.steppingSlots
              })]
            }), (0, UK.jsx)(TW, {
              show: aK,
              recipeItem: GK,
              detail: lK,
              onCraft: XK,
              setHovered: WK,
              craftButtonRef: qK,
              onPadBack: Xw,
              showPadShortcut: LK,
              refusedCount: HK,
              lock: dK.get(GK.name),
              itemInfo: JK
            })]
          })]
        })]
      })
    }
    const BW = "ScrollbarTouchStrip";

    function KU(KK) {
      let {
        scrollerRef: wK,
        panel: iK,
        stopAt: pK
      } = KK;
      const aK = (0, AK.useRef)(null);
      (0, AK.useEffect)((() => {
        const KK = wK.current,
          AK = aK.current;
        if (!KK || !AK) return;
        const XK = () => {
          var wK, aK;
          const XK = KK.scrollHeight - KK.clientHeight > 1;
          AK.style.display = XK ? "" : "none";
          const VK = XK && AK.offsetParent ? function(KK, wK) {
            let iK = 0,
              pK = 0,
              aK = KK;
            for (; aK !== wK;) {
              iK += aK.offsetLeft, pK += aK.offsetTop;
              const KK = aK.offsetParent;
              if (!KK) return null;
              KK !== wK && (iK += KK.clientLeft, pK += KK.clientTop), aK = KK
            }
            return {
              x: iK,
              y: pK
            }
          }(KK, AK.offsetParent) : null;
          if (!VK) return void(AK.style.display = "none");
          const rK = VK.x + KK.clientLeft + KK.clientWidth,
            QK = VK.y + KK.clientTop;
          let WK = 44;
          const UK = KK.getBoundingClientRect(),
            vK = KK.offsetWidth / Math.max(1, UK.width),
            sK = UK.left + (KK.clientLeft + KK.clientWidth) / vK,
            jK = null === pK || void 0 === pK || null === (wK = pK()) || void 0 === wK ? void 0 : wK.getBoundingClientRect(),
            tK = !!jK && jK.top < UK.bottom && jK.bottom > UK.top && jK.left >= sK && jK ? jK.left : null === iK || void 0 === iK || null === (aK = iK()) || void 0 === aK ? void 0 : aK.getBoundingClientRect().right;
          void 0 !== tK && (WK = Math.max(0, Math.min(WK, (tK - sK) * vK))), AK.style.left = `${rK}px`, AK.style.top = `${QK}px`, AK.style.width = `${WK}px`, AK.style.height = `${KK.clientHeight}px`
        };
        XK(), window.addEventListener("resize", XK);
        const VK = new ResizeObserver(XK);
        VK.observe(KK);
        const rK = () => {
          for (const wK of KK.children) VK.observe(wK)
        };
        rK();
        const QK = new MutationObserver((() => {
          rK(), XK()
        }));
        QK.observe(KK, {
          childList: !0
        });
        for (const wK of [AK.parentElement, AK.offsetParent, null === iK || void 0 === iK ? void 0 : iK(), null === pK || void 0 === pK ? void 0 : pK()]) wK && VK.observe(wK);
        return () => {
          window.removeEventListener("resize", XK), VK.disconnect(), QK.disconnect()
        }
      }), [wK, iK, pK]);
      return (0, UK.jsx)("div", {
        ref: aK,
        className: BW,
        onPointerDown: KK => {
          const iK = wK.current,
            pK = aK.current;
          if (!iK || !pK) return;
          KK.preventDefault(), KK.stopPropagation();
          const AK = pK.getBoundingClientRect(),
            XK = pK.offsetHeight / Math.max(1, AK.height),
            VK = function(KK) {
              let {
                y: wK,
                clientHeight: iK,
                scrollHeight: pK,
                scrollTop: aK
              } = KK;
              const AK = iK,
                XK = Math.max(1, pK - iK),
                VK = Math.min(AK, AK * iK / Math.max(1, pK)),
                rK = (AK - VK) * Math.min(XK, Math.max(0, aK)) / XK,
                QK = Math.max(0, (44 - VK) / 2);
              return wK >= rK - QK && wK <= rK + VK + QK ? {
                kind: "drag",
                scrollPerPixel: XK / Math.max(1, AK - VK)
              } : {
                kind: "page",
                by: (wK < rK ? -1 : 1) * iK * .875
              }
            }({
              y: (KK.clientY - AK.top) * XK,
              clientHeight: iK.clientHeight,
              scrollHeight: iK.scrollHeight,
              scrollTop: iK.scrollTop
            });
          if ("page" === VK.kind) return void iK.scrollBy({
            top: VK.by,
            behavior: "smooth"
          });
          pK.setPointerCapture(KK.pointerId);
          const rK = KK.pointerId,
            QK = KK.clientY,
            WK = iK.scrollTop,
            UK = KK => {
              KK.pointerId === rK && (iK.scrollTop = WK + (KK.clientY - QK) * XK * VK.scrollPerPixel)
            },
            vK = KK => {
              KK.pointerId === rK && (pK.removeEventListener("pointermove", UK), pK.removeEventListener("pointerup", vK), pK.removeEventListener("pointercancel", vK))
            };
          pK.addEventListener("pointermove", UK), pK.addEventListener("pointerup", vK), pK.addEventListener("pointercancel", vK)
        },
        onWheel: KK => {
          const iK = wK.current;
          if (iK) {
            const wK = KK.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : KK.deltaMode === WheelEvent.DOM_DELTA_PAGE ? iK.clientHeight : 1;
            iK.scrollTop += KK.deltaY * wK
          }
        },
        onPointerUp: KK => KK.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var wU = iK(3060),
      iU = iK(13673);
    class pU {
      constructor(KK, wK, iK) {
        this.commit = KK, this.delayMs = wK, this.defers = iK, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const KK = this.pending;
          null !== KK && (this.pending = null, this.commit(KK))
        }
      }
      type(KK) {
        this.pending = KK, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(KK) {
        var wK;
        return null !== (wK = this.pending) && void 0 !== wK ? wK : KK
      }
      isHeld() {
        return this.held
      }
      setHeld(KK) {
        this.held = KK, KK || this.flush()
      }
    }

    function aU(KK, wK) {
      for (let iK = KK.indexOf(wK); - 1 !== iK; iK = KK.indexOf(wK, iK + 1))
        if (0 === iK || !/[\p{L}\p{N}]/u.test(KK[iK - 1])) return !0;
      return !1
    }
    const AU = () => document.querySelector(".Inventory .InvenBodyRight"),
      XU = () => document.querySelector(".Inventory .InvenLeftSide");

    function VU(KK) {
      return null === KK ? "creativeInventory:all" : `creativeInventory:${KK}`
    }

    function rU(KK) {
      let {
        category: wK
      } = KK;
      return null === wK ? (0, UK.jsx)(dK.b, {
        name: "layer-group"
      }) : (0, UK.jsx)(MK.e, {
        itemName: PX.creativeItemCategoryIcons[wK],
        amount: 0
      })
    }

    function QU(KK) {
      let {
        labelKey: wK,
        isSelected: iK,
        onSelect: pK,
        setHovered: aK,
        children: AK
      } = KK;
      return (0, UK.jsx)("div", {
        className: VK()("CreativeCategoryTab", {
          Selected: iK
        }),
        "data-click-sound": "on",
        onClick: pK,
        onPointerEnter: KK => {
          (0, EK.v)(KK) || aK(!0, {
            name: {
              translationKey: wK
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          aK(!1)
        },
        children: AK
      })
    }

    function WU(KK) {
      let {
        categories: wK,
        selectedCategory: iK,
        onSelect: pK
      } = KK;
      const {
        t: aK
      } = (0, gK.C)(), [XK, rK] = (0, AK.useState)(!1), QK = (0, AK.useRef)(null), WK = (0, AK.useCallback)((() => {
        rK(!1)
      }), []);
      return (0, wU.c)(QK, WK), (0, UK.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: QK,
        children: [(0, UK.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          "data-click-sound": "on",
          onClick: () => {
            rK(!XK)
          },
          children: [(0, UK.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, UK.jsx)(rU, {
              category: iK
            })
          }), (0, UK.jsx)("span", {
            children: aK(VU(iK))
          }), (0, UK.jsx)(dK.b, {
            name: XK ? "caret-up" : "caret-down"
          })]
        }), XK && (0, UK.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: wK.map((KK => (0, UK.jsxs)("div", {
            className: VK()("CreativeCategoryDropdownOption", {
              Selected: iK === KK
            }),
            "data-click-sound": "on",
            onClick: () => {
              pK(KK), rK(!1)
            },
            children: [(0, UK.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, UK.jsx)(rU, {
                category: KK
              })
            }), (0, UK.jsx)("span", {
              children: aK(VU(KK))
            })]
          }, null !== KK && void 0 !== KK ? KK : "all")))
        })]
      })
    }
    const UU = (0, AK.memo)((function(KK) {
      let {
        creativeScrollDiv: wK,
        playerInvenNumSlots: iK,
        getSetHoveringForIdx: pK,
        getPointerDownForIdx: aK,
        getPointerUpForIdx: XK,
        creativeSearchVal: rK,
        setCreativeSearchVal: WK,
        creativeCategory: vK,
        setCreativeCategory: sK,
        show: tK
      } = KK;
      const {
        t: RK
      } = (0, gK.C)(), cK = (0, TK.k)("creativeVisibility"), {
        userContext: PK
      } = (0, Ea.c)(), qK = (0, YK.h)("canUseDevCreativeItems"), IK = PK.playerHasRank("developer") || !!qK, LK = (0, AK.useMemo)((() => sU("", cK, IK)), [cK, IK]);
      (0, AK.useEffect)((() => {
        const KK = (0, PX.creativeItemIds)();
        jK.gameBridge.send("prewarmCreativeIcons", LK.filter((wK => !(0, PX.showOnlyInCreativeCategory)(KK[wK]))).slice(0, 63).map((wK => String(KK[wK]))))
      }), [LK]);
      const HK = (0, AK.useMemo)((() => {
          const KK = (0, PX.creativeItemIds)(),
            wK = new Set(LK.map((wK => (0, PX.creativeCategoryOf)(KK[wK]))));
          return PX.creativeItemCategories.filter((KK => wK.has(KK)))
        }), [LK]),
        hK = null !== vK && HK.includes(vK) ? vK : null,
        NK = (0, AK.useMemo)((() => "" === rK ? LK : sU(rK, cK, IK)), [LK, rK, cK, IK]),
        bK = (0, AK.useMemo)((() => {
          const KK = (0, PX.creativeItemIds)();
          if (null !== hK) {
            const wK = NK.filter((wK => (0, PX.creativeCategoryOf)(KK[wK]) === hK));
            return "" !== rK ? wK : (0, PX.orderCreativeTabIdxs)(wK)
          }
          return "" === rK ? NK.filter((wK => !(0, PX.showOnlyInCreativeCategory)(KK[wK]))) : NK
        }), [NK, hK, rK]),
        CK = pK();

      function DK(KK) {
        sK(KK), wK.current.scrollTop = 0
      }
      const JK = [null, ...HK],
        {
          isTouchScreen: MK
        } = (0, uK.t)(["isTouchScreen"]),
        OK = !MK,
        fK = (0, AK.useRef)(null),
        [eK, oK] = (0, AK.useState)(0);
      (0, AK.useEffect)((() => {
        const KK = fK.current;
        if (!KK) return;
        const wK = new ResizeObserver((KK => {
          oK(KK[0].contentRect.height)
        }));
        return wK.observe(KK), () => {
          wK.disconnect()
        }
      }), [OK]);
      const FK = (0, AK.useRef)(null),
        ZK = (0, AK.useCallback)((function KK() {
          "up" === FK.current ? wK.current.scrollTop -= 10 : "down" === FK.current && (wK.current.scrollTop += 10), FK.current && requestAnimationFrame(KK)
        }), [wK]),
        xK = (0, AK.useCallback)((function(KK) {
          FK.current || (FK.current = KK, ZK())
        }), [ZK]);

      function yK() {
        FK.current = null
      }
      const zK = (0, AK.useRef)({
        creativeSearchVal: rK,
        setCreativeSearchVal: WK
      });
      zK.current = {
        creativeSearchVal: rK,
        setCreativeSearchVal: WK
      };
      const [SK] = (0, AK.useState)((() => new pU((KK => {
        zK.current.setCreativeSearchVal(KK)
      }), 250, kK.p))), mK = KK => {
        var iK;
        null === (iK = wK.current) || void 0 === iK || iK.classList.toggle("CreativeItemSlotsStale", KK)
      };
      (0, QK.f)(iU.b, (KK => {
        SK.setHeld(KK), KK || mK(!1)
      })), (0, AK.useEffect)((() => SK.flush), [SK]);
      const GK = (0, UK.jsx)(CW.d, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: rK,
          maxLength: 1e4,
          onValueChange: (KK, wK) => {
            "" === SK.getTyped(zK.current.creativeSearchVal) && "" !== KK && sK(null), SK.type(KK), mK(SK.isHeld())
          },
          onEnter: SK.flush,
          blurOnEnter: !0
        }),
        EK = (0, UK.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [MK && (0, UK.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, UK.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                (0, Hw.p)(), xK("up")
              },
              onPointerLeave: yK,
              onPointerUp: yK,
              children: (0, UK.jsx)(dK.b, {
                name: "arrow-up"
              })
            }), (0, UK.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                (0, Hw.p)(), xK("down")
              },
              onPointerLeave: yK,
              onPointerUp: yK,
              children: (0, UK.jsx)(dK.b, {
                name: "arrow-up"
              })
            })]
          }), (0, UK.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: wK,
            children: [0 === bK.length && "" !== rK && (0, UK.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: RK("general:noResults")
            }), (0, UK.jsx)(bW.b, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [rK, hK],
              observerRoot: "CreativeItemSlots",
              observing: tK,
              children: bK.map((KK => {
                const wK = iK + KK;
                return (0, UK.jsx)(Kw, {
                  idx: wK,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: pK(wK),
                  pointerDown: aK(wK),
                  pointerUp: XK(wK)
                }, wK)
              }))
            })]
          }), MK && (0, UK.jsx)(KU, {
            scrollerRef: wK,
            panel: XU,
            stopAt: AU
          })]
        });
      return (0, UK.jsxs)("div", {
        className: VK()("CreativeItemSlotsWrapper", OK ? "WithRail" : "WithDropdown"),
        children: [OK && (0, UK.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: fK,
          style: {
            "--rail-height": eK > 0 ? `${eK}px` : void 0,
            "--tab-rows": Math.ceil(JK.length / 2)
          },
          children: JK.map((KK => (0, UK.jsx)(QU, {
            labelKey: VU(KK),
            isSelected: hK === KK,
            onSelect: () => {
              DK(KK)
            },
            setHovered: CK,
            children: (0, UK.jsx)(rU, {
              category: KK
            })
          }, null !== KK && void 0 !== KK ? KK : "all")))
        }), (0, UK.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, UK.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [GK, !OK && (0, UK.jsx)(WU, {
              categories: JK,
              selectedCategory: hK,
              onSelect: DK
            })]
          }), EK]
        })]
      })
    }));

    function vU(KK) {
      var wK;
      return null !== (wK = (0, cX.f)(KK)) && void 0 !== wK ? wK : ""
    }

    function sU(KK, wK, iK) {
      let {
        publicLobby: pK,
        shownInGame: aK
      } = wK;
      const AK = KK.toLowerCase(),
        XK = (0, PX.creativeItemIds)(),
        VK = KK => {
          var wK;
          const AK = XK[KK];
          return !(0, PX.itemIsDisabled)(AK, pK, null === (wK = aK[vU(AK)]) || void 0 === wK || wK, iK)
        };
      if ("" === AK) return XK.map(((KK, wK) => wK)).filter((KK => !(0, PX.showOnlyInCreativeSearch)(XK[KK]))).filter(VK);
      const rK = function(KK, wK) {
        const iK = [],
          pK = [],
          aK = [];
        for (const [AK, XK] of KK.entries()) XK === wK ? iK.push(AK) : aU(XK, wK) ? pK.push(AK) : XK.includes(wK) && aK.push(AK);
        return [...iK, ...pK, ...aK]
      }(XK.map((KK => vU(KK).toLowerCase())), AK);
      for (const [QK, WK] of(0, PX.creativeAltNames)())
        for (const KK of WK)
          if (KK.toLowerCase().includes(AK)) {
            const KK = XK.indexOf(QK);
            rK.includes(KK) || rK.push(KK)
          } return rK.filter(VK)
    }
    var jU = iK(39809);

    function tU(KK) {
      return KK > Uw.h
    }

    function RU(KK) {
      const wK = KK / 2,
        iK = [];
      for (let pK = 0; pK < wK / 6; pK++)
        for (let KK = 0; KK < 12; KK++) {
          const aK = KK < 6 ? 0 : wK;
          iK.push(aK + 6 * pK + KK % 6)
        }
      return iK
    }

    function cU(KK) {
      let {
        numSlots: wK,
        renderSlot: iK
      } = KK;
      const {
        t: pK
      } = (0, gK.C)(), aK = (0, AK.useRef)(null);
      var XK;
      return XK = aK, (0, AK.useLayoutEffect)((() => {
        var KK;
        const wK = null === (KK = XK.current) || void 0 === KK ? void 0 : KK.closest(".InvenBody");
        if (!wK) return;
        const iK = () => {
          wK.style.zoom = "";
          const KK = parseFloat(getComputedStyle(document.documentElement).fontSize),
            iK = window.innerWidth - 2 * KK,
            pK = wK.getBoundingClientRect().width;
          pK > iK && (wK.style.zoom = "" + iK / pK)
        };
        return iK(), window.addEventListener("resize", iK), () => {
          window.removeEventListener("resize", iK), wK.style.zoom = ""
        }
      }), [XK]), (0, UK.jsxs)("div", {
        ref: aK,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, UK.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: pK("doubleChest:title")
        }), (0, UK.jsx)("div", {
          className: "GridItemSlots",
          children: RU(wK).map((KK => iK(KK)))
        })]
      })
    }

    function PU(KK) {
      let {
        eA: wK,
        initialPasskey: iK
      } = KK;
      const {
        t: pK
      } = (0, gK.C)(), [aK, XK] = (0, AK.useState)(iK), [VK, rK] = (0, AK.useState)(iK);
      (0, AK.useEffect)((() => {
        XK(iK), rK(iK)
      }), [...wK]);
      return (0, UK.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, UK.jsx)("div", {
          className: "SmallTextBold",
          children: pK("ironChest:currentPasskey", {
            currentPasskey: aK.join("")
          })
        }), (0, UK.jsx)(cW, {
          className: "IronChestPasskeyEditor",
          Vr: VK,
          onPasskeyUpdated: rK,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            jK.gameBridge.send("changeIronChestPasskey", {
              pos: [...wK],
              Vr: [...VK]
            }), XK([...VK])
          }
        })]
      })
    }

    function uU(KK, wK) {
      return "Iron" === KK.type && KK.ironChest.ownerDbId === wK
    }

    function YU(KK) {
      let {
        variation: wK,
        canCraft: iK,
        show: pK,
        creativeMounted: aK,
        specialItemRef: AK,
        draggedInfo: XK,
        getSetHovering: rK,
        getPointerDownForIdx: QK,
        getPointerUpForIdx: WK,
        enchantingTablePosition: vK,
        enchantingTableBlockName: sK,
        selectedCraftable: jK,
        dispatchSelectedCraftable: tK,
        creativeScrollDiv: RK,
        creativeSearchVal: cK,
        setCreativeSearchVal: PK,
        creativeCategory: uK,
        setCreativeCategory: YK,
        onCraft: qK
      } = KK;
      const {
        userContext: IK
      } = (0, Ea.c)(), {
        t: LK
      } = (0, gK.C)(), HK = (0, TK.h)("inventory", (KK => KK.chest)), hK = (0, TK.h)("inventory", (KK => KK.player.length)), NK = (0, TK.h)("inventory", (KK => KK.creative));
      if (0 === hK) return null;
      let bK, CK;
      const DK = KK => {
          const wK = hK + KK;
          return (0, UK.jsx)(Kw, {
            idx: wK,
            draggedInfo: XK,
            specialItemInfo: AK.current,
            setHovered: rK(wK),
            pointerDown: QK(wK),
            pointerUp: WK(wK)
          }, wK)
        },
        JK = HK ? (0, jU.b)(HK.type) : null;
      if (JK) bK = VK()("InvenLeftSideChestCustom", JK.className), CK = (0, UK.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: JK.render({
          eA: HK.pos,
          renderSlot: DK
        })
      });
      else if (HK) {
        const KK = HK.pos,
          wK = "Iron" === HK.type || "Moonstone" === HK.type ? HK.type : "Standard";
        bK = `InvenLeftSideChest${wK}`;
        const iK = tU(HK.numSlots);
        CK = (0, UK.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [uU(HK, IK.whamm) && (0, UK.jsx)(PU, {
            eA: KK,
            initialPasskey: HK.ironChest.Vr
          }), iK && (0, UK.jsx)(cU, {
            numSlots: HK.numSlots,
            renderSlot: DK
          }), !iK && (0, UK.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, UK.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: LK("Moonstone" === wK ? "item:moonstoneChest" : "Iron" === wK ? "item:ironChest" : "item:chest")
            }), (0, UK.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(HK.numSlots).fill(0).map(((KK, wK) => DK(wK)))
            })]
          })]
        })
      } else if (!NK || wK && iK)
        if (iK && "Enchanting Table" === wK) bK = `InvenLeftSide${(null!==sK&&void 0!==sK?sK:"").replace(/ /gi,"")}`, CK = (0, UK.jsx)(IW, {
          specialItemInfo: AK.current,
          setHovered: rK,
          pointerDown: QK(GK),
          pointerUp: WK(GK),
          enchantingTablePosition: vK,
          enchantingTableBlockName: sK
        });
        else if (iK && "Salvaging Table" === wK) bK = "InvenLeftSideSalvagingTable", CK = (0, UK.jsx)(HW, {
        specialItemInfo: AK.current,
        setSpecialItemInfo: KK => {
          AK.current = KK
        },
        setHovered: rK,
        pointerDown: QK(GK),
        pointerUp: WK(GK)
      });
      else {
        if (!iK) return null;
        bK = `InvenLeftSide${(null!==wK&&void 0!==wK?wK:"HandCrafting").replace(/ /gi,"")}`, CK = (0, UK.jsx)(nW, {
          show: pK,
          onCraft: qK,
          craftingStation: wK,
          selectedCraftable: jK,
          dispatchSelectedCraftable: tK,
          setHovered: rK()
        })
      } else bK = "InvenLeftSideCreative", CK = aK ? (0, UK.jsx)(UU, {
        creativeScrollDiv: RK,
        playerInvenNumSlots: hK,
        getSetHoveringForIdx: rK,
        getPointerDownForIdx: QK,
        getPointerUpForIdx: WK,
        creativeSearchVal: cK,
        setCreativeSearchVal: PK,
        creativeCategory: uK,
        setCreativeCategory: YK,
        show: pK
      }) : null;
      const MK = !!HK || iK && !!wK;
      return (0, UK.jsx)(Ca.d, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${bK}`,
        "data-pad-inventory-start": MK ? "" : void 0,
        children: CK
      })
    }
    var qU = iK(420),
      gU = iK(24896),
      IU = iK(24903),
      LU = iK(24906);
    const HU = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: iK(24915)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: IU
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: LU
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: iK(24917)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: gU
      }
    };

    function hU(KK) {
      const {
        sprite: wK,
        image: iK
      } = HU[KK];
      return FQ(wK, fQ.i.ITEM, iK)
    }

    function NU(KK) {
      let {
        draggedInfo: wK,
        specialItemInfo: iK,
        craftFlyAnims: pK,
        getSetHovering: aK,
        getPointerDownForIdx: AK,
        getPointerUpForIdx: XK,
        variation: VK,
        canCraft: rK,
        isNewSlot: QK
      } = KK;
      const WK = (0, TK.h)("inventory", (KK => KK.player.length));
      return 0 === WK ? null : (0, UK.jsxs)(Ca.d, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, UK.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(qU.e.length).fill(0).map(((KK, vK) => {
            const sK = WK - qU.e.length + vK;
            return (0, UK.jsx)(Kw, {
              idx: sK,
              draggedInfo: wK,
              specialItemInfo: iK,
              craftFlyHoldbackInfo: Vw(pK, sK),
              setHovered: aK(sK),
              pointerDown: AK(sK),
              pointerUp: XK(sK),
              defaultIconB64: hU(qU.e[vK]),
              variation: rK ? VK : void 0,
              showNewDot: QK(sK)
            }, sK)
          }))
        }), (0, UK.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(WK - 10 - qU.e.length).fill(0).map(((KK, vK) => {
            const sK = WK - qU.e.length - vK - 1;
            return (0, UK.jsx)(Kw, {
              idx: sK,
              draggedInfo: wK,
              specialItemInfo: iK,
              craftFlyHoldbackInfo: Vw(pK, sK),
              setHovered: aK(sK),
              pointerDown: AK(sK),
              pointerUp: XK(sK),
              variation: rK ? VK : void 0,
              showNewDot: QK(sK)
            }, sK)
          }))
        })]
      })
    }
    var bU = iK(6393);
    const CU = {};

    function DU(KK, wK) {
      var iK, pK, aK, AK, XK, VK, rK, QK;
      return KK.name === wK.name && ((null === (iK = KK.attributes) || void 0 === iK || null === (pK = iK.customAttributes) || void 0 === pK ? void 0 : pK.stackKey) === (null === (aK = wK.attributes) || void 0 === aK || null === (AK = aK.customAttributes) || void 0 === AK ? void 0 : AK.stackKey) && (!0 !== (null === (XK = KK.attributes) || void 0 === XK || null === (VK = XK.customAttributes) || void 0 === VK ? void 0 : VK.unstackable) && !0 !== (null === (rK = wK.attributes) || void 0 === rK || null === (QK = rK.customAttributes) || void 0 === QK ? void 0 : QK.unstackable)))
    }

    function JU(KK) {
      const {
        e: wK,
        idx: iK
      } = KK, pK = (0, EK.j)(KK.readInventory(), iK), aK = (0, EK.r)(wK); - 1 === iK ? function(KK, wK) {
        const {
          draggedInfoRef: iK,
          removeItem: pK,
          removeDraggedInfoRef: aK,
          close: AK
        } = KK;
        if (iK.current) {
          const KK = wK && iK.current.amount || 1;
          pK(iK.current.idx, KK, !0) && (iK.current.amount -= KK, iK.current.amount <= 0 && aK())
        } else wK && AK()
      }(KK, aK) : iK === GK ? function(KK, wK) {
        const {
          e: iK,
          draggedInfoRef: pK,
          specialItemRef: aK,
          moveAmtIntoSlot: AK,
          removeDraggedInfoRef: XK
        } = KK;
        if ((0, EK.A)(iK) && aK.current) aK.current = null;
        else if (pK.current && aK.current && (pK.current.idx === aK.current.idx || DU(pK.current, aK.current)) && pK.current.amount > 0 && aK.current.amount > 0 && aK.current.amount < tW.k.maxItemStackSize)
          if (pK.current.idx === aK.current.idx) {
            if (wK) {
              const KK = Math.min(pK.current.amount, tW.k.maxItemStackSize - aK.current.amount);
              aK.current.amount += KK, pK.current.amount -= KK
            } else pK.current.amount--, aK.current.amount++;
            pK.current.amount <= 0 && XK()
          } else if (wK) {
          const KK = Math.min(pK.current.amount, tW.k.maxItemStackSize - aK.current.amount);
          AK(aK.current.idx, KK) && (aK.current.amount += KK)
        } else {
          AK(aK.current.idx, 1) && aK.current.amount++
        } else if (pK.current && !aK.current && !wK && pK.current.amount > 0) pK.current.amount--, aK.current = {
          idx: pK.current.idx,
          name: pK.current.name,
          attributes: pK.current.attributes,
          amount: 1
        }, pK.current.amount <= 0 && XK();
        else {
          const KK = pK.current;
          pK.current = aK.current, aK.current = KK
        }
      }(KK, aK) : (0, EK.A)(wK) ? function(KK, wK) {
        var iK, pK;
        const {
          idx: aK,
          draggedInfoRef: AK,
          specialItemRef: XK,
          canCraft: VK,
          variation: rK,
          swapSlots: QK,
          moveIntoSlots: WK
        } = KK;
        if (!wK) return;
        let UK = wK.amount;
        aK === (null === (iK = AK.current) || void 0 === iK ? void 0 : iK.idx) && (UK = AK.current.amount <= 0 ? 0 : wK.amount - AK.current.amount);
        aK === (null === (pK = XK.current) || void 0 === pK ? void 0 : pK.idx) && (UK = XK.current.amount <= 0 ? 0 : wK.amount - XK.current.amount);
        if (0 === UK) return;
        const vK = KK.readInventory(),
          sK = vK.player.length,
          jK = vK.chest,
          tK = sK - qU.e.length,
          RK = () => {
            if (!(0, kK.p)()) return void WK(10, tK, aK, UK);
            const KK = KK => {
              const iK = (0, EK.j)(vK, KK);
              return iK ? {
                amount: iK.amount,
                stacksWithMoved: DU(iK, wK)
              } : null
            };
            for (const wK of ((KK, wK, iK, pK, aK) => {
                const AK = [];
                let XK = pK;
                if (null !== pK) {
                  let VK = 0;
                  for (let pK = wK; pK < iK; pK++) {
                    const wK = KK(pK);
                    null !== wK && void 0 !== wK && wK.stacksWithMoved && null !== wK.amount && wK.amount > 0 && (VK += Math.max(0, aK - wK.amount))
                  }
                  const rK = Math.min(pK, VK);
                  if (rK > 0 && (AK.push({
                      start: wK,
                      end: iK,
                      amount: rK
                    }), XK = pK - rK), XK <= 0) return AK
                }
                for (let VK = iK - 1; VK >= wK; VK--)
                  if (null === KK(VK)) {
                    AK.push({
                      start: VK,
                      end: VK + 1,
                      amount: XK
                    });
                    break
                  } return AK
              })(KK, 10, tK, UK, tW.k.maxItemStackSize)) WK(wK.start, wK.end, aK, wK.amount)
          };
        if (!VK || "Enchanting Table" !== rK && "Salvaging Table" !== rK) {
          const iK = (0, zK.pb)(wK.name),
            pK = iK ? (0, zK.mb)(iK) : null;
          if (!qU.e.includes(iK) || aK !== pK && (0, EK.o)(vK, KK.itemInfo, pK, aK))
            if (jK) {
              const [KK, wK] = (0, EK.x)(vK, aK);
              WK(KK, wK, aK, UK)
            } else vK.creative ? aK < 10 ? RK() : aK < sK ? WK(0, 10, aK, UK) : WK(0, sK - qU.e.length, aK, null !== wK.amount ? tW.k.maxItemStackSize : null) : aK < 10 ? RK() : WK(0, 10, aK, UK);
          else aK < sK - qU.e.length || aK >= sK ? !QK(pK, aK) && (0, EK.m)(vK, aK) && WK(0, tK, aK, UK) : (WK(0, sK - qU.e.length, pK, UK), pW.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else XK.current = {
          idx: aK,
          name: wK.name,
          attributes: wK.attributes,
          amount: null !== wK.amount ? UK : 0
        }
      }(KK, pK) : KK.draggedInfoRef.current ? function(KK, wK, iK, pK) {
        const {
          draggedInfoRef: aK,
          specialItemRef: AK,
          moveAmtIntoSlot: XK,
          swapSlots: VK,
          removeItem: rK,
          removeDraggedInfoRef: QK
        } = KK, WK = KK.readInventory(), UK = aK.current.idx;
        if (iK && (wK === UK || DU(aK.current, iK)) && aK.current.amount > 0 && (0, EK.d)(iK) > 0 && (iK.amount < tW.k.maxItemStackSize || wK === UK)) pK ? iK.amount + aK.current.amount <= tW.k.maxItemStackSize || wK === UK ? XK(wK, aK.current.amount) : XK(wK, tW.k.maxItemStackSize - iK.amount) : XK(wK, 1);
        else if (aK.current.amount > 0 && !iK) XK(wK, pK ? aK.current.amount : 1);
        else if (pK || iK || 0 === aK.current.amount)
          if ((0, EK.m)(WK, wK)) {
            const KK = 0 === aK.current.amount ? 1 : aK.current.amount;
            rK(aK.current.idx, KK, !1) && QK()
          } else {
            var vK;
            const iK = (null === (vK = AK.current) || void 0 === vK ? void 0 : vK.idx) === wK;
            if (VK(wK, aK.current.idx)) {
              const pK = KK.readInventory(),
                XK = (0, EK.j)(pK, UK),
                VK = (0, EK.m)(pK, aK.current.idx);
              if (XK && aK.current.idx !== wK && !VK) {
                let KK = (0, EK.d)(XK);
                iK && (KK -= AK.current.amount), aK.current = iK && 0 === KK ? null : {
                  idx: aK.current.idx,
                  name: XK.name,
                  attributes: XK.attributes,
                  amount: KK
                }
              } else QK()
            }
          }
        else XK(wK, 1)
      }(KK, iK, pK, aK) : function(KK, wK, iK, pK) {
        var aK;
        const {
          draggedInfoRef: AK,
          specialItemRef: XK
        } = KK;
        if (!iK) return;
        let VK = (0, EK.d)(iK);
        const rK = (null === (aK = XK.current) || void 0 === aK ? void 0 : aK.idx) === wK;
        rK && (VK -= XK.current.amount);
        pK || (VK = Math.ceil(VK / 2));
        AK.current = rK && 0 === VK ? null : {
          idx: wK,
          name: iK.name,
          attributes: iK.attributes,
          amount: VK
        }
      }(KK, iK, pK, aK)
    }

    function MU(KK, wK, iK) {
      return Math.round((wK + KK) * iK) / iK - wK
    }
    const OU = new WeakMap;

    function dU(KK) {
      const wK = window.devicePixelRatio || 1,
        iK = OU.get(KK);
      if (iK && iK.pixelRatio === wK && iK.width === window.innerWidth && iK.height === window.innerHeight) return iK;
      let pK = 0,
        aK = 0;
      const AK = KK.offsetParent;
      if (AK) {
        const KK = AK.getBoundingClientRect();
        pK = KK.left + AK.clientLeft, aK = KK.top + AK.clientTop
      }
      const XK = {
        left: pK,
        top: aK,
        pixelRatio: wK,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, jw._)(document)
      };
      return OU.set(KK, XK), XK
    }

    function fU(KK, wK, iK) {
      const {
        left: pK,
        top: aK,
        pixelRatio: AK
      } = dU(KK);
      return `translate(${MU(wK,pK,AK)}px, ${MU(iK,aK,AK)}px)`
    }

    function eU(KK) {
      const {
        halfRem: wK
      } = dU(KK);
      return fU(KK, wK, wK)
    }

    function oU(KK, wK) {
      return !!wK && wK.name === KK.name
    }

    function FU(KK) {
      return (0, AK.useMemo)((() => {
        const wK = new Map;
        return function() {
          let iK = wK.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === iK && (iK = KK(...arguments), wK.set(arguments.length <= 0 ? void 0 : arguments[0], iK)), iK
        }
      }), [KK])
    }
    var ZU = iK(8627);

    function xU(KK, wK, iK) {
      let pK = 0,
        aK = null;
      const AK = () => {
        const iK = KK.slice(pK, pK + 12);
        return pK += iK.length, wK(iK) && pK < KK.length
      };
      if (!AK()) return null;
      const XK = () => {
        aK = function(KK) {
          let wK = !1;
          const iK = (0, ZU.u)((() => {
            iK(), queueMicrotask((() => {
              wK || KK()
            }))
          }));
          return () => {
            wK = !0, iK()
          }
        }((() => {
          aK = null;
          let KK = !1;
          try {
            KK = AK()
          } finally {
            KK ? XK() : iK()
          }
        }))
      };
      return XK(), {
        cancel: () => {
          var KK;
          null === (KK = aK) || void 0 === KK || KK(), aK = null
        }
      }
    }

    function yU(KK, wK) {
      return Math.hypot(KK.x - wK.x, KK.y - wK.y) <= 24
    }

    function zU(KK, wK) {
      const iK = KK.player.length;
      return !(wK < 0) && (wK < iK ? wK < iK - qU.e.length : !!KK.chest && wK < iK + KK.chest.numSlots)
    }

    function SU(KK, wK, iK) {
      var pK, aK;
      const AK = (0, EK.j)(KK, wK.idx);
      if (!AK || null === AK.amount || wK.amount <= 0 || !zU(KK, wK.idx)) return null;
      const XK = KK.player.length,
        VK = !!(0, jU.b)(null !== (pK = null === (aK = KK.chest) || void 0 === aK ? void 0 : aK.type) && void 0 !== pK ? pK : null);
      if (wK.idx >= XK && VK) return null;
      let rK = tW.k.maxItemStackSize - AK.amount;
      const QK = function(KK) {
          var wK, iK;
          const pK = [],
            aK = KK.player.length + (null !== (wK = null === (iK = KK.chest) || void 0 === iK ? void 0 : iK.numSlots) && void 0 !== wK ? wK : 0);
          for (let AK = 0; AK < aK; AK++) zU(KK, AK) && pK.push(AK);
          return pK
        }(KK).flatMap((pK => {
          const aK = (0, EK.j)(KK, pK),
            rK = pK >= XK;
          return pK !== wK.idx && pK !== (null === iK || void 0 === iK ? void 0 : iK.idx) && !(VK && rK) && !!aK && null !== aK.amount && aK.amount > 0 && DU(aK, AK) ? [{
            idx: pK,
            amount: aK.amount
          }] : []
        })),
        WK = KK => KK >= tW.k.maxItemStackSize ? 1 : 0;
      QK.sort(((KK, wK) => WK(KK.amount) - WK(wK.amount)));
      const UK = [];
      for (const sK of QK) {
        if (rK <= 0) break;
        const KK = Math.min(sK.amount, rK);
        UK.push({
          from: sK.idx,
          amount: KK
        }), rK -= KK
      }
      if (0 === UK.length) return null;
      const vK = (null === iK || void 0 === iK ? void 0 : iK.idx) === wK.idx ? iK.amount : 0;
      return {
        moves: UK,
        heldBase: AK.amount - vK
      }
    }

    function mU(KK, wK, iK, pK) {
      if (wK.amount <= 0 || iK === (null === pK || void 0 === pK ? void 0 : pK.idx) || !zU(KK, iK) || (0, EK.m)(KK, wK.idx)) return null;
      const aK = (0, EK.j)(KK, iK);
      var AK;
      if (iK === wK.idx) return tW.k.maxItemStackSize - (aK ? (null !== (AK = aK.amount) && void 0 !== AK ? AK : 0) - wK.amount : 0);
      if (!aK) return tW.k.maxItemStackSize;
      if (null === aK.amount || !DU(aK, wK)) return null;
      const XK = tW.k.maxItemStackSize - aK.amount;
      return XK > 0 ? XK : null
    }
    const TU = "data-spread-amount";

    function GU() {
      return jK.gameBridge.latest("inventory")
    }
    const EU = new WeakSet;

    function kU(KK, wK, iK) {
      if (!oU(KK, wK)) return null;
      const pK = wK.amount - ((null === iK || void 0 === iK ? void 0 : iK.idx) === KK.idx ? iK.amount : 0);
      return function(KK) {
        return EU.has(KK)
      }(KK) && pK < KK.amount ? pK > 0 ? pK : null : wK.amount < KK.amount ? null : KK.amount
    }

    function lU(KK) {
      return "mouse" === KK.pointerType && void 0 !== KK.pointerId && !(0, EK.A)(KK)
    }

    function nU(KK) {
      return document.querySelectorAll(`[data-inven-idx="${KK}"]`)
    }

    function BU(KK) {
      for (const wK of KK) nU(wK).forEach((KK => {
        KK.removeAttribute(TU)
      }))
    }

    function Kv(KK) {
      const {
        show: wK
      } = KK, iK = (0, AK.useRef)(KK);
      iK.current = KK;
      const pK = (0, AK.useRef)(null),
        aK = (0, AK.useRef)(null),
        XK = (0, AK.useRef)(null),
        VK = (0, AK.useRef)(function() {
          let KK = null;
          return {
            EU: wK => {
              KK = {
                ...wK,
                lifted: !1
              }
            },
            lift: (wK, iK, pK, aK) => {
              var AK;
              (null === (AK = KK) || void 0 === AK ? void 0 : AK.pointerId) === wK && (aK === KK.idx && yU(KK, {
                x: iK,
                y: pK
              }) ? KK.lifted = !0 : KK = null)
            },
            take: wK => {
              const iK = KK;
              if (KK = null, null === iK || void 0 === iK || !iK.lifted || iK.idx !== wK.idx) return !1;
              const pK = wK.timeStamp - iK.timeStamp;
              return pK >= 0 && pK <= 400 && yU(iK, wK)
            },
            forget: () => {
              KK = null
            }
          }
        }()),
        rK = (0, AK.useRef)([]),
        QK = (0, AK.useRef)(null),
        WK = (0, AK.useRef)(null),
        UK = (KK, wK) => function(KK, wK, iK, pK, aK) {
          if (0 === iK.length) return [];
          const AK = "even" === pK ? Math.floor(wK.amount / iK.length) : 1;
          return iK.map((iK => {
            var pK;
            return {
              idx: iK,
              amount: Math.min(AK, null !== (pK = mU(KK, wK, iK, aK)) && void 0 !== pK ? pK : 0)
            }
          })).filter((KK => KK.amount > 0))
        }(GU(), wK, KK.slots, KK.mode, iK.current.specialItemRef.current),
        vK = (0, AK.useCallback)((() => {
          var KK;
          const wK = aK.current;
          return aK.current = null, null === (KK = XK.current) || void 0 === KK || KK.remove(), XK.current = null, BU(rK.current), rK.current = [], wK
        }), []),
        sK = () => {
          WK.current = null
        },
        tK = (0, AK.useCallback)((() => {
          var KK;
          null === (KK = WK.current) || void 0 === KK || KK.cancel(), WK.current = null
        }), []),
        RK = KK => {
          const wK = vK();
          null !== wK && void 0 !== wK && wK.touch && (QK.current = wK.pointerId);
          const {
            draggedInfoRef: pK,
            click: aK,
            itemsMoveable: AK,
            moveAmtIntoSlot: XK,
            rerender: VK
          } = iK.current, rK = pK.current;
          if (!wK || !rK || !AK) return;
          const jK = KK ? Math.hypot(KK.clientX - wK.press.clientX, KK.clientY - wK.press.clientY) : 1 / 0,
            tK = KK && KK.timeStamp - wK.press.timeStamp <= 300 && jK <= 8;
          if (wK.yr && tK && PK(wK.slots[0])) return;
          if (1 === wK.slots.length) return void aK(wK.press, wK.slots[0]);
          const RK = UK(wK, rK).sort(((KK, wK) => Number(KK.idx === rK.idx) - Number(wK.idx === rK.idx)));
          WK.current = xU(RK, (KK => {
            if (pK.current !== rK || !iK.current.itemsMoveable) return !1;
            for (const wK of KK) pK.current && XK(wK.idx, wK.amount);
            return VK(), pK.current === rK
          }), sK)
        },
        cK = KK => {
          aK.current = KK;
          const wK = KK => {
              var wK;
              const pK = aK.current;
              if (!pK || KK.pointerId !== pK.pointerId || (0, JW.q)(KK)) return;
              if (0 === (KK.buttons & (0 === pK.button ? 1 : 2))) return void RK(KK);
              const {
                draggedInfoRef: AK,
                specialItemRef: XK
              } = iK.current, VK = AK.current, QK = null === (wK = document.elementFromPoint(KK.clientX, KK.clientY)) || void 0 === wK ? void 0 : wK.closest("[data-inven-idx]"), WK = QK ? parseInt(QK.getAttribute("data-inven-idx")) : NaN;
              VK && !Number.isNaN(WK) && function(KK, wK, iK, pK, aK) {
                return !iK.includes(pK) && iK.length < wK.amount && null !== mU(KK, wK, pK, aK)
              }(GU(), VK, pK.slots, WK, XK.current) && (pK.slots.push(WK), (KK => {
                BU(rK.current);
                const wK = iK.current.draggedInfoRef.current,
                  pK = wK && KK.slots.length >= 2 ? UK(KK, wK) : [];
                for (const iK of pK) nU(iK.idx).forEach((KK => {
                  KK.setAttribute(TU, String(iK.amount))
                }));
                rK.current = pK.map((KK => KK.idx))
              })(pK))
            },
            pK = KK => {
              const wK = aK.current;
              KK.pointerId === (null === wK || void 0 === wK ? void 0 : wK.pointerId) && (wK.touch && "pointercancel" === KK.type ? vK() : RK(KK))
            },
            AK = () => {
              var KK;
              if (null !== (KK = aK.current) && void 0 !== KK && KK.touch) return QK.current = aK.current.pointerId, void vK();
              RK()
            },
            VK = KK => {
              KK.preventDefault()
            };
          document.addEventListener("pointermove", wK, !0), document.addEventListener("pointerup", pK, !0), document.addEventListener("pointercancel", pK, !0), document.addEventListener("dragstart", VK, !0), window.addEventListener("blur", AK), XK.current = {
            remove: () => {
              document.removeEventListener("pointermove", wK, !0), document.removeEventListener("pointerup", pK, !0), document.removeEventListener("pointercancel", pK, !0), document.removeEventListener("dragstart", VK, !0), window.removeEventListener("blur", AK)
            }
          }
        },
        PK = KK => {
          var wK, pK;
          const {
            draggedInfoRef: aK,
            specialItemRef: AK,
            rerender: XK
          } = iK.current, VK = aK.current;
          if (!VK || VK.idx !== KK) return !1;
          const rK = SU(GU(), VK, AK.current);
          if (!rK) return !1;
          let QK = 0;
          const UK = (null !== (wK = null === (pK = (0, EK.j)(GU(), KK)) || void 0 === pK ? void 0 : pK.amount) && void 0 !== wK ? wK : 0) - rK.heldBase;
          return WK.current = xU(rK.moves, (wK => {
            if (aK.current !== VK || !iK.current.itemsMoveable) return !1;
            const pK = QK;
            for (const iK of wK) AK = KK, WK = iK.from, vK = iK.amount, jK.gameBridge.send("moveInventoryItem", {
              from: WK,
              to: AK,
              amount: vK
            }) && (QK += iK.amount);
            var AK, WK, vK, sK, tK;
            QK > pK && (VK.amount = (null !== (sK = null === (tK = (0, EK.j)(GU(), KK)) || void 0 === tK ? void 0 : tK.amount) && void 0 !== sK ? sK : rK.heldBase + QK) - UK, EU.add(VK), XK());
            return QK > pK
          }), sK), QK > 0
        },
        uK = (KK, wK) => !!PK(wK) && (QK.current = KK.pointerId, !0),
        YK = (KK, wK) => {
          var AK;
          const {
            draggedInfoRef: XK,
            specialItemRef: rK,
            click: UK
          } = iK.current, vK = function(KK) {
            return (0, EK.v)(KK) && void 0 !== KK.pointerId && !(0, EK.A)(KK)
          }(KK);
          if (QK.current = null, WK.current && (lU(KK) || vK)) return void(vK && (QK.current = KK.pointerId));
          if (!lU(KK) && !vK || wK < 0 || aK.current) return pK.current = null, VK.current.forget(), void UK(KK, wK);
          const sK = pK.current;
          pK.current = null;
          const jK = vK && 0 === KK.button ? {
              pointerId: KK.pointerId,
              idx: wK,
              x: KK.clientX,
              y: KK.clientY,
              timeStamp: KK.timeStamp
            } : null,
            tK = null !== jK && VK.current.take(jK);
          jK || VK.current.forget();
          const RK = !vK && 0 === KK.button && (null === sK || void 0 === sK ? void 0 : sK.idx) === wK && KK.timeStamp - sK.timeStamp <= 300,
            YK = XK.current;
          if (tK && (null === YK || void 0 === YK ? void 0 : YK.idx) === wK && uK(KK, wK)) return;
          if (YK && (vK ? 0 === KK.button : 0 === KK.button || 2 === KK.button) && null !== mU(GU(), YK, wK, rK.current)) return void cK({
            pointerId: KK.pointerId,
            button: KK.button,
            mode: 0 === KK.button ? "even" : "one",
            slots: [wK],
            press: KK,
            touch: vK,
            yr: RK
          });
          if (RK && PK(wK)) return;
          UK(KK, wK);
          const qK = !YK && (null === (AK = XK.current) || void 0 === AK ? void 0 : AK.idx) === wK;
          if (!vK && qK && 0 === KK.button && (pK.current = {
              idx: wK,
              timeStamp: KK.timeStamp
            }), jK && qK) {
            if (tK && uK(KK, wK)) return;
            VK.current.EU(jK)
          }
        },
        qK = (0, AK.useRef)(YK);
      qK.current = YK;
      const gK = (0, AK.useCallback)(((KK, wK) => {
        qK.current(KK, wK)
      }), []);
      (0, AK.useEffect)((() => {
        if (!wK) return;
        const KK = VK.current,
          iK = wK => {
            var iK;
            const pK = null === (iK = document.elementFromPoint(wK.clientX, wK.clientY)) || void 0 === iK ? void 0 : iK.closest("[data-inven-idx]");
            KK.lift(wK.pointerId, wK.clientX, wK.clientY, pK ? parseInt(pK.getAttribute("data-inven-idx")) : NaN)
          },
          pK = () => {
            KK.forget()
          };
        return document.addEventListener("pointerup", iK, !0), document.addEventListener("pointercancel", pK, !0), () => {
          document.removeEventListener("pointerup", iK, !0), document.removeEventListener("pointercancel", pK, !0)
        }
      }), [wK]), (0, AK.useEffect)((() => (wK || (vK(), tK(), pK.current = null, VK.current.forget()), () => {
        vK(), tK()
      })), [wK, vK, tK]);
      const IK = (0, AK.useCallback)((() => null !== aK.current || null !== WK.current), []),
        LK = (0, AK.useCallback)((KK => QK.current === KK), []);
      return {
        slotPress: gK,
        spreadPending: IK,
        consumeSpreadRelease: (0, AK.useCallback)((KK => {
          const wK = QK.current === KK;
          return wK && (QK.current = null), wK
        }), []),
        touchPressConsumed: LK,
        cancelTouchSpread: (0, AK.useCallback)((() => {
          var KK;
          null !== (KK = aK.current) && void 0 !== KK && KK.touch && vK()
        }), [vK])
      }
    }

    function wv() {
      return jK.gameBridge.latest("inventory")
    }

    function iv(KK, wK, iK) {
      return jK.gameBridge.send("removeInventoryItem", {
        slot: KK,
        amount: wK,
        drop: iK
      })
    }

    function pv(KK) {
      return (0, EK.h)(KK, jK.gameBridge.latest("itemInfo"), jK.gameBridge.latest("stationItems").enchantable)
    }

    function av(KK) {
      let {
        show: wK,
        close: iK,
        canCraft: pK,
        variation: aK,
        inventoryItemsMoveable: XK,
        setCraftFlyAnims: VK
      } = KK;
      (0, TK.k)("itemInfo");
      const [rK, QK] = (0, AK.useState)(null), [WK, UK] = (0, AK.useState)(null), [vK, sK] = (0, AK.useState)(!1), tK = (0, AK.useRef)(null), RK = (0, AK.useRef)(null), cK = (0, AK.useRef)(null), PK = (0, AK.useRef)(null), [uK, YK] = (0, AK.useReducer)((KK => KK + 1), 0), qK = (0, AK.useCallback)((() => {
        wK && YK()
      }), [wK, YK]), gK = (0, AK.useCallback)((() => {
        RK.current = null, ZK.current = null, qK()
      }), [qK]), IK = (0, AK.useCallback)(((KK, wK) => {
        VK((iK => iK.map((iK => "ingredient" === iK.kind ? iK : iK.cr === KK ? {
          ...iK,
          cr: wK,
          to: (0, EK.e)(wK)
        } : iK.cr === wK ? {
          ...iK,
          cr: KK,
          to: (0, EK.e)(KK)
        } : iK))))
      }), [VK]), LK = (0, AK.useCallback)(((KK, wK) => {
        const iK = SK.current;
        if (iK.x = KK, iK.y = wK, tK.current) !mK.current.isTouch || mK.current.itemBeingDragged && !ZK.current ? (tK.current.style.transform = fU(tK.current, iK.x, iK.y), sK(mK.current.isTouch && !ZK.current)) : (tK.current.style.transform = eU(tK.current), sK(!0));
        else if (PK.current) {
          const iK = PK.current;
          let pK = KK + 10,
            aK = wK + 10;
          const AK = iK.offsetWidth,
            XK = iK.offsetHeight;
          pK + AK > window.innerWidth && (pK = KK - AK - 10), aK + XK > window.innerHeight && (aK = wK - XK - 10), pK < 0 && (pK = 0), aK < 0 && (aK = 0), PK.current.style.transform = `translate(${pK}px, ${aK}px)`
        }
      }), []), HK = (0, AK.useCallback)((KK => (wK, iK, pK) => {
        if (QK(wK && void 0 !== KK ? KK : null), wK) {
          if (void 0 === KK && !iK) return void
          function(KK, wK) {
            const iK = new Date;
            console.error(`${iK.getUTCHours()}:${iK.getUTCMinutes()}:${iK.getUTCSeconds()}`, KK, wK, null === wK || void 0 === wK ? void 0 : wK.stack), (0, bU.logError)("warning", `${KK}\n ${wK} "\n" ${null===wK||void 0===wK?void 0:wK.stack}`);
            const pK = KK + wK + (null === wK || void 0 === wK ? void 0 : wK.stack);
            pK in CU || ((0, bU.logError)("error", `${KK}\n ${wK} "\n" ${null===wK||void 0===wK?void 0:wK.stack}`), CU[pK] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== KK) {
            var aK;
            const wK = wv();
            let iK;
            if (iK = KK === GK ? cK.current ? (0, EK.j)(wK, cK.current.idx) : null : (0, EK.j)(wK, KK), !iK) return void UK(null);
            if ((null === (aK = cK.current) || void 0 === aK ? void 0 : aK.idx) === KK) {
              if (0 === (0, EK.d)(iK) - cK.current.amount) return void UK(null)
            }
            UK(pv(iK))
          } else UK({
            name: iK.name,
            desc: iK.desc,
            fontStyle: "normal"
          })
        } else UK(null);
        pK && setTimeout((() => {
          LK(pK.pageX, pK.pageY)
        }), 0)
      }), [LK]), hK = FU(HK), NK = (0, AK.useCallback)(((KK, wK) => {
        const iK = jK.gameBridge.send("moveInventoryItem", {
          from: RK.current.idx,
          to: KK,
          amount: wK
        });
        return iK ? (RK.current.amount -= wK, RK.current.amount <= 0 && gK()) : console.error("moveInventoryItem failed"), iK
      }), [gK]), bK = (0, AK.useCallback)(((KK, wK) => {
        const iK = cK.current,
          pK = null === iK || void 0 === iK ? void 0 : iK.idx;
        iK && (iK.idx = function(KK, wK, iK) {
          return KK === wK ? iK : KK === iK ? wK : KK
        }(pK, KK, wK));
        const aK = jK.gameBridge.send("swapInventorySlots", {
          a: KK,
          b: wK
        });
        return aK ? IK(KK, wK) : iK && (iK.idx = pK), aK
      }), [IK]), CK = (0, AK.useCallback)(((KK, wK, iK, pK) => {
        const aK = jK.gameBridge.send("quickMoveInventoryItem", {
          slot: iK,
          start: KK,
          end: wK,
          amount: pK
        });
        null !== aK && IK(iK, aK)
      }), [IK]), DK = (0, AK.useCallback)(((KK, wK) => {
        var AK;
        ((KK, wK, iK) => {
          const pK = KK - (iK - qU.e.length);
          return !(!wK || pK < 0 || pK >= qU.e.length) && (0, zK.pb)(wK) !== qU.e[pK]
        })(wK, null === (AK = RK.current) || void 0 === AK ? void 0 : AK.name, wv().player.length) || (JU({
          e: KK,
          idx: wK,
          readInventory: wv,
          itemInfo: jK.gameBridge.latest("itemInfo"),
          draggedInfoRef: RK,
          specialItemRef: cK,
          moveAmtIntoSlot: NK,
          swapSlots: bK,
          moveIntoSlots: CK,
          removeItem: iv,
          removeDraggedInfoRef: gK,
          close: iK,
          canCraft: pK,
          variation: aK
        }), qK())
      }), [pK, iK, NK, CK, gK, bK, aK, qK]), JK = {
        show: wK,
        draggedInfoRef: RK,
        specialItemRef: cK,
        click: DK,
        itemsMoveable: XK,
        moveAmtIntoSlot: NK
      }, {
        slotPress: MK,
        spreadPending: OK,
        consumeSpreadRelease: dK,
        touchPressConsumed: fK,
        cancelTouchSpread: eK
      } = Kv({
        ...JK,
        rerender: qK
      }), oK = (0, AK.useRef)(0), FK = (0, AK.useRef)(null), ZK = (0, AK.useRef)(null), xK = (0, AK.useRef)(null), yK = (0, AK.useRef)(new Set), SK = (0, AK.useRef)({
        x: 0,
        y: 0
      }), mK = (0, AK.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), kK = (0, AK.useCallback)((() => (xK.current = null, mK.current.itemBeingDragged = !1, clearTimeout(FK.current), !!ZK.current && (ZK.current = null, qK(), !0))), [qK]), lK = (0, AK.useCallback)((() => {
        kK(), yK.current.clear(), eK()
      }), [kK, eK]);
      (0, AK.useEffect)((() => {
        lK()
      }), [wK]), (0, AK.useEffect)((() => {
        if (!wK) return;
        const KK = KK => {
          var wK;
          KK.isPrimary && KK.pointerType === (null === (wK = xK.current) || void 0 === wK ? void 0 : wK.type) && lK()
        };
        return document.addEventListener("pointerdown", KK, !0), () => {
          document.removeEventListener("pointerdown", KK, !0)
        }
      }), [wK, lK]);
      const nK = KK => void 0 !== KK && (yK.current.has(KK) || null !== xK.current && KK !== xK.current.id),
        BK = KK => {
          mK.current.isTouch = (0, EK.v)(KK)
        },
        Kw = FU((0, AK.useCallback)((KK => wK => {
          const pK = (0, EK.v)(wK);
          if (pK || LK(wK.pageX, wK.pageY), XK)
            if (nK(wK.pointerId)) void 0 !== wK.pointerId && yK.current.add(wK.pointerId);
            else {
              if (BK(wK), pK) {
                oK.current = wK.timeStamp, mK.current.itemBeingDragged = !0, xK.current = {
                  id: wK.pointerId,
                  type: wK.pointerType
                };
                const iK = (0, EK.j)(wv(), KK);
                if (iK && iK.amount && iK.amount > 0) {
                  const iK = wK.pageX,
                    pK = wK.pageY,
                    aK = SK.current.x,
                    AK = SK.current.y;
                  clearTimeout(FK.current), FK.current = setTimeout((() => {
                    if (RK.current && RK.current.idx === KK && (Math.abs(iK - SK.current.x) < 20 && Math.abs(pK - SK.current.y) < 20 || aK === SK.current.x && AK === SK.current.y) && mK.current.itemBeingDragged && !OK() && !fK(wK.pointerId)) {
                      const KK = wv(),
                        iK = KK.creative && !KK.chest && RK.current.idx >= tW.k.numInvenSlots && null !== (0, EK.j)(KK, RK.current.idx).amount ? tW.k.maxItemStackSize : RK.current.amount;
                      ZK.current = {
                        initTouchX: wK.pageX,
                        initTouchY: wK.pageY,
                        maxAmount: iK
                      }, RK.current.amount = Math.ceil(RK.current.amount / 2), tK.current.style.transform = eU(tK.current), sK(!0), qK()
                    }
                  }), 500)
                }
              }
              MK(wK, KK)
            }
          else - 1 === KK && (0, EK.r)(wK) && iK()
        }), [LK, DK, MK, OK, fK, XK, iK, qK])),
        ww = FU((0, AK.useCallback)((KK => KK => {
          if (nK(KK.pointerId)) return;
          const wK = (0, EK.v)(KK);
          if (BK(KK), kK()) return;
          const iK = wK && dK(KK.pointerId);
          if (wK && !iK && XK && RK.current && KK.timeStamp - oK.current > 150) {
            const wK = function(KK, wK, iK) {
              var pK;
              const aK = KK.elementFromPoint(wK, iK);
              return null !== aK && aK.classList.contains(BW) ? null !== (pK = KK.elementsFromPoint(wK, iK).find((KK => !KK.classList.contains(BW)))) && void 0 !== pK ? pK : null : aK
            }(document, KK.clientX, KK.clientY);
            if (null !== wK) {
              const iK = wK.getAttribute("data-inven-idx");
              null !== iK ? DK(KK, parseInt(iK)) : wK.classList.contains("InventoryBackgroundScreen") && DK(KK, -1)
            }
          }
          LK(KK.pageX, KK.pageY)
        }), [LK, DK, kK, dK, XK]));
      (0, AK.useEffect)((() => {
        let KK;
        const iK = ["pointerup", "pointercancel"],
          pK = KK => {
            var wK;
            yK.current.has(KK.pointerId) ? setTimeout((() => {
              yK.current.delete(KK.pointerId)
            }), 0) : KK.pointerId === (null === (wK = xK.current) || void 0 === wK ? void 0 : wK.id) && setTimeout((() => {
              var wK;
              (null === (wK = xK.current) || void 0 === wK ? void 0 : wK.id) === KK.pointerId && kK()
            }), 0)
          };
        if (wK) {
          for (const KK of iK) document.addEventListener(KK, pK, !0);
          if (!mK.current.isTouch) {
            const KK = SK.current;
            LK(KK.x, KK.y)
          }
          KK = KK => {
            var wK;
            KK.preventDefault(), nK(KK.pointerId) || (BK(KK), LK(KK.pageX, KK.pageY), ZK.current && KK.pointerId === (null === (wK = xK.current) || void 0 === wK ? void 0 : wK.id) && (KK => {
              if (!RK.current) return ZK.current = null, void qK();
              const {
                initTouchX: wK,
                maxAmount: iK
              } = ZK.current, pK = (KK.pageX - wK) * ZK.current.maxAmount / 160, aK = Math.ceil(iK / 2) + Math.ceil(pK);
              RK.current.amount = Math.min(iK, Math.max(1, aK)), qK()
            })(KK))
          }, document.addEventListener("pointermove", KK, !0)
        }
        return () => {
          document.removeEventListener("pointermove", KK, !0);
          for (const KK of iK) document.removeEventListener(KK, pK, !0)
        }
      }));
      const iw = (0, AK.useCallback)((() => {
          const KK = RK.current;
          if (KK) {
            const wK = kU(KK, (0, EK.j)(wv(), KK.idx), cK.current);
            null === wK ? gK() : KK.amount = wK
          }
        }), [gK]),
        pw = (0, AK.useCallback)((() => {
          const KK = RK.current;
          if (KK) {
            const wK = (0, EK.j)(wv(), KK.idx);
            oU(KK, wK) && (KK.attributes = wK.attributes)
          }
        }), []);
      return {
        draggedDomRef: tK,
        draggedInfoRef: RK,
        specialItemRef: cK,
        hoverInfoDomRef: PK,
        longHoldSplitInfoRef: ZK,
        currHoveredIdx: rK,
        currHoveredDisplayInfo: WK,
        displayDraggedItemName: vK,
        forceRerenderIfVisible: qK,
        removeDraggedInfoRef: gK,
        checkDraggedItemConsistencyWithInven: iw,
        refreshDraggedAttributes: pw,
        swapSlots: bK,
        getPointerDownForIdx: Kw,
        getPointerUpForIdx: ww,
        getSetHovering: hK,
        setCurrHoveredDisplayInfo: UK,
        moveFollowerTo: LK
      }
    }
    class Av {
      constructor(KK) {
        this.snapshot = [], this.newSlots = new Set, this.update(KK, !1)
      }
      update(KK, wK) {
        const iK = KK.map((KK => {
          var wK;
          return KK ? {
            name: KK.name,
            amount: null !== (wK = KK.amount) && void 0 !== wK ? wK : 1
          } : null
        }));
        iK.forEach(((KK, iK) => {
          const pK = this.snapshot[iK],
            aK = (null === KK || void 0 === KK ? void 0 : KK.name) !== (null === pK || void 0 === pK ? void 0 : pK.name);
          (!KK || aK || KK.amount < pK.amount) && this.newSlots.delete(iK), wK && KK && (aK || KK.amount > pK.amount) && this.newSlots.add(iK)
        })), this.snapshot = iK
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(KK) {
        return this.newSlots.has(KK)
      }
    }
    const Xv = (KK, wK, iK) => ({
        button: wK,
        shiftKey: iK,
        pageX: KK.clientX,
        pageY: KK.clientY,
        clientX: KK.clientX,
        clientY: KK.clientY,
        pointerType: "mouse"
      }),
      Vv = KK => {
        const wK = (0, AK.useRef)(KK);
        wK.current = KK, (0, AK.useEffect)((() => {
          if (!KK.show) return;
          const iK = (KK, iK, pK, aK) => {
              const {
                getPointerDownForIdx: AK,
                getPointerUpForIdx: XK
              } = wK.current;
              AK(KK)(Xv(iK, pK, aK)), XK(KK)(Xv(iK, pK, aK))
            },
            pK = {
              primary: (KK, wK) => {
                iK(KK, wK, 0, !1)
              },
              secondary: (KK, wK) => {
                iK(KK, wK, 2, !1)
              },
              quickMove: (KK, wK) => {
                iK(KK, wK, 0, !0)
              },
              dropHeld: (KK, iK) => {
                wK.current.getPointerDownForIdx(-1)(Xv(iK, KK ? 0 : 2, !1))
              },
              dropSlot: (KK, iK) => {
                wK.current.dropFromIdx(KK, iK)
              },
              swapWithHotbar: (KK, iK) => {
                wK.current.swapWithHotbar(KK, iK)
              },
              cancel: () => {
                wK.current.removeDraggedInfoRef()
              },
              isHolding: () => !!wK.current.draggedInfoRef.current,
              hasItemAt: KK => {
                const {
                  draggedInfoRef: iK,
                  specialItemRef: pK
                } = wK.current;
                if (KK === GK) return !!pK.current;
                const aK = (0, EK.j)(jK.gameBridge.latest("inventory"), KK);
                return !!aK && ((KK, wK, iK) => nK(wK, iK.map((wK => lK(wK, KK)))))(KK, (0, EK.d)(aK), [iK.current, pK.current]).shown
              },
              hover: (KK, iK) => {
                const {
                  moveFollowerTo: pK,
                  getSetHovering: aK
                } = wK.current;
                pK(iK.clientX, iK.clientY), aK(null !== KK && void 0 !== KK ? KK : void 0)(null !== KK, void 0, {
                  pageX: iK.clientX,
                  pageY: iK.clientY
                })
              },
              moveTo: KK => {
                wK.current.moveFollowerTo(KK.clientX, KK.clientY)
              },
              close: () => {
                wK.current.close()
              }
            };
          return (0, KW.h)(pK)
        }), [KK.show])
      };

    function rv(KK, wK) {
      return !!KK.chest && !!(0, EK.j)(KK, wK) && zU(KK, wK)
    }

    function Qv(KK, wK, iK) {
      const pK = KK.chest,
        aK = (0, EK.j)(KK, wK);
      if (!pK || !aK || !rv(KK, wK)) return null;
      if (iK) {
        const [iK, pK] = (0, EK.x)(KK, wK);
        return {
          kind: "push",
          slot: wK,
          start: iK,
          end: pK,
          amount: null === aK.amount ? null : 1
        }
      }
      if (null === aK.amount || aK.amount >= tW.k.maxItemStackSize || (0, jU.b)(pK.type)) return null;
      const AK = KK.player.length,
        XK = wK < AK ? (VK = AK, (tU(rK = pK.numSlots) ? RU(rK) : Array.from({
          length: rK
        }, ((KK, wK) => wK))).reverse().map((KK => VK + KK))) : function(KK) {
          const wK = KK - qU.e.length,
            iK = [];
          for (let pK = 9; pK >= 0; pK--) iK.push(pK);
          for (let pK = 10; pK < wK; pK++) iK.push(pK);
          return iK
        }(AK);
      var VK, rK;
      const QK = XK.find((wK => {
        const iK = (0, EK.j)(KK, wK);
        return null !== iK && null !== iK.amount && iK.amount > 0 && DU(iK, aK)
      }));
      return void 0 === QK ? null : {
        kind: "pull",
        from: QK,
        to: wK
      }
    }
    class Wv {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(KK, wK, iK, pK) {
        if (0 === KK) return 0;
        const aK = KK > 0 ? 1 : -1;
        let AK = null;
        const XK = Math.abs(KK) >= 1;
        return 1 === wK && XK ? (this.notchLines = Math.min(this.notchLines, Math.abs(KK)), AK = Math.abs(KK) / this.notchLines) : 0 !== wK && 1 !== wK && XK ? AK = Math.abs(KK) : 0 === wK && iK && iK % 120 === 0 && iK !== -3 * KK && (AK = Math.abs(iK) / 120), null !== AK ? aK * Math.min(10, Math.max(1, Math.round(AK))) : pK - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = pK, aK)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function Uv(KK) {
      return "push" === KK.kind ? null !== jK.gameBridge.send("quickMoveInventoryItem", {
        slot: KK.slot,
        start: KK.start,
        end: KK.end,
        amount: KK.amount
      }) : jK.gameBridge.send("moveInventoryItem", {
        from: KK.from,
        to: KK.to,
        amount: 1
      })
    }

    function vv(KK) {
      let {
        show: wK,
        itemsMoveable: iK,
        draggedInfoRef: pK,
        specialItemRef: aK
      } = KK;
      const XK = (0, AK.useRef)(null);
      (0, AK.useEffect)((() => {
        if (!wK || !iK) return;
        XK.current ??= new Wv;
        const KK = XK.current,
          AK = wK => {
            if (wK.shiftKey || wK.ctrlKey || wK.altKey || wK.metaKey || (0, JW.q)(wK)) return;
            const iK = function(KK) {
              const wK = KK instanceof Element ? KK.closest("[data-inven-idx]") : null;
              return wK ? Number(wK.getAttribute("data-inven-idx")) : null
            }(wK.target);
            if (null === iK || !rv(jK.gameBridge.latest("inventory"), iK) || pK.current || aK.current) return void KK.reset();
            const AK = wK.deltaMode;
            if (0 === wK.deltaY) return;
            wK.preventDefault();
            const XK = wK.wheelDeltaY,
              VK = KK.take(wK.deltaY, AK, XK, wK.timeStamp);
            for (let KK = 0; KK < Math.abs(VK); KK++) {
              const KK = Qv(jK.gameBridge.latest("inventory"), iK, VK > 0);
              if (!KK || !Uv(KK)) break
            }
          };
        return window.addEventListener("wheel", AK, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", AK, {
            capture: !0
          })
        }
      }), [wK, iK, pK, aK])
    }
    var sv = iK(39880),
      jv = iK(5405),
      tv = iK(39887),
      Rv = iK(42053),
      cv = iK(896),
      Pv = iK(7109),
      uv = iK(39858);
    new URLSearchParams(window.location.search);
    const Yv = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var qv = iK(42931);
    var gv = iK(1625),
      Iv = iK(42197);
    let Lv = 0;

    function Hv(KK, wK) {
      (0, AK.useEffect)((() => KK ? function(KK) {
        const wK = performance.now(),
          iK = (0, Rv.i)();
        let pK = !1;
        const aK = () => {
            var aK;
            if (pK) return;
            pK = !0, document.removeEventListener("visibilitychange", AK);
            const XK = iK(),
              VK = performance.now() - wK;
            if (VK < 1e3 || Lv >= 10) return;
            Lv++;
            const rK = VK / 1e3;
            (0, gv.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * rK) / 10,
              draws: XK.draws,
              draws_per_s: Math.round(XK.draws / rK * 10) / 10,
              draw_ms: 0 === XK.draws ? 0 : Math.round(XK.costMs / XK.draws * 100) / 100,
              draw_max_ms: Math.round(100 * XK.maxMs) / 100,
              main_ms_per_s: Math.round(XK.costMs / rK * 10) / 10
            }, {
              mode: KK,
              backend: null !== (aK = (0, Iv.E)()) && void 0 !== aK ? aK : "none",
              cost: "pass"
            })
          },
          AK = () => {
            "hidden" === document.visibilityState && aK()
          };
        return document.addEventListener("visibilitychange", AK), aK
      }(wK) : void 0), [KK, wK])
    }
    var hv = iK(3786);
    const Nv = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${jw.c}`,
      bv = ".EffectInfosWrapper, .ChatIcons",
      Cv = {
        height: 0,
        top: 0
      };

    function Dv(KK) {
      let {
        show: wK
      } = KK;
      const iK = (0, AK.useRef)(null),
        {
          isTouchScreen: pK
        } = (0, uK.t)(["isTouchScreen"]),
        {
          height: aK,
          top: XK
        } = function(KK, wK, iK) {
          const [pK, aK] = (0, AK.useState)(Cv), XK = (0, AK.useCallback)((KK => {
            (0, Vr.flushSync)((() => {
              aK((wK => wK.height === KK.height && wK.top === KK.top ? wK : KK))
            }))
          }), []);
          return (0, AK.useLayoutEffect)((() => {
            var pK;
            const aK = null === (pK = KK.current) || void 0 === pK ? void 0 : pK.parentElement,
              AK = null === aK || void 0 === aK ? void 0 : aK.querySelector(".InvenBody"),
              VK = null === aK || void 0 === aK ? void 0 : aK.closest(".EntireInventoryWrapper");
            if (!aK || !(AK instanceof HTMLElement) || !(VK instanceof HTMLElement)) return;
            const rK = () => {
              if ("column" === getComputedStyle(AK).flexDirection) return void XK(Cv);
              const KK = aK.getBoundingClientRect().left,
                wK = AK.getBoundingClientRect(),
                pK = VK.getBoundingClientRect().left + (parseFloat(getComputedStyle(VK).paddingLeft) || 0),
                rK = iK ? function() {
                  const KK = document.querySelector(".InGameHeaderAndChat");
                  if (!(KK instanceof HTMLElement) || null === KK.querySelector(".Chat")) return null;
                  const wK = KK.getBoundingClientRect();
                  if (0 === wK.width) return null;
                  const iK = parseFloat(getComputedStyle(KK).maxHeight),
                    pK = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                    aK = Number.isFinite(iK) ? iK : Math.min(22 * pK, .4 * window.innerHeight);
                  return {
                    floor: wK.top + aK,
                    right: wK.right
                  }
                }() : null,
                QK = aK.getBoundingClientRect().top,
                WK = iK => {
                  const pK = KK - uv.j - iK * Pv.c,
                    aK = null !== rK && rK.right > pK ? rK.floor : -1 / 0,
                    AK = Math.ceil(Math.max(wK.top + (wK.height - iK * (1 - uv.f)) / 2, aK) - QK);
                  return {
                    top: AK,
                    height: Math.min(iK, Math.floor((wK.bottom - QK - AK) / (1 - uv.f)))
                  }
                },
                UK = (0, uv.t)(KK - pK, wK.height);
              if (0 === UK) return void XK(Cv);
              const vK = wK.top + (wK.height - UK * (1 - uv.f)) / 2,
                sK = null !== rK && rK.floor > vK ? wK.bottom : vK + UK * (1 - uv.f);
              let jK = pK;
              for (const iK of document.querySelectorAll(Nv)) {
                const wK = iK.getBoundingClientRect();
                wK.width > 0 && wK.height > 0 && wK.left < KK && wK.top < sK && wK.bottom > vK && "visible" === getComputedStyle(iK).visibility && (jK = Math.max(jK, wK.right))
              }
              const tK = (0, uv.t)(KK - jK, wK.height);
              let RK = WK(tK);
              if (null !== rK) {
                const wK = WK(Math.min(tK, Math.floor((KK - uv.j - rK.right) / Pv.c)));
                RK = wK.height >= RK.height ? wK : RK
              }
              XK(RK.height < uv.k ? Cv : RK)
            };
            let QK = null;
            const WK = () => {
                QK ??= (0, cv.f)((() => {
                  QK = null, rK()
                }), {
                  timeoutMs: 1e3
                })
              },
              UK = wK ? rK : WK,
              vK = new ResizeObserver(UK);
            vK.observe(aK), vK.observe(AK), vK.observe(VK);
            for (const KK of document.querySelectorAll(bv)) vK.observe(KK);
            const sK = document.querySelector(".TopLeftElements");
            wK && iK && null !== sK && vK.observe(sK);
            const jK = new MutationObserver(UK),
              tK = document.querySelector(".InGameUi");
            return null !== tK && jK.observe(tK, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              var KK;
              vK.disconnect(), jK.disconnect(), null === (KK = QK) || void 0 === KK || KK()
            }
          }), [KK, wK, iK, XK]), pK
        }(iK, wK, !pK),
        rK = aK > 0,
        QK = wK && rK,
        [WK, vK] = (0, AK.useState)((() => (0, uv.o)(Jv(jK.gameBridge.latest("inventory").player)))),
        {
          rig: sK,
          warmed: tK,
          wornNow: cK
        } = function(KK, wK, iK, pK) {
          var aK;
          const XK = (0, AK.useRef)(null),
            [VK, rK] = (0, AK.useState)(!1),
            [QK, WK] = (0, AK.useState)(!1),
            UK = (0, RK.p)(),
            {
              userContext: vK
            } = (0, Ea.c)(),
            sK = (0, TK.h)("players", (KK => {
              var wK, iK;
              const pK = null === KK.localId ? null : null !== (wK = null === (iK = KK.byId[KK.localId]) || void 0 === iK ? void 0 : iK.cosmetics) && void 0 !== wK ? wK : null;
              return null === pK ? null : JSON.stringify(pK)
            })),
            tK = (0, AK.useMemo)((() => ({
              ...null === sK ? vK.getPlayerCosmetics() : JSON.parse(sK),
              ...Yv.wear
            })), [sK, vK]),
            cK = (0, AK.useRef)(tK),
            PK = (0, AK.useRef)(new Map),
            uK = (0, AK.useCallback)((() => {
              const KK = XK.current;
              if (null !== KK)
                for (const iK of GQ.t) {
                  var wK;
                  const pK = null !== (wK = cK.current[iK]) && void 0 !== wK ? wK : (0, jv.b)(iK);
                  PK.current.get(iK) !== pK && (PK.current.set(iK, pK), KK.setCosmetic(iK, pK))
                }
            }), []);
          (0, AK.useEffect)((() => {
            if (!QK && iK) {
              if (!wK) return UK.whenShown((() => function(KK) {
                let wK, iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qv.d,
                  pK = 0,
                  aK = 0;
                const AK = () => {
                  const XK = iK();
                  null !== XK ? (aK ||= performance.now() + 9e4, pK = XK ? pK + 1 : 0, pK >= 4 || performance.now() >= aK ? KK() : wK = setTimeout(AK, 500)) : 0 === aK && KK()
                };
                return wK = setTimeout(AK, 6e3), () => {
                  clearTimeout(wK)
                }
              }((() => {
                WK(!0)
              }))));
              WK(!0)
            }
          }), [QK, iK, wK, UK]), (0, AK.useEffect)((() => {
            const wK = KK.current;
            if (!QK || null === wK) return;
            const iK = tv.g.openCharacter(wK, "player");
            XK.current = iK, iK.setStill(!0), PK.current.clear(), uK(), iK.setArmour(Jv(jK.gameBridge.latest("inventory").player));
            const pK = (0, Rv.t)();
            let aK = !1;
            const AK = iK.ready.then((() => {
              if (!aK) return Promise.all(GQ.t.map((KK => iK.untilDrawn(KK))))
            })).then((() => {
              var KK;
              return aK || null === (KK = iK.untilShown) || void 0 === KK ? void 0 : KK.call(iK)
            }));
            let VK;
            const WK = new Promise((KK => {
              VK = setTimeout(KK, 1e4)
            }));
            return Promise.race([AK, WK]).catch((KK => {
              console.warn("[inventory-character] the character couldn't draw", KK)
            })).finally((() => {
              pK(), aK || rK(!0)
            })), () => {
              aK = !0, clearTimeout(VK), pK(), XK.current = null, iK.close()
            }
          }), [QK, KK, uK]), (0, AK.useEffect)((() => {
            cK.current = tK;
            const KK = XK.current;
            if (null === KK) return;
            if (uK(), !wK) return void KK.setParked(VK);
            let iK = requestAnimationFrame((() => {
              iK = requestAnimationFrame((() => {
                KK.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(iK)
            }
          }), [wK, VK, tK, uK]);
          const YK = null !== (aK = Yv.fps) && void 0 !== aK ? aK : uv.d,
            qK = "still" === YK ? null : YK,
            gK = (0, uv.u)(pK, (0, uv.y)(tK), null === qK),
            IK = "still" !== gK;
          return (0, AK.useEffect)((() => {
            const KK = XK.current;
            if (!QK || null === KK || !IK || null === qK) return;
            KK.setStill(!1);
            const iK = wK && qK > 0 ? (0, Rv.t)(qK, {
              costAware: Yv.costAware
            }) : void 0;
            return () => {
              null === iK || void 0 === iK || iK(), KK.setStill(!0)
            }
          }), [QK, wK, IK, qK]), Hv(QK && wK, gK), (0, AK.useEffect)((() => {
            const wK = KK.current;
            if (!QK || null === wK) return;
            const iK = new ResizeObserver((KK => {
              let [wK] = KK;
              const {
                width: iK,
                height: pK
              } = wK.contentRect;
              var aK;
              iK > 0 && pK > 0 && (null === (aK = XK.current) || void 0 === aK || aK.resize(iK, pK))
            }));
            return iK.observe(wK), () => {
              iK.disconnect()
            }
          }), [QK, KK]), {
            rig: XK,
            warmed: VK,
            wornNow: tK
          }
        }(iK, QK, rK, WK),
        PK = QK && !tK;
      (0, TK.c)("inventory", (KK => {
        var wK;
        let {
          player: iK
        } = KK;
        const pK = Jv(iK);
        null === (wK = sK.current) || void 0 === wK || wK.setArmour(pK), vK((0, uv.o)(pK))
      }));
      const YK = Math.round(aK * Pv.c);
      return (0, UK.jsx)("div", {
        ref: iK,
        className: VK()("InventoryCharacter", {
          InventoryCharacterHidden: !QK,
          InventoryCharacterLoading: PK
        }),
        style: {
          height: aK,
          width: YK,
          right: `calc(100% + ${uv.j}px)`,
          top: XK
        },
        "aria-hidden": !0,
        children: PK && (0, UK.jsx)(hv.g, {
          outfit: cK
        })
      })
    }

    function Jv(KK) {
      var wK;
      return null !== (wK = function(KK) {
        const wK = Yv.armour;
        return null === wK ? null : Uint32Array.from(qU.e, (iK => {
          const pK = KK(`${wK.material} ${iK}`);
          return void 0 === pK ? 0 : pK | wK.tier << 16
        }))
      }(cX.b)) && void 0 !== wK ? wK : (0, uv.p)(KK, cX.b)
    }
    const Mv = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      Ov = Mv || "beside" === rr.c.inventory_character_v1;
    const dv = (0, AK.memo)((function(KK) {
      var wK;
      let {
        show: iK,
        onOpen: pK,
        onClose: aK,
        variation: XK
      } = KK;
      const rK = (0, AK.useRef)(null),
        WK = (0, AK.useRef)(null),
        {
          adsDue: vK,
          showAds: sK
        } = function(KK) {
          const [wK, iK] = (0, AK.useState)(!0), [pK, aK] = (0, AK.useState)(!1), XK = (0, AK.useRef)(null), VK = (0, AK.useRef)(null), rK = (0, YK.h)("_shield"), QK = (0, AK.useRef)(null), WK = (0, YK.h)("_health"), UK = (0, AK.useRef)(null);

          function vK(KK) {
            const wK = Date.now() + KK;
            wK < VK.current || (iK(!1), clearTimeout(XK.current), VK.current = wK, XK.current = setTimeout((() => {
              iK(!0)
            }), KK))
          }
          return (0, AK.useEffect)((() => {
            vK(XW);
            const KK = aW.d.subscribe("requestingPlayVideoAd", (() => {
              vK(XW)
            }));
            return () => {
              clearTimeout(XK.current), aW.d.unsubscribe(KK)
            }
          }), []), (0, AK.useEffect)((() => {
            (QK.current > rK || UK.current > WK) && vK(6e4), QK.current = rK, UK.current = WK
          }), [rK, WK]), (0, AK.useEffect)((() => {
            let wK = null;
            return KK ? wK = setTimeout((() => {
              aK(!0)
            }), 250) : aK(!1), () => {
              clearTimeout(wK)
            }
          }), [KK]), {
            adsDue: wK,
            showAds: wK && pK
          }
        }(iK),
        {
          hideAds: tK
        } = (0, uK.t)(["hideAds"]),
        {
          onFit: cK,
          onFilled: PK,
          waitsForCards: qK
        } = function(KK, wK) {
          const [iK, pK] = (0, AK.useState)(null), [aK, XK] = (0, AK.useState)(!1), [VK, rK] = (0, AK.useState)(UW), [QK, WK] = (0, AK.useState)("none"), UK = (0, WW.f)(), vK = (0, QW.d)("top"), sK = null === iK ? 1 / 0 : (window.innerWidth - iK.width) / 2 - vK.width / 2 * (0, NK.getRemInPx)(), jK = UK > sK, tK = sK < 38 * (0, NK.getRemInPx)(), RK = jK && "under" !== QK, cK = wK && !RK && null !== iK;
          (0, AK.useLayoutEffect)((() => {
            if (!cK) return;
            const KK = () => {
              UW = aK, rK(aK)
            };
            if (aK) return void KK();
            const wK = setTimeout(KK, VW.d);
            return () => {
              clearTimeout(wK)
            }
          }), [cK, aK]);
          const PK = KK && VK && null !== iK;
          (0, AK.useLayoutEffect)((() => {
            0 === UK ? WK(PK ? tK ? "under" : "beside" : "none") : PK && !jK && WK((KK => "none" === KK ? "beside" : KK))
          }), [UK, jK, tK, PK]);
          const uK = "none" !== QK;
          (0, AK.useLayoutEffect)((() => ((0, WW.c)(uK), () => {
            (0, WW.c)(!1)
          })), [uK]);
          const YK = (0, rW.usePurchasesAllowed)(),
            qK = null !== iK && uK ? `calc(${iK.height}px + ${vK.height+(YK?1.6:0)}rem)` : null;
          return (0, Ji.c)("InventoryAdUnderToasts", null !== qK && "under" === QK), (0, AK.useLayoutEffect)((() => {
            if (null === qK) return;
            const KK = document.documentElement.style;
            return KK.setProperty("--inventory-ad-height", qK), () => {
              KK.removeProperty("--inventory-ad-height")
            }
          }), [qK]), {
            onFit: pK,
            onFilled: XK,
            waitsForCards: RK
          }
        }(iK && vK && !tK, iK && sK && !tK);
      (0, QK.i)(BQ.b, null);
      const gK = (0, BQ.f)(),
        IK = gK.some((KK => KK.panel)),
        {
          userContext: LK
        } = (0, Ea.c)(),
        HK = (0, TK.h)("inventory", (KK => {
          const wK = KK.chest;
          return null !== wK && (tU(wK.numSlots) || uU(wK, LK.whamm))
        })),
        hK = (0, sv.e)(iK),
        bK = (0, iW.e)(iK && hK),
        CK = (0, sv.e)(iK);
      (0, AK.useEffect)((() => {
        iK && (Mv || (0, rr.h)("inventory_character_v1"))
      }), [iK]);
      const [DK, JK] = (0, AK.useState)([]), MK = (0, AK.useCallback)((KK => {
        JK((wK => wK.filter((wK => wK.id !== KK))))
      }), []), OK = (0, AK.useRef)(null), dK = (0, AK.useRef)(0), fK = (0, AK.useCallback)((() => {
        OK.current && (dK.current = OK.current.scrollTop), aK()
      }), [aK]), eK = (0, yK.n)(), oK = (0, YK.h)("inventoryItemsMoveable") && !eK, FK = (0, YK.h)("canCraft"), {
        clientEscMenuOptions: ZK
      } = (0, uK.t)(["clientEscMenuOptions"]), xK = (0, AK.useRef)(null);
      xK.current || (xK.current = new Av(jK.gameBridge.latest("inventory").player));
      const SK = xK.current,
        {
          draggedDomRef: mK,
          draggedInfoRef: kK,
          specialItemRef: lK,
          hoverInfoDomRef: nK,
          longHoldSplitInfoRef: BK,
          currHoveredIdx: Kw,
          currHoveredDisplayInfo: ww,
          displayDraggedItemName: iw,
          forceRerenderIfVisible: pw,
          removeDraggedInfoRef: aw,
          checkDraggedItemConsistencyWithInven: Aw,
          refreshDraggedAttributes: Vw,
          swapSlots: Qw,
          getPointerDownForIdx: Ww,
          getPointerUpForIdx: Uw,
          getSetHovering: vw,
          setCurrHoveredDisplayInfo: sw,
          moveFollowerTo: jw
        } = av({
          show: iK,
          close: fK,
          canCraft: FK,
          variation: XK,
          inventoryItemsMoveable: oK,
          setCraftFlyAnims: JK
        });
      (0, AK.useEffect)((() => {
        const KK = !iK && null !== jK.gameBridge.latest("inventory").chest;
        if (KK && jK.gameBridge.send("closeChest", null), iK || (SK.clearMarks(), vw(null)(!1)), KK) {
          pW.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [iK]), (0, TK.c)("chestToggled", (KK => {
        if (KK ? pK() : iK && fK(), KK) {
          pW.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const tw = (0, RK.p)(),
        Rw = (0, AK.useRef)(!1);
      (0, TK.c)("inventory", (KK => {
        let {
          player: wK
        } = KK;
        const pK = (0, yK.e)();
        var aK, AK, XK;
        (pK && !Rw.current && SK.clearMarks(), SK.update(wK, !iK && tw.shown && !pK && !Rw.current), Rw.current = pK, lK.current) && (lK.current = (AK = lK.current, XK = null !== (aK = wK[lK.current.idx]) && void 0 !== aK ? aK : null, oU(AK, XK) ? (AK.attributes = XK.attributes, null !== XK.amount && AK.amount > XK.amount && (AK.amount = XK.amount), AK) : null));
        Vw(), null !== Kw && vw(Kw)(!0), pw()
      })), (0, AK.useEffect)((() => (jK.gameBridge.send("setInventoryOpen", iK), () => {
        jK.gameBridge.send("setInventoryOpen", !1)
      })), [iK]);
      const Pw = (KK, wK) => {
        if (eK) return;
        if (KK === GK) return void(KK => {
          const wK = lK.current;
          if (!wK || null === (0, EK.j)(jK.gameBridge.latest("inventory"), wK.idx)) return;
          const iK = KK ? Math.max(wK.amount, 1) : 1,
            pK = wK.amount - iK;
          if (!jK.gameBridge.send("removeInventoryItem", {
              slot: wK.idx,
              amount: iK,
              drop: !0
            })) return;
          const aK = lK.current;
          aK && (aK.amount = Math.min(aK.amount, pK), aK.amount <= 0 && (lK.current = null)), pw()
        })(wK);
        const iK = jK.gameBridge.latest("inventory");
        if (null !== KK && !oK && (0, EK.m)(iK, KK)) return;
        const pK = null === KK ? null : (0, EK.j)(iK, KK);
        if (null !== pK) {
          var aK, AK, XK;
          const iK = wK && null !== (aK = pK.amount) && void 0 !== aK ? aK : 1;
          jK.gameBridge.send("removeInventoryItem", {
            slot: KK,
            amount: iK,
            drop: !0
          }), KK === (null === (AK = kK.current) || void 0 === AK ? void 0 : AK.idx) && (kK.current.amount -= iK, kK.current.amount <= 0 && aw(), pw()), KK === (null === (XK = lK.current) || void 0 === XK ? void 0 : XK.idx) && (lK.current = null, pw())
        }
      };
      (0, TK.c)("inventoryDropRequested", (KK => {
        iK && Kw !== GK && Pw(Kw, KK)
      }));
      const uw = (KK, wK) => {
        if (!oK) return;
        let iK = wK;
        if (wK === GK) {
          if (!lK.current) return;
          iK = lK.current.idx
        }
        const pK = Qw(KK, iK);
        if (pK && kK.current && (kK.current.idx === iK ? kK.current.idx = KK : kK.current.idx === KK && (kK.current.idx = iK)), pK && wK === GK) {
          const KK = (0, EK.j)(jK.gameBridge.latest("inventory"), iK);
          lK.current = KK ? {
            idx: iK,
            name: KK.name,
            attributes: KK.attributes,
            amount: (0, EK.d)(KK)
          } : null
        }
        pw()
      };
      (0, TK.c)("numberKeyPressed", (KK => {
        null !== Kw && iK && uw(KK - 1, Kw)
      })), (0, AK.useEffect)((() => {
        iK || (lK.current = null, aw(), sw(null))
      }), [iK, aw, sw, lK]), (0, AK.useEffect)((() => {
        eK && (lK.current = null, aw())
      }), [eK, aw, lK]);
      const Yw = lK.current;
      (0, AK.useEffect)((() => {
        Kw === GK && vw(GK)(!0)
      }), [Yw, Kw, vw]);
      const qw = () => {
        Aw(), Vw(), pw()
      };
      (0, TK.c)("chestRefreshed", qw), (0, TK.c)("inventorySynced", qw);
      const [gw, Iw] = (0, AK.useState)(new Map), Lw = null !== (wK = gw.get(XK)) && void 0 !== wK ? wK : null, Hw = (KK, wK) => {
        Iw((iK => {
          const pK = iK.get(KK);
          return pK && pK.name === wK.name && pK.Nr === wK.Nr ? iK : new Map(iK).set(KK, wK)
        }))
      };
      (0, QK.f)("craftingRecipesEdited", (() => {
        pw()
      })), (0, QK.f)(eW.e, (KK => {
        let {
          variation: wK,
          itemName: iK
        } = KK;
        Hw(wK, {
          name: iK,
          Nr: 0
        })
      }));
      const [hw, Nw] = (0, AK.useState)(null), [bw, Cw] = (0, AK.useState)(null);
      (0, TK.c)("enchantingTableOpened", (KK => {
        let {
          position: wK,
          blockName: iK
        } = KK;
        Nw(wK), Cw(iK)
      }));
      const [Dw, Jw] = (0, AK.useState)(""), [Mw, Ow] = (0, AK.useState)(null);
      (0, AK.useEffect)((() => {
        iK && OK.current && (OK.current.scrollTop = dK.current)
      }), [iK]);
      return vv({
        show: iK,
        itemsMoveable: oK,
        draggedInfoRef: kK,
        specialItemRef: lK
      }), Vv({
        show: iK,
        close: fK,
        draggedInfoRef: kK,
        specialItemRef: lK,
        getPointerDownForIdx: Ww,
        getPointerUpForIdx: Uw,
        getSetHovering: vw,
        moveFollowerTo: jw,
        removeDraggedInfoRef: aw,
        dropFromIdx: Pw,
        swapWithHotbar: uw
      }), (0, AK.useEffect)((() => {
        ew({
          draggedInfo: kK.current,
          specialItemInfo: lK.current,
          setHovered: vw,
          pointerDown: Ww,
          pointerUp: Uw,
          variation: FK ? XK : void 0,
          craftFlyAnims: DK
        })
      })), (0, AK.useEffect)((() => ow), []), (0, UK.jsxs)(Oa.b, {
        show: iK,
        style: {
          touchAction: iK ? "none" : void 0
        },
        children: [kK.current && (0, UK.jsx)(vW, {
          draggedInfo: kK.current,
          toAddRef: mK
        }), kK.current && iw && (0, UK.jsx)(sW, {
          className: "DraggedInvenItemName",
          displayInfo: pv(kK.current),
          domRef: null
        }), !kK.current && ww && (0, UK.jsx)(sW, {
          displayInfo: ww,
          domRef: nK
        }), BK.current && kK.current && (0, UK.jsx)(jW, {
          info: BK.current,
          draggedInfo: kK.current
        }), DK.map((KK => (0, UK.jsx)(rw, {
          anim: KK,
          onComplete: MK
        }, KK.id))), (0, UK.jsx)(Na.b, {
          show: iK,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: fK,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: Ww(-1),
          pointerUp: Uw(-1),
          doGameplayStartStopOnShow: !0
        }), hK && (0, UK.jsxs)("div", {
          ref: bK,
          className: "EntireInventoryWrapper",
          children: [(0, UK.jsx)("div", {
            ref: rK,
            className: "InventoryAdOuter",
            children: (0, pA.m)() && (0, UK.jsx)(Da.b, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: rK
              },
              verticalAlign: "start",
              showing: iK && sK && !qK,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none",
              onFit: cK,
              onFilled: PK
            })
          }), (0, UK.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, UK.jsxs)("div", {
              className: VK()("Inventory", {
                WithGameButtons: gK.length > 0,
                WithPanelButtons: IK,
                WideChestOpen: HK
              }),
              children: [(0, UK.jsx)("div", {
                className: "InventoryFiller"
              }), (0, UK.jsx)(wW, {
                show: iK,
                buttons: gK
              }), (0, UK.jsxs)("div", {
                className: "InvenBody",
                children: [(0, UK.jsx)(YU, {
                  variation: XK,
                  canCraft: FK,
                  show: iK,
                  creativeMounted: CK,
                  specialItemRef: lK,
                  draggedInfo: kK.current,
                  getSetHovering: vw,
                  getPointerDownForIdx: Ww,
                  getPointerUpForIdx: Uw,
                  enchantingTablePosition: hw,
                  enchantingTableBlockName: bw,
                  selectedCraftable: Lw,
                  dispatchSelectedCraftable: KK => {
                    Hw(XK, KK)
                  },
                  creativeScrollDiv: OK,
                  creativeSearchVal: Dw,
                  setCreativeSearchVal: Jw,
                  creativeCategory: Mw,
                  setCreativeCategory: Ow,
                  onCraft: function(KK, wK) {
                    let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (Aw(), (KK || iK.length > 0) && JK((wK => {
                        const pK = [...wK],
                          aK = wK.filter((KK => "ingredient" === KK.kind)).length;
                        for (const KK of iK.slice(0, Math.max(0, 24 - aK))) pK.push({
                          id: Xw(),
                          ...KK,
                          to: KK.to
                        });
                        return KK && pK.push({
                          id: Xw(),
                          ...KK,
                          to: (0, EK.e)(KK.cr)
                        }), pK
                      })), null !== wK && oK) {
                      var pK;
                      const KK = jK.gameBridge.latest("inventory");
                      (0, zK.pb)(null === (pK = (0, EK.j)(KK, wK)) || void 0 === pK ? void 0 : pK.name) ? Ww(wK)({
                        button: 0,
                        shiftKey: !0
                      }): Qw(wK, KK.selectedSlot)
                    }
                  }
                }), (0, UK.jsx)(NU, {
                  draggedInfo: kK.current,
                  specialItemInfo: lK.current,
                  craftFlyAnims: DK,
                  getSetHovering: vw,
                  getPointerDownForIdx: Ww,
                  getPointerUpForIdx: Uw,
                  variation: XK,
                  canCraft: FK,
                  isNewSlot: KK => ZK.showNewItemIndicator && SK.isNew(KK)
                })]
              }), Ov && (0, UK.jsx)(Dv, {
                show: iK && !eK
              })]
            }), (0, UK.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, UK.jsx)("div", {
                ref: WK,
                className: "InventoryAd",
                children: (0, UK.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var fv = iK(1948);
    const ev = (0, AK.memo)((function(KK) {
      let {
        show: wK,
        onOpen: iK,
        onClose: pK
      } = KK;
      const aK = (0, AK.useRef)(0),
        XK = () => (0, fv.h)() && !(0, fv.t)() && aK.current <= 2;
      wK = XK() && wK;
      const VK = () => {
        aK.current++, pK()
      };
      (0, QK.f)("ctrlCrouchWithoutFullscreen", (() => {
        XK() && iK()
      })), (0, QK.f)("displaymodeFullscreenChange", (KK => {
        wK && KK && VK()
      }));
      const rK = "crazygames" === Za.siteUsed;
      return (0, UK.jsx)(Na.b, {
        close: VK,
        escDoesExit: !0,
        show: wK,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, UK.jsxs)(Ca.d, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, UK.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), rK && (0, UK.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, UK.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, UK.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!rK && (0, UK.jsx)(Ja.k, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, fv.A)(), VK()
              },
              children: (0, UK.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, UK.jsx)(Ja.R, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                VK()
              },
              children: (0, UK.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var ov = iK(3851),
      Fv = iK(3880),
      Zv = iK(3384),
      xv = iK(3931),
      yv = iK(3840),
      zv = iK(3842);

    function Sv(KK, wK) {
      return (0, xv.l)(!0, KK, wK) ? () => {
        !async function(KK) {
          await Zv.d.refresh();
          const {
            data: wK,
            failed: iK
          } = Zv.d.getState();
          if (null === wK || iK) return;
          const pK = Zv.d.getExclusion(KK);
          if ("blocked" === pK) return;
          const aK = null === pK;
          Fp.NotificationProvider.showCustomPopup({
            body: wK => {
              const iK = iK => ({
                text: yv.g[iK].text,
                onClick: () => {
                  wK(), (0, zv.f)(iK, KK, null)
                }
              });
              return (0, UK.jsx)(ir.j, {
                title: aK ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: KK
                  }
                },
                secondary: aK ? iK("ignore") : void 0,
                confirm: iK("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: wK
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(KK)
      } : null
    }
    iK(3867);
    const mv = (0, AK.memo)((function(KK) {
      let {
        show: wK,
        onOpen: iK,
        onClose: pK
      } = KK;
      const [aK, XK] = (0, AK.useState)(""), [VK, rK] = (0, AK.useState)(""), [WK, vK] = (0, AK.useState)(null), [sK, tK] = (0, AK.useState)(null), RK = (0, TK.k)("hiddenPlayerNames"), cK = {
        kind: "worldCodeLine",
        onSubmit: (KK, wK) => {
          pK(), jK.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: sK,
            policy: KK,
            details: wK
          })
        }
      }, PK = {
        kind: "player",
        shownPlayerName: (0, Br.g)(aK, RK),
        onSubmit: (KK, wK) => {
          pK(), (0, Fv.d)({
            playerId: VK,
            playerName: aK,
            chatMsgId: sK,
            policyId: KK,
            details: wK,
            onAccepted: Sv(aK, RK)
          })
        }
      };
      return (0, QK.f)("OpenReportMenu", (KK => {
        let {
          playerEId: wK,
          playerName: pK,
          EX: aK,
          serverChatMsgId: AK
        } = KK;
        rK(wK), XK(pK), vK(aK), tK(AK), iK()
      })), (0, UK.jsx)(Na.b, {
        show: wK,
        close: pK,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, UK.jsx)(Ca.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: wK && (0, UK.jsx)(ov.d, {
            reported: null === VK ? cK : PK,
            chatMessage: WK,
            inGame: !0,
            onCancel: pK
          })
        })
      })
    }));
    var Tv = iK(3933),
      Gv = iK(42469),
      Ev = iK(6135),
      kv = iK(3859);
    const lv = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      nv = (0, AK.memo)((function(KK) {
        var wK, iK;
        let {
          show: pK,
          onOpen: aK,
          onClose: XK
        } = KK;
        const {
          t: VK
        } = (0, gK.C)(), [rK, WK] = (0, AK.useState)(null), [vK, sK] = (0, AK.useState)(0), [tK, RK] = (0, AK.useState)(null);
        (0, QK.f)("OpenDiscordReportBox", (KK => {
          let {
            playerId: wK,
            policyId: iK
          } = KK;
          jK.gameBridge.send("requestDiscordReportKey", wK), RK((0, Tv.d)(iK)), WK(null), sK(0), aK()
        })), (0, QK.f)("setDiscordReportKey", WK);
        const cK = pK && null === rK;
        (0, AK.useEffect)((() => {
          if (!cK) return;
          const KK = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), WK({
              lp: null,
              np: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(KK)
          }
        }), [cK]);
        const PK = null !== (wK = null === rK || void 0 === rK ? void 0 : rK.lp) && void 0 !== wK ? wK : null,
          uK = null !== (iK = null === rK || void 0 === rK ? void 0 : rK.np) && void 0 !== iK ? iK : null;
        return (0, UK.jsx)(Na.b, {
          show: pK,
          close: XK,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, UK.jsx)(Ca.d, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, UK.jsxs)(ir.j, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === uK ? "report:discordReportDescription" : void 0,
              confirm: null === uK ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(Gv.e, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === uK ? "general:cancel" : "general:ok",
                onClick: XK
              },
              padStartsOn: "cancel",
              children: [null !== uK && (0, UK.jsx)(kv.c, {
                children: VK(lv[uK])
              }), null === uK && (0, UK.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, UK.jsx)(Ca.d, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== PK && void 0 !== PK ? PK : VK("report:loadingReportKey")
                }), (0, UK.jsx)(Ja.f, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    (0, Ev.h)(PK).then((() => {
                      sK(Date.now())
                    }), (KK => {
                      console.error("Failed to copy report key:", KK)
                    }))
                  },
                  disabled: Date.now() - vK < 1e3 || !PK,
                  children: Date.now() - vK < 1e3 ? VK("general:copied") : VK("general:copy")
                })]
              }), null === uK && null !== tK && (0, UK.jsx)(kv.c, {
                children: VK(tK.translationKey, tK.params)
              })]
            })
          })
        })
      })),
      Bv = {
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
      Ks = (0, AK.memo)((function(KK) {
        let {
          show: wK,
          onOpen: iK,
          onClose: pK
        } = KK;
        const [aK, XK] = (0, AK.useState)(null), VK = (0, AK.useRef)(0), rK = (0, AK.useRef)(null), {
          t: WK
        } = (0, gK.C)();
        (0, QK.f)("EditCustomLobbyBlock", (KK => {
          let {
            pos: wK
          } = KK;
          XK(wK), null !== wK && iK(), rK.current.scrollTo(0, VK.current)
        }));
        const vK = KK => {
          jK.gameBridge.send("setCustomLobbyBlock", {
            pos: aK,
            blockName: KK
          }), pK()
        };
        return (0, UK.jsx)(Na.b, {
          className: "CustomLobbyBlockEditorOuter",
          close: pK,
          escDoesExit: !0,
          show: wK,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, UK.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: rK,
            onScroll: () => {
              VK.current = rK.current.scrollTop
            },
            children: (0, UK.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(Bv).map((KK => {
                let [wK, iK] = KK;
                return (0, UK.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, UK.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: WK(wK)
                  }), (0, UK.jsx)(Ca.d, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(iK).map((KK => {
                      let [wK, {
                        tooltip: iK,
                        blocks: pK
                      }] = KK;
                      return (0, UK.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, UK.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [WK(wK), (0, UK.jsx)(Gr.b, {
                            hoverInfo: WK(iK),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, UK.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: pK.map((KK => (0, UK.jsx)(ws, {
                            blockName: KK,
                            selectBlock: vK
                          }, KK)))
                        })]
                      }, wK)
                    }))
                  })]
                }, wK)
              }))
            })
          })
        })
      })),
      ws = (0, AK.memo)((function(KK) {
        var wK;
        let {
          blockName: iK,
          selectBlock: pK
        } = KK;
        const aK = (0, cX.b)(iK),
          AK = null !== (wK = void 0 === aK ? void 0 : (0, PX.displayNameOf)(aK)) && void 0 !== wK ? wK : iK,
          XK = void 0 === aK ? void 0 : (0, PX.descriptionOf)(aK);
        return (0, UK.jsx)(Gr.d, {
          tooltipInner: (0, UK.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, UK.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, UK.jsx)(WK.b, {
                text: AK
              })
            }), XK && (0, UK.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, UK.jsx)(WK.b, {
                text: XK
              })
            })]
          }),
          children: (0, UK.jsx)(Ca.d, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            "data-click-sound": "on",
            onClick: () => pK(iK),
            children: (0, UK.jsx)(MK.e, {
              itemName: iK,
              amount: 1
            })
          })
        }, iK)
      }));
    var ps = iK(4725);

    function as() {
      const KK = (0, TK.k)("itemInfo");
      return (0, AK.useMemo)((() => function(KK) {
        return {
          getDefaultItemStat(wK, iK) {
            var pK;
            const aK = KK[wK];
            return "description" === iK ? null === aK || void 0 === aK ? void 0 : aK.description : null !== (pK = null === aK || void 0 === aK ? void 0 : aK.displayName) && void 0 !== pK ? pK : wK
          }
        }
      }(KK)), [KK])
    }
    const As = (0, AK.memo)((function(KK) {
        var wK, iK, pK, aK, XK, rK, WK, vK, sK, jK, tK, RK, cK, PK, uK, YK, qK, IK, LK, HK, hK, NK, bK;
        let {
          togglePointerLock: CK,
          show: DK,
          onOpen: JK,
          onClose: OK
        } = KK;
        const {
          t: fK
        } = (0, gK.C)(), eK = as(), FK = (0, AK.useRef)(null), ZK = (0, AK.useRef)(ps.d.MobHungerLevel.Hungry), xK = (0, AK.useRef)(null), yK = (0, oK.e)(), zK = (0, AK.useRef)(null), SK = (0, AK.useRef)(null), mK = FK.current;
        (0, AK.useEffect)((() => {
          if (!DK) return;
          const KK = tv.g.openPet(zK.current);
          return SK.current = KK, () => {
            KK.close(), SK.current = null
          }
        }), [DK]), (0, AK.useEffect)((() => {
          DK && mK && SK.current.show(function(KK) {
            var wK;
            let {
              mobType: iK,
              mobSettings: pK
            } = KK;
            return {
              mobType: iK,
              variation: null !== (wK = pK.variation) && void 0 !== wK ? wK : "default",
              metaInfo: pK.metaInfo,
              tamed: !(0, Uw.K)(pK.ownerDbId)
            }
          }(mK))
        }), [DK, mK]), (0, za.g)(DK), (0, AK.useEffect)((() => {
          const KK = () => {
            var KK;
            const wK = (0, na.B)(),
              iK = null === (KK = FK.current) || void 0 === KK ? void 0 : KK.mobSettings.petInfo.lastFedAt,
              pK = ps.d.getMobHungerLevel(iK, wK);
            if (pK !== ZK.current && (ZK.current = pK, yK()), xK.current) {
              const KK = ps.d.getNextStateAt(iK, wK);
              let pK = Math.floor((KK - wK) / 1e3),
                aK = "";
              if (pK > 3600) {
                aK += Math.floor(pK / 60 / 60).toString().padStart(2, "0"), aK += ":", pK %= 3600
              }
              const AK = pK % 60;
              aK += Math.floor(pK / 60).toString().padStart(2, "0"), aK += ":", aK += AK.toString().padStart(2, "0"), xK.current.textContent = aK
            }
          };
          KK();
          const wK = setInterval(KK, 250);
          return () => {
            clearInterval(wK)
          }
        }), [mK, yK]), (0, QK.f)("showPetUi", (KK => {
          let {
            mobType: wK,
            mobSettings: iK
          } = KK;
          FK.current = {
            mobType: wK,
            mobSettings: iK
          }, DK || JK()
        }));
        const TK = null === (wK = FK.current) || void 0 === wK ? void 0 : wK.mobSettings.health,
          GK = null === (iK = FK.current) || void 0 === iK ? void 0 : iK.mobSettings.maxHealth,
          EK = ps.d.getFriendshipLevelInfo(null !== (pK = null === (aK = FK.current) || void 0 === aK ? void 0 : aK.mobSettings.petInfo.friendshipPoints) && void 0 !== pK ? pK : 0);
        return (0, UK.jsx)(Na.b, {
          className: "PetUIOuter",
          close: OK,
          escDoesExit: !0,
          show: DK,
          togglePointerLock: CK,
          forcePointerUnlock: DK,
          globallyUniqueKey: "PetUI",
          children: (0, UK.jsx)("div", {
            className: "PetUI",
            children: (0, UK.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, UK.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, UK.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (XK = null === (rK = FK.current) || void 0 === rK ? void 0 : rK.mobSettings.name) && void 0 !== XK ? XK : "Your Pet"
                }), (0, UK.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: zK
                })]
              }), (0, UK.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, Uw.K)(null === (WK = FK.current) || void 0 === WK ? void 0 : WK.mobSettings.petInfo.friendshipPoints) && (0, UK.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, UK.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: fK("mobAiPlugin:friendshipTitle")
                  }), (0, UK.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: ps.d.getIconsFromFriendshipPoints(null !== (vK = FK.current.mobSettings.petInfo.friendshipPoints) && void 0 !== vK ? vK : 0).map(((KK, wK) => (0, UK.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, UK.jsx)(MK.e, {
                        itemName: KK,
                        amount: 1
                      })
                    }, wK)))
                  }), (0, UK.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, UK.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, UK.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${EK.totalPointsForNextLevel>0?Math.max(EK.pointsIntoCurrentLevel/EK.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, UK.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: ps.d.getFriendshipBarText(EK)
                      })]
                    })
                  })]
                }), (0, UK.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, UK.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: fK("mobAiPlugin:hungerTitle")
                  }), (0, UK.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: ps.d.hungerLevelIcons[ZK.current].map(((KK, wK) => (0, UK.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, UK.jsx)(MK.e, {
                        itemName: KK,
                        amount: 1
                      })
                    }, wK)))
                  }), (0, UK.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [fK(ps.d.hungerLevelTranslations[ZK.current].translationKey), ZK.current !== ps.d.MobHungerLevel.Starving && !(0, Uw.K)(null === (sK = FK.current) || void 0 === sK ? void 0 : sK.mobSettings.petInfo.lastFedAt) && (0, UK.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [fK("mobAiPlugin:nextFeedIn", {
                        state: fK(ps.d.hungerLevelTranslations[ZK.current + 1].translationKey)
                      }), ":", " ", (0, UK.jsx)("span", {
                        ref: xK
                      })]
                    })]
                  })]
                }), (0, UK.jsx)(Gr.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, UK.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: fK("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, UK.jsxs)("div", {
                    className: VK()("PetUIQuickStatsItem", {
                      Disabled: (0, Uw.K)(TK) || (0, Uw.K)(GK)
                    }),
                    children: [(0, UK.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, UK.jsx)(MK.e, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, UK.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, Uw.K)(TK) || (0, Uw.K)(GK) ? "" : (0, UK.jsxs)(UK.Fragment, {
                        children: [Math.ceil(TK), (0, UK.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(GK)]
                        })]
                      })
                    })]
                  })
                }), (0, UK.jsx)(Gr.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, UK.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: fK("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, UK.jsxs)("div", {
                    className: VK()("PetUIQuickStatsItem", {
                      Disabled: (0, Uw.K)(null === (jK = FK.current) || void 0 === jK ? void 0 : jK.mobSettings.attackDamage) || FK.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, UK.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, UK.jsx)(MK.e, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, UK.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (tK = FK.current) || void 0 === tK ? void 0 : tK.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, UK.jsx)(Gr.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, UK.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: fK("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, UK.jsxs)("div", {
                    className: VK()("PetUIQuickStatsItem", {
                      Disabled: (0, Uw.K)(null === (RK = FK.current) || void 0 === RK ? void 0 : RK.mobSettings.secondaryAttackDamage) || FK.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, UK.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, UK.jsx)(MK.e, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, UK.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (cK = FK.current) || void 0 === cK ? void 0 : cK.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, UK.jsx)(Gr.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, UK.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: fK("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, UK.jsxs)("div", {
                    className: VK()("PetUIQuickStatsItem", {
                      Disabled: (0, Uw.K)(null === (PK = FK.current) || void 0 === PK ? void 0 : PK.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, UK.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, UK.jsx)(MK.e, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, UK.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (uK = null === (YK = FK.current) || void 0 === YK || null === (qK = YK.mobSettings.baseRunningSpeed) || void 0 === qK ? void 0 : qK.toFixed(2)) && void 0 !== uK ? uK : ""
                    })]
                  })
                }), (0, UK.jsx)(Gr.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, UK.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: fK("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, UK.jsxs)("div", {
                    className: VK()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (IK = FK.current) || void 0 === IK ? void 0 : IK.mobSettings.metaInfo)
                    }),
                    children: [(0, UK.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, UK.jsx)(MK.e, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, UK.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (LK = FK.current) || void 0 === LK ? void 0 : LK.mobSettings.metaInfo) ? (0, UK.jsx)(dK.b, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, Uw.K)(null === (HK = FK.current) || void 0 === HK ? void 0 : HK.mobSettings.tameInfo) && (0, UK.jsxs)(UK.Fragment, {
                  children: [(0, UK.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, UK.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, UK.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, UK.jsx)(Vs, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: ps.d.feedTextColours[ps.d.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, UK.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, UK.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: FK.current.mobSettings.petInfo.superlikedFoodKnown ? (0, UK.jsx)(Xs, {
                            food: FK.current.mobSettings.petInfo.superlikedFood
                          }) : (0, UK.jsx)(Vs, {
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
                    }), (0, UK.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, UK.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, UK.jsx)(Vs, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: ps.d.feedTextColours[ps.d.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, UK.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (hK = FK.current.mobSettings.tameInfo.likedFoods) || void 0 === hK ? void 0 : hK.filter((KK => !FK.current.mobSettings.petInfo.superlikedFoodKnown || KK !== FK.current.mobSettings.petInfo.superlikedFood)).map((KK => (0, UK.jsx)(Xs, {
                          food: KK
                        }, KK)))
                      })]
                    }), (0, UK.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, UK.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, UK.jsx)(Vs, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: ps.d.feedTextColours[ps.d.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, UK.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (NK = FK.current.mobSettings.tameInfo.neutralFoods) || void 0 === NK ? void 0 : NK.map((KK => (0, UK.jsx)(Xs, {
                          food: KK
                        }, KK)))
                      })]
                    }), (0, UK.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, UK.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, UK.jsx)(Vs, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: ps.d.feedTextColours[ps.d.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, UK.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (bK = FK.current.mobSettings.tameInfo.dislikedFoods) || void 0 === bK ? void 0 : bK.map((KK => (0, UK.jsx)(Xs, {
                          food: KK
                        }, KK)))
                      })]
                    })]
                  }), FK.current.mobSettings.tameInfo.levelUpBonuses && (0, UK.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: ps.d.MAX_LEVEL + 1
                    }).map(((KK, wK) => {
                      const iK = wK;
                      if (0 === iK) return null;
                      const pK = FK.current.mobSettings.tameInfo.levelUpBonuses[iK],
                        aK = ps.d.getBonusDisplayInfo(eK, FK.current.mobSettings, FK.current.mobType, pK);
                      return (0, UK.jsxs)("div", {
                        className: VK()("PetUIFeedDropContainer", {
                          Selected: iK === ps.d.getFriendshipLevelInfo(FK.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, UK.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: iK
                          }).map(((KK, wK) => (0, UK.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, UK.jsx)(MK.e, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${iK}-${wK}`)))
                        }), (0, UK.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: aK && (0, UK.jsx)(Vs, {
                            icon: aK.icon,
                            displayName: aK.displayName,
                            description: aK.description
                          })
                        })]
                      }, iK)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      Xs = (0, AK.memo)((function(KK) {
        let {
          food: wK,
          includeDescription: iK = !1
        } = KK;
        const pK = as(),
          aK = pK.getDefaultItemStat(wK, "displayName"),
          AK = pK.getDefaultItemStat(wK, "description");
        return (0, UK.jsx)(Vs, {
          icon: wK,
          displayName: aK,
          description: iK ? AK : null
        })
      })),
      Vs = (0, AK.memo)((function(KK) {
        let {
          icon: wK,
          displayName: iK,
          description: pK,
          tintColor: aK,
          className: AK = "PetUIFoodItem"
        } = KK;
        return (0, UK.jsx)(Gr.d, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, UK.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, UK.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, UK.jsx)(WK.b, {
                text: iK
              })
            }), pK && (0, UK.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, UK.jsx)(WK.b, {
                text: pK
              })
            })]
          }),
          children: (0, UK.jsx)("div", {
            className: AK,
            children: (0, UK.jsx)(MK.e, {
              itemName: wK,
              amount: 1,
              tintColor: aK
            })
          })
        })
      }));
    var rs = iK(42934);

    function Qs(KK) {
      return "inventory" === KK
    }

    function Ws(KK) {
      return () => {
        Qw.h.toggleDialog(KK)
      }
    }

    function Us() {
      Qw.h.closeDialog()
    }
    const vs = {
        cantCrouchIfNotFullscreen: Ws("cantCrouchIfNotFullscreen"),
        makeReport: Ws("makeReport"),
        makeDiscordReport: Ws("makeDiscordReport"),
        editBook: Ws("editBook"),
        editNameTag: Ws("editNameTag"),
        inventory: () => {
          if (!jK.gameBridge.latest("localPlayerAlive")) return void jK.gameBridge.send("closeChest", null);
          const KK = Qw.h.topDialog();
          "inventory" === (null === KK || void 0 === KK ? void 0 : KK.menu) && null === KK.opt || Qw.h.toggleDialog("inventory")
        },
        writeOnBoard: Ws("writeOnBoard"),
        codeEditor: Ws("codeEditor"),
        customLobbyBlockEditor: Ws("customLobbyBlockEditor"),
        ironChestPasskeyInput: Ws("ironChestPasskeyInput"),
        petUi: Ws("petUi")
      },
      ss = (0, AK.memo)((function() {
        var KK, wK;
        const iK = (0, Qw.q)(),
          pK = null !== (KK = null === iK || void 0 === iK ? void 0 : iK.menu) && void 0 !== KK ? KK : null,
          aK = null !== (wK = null === iK || void 0 === iK ? void 0 : iK.opt) && void 0 !== wK ? wK : null,
          XK = (0, TK.k)("fullInventory"),
          VK = (0, RK.p)();
        return (0, AK.useEffect)((() => VK.whenShown((() => Qw.h.registerDialogGate((KK => ! function(KK, wK) {
          return KK && "ironChestPasskeyInput" === wK
        }(!jK.gameBridge.latest("localPlayerAlive"), KK)))))), [VK]), (0, QK.f)("appManagerUpdated|menuStack", (KK => {
          const wK = (0, Ww.N)(KK);
          null !== wK && (0, Vp.w)(Vp.e, {
            keepsMovement: Qs(wK.menu)
          })
        })), (0, AK.useEffect)((() => {
          null === pK && (0, Vp.s)(Vp.e)
        }), [pK]), (0, TK.c)("localPlayerAliveSet", (KK => {
          KK || function() {
            (0, bw.j)();
            const KK = Qw.h.topDialog();
            null !== KK && Cw.has(KK.menu) && Qw.h.closeDialog()
          }()
        })), (0, UK.jsxs)(UK.Fragment, {
          children: [(0, UK.jsx)(ga.j, {
            show: "clientGame" === pK
          }), (0, UK.jsx)(ev, {
            show: "cantCrouchIfNotFullscreen" === pK,
            onOpen: vs.cantCrouchIfNotFullscreen,
            onClose: Us
          }), (0, UK.jsx)(mv, {
            show: "makeReport" === pK,
            onOpen: vs.makeReport,
            onClose: Us
          }), (0, UK.jsx)(nv, {
            show: "makeDiscordReport" === pK,
            onOpen: vs.makeDiscordReport,
            onClose: Us
          }), (0, UK.jsx)(nQ, {
            show: "editBook" === pK,
            onOpen: vs.editBook,
            onClose: Us
          }), (0, UK.jsx)(TQ, {
            show: "editNameTag" === pK,
            onOpen: vs.editNameTag,
            onClose: Us
          }), XK && (0, UK.jsx)(dv, {
            show: "inventory" === pK,
            onOpen: vs.inventory,
            onClose: Us,
            variation: "inventory" === pK ? aK : null
          }), (0, UK.jsx)(LQ, {
            show: "inviteLink" === pK,
            onClose: Us,
            option: "inviteLink" === pK ? aK : null
          }), (0, UK.jsx)(Fr, {
            show: "retentionFeatures" === pK,
            onClose: Us
          }), (0, UK.jsx)(mQ, {
            show: "writeOnBoard" === pK,
            onOpen: vs.writeOnBoard,
            onClose: Us
          }), (0, UK.jsx)(rs.CodeEditor, {
            show: "codeEditor" === pK,
            onOpen: vs.codeEditor,
            onClose: Us,
            isLobbyCode: !1
          }), (0, UK.jsx)(Ks, {
            show: "customLobbyBlockEditor" === pK,
            onOpen: vs.customLobbyBlockEditor,
            onClose: Us
          }), (0, UK.jsx)(RW, {
            show: "ironChestPasskeyInput" === pK,
            onOpen: vs.ironChestPasskeyInput,
            onClose: Us
          }), (0, UK.jsx)(As, {
            togglePointerLock: !0,
            show: "petUi" === pK,
            onOpen: vs.petUi,
            onClose: Us
          })]
        })
      }));
    var ts = iK(7225),
      Rs = iK(6391);
    var cs = iK(6423);

    function Ps(KK, wK) {
      (0, AK.useLayoutEffect)((() => {
        let wK, iK;
        const pK = requestAnimationFrame((() => {
          iK = setTimeout((() => {
            iK = void 0;
            const pK = KK();
            wK = "function" === typeof pK ? pK : void 0
          }), 0)
        }));
        return () => {
          var KK;
          cancelAnimationFrame(pK), clearTimeout(iK), null === (KK = wK) || void 0 === KK || KK()
        }
      }), wK)
    }

    function us(KK, wK) {
      const iK = Math.max(1, Math.round(KK));
      return {
        width: Math.max(1, Math.round(iK * wK)),
        height: iK,
        fontSizePx: iK
      }
    }
    const Ys = [5, 5, 5],
      qs = [5, 4, 5],
      gs = [7, 4, 4, 4],
      Is = [6, 3.5, 3.5, 3.5];

    function Ls(KK) {
      return KK.reduce(((KK, wK) => KK + wK), 0)
    }

    function Hs(KK, wK, iK, pK, aK) {
      const AK = KK.getContext("2d");
      if (!AK) return null;
      const XK = wK.color,
        VK = wK.fontWeight,
        rK = wK.fontFamily;
      let QK = us(parseFloat(wK.fontSize) * (window.devicePixelRatio || 1), iK);
      const WK = () => {
        KK.width = QK.width, KK.height = QK.height, AK.fillStyle = XK, AK.textAlign = "center", AK.textBaseline = "middle", AK.font = `${VK} ${QK.fontSizePx}px ${rK}`, pK && (AK.strokeStyle = "black", AK.lineWidth = QK.fontSizePx / 6, AK.lineJoin = "round")
      };
      WK();
      const UK = function(KK, wK) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const iK = new ResizeObserver((KK => {
            var iK, pK;
            const aK = KK[KK.length - 1],
              AK = null === (iK = aK.devicePixelContentBoxSize) || void 0 === iK || null === (pK = iK[0]) || void 0 === pK ? void 0 : pK.blockSize,
              XK = null !== AK && void 0 !== AK ? AK : aK.contentRect.height * (window.devicePixelRatio || 1);
            XK > 0 && wK(XK)
          })),
          pK = () => {
            try {
              iK.observe(KK, {
                box: "device-pixel-content-box"
              })
            } catch {
              iK.observe(KK)
            }
          };
        pK();
        let aK = null;
        const AK = () => {
            XK(), iK.unobserve(KK), pK()
          },
          XK = () => {
            var KK, wK;
            null === (KK = aK) || void 0 === KK || KK.removeEventListener("change", AK), aK = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (wK = aK) || void 0 === wK || wK.addEventListener("change", AK)
          };
        return XK(), () => {
          var KK;
          iK.disconnect(), null === (KK = aK) || void 0 === KK || KK.removeEventListener("change", AK)
        }
      }(KK, (KK => {
        const wK = us(KK, iK);
        wK.width === QK.width && wK.height === QK.height && wK.fontSizePx === QK.fontSizePx || (QK = wK, WK(), aK())
      }));
      return {
        ctx: AK,
        reset: WK,
        fontSizePx: () => QK.fontSizePx,
        stop: UK
      }
    }

    function hs(KK) {
      var wK;
      null === (wK = KK.current) || void 0 === wK || wK.call(KK), KK.current = null
    }
    const Ns = (0, AK.memo)((function(KK) {
      let {
        show: wK,
        asText: iK,
        outlined: pK = !1
      } = KK;
      const aK = (0, AK.useRef)(null),
        XK = (0, AK.useRef)(null),
        VK = (0, AK.useRef)(null),
        rK = (0, AK.useRef)(null),
        QK = (0, AK.useRef)(null);
      (0, AK.useEffect)((() => () => {
        hs(QK)
      }), []);
      const WK = (0, RK.p)();
      return (0, AK.useEffect)((() => WK.whenShown((() => {
        let KK = 0,
          wK = 0,
          iK = performance.now(),
          pK = 0;
        const aK = (0, UV.fb)((() => {
          var aK, AK, XK;
          KK++, wK++;
          const QK = performance.now();
          if (QK - iK < 1e3) return;
          const WK = Math.round(KK / (QK - iK) * 1e3);
          if (VK.current = WK, null === (aK = rK.current) || void 0 === aK || aK.call(rK, WK), KK = 0, iK = QK, WK >= 55) return void(pK = 0);
          if (pK += 1, pK < 15) return;
          const UK = null !== (AK = qK.f.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== AK ? AK : 0,
            [vK, tK] = fa.e.get("minChunkAddDist");
          if (function(KK, wK) {
              const iK = jK.gameBridge.lookup("uL", null);
              return null !== iK && (iK.horizontal > KK || iK.vertical > wK)
            }(vK, tK) && (null !== (XK = qK.f.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== XK ? XK : 0) + 432e5 < Date.now() && UK < 3) {
            qK.f.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            Fp.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((KK => {
              "notificationTornDown" !== KK && (KK ? (jK.gameBridge.send("setChunkAddDistance", {
                horizontal: vK,
                vertical: tK
              }), qK.f.setItem("chunkHorizAddDist", vK), qK.f.setItem("chunkVertAddDist", tK), sK.m.OU("updatedChunkLoadDist"), qK.f.setItem("decreaseLoadDistPromptDeniedCount", 0)) : qK.f.setItem("decreaseLoadDistPromptDeniedCount", UK + 1))
            }))
          }
        }));
        let AK = performance.now();
        wK = 0;
        let XK = !document.hidden,
          QK = !1;

        function WK() {
          const KK = performance.now() - AK,
            iK = 1e3 * wK / KK;
          XK && !QK && Rs.c.setFps(iK, AK), wK = 0, AK = performance.now()
        }
        let UK = setInterval(WK, cs.d);

        function vK() {
          wK = 0, AK = performance.now(), clearInterval(UK), UK = setInterval(WK, cs.d)
        }

        function tK() {
          const KK = XK;
          XK = !document.hidden, !KK && XK && vK()
        }
        document.addEventListener("visibilitychange", tK);
        const RK = (0, sK.o)(da.H, (KK => {
          const wK = QK;
          QK = (0, da.M)(KK), wK && !QK && vK()
        }));
        return () => {
          aK(), document.removeEventListener("visibilitychange", tK), RK(), clearInterval(UK)
        }
      }))), [WK]), Ps((() => {
        if (iK) {
          hs(QK);
          const KK = document.createTextNode("");
          XK.current.appendChild(KK);
          const wK = function(KK) {
            return wK => {
              const iK = wK.toString();
              KK.data !== iK && (KK.data = iK)
            }
          }(KK);
          return rK.current = wK, null !== VK.current && wK(VK.current), () => {
            KK.remove(), rK.current = null
          }
        }
        if (!wK || rK.current) return;
        const KK = aK.current,
          AK = window.getComputedStyle(KK.parentElement),
          WK = Hs(KK, AK, 3, pK, (() => {
            var KK;
            null !== VK.current && (null === (KK = rK.current) || void 0 === KK || KK.call(rK, VK.current))
          }));
        if (!WK) return;
        hs(QK), QK.current = WK.stop;
        const {
          ctx: UK,
          reset: vK
        } = WK, sK = (0, Vi.isWebKit)(), jK = wK => {
          sK ? vK() : UK.clearRect(0, 0, KK.width, KK.height), pK && UK.strokeText(wK.toString(), KK.width / 2, KK.height / 2), UK.fillText(wK.toString(), KK.width / 2, KK.height / 2)
        };
        sK || KK.addEventListener("contextrestored", (() => {
          vK(), null !== VK.current && jK(VK.current)
        })), rK.current = jK, null !== VK.current && jK(VK.current)
      }), [wK, iK, pK]), (0, UK.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: wK ? "flex" : "none"
        },
        children: [(0, UK.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), iK && (0, UK.jsx)("span", {
          className: "FpsText",
          ref: XK
        }), !iK && (0, UK.jsx)("canvas", {
          className: "FpsCanvas",
          ref: aK,
          width: 48,
          height: 16
        })]
      })
    }));

    function bs(KK) {
      return Math.sign(KK) * Math.round(100 * Math.abs(KK))
    }

    function Cs(KK) {
      let {
        getCoordinates: wK,
        showChunkCoords: iK,
        columns: pK,
        outlined: aK
      } = KK;
      const XK = (0, AK.useRef)(null);
      return Ps((() => {
        const KK = XK.current,
          AK = window.getComputedStyle(KK.parentElement);
        let VK = !0,
          rK = null;
        const QK = Hs(KK, AK, Ls(pK), aK, (() => {
          var KK;
          VK = !0, null === (KK = rK) || void 0 === KK || KK()
        }));
        if (!QK) return;
        const {
          ctx: WK,
          reset: UK
        } = QK;
        let vK = 0,
          sK = 0,
          tK = 0,
          RK = 0,
          cK = 0,
          PK = 0;
        const uK = () => {
          VK = !0
        };
        document.fonts.load(WK.font).then(uK, uK);
        const YK = () => {
          UK(), uK()
        };
        KK.addEventListener("contextrestored", YK);
        const qK = (0, Vi.isWebKit)();
        let gK = performance.now();
        const IK = () => {
          var AK, XK, rK, YK, IK, LK;
          const HK = performance.now();
          qK && HK - gK >= 1e3 && (gK = HK, UK(), uK());
          const [hK, NK, bK] = wK(), CK = bs(hK), DK = bs(NK), JK = bs(bK);
          let MK = null;
          if (iK) {
            const KK = jK.gameBridge.lookup("localPos", null);
            MK = (0, Uw.U)(KK[0], KK[1], KK[2])
          }
          const OK = null !== (AK = null === (XK = MK) || void 0 === XK ? void 0 : XK[0]) && void 0 !== AK ? AK : 0,
            dK = null !== (rK = null === (YK = MK) || void 0 === YK ? void 0 : YK[1]) && void 0 !== rK ? rK : 0,
            fK = null !== (IK = null === (LK = MK) || void 0 === LK ? void 0 : LK[2]) && void 0 !== IK ? IK : 0;
          if (!VK && CK === vK && DK === sK && JK === tK && OK === RK && dK === cK && fK === PK) return;
          VK = !1, vK = CK, sK = DK, tK = JK, RK = OK, cK = dK, PK = fK;
          const eK = [(CK / 100).toFixed(2), (DK / 100).toFixed(2), (JK / 100).toFixed(2)];
          MK && eK.unshift(`${OK} ${dK} ${fK}`), WK.clearRect(0, 0, KK.width, KK.height);
          const oK = KK.height / 2;
          let FK = 0;
          const ZK = QK.fontSizePx();
          for (let KK = 0; KK < eK.length; KK++) {
            const wK = ZK * pK[KK];
            aK && WK.strokeText(eK[KK], FK + wK / 2, oK, wK), WK.fillText(eK[KK], FK + wK / 2, oK, wK), FK += wK
          }
        };
        rK = IK;
        const LK = (0, UV.lb)(IK);
        return () => {
          LK(), QK.stop(), KK.removeEventListener("contextrestored", YK)
        }
      }), [wK, iK, pK, aK]), (0, UK.jsx)("div", {
        className: "CoordinateUI",
        children: (0, UK.jsx)("canvas", {
          ref: XK,
          className: "CoordinateCanvas",
          width: 16 * Ls(pK),
          height: 16
        })
      })
    }
    const Ds = (0, AK.memo)((function(KK) {
        let {
          outlined: wK = !1
        } = KK;
        const iK = (0, AK.useCallback)((() => {
          const KK = jK.gameBridge.lookup("localPos", null);
          return [KK[0], KK[1], KK[2]]
        }), []);
        return (0, UK.jsx)(Cs, {
          getCoordinates: iK,
          showChunkCoords: !1,
          columns: wK ? qs : Ys,
          outlined: wK
        })
      })),
      Ms = (0, AK.memo)((function(KK) {
        let {
          outlined: wK = !1
        } = KK;
        const iK = (0, AK.useCallback)((() => {
          const KK = jK.gameBridge.lookup("localPos", null),
            wK = tW.k.TU;
          let iK = KK[0] % wK,
            pK = KK[1] % wK,
            aK = KK[2] % wK;
          return iK < 0 && (iK += wK), pK < 0 && (pK += wK), aK < 0 && (aK += wK), [iK, pK, aK]
        }), []);
        return (0, UK.jsx)(Cs, {
          getCoordinates: iK,
          showChunkCoords: !0,
          columns: wK ? Is : gs,
          outlined: wK
        })
      }));
    var Os = iK(3008),
      ds = iK(1983);
    const fs = (0, AK.memo)((function() {
      const KK = (0, YK.d)("maxAuraLevel");
      return 0 === KK ? null : (0, UK.jsx)(es, {
        maxLevel: KK
      })
    }));

    function es(KK) {
      let {
        maxLevel: wK
      } = KK;
      const iK = (0, YK.d)("auraPerLevel"),
        pK = (0, AK.useRef)(iK);
      pK.current = iK;
      const [aK, XK] = (0, AK.useState)((() => {
        var KK;
        return null !== (KK = jK.gameBridge.latest("aura")) && void 0 !== KK ? KK : void 0
      })), [VK, rK] = (0, AK.useState)((() => YW(aK, iK, wK))), [QK, WK] = (0, AK.useReducer)((KK => KK + 1), 0), vK = (0, AK.useRef)(null), sK = (0, AK.useRef)([]), tK = (0, AK.useRef)({
        width: 0,
        level: 0
      }), RK = (0, AK.useRef)(null), cK = (0, AK.useRef)(null), PK = (0, AK.useRef)(!1);

      function uK() {
        clearTimeout(cK.current), clearTimeout(RK.current), cK.current = null, RK.current = null, sK.current = [], tK.current = {
          width: 0,
          level: 0
        }, PK.current = !0, XK(void 0), rK(0)
      }

      function qK(KK) {
        cK.current && clearTimeout(cK.current), cK.current = setTimeout((() => {
          const iK = PK.current ? void 0 : aK;
          PK.current = !1;
          const AK = pK.current,
            VK = uW(KK, AK);
          if (null === VK) return cK.current = null, void XK(KK);
          const rK = Math.floor(iK / AK),
            QK = YW(KK, AK, wK);
          KK > iK && pW.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), VK > rK ? (VK % 5 === 0 && pW.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), WK(), sK.current.push({
            width: 100,
            level: rK
          })) : VK < rK && sK.current.push({
            width: 0,
            level: rK
          }), KK === iK && VK === rK || sK.current.push({
            width: QK,
            level: VK
          }), XK(KK), IK()
        }), 50)
      }(0, AK.useEffect)((() => () => {
        LK(), clearTimeout(cK.current), cK.current = null
      }), []), (0, TK.c)("aura", (KK => {
        null !== KK ? qK(KK) : uK()
      }));
      const gK = (0, AK.useRef)(qK);

      function IK() {
        if (null !== RK.current) return;
        if (0 === sK.current.length) return;
        const {
          width: KK,
          level: wK
        } = sK.current.shift();
        let iK;
        if (wK !== tK.current.level && wK > tK.current.level !== KK > tK.current.width) {
          const pK = wK > tK.current.level;
          iK = pK ? KK : 100 - KK, vK.current.style.transition = "none", vK.current.style.width = pK ? "0%" : "100%", vK.current.offsetWidth
        } else iK = Math.abs(KK - tK.current.width);
        const pK = 100 * iK / 20;
        vK.current.style.transition = `width ${pK}ms linear`, rK(KK), tK.current = {
          width: KK,
          level: wK
        }, sK.current.length > 0 && (RK.current = setTimeout((() => {
          RK.current = null, IK()
        }), pK))
      }

      function LK() {
        clearTimeout(RK.current), RK.current = null, sK.current = []
      }
      gK.current = qK, (0, AK.useEffect)((() => (0, UX.j)((() => {
        uK();
        const KK = jK.gameBridge.latest("aura");
        null !== KK && gK.current(KK)
      }))), []);
      const HK = uW(aK, iK),
        NK = null !== HK;
      return (0, AK.useLayoutEffect)((() => {
        if (LK(), !NK) return;
        const KK = YW(aK, iK, wK);
        tK.current = {
          width: KK,
          level: HK
        }, rK(KK)
      }), [NK]), (0, hK.e)(), NK ? (0, UK.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, UK.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, UK.jsx)(ds.c, {
            showSignal: QK,
            particleElement: (0, UK.jsx)("img", {
              src: (0, oQ.f)("glint"),
              alt: ""
            })
          }), (0, UK.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, oQ.f)("glint"),
            alt: "aura"
          }), (0, UK.jsx)("div", {
            className: "AuraBarLabelText",
            children: HK
          })]
        }), (0, UK.jsx)(Ca.d, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, UK.jsx)("div", {
            ref: vK,
            className: "AuraBarBackground",
            style: {
              width: `${VK}%`
            }
          })
        })]
      }) : null
    }
    var os = iK(6116);

    function Fs(KK) {
      KK.timed && (KK.endedAnimation = KK.timed.animation, KK.timed = null)
    }
    const Zs = (0, AK.memo)((function() {
      const KK = (0, AK.useRef)(null),
        wK = (0, AK.useRef)(null),
        iK = (0, AK.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, QK.f)("middleScreenBarInitiate", (KK => {
        var pK;
        let {
          duration: aK,
          gX: AK,
          horizBarRemOffset: XK
        } = KK;
        const VK = iK.current;
        Fs(VK);
        const rK = wK.current;
        if (!(aK >= 0) || !rK) return;
        null === (pK = VK.endedAnimation) || void 0 === pK || pK.cancel(), VK.endedAnimation = null;
        const QK = rK.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: aK,
          fill: "forwards"
        });
        VK.timed = {
          gX: AK,
          horizBarRemOffset: XK,
          animation: QK
        }
      })), (0, QK.f)("middleScreenBarRemove", (() => {
        Fs(iK.current)
      })), (0, AK.useEffect)((() => {
        const pK = iK.current;
        let aK = Number.NaN,
          AK = Number.NaN,
          XK = Number.NaN;
        return (0, UV.eb)((() => {
          var iK, VK, rK, QK;
          const WK = KK.current,
            UK = wK.current;
          if (!WK || !UK) return;
          null !== (iK = pK.timed) && void 0 !== iK && iK.gX && "finished" === pK.timed.animation.playState && Fs(pK), null === (VK = pK.endedAnimation) || void 0 === VK || VK.cancel(), pK.endedAnimation = null;
          let vK = pK.timed ? 1 : 0;
          if (!pK.timed) {
            const KK = jK.gameBridge.lookup("momentumFrac", null);
            vK = KK > 0 ? 1 : 0, KK !== XK && (XK = KK, UK.style.transform = `scaleX(${KK})`)
          }
          const sK = null !== (rK = null === (QK = pK.timed) || void 0 === QK ? void 0 : QK.horizBarRemOffset) && void 0 !== rK ? rK : 0;
          sK === aK && vK === AK || (aK = sK, AK = vK, WK.style.transform = `translateX(calc(-50% + ${sK}rem)) scaleX(${vK})`)
        }))
      }), []), (0, UK.jsx)("div", {
        className: "MiddleScreenBar",
        ref: KK,
        children: (0, UK.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: wK
        })
      })
    }));
    var xs = iK(8056),
      ys = iK(6349);

    function zs() {
      const {
        t: KK
      } = (0, gK.C)(), wK = (0, QK.i)("serverUpdating", null), iK = (0, ys.e)(250, null !== wK);
      return null === wK || iK - wK > 3e4 ? null : (0, UK.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, UK.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: KK("updateWaiting:updatingIn", {
            countdown: (0, xs.q)(wK - iK)
          })
        }), (0, UK.jsx)("div", {
          children: KK("updateWaiting:bringYouBack")
        })]
      })
    }
    var Ss = iK(43076),
      ms = iK(2735),
      Ts = iK(2720);
    const Gs = [{
        translationKey: "general:interact"
      }],
      Es = (0, AK.memo)((function() {
        var KK;
        const wK = (0, YK.d)("crosshairText"),
          {
            interactPrompt: iK,
            blockText: pK,
            neededTool: aK
          } = (0, TK.k)("crosshairTarget"),
          {
            isTouchScreen: XK
          } = (0, uK.t)(["isTouchScreen"]),
          VK = (0, kK.A)(),
          rK = (0, ms.e)("alt-fire");
        (0, AK.useEffect)((() => {
          jK.gameBridge.send("setCrosshairInteractPrompt", !XK || VK ? "key" : "touch")
        }), [XK, VK]);
        const [vK, sK] = (0, AK.useReducer)((KK => KK + 1), 0);
        (0, QK.f)("customBindingsChanged", sK);
        const tK = null !== iK && (VK && null !== rK || !XK && null !== (0, eQ.r)("alt-fire"));
        let RK = null;
        null !== pK ? RK = pK : null !== wK && "" !== wK ? RK = wK : null !== aK && (RK = [{
          icon: aK,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const cK = (0, AK.useRef)(null),
          PK = JSON.stringify(tK ? null !== (KK = iK.label) && void 0 !== KK ? KK : Gs : RK);
        var qK;
        return (0, va.e)(tK || !!RK, cK, PK), tK ? (0, UK.jsxs)("div", {
          ref: cK,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, UK.jsx)(Ts.c, {
            noaAction: "alt-fire"
          }), (0, UK.jsx)(WK.b, {
            text: null !== (qK = iK.label) && void 0 !== qK ? qK : Gs
          })]
        }) : RK ? (0, UK.jsx)("div", {
          ref: cK,
          className: "CrosshairText SmallTextBold",
          children: (0, UK.jsx)(WK.b, {
            text: RK
          })
        }) : null
      }));
    var ks = iK(6118);
    const ls = (0, AK.memo)((function() {
      var KK;
      const {
        interactPrompt: wK
      } = (0, TK.k)("crosshairTarget"), {
        menuStack: iK
      } = (0, uK.t)(["menuStack"]), pK = (0, QK.i)("aimingOverlay", "none"), aK = (0, Dw.l)(), AK = (0, ks.c)();
      return null === wK || iK.length > 0 || "sniper" === pK || aK || AK ? null : (0, UK.jsx)(ns, {
        label: null !== (KK = wK.label) && void 0 !== KK ? KK : Gs
      })
    }));

    function ns(KK) {
      let {
        label: wK
      } = KK;
      const iK = (0, hp.s)(Si.d.Interact, !1);
      return (0, AK.useEffect)((() => (sK.m.OU(jw.z), () => {
        sK.m.OU(jw.z)
      })), []), (0, UK.jsx)("div", {
        ref: iK,
        className: "TouchInteractHit",
        children: (0, UK.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, UK.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, UK.jsx)(dK.b, {
              name: "hand-back-point-up"
            })
          }), (0, UK.jsx)(WK.b, {
            text: wK
          })]
        })
      })
    }
    var Bs = iK(39664),
      Kj = iK(2480),
      wj = iK(39677);
    const ij = "ScreenshotMode";
    let pj = [];
    const aj = new Set;

    function Aj(KK) {
      pj = KK;
      for (const wK of aj) wK(KK)
    }
    const Xj = (0, AK.memo)((function() {
      const {
        screenshotMode: KK,
        isTouchScreen: wK,
        menuStack: iK
      } = (0, uK.t)(["screenshotMode", "isTouchScreen", "menuStack"]), pK = iK.length > 0, aK = (0, TK.k)("localPlayerAlive");
      return (0, AK.useEffect)((() => {
        !KK || !pK && wK && aK || (0, Bs.g)()
      }), [KK, pK, wK, aK]), (0, AK.useEffect)((() => Bs.g), []), (0, AK.useEffect)((() => {
        if (KK) return document.documentElement.classList.add(ij), (0, mi.g)(yi.u.ScreenshotMode, yi.u.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(ij), (0, mi.g)(yi.u.ScreenshotMode, 0, "screenshotMode")
        }
      }), [KK]), KK ? (0, Vr.createPortal)((0, UK.jsx)(Vj, {}), (0, tr.f)()) : null
    }));

    function Vj() {
      const {
        t: KK
      } = (0, gK.C)(), [wK, iK] = (0, AK.useState)(!1), [pK, aK] = (0, AK.useState)(0), [XK, VK] = (0, AK.useState)(null), rK = function() {
        const [KK, wK] = (0, AK.useState)(pj);
        return (0, AK.useEffect)((() => (aj.add(wK), wK(pj), () => {
          aj.delete(wK)
        })), []), KK
      }(), QK = (0, AK.useRef)(), WK = (0, AK.useRef)(!1);
      (0, AK.useEffect)((() => () => {
        clearTimeout(QK.current)
      }), []);
      const vK = KK => {
          clearTimeout(QK.current), VK(KK), KK && (QK.current = setTimeout((() => {
            VK(null)
          }), 2e3))
        },
        sK = (wK, iK) => {
          switch (wK) {
            case "saved":
              vK(KK("screenshotMode:saved"));
              break;
            case "denied":
              vK(KK("screenshotMode:denied"));
              break;
            case "needsTap":
              pj.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), vK(KK("screenshotMode:saveWaitingFirst"))) : Aj([...pj, iK])
          }
        },
        jK = wK => {
          console.error("Screenshot mode: the photo wasn't saved", wK), vK(KK(wK instanceof Bs.c ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, UK.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, UK.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, UK.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), pK > 0 && (0, UK.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, pK), (0, UK.jsx)(Ca.d, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": KK("screenshotMode:back"),
          onClick: Bs.g,
          children: (0, UK.jsx)(dK.b, {
            name: "arrow-left"
          })
        }), (0, UK.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": KK("screenshotMode:takePhoto"),
          "aria-busy": wK,
          onClick: () => {
            (async () => {
              if (!wK) {
                iK(!0), vK(null);
                try {
                  const KK = await (0, Bs.j)();
                  aK((KK => KK + 1)), sK(await (0, wj.g)(KK), KK)
                } catch (KK) {
                  jK(KK)
                } finally {
                  iK(!1)
                }
              }
            })()
          },
          children: (0, UK.jsx)(dK.b, {
            name: "camera-alt"
          })
        }), null !== XK ? (0, UK.jsx)(Ca.d, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: XK
        }) : rK.length > 0 && (0, UK.jsxs)(Ca.d, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (WK.current) return;
            WK.current = !0;
            const [KK] = pj;
            Aj(pj.slice(1));
            const wK = wK => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", wK), (0, Kj.d)(KK, KK.name), sK("saved", KK)
            };
            (0, wj.h)(KK).then((iK => {
              "needsTap" === iK ? wK(iK) : sK(iK, KK)
            }), wK).catch(jK).finally((() => {
              WK.current = !1
            }))
          },
          children: [(0, UK.jsx)(dK.b, {
            name: "image"
          }), KK("screenshotMode:savePhoto"), rK.length > 1 && ` (${rK.length})`]
        })]
      })
    }
    var rj = iK(8611),
      Qj = iK(8683);
    const Wj = (0, AK.forwardRef)((function(KK, wK) {
        let {
          text: iK,
          className: pK,
          children: aK
        } = KK;
        return iK.hasText ? (0, UK.jsx)("div", {
          ref: wK,
          className: VK()("HudTextPanel", pK, {
            NoBackground: !iK.showBackground
          }),
          children: null !== aK && void 0 !== aK ? aK : (0, UK.jsx)(WK.b, {
            text: iK.content
          })
        }) : null
      })),
      Uj = (0, AK.memo)((function() {
        const KK = (0, YK.l)("middleTextTop"),
          [wK, iK] = (0, AK.useState)(null),
          pK = (0, UA._)(wK);
        return KK.hasText ? (0, UK.jsx)("div", {
          className: VK()("MiddleTextTopContainer", {
            MiddleTextTopBelow: pK
          }),
          children: (0, UK.jsx)(Wj, {
            ref: iK,
            className: "MiddleTextTop",
            text: KK
          })
        }) : null
      }));
    var vj = iK(140),
      sj = iK(7776);
    const jj = (0, AK.memo)((function() {
      const {
        t: KK
      } = (0, gK.C)(), [wK, iK] = (0, AK.useState)(!1), pK = (0, AK.useRef)(!1), aK = function(KK) {
        let {
          gameNameWithVariation: wK,
          lobbyName: iK
        } = KK;
        if ((0, vj.l)(wK)) return "customGame";
        if ((0, WQ.w)(iK)) return "lobby";
        return null
      }((0, TK.k)("connectedGame"));
      if (!aK || wK) return null;
      const XK = sj.e[aK];
      return (0, UK.jsx)(Gr.d, {
        tooltipInner: (0, UK.jsx)("div", {
          children: KK(XK.reportButtonTooltip)
        }),
        children: (0, UK.jsx)("div", {
          children: (0, UK.jsx)(Ja.X, {
            onClick: () => {
              pK.current || (pK.current = !0, (0, sj.h)(XK).then((KK => {
                null !== KK && void 0 !== KK && KK.selectedPolicyId && (jK.gameBridge.send("reportLobbyOrGame", {
                  target: aK,
                  policy: KK.selectedPolicyId,
                  details: KK.vr
                }), iK(!0))
              })).finally((() => {
                pK.current = !1
              })))
            }
          })
        })
      })
    }));
    var tj = iK(39872);
    const Rj = (0, AK.memo)((function(KK) {
      let {
        logoFace: wK
      } = KK;
      const {
        t: iK
      } = (0, gK.C)(), {
        userContext: pK,
        isUserContextUpdating: aK
      } = (0, Ea.c)(), {
        lobbyName: XK,
        shownLobbyName: VK
      } = (0, TK.k)("connectedGame"), rK = (0, tj.e)(), [QK, WK] = (0, AK.useState)(null);
      return (0, AK.useEffect)((() => {
        aK || lV.e.getFavouriteLobbies(pK).then((KK => {
          console.log("Got favourite lobbies", KK), WK(KK)
        }))
      }), [aK, pK]), (0, UK.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, UK.jsxs)("div", {
          className: "InGameHeaderLogo",
          "data-click-sound": "on",
          onMouseDown: KK => {
            KK.stopPropagation(), KK.preventDefault()
          },
          onClick: () => {
            Qw.h.toggleFromKey(Ww.J)
          },
          children: [wK && (0, UK.jsx)(dr.e, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, UK.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, UK.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === rK && (0, UK.jsx)(dr.e, {}), rK]
        }), (0, UK.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, UK.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: VK
        }), (0, WQ.w)(XK) && (0, UK.jsx)(Gr.d, {
          tooltipInner: (0, UK.jsx)("div", {
            children: iK(null !== QK && QK.includes(XK) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, UK.jsx)("div", {
            children: (0, UK.jsx)(Ja.x, {
              isLiked: null !== QK && QK.includes(XK),
              onClick: () => {
                try {
                  if (!QK) return;
                  QK.includes(XK) ? (lV.e.unfavouriteLobby(pK, XK).catch((KK => {
                    console.error("Failed to favourite lobby", KK)
                  })), WK(QK.filter((KK => KK !== XK)))) : (lV.e.favouriteLobby(pK, XK).catch((KK => {
                    console.error("Failed to favourite lobby", KK)
                  })), WK([...QK, XK]))
                } catch (KK) {
                  console.error("Failed to like lobby", KK)
                }
              },
              isLoading: null === QK
            })
          })
        }), (0, UK.jsx)(jj, {})]
      })
    }));
    var cj = iK(5279),
      Pj = iK(4981);

    function uj(KK) {
      let {
        hudId: wK,
        glyph: iK,
        name: pK,
        noaAction: aK,
        analyticsClick: AK,
        onClick: XK,
        touchPressOn: rK = "pointerup",
        cameraKeeper: QK = !1,
        clickSound: WK,
        children: vK
      } = KK;
      const {
        isTouchScreen: sK
      } = (0, uK.t)(["isTouchScreen"]);
      return (0, UK.jsxs)(Ja._, {
        className: VK()("LeftMenuButton", null !== wK && jw.s[wK]),
        title: pK,
        analyticsClick: AK,
        showPress: !0,
        touchPressOn: rK,
        cameraKeeper: QK && sK,
        clickSound: WK,
        focusOnClick: !1,
        onClick: XK,
        children: [iK, (0, UK.jsx)("span", {
          className: "VisuallyHidden",
          children: pK
        }), vK && (0, UK.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: vK
        }), null !== aK && !sK && (0, UK.jsx)(Ts.c, {
          className: "LeftMenuButtonKey",
          noaAction: aK,
          padHidesKey: !0
        })]
      })
    }
    const Yj = (0, AK.memo)((function(KK) {
        let {
          showChat: wK
        } = KK;
        const {
          isTouchScreen: iK
        } = (0, uK.t)(["isTouchScreen"]), pK = (0, Qw.o)(), aK = (0, Jw.d)(), XK = (0, Pj.s)(), {
          t: rK
        } = (0, gK.C)(), QK = (0, zV.o)((0, sp.c)().hudElements, !0).join(), WK = !iK || ((0, Ww.n)(pK) || !(0, Ww.f)(pK)) && !aK, vK = (0, AK.useRef)(!1);
        if ((0, AK.useLayoutEffect)((() => {
            if (iK && "" !== QK) return sK.m.OU(jw.z), () => {
              sK.m.OU(jw.z)
            }
          }), [iK, QK, WK, wK]), !WK) return null;
        const jK = (0, UK.jsx)(uj, {
          hudId: "settings",
          glyph: (0, UK.jsx)(dr.e, {
            showFace: !0,
            faceHat: !1,
            loading: !1
          }),
          name: rK("general:menu"),
          noaAction: "OpenSettings",
          cameraKeeper: !0,
          onClick: () => {
            Qw.h.toggleFromKey(Ww.J)
          }
        });
        return (0, UK.jsxs)("div", {
          className: VK()("LeftMenuButtons", {
            WithTitleBar: !iK
          }),
          "data-holds-camera-keeper": iK ? "" : void 0,
          onPointerDownCapture: () => {
            vK.current = (0, bi.d)()
          },
          children: [iK && jK, !iK && (0, UK.jsxs)("div", {
            className: "LeftMenuTitleBar",
            children: [jK, (0, UK.jsx)(Rj, {
              logoFace: !1
            })]
          }), iK && wK && (0, UK.jsx)(uj, {
            hudId: "menuChat",
            glyph: (0, UK.jsx)(dK.b, {
              name: "comment-dots"
            }),
            name: rK("general:chat"),
            noaAction: null,
            onClick: () => {
              vK.current || (0, bi.m)()
            }
          }), iK && Vi.featureFlags.useSocialFeatures && (0, UK.jsx)(uj, {
            hudId: "social",
            glyph: (0, UK.jsx)(dK.b, {
              name: "user-group"
            }),
            name: rK("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              Qw.h.openPage(SK.q.SOCIAL)
            },
            children: (0, UK.jsx)(cj.e, {})
          }), (0, UK.jsx)(uj, {
            hudId: "perspective",
            glyph: (0, UK.jsx)(dK.b, {
              name: "video"
            }),
            name: rK("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            clickSound: "off",
            onClick: KK => {
              (0, zi.i)(yi.t.Pov, KK.nativeEvent)
            }
          }), (0, UK.jsx)(uj, {
            hudId: "emotes",
            glyph: (0, UK.jsx)(dK.b, {
              name: Pj.j.icon
            }),
            name: rK("general:emotes"),
            noaAction: Pj.j.noaAction,
            onClick: Pj.j.open
          }), !iK && XK.map((KK => (0, UK.jsx)(uj, {
            hudId: null,
            glyph: (0, UK.jsx)(dK.b, {
              name: KK.icon
            }),
            name: rK("general:invite"),
            noaAction: KK.noaAction,
            onClick: KK.open
          }, KK.id)))]
        })
      })),
      qj = (0, AK.memo)((function() {
        const KK = (0, YK.b)();
        return (0, UK.jsx)(UK.Fragment, {
          children: KK.map(((KK, wK) => (0, UK.jsx)(Wj, {
            className: "HeaderChip",
            text: KK
          }, wK)))
        })
      }));
    var gj = iK(39686);
    const Ij = (0, AK.memo)((function(KK) {
      let {
        position: wK
      } = KK;
      return (0, fi.b)("experimentalNewHud") ? (0, UK.jsx)(Lj, {
        position: wK
      }) : null
    }));

    function Lj(KK) {
      let {
        position: wK
      } = KK;
      const {
        clientEscMenuOptions: iK,
        sessionReplayRecording: pK,
        isTouchScreen: aK
      } = (0, uK.t)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), AK = (0, YK.h)("hideCoordinates"), {
        t: XK
      } = (0, gK.C)();
      return (0, gj.h)(iK, aK) !== wK ? null : (0, UK.jsxs)("div", {
        className: VK()("HudInfo", {
          TopLeft: "topLeft" === wK,
          TopRight: "topRight" === wK,
          BottomLeft: "bottomLeft" === wK,
          Hotbar: "hotbar" === wK,
          Touch: aK
        }),
        children: [(0, UK.jsx)("div", {
          className: VK()("HudInfoSegment", {
            Hidden: !iK.showFPS
          }),
          children: (0, UK.jsx)(Ns, {
            show: iK.showFPS,
            asText: pK,
            outlined: !0
          })
        }), !AK && iK.showCoordinates && (0, UK.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": XK("hudInfo:worldPosition"),
          children: [(0, UK.jsx)(dK.b, {
            name: "globe"
          }), (0, UK.jsx)(Ds, {
            outlined: !0
          })]
        }), !AK && iK.showChunkCoordinates && (0, UK.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": XK("hudInfo:chunk"),
          children: [(0, UK.jsx)(dK.b, {
            name: "grid-2"
          }), (0, UK.jsx)(Ms, {
            outlined: !0
          })]
        }), (0, UK.jsx)("div", {
          className: "HudInfoChips",
          children: (0, UK.jsx)(qj, {})
        })]
      })
    }
    const Hj = (0, AK.memo)((function(KK) {
      let {
        showChat: wK
      } = KK;
      const {
        isTouchScreen: iK
      } = (0, uK.t)(["isTouchScreen"]), pK = (0, AK.useRef)(null), aK = (0, AK.useRef)(null), XK = (0, AK.useRef)(null);
      return (0, AK.useLayoutEffect)((() => {
        const KK = (0, UA.eb)(pK.current, document.documentElement, UA.i),
          wK = (0, UA.eb)(aK.current, XK.current, "--chat-column-height");
        return () => {
          KK(), wK()
        }
      }), []), (0, UK.jsxs)(UK.Fragment, {
        children: [(0, UK.jsxs)("div", {
          className: UA.s,
          ref: pK,
          "data-holds-camera-keeper": iK ? "" : void 0,
          children: [iK && (0, UK.jsx)(Rj, {
            logoFace: !1
          }), (0, UK.jsx)(Yj, {
            showChat: wK
          })]
        }), (0, UK.jsx)("div", {
          className: "TopLeftElements",
          ref: aK,
          "data-holds-camera-keeper": "",
          children: (0, UK.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: wK && (0, UK.jsx)(Zi, {})
          })
        }), (0, UK.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: XK,
          children: (0, UK.jsx)(Ij, {
            position: "topLeft"
          })
        })]
      })
    }));
    var hj = iK(13799),
      Nj = iK(43094),
      bj = iK(11011),
      Cj = iK(43097),
      Dj = iK(39760),
      Jj = iK(4738),
      Mj = iK(4184),
      Oj = iK(4218),
      dj = iK.n(Oj);
    const fj = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      ej = "EV_boolean",
      oj = "EV_double",
      Fj = "EV_string",
      Zj = "EV_doubleArr",
      xj = "EV_armour",
      yj = "EV_other",
      zj = "EV_cosmetics",
      Sj = "OEV_boolean",
      mj = "OEV_int",
      Tj = "OEV_double",
      Gj = "OEV_string",
      Ej = "OEV_stringArr",
      kj = "OEV_meshScaling",
      lj = "IV_int",
      nj = "IV_string",
      Bj = "IV_doubleArr",
      Kt = "IV_double",
      wt = "HV_int",
      it = "HV_slots",
      pt = "EnvV_string",
      At = "EnvV_double",
      Xt = "EnvV_doubleArr",
      Vt = "EnvV_boolean",
      rt = {
        type: Fj,
        name: Fj,
        position: Zj,
        rotation: Zj,
        scale: oj,
        speed: oj,
        jumping: ej,
        crouching: ej,
        cameraPitch: oj,
        armSwinging: ej,
        heldItemName: Fj,
        heldItemEnchantmentTier: Fj,
        pose: Fj,
        followingEId: Fj,
        ridingVehicleEId: Fj,
        leaderboardTop: Fj,
        meshKind: Fj,
        meshOpts: Fj,
        followingOffset: Zj,
        shouldMatchFollowingEntityRotation: ej,
        meshOffset: Zj,
        baseRenderHeading: oj,
        armour: xj,
        Jv: yj,
        playerCustomisations: zj,
        variation: Fj,
        metaInfo: Fj,
        soundName: Fj,
        volume: oj,
        refDistance: oj,
        maxHearDist: oj,
        rate: oj,
        aiState: Fj,
        meshAttachments: Fj,
        meshParticleSystems: Fj,
        breaking: Fj
      },
      Qt = {
        opacity: Tj,
        zIndex: mj,
        overlayColour: Gj,
        canSee: Sj,
        meshScaling: kj,
        nameTagInfo: Gj,
        multilineTextBox: Gj,
        hasPriorityNametag: Sj,
        ranks: Ej,
        nameColour: Gj,
        _isAlive: Sj,
        _invisibleEffect: Sj,
        _invincible: Sj,
        killfeedColour: Gj,
        hideNameSeed: mj,
        _glowingEffect: Sj,
        lockHeadToBody: Sj
      },
      Wt = {
        itemName: nj,
        amount: lj,
        position: Bj,
        size: Kt,
        attributes: nj
      },
      Ut = {
        skyBox: pt,
        fogColourOverride: pt,
        fogChunkDistanceOverride: At,
        cameraTint: Xt,
        fogOnSkybox: Vt,
        fogBlockDistanceOverride: At
      },
      vt = {
        type: "array",
        items: "double"
      },
      st = {
        type: "array",
        items: "int"
      },
      jt = {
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
      tt = {
        type: "map",
        values: vt
      };

    function Rt(KK, wK) {
      return {
        type: "record",
        name: KK,
        fields: [{
          name: "x",
          type: wK
        }]
      }
    }
    const ct = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Rt(Sj, "boolean"), Rt(mj, "int"), Rt(Tj, "double"), Rt(Gj, "string"), Rt(Ej, {
              type: "array",
              items: "string"
            }), Rt(kj, tt)]
          }]
        }
      },
      Pt = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Rt(ej, "boolean"), Rt(oj, "double"), Rt(Fj, "string"), Rt(Zj, vt), Rt(xj, jt), Rt(yj, ct), Rt(zj, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      ut = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Rt(lj, "int"), Rt(nj, "string"), Rt(Kt, "double"), Rt(Bj, vt)]
          }]
        }
      },
      Yt = {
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
      qt = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", Rt(wt, "int"), Rt(it, Yt)]
        }]
      },
      gt = {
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
      It = {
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
      Lt = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Rt(pt, "string"), Rt(At, "double"), Rt(Xt, vt), Rt(Vt, "boolean")]
          }]
        }
      },
      Ht = [{
        name: "Mv",
        type: "record",
        fields: [{
          name: "pos",
          type: st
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
          type: st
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
      ht = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "mi",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "Ei",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "ki",
              type: ["null", "string", vt],
              default: null
            }, {
              name: "li",
              type: ["null", "double"],
              default: null
            }, {
              name: "ni",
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
          name: "Lp",
          type: "string"
        }, {
          name: "Hp",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "hp",
          type: "double"
        }, {
          name: "Np",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "nA",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: vt
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "Wi",
          type: "string"
        }, {
          name: "PK",
          type: ["null", "double"],
          default: null
        }, {
          name: "uK",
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
          name: "pp",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "ap",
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
      Nt = [{
        name: "position",
        type: vt
      }, {
        name: "direction",
        type: vt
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

    function bt() {
      const KK = [{
        name: "entities",
        type: {
          type: "map",
          values: Pt
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: ut
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: Nt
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
              items: qt
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", gt],
        default: null
      }];
      return KK.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "Wi",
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
      }), KK.push({
        name: "uiElements",
        type: It
      }, {
        name: "environment",
        type: Lt
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: Ht
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: ht
        }
      }), KK
    }
    const Ct = {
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
                name: "wv",
                type: "int"
              }, {
                name: "position",
                type: vt
              }, {
                name: "direction",
                type: vt
              }, {
                name: "easing",
                type: vt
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
    let Dt;

    function Jt(KK) {
      if (9 === KK) return Dt ??= (wK = [{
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
            name: "Ov",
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
              type: st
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
            fields: bt()
          }
        }
      }, Ct], dj().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: wK
      }, {
        xU: Object.create(null)
      })), Dt;
      var wK
    }
    var Mt = iK(43104);
    let Ot, dt, ft, et;
    const ot = 12;
    var Ft, Zt;
    const xt = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, !1, 2, 3, ")", 16, 127, 128, 4, !0, 129, 130, 15, 10, 5, 11, 9, null];

    function yt(KK) {
      return typeof Ft[KK] === xt[5] ? Ft[KK] = function(KK) {
        var wK, iK, pK, aK, AK, XK, VK;
        for (mt(wK = "" + (KK || ""), iK = wK.length, pK = [], aK = xt[0], AK = xt[0], XK = -xt[1]), VK = xt[0]; VK < iK; VK++) {
          var rK = 'x0e"?zw4d2krc/]tqjFHnh~$8<VQDI1ya}=m9v#&;o%^NCP@3TOK.bZg|E({f[_BS,iu5YLUAM6J)!*>p7slWR`G+:X'.indexOf(wK[VK]);
          if (rK !== -xt[1])
            if (XK < xt[0]) XK = rK;
            else {
              mt(XK += rK * xt[12], aK |= XK << AK, AK += (XK & xt[13]) > xt[14] ? xt[15] : xt[16]);
              do {
                mt(pK.push(aK & xt[3]), aK >>= xt[2], AK -= xt[2])
              } while (AK > xt[9]);
              XK = -xt[1]
            }
        }
        return XK > -xt[1] && pK.push((aK | XK << AK) & xt[3]), zt(pK)
      }(Zt[KK]) : Ft[KK]
    }

    function zt(KK) {
      return typeof TR !== xt[5] && TR ? (new TR).decode(new GR(KK)) : typeof ER !== xt[5] && ER ? ER.from(KK).toString("utf-8") : nR(KK)
    }

    function St() {}

    function mt() {
      mt = function() {}
    }
    var Tt, Gt;
    mt(Ft = {}, Zt = ["W%z4j7P(Q,(4?U}9:,>Mp#&4eE#", ";$[gS3CJ+n8_p@MH%K<11R_5N]25W@!QUKh.!Oa63cN.:9~=", "Lv0*%|Q@f_C_aU_9NE~DU7eSlHt5>Lh;", ',$zgP|}mSfP8j9m18K?k3LD8R(,]T?!&xt.6_bYEw/prj3"j&$mAP(x', 'qK"6_WHb.Hjs@e#vg{ZybB<b"', 'B;h41RicJ|"w(7}9T3AwT&{$v/)a5"^#sv}K1', 'GCR4&s~.o,FKc"Q9z?G2', "S{Ew0gx", "%5{ILYH0RSGLA8RD?t,ZA6*wTET", "pLTQ!9(F0c", 'b,Tw&M{IRZ>b"#=1Itg)R),0iEAdx&1jU$569p2B)|XPQ]sQU,O!Y3;9%]', '?VNk.!z4@|!6G"', 'WK$1ll&@qEG6n@=9L3JdGY*F@|~sye,%tFSML7nde2eAU(KQ3Keau3g0"', '{UIy1Uto*{QAc@6<.K$T3T#F"', "y5*D=ZYoFcd3=[zH$V&?", "fyOaQRWpecs<@]}F%Ika<)IJ6_FsLTw#~;v6oZDdI]+SZ[,v)w`ys}o0", ';"YVGUf(.Zi!.?e^jU:wF9Kmu2Z43t+o6x', 'f{(I^[]9B|@T@s"j,5c4:U5`qc`L_LKo/U^6o5AFe2(4<Aw', "53>M>UQYacI3cQQDk0", "(C0Z}R24c_]>S?Y#]E9I8@>>>BE", 'gnPy)3*cXn"(09Z=CKgw77_e', "Yw<JGUDdTtJa5Qk", "(C,K%Lx", 'T,S2;57E@F{!qA#83EL2~E)=<,:u=#&F_n$."=z0', "*Km!L=#(fj", "xE&1Y>zYPdBTo?gIG_YVn.%PIFKY=L5815OIy[/HaBTYp9>&wme", "<,l68UK/,E$/0", 'yvjZY7IImEM0*TQmM|:wTKcP|n)6l"', "?2kAa;ae!F|pVsw", "P55U9@b0", 'HwKIH*}Ikg"$!8_$26Py~E%cif@)U#(DUn@.3WloWZJr/f/Hn0', "(V?OhUMYl2/(DQ{$D2`y`Cq(7BprB];VA50ZiWI4@iOp[34H", '9f#TkfC4xB~>L/Uya"wy$*Zpoj_|ft4<^;BT&M8`BBNyft}$', '<^>TxP3F#(BLn9K=2a&)%[q8)]4@9"E==2z4vRc./_mkpl[$C$"', "0mSM]Or<jfC_3lYv[Z0", "HF[g}ppcvZAdXYw#kUnk6#.1o];k&(IjkF_4/g<@9/^", 'c^vgU_l48,0qevY8P2_.oT19ZH>bSl{%o_uI#Mq8"H|y$]g;~6j*D', "m^j1f&5([_Au!7tV5w!yx(P(RZ&]g]dvgC>?!Ofe", 'xhI4,9q8FfDg,A+%"aidk37/PFI)0', "BMZ4k_Io)|BD9Q<$p|0", 'DnKa(LzHRZ"2O<AyhnXaTWcdth455fgImIy..!>K?', 'DI*48ETHJ|Q"IA@&[UVIn{`;G/%', "ycw.]9JK92eZ23i9Fczk[3bB3i@gvqzFl{81vME$z", "&_g)5bq9{d^Yk[<m!,;K3&KByhfTCAo<", '^;wy"`%c`/^kgs%V("uaiAl0>d', "DZb.`.N8=HTpY<Qj!C=QU6KJr{6uKLKo)r2Q(P^YtB+aM3x8j25!F", "]VFQMESPf,]v{#;#*5Xz9;.`SF[]b?{oy0", "rBQa7Y|`{{pr4O~DEK&w~", "Z,R)G)Z57tYL3fpQ7L*UU7}Hk]d1CA&v.Ub)}Z3P}Za{2A1%vU0", "/^<J|>v/{dAP0", 'v"~4Cppw#Ss!"Lej0ENI3L`=!_b', "t^d*P!C@xBPD&ew", "Vv/k1RE0jF2/hAO;f20QlO,EIhI(R?", "vt%KqUFdeZW~#<Z=A{0K!)=cqce*%<Z=wT}wK(984S:u3?", "!C#DvMcef,RFU#rVta)zEAx", "R%Zgdg.1OtV_t]p;7KVQ<", "{$+2U_aeKZ:PH#)&x2d1NJa6NdxU;QPH3y_4n#Spk_C_}?", 'e6Zg8lk1@dHY_(~;Kwg))6a82ne2E9"jcP@DZvE0', 'z$mI]9"YV]9h"Lbm.CZDw_].l22"!?Y82Eez', "%_!DTBdF2jZLC?", "Ynu!Y>lI4(jsm(4<]F<*AgX=W/@)KQO&!5%Jmp<44S:L<3y%]tYk", "DU{b2EkduZ})g#b;:b|2RlyBxfvj9{;H", "7MPD~OKH),Bi0", ";,YkbA>Ym2)9kv+~,3=Ksl#c.EvDyOa1~aTQ_!<4Tt}A|tLHfy#?", "+%!6XR^JV]5pm@<m", "QI!Oc97K2_`a=T[ITVJb*OV1MniiZ<Z=lL<QJ6hbw", "<5!?X.&H=f:uHQsDm3Kk", "+jOKll!/^]9AE9x9$,.Ik6?L(]`9[9Uv#n9IVl[Boj:Pdt01g,3wA_YK?2", 'uM"ze_#9ycL?2qlD6%Z)4`n.w', "4U3w^J{oZSA0D{E$10", 'aI6dEBd1J,m>.A<IF;:Kbv)FQ,?2c"[9T=P.bbM04(3m#/[9`{82r6_w4(3', "QvXa/76=!Fr50A3;2;;M%m!0Jdnw%/e8D=XaZ|4o4/", "Y$PytYGjRS;j>V2&qB#M/E&@JnAp]e+m.Cd1wb(5sc(4q@0v%nTQ#R>Iw", "$nxZ@vY$PizKV[`o[UAZTL=FCFCg%vW=:jjQ53z4qiLf_/x%`wgDlUk9BF8>0", 'IZq1NvB0=Bh"8";V.2ud', "6%?6=pA1vS/vL72<", "3Z8*yM/0", "%U9Iv;^4R/FJSAuy==+wslw.Kcpb$]y8#ZgT^Kb0", "hwDI2)b@^,d$UVImFfB2BPcSD]},DQt&|{zy[&vE5Hla&]d", "b2}15f7m)jRL0", "jf^A))z/Fc05v/l;$w%K!){BjE/(Vzu1632KXE312g9yM92", '.,laD{`=^rV,&sdH,57aVE1."', "/UJd,A3e2]2qLYy$73d1>9.F6,7PG]p;5C^!K(]9kjNyUL^#WL<wJ3k8.2", "EKB2gvLFJ{}Qqte1Ha.!VMz<%_FJ~[Qm", "0in4fLd(_r&k037;RC<K9m*(Qj_D0", "!wc!<.=caE^8aQYHb3^k:)#(`Hsfte", 'qE%Is)8.ucu][?p=}t"', '6$]._A0J;(HJ"tYyoU=I8O0mmSA<(/5yC5KA9{<bV_s~qt,yX=x1xWAcRS.', "8;P)9m,K_b`LG#!&@w+wWl$@I{zZ>VXD5jz6IMx", "x?Yk3&A8HHWt{#k", 'M$D!Q{aeYSBD:fImZ""', "Gw$TIl6`LS&", "|]2KvTS1C_q,09k", "z?5k+#[0", "z^*@yUJ4^j_.v?&&1Eq2**s`J,HK%Tc", "RK.so?I77T]", "#NCMx)nP", "!Fmq7qpn", "8znq;*Ln", "E~2AE}7m", "|xF`P:=m", "8Y[O`", "(;f_9(@E", "*lqaO1h&US", "EAbX(aBHsb", ";5a#fW3M3P", "B0e)f;((6z", "3O^F0;,&", 'Z"egw9whSn3G&73O#v~#3pgy/', "r.@S`MQ6XwaEM7:A/!~)4Ih.%", "QYG*=]U>+!DQFXHCr.~)5ZMW&", "r4b*Kx$&sIiPE@.*dYO)Am<WZ16Hqh>u_qn(Jke,61aaqh![twh5>3}nowh?8", '#8@a{;x!%1L$|$)Z8@y)lmv"U%"UC7@z<qn(Y36V){7M@7K[D@v2hVzL>amx+', '>qn(F06!Ya8o[7IZ66~)V,yWlaEUf7QC56~)#$9W=|"UC7+!9qU5oE&"B`t:+', "]M^[WOYE", "dd&TN", "5/eXsluJ", "Q)N8ShUx", "r4A8R0^UE/gny`|q[>z3ddOemXtN.V|qm*YDm[rB1#N:L2[4V4k+3", "r4A8R0^UE/gny`|q[>z3ddOemXtN.V|qn;IDKKGx[Rg~bYyH{T", "e.Qj>lu31t", "9L4)iH)|;N", "IR$;G4cPq$", '!27jC"+/', "baG=", "g=JKX<im", "b<*A@yom", "4KFD/", "1Ytr", "I$U5g}j7", "Ep9s", "]kvpx0i7", ",$NLunX7", ".ib/zEk7", "2$!|", "kp.wKc]7", "b$YyRz0@", '^]96=J(/g_IvpQPxdAH;||t~aChyEGPxaXRwad^M?:yo"Ld]G]Z7;', "*j:Mx_%URV&N8^L[EQAD{{~6ft}5v7L[NI)b99cCEx&s@H8ad1", "k4Yypms@", "&qthcq9X", "x<n^u`9X", "}<2Mm`0H", 'yiW|p"wH', "B)$X", "6xEH", "tion]#x2"]), mt(mR = function() {
      var KK, wK, iK, pK = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      mt(KK = void 0, wK = []);
      try {
        mt(KK = Object, wK[xt[11]]("".__proto__.constructor.name))
      } catch (GR) {}
      KK: for (iK = xt[0]; iK < pK[xt[4]]; iK++) try {
        var aK;
        for (KK = pK[iK](), aK = xt[0]; aK < wK[xt[4]]; aK++)
          if (typeof KK[wK[aK]] === xt[5]) continue KK;
        return KK
      } catch (GR) {}
      return KK || this
    }() || {}, TR = mR.TextDecoder, GR = mR.Uint8Array, ER = mR.dU, kR = mR.String || String, lR = mR.Array || Array, nR = function() {
      var KK, wK, iK = new lR(xt[23]);
      return mt(KK = kR[xt[8]] || kR.fromCharCode, wK = []),
        function(pK) {
          var aK, AK, XK, VK;
          for (mt(AK = void 0, XK = pK[xt[4]], wK[xt[4]] = xt[0]), VK = xt[0]; VK < XK;) mt(AK = pK[VK++], AK <= xt[22] ? aK = AK : AK <= 223 ? aK = (31 & AK) << xt[7] | pK[VK++] & xt[6] : AK <= 239 ? aK = (AK & xt[28]) << xt[10] | (pK[VK++] & xt[6]) << xt[7] | pK[VK++] & xt[6] : kR[xt[8]] ? aK = (AK & xt[9]) << 18 | (pK[VK++] & xt[6]) << xt[10] | (pK[VK++] & xt[6]) << xt[7] | pK[VK++] & xt[6] : (aK = xt[6], VK += xt[19]), wK[xt[11]](iK[aK] || (iK[aK] = KK(aK))));
          return wK.join("")
        }
    }()), yt(93) + "A" in St && (module.exports = async (KK = () => {
      throw new Error(yt(94))
    }) => {
      function wK(KK) {
        var wK, iK, pK, aK, AK, XK, VK, rK = 'X<PeDhRWbYMCVBJIjcSTLtNGEAdfakZisUrpmKnqlogOQF&`2x(@H7_]y{3w9/8%5,+;)6[1~:vu>0#"?.}^|z!*4=$';
        for (mt(wK = "" + (KK || ""), iK = wK.length, pK = [], aK = xt[0], AK = xt[0], XK = -xt[1]), VK = xt[0]; VK < iK; VK++) {
          var QK = rK.indexOf(wK[VK]);
          if (QK !== -xt[1])
            if (XK < xt[0]) XK = QK;
            else {
              mt(XK += QK * xt[12], aK |= XK << AK, AK += (XK & xt[13]) > xt[14] ? xt[15] : xt[16]);
              do {
                mt(pK.push(aK & xt[3]), aK >>= xt[2], AK -= xt[2])
              } while (AK > xt[9]);
              XK = -xt[1]
            }
        }
        return XK > -xt[1] && pK.push((aK | XK << AK) & xt[3]), zt(pK)
      }

      function iK(KK) {
        return typeof Ft[KK] === xt[5] ? Ft[KK] = wK(Zt[KK]) : Ft[KK]
      }
      const pK = new Set(process.argv.slice(xt[18]));
      if (!pK.has(iK(95))) {
        if (pK.size !== xt[1]) return xt[17];
        if (!pK.has("-v")) return xt[17]
      }
      return await (async (wK, iK) => {
        function pK(KK) {
          var wK, iK, pK, aK, AK, XK, VK, rK = 'yOnFmXSBdQYPLcRriDNJp%z{Ia2Tok3l<G9~$_EvA.xMb|1e5u}/Hw>^@0"+7s(:]gtC4*=)hf#6Uq8,Z[V!;&Kj`?W';
          for (mt(wK = "" + (KK || ""), iK = wK.length, pK = [], aK = xt[0], AK = xt[0], XK = -xt[1]), VK = xt[0]; VK < iK; VK++) {
            var QK = rK.indexOf(wK[VK]);
            if (QK !== -xt[1])
              if (XK < xt[0]) XK = QK;
              else {
                mt(XK += QK * xt[12], aK |= XK << AK, AK += (XK & xt[13]) > xt[14] ? xt[15] : xt[16]);
                do {
                  mt(pK.push(aK & xt[3]), aK >>= xt[2], AK -= xt[2])
                } while (AK > xt[9]);
                XK = -xt[1]
              }
          }
          return XK > -xt[1] && pK.push((aK | XK << AK) & xt[3]), zt(pK)
        }

        function aK(KK) {
          return typeof Ft[KK] === xt[5] ? Ft[KK] = pK(Zt[KK]) : Ft[KK]
        }
        return iK === await KK() ? aK(98) + "l)" : ""
      })(), xt[25]
    }), (() => {
      function KK(KK) {
        return typeof Ft[KK] === xt[5] ? Ft[KK] = function(KK) {
          var wK, iK, pK, aK, AK, XK, VK;
          for (mt(wK = "" + (KK || ""), iK = wK.length, pK = [], aK = xt[0], AK = xt[0], XK = -xt[1]), VK = xt[0]; VK < iK; VK++) {
            var rK = '5JmCPhqnDSrVRUgYZ;7%ItoW!a`TX/18A[_2HbQeNu.]>lidjvMw4xKypE3,=&z#)^{*~:O<0|?9@}Gk+fBFs6c($L"'.indexOf(wK[VK]);
            if (rK !== -xt[1])
              if (XK < xt[0]) XK = rK;
              else {
                mt(XK += rK * xt[12], aK |= XK << AK, AK += (XK & xt[13]) > xt[14] ? xt[15] : xt[16]);
                do {
                  mt(pK.push(aK & xt[3]), aK >>= xt[2], AK -= xt[2])
                } while (AK > xt[9]);
                XK = -xt[1]
              }
          }
          return XK > -xt[1] && pK.push((aK | XK << AK) & xt[3]), zt(pK)
        }(Zt[KK]) : Ft[KK]
      }
      const wK = xt[21],
        iK = KK(99) + KK(100) + KK(101),
        pK = [xt[0], xt[1], xt[18], xt[19]].map((KK => {
          let wK = xt[0];
          for (let pK = xt[19]; pK >= xt[0]; pK--) {
            function aK(KK) {
              var wK, iK, pK, aK, AK, XK, VK;
              for (mt(wK = "" + (KK || ""), iK = wK.length, pK = [], aK = xt[0], AK = xt[0], XK = -xt[1]), VK = xt[0]; VK < iK; VK++) {
                var rK = 'JBEikTcblGjPAFCdIUgmerSMosnaDNXLVtKHhpRWY4Q~f78OZ=#$^[]_?+})(3@>9w|:&0%;6z21{`/"*xq<.5y,uv!'.indexOf(wK[VK]);
                if (rK !== -xt[1])
                  if (XK < xt[0]) XK = rK;
                  else {
                    mt(XK += rK * xt[12], aK |= XK << AK, AK += (XK & xt[13]) > xt[14] ? xt[15] : xt[16]);
                    do {
                      mt(pK.push(aK & xt[3]), aK >>= xt[2], AK -= xt[2])
                    } while (AK > xt[9]);
                    XK = -xt[1]
                  }
              }
              return XK > -xt[1] && pK.push((aK | XK << AK) & xt[3]), zt(pK)
            }

            function AK(KK) {
              return typeof Ft[KK] === xt[5] ? Ft[KK] = aK(Zt[KK]) : Ft[KK]
            }

            function XK() {
              var KK, wK, iK;

              function pK(KK) {
                return typeof Ft[KK] === xt[5] ? Ft[KK] = function(KK) {
                  var wK, iK, pK, aK, AK, XK, VK;
                  for (mt(wK = "" + (KK || ""), iK = wK.length, pK = [], aK = xt[0], AK = xt[0], XK = -xt[1]), VK = xt[0]; VK < iK; VK++) {
                    var rK = '+8&/v~6%`=#|.7[4u{!zAClYhq)53r(g*f0Z,@$tmoJOeKQLHPSWaFDdURBIX1wnVGibpME2?:"yN9;]x<_cT}>kjs^'.indexOf(wK[VK]);
                    if (rK !== -xt[1])
                      if (XK < xt[0]) XK = rK;
                      else {
                        mt(XK += rK * xt[12], aK |= XK << AK, AK += (XK & xt[13]) > xt[14] ? xt[15] : xt[16]);
                        do {
                          mt(pK.push(aK & xt[3]), aK >>= xt[2], AK -= xt[2])
                        } while (AK > xt[9]);
                        XK = -xt[1]
                      }
                  }
                  return XK > -xt[1] && pK.push((aK | XK << AK) & xt[3]), zt(pK)
                }(Zt[KK]) : Ft[KK]
              }
              mt(KK = AK(103) + AK(104) + AK(105) + pK(106) + pK(107), wK = pK(108) + pK(109) + pK(110) + "?", iK = pK(111) + pK(112) + pK(113) + xt[20], KK.match(wK + iK))
            }
            AK(102) + "_" in St && XK(), wK = wK << xt[2] | iK[AK(114) + AK(115)](KK * xt[24] + pK)
          }
          return wK >>> xt[0]
        })),
        aK = (KK, wK) => KK << wK | KK >>> 32 - wK,
        AK = (KK, wK, iK, pK, AK) => {
          mt(KK[wK] += KK[iK], KK[AK] = aK(KK[AK] ^ KK[wK], xt[21]), KK[pK] += KK[AK], KK[iK] = aK(KK[iK] ^ KK[pK], xt[10]), KK[wK] += KK[iK], KK[AK] = aK(KK[AK] ^ KK[wK], xt[2]), KK[pK] += KK[AK], KK[iK] = aK(KK[iK] ^ KK[pK], xt[9]))
        };
      et = (iK, aK, XK, VK) => {
        function rK(KK) {
          return typeof Ft[KK] === xt[5] ? Ft[KK] = function(KK) {
            var wK, iK, pK, aK, AK, XK, VK;
            for (mt(wK = "" + (KK || ""), iK = wK.length, pK = [], aK = xt[0], AK = xt[0], XK = -xt[1]), VK = xt[0]; VK < iK; VK++) {
              var rK = 'Gv7qs>rgb.|e6A]$J?IBN!*,V;X/xo2C5Q{cm9j@l8YKD)i=4hdw^[pt#F~+kfH3%REU`_O0T1}(aLuySnWMP:&<z"Z'.indexOf(wK[VK]);
              if (rK !== -xt[1])
                if (XK < xt[0]) XK = rK;
                else {
                  mt(XK += rK * xt[12], aK |= XK << AK, AK += (XK & xt[13]) > xt[14] ? xt[15] : xt[16]);
                  do {
                    mt(pK.push(aK & xt[3]), aK >>= xt[2], AK -= xt[2])
                  } while (AK > xt[9]);
                  XK = -xt[1]
                }
            }
            return XK > -xt[1] && pK.push((aK | XK << AK) & xt[3]), zt(pK)
          }(Zt[KK]) : Ft[KK]
        }
        KK(116);
        const QK = new DataView(aK[KK(125)], aK[KK(126) + KK(xt[22])], ot),
          WK = new Uint32Array(wK);
        mt(WK[KK(xt[23])](pK), WK[KK(xt[23])](iK, xt[24]), WK[xt[15]] = QK[rK(xt[26]) + rK(xt[27])](xt[0], xt[25]), WK[xt[16]] = QK[rK(xt[26]) + rK(xt[27])](xt[24], xt[25]), WK[xt[28]] = QK[rK(xt[26]) + rK(xt[27])](xt[2], xt[25]));
        const UK = new Uint32Array(wK),
          vK = new Uint8Array(UK[rK(131)]);
        for (let sK = xt[0], jK = XK; sK < VK[rK(132)]; sK += wK * xt[24], jK++) {
          function tK(KK) {
            var wK, iK, pK, aK, AK, XK, VK;
            for (mt(wK = "" + (KK || ""), iK = wK.length, pK = [], aK = xt[0], AK = xt[0], XK = -xt[1]), VK = xt[0]; VK < iK; VK++) {
              var rK = '~%2)"[=caH7$1{FiS5BYo:ptO?x|u8e/T9,W*z`g;ILsJbU6P(R<ywfDN3C!dq&QEjZ}K>^kv0GV@n]hm#Mr4l.+_XA'.indexOf(wK[VK]);
              if (rK !== -xt[1])
                if (XK < xt[0]) XK = rK;
                else {
                  mt(XK += rK * xt[12], aK |= XK << AK, AK += (XK & xt[13]) > xt[14] ? xt[15] : xt[16]);
                  do {
                    mt(pK.push(aK & xt[3]), aK >>= xt[2], AK -= xt[2])
                  } while (AK > xt[9]);
                  XK = -xt[1]
                }
            }
            return XK > -xt[1] && pK.push((aK | XK << AK) & xt[3]), zt(pK)
          }

          function RK(KK) {
            return typeof Ft[KK] === xt[5] ? Ft[KK] = tK(Zt[KK]) : Ft[KK]
          }

          function cK() {
            console.log((function(KK) {
              var wK, iK, pK, aK, AK = KK.length;
              for (mt(wK = [], iK = xt[0]), pK = xt[0]; pK < AK; pK++) wK.push(pK !== xt[0] && KK[pK] > KK[pK - xt[1]] ? wK[pK - xt[1]] + xt[1] : xt[1]);
              for (aK = AK - xt[1]; aK >= xt[0]; aK--) aK !== AK - xt[1] && KK[aK] > KK[aK + xt[1]] && (wK[aK] = Math.max(wK[aK], wK[aK + xt[1]] + xt[1])), iK += wK[aK];
              return iK
            }))
          }
          rK(133) + "l" in St && cK(), mt(WK[xt[10]] = jK, UK[rK(134)](WK));
          for (let uK = xt[0]; uK < xt[29]; uK++) mt(AK(UK, xt[0], xt[24], xt[2], xt[10]), AK(UK, xt[1], xt[30], xt[32], xt[15]), AK(UK, xt[18], xt[7], xt[29], xt[16]), AK(UK, xt[19], xt[9], xt[31], xt[28]), AK(UK, xt[0], xt[30], xt[29], xt[28]), AK(UK, xt[1], xt[7], xt[31], xt[10]), AK(UK, xt[18], xt[9], xt[2], xt[15]), AK(UK, xt[19], xt[24], xt[32], xt[16]));
          for (let YK = xt[0]; YK < wK; YK++) {
            rK(135), UK[YK] += WK[YK]
          }
          const PK = Math[RK(145)](wK * xt[24], VK[RK(146)] - sK);
          for (let qK = xt[0]; qK < PK; qK++) VK[sK + qK] ^= vK[qK]
        }
      }
    })();
    const Et = [1, 2, 0, "h", "c", 9, 135, "e", 6, "d", 8, 255, "length", "undefined", 63, "fromCodePoint", 7, 12, "push", "a", 84, 3, 167, 91, 5, 8191, 88, 13, 14, 4, 187, 50, 131, 162, "b", 173, 69, !1, 247, "g", "f", 127, 128, 130, 110, 217, 132, !0];

    function kt(...KK) {
      return KK[Et[12]] = Et[0], typeof TR !== Et[13] && TR ? (new TR).decode(new GR(KK[Et[2]])) : typeof ER !== Et[13] && ER ? ER.from(KK[Et[2]]).toString("utf-8") : nR(KK[Et[2]])
    }

    function lt() {}

    function nt() {
      nt = function() {}
    }
    nt(Tt = {}, Gt = ['ib2j(oJm@AYaX;R"Q7', "#knh%QQ$s,@~8x:K", '+=uM5U~6Ex9LCV$4dg9jYtall[X*e3}Z@=4$6c^4jxmL55[(0"kgg}4>', ",J7g{3|3zVgtL!2^z*{gr=:Muk<46VuZ5:$dd8B42", "NAS$6Et}$", "hZn:?jkSBmqw>O.m}$rCGgPkT}KLN;762eg~:L+u", '*;nf$LPxeyqmmO3SZ`2jrob"N/*(8P74kJk$tswkqZ@TmCBC:u', "PJ5hh[,4r`U<[pNmR[ZhZ^wgU`cw5e4@/=cDy&|4gz", ">NLf8PW4ty~=u", 'RfpfRk+*+:4pEpn4x=cdh3?#`K"D)t+.S#bIqD|?yzNji>', 'v")f$W^6fAlD;0svPh`rh(33XVo<=i;],p<dXW)z5zuo3^x', '}=JWLdyKBmkTb0Mb+@a~2&"[i:r', ';"v]$(UxexsTdVG]zkP1rTExz_GD=42m7hvhj3^IEhZLT40I', 'bF%0ED""VFPn{.i(T8cd=<w"N!0hL!)5Bg4$', "%|}|=(+kO}#", "ifL|G((zh3f9h.Q^K$tnJO_KCVy|WU4]G$}:z?#>", "QAD{BVP2n`[DYQX;/=*I$dMu>`ta1>%K", "[k=2nte}@AYT1;P.cV^]^l7", "n(o]xk9ywXNT&6Pmd%Hjmir2oVE+PbiC0s*r?e+kj:qmzi)@", '*epCK^}"$', "`K=wgMPMqAKIA`|.[$SCDP!6l,8T:QBC2tWn@.K6}KXO>U}.[;L|", 'hFk/hGClnkR8NCo#lk]1$WW#/x"jl8}"wJ+[6#M2TK8aF|{]cp"~', "~<JWbo6jVVxM_8Vt[p5I!P6I^xrD!.r.TARh[3SP+:VK(cGt_Vhd1j7", "@Z;CN}$Iszd", "#%3g7v`l%z=Td!IIiFajai`Sp,f[c4^Kw$$dP[A6$", 'hzd:N8>K+z,f.|)"("CQYtClfA>oV!>4DFXn+Q9>', '`seDyd"m7zQ+<!K(wA=~[[m"uk](X>v^+7', "%*lfN.utY!%cC;yIv.1fDP5>jm+`1{n@U1G$jGK>ay[", "^F@nZiku", "(*7re{Ctl}2LjVCZ7|PejMZu:~GVr5FK9hnfh[Iz{mr(]Cr4nNsC5W#z<`7M7", 'e!*r!_lk8m>>t;""Sezd^hut(}(~1!X', 'V=Qs(sr"MF}V2^~', "^zG$nfES(`", "n`M[vM@zKmN", 'me~"Nc.lJGCxY%+Z$|V"aegxfZk!ap.m&Vq/4e7', "Ph&~+(9jax$5@bJmiv%0fU+}5,EKu", "kh[WbkllSZaPEPy63F@MEJ_4T}CFN8$", ',.ID06y4MZ"30B%.=_.]tt!4^mC3+!i]_.Eevlvm^mhsu', 'G;<1B_ozMGb_*!r._V^D"#itv3nLSbo#&:khl.lxbAYTu', '2s+;Wp_<n`xM1%}4Bp&wVgLSAxzI%^LC|*9|]Tk"|xRbJQwviJ1fd<c"n&g', "H!k$e_6zz!@P9;vm0hlhOk1lgh[,t8C*=gQ$I", ">s+~;EoKs:(LEPn@n#D[TUr2eAK.2{n6k;):0dSt/~", '9$M"&vhIBk=bu', ",ZD{gGeSoVZI(s.bV(9dTk7", "J;8|?JpTDGOnS5qtakZQNTG3JGk8<8PbRfxdo^Jk)AF]$c;S/W>", "d#twu[nj=k7h9UHtzs5grT{IJGYT(>m(Y$I|RkQj:Z[TIspCSW}|b", "qV@Ct#z6@!d2OU04UJ<:9#iSyK{", "p.Nw(op?RF~gv8HtY=$Dno3<Z:", ">z9d&[58VVBwz6(Zh7", "1Ndjyd=4J!WnP6Y;rzB{Vw0b}KC2&`Db", "g;vjdB!>", '|,O"LW)T_KXM}^v1b#A~M_vu', "{%TfdBIWcXXOTC<#@$|wbV[x3V>(ob01w]^2", 'ehfgzDz/+mSp3x"t;:B"1VQjCA|cyiC*I:_1)r|35}T+~!}.T7', "t$)f{M}xKzpDFx14of>", ';"0~GL`uEh(!]CB##%P;|_PkLK@', "JN:h3<Zu&ZRUyV:", '2h0Wqi/?L}A1,xi(!&m"Dibm4x6d{x?t~"j[moCm+&]3a5DbO7', 'n(_D0LI6l["_pV_Zyg<:4{1U5KrA/eKAQ*^1#ltt#F`L7&ZChe{[C', "x&u$N.n4R_tQ^.H(1<h1@td};!RwK;ZCkFu", "?8:Q1e~I%mZ4sQ?#.Z:C{=dxV_7g1;mCK.*fFp}xw!T[hb1.!eBw:6fu", "U.Gf/_)(pKK_#lq]RvZIEJnKNG*3&%q6Ch7g~?Lk0", "a}ys%QoKL[bFL>", 'rh1js=.l`}P})t9SI.rICVwkEyz="0i]O1d:]iEL<,}<0pmCp([W4', "u&.|ikn4.m&Gu", 'm:i[WW]KI,03V8ESp%ls)ozj@X!xc6CS1"=wLdMMs`k|V^c*#.>', '`eE;><fkVAi&#%y"k;Gs.GD<``d8}%Ym', 'I#rI`{$I~_ZFC{*Sc*P2G&~IR!Q+Q`WmR/P~Ojd"%hIQV!o;mk%', '8A_dfD<j0mSZP4yK"<ngt#t2Px6P_sW;;hw2LP(K*3(', "%tnI_&IjG3Wnu", "v.]W>WHkqA!AzV$4dk8DW{,4a3s]_.K(`;;nD^9>", "Pp4C(jMEAhRwv;0b:}/r_BK>jmS", 'sN?1e{A<h3df8;U;fJVw8[&4rkYTPp.4N;3gwdS2s,ax*>QKL(o1e{"S%', "0|ph8QdlKkC", 'u"M/H{Q<|k`CspMvhZTfO{o4(mO+rxa][:j~', "zebI/dV*IKvD~c9(UbAWvt&?`}yVi8t.pNM0", '!eB[pv@I<`f+ks#1:n_]:k76o/sV)Vh]K":ITD>3SAv%F6]6D$>', "x}/r;^Zb(zwKzV3@6N<1N}LSy:6Pt;_*Ku", "ZNzw!P64n,F}l3pvI#n$He]60", "hz_DY}MuYVJ4;0l;xeIfgGxlq_l4v>qtK:&Wy<J}~_QGu", 'n(/:NhdxOhyXm!T#L.NQ{3T<fAsTqPxCo11]g8SPZ}(1P4Sv"=o|qJx[R!', '+=j17(n>.yCLdCvK:s"W^fct>`3wyCb*+]r$p3<j|:ps5exmWGu', "v.]w%QA>", 'Y#A"<sGI0', 'o_IfOUUEVZzC.|"t[7', "y18j$[LulK@jT%", ",]ojPL|3X_Bw=i#mF_w|)^w2m:dD:&(6uzP{;", "TJH];j,=s}](T%&I;#?DQUPghm`QvlXvS=n$uv+Smhv", "e=I:#l&>oVUKm;H]k_V~$L7", "UgKMpBjIn}&VGi#m6$+wuU@>hx+w7", "dgrC*oLxkF?&:6(KBgkhf_vtEmQ8X^Sm__%~5_%m@A", "bh0~)rwPWAzLx5ZAx}_1nTstY[OXC>", '{(2D_3;6hy[D7BH"N=xWrV/I$xM|qPXm,hds7Lh#5kwXy%', '*Ww2HjY<!`)mK0sv)f_dLe%bZk`$8Pg([="dJGC[?x', "3:ls[3Tz(}.pZQ[C]A):AiJk,}B/u6X^l(_jYTPP$", "VZesIo;?T&(Pr0oCOb;Qh[O(<VpZM!G]@AE;aVSu", '`&OgYGTz{}O"m>', "}p5C8(}}rkM[R6rZL!8D0&mS9y`M?!Lv!#+n.MB(cGgDQ|", '~|4r;E^j.mF}=`,6D(A"(tk"XZJZB`9S!|"2cgz/T}HWd^_ZUp/r*V7', "thl:&[j<cV^%U4K(rguowP94!a>(K.YmL.rgCE!>wK<]b6T;3.efiJ_>4xFbu", ":={Ck<TjeyS", "4n+n<shIYaE9Sph#8=P]G&Jx&GLKu", "t$5I;VaPO&oXSQ<#;Wv]eW~/MFt~;U[C&Vu", "u}c]fPo$6x@2f&u1OA]w*^78@!wK`!I6Hpnhsgo#2d>>v;y@", "yo`N;WMG", "|,hNiEfp", 'XvO=ie"G', "iM`N%m8G", "/9JXv&FG", "&Dw!X=p", "VofSFs$,avU", "_oMj(Q=zk,g", ">D4PX=v8~7*", "$,G*m8ltk,A", 'S@S5p5k"_7{', 'ODRSB=T"h,?', "7H+aII>}SvS", "U{0M(R)[", "g$.s50br", "FT~E5t3r", "I[Cl$]UF", "&$9Ys{/r", "q|T>kk?Dn+4", "3dmX8WFG", "*B_v6W}G", "!dbK", "KKO=5Wt)", "WI+Zb", "RK8*4ZO", "RKJj_]L)", "pK4D", "YqI03=bd", "D]oDi7LHDN", "ri!lTu.d", "gMUm", "E]Amb", "u*Qm", "Ui8D^1!", "Bq>jf:.d"]), nt(mR = function() {
      var KK, wK, iK, pK = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      nt(KK = void 0, wK = []);
      try {
        nt(KK = Object, wK[Et[18]]("".__proto__.constructor.name))
      } catch (GR) {}
      KK: for (iK = Et[2]; iK < pK[Et[12]]; iK++) try {
        var aK;
        for (KK = pK[iK](), aK = Et[2]; aK < wK[Et[12]]; aK++)
          if (typeof KK[wK[aK]] === Et[13]) continue KK;
        return KK
      } catch (GR) {}
      return KK || this
    }() || {}, TR = mR.TextDecoder, GR = mR.Uint8Array, ER = mR.dU, kR = mR.String || String, lR = mR.Array || Array, nR = function(...KK) {
      return nt(KK[Et[12]] = Et[2], KK[Et[19]] = new lR(Et[42]), KK[Et[20]] = kR[Et[15]] || kR.fromCharCode, KK[Et[1]] = []),
        function(wK) {
          var iK, pK, aK, AK;
          for (nt(pK = void 0, aK = wK[Et[12]], KK[Et[1]][Et[12]] = Et[2]), AK = Et[2]; AK < aK;) nt(pK = wK[AK++], pK <= Et[41] ? iK = pK : pK <= 223 ? iK = (31 & pK) << Et[8] | wK[AK++] & Et[14] : pK <= 239 ? iK = (15 & pK) << Et[17] | (wK[AK++] & Et[14]) << Et[8] | wK[AK++] & Et[14] : kR[Et[15]] ? iK = (pK & Et[16]) << 18 | (wK[AK++] & Et[14]) << Et[17] | (wK[AK++] & Et[14]) << Et[8] | wK[AK++] & Et[14] : (iK = Et[14], AK += Et[21]), KK[Et[1]][Et[18]](KK[Et[19]][iK] || (KK[Et[19]][iK] = KK[Et[20]](iK))));
          return KK[Et[1]].join("")
        }
    }()), (() => {
      function KK(...KK) {
        return KK[Et[12]] = Et[0], typeof Tt[KK[Et[2]]] === Et[13] ? Tt[KK[Et[2]]] = function(...KK) {
          for (nt(KK[Et[12]] = Et[0], KK[Et[0]] = 'p9GDaLtqkNKnTbodZ,3uJ|m/hgP*{Ci1!O}QcsF(86)B:@";US?AzjvXR_VHM+7<fY]wWI=E5~r%l0e#`^&2>4.$yx[', KK[Et[1]] = "" + (KK[Et[2]] || ""), KK[Et[21]] = KK[Et[1]].length, KK[Et[29]] = [], KK[Et[24]] = Et[2], KK[Et[8]] = Et[2], KK[Et[16]] = -Et[0]), KK[Et[22]] = Et[2]; KK[Et[22]] < KK[Et[21]]; KK[Et[22]]++)
            if (KK[Et[5]] = KK[Et[0]].indexOf(KK[Et[1]][KK[Et[22]]]), KK[Et[5]] !== -Et[0])
              if (KK[Et[16]] < Et[2]) KK[Et[16]] = KK[Et[5]];
              else {
                nt(KK[Et[16]] += KK[Et[5]] * Et[23], KK[Et[24]] |= KK[Et[16]] << KK[Et[8]], KK[Et[8]] += (KK[Et[16]] & Et[25]) > Et[26] ? Et[27] : Et[28]);
                do {
                  nt(KK[Et[29]].push(KK[Et[24]] & Et[11]), KK[Et[24]] >>= Et[10], KK[Et[8]] -= Et[10])
                } while (KK[Et[8]] > Et[16]);
                KK[Et[16]] = -Et[0]
              } return KK[Et[16]] > -Et[0] && KK[Et[29]].push((KK[Et[24]] | KK[Et[16]] << KK[Et[8]]) & Et[11]), kt(KK[Et[29]])
        }(Gt[KK[Et[2]]]) : Tt[KK[Et[2]]]
      } [][Et[12]] = Et[2];
      const wK = Et[5],
        iK = KK(104) + KK(105) + KK(106) + KK(107) + KK(108) + KK(109),
        pK = {
          [Et[5]]: KK(Et[44]) + KK(111) + KK(112) + KK(113) + KK(114) + KK(115) + KK(116) + "1"
        },
        aK = KK => {
          const wK = pK[KK];
          if (!wK) {
            function iK(...KK) {
              for (nt(KK[Et[12]] = Et[0], KK[Et[32]] = 'F[rnTgXqWMEfA4h`Q+O<3GJPSBom2&I5YuHk#LKv?;b$jC|s(z/9"cDVd_paN~^:U!8y{*R0>ietlZ.)],@17=w%x6}', KK[-Et[30]] = "" + (KK[Et[2]] || ""), KK[-Et[31]] = KK[-Et[30]].length, KK[Et[29]] = [], KK[Et[7]] = Et[2], KK[Et[8]] = Et[2], KK[Et[16]] = -Et[0]), KK[Et[10]] = Et[2]; KK[Et[10]] < KK[-Et[31]]; KK[Et[10]]++)
                if (KK[Et[5]] = KK[Et[32]].indexOf(KK[-Et[30]][KK[Et[10]]]), KK[Et[5]] !== -Et[0])
                  if (KK[Et[16]] < Et[2]) KK[Et[16]] = KK[Et[5]];
                  else {
                    nt(KK[Et[16]] += KK[Et[5]] * Et[23], KK[Et[7]] |= KK[Et[16]] << KK[Et[8]], KK[Et[8]] += (KK[Et[16]] & Et[25]) > Et[26] ? Et[27] : Et[28]);
                    do {
                      nt(KK[Et[29]].push(KK[Et[7]] & Et[11]), KK[Et[7]] >>= Et[10], KK[Et[8]] -= Et[10])
                    } while (KK[Et[8]] > Et[16]);
                    KK[Et[16]] = -Et[0]
                  } return KK[Et[16]] > -Et[0] && KK[Et[29]].push((KK[Et[7]] | KK[Et[16]] << KK[Et[8]]) & Et[11]), kt(KK[Et[29]])
            }

            function aK(...KK) {
              return KK[Et[12]] = Et[0], typeof Tt[KK[Et[2]]] === Et[13] ? Tt[KK[Et[2]]] = iK(Gt[KK[Et[2]]]) : Tt[KK[Et[2]]]
            }

            function AK() {
              var KK, wK, iK;
              nt(KK = function(...pK) {
                for (pK[Et[12]] = Et[29], pK[Et[19]] = pK[Et[21]]; pK[Et[19]] < pK[Et[1]]; pK[Et[19]]++) {
                  if (pK[Et[0]].length !== pK[Et[19]]) return;
                  for (pK[Et[24]] = Et[2]; pK[Et[24]] < pK[Et[1]]; pK[Et[24]]++) iK(pK[Et[0]], [pK[Et[19]], pK[Et[24]]]) && (nt(pK[Et[0]].push([pK[Et[19]], pK[Et[24]]]), KK(pK[Et[2]], pK[Et[0]], pK[Et[1]], pK[Et[19]] + Et[0])), pK[Et[0]].length === pK[Et[1]] && pK[Et[2]].push(wK(pK[Et[0]])), pK[Et[0]].pop())
                }
              }, wK = function(...KK) {
                for (nt(KK[Et[12]] = Et[0], KK[-Et[35]] = [], KK[Et[34]] = KK[Et[2]].length), KK[Et[4]] = Et[2]; KK[Et[4]] < KK[Et[34]]; KK[Et[4]]++)
                  for (KK[-Et[35]][KK[Et[4]]] = "", KK[Et[36]] = Et[2]; KK[Et[36]] < KK[Et[34]]; KK[Et[36]]++) KK[-Et[35]][KK[Et[4]]] += KK[Et[2]][KK[Et[4]]][Et[0]] === KK[Et[36]] ? "Q" : ".";
                return KK[-Et[35]]
              }, iK = function(...KK) {
                for (nt(KK[Et[12]] = Et[1], KK[Et[19]] = KK[Et[2]].length), KK[Et[21]] = Et[2]; KK[Et[21]] < KK[Et[19]]; KK[Et[21]]++) {
                  if (KK[Et[2]][KK[Et[21]]][Et[2]] === KK[Et[0]][Et[2]] || KK[Et[2]][KK[Et[21]]][Et[0]] === KK[Et[0]][Et[0]]) return Et[37];
                  if (Math.abs((KK[Et[2]][KK[Et[21]]][Et[2]] - KK[Et[0]][Et[2]]) / (KK[Et[2]][KK[Et[21]]][Et[0]] - KK[Et[0]][Et[0]])) === Et[0]) return Et[37]
                }
                return Et[47]
              }, console.log((function(...wK) {
                return nt(wK[Et[12]] = Et[0], wK[-Et[33]] = []), (wK[Et[2]] === Et[0] || wK[Et[2]] >= Et[29]) && KK(wK[-Et[33]], [], wK[Et[2]], Et[2]), wK[-Et[33]]
              })))
            }
            throw aK(117) in lt && AK(), new Error(aK(118) + aK(119) + aK(120) + aK(121) + " v" + KK)
          }
          return [Et[2], Et[0], Et[1], Et[21], Et[29], Et[24], Et[8], Et[16]].map(((...KK) => (KK[Et[12]] = Et[0], parseInt(wK[function(KK) {
            return typeof Tt[KK] === Et[13] ? Tt[KK] = function(KK) {
              var wK, iK, pK, aK, AK, XK, VK;
              for (nt(wK = "" + (KK || ""), iK = wK.length, pK = [], aK = Et[2], AK = Et[2], XK = -Et[0]), VK = Et[2]; VK < iK; VK++) {
                var rK = 'yP/#^Z,sE]VRc?"T;13X2[Wu08{i)!&q9x5H:QnMdeB%Cj=<$oI4UDGg}flz|JSv+Fw`K@76OYm~>N(bhkr_ApL*.ta'.indexOf(wK[VK]);
                if (rK !== -Et[0])
                  if (XK < Et[2]) XK = rK;
                  else {
                    nt(XK += rK * Et[23], aK |= XK << AK, AK += (XK & Et[25]) > Et[26] ? Et[27] : Et[28]);
                    do {
                      nt(pK.push(aK & Et[11]), aK >>= Et[10], AK -= Et[10])
                    } while (AK > Et[16]);
                    XK = -Et[0]
                  }
              }
              return XK > -Et[0] && pK.push((aK | XK << AK) & Et[11]), kt(pK)
            }(Gt[KK]) : Tt[KK]
          }(122)](KK[Et[2]] * Et[10], KK[Et[2]] * Et[10] + Et[10]), 16))))
        };
      nt(Ot = (...KK) => (KK[Et[12]] = Et[0], KK[Et[2]] >= wK), dt = (...wK) => {
        function iK(...KK) {
          return KK[Et[12]] = Et[0], typeof Tt[KK[Et[2]]] === Et[13] ? Tt[KK[Et[2]]] = function(...KK) {
            for (nt(KK[Et[12]] = Et[0], KK[Et[19]] = 'Ou)C,Y+k(=D#"Q0K7XHhJ4rRasLxBbpl*<?qi:[P@;cEV1A5M9tIzFo>$yU|e`vw%G/SW6!&NT.nZj_dm]f8{^2}~3g', KK[Et[1]] = "" + (KK[Et[2]] || ""), KK[-Et[38]] = KK[Et[1]].length, KK[Et[9]] = [], KK[Et[7]] = Et[2], KK[Et[40]] = Et[2], KK[Et[39]] = -Et[0]), KK[Et[3]] = Et[2]; KK[Et[3]] < KK[-Et[38]]; KK[Et[3]]++)
              if (KK[Et[5]] = KK[Et[19]].indexOf(KK[Et[1]][KK[Et[3]]]), KK[Et[5]] !== -Et[0])
                if (KK[Et[39]] < Et[2]) KK[Et[39]] = KK[Et[5]];
                else {
                  nt(KK[Et[39]] += KK[Et[5]] * Et[23], KK[Et[7]] |= KK[Et[39]] << KK[Et[40]], KK[Et[40]] += (KK[Et[39]] & Et[25]) > Et[26] ? Et[27] : Et[28]);
                  do {
                    nt(KK[Et[9]].push(KK[Et[7]] & Et[11]), KK[Et[7]] >>= Et[10], KK[Et[40]] -= Et[10])
                  } while (KK[Et[40]] > Et[16]);
                  KK[Et[39]] = -Et[0]
                } return KK[Et[39]] > -Et[0] && KK[Et[9]].push((KK[Et[7]] | KK[Et[39]] << KK[Et[40]]) & Et[11]), kt(KK[Et[9]])
          }(Gt[KK[Et[2]]]) : Tt[KK[Et[2]]]
        }
        wK[Et[12]] = Et[1];
        const pK = crypto[KK(123) + KK(124) + KK(125)](new Uint8Array(ot)),
          AK = Mt[Et[9]][iK(126) + iK(Et[41])](wK[Et[0]], {
            [iK(Et[42])]: Et[0]
          });
        et(aK(wK[Et[2]]), pK, Et[0], AK);
        const XK = new Uint8Array(ot + AK[iK(129)]);
        return nt(XK[iK(Et[43])](pK), XK[iK(Et[43])](AK, ot)), XK
      }, ft = (...KK) => {
        function wK(...KK) {
          return KK[Et[12]] = Et[0], typeof Tt[KK[Et[2]]] === Et[13] ? Tt[KK[Et[2]]] = function(...KK) {
            for (nt(KK[Et[12]] = Et[0], KK[Et[0]] = '!sdJMQgXHlmSLAoqarRVINZYnfbxEB8DjPGK|e4WihFCcUOTt?.*kp%^/9&>]wv$@2;yu_15z`<":03#7=6([+})~{,', KK[-Et[44]] = "" + (KK[Et[2]] || ""), KK[Et[21]] = KK[-Et[44]].length, KK[Et[9]] = [], KK[Et[7]] = Et[2], KK[Et[40]] = Et[2], KK[Et[39]] = -Et[0]), KK[Et[45]] = Et[2]; KK[Et[45]] < KK[Et[21]]; KK[Et[45]]++)
              if (KK[Et[5]] = KK[Et[0]].indexOf(KK[-Et[44]][KK[Et[45]]]), KK[Et[5]] !== -Et[0])
                if (KK[Et[39]] < Et[2]) KK[Et[39]] = KK[Et[5]];
                else {
                  nt(KK[Et[39]] += KK[Et[5]] * Et[23], KK[Et[7]] |= KK[Et[39]] << KK[Et[40]], KK[Et[40]] += (KK[Et[39]] & Et[25]) > Et[26] ? Et[27] : Et[28]);
                  do {
                    nt(KK[Et[9]].push(KK[Et[7]] & Et[11]), KK[Et[7]] >>= Et[10], KK[Et[40]] -= Et[10])
                  } while (KK[Et[40]] > Et[16]);
                  KK[Et[39]] = -Et[0]
                } return KK[Et[39]] > -Et[0] && KK[Et[9]].push((KK[Et[7]] | KK[Et[39]] << KK[Et[40]]) & Et[11]), kt(KK[Et[9]])
          }(Gt[KK[Et[2]]]) : Tt[KK[Et[2]]]
        }
        if (KK[Et[12]] = Et[1], KK[Et[0]][wK(Et[32])] < ot) throw new Error(iK);
        const pK = new Uint8Array(KK[Et[0]][wK(Et[46])](ot));
        et(aK(KK[Et[2]]), KK[Et[0]][wK(Et[46])](Et[2], ot), Et[0], pK);
        const AK = new(Mt[Et[9]][wK(133) + Et[7]])({
          [wK(134)]: Et[47]
        });
        if (AK[wK(Et[6])](pK), AK[wK(136)] || !AK[wK(137)]) throw new Error(iK);
        return AK[wK(138)]
      })
    })();
    var Bt = iK(43109);
    let KR;
    var wR, iR;
    const pR = ["b", 0, 1, "h", "c", 30, 9, 177, 11, 6, 4, 8, 255, "length", 92, 2, "d", 151, "e", "undefined", void 0, 161, 63, "fromCodePoint", 7, 12, "push", 153, 91, 8191, 88, 13, 14, 78, 3, 168, 5, 200, !1, "a", 131, 164, 224, 135, "i", 20, "f", null, 58, "dU", 103, 104, 42, 206, 158, "g", 99, 100, 101, 102, 107, !0, "version"];

    function aR(...KK) {
      return KK[pR[13]] = pR[2], typeof TR !== pR[19] && TR ? (new TR).decode(new GR(KK[pR[1]])) : typeof ER !== pR[19] && ER ? ER.from(KK[pR[1]]).toString("utf-8") : nR(KK[pR[1]])
    }

    function AR() {}

    function XR() {
      XR = function() {}
    }

    function VR(KK) {
      const wK = [];
      for (const iK of Object.keys(KK)) {
        const pK = KK[iK];
        for (const KK of Object.keys(pK)) wK.push({
          Wi: iK,
          name: KK,
          ...pK[KK]
        })
      }
      return wK
    }
    XR(wR = {}, iR = ['/2=A#l(jX%9vv0x+0UQ":=A(lq({yzz+<)}XF>#</j', "<ml6Sg@Q", "s2+ay$cXtZaY4K&T]MU2;@t06_.kyz<q^7pA32[R{m@vU?|ysFO6cUt", "{uD1~3g)*bGs{CYks`a+T{Y<(bT>YE|y;~Y%rUt", 'kmRluGx{Mq,&bHx)"SxXhzhPjuS', 'fZtgez,E;5hROM,+j9?%GWD`nxypCM+Isgd[b"knCh~lor|`', "<3e@k}B),A(L3Z]&TFQ", 'oK$5cu~mBopI2CIf)1X.nuweD4Q;bZl)]gBa_>9qiC*_b"Fye2Q', "yLY6Wbt", "NM3XvuP5_g$mv1iq!$K", ";~P]F;pi!qnYh@7El2w.=M,C/4s_U}CE&(", "fbYT<@0Q", 'I)"ASga?]c60uPuE#Gn&@?RehL(;t', '>Ia"V`Tb)jt"4Hv+d23gP', "O7{Hw~_qxg[U*s!`tZQO", "vW~UEJwi,k", "+^5%*exfkZ#](", "D`P2J=b{AFh`k}9=wutAjE[p}Z_6E+MPOfvW}~%p4<*`|P6M07)A", "K7%H_)6{p%0%]{<G`g~UpR0Q", "#Ws37l+>Zn", 'q7]3!=/^gCAMm=:E&T,XSY)<auZy5"#S/Il[omkC"F60=j>k=T*gd^t', '?2P&;s<n@Z"/j,M6m)=%puK}`g3yv$#/OYK', "aT)&9oan6<Q2NOb`hbvA*g5i|bc?&OV&ixtX]gi(", "@`HU}*vl|<wZCMcx$NqTg!%iurNR%|jqH7LgNbPq^5WhaOJ=xZupsC=lp", 'i7;HsJuk|bK">EE&I2CTL}q}X', "3XfTQ!MpoF?[%zGMIT#3}>.<nj,X4Kr7RWAXLRnEa%`0XVv)i9Q", "MrGWo!)&4ZQ,cjpqogqT/b4kc<SsQP=6@1wl2|]<nCTais5yO]pA", "z$pXel:)QA", '_IKTBJ5pFq9vOE:ES<t*TePit<fa"K', "3sJ5hU_(y_%.91dxtk^H", "iu&l^CaEUx4faV5yUo,2x", "Y6rAI=t", "Qmr*z;c<]_bp]{B=V1:OGMJT=C9seZ7T4`~Uj>i{3kb", "uy{HKU!`Qq9vZEU=U2Fa0zbTZL].gN/fN3kJQ}gDE4DTn+[+MAs3aZ;0dAK2(", "XYy[C^t", "NX.5s30DdqpVgjgflAn;Y`a0,cS", "o2TU{Yeb~hgvv+pMfZ{.%^]0.xhCp7K0xZrl2JeRCN2>WPO&k^1XabyQO", 'lX&.`vr{0j+j`P=={g&6.sW2V$;?a|n6"s:nz=%T,<kR9=&0S95Ub!0Q', 'Esc]AD#uuk7C4rEP1X1H7WXS"x%W9?<', '(f/p(^xjcbhMv{c0rm[pD>{e;o3y["&TGb3X;EU`kAKg(', "bYw3so#0oj6p8Z8ix7t&8{WjOgiWePBq,2xgYE4DUF", "Eg>lp@`lEg;}RQ", "XU#X1}SQHq", 'GMM6){kEJo,Jk@Pigx4X^mm2"CiW(Me)GIGy=Wt', ";uvX6g}(", '#F2"k@riO', 'Z)a"LEBlCNk&W"1P~L63Fu|^WN_aNVeylXwAI=~mr_C[O!6&zG?ltRrpfq', ':s^30$;<xm&u(s3G1A~65GG>@ZVh"KbI3b[lGJJ2Ux8dnZ*M1uIy)|kQEq0C(', "PTET_@/^mrk>Ez0y)X*&j>1TZn:[KKw)ZYOa22Q03cVp,K+iPF}g0", '*YF%1R?U2btJMjv+@<{3o!3etc4kg3"k{M&lz=ZQ', 'GsST8Wij$xOFO"cMMb.5ifBC@biW$r=P2X82<', "jM!7M{BCK<yp;>yS9Yj%Z[=CAC`6m=_)B<dnWs:`H", "LK_U:;U`,mqskMdxg1t*5Gh(;r", 'j^{.D1&03c8ESPK&?2A"_', "X35lpU_pUL.[k7%f@<1.[Eej{m9>t", "N1OaAuMbG4ks.$D`N<82c5t", '9YLgN}ieJhbyFK%T"Lk+^35p]mBch@mI{`!7c`]01F"vA,@GKbF%BJt', 'lKd5!=I{;$DU2+&I3b>@*{fqlj3c^j3`d2>a){qpFj_"CN&&/(', "WXYO;b9blg(;>Hi7`bJ]hb|)8FlpmNqF`Y[76{j(PNNCu}?kuu!O$CyQ", ";WX6igg^k<hC;3ux>S=yp@G{KZ>[VsN", "g1c[T{Q0RnMp[HmEYXS+n.1jw4Su8ZAP6Ke6c5t", "T).Os?3qT_Gpr|QE99.@MVg^UF", "G9>7qu4&~ndhvr4kWM%.~VG>E4_aGN4kCu[pg5R>Wx~", "(]wA_eKq&$3oQM1MfrX%S|diCh[[V}O6gIK", '>2^HK5dT8C~W"$eyf2P]o2/Q', 'qgI;}~4<dZcWD3ZEx)wW"uLI`A]`8E|yzKa281Uk~$KMvK', "b7{WJ@_qtm.(U3K6:olThD&D{rHM/MBGTZ}2^YU0;oc?orhGn<Q", "jr2ToRBQ", "fTVafgTmX", '%b:2b"y4@ZfsM,K0<YVUgmv<{5tJd+tSQAO@{|WTy_SvZHx`:omg0l1Tp', "P1~lI.12.5oyH+k)#xy[5o!^4bx&;}t9Jh{lk._5#j", "+9r.BvH?4k<|4$oSXH,X;>Om_quWevXM;?^H61~qAN", "ULogh>>I2bdW3j@G;NoX", "!K%lOU.C$us$eE=k_bPJ8Wt", 'xMyaZ[4kfg#Z8HbS;$7]f$r(Qr!?n"=k}M=HV"`EEq1c?PHxB6rlKR{bv5]', "1sW2qu${lA$l<{^)Kg5.>5)CI4AM;Ppk<k>%~MVJ9L,2Sj!)!K%.%2~{@Z2", "wu>%MVy<H", "YYl[ig7E$x#[y$ySq^!5a=kQChF6nrc6", "a1OUiJ1p#x|?=jyTF24Wg[)EJna&{|F+k](JnZm2ALznrNEP]X8gu!FQ", 'fg#WfvyUYgq>[P"6zX,&w=Bl&kdcTH(6', "TLrA,ljjT$*_q7X=RN`+T", 'qT(+REC)!4sxzQNq?X$]E)@^ICy"t', "=XZU6$p(Xq>P/}}+7F1l^C(i1j3", "p3#X5m4<XC`R{K&fyY(2#$#`~u6>!KmM<3DlZ`6i6c!/JNpM", "8KV%u^_j)jNCLH}7;~@+n}}f6r@vQ7bTi7A&h}2{N$TuVE(xfb7[@22I1F", '4)D6{|!Dzb&.b}/yD$*"dU1j.xvE<K', "WxP&KU8x`ZhFB+w`E7GH2?zbdgD(0KA", 'Hm?.l!"0cmLnU}?Mgbe1cuv)Nc+Fx,E=Rt', '~MbgPe;CmoBaWZQMgL:O;~<k9h("CNWGvy2T`3/4{_>_?P@+', "VW2[xzqp1C!/{|c&Zy)gh%j(", "Wo;Hw.4<FgMsB+#i+(", "IZZUKuqqlb;hfQ", '5bY7!u{qvm7sx,|yFXq"<ztClbL[&NyfEKRy;s700CaYWZ>6RP8X', "gYN.D@l)x<;3}Z&xAH;Hp}3iUu2W6{7yjbcOGe=lfbXV[0GPIU=H7", 'fAq"w=xqd<D/p@!`>FG31@Z^(m3y)+y&O3P;/@Y0RrkKp=(xt9Npd`Jp%Ci', "h^{Wh%@k.nqXm=U7X<xJ+)s^[ko", "|LL]..,CJL%W$rfPPYHOV!MqBnwdt", ">sQ%w/.v", "Y^[UQKav", "h(HxH", "2R:+!Uc0", "fU]xGM<0", "8+Y}p", "fU]xijl0", "Flb1;", "pe(})RM:", "X#J$jjI:", "nR[~rCc0", '"G)N', "nR2nz[u}nb", "ne>}", "a|8Z/cR0", "new1"]), XR(mR = function(...KK) {
      XR(KK[pR[13]] = pR[1], KK[pR[17]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], KK[pR[14]] = pR[20], KK[pR[15]] = []);
      try {
        XR(KK[pR[14]] = Object, KK[pR[15]][pR[26]]("".__proto__.constructor.name))
      } catch (iR) {}
      KK: for (KK[pR[16]] = pR[1]; KK[pR[16]] < KK[pR[17]][pR[13]]; KK[pR[16]]++) try {
        for (KK[pR[14]] = KK[pR[17]][KK[pR[16]]](), KK[pR[18]] = pR[1]; KK[pR[18]] < KK[pR[15]][pR[13]]; KK[pR[18]]++)
          if (typeof KK[pR[14]][KK[pR[15]][KK[pR[18]]]] === pR[19]) continue KK;
        return KK[pR[14]]
      } catch (iR) {}
      return KK[pR[14]] || this
    }() || {}, TR = mR.TextDecoder, GR = mR.Uint8Array, ER = mR[pR[49]], kR = mR.String || String, lR = mR.Array || Array, nR = function(...KK) {
      return XR(KK[pR[13]] = pR[1], KK[-pR[27]] = new lR(128), KK[pR[2]] = kR[pR[23]] || kR.fromCharCode, KK[pR[15]] = []),
        function(...wK) {
          for (XR(wK[pR[13]] = pR[2], wK[pR[2]] = pR[20], wK[pR[15]] = pR[20], wK[pR[21]] = wK[pR[1]][pR[13]], KK[pR[15]][pR[13]] = pR[1]), wK[pR[16]] = pR[1]; wK[pR[16]] < wK[pR[21]];) XR(wK[pR[15]] = wK[pR[1]][wK[pR[16]]++], wK[pR[15]] <= 127 ? wK[pR[2]] = wK[pR[15]] : wK[pR[15]] <= 223 ? wK[pR[2]] = (31 & wK[pR[15]]) << pR[9] | wK[pR[1]][wK[pR[16]]++] & pR[22] : wK[pR[15]] <= 239 ? wK[pR[2]] = (15 & wK[pR[15]]) << pR[25] | (wK[pR[1]][wK[pR[16]]++] & pR[22]) << pR[9] | wK[pR[1]][wK[pR[16]]++] & pR[22] : kR[pR[23]] ? wK[pR[2]] = (wK[pR[15]] & pR[24]) << 18 | (wK[pR[1]][wK[pR[16]]++] & pR[22]) << pR[25] | (wK[pR[1]][wK[pR[16]]++] & pR[22]) << pR[9] | wK[pR[1]][wK[pR[16]]++] & pR[22] : (wK[pR[2]] = pR[22], wK[pR[16]] += pR[34]), KK[pR[15]][pR[26]](KK[-pR[27]][wK[pR[2]]] || (KK[-pR[27]][wK[pR[2]]] = KK[pR[2]](wK[pR[2]]))));
          return KK[pR[15]].join("")
        }
    }()), (() => {
      function KK(...KK) {
        return KK[pR[13]] = pR[2], typeof wR[KK[pR[1]]] === pR[19] ? wR[KK[pR[1]]] = function(...KK) {
          for (XR(KK[pR[13]] = pR[2], KK[pR[2]] = '*vz<%{x)R"rOV9[Ai4>;EQn7YGb1g_,d?UmX`+@]J!otNMsHuq}36:&cP2I~FL/BWf$y^KD.wS|Tja85=kpC0elhZ#(', KK[pR[15]] = "" + (KK[pR[1]] || ""), KK[pR[4]] = KK[pR[15]].length, KK[pR[10]] = [], KK[pR[18]] = pR[1], KK[pR[9]] = pR[1], KK[pR[24]] = -pR[2]), KK[pR[3]] = pR[1]; KK[pR[3]] < KK[pR[4]]; KK[pR[3]]++)
            if (KK[-pR[9]] = KK[pR[2]].indexOf(KK[pR[15]][KK[pR[3]]]), KK[-pR[9]] !== -pR[2])
              if (KK[pR[24]] < pR[1]) KK[pR[24]] = KK[-pR[9]];
              else {
                XR(KK[pR[24]] += KK[-pR[9]] * pR[28], KK[pR[18]] |= KK[pR[24]] << KK[pR[9]], KK[pR[9]] += (KK[pR[24]] & pR[29]) > pR[30] ? pR[31] : pR[32]);
                do {
                  XR(KK[pR[10]].push(KK[pR[18]] & pR[12]), KK[pR[18]] >>= pR[11], KK[pR[9]] -= pR[11])
                } while (KK[pR[9]] > pR[24]);
                KK[pR[24]] = -pR[2]
              } return KK[pR[24]] > -pR[2] && KK[pR[10]].push((KK[pR[18]] | KK[pR[24]] << KK[pR[9]]) & pR[12]), aR(KK[pR[10]])
        }(iR[KK[pR[1]]]) : wR[KK[pR[1]]]
      }
      KK(97) in AR && function(...KK) {
        XR(KK[pR[13]] = pR[1], KK[pR[39]] = function(wK) {
          var iK = [];
          return (wK === pR[2] || wK >= pR[10]) && KK[pR[33]](iK, [], wK, pR[1]), iK
        }, KK[pR[33]] = function(...wK) {
          for (wK[pR[13]] = pR[10], wK[pR[35]] = wK[pR[34]]; wK[pR[35]] < wK[pR[15]]; wK[pR[35]]++) {
            if (wK[pR[2]].length !== wK[pR[35]]) return;
            for (wK[pR[36]] = pR[1]; wK[pR[36]] < wK[pR[15]]; wK[pR[36]]++) KK[pR[4]](wK[pR[2]], [wK[pR[35]], wK[pR[36]]]) && (XR(wK[pR[2]].push([wK[pR[35]], wK[pR[36]]]), KK[pR[33]](wK[pR[1]], wK[pR[2]], wK[pR[15]], wK[pR[35]] + pR[2])), wK[pR[2]].length === wK[pR[15]] && wK[pR[1]].push(KK[pR[16]](wK[pR[2]])), wK[pR[2]].pop())
          }
        }, KK[pR[16]] = function(KK) {
          var wK, iK, pK = [];
          for (wK = KK.length, iK = pR[1]; iK < wK; iK++) {
            var aK;
            for (pK[iK] = "", aK = pR[1]; aK < wK; aK++) pK[iK] += KK[iK][pR[2]] === aK ? "Q" : "."
          }
          return pK
        }, KK[pR[4]] = function(...KK) {
          for (XR(KK[pR[13]] = pR[15], KK[-pR[37]] = KK[pR[1]].length), KK[pR[0]] = pR[1]; KK[pR[0]] < KK[-pR[37]]; KK[pR[0]]++) {
            if (KK[pR[1]][KK[pR[0]]][pR[1]] === KK[pR[2]][pR[1]] || KK[pR[1]][KK[pR[0]]][pR[2]] === KK[pR[2]][pR[2]]) return pR[38];
            if (Math.abs((KK[pR[1]][KK[pR[0]]][pR[1]] - KK[pR[2]][pR[1]]) / (KK[pR[1]][KK[pR[0]]][pR[2]] - KK[pR[2]][pR[2]])) === pR[2]) return pR[38]
          }
          return pR[61]
        }, console.log(KK[pR[39]]))
      }(), KR = (...wK) => {
        function iK(KK) {
          return typeof wR[KK] === pR[19] ? wR[KK] = function(...KK) {
            for (XR(KK[pR[13]] = pR[2], KK[pR[43]] = '.:0@9)v`}~17uw2eBtg_lb<VT^;H!p"nx&rsDfOSz5KXqmcIJ$%(8j+MP#EAR6|?4/i]NhkU,3L>GZC*[=FYdyQaW{o', KK[-pR[40]] = "" + (KK[pR[1]] || ""), KK[-pR[42]] = KK[-pR[40]].length, KK[pR[10]] = [], KK[pR[18]] = pR[1], KK[pR[46]] = pR[1], KK[-pR[45]] = -pR[2]), KK[pR[41]] = pR[1]; KK[pR[41]] < KK[-pR[42]]; KK[pR[41]]++)
              if (KK[pR[44]] = KK[pR[43]].indexOf(KK[-pR[40]][KK[pR[41]]]), KK[pR[44]] !== -pR[2])
                if (KK[-pR[45]] < pR[1]) KK[-pR[45]] = KK[pR[44]];
                else {
                  XR(KK[-pR[45]] += KK[pR[44]] * pR[28], KK[pR[18]] |= KK[-pR[45]] << KK[pR[46]], KK[pR[46]] += (KK[-pR[45]] & pR[29]) > pR[30] ? pR[31] : pR[32]);
                  do {
                    XR(KK[pR[10]].push(KK[pR[18]] & pR[12]), KK[pR[18]] >>= pR[11], KK[pR[46]] -= pR[11])
                  } while (KK[pR[46]] > pR[24]);
                  KK[-pR[45]] = -pR[2]
                } return KK[-pR[45]] > -pR[2] && KK[pR[10]].push((KK[pR[18]] | KK[-pR[45]] << KK[pR[46]]) & pR[12]), aR(KK[pR[10]])
          }(iR[KK]) : wR[KK]
        }
        wK[pR[13]] = pR[2], KK(98) + "v" in AR && function(...KK) {
          var wK;
          XR(KK[pR[13]] = pR[1], wK = function(...KK) {
            XR(KK[pR[13]] = pR[2], this.capacity = KK[pR[1]], this.length = pR[1], this.map = {}, this.head = pR[47], this.tail = pR[47])
          }, wK.prototype.get = function(...KK) {
            var wK;
            return XR(KK[pR[13]] = pR[2], wK = this.map[KK[pR[1]]]), wK ? (this.remove(wK), this.insert(wK.key, wK.val), wK.val) : -pR[2]
          }, wK.prototype.put = function(...KK) {
            XR(KK[pR[13]] = pR[15], this.map[KK[pR[1]]] ? (this.remove(this.map[KK[pR[1]]]), this.insert(KK[pR[1]], KK[pR[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(KK[pR[1]], KK[pR[2]])) : (this.insert(KK[pR[1]], KK[pR[2]]), this.length++))
          }, wK.prototype.remove = function(...KK) {
            XR(KK[pR[13]] = pR[2], KK[pR[2]] = KK[pR[1]].prev, KK[pR[48]] = KK[pR[1]].next), KK[pR[48]] && (KK[pR[48]].prev = KK[pR[2]]), KK[pR[2]] && (KK[pR[2]].next = KK[pR[48]]), this.head === KK[pR[1]] && (this.head = KK[pR[48]]), this.tail === KK[pR[1]] && (this.tail = KK[pR[2]]), delete this.map[KK[pR[1]].key]
          }, wK.prototype.insert = function(...KK) {
            XR(KK[pR[13]] = pR[15], KK[pR[15]] = new List(KK[pR[1]], KK[pR[2]]), this.tail ? (this.tail.next = KK[pR[15]], KK[pR[15]].prev = this.tail, this.tail = KK[pR[15]]) : (this.tail = KK[pR[15]], this.head = KK[pR[15]]), this.map[KK[pR[1]]] = KK[pR[15]])
          }, console.log(wK))
        }();
        const pK = Mj[pR[49]][iK(pR[56])](wK[pR[1]][iK(pR[57])], wK[pR[1]][iK(pR[58]) + iK(pR[59])], wK[pR[1]][iK(pR[50]) + iK(pR[51])]),
          aK = pK[iK(pR[50]) + iK(pR[51])] >= pR[10] ? pK[iK(105) + iK(106)](pR[1]) : pR[47];
        if (aK === pR[47] || !(0, Bt[pR[44]])(aK)) {
          function rK(...KK) {
            for (XR(KK[pR[13]] = pR[2], KK[pR[2]] = '1CarYUVXN8eTotvGh,5(wj^kdMOZgI2"3q06B%Fb_HRnP{$SWJxKc[imEAu<fQ;lDp.s9=L}`47)!]*?@#zy|>&+/:~', KK[-pR[52]] = "" + (KK[pR[1]] || ""), KK[pR[53]] = KK[-pR[52]].length, KK[pR[10]] = [], KK[pR[51]] = pR[1], KK[pR[9]] = pR[1], KK[pR[55]] = -pR[2]), KK[pR[11]] = pR[1]; KK[pR[11]] < KK[pR[53]]; KK[pR[11]]++)
              if (KK[-pR[54]] = KK[pR[2]].indexOf(KK[-pR[52]][KK[pR[11]]]), KK[-pR[54]] !== -pR[2])
                if (KK[pR[55]] < pR[1]) KK[pR[55]] = KK[-pR[54]];
                else {
                  XR(KK[pR[55]] += KK[-pR[54]] * pR[28], KK[pR[51]] |= KK[pR[55]] << KK[pR[9]], KK[pR[9]] += (KK[pR[55]] & pR[29]) > pR[30] ? pR[31] : pR[32]);
                  do {
                    XR(KK[pR[10]].push(KK[pR[51]] & pR[12]), KK[pR[51]] >>= pR[11], KK[pR[9]] -= pR[11])
                  } while (KK[pR[9]] > pR[24]);
                  KK[pR[55]] = -pR[2]
                } return KK[pR[55]] > -pR[2] && KK[pR[10]].push((KK[pR[51]] | KK[pR[55]] << KK[pR[9]]) & pR[12]), aR(KK[pR[10]])
          }

          function QK(...KK) {
            return KK[pR[13]] = pR[2], typeof wR[KK[pR[1]]] === pR[19] ? wR[KK[pR[1]]] = rK(iR[KK[pR[1]]]) : wR[KK[pR[1]]]
          }
          return {
            [iK(pR[60]) + QK(108)]: pR[38],
            [pR[62]]: aK
          }
        }
        const AK = pK[iK(109)](pR[10]),
          XK = Ot(aK) ? ft(aK, AK) : AK,
          VK = Mj[pR[49]][iK(pR[56])](XK[iK(pR[57])], XK[iK(pR[58]) + iK(pR[59])], XK[iK(pR[50]) + iK(pR[51])]);
        return {
          [iK(pR[60]) + iK(110)]: pR[61],
          [pR[62]]: aK,
          [iK(111) + iK(112)]: VK
        }
      }
    })();
    class rR extends Error {
      constructor(KK) {
        super(`Unsupported recording format: header ${null!==KK&&void 0!==KK?KK:"missing"}, reading v${Bt.c.join(", v")}`), this.older = void 0, this.older = (0, Bt.f)(KK)
      }
    }
    const QR = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      WR = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      UR = ["itemName", "amount", "position", "size", "attributes"],
      vR = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      sR = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "Jv", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      jR = ["selectedSlotIndex", "slots"],
      tR = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function RR(KK) {
      return Mj.dU.from(Uint8Array.from(KK))
    }

    function cR(KK) {
      return Array.from(KK)
    }

    function PR(KK, wK) {
      return {
        [KK]: {
          x: wK
        }
      }
    }

    function uR(KK) {
      if (null === KK || "object" !== typeof KK || Array.isArray(KK)) return KK;
      const wK = Object.keys(KK);
      if (1 !== wK.length) return KK;
      const iK = KK[wK[0]];
      return null !== iK && "object" === typeof iK && !Array.isArray(iK) && "x" in iK ? iK.x : KK
    }

    function YR(KK, wK) {
      return void 0 === wK ? null : fj.has(KK) ? null === wK ? null : JSON.stringify(wK) : wK
    }

    function qR(KK, wK) {
      return null === wK && fj.has(KK) ? null : "string" === typeof wK && fj.has(KK) ? JSON.parse(wK) : wK
    }

    function gR(KK, wK, iK) {
      return (0, Uw.K)(iK) ? null : PR(KK, YR(wK, iK))
    }

    function IR(KK, wK) {
      return (0, Uw.K)(wK) ? null : qR(KK, uR(wK))
    }

    function LR(KK) {
      const wK = {};
      for (const iK in KK) {
        const pK = KK[iK];
        wK[iK] = void 0 === pK ? null : pK
      }
      return wK
    }

    function HR(KK) {
      const wK = {};
      for (const iK in KK) {
        const pK = KK[iK];
        null !== pK && void 0 !== pK && (wK[iK] = pK)
      }
      return wK
    }

    function hR(KK, wK) {
      return Object.prototype.hasOwnProperty.call(KK, wK)
    }

    function NR(KK, wK) {
      const iK = {};
      for (const pK in KK) {
        const aK = KK[pK];
        iK[pK] = wK(aK)
      }
      return iK
    }

    function bR(KK, wK, iK) {
      const pK = [];
      for (let aK = 0; aK < wK.length; aK++) {
        const AK = wK[aK];
        hR(KK, AK) && pK.push({
          i: aK,
          v: iK(AK, KK[AK])
        })
      }
      return pK
    }

    function CR(KK, wK, iK) {
      const pK = {};
      for (const aK of KK) {
        const KK = wK[aK.i];
        void 0 !== KK ? pK[KK] = iK(KK, aK.v) : console.error(`Unknown Partial field index ${aK.i}`)
      }
      return pK
    }

    function DR(KK, wK) {
      return (0, Uw.K)(wK) ? null : "Jv" === KK ? function(KK) {
        return PR(yj, bR(KK, vR, ((KK, wK) => gR(Qt[KK], KK, wK))))
      }(wK) : gR(rt[KK], KK, wK)
    }

    function JR(KK, wK) {
      return (0, Uw.K)(wK) ? null : "Jv" === KK ? function(KK) {
        return (0, Uw.K)(KK) ? null : CR(KK, vR, IR)
      }(uR(wK)) : IR(KK, wK)
    }

    function MR(KK) {
      const {
        type: wK,
        ...iK
      } = KK, pK = {};
      for (const XK in iK) {
        const KK = iK[XK];
        pK[XK] = YR(XK, KK)
      }
      if ("chunkAdded" === wK || "chunkRemoved" === wK) pK.rle = RR(pK.rle);
      else if ("playSound" === wK) {
        const KK = pK.Ei;
        pK.Ei = (0, Uw.K)(KK) ? null : LR(KK)
      } else if ("customKillfeed" === wK) {
        var aK, AK;
        pK.killer = LR(null !== (aK = pK.killer) && void 0 !== aK ? aK : {}), pK.victim = LR(null !== (AK = pK.victim) && void 0 !== AK ? AK : {})
      }
      return {
        [wK]: pK
      }
    }

    function OR(KK) {
      const wK = Object.keys(KK)[0],
        iK = KK[wK],
        pK = {};
      for (const XK in iK) {
        const KK = iK[XK];
        pK[XK] = qR(XK, KK)
      }
      if ("chunkAdded" === wK || "chunkRemoved" === wK) pK.rle = cR(pK.rle);
      else if ("playSound" === wK) {
        const KK = pK.Ei;
        pK.Ei = (0, Uw.K)(KK) ? null : HR(KK)
      } else if ("customKillfeed" === wK) {
        var aK, AK;
        pK.killer = HR(null !== (aK = pK.killer) && void 0 !== aK ? aK : {}), pK.victim = HR(null !== (AK = pK.victim) && void 0 !== AK ? AK : {})
      } else "animateEntity" === wK && function(KK) {
        const wK = null === KK || void 0 === KK ? void 0 : KK.Op;
        if ((0, Uw.K)(wK)) return;
        for (const iK in wK) wK[iK].scale ??= []
      }(pK.animationScript);
      return {
        type: wK,
        ...pK
      }
    }

    function dR(KK) {
      var wK, iK;
      return (0, Uw.K)(KK) ? null : {
        name: KK.name,
        amount: null !== (wK = KK.amount) && void 0 !== wK ? wK : null,
        attributes: JSON.stringify(null !== (iK = KK.attributes) && void 0 !== iK ? iK : {})
      }
    }

    function fR(KK) {
      if ((0, Uw.K)(KK)) return null;
      const wK = KK;
      return {
        name: wK.name,
        amount: wK.amount,
        attributes: JSON.parse(wK.attributes)
      }
    }

    function eR(KK) {
      if ((0, Uw.K)(KK)) return null;
      const wK = Array.isArray(KK.slots),
        iK = bR(KK, jR, ((KK, wK) => {
          if ((0, Uw.K)(wK)) return null;
          if ("slots" === KK) {
            const KK = Array.isArray(wK) ? function(KK) {
              const wK = {};
              for (let iK = 0; iK < KK.length; iK++) wK[iK] = KK[iK];
              return wK
            }(wK) : wK;
            return PR(it, function(KK) {
              const wK = {};
              for (const iK in KK) {
                const pK = KK[iK];
                wK[iK] = dR(pK)
              }
              return wK
            }(KK))
          }
          return PR(wt, wK)
        }));
      return {
        fullSlotsArray: wK,
        entries: iK
      }
    }

    function oR(KK) {
      if ((0, Uw.K)(KK)) return;
      const wK = KK.fullSlotsArray;
      return CR(KK.entries, jR, ((KK, iK) => {
        if ((0, Uw.K)(iK)) return null;
        if ("slots" === KK) {
          const KK = function(KK) {
            const wK = {};
            for (const iK in KK) {
              const pK = KK[iK];
              wK[Number(iK)] = fR(pK)
            }
            return wK
          }(uR(iK));
          return wK ? function(KK) {
            const wK = [];
            for (let iK = 0; iK < Uw.j; iK++) wK.push(iK in KK ? KK[iK] : null);
            return wK
          }(KK) : KK
        }
        return uR(iK)
      }))
    }

    function FR(KK) {
      return {
        entities: NR(KK.entities, (KK => bR(KK, sR, DR))),
        items: NR(KK.items, (KK => bR(KK, UR, ((KK, wK) => gR(Wt[KK], KK, wK))))),
        camera: KK.camera,
        hotbar: eR(KK.hotbar),
        playerHud: (0, Uw.K)(KK.playerHud) ? null : bR(KK.playerHud, tR, ((KK, wK) => (0, Uw.K)(wK) ? null : function(KK, wK) {
          return {
            [KK]: wK
          }
        }("double", wK))),
        effects: (0, Uw.K)(KK.effects) ? null : VR(KK.effects),
        uiElements: bR(KK.uiElements, QR, ((KK, wK) => (0, Uw.K)(wK) ? null : JSON.stringify(wK))),
        environment: bR(KK.environment, WR, ((KK, wK) => gR(Ut[KK], KK, wK))),
        structuralEvents: KK.structuralEvents.map(MR),
        ephemeralEvents: KK.ephemeralEvents.map(MR)
      }
    }

    function ZR(KK) {
      var wK;
      const iK = {
          entities: NR(KK.entities, (KK => {
            const wK = CR(KK, sR, JR),
              iK = wK.type ? (0, Jj.q)(wK.type) : null;
            return iK && (wK.type = "Mesh", wK.meshKind = iK.meshKind, wK.meshOpts = iK.meshOpts), wK
          })),
          items: NR(KK.items, (KK => CR(KK, UR, IR))),
          camera: {
            ...KK.camera,
            charging: null !== (wK = KK.camera.charging) && void 0 !== wK && wK
          },
          uiElements: CR(KK.uiElements, QR, ((KK, wK) => "string" === typeof wK ? JSON.parse(wK) : wK)),
          environment: CR(KK.environment, WR, IR),
          structuralEvents: KK.structuralEvents.map((KK => {
            const wK = OR(KK);
            return "Mv" === wK.type ? (wK.fromBlockData ??= null, wK.toBlockData ??= null) : "chunkAdded" !== wK.type && "chunkRemoved" !== wK.type || (wK.sharedBlockData ??= []), wK
          })),
          ephemeralEvents: KK.ephemeralEvents.map((KK => OR(KK)))
        },
        pK = oR(KK.hotbar);
      return void 0 !== pK && (iK.hotbar = pK), (0, Uw.K)(KK.playerHud) || (iK.playerHud = CR(KK.playerHud, tR, ((KK, wK) => (0, Uw.K)(wK) ? null : function(KK) {
        if (null === KK || "object" !== typeof KK || Array.isArray(KK)) return KK;
        const wK = Object.keys(KK);
        return 1 !== wK.length || "int" !== wK[0] && "double" !== wK[0] ? KK : KK[wK[0]]
      }(wK)))), (0, Uw.K)(KK.effects) || (iK.effects = function(KK) {
        const wK = {};
        for (const AK of KK) {
          var iK, pK, aK;
          wK[AK.Wi] || (wK[AK.Wi] = {}), wK[AK.Wi][AK.name] = {
            icon: AK.icon,
            level: AK.level,
            displayName: null !== (iK = AK.displayName) && void 0 !== iK ? iK : null,
            endTick: null !== (pK = AK.endTick) && void 0 !== pK ? pK : null,
            showInNametag: null === (aK = AK.showInNametag) || void 0 === aK || aK
          }
        }
        return wK
      }(KK.effects)), iK
    }
    let xR, yR;
    var zR, SR, mR, TR, GR, ER, kR, lR, nR, BR, Kc;
    const wc = ["b", 0, 1, 8, "c", 83, 214, "g", 5, 108, 170, 255, "length", 63, 3, 182, 125, "undefined", void 0, 70, 173, 6, "fromCodePoint", 7, 12, "push", 32, "a", 81, 104, 91, "e", 23, 8191, 88, 13, 14, 137, 2, 24, 196, "i", 4, 27, 239, "h", 22, 94, 9, 66, 210, 168, 131, 114, 127, 128, 204, "d", 231, 90, !1, 138, 145, 213, 17, 194, null, 237, "f", 177, 164, 150, 71, 144, 16, "u", 512, 159, 244, 189, 89, 216, 15, 33, 119, 195, 1023, 31, 18, 40, 139, 10, 19, 64, 65535, 152, 203, 174, 187, 206, 60, 106, 53, 95, !0, 109, 98, 175, 33554432, 67108864, 133, 236, 190, 43, 221, 76, 134, 99, 171, "dU", 123, 85, 55, 80, "version"];

    function ic(...KK) {
      return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
        for (Vc(KK[wc[12]] = wc[2], KK[wc[5]] = 'HCnBs2iTWU&`DluS^vgMrh/oLz,PJA+@3<_;Zq16f$8jdXEw~cR9x50m:OeI[NQ|.*%4bF(#)="{?y!t7}V]aK>GYkp', KK[wc[0]] = "" + (KK[wc[1]] || ""), KK[wc[4]] = KK[wc[0]].length, KK[-wc[10]] = [], KK[wc[8]] = wc[1], KK[-wc[9]] = wc[1], KK[wc[7]] = -wc[2]), KK[wc[3]] = wc[1]; KK[wc[3]] < KK[wc[4]]; KK[wc[3]]++)
          if (KK[wc[6]] = KK[wc[5]].indexOf(KK[wc[0]][KK[wc[3]]]), KK[wc[6]] !== -wc[2])
            if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[wc[6]];
            else {
              Vc(KK[wc[7]] += KK[wc[6]] * wc[30], KK[wc[8]] |= KK[wc[7]] << KK[-wc[9]], KK[-wc[9]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
              do {
                Vc(KK[-wc[10]].push(KK[wc[8]] & wc[11]), KK[wc[8]] >>= wc[3], KK[-wc[9]] -= wc[3])
              } while (KK[-wc[9]] > wc[23]);
              KK[wc[7]] = -wc[2]
            } return KK[wc[7]] > -wc[2] && KK[-wc[10]].push((KK[wc[8]] | KK[wc[7]] << KK[-wc[9]]) & wc[11]), pc(KK[-wc[10]])
      }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
    }

    function pc(...KK) {
      return KK[wc[12]] = wc[2], typeof TR !== wc[17] && TR ? (new TR).decode(new GR(KK[wc[1]])) : typeof ER !== wc[17] && ER ? ER.from(KK[wc[1]]).toString("utf-8") : nR(KK[wc[1]])
    }

    function ac(...KK) {
      if (KK[wc[12]] = wc[14], KK[wc[1]] === function(...KK) {
          return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
            for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = '!rXbdAmiv6E~UpjTBM80,CG(2N=%fg:4xD"kIP$?@a7>.]}L5OoJ#uF)en_Q[1/htY&R9|zZsWH;*3SlKyw{V^qc`+<', KK[wc[0]] = "" + (KK[wc[1]] || ""), KK[-wc[26]] = KK[wc[0]].length, KK[wc[37]] = [], KK[wc[31]] = wc[1], KK[-wc[32]] = wc[1], KK[-wc[29]] = -wc[2]), KK[wc[3]] = wc[1]; KK[wc[3]] < KK[-wc[26]]; KK[wc[3]]++)
              if (KK[-wc[28]] = KK[wc[27]].indexOf(KK[wc[0]][KK[wc[3]]]), KK[-wc[28]] !== -wc[2])
                if (KK[-wc[29]] < wc[1]) KK[-wc[29]] = KK[-wc[28]];
                else {
                  Vc(KK[-wc[29]] += KK[-wc[28]] * wc[30], KK[wc[31]] |= KK[-wc[29]] << KK[-wc[32]], KK[-wc[32]] += (KK[-wc[29]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                  do {
                    Vc(KK[wc[37]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[-wc[32]] -= wc[3])
                  } while (KK[-wc[32]] > wc[23]);
                  KK[-wc[29]] = -wc[2]
                } return KK[-wc[29]] > -wc[2] && KK[wc[37]].push((KK[wc[31]] | KK[-wc[29]] << KK[-wc[32]]) & wc[11]), pc(KK[wc[37]])
          }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
        }(101) + wc[75]) return KK[wc[2]] + KK[wc[38]]
    }

    function Ac() {}

    function Xc(KK, wK, iK, pK = {}, aK, AK, XK, VK) {
      if (AK || (AK = function(...KK) {
          return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = aK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
        }), aK || (aK = function(...KK) {
          for (Vc(KK[wc[12]] = wc[2], KK[-wc[40]] = 'Zmow/9vY^"X<t+1qAS_aQf#b~Plh3r@cuOECx=L|WUMJ.>7p50Bn$FRkGIV]K&g)!?d8*H}z`y;N{6j4es,2Di([:%T', KK[wc[38]] = "" + (KK[wc[1]] || ""), KK[wc[4]] = KK[wc[38]].length, KK[wc[42]] = [], KK[wc[31]] = wc[1], KK[wc[21]] = wc[1], KK[wc[7]] = -wc[2]), KK[-wc[39]] = wc[1]; KK[-wc[39]] < KK[wc[4]]; KK[-wc[39]]++)
            if (KK[wc[41]] = KK[-wc[40]].indexOf(KK[wc[38]][KK[-wc[39]]]), KK[wc[41]] !== -wc[2])
              if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[wc[41]];
              else {
                Vc(KK[wc[7]] += KK[wc[41]] * wc[30], KK[wc[31]] |= KK[wc[7]] << KK[wc[21]], KK[wc[21]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                do {
                  Vc(KK[wc[42]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[wc[21]] -= wc[3])
                } while (KK[wc[21]] > wc[23]);
                KK[wc[7]] = -wc[2]
              } return KK[wc[7]] > -wc[2] && KK[wc[42]].push((KK[wc[31]] | KK[wc[7]] << KK[wc[21]]) & wc[11]), pc(KK[wc[42]])
        }), Vc(XK = void 0, VK = {
          [ic(103)]: function(...KK) {
            function wK(...KK) {
              return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
                for (Vc(KK[wc[12]] = wc[2], KK[-wc[47]] = 'tmnXieuH5oq6&l9WF%$gUv*@fRc},<Y8QP.rOhGAwBsKMT#~NJ204C=ZSVk{x!z^|L":DaIbdp;E/+)`([_]y>31?7j', KK[-wc[43]] = "" + (KK[wc[1]] || ""), KK[wc[46]] = KK[-wc[43]].length, KK[wc[42]] = [], KK[wc[44]] = wc[1], KK[-wc[49]] = wc[1], KK[wc[23]] = -wc[2]), KK[wc[45]] = wc[1]; KK[wc[45]] < KK[wc[46]]; KK[wc[45]]++)
                  if (KK[wc[48]] = KK[-wc[47]].indexOf(KK[-wc[43]][KK[wc[45]]]), KK[wc[48]] !== -wc[2])
                    if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[wc[48]];
                    else {
                      Vc(KK[wc[23]] += KK[wc[48]] * wc[30], KK[wc[44]] |= KK[wc[23]] << KK[-wc[49]], KK[-wc[49]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                      do {
                        Vc(KK[wc[42]].push(KK[wc[44]] & wc[11]), KK[wc[44]] >>= wc[3], KK[-wc[49]] -= wc[3])
                      } while (KK[-wc[49]] > wc[23]);
                      KK[wc[23]] = -wc[2]
                    } return KK[wc[23]] > -wc[2] && KK[wc[42]].push((KK[wc[44]] | KK[wc[23]] << KK[-wc[49]]) & wc[11]), pc(KK[wc[42]])
              }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
            }
            Vc([
              [KK[wc[27]], KK[wc[50]], KK[wc[4]]], KK[wc[53]]
            ] = Kc, console[wK(wc[29])]("" + KK[wc[27]][wK(105)](".") + (wK(wc[101]) + wK(107)) + KK[wc[4]][wK(wc[9]) + "me"] + wK(wc[105]) + KK[wc[50]]))
          }
        }), wK === AK(110) + AK(111)) {
        function rK(...KK) {
          function wK(...KK) {
            return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
              for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = 'Nct)2{A1V_>,"d`F}(5|48=0?nUXh[@/DB*e3Tmq7rzgSIj.yH$#:&MCE9~i%p^<;6xLJskw+KGRlv!u]fbZWQoaPOY', KK[-wc[51]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[-wc[51]].length, KK[wc[42]] = [], KK[wc[8]] = wc[1], KK[wc[52]] = wc[1], KK[wc[23]] = -wc[2]), KK[wc[3]] = wc[1]; KK[wc[3]] < KK[wc[14]]; KK[wc[3]]++)
                if (KK[wc[41]] = KK[wc[27]].indexOf(KK[-wc[51]][KK[wc[3]]]), KK[wc[41]] !== -wc[2])
                  if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[wc[41]];
                  else {
                    Vc(KK[wc[23]] += KK[wc[41]] * wc[30], KK[wc[8]] |= KK[wc[23]] << KK[wc[52]], KK[wc[52]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                    do {
                      Vc(KK[wc[42]].push(KK[wc[8]] & wc[11]), KK[wc[8]] >>= wc[3], KK[wc[52]] -= wc[3])
                    } while (KK[wc[52]] > wc[23]);
                    KK[wc[23]] = -wc[2]
                  } return KK[wc[23]] > -wc[2] && KK[wc[42]].push((KK[wc[8]] | KK[wc[23]] << KK[wc[52]]) & wc[11]), pc(KK[wc[42]])
            }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
          }
          KK[wc[12]] = wc[1], Vc(KK[wc[0]] = wK(113) + wK(wc[53]) + wK(115) + wK(116) + wK(117) + wK(118) + "om", KK[-wc[56]] = wK(wc[84]) + wK(120) + wK(121) + wK(122) + wK(wc[120]) + "?", KK[wc[57]] = wK(124) + wK(wc[16]) + wK(126) + wK(wc[54]) + wK(wc[55]) + wK(129), KK[wc[0]].match(KK[-wc[56]] + KK[wc[57]]))
        }
        AK(112) in Ac && rK(), Kc = []
      }
      if (wK === AK(130) + AK(wc[52])) {
        function QK(...KK) {
          for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = 'N6uH#K,%1mO>aWi!|Z<`LI${.QrFJ@gq5DtbAP[CdfVck:Spn3^vR~9wx_l8U]B7+j0(h"MXoY2ETe4G=*)/y?;z&}s', KK[wc[38]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[wc[38]].length, KK[wc[59]] = [], KK[wc[31]] = wc[1], KK[-wc[30]] = wc[1], KK[wc[7]] = -wc[2]), KK[wc[3]] = wc[1]; KK[wc[3]] < KK[wc[14]]; KK[wc[3]]++)
            if (KK[wc[58]] = KK[wc[27]].indexOf(KK[wc[38]][KK[wc[3]]]), KK[wc[58]] !== -wc[2])
              if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[wc[58]];
              else {
                Vc(KK[wc[7]] += KK[wc[58]] * wc[30], KK[wc[31]] |= KK[wc[7]] << KK[-wc[30]], KK[-wc[30]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                do {
                  Vc(KK[wc[59]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[-wc[30]] -= wc[3])
                } while (KK[-wc[30]] > wc[23]);
                KK[wc[7]] = -wc[2]
              } return KK[wc[7]] > -wc[2] && KK[wc[59]].push((KK[wc[31]] | KK[wc[7]] << KK[-wc[30]]) & wc[11]), pc(KK[wc[59]])
        }

        function WK(...KK) {
          return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = QK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
        }

        function UK(...KK) {
          Vc(KK[wc[12]] = wc[1], KK[wc[27]] = function(...wK) {
            return Vc(wK[wc[12]] = wc[14], wK[wc[14]] = {}), wK[wc[38]].length !== wK[wc[1]].length + wK[wc[2]].length ? wc[60] : KK[wc[0]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wc[1], wc[1], wc[1], wK[wc[14]])
          }, KK[wc[0]] = function(...wK) {
            return Vc(wK[wc[12]] = wc[23], wK[wc[61]] = wc[60]), wK[wc[8]] >= wK[wc[38]].length ? wc[104] : wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] !== wc[18] ? wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] : (wK[wc[38]][wK[wc[8]]] === wK[wc[1]][wK[wc[14]]] && wK[wc[38]][wK[wc[8]]] === wK[wc[2]][wK[wc[42]]] ? wK[wc[61]] = KK[wc[0]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wK[wc[14]] + wc[2], wK[wc[42]], wK[wc[8]] + wc[2], wK[wc[21]]) || KK[wc[0]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wK[wc[14]], wK[wc[42]] + wc[2], wK[wc[8]] + wc[2], wK[wc[21]]) : wK[wc[38]][wK[wc[8]]] === wK[wc[1]][wK[wc[14]]] ? wK[wc[61]] = KK[wc[0]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wK[wc[14]] + wc[2], wK[wc[42]], wK[wc[8]] + wc[2], wK[wc[21]]) : wK[wc[38]][wK[wc[8]]] === wK[wc[2]][wK[wc[42]]] && (wK[wc[61]] = KK[wc[0]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wK[wc[14]], wK[wc[42]] + wc[2], wK[wc[8]] + wc[2], wK[wc[21]])), wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] = wK[wc[61]], wK[wc[61]])
          }, console.log(KK[wc[27]]))
        }

        function vK(...wK) {
          var iK;
          if (wK[wc[12]] = wc[1], function(...KK) {
              return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
                for (Vc(KK[wc[12]] = wc[2], KK[-wc[46]] = 'fAP")/xe:2S|uQ{M6X]@t3V>dH7=bzy};g[Ia%0^WR9N5_$mB*Ur+1KJ&F.v`kCY4Z8O?ih,nc~!(p#sTwL<DlEGoqj', KK[-wc[15]] = "" + (KK[wc[1]] || ""), KK[wc[4]] = KK[-wc[15]].length, KK[-wc[65]] = [], KK[-wc[51]] = wc[1], KK[wc[64]] = wc[1], KK[wc[23]] = -wc[2]), KK[wc[62]] = wc[1]; KK[wc[62]] < KK[wc[4]]; KK[wc[62]]++)
                  if (KK[-wc[63]] = KK[-wc[46]].indexOf(KK[-wc[15]][KK[wc[62]]]), KK[-wc[63]] !== -wc[2])
                    if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[-wc[63]];
                    else {
                      Vc(KK[wc[23]] += KK[-wc[63]] * wc[30], KK[-wc[51]] |= KK[wc[23]] << KK[wc[64]], KK[wc[64]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                      do {
                        Vc(KK[-wc[65]].push(KK[-wc[51]] & wc[11]), KK[-wc[51]] >>= wc[3], KK[wc[64]] -= wc[3])
                      } while (KK[wc[64]] > wc[23]);
                      KK[wc[23]] = -wc[2]
                    } return KK[wc[23]] > -wc[2] && KK[-wc[65]].push((KK[-wc[51]] | KK[wc[23]] << KK[wc[64]]) & wc[11]), pc(KK[-wc[65]])
              }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
            }(wc[110]) in Ac && function(...KK) {
              KK[wc[12]] = wc[1]
            }(), Vc(iK = function(...wK) {
              return Kc = wK, VK[KK].apply(this)
            }, wK[wc[67]] = pK[KK]), wK[wc[67]]) {
            function AK(...KK) {
              for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = '+ACemJckhpbfNWFnDGBotgKQqw}u)x$[_T@>S*7iO(|{~4,^=Mz%`5avdXIZEY91/8H2#j:V.;yP3s&LR<0?Ur!6"l]', KK[wc[0]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[wc[0]].length, KK[wc[57]] = [], KK[wc[8]] = wc[1], KK[wc[68]] = wc[1], KK[wc[44]] = -wc[2]), KK[wc[45]] = wc[1]; KK[wc[45]] < KK[wc[14]]; KK[wc[45]]++)
                if (KK[wc[41]] = KK[wc[27]].indexOf(KK[wc[0]][KK[wc[45]]]), KK[wc[41]] !== -wc[2])
                  if (KK[wc[44]] < wc[1]) KK[wc[44]] = KK[wc[41]];
                  else {
                    Vc(KK[wc[44]] += KK[wc[41]] * wc[30], KK[wc[8]] |= KK[wc[44]] << KK[wc[68]], KK[wc[68]] += (KK[wc[44]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                    do {
                      Vc(KK[wc[57]].push(KK[wc[8]] & wc[11]), KK[wc[8]] >>= wc[3], KK[wc[68]] -= wc[3])
                    } while (KK[wc[68]] > wc[23]);
                    KK[wc[44]] = -wc[2]
                  } return KK[wc[44]] > -wc[2] && KK[wc[57]].push((KK[wc[8]] | KK[wc[44]] << KK[wc[68]]) & wc[11]), pc(KK[wc[57]])
            }

            function XK(...KK) {
              return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = AK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
            }

            function rK(...KK) {
              Vc(KK[wc[12]] = wc[1], KK[wc[0]] = function(...KK) {
                function wK(...KK) {
                  return KK[wc[12]] = wc[38], VK(pK(rK(KK[wc[1]]), rK(KK[wc[2]])))
                }

                function iK(...KK) {
                  return KK[wc[12]] = wc[14],
                    function(...KK) {
                      var wK, iK, pK, aK;
                      for (Vc(KK[wc[12]] = wc[38], KK[wc[38]] = KK[wc[2]].length, KK[wc[0]] = Array()), KK[wc[42]] = Array(Math.ceil(KK[wc[1]].length / wc[38])), wK = wc[1]; wK < KK[wc[42]].length; wK++) KK[wc[42]][wK] = KK[wc[1]].charCodeAt(wK * wc[38]) << wc[3] | KK[wc[1]].charCodeAt(wK * wc[38] + wc[2]);
                      for (; KK[wc[42]].length > wc[1];) {
                        for (Vc(aK = Array(), pK = wc[1]), wK = wc[1]; wK < KK[wc[42]].length; wK++) Vc(pK = (pK << wc[74]) + KK[wc[42]][wK], iK = Math.floor(pK / KK[wc[38]]), pK -= iK * KK[wc[38]]), (aK.length > wc[1] || iK > wc[1]) && (aK[aK.length] = iK);
                        Vc(KK[wc[0]][KK[wc[0]].length] = pK, KK[wc[42]] = aK)
                      }
                      for (KK[wc[57]] = "", wK = KK[wc[0]].length - wc[2]; wK >= wc[1]; wK--) KK[wc[57]] += KK[wc[2]].charAt(KK[wc[0]][wK]);
                      for (KK[wc[31]] = Math.ceil(KK[wc[1]].length * wc[3] / (Math.log(KK[wc[2]].length) / Math.log(wc[38]))), wK = KK[wc[57]].length; wK < KK[wc[31]]; wK++) KK[wc[57]] = KK[wc[2]][wc[1]] + KK[wc[57]];
                      return KK[wc[57]]
                    }(pK(rK(KK[wc[1]]), rK(KK[wc[2]])), KK[wc[38]])
                }

                function pK(...KK) {
                  KK[wc[12]] = wc[38], KK[wc[38]] = QK(KK[wc[1]]), KK[wc[38]].length > wc[74] && (KK[wc[38]] = uK(KK[wc[38]], KK[wc[1]].length * wc[3]));
                  var wK = Array(wc[74]),
                    iK = Array(wc[74]);
                  for (KK[wc[0]] = wc[1]; KK[wc[0]] < wc[74]; KK[wc[0]]++) Vc(wK[KK[wc[0]]] = 909522486 ^ KK[wc[38]][KK[wc[0]]], iK[KK[wc[0]]] = 1549556828 ^ KK[wc[38]][KK[wc[0]]]);
                  return KK[wc[42]] = uK(wK.concat(QK(KK[wc[2]])), wc[76] + KK[wc[2]].length * wc[3]), WK(uK(iK.concat(KK[wc[42]]), ac(function(...KK) {
                    return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
                      for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = '|rKEIjMFA61w2.]#5=BQi9adNq[k`Y}>Hf+L!<P$RbD%g/_WcTyUpzOh~n"8tC7Vl?m&xv,^){Z3oe;0*Su(@4sJ:GX', KK[wc[70]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[wc[70]].length, KK[wc[42]] = [], KK[wc[31]] = wc[1], KK[wc[73]] = wc[1], KK[wc[72]] = -wc[2]), KK[wc[45]] = wc[1]; KK[wc[45]] < KK[wc[14]]; KK[wc[45]]++)
                        if (KK[wc[71]] = KK[wc[27]].indexOf(KK[wc[70]][KK[wc[45]]]), KK[wc[71]] !== -wc[2])
                          if (KK[wc[72]] < wc[1]) KK[wc[72]] = KK[wc[71]];
                          else {
                            Vc(KK[wc[72]] += KK[wc[71]] * wc[30], KK[wc[31]] |= KK[wc[72]] << KK[wc[73]], KK[wc[73]] += (KK[wc[72]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                            do {
                              Vc(KK[wc[42]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[wc[73]] -= wc[3])
                            } while (KK[wc[73]] > wc[23]);
                            KK[wc[72]] = -wc[2]
                          } return KK[wc[72]] > -wc[2] && KK[wc[42]].push((KK[wc[31]] | KK[wc[72]] << KK[wc[73]]) & wc[11]), pc(KK[wc[42]])
                    }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
                  }(143) + wc[75], wc[76], 256)))
                }

                function AK(...wK) {
                  function pK(...KK) {
                    return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
                      for (Vc(KK[wc[12]] = wc[2], KK[wc[2]] = '~4@<ywx`9("QHvTLAXI#D*C36%u:rZh2{?PfM}G^m!|BRtbE,>&ocN)Oj/7g;F8qdl]$50sS=YiJ.apK1[ne+zWU_kV', KK[-wc[77]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[-wc[77]].length, KK[wc[57]] = [], KK[wc[31]] = wc[1], KK[wc[68]] = wc[1], KK[wc[7]] = -wc[2]), KK[wc[78]] = wc[1]; KK[wc[78]] < KK[wc[14]]; KK[wc[78]]++)
                        if (KK[-wc[38]] = KK[wc[2]].indexOf(KK[-wc[77]][KK[wc[78]]]), KK[-wc[38]] !== -wc[2])
                          if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[-wc[38]];
                          else {
                            Vc(KK[wc[7]] += KK[-wc[38]] * wc[30], KK[wc[31]] |= KK[wc[7]] << KK[wc[68]], KK[wc[68]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                            do {
                              Vc(KK[wc[57]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[wc[68]] -= wc[3])
                            } while (KK[wc[68]] > wc[23]);
                            KK[wc[7]] = -wc[2]
                          } return KK[wc[7]] > -wc[2] && KK[wc[57]].push((KK[wc[31]] | KK[wc[7]] << KK[wc[68]]) & wc[11]), pc(KK[wc[57]])
                    }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
                  }
                  wK[wc[12]] = wc[2];
                  try {
                    KK[wc[0]]
                  } catch (iK) {
                    KK[wc[0]] = wc[1]
                  }
                  for (Vc(wK[wc[2]] = KK[wc[0]] ? pK(wc[73]) + pK(wc[62]) + pK(146) : pK(wc[73]) + pK(147) + pK(148), wK[wc[81]] = "", wK[wc[80]] = wc[18]), wK[wc[79]] = wc[1]; wK[wc[79]] < wK[wc[1]].length; wK[wc[79]]++) Vc(wK[wc[80]] = wK[wc[1]].charCodeAt(wK[wc[79]]), wK[wc[81]] += wK[wc[2]].charAt(wK[wc[80]] >>> wc[42] & wc[82]) + wK[wc[2]].charAt(wK[wc[80]] & wc[82]));
                  return wK[wc[81]]
                }

                function VK(...wK) {
                  wK[wc[12]] = wc[2];
                  try {
                    KK[wc[83]]
                  } catch (aK) {
                    KK[wc[83]] = ""
                  }
                  for (Vc(wK[-wc[85]] = XK(149) + XK(wc[71]) + XK(151) + XK(wc[95]), wK[wc[38]] = "", wK[wc[4]] = wK[wc[1]].length), wK[wc[84]] = wc[1]; wK[wc[84]] < wK[wc[4]]; wK[wc[84]] += wc[14])
                    for (wK[wc[31]] = wK[wc[1]].charCodeAt(wK[wc[84]]) << wc[74] | (wK[wc[84]] + wc[2] < wK[wc[4]] ? wK[wc[1]].charCodeAt(wK[wc[84]] + wc[2]) << wc[3] : wc[1]) | (wK[wc[84]] + wc[38] < wK[wc[4]] ? wK[wc[1]].charCodeAt(wK[wc[84]] + wc[38]) : wc[1]), wK[wc[68]] = wc[1]; wK[wc[68]] < wc[42]; wK[wc[68]]++) wK[wc[84]] * wc[3] + wK[wc[68]] * wc[21] > wK[wc[1]].length * wc[3] ? wK[wc[38]] += KK[wc[83]] : wK[wc[38]] += wK[-wc[85]].charAt(wK[wc[31]] >>> wc[21] * (wc[14] - wK[wc[68]]) & wc[13]);
                  return wK[wc[38]]
                }

                function rK(...KK) {
                  var wK, iK;
                  for (Vc(KK[wc[12]] = wc[2], KK[wc[2]] = "", KK[wc[46]] = -wc[2]); ++KK[wc[46]] < KK[wc[1]].length;) Vc(wK = KK[wc[1]].charCodeAt(KK[wc[46]]), iK = KK[wc[46]] + wc[2] < KK[wc[1]].length ? KK[wc[1]].charCodeAt(KK[wc[46]] + wc[2]) : wc[1]), 55296 <= wK && wK <= 56319 && 56320 <= iK && iK <= 57343 && Vc(wK = 65536 + ((wK & wc[86]) << wc[91]) + (iK & wc[86]), KK[wc[46]]++), wK <= wc[54] ? KK[wc[2]] += String.fromCharCode(wK) : wK <= 2047 ? KK[wc[2]] += String.fromCharCode(192 | wK >>> wc[21] & wc[87], wc[55] | wK & wc[13]) : wK <= wc[94] ? KK[wc[2]] += String.fromCharCode(224 | wK >>> wc[24] & wc[82], wc[55] | wK >>> wc[21] & wc[13], wc[55] | wK & wc[13]) : wK <= 2097151 && (KK[wc[2]] += String.fromCharCode(240 | wK >>> wc[88] & wc[23], wc[55] | wK >>> wc[24] & wc[13], wc[55] | wK >>> wc[21] & wc[13], wc[55] | wK & wc[13]));
                  return KK[wc[2]]
                }

                function QK(...KK) {
                  for (Vc(KK[wc[12]] = wc[2], KK[wc[2]] = Array(KK[wc[1]].length >> wc[38])), KK[wc[0]] = wc[1]; KK[wc[0]] < KK[wc[2]].length; KK[wc[0]]++) KK[wc[2]][KK[wc[0]]] = wc[1];
                  for (KK[wc[0]] = wc[1]; KK[wc[0]] < KK[wc[1]].length * wc[3]; KK[wc[0]] += wc[3]) KK[wc[2]][KK[wc[0]] >> wc[8]] |= (KK[wc[1]].charCodeAt(KK[wc[0]] / wc[3]) & wc[11]) << wc[39] - KK[wc[0]] % wc[26];
                  return KK[wc[2]]
                }

                function WK(...KK) {
                  for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = ""), KK[wc[90]] = wc[1]; KK[wc[90]] < KK[wc[1]].length * wc[26]; KK[wc[90]] += wc[3]) KK[wc[27]] += String.fromCharCode(KK[wc[1]][KK[wc[90]] >> wc[8]] >>> wc[39] - KK[wc[90]] % wc[26] & wc[11]);
                  return KK[wc[27]]
                }

                function UK(...KK) {
                  return KK[wc[12]] = wc[38], KK[wc[1]] >>> KK[wc[2]] | KK[wc[1]] << wc[26] - KK[wc[2]]
                }

                function vK(...KK) {
                  return KK[wc[12]] = wc[38], KK[wc[1]] >>> KK[wc[2]]
                }

                function sK(...KK) {
                  return KK[wc[12]] = wc[14], KK[wc[1]] & KK[wc[2]] ^ ~KK[wc[1]] & KK[wc[38]]
                }

                function jK(...KK) {
                  return KK[wc[12]] = wc[14], KK[wc[1]] & KK[wc[2]] ^ KK[wc[1]] & KK[wc[38]] ^ KK[wc[2]] & KK[wc[38]]
                }

                function tK(...KK) {
                  return KK[wc[12]] = wc[2], UK(KK[wc[1]], wc[38]) ^ UK(KK[wc[1]], wc[35]) ^ UK(KK[wc[1]], wc[46])
                }

                function RK(...KK) {
                  return KK[wc[12]] = wc[2], UK(KK[wc[1]], wc[21]) ^ UK(KK[wc[1]], 11) ^ UK(KK[wc[1]], 25)
                }

                function cK(...KK) {
                  return KK[wc[12]] = wc[2], UK(KK[wc[1]], wc[23]) ^ UK(KK[wc[1]], wc[88]) ^ vK(KK[wc[1]], wc[14])
                }

                function PK(...KK) {
                  return KK[wc[12]] = wc[2], UK(KK[wc[1]], wc[64]) ^ UK(KK[wc[1]], wc[92]) ^ vK(KK[wc[1]], wc[91])
                }

                function uK(...wK) {
                  var iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK, uK;
                  for (Vc(wK[wc[12]] = wc[38], wK[wc[27]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), wK[wc[0]] = new Array(wc[93])), Vc(wK[wc[1]][wK[wc[2]] >> wc[8]] |= wc[55] << wc[39] - wK[wc[2]] % wc[26], wK[wc[1]][(wK[wc[2]] + wc[93] >> wc[48] << wc[42]) + wc[82]] = wK[wc[2]]), WK = wc[1]; WK < wK[wc[1]].length; WK += wc[74]) {
                    for (Vc(iK = wK[wc[27]][wc[1]], pK = wK[wc[27]][wc[2]], aK = wK[wc[27]][wc[38]], AK = wK[wc[27]][wc[14]], XK = wK[wc[27]][wc[42]], VK = wK[wc[27]][wc[8]], rK = wK[wc[27]][wc[21]], QK = wK[wc[27]][wc[23]]), UK = wc[1]; UK < wc[93]; UK++) Vc(UK < wc[74] ? wK[wc[0]][UK] = wK[wc[1]][UK + WK] : wK[wc[0]][UK] = YK(YK(YK(PK(wK[wc[0]][UK - wc[38]]), wK[wc[0]][UK - wc[23]]), cK(wK[wc[0]][UK - wc[82]])), wK[wc[0]][UK - wc[74]]), vK = YK(YK(YK(YK(QK, RK(XK)), sK(XK, VK, rK)), KK[wc[38]][UK]), wK[wc[0]][UK]), uK = YK(tK(iK), jK(iK, pK, aK)), QK = rK, rK = VK, VK = XK, XK = YK(AK, vK), AK = aK, aK = pK, pK = iK, iK = YK(vK, uK));
                    Vc(wK[wc[27]][wc[1]] = YK(iK, wK[wc[27]][wc[1]]), wK[wc[27]][wc[2]] = YK(pK, wK[wc[27]][wc[2]]), wK[wc[27]][wc[38]] = YK(aK, wK[wc[27]][wc[38]]), wK[wc[27]][wc[14]] = YK(AK, wK[wc[27]][wc[14]]), wK[wc[27]][wc[42]] = YK(XK, wK[wc[27]][wc[42]]), wK[wc[27]][wc[8]] = YK(VK, wK[wc[27]][wc[8]]), wK[wc[27]][wc[21]] = YK(rK, wK[wc[27]][wc[21]]), wK[wc[27]][wc[23]] = YK(QK, wK[wc[27]][wc[23]]))
                  }
                  return wK[wc[27]]
                }

                function YK(...KK) {
                  return Vc(KK[wc[12]] = wc[38], KK[wc[38]] = (KK[wc[1]] & wc[94]) + (KK[wc[2]] & wc[94]), KK[wc[14]] = (KK[wc[1]] >> wc[74]) + (KK[wc[2]] >> wc[74]) + (KK[wc[38]] >> wc[74])), KK[wc[14]] << wc[74] | KK[wc[38]] & wc[94]
                }
                return Vc(KK[wc[12]] = wc[1], KK[wc[0]] = wc[1], KK[wc[83]] = ""), KK[wc[38]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                  hex: function(...KK) {
                    return KK[wc[12]] = wc[2], AK(function(...KK) {
                      return KK[wc[12]] = wc[2], WK(uK(QK(KK[wc[1]]), KK[wc[1]].length * wc[3]))
                    }(rK(KK[wc[1]])))
                  },
                  b64: wK,
                  any: iK,
                  hex_hmac: function(...KK) {
                    return KK[wc[12]] = wc[38], AK(pK(rK(KK[wc[1]]), rK(KK[wc[2]])))
                  },
                  b64_hmac: wK,
                  any_hmac: iK
                }
              }(), console.log(KK[wc[0]]))
            }
            XK(wc[116]) + "l" in Ac && rK(), wK[wc[67]]
          }
          return iK
        }
        WK(132) in Ac && UK(), XK = BR[KK] || (BR[KK] = vK())
      } else {
        function sK(...KK) {
          for (Vc(KK[wc[12]] = wc[2], KK[-wc[97]] = 'P>g.jxw/+fVAu@cE|#}_=n!,Lq*kl82oR3;m"5pF%h$7N^Sy~Ub){HO[(BdG`X:WQsC4KYI?1e0D&<Mz9TiJatrZv6]', KK[-wc[96]] = "" + (KK[wc[1]] || ""), KK[-wc[95]] = KK[-wc[96]].length, KK[wc[42]] = [], KK[-wc[99]] = wc[1], KK[wc[21]] = wc[1], KK[wc[7]] = -wc[2]), KK[wc[45]] = wc[1]; KK[wc[45]] < KK[-wc[95]]; KK[wc[45]]++)
            if (KK[wc[98]] = KK[-wc[97]].indexOf(KK[-wc[96]][KK[wc[45]]]), KK[wc[98]] !== -wc[2])
              if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[wc[98]];
              else {
                Vc(KK[wc[7]] += KK[wc[98]] * wc[30], KK[-wc[99]] |= KK[wc[7]] << KK[wc[21]], KK[wc[21]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                do {
                  Vc(KK[wc[42]].push(KK[-wc[99]] & wc[11]), KK[-wc[99]] >>= wc[3], KK[wc[21]] -= wc[3])
                } while (KK[wc[21]] > wc[23]);
                KK[wc[7]] = -wc[2]
              } return KK[wc[7]] > -wc[2] && KK[wc[42]].push((KK[-wc[99]] | KK[wc[7]] << KK[wc[21]]) & wc[11]), pc(KK[wc[42]])
        }

        function jK(...KK) {
          return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = sK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
        }

        function tK(...KK) {
          KK[wc[12]] = wc[1]
        }
        jK(153) + "_" in Ac && tK(), XK = VK[KK]()
      }
      if (iK === AK(156) + AK(157)) {
        function RK(...KK) {
          for (Vc(KK[wc[12]] = wc[2], KK[wc[101]] = 'A/PZnMGhlIQSB,L*[`}6q($Vd1NH?vu{c<:%CtR"zs9~_82fy.7T=ie+Ep!U05xX3kYb)4^|>aoWm&;]OgJw#FjDKr@', KK[wc[0]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[wc[0]].length, KK[wc[42]] = [], KK[wc[31]] = wc[1], KK[wc[68]] = wc[1], KK[wc[23]] = -wc[2]), KK[wc[45]] = wc[1]; KK[wc[45]] < KK[wc[14]]; KK[wc[45]]++)
            if (KK[wc[102]] = KK[wc[101]].indexOf(KK[wc[0]][KK[wc[45]]]), KK[wc[102]] !== -wc[2])
              if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[wc[102]];
              else {
                Vc(KK[wc[23]] += KK[wc[102]] * wc[30], KK[wc[31]] |= KK[wc[23]] << KK[wc[68]], KK[wc[68]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                do {
                  Vc(KK[wc[42]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[wc[68]] -= wc[3])
                } while (KK[wc[68]] > wc[23]);
                KK[wc[23]] = -wc[2]
              } return KK[wc[23]] > -wc[2] && KK[wc[42]].push((KK[wc[31]] | KK[wc[23]] << KK[wc[68]]) & wc[11]), pc(KK[wc[42]])
        }

        function cK(...KK) {
          return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = RK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
        }
        return {
          [cK(158) + cK(wc[77])]: XK
        }
      } {
        function PK(...KK) {
          for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = 'A#LhBjlceNDVPaqtpidosbnXgfGSIkOmFrHQJUMEYKZTCWR/1u2zy_({[x+}?`.*v]|;&,49<806=")~5w$>!:^%3@7', KK[wc[0]] = "" + (KK[wc[1]] || ""), KK[wc[4]] = KK[wc[0]].length, KK[wc[42]] = [], KK[wc[31]] = wc[1], KK[wc[68]] = wc[1], KK[wc[7]] = -wc[2]), KK[wc[45]] = wc[1]; KK[wc[45]] < KK[wc[4]]; KK[wc[45]]++)
            if (KK[wc[48]] = KK[wc[27]].indexOf(KK[wc[0]][KK[wc[45]]]), KK[wc[48]] !== -wc[2])
              if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[wc[48]];
              else {
                Vc(KK[wc[7]] += KK[wc[48]] * wc[30], KK[wc[31]] |= KK[wc[7]] << KK[wc[68]], KK[wc[68]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                do {
                  Vc(KK[wc[42]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[wc[68]] -= wc[3])
                } while (KK[wc[68]] > wc[23]);
                KK[wc[7]] = -wc[2]
              } return KK[wc[7]] > -wc[2] && KK[wc[42]].push((KK[wc[31]] | KK[wc[7]] << KK[wc[68]]) & wc[11]), pc(KK[wc[42]])
        }

        function uK(...KK) {
          return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = PK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
        }

        function YK(...KK) {
          Vc(KK[wc[12]] = wc[1], KK[-wc[61]] = function(...wK) {
            return Vc(wK[wc[12]] = wc[14], wK[wc[103]] = {}), wK[wc[38]].length !== wK[wc[1]].length + wK[wc[2]].length ? wc[60] : KK[wc[2]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wc[1], wc[1], wc[1], wK[wc[103]])
          }, KK[wc[2]] = function(...wK) {
            return Vc(wK[wc[12]] = wc[23], wK[wc[27]] = wc[60]), wK[wc[8]] >= wK[wc[38]].length ? wc[104] : wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] !== wc[18] ? wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] : (wK[wc[38]][wK[wc[8]]] === wK[wc[1]][wK[wc[14]]] && wK[wc[38]][wK[wc[8]]] === wK[wc[2]][wK[wc[42]]] ? wK[wc[27]] = KK[wc[2]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wK[wc[14]] + wc[2], wK[wc[42]], wK[wc[8]] + wc[2], wK[wc[21]]) || KK[wc[2]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wK[wc[14]], wK[wc[42]] + wc[2], wK[wc[8]] + wc[2], wK[wc[21]]) : wK[wc[38]][wK[wc[8]]] === wK[wc[1]][wK[wc[14]]] ? wK[wc[27]] = KK[wc[2]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wK[wc[14]] + wc[2], wK[wc[42]], wK[wc[8]] + wc[2], wK[wc[21]]) : wK[wc[38]][wK[wc[8]]] === wK[wc[2]][wK[wc[42]]] && (wK[wc[27]] = KK[wc[2]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wK[wc[14]], wK[wc[42]] + wc[2], wK[wc[8]] + wc[2], wK[wc[21]])), wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] = wK[wc[27]], wK[wc[27]])
          }, console.log(KK[-wc[61]]))
        }
        return uK(160) in Ac && YK(), XK
      }
    }

    function Vc() {
      Vc = function() {}
    }
    Vc(zR = {}, SR = [",*2@e5)LNWGD.]%gsjTU;7G;Q5rrSV~_<on3<0ZggOswj(t,{_#xWQ}Oi", ":_^U:9gZ4O:IyZK$5*8P<#dE|:pyqcD", "soaAL1u.@|U*;uD11#n", "~*IAf{q;U*_%F~bg&AGJk]ie~%#JS,JoDoq@>!(xnS>zI(5$$AA@i>~>eua2C", 'jA@?@#`|Q:o&;R6g$Ay@/Fo5H%6J%FY/A"lm@=9C', 'j"iT?1rEUvhFIP/PIq^i3;ue:eP&](_q!b_{vF`5EI~uB,S', "qrx5&~xnU&Hb5lQvD3K,&F>f(M1@7#*@A[n", "HD5m059wF05%C", "&O5x3byT?W47t,3A/*93{}hC", '!b[mow2l].v)KFpJ50H+n~afJ*]g&2*@Qu=9G<)"vS`~g2', '}@r"!1j|ql+F"c,A#~}3(m:n', "<i[AKIeL40XhP1nZf08{E|#lBULB.P#1L#2?_;3xEg", "vfEm0al5eQ0ze}u", "?:u?NaRnHOmJt1WgcH", ";~JT@#{$_M+t/2l6c@Oi}O5o9[b%.ST", "*Ba5/xY>.[kyv~<L(0_{hFTT(e)7Pn", "bX89~:UF<|H)eu>JQ*|c>XZn", "WEuxf0;AYe5?.)k$q~%W", '!J4yC[2MO*:;QF>$tQA@S"a_IIz)GuaJsj(JI6cMT&', "%~#iQ~MM.5`mgNzo]I<PWm_+NIo?pc0$ZDwUG#9|N`K[;1@8UfqmP1~n", '@":=>X!iPrgFpzDMs%n', "v3>Jo!8.<Ub%s66qH0Am|62TT", "k=&PNyhlBUKW}~#@Dc[@WRlzk*~Ia;:;b9y#%_vl;.gl.IZg#Xu@UtXCT", "tql&aI;O5l/rcsJ$2s?RFF9;RMe", 'p*HiV}7_FeZB{uR_&f(JYxV"P*d7|(G$1o~0d0No5l{7Vn', 'SERA=~9T40d7s6B@K@jyN~x"r0NhJPe$](C', "N0j&KFeEr.cQsP+Z*b^{:6|9F0x@W6&,dvG?TtFo0M", "9@DyB_KCt[6Q|u`zdQr&", "`g0@dNwwwWjm1z}f<B+?w9NFwhq", 'L"by<IwC4[,_?Bf,c~fcw6YL9.m', "~,g9O)4oFlvQl)6Muf<+[(|F!g@m@uy1b8L<itX;g0<", "rUtx,K9AOu", "5_Q@59qT1.8B?B", '^[Ks"?K$YeYDNZ)gwDB', ">6U{O5X;YvYMN[Z+=*C", "!*w0~alw#lm(Z]BgGB+TqqHg.S=yOq5fHf6Jd{1g_Mx", "TDU0.e=|,u%7;V@+9OeW", "|bdTJfhw`Q_F/}I;UE(@UO`{HD#4>(FL2D4AqIjMx07cv~1L", "bB9AlOwM[`ub]B]_9_0s@!Yb]MutjeAo6v45Ec^Eg0g~C", "JE<)uQgn#.>AY]_v2#1@A##lt5+_1N111qdAXqsLPvJrP,$zyH", "D,1Tk=ZZtWhB8zDr<[/sC~oA^h%JK72@~rosMQ0e[`J_PR7P|bG=><Z.)rriC", "ljR3p=ax3[KD*~No;[F&5eH", 'XQg9i_STg[[h9e~f=QimT""DV|=CO[I$vO9)3xQLP*vQy)|v7r{A!mH', '|JG?|[YE"`;?o]Z1Y*9yz]DeR[,&~Iu', '<oX"(5Q"x.t}kLB+|~T?3;F$|[UoEl3A5b!c)tt9^|fLkLof^C', '(bR9.EjCzr"c0z)@?9lm(Q$C', 'C%b,"}`l`Q]"|B', "n;m=yFwlBDmzAslP5XvPI_5w/Mr?,NFz&oH+|e?EugdsRqCLZ~C", "UOT+YOhl/.c=onG$?iL<x|)Ls", "Rr<iU>clP*73bB", "}*9AJf}TvS~:.IeZcXf=j{YbPvM~g2Y/@U^i", 'y@(s&[*A?:Ig}LO__[{ADQrENQ,9bSBqPA@?D~kosUU0$~G;"9&AW?$|=*{4H', "7JhTJIe+jWoeDSmfW|8)SZXTtg);tu%ZE#2mM", "|=+Ji}Sz~5`{&,*+>I3iV]}TB", "COA&_=QLyuO", 'p6/@%~pL"Q(yOL$6Tb[5sm(i3DTBd]B+,_!s=}PMZ0@mC', ";o3=`ReE75YD6,sL^Dr&_I`5HOg)b[XPB30sp!fn", 'gg^!h#h;EIY.aS.vm9mcy"BM}|rVC', "cDg9pK^Z5.Bq#,RJgEn3J;ueMU(zsB)Myu^!a#,xjv[sFspZ$*^+H)9lU*_", "R,/?tm;O[`dmKsZvEr)c4tn7P*OxgNEfEbyJ/#SwaO3?t#rP4b#sg", "_D{3CZy9;D7srP:$>~4&c6jwB", "n%sRKK2}$*#yD)QAobg)A", "~@qmmEs(qlU{L)1LWA!@%5clUeju`,U10XhT", "rr|?D~++d`74mPMrhC", "+O;3`}MwQ:1@{(SP%XVy0|Ul7[pRHPy6rE6J[6KT`Qeg!c%vt95sUZfgT", "Tce9j{++Q|p4,utP(0wc?ZbDeu", 'iOh"axRgL*9=z^p/vC', "g9IWL16l%Oec#1hf`#4,${:eS%pZ?IW,yJmcuRiE{`j&OLFMob:UG<rx{r,FC", 'k6c00(P5qlg_Ca$zPrR).EQLslA)>(p^D,"3H)5$2l+uZweA)BYcb[bi.U', "ebF#vOBzalEv)]5$!:N?RV_Z!5G4;([8tvyTVx%LbM>S9eZ1#H", "D#mxIt3+3DTr7PCoHsn3a]HW9U=sEqgr$9e9,IJ+5l", ",f9W0|c$BM;)ec,APEV9uOvF%[Wi}[g_5B3i|[F99.LrC", "VINxOEYxxU;FKLfMs[_{o#ue}[<*JP1g_[`A2}Nwb0rm+2`,V9oc_ci(+g", "Zo:=>x?fU&", "Bho<?FKo+g", "UE95Jw)>v|/?g}Qv!z43q{QnRM3t`]<oNb}9Um^Z9U,rxPTL/O4W!OTC", "L#@J~b_7R0.=>1R_oSvP&>?LdIp4DZxPTOc9e(kTw[T^6,i1Yrl&M", "Ebdm<KKvzQ`rHPg_biryiFH", "1vNTW[LxHS1tBVm$:o0@QaXC+IU*5[a_Hj$95a#$B", "W,ZA9|*9R[3?IVcPMO8{vQ+L;[v~ju0;ro%3]!Rn", 'UOh@N9~e(lJF9P"Mj,EJ|tkOT', "}zH<Eb8.cOz", 'R~3cOy8E?ui0*LxP#X!c1K"f2l2i<)QZ;0C', '`cQ=2F(Dj:%Ek~w,(XwU`Ffg}gA&xI_+pQ|c9:"Dx0n^C', "/U6=:(EfIIv*8N^f+C", "@SL+*)vM[WM)YSn+e,[y*~G;8r[7~)+vqA~=k<}T[Q~%A^R_iC", '"`gPa1K;ES$Ld]?,evn', "3_!@{RXC{:*Ecs4+>u)c:)<$,IbW+NR_yuV9!?kC", '+[K,=}gLI:eT1lD12jy"8{ng~|Ar)]D1|Q@x1=r"9UL?%z&Mu[iUD', ";oyRPKoT<Sp(DS]J$f@x^mi+>eA_=)r_RBDyXy5$s", "yIy@*ENl%U+F]I]$yz~=[~JWROxF6n>fp~+x7?0x4[@B1NTgXOQxVXfxi", "V~3iLx}F7[B^laKf?X@U", "&gQmxekv=*B9]nDz0Ug9${L.Z.):PRAA?v42B~$;Yr9|C", "doG?*~];B[CVSnAogE}9HEqTs", "|*y@w{=T7gY4fBgP%@!?^}O{8Qotg2", "#o$+j9NFw|hm`RD,3j!sfw,W}OS)*Z+A&AlTC6$TWl$=:shJ{QE@wqi>]OrBC", "v#J&QtH", "Y_j)jVpLqeub`BJ;j#SUV!DEn[`)=zb1/bIAA;zwK00", "&cn2[e>Q^D:T61IA", 'nc^0s>3.ol9IG,2jkruT.m&EOeQuHBWzCj,PJ#mov[D{`BA8U#["%5dLm.x', "J*70)Z<wX`e:h[G;{`m=ENgn", "fZx6|)FX", "%91@y}rn", "(9@i_=*C", "D04+K(t", "PKR=}", "xjwi2Aqm", "QV]5b*t", "ZbrQ&Z&n", "#j}]>wQt", "gbFX4{Hm", "Ug~yt", '#l~"[{8m', "]VbX.R]N", "{Q(A&%uc", "skS/xPBc", "H(7Xgkrc", "~*SUB!5t", "2eql!wjt", "eGS/^v^?$<h6td{", "=<:&G=~?KCF#|k1", "&0HVW/L#0:Y9I2{", '9E1Hh;e0D8%:T+"', "F)`/Ag~?>:MkId{", '[FLDI]mtOixHkT"DC0gU47f#epAyn?A', 'Ci,U%6=k|%Zjr2.*?ykHOh2G7Caj@p"', "EE&wX;A;g^xHtH5`[yyXYhQ<C(.<W]A", "fn<@0hA;U(dsTdI`MT2w?;|.o:7]sd{", "MT@Hc3H#epijr2.*?yMHOh2GV1Q9o~1", "&0@HRmXQE(.<Zeo}MKP)ThEA}_a9N", "o/<6SxRo", "wKoh3", "rX{mrTtu", "HNO/2sMA", "4{r}Fv_C", ">Fnq", "WTZItj!=*@Q", "=h3J*k8_0DL", "l<GI(+Hp,V<", "64oK*l%/zGm", "o<530!;FuDx", "lJ#G3l_MXY4", "o<.GWsVFsD<", "`^H6vhOK", "{,+SdML4", ":lm:Kt!4", "VQ(oX", ":lm:P5T@", "2H+N%", "[c?J8=UO8X|Fx=DuJ{Jk", "=%xkAEw(MEJ*V}!@nn+p", "IQwaMP^P7/f#~uaO_E*b", "P#9vh@$N+p3yW<jo`[Wm", "Nvzfv3!g", "BKmR$9=g", "`^)+$eo>", "{g[3OWuo", "/u($f", "5?Jc9O?P", "IoRnN", "skH6s,PL", "e*7i175C", "8M3^SNOA", "Y0N#iE9{", ";;ND~/goP]", "S$*]rR=u", "yI{V~o:", 'x|F9`sB"g', "yI{V~oRu", "G~}F", "38Y9ohUH", "tPS;892H", '}"4}(R6H', "]7^XB", "|7U>?apE", "xpO}N", "^>Dp&e>E", "KXLxm", "68F^u{1", "9+>X)SLA", "ig?^x3HA", "Cd)i=<kK", "Cm4Z", ",>^Hs`rK", 'w*,"JkSAhP)(h', "0b|]JkdK", "CmWG"]), Vc(mR = function(...KK) {
      Vc(KK[wc[12]] = wc[1], KK[wc[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], KK[-wc[13]] = wc[18], KK[wc[4]] = []);
      try {
        Vc(KK[-wc[13]] = Object, KK[wc[4]][wc[25]]("".__proto__.constructor.name))
      } catch (SR) {}
      KK: for (KK[wc[14]] = wc[1]; KK[wc[14]] < KK[wc[15]][wc[12]]; KK[wc[14]]++) try {
        for (KK[-wc[13]] = KK[wc[15]][KK[wc[14]]](), KK[-wc[16]] = wc[1]; KK[-wc[16]] < KK[wc[4]][wc[12]]; KK[-wc[16]]++)
          if (typeof KK[-wc[13]][KK[wc[4]][KK[-wc[16]]]] === wc[17]) continue KK;
        return KK[-wc[13]]
      } catch (SR) {}
      return KK[-wc[13]] || this
    }() || {}, TR = mR.TextDecoder, GR = mR.Uint8Array, ER = mR[wc[119]], kR = mR.String || String, lR = mR.Array || Array, nR = function(...KK) {
      return Vc(KK[wc[12]] = wc[1], KK[wc[0]] = new lR(wc[55]), KK[wc[2]] = kR[wc[22]] || kR.fromCharCode, KK[-wc[13]] = []),
        function(...wK) {
          for (Vc(wK[wc[12]] = wc[2], wK[-wc[20]] = wc[18], wK[wc[0]] = wc[18], wK[wc[4]] = wK[wc[1]][wc[12]], KK[-wc[13]][wc[12]] = wc[1]), wK[-wc[19]] = wc[1]; wK[-wc[19]] < wK[wc[4]];) Vc(wK[wc[0]] = wK[wc[1]][wK[-wc[19]]++], wK[wc[0]] <= wc[54] ? wK[-wc[20]] = wK[wc[0]] : wK[wc[0]] <= 223 ? wK[-wc[20]] = (wK[wc[0]] & wc[87]) << wc[21] | wK[wc[1]][wK[-wc[19]]++] & wc[13] : wK[wc[0]] <= wc[44] ? wK[-wc[20]] = (wK[wc[0]] & wc[82]) << wc[24] | (wK[wc[1]][wK[-wc[19]]++] & wc[13]) << wc[21] | wK[wc[1]][wK[-wc[19]]++] & wc[13] : kR[wc[22]] ? wK[-wc[20]] = (wK[wc[0]] & wc[23]) << wc[88] | (wK[wc[1]][wK[-wc[19]]++] & wc[13]) << wc[24] | (wK[wc[1]][wK[-wc[19]]++] & wc[13]) << wc[21] | wK[wc[1]][wK[-wc[19]]++] & wc[13] : (wK[-wc[20]] = wc[13], wK[-wc[19]] += wc[14]), KK[-wc[13]][wc[25]](KK[wc[0]][wK[-wc[20]]] || (KK[wc[0]][wK[-wc[20]]] = KK[wc[2]](wK[-wc[20]]))));
          return KK[-wc[13]].join("")
        }
    }()), Vc(BR = Object[ic(102)](wc[66]), Kc = void 0), [][wc[12]] = wc[1], ic(161) + "H" in Ac && function(...KK) {
      Vc(KK[wc[12]] = wc[1], KK[wc[0]] = function(...wK) {
        return Vc(wK[wc[12]] = wc[14], wK[wc[27]] = {}), wK[wc[38]].length !== wK[wc[1]].length + wK[wc[2]].length ? wc[60] : KK[wc[2]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wc[1], wc[1], wc[1], wK[wc[27]])
      }, KK[wc[2]] = function(...wK) {
        return Vc(wK[wc[12]] = wc[23], wK[wc[27]] = wc[60]), wK[wc[8]] >= wK[wc[38]].length ? wc[104] : wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] !== wc[18] ? wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] : (wK[wc[38]][wK[wc[8]]] === wK[wc[1]][wK[wc[14]]] && wK[wc[38]][wK[wc[8]]] === wK[wc[2]][wK[wc[42]]] ? wK[wc[27]] = KK[wc[2]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wK[wc[14]] + wc[2], wK[wc[42]], wK[wc[8]] + wc[2], wK[wc[21]]) || KK[wc[2]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wK[wc[14]], wK[wc[42]] + wc[2], wK[wc[8]] + wc[2], wK[wc[21]]) : wK[wc[38]][wK[wc[8]]] === wK[wc[1]][wK[wc[14]]] ? wK[wc[27]] = KK[wc[2]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wK[wc[14]] + wc[2], wK[wc[42]], wK[wc[8]] + wc[2], wK[wc[21]]) : wK[wc[38]][wK[wc[8]]] === wK[wc[2]][wK[wc[42]]] && (wK[wc[27]] = KK[wc[2]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wK[wc[14]], wK[wc[42]] + wc[2], wK[wc[8]] + wc[2], wK[wc[21]])), wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] = wK[wc[27]], wK[wc[27]])
      }, console.log(KK[wc[0]]))
    }(), Vc(xR = (...KK) => {
      function wK(...KK) {
        return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
          for (Vc(KK[wc[12]] = wc[2], KK[wc[2]] = '1AhCFBPnqXVTEYQsWiZftjkl>Rwx.%0})&83#$mdg]y("Uer[I`+JoDpzM;2NH<|_v:c?{=S!@/64^KLaObGu~957*,', KK[wc[38]] = "" + (KK[wc[1]] || ""), KK[wc[4]] = KK[wc[38]].length, KK[wc[57]] = [], KK[wc[106]] = wc[1], KK[wc[107]] = wc[1], KK[wc[7]] = -wc[2]), KK[wc[3]] = wc[1]; KK[wc[3]] < KK[wc[4]]; KK[wc[3]]++)
            if (KK[-wc[105]] = KK[wc[2]].indexOf(KK[wc[38]][KK[wc[3]]]), KK[-wc[105]] !== -wc[2])
              if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[-wc[105]];
              else {
                Vc(KK[wc[7]] += KK[-wc[105]] * wc[30], KK[wc[106]] |= KK[wc[7]] << KK[wc[107]], KK[wc[107]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                do {
                  Vc(KK[wc[57]].push(KK[wc[106]] & wc[11]), KK[wc[106]] >>= wc[3], KK[wc[107]] -= wc[3])
                } while (KK[wc[107]] > wc[23]);
                KK[wc[7]] = -wc[2]
              } return KK[wc[7]] > -wc[2] && KK[wc[57]].push((KK[wc[106]] | KK[wc[7]] << KK[wc[107]]) & wc[11]), pc(KK[wc[57]])
        }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
      }
      KK[wc[12]] = wc[2], wK(162) in Ac && function(...KK) {
        function wK(...KK) {
          return KK[wc[12]] = wc[2], KK[wc[1]][wc[2]] * wc[109] + (KK[wc[1]][wc[1]] < wc[1] ? wc[108] | KK[wc[1]][wc[1]] : KK[wc[1]][wc[1]])
        }

        function iK(...KK) {
          switch (KK[wc[12]] = wc[2], ((KK[wc[1]] & wc[108]) !== wc[1]) * wc[2] + (KK[wc[1]] < wc[1]) * wc[38]) {
            case wc[1]:
              return [KK[wc[1]] % wc[108], Math.trunc(KK[wc[1]] / wc[109])];
            case wc[2]:
              return [KK[wc[1]] % wc[108] - wc[108], Math.trunc(KK[wc[1]] / wc[109]) + wc[2]];
            case wc[38]:
              return [((KK[wc[1]] + wc[108]) % wc[108] + wc[108]) % wc[108], Math.round(KK[wc[1]] / wc[109])];
            case wc[14]:
              return [KK[wc[1]] % wc[108], Math.trunc(KK[wc[1]] / wc[109])]
          }
        }
        KK[wc[12]] = wc[1], Vc(KK[wc[27]] = wK([wc[38], wc[42]]), KK[wc[2]] = wK([wc[2], wc[38]]), KK[wc[4]] = KK[wc[27]] + KK[wc[2]], KK[wc[14]] = KK[wc[4]] - KK[wc[2]], KK[wc[31]] = KK[wc[14]] * wc[38], KK[wc[68]] = KK[wc[31]] / wc[38], console.log(iK(KK[wc[4]])), console.log(iK(KK[wc[14]])), console.log(iK(KK[wc[31]])), console.log(iK(KK[wc[68]])))
      }();
      const iK = function(KK) {
          var wK;
          return {
            meta: {
              ...KK.meta,
              formatVersion: 9,
              variation: null !== (wK = KK.meta.variation) && void 0 !== wK ? wK : null
            },
            initialChunks: KK.initialChunks.map((KK => ({
              chunkPos: KK.chunkPos,
              rle: RR(KK.rle),
              sharedBlockData: YR("sharedBlockData", KK.sharedBlockData)
            }))),
            ticks: KK.ticks.map(FR),
            editState: KK.editState
          }
        }(KK[wc[1]]),
        pK = Jt(9);
      KK[wc[27]] = wc[18];
      try {
        function XK(...KK) {
          for (Vc(KK[wc[12]] = wc[2], KK[wc[111]] = '5_{R#~,ae4P8Jq<jH`U3]^b)u7TCD0oN.tgY9>:=Zdz;BAX&SIfn1!WE?kvF2l6w@}sxhy"K/+|$VGiQ[(%LrMO*cpm', KK[wc[38]] = "" + (KK[wc[1]] || ""), KK[wc[4]] = KK[wc[38]].length, KK[wc[81]] = [], KK[wc[112]] = wc[1], KK[wc[113]] = wc[1], KK[wc[23]] = -wc[2]), KK[wc[45]] = wc[1]; KK[wc[45]] < KK[wc[4]]; KK[wc[45]]++)
            if (KK[wc[110]] = KK[wc[111]].indexOf(KK[wc[38]][KK[wc[45]]]), KK[wc[110]] !== -wc[2])
              if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[wc[110]];
              else {
                Vc(KK[wc[23]] += KK[wc[110]] * wc[30], KK[wc[112]] |= KK[wc[23]] << KK[wc[113]], KK[wc[113]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                do {
                  Vc(KK[wc[81]].push(KK[wc[112]] & wc[11]), KK[wc[112]] >>= wc[3], KK[wc[113]] -= wc[3])
                } while (KK[wc[113]] > wc[23]);
                KK[wc[23]] = -wc[2]
              } return KK[wc[23]] > -wc[2] && KK[wc[81]].push((KK[wc[112]] | KK[wc[23]] << KK[wc[113]]) & wc[11]), pc(KK[wc[81]])
        }

        function VK(...KK) {
          return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = XK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
        }

        function rK(...KK) {
          KK[wc[12]] = wc[1]
        }
        VK(163) in Ac && rK(), KK[wc[27]] = pK[VK(wc[70])](iK)
      } catch (ic) {
        function WK(...KK) {
          for (Vc(KK[wc[12]] = wc[2], KK[wc[2]] = ':u?ef+g;vFNalYLcHb(&`1*<"K.PA39_p]Cn@6G>}DX~5#%q8TwI{R|xk2^hr[$m/!EdyiJjtZB=sVz)o,WU7MOS4Q0', KK[wc[91]] = "" + (KK[wc[1]] || ""), KK[wc[98]] = KK[wc[91]].length, KK[wc[42]] = [], KK[-wc[110]] = wc[1], KK[wc[21]] = wc[1], KK[-wc[115]] = -wc[2]), KK[wc[3]] = wc[1]; KK[wc[3]] < KK[wc[98]]; KK[wc[3]]++)
            if (KK[wc[48]] = KK[wc[2]].indexOf(KK[wc[91]][KK[wc[3]]]), KK[wc[48]] !== -wc[2])
              if (KK[-wc[115]] < wc[1]) KK[-wc[115]] = KK[wc[48]];
              else {
                Vc(KK[-wc[115]] += KK[wc[48]] * wc[30], KK[-wc[110]] |= KK[-wc[115]] << KK[wc[21]], KK[wc[21]] += (KK[-wc[115]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                do {
                  Vc(KK[wc[42]].push(KK[-wc[110]] & wc[11]), KK[-wc[110]] >>= wc[3], KK[wc[21]] -= wc[3])
                } while (KK[wc[21]] > wc[23]);
                KK[-wc[115]] = -wc[2]
              } return KK[-wc[115]] > -wc[2] && KK[wc[42]].push((KK[-wc[110]] | KK[-wc[115]] << KK[wc[21]]) & wc[11]), pc(KK[wc[42]])
        }

        function UK(...KK) {
          return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = WK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
        }
        throw UK(165) + "S" in Ac && console.log((function(...KK) {
          for (Vc(KK[wc[12]] = wc[2], KK[-wc[112]] = wc[1], KK[wc[0]] = {}, KK[-wc[67]] = wc[1], KK[wc[57]] = wc[1], KK[-wc[116]] = wc[1], KK[wc[21]] = KK[wc[1]].length), KK[wc[23]] = wc[1]; KK[wc[23]] < KK[wc[21]]; KK[wc[23]]++) {
            for (Vc(KK[wc[0]] = {}, KK[-wc[67]] = wc[1], KK[wc[57]] = wc[2]), KK[wc[26]] = KK[wc[23]] + wc[2]; KK[wc[26]] < KK[wc[21]]; KK[wc[26]]++) KK[wc[1]][KK[wc[23]]].x !== KK[wc[1]][KK[wc[26]]].x || KK[wc[1]][KK[wc[23]]].y !== KK[wc[1]][KK[wc[26]]].y ? (KK[wc[1]][KK[wc[23]]].y === KK[wc[1]][KK[wc[26]]].y ? KK[-wc[116]] = Number.MAX_SAFE_INTEGER : KK[-wc[116]] = (KK[wc[1]][KK[wc[23]]].x - KK[wc[1]][KK[wc[26]]].x) / (KK[wc[1]][KK[wc[23]]].y - KK[wc[1]][KK[wc[26]]].y), KK[wc[0]][KK[-wc[116]]] || (KK[wc[0]][KK[-wc[116]]] = wc[1]), Vc(KK[wc[0]][KK[-wc[116]]]++, KK[-wc[67]] = Math.max(KK[-wc[67]], KK[wc[0]][KK[-wc[116]]]))) : KK[wc[57]]++;
            Vc(KK[-wc[67]] += KK[wc[57]], KK[-wc[112]] = Math.max(KK[-wc[112]], KK[-wc[67]]))
          }
          return KK[-wc[112]]
        })), Vc(console[UK(166)](iK), pK[UK(167)](iK, {
          [UK(wc[51]) + UK(169)](...KK) {
            function wK(...KK) {
              return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
                for (Vc(KK[wc[12]] = wc[2], KK[wc[20]] = 'VHE[xu;5.KfjdBznTI=J"N_YZ`mb>1+Sp?8i!rLwa]&G%(4)WlAP}<$qR#F@/^7~32*ygvt0o9X6|{,:ehDckMOUCsQ', KK[wc[0]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[wc[0]].length, KK[wc[42]] = [], KK[wc[111]] = wc[1], KK[wc[21]] = wc[1], KK[wc[23]] = -wc[2]), KK[wc[45]] = wc[1]; KK[wc[45]] < KK[wc[14]]; KK[wc[45]]++)
                  if (KK[wc[41]] = KK[wc[20]].indexOf(KK[wc[0]][KK[wc[45]]]), KK[wc[41]] !== -wc[2])
                    if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[wc[41]];
                    else {
                      Vc(KK[wc[23]] += KK[wc[41]] * wc[30], KK[wc[111]] |= KK[wc[23]] << KK[wc[21]], KK[wc[21]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                      do {
                        Vc(KK[wc[42]].push(KK[wc[111]] & wc[11]), KK[wc[111]] >>= wc[3], KK[wc[21]] -= wc[3])
                      } while (KK[wc[21]] > wc[23]);
                      KK[wc[23]] = -wc[2]
                    } return KK[wc[23]] > -wc[2] && KK[wc[42]].push((KK[wc[111]] | KK[wc[23]] << KK[wc[21]]) & wc[11]), pc(KK[wc[42]])
              }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
            }
            return wK(wc[10]) + "U" in Ac && function(...KK) {
              Vc(KK[wc[12]] = wc[1], KK[wc[118]] = function(...wK) {
                return Vc(wK[wc[12]] = wc[38], wK[wc[27]] = [], wK[-wc[65]] = wK[wc[1]].length, wK[wc[1]].sort(((KK, wK) => KK - wK)), KK[wc[117]](wK[wc[27]], [], wc[1], wK[-wc[65]], wK[wc[1]], wK[wc[2]])), wK[wc[27]]
              }, KK[wc[117]] = function(...wK) {
                if (Vc(wK[wc[12]] = wc[21], wK[wc[27]] = wc[66]), !(wK[wc[8]] < wc[1])) {
                  if (wK[wc[8]] === wc[1]) return wK[wc[1]].push(wK[wc[2]]);
                  for (wK[wc[0]] = wK[wc[38]]; wK[wc[0]] < wK[wc[14]] && !(wK[wc[42]][wK[wc[0]]] > wK[wc[8]]); wK[wc[0]]++) wK[wc[0]] > wK[wc[38]] && wK[wc[42]][wK[wc[0]]] === wK[wc[42]][wK[wc[0]] - wc[2]] || Vc(wK[wc[27]] = Array.from(wK[wc[2]]), wK[wc[27]].push(wK[wc[42]][wK[wc[0]]]), KK[wc[117]](wK[wc[1]], wK[wc[27]], wK[wc[0]] + wc[2], wK[wc[14]], wK[wc[42]], wK[wc[8]] - wK[wc[42]][wK[wc[0]]]))
                }
              }, console.log(KK[wc[118]]))
            }(), Kc = [KK, {}], Xc(wK(wc[118]), wK(172) + wK(wc[20]), wK(wc[97]) + wK(wc[107]))[wK(176) + wK(wc[69])]
          }
        })), ic
      }
      const aK = dt(9, KK[wc[27]]),
        AK = Mj[wc[119]][wK(178)](wc[42]);
      return AK[wK(179) + wK(180) + "E"](9), Mj[wc[119]].concat([AK, aK])
    }, yR = (...KK) => {
      function wK(...KK) {
        return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
          for (Vc(KK[wc[12]] = wc[2], KK[wc[121]] = '$hKsVajBZiGlTWrmoMtD%#RzI_p,HFSC"5=LAve^>NEO?YkfU31*|&Q6x:X@dnbPgJ+qcw({`!}42]<9).u78y;0/[~', KK[wc[38]] = "" + (KK[wc[1]] || ""), KK[-wc[30]] = KK[wc[38]].length, KK[wc[57]] = [], KK[wc[122]] = wc[1], KK[-wc[120]] = wc[1], KK[wc[23]] = -wc[2]), KK[-wc[89]] = wc[1]; KK[-wc[89]] < KK[-wc[30]]; KK[-wc[89]]++)
            if (KK[wc[48]] = KK[wc[121]].indexOf(KK[wc[38]][KK[-wc[89]]]), KK[wc[48]] !== -wc[2])
              if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[wc[48]];
              else {
                Vc(KK[wc[23]] += KK[wc[48]] * wc[30], KK[wc[122]] |= KK[wc[23]] << KK[-wc[120]], KK[-wc[120]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
                do {
                  Vc(KK[wc[57]].push(KK[wc[122]] & wc[11]), KK[wc[122]] >>= wc[3], KK[-wc[120]] -= wc[3])
                } while (KK[-wc[120]] > wc[23]);
                KK[wc[23]] = -wc[2]
              } return KK[wc[23]] > -wc[2] && KK[wc[57]].push((KK[wc[122]] | KK[wc[23]] << KK[-wc[120]]) & wc[11]), pc(KK[wc[57]])
        }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
      }
      KK[wc[12]] = wc[2];
      const iK = KR(KK[wc[1]]);
      if (iK[wK(181) + wK(wc[15])]) {
        function pK(...KK) {
          Vc(KK[wc[12]] = wc[1], KK[wc[27]] = function(...wK) {
            return Vc(wK[wc[12]] = wc[38], wK[-wc[123]] = [], wK[wc[0]] = wK[wc[1]].length, wK[wc[1]].sort(((KK, wK) => KK - wK)), KK[wc[100]](wK[-wc[123]], [], wc[1], wK[wc[0]], wK[wc[1]], wK[wc[2]])), wK[-wc[123]]
          }, KK[wc[100]] = function(...wK) {
            if (Vc(wK[wc[12]] = wc[21], wK[wc[27]] = wc[66]), !(wK[wc[8]] < wc[1])) {
              if (wK[wc[8]] === wc[1]) return wK[wc[1]].push(wK[wc[2]]);
              for (wK[wc[23]] = wK[wc[38]]; wK[wc[23]] < wK[wc[14]] && !(wK[wc[42]][wK[wc[23]]] > wK[wc[8]]); wK[wc[23]]++) wK[wc[23]] > wK[wc[38]] && wK[wc[42]][wK[wc[23]]] === wK[wc[42]][wK[wc[23]] - wc[2]] || Vc(wK[wc[27]] = Array.from(wK[wc[2]]), wK[wc[27]].push(wK[wc[42]][wK[wc[23]]]), KK[wc[100]](wK[wc[1]], wK[wc[27]], wK[wc[23]] + wc[2], wK[wc[14]], wK[wc[42]], wK[wc[8]] - wK[wc[42]][wK[wc[23]]]))
            }
          }, console.log(KK[wc[27]]))
        }
        return wK(183) + "Q" in Ac && pK(),
          function(KK) {
            var wK, iK, pK, aK, AK;
            const XK = null === (wK = KK.meta) || void 0 === wK ? void 0 : wK.formatVersion;
            if (!(0, Bt.i)(XK)) throw new Error(`Unsupported recording format version: ${XK}`);
            if (!Array.isArray(KK.initialChunks) || !Array.isArray(KK.ticks)) throw new Error("Recording is missing initialChunks or ticks");
            for (const rK of KK.ticks)
              if (!Array.isArray(rK.structuralEvents) || !Array.isArray(rK.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
            const VK = {
              ...KK.meta
            };
            return VK.formatVersion = 9, (0, Uw.K)(VK.variation) && delete VK.variation, {
              meta: VK,
              initialChunks: KK.initialChunks.map((KK => {
                var wK;
                return {
                  chunkPos: KK.chunkPos,
                  rle: cR(KK.rle),
                  sharedBlockData: null !== (wK = qR("sharedBlockData", KK.sharedBlockData)) && void 0 !== wK ? wK : []
                }
              })),
              ticks: KK.ticks.map(ZR),
              editState: {
                cameraKeyframes: null !== (iK = null === (pK = KK.editState) || void 0 === pK ? void 0 : pK.cameraKeyframes) && void 0 !== iK ? iK : [],
                playbackMark: null !== (aK = null === (AK = KK.editState) || void 0 === AK ? void 0 : AK.playbackMark) && void 0 !== aK ? aK : null
              }
            }
          }(Jt(iK[wc[124]])[wK(184)](iK[wK(185) + wK(186)]))
      }
      throw new rR(iK[wc[124]])
    });
    var rc = iK(808);
    const Qc = {
      description: "Bloxd Replay",
      accept: {
        [Dj.i]: Dj.e
      }
    };

    function Wc() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, rc.e)()
    }

    function Uc(KK) {
      return KK instanceof DOMException && "AbortError" === KK.name
    }
    async function vc(KK) {
      if (KK && await async function(KK) {
          const wK = {
            mode: "readwrite"
          };
          return "granted" === await KK.queryPermission(wK) || "granted" === await KK.requestPermission(wK)
        }(KK)) return KK;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, Dj.r)(),
          types: [Qc]
        })
      } catch (wK) {
        if (Uc(wK)) return null;
        throw wK
      }
    }
    async function sc(KK, wK) {
      const iK = await KK.createWritable();
      await iK.write(new Blob([wK], {
        type: Dj.i
      })), await iK.close()
    }
    var jc = iK(11001);
    let tc = !1;
    async function Rc(KK, wK) {
      var iK, pK;
      const {
        files: aK
      } = wK, AK = aK.replayKey();
      if (null === AK) return "none";
      if (tc) throw new Error(jc.d.saveBusy.text);
      const XK = null !== (iK = null === (pK = aK.saveRefusal) || void 0 === pK ? void 0 : pK.call(aK)) && void 0 !== iK ? iK : null;
      if (null !== XK) throw new Error(XK);
      if (!wK.pickerSupported() && !wK.downloadSupported()) throw new Error(jc.d.appCantSave.text);
      tc = !0;
      try {
        return await async function(KK, wK, iK) {
          const {
            files: pK
          } = wK, aK = () => pK.replayKey() === iK, AK = (KK, wK) => {
            aK() && pK.markSaved(KK, wK)
          };
          let XK = null;
          if (wK.pickerSupported()) {
            try {
              if (XK = await wK.chooseFile(KK ? null : pK.fileHandle()), null === XK) return "VK"
            } catch (rK) {
              wK.onFallback(rK)
            }
            if (!aK()) throw new Error(jc.d.saveClosed.text)
          }
          const VK = await pK.encode();
          if (null === VK) {
            if (null !== XK) throw new Error(jc.d.saveClosed.text);
            return "none"
          }
          if (null !== XK) try {
            return await wK.write(XK, VK), AK(XK), "written"
          } catch (rK) {
            wK.onFallback(rK)
          }
          return AK(null, wK.download(VK)), "downloaded"
        }(KK, wK, AK)
      } finally {
        tc = !1
      }
    }
    var cc = iK(43114),
      Pc = iK(10993),
      uc = iK(11020),
      Yc = iK(43123);
    const qc = [{
        label: "Linear",
        easing: Yc.i
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: Yc.c
      }, {
        label: "Ease Out",
        easing: Yc.g
      }, {
        label: "Ease In Out",
        easing: Yc.b
      }],
      gc = 200,
      Ic = 150;

    function Lc(KK) {
      const wK = KK => Number(KK.toFixed(3)).toString();
      return `cubic-bezier(${wK(KK[0])}, ${wK(KK[1])}, ${wK(KK[2])}, ${wK(KK[3])})`
    }

    function Hc(KK, wK) {
      return {
        cx: 25 + KK * Ic,
        cy: 25 + (1 - wK) * Ic
      }
    }

    function hc(KK, wK, iK) {
      const pK = KK - iK.left,
        aK = wK - iK.top;
      return {
        x: zK.b.clamp((pK - 25) / Ic, 0, 1),
        y: zK.b.clamp(1 - (aK - 25) / Ic, -1, 2)
      }
    }

    function Nc(KK, wK, iK, pK, aK) {
      return {
        x: (0, Yc.r)(KK, iK, aK),
        y: (0, Yc.r)(wK, pK, aK)
      }
    }
    const bc = (0, AK.memo)((function(KK) {
        let {
          value: wK,
          onChange: iK
        } = KK;
        const pK = (0, AK.useRef)(null),
          aK = (0, AK.useRef)(null),
          [XK, VK] = (0, AK.useState)(null),
          rK = (0, AK.useCallback)((() => {
            const KK = pK.current;
            if (!KK) return;
            const iK = KK.getContext("2d");
            if (!iK) return;
            const aK = window.devicePixelRatio || 1;
            KK.width = gc * aK, KK.height = gc * aK, iK.setTransform(aK, 0, 0, aK, 0, 0), iK.clearRect(0, 0, gc, gc), iK.fillStyle = "rgba(38, 52, 93, 0.85)", iK.fillRect(0, 0, gc, gc), iK.beginPath();
            const AK = Hc(0, 0),
              VK = Hc(1, 1);
            iK.moveTo(AK.cx, AK.cy), iK.lineTo(VK.cx, VK.cy), iK.strokeStyle = "rgba(164, 164, 164, 0.35)", iK.setLineDash([3, 3]), iK.stroke(), iK.setLineDash([]);
            const [rK, QK, WK, UK] = wK, vK = Hc(rK, QK), sK = Hc(WK, UK);
            iK.strokeStyle = "rgba(252, 211, 115, 0.55)", iK.lineWidth = 1.5, iK.beginPath(), iK.moveTo(AK.cx, AK.cy), iK.lineTo(vK.cx, vK.cy), iK.moveTo(VK.cx, VK.cy), iK.lineTo(sK.cx, sK.cy), iK.stroke(), iK.strokeStyle = "#fcd373", iK.lineWidth = 2, iK.beginPath();
            for (let wK = 0; wK <= 50; wK++) {
              const KK = Nc(rK, QK, WK, UK, wK / 50),
                pK = Hc(KK.x, KK.y);
              0 === wK ? iK.moveTo(pK.cx, pK.cy) : iK.lineTo(pK.cx, pK.cy)
            }
            iK.stroke();
            const jK = (KK, wK, pK) => {
              iK.beginPath(), iK.arc(KK, wK, pK ? 6 : 5, 0, 2 * Math.PI), iK.fillStyle = pK ? "#ffb914" : "#fcd373", iK.fill(), iK.strokeStyle = "#1a1f2e", iK.lineWidth = 1.5, iK.stroke()
            };
            jK(vK.cx, vK.cy, "p1" === XK), jK(sK.cx, sK.cy, "p2" === XK)
          }), [XK, wK]);
        (0, AK.useEffect)((() => {
          rK()
        }), [rK]);
        const QK = (0, AK.useCallback)(((KK, AK) => {
            const XK = pK.current,
              VK = aK.current;
            if (!XK || !VK) return;
            const rK = XK.getBoundingClientRect(),
              {
                x: QK,
                y: WK
              } = hc(KK, AK, rK);
            iK("p1" === VK ? [QK, WK, wK[2], wK[3]] : [wK[0], wK[1], QK, WK])
          }), [iK, wK]),
          WK = (0, AK.useCallback)((KK => {
            const iK = pK.current;
            if (!iK) return;
            const AK = iK.getBoundingClientRect();
            let {
              x: XK,
              y: rK
            } = hc(KK.clientX, KK.clientY, AK);
            XK = zK.b.clamp(XK, 0, 1), rK = zK.b.clamp(rK, 0, 1);
            const [WK, UK, vK, sK] = wK.map((KK => zK.b.clamp(KK, 0, 1))), jK = Math.hypot(XK - WK, rK - UK), tK = Math.hypot(XK - vK, rK - sK), RK = jK <= tK ? "p1" : "p2";
            ("p1" === RK ? jK : tK) > .12 || (aK.current = RK, VK(RK), iK.setPointerCapture(KK.pointerId), QK(KK.clientX, KK.clientY))
          }), [QK, wK]),
          vK = (0, AK.useCallback)((KK => {
            aK.current && QK(KK.clientX, KK.clientY)
          }), [QK]),
          sK = (0, AK.useCallback)((KK => {
            aK.current = null, VK(null), KK.currentTarget.hasPointerCapture(KK.pointerId) && KK.currentTarget.releasePointerCapture(KK.pointerId)
          }), []);
        return (0, UK.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, UK.jsx)("canvas", {
            ref: pK,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: gc,
              height: gc
            },
            onPointerDown: WK,
            onPointerMove: vK,
            onPointerUp: sK,
            onPointerCancel: sK
          }), (0, UK.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: Lc(wK)
          })]
        })
      })),
      Cc = 12;

    function Dc(KK) {
      return {
        left: KK.left + KK.width / 2,
        top: KK.top - 8
      }
    }

    function Jc(KK, wK) {
      const [iK, pK] = (0, AK.useState)(null);
      return (0, AK.useLayoutEffect)((() => {
        const iK = KK.current;
        if (!iK) return;
        const {
          width: aK,
          height: AK
        } = iK.getBoundingClientRect();
        pK(function(KK, wK, iK) {
          const pK = window.innerWidth,
            aK = window.innerHeight,
            AK = wK / 2;
          let XK = KK.left + KK.width / 2;
          XK = Math.max(Cc + AK, Math.min(XK, pK - Cc - AK));
          const VK = KK.top - 8 - Cc,
            rK = aK - KK.bottom - 8 - Cc,
            QK = VK < iK && rK >= VK;
          let WK;
          QK ? (WK = KK.bottom + 8, WK + iK > aK - Cc && (WK = aK - Cc - iK), WK = Math.max(Cc, WK)) : (WK = KK.top - 8, WK - iK < Cc && (WK = Cc + iK));
          return {
            left: XK,
            top: WK,
            placeBelow: QK
          }
        }(wK, aK, AK))
      }), [wK, KK]), iK
    }

    function Mc(KK, wK, iK) {
      (0, AK.useEffect)((() => (0, JW.e)("pointerdown", (pK => {
        var aK, AK;
        const XK = pK.target;
        XK instanceof Node && (null !== (aK = KK.current) && void 0 !== aK && aK.contains(XK) || null !== iK && void 0 !== iK && null !== (AK = iK.current) && void 0 !== AK && AK.contains(XK) || (0, Wi.l)(XK) || wK())
      }))), [iK, wK, KK])
    }

    function Oc(KK) {
      let {
        label: wK,
        value: iK,
        onChange: pK
      } = KK;
      return (0, UK.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, UK.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: wK
        }), (0, UK.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((KK, wK) => (0, UK.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, UK.jsx)("span", {
              children: KK
            }), (0, UK.jsx)("input", {
              type: "number",
              step: "any",
              value: iK[wK],
              onChange: KK => {
                const aK = Number.parseFloat(KK.target.value);
                if (Number.isNaN(aK)) return;
                const AK = [iK[0], iK[1], iK[2]];
                AK[wK] = aK, pK(AK)
              }
            })]
          }, KK)))
        })]
      })
    }
    const dc = (0, AK.memo)((function(KK) {
        var wK, iK, pK;
        let {
          keyframe: aK,
          anchor: XK,
          hasOutgoingSegment: rK,
          onClose: QK,
          onApply: WK,
          onDelete: vK,
          onUseCurrentCamera: sK
        } = KK;
        const jK = (0, AK.useRef)(null),
          tK = Jc(jK, XK.rect),
          [RK, cK] = (0, AK.useState)((() => [aK.position[0], aK.position[1], aK.position[2]])),
          [PK, uK] = (0, AK.useState)((() => [aK.direction[0], aK.direction[1], aK.direction[2]])),
          [YK, qK] = (0, AK.useState)((() => aK.easing));
        (0, AK.useEffect)((() => {
          cK([aK.position[0], aK.position[1], aK.position[2]]), uK([aK.direction[0], aK.direction[1], aK.direction[2]]), qK(aK.easing)
        }), [aK]), Mc(jK, QK);
        const gK = (0, AK.useCallback)((() => {
            WK({
              wv: aK.wv,
              position: RK,
              direction: PK,
              easing: YK
            }), QK()
          }), [PK, YK, aK.wv, WK, QK, RK]),
          IK = (0, AK.useCallback)((() => {
            vK(aK.wv), QK()
          }), [aK.wv, vK, QK]),
          LK = (0, AK.useCallback)((() => {
            const KK = sK();
            KK && (cK([KK.position[0], KK.position[1], KK.position[2]]), uK([KK.direction[0], KK.direction[1], KK.direction[2]]))
          }), [sK]),
          HK = Dc(XK.rect);
        return (0, UK.jsxs)(Ca.d, {
          level: 3,
          ref: jK,
          className: VK()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (wK = null === tK || void 0 === tK ? void 0 : tK.placeBelow) && void 0 !== wK && wK,
            Positioned: null !== tK
          }),
          style: {
            left: `${null!==(iK=null===tK||void 0===tK?void 0:tK.left)&&void 0!==iK?iK:HK.left}px`,
            top: `${null!==(pK=null===tK||void 0===tK?void 0:tK.top)&&void 0!==pK?pK:HK.top}px`
          },
          onPointerDown: KK => {
            KK.stopPropagation()
          },
          children: [(0, UK.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, UK.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, UK.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", XK.wv]
            })]
          }), (0, UK.jsx)(Oc, {
            label: "Position",
            value: RK,
            onChange: cK
          }), (0, UK.jsx)(Oc, {
            label: "Direction",
            value: PK,
            onChange: uK
          }), rK && (0, UK.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, UK.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, UK.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: qc.map((KK => {
                const wK = (iK = YK, pK = KK.easing, iK[0] === pK[0] && iK[1] === pK[1] && iK[2] === pK[2] && iK[3] === pK[3]);
                var iK, pK;
                return (0, UK.jsx)(Ja._, {
                  className: VK()("ReplayKeyframePopoverPreset", {
                    Active: wK
                  }),
                  onClick: () => {
                    qK(KK.easing)
                  },
                  children: KK.label
                }, KK.label)
              }))
            }), (0, UK.jsx)(bc, {
              value: YK,
              onChange: qK
            })]
          }), (0, UK.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, UK.jsx)(Ja.f, {
              className: "ReplayViewerCompactButton",
              onClick: LK,
              children: "Use current view"
            }), (0, UK.jsx)(Ja.k, {
              className: "ReplayViewerCompactButton",
              onClick: gK,
              children: "Apply"
            }), (0, UK.jsx)(Ja.R, {
              className: "ReplayViewerCompactButton",
              onClick: IK,
              children: "Delete"
            })]
          })]
        })
      })),
      fc = (0, AK.memo)((function(KK) {
        var wK, iK, pK;
        let {
          anchor: aK,
          hasPlaybackMark: XK,
          onClose: rK,
          onMark: QK,
          onZoom: WK,
          onCrop: vK,
          onDeleteKeyframes: sK,
          onClearMark: jK
        } = KK;
        const tK = (0, AK.useRef)(null),
          RK = Jc(tK, aK.rect),
          cK = Dc(aK.rect),
          PK = {
            startTick: aK.startTick,
            endTick: aK.endTick
          },
          uK = aK.endTick > aK.startTick;
        return Mc(tK, rK), (0, UK.jsx)(Ca.d, {
          level: 3,
          ref: tK,
          className: VK()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (wK = null === RK || void 0 === RK ? void 0 : RK.placeBelow) && void 0 !== wK && wK,
            Positioned: null !== RK
          }),
          style: {
            left: `${null!==(iK=null===RK||void 0===RK?void 0:RK.left)&&void 0!==iK?iK:cK.left}px`,
            top: `${null!==(pK=null===RK||void 0===RK?void 0:RK.top)&&void 0!==pK?pK:cK.top}px`
          },
          onPointerDown: KK => {
            KK.stopPropagation()
          },
          children: (0, UK.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, UK.jsx)(Ja.k, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                QK(PK)
              },
              disabled: !uK,
              children: (0, UK.jsx)("span", {
                children: " Play range "
              })
            }), (0, UK.jsx)(Ja.f, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                WK(PK)
              },
              children: (0, UK.jsx)("span", {
                children: " Zoom "
              })
            }), (0, UK.jsx)(Ja._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                vK(PK)
              },
              disabled: !uK,
              children: (0, UK.jsx)("span", {
                children: " Crop "
              })
            }), (0, UK.jsx)(Ja._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                sK(PK)
              },
              children: (0, UK.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), XK && (0, UK.jsx)(Ja._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                jK()
              },
              children: (0, UK.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var ec = iK(5819);

    function oc(KK) {
      KK.stopPropagation()
    }

    function Fc(KK) {
      let {
        cluster: wK,
        Ov: iK,
        onSeek: pK
      } = KK;
      const [aK] = wK.markers, AK = wK.markers.length, XK = wK.markers.every((KK => KK.tone === aK.tone));
      return (0, UK.jsx)(Gr.d, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, UK.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: wK.markers.map(((KK, wK) => (0, UK.jsxs)("div", {
            children: [(0, UK.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: (0, uc.p)(KK.wv, iK)
            }), " ", KK.label]
          }, wK)))
        }),
        children: (0, UK.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": XK ? aK.tone : "neutral",
          style: {
            left: `${wK.left}%`
          },
          onPointerDown: oc,
          onClick: () => {
            pK(aK.wv)
          },
          "aria-label": 1 === AK ? aK.label : `${AK} moments, the first: ${aK.label}`,
          children: 1 === AK ? (0, UK.jsx)(dK.b, {
            name: aK.icon
          }) : AK
        })
      })
    }
    const Zc = (0, AK.memo)((function(KK) {
        let {
          moments: wK,
          viewStart: iK,
          viewEnd: pK,
          Ov: aK,
          onSeekMoment: XK
        } = KK;
        const VK = (0, AK.useRef)(null),
          [rK, QK] = (0, AK.useState)({
            track: 0,
            marker: 0
          });
        (0, AK.useEffect)((() => {
          const KK = VK.current,
            wK = () => {
              QK({
                track: KK.clientWidth,
                marker: parseFloat(getComputedStyle(KK).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            iK = new ResizeObserver(wK);
          iK.observe(KK), window.addEventListener("resize", wK);
          const pK = window.matchMedia("(pointer: coarse)");
          return pK.addEventListener("change", wK), () => {
            iK.disconnect(), window.removeEventListener("resize", wK), pK.removeEventListener("change", wK)
          }
        }), []);
        const WK = (0, AK.useMemo)((() => rK.track > 0 ? function(KK, wK, iK, pK, aK) {
          const AK = [];
          for (const XK of KK) {
            const KK = (0, uc.M)(XK.wv, wK, iK),
              VK = AK[AK.length - 1];
            void 0 !== VK && (KK - VK.left) / 100 * pK < aK ? VK.markers.push(XK) : AK.push({
              left: KK,
              markers: [XK]
            })
          }
          return AK.flatMap((KK => {
            const pK = KK.markers.filter((KK => KK.wv >= wK)),
              aK = 0 === pK.length ? -1 : (0, uc.M)(pK[0].wv, wK, iK);
            return aK >= 0 && aK <= 100 ? [{
              left: aK,
              markers: pK
            }] : []
          }))
        }(wK.markers, iK, pK, rK.track, rK.marker) : []), [wK.markers, pK, iK, rK]);
        return (0, UK.jsx)("div", {
          ref: VK,
          className: "ReplayTimelineMoments",
          children: WK.map((KK => (0, UK.jsx)(Fc, {
            cluster: KK,
            Ov: aK,
            onSeek: XK
          }, KK.markers[0].wv)))
        })
      })),
      xc = (0, AK.memo)((function(KK) {
        let {
          moments: wK
        } = KK;
        return null === wK.followed ? null : (0, UK.jsx)(ec.e, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, UK.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: wK.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: wK.scope,
          onChange: wK.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      yc = (0, AK.memo)((function(KK) {
        var wK, iK;
        let {
          maxTick: pK,
          displayTick: aK,
          Ov: XK,
          cameraKeyframes: rK,
          playbackMark: QK,
          moments: WK,
          onSeek: vK,
          onPause: sK,
          onScrubTickChange: jK,
          onMoveCameraKeyframe: tK,
          onUpdateCameraKeyframe: RK,
          onDeleteCameraKeyframe: cK,
          onUseCurrentCamera: PK,
          onMarkRange: uK,
          onCropRange: YK,
          onDeleteKeyframesInRange: qK,
          onClearMark: gK,
          zoomLevel: IK,
          onZoomLevelChange: LK
        } = KK;
        const HK = (0, AK.useRef)(null),
          hK = (0, AK.useRef)(null),
          NK = (0, AK.useRef)(!1),
          bK = (0, AK.useRef)(!1),
          CK = (0, AK.useRef)(IK),
          DK = (0, AK.useRef)(null),
          JK = (0, AK.useRef)(null),
          MK = (0, AK.useRef)(null),
          OK = (0, AK.useRef)(null),
          [dK, fK] = (0, AK.useState)(null),
          [eK, oK] = (0, AK.useState)(aK),
          [FK, ZK] = (0, AK.useState)(null),
          [xK, yK] = (0, AK.useState)(null),
          [zK, SK] = (0, AK.useState)(null),
          [mK, TK] = (0, AK.useState)(null),
          GK = (0, AK.useMemo)((() => rK.map((KK => KK.wv))), [rK]),
          EK = null !== dK && void 0 !== dK ? dK : aK,
          {
            viewStart: kK,
            viewEnd: lK
          } = (0, AK.useMemo)((() => (0, uc.m)({
            maxTick: pK,
            zoomLevel: IK,
            centerTick: eK
          })), [pK, IK, eK]);
        (0, AK.useEffect)((() => {
          if (null !== dK || null !== JK.current || null !== MK.current || null !== OK.current) return;
          if (NK.current) return void(NK.current = !1);
          if (bK.current) return void(bK.current = !1);
          const KK = CK.current !== IK;
          CK.current = IK, KK && oK(aK)
        }), [IK, aK, dK]);
        const nK = (0, AK.useCallback)((KK => {
            let wK = (0, uc.l)(KK, pK);
            return QK && (wK = Math.max(QK.inTick, Math.min(wK, QK.outTick))), wK
          }), [pK, QK]),
          BK = (0, AK.useCallback)((KK => {
            var wK;
            const iK = (0, uc.J)(KK, XK, QK, null !== (wK = null === WK || void 0 === WK ? void 0 : WK.gameMark) && void 0 !== wK ? wK : null);
            iK.clearMark && gK(), iK.pastMark ? (sK(), vK(iK.wv, {
              ignorePlaybackMark: !0
            })) : vK(iK.wv)
          }), [null === WK || void 0 === WK ? void 0 : WK.gameMark, gK, sK, vK, QK, XK]),
          Kw = (0, AK.useCallback)(((KK, wK) => {
            const iK = nK(KK);
            vK(iK), wK && oK(iK)
          }), [nK, vK]),
          ww = (0, AK.useCallback)(((KK, wK) => {
            const iK = nK(KK);
            fK(iK), jK(iK), Kw(iK, wK)
          }), [nK, Kw, jK]),
          iw = (0, AK.useCallback)((() => {
            fK((KK => (null !== KK && oK(KK), null))), jK(null)
          }), [jK]),
          pw = (0, AK.useCallback)((() => {
            SK(null), TK(null)
          }), []),
          aw = (0, AK.useCallback)((KK => {
            const wK = HK.current;
            if (!wK) return 0;
            const iK = (0, uc.v)(KK, wK);
            return (0, uc.l)((0, uc.I)(iK, kK, lK), pK)
          }), [pK, lK, kK]),
          Aw = (0, AK.useCallback)((KK => {
            const wK = hK.current;
            if (!wK) return 0;
            const iK = (0, uc.v)(KK, wK);
            return (0, uc.l)((0, uc.I)(iK, 0, pK), pK)
          }), [pK]),
          Xw = (0, AK.useMemo)((() => {
            if (!FK) return [...GK];
            const KK = GK.filter((KK => KK !== FK.fromTick));
            return KK.push(FK.previewTick), KK.sort(((KK, wK) => KK - wK)), KK
          }), [GK, FK]),
          Vw = (0, AK.useMemo)((() => {
            var KK;
            return xK && null !== (KK = rK.find((KK => KK.wv === xK.wv))) && void 0 !== KK ? KK : null
          }), [rK, xK]),
          rw = (0, AK.useMemo)((() => !!Vw && rK.some((KK => KK.wv > Vw.wv))), [rK, Vw]);
        (0, AK.useEffect)((() => {
          xK && !Vw && yK(null)
        }), [xK, Vw]), (0, AK.useEffect)((() => {
          if (!mK) return () => {};
          const KK = KK => {
            "Escape" === KK.key && pw()
          };
          return window.addEventListener("keydown", KK), () => {
            window.removeEventListener("keydown", KK)
          }
        }), [pw, mK]);
        const Qw = (0, AK.useCallback)(((KK, wK) => {
            pw(), sK(), vK(KK, {
              ignorePlaybackMark: !0
            }), yK({
              wv: KK,
              rect: wK.getBoundingClientRect()
            })
          }), [pw, sK, vK]),
          Ww = (0, AK.useCallback)(((KK, wK) => iK => {
            0 === iK.button && (iK.stopPropagation(), yK(null), pw(), sK(), DK.current = {
              fromTick: KK,
              startX: iK.clientX,
              startY: iK.clientY,
              didDrag: !1,
              track: wK
            }, ZK({
              fromTick: KK,
              previewTick: KK,
              track: wK
            }), iK.currentTarget.setPointerCapture(iK.pointerId))
          }), [pw, sK]),
          Uw = (0, AK.useCallback)((KK => {
            if (!FK) return;
            KK.stopPropagation();
            const wK = DK.current;
            if (wK && !wK.didDrag) {
              const iK = KK.clientX - wK.startX,
                pK = KK.clientY - wK.startY;
              Math.hypot(iK, pK) > uc.e && (wK.didDrag = !0, (0, Hw.r)())
            }
            const iK = "detail" === FK.track ? aw(KK.clientX) : Aw(KK.clientX);
            iK !== FK.previewTick && ZK({
              ...FK,
              previewTick: iK
            })
          }), [FK, aw, Aw]),
          vw = (0, AK.useCallback)((KK => {
            if (!FK) return;
            KK.stopPropagation();
            const wK = DK.current,
              iK = "detail" === FK.track ? aw(KK.clientX) : Aw(KK.clientX);
            wK && !wK.didDrag ? Qw(wK.fromTick, KK.currentTarget) : iK !== FK.fromTick && tK(FK.fromTick, iK), ZK(null), DK.current = null, KK.currentTarget.releasePointerCapture(KK.pointerId)
          }), [FK, tK, Qw, aw, Aw]),
          sw = (0, AK.useCallback)((KK => {
            if (0 !== KK.button) return;
            yK(null), sK();
            const wK = aw(KK.clientX);
            JK.current = {
              pointerId: KK.pointerId,
              startX: KK.clientX,
              startY: KK.clientY,
              startTick: wK,
              currentTick: wK,
              didSelect: !1
            }, SK(null), TK(null), KK.currentTarget.setPointerCapture(KK.pointerId)
          }), [sK, aw]),
          jw = (0, AK.useCallback)((KK => {
            const wK = JK.current;
            if (!wK || wK.pointerId !== KK.pointerId) return;
            const iK = aw(KK.clientX);
            if (wK.currentTick = iK, !wK.didSelect) {
              const iK = KK.clientX - wK.startX,
                pK = KK.clientY - wK.startY;
              if (Math.hypot(iK, pK) <= uc.e) return;
              wK.didSelect = !0
            }
            const pK = Math.min(wK.startTick, iK),
              aK = Math.max(wK.startTick, iK);
            SK({
              startTick: pK,
              endTick: aK
            })
          }), [aw]),
          tw = (0, AK.useCallback)((KK => {
            const wK = JK.current;
            if (!wK || wK.pointerId !== KK.pointerId) return;
            if (JK.current = null, KK.currentTarget.releasePointerCapture(KK.pointerId), !wK.didSelect) return pw(), void Kw(wK.startTick, !0);
            const iK = aw(KK.clientX),
              pK = Math.min(wK.startTick, iK),
              aK = Math.max(wK.startTick, iK),
              AK = {
                startTick: pK,
                endTick: aK
              };
            SK(AK);
            const XK = HK.current;
            if (!XK) return;
            const VK = XK.getBoundingClientRect(),
              rK = (0, uc.M)(pK, kK, lK) / 100,
              QK = (0, uc.M)(aK, kK, lK) / 100,
              WK = VK.left + rK * VK.width,
              UK = VK.left + QK * VK.width;
            TK({
              ...AK,
              rect: new DOMRect(WK, VK.top, Math.max(UK - WK, 1), VK.height)
            })
          }), [pw, Kw, aw, lK, kK]),
          Rw = (0, AK.useCallback)((KK => wK => {
            if (0 !== wK.button) return;
            wK.stopPropagation(), yK(null), pw(), sK(), MK.current = {
              pointerId: wK.pointerId,
              track: KK
            }, wK.currentTarget.setPointerCapture(wK.pointerId);
            const iK = "detail" === KK ? aw(wK.clientX) : Aw(wK.clientX);
            ww(iK, !1)
          }), [pw, sK, ww, aw, Aw]),
          Pw = (0, AK.useCallback)((KK => {
            const wK = MK.current;
            if (!wK || wK.pointerId !== KK.pointerId) return;
            KK.stopPropagation();
            const iK = "detail" === wK.track ? aw(KK.clientX) : Aw(KK.clientX);
            ww(iK, !1)
          }), [ww, aw, Aw]),
          uw = (0, AK.useCallback)((KK => {
            const wK = MK.current;
            wK && wK.pointerId === KK.pointerId && (KK.stopPropagation(), MK.current = null, KK.currentTarget.releasePointerCapture(KK.pointerId), iw())
          }), [iw]),
          Yw = (0, AK.useCallback)((KK => {
            0 === KK.button && (pw(), sK(), OK.current = {
              pointerId: KK.pointerId
            }, KK.currentTarget.setPointerCapture(KK.pointerId), ww(Aw(KK.clientX), !0))
          }), [pw, sK, ww, Aw]),
          qw = (0, AK.useCallback)((KK => {
            const wK = OK.current;
            wK && wK.pointerId === KK.pointerId && ww(Aw(KK.clientX), !0)
          }), [ww, Aw]),
          gw = (0, AK.useCallback)((KK => {
            const wK = OK.current;
            wK && wK.pointerId === KK.pointerId && (OK.current = null, KK.currentTarget.releasePointerCapture(KK.pointerId), iw())
          }), [iw]),
          Iw = (0, AK.useCallback)((KK => {
            const wK = Math.max(1, KK.endTick - KK.startTick + 1),
              iK = pK + 1,
              aK = iK / wK,
              AK = Math.max(1, Math.ceil(iK / aK)),
              XK = KK.startTick + Math.floor((AK - 1) / 2);
            bK.current = !0, CK.current = aK, oK((0, uc.l)(XK, pK)), LK(aK), pw()
          }), [pw, pK, LK]),
          Lw = (0, AK.useCallback)((KK => {
            uK(KK), pw()
          }), [pw, uK]),
          hw = (0, AK.useCallback)((KK => {
            YK(KK), pw()
          }), [pw, YK]),
          Nw = (0, AK.useCallback)((KK => {
            qK(KK), pw()
          }), [pw, qK]),
          bw = (0, AK.useCallback)((() => {
            gK(), pw()
          }), [pw, gK]);
        (0, AK.useEffect)((() => {
          const KK = HK.current;
          if (!KK) return () => {};
          const wK = wK => {
            wK.preventDefault();
            const iK = (0, uc.v)(wK.clientX, KK),
              aK = (0, uc.l)((0, uc.I)(iK, kK, lK), pK),
              AK = wK.deltaY < 0 ? "in" : "out",
              XK = (0, uc.K)(IK, AK);
            XK !== IK && (NK.current = !0, oK(aK), LK(XK))
          };
          return KK.addEventListener("wheel", wK, {
            passive: !1
          }), () => {
            KK.removeEventListener("wheel", wK)
          }
        }), [pK, LK, lK, kK, IK]);
        const Cw = (0, uc.M)(EK, kK, lK),
          Dw = (0, uc.G)(EK, pK),
          Jw = (0, uc.G)(kK, pK),
          Mw = pK > 0 ? (0, uc.G)(lK, pK) : 100,
          Ow = null !== QK,
          dw = null !== (wK = null === QK || void 0 === QK ? void 0 : QK.inTick) && void 0 !== wK ? wK : 0,
          fw = null !== (iK = null === QK || void 0 === QK ? void 0 : QK.outTick) && void 0 !== iK ? iK : pK,
          ew = (0, uc.G)(dw, pK),
          ow = Math.max((0, uc.G)(fw, pK) - ew, 0),
          Fw = (0, uc.M)(Math.max(dw, kK), kK, lK),
          Zw = (0, uc.M)(Math.min(fw, lK), kK, lK),
          xw = Math.max(Zw - Fw, 0),
          yw = Ow && fw >= kK && dw <= lK,
          zw = (0, uc.M)(dw, kK, lK),
          Sw = (0, uc.M)(fw, kK, lK),
          mw = Ow && dw >= kK && dw <= lK,
          Tw = Ow && fw >= kK && fw <= lK,
          Gw = (0, uc.G)(dw, pK),
          Ew = (0, uc.G)(fw, pK),
          kw = null !== zK && void 0 !== zK ? zK : mK ? {
            startTick: mK.startTick,
            endTick: mK.endTick
          } : null,
          lw = kw ? (0, uc.M)(Math.max(kw.startTick, kK), kK, lK) : 0,
          nw = kw ? (0, uc.M)(Math.min(kw.endTick, lK), kK, lK) : 0,
          Bw = Math.max(nw - lw, 0),
          Ki = null !== kw && kw.endTick >= kK && kw.startTick <= lK,
          wi = (0, AK.useMemo)((() => (0, uc.z)(0, pK, XK)), [pK, XK]),
          ii = (0, AK.useMemo)((() => (0, uc.z)(kK, lK, XK)), [kK, lK, XK]),
          ai = (0, AK.useMemo)((() => Xw.filter((KK => KK >= kK && KK <= lK))), [Xw, lK, kK]),
          Ai = (0, AK.useCallback)(((KK, wK, iK) => {
            const aK = "detail" === wK ? (0, uc.M)(KK, kK, lK) : (0, uc.G)(KK, pK),
              AK = null !== FK && iK === FK.fromTick,
              XK = null !== xK && xK.wv === iK;
            return (0, UK.jsx)("button", {
              type: "button",
              className: VK()("ReplayTimelineCameraKeyframeMarker", "detail" === wK ? "Detail" : "Overview", {
                Dragging: AK,
                Selected: XK
              }),
              style: {
                left: `${aK}%`
              },
              onPointerDown: Ww(iK, wK),
              onPointerMove: Uw,
              onPointerUp: vw,
              onPointerCancel: vw,
              "aria-label": `Camera keyframe at tick ${iK}`
            }, `cam-${wK}-${iK}`)
          }), [Ww, xK, vw, FK, pK, Uw, lK, kK]),
          Xi = (0, AK.useCallback)((KK => FK && KK === FK.previewTick ? FK.fromTick : KK), [FK]);
        return pK <= 0 ? null : (0, UK.jsxs)("div", {
          className: "ReplayTimeline",
          children: [xK && Vw && (0, Vr.createPortal)((0, UK.jsx)(dc, {
            keyframe: Vw,
            anchor: xK,
            hasOutgoingSegment: rw,
            onClose: () => {
              yK(null)
            },
            onApply: RK,
            onDelete: cK,
            onUseCurrentCamera: PK
          }), (0, tr.f)()), mK && (0, Vr.createPortal)((0, UK.jsx)(fc, {
            anchor: mK,
            hasPlaybackMark: Ow,
            onClose: pw,
            onMark: Lw,
            onZoom: Iw,
            onCrop: hw,
            onDeleteKeyframes: Nw,
            onClearMark: bw
          }), (0, tr.f)()), (0, UK.jsxs)("div", {
            className: VK()("ReplayTimelineOverviewSection", {
              Hidden: IK <= 1
            }),
            children: [(0, UK.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, UK.jsxs)("div", {
              ref: hK,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: Yw,
              onPointerMove: qw,
              onPointerUp: gw,
              onPointerCancel: gw,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": pK,
              "aria-valuenow": EK,
              tabIndex: 0,
              children: [wi.map((KK => {
                const wK = (0, uc.G)(KK, pK);
                return (0, UK.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${wK}%`
                  }
                }, KK)
              })), Ow && (0, UK.jsxs)(UK.Fragment, {
                children: [(0, UK.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${ew}%`,
                    width: `${ow}%`
                  }
                }), (0, UK.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${Gw}%`
                  },
                  "aria-hidden": !0
                }), (0, UK.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${Ew}%`
                  },
                  "aria-hidden": !0
                })]
              }), Xw.map((KK => Ai(KK, "overview", Xi(KK)))), (0, UK.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${Jw}%`,
                  width: `${Math.max(Mw-Jw,.5)}%`
                }
              }), (0, UK.jsx)("button", {
                type: "button",
                className: VK()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== dK
                }),
                "data-click-sound": "off",
                style: {
                  left: `${Dw}%`
                },
                onPointerDown: Rw("overview"),
                onPointerMove: Pw,
                onPointerUp: uw,
                onPointerCancel: uw,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, UK.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, UK.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, UK.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), WK && (0, UK.jsx)(xc, {
                moments: WK
              }), (0, UK.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [(0, uc.p)(kK, XK), " \u2013 ", (0, uc.p)(lK, XK), IK > 1 && (0, UK.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: (0, uc.t)(IK)
                })]
              })]
            }), (0, UK.jsxs)("div", {
              ref: HK,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: sw,
              onPointerMove: jw,
              onPointerUp: tw,
              onPointerCancel: tw,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": kK,
              "aria-valuemax": lK,
              "aria-valuenow": EK,
              tabIndex: 0,
              children: [ii.map((KK => {
                const wK = (0, uc.M)(KK, kK, lK);
                return (0, UK.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${wK}%`
                  }
                }, KK)
              })), yw && (0, UK.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${Fw}%`,
                  width: `${xw}%`
                }
              }), mw && (0, UK.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${zw}%`
                },
                "aria-label": `Play range start at tick ${dw}`
              }), Tw && (0, UK.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${Sw}%`
                },
                "aria-label": `Play range end at tick ${fw}`
              }), Ki && kw && (0, UK.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${lw}%`,
                  width: `${Bw}%`
                }
              }), WK && (0, UK.jsx)(Zc, {
                moments: WK,
                viewStart: kK,
                viewEnd: lK,
                Ov: XK,
                onSeekMoment: BK
              }), ai.map((KK => Ai(KK, "detail", Xi(KK)))), (0, UK.jsx)("button", {
                type: "button",
                className: VK()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== dK
                }),
                "data-click-sound": "off",
                style: {
                  left: `${Cw}%`
                },
                onPointerDown: Rw("detail"),
                onPointerMove: Pw,
                onPointerUp: uw,
                onPointerCancel: uw,
                "aria-label": "Scrub playhead"
              })]
            }), (0, UK.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, UK.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var zc = iK(11007);
    const Sc = (0, AK.memo)((function(KK) {
      let {
        enabled: wK
      } = KK;
      const iK = (0, AK.useRef)(!1),
        pK = (0, AK.useRef)(null),
        [aK, XK] = (0, AK.useState)(!1),
        rK = (0, AK.useCallback)((KK => {
          wK && 0 === KK.button && (iK.current = !0, XK(!0), pK.current = {
            x: KK.clientX,
            y: KK.clientY
          }, KK.currentTarget.setPointerCapture(KK.pointerId))
        }), [wK]),
        QK = (0, AK.useCallback)((KK => {
          if (!wK || !iK.current || !pK.current) return;
          const aK = KK.clientX - pK.current.x,
            AK = KK.clientY - pK.current.y;
          pK.current = {
            x: KK.clientX,
            y: KK.clientY
          }, jK.gameBridge.send("dragReplayCamera", {
            dx: aK,
            dy: AK
          })
        }), [wK]),
        WK = (0, AK.useCallback)((KK => {
          iK.current && (iK.current = !1, XK(!1), pK.current = null, KK.currentTarget.releasePointerCapture(KK.pointerId))
        }), []);
      return wK ? (0, UK.jsx)("div", {
        className: VK()("ReplayViewerCameraDragSurface", {
          Dragging: aK
        }),
        onPointerDown: rK,
        onPointerMove: QK,
        onPointerUp: WK,
        onPointerCancel: WK,
        "aria-hidden": !0
      }) : null
    }));
    var mc = iK(7270),
      Tc = iK(7263),
      Gc = iK(7487);
    const Ec = (0, AK.memo)((function(KK) {
        var wK, iK, pK;
        let {
          anchorRect: aK,
          anchorRef: XK,
          onClose: rK
        } = KK;
        const WK = (0, AK.useRef)(null),
          vK = Jc(WK, aK),
          [sK, jK] = (0, AK.useState)(Tc.d),
          tK = (0, AK.useMemo)((() => Object.values(sK).every((KK => KK))), [sK]);
        (0, QK.f)("replayViewer|uiVisibilityChanged", (() => {
          jK((0, Tc.d)())
        })), Mc(WK, rK, XK);
        const RK = (0, AK.useCallback)(((KK, wK) => {
            (0, Tc.k)(KK, wK), jK((0, Tc.d)())
          }), []),
          cK = (0, AK.useCallback)((KK => {
            for (const {
                group: wK
              }
              of mc.e)(0, Tc.k)(wK, KK);
            jK((0, Tc.d)())
          }), []),
          PK = Dc(aK);
        return (0, Vr.createPortal)((0, UK.jsxs)(Ca.d, {
          level: 3,
          ref: WK,
          className: VK()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (wK = null === vK || void 0 === vK ? void 0 : vK.placeBelow) && void 0 !== wK && wK,
            Positioned: null !== vK
          }),
          style: {
            left: `${null!==(iK=null===vK||void 0===vK?void 0:vK.left)&&void 0!==iK?iK:PK.left}px`,
            top: `${null!==(pK=null===vK||void 0===vK?void 0:vK.top)&&void 0!==pK?pK:PK.top}px`
          },
          onPointerDown: KK => {
            KK.stopPropagation()
          },
          children: [(0, UK.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, UK.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, UK.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, UK.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, UK.jsx)(Gc.d, {
                checked: tK,
                onChange: KK => {
                  cK(KK.target.checked)
                }
              }), (0, UK.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), mc.e.map((KK => {
              let {
                group: wK,
                label: iK
              } = KK;
              return (0, UK.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, UK.jsx)(Gc.d, {
                  checked: sK[wK],
                  onChange: KK => {
                    RK(wK, KK.target.checked)
                  }
                }), (0, UK.jsx)("span", {
                  children: iK
                })]
              }, wK)
            }))]
          })]
        }), (0, tr.f)())
      })),
      kc = (0, AK.memo)((function(KK) {
        let {
          disabled: wK
        } = KK;
        const iK = (0, AK.useRef)(null),
          [pK, aK] = (0, AK.useState)(!1),
          [XK, VK] = (0, AK.useState)(null),
          rK = (0, AK.useCallback)((() => {
            iK.current && (VK(iK.current.getBoundingClientRect()), aK((KK => !KK)))
          }), []),
          QK = (0, AK.useCallback)((() => {
            aK(!1)
          }), []);
        return (0, UK.jsxs)(UK.Fragment, {
          children: [(0, UK.jsx)("div", {
            ref: iK,
            children: (0, UK.jsx)(Ja.f, {
              className: "ReplayViewerActionButton",
              onClick: rK,
              disabled: wK,
              children: (0, UK.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), pK && XK && (0, UK.jsx)(Ec, {
            anchorRect: XK,
            anchorRef: iK,
            onClose: QK
          })]
        })
      })),
      lc = ["freeCamUp", "freeCamDown"];

    function nc(KK, wK) {
      jK.gameBridge.send("holdReplayFreecamVertical", {
        action: KK,
        held: wK
      })
    }
    const Bc = (0, AK.memo)((function() {
      (0, AK.useEffect)((() => () => {
        ! function() {
          jK.gameBridge.send("moveReplayFreecam", null);
          for (const KK of lc) nc(KK, !1)
        }()
      }), []);
      const KK = (0, AK.useCallback)((KK => {
          jK.gameBridge.send("moveReplayFreecam", KK)
        }), []),
        wK = (0, AK.useCallback)((KK => ({
          onTouchStart: wK => {
            wK.preventDefault(), wK.stopPropagation(), nc(KK, !0)
          },
          onTouchEnd: wK => {
            wK.preventDefault(), wK.stopPropagation(), nc(KK, !1)
          },
          onTouchCancel: wK => {
            wK.preventDefault(), wK.stopPropagation(), nc(KK, !1)
          }
        })), []);
      return (0, UK.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, UK.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, UK.jsx)(gp, {
            onMove: KK,
            mode: "pinned"
          })
        }), (0, UK.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, UK.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam up",
            ...wK("freeCamUp"),
            children: (0, UK.jsx)(dK.b, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, UK.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam down",
            ...wK("freeCamDown"),
            children: (0, UK.jsx)(dK.b, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var KP = iK(6709),
      wP = iK(40027),
      iP = iK(10985),
      pP = iK(11029),
      aP = iK(11045);
    const AP = [],
      XP = (0, AK.memo)((function() {
        const KK = (0, Dw.l)(),
          {
            gameState: wK
          } = (0, uK.t)(["gameState"]),
          iK = "inGame" === wK;
        return (0, TK.c)("replayViewerRequested", (KK => {
          (0, Dw.h)("toggle" === KK ? !(0, Dw.e)() : "open" === KK)
        })), (0, AK.useEffect)((() => {
          if (!iK) return;
          const KK = (0, Pc.i)();
          (0, cc.c)().then((wK => null !== wK ? (0, iP.d)(wK) : null === KK ? void 0 : (0, iP.k)(KK.key, KK.start))).catch((KK => {
            (0, Dw.h)(!0), (0, wP.d)(KK)
          }))
        }), [iK]), KK ? (0, UK.jsx)(VP, {}) : null
      })),
      VP = (0, AK.memo)((function() {
        var KK, wK, iK, pK, aK, XK, rK, QK, WK, vK, sK, tK, RK, cK;
        const PK = AK.useRef(null),
          [YK, qK] = (0, AK.useState)(1),
          [IK, LK] = (0, AK.useState)(null),
          [HK, hK] = (0, AK.useState)(!1),
          {
            isTouchScreen: NK
          } = (0, uK.t)(["isTouchScreen"]),
          bK = (0, TK.k)("replay"),
          CK = (0, TK.k)("replayEdits"),
          DK = null !== bK,
          JK = null !== (KK = null === bK || void 0 === bK ? void 0 : bK.wv) && void 0 !== KK ? KK : 0,
          MK = null !== (wK = null === bK || void 0 === bK ? void 0 : bK.totalTicks) && void 0 !== wK ? wK : 0,
          OK = Math.max(0, MK - 1),
          fK = null !== (iK = null === bK || void 0 === bK ? void 0 : bK.playing) && void 0 !== iK && iK,
          eK = null !== (pK = null === bK || void 0 === bK ? void 0 : bK.speed) && void 0 !== pK ? pK : 1,
          oK = null !== (aK = null === bK || void 0 === bK ? void 0 : bK.Ov) && void 0 !== aK ? aK : 20,
          FK = null !== IK && void 0 !== IK ? IK : JK,
          ZK = null !== (XK = null === bK || void 0 === bK ? void 0 : bK.freecam) && void 0 !== XK && XK,
          xK = null !== (rK = null === bK || void 0 === bK ? void 0 : bK.cameraMode) && void 0 !== rK ? rK : "recording",
          yK = null !== (QK = null === CK || void 0 === CK ? void 0 : CK.cameraKeyframes) && void 0 !== QK ? QK : AP,
          zK = null !== (WK = null === CK || void 0 === CK ? void 0 : CK.playbackMark) && void 0 !== WK ? WK : null,
          SK = (0, zc.h)(null !== (vK = null === bK || void 0 === bK ? void 0 : bK.id) && void 0 !== vK ? vK : null, zK),
          mK = DK && (0, zc.b)() && (0, uc.C)(zK, null !== (sK = null === SK || void 0 === SK ? void 0 : SK.gameMark) && void 0 !== sK ? sK : null),
          {
            t: GK
          } = (0, gK.C)(),
          EK = null !== (tK = null === CK || void 0 === CK ? void 0 : CK.fileName) && void 0 !== tK ? tK : null,
          kK = null !== (RK = null === CK || void 0 === CK ? void 0 : CK.unsavedChanges) && void 0 !== RK && RK,
          lK = null !== (cK = null === CK || void 0 === CK ? void 0 : CK.suggestSaveAs) && void 0 !== cK && cK,
          nK = (0, TK.k)("replayVideoExporting"),
          BK = !nK && DK && ("freecam" === xK || ("recording" === xK || "keyframe" === xK) && !fK),
          Kw = NK && DK && "freecam" === xK && !nK && !HK;
        (0, Xi.b)(!0, !0, "ReplayViewerOverlay"), (0, AK.useEffect)((() => {
          jK.gameBridge.send("syncReplayCameraMode", null)
        }), [ZK]);
        const ww = (0, AK.useCallback)(((KK, wK) => {
            jK.gameBridge.send("seekReplay", {
              wv: KK,
              ignorePlaybackMark: null === wK || void 0 === wK ? void 0 : wK.ignorePlaybackMark
            })
          }), []),
          iw = (0, AK.useCallback)((() => {
            jK.gameBridge.send("setReplayPlaying", !1)
          }), []),
          pw = (0, AK.useCallback)(((KK, wK) => {
            jK.gameBridge.send("moveReplayCameraKeyframe", {
              from: KK,
              to: wK
            })
          }), []),
          aw = (0, AK.useCallback)((KK => {
            jK.gameBridge.send("setReplayCameraKeyframe", KK)
          }), []),
          Aw = (0, AK.useCallback)((KK => {
            jK.gameBridge.send("deleteReplayCameraKeyframes", {
              start: KK,
              end: KK
            })
          }), []),
          Xw = (0, AK.useCallback)((KK => {
            jK.gameBridge.send("deleteReplayCameraKeyframes", {
              start: KK.startTick,
              end: KK.endTick
            })
          }), []),
          Vw = (0, AK.useCallback)((() => jK.gameBridge.lookup("replayCamera", null)), []),
          rw = (0, AK.useCallback)((KK => {
            LK(KK)
          }), []),
          Qw = (0, AK.useCallback)((KK => {
            jK.gameBridge.send("setReplayPlaybackMark", {
              inTick: KK.startTick,
              outTick: KK.endTick
            })
          }), []),
          Ww = (0, AK.useCallback)((() => {
            jK.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          Uw = (0, AK.useCallback)((KK => {
            const wK = jK.gameBridge.latest("replay");
            if (null === wK || KK.endTick <= KK.startTick) return;
            const iK = KK.startTick,
              pK = KK.endTick;
            Fp.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((KK => {
              var aK;
              if (!0 !== KK) return;
              if ((null === (aK = jK.gameBridge.latest("replay")) || void 0 === aK ? void 0 : aK.id) !== wK.id) return;
              jK.gameBridge.send("cropReplay", {
                start: iK,
                end: pK
              }) && ((0, zc.c)(wK.id, iK, pK), LK(null), qK(1))
            }))
          }), []),
          vw = (0, AK.useCallback)(((KK, wK) => {
            qK(1), LK(null), (0, zc.f)(KK, wK).catch(wP.d)
          }), []),
          sw = (0, AK.useCallback)(((KK, wK) => {
            (0, pP.c)().then((iK => {
              iK && vw(KK, wK)
            }))
          }), [vw]),
          jw = (0, AK.useCallback)((KK => {
            var wK;
            const iK = null === (wK = KK.target.files) || void 0 === wK ? void 0 : wK[0];
            if (KK.target.value = "", !iK) return;
            const pK = new FileReader;
            pK.onload = () => {
              sw(new Uint8Array(pK.result), {
                fileName: iK.name
              })
            }, pK.onerror = () => {
              (0, wP.d)(pK.error)
            }, pK.readAsArrayBuffer(iK)
          }), [sw]),
          tw = (0, AK.useCallback)((() => {
            const KK = () => {
              null !== PK.current && (0, KP.c)(PK.current)
            };
            Wc() ? async function() {
              try {
                const [KK] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [Qc]
                }), wK = await KK.getFile();
                return {
                  handle: KK,
                  bytes: new Uint8Array(await wK.arrayBuffer())
                }
              } catch (KK) {
                if (Uc(KK)) return null;
                throw KK
              }
            }().then((KK => {
              KK && sw(KK.bytes, {
                fileHandle: KK.handle
              })
            })).catch((wK => {
              console.error(wK), Fp.NotificationProvider.showPromptPopup({
                title: wP.c,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((wK => {
                !0 === wK && KK()
              }))
            })): KK()
          }), [sw]),
          Rw = (0, AK.useCallback)((async function() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let wK;
            try {
              wK = await Rc(KK, {
                files: (0, bj.b)(),
                pickerSupported: Wc,
                chooseFile: vc,
                write: sc,
                downloadSupported: Dj.l,
                download: Dj.o,
                onFallback: console.error
              })
            } catch (iK) {
              return void(0, wP.f)("Failed to save recording", iK)
            }
            "written" !== wK && "downloaded" !== wK || (() => {
              const KK = Fp.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                KK.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          Pw = (0, AK.useCallback)((KK => {
            jK.gameBridge.send("replayAction", KK)
          }), []),
          uw = (0, AK.useCallback)((KK => {
            qK((wK => (0, uc.K)(wK, KK)))
          }), []),
          Yw = (0, AK.useCallback)((KK => {
            if (!jK.gameBridge.latest("replayVideoExporting")) switch (KK) {
              case "replayLoad":
                tw();
                break;
              case "replaySave":
                Rw(!1);
                break;
              case "replaySaveAs":
                Rw(!0);
                break;
              case "replayTimelineZoomIn":
                uw("in");
                break;
              case "replayTimelineZoomOut":
                uw("out")
            }
          }), [tw, Rw, uw]);
        (0, TK.c)("replayUiActionRequested", Yw);
        const qw = (0, AK.useCallback)((KK => {
            jK.gameBridge.send("setReplayCameraMode", KK)
          }), []),
          gw = DK ? Ja.f : Ja.k,
          Iw = kK && !lK ? Ja.k : Ja.f,
          Lw = kK && lK ? Ja.k : Ja.f;
        return (0, UK.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, UK.jsx)(Sc, {
            enabled: BK
          }), Kw && (0, UK.jsx)(Bc, {}), (0, UK.jsx)("input", {
            ref: PK,
            type: "file",
            accept: Dj.e,
            className: "ReplayViewerFileInput",
            onChange: jw
          }), (0, UK.jsxs)("div", {
            className: VK()("ReplayViewerBar", {
              Collapsed: HK
            }),
            children: [mK && (0, UK.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, UK.jsx)(dK.b, {
                name: "trophy"
              }), " ", GK("matchHistory:potgWatching")]
            }), (0, UK.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                HK ? hK(!1) : DK ? hK(!0) : (0, Dw.d)()
              },
              "aria-expanded": !HK,
              "aria-label": HK ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, UK.jsx)(dK.b, {
                name: HK ? "angle-up" : "angle-down"
              })
            }), !HK && (0, UK.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [DK && MK > 0 && (0, UK.jsx)(yc, {
                maxTick: OK,
                displayTick: FK,
                Ov: oK,
                cameraKeyframes: yK,
                playbackMark: zK,
                moments: SK,
                onSeek: ww,
                onPause: iw,
                onScrubTickChange: rw,
                onMoveCameraKeyframe: pw,
                onUpdateCameraKeyframe: aw,
                onDeleteCameraKeyframe: Aw,
                onUseCurrentCamera: Vw,
                onMarkRange: Qw,
                onCropRange: Uw,
                onDeleteKeyframesInRange: Xw,
                onClearMark: Ww,
                zoomLevel: YK,
                onZoomLevelChange: qK
              }, OK), (0, UK.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, UK.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, UK.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [DK && (0, UK.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== EK && void 0 !== EK ? EK : "Unsaved recording", kK ? " *" : ""]
                    }), (0, UK.jsxs)(gw, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Yw("replayLoad")
                      },
                      children: [(0, UK.jsx)(Ts.c, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, UK.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, UK.jsxs)(Ja.f, {
                      className: "ReplayViewerActionButton",
                      onClick: Dw.d,
                      children: [(0, UK.jsx)(Ts.c, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, UK.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, UK.jsxs)(Iw, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Yw("replaySave")
                      },
                      disabled: !DK,
                      children: [(0, UK.jsx)(Ts.c, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, UK.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, UK.jsxs)(Ja.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        jK.gameBridge.send("leaveGame", {
                          reloadPath: (0, aP.e)()
                        })
                      },
                      disabled: !DK,
                      children: [(0, UK.jsx)(Ts.c, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, UK.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, UK.jsxs)(Lw, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Yw("replaySaveAs")
                      },
                      disabled: !DK,
                      children: [(0, UK.jsx)(Ts.c, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, UK.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, UK.jsxs)(Ja.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        jK.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !DK || 0 === MK || nK,
                      children: [(0, UK.jsx)(Ts.c, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, UK.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, UK.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, UK.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, UK.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, UK.jsx)(Ts.c, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, UK.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, UK.jsx)(Gr.d, {
                        tooltipInner: (0, UK.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, UK.jsxs)(Ja._, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === xK,
                          onClick: () => {
                            qw("recording")
                          },
                          disabled: !DK,
                          children: ["Recorded ", (0, UK.jsx)(dK.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, UK.jsx)(Gr.d, {
                        tooltipInner: (0, UK.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, UK.jsxs)(Ja._, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === xK,
                          onClick: () => {
                            qw("freecam")
                          },
                          disabled: !DK,
                          children: ["Free ", (0, UK.jsx)(dK.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, UK.jsx)(Gr.d, {
                        tooltipInner: (0, UK.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, UK.jsxs)(Ja._, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === xK,
                          onClick: () => {
                            qw("keyframe")
                          },
                          disabled: !DK,
                          children: ["Preview ", (0, UK.jsx)(dK.b, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, UK.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, UK.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, UK.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, UK.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: (0, uc.p)(FK, oK)
                      }), (0, UK.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, UK.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: (0, uc.p)(OK, oK)
                      })]
                    }), (0, UK.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", FK, " / ", OK]
                    })]
                  }), (0, UK.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, UK.jsxs)(Ja.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        Pw("replaySkipBack")
                      },
                      disabled: !DK,
                      children: [(0, UK.jsxs)("span", {
                        children: [" ", (0, UK.jsx)(dK.b, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, UK.jsx)(Ts.c, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, UK.jsxs)(Ja.k, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        jK.gameBridge.send("setReplayPlaying", !fK)
                      },
                      disabled: !DK,
                      children: [(0, UK.jsxs)("span", {
                        children: [" ", fK ? (0, UK.jsx)(dK.b, {
                          name: "pause"
                        }) : (0, UK.jsx)(dK.b, {
                          name: "play"
                        }), " "]
                      }), (0, UK.jsx)(Ts.c, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, UK.jsxs)(Ja.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        Pw("replaySkipForward")
                      },
                      disabled: !DK,
                      children: [(0, UK.jsxs)("span", {
                        children: [" ", (0, UK.jsx)(dK.b, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, UK.jsx)(Ts.c, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, UK.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, UK.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, UK.jsxs)(Ja.k, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Pw("replayRecordKeyframe")
                      },
                      disabled: !DK,
                      children: [(0, UK.jsx)(Ts.c, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, UK.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, UK.jsx)(kc, {
                      disabled: !DK
                    }), zK && (0, UK.jsx)(Ja._, {
                      className: "ReplayViewerActionButton",
                      onClick: Ww,
                      disabled: !DK,
                      children: (0, UK.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, UK.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, UK.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, UK.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, UK.jsx)(Ja.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Pw("replaySpeedDown")
                        },
                        disabled: !DK || (0, Cj.d)(eK),
                        children: (0, UK.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, UK.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [eK, "\xd7"]
                      }), (0, UK.jsx)(Ja.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Pw("replaySpeedUp")
                        },
                        disabled: !DK || (0, Cj.b)(eK),
                        children: (0, UK.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, UK.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, UK.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, UK.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, UK.jsxs)(Ja.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Yw("replayTimelineZoomOut")
                        },
                        disabled: !DK || YK <= uc.h[0],
                        children: [(0, UK.jsx)("span", {
                          children: " \u2212 "
                        }), (0, UK.jsx)(Ts.c, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, UK.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: (0, uc.t)(YK)
                      }), (0, UK.jsxs)(Ja.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Yw("replayTimelineZoomIn")
                        },
                        disabled: !DK || YK >= uc.h[uc.h.length - 1],
                        children: [(0, UK.jsx)("span", {
                          children: " + "
                        }), (0, UK.jsx)(Ts.c, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, UK.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !DK && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var rP = iK(7260),
      QP = iK(39752),
      WP = iK(13751);
    const UP = new Set(Object.values(SK.t));

    function vP(KK) {
      jK.gameBridge.send("pressCustomButton", {
        id: KK,
        down: !0
      }), jK.gameBridge.send("pressCustomButton", {
        id: KK,
        down: !1
      })
    }
    var sP = iK(13739);
    const jP = (0, AK.memo)((function() {
      var KK, wK, iK;
      const pK = (0, YK.h)("customButtons");
      (0, AK.useEffect)((() => pK ? (jK.gameBridge.send("bindCustomButtonKeys", pK.filter(WP.d).map((KK => {
        let {
          id: wK,
          keycode: iK
        } = KK;
        return {
          id: wK,
          keycode: iK
        }
      }))), () => {
        jK.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [pK]);
      const aK = (0, yK.i)(),
        XK = null !== (KK = null === pK || void 0 === pK ? void 0 : pK.filter((KK => {
          return (0, WP.d)(KK) && !(aK && (wK = KK.id, UP.has(wK)));
          var wK
        }))) && void 0 !== KK ? KK : [],
        VK = (0, sP.g)(),
        rK = null !== (wK = null === (iK = (0, vi.b)()) || void 0 === iK ? void 0 : iK.hideButtonHints) && void 0 !== wK && wK,
        QK = "customButton" !== (null === VK || void 0 === VK ? void 0 : VK.kind) || rK ? null : VK.id,
        WK = XK.length > 0,
        vK = (0, AK.useRef)(null);
      return (0, AK.useLayoutEffect)((() => {
        if (!WK) return () => {};
        const KK = vK.current,
          wK = KK.closest(".InGameUi"),
          iK = () => {
            wK.style.setProperty("--custom-buttons-top", `${KK.offsetTop}px`)
          };
        iK();
        const pK = new ResizeObserver(iK);
        return pK.observe(KK), pK.observe(KK.parentElement), () => {
          pK.disconnect(), wK.style.removeProperty("--custom-buttons-top")
        }
      }), [WK]), (0, UK.jsx)("div", {
        ref: vK,
        className: "" + ((0, Vi.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: XK.map((KK => {
          var wK, iK;
          return (0, UK.jsx)(tP, {
            button: KK,
            padGlyph: KK.id === QK && null !== (wK = null === (iK = (0, Gw.f)()) || void 0 === iK ? void 0 : iK.getBoundButton("actionButton")) && void 0 !== wK ? wK : null
          }, KK.id)
        }))
      })
    }));

    function tP(KK) {
      let {
        button: wK,
        padGlyph: iK
      } = KK;
      const pK = (0, AK.useRef)(null),
        aK = () => {
          null !== pK.current && (pK.current = null, jK.gameBridge.send("pressCustomButton", {
            id: wK.id,
            down: !1
          }))
        };
      (0, AK.useEffect)((() => aK), []);
      const XK = (0, bp.d)(aK, {
          pressesOnPointerDown: !0
        }),
        VK = KK => {
          pK.current === KK.pointerId && aK()
        };
      return (0, UK.jsxs)("div", {
        className: "CustomIcon",
        ...XK,
        onLostPointerCapture: VK,
        children: [(0, UK.jsx)(ZK.d, {
          icon: wK.icon,
          keyboardHint: (0, WP.c)(wK.keycode),
          padGlyph: iK,
          onPointerDown: KK => {
            try {
              KK.currentTarget.setPointerCapture(KK.pointerId)
            } catch {
              return
            }
            null === pK.current && jK.gameBridge.send("pressCustomButton", {
              id: wK.id,
              down: !0
            }), pK.current = KK.pointerId
          },
          onPointerUp: VK,
          onPointerCancel: VK,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), wK.description && (0, UK.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: wK.description
        })]
      })
    }
    const RP = {
        [SK.t.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [SK.t.next]: "sessionBasedGame:spectatorNextPlayer",
        [SK.t.swapView]: "sessionBasedGame:spectatorSwapView",
        [SK.t.flyFree]: "sessionBasedGame:spectatorFreecam",
        [SK.t.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [SK.t.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      cP = new Set([SK.t.previous, SK.t.next, SK.t.swapView]);

    function PP(KK, wK) {
      return [...document.querySelectorAll(KK)].flatMap((KK => {
        const iK = KK.getBoundingClientRect();
        return iK.width > 0 && wK(iK) && "hidden" !== getComputedStyle(KK).visibility ? [iK] : []
      }))
    }

    function uP(KK) {
      return null === KK.watching ? "flying" : KK.close ? "close" : "chase"
    }

    function YP() {
      const KK = (0, YK.h)("_spectatorHud"),
        {
          deathScreenShown: wK
        } = (0, uK.t)(["deathScreenShown"]);
      return wK ? null : KK
    }
    const qP = (0, AK.memo)((function() {
        const KK = YP(),
          {
            t: wK
          } = (0, gK.C)();
        return KK ? (0, UK.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": uP(KK),
          children: (0, UK.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, UK.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, UK.jsx)(dK.b, {
                name: "eye"
              }), wK("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      gP = (0, AK.memo)((function() {
        const KK = YP(),
          wK = (0, YK.h)("customButtons"),
          {
            t: iK
          } = (0, gK.C)();
        if (!KK) return null;
        const pK = (null !== wK && void 0 !== wK ? wK : []).filter((KK => void 0 !== RP[KK.id]));
        return 0 === pK.length ? null : (0, UK.jsx)(IP, {
          children: pK.map((KK => (0, UK.jsx)(LP, {
            button: KK,
            label: iK(RP[KK.id])
          }, KK.id)))
        })
      }));

    function IP(KK) {
      let {
        children: wK
      } = KK;
      const iK = (0, AK.useRef)(null),
        {
          isTouchScreen: pK
        } = (0, uK.t)(["isTouchScreen"]),
        aK = (0, AK.useRef)(null);
      return (0, QK.f)(tw.d, (() => {
        var KK;
        null === (KK = aK.current) || void 0 === KK || KK.call(aK)
      })), (0, AK.useLayoutEffect)((() => {
        const KK = iK.current;
        if (!pK || !KK) return;
        const wK = () => {
          KK.style.removeProperty("translate");
          const wK = KK.getBoundingClientRect(),
            iK = PP(".JoystickBase, .TouchSprintHit", (KK => KK.left < wK.right && KK.right > wK.left && KK.bottom > wK.top)).map((KK => KK.top)),
            pK = (0, tw.n)(wK.left, wK.right, -1 / 0);
          null !== pK && iK.push(pK);
          let aK = 0 === iK.length ? 0 : wK.bottom + 6 - Math.min(...iK);
          for (let KK = 0; aK > 0 && KK < 3; KK++) {
            const KK = wK.top - aK,
              iK = wK.bottom - aK,
              pK = PP(".Joystick.Resting .JoystickBase, .TouchSprintHit", (pK => pK.left < wK.right && pK.right > wK.left && pK.top < iK + 6 && pK.bottom > KK)).map((KK => KK.top));
            if (0 === pK.length) break;
            aK = wK.bottom + 6 - Math.min(...pK)
          }
          aK > 0 && KK.style.setProperty("translate", `0 ${-Math.ceil(aK)}px`)
        };
        aK.current = wK, wK();
        const AK = new ResizeObserver(wK);
        return AK.observe(KK), AK.observe(KK.parentElement), window.addEventListener("resize", wK), () => {
          aK.current = null, AK.disconnect(), window.removeEventListener("resize", wK), KK.style.removeProperty("translate")
        }
      }), [pK]), (0, UK.jsx)("div", {
        ref: iK,
        className: "SpectatorControlsBar",
        children: wK
      })
    }

    function LP(KK) {
      let {
        button: wK,
        label: iK
      } = KK;
      const pK = wK.id === SK.t.playAgain,
        aK = cP.has(wK.id),
        AK = pK ? Ja.k : Ja.f,
        XK = (0, WP.c)(wK.keycode);
      return (0, UK.jsx)(AK, {
        className: VK()("SpectatorButton", {
          SpectatorIconButton: aK,
          SpectatorPlayAgain: pK
        }),
        onClick: () => {
          vP(wK.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: aK ? iK : void 0,
        title: aK ? void 0 === XK ? iK : `${iK} (${XK})` : void 0,
        children: (0, UK.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, UK.jsx)(dK.b, {
            name: wK.icon
          }), !aK && (0, UK.jsxs)(UK.Fragment, {
            children: [(0, UK.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: iK
            }), (0, UK.jsx)(Ts.c, {
              className: "SpectatorButtonKey",
              keyCode: wK.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var HP = iK(43128),
      hP = iK(1130);

    function NP(KK) {
      const wK = uK.e.get("clientEscMenuOptions");
      return "mouse" === KK ? wK.mouseSensitivity : (0, hP.t)(wK)
    }
    const bP = (0, AK.memo)((function() {
      const KK = (0, YK.h)("_spectatorHud");
      return KK && null !== KK.watching ? (0, UK.jsx)(CP, {}) : null
    }));

    function CP() {
      const KK = (0, AK.useRef)(null);
      return (0, AK.useEffect)((() => {
        const wK = KK.current,
          iK = (0, ti.l)(wK);
        let pK = null;
        const aK = KK => {
            if (null !== pK && pK.pointerId !== KK.pointerId) return;
            const iK = 0 === KK.button || 2 === KK.button && "mouse" === KK.pointerType;
            if (pK = iK ? {
                pointerId: KK.pointerId,
                button: KK.button,
                x: KK.clientX,
                y: KK.clientY,
                dragging: !1,
                lastX: KK.clientX,
                lastY: KK.clientY,
                sensitivity: NP(KK.pointerType)
              } : null, null !== pK) try {
              wK.setPointerCapture(KK.pointerId)
            } catch {}
          },
          AK = (KK, wK) => {
            if (KK.dragging)(0, HP.f)(wK.clientX - KK.lastX, wK.clientY - KK.lastY, KK.sensitivity);
            else {
              if (Math.hypot(wK.clientX - KK.x, wK.clientY - KK.y) <= 12) return;
              KK.dragging = !0
            }
            KK.lastX = wK.clientX, KK.lastY = wK.clientY
          },
          XK = KK => {
            var wK;
            (null === (wK = pK) || void 0 === wK ? void 0 : wK.pointerId) === KK.pointerId && AK(pK, KK)
          },
          VK = KK => {
            var wK;
            if ((null === (wK = pK) || void 0 === wK ? void 0 : wK.pointerId) !== KK.pointerId) return;
            const iK = pK;
            pK = null, iK.dragging ? AK(iK, KK) : iK.button === KK.button && Math.hypot(KK.clientX - iK.x, KK.clientY - iK.y) <= 12 && vP(2 === iK.button ? SK.t.previous : SK.t.view)
          },
          rK = KK => {
            var wK;
            (null === (wK = pK) || void 0 === wK ? void 0 : wK.pointerId) === KK.pointerId && (pK = null)
          };
        return wK.addEventListener("pointerdown", aK), wK.addEventListener("pointermove", XK), wK.addEventListener("pointerup", VK), wK.addEventListener("pointercancel", rK), wK.addEventListener("lostpointercapture", rK), () => {
          iK(), wK.removeEventListener("pointerdown", aK), wK.removeEventListener("pointermove", XK), wK.removeEventListener("pointerup", VK), wK.removeEventListener("pointercancel", rK), wK.removeEventListener("lostpointercapture", rK), (0, HP.h)()
        }
      }), []), (0, UK.jsx)("div", {
        ref: KK,
        className: "SpectatorViewCatcher"
      })
    }
    const DP = function(KK) {
      const wK = new URLSearchParams(KK).get("prepaint");
      return "zero" === wK || "near" === wK ? wK : null
    }("undefined" === typeof window ? "" : window.location.search);

    function JP(KK) {
      null !== DP && console.log(`[prepaint] ${KK} at ${Math.round(performance.now())} ms`)
    }
    var MP = iK(43137),
      OP = iK(13840);

    function dP(KK) {
      return function(KK) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return KK("hidden"), () => {};
        let wK, iK = !1;
        const pK = pK => {
            iK || (iK = !0, cancelAnimationFrame(aK), clearTimeout(wK), clearTimeout(AK), KK(pK))
          },
          aK = requestAnimationFrame((() => {
            wK = setTimeout((() => {
              pK("frame")
            }), 0)
          })),
          AK = setTimeout((() => {
            pK("backstop")
          }), 1e3);
        return () => {
          iK = !0, cancelAnimationFrame(aK), clearTimeout(wK), clearTimeout(AK)
        }
      }((wK => {
        JP(`starting what waited for the show (${wK})`), (0, Vr.unstable_batchedUpdates)(KK)
      }))
    }
    const fP = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var eP = iK(5217),
      oP = iK(7595);
    const FP = (0, eP.c)() ? (0, AK.lazy)((() => Promise.all([iK.e(319), iK.e(314), iK.e(317), iK.e(299)]).then((() => iK(55250))))) : null,
      ZP = (0, AK.memo)((function(KK) {
        let {
          shown: wK
        } = KK;
        const iK = function(KK) {
            const [wK] = (0, AK.useState)((() => new RK.h(KK, null === DP || KK ? null : dP)));
            return (0, AK.useEffect)((() => () => {
              wK.dispose()
            }), [wK]), wK
          }(wK),
          [aK] = (0, AK.useState)((() => wK ? null : new MP.g(void 0, void 0, (KK => {
            pK.c.noteWorkDuringAdmissionWait(KK)
          }))));
        return (0, AK.useEffect)((() => null === aK ? void 0 : (0, MP.r)(aK)), [aK]), (0, AK.useLayoutEffect)((() => {
          wK && (null === aK || void 0 === aK || aK.show(), iK.show())
        }), [wK, iK, aK]), (0, UK.jsx)(RK.d.Provider, {
          value: iK,
          children: (0, UK.jsx)(MP.d.Provider, {
            value: aK,
            children: (0, UK.jsx)(xP, {})
          })
        })
      })),
      xP = (0, AK.memo)((function() {
        const {
          isUiHidden: KK,
          isUiHiddenByCamera: wK,
          isUiHiddenByPostMatch: iK,
          isChatFoldedByPostMatch: pK,
          worldPanelHud: XK,
          isTouchScreen: rK
        } = (0, uK.t)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), QK = (0, ts.i)(), WK = (0, fi.b)("experimentalNewHud"), vK = (0, rP.c)(), sK = (0, RK.p)(), jK = (0, AK.useRef)(null), tK = (0, YK.h)("showKillfeed");
        return function() {
            const KK = (0, RK.p)();
            (0, AK.useEffect)((() => KK.whenShown(cK)), [KK])
          }(),
          function() {
            const KK = (0, YK.h)("inventoryColourOverride");
            (0, AK.useEffect)((() => {
              if (!KK) return;
              const {
                panel: wK,
                slot: iK,
                slotSelected: pK,
                slotUnavailable: aK
              } = kw(KK), AK = document.documentElement.style;
              return AK.setProperty("--InventoryPanelColour", wK), AK.setProperty("--InventorySlotColour", iK), AK.setProperty("--InventorySlotSelectedColour", pK), AK.setProperty("--InventorySlotUnavailableColour", aK), () => {
                AK.removeProperty("--InventoryPanelColour"), AK.removeProperty("--InventorySlotColour"), AK.removeProperty("--InventorySlotSelectedColour"), AK.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [KK])
          }(), ii(), (0, ts.m)(), (0, AK.useLayoutEffect)((() => sK.atShow((() => {
            var KK;
            null === (KK = jK.current) || void 0 === KK || KK.classList.remove("PreMounted")
          }))), [sK]),
          function(KK, wK) {
            const iK = (0, AK.useContext)(MP.d);
            (0, AK.useEffect)((() => {
              const pK = DP;
              if (null === pK || null === iK || wK.shown) return;
              let aK = !1,
                AK = null;
              const XK = () => {
                  var wK, iK, aK;
                  null === (wK = AK) || void 0 === wK || wK(), AK = null, null === (iK = KK.current) || void 0 === iK || iK.classList.remove(fP[pK]), null === (aK = KK.current) || void 0 === aK || aK.removeAttribute("inert")
                },
                VK = iK.whenAllMounted((() => {
                  const wK = KK.current;
                  null === wK || uK.e.get("isAppSkipped") ? JP(null === wK ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (aK = !0, wK.setAttribute("inert", ""), wK.classList.add(fP[pK]), JP(`drawing ${pK}`), AK = (0, OP.i)((() => {
                    AK = null, XK(), JP("drawn")
                  })))
                })),
                rK = wK.atShow((() => {
                  null !== AK ? (XK(), JP("cut short as the UI showed")) : aK || JP("not drawn before the UI showed")
                }));
              return () => {
                VK(), rK(), XK()
              }
            }), [KK, wK, iK])
          }(jK, sK), (0, AK.useEffect)((() => WK ? sK.whenShown((() => {
            (0, aK.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [WK, sK]), (0, UK.jsxs)(UK.Fragment, {
            children: [(0, UK.jsxs)("div", {
              ref: jK,
              className: VK()("InGameUi", {
                PreMounted: !sK.shown,
                Hidden: KK,
                HiddenByCamera: wK,
                HiddenByPostMatch: iK,
                ChatFoldedByPostMatch: pK,
                HiddenByWorldPanel: null !== XK,
                WorldPanelTouchControl: "touchControls" === XK,
                [oP.b]: WK
              }),
              ...vK,
              children: [(0, UK.jsxs)(MP.k, {
                children: [(0, UK.jsx)(bP, {}), (0, UK.jsx)(TA, {}), (0, UK.jsx)(WX, {})]
              }), (0, UK.jsx)(RK.l, {
                children: (0, UK.jsx)(vX, {})
              }), (0, UK.jsxs)(MP.k, {
                children: [(0, UK.jsx)(Zs, {}), (0, UK.jsx)(Es, {}), rK && (0, UK.jsx)(ls, {})]
              }), (0, UK.jsxs)(MP.k, {
                children: [(0, UK.jsx)(Ya, {}), (0, UK.jsx)(ZX, {}), (0, UK.jsx)(AV, {}), (0, UK.jsx)(rV, {}), (0, UK.jsx)(sV, {})]
              }), (0, UK.jsx)(RK.l, {
                children: (0, UK.jsx)(uA, {
                  children: (0, UK.jsx)(PA, {})
                })
              }), (0, UK.jsx)(RK.l, {
                children: (0, UK.jsx)(OA, {})
              }), (0, UK.jsxs)(MP.k, {
                children: [(0, UK.jsx)(Ss.c, {}), (0, UK.jsx)(XP, {})]
              }), null, (0, UK.jsxs)(MP.k, {
                children: [(0, UK.jsx)(rj.c, {}), (0, UK.jsx)(Qj.g, {})]
              }), (0, UK.jsx)(MP.k, {
                children: (0, UK.jsx)(ga.o, {})
              }), (0, UK.jsxs)(MP.k, {
                children: [WK && (0, UK.jsx)(Hj, {
                  showChat: QK
                }), !WK && (0, UK.jsx)(EP, {
                  showChat: QK
                })]
              }), (0, UK.jsxs)(MP.k, {
                children: [(0, UK.jsx)(Uj, {}), (0, UK.jsx)(zs, {}), (0, UK.jsx)(qP, {}), (0, UK.jsx)(ga.k, {})]
              }), (0, UK.jsx)(Ij, {
                position: "topRight"
              }), (0, UK.jsxs)("div", {
                className: VK()("RightElements", {
                  RightElementsTouchscreen: rK
                }),
                "data-camera-keeper-host": "",
                children: [(0, UK.jsxs)("div", {
                  className: UA.C,
                  "data-holds-camera-keeper": "",
                  children: [(0, UK.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, UK.jsx)(MP.k, {
                      children: !WK && (0, UK.jsx)(Os.c, {})
                    }), (0, UK.jsxs)("div", {
                      className: UA.G,
                      "data-holds-camera-keeper": "",
                      children: [(0, UK.jsx)(MP.k, {
                        children: (0, UK.jsx)(EV.b, {})
                      }), Vi.featureFlags.useSocialFeatures && (0, UK.jsx)(RK.l, {
                        children: (0, UK.jsx)(kV.e, {
                          placement: "inGame"
                        })
                      })]
                    }), (0, UK.jsx)(MP.k, {
                      children: (0, UK.jsx)(fK, {})
                    }), Vi.featureFlags.useSocialFeatures && (0, UK.jsx)(RK.l, {
                      children: (0, UK.jsx)(Xr, {})
                    }), Vi.featureFlags.useSocialFeatures && (0, UK.jsx)(RK.l, {
                      children: (0, UK.jsx)(Pr, {})
                    }), tK && (0, UK.jsx)(RK.l, {
                      children: (0, UK.jsx)(dX, {})
                    }), (0, UK.jsx)(MP.k, {
                      children: (0, UK.jsx)(QP.b, {})
                    })]
                  }), Vi.featureFlags.useSocialFeatures && !WK && (0, UK.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, UK.jsx)(MP.k, {
                      children: (0, UK.jsx)(os.e, {})
                    })
                  })]
                }), (0, UK.jsxs)(MP.k, {
                  children: [(0, UK.jsx)(ga.c, {
                    placement: "topRight"
                  }), (0, UK.jsx)(kP, {})]
                })]
              }), FP && (0, UK.jsx)(AK.Suspense, {
                fallback: null,
                children: (0, UK.jsx)(FP, {})
              }), (0, UK.jsx)("div", {
                className: "LeftCentre",
                children: (0, UK.jsx)(MP.k, {
                  children: (0, UK.jsx)(jP, {})
                })
              }), (0, UK.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": rK ? "" : void 0,
                children: [(0, UK.jsxs)(RK.l, {
                  children: [(0, UK.jsx)(PK.h, {}), (0, UK.jsx)(JK, {})]
                }), (0, UK.jsx)(MP.k, {
                  children: (0, UK.jsx)(zP, {})
                }), (0, UK.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": rK ? "" : void 0,
                  children: [(0, UK.jsx)("div", {
                    className: VK()("BottomLeftElements", {
                      Touch: rK
                    }),
                    children: (0, UK.jsxs)(MP.k, {
                      children: [(0, UK.jsx)(Ir, {}), !rK && !WK && (0, UK.jsx)(Pj.b, {}), (0, UK.jsx)(Ij, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, UK.jsx)(MP.k, {
                    children: (0, UK.jsx)(GP, {
                      isTouchScreen: rK
                    })
                  }), (0, UK.jsx)(MP.k, {
                    children: (0, UK.jsx)(tV, {
                      isTouchScreen: rK
                    })
                  })]
                })]
              }), (0, UK.jsx)("div", {
                className: "MiddleLeft"
              }), rK && (0, UK.jsx)(MP.k, {
                children: (0, UK.jsx)(Ep, {})
              }), (0, UK.jsx)("div", {
                className: "CameraFadeHost",
                ref: ti.j
              })]
            }), (0, UK.jsx)(RK.l, {
              children: (0, UK.jsx)(hj.d, {})
            }), (0, UK.jsx)(RK.l, {
              children: (0, UK.jsx)(Xj, {})
            }), (0, UK.jsx)(MP.k, {
              first: !0,
              children: (0, UK.jsx)(ss, {})
            }), (0, UK.jsx)(MP.k, {
              first: !0,
              children: (0, UK.jsx)(Nj.d, {})
            }), (0, UK.jsx)(RK.l, {
              children: (0, UK.jsx)(yP, {})
            })]
          })
      }));

    function yP() {
      return (0, AK.useEffect)((() => {
        const KK = setTimeout((() => {
          (0, sK.j)()
        }), 0);
        return () => {
          clearTimeout(KK), sK.m.pY(!1)
        }
      }), []), null
    }
    const zP = (0, AK.memo)((function() {
        const {
          isTouchScreen: KK
        } = (0, uK.t)(["isTouchScreen"]), wK = (0, YK.h)("canCrouch"), iK = (0, QK.i)("aimingOverlay", "none");
        (0, hK.b)();
        const pK = (0, YK.l)("middleTextUpper"),
          aK = (0, YK.l)("middleTextLower"),
          AK = "sniper" === iK;
        return (0, UK.jsxs)("div", {
          className: "MiddleTextBottom",
          style: AK ? {
            visibility: "hidden"
          } : {},
          children: [(0, UK.jsx)(TP, {
            text: pK,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: SP,
            shown: !AK
          }), (0, UK.jsx)(TP, {
            text: aK,
            className: "MiddleText",
            boxClassName: KK && !1 !== wK ? "BesideCrouchKey" : void 0,
            maxHeightFraction: mP,
            shown: !AK
          })]
        })
      })),
      SP = .3,
      mP = .2;

    function TP(KK) {
      let {
        text: wK,
        className: iK,
        boxClassName: pK,
        maxHeightFraction: aK,
        shown: XK
      } = KK;
      const rK = (0, AK.useRef)(null),
        QK = (0, AK.useRef)(null);
      return function(KK, wK, iK, pK) {
        (0, AK.useLayoutEffect)((() => {
          const pK = KK.current,
            aK = wK.current;
          if (!pK || !aK) return;
          let AK = -1,
            XK = -1;
          const VK = KK => (aK.style.setProperty("zoom", String(KK)), pK.getBoundingClientRect().height),
            rK = () => {
              const KK = document.documentElement.clientHeight * iK;
              let wK = 1;
              if (VK(1) > KK) {
                let iK = .5,
                  pK = 1;
                for (let wK = 0; wK < 6; wK++) {
                  const wK = (iK + pK) / 2;
                  VK(wK) <= KK ? iK = wK : pK = wK
                }
                wK = iK
              }
              XK = VK(wK), AK = pK.getBoundingClientRect().width
            };
          rK();
          let QK = 0;
          const WK = () => {
              cancelAnimationFrame(QK), QK = requestAnimationFrame(rK)
            },
            UK = new ResizeObserver((() => {
              const {
                width: KK,
                height: wK
              } = pK.getBoundingClientRect();
              KK === AK && wK === XK || WK()
            }));
          return UK.observe(pK), window.addEventListener("resize", WK), () => {
            UK.disconnect(), window.removeEventListener("resize", WK), cancelAnimationFrame(QK), aK.style.removeProperty("zoom")
          }
        }), [KK, wK, iK, pK])
      }(rK, QK, aK, wK.content), (0, va.e)(XK && wK.hasText, QK, wK.content), (0, UK.jsx)("div", {
        ref: rK,
        className: VK()("MiddleTextFit", pK),
        children: (0, UK.jsx)(Wj, {
          ref: QK,
          text: wK,
          className: iK
        })
      })
    }
    const GP = (0, AK.memo)((function(KK) {
        let {
          isTouchScreen: wK
        } = KK;
        const iK = (0, QK.i)("aimingOverlay", "none");
        (0, hK.b)();
        const pK = (0, YK.h)("useInventory"),
          aK = wK ? 1 : Tw.c.scale();
        return (0, UK.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === iK ? "hidden" : void 0,
            zoom: 1 === aK ? void 0 : aK
          },
          children: [(0, UK.jsx)(vK, {}), (0, UK.jsx)(ga.c, {}), (0, UK.jsx)(gP, {}), (0, UK.jsx)(Ia, {}), (0, UK.jsx)(RK.l, {
            children: (0, UK.jsx)(fs, {})
          }), (0, UK.jsxs)("div", {
            className: "HotBarRow",
            children: [pK ? (0, UK.jsx)(Fw, {}) : (0, UK.jsx)(xw, {}), (0, UK.jsx)(Ew, {}), (0, UK.jsx)(Ij, {
              position: "hotbar"
            })]
          })]
        })
      })),
      EP = (0, AK.memo)((function(KK) {
        let {
          showChat: wK
        } = KK;
        const {
          clientEscMenuOptions: iK,
          sessionReplayRecording: pK,
          isTouchScreen: aK
        } = (0, uK.t)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, hK.b)();
        const XK = (0, YK.h)("hideCoordinates"),
          rK = (0, AK.useRef)(null);
        return (0, AK.useLayoutEffect)((() => (0, UA.eb)(rK.current, document.documentElement, UA.i)), []), GV(rK), (0, UK.jsxs)(UK.Fragment, {
          children: [(0, UK.jsxs)("div", {
            className: VK()(UA.x, {
              Touchscreen: aK
            }),
            ref: rK,
            children: [(0, UK.jsx)(Rj, {
              logoFace: !0
            }), (0, UK.jsx)(Ns, {
              show: iK.showFPS,
              asText: pK
            }), !XK && iK.showCoordinates && (0, UK.jsx)(Ds, {}), !XK && iK.showChunkCoordinates && (0, UK.jsx)(Ms, {}), (0, UK.jsx)(qj, {})]
          }), (0, UK.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, UK.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: wK && (0, UK.jsx)(Zi, {})
            })
          })]
        })
      })),
      kP = (0, AK.memo)((function() {
        var KK, wK, iK;
        (0, hK.b)();
        const pK = (0, YK.l)("RightInfoText"),
          aK = null !== (KK = null === (wK = (0, YK.h)("survivalOnboarding")) || void 0 === wK ? void 0 : wK.goals) && void 0 !== KK ? KK : null,
          [XK, rK] = (0, AK.useState)(null);
        (0, tw.s)(XK, ".RightElements", ".RightInfoDivContainer");
        const QK = (0, AK.useRef)(null),
          [vK, sK] = (0, AK.useState)(null),
          jK = (0, AK.useCallback)((KK => {
            QK.current = KK, sK(KK)
          }), []);
        (0, tw.w)(vK, LX);
        const tK = (0, uX.f)(QK, "y", String(pK.hasText)),
          {
            isTouchScreen: RK
          } = (0, uK.t)(["isTouchScreen"]),
          {
            content: cK
          } = pK,
          PK = (0, Ea.c)().userContext.getPlayerName(),
          qK = (0, Br.c)(PK, (0, TK.k)("hiddenPlayerNames")),
          [gK] = (0, AK.useState)(bV),
          IK = (0, AK.useMemo)((() => {
            const KK = "string" === typeof cK ? [cK] : cK,
              wK = [PK, qK].filter((KK => null !== KK));
            return RK && Array.isArray(KK) ? xV(KK, wK, gK) : null
          }), [cK, RK, PK, qK, gK]),
          LK = yV(IK),
          HK = null !== (iK = null === IK || void 0 === IK ? void 0 : IK.findIndex((KK => {
            let {
              kind: wK
            } = KK;
            return "heading" === wK
          }))) && void 0 !== iK ? iK : -1;
        return pK.hasText || aK ? (0, UK.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, UK.jsxs)("div", {
            ref: rK,
            className: "RightInfoStack",
            children: [aK && (0, UK.jsx)(OK, {
              goals: aK
            }), (0, UK.jsx)(Wj, {
              ref: jK,
              text: pK,
              className: VK()("RightInfoDiv", {
                Scrollable: RK && (tK.before || tK.after),
                MoreBelow: tK.after
              }),
              children: (0, UK.jsx)("div", {
                className: "RightInfoDivInner",
                "data-ranks": LK ? "" : void 0,
                children: null === IK ? (0, UK.jsx)(WK.b, {
                  text: cK
                }) : IK.map(((KK, wK) => {
                  let {
                    kind: iK,
                    needs: pK,
                    hasRank: aK,
                    isUnranked: AK,
                    pieces: XK
                  } = KK;
                  const rK = LK && aK,
                    QK = rK && !AK ? XK.slice(2, 4) : null;
                  return (0, UK.jsxs)("div", {
                    className: "RightInfoRow",
                    "data-row": iK,
                    "data-needs": pK,
                    "data-rank": rK ? "" : void 0,
                    "data-lead": LK && wK < HK ? "" : void 0,
                    children: [(0, UK.jsx)(WK.b, {
                      text: rK ? XK.slice(0, 1) : XK,
                      className: VK()({
                        PlainText: "string" === typeof cK
                      })
                    }), QK && (0, UK.jsx)(WK.b, {
                      text: QK
                    })]
                  }, wK)
                }))
              })
            })]
          })
        }) : null
      }))
  },
  8487: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      e: () => QK,
      g: () => rK
    });
    var pK = iK(59),
      aK = iK(29),
      AK = iK(7056),
      XK = iK(7061);

    function VK(KK, wK, iK) {
      (0, pK.useLayoutEffect)((() => {
        const pK = document.documentElement.classList;
        return KK && (pK.add("TouchHotbar"), pK.toggle("TouchHotbarKeysAbove", "above" === wK), pK.toggle("TouchHotbarBagOnly", "bagOnly" === wK), pK.toggle("TouchHotbarHasBag", iK)), (0, AK.f)(), aK.m.OU(XK.d), () => {
          pK.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, AK.f)(), (0, XK.o)()
        }
      }), [KK, wK, iK])
    }

    function rK(KK) {
      const wK = KK.documentElement.classList;
      return wK.contains("TouchHotbar") ? wK.contains("TouchHotbarKeysAbove") ? "above" : wK.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function QK(KK, wK, iK) {
      (0, pK.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", wK), aK.m.OU(XK.d), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [wK]), (0, pK.useLayoutEffect)((() => {
        const wK = KK.current.closest(".BottomMiddleElements");
        return wK.classList.toggle("TouchInventoryOpen", iK), () => {
          wK.classList.remove("TouchInventoryOpen")
        }
      }), [KK, iK])
    }
  },
  43155: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => LK
    });
    var pK = iK(59),
      aK = iK(78),
      AK = iK(1340),
      XK = iK.n(AK),
      VK = iK(26),
      rK = iK(6776),
      QK = iK(29),
      WK = iK(1496),
      UK = iK(42679),
      vK = iK(2373),
      sK = iK(13844),
      jK = iK(1397),
      tK = iK(5373),
      RK = iK(13804),
      cK = iK(13827),
      PK = iK(43094),
      uK = iK(3493),
      YK = iK(13840),
      qK = iK(5740),
      gK = (iK(13857), iK(1969)),
      IK = iK(1368);

    function LK() {
      const {
        t: KK
      } = (0, WK.C)(), {
        userContext: wK
      } = (0, jK.c)(), iK = (0, pK.useMemo)((() => (0, RK.p)((0, tK.v)(wK))), [wK, wK.getOwnedCosmeticPacks(), wK.dailyDrop]), AK = (0, pK.useRef)(iK);
      AK.current = iK;
      const [XK, LK] = (0, pK.useState)(null), [hK, NK] = (0, pK.useState)(null);
      return (0, pK.useEffect)((() => {
        if ((0, qK.i)(), "off" === (0, vK.m)("joinWarm")) return void(0, sK.D)();
        const KK = "nearZero" === (0, cK.c)();
        let wK, iK = !1,
          pK = !1,
          aK = () => {},
          XK = null,
          WK = !1,
          jK = "pending",
          tK = null;
        const gK = () => !iK && (0, UK.g)() && !VK.e.get("isAppSkipped"),
          IK = () => {
            const KK = (0, RK.i)(AK.current),
              wK = KK.join(" ");
            if (null === tK || tK.urls !== wK) {
              const iK = {
                urls: wK,
                decoded: "pending"
              };
              tK = iK, (0, YK.m)(KK, YK.e, {
                lowPriority: !0
              }).then((KK => {
                iK.decoded = KK, bK()
              }))
            }
            return "decoded" === tK.decoded
          },
          HK = () => {
            let wK = !1;
            if (KK) {
              const KK = (0, RK.m)(AK.current),
                pK = KK >= 0 && !(0, qK.j)("emote wheel highlight");
              if (!(0, qK.j)("emote wheel closed") || pK && !WK) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (pK) {
                var iK;
                if (IK()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: KK
                };
                wK = "pending" === (null === (iK = tK) || void 0 === iK ? void 0 : iK.decoded)
              }
            }
            const pK = (0, PK.j)("all"),
              aK = void 0 !== pK ? (0, PK.f)(pK) : (0, PK.l)();
            if (void 0 !== aK) {
              if ("decoded" === jK) return {
                kind: "line",
                look: aK.look,
                line: aK
              };
              wK = wK || "pending" === jK
            }
            return wK ? "wait" : null
          },
          hK = (KK, wK) => {
            const AK = performance.now(),
              VK = (0, qK.k)(KK.look),
              rK = aK => {
                XK = null, iK || ("line" === KK.kind ? NK(null) : LK({
                  lU: !1,
                  highlightSlotIdx: null
                })), aK && VK(), (0, sK.A)(KK.look, aK ? "drawn" : "cut short as the join's waits closed", performance.now() - AK), wK(), pK = !1
              };
            XK = () => {
              aK(), rK(!1)
            }, "line" === KK.kind ? NK(KK.line) : (WK = !0, LK({
              lU: !0,
              highlightSlotIdx: KK.highlightSlotIdx
            })), aK = (0, YK.i)((() => {
              if ("emote wheel highlight" !== KK.look) return rK(!0), void bK();
              const wK = setTimeout((() => {
                rK(!0), bK()
              }), cK.b);
              aK = () => {
                clearTimeout(wK)
              }
            }))
          };

        function bK() {
          if (pK || !gK()) return;
          const KK = HK();
          if ("wait" !== KK) {
            if (null === KK) return WK = !1, void LK(null);
            pK = !0, aK = (0, YK.v)(YK.p, (KK => {
              const wK = gK() ? HK() : null;
              if ("wait" === wK || null === wK) return KK(), pK = !1, void bK();
              hK(wK, KK)
            }))
          }
        }
        const CK = () => {
            null !== XK ? XK() : (aK(), pK = !1)
          },
          DK = () => {
            CK(), WK = !1, LK(null)
          };
        (0, uK.o)(), (0, YK.m)(Object.values(uK.e), PK.b, {
          lowPriority: !0
        }).then((KK => {
          jK = KK, bK()
        })), IK();
        const JK = (0, UK.j)((() => {
            clearTimeout(wK), (0, UK.g)() ? bK() : wK = setTimeout((() => {
              (0, UK.g)() || DK()
            }), 0)
          })),
          MK = rK.c.onShownPackChange(qK.i),
          OK = QK.m.subscribe("appManagerUpdated|isAppSkipped", (KK => {
            KK ? DK() : bK()
          }));
        return bK(), () => {
          iK = !0, clearTimeout(wK), JK(), MK(), QK.m.unsubscribe(OK), CK()
        }
      }), []), (0, IK.jsxs)(IK.Fragment, {
        children: [null !== XK && (0, aK.createPortal)((0, IK.jsx)(HK, {
          slots: iK,
          look: XK,
          centreLabel: (0, RK.j)(iK, XK.highlightSlotIdx, KK)
        }), (0, gK.f)()), null !== hK && (0, IK.jsx)(PK.c, {
          ...hK
        })]
      })
    }

    function HK(KK) {
      let {
        slots: wK,
        look: iK,
        centreLabel: aK
      } = KK;
      const AK = (0, pK.useRef)(null);
      return (0, pK.useLayoutEffect)((() => {
        var KK;
        null === (KK = AK.current) || void 0 === KK || KK.toggleAttribute("inert", !0)
      }), []), (0, IK.jsx)("div", {
        ref: AK,
        className: XK()((0, RK.k)({
          closed: !0,
          closedDrawing: iK.lU,
          closedHighlight: null !== iK.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, IK.jsx)(RK.e, {
          slots: wK,
          highlightedSlotIdx: iK.highlightSlotIdx,
          centreLabel: aK
        })
      })
    }
  },
  43143: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => FK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(722),
      VK = iK(10349),
      rK = iK(2796),
      QK = iK(2803),
      WK = iK(1496),
      UK = iK(5157),
      vK = iK(43146),
      sK = iK(2953),
      jK = iK(96),
      tK = iK(29),
      RK = iK(42767),
      cK = iK(407),
      PK = iK(710),
      uK = iK(438),
      YK = iK(1561),
      qK = iK(2951);

    function gK(KK, wK) {
      var iK;
      let {
        name: pK,
        ranks: aK,
        cosmetics: AK
      } = KK;
      const XK = (null !== (iK = null === wK || void 0 === wK ? void 0 : wK.tags) && void 0 !== iK ? iK : []).flatMap((KK => 0 === KK.length ? KK : [...KK, String.fromCharCode(8198)])),
        VK = (null === AK || void 0 === AK ? void 0 : AK.nameColour) === cK.b || null === AK || void 0 === AK ? void 0 : AK.nameColour;
      return [...XK, ...(0, PK.s)(aK, pK, VK)]
    }
    var IK = iK(42775),
      LK = iK(3931),
      HK = iK(3769),
      hK = iK(3765),
      NK = iK(3834),
      bK = iK(3745),
      CK = iK(3842),
      DK = iK(2713),
      JK = iK(1368);
    const MK = (0, pK.memo)((function(KK) {
      let {
        playerId: wK,
        player: iK,
        row: aK,
        columnKeys: XK,
        inTeamTable: VK,
        isOtherPlayer: rK,
        isFriend: QK,
        hiddenNames: WK
      } = KK;
      const UK = (0, pK.useRef)(null),
        {
          name: vK,
          cosmetics: cK
        } = iK,
        PK = (0, LK.l)(rK, vK, WK),
        uK = VK ? null : null === aK || void 0 === aK ? void 0 : aK.colour,
        YK = (0, pK.useMemo)((() => (0, sK.d)(uK, (KK => CSS.supports("color", KK)))), [uK]);
      ! function(KK, wK, iK) {
        (0, pK.useLayoutEffect)((() => {
          const iK = KK.current;
          if (!wK || !iK) return;
          const pK = [...iK.querySelectorAll(".LobbyLeaderboardValueBg")],
            aK = pK.map((KK => KK.parentElement)),
            AK = () => {
              const KK = iK.offsetWidth,
                wK = aK.map((KK => KK.offsetLeft + KK.clientLeft));
              pK.forEach(((iK, pK) => {
                iK.style.backgroundSize = `${KK}px 100%`, iK.style.backgroundPosition = wK[0] - wK[pK] + "px 0"
              }))
            };
          AK();
          const XK = new ResizeObserver(AK);
          for (const KK of aK) XK.observe(KK);
          return () => {
            XK.disconnect();
            for (const KK of pK) KK.style.backgroundSize = "", KK.style.backgroundPosition = ""
          }
        }), [KK, wK, iK])
      }(UK, YK.backgroundImage, XK);
      const qK = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            tK.m.OU("OpenReportMenu", {
              playerEId: wK,
              playerName: vK,
              EX: null,
              serverChatMsgId: null
            })
          }
        },
        MK = (0, NK.b)(UK, (() => {
          var KK;
          return {
            ...(0, LK.h)(wK, vK),
            showLocation: !1,
            status: null,
            extraActions: [qK],
            moderationActions: null === vK ? [] : (0, IK.e)(vK),
            friendRequestSource: "leaderboard",
            anchor: null !== (KK = UK.current.querySelector(".PlayerPfpAndName")) && void 0 !== KK ? KK : UK.current
          }
        }), [wK, vK], PK);
      return (0, JK.jsxs)("tr", {
        ref: UK,
        className: AK()({
          LobbyLeaderboardOwnRow: !rK
        }),
        "data-pad-focusable": PK || void 0,
        "data-pad-key": `player:${wK}`,
        [hK.e]: PK || void 0,
        onClick: PK ? MK.toggle : void 0,
        onContextMenu: PK ? KK => {
          MK.openOnContextMenu(KK, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: PK ? KK => {
          (0, HK.e)(KK, (() => (0, LK.h)(wK, vK).playerSocialPreview))
        } : void 0,
        children: [XK.map((KK => {
          var wK, pK;
          return (0, JK.jsxs)("td", {
            className: AK()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === KK,
              LobbyLeaderboardValueHighlighted: !rK && ("name" === KK || !!uK)
            }),
            children: [(0, JK.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === KK && (0, JK.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [cK && (0, JK.jsx)(bK.b, {
                  cosmetics: cK
                }), (0, JK.jsx)(DK.b, {
                  text: gK(iK, aK),
                  friendBadgeFor: QK ? vK : void 0
                })]
              }), "name" !== KK && (0, JK.jsx)(DK.b, {
                text: null !== (wK = null === aK || void 0 === aK || null === (pK = aK.values) || void 0 === pK ? void 0 : pK[KK]) && void 0 !== wK ? wK : ""
              })]
            }), (0, JK.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: YK
            })]
          }, KK)
        })), rK && !PK && (0, JK.jsx)(RK.e, {
          triggerElementRef: UK,
          options: [{
            icon: qK.icon,
            text: qK.text,
            onPointerDown: qK.onClick
          }, ...null === vK || jK.featureFlags.useSocialFeatures ? [] : (0, CK.b)(null, vK)]
        })]
      })
    }));
    var OK = iK(43153),
      dK = iK(8734),
      fK = iK(1388),
      eK = iK(1135);

    function oK(KK) {
      return function(KK, wK) {
        return Math.round(KK / Math.max(1.35 * wK, 11))
      }(KK, (0, UK._)(document))
    }
    const FK = (0, pK.memo)((function(KK) {
      let {
        fillsPage: wK = !1,
        teamColumns: iK = null
      } = KK;
      const {
        t: aK
      } = (0, WK.C)(), UK = (0, OK.e)(), sK = (0, rK.k)("players"), jK = (0, rK.k)("lobbyLeaderboardRows"), tK = (0, rK.k)("hiddenPlayerNames"), RK = (0, eK.l)(oK), PK = (0, fK.z)() && null !== iK, IK = (0, pK.useRef)(new Map), LK = (0, pK.useRef)(1), [, HK] = (0, pK.useReducer)((KK => KK + 1), 0);
      (0, pK.useEffect)((() => (0, QK.b)(HK)), []);
      const hK = (0, pK.useMemo)((() => iK ? ["name", ...iK] : Object.keys(null !== UK && void 0 !== UK ? UK : {}).filter((KK => !0 !== UK[KK].hidden))), [UK, iK]);
      if (!UK) return null;
      const NK = Object.keys(UK);
      NK.sort(((KK, wK) => UK[KK].sortPriority - UK[wK].sortPriority));
      const bK = [...sK.ids];
      bK.sort(((KK, wK) => {
        var iK, pK;
        const aK = null === (iK = jK[KK]) || void 0 === iK ? void 0 : iK.values,
          AK = null === (pK = jK[wK]) || void 0 === pK ? void 0 : pK.values;
        if (!aK || !AK) return 0;
        for (const XK of NK) {
          const KK = aK[XK],
            wK = AK[XK];
          let iK = 0;
          if ("string" == typeof KK && "string" == typeof wK ? iK = KK.localeCompare(wK) : "number" == typeof KK && "number" == typeof wK ? iK = KK - wK : "number" == typeof KK && "string" == typeof wK ? iK = 1 : "string" == typeof KK && "number" == typeof wK && (iK = -1), iK) return iK * ("ascending" === UK[XK].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const CK = KK => {
        var wK, iK;
        return null === (wK = jK[KK]) || void 0 === wK || null === (iK = wK.values) || void 0 === iK ? void 0 : iK[XK.L.team]
      };
      let FK, ZK = [bK];
      if (wK) {
        const KK = KK => {
            const wK = "object" === typeof KK ? [KK].flat() : [String(KK)];
            return function(KK, wK) {
              let iK = .65 * Math.max(...KK.split("\n").map((KK => KK.length)));
              for (const aK of wK)
                if ("object" === typeof aK && "icon" in aK) iK += 1.8;
                else if ("object" === typeof aK && "entityName" in aK) {
                var pK;
                iK += 1.35 * (null !== (pK = aK.ranks) && void 0 !== pK ? pK : []).filter((KK => cK.k[KK].visible)).length
              } else(0, uK.ec)(aK) && (iK += (0, qK.q)(aK, 16).width / 16 + .7);
              return iK
            }((0, vK.b)(aK, wK, tK), wK)
          },
          wK = hK.reduce(((wK, iK) => {
            var pK, aK;
            const AK = bK.map((wK => {
                var pK, aK, AK;
                return KK("name" === iK ? gK(sK.byId[wK], jK[wK]) : null !== (pK = null === (aK = jK[wK]) || void 0 === aK || null === (AK = aK.values) || void 0 === AK ? void 0 : AK[iK]) && void 0 !== pK ? pK : "")
              })),
              XK = Math.max(null !== (pK = IK.current.get(iK)) && void 0 !== pK ? pK : 0, KK(null !== (aK = UK[iK].displayName) && void 0 !== aK ? aK : ""), ...AK);
            return IK.current.set(iK, XK), wK + function(KK, wK) {
              return ("name" === KK ? Math.min(2 + Math.max(wK, .65 * YK.h), 32) : Math.min(wK, 24)) + 1
            }(iK, XK)
          }), 0);
        iK ? ZK = function(KK, wK, iK) {
          const pK = new Map;
          for (const AK of KK) {
            var aK;
            const KK = wK(AK);
            pK.set(KK, [...null !== (aK = pK.get(KK)) && void 0 !== aK ? aK : [], AK])
          }
          return [...pK.values()].sort(((KK, wK) => Number(wK.includes(iK)) - Number(KK.includes(iK))))
        }(bK, CK, sK.localId) : (ZK = function(KK, wK, iK, pK) {
          const aK = Math.min(pK, Math.round(KK.length / 5)),
            AK = Math.max(aK, Math.round(KK.length / 7)),
            XK = Math.max(1, Math.min(AK, Math.floor(iK / wK)));
          return Array.from({
            length: XK
          }, ((wK, iK) => KK.slice(Math.ceil(iK * KK.length / XK), Math.ceil((iK + 1) * KK.length / XK))))
        }(bK, wK, RK, LK.current), LK.current = ZK.length);
        const pK = ZK.map((KK => KK.length));
        FK = {
          "--rows": Math.max(1, PK ? bK.length : Math.max(...pK)),
          "--headings": PK ? ZK.length : 1,
          "--tablesEms": (PK ? 1 : ZK.length) * wK
        }
      }
      const xK = KK => {
          var wK;
          const iK = KK.includes(sK.localId),
            pK = KK.length,
            AK = 1 === pK ? aK("lobbyManage:playerCountOne") : aK("lobbyManage:playerCount", {
              count: String(pK)
            });
          return (0, JK.jsxs)(JK.Fragment, {
            children: [(0, JK.jsx)("b", {
              children: (0, JK.jsx)(DK.b, {
                text: null !== (wK = CK(KK[0])) && void 0 !== wK ? wK : ""
              })
            }), iK && aK("lobbyManage:yourTeam"), iK && !PK && " \u2022 ", !(iK && PK) && AK]
          })
        },
        yK = KK => hK.map((wK => {
          var pK;
          const aK = null !== iK && "name" === wK;
          return {
            key: wK,
            header: (0, JK.jsxs)("div", {
              className: AK()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === wK
              }),
              children: [aK && xK(KK), !aK && (0, JK.jsx)(DK.b, {
                text: null !== (pK = UK[wK].displayName) && void 0 !== pK ? pK : ""
              })]
            })
          }
        })),
        zK = VK.d.lobbyLeaderboardInfo.name.displayName,
        SK = !iK && 1 === hK.length && UK[hK[0]].displayName === zK;
      return (0, JK.jsx)("div", {
        className: AK()("LobbyLeaderboard", {
          FillsPage: wK,
          NoHeadings: SK,
          ByTeam: iK,
          Stacked: PK
        }),
        children: (0, JK.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: FK,
          children: ZK.map(((KK, wK) => {
            var pK;
            return (0, JK.jsx)(dK.c, {
              columns: yK(KK),
              style: iK ? {
                "--team": null === (pK = jK[KK[0]]) || void 0 === pK ? void 0 : pK.colour
              } : void 0,
              rows: KK,
              getRowKey: KK => KK,
              renderRow: KK => {
                const wK = sK.byId[KK];
                return (0, JK.jsx)(MK, {
                  playerId: KK,
                  player: wK,
                  row: jK[KK],
                  columnKeys: hK,
                  inTeamTable: null !== iK,
                  isOtherPlayer: KK !== sK.localId,
                  isFriend: (0, QK.d)(wK.name, tK),
                  hiddenNames: tK
                })
              }
            }, wK)
          }))
        })
      })
    }))
  },
  43146: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      d: () => XK
    });
    var pK = iK(146),
      aK = iK(1496);

    function AK(KK, wK, iK) {
      return wK.map((wK => {
        if ("string" === typeof wK) return wK;
        const pK = "str" in wK ? wK.str : wK;
        return "string" === typeof pK ? pK : "entityName" in pK ? pK.entityName : "translationKey" in pK ? KK(pK.translationKey, (0, aK.p)(pK.params, iK)) : ""
      })).join("")
    }

    function XK(KK, wK, iK, AK, XK) {
      return XK - AK < 6e4 ? KK(`${iK}JustNow`) : KK(iK, {
        time: (0, pK.T)((0, aK.m)(wK, iK), AK, XK)
      })
    }
  },
  43076: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => gK,
      d: () => qK
    });
    var pK = iK(4806),
      aK = iK(1966),
      AK = iK(59),
      XK = iK(43084),
      VK = iK(4745),
      rK = iK(1610),
      QK = iK(2742),
      WK = iK(2713),
      UK = iK(1974),
      vK = iK(1496),
      sK = iK(43087),
      jK = iK(1340),
      tK = iK.n(jK),
      RK = iK(1777),
      cK = iK(26),
      PK = iK(1884),
      uK = iK(1591),
      YK = iK(1368);
    const qK = "SleepingOverlay";

    function gK() {
      const {
        t: KK
      } = (0, vK.C)(), {
        hideAds: wK
      } = (0, cK.t)(["hideAds"]), [iK, jK] = (0, AK.useState)(!1), [gK, LK] = (0, AK.useState)(null), [HK, hK] = (0, AK.useState)(1), [NK, bK] = (0, AK.useState)(!1), [CK, DK] = (0, AK.useState)(!1), JK = CK || wK, MK = (0, AK.useRef)(0), OK = (0, AK.useRef)(!1), dK = (0, AK.useRef)(!1), fK = (0, AK.useRef)(), eK = (0, AK.useRef)(null);

      function oK() {
        const KK = CK ? "Rested Speed" : null;
        QK.gameBridge.send("wakeUp", JK ? null !== gK && void 0 !== gK ? gK : KK : null), eK.current = null, jK(!1), LK(null), hK(1), bK(!1), DK(!1)
      }

      function FK() {
        return !NK && (oK(), !0)
      }
      return (0, aK.f)("PlayerPhysicsTypeUpdate", (KK => {
        KK !== eK.current && (eK.current = KK, KK === XK.n.SLEEPING ? (dK.current || (MK.current = QK.gameBridge.lookup("cameraZoom", null), dK.current = !0), OK.current = !0, QK.gameBridge.send("setCameraZoom", 3), jK(!0), hK(function() {
          for (const KK of QK.gameBridge.lookup("blocksStandingOn", null)) {
            if (sK.d.leafBeds.includes(KK)) return console.log(`Found leaf bed: ${KK}`), 1;
            if (sK.d.woolBeds.includes(KK)) return console.log(`Found woold bed: ${KK}`), 2;
            if (sK.d.strongBeds.includes(KK)) return console.log(`Found strong bed ${KK}`), 3
          }
          return 1
        }())) : (dK.current = !1, jK(!1), LK(null), hK(1)))
      })), (0, AK.useEffect)((() => () => {
        (0, rK.s)(qK)
      }), []), (0, AK.useEffect)((() => {
        iK ? (0, rK.w)(qK) : ((0, rK.s)(qK), OK.current && (QK.gameBridge.send("setCameraZoom", MK.current), OK.current = !1))
      }), [iK]), (0, uK.m)("overlay", fK, FK, iK), (0, YK.jsx)(pK.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: iK,
        timeout: 300,
        nodeRef: fK,
        unmountOnExit: !0,
        children: (0, YK.jsx)("div", {
          ref: fK,
          "data-click-sound": "off",
          onClick: KK => {
            FK() && KK.stopPropagation()
          },
          children: (0, YK.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [wK && (0, YK.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: KK("classicGame:chooseARestedPerk")
            }), (0, YK.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: VK.i.map((iK => (0, YK.jsxs)(IK, {
                restedEffect: iK,
                bU: gK,
                setChosenRestedEffect: LK,
                canClear: wK,
                children: [(0, YK.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, YK.jsx)(WK.b, {
                    text: [{
                      icon: iK
                    }]
                  }), VK.f[iK].shortName]
                }), (0, YK.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: KK(VK.f[iK].description, {
                    time: VK.f[iK].effectLevelDurations[HK] / 6e4
                  })
                })]
              }, iK)))
            }), (0, YK.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, YK.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, YK.jsxs)(UK.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: KK => {
                  JK ? oK() : (bK(!0), (0, RK.hb)((() => {
                    bK(!1), DK(!0)
                  }), !0)), KK.stopPropagation()
                },
                loading: NK,
                children: [!JK && (0, YK.jsxs)(YK.Fragment, {
                  children: [(0, YK.jsx)(PK.b, {
                    name: "film"
                  }), " ", KK("classicGame:watchAdToGetRestedPerk")]
                }), JK && KK("classicGame:wakeUp")]
              }), (0, YK.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, YK.jsx)("div", {
                  className: tK()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === HK
                  }),
                  children: (0, YK.jsx)(WK.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, YK.jsx)("div", {
                  className: tK()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === HK
                  }),
                  children: (0, YK.jsx)(WK.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, YK.jsx)("div", {
                  className: tK()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === HK
                  }),
                  children: (0, YK.jsx)(WK.b, {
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
    const IK = (0, AK.memo)((function(KK) {
      let {
        children: wK,
        restedEffect: iK,
        bU: pK,
        setChosenRestedEffect: aK,
        canClear: AK
      } = KK;
      return iK === pK ? (0, YK.jsx)(UK.k, {
        onClick: KK => {
          AK && aK(null), KK.stopPropagation()
        },
        children: wK
      }) : (0, YK.jsx)(UK.h, {
        onClick: KK => {
          aK(iK), KK.stopPropagation()
        },
        children: wK
      })
    }))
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
  8734: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1368);

    function VK(KK) {
      let {
        columns: wK,
        rows: iK,
        getRowKey: aK,
        renderRow: VK,
        className: rK,
        style: QK
      } = KK;
      return (0, XK.jsxs)("table", {
        className: AK()("Table", rK),
        style: QK,
        children: [(0, XK.jsx)("thead", {
          children: (0, XK.jsx)("tr", {
            children: wK.map((KK => (0, XK.jsx)("th", {
              children: KK.header
            }, KK.key)))
          })
        }), (0, XK.jsx)("tbody", {
          children: iK.map(((KK, wK) => (0, XK.jsx)(pK.Fragment, {
            children: VK(KK, wK)
          }, aK(KK))))
        })]
      })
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
  42866: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(59),
      aK = iK(13733),
      AK = iK(2796);

    function XK(KK) {
      (0, AK.c)("shotDamageToShow", KK);
      const wK = (0, pK.useRef)(KK);
      (0, pK.useLayoutEffect)((() => {
        wK.current = KK
      })), (0, pK.useEffect)((() => (0, aK.h)((() => {
        wK.current()
      }))), [])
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
  42903: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => UK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(2337),
      VK = iK(1974),
      rK = iK(1988),
      QK = iK(1884),
      WK = iK(1368);

    function UK(KK) {
      let {
        label: wK,
        icon: iK,
        placeholder: aK,
        onSubmit: UK
      } = KK;
      const vK = (0, pK.useRef)(null),
        [sK, jK] = (0, pK.useState)(""),
        [tK, RK] = (0, pK.useState)("Enter"),
        [cK, PK] = (0, pK.useState)(null);
      (0, pK.useEffect)((() => {
        if ("Success" !== tK && "Error" !== tK) return;
        const KK = setTimeout((() => {
          "Success" === tK && vK.current && (vK.current.value = "", jK("")), RK("Enter")
        }), "Success" === tK ? 1e3 : 4e3);
        return () => {
          clearTimeout(KK)
        }
      }), [tK]);
      const uK = () => {
        const KK = sK.trim();
        "" !== KK && "Enter" === tK && (RK("Loading"), UK(KK).then((KK => {
          vK.current && ("error" in KK ? null === KK.error ? RK("Enter") : (PK(KK.error), RK("Error")) : RK("Success"))
        })))
      };
      return (0, WK.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: KK => {
          KK.target === vK.current && "Escape" !== KK.key && KK.stopPropagation()
        },
        children: [(0, WK.jsxs)("div", {
          className: AK()("AddFriendBodyOverlay", `AddFriendBodyOverlay${tK}`),
          children: ["Loading" === tK && (0, WK.jsx)(rK.e, {}), "Success" === tK && (0, WK.jsx)(QK.b, {
            name: "check"
          }), "Error" === tK && cK]
        }), (0, WK.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, WK.jsx)(XK.d, {
            className: "PlayerSearchInput",
            domRef: vK,
            maxLength: 32,
            placeholderText: aK,
            ariaLabel: aK,
            stopPropagation: !1,
            onValueChange: KK => {
              jK(KK)
            },
            onEnter: uK
          }), (0, WK.jsxs)(VK.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== tK || "" === sK.trim(),
            onClick: uK,
            children: [(0, WK.jsx)(QK.b, {
              name: iK
            }), " ", wK]
          })]
        })]
      })
    }
  },
  42891: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1496),
      VK = iK(1884),
      rK = iK(1368);
    const QK = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      WK = ["unlisted", "public", "whitelist", "private"];

    function UK(KK) {
      let {
        visibility: wK,
        onPick: iK
      } = KK;
      const {
        t: aK
      } = (0, XK.C)(), UK = (0, pK.useRef)([]);
      return (0, rK.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": aK("worldSocial:whoCanJoin"),
        children: WK.map(((KK, pK) => {
          const XK = KK === wK;
          return (0, rK.jsxs)("button", {
            ref: KK => {
              UK.current[pK] = KK
            },
            type: "button",
            className: AK()("WorldSocialTile", {
              WorldSocialTileSelected: XK
            }),
            "aria-pressed": XK,
            tabIndex: XK ? 0 : -1,
            onKeyDown: KK => {
              ((KK, wK) => {
                const iK = "ArrowRight" === KK.key || "ArrowDown" === KK.key ? 1 : "ArrowLeft" === KK.key || "ArrowUp" === KK.key ? -1 : 0;
                var pK;
                0 !== iK && (KK.preventDefault(), null === (pK = UK.current[(wK + iK + WK.length) % WK.length]) || void 0 === pK || pK.focus())
              })(KK, pK)
            },
            onClick: () => {
              iK(KK)
            },
            children: [(0, rK.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, rK.jsx)(VK.b, {
                name: QK[KK]
              })
            }), (0, rK.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, rK.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: aK(`worldSocial:${KK}`)
              }), (0, rK.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: aK(`worldSocial:${KK}Description`)
              })]
            })]
          }, KK)
        }))
      })
    }
  },
  42900: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK
    });
    var pK = iK(1496),
      aK = iK(3974),
      AK = iK(7487),
      XK = iK(1368);

    function VK(KK) {
      let {
        wv: wK,
        children: iK,
        ...VK
      } = KK;
      const {
        t: rK
      } = (0, pK.C)();
      return (0, XK.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          wK.onChange(!wK.on)
        },
        children: (0, XK.jsx)(aK.h, {
          ...VK,
          opensProfileCard: !1,
          children: (0, XK.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: KK => {
              KK.stopPropagation()
            },
            children: [iK, (0, XK.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, XK.jsx)(AK.d, {
                checked: wK.on,
                disabled: !1,
                ariaLabel: rK("worldSocial:letJoin", {
                  playerName: VK.playerSocialPreview.name
                }),
                onChange: KK => {
                  wK.onChange(KK.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42888: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => PK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1496),
      VK = iK(2219),
      rK = iK(96),
      QK = iK(26),
      WK = iK(2004),
      UK = iK(6171),
      vK = iK(7393),
      sK = iK(39660),
      jK = iK(1974),
      tK = iK(1884),
      RK = iK(1574),
      cK = iK(1368);

    function PK(KK) {
      let {
        worldCode: wK,
        message: iK,
        discordInvite: aK,
        pending: PK
      } = KK;
      const {
        t: uK
      } = (0, XK.C)(), {
        isTouchScreen: YK
      } = (0, QK.t)(["isTouchScreen"]), [qK] = (0, pK.useState)(YK), gK = rK.featureFlags.canUseInviteLinks || (0, UK.e)(), IK = (0, sK.h)(gK && null === iK), [LK, HK] = (0, UK.n)(), hK = (0, pK.useRef)(null);
      if (null !== iK) return (0, cK.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, cK.jsx)(tK.b, {
          name: "lock"
        }), (0, cK.jsx)("span", {
          children: iK
        })]
      });
      const NK = gK ? IK : wK,
        bK = qK && gK && (0, UK.f)(),
        CK = KK => {
          null !== NK && (0, UK.j)(NK, {
            useShareSheet: KK,
            shareText: uK("socialBar:worldLinkShareText"),
            onOutcome: KK => {
              if ((0, WK.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== KK || gK ? KK : "code"
                }), "copied" === KK) HK();
              else if ("failed" === KK) {
                var wK;
                null === (wK = hK.current) || void 0 === wK || wK.focus(), VK.i.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, cK.jsxs)("div", {
        className: AK()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: bK
        }),
        children: [!gK && (0, cK.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: uK("worldSocial:worldCode")
        }), (0, cK.jsx)(RK.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: hK,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== NK && void 0 !== NK ? NK : "",
          "aria-label": uK(gK ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: KK => {
            KK.currentTarget.select()
          }
        }), (0, cK.jsxs)(jK.f, {
          className: "WorldSocialCopy",
          disabled: PK || null === NK,
          onClick: () => {
            CK(!1)
          },
          children: [(0, cK.jsx)(tK.b, {
            name: LK ? "check" : "copy"
          }), " ", uK(LK ? "general:copied" : "general:copy")]
        }), aK && (0, cK.jsxs)(jK.f, {
          className: "WorldSocialCopy",
          disabled: PK,
          onClick: vK.openDiscordInvite,
          children: [(0, cK.jsx)(tK.b, {
            name: "user-plus"
          }), " ", uK("general:invite")]
        }), bK && (0, cK.jsxs)(jK.f, {
          className: "WorldSocialShare",
          disabled: PK || null === NK,
          onClick: () => {
            CK(!0)
          },
          children: [(0, cK.jsx)(tK.b, {
            name: "up-from-bracket"
          }), " ", uK("worldSocial:share")]
        })]
      })
    }
  },
  42895: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => sK,
      e: () => vK,
      h: () => UK
    });
    var pK = iK(407),
      aK = iK(1496),
      AK = iK(2198),
      XK = iK(3974),
      VK = iK(3406),
      rK = iK(1974),
      QK = iK(42900),
      WK = iK(1368);

    function UK(KK, wK) {
      var iK;
      return {
        isError: !1,
        name: KK,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== wK && void 0 !== wK ? wK : {},
        nameColour: null !== (iK = null === wK || void 0 === wK ? void 0 : wK.nameColour) && void 0 !== iK ? iK : pK.b,
        location: {
          status: "offline"
        }
      }
    }

    function vK(KK) {
      let {
        player: wK,
        isFriend: iK = !1,
        status: pK,
        showLocation: rK = void 0 === pK,
        wv: UK,
        onSendFriendRequest: vK,
        actions: sK,
        zIndex: jK
      } = KK;
      const {
        t: tK
      } = (0, aK.C)();
      let RK = pK;
      null !== UK && void 0 !== UK && UK.on && (RK = (0, WK.jsxs)(WK.Fragment, {
        children: [null !== pK && void 0 !== pK ? pK : (0, WK.jsx)(VK.b, {
          socialPreview: wK
        }), (0, WK.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", tK("worldSocial:canJoin")]
        })]
      }));
      const cK = {
        playerSocialPreview: wK,
        isFriend: iK,
        hideFriendBadge: !0,
        onFriendRemoved: iK ? KK => {
          AK.c.removeFriendFromState(KK)
        } : void 0,
        status: RK,
        showLocation: rK,
        onSendFriendRequest: vK,
        zIndex: jK
      };
      return UK ? (0, WK.jsx)(QK.c, {
        ...cK,
        wv: UK,
        children: sK
      }) : (0, WK.jsx)(XK.h, {
        ...cK,
        opensProfileCard: !1,
        children: sK || void 0
      })
    }

    function sK(KK) {
      let {
        row: wK,
        wv: iK,
        canInvite: pK,
        pending: AK,
        invited: XK,
        onInvite: VK,
        zIndex: QK
      } = KK;
      const {
        t: UK
      } = (0, aK.C)(), sK = "online" === wK.place ? rK.f : rK.h;
      return (0, WK.jsx)(vK, {
        player: wK.friend,
        isFriend: !0,
        status: "here" === wK.place ? UK("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        wv: iK,
        zIndex: QK,
        actions: pK && (0, WK.jsx)(sK, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: AK || XK,
          onClick: VK,
          ariaLabel: `${UK("worldSocial:invite")} ${wK.friend.name}`,
          children: UK(XK ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42877: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => WK,
      f: () => rK,
      j: () => sK
    });
    var pK = iK(59),
      aK = iK(3254),
      AK = iK(2765),
      XK = iK(1403),
      VK = iK(2219);

    function rK(KK) {
      const wK = {
        lobbyName: KK,
        answer: null,
        response: aK.d.getSocialSettings(KK)
      };
      return wK.response.then((KK => {
        wK.answer = KK
      })), wK
    }
    const QK = new Map;

    function WK(KK) {
      QK.set(KK.lobbyName, KK)
    }
    const UK = new Map;

    function vK() {
      var KK, wK;
      return null !== (KK = null === (wK = XK.userContextManager.peekCurrentUserContextOwner()) || void 0 === wK ? void 0 : wK.whamm) && void 0 !== KK ? KK : null
    }

    function sK(KK) {
      const [wK] = (0, pK.useState)((() => function(KK) {
        var wK;
        const iK = null !== (wK = QK.get(KK)) && void 0 !== wK ? wK : null;
        return null !== iK && void 0 !== iK && iK.answer && "error" in iK.answer ? null : iK
      }(KK))), [iK] = (0, pK.useState)((() => function(KK, wK) {
        if (null !== wK && void 0 !== wK && wK.answer && "settings" in wK.answer) return {
          settings: wK.answer.settings,
          cached: !1
        };
        const iK = function(KK) {
          var wK;
          if (!KK) return null;
          const iK = "owner" === KK.you.role || "coOwner" === KK.you.role;
          return {
            visibility: KK.visibility,
            canManage: iK,
            whitelist: iK ? [...null !== (wK = KK.whitelist) && void 0 !== wK ? wK : []] : []
          }
        }(AK.e.get("lobbyManage"));
        if (iK) return {
          settings: iK,
          cached: !1
        };
        const pK = UK.get(KK),
          aK = vK(),
          XK = pK && null !== aK && pK.account === aK && !pK.settings.canManage ? pK.settings : null;
        return {
          settings: XK,
          cached: null !== XK
        }
      }(KK, wK))), [XK, rK] = (0, pK.useState)(iK.settings), [WK, sK] = (0, pK.useState)(null === iK.settings || iK.cached), [jK, tK] = (0, pK.useState)(!0), RK = (0, pK.useRef)(XK);
      RK.current = XK;
      const cK = (0, pK.useRef)(iK.cached),
        PK = (0, pK.useRef)(0),
        uK = (0, pK.useRef)(0),
        YK = (0, pK.useRef)(!1),
        qK = (0, pK.useRef)(!0),
        gK = (0, pK.useCallback)(((wK, iK) => {
          cK.current = !1, null !== iK && iK === vK() && UK.set(KK, {
            account: iK,
            settings: wK
          })
        }), [KK]),
        IK = (0, pK.useCallback)((async wK => {
          const iK = ++PK.current,
            pK = vK(),
            AK = await (null !== wK && void 0 !== wK ? wK : aK.d.getSocialSettings(KK));
          qK.current && iK === PK.current && (tK(!1), sK(!1), "error" in AK ? cK.current && (cK.current = !1, UK.delete(KK), RK.current = null, rK(null)) : (gK(AK.settings, pK), rK(AK.settings)))
        }), [KK, gK]),
        LK = (0, pK.useCallback)((() => {
          tK(!0), IK()
        }), [IK]),
        HK = (0, pK.useCallback)((() => {
          uK.current > 0 ? YK.current = !0 : IK()
        }), [IK]);
      (0, pK.useEffect)((() => (qK.current = !0, QK.delete(KK), tK(!0), IK(null === wK || void 0 === wK ? void 0 : wK.response), () => {
        qK.current = !1
      })), [IK, KK, wK]);
      const hK = KK => {
        PK.current++, cK.current = !1, tK(!1), sK(!1), RK.current = KK, rK(KK)
      };
      return {
        settings: XK,
        unconfirmed: WK,
        loading: jK,
        retry: LK,
        refresh: HK,
        change: async function(wK, iK) {
          let {
            quiet: pK = !1,
            onAnswer: AK
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const XK = RK.current;
          if (null === XK) return !1;
          const rK = vK();
          hK(iK(XK)), uK.current > 0 && (YK.current = !0), uK.current++;
          const QK = await aK.d.setSocialSettings(KK, wK);
          uK.current--;
          const WK = !("error" in QK);
          if (!qK.current) return WK;
          if (null === AK || void 0 === AK || AK(QK), pK);
          else if ("error" in QK) VK.i.showMessage({
            translationKey: QK.error
          });
          else
            for (const KK of QK.notFound) VK.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: KK
              }
            });
          if (uK.current > 0) return WK;
          const UK = YK.current;
          return YK.current = !1, !UK && "settings" in QK ? (gK(QK.settings, rK), hK(QK.settings)) : (UK || hK(XK), IK()), WK
        }
      }
    }
  },
  42880: (KK, wK, iK) => {
    function pK(KK, wK) {
      const iK = wK.toLowerCase();
      for (const pK of KK)
        if (pK.toLowerCase() === iK) return !0;
      return !1
    }

    function aK(KK, wK, iK) {
      const aK = [],
        AK = [],
        XK = [];
      for (const VK of KK) !VK.isError && VK.name && ("inGame" === VK.location.status && VK.location.inLobbyName === wK || pK(iK, VK.name) ? AK.push({
        friend: VK,
        place: "here"
      }) : "offline" === VK.location.status ? XK.push({
        friend: VK,
        place: "offline"
      }) : aK.push({
        friend: VK,
        place: "online"
      }));
      return [...aK, ...AK, ...XK]
    }

    function AK(KK, wK, iK) {
      const aK = [],
        AK = KK.flatMap((KK => "here" === KK.place ? [KK.friend.name] : []));
      for (const XK of [...AK, ...wK]) pK(aK, XK) || pK(iK, XK) || aK.push(XK);
      return aK
    }

    function XK(KK, wK) {
      return null === KK || void 0 === KK || !KK.canManage || pK(KK.whitelist, wK) ? "none" : "whitelist" === KK.visibility ? "required" : "quiet"
    }

    function VK(KK) {
      if (null === KK) return !0;
      const {
        visibility: wK
      } = KK;
      return "public" === wK || "unlisted" === wK || "whitelist" === wK && KK.canManage
    }

    function rK(KK, wK, iK) {
      if (iK) {
        const iK = wK.filter((wK => !pK(KK.whitelist, wK)));
        return {
          ...KK,
          whitelist: [...KK.whitelist, ...iK]
        }
      }
      return {
        ...KK,
        whitelist: KK.whitelist.filter((KK => !pK(wK, KK)))
      }
    }

    function QK(KK, wK) {
      const iK = [];
      for (let pK = 0; pK < KK.length; pK += wK) iK.push(KK.slice(pK, pK + wK));
      return iK
    }
    iK.d(wK, {
      d: () => VK,
      f: () => AK,
      g: () => aK,
      k: () => pK,
      l: () => QK,
      p: () => XK,
      q: () => rK
    })
  },
  42822: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      c: () => rK
    });
    var pK = iK(59),
      aK = iK(29),
      AK = iK(1966);
    const XK = "crouchKeyHint";

    function VK(KK) {
      aK.m.OU(XK, KK)
    }

    function rK() {
      const [KK, wK] = (0, pK.useState)(!1), iK = (0, pK.useRef)(null);
      return (0, AK.f)("crouchKeyHint", (KK => {
        null !== iK.current && clearTimeout(iK.current), wK(KK > 0), iK.current = KK > 0 ? setTimeout((() => {
          wK(!1)
        }), KK) : null
      })), (0, pK.useEffect)((() => () => {
        null !== iK.current && clearTimeout(iK.current)
      }), []), KK
    }
  },
  43137: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => UK,
      g: () => XK,
      k: () => vK,
      n: () => WK,
      p: () => QK,
      r: () => rK
    });
    var pK = iK(59),
      aK = iK(896);
    const AK = {
      frame: KK => {
        const wK = requestAnimationFrame((() => {
          KK()
        }));
        return () => {
          cancelAnimationFrame(wK)
        }
      },
      afterFrame: KK => {
        const wK = setTimeout(KK, 0);
        return () => {
          clearTimeout(wK)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class XK {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aK.f,
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AK,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = KK, this.page = wK, this.onHiddenMount = iK, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (KK(), () => {}) : (wK ? this.waiting.unshift(KK) : this.waiting.push(KK), this.schedule(), () => {
          const wK = this.waiting.indexOf(KK);
          wK >= 0 && (this.waiting.splice(wK, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(KK) {
        this.finishing = !0, this.allMounted.length = 0;
        const wK = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? KK() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(wK))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? wK() : this.page.afterFrame(wK)
      }
      whenAllMounted(KK) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (KK(), () => {}) : (this.allMounted.push(KK), () => {
          const wK = this.allMounted.indexOf(KK);
          wK >= 0 && this.allMounted.splice(wK, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const wK = performance.now();
        for (; this.waiting.length > 0 && KK() && (this.mountNext(), !(performance.now() - wK >= 30)););
      }
      mountWhile(KK) {
        for (; this.waiting.length > 0 && KK();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((KK => {
          this.cancelIdle = null, this.mountForTask((() => KK.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const KK = this.waiting.shift(),
          wK = !this.shown,
          iK = performance.now();
        try {
          KK()
        } finally {
          wK && this.onHiddenMount(performance.now() - iK), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const KK of this.allMounted.splice(0)) KK()
        }
      }
      stop() {
        var KK, wK, iK;
        null === (KK = this.cancelIdle) || void 0 === KK || KK.call(this), this.cancelIdle = null, null === (wK = this.cancelFrame) || void 0 === wK || wK.call(this), this.cancelFrame = null, null === (iK = this.cancelAfterFrame) || void 0 === iK || iK.call(this), this.cancelAfterFrame = null
      }
    }
    let VK = null;

    function rK(KK) {
      return VK = KK, () => {
        VK === KK && (VK = null)
      }
    }

    function QK() {
      var KK;
      null === (KK = VK) || void 0 === KK || KK.hurry()
    }

    function WK(KK) {
      null !== VK ? VK.finish(KK) : KK()
    }
    const UK = (0, pK.createContext)(null);

    function vK(KK) {
      let {
        children: wK,
        first: iK = !1
      } = KK;
      const aK = (0, pK.useContext)(UK),
        [AK, XK] = (0, pK.useState)(null === aK);
      return (0, pK.useEffect)((() => {
        if (!AK && null !== aK) return aK.request((() => {
          XK(!0)
        }), iK)
      }), [iK, AK, aK]), AK ? (0, pK.createElement)(pK.Fragment, null, wK) : null
    }
  },
  43153: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK
    });
    var pK = iK(59),
      aK = iK(4996);

    function AK() {
      const KK = (0, aK.h)("lobbyLeaderboardInfo");
      return (0, pK.useMemo)((() => function(KK) {
        if (null === KK) return null;
        const wK = Object.entries(KK),
          iK = wK.filter((KK => {
            let [, wK] = KK;
            return void 0 !== wK
          }));
        if (iK.length === wK.length) return KK;
        const pK = Object.fromEntries(iK),
          aK = Object.keys(KK).filter((KK => !Object.hasOwn(pK, KK)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${aK.join(", ")}`), pK
      }(KK)), [KK])
    }
  },
  42834: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK
    });
    var pK = iK(110),
      aK = iK(26),
      AK = iK(2796),
      XK = iK(1777),
      VK = iK(2029);

    function rK() {
      const KK = (0, VK.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: wK,
          review: iK
        } = (0, AK.k)("connectedGame");
      return () => {
        iK ? (0, VK.navigateToHomePage)() : (0, XK.kb)((() => {
          (0, aK.p)("inGameReplay"), KK((0, pK.d)(wK))
        }), "video_start")
      }
    }
  },
  42857: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK
    });
    const pK = [{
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

    function aK(KK, wK, iK) {
      const aK = Math.abs(KK - wK),
        AK = Date.now() - iK;
      for (const XK of pK)
        if (KK < XK.maxDist) return aK >= XK.hardUpdateDist || AK > XK.timeBetweenSoftChecks && aK >= XK.softUpdateDist;
      return !1
    }
  },
  43114: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK,
      c: () => vK
    });
    var pK = iK(430),
      aK = iK(36),
      AK = iK(11001);
    const XK = "replayFileKeptForReload",
      VK = "replayFileKeptForReloadAt",
      rK = "replayFileKeptForReloadTab",
      QK = 3e5,
      WK = 5e3;
    async function UK(KK, wK) {
      const iK = Date.now(),
        AK = {
          at: iK,
          bytes: KK,
          source: wK
        },
        QK = await Promise.race([(async () => await aK.c.setItem(VK, iK) && aK.c.setItem(XK, AK))(), (0, pK.Q)(WK).then((() => !1))]);
      QK || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const UK = {
        at: iK,
        fU: QK
      };
      aK.g.setItem(rK, UK)
    }
    async function vK() {
      var KK;
      const wK = aK.g.getItem(rK);
      null !== wK && aK.g.removeItem(rK);
      const iK = Date.now(),
        pK = await aK.c.getItem(VK),
        WK = null !== wK && iK - wK.at <= QK,
        UK = null !== wK && pK === wK.at;
      let vK = null;
      if (null !== pK && (UK || ("number" !== typeof pK || iK - pK > QK)) && (vK = WK && UK && wK.fU ? await aK.c.getItem(XK) : null, await Promise.all([aK.c.removeItem(VK), aK.c.removeItem(XK)])), !WK) return null;
      if ((null === (KK = vK) || void 0 === KK ? void 0 : KK.at) !== wK.at) throw new Error(AK.d.replayNotKept.text);
      return {
        bytes: vK.bytes,
        source: vK.source
      }
    }
  },
  43109: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK,
      f: () => AK,
      i: () => aK
    });
    const pK = [9];

    function aK(KK) {
      return pK.includes(KK)
    }

    function AK(KK) {
      return null !== KK && KK >= 3 && KK < pK[0]
    }
  },
  43097: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      d: () => AK,
      g: () => aK
    });
    const pK = [.25, .5, 1, 2, 4, 8, 16];

    function aK(KK, wK) {
      const iK = pK;
      let aK = iK.indexOf(KK);
      return -1 === aK && (aK = iK.findIndex((wK => wK >= KK)), -1 === aK && (aK = iK.length - 1)), "up" === wK ? iK[Math.min(aK + 1, iK.length - 1)] : iK[Math.max(aK - 1, 0)]
    }

    function AK(KK) {
      return KK <= pK[0]
    }

    function XK(KK) {
      return KK >= pK[pK.length - 1]
    }
  },
  42746: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => QK,
      E: () => sK,
      d: () => WK,
      g: () => jK,
      k: () => AK,
      n: () => RK,
      o: () => VK,
      r: () => vK,
      t: () => rK,
      x: () => cK
    });
    var pK = iK(29),
      aK = iK(1787);
    const AK = "clientGameKillfeedChanged";
    let XK = null;

    function VK() {
      return (0, aK.f)() ? null : XK
    }

    function rK() {
      pK.m.OU(AK)
    }

    function QK(KK) {
      return XK = KK, rK(), () => {
        XK === KK && (XK = null, rK())
      }
    }
    const WK = "clientGameBesideCornerChanged";
    let UK = !1;

    function vK() {
      return !(0, aK.f)() && UK
    }

    function sK() {
      return UK = !0, pK.m.OU(WK), () => {
        UK = !1, pK.m.OU(WK)
      }
    }
    const jK = "clientGameHeldItemLabelChanged";
    let tK = null;

    function RK() {
      return (0, aK.f)() ? null : tK
    }

    function cK(KK) {
      return tK = KK, pK.m.OU(jK), () => {
        tK === KK && (tK = null, pK.m.OU(jK))
      }
    }
  },
  42679: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      e: () => XK,
      g: () => rK,
      j: () => QK
    });
    let pK = 0;
    const aK = new Set;

    function AK() {
      for (const KK of [...aK]) KK()
    }

    function XK(KK) {
      let wK = !0;
      pK++, 1 === pK && AK();
      const iK = () => {
        wK && (wK = !1, null === KK || void 0 === KK || KK.removeEventListener("abort", iK), pK--, 0 === pK && AK())
      };
      return null !== KK && void 0 !== KK && KK.aborted ? iK() : null === KK || void 0 === KK || KK.addEventListener("abort", iK, {
        once: !0
      }), iK
    }

    function VK(KK, wK) {
      const iK = XK(wK);
      return KK.then(iK, iK), KK
    }

    function rK() {
      return pK > 0
    }

    function QK(KK) {
      return aK.add(KK), () => {
        aK.delete(KK)
      }
    }
  },
  39513: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      soundManager: () => cK,
      soundVolumes: () => tK
    });
    var pK = iK(14391),
      aK = iK(8708),
      AK = iK(14377),
      XK = iK(39517),
      VK = iK(39542),
      rK = iK(29),
      QK = iK(26),
      WK = iK(39526),
      UK = iK(14398),
      vK = iK(14400),
      sK = iK(14385),
      jK = iK(39535);
    const tK = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class RK {
      constructor(KK, wK) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new VK.h, this._volumeMultiplier.setMultiplierType("globalVolume", wK), this._howl = (0, XK.countDecodesAs)(new aK.Howl({
          src: [...(0, pK.w)(KK).src],
          pool: 15
        }), "sound")
      }
      play() {
        const KK = this._howl.play(AK.b);
        (0, AK.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), KK);
        const wK = {
          stop: () => {
            var iK;
            return null === (iK = this.liveHowl()) || void 0 === iK || iK.stop(KK), wK
          },
          fade: (iK, pK, aK) => {
            var AK;
            return null === (AK = this.liveHowl()) || void 0 === AK || AK.fade(iK, pK, aK, KK), wK
          },
          rate: iK => {
            var pK;
            return null === (pK = this.liveHowl()) || void 0 === pK || pK.rate(iK, KK), wK
          },
          setRelativeVolume: iK => {
            if (iK > 1) throw new Error("Volume should be <= 1");
            const pK = QK.e.get("soundOnFromAd") ? iK : 0,
              aK = this.liveHowl();
            return aK && (0, AK.d)(aK, Math.min(1, pK * this._volumeMultiplier.getTotalMultipliedVal()), KK), wK
          }
        };
        return wK
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, AK.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(KK) {
        this._volumeMultiplier.setMultiplierType("globalVolume", KK), this._howl.volume(KK)
      }
    }
    const cK = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rK.m.subscribe("appManagerUpdated|soundVolume", (KK => {
          for (const wK of Object.values(this.stereoSounds)) wK.setGlobalVolume(KK)
        }))
      }
      play(KK, wK) {
        const iK = this.loadSound(this.stereoSounds, KK).play();
        return iK.setRelativeVolume(wK), iK
      }
      preload(KK) {
        const wK = (0, pK.o)(KK) ? [KK] : (0, pK.z)(KK);
        if (0 === wK.length) throw new Error(`Invalid sound name ${KK} (no sound has it or starts with it)`);
        for (const iK of wK) this.loadSound(this.stereoSounds, iK)
      }
      preloadAtIdle(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vK.g;
        const iK = KK.filter((KK => !this.idlePreloads.has(KK)));
        for (const aK of iK) this.idlePreloads.add(aK);
        const pK = this.idlePreloadGeneration;
        (0, UK.c)(iK, {
          ...wK,
          VK: () => pK !== this.idlePreloadGeneration,
          fetchFile: KK => {
            this.idlePreloads.delete(KK);
            try {
              return this.preload(KK), Promise.resolve()
            } catch (wK) {
              return Promise.reject(wK)
            }
          }
        })
      }
      loadSound(KK, wK) {
        const iK = KK[wK];
        if (iK) return iK;
        const aK = this.makeSound(KK, wK);
        for (const XK of null !== (AK = (0, pK.s)(wK)) && void 0 !== AK ? AK : []) {
          var AK;
          KK[XK] || this.makeSound(KK, XK)
        }
        return aK
      }
      makeSound(KK, wK) {
        (0, sK.f)(wK);
        const iK = new RK(wK, QK.e.get("soundVolume"));
        return KK[wK] = iK, iK
      }
      freeSoundsAfterGame() {
        (0, jK.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [KK, wK] of Object.entries(this.stereoSounds)) !WK.d.has((0, pK.j)(KK)) && wK.loaded() && (wK.unloadOnceIdle(), delete this.stereoSounds[KK])
      }
    }
  },
  42105: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => gK,
      f: () => NK,
      h: () => bK,
      i: () => CK
    });
    var pK = iK(42108),
      aK = iK(11592),
      AK = iK(11674),
      XK = iK(42113),
      VK = iK(42117),
      rK = iK(42121),
      QK = iK(12030),
      WK = iK(12177),
      UK = iK(42124),
      vK = iK(12432),
      sK = iK(11426),
      jK = iK(12712),
      tK = iK(42127),
      RK = iK(42133),
      cK = iK(12743),
      PK = iK(42139),
      uK = iK(42144),
      YK = iK(146);
    const qK = {
        redTeam: AK.e,
        blueTeam: RK.f,
        greenTeam: uK.f,
        yellowTeam: cK.g,
        cyanTeam: rK.g,
        whiteTeam: sK.faPlus,
        pinkTeam: WK.f,
        grayTeam: UK.d,
        blackTeam: tK.d,
        orangeTeam: PK.c,
        lilacTeam: XK.c,
        purpleTeam: vK.c,
        magentaTeam: VK.d,
        brownTeam: pK.e,
        limeTeam: aK.faBolt,
        lightGrayTeam: QK.c,
        lightBlueTeam: jK.h
      },
      gK = Object.fromEntries(Object.values(qK).map((KK => [IK(KK), KK])));

    function IK(KK) {
      return `team-${KK.iconName}`
    }
    const LK = new Map;
    for (const [DK, JK] of Object.entries(qK)) {
      const KK = IK(JK),
        wK = YK.r[DK];
      wK && LK.set(wK.toLowerCase(), {
        icon: KK,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let HK = !1;
    const hK = new Set;

    function NK(KK) {
      if (KK !== HK) {
        HK = KK;
        for (const KK of hK) KK()
      }
    }

    function bK(KK) {
      var wK;
      return "string" === typeof KK && HK && null !== (wK = LK.get(KK.toLowerCase())) && void 0 !== wK ? wK : null
    }

    function CK(KK) {
      return hK.add(KK), () => {
        hK.delete(KK)
      }
    }
  },
  42931: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      g: () => AK
    });
    var pK = iK(42220);
    let aK = null;

    function AK(KK) {
      aK = KK
    }

    function XK() {
      const KK = aK;
      if (void 0 === (null === KK || void 0 === KK ? void 0 : KK.jT)) return null;
      if ((0, pK.d)(KK)) return !1;
      try {
        return KK.jT()
      } catch (wK) {
        return (0, pK.h)(KK, wK), !1
      }
    }
  },
  42053: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => hK,
      E: () => NK,
      I: () => gK,
      J: () => LK,
      c: () => JK,
      e: () => uK,
      i: () => DK,
      m: () => HK,
      q: () => qK,
      s: () => IK,
      t: () => YK,
      x: () => MK
    });
    var pK = iK(7867);
    const aK = 30,
      AK = 4,
      XK = 10,
      VK = 5,
      rK = 3;
    let QK = 0,
      WK = [],
      UK = !1,
      vK = !1,
      sK = null,
      jK = !1,
      tK = Number.NEGATIVE_INFINITY,
      RK = [],
      cK = [],
      PK = [];

    function uK() {
      0 === QK && (UK = !1, vK = !1, sK = null, jK = !1), QK++;
      let KK = !1;
      return () => {
        KK || (KK = !0, QK--)
      }
    }

    function YK() {
      var KK;
      let wK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aK,
        iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      QK + WK.length === 0 && (UK = !1);
      const pK = {
        fps: wK,
        costAware: null !== (KK = iK.costAware) && void 0 !== KK && KK
      };
      return pK.costAware && !WK.some(bK) && (cK = []), WK.push(pK), () => {
        const KK = WK.indexOf(pK);
        KK >= 0 && WK.splice(KK, 1)
      }
    }

    function qK(KK) {
      KK && !vK && (vK = !0, sK = performance.now())
    }

    function gK() {
      return sK
    }

    function IK(KK) {
      jK = KK
    }

    function LK() {
      return jK
    }

    function HK(KK) {
      UK = KK
    }

    function hK() {
      return QK > 0
    }

    function NK(KK) {
      if ((0, pK.d)(KK), QK + WK.length > 0) {
        const wK = CK() ? cK.length < rK ? 0 : Math.min(...cK) : 0;
        if (UK || KK - tK < function(KK, wK) {
            return Math.max(1e3 / KK, XK * wK)
          }(Math.min(QK > 0 ? aK : 1 / 0, ...WK.map((KK => KK.fps))), wK) - AK) return !1
      }
      return tK = KK, !0
    }

    function bK(KK) {
      return KK.costAware
    }

    function CK() {
      return 0 === QK && WK.length > 0 && WK.every(bK)
    }

    function DK() {
      const KK = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return PK.push(KK), () => (PK = PK.filter((wK => wK !== KK)), KK)
    }

    function JK(KK) {
      return RK.push(KK), () => {
        RK = RK.filter((wK => wK !== KK))
      }
    }

    function MK(KK) {
      CK() && (cK.push(KK), cK.length > VK && cK.shift());
      for (const pK of PK) pK.draws++, pK.costMs += KK, pK.maxMs = Math.max(pK.maxMs, KK);
      if (0 === RK.length) return;
      const wK = RK;
      RK = [];
      for (const pK of wK) try {
        pK()
      } catch (iK) {
        console.warn("[bloxd-previews] an after-draw callback threw", iK)
      }
    }
  },
  43092: (KK, wK, iK) => {
    function pK(KK) {
      return KK.includes("Leaf Bed")
    }

    function aK(KK) {
      return / Bed(?: Head)?(?:\||$)/.test(KK) && !pK(KK)
    }

    function AK(KK) {
      return KK.includes(" Strongbed")
    }

    function XK(KK) {
      return pK(KK) || aK(KK) || AK(KK)
    }
    iK.d(wK, {
      d: () => XK,
      f: () => pK,
      h: () => AK,
      i: () => aK
    })
  },
  43087: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK
    });
    var pK = iK(43092),
      aK = iK(10591);
    let AK = null;

    function XK() {
      if (null !== AK) return AK;
      const KK = [],
        wK = [],
        iK = [],
        XK = [];
      for (const AK of Object.keys(aK.o))(0, pK.f)(AK) ? KK.push(AK) : (0, pK.i)(AK) && wK.push(AK), (0, pK.h)(AK) && iK.push(AK), (AK.includes(" Bed Head") || AK.includes(" Strongbed Head")) && XK.push(AK);
      return AK = {
        leafBeds: KK,
        woolBeds: wK,
        strongBeds: iK,
        beds: [...KK, ...wK, ...iK],
        bedHeads: XK
      }, AK
    }
    const VK = {
      get leafBeds() {
        return XK().leafBeds
      },
      get woolBeds() {
        return XK().woolBeds
      },
      get strongBeds() {
        return XK().strongBeds
      },
      get beds() {
        return XK().beds
      },
      get bedHeads() {
        return XK().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  15052: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  23039: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  24896: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24903: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  24906: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  24915: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  24917: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);