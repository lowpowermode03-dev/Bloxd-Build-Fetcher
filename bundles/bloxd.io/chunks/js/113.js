export const id = 113;
export const ids = [90, 113, 284];
export const modules = {
  43423: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => bD,
      g: () => tD,
      h: () => GD,
      i: () => wD,
      l: () => PD,
      p: () => ND
    });
    var cD = aD(70),
      mD = aD(85),
      kD = aD(3407),
      TD = aD(3476),
      vD = aD(13737),
      nD = aD(2772),
      sD = aD(5769),
      ID = aD(2381),
      uD = aD(25),
      yD = aD(442),
      SD = aD(1415),
      CD = aD(2e3),
      FD = aD(13739),
      jD = (aD(43092), aD(2007)),
      VD = aD(1435);
    const eD = Object.entries(kD.h),
      bD = 3e4;

    function WD(DD) {
      const ED = TD.o.has(DD) && (0, TD.l)() ? " light" : "",
        aD = "profileEffect_candyCanes2026" === DD && (0, TD.g)() ? " from pictures" : "";
      return (0, sD.b)(`${DD}${ED}${aD}`)
    }

    function wD(DD) {
      return {
        index: DD,
        look: WD(eD[DD][0]),
        asTile: !1
      }
    }

    function MD() {
      return null === nD.gameBridge.untilState("players") ? nD.gameBridge.latest("players") : null
    }

    function AD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MD();
      if ("all" === DD || nD.gameBridge.latest("connectedGame").replay) return eD.map((DD => {
        let [ED] = DD;
        return ED
      }));
      if (null === ED) return [];
      const aD = new Set;
      for (const kD of ED.ids) {
        var cD, mD;
        aD.add(null === (cD = ED.byId[kD]) || void 0 === cD || null === (mD = cD.cosmetics) || void 0 === mD ? void 0 : mD.profileEffect)
      }
      return eD.flatMap((DD => {
        let [ED] = DD;
        return aD.has(ED) ? [ED] : []
      }))
    }

    function PD(DD) {
      var ED;
      const aD = MD(),
        cD = AD(DD, aD).filter((DD => !(0, sD.m)(WD(DD)))),
        mD = null === aD ? void 0 : function(DD) {
          var ED, aD, cD;
          return null === DD.localId ? void 0 : null !== (ED = null === (aD = DD.byId[DD.localId]) || void 0 === aD || null === (cD = aD.cosmetics) || void 0 === cD ? void 0 : cD.profileEffect) && void 0 !== ED ? ED : void 0
        }(aD),
        kD = null !== (ED = cD.find((DD => DD === mD))) && void 0 !== ED ? ED : cD[0];
      return void 0 === kD ? void 0 : eD.findIndex((DD => {
        let [ED] = DD;
        return ED === kD
      }))
    }

    function ND() {
      for (const [DD, [ED]] of eD.entries()) {
        const aD = (0, sD.b)(ED),
          cD = (0, sD.m)(aD) || (0, sD.m)((0, sD.g)(ED)),
          mD = wD(DD);
        if (mD.look === aD ? !cD : !(0, sD.m)(mD.look)) return mD;
        if (!cD) return {
          index: DD,
          look: aD,
          asTile: !0
        }
      }
    }

    function GD() {
      const [DD, ED] = (0, cD.useState)(null), aD = (0, cD.useRef)((() => {})), mD = (0, vD.h)("chat effect", (DD => {
        const cD = "all" === (0, ID.l)("chatWarm") ? "all" : "present",
          mD = (0, vD.e)(Object.values(TD.b), bD, {
            lowPriority: !0
          });
        let kD = "drew",
          nD = null,
          CD = !1,
          jD = !1,
          VD = !1,
          WD = !1,
          MD = !1;
        const GD = () => {
            var DD;
            if (WD) return;
            WD = !0;
            const ED = MD ? kD : 0 === AD(cD).length ? "found no effect worn" : "drew in the join's waits";
            (0, FD.G)("chat effect", ED, performance.now() - (null !== (DD = nD) && void 0 !== DD ? DD : performance.now()))
          },
          tD = () => {
            VD = !1, GD()
          },
          KD = () => {
            const DD = PD(cD);
            if (void 0 !== DD) return {
              line: wD(DD),
              why: "worn"
            };
            const ED = function() {
              const DD = (0, SD.y)(uD.d.get("menuStack"));
              return DD === yD.p.CUSTOMISATION || DD === yD.p.COSMETIC_SHOP || DD === yD.p.SEASON_PASS
            }() ? ND() : void 0;
            return void 0 === ED ? void 0 : {
              line: ED,
              why: "menu"
            }
          },
          HD = () => {
            void 0 !== KD() ? (VD = !0, DD.whenIdle((aD => {
              const cD = KD();
              if (void 0 === cD) return aD(), void tD();
              const {
                line: mD,
                why: kD
              } = cD;
              "menu" === kD && GD();
              const TD = eD[mD.index][0],
                vD = performance.now();
              ED(mD);
              const nD = (0, sD.q)(mD.look);
              DD.afterFrames((() => {
                ED(null), nD(), aD(), MD = !0, WD && (0, FD.e)(TD, performance.now() - vD, kD), HD()
              }))
            }))) : tD()
          };
        aD.current = () => {
          !jD || VD || DD.over() || DD.paused() || HD()
        }, DD.whenShown((() => {
          VD = !1, jD = !1, ED(null), nD ??= performance.now(), mD.then((ED => {
            DD.over() || DD.paused() || jD || (CD || (CD = !0, kD = "decoded" === ED ? "drew" : "drew, its pictures timed out", (0, FD.i)(cD, AD("present"))), jD = !0, aD.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, cD.useEffect)((() => nD.gameBridge.subscribe("players", (() => {
        aD.current()
      }))), []), (0, CD.e)("appManagerUpdated|menuStack", (() => {
        aD.current()
      })), mD && null !== DD ? (0, VD.jsx)(tD, {
        ...DD
      }) : null
    }

    function tD(DD) {
      let {
        index: ED,
        asTile: aD
      } = DD;
      const cD = eD[ED];
      if (void 0 === cD) return null;
      const [, kD] = cD;
      return (0, mD.createPortal)((0, VD.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, VD.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, VD.jsx)(kD, {
            className: aD ? void 0 : "ChatMessageBackground",
            simple: !0,
            row: !aD
          }), (0, VD.jsx)("div", {
            className: "TextFromServer",
            children: (0, VD.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), (0, jD.d)())
    }
  },
  43128: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD,
      e: () => eD,
      f: () => SD,
      i: () => WD,
      k: () => yD,
      o: () => bD,
      q: () => VD
    });
    var cD = aD(40062),
      mD = aD(4997),
      kD = aD(5e3),
      TD = aD(13602),
      vD = aD(2e3),
      nD = aD(7410),
      sD = aD(70),
      ID = aD(85),
      uD = aD(1435);

    function yD() {
      var DD;
      return (0, vD.i)(mD.g, (0, mD.D)()), (0, uD.jsx)(uD.Fragment, {
        children: null === (DD = (0, mD.D)()) || void 0 === DD ? void 0 : DD.content
      })
    }

    function SD(DD) {
      var ED;
      let {
        show: aD
      } = DD;
      (0, vD.i)(mD.g, (0, mD.D)());
      const nD = null === (ED = (0, mD.D)()) || void 0 === ED ? void 0 : ED.menu;
      return (0, sD.useEffect)((() => {
        var DD;
        aD || (null === nD || void 0 === nD || null === (DD = nD.onClose) || void 0 === DD || DD.call(nD), (0, kD.q)())
      }), [aD, nD]), (0, sD.useEffect)((() => aD ? (0, TD.f)(kD.w, kD.e) : void 0), [aD]), (0, uD.jsx)(cD.e, {
        showing: aD,
        globallyUniqueKey: "clientGameMenu",
        children: null === nD || void 0 === nD ? void 0 : nD.content
      })
    }
    const CD = new Map;

    function FD(DD) {
      let ED = CD.get(DD);
      return ED || (ED = new nD.d, CD.set(DD, ED)), ED
    }

    function jD(DD) {
      let {
        placement: ED = "bottom"
      } = DD;
      const aD = (0, sD.useRef)(null);
      return (0, sD.useLayoutEffect)((() => FD(ED).claim(aD.current)), [ED]), (0, uD.jsx)("div", {
        ref: aD,
        id: `clientGameHud-${ED}`,
        style: {
          display: "contents"
        }
      })
    }

    function VD(DD) {
      return (0, nD.h)(FD(DD))
    }

    function eD(DD) {
      let {
        children: ED,
        placement: aD = "bottom"
      } = DD;
      const cD = VD(aD);
      return cD ? (0, ID.createPortal)(ED, cD) : null
    }
    const bD = new nD.d;

    function WD() {
      const DD = (0, nD.h)(bD);
      return (0, uD.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === DD ? void 0 : {
          "--top-hud-floor": `${DD}px`
        },
        children: (0, uD.jsx)(jD, {
          placement: "topCentre"
        })
      })
    }
  },
  43031: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => HD,
      d: () => GD,
      g: () => tD,
      k: () => PD,
      l: () => ND
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(5815),
      vD = aD(4967),
      nD = aD(7174),
      sD = aD(28),
      ID = aD(2797),
      uD = aD(44),
      yD = aD(43035),
      SD = aD(2820),
      CD = aD(25),
      FD = aD(2734),
      jD = aD(1934),
      VD = aD(13760),
      eD = aD(2759),
      bD = aD(1522),
      WD = aD(43042),
      wD = aD(40291),
      MD = aD(1435);
    const AD = 7e3;

    function PD() {
      const {
        loadingOverlayVisible: DD,
        menuStack: ED
      } = (0, CD.n)(["loadingOverlayVisible", "menuStack"]), aD = (0, nD.h)(), cD = (0, wD.e)();
      return DD || ED.length > 0 || aD || cD
    }

    function ND(DD, ED, aD) {
      const mD = (0, cD.useRef)(aD);
      mD.current = aD;
      const kD = (0, cD.useRef)({
        card: DD,
        ms: 0
      });
      (0, cD.useEffect)((() => {
        if (ED || null === DD) return;
        kD.current.card !== DD && (kD.current = {
          card: DD,
          ms: 0
        });
        const aD = kD.current,
          cD = performance.now(),
          TD = setTimeout((() => {
            mD.current()
          }), AD - aD.ms);
        return () => {
          clearTimeout(TD), aD.ms += performance.now() - cD
        }
      }), [ED, DD])
    }
    const GD = (0, cD.memo)((function() {
      const {
        isTouchScreen: DD
      } = (0, CD.n)(["isTouchScreen"]), ED = (0, jD.v)();
      (0, TD.e)();
      const aD = (0, vD.l)("showBasicMovementControls"),
        [mD, nD] = (0, cD.useState)("movement"),
        ID = "movement" === mD,
        uD = ED && !1 !== aD;
      (0, cD.useEffect)((() => {
        "padActions" !== mD || uD || nD("done")
      }), [mD, uD]);
      const SD = PD();
      ND("done" === mD ? null : mD, SD, (() => {
        nD("movement" === mD && (0, jD.j)() ? "padActions" : "done")
      }));
      const FD = (0, yD.j)() > 2,
        VD = (!DD || ED) && ID && !1 !== aD,
        eD = "padActions" === mD && uD,
        bD = (0, cD.useRef)(null);
      (0, WD.h)(!FD && !SD && VD, bD), (0, WD.h)(!FD && !SD && eD);
      const wD = !FD && VD;
      return (0, cD.useEffect)((() => {
        wD && !SD && sD.l.Ou("controlsTutorialShown", "movement")
      }), [wD, SD]), FD ? (0, MD.jsx)(QD, {
        showingMovementControls: !1
      }) : (0, MD.jsxs)(MD.Fragment, {
        children: [VD ? (0, MD.jsxs)("div", {
          ref: bD,
          className: kD()("ControlsTutorialDiv", {
            Covered: SD
          }),
          children: [(0, MD.jsx)(tD, {}), (0, MD.jsx)(HD, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, MD.jsx)(HD, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, eD && (0, MD.jsx)(KD, {
          covered: SD
        }), (0, MD.jsx)(QD, {
          showingMovementControls: "done" !== mD
        })]
      })
    }));

    function tD() {
      const DD = (0, jD.v)();
      return (0, MD.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, MD.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), DD && (0, MD.jsx)(FD.e, {
          noaAction: "forward"
        }), !DD && (0, MD.jsxs)(MD.Fragment, {
          children: [(0, MD.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, MD.jsx)(FD.e, {
              noaAction: "forward"
            })
          }), (0, MD.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, MD.jsx)(FD.e, {
              noaAction: "left"
            }), (0, MD.jsx)(FD.e, {
              noaAction: "backward"
            }), (0, MD.jsx)(FD.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function KD(DD) {
      let {
        covered: ED
      } = DD;
      const {
        t: aD
      } = (0, bD.H)(), cD = (0, vD.l)("useInventory");
      return (0, MD.jsxs)("div", {
        className: kD()("ControlsTutorialDiv", {
          Covered: ED
        }),
        children: [(0, MD.jsx)(HD, {
          header: aD("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, MD.jsx)(HD, {
          header: aD("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== cD && (0, MD.jsx)(HD, {
          header: aD("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, MD.jsx)(HD, {
          header: aD("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function HD(DD) {
      let {
        header: ED,
        noaAction: aD
      } = DD;
      return (0, MD.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, MD.jsx)("div", {
          className: "KeyHeader",
          children: ED
        }), (0, MD.jsx)(FD.e, {
          noaAction: aD
        })]
      })
    }

    function QD(DD) {
      let {
        showingMovementControls: ED
      } = DD;
      const {
        isTouchScreen: aD
      } = (0, CD.n)(["isTouchScreen"]), mD = (0, jD.v)(), kD = (0, eD.c)("OpenShop"), TD = (0, wD.e)(), [nD, yD] = (0, cD.useState)(!1);
      ND(nD ? "shop" : null, TD, (() => {
        yD(!1)
      }));
      const FD = `SeenShopControls|${(0,SD.h)("connectedGame",(DD=>DD.gameNameWithVariation))}`,
        bD = () => (!(0, jD.j)() || null !== (0, VD.c)("OpenShop")) && !uD.h.getItem(FD) && ID.e.get("shopInfo") && !ED,
        WD = nD && !TD;
      return (0, cD.useEffect)((() => {
        WD && !uD.h.getItem(FD) && (uD.h.setItem(FD, !0), (0, jD.j)() || sD.l.Ou("showShopTouchTutorial"))
      }), [WD, FD]), (0, cD.useEffect)((() => {
        const DD = sD.l.subscribe("showShopTutorial", (() => {
          bD() && yD(!0)
        }));
        return () => {
          sD.l.unsubscribe(DD)
        }
      }), [ED]), (0, vD.k)("currencyAmounts", (DD => {
        if (bD()) {
          let aD = !1;
          const cD = ID.e.get("shopInfo");
          for (const mD in cD) {
            for (const kD in cD[mD].items) {
              var ED;
              const TD = cD[mD].items[kD];
              if (void 0 !== TD.currency && DD[TD.currency] && TD.cost <= DD[TD.currency].amount && (null === (ED = TD.hidden) || void 0 === ED || !ED)) {
                aD = !0;
                break
              }
            }
            if (aD) break
          }
          aD && yD(!0)
        }
      })), !WD || mD && !kD ? null : (0, MD.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: aD && !mD ? null : (0, MD.jsx)(HD, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  43016: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => le
    });
    aD(43011);
    var cD = aD(2638),
      mD = aD(2040),
      kD = aD(70),
      TD = aD(1399),
      vD = aD.n(TD),
      nD = aD(43025),
      sD = aD(2e3),
      ID = aD(2729),
      uD = aD(1435);

    function yD() {
      const DD = 2e3,
        [ED, aD] = (0, kD.useState)(null),
        [cD, mD] = (0, kD.useState)(null),
        TD = (0, kD.useRef)(null);
      (0, sD.e)("showBottomMessage", (ED => {
        let {
          message: aD,
          timeoutLength: cD = DD,
          type: kD,
          raised: vD
        } = ED;
        mD({
          message: aD,
          type: kD,
          raised: vD
        }), clearTimeout(TD.current), TD.current = setTimeout((() => {
          mD(null)
        }), cD)
      })), (0, sD.e)("hideBottomMessage", (DD => {
        mD((ED => (null === ED || void 0 === ED ? void 0 : ED.message) === DD ? null : ED))
      })), (0, sD.e)("showPermanentBottomMessage", (DD => {
        aD(DD)
      })), (0, kD.useEffect)((() => ((0, nD.c)((() => {
        aD(null)
      })), () => {
        clearTimeout(TD.current)
      })), []);
      const yD = cD || ED;
      return yD ? (0, uD.jsx)("div", {
        className: vD()("BottomScreenMessage", yD.type, {
          Raised: yD.raised
        }),
        children: (0, uD.jsx)(ID.c, {
          text: yD.message
        })
      }) : null
    }
    var SD = aD(28),
      CD = aD(2772),
      FD = aD(2079),
      jD = aD(4969);

    function VD() {
      let DD;
      const ED = () => {
          clearTimeout(DD), DD = setTimeout((() => {
            CD.gameBridge.latest("connectedGame").replay || (SD.l.Ou("kickedForAfk"), CD.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, FD.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        aD = () => {
          clearTimeout(DD)
        };
      return window.addEventListener("focus", aD), window.addEventListener("blur", ED), () => {
        window.removeEventListener("blur", ED), window.removeEventListener("focus", aD), clearTimeout(DD)
      }
    }
    var eD = aD(43031),
      bD = aD(25),
      WD = aD(4967),
      wD = aD(44),
      MD = aD(1522);
    const AD = "SeenSurvivalTouchArm";

    function PD() {
      return (0, uD.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, uD.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const ND = (0, kD.memo)((function() {
      const {
        t: DD
      } = (0, MD.H)(), ED = (0, eD.k)(), [aD, cD] = (0, kD.useState)((() => !wD.h.getItem(AD))), mD = (0, kD.useRef)(0);
      if ((0, kD.useEffect)((() => {
          if (!aD || ED) return;
          wD.h.setItem(AD, !0);
          const DD = performance.now(),
            kD = setTimeout((() => {
              cD(!1)
            }), 9e3 - mD.current);
          return () => {
            clearTimeout(kD), mD.current += performance.now() - DD
          }
        }), [aD, ED]), !aD) return null;
      const TD = [
        ["Stick", DD("controls:touchCardMove")],
        ["Swipe", DD("controls:touchCardLook")],
        ["Hold", DD("controls:touchCardBreak")],
        ["Jump", DD("controls:touchCardJump")]
      ];
      return (0, uD.jsx)("div", {
        className: vD()("TouchControlsCard", {
          Covered: ED
        }),
        children: TD.map((DD => {
          let [ED, aD] = DD;
          return (0, uD.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, uD.jsxs)("div", {
              className: vD()("TouchCardPicture", ED),
              children: [(0, uD.jsx)("div", {
                className: "TouchCardMark"
              }), (0, uD.jsx)(PD, {})]
            }), (0, uD.jsx)("div", {
              children: aD
            })]
          }, ED)
        }))
      })
    }));
    var GD = aD(5815),
      tD = aD(2478),
      KD = aD(4786);

    function HD() {
      var DD;
      const ED = null === (DD = document.querySelector(".JoystickZone")) || void 0 === DD ? void 0 : DD.getBoundingClientRect();
      return ED && ED.width > 0 ? ED : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const QD = (0, kD.memo)((function() {
        const {
          t: DD
        } = (0, MD.H)(), ED = (0, eD.k)();
        (0, GD.e)();
        const [aD, cD] = (0, kD.useState)((() => wD.h.getItem(AD) ? null : "move")), mD = (0, kD.useRef)({
          step: aD,
          covered: ED
        });
        mD.current = {
          step: aD,
          covered: ED
        };
        const TD = null !== aD;
        (0, kD.useEffect)((() => {
          if (TD) return (0, KD.h)()
        }), [TD]), (0, kD.useEffect)((() => {
          if (!TD) return;
          const DD = new Map,
            ED = new Map,
            aD = aD => {
              if (mD.current.covered) return;
              const kD = HD();
              for (const sD of Array.from(aD.changedTouches)) {
                const aD = (TD = kD, vD = sD.clientX, nD = sD.clientY, vD >= TD.left && vD <= TD.right && nD >= TD.top && nD <= TD.bottom);
                ED.set(sD.identifier, {
                  x: sD.clientX,
                  onStick: aD
                }), "break" !== mD.current.step || aD || DD.set(sD.identifier, setTimeout((() => {
                  cD("done")
                }), 700))
              }
              var TD, vD, nD
            },
            kD = DD => {
              for (const aD of Array.from(DD.changedTouches)) {
                const DD = ED.get(aD.identifier);
                void 0 === DD || mD.current.covered || ("move" === mD.current.step && DD.onStick ? cD("look") : "look" === mD.current.step && !DD.onStick && Math.abs(aD.clientX - DD.x) > 30 && cD("break"))
              }
            },
            vD = aD => {
              for (const cD of Array.from(aD.changedTouches)) clearTimeout(DD.get(cD.identifier)), DD.delete(cD.identifier), ED.delete(cD.identifier)
            };
          return document.addEventListener("touchstart", aD, {
            passive: !0
          }), document.addEventListener("touchmove", kD, {
            passive: !0
          }), document.addEventListener("touchend", vD, {
            passive: !0
          }), document.addEventListener("touchcancel", vD, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", aD), document.removeEventListener("touchmove", kD), document.removeEventListener("touchend", vD), document.removeEventListener("touchcancel", vD);
            for (const ED of DD.values()) clearTimeout(ED)
          }
        }), [TD]), (0, kD.useEffect)((() => {
          TD && !ED && wD.h.setItem(AD, !0)
        }), [TD, ED]);
        const [, nD] = (0, kD.useState)(0);
        if ((0, kD.useEffect)((() => {
            if ("move" !== aD) return;
            const DD = setInterval((() => {
              nD((DD => DD + 1))
            }), 500);
            return () => {
              clearInterval(DD)
            }
          }), [aD]), (0, kD.useEffect)((() => {
            if ("done" !== aD) return;
            const DD = setTimeout((() => {
              cD(null)
            }), 2500);
            return () => {
              clearTimeout(DD)
            }
          }), [aD]), null === aD) return null;
        const sD = {
            move: DD("controls:touchCoachMove"),
            look: DD("controls:touchCoachLook"),
            break: DD("controls:touchCoachBreak"),
            done: DD("controls:touchCoachDone")
          } [aD],
          ID = "move" === aD ? function() {
            var DD;
            const ED = null === (DD = document.querySelector(".JoystickBase")) || void 0 === DD ? void 0 : DD.getBoundingClientRect(),
              aD = ED && ED.width > 0 ? ED : HD();
            return {
              left: aD.right + 4 * (0, tD.getRemInPx)(),
              top: aD.top + aD.height / 2
            }
          }() : null;
        return (0, uD.jsxs)("div", {
          className: vD()("TouchControlsCoach", `Step-${aD}`, {
            Covered: ED
          }),
          children: ["done" !== aD && (0, uD.jsxs)("div", {
            className: "TouchCoachTarget",
            style: ID ? {
              left: ID.left,
              top: ID.top
            } : void 0,
            children: ["move" !== aD && (0, uD.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, uD.jsx)(PD, {})]
          }), (0, uD.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== aD && (0, uD.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(aD) + 1, "/3"
              ]
            }), sD]
          })]
        })
      })),
      rD = (0, kD.memo)((function() {
        const DD = (0, WD.l)("survivalOnboarding"),
          {
            isTouchScreen: ED
          } = (0, bD.n)(["isTouchScreen"]);
        return DD ? (0, uD.jsxs)(uD.Fragment, {
          children: [ED && "coach" === DD.touch && (0, uD.jsx)(QD, {}), ED && "card" === DD.touch && (0, uD.jsx)(ND, {})]
        }) : null
      }));
    var qD = aD(2915);

    function BD(DD) {
      let {
        goals: ED
      } = DD;
      const {
        t: aD
      } = (0, MD.H)(), {
        steps: cD,
        current: mD
      } = ED, kD = cD.filter((DD => DD.done)).length, TD = cD[mD];
      return (0, uD.jsxs)("div", {
        className: vD()("StarterGoalsCard", {
          AllDone: void 0 === TD
        }),
        children: [(0, uD.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, uD.jsx)("span", {
            children: aD("classicGame:starterGoalsTitle")
          }), (0, uD.jsxs)("span", {
            children: [kD, "/", cD.length]
          })]
        }), TD && (0, uD.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, uD.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, uD.jsx)(qD.e, {
              itemName: TD.icon,
              amount: 0
            })
          }), (0, uD.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, uD.jsx)("div", {
              children: aD(TD.textKey)
            }), (0, uD.jsx)("div", {
              className: "StarterGoalsHint",
              children: aD(TD.hintKey)
            })]
          })]
        }, TD.textKey)]
      })
    }
    var JD = aD(1911);
    const RD = (0, kD.memo)((function() {
      return (0, GD.e)(), (0, uD.jsx)(XD, {})
    }));
    class XD extends kD.Component {
      constructor(DD) {
        super(DD), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = SD.l.subscribe("TopRightHelper", (DD => {
          this.showQueue.push(DD), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        SD.l.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(DD, ED) {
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
        let DD, ED, aD, cD, mD, kD = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, DD = "slideIn") : "slideOut" === this.state.currState ? DD = "slideOut" : null === this.currMessage && (kD = !1), this.currMessage) {
          const kD = this.currMessage.color || "rgb(102, 102, 102)";
          ED = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === DD ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, aD = {
            backgroundColor: kD
          }, cD = {
            animation: "2s " + ("slideOut" === DD ? "CloseNotification" : "ExpandNotification")
          }, mD = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === DD ? "textDisappear" : "textAppear")
          }
        }
        return kD ? (0, uD.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...ED
          },
          children: [(0, uD.jsx)("div", {
            className: "LeftSide",
            style: aD,
            children: (0, uD.jsx)(JD.e, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, uD.jsx)("div", {
            className: "RightSide",
            style: cD,
            children: (0, uD.jsx)("div", {
              className: "HelperText",
              style: mD,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var oD = aD(4711),
      LD = aD(11044),
      xD = aD(3012),
      iD = aD(13775),
      zD = aD(7174),
      fD = aD(148),
      lD = aD(442),
      hD = aD(2917),
      YD = aD(2820);
    const UD = -2;
    var pD = aD(40076),
      gD = aD(1934);
    const ZD = (DD, ED) => (null === DD || void 0 === DD ? void 0 : DD.idx) === ED ? DD.amount : null,
      OD = (DD, ED) => {
        let aD = DD,
          cD = !1;
        for (const mD of ED) null !== mD && (cD = !0, aD > 0 && (aD -= mD));
        return {
          displayedAmt: aD,
          shown: !cD || aD > 0
        }
      };
    const dD = DD => {
      let {
        idx: ED
      } = DD;
      return (0, gD.v)() ? null : (0, uD.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: ED < 9 ? ED + 1 : 0
      })
    };

    function DE(DD) {
      let {
        idx: ED,
        draggedInfo: aD,
        specialItemInfo: cD,
        craftFlyHoldbackInfo: mD,
        ...kD
      } = DD;
      const TD = ED === UD ? cD : null;
      return (0, uD.jsx)(EE, {
        idx: ED,
        draggedHeld: ZD(aD, ED),
        specialHeld: ZD(cD, ED),
        craftHeld: ZD(mD, ED),
        specialName: null === TD || void 0 === TD ? void 0 : TD.name,
        specialAmount: null === TD || void 0 === TD ? void 0 : TD.amount,
        specialAttributes: null === TD || void 0 === TD ? void 0 : TD.attributes,
        ...kD
      })
    }
    const EE = (0, kD.memo)((function(DD) {
      var ED, aD, cD;
      let {
        idx: mD,
        setHovered: kD,
        pointerDown: TD,
        pointerUp: nD,
        draggedHeld: sD,
        specialHeld: ID,
        craftHeld: yD,
        specialName: SD,
        specialAmount: FD,
        specialAttributes: jD,
        defaultIconB64: VD = null,
        variation: eD,
        isSelected: bD = !1,
        hotbarHighlighted: WD = !1,
        hoverDisabled: wD = !1,
        showNumber: MD = !1,
        showNewDot: AD = !1
      } = DD;
      const PD = (0, YD.h)("inventory", (DD => mD === UD ? null : (0, pD.k)(DD, mD)));
      let ND, GD, tD, KD;
      if (mD === UD) void 0 !== SD && (ND = SD, tD = FD, KD = jD);
      else if (PD) {
        var HD;
        ND = PD.name, GD = PD.icon, tD = null !== (HD = PD.amount) && void 0 !== HD ? HD : 0, KD = PD.attributes
      }
      const QD = null === (ED = KD) || void 0 === ED || null === (aD = ED.customAttributes) || void 0 === aD ? void 0 : aD.enchantmentTier,
        rD = (0, hD.l)(KD),
        {
          displayedAmt: BD,
          shown: JD
        } = OD(tD, [sD, ID, yD]),
        RD = ND && JD,
        XD = void 0 !== eD && function(DD, ED) {
          const {
            enchantable: aD,
            salvageable: cD
          } = CD.gameBridge.latest("stationItems");
          return "Enchanting Table" === DD ? !0 === aD[ED] : "Salvaging Table" === DD && !0 === cD[ED]
        }(eD, ND);
      return (0, uD.jsxs)("div", {
        className: vD()("InvenItem", {
          Highlighted: RD && XD,
          Selected: bD,
          HotbarHighlighted: WD,
          HoverDisabled: wD
        }),
        onPointerEnter: () => {
          null === kD || void 0 === kD || kD(!0)
        },
        onPointerLeave: () => {
          null === kD || void 0 === kD || kD(!1)
        },
        onPointerDown: TD,
        onPointerUp: nD,
        "data-inven-idx": mD,
        children: [RD && (0, uD.jsx)(qD.e, {
          itemName: null !== (cD = GD) && void 0 !== cD ? cD : ND,
          amount: BD,
          enchantmentTier: QD,
          bar: rD
        }), RD && AD && (0, uD.jsx)("div", {
          className: "InvenItemNewDot"
        }), MD && (0, uD.jsx)(dD, {
          idx: mD
        }), VD && !RD && (0, uD.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${VD})`
          }
        })]
      })
    }));
    var aE = aD(13584),
      cE = aD(43049);

    function mE(DD) {
      var ED, aD, cD, mD;
      let {
        slotIdx: TD
      } = DD;
      const nD = (0, YD.h)("hotbar", (DD => {
          var ED;
          return null !== (ED = DD.items[TD]) && void 0 !== ED ? ED : null
        })),
        yD = (0, YD.h)("hotbar", (DD => DD.ammo)),
        SD = (0, WD.h)("maxAuraLevel"),
        CD = (0, zD.h)(),
        FD = (0, oD.b)(),
        jD = (0, kD.useMemo)((() => {
          if (nD) {
            var DD, ED, aD, cD;
            const vD = nD.displayName,
              sD = [],
              ID = Array.isArray(vD) ? vD : [vD],
              uD = {
                fontStyle: null !== (DD = nD.attributes.customAttributes) && void 0 !== DD && DD.author ? "italic" : "normal"
              };
            for (const DD of ID) DD.str ? sD.push(DD) : sD.push({
              str: DD,
              style: uD
            });
            if (null !== (ED = nD.attributes.customAttributes) && void 0 !== ED && ED.enchantments) {
              sD.push(" ");
              const DD = Object.entries(nD.attributes.customAttributes.enchantments).sort(((DD, ED) => ED[1] - DD[1])),
                ED = nD.attributes.customAttributes.enchantmentData;
              for (const [aD, cD] of DD) {
                var mD, kD;
                const DD = null !== (mD = null === ED || void 0 === ED || null === (kD = ED[aD]) || void 0 === kD ? void 0 : kD.icon) && void 0 !== mD ? mD : `${aD} Enchantment`;
                var TD;
                if (cD < 4)
                  for (let ED = 0; ED < cD; ED++) sD.push({
                    icon: DD,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else sD.push({
                  icon: DD,
                  style: {
                    fontSize: "1.5em"
                  }
                }), sD.push(null !== (TD = (0, fD.F)(cD)) && void 0 !== TD ? TD : cD.toString())
              }
            }
            return {
              displayName: sD,
              enchantmentTier: null !== (aD = null === (cD = nD.attributes.customAttributes) || void 0 === cD ? void 0 : cD.enchantmentTier) && void 0 !== aD ? aD : null
            }
          }
          return {
            displayName: null,
            enchantmentTier: null
          }
        }), [null === nD || void 0 === nD ? void 0 : nD.name, TD, null === nD || void 0 === nD ? void 0 : nD.instance, null === nD || void 0 === nD ? void 0 : nD.displayName]),
        {
          displayName: VD,
          enchantmentTier: eD
        } = jD,
        [bD, wD] = (0, kD.useState)(null);
      (0, kD.useEffect)((() => {
        var DD;
        if (void 0 !== (null === nD || void 0 === nD || null === (DD = nD.attributes.customAttributes) || void 0 === DD ? void 0 : DD.shotsLeft)) return;
        const ED = setTimeout((() => {
          wD(jD)
        }), 2e3);
        return () => {
          clearTimeout(ED)
        }
      }), [jD]);
      const MD = null === nD || void 0 === nD || null === (ED = nD.attributes.customAttributes) || void 0 === ED ? void 0 : ED.shotsLeft,
        AD = void 0 === MD ? null : (0, uD.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${MD}|${nD.requiresAmmo?`${yD}x${nD.clipSize}`:nD.clipSize}`
        }),
        PD = (0, aE.h)();
      (0, sD.e)(cE.f, FD);
      const ND = nD && null !== (aD = null === (cD = (0, cE.k)()) || void 0 === cD ? void 0 : cD(nD)) && void 0 !== aD ? aD : null;
      return (0, uD.jsx)(uD.Fragment, {
        children: jD === bD || !nD || PD.showing || CD ? null : (0, uD.jsxs)("div", {
          className: vD()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === SD,
            Enchanted: null !== eD
          }),
          style: {
            "--enchantmentColour": null !== (mD = fD.eb[eD]) && void 0 !== mD ? mD : fD.eb.None,
            "--duration": eD ? (0, fD.db)(eD) + "s" : void 0
          },
          children: [ND, null === ND && eD && (0, uD.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, uD.jsx)(ID.c, {
              text: VD
            }), AD]
          }), null === ND && (0, uD.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, uD.jsx)(ID.c, {
              text: VD
            }), AD]
          })]
        })
      })
    }
    let kE = 0;

    function TE() {
      return kE += 1, kE
    }

    function vE(DD, ED) {
      let aD = 0;
      for (const cD of DD) "ingredient" !== cD.kind && cD.yn === ED && (aD += cD.amount);
      return aD > 0 ? {
        idx: ED,
        amount: aD
      } : null
    }

    function nE(DD) {
      var ED, aD;
      let {
        anim: cD,
        onComplete: mD
      } = DD;
      const TD = null !== (ED = cD.delayMs) && void 0 !== ED ? ED : 0,
        nD = null !== (aD = cD.durationMs) && void 0 !== aD ? aD : 350,
        [sD, ID] = (0, kD.useState)(cD.from),
        [yD, SD] = (0, kD.useState)(0 === TD),
        [CD, FD] = (0, kD.useState)(!1),
        jD = (0, kD.useRef)(!1);
      return (0, kD.useEffect)((() => {
        let DD, ED;
        const aD = () => {
            jD.current = !0, SD(!0), DD = requestAnimationFrame((() => {
              ED = requestAnimationFrame((() => {
                ID({
                  x: cD.to.x,
                  y: cD.to.y
                }), FD(!0)
              }))
            }))
          },
          kD = jD.current ? 0 : TD;
        let vD;
        kD > 0 ? vD = setTimeout(aD, kD) : aD();
        const sD = setTimeout((() => {
          mD(cD.id)
        }), kD + nD + 50);
        return () => {
          clearTimeout(vD), cancelAnimationFrame(DD), cancelAnimationFrame(ED), clearTimeout(sD)
        }
      }), [cD.id, cD.to.x, cD.to.y, mD, TD, nD]), (0, uD.jsx)("div", {
        className: vD()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === cD.kind,
          Waiting: !yD,
          Arrived: CD
        }),
        style: {
          left: sD.x,
          top: sD.y,
          "--fly-duration": `${nD}ms`
        },
        children: (0, uD.jsx)(qD.e, {
          itemName: cD.itemName,
          amount: cD.amount
        })
      })
    }
    var sE = aD(1407),
      IE = aD(1415),
      uE = aD(433),
      yE = aD(8428),
      SE = aD(8422),
      CE = aD(5132),
      FE = aD(7116),
      jE = aD(8402),
      VE = aD(8366),
      eE = aD(8419);
    var bE = aD(8377),
      WE = aD(1450);
    const wE = "--touch-hotbar-moved-keys-reach";

    function ME(DD) {
      var ED, aD, cD;
      const mD = DD.documentElement,
        kD = mD.classList,
        TD = null === (ED = DD.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === ED ? void 0 : ED.closest(".BottomMiddleElements"),
        vD = DD.querySelector(".EntireInventoryWrapper"),
        nD = null === vD || void 0 === vD ? void 0 : vD.querySelector(".Inventory");
      if (!kD.contains("TouchHotbar") || !kD.contains("TouchHotbarKeysAbove") || !jE.j.some((DD => kD.contains(DD))) || null === TD || void 0 === TD || !TD.classList.contains("TouchInventoryOpen") || !vD || !nD || !1 !== (null === (aD = DD.defaultView) || void 0 === aD || null === (cD = aD.matchMedia) || void 0 === cD ? void 0 : cD.call(aD, WE.e).matches)) return void mD.style.removeProperty(wE);
      const sD = mD.style.getPropertyValue(wE);
      mD.style.setProperty(wE, "0px");
      const ID = nD.getBoundingClientRect();
      if (0 === ID.width) return void("" === sD ? mD.style.removeProperty(wE) : mD.style.setProperty(wE, sD));
      const uD = Array.from(TD.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        yD = uD.filter((DD => DD.hasAttribute("data-pressing"))).map((DD => {
          const ED = DD.style.transform;
          return DD.style.transform = "none", {
            key: DD,
            own: ED
          }
        })),
        SD = uD.map(bE.e).filter((DD => null !== DD));
      for (const {
          key: CD,
          own: FD
        }
        of yD) CD.style.transform = FD;
      mD.style.setProperty(wE, `${function(DD,ED,aD){const cD=DD.filter((DD=>DD.left<ED.right+jE.c&&DD.right>ED.left-jE.c));if(0===cD.length)return 0;const mD=Math.min(...cD.map((DD=>DD.top)));return Math.max(0,Math.ceil(aD-mD))}(SD,ID,vD.getBoundingClientRect().bottom)}px`)
    }
    var AE = aD(1598),
      PE = aD(2355),
      NE = aD(40121),
      GE = aD(40094),
      tE = aD(4997);
    const KE = new Set(["inventory", "ironChestPasskeyInput"]);
    var HE = aD(7316),
      QE = aD(3037);
    const rE = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      qE = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let BE = null;

    function JE() {
      var DD, ED;
      return null !== (DD = null === (ED = BE) || void 0 === ED ? void 0 : ED.state) && void 0 !== DD ? DD : null
    }

    function RE(DD) {
      const ED = function(DD) {
          return qE.flatMap((ED => {
            if ("draggedInfo" !== ED && "specialItemInfo" !== ED) return [DD[ED]];
            const aD = DD[ED];
            return [aD, ...rE.map((DD => null === aD || void 0 === aD ? void 0 : aD[DD]))]
          }))
        }(DD),
        aD = null === BE || (cD = BE.key, mD = ED, !cD.every(((DD, ED) => Object.is(DD, mD[ED]))));
      var cD, mD;
      BE = {
        state: DD,
        key: ED
      }, aD && SD.l.Ou("inventoryDraggedItemUpdated", DD)
    }

    function XE() {
      BE = null
    }
    const oE = (0, kD.memo)((function() {
        const [DD, ED] = (0, kD.useState)(0), aD = (0, WD.l)("useFullInventory"), cD = (0, WD.h)("highlightedHotbarSlots"), {
          isTouchScreen: mD,
          deathScreenShown: TD
        } = (0, bD.n)(["isTouchScreen", "deathScreenShown"]), nD = (0, sE.s)(), ID = null !== nD && "inventory" !== nD, yD = (0, QE.c)(), SD = function(DD, ED, aD) {
          return DD && !ED && !aD
        }(TD, yD, (0, HE.q)()), FD = (0, SE.h)(), jD = mD && "above" === FD;
        (0, yE.e)(mD, FD, aD);
        const [VD, eD] = (0, LD.e)("changedHotbarUsingNumkeys", !0), wD = (0, YD.h)("hotbar", (DD => DD.selectedSlot)), MD = null !== wD && void 0 !== wD ? wD : DD, AD = (0, zD.l)(), PD = (0, oD.b)(), ND = (0, kD.useRef)(JE()), GD = (0, sD.i)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, sD.e)("inventoryDraggedItemUpdated", (DD => {
          ND.current = DD, PD()
        })), (0, kD.useEffect)((() => {
          const DD = JE();
          DD !== ND.current && (ND.current = DD, PD())
        }), [PD]), (0, YD.e)("hotbarScrolled", (DD => {
          null === wD && KD(DD)
        })), (0, YD.e)("hotbarSlotRequested", (DD => {
          tD(DD), eD(!1)
        })), (0, YD.e)("numberKeyPressed", (() => {
          eD(!1)
        })), (0, YD.e)("hotbarDropRequested", (DD => {
          if (AD) return;
          const ED = CD.gameBridge.latest("hotbar").items[MD];
          if (ED) {
            var aD;
            const cD = DD && null !== (aD = ED.amount) && void 0 !== aD ? aD : 1;
            CD.gameBridge.send("removeInventoryItem", {
              slot: MD,
              amount: cD,
              drop: !0
            })
          }
        }));
        const tD = DD => {
            CD.gameBridge.send("selectHotbarSlot", DD), ED(DD)
          },
          KD = DD => {
            AD || tD((MD + DD + uE.h) % uE.h)
          };
        let HD, QD = null,
          rD = null,
          qD = DD => DD => {},
          BD = DD => ED => {
            AD || tD(DD)
          },
          JD = DD => DD => {},
          RD = [];
        if (yD) {
          var XD;
          const DD = ND.current;
          if (null === DD || void 0 === DD || !DD.setHovered) return (0, uD.jsx)("div", {
            className: vD()("HotBarContainer", {
              Touch: mD,
              KeysAbove: jD
            }),
            children: (0, uD.jsx)("div", {
              className: "HotBar"
            })
          });
          QD = DD.draggedInfo, rD = DD.specialItemInfo, qD = DD.setHovered, BD = DD.pointerDown, JD = DD.pointerUp, HD = DD.variation, RD = null !== (XD = DD.craftFlyAnims) && void 0 !== XD ? XD : []
        }
        return (0, uD.jsxs)("div", {
          className: vD()("HotBarContainer", {
            Touch: mD,
            PopupOpen: mD && ID,
            KeysAbove: jD
          }),
          children: [(0, uD.jsxs)("div", {
            className: vD()("HotBar", {
              HoverDisabled: GD
            }),
            children: [mD && (0, uD.jsx)(LE, {
              useFullInventory: aD,
              inventoryOpen: yD,
              bagHidden: SD
            }), !mD && (0, uD.jsxs)(uD.Fragment, {
              children: [(0, uD.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, uD.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, uD.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((DD, ED) => (0, uD.jsx)(DE, {
                idx: ED,
                draggedInfo: QD,
                specialItemInfo: rD,
                craftFlyHoldbackInfo: vE(RD, ED),
                setHovered: qD(ED),
                pointerDown: BD(ED),
                pointerUp: JD(ED),
                variation: HD,
                isSelected: ED === MD,
                hotbarHighlighted: !0 === (null === cD || void 0 === cD ? void 0 : cD.includes(ED)),
                hoverDisabled: GD,
                showNumber: VD && !mD
              }, ED)))
            }), !mD && (0, uD.jsxs)(uD.Fragment, {
              children: [(0, uD.jsx)("div", {
                className: "HotBarFiller"
              }), (0, uD.jsxs)("div", {
                className: vD()("HotBarBagStack", {
                  NoBag: !aD
                }),
                children: [(0, uD.jsx)(xE, {
                  holdingItem: null !== QD
                }), (0, uD.jsx)("div", {
                  className: vD()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !aD || SD
                  }),
                  onPointerDown: fE,
                  children: (0, uD.jsx)(lE, {})
                })]
              })]
            })]
          }), (0, uD.jsx)(mE, {
            slotIdx: MD
          })]
        })
      })),
      LE = (0, kD.memo)((function(DD) {
        let {
          useFullInventory: ED,
          inventoryOpen: aD,
          bagHidden: cD
        } = DD;
        const mD = (0, WD.h)("maxAuraLevel"),
          TD = (0, kD.useRef)(null),
          nD = (0, zD.i)(),
          sD = (0, iD.b)() && !nD;
        return (0, yE.g)(TD, sD, aD),
          function(DD, ED, aD) {
            (0, kD.useLayoutEffect)((() => {
              var ED;
              const cD = null === (ED = DD.current) || void 0 === ED ? void 0 : ED.closest(".BottomMiddleElements");
              if (!cD || aD) return;
              const mD = document.querySelector(eE.h),
                kD = document.querySelector(eE.e),
                TD = new ResizeObserver((() => {
                  CD(!1)
                }));
              let vD = "";
              const nD = new MutationObserver((DD => {
                  const ED = (0, eE.p)(DD[0].target);
                  ED !== vD && (vD = ED, CD(!1))
                })),
                sD = new MutationObserver((() => {
                  CD(!1)
                })),
                ID = () => {
                  TD.disconnect(), nD.disconnect(), sD.disconnect();
                  const DD = document.querySelector(eE.g);
                  DD && sD.observe(DD, {
                    childList: !0
                  });
                  const ED = document.querySelector(".JoystickZone"),
                    aD = null === ED || void 0 === ED ? void 0 : ED.querySelector(".Joystick");
                  aD && (vD = (0, eE.p)(aD), nD.observe(aD, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const mD of [ED, document.querySelector(".BottomRightElements"), cD, cD.querySelector(".HotBarGameItemsContainer"), ...(0, jE.C)(cD), ...cD.querySelectorAll(jE.h), ...document.querySelectorAll(eE.k), DD]) mD && TD.observe(mD)
                };
              let uD = null,
                yD = !1;
              const CD = DD => {
                  yD ||= DD, uD ??= requestAnimationFrame((() => {
                    uD = null, yD && (yD = !1, ID()), (0, VE.c)(document)
                  }))
                },
                FD = new MutationObserver((() => {
                  CD(!0)
                }));
              FD.observe(cD, {
                childList: !0
              });
              for (const DD of (0, jE.F)(cD)) FD.observe(DD, {
                childList: !0,
                subtree: !0
              });
              FD.observe(mD, {
                childList: !0,
                subtree: !0
              }), FD.observe(kD, {
                childList: !0
              }), (0, VE.c)(document), ID();
              const jD = () => {
                  CD(!0)
                },
                VD = [(0, SD.m)(CE.f, jD), (0, SD.m)(FE.c, jD)],
                eD = new MutationObserver((() => {
                  CD(!1)
                }));
              return DD.current && eD.observe(DD.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                eD.disconnect(), null !== uD && cancelAnimationFrame(uD), TD.disconnect(), nD.disconnect(), sD.disconnect(), FD.disconnect();
                for (const DD of VD) DD()
              }
            }), [DD, ED, aD])
          }(TD, sD, aD),
          function(DD, ED) {
            (0, kD.useLayoutEffect)((() => {
              if (!ED || !DD.current) return;
              const aD = new ResizeObserver((() => {
                vD()
              }));
              let cD = null;
              const mD = () => {
                const DD = document.querySelector(".EntireInventoryWrapper .Inventory");
                return DD && DD !== cD && (cD = DD, aD.observe(DD)), null !== DD
              };
              let kD = null,
                TD = 0;
              const vD = () => {
                kD ??= requestAnimationFrame((() => {
                  kD = null;
                  const DD = mD();
                  ME(document), !DD && ++TD < 60 && vD()
                }))
              };
              mD(), ME(document), vD(), aD.observe(DD.current), window.addEventListener("resize", vD);
              const nD = [(0, SD.m)(CE.f, vD), (0, SD.m)(FE.c, vD)];
              return () => {
                aD.disconnect(), window.removeEventListener("resize", vD);
                for (const DD of nD) DD();
                null !== kD && cancelAnimationFrame(kD), document.documentElement.style.removeProperty(wE)
              }
            }), [DD, ED])
          }(TD, aD), (0, uD.jsxs)("div", {
            ref: TD,
            className: vD()("TouchInventoryKeys", {
              NoAuraBar: 0 === mD,
              InventoryOpen: aD
            }),
            children: [(0, uD.jsx)(xE, {
              touchKey: !0
            }), (0, uD.jsx)("div", {
              className: vD()("TouchInventoryKey BagKey", {
                Hidden: !ED,
                HiddenByDeathScreen: cD
              }),
              ...AE.g,
              children: (0, uD.jsx)(lE, {
                touchKey: !0
              })
            })]
          })
      })),
      xE = (0, kD.memo)((function(DD) {
        var ED, aD;
        let {
          touchKey: cD = !1,
          holdingItem: mD = !1
        } = DD;
        const kD = (0, iD.b)(),
          TD = (0, zD.i)(),
          nD = (0, NE.f)(),
          sD = cD && null !== (ED = null === nD || void 0 === nD ? void 0 : nD.opens) && void 0 !== ED ? ED : null;
        return (0, uD.jsx)("div", {
          className: cD ? vD()("TouchInventoryKey ShopKey", {
            Hidden: !kD || TD,
            ShopKeyGlow: null !== sD
          }) : vD()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !kD
          }),
          ...cD ? AE.g : {},
          children: (0, uD.jsx)(xD.b, {
            icon: (0, fD.Xb)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            clickSound: mD ? "off" : "on",
            onClick: () => {
              mD || (null !== sD ? SD.l.Ou(GE.m, sD) : kD && sE.f.openPage(lD.p.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (aD = null === nD || void 0 === nD ? void 0 : nD.goldDot) && void 0 !== aD ? aD : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function iE(DD) {
      let {
        player: ED
      } = DD;
      return ED.some((DD => null !== DD && fD.Gc.includes(DD.name)))
    }

    function zE(DD) {
      DD.creative || wD.h.getItem("LogInInventoryRedDotTutorialComplete") || (iE(DD) ? (SD.l.Ou("RedDotOpenInventoryIcon", !0), SD.l.Ou("TouchTutorialOpenInventoryIcon", !0)) : (SD.l.Ou("RedDotOpenInventoryIcon", !1), SD.l.Ou("TouchTutorialOpenInventoryIcon", !1)))
    }

    function fE() {
      (0, PE.q)(), sE.f.toggleDialog("inventory")
    }
    const lE = (0, kD.memo)((function(DD) {
      let {
        touchKey: ED = !1
      } = DD;
      return (0, kD.useEffect)((() => {
        (0, zD.d)() || zE(CD.gameBridge.latest("inventory"))
      }), []), (0, YD.e)("inventory", (DD => {
        (0, zD.d)() || zE(DD)
      })), (0, sD.e)("appManagerUpdated|menuStack", (DD => {
        "inventory" === (0, IE.u)(DD) && !(0, zD.d)() && iE(CD.gameBridge.latest("inventory")) && (wD.h.setItem("LogInInventoryRedDotTutorialComplete", !0), SD.l.Ou("RedDotOpenInventoryIcon", !1), SD.l.Ou("TouchTutorialOpenInventoryIcon", !1))
      })), ED ? (0, uD.jsx)(xD.b, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          sE.f.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, uD.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: fE,
        children: (0, uD.jsx)(xD.b, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: DD => {
            fE(), DD.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var hE = aD(6530),
      YE = aD(1953);
    const UE = (0, YE.e)((DD => DD.PadSneakChip));

    function pE(DD) {
      const [ED, aD, cD] = function(DD) {
        const ED = parseInt(DD.substring(1), 16),
          aD = (ED >> 16) / 255,
          cD = (ED >> 8 & 255) / 255,
          mD = (255 & ED) / 255,
          kD = Math.max(aD, cD, mD),
          TD = Math.min(aD, cD, mD),
          vD = (kD + TD) / 2,
          nD = kD - TD;
        if (0 === nD) return [0, 0, vD];
        const sD = nD / (1 - Math.abs(2 * vD - 1));
        let ID;
        ID = kD === aD ? (cD - mD) / nD % 6 : kD === cD ? (mD - aD) / nD + 2 : (aD - cD) / nD + 4;
        return [(60 * ID + 360) % 360, sD, vD]
      }(DD), mD = 0 === aD ? 0 : Math.min(.6, aD + .03), kD = cD > .5 ? -1 : 1, TD = gE(cD + .09 * kD);
      return {
        panel: DD,
        slot: ZE(ED, mD, TD),
        slotSelected: ZE(ED, mD, gE(TD + .2 * kD)),
        slotUnavailable: ZE(ED, mD, gE(cD + -.1 * kD))
      }
    }

    function gE(DD) {
      return Math.min(1, Math.max(0, DD))
    }

    function ZE(DD, ED, aD) {
      const cD = (1 - Math.abs(2 * aD - 1)) * ED,
        mD = cD * (1 - Math.abs(DD / 60 % 2 - 1)),
        kD = aD - cD / 2;
      let TD;
      return TD = DD < 60 ? [cD, mD, 0] : DD < 120 ? [mD, cD, 0] : DD < 180 ? [0, cD, mD] : DD < 240 ? [0, mD, cD] : DD < 300 ? [mD, 0, cD] : [cD, 0, mD], "#" + TD.map((DD => function(DD) {
        return Math.round(255 * DD).toString(16).padStart(2, "0")
      }(DD + kD))).join("")
    }
    var OE = aD(4976),
      dE = aD(40019),
      Da = aD(40021);

    function Ea() {
      (0, kD.useEffect)((() => function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          aD = null,
          cD = -1 / 0,
          mD = null;
        const kD = () => {
          mD = null;
          const kD = (0, dE.j)((0, Da.e)());
          kD !== aD && (aD = kD, cD = ED(), DD(kD))
        };
        kD();
        const TD = (0, Da.k)((() => {
          null === mD && (mD = setTimeout(kD, Math.max(0, cD + 500 - ED())))
        }));
        return () => {
          TD(), null !== mD && (clearTimeout(mD), mD = null)
        }
      }((DD => {
        CD.gameBridge.send("setServerCookie", {
          key: OE.e,
          value: DD
        })
      }))), [])
    }
    var aa = aD(43055),
      ca = aD.n(aa),
      ma = aD(7689),
      ka = aD(104),
      Ta = aD(759),
      va = aD(2238),
      na = aD(2364),
      sa = aD(2753),
      Ia = aD(3021),
      ua = aD(1618),
      ya = aD(3933),
      Sa = aD(43059),
      Ca = aD(4721),
      Fa = aD(2036);

    function ja(DD, ED) {
      for (let aD = 0; aD < DD.length; aD++)
        if (DD[aD].identifier === ED) return DD[aD];
      return null
    }

    function Va(DD, ED) {
      return null !== ja(DD, ED)
    }
    var ea = aD(7633),
      ba = aD(1608);
    const Wa = ["touchstart", "touchend", "touchcancel"];
    const wa = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = DD => {
          this.touchesDown = DD.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const DD of Wa) window.addEventListener(DD, this.countTouches, {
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
          x: DD,
          y: ED,
          viewportTop: aD,
          viewportLeft: cD
        } = this.saved, mD = window.visualViewport;
        if (window.scrollX === DD && window.scrollY === ED && mD.offsetTop === aD && mD.offsetLeft === cD || window.scrollTo(DD, ED), this.settled) {
          this.saved = null, this.settled = !1;
          for (const DD of Wa) window.removeEventListener(DD, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    ea.c.onRelease((() => {
      wa.keyboardSettled()
    }));
    var Ma = aD(13678),
      Aa = aD(13674),
      Pa = aD(1170);

    function Na() {
      const {
        t: DD
      } = (0, MD.H)(), [ED, aD] = (0, kD.useState)(!1), [cD, mD] = (0, kD.useState)(0), [TD, nD] = (0, kD.useState)(null), sD = (0, kD.useRef)(null), ID = (0, kD.useRef)(null), yD = (0, Ma.n)(), SD = (0, Ma.k)();
      (0, kD.useEffect)((() => {
        if (!ED) return;
        const DD = DD => {
          var ED;
          DD.target instanceof Node && null !== (ED = sD.current) && void 0 !== ED && ED.contains(DD.target) || aD(!1)
        };
        return document.addEventListener("pointerdown", DD, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", DD, {
            capture: !0
          })
        }
      }), [ED]), (0, kD.useEffect)((() => {
        const DD = cD - performance.now();
        if (!ED || DD <= 0) return;
        const aD = setTimeout((() => {
          mD(0)
        }), DD);
        return () => {
          clearTimeout(aD)
        }
      }), [ED, cD]), (0, kD.useLayoutEffect)((() => {
        var DD;
        const aD = ID.current,
          cD = sD.current;
        if (!ED || !aD || !cD) return void nD(null);
        const mD = () => {
          const DD = cD.getBoundingClientRect(),
            ED = window.innerWidth - 8 - DD.left;
          aD.style.maxWidth = `${ED>=256?ED:window.innerWidth-16}px`;
          const mD = Math.max(8, Math.min(DD.left, window.innerWidth - 8 - aD.offsetWidth));
          nD({
            above: DD.bottom + aD.offsetHeight + 8 > window.innerHeight && DD.top > window.innerHeight - DD.bottom,
            shiftPx: mD - DD.left
          })
        };
        mD();
        const kD = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(mD);
        null === kD || void 0 === kD || kD.observe(null !== (DD = cD.closest(".Chat")) && void 0 !== DD ? DD : cD);
        const TD = (0, Pa.l)(mD);
        return () => {
          null === kD || void 0 === kD || kD.disconnect(), TD()
        }
      }), [ED]);
      const CD = cD > performance.now();
      return (0, uD.jsxs)("div", {
        ref: sD,
        className: "QuickChat",
        children: [(0, uD.jsx)("button", {
          type: "button",
          className: vD()("QuickChatIconWrapper SmallTextLight", {
            Open: ED
          }),
          "aria-label": DD("touchKeys:quickChat"),
          "aria-expanded": ED,
          ...(0, Fa.g)((() => {
            aD(!ED), mD(Aa.f.nextClaimMs())
          }), "pointerup"),
          children: (0, uD.jsx)(JD.e, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), ED && (0, uD.jsx)("div", {
          ref: ID,
          className: vD()("QuickChatMenu", {
            Above: null === TD || void 0 === TD ? void 0 : TD.above
          }),
          style: {
            left: (null === TD || void 0 === TD ? void 0 : TD.shiftPx) || void 0
          },
          role: "menu",
          children: yD.map(((DD, ED) => (0, uD.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: vD()("QuickChatPhrase SmallTextLight", {
              Waiting: CD
            }),
            "data-replay-mask-text": void 0 !== SD[Aa.d[ED]] || void 0,
            "aria-disabled": CD,
            ...(0, Fa.g)((() => {
              var ED;
              Aa.f.claim(performance.now()) ? (aD(!1), null === (ED = (0, na.e)()) || void 0 === ED || ED.sendLine(DD)) : mD(Aa.f.nextClaimMs())
            }), "pointerup"),
            children: (0, uD.jsx)("span", {
              className: "QuickChatPhraseText",
              children: DD
            })
          }, Aa.d[ED])))
        })]
      })
    }
    var Ga = aD(43089),
      ta = aD(3476),
      Ka = aD(4955),
      Ha = aD(40280),
      Qa = aD(4715);
    const ra = "data-at-scroll-origin";
    class qa {
      constructor(DD, ED) {
        this.list = DD, this.held = ED, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.width = null, this.columnWidth = 0, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readPosition()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }, this.cW = DD => {
          let ED = !1;
          for (const {
              target: aD,
              contentRect: cD
            }
            of DD) aD === this.list ? (ED ||= 0 === this.width, this.width = cD.width) : (ED ||= cD.width < this.columnWidth && (this.atNewest || this.sliding), this.columnWidth = cD.width);
          ED && !this.held() && (this.stopSlide(), this.list.scrollTo({
            top: 0,
            behavior: "instant"
          }), this.readPosition())
        }, DD.toggleAttribute(ra, !0)
      }
      scroll() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(DD, !1)
      }
      dispose() {
        this.stopSlide()
      }
      stopSlide() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1
      }
      readPosition() {
        const {
          scrollTop: DD
        } = this.list;
        this.atNewest = DD > -1, this.list.toggleAttribute(ra, 0 === DD)
      }
      slide(DD, ED) {
        this.held() || (DD && this.readPosition(), this.sliding ? this.lineDuringSlide ||= !ED : this.atNewest || (this.sliding = !0, this.slidingOn = ED, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(DD) {
        this.stopSlide(), this.slidingOn && !this.lineDuringSlide || this.slide(DD, !0)
      }
    }
    var Ba = aD(40272);
    const Ja = aD(43097),
      Ra = ["enter", "t", "/"];

    function Xa() {
      var DD, ED;
      (0, Ia.c)();
      const aD = null !== (DD = null === (ED = (0, YE.d)()) || void 0 === ED ? void 0 : ED.getBoundButton("keyboardChannel")) && void 0 !== DD ? DD : null;
      return aD ? (0, uD.jsx)(sa.d, {
        className: "ChatInputChannelGlyph",
        glyph: aD
      }) : null
    }

    function oa() {
      const {
        t: DD
      } = (0, MD.H)(), {
        isTouchScreen: ED,
        isChatFoldedByPostMatch: aD,
        isUiHiddenByPostMatch: cD,
        isUiHiddenByCamera: mD
      } = (0, bD.n)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), TD = (0, Ba.c)("experimentalNewHud"), nD = TD && ED && !cD && !aD, yD = (0, QE.c)(), SD = ED && yD, FD = (0, gD.v)(), [VD, eD] = (0, kD.useState)(!1), WD = (0, kD.useRef)(VD), wD = (0, kD.useRef)(VD), AD = DD => {
        wD.current = DD, eD(DD)
      }, PD = (0, kD.useRef)(null), ND = (0, Qa.b)(PD), {
        messages: GD,
        reportedPlayers: KD,
        channel: HD
      } = (0, ya.k)(), QD = (0, kD.useRef)(0), rD = (0, kD.useRef)(""), qD = (0, kD.useRef)(null);
      var BD;
      BD = qD, (0, kD.useEffect)((() => {
        if (!(0, ka.isIOS)()) return;
        const DD = BD.current;
        let ED = null;
        const aD = aD => {
            const cD = aD.changedTouches[0];
            ED = "none" === getComputedStyle(DD).pointerEvents ? {
              id: cD.identifier,
              y: cD.clientY
            } : null
          },
          cD = aD => {
            const cD = ED,
              mD = cD && ja(aD.changedTouches, cD.id);
            mD && (aD.preventDefault(), DD.scrollBy({
              top: cD.y - mD.clientY,
              behavior: "instant"
            }), cD.y = mD.clientY)
          };
        return DD.addEventListener("touchstart", aD, {
          passive: !0
        }), DD.addEventListener("touchmove", cD, {
          passive: !1
        }), () => {
          DD.removeEventListener("touchstart", aD), DD.removeEventListener("touchmove", cD)
        }
      }), [BD]);
      const [RD, XD] = (0, kD.useState)(!1), [oD, LD] = (0, kD.useState)(!1), xD = (0, kD.useRef)(RD), iD = (0, kD.useRef)(null), zD = (0, kD.useRef)(!1), lD = (0, kD.useRef)(null), hD = (0, kD.useRef)(null), YD = (0, kD.useRef)(null), UD = (0, kD.useRef)(null), pD = (0, kD.useRef)(EE);
      pD.current = EE;
      const ZD = (0, jD.l)();

      function OD() {
        AD(!0), UD.current.style.display = "flex", (0, ka.isIOS)() && YD.current.focus()
      }

      function dD() {
        WD.current = !1, AD(!1), YD.current.blur()
      }

      function DE(DD) {
        xD.current = DD, XD(DD)
      }

      function EE() {
        const DD = YD.current.value;
        YD.current.value = "", aE(DD)
      }

      function aE(DD) {
        (0, ya.i)(DD), (0, Ga.g)(), QD.current = 0, DE(!1)
      }

      function cE(DD, ED) {
        0 === QD.current && (rD.current = YD.current.value);
        const aD = (0, ya.h)(QD.current + DD, ED);
        QD.current = aD.stepsBack, YD.current.value = 0 === aD.stepsBack ? rD.current : aD.text, setTimeout((() => {
          YD.current && YD.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function mE() {
        var DD;
        let ED = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (DD = lD.current) || void 0 === DD || DD.scroll(ED)
      }
      return (0, ma.c)(!0, VD, "ChatComponent", !0), (0, Ha.d)("ChatOpen", VD), (0, kD.useEffect)((() => ((0, Ga.r)(VD), () => {
          (0, Ga.r)(!1)
        })), [VD]), (0, ta.q)(), (0, sD.e)("appManagerUpdated|menuStack", (() => {
          (0, va.x)() && AD(!1)
        })), (0, kD.useEffect)((() => {
          YD.current.addEventListener("blur", (DD => {
            if (null === YD.current) return;
            Array.from(document.querySelectorAll(":hover")).some((DD => DD.classList.contains("ChatInputChannel") || DD.classList.contains("ChatMsgSelectWrapper"))) || ((0, ka.isMobile)() && WD.current && "" !== YD.current.value && pD.current(), AD(!1))
          }));
          const DD = DD => {
            PD.current.contains(DD.target) || (0, na.l)(DD.target) || AD(!1)
          };
          document.addEventListener("touchstart", DD, {
            capture: !0
          });
          const ED = DD => {
            (0, Ca.m)(DD.target) && (WD.current = !1, AD(!1))
          };
          document.addEventListener("mousedown", ED, {
            capture: !0
          });
          const aD = () => {
              clearTimeout(iD.current), DE(!0)
            },
            cD = () => {
              clearTimeout(iD.current), iD.current = setTimeout((() => {
                DE(!1), mE()
              }), 4e3)
            },
            mD = DD => {
              DD.preventDefault()
            },
            kD = () => {
              (0, ka.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", mD, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", mD, {
                capture: !0
              })), document.pointerLockElement ? (wD.current && AD(!1), LD(!0), zD.current = !1, xD.current && DE(!1), mE()) : LD(!1)
            },
            TD = new qa(qD.current, (() => xD.current));
          lD.current = TD, qD.current.addEventListener("scroll", TD.onScroll, {
            passive: !0
          }), qD.current.addEventListener("scrollend", TD.onScrollEnd, {
            passive: !0
          }), qD.current.addEventListener("pointermove", (DD => {
            "touch" === DD.pointerType || zD.current || document.pointerLockElement || (zD.current = !0, clearTimeout(iD.current))
          })), qD.current.addEventListener("pointerleave", (DD => {
            "touch" !== DD.pointerType && (zD.current = !1, xD.current && cD())
          })), qD.current.addEventListener("pointerdown", (DD => {
            "touch" === DD.pointerType || document.pointerLockElement || (zD.current = !0, aD())
          })), qD.current.addEventListener("wheel", (DD => {
            document.pointerLockElement || DD.deltaY >= 0 && Math.abs(qD.current.scrollTop) < 1 || (aD(), zD.current || (iD.current = setTimeout((() => {
              DE(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), qD.current.addEventListener("touchstart", aD), qD.current.addEventListener("touchend", cD), qD.current.addEventListener("touchcancel", cD), document.addEventListener("pointerlockchange", kD);
          const vD = DD => {
            if (ZD.shown && (WD.current || ! function(DD) {
                if ((0, tD.isTypingInInput)()) return !0;
                const ED = document.activeElement;
                return (ED instanceof HTMLButtonElement || "button" === (null === ED || void 0 === ED ? void 0 : ED.getAttribute("role"))) && ["Enter", " "].includes(DD.key)
              }(DD)) && !(0, Ka.m)(sE.f.stack()) && !CD.gameBridge.latest("connectedGame").replay)
              if (WD.current || !(0, va.x)()) {
                if (WD.current) {
                  if ((0, ua.c)(DD)) return void DD.stopPropagation();
                  if ("ArrowUp" === DD.code || "ArrowDown" === DD.code) return cE("ArrowUp" === DD.code ? 1 : -1, !1), void DD.stopPropagation();
                  if ("Tab" === DD.code) return ya.d.selectNextChannel(), DD.stopPropagation(), void DD.preventDefault();
                  if (DD.ctrlKey && La.includes(Ja[DD.keyCode])) return DD.preventDefault(), void DD.stopPropagation()
                }
                if ([...Ra, "esc"].includes(ca()(DD)))
                  if ("esc" !== ca()(DD)) {
                    if (!WD.current || "/" !== ca()(DD)) {
                      if ("t" === ca()(DD)) {
                        if (WD.current) return void DD.stopPropagation();
                        DD.preventDefault()
                      }
                      WD.current && "" !== YD.current.value && pD.current(), DD.repeat || (WD.current || "/" === ca()(DD) && (YD.current.value = "/", DD.preventDefault()), AD(!WD.current))
                    }
                  } else WD.current && (AD(!1), DD.stopPropagation());
                else WD.current && DD.stopPropagation()
              } else Ra.includes(ca()(DD)) && !(0, va.J)() && (DD.preventDefault(), DD.stopPropagation(), (0, va.g)(DD))
          };
          document.addEventListener("keydown", vD, {
            capture: !0
          });
          const nD = qD.current;
          let sD = !1;
          const ID = new ResizeObserver((() => {
              sD && (sD = !1, mE(!0))
            })),
            uD = () => {
              sD = !0, ID.unobserve(nD), ID.observe(nD)
            };
          hD.current = uD;
          const yD = new ResizeObserver(TD.cW);
          yD.observe(nD), yD.observe(PD.current.parentElement);
          const SD = new MutationObserver(uD);
          return SD.observe(nD, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", vD, {
              capture: !0
            }), document.removeEventListener("touchstart", DD, {
              capture: !0
            }), document.removeEventListener("mousedown", ED, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", kD), document.removeEventListener("wheel", mD, {
              capture: !0
            }), hD.current = null, TD.dispose(), lD.current = null, SD.disconnect(), ID.disconnect(), yD.disconnect(), clearTimeout(iD.current)
          }
        }), []), (0, na.s)(YD, {
          open: () => {
            AD(!0)
          },
          close: () => {
            dD()
          },
          submit: () => {
            "" !== YD.current.value && EE(), dD()
          },
          stepHistory: () => {
            cE(1, !0)
          },
          sendLine: DD => {
            aE(DD), dD()
          },
          selectNextChannel: () => {
            ya.d.selectNextChannel()
          }
        }), (0, kD.useEffect)((() => ((0, Ga.s)(OD), () => {
          (0, Ga.s)(null)
        })), []), (0, kD.useEffect)((() => {
          var DD;
          (WD.current = VD, YD.current) && (VD ? (QD.current = 0, YD.current.focus()) : (YD.current.blur(), null === (DD = hD.current) || void 0 === DD || DD.call(hD)))
        }), [VD]),
        function(DD, ED) {
          (0, kD.useLayoutEffect)((() => {
            if (!ED) return;
            ea.c.hold(), wa.keyboardUp();
            const aD = DD.current.closest(".InGameHeaderAndChat"),
              cD = (0, ba.b)((DD => {
                let {
                  top: ED,
                  height: cD
                } = DD;
                aD.style.setProperty("--keyboard-top", `${ED+cD}px`)
              }));
            return () => {
              cD(), aD.style.removeProperty("--keyboard-top"), ea.c.release(), wa.keyboardDown()
            }
          }), [DD, ED])
        }(PD, VD && ED), (0, uD.jsx)(uD.Fragment, {
          children: (0, uD.jsxs)("div", {
            ref: PD,
            className: vD()("Chat", {
              Chatting: VD,
              OverTouchInventory: SD && !VD,
              ClosedOverPostMatch: cD && !VD,
              MinTouchText: TD && ED
            }),
            "data-camera-keeper": VD && (mD || ND) ? "" : void 0,
            children: [(0, uD.jsx)("div", {
              ref: qD,
              className: vD()("ChatMessages", {
                HideScrollbar: !RD && !VD,
                NoScrolling: !(0, ka.isMobile)() && oD,
                LinesLimited: TD && ED && !VD
              }),
              children: (0, uD.jsx)(Sa.d, {
                messages: GD,
                reportedPlayers: KD,
                linesLimited: TD && ED
              })
            }), (ED || aD) && !nD && !VD && !SD && (0, uD.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, uD.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": DD("general:chat"),
                ...(0, Fa.g)(OD, "pointerup"),
                children: (0, uD.jsx)(JD.e, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), ED && !TD && (0, uD.jsx)(Na, {})]
            }), (0, uD.jsxs)("div", {
              ref: UD,
              className: "ChatInputWrapper",
              style: {
                display: "" + (VD ? "flex" : "none")
              },
              children: [HD && (0, uD.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: HD.elementBgColor
                },
                onClick: DD => {
                  ya.d.selectNextChannel(), YD.current.focus()
                },
                children: (0, uD.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, uD.jsx)(ID.c, {
                    text: HD.elementContent
                  })
                })
              }), HD && FD && (0, uD.jsx)(Xa, {}), (0, uD.jsx)("input", {
                className: "ChatInput",
                maxLength: fD.Hc,
                ref: YD,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": DD("general:chat"),
                placeholder: HD ? `${HD.channelName} Chat${"touchOnly"===(0,Ta.d)()||FD?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const La = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var xa = aD(4936),
      ia = aD(4945),
      za = aD(43105),
      fa = aD(8351);
    const la = "AtFloatingSpot",
      ha = "--floating-stick-size";

    function Ya(DD, ED, aD, cD) {
      DD.style.display = "";
      const mD = DD.offsetWidth,
        kD = DD.offsetHeight,
        TD = Math.min(Math.max((ED.left + ED.right) / 2 - mD / 2, 8), window.innerWidth - 8 - mD);
      let vD = ED.top - aD - kD;
      const nD = [...cD].sort(((DD, ED) => ED.top - DD.top));
      for (const sD of nD) TD < sD.right && TD + mD > sD.left && vD < sD.bottom && vD + kD > sD.top && (vD = sD.top - 8 - kD);
      return vD < 8 ? (DD.style.display = "none", null) : (DD.style.transform = `translate(${TD-ED.left}px, ${vD-ED.top}px)`, {
        left: TD,
        top: vD,
        right: TD + mD,
        bottom: vD + kD
      })
    }

    function Ua(DD) {
      const ED = [];
      for (const aD of document.querySelectorAll(DD)) {
        const DD = aD.getBoundingClientRect();
        DD.width > 0 && "visible" === getComputedStyle(aD).visibility && ED.push(DD)
      }
      return ED
    }

    function pa(DD, ED) {
      return DD.clientX >= ED.left - 8 && DD.clientX <= ED.right + 8 && DD.clientY >= ED.top - 8 && DD.clientY <= ED.bottom + 8
    }
    var ga = aD(13822);
    const Za = 1e3;
    class Oa {
      constructor(DD) {
        this.deps = DD, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(DD) {
        DD && "armed" === this.phase ? this.setPhase("ready") : DD || "ready" !== this.phase || this.setPhase("armed")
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
      hold(DD, ED) {
        this.suspended || (this.offered ? ED || this.setPhase("idle") : DD && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), Za)) : DD || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(DD) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const ED = this.phase;
        this.phase = DD, this.deps.onPhase(DD, ED)
      }
    }
    const da = 25 * Math.PI / 180,
      Dc = 45 * Math.PI / 180;
    class Ec extends Oa {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(DD, ED, aD) {
        this.speed = aD;
        const cD = Math.hypot(DD, ED),
          mD = cD > 0 ? Math.acos(Math.min(1, -ED / cD)) : Math.PI;
        this.hold(cD >= .8 && mD <= da, cD >= .5 && mD <= Dc)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var ac = aD(5044);

    function cc(DD) {
      return DD.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const mc = (0, kD.forwardRef)((function(DD, ED) {
      let {
        className: aD
      } = DD;
      const cD = "round" === (0, ac.zb)().hudShape;
      return (0, uD.jsx)("svg", {
        className: aD,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, uD.jsx)("rect", {
          ref: ED,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: cD ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var kc = aD(1645);

    function Tc(DD, ED) {
      const aD = (0, kD.useRef)(ED);
      aD.current = ED;
      const cD = (0, kD.useRef)(DD);
      cD.current = DD, (0, kD.useEffect)((() => {
        if (!DD) return;
        const ED = DD => {
            aD.current(DD)
          },
          cD = () => {
            "hidden" === document.visibilityState && ED({
              cause: "hidden"
            })
          },
          mD = () => {
            ED({
              cause: "blur"
            })
          };
        let kD = window.innerWidth;
        const TD = () => {
            const DD = window.innerWidth !== kD;
            kD = window.innerWidth, ED({
              cause: "resize",
              widthChanged: DD
            })
          },
          vD = (0, kc.m)((DD => {
            let {
              keepsMovement: aD
            } = DD;
            ED({
              cause: "unlock",
              keepsMovement: aD
            })
          }));
        return document.addEventListener("visibilitychange", cD), window.addEventListener("blur", mD), window.addEventListener("resize", TD), () => {
          vD(), document.removeEventListener("visibilitychange", cD), window.removeEventListener("blur", mD), window.removeEventListener("resize", TD)
        }
      }), [DD]), (0, YD.e)("localPlayerAliveSet", (() => {
        cD.current && aD.current({
          cause: "aliveSet"
        })
      }))
    }

    function vc(DD, ED) {
      const aD = (0, kD.useRef)(null),
        cD = (0, kD.useRef)(ED);
      return cD.current = ED, (0, kD.useEffect)((() => {
        if (!DD) return;
        const {
          create: ED,
          elementRef: mD,
          ringRef: kD,
          classPrefix: TD
        } = cD.current, vD = {
          charging: `${TD}Charging`,
          armed: `${TD}Armed`,
          ready: `${TD}Ready`,
          locked: `${TD}Locked`
        };
        let nD = null;
        const sD = ED({
          onPhase: (DD, ED) => {
            const aD = mD.current;
            if (null !== aD) {
              for (const [ED, cD] of Object.entries(vD)) aD.classList.toggle(cD, ED === DD);
              if ("charging" === DD) nD = cc(kD.current);
              else if ("idle" === DD) {
                var TD;
                null === (TD = nD) || void 0 === TD || TD.cancel(), nD = null
              }
              var sD, ID;
              if ("armed" === DD && "charging" === ED && cD.current.onArmed(), "ready" === DD && ga.i.play("lockReady"), "locked" === DD) ga.i.play("lockLocked"), null === (sD = (ID = cD.current).onLocked) || void 0 === sD || sD.call(ID);
              "locked" === ED && cD.current.onUnlocked()
            }
          }
        });
        return aD.current = sD, () => {
          sD.cancel(), aD.current = null
        }
      }), [DD]), Tc(DD, (DD => {
        const ED = aD.current;
        if (null === ED) return;
        const {
          keptBehindMovementPanels: mD,
          resizeEnds: kD
        } = cD.current;
        "unlock" === DD.cause && DD.keepsMovement && mD || "resize" === DD.cause && !(kD && DD.widthChanged) ? ED.suspendArming() : ED.suspend()
      })), aD
    }
    const nc = "data-joystick-tap";

    function sc(DD) {
      var ED, aD;
      const cD = null === (ED = (aD = DD).closest) || void 0 === ED ? void 0 : ED.call(aD, `[${nc}]`);
      return cD instanceof HTMLElement ? cD : null
    }
    class Ic {
      constructor() {
        this.tap = null
      }
      get landed() {
        const DD = this.tap;
        return DD && {
          identifier: DD.id,
          clientX: DD.x,
          clientY: DD.y
        }
      }
      land(DD, ED) {
        null === this.tap && (this.tap = {
          key: DD,
          id: ED.identifier,
          x: ED.clientX,
          y: ED.clientY
        }, (0, AE.i)(DD, !0))
      }
      slidFrom(DD) {
        const ED = this.tap,
          aD = ED ? DD.find((DD => DD.identifier === ED.id)) : void 0;
        if (!aD || Math.hypot(aD.clientX - ED.x, aD.clientY - ED.y) <= 12) return null;
        const cD = this.landed;
        return this.end(!1), cD
      }
      end(DD) {
        const ED = this.tap;
        ED && (this.tap = null, (0, AE.i)(ED.key, !1), DD && ED.key.click())
      }
    }
    var uc = aD(5127);

    function yc(DD, ED, aD) {
      const cD = function(DD, ED, aD) {
        const cD = aD.map((aD => ({
            left: Math.max(0, aD.left),
            top: Math.max(0, aD.top),
            right: Math.min(DD, aD.right),
            bottom: Math.min(ED, aD.bottom)
          }))).filter((DD => DD.right > DD.left && DD.bottom > DD.top)),
          mD = [...new Set([0, ED, ...cD.flatMap((DD => [DD.top, DD.bottom]))])].sort(((DD, ED) => DD - ED)),
          kD = [];
        for (let TD = 0; TD < mD.length - 1; TD++) {
          const ED = mD[TD],
            aD = mD[TD + 1],
            vD = cD.filter((DD => DD.top <= ED && DD.bottom >= aD)).map((DD => [DD.left, DD.right])).sort(((DD, ED) => DD[0] - ED[0]));
          let nD = 0;
          for (const [DD, cD] of vD) DD > nD && kD.push({
            left: nD,
            top: ED,
            right: DD,
            bottom: aD
          }), nD = Math.max(nD, cD);
          nD < DD && kD.push({
            left: nD,
            top: ED,
            right: DD,
            bottom: aD
          })
        }
        return kD
      }(DD, ED, aD);
      if (0 === cD.length) return 'path("M0 0Z")';
      if (1 === cD.length && 0 === cD[0].left && 0 === cD[0].top && cD[0].right === DD && cD[0].bottom === ED) return "";
      const mD = DD => Math.round(10 * DD) / 10;
      return `path("${cD.map((DD=>`M${mD(DD.left)} ${mD(DD.top)}H${mD(DD.right)}V${mD(DD.bottom)}H${mD(DD.left)}Z`)).join("")}")`
    }

    function Sc(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const mD = [],
        kD = 2 * aD / cD;
      for (let TD = 0; TD < cD; TD++) {
        const cD = ED - aD + TD * kD,
          vD = cD + kD,
          nD = Math.min(Math.max(ED, cD), vD) - ED,
          sD = Math.sqrt(Math.max(0, aD * aD - nD * nD));
        mD.push({
          left: DD - sD,
          top: cD,
          right: DD + sD,
          bottom: vD
        })
      }
      return mD
    }
    var Cc = aD(8373);

    function Fc(DD) {
      const ED = DD.getBoundingClientRect(),
        aD = {
          left: ED.left,
          top: ED.top,
          right: ED.right,
          bottom: ED.bottom
        },
        cD = (0, za.j)(DD);
      if (cD.whole) return [aD];
      const mD = function(DD) {
          const ED = DD.right - DD.left,
            aD = DD.bottom - DD.top,
            cD = Math.min(ED, aD) / 2,
            mD = (DD.left + DD.right) / 2,
            kD = (DD.top + DD.bottom) / 2;
          return ED >= aD ? [{
            left: DD.left + cD,
            top: DD.top,
            right: DD.right - cD,
            bottom: DD.bottom
          }, ...Sc(DD.left + cD, kD, cD), ...Sc(DD.right - cD, kD, cD)] : [{
            left: DD.left,
            top: DD.top + cD,
            right: DD.right,
            bottom: DD.bottom - cD
          }, ...Sc(mD, DD.top + cD, cD), ...Sc(mD, DD.bottom - cD, cD)]
        }(aD),
        kD = cD.keyBox;
      if (kD) {
        const DD = (aD.left + aD.right) / 2,
          ED = (aD.top + aD.bottom) / 2;
        mD.push({
          left: DD - kD.width / 2,
          top: ED - kD.height / 2,
          right: DD + kD.width / 2,
          bottom: ED + kD.height / 2
        })
      }
      return mD
    }

    function jc(DD) {
      const ED = DD.getBoundingClientRect();
      return 0 === ED.width && 0 === ED.height || "visible" !== getComputedStyle(DD).visibility ? [] : [(0, Cc.x)(ED, 44)]
    }

    function Vc(DD, ED) {
      (0, kD.useEffect)((() => {
        const aD = DD.current;
        if (!ED || !aD) return;
        const cD = () => {
          const DD = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            ED = DD.find((DD => DD.classList.contains("TouchInteractHit")));
          ED !== mD && (mD && kD.unobserve(mD), mD = ED, ED && kD.observe(ED));
          const cD = Array.from(document.querySelectorAll(CE.b)),
            TD = [...DD.flatMap((DD => Fc(DD))), ...cD.flatMap(jc)],
            vD = function(DD, ED) {
              const aD = ED.map((ED => ({
                left: ED.left - DD.left,
                top: ED.top - DD.top,
                right: ED.right - DD.left,
                bottom: ED.bottom - DD.top
              })));
              return yc(Math.ceil(DD.width), Math.ceil(DD.height), aD)
            }(aD.getBoundingClientRect(), TD);
          aD.style.clipPath !== vD && (aD.style.clipPath = vD)
        };
        let mD;
        const kD = new ResizeObserver((() => {
          cD()
        }));
        cD(), kD.observe(aD);
        const TD = aD.closest(".InGameUi"),
          vD = new MutationObserver(cD);
        TD && vD.observe(TD, {
          attributes: !0,
          attributeFilter: ["class", Ca.j]
        });
        const nD = [(0, SD.m)(FE.c, cD), (0, SD.m)(CE.s, cD), (0, SD.m)(CE.f, cD)];
        return () => {
          kD.disconnect(), vD.disconnect();
          for (const DD of nD) DD();
          aD.style.clipPath = ""
        }
      }), [DD, ED])
    }
    var ec = aD(7620);

    function bc(DD) {
      let {
        onMove: ED,
        mode: aD,
        speedCurve: cD,
        autorun: mD = !1,
        keys: TD
      } = DD;
      const vD = (0, kD.useRef)(null),
        nD = (0, kD.useRef)(null),
        sD = (0, kD.useRef)(null),
        ID = (0, kD.useRef)(null),
        yD = (0, kD.useRef)(null),
        FD = (0, kD.useRef)(null),
        jD = (0, kD.useRef)(null),
        VD = (0, kD.useRef)(new Ic).current,
        eD = (0, kD.useRef)(null),
        WD = (0, kD.useRef)(null),
        wD = (0, kD.useRef)(null),
        AD = (0, kD.useRef)(!1),
        PD = (0, kD.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: ND
        } = (0, MD.H)(),
        GD = (0, ec.r)(aD),
        tD = (0, bD.n)(["notchSize"]).notchSize,
        KD = tD.left,
        HD = (0, kD.useRef)(16),
        QD = (0, uc.c)(),
        [rD, qD, BD] = "pinned" === aD ? (0, ac.s)("joystick") : (0, ac.N)(QD.hudElements, "joystick"),
        RD = "pinned" === aD ? null : QD.hudSafe,
        XD = Math.max(ec.n, ec.p * BD);
      Vc(nD, "pinned" !== aD);
      const oD = function(DD, ED, aD, cD, mD) {
        const TD = (0, kD.useRef)(null),
          vD = () => {
            clearInterval(TD.current), TD.current = null
          },
          nD = vc(DD, {
            create: DD => new Ec(DD),
            elementRef: ED,
            ringRef: aD,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: mD,
            onLocked: () => {
              TD.current = setInterval((() => {
                CD.gameBridge.lookup("dropAhead", null) && (ga.i.play("autorunLedgeStop"), nD.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              vD(), cD()
            }
          });
        return (0, kD.useEffect)((() => vD), []), nD
      }(mD, sD, eD, (() => {
        UD(), YD()
      }), (() => {
        LD(), null === wD.current && oD.current.suspend()
      }));

      function LD() {
        const DD = sD.current.getBoundingClientRect();
        wD.current = Ya(WD.current, DD, 80, Ua(`.TouchInventoryKey, .TouchSprintKey, ${CE.b}`)), AD.current = null !== wD.current && pa(PD.current, wD.current)
      }

      function xD() {
        const {
          innerWidth: DD,
          innerHeight: ED
        } = window, aD = (0, CE.F)(RD, DD, ED, (0, CE.O)(tD, DD, ED), HD.current);
        return {
          left: aD[3],
          bottom: aD[2]
        }
      }

      function iD() {
        const {
          innerWidth: DD,
          innerHeight: ED
        } = window, aD = xD(), cD = KD * DD / 100 + aD.left, mD = vD.current.offsetHeight || ED, kD = ((0, WE.f)(DD, ED) ? ec.h : ec.e) + aD.bottom;
        return {
          x: Math.min(DD - XD, Math.max(XD, cD + ec.k + rD * DD)),
          y: Math.min(mD - XD, Math.max(XD, mD - kD + qD * mD))
        }
      }

      function zD(DD) {
        sD.current.style.transform = `translate(${DD.x-XD}px, ${DD.y-XD}px)`
      }

      function fD(DD) {
        const ED = sD.current;
        ED.classList.add("Resting"), ED.classList.remove("AutorunHome"), ED.classList.toggle("Returning", DD), ED.style.display = "fixed_hidden" === aD ? "none" : "block", zD(iD())
      }

      function lD() {
        var DD;
        if (null !== (DD = oD.current) && void 0 !== DD && DD.locked) {
          const DD = sD.current;
          DD.classList.remove("Resting", "Returning"), DD.classList.add("AutorunHome"), DD.style.display = "block", zD(iD())
        } else fD(!1)
      }
      const hD = (0, kD.useRef)({
        rehomeFixed: lD,
        release: pD
      });

      function YD() {
        GD ? fD("fixed_shown" === aD) : "floating" === aD && (sD.current.style.display = "none"), ED({
          x: 0,
          y: 0
        })
      }

      function UD() {
        FD.current = null, jD.current = null, yD.current = null, sD.current.classList.remove("Held"), ID.current.style.transform = "translate(-50%, -50%)"
      }

      function pD(DD) {
        UD();
        const aD = oD.current;
        DD && null !== aD && void 0 !== aD && aD.lift() ? ED({
          x: 0,
          y: -aD.lockedSpeed
        }) : (null === aD || void 0 === aD || aD.cancel(), YD())
      }

      function gD(DD) {
        var ED;
        if (FD.current = DD.identifier, jD.current = {
            identifier: DD.identifier,
            clientX: DD.clientX,
            clientY: DD.clientY
          }, null === (ED = oD.current) || void 0 === ED || ED.startTouch(), sD.current.classList.add("Held"), sD.current.classList.remove(la), "pinned" === aD) {
          const DD = sD.current.getBoundingClientRect();
          yD.current = {
            x: DD.left + DD.width / 2,
            y: DD.top + DD.height / 2
          }
        } else {
          yD.current = {
            x: DD.clientX,
            y: DD.clientY
          }, sD.current.classList.remove("Resting", "Returning", "AutorunHome"), sD.current.style.display = "block";
          const ED = vD.current.getBoundingClientRect();
          zD({
            x: DD.clientX - ED.left,
            y: DD.clientY - ED.top
          }), mD && (PD.current = {
            clientX: DD.clientX,
            clientY: DD.clientY
          }, LD())
        }
      }

      function ZD(DD) {
        const aD = VD.slidFrom(Array.from(DD.touches));
        aD && null === FD.current && gD(aD);
        const mD = Array.from(DD.touches).find((DD => DD.identifier === FD.current));
        if (null === yD.current || null === FD.current || (0, uE.L)(mD)) return;
        const kD = oD.current,
          TD = mD.clientX - yD.current.x,
          vD = mD.clientY - yD.current.y,
          nD = Math.hypot(TD, vD),
          sD = nD > 0 ? Math.min(1, XD / nD) : 0,
          uD = TD * sD,
          SD = vD * sD,
          CD = Math.hypot(uD, SD) / XD,
          jD = cD && CD > 0 ? cD(CD) / CD : 1;
        ID.current.style.transform = `translate(calc(-50% + ${uD}px), calc(-50% + ${SD}px))`;
        const eD = uD / XD,
          bD = SD / XD;
        if (ED({
            x: eD * jD,
            y: bD * jD
          }), null !== kD && null !== wD.current) {
          kD.move(eD, bD, CD * jD), PD.current = {
            clientX: mD.clientX,
            clientY: mD.clientY
          };
          const DD = AD.current;
          AD.current = pa(mD, wD.current), AD.current !== DD && kD.target(AD.current)
        }
      }
      return hD.current = {
          rehomeFixed: lD,
          release: pD
        }, (0, kD.useLayoutEffect)((() => {
          if (!GD) return;
          const DD = () => {
            HD.current = (0, CE.V)(document)
          };
          DD(), null === FD.current && hD.current.rehomeFixed();
          const ED = () => {
              DD(), null === FD.current && hD.current.rehomeFixed()
            },
            aD = new ResizeObserver(ED);
          aD.observe(vD.current);
          const cD = (0, SD.m)(CE.f, ED),
            mD = sD.current;
          return () => {
            aD.disconnect(), cD(), mD.classList.remove("Resting", "Returning", "AutorunHome"), null === FD.current && (mD.style.display = "", mD.style.transform = "")
          }
        }), [GD, aD, tD, rD, qD, XD, RD]),
        function(DD, ED, aD) {
          (0, kD.useLayoutEffect)((() => {
            const cD = DD.current;
            if (cD.classList.toggle(la, "floating" === ED && "" === cD.style.display), "floating" !== ED) return;
            const mD = document.documentElement.style;
            return mD.setProperty(ha, 2 * aD + "px"), () => {
              mD.removeProperty(ha)
            }
          }), [DD, ED, aD])
        }(sD, aD, XD), (0, kD.useEffect)((() => {
          const DD = (DD, ED) => {
              if (null === ED) return null;
              const aD = ja(DD.changedTouches, ED.identifier),
                cD = "touchstart" === DD.type && null !== aD && (aD.clientX !== ED.clientX || aD.clientY !== ED.clientY);
              return Va(DD.touches, ED.identifier) && !cD ? null : {
                lifted: "touchend" === DD.type && null !== aD
              }
            },
            ED = ED => {
              const aD = DD(ED, jD.current);
              aD && hD.current.release(aD.lifted);
              const cD = DD(ED, VD.landed);
              cD && VD.end(cD.lifted)
            },
            aD = () => {
              null !== FD.current && hD.current.release(!1), VD.end(!1)
            },
            cD = () => {
              "hidden" === document.visibilityState && aD()
            };
          document.addEventListener("touchstart", ED, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", ED, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", ED, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", ED, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", aD), document.addEventListener("visibilitychange", cD);
          const mD = (0, kc.m)((DD => {
            let {
              keepsMovement: ED
            } = DD;
            ED || aD()
          }));
          return () => {
            mD(), document.removeEventListener("touchstart", ED, {
              capture: !0
            }), document.removeEventListener("touchmove", ED, {
              capture: !0
            }), document.removeEventListener("touchend", ED, {
              capture: !0
            }), document.removeEventListener("touchcancel", ED, {
              capture: !0
            }), window.removeEventListener("blur", aD), document.removeEventListener("visibilitychange", cD)
          }
        }), []), (0, kD.useEffect)((() => {
          const DD = vD.current,
            ED = DD => {
              DD.preventDefault()
            };
          return DD.addEventListener("touchstart", ED, {
            passive: !1
          }), () => {
            DD.removeEventListener("touchstart", ED)
          }
        }), []), (0, uD.jsxs)("div", {
          ref: vD,
          className: "JoystickZone",
          style: GD && (rD > 0 || BD > 1 || xD().left > 0) ? {
            width: `max(35vw, calc(${KD+100*rD}vw + ${xD().left+ec.k+XD+24}px))`
          } : void 0,
          onTouchStart: function(DD) {
            const ED = Array.from(DD.changedTouches).filter((DD => {
              var ED;
              return null === (ED = vD.current) || void 0 === ED ? void 0 : ED.contains(DD.target)
            }));
            for (const cD of ED) {
              const DD = sc(cD.target);
              DD && VD.land(DD, cD)
            }
            const aD = ED.find((DD => null === sc(DD.target)));
            aD && null === FD.current && (gD(aD), ZD(DD))
          },
          onTouchMove: ZD,
          children: [(0, uD.jsx)("div", {
            ref: nD,
            className: "JoystickTouchLayer"
          }), (0, uD.jsxs)("div", {
            ref: sD,
            className: "Joystick",
            style: {
              width: 2 * XD + "px",
              height: 2 * XD + "px",
              transform: "pinned" === aD ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, uD.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * XD + "px",
                height: 2 * XD + "px"
              }
            }), mD && (0, uD.jsxs)(uD.Fragment, {
              children: [(0, uD.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, uD.jsx)("circle", {
                  ref: eD,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, uD.jsxs)("div", {
                ref: WD,
                className: "AutorunTarget",
                children: [(0, uD.jsx)(JD.e, {
                  name: "lock"
                }), ND("settingsMenu:autoRun")]
              })]
            }), (0, uD.jsx)("div", {
              ref: ID,
              className: "JoystickKnob",
              style: {
                width: `${XD}px`,
                height: `${XD}px`
              }
            })]
          }), TD]
        })
    }
    const Wc = .35,
      wc = .22;

    function Mc(DD) {
      if (DD < .1) return 0;
      if (DD < Wc) {
        const ED = (DD - .1) / (Wc - .1);
        return .06 + .16 * ED * ED
      }
      return DD < .85 ? wc + .78 * (DD - Wc) / .5 : 1
    }
    var Ac = aD(43112);
    class Pc extends Oa {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(DD, ED) {
        this.start = {
          x: DD,
          y: ED
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(DD, ED, aD) {
        const cD = Math.hypot(DD - this.start.x, ED - this.start.y) <= 12;
        this.moved ||= !cD;
        const mD = null !== aD && ED < this.start.y - 12 && pa({
          clientX: DD,
          clientY: ED
        }, aD);
        this.hold(!this.moved, cD || mD)
      }
    }
    var Nc = aD(43121);

    function Gc(DD, ED) {
      return null === ED ? null : ja(DD.nativeEvent.changedTouches, ED.id)
    }

    function tc(DD) {
      let {
        lockable: ED
      } = DD;
      const {
        t: aD
      } = (0, MD.H)(), cD = (0, kD.useRef)(!1);
      (0, Ac.n)(xa.u.Jump, cD);
      const mD = (0, kD.useRef)(null),
        TD = (0, kD.useRef)(null),
        vD = (0, kD.useRef)(null),
        nD = (0, kD.useRef)(null),
        sD = (0, kD.useRef)(null),
        ID = (0, kD.useRef)(null),
        yD = (0, kD.useRef)(!1),
        SD = (DD, ED) => {
          cD.current = DD, (0, ia.w)(xa.u.Jump, DD, ED)
        },
        CD = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          cD.current && (mD.current && (0, AE.i)(mD.current, !1), SD(!1, DD))
        },
        FD = vc(ED, {
          create: DD => new Pc(DD),
          elementRef: mD,
          ringRef: TD,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const DD = mD.current.getBoundingClientRect(),
              ED = vD.current.parentElement,
              aD = ED.getBoundingClientRect(),
              cD = {
                left: aD.left + ED.clientLeft,
                top: aD.top + ED.clientTop,
                right: aD.right - ED.clientLeft,
                bottom: aD.bottom - ED.clientTop
              };
            if (sD.current = Ya(vD.current, cD, 16, Ua(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${CE.b}`)), null === sD.current) return void FD.current.suspend();
            const kD = sD.current;
            ID.current = {
              left: Math.min(DD.left, kD.left),
              top: kD.top,
              right: Math.max(DD.right, kD.right),
              bottom: DD.bottom
            }, yD.current = null !== nD.current && pa({
              clientX: nD.current.x,
              clientY: nD.current.y
            }, kD)
          },
          onUnlocked: () => {
            null === nD.current && CD()
          }
        }),
        jD = DD => {
          var ED;
          nD.current = null, null === (ED = FD.current) || void 0 === ED || ED.cancel(), CD(DD)
        },
        VD = (0, Nc.c)((() => {
          jD()
        })),
        eD = DD => {
          const ED = nD.current;
          var aD;
          return null === ED ? null !== (aD = FD.current) && void 0 !== aD && aD.locked ? null : "lifted" : Gc(DD, ED) ? "lifted" : Va(DD.nativeEvent.touches, ED.id) ? null : "dropped"
        };
      return (0, uD.jsxs)(Ac.e, {
        ref: mD,
        slot: Ac.g.Jump,
        className: "JumpKey",
        onTouchStart: DD => {
          VD.onTouchStart(DD), (0, AE.i)(DD.currentTarget, !0), null === nD.current || Va(DD.nativeEvent.touches, nD.current.id) || jD();
          const ED = DD.changedTouches[0];
          var aD;
          null === nD.current && ED && (nD.current = {
            id: ED.identifier,
            x: ED.clientX,
            y: ED.clientY
          }, null === (aD = FD.current) || void 0 === aD || aD.press(ED.clientX, ED.clientY));
          cD.current || SD(!0, DD.nativeEvent)
        },
        onTouchMove: DD => {
          const ED = nD.current,
            aD = Gc(DD, ED);
          if (!aD) return;
          const cD = FD.current;
          if (null === cD || void 0 === cD || cD.move(aD.clientX, aD.clientY, ID.current), null !== cD && void 0 !== cD && cD.offered) {
            const DD = pa(aD, sD.current);
            DD !== yD.current && (yD.current = DD, cD.target(DD))
          }
          ED.x = aD.clientX, ED.y = aD.clientY
        },
        onTouchEnd: DD => {
          var ED;
          VD.onTouchEnd(DD);
          const aD = eD(DD);
          null !== aD && ("dropped" !== aD ? (nD.current = null, null !== (ED = FD.current) && void 0 !== ED && ED.lift() ? (0, AE.i)(DD.currentTarget, !1) : CD(DD.nativeEvent)) : jD(DD.nativeEvent))
        },
        onTouchCancel: DD => {
          VD.onTouchCancel(DD), null !== eD(DD) && jD(DD.nativeEvent)
        },
        children: [(0, uD.jsx)(JD.e, {
          name: "arrow-up-from-line"
        }), ED && (0, uD.jsxs)(uD.Fragment, {
          children: [(0, uD.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, uD.jsx)(JD.e, {
              name: "lock"
            })
          }), (0, uD.jsx)(mc, {
            ref: TD,
            className: "JumpLockRing"
          }), (0, uD.jsxs)("div", {
            ref: vD,
            className: "JumpLockTarget",
            children: [(0, uD.jsx)(JD.e, {
              name: "lock"
            }), aD("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var Kc = aD(2350);

    function Hc(DD) {
      let {
        hidden: ED
      } = DD;
      const {
        t: aD
      } = (0, MD.H)(), cD = (0, WD.l)("useInventory"), mD = (0, kD.useRef)(null), TD = (0, kD.useRef)(null), vD = (0, kD.useRef)(null), nD = () => {
        var DD;
        const ED = vD.current;
        null !== ED && (vD.current = null, clearTimeout(ED.timer), ED.ring.cancel(), ED.stopWatching(), null === (DD = mD.current) || void 0 === DD || DD.classList.remove("DropKeyCharging"))
      }, sD = () => {
        nD(), mD.current && (0, AE.i)(mD.current, !1)
      }, ID = DD => {
        null !== vD.current && vD.current.pointerId !== DD.pointerId || sD()
      };
      (0, YD.e)("hotbarSlotRequested", nD), (0, YD.e)("hotbarScrolled", nD);
      const yD = !1 !== cD;
      Tc(yD, sD), (0, kD.useEffect)((() => {
        !ED && yD || sD()
      }), [ED, yD]), (0, kD.useEffect)((() => nD), []);
      const SD = (0, Nc.c)(sD, {
        pressesOnPointerDown: !0
      });
      return yD ? (0, uD.jsxs)(Ac.e, {
        ref: mD,
        slot: Ac.g.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": aD("touchKeys:drop"),
        ...SD,
        onPointerDown: DD => {
          (0, AE.i)(DD.currentTarget, !0), "touch" !== DD.pointerType && (0, Kc.d)(DD.currentTarget, DD.pointerId), nD();
          const ED = DD.nativeEvent;
          if (!(0, ia.g)(xa.u.Drop, ED)) return;
          DD.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: aD
          } = ED, cD = DD => {
            DD.pointerId !== aD && sD()
          };
          window.addEventListener("pointerdown", cD, {
            capture: !0
          });
          let mD = () => {};
          if (null === CD.gameBridge.untilState("hotbar")) {
            const DD = CD.gameBridge.latest("hotbar").selectedSlot;
            mD = CD.gameBridge.subscribe("hotbar", (ED => {
              ED.selectedSlot !== DD && sD()
            }))
          }
          const {
            isTrusted: kD
          } = ED;
          vD.current = {
            pointerId: aD,
            ring: cc(TD.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", cD, {
                capture: !0
              }), mD()
            },
            timer: setTimeout((() => {
              nD(), (0, ia.g)(xa.u.DropStack, {
                isTrusted: kD,
                timeStamp: performance.now()
              }) && ga.i.play("lockLocked")
            }), Za)
          }
        },
        onPointerUp: ID,
        onPointerCancel: ID,
        onPointerMove: DD => {
          null !== vD.current && (vD.current.pointerId !== DD.pointerId || pa(DD, DD.currentTarget.getBoundingClientRect()) || sD())
        },
        children: [(0, uD.jsx)(JD.e, {
          name: "hand-holding-box"
        }), (0, uD.jsx)(mc, {
          ref: TD,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var Qc = aD(13813);

    function rc(DD) {
      let {
        atHome: ED
      } = DD;
      const {
        t: aD
      } = (0, MD.H)(), cD = (0, Qc.m)((0, WD.l)("runningSpeed"), (0, WD.l)("walkingSpeed")), mD = (0, ac.D)((0, uc.c)().hudElements, "sprint"), TD = (0, sD.i)(Qc.e, (0, Qc.i)()), nD = (0, QE.c)(), ID = cD && !nD, yD = (0, kD.useRef)(null), [SD, CD] = function(DD) {
        const [ED, aD] = (0, kD.useState)(!1);
        return (0, kD.useEffect)((() => {
          if (!ED) return;
          const cD = ED => {
              Array.from(ED.touches).some((ED => {
                var aD;
                return null === (aD = DD.current) || void 0 === aD ? void 0 : aD.contains(ED.target)
              })) || aD(!1)
            },
            mD = ["touchstart", "touchmove", "touchend", "touchcancel"];
          for (const DD of mD) document.addEventListener(DD, cD, {
            capture: !0,
            passive: !0
          });
          return () => {
            for (const DD of mD) document.removeEventListener(DD, cD, {
              capture: !0
            })
          }
        }), [ED, DD]), [ED, () => {
          aD(!0)
        }]
      }(yD);
      return (0, kD.useEffect)((() => {
        cD && !mD || (0, Qc.j)(!0)
      }), [cD, mD]), (0, kD.useEffect)((() => () => {
        (0, Qc.j)(!0)
      }), []), ID || SD ? (0, uD.jsx)("div", {
        ref: yD,
        className: ID ? vD()("TouchSprintHit", {
          AtHome: ED
        }) : void 0,
        role: "switch",
        "data-click-sound": "off",
        "aria-checked": TD,
        "aria-label": aD("touchKeys:sprint"),
        [nc]: "",
        style: ID ? void 0 : {
          visibility: "hidden"
        },
        onTouchStart: CD,
        onClick: () => {
          ID && (0, Qc.j)(!(0, Qc.i)())
        },
        children: (0, uD.jsx)("div", {
          className: ID ? vD()("TouchKey TouchSprintKey", {
            Lit: TD
          }) : void 0,
          children: (0, uD.jsx)(JD.e, {
            name: TD ? "person-running" : "person-walking"
          })
        })
      }) : null
    }
    const qc = new WeakMap;
    class Bc {
      constructor(DD) {
        this.zones = DD, this.followed = new Map, this.onStart = DD => {
          if (this.releaseMissing(DD.touches), DD.target instanceof HTMLCanvasElement)
            for (let aD = 0; aD < DD.changedTouches.length; aD++) {
              var ED;
              const {
                identifier: cD,
                clientX: mD,
                clientY: kD
              } = DD.changedTouches[aD];
              this.release(cD);
              const TD = this.zones.hitZone(mD, kD);
              if (!TD) continue;
              const {
                key: vD
              } = TD;
              null === (ED = qc.get(vD)) || void 0 === ED || ED.cancel();
              const nD = {
                hit: TD.element,
                key: vD,
                x: TD.x,
                y: TD.y,
                reach: .6 * TD.radius
              };
              this.followed.set(cD, nD), (0, AE.i)(TD.element, !0), Jc(nD, mD, kD)
            }
        }, this.onMove = DD => {
          this.releaseMissing(DD.touches);
          for (let ED = 0; ED < DD.changedTouches.length; ED++) {
            const {
              identifier: aD,
              clientX: cD,
              clientY: mD
            } = DD.changedTouches[ED], kD = this.followed.get(aD);
            kD && Jc(kD, cD, mD)
          }
        }, this.onEnd = DD => {
          for (let ED = 0; ED < DD.changedTouches.length; ED++) this.release(DD.changedTouches[ED].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const DD = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, DD), document.addEventListener("touchmove", this.onMove, DD), document.addEventListener("touchend", this.onEnd, DD), document.addEventListener("touchcancel", this.onEnd, DD), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(DD) {
        for (const ED of [...this.followed.keys()]) Va(DD, ED) || this.release(ED)
      }
      releaseAll() {
        for (const DD of [...this.followed.keys()]) this.release(DD)
      }
      release(DD) {
        const ED = this.followed.get(DD);
        if (!ED) return;
        this.followed.delete(DD);
        for (const mD of this.followed.values())
          if (mD.key === ED.key) return;
        (0, AE.i)(ED.hit, !1);
        const {
          key: aD
        } = ED, cD = aD.style.translate;
        aD.style.translate = "", cD && qc.set(aD, aD.animate({
          translate: [cD, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function Jc(DD, ED, aD) {
      let {
        key: cD,
        x: mD,
        y: kD,
        reach: TD
      } = DD;
      const vD = ED - mD,
        nD = aD - kD,
        sD = Math.min(1, TD / (Math.hypot(vD, nD) || 1));
      cD.style.translate = `${vD*sD}px ${nD*sD}px`
    }
    var Rc = aD(1870);
    const Xc = "threeFingerHintShown",
      oc = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let Lc = 0,
      xc = !1;

    function ic() {
      const DD = new Set;
      let ED = -1 / 0,
        aD = -1 / 0,
        cD = null,
        kD = 0;
      const TD = () => {
          DD.clear()
        },
        vD = TD => {
          if (TD.touches.length > 0) return;
          for (let ED = 0; ED < TD.changedTouches.length; ED++) DD.add(TD.changedTouches[ED].identifier);
          const vD = DD.size;
          if (vD < 3 || !(0, kc.y)()) return;
          if (kD = vD, null !== cD) return;
          const nD = performance.now(),
            sD = ED >= nD - 200;
          cD = setTimeout((() => {
            if (cD = null, !(0, kc.y)()) return;
            const DD = aD >= nD - 200 || document.hidden;
            ! function(DD, ED) {
              var aD;
              const cD = (0, ka.getOperatingSystem)();
              Lc < 5 && (Lc++, (0, mD.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === ED ? `${cD}:${DD}` : `${cD}:${DD}:${ED}`
              })), null === ED && (xc || !0 === wD.h.getItem(Xc) || (xc = !0, wD.h.setItem(Xc, !0), Rc.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (aD = oc[cD]) && void 0 !== aD ? aD : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(kD, DD ? "hide" : sD ? "blur" : null)
          }), 500)
        },
        nD = () => {
          aD = performance.now()
        },
        sD = () => {
          ED = performance.now()
        },
        ID = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", TD, ID), document.addEventListener("touchcancel", vD, ID), document.addEventListener("visibilitychange", nD), window.addEventListener("blur", sD), window.addEventListener("resize", nD), window.addEventListener("orientationchange", nD), () => {
        document.removeEventListener("touchstart", TD, ID), document.removeEventListener("touchcancel", vD, ID), document.removeEventListener("visibilitychange", nD), window.removeEventListener("blur", sD), window.removeEventListener("resize", nD), window.removeEventListener("orientationchange", nD), null !== cD && clearTimeout(cD)
      }
    }
    var zc = aD(43123);
    const fc = () => {
      const DD = (0, HE.q)(),
        ED = (0, gD.x)(),
        aD = (0, zD.i)();
      return DD || ED || aD
    };

    function lc(DD) {
      (0, za.o)(DD.x, DD.y), 0 === DD.x && 0 === DD.y || SD.l.Ou("stickMoved")
    }
    const hc = (0, kD.memo)((function() {
        const DD = fc(),
          ED = (0, QE.c)(),
          {
            joystickMode: aD,
            touchSpeedCurve: cD,
            autorun: mD
          } = (0, bD.n)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, kD.useEffect)((() => ((0, fa.l)(xa.x.TouchControls, xa.x.TouchControls), () => {
          (0, fa.l)(xa.x.TouchControls, 0), (0, za.o)(0, 0)
        })), []), (0, kD.useEffect)(ic, []), (0, uD.jsx)("div", {
          className: vD()("TouchMovementWrapper", {
            Hidden: DD,
            UnderInventory: ED
          }),
          "data-camera-keeper": "",
          children: (0, uD.jsx)(bc, {
            onMove: lc,
            mode: aD,
            speedCurve: cD ? Mc : void 0,
            autorun: mD,
            keys: (0, uD.jsx)(rc, {
              atHome: !(0, ec.r)(aD)
            })
          })
        })
      })),
      Yc = (0, kD.memo)((function() {
        const DD = fc(),
          ED = (0, QE.c)(),
          aD = DD || ED,
          {
            clientEscMenuOptions: cD
          } = (0, bD.n)(["clientEscMenuOptions"]),
          mD = cD.touchActionButtons;
        (0, kD.useEffect)((() => new Bc(za.k).start()), []), (0, kD.useEffect)((() => {
          SD.l.Ou(FE.c)
        }), [aD]);
        const TD = (0, kD.useRef)(null),
          nD = (0, bE.h)(mD, TD);
        return (0, uD.jsxs)("div", {
          ref: TD,
          className: vD()("TouchComponentsButtons", {
            Hidden: aD
          }),
          "data-camera-keeper": "",
          children: [(0, uD.jsx)(tc, {
            lockable: cD.jumpLock && !aD
          }), (0, uD.jsx)(km, {
            hidden: aD,
            actionButtons: mD,
            contextSlots: nD
          }), (0, uD.jsx)(Uc, {}), (0, uD.jsx)(pc, {}), (0, uD.jsx)(Hc, {
            hidden: aD
          })]
        })
      }));

    function Uc() {
      const DD = (0, WD.l)("canCrouch"),
        ED = (0, YD.j)("crouching"),
        {
          keyRef: aD,
          handlers: cD
        } = (0, Ac.l)(xa.u.Crouch, !1 !== DD),
        mD = (0, zc.f)();
      return !1 === DD ? null : (0, uD.jsx)(Ac.e, {
        ref: aD,
        slot: Ac.g.Crouch,
        className: vD()("CrouchKey", {
          CrouchKeyHinted: mD
        }),
        lit: ED,
        ...cD,
        children: (0, uD.jsx)(JD.e, {
          name: "arrow-down-to-line"
        })
      })
    }

    function pc() {
      const {
        t: DD
      } = (0, MD.H)(), ED = (0, WD.l)("canUseZoomKey"), {
        keyRef: aD,
        handlers: cD
      } = (0, Ac.l)(xa.u.Zoom, !1 !== ED);
      return !1 === ED ? null : (0, uD.jsx)(Ac.e, {
        ref: aD,
        slot: Ac.g.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": DD("touchKeys:zoom"),
        ...cD,
        children: (0, uD.jsx)(JD.e, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const gc = [{
        icon: "arrows-rotate"
      }],
      Zc = [{
        icon: "Arrow"
      }],
      Oc = [{
        icon: "crosshairs"
      }],
      dc = [{
        icon: "swords"
      }],
      Dm = [{
        icon: "hand-back-point-up"
      }],
      Em = [{
        icon: "Firecracker"
      }];

    function am(DD, ED, aD, cD) {
      return {
        id: JSON.stringify(ED),
        render: mD => (0, uD.jsx)(Tm, {
          code: DD,
          slot: mD,
          icon: ED,
          label: cD,
          hidden: aD
        })
      }
    }

    function cm(DD, ED) {
      return {
        id: "fly",
        render: aD => (0, uD.jsx)(mm, {
          slot: aD,
          flying: DD,
          label: ED
        })
      }
    }

    function mm(DD) {
      let {
        slot: ED,
        flying: aD,
        label: cD
      } = DD;
      return (0, uD.jsx)(Ac.e, {
        slot: ED,
        className: "FlyKey",
        lit: aD,
        label: cD,
        ...(0, Ac.k)(((DD, ED) => {
          (0, ia.w)(xa.u.Fly, DD, ED)
        })),
        children: (0, uD.jsx)(JD.e, {
          name: "feather-pointed"
        })
      })
    }

    function km(DD) {
      var ED, aD, cD, mD, kD, TD;
      let {
        hidden: vD,
        actionButtons: nD,
        contextSlots: sD
      } = DD;
      const {
        t: ID
      } = (0, MD.H)(), {
        gun: yD,
        aimable: SD,
        chargeName: CD,
        dashName: FD
      } = (0, YD.j)("heldItemAim"), jD = (0, YD.j)("gliderBoostFuel"), {
        canFly: VD,
        flying: eD
      } = (0, YD.j)("flight"), bD = (0, WD.l)("touchscreenActionButton"), wD = (0, ac.D)((0, uc.c)().hudElements, "extra"), AD = yD ? gc : bD, PD = SD ? {
        icon: Zc,
        label: ID("touchKeys:aim")
      } : null, ND = null !== CD ? {
        icon: [{
          icon: CD
        }]
      } : null, GD = null !== FD ? {
        icon: [{
          icon: FD
        }],
        label: ID("touchKeys:dash"),
        zone: za.b.Use
      } : null, tD = yD && PD ? {
        icon: dc,
        label: ID("touchKeys:fire")
      } : null, KD = null !== (ED = null !== (aD = null !== tD && void 0 !== tD ? tD : PD) && void 0 !== aD ? aD : ND) && void 0 !== ED ? ED : GD, HD = null !== (cD = null === (mD = null !== (kD = null !== ND && void 0 !== ND ? ND : PD) && void 0 !== kD ? kD : GD) || void 0 === mD ? void 0 : mD.icon) && void 0 !== cD ? cD : Dm, QD = [!nD && KD ? am(null !== (TD = KD.zone) && void 0 !== TD ? TD : za.b.Action2, KD.icon, vD, KD.label) : null, yD ? am(za.b.Action3, Oc, vD, ID("touchKeys:scope")) : null, VD ? cm(eD, ID("touchKeys:fly")) : null];
      return (0, uD.jsxs)(uD.Fragment, {
        children: [AD && (0, uD.jsx)(Tm, {
          code: za.b.Action1,
          slot: Ac.g.Game,
          icon: AD,
          label: yD ? ID("touchKeys:reload") : void 0,
          hidden: vD
        }, JSON.stringify(AD)), nD && (0, uD.jsxs)(uD.Fragment, {
          children: [(0, uD.jsx)(Tm, {
            code: za.b.Attack,
            slot: Ac.g.Attack,
            icon: dc,
            name: ID("touchKeys:attack"),
            hidden: vD
          }), (!yD || wD) && (0, uD.jsx)(Tm, {
            code: za.b.Use,
            slot: Ac.g.Use,
            icon: HD,
            name: ID("touchKeys:use"),
            hidden: vD
          })]
        }), (0, Ac.j)(QD, sD), jD > 0 && (0, uD.jsx)(Tm, {
          code: za.b.Boost,
          slot: Ac.g.Context,
          className: "BoostKey",
          icon: Em,
          label: ID("touchKeys:boost", {
            fuel: jD > 99 ? "99+" : jD
          }),
          hidden: vD
        })]
      })
    }

    function Tm(DD) {
      let {
        code: ED,
        slot: aD,
        icon: cD,
        label: mD,
        name: kD,
        hidden: TD,
        className: nD
      } = DD;
      const sD = (0, Ac.o)(ED, TD);
      return (0, uD.jsx)(Ac.e, {
        ref: sD,
        slot: aD,
        className: vD()("TouchActionKey", nD),
        canvasZone: !0,
        label: mD,
        role: void 0 !== kD ? "img" : void 0,
        "aria-label": kD,
        children: (0, uD.jsx)(ID.c, {
          text: cD
        })
      })
    }
    var nm = aD(4753),
      sm = aD(1135),
      Im = aD(43042),
      um = aD(1463),
      ym = aD.n(um);

    function Sm(DD) {
      return "string" === typeof DD ? DD : "str" in DD && "string" === typeof DD.str ? DD.str : null
    }

    function Cm(DD) {
      let ED = null,
        aD = !1;
      for (let kD = 0; kD < DD.length; kD++) {
        const TD = Sm(DD[kD]);
        if (null === TD) continue;
        const vD = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(TD);
        if (null !== ED || null === vD && /\d/.test(TD)) return null;
        if (null !== vD && (aD || vD[1].includes("+"))) {
          var cD, mD;
          const DD = null !== (cD = null === (mD = vD[3]) || void 0 === mD ? void 0 : mD.length) && void 0 !== cD ? cD : 0;
          ED = {
            part: kD,
            before: vD[1],
            amount: Number(0 === DD ? vD[2] : `${vD[2]}.${vD[3]}`),
            decimals: DD
          }
        }
        aD ||= TD.includes("+")
      }
      return ED
    }

    function Fm(DD) {
      return "string" === typeof DD ? "" : {
        ...DD,
        str: ""
      }
    }

    function jm(DD, ED) {
      const aD = Cm(DD),
        cD = Cm(ED);
      if (null === aD || null === cD || DD.length !== ED.length || aD.part !== cD.part || aD.before !== cD.before) return null;
      if (!DD.every(((DD, cD) => cD === aD.part ? ym()(Fm(DD), Fm(ED[cD])) : ym()(DD, ED[cD])))) return null;
      const mD = Math.max(aD.decimals, cD.decimals);
      if (mD > 20) return null;
      const kD = (aD.amount + cD.amount).toFixed(mD);
      if (Number(kD) > Number.MAX_SAFE_INTEGER) return null;
      const TD = `${aD.before}${0===mD?kD:kD.replace(/\.?0+$/,"")} XP`;
      return DD.map(((DD, ED) => ED !== aD.part ? DD : "string" === typeof DD ? TD : {
        ...DD,
        str: TD
      }))
    }

    function Vm(DD) {
      return null !== Cm(DD)
    }
    const em = (0, kD.memo)((function() {
      (0, GD.e)();
      const DD = (0, kD.useRef)([]),
        ED = (0, oD.b)(),
        aD = (0, kD.useRef)(0),
        cD = (0, kD.useRef)(0),
        mD = (0, kD.useRef)([]),
        TD = (0, kD.useRef)(null);

      function vD(ED) {
        DD.current = DD.current.filter((DD => DD.id !== ED))
      }

      function nD(aD, cD, mD, kD, TD) {
        if (TD && Vm(aD)) {
          const ED = DD.current.filter((DD => DD.isMessage && Vm(DD.content)));
          ED.length >= 6 && (clearTimeout(ED[0].removeTimeout), vD(ED[0].id))
        }
        const nD = (0, sm.e)(),
          sD = setTimeout((() => {
            vD(nD), ED()
          }), kD);
        CD.gameBridge.send("recordFlyingMiddleText", {
          content: aD,
          Ka: cD,
          angle: mD,
          Ha: kD
        }), DD.current.push({
          id: nD,
          content: aD,
          Ka: cD,
          Ha: kD,
          removeTimeout: sD,
          angle: mD,
          isMessage: TD
        }), ED()
      }
      return (0, YD.e)("shotDamageToShow", (DD => {
        let {
          damage: ED,
          wasCrit: aD,
          distance: cD
        } = DD;
        const mD = -Math.PI / 4 + Math.random() * Math.PI / 2;
        nD(aD ? [{
          str: ED.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [ED.toString()], cD, mD, 1e3, !1)
      })), (0, sD.e)("flyingMiddleMessage", (DD => {
        let {
          content: ED,
          Ka: kD,
          Ha: vD
        } = DD, sD = !1;
        for (let aD = mD.current.length - 1; aD >= 0 && !sD; aD--) {
          const DD = mD.current[aD],
            cD = DD.Ka === kD && DD.Ha === vD ? jm(DD.content, ED) : null;
          null !== cD && (DD.content = cD, sD = !0)
        }
        sD || mD.current.push({
          content: ED,
          Ka: kD,
          Ha: vD
        });
        const ID = () => {
          const {
            content: DD,
            Ka: ED,
            Ha: kD
          } = mD.current.shift(), TD = function(DD) {
            const ED = -Math.PI / 4,
              aD = Math.PI / 4,
              cD = aD - ED,
              mD = (1 + Math.sqrt(5)) / 2,
              kD = 2 * Math.PI / (mD * mD);
            let TD = DD + kD;
            for (; TD > aD;) TD -= cD;
            for (; TD < ED;) TD += cD;
            const vD = Math.PI / 6;
            if (Math.abs(TD - DD) < vD) {
              TD = DD + (Math.sign(TD - DD) || 1) * vD, TD > aD && (TD = DD - vD), TD < ED && (TD = DD + vD)
            }
            return TD
          }(cD.current);
          cD.current = TD, aD.current = Date.now(), nD(DD, ED, TD, kD, !0)
        };
        if (!TD.current) {
          const DD = () => {
            mD.current.length > 0 && ID(), 0 === mD.current.length && (clearInterval(TD.current), TD.current = null)
          };
          TD.current = setInterval(DD, 200), aD.current + 200 < Date.now() && DD()
        }
        for (; mD.current.length > 4;) ID()
      })), (0, sD.e)("forceFlyingMiddleMessage", (DD => {
        let {
          content: ED,
          Ka: aD,
          angle: cD,
          Ha: mD
        } = DD;
        nD(ED, aD, cD, mD, !0)
      })), (0, kD.useEffect)((() => () => {
        clearInterval(TD.current), TD.current = null;
        for (const ED of DD.current) clearTimeout(ED.removeTimeout)
      }), []), (0, Im.h)(DD.current.some((DD => DD.isMessage))), (0, uD.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: DD.current.map((DD => {
          const {
            id: ED,
            content: aD,
            Ka: cD,
            Ha: mD,
            angle: kD
          } = DD;
          return DD.pos || (DD.pos = function(DD, ED) {
            const aD = 50 / (DD ** .7 * .35);
            return {
              x: aD * Math.sin(ED),
              y: -aD * Math.cos(ED)
            }
          }(cD, kD)), (0, uD.jsx)(bm, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: mD,
            enterActiveStyle: {
              transform: `translate(${DD.pos.x}vw, ${DD.pos.y}vh)`,
              transition: `transform ${mD}ms ease-out`
            },
            children: (0, uD.jsx)("div", {
              children: (0, uD.jsx)(ID.c, {
                text: aD
              })
            })
          }, ED)
        }))
      })
    }));

    function bm(DD) {
      let {
        children: ED,
        className: aD,
        classNames: cD,
        timeout: mD,
        enterActiveStyle: TD
      } = DD;
      const [vD, nD] = (0, kD.useState)(!1), [sD, ID] = (0, kD.useState)(!1), yD = (0, kD.useRef)(null);
      return (0, kD.useEffect)((() => {
        nD(!0)
      }), []), (0, uD.jsx)(nm.c, {
        className: aD,
        classNames: cD || aD,
        in: vD,
        timeout: mD,
        nodeRef: yD,
        onEntering: () => {
          ID(!0)
        },
        children: (0, kD.cloneElement)(ED, {
          ref: yD,
          style: sD && TD || void 0
        })
      })
    }
    var Wm = aD(43128);

    function wm() {
      var DD, ED;
      const aD = (0, YD.j)("health"),
        cD = null !== (DD = null === (ED = (0, WD.l)("_spectatorHud")) || void 0 === ED ? void 0 : ED.watchingId) && void 0 !== DD ? DD : null;
      return (0, uD.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, uD.jsx)(Wm.b, {
          placement: "statBars"
        }), (0, uD.jsx)(Mm, {
          actualValue: aD.shield,
          maxValue: aD.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, uD.jsx)(Mm, {
          actualValue: aD.health,
          maxValue: aD.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (mD = aD.health, kD = aD.maxHealth, null !== mD && null !== kD && kD > 0 && mD > 0 && Math.ceil(mD) < .2 * kD && (0, uD.jsx)(Am, {
            health: aD.health
          }, null !== cD && void 0 !== cD ? cD : ""))
        })]
      });
      var mD, kD
    }

    function Mm(DD) {
      let {
        actualValue: ED,
        maxValue: aD,
        hideAtValue: cD,
        icon: mD,
        className: kD,
        outline: TD
      } = DD;
      return (0, GD.h)(), null === ED || null === aD || ED === cD || aD === cD ? null : (0, uD.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, uD.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, uD.jsx)("div", {
            className: `BottomScreenStatBar ${kD}`,
            style: {
              transform: `scaleX(${Math.max(ED/aD,0)})`,
              transformOrigin: "left center"
            }
          }), (0, uD.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, uD.jsx)(JD.e, {
              name: mD
            }), ` ${Math.ceil(ED)}/${aD}`]
          })]
        }), TD]
      })
    }

    function Am(DD) {
      let {
        health: ED
      } = DD;
      const [aD, cD] = (0, kD.useState)({
        health: ED,
        hits: 0
      });
      return ED !== aD.health && cD({
        health: ED,
        hits: ED < aD.health ? aD.hits + 1 : aD.hits
      }), (0, uD.jsx)("div", {
        className: "LowHealthOutline"
      }, aD.hits)
    }
    var Pm = aD(40062),
      Nm = aD(7696),
      Gm = aD(120),
      tm = aD(1583),
      Km = aD(6379),
      Hm = aD(2012),
      Qm = aD(1803),
      rm = aD(7129),
      qm = aD(4191),
      Bm = aD(2797),
      Jm = aD(3178),
      Rm = aD(128),
      Xm = aD(7207),
      om = aD(806);

    function Lm(DD, ED) {
      let {
        shownName: aD,
        lifeformType: cD
      } = DD;
      return null !== aD ? aD : null !== cD ? ED(`lifeform:${(0,fD.nd)(cD)}`) : null
    }
    var xm = aD(5296),
      im = aD(5288),
      zm = aD(7294),
      fm = aD(5347),
      lm = aD(6001),
      hm = aD(40252),
      Ym = aD(1454),
      Um = aD(5972);

    function pm(DD) {
      let {
        config: ED,
        track: aD,
        xp: cD,
        tileState: mD
      } = DD;
      const {
        t: kD
      } = (0, MD.H)(), TD = (0, Ym.d)().userContext.getOwnedCosmeticPacks(), nD = (0, fm.m)(ED, cD), sD = (0, fm.q)(ED, cD), ID = nD < ED.tierCount ? nD + 1 : null, yD = Math.min(4, ED.tierCount), SD = Math.max(1, Math.min(nD - 1, ED.tierCount - yD + 1)), CD = null !== ID ? ID - SD : nD - SD, FD = null !== ID && ID > SD ? ID - SD : CD + 1, jD = sD.xpForNextTier - sD.xpIntoTier, VD = sD.xpForNextTier > 0 ? sD.xpIntoTier / sD.xpForNextTier : 1, eD = {
        "--road-cols": yD,
        "--road-fill": CD,
        "--road-chip": FD
      }, bD = [];
      for (let vD = 0; vD < yD; vD++) bD.push(SD + vD);
      return (0, uD.jsxs)("div", {
        className: "SeasonPassRoad",
        style: eD,
        children: [(0, uD.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, uD.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, uD.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), bD.map((DD => (0, uD.jsxs)("div", {
            className: vD()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: DD === ID,
              SeasonPassRoadColumnAhead: null !== ID && DD > ID
            }),
            children: [(0, uD.jsx)(lm.d, {
              reward: (0, fm.h)(ED, {
                tier: DD,
                track: aD
              }),
              tileState: mD(DD),
              track: aD,
              size: "small",
              ownedSuperGems: (0, Um.k)(ED, {
                tier: DD,
                track: aD
              }, TD)
            }), (0, uD.jsx)(hm.b, {
              tier: DD,
              state: DD === ID ? "earning" : DD <= nD ? "reached" : "locked",
              progress: VD,
              size: "small"
            })]
          }, DD))), null !== ID && (0, uD.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: kD("seasonPass:xpToGo", {
              xp: jD
            })
          })]
        }), SD + yD - 1 < ED.tierCount && (0, uD.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", ED.tierCount]
        })]
      })
    }
    var gm = aD(5279);
    const Zm = (0, kD.memo)((function() {
      const {
        t: DD
      } = (0, MD.H)(), ED = (0, zm.e)(), aD = (0, im.n)("listen");
      if (null === ED || ED.seasonPassRoomXp <= 0) return null;
      const cD = "loaded" === aD.status ? aD.view : null,
        mD = cD ? cD.config : (0, gm.b)(),
        kD = im.e.getProvisionalXp(ED),
        TD = ED.seasonPassLifeXp > 0 ? DD("seasonPass:xpThisLife", {
          xp: ED.seasonPassLifeXp
        }) : DD("seasonPass:xpSinceJoined", {
          xp: ED.seasonPassRoomXp
        }),
        vD = cD ? (0, xm.j)(cD) : null;
      return (0, uD.jsxs)(tm.c, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, uD.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [TD, vD && (0, uD.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, uD.jsx)(JD.e, {
              name: "angles-up"
            }), " ", DD("seasonPass:xpBoostMultiplier", {
              multiplier: vD.multiplier
            })]
          })]
        }), mD && null !== kD && (0, uD.jsx)(Om, {
          config: mD,
          view: cD,
          xp: kD
        })]
      })
    }));

    function Om(DD) {
      var ED;
      let {
        config: aD,
        view: cD,
        xp: mD
      } = DD;
      const kD = null !== cD && void 0 !== cD && cD.state.hasHyperRank ? "hyper" : "free",
        TD = cD ? {
          ...cD.state,
          xp: Math.max(mD, cD.state.xp)
        } : null;
      return (0, uD.jsx)(pm, {
        config: aD,
        track: kD,
        xp: null !== (ED = null === TD || void 0 === TD ? void 0 : TD.xp) && void 0 !== ED ? ED : mD,
        tileState: DD => TD ? (0, xm.o)(aD, TD, {
          tier: DD,
          track: kD
        }) : "locked"
      })
    }
    var dm = aD(7139),
      Dk = aD(7148),
      Ek = aD(6589),
      ak = aD(7405);

    function ck() {
      const {
        isUiHiddenByPostMatch: DD
      } = (0, bD.n)(["isUiHiddenByPostMatch"]), ED = !0 === (0, ak.g)();
      return DD && ED && (0, Ek.o)()
    }

    function mk() {
      const [DD] = (0, GD.e)();
      return DD > 925
    }
    const kk = "postMatchPlayInLobby";

    function Tk() {
      SD.l.Ou(kk, null)
    }
    var vk = aD(43131),
      nk = aD(7122),
      sk = aD(7400);

    function Ik(DD, ED) {
      return DD.left < ED.right && DD.right > ED.left
    }
    const uk = `${sk.x}, .MiddleTextTop`;

    function yk(DD, ED) {
      (0, kD.useLayoutEffect)((() => {
        const aD = DD.current,
          cD = null === aD || void 0 === aD ? void 0 : aD.firstElementChild;
        if (!ED || !aD || !cD) return;
        let mD = 0,
          kD = null;
        const TD = () => {
            const {
              top: DD,
              bottom: ED,
              left: TD,
              right: vD,
              height: nD
            } = cD.getBoundingClientRect();
            kD = nD;
            let sD = 0;
            if (bD.d.get("isTouchScreen") && window.matchMedia(WE.e).matches) {
              const cD = bD.d.get("notchSize").top * window.innerHeight / 100;
              sD = function(DD, ED, aD, cD) {
                if (!ED || !Ik(DD, ED) || DD.bottom <= ED.top || DD.top >= ED.bottom) return 0;
                const mD = aD.filter((ED => Ik(DD, ED))).reduce(((DD, ED) => Math.max(DD, ED.bottom)), cD),
                  kD = Math.floor(DD.top - mD - 4);
                return Math.max(0, Math.min(Math.ceil(DD.bottom - ED.top), kD))
              }({
                top: DD + mD,
                bottom: ED + mD,
                left: TD,
                right: vD
              }, function() {
                const DD = document.querySelector(".RightInfoDivContainer .RightInfoDiv"),
                  ED = null === DD || void 0 === DD ? void 0 : DD.closest(".RightElements");
                if (!DD || !ED || "hidden" === getComputedStyle(DD).visibility && "hidden" !== getComputedStyle(ED).visibility) return null;
                const aD = (0, nk.e)(DD);
                return aD.height > 0 ? aD : null
              }(), function(DD) {
                var ED, aD;
                const cD = null !== (ED = null === (aD = DD.closest(".RespawnBackgroundScreen")) || void 0 === aD ? void 0 : aD.querySelectorAll(".BackButton")) && void 0 !== ED ? ED : [];
                return [...document.querySelectorAll(uk), ...cD].map((DD => DD.getBoundingClientRect())).filter((DD => DD.height > 0))
              }(aD), cD)
            }
            sD !== mD && (mD = sD, aD.style.top = sD > 0 ? -sD + "px" : "")
          },
          vD = new ResizeObserver((() => {
            cD.getBoundingClientRect().height !== kD && TD()
          }));
        vD.observe(cD);
        let nD = 0;
        const sD = () => {
            TD(), cancelAnimationFrame(nD), nD = requestAnimationFrame((() => {
              nD = requestAnimationFrame(TD)
            }))
          },
          ID = (0, Pa.l)(sD),
          uD = (0, SD.m)("appManagerUpdated|notchSize", sD);
        return () => {
          cancelAnimationFrame(nD), vD.disconnect(), ID(), uD(), aD.style.top = ""
        }
      }), [DD, ED])
    }
    const Sk = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      Ck = {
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

    function Fk(DD) {
      const ED = (0, IE.u)(DD);
      return null === ED ? (0, IE.d)(DD) : Ck[ED]
    }
    const jk = (0, kD.memo)((function() {
      var DD, ED;
      const aD = (0, GD.e)(),
        cD = (0, FD.useNavigatePreserveSearch)(),
        {
          t: mD
        } = (0, MD.H)(),
        {
          loadingOverlayVisible: TD
        } = (0, bD.n)(["loadingOverlayVisible"]),
        nD = (0, gD.v)(),
        [ID, yD] = (0, kD.useState)(!1),
        [SD, jD] = (0, kD.useState)(!0),
        [VD, eD] = (0, kD.useState)(null),
        wD = (0, oD.b)();
      (0, sD.e)(tE.c, wD);
      const AD = (0, tE.C)(),
        PD = (0, tE.v)(),
        ND = (0, vk.e)(),
        tD = (0, WD.l)("respawnButtonText"),
        KD = (0, WD.l)("usePlayAgainButton"),
        HD = (0, WD.l)("useRespawnButton"),
        {
          gameNameWithVariation: QD
        } = (0, YD.j)("connectedGame"),
        rD = (0, kD.useRef)(Bm.e.get("secsToRespawn")),
        qD = (0, kD.useRef)(CD.gameBridge.latest("localPlayerAlive")),
        BD = (0, kD.useRef)(Bm.e.get("secsToRespawn")),
        RD = (0, kD.useRef)(Bm.e.get("autoRespawn")),
        XD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => () => {
        clearInterval(XD.current)
      }), []);
      const LD = (0, kD.useRef)(0),
        xD = (0, kD.useRef)(0),
        [iD, zD] = (0, kD.useState)(!1),
        [fD, lD] = (0, kD.useState)(!1),
        hD = (0, kD.useRef)(!1),
        UD = (0, kD.useRef)(null),
        pD = DD => {
          hD.current = DD, lD(DD), DD || (clearTimeout(UD.current), UD.current = null)
        };
      (0, kD.useEffect)((() => () => {
        clearTimeout(UD.current)
      }), []);
      const ZD = (0, kD.useRef)(null),
        OD = (0, kD.useRef)(null),
        dD = (0, kD.useRef)(null),
        DE = (0, kD.useRef)(null);
      yk(DE, ID), (0, WD.k)("secsToRespawn", (DD => {
        console.log("Received new secsToRespawn with", DD, "and current canRespawn value of ", RD.current), BD.current = DD, mE()
      })), (0, WD.k)("autoRespawn", (DD => {
        console.log("Received autorespawn", DD, "current canRespawn value of ", rD.current), RD.current = DD, mE()
      }));
      const EE = DD => {
        console.log("Updating respawn component from localPlayerAliveSet. isAlive:", DD), DD || LD.current++, qD.current = DD, mE()
      };
      (0, YD.e)("localPlayerAliveSet", EE), (0, sD.e)(qm.D, (DD => {
        "connected" === DD && !qD.current && RD.current && rD.current <= 0 && (xD.current = 0, TE())
      })), (0, sD.e)(kk, (() => {
        qD.current || RD.current || !Bm.e.get("useRespawnButton") || (pD(!0), kE(1e3 * Math.max(rD.current, 0)), rD.current <= 0 && TE())
      })), (0, kD.useEffect)((() => {
        const DD = CD.gameBridge.latest("localPlayerAlive");
        DD === qD.current ? (console.log("Updating respawn component from initial mount"), mE()) : EE(DD)
      }), []), (0, kD.useEffect)((() => {
        if (ID) return bD.d.set({
          deathScreenShown: !0
        }), () => {
          bD.d.set({
            deathScreenShown: !1
          })
        }
      }), [ID]), (0, kD.useEffect)((() => {
        if (ID) {
          zD(!1);
          const DD = setTimeout((() => {
            zD(!0)
          }), 600);
          return () => {
            clearTimeout(DD)
          }
        }
        return () => {}
      }), [ID]);
      (0, YD.e)("kill", (DD => {
        let {
          killer: ED,
          victim: aD,
          withItem: cD
        } = DD;
        if (!aD.local) return;
        const kD = ((DD, ED) => {
          if (DD.local) {
            const DD = Sk[ED];
            return DD ? mD(DD) : null
          }
          const aD = Lm(DD, mD);
          return aD ? mD("respawnPage:killedBy", {
            name: aD
          }) : null
        })(ED, cD);
        kD && eD({
          text: kD,
          deathCount: qD.current ? LD.current + 1 : LD.current
        })
      }));
      const aE = () => {
          ID && RD.current && qD.current && iD && yD(!1)
        },
        cE = ID && RD.current && qD.current && iD && !TD;
      (0, sD.e)("usedKeyboard", (() => {
        aE()
      })), (0, Dk.c)("respawn", cE, aE);
      const mE = () => {
          jD(BD.current >= 3 || !RD.current), qD.current ? (clearInterval(XD.current), XD.current = null, hD.current && pD(!1), RD.current && !(0, tE.i)() ? wD() : yD(!1)) : (yD(!0), rD.current = BD.current, wD(), console.log("Running respawn stats updated", RD.current, rD.current), RD.current && rD.current <= 0 && TE(), clearInterval(XD.current), rD.current > 0 && (XD.current = setInterval((() => {
            rD.current = Math.max(rD.current - 1, 0), wD(), rD.current <= 0 && (clearInterval(XD.current), XD.current = null, (Bm.e.get("autoRespawn") || hD.current) && TE())
          }), 1e3)))
        },
        kE = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          hD.current && (clearTimeout(UD.current), UD.current = setTimeout((() => {
            hD.current && !qD.current && pD(!1)
          }), 5e3 + DD))
        },
        TE = () => {
          if (Date.now() - xD.current > 1e3) {
            const DD = () => {
              CD.gameBridge.send("respawn", null), xD.current = Date.now(), kE()
            };
            Bm.e.get("autoRespawn") ? DD() : (clearTimeout(UD.current), UD.current = null, (0, Qm.eb)((() => {
              DD()
            }), "video_respawn"))
          } else kE()
        },
        vE = (0, kD.useMemo)((() => {
          var DD;
          return null === (DD = (0, Rm.p)(QD)) || void 0 === DD ? void 0 : DD.otherGameLinksOnRespawnPage
        }), [QD]),
        nE = 0 === rD.current,
        IE = (null === VD || void 0 === VD ? void 0 : VD.deathCount) === LD.current ? VD.text : null,
        uE = ck(),
        yE = !1 === (0, ak.g)(),
        SE = null === (0, WD.l)("postMatchReport"),
        [CE, FE] = (0, kD.useState)(!1),
        [jE, VE] = (0, kD.useState)(uE);
      jE !== uE ? (VE(uE), FE(!uE && SE)) : CE && ID && FE(!1), (0, kD.useEffect)((() => {
        if (!CE) return;
        const DD = setTimeout((() => {
          FE(!1)
        }), 3e3);
        return () => {
          clearTimeout(DD)
        }
      }), [CE]);
      const eE = uE || CE && !ID && !qD.current || fD,
        bE = (ID && SD || eE) && !TD,
        WE = function(DD, ED) {
          const {
            isUiHiddenByPostMatch: aD
          } = (0, bD.n)(["isUiHiddenByPostMatch"]), cD = ck(), [mD, TD] = (0, kD.useState)(!1), [vD, nD] = (0, kD.useState)(!1);
          !mD && DD && cD && TD(!0), !vD || mD && !aD ? mD && vD && !DD && TD(!1) : nD(!1);
          const sD = mD && !aD && !vD && !ED;
          return (0, kD.useEffect)((() => {
            if (!sD) return;
            const DD = setTimeout((() => {
              nD(!0)
            }), 1e4);
            return () => {
              clearTimeout(DD)
            }
          }), [sD]), mD
        }(bE, TD),
        wE = (0, sE.n)(Fk),
        ME = nD && cE && null !== (DD = null === (ED = (0, YE.d)()) || void 0 === ED ? void 0 : ED.getBoundButton("menuConfirm")) && void 0 !== DD ? DD : null,
        AE = (DD, ED) => mD("respawnPage:actionInSeconds", {
          action: DD,
          seconds: ED
        }),
        PE = DD => nE ? DD : AE(DD, rD.current),
        NE = DD => {
          const ED = BD.current;
          return (0, uD.jsx)("span", {
            className: "RespawnActionLabel",
            "data-fit": ED > 0 ? AE(DD, ED) : DD,
            children: (0, uD.jsx)("span", {
              children: PE(DD)
            })
          })
        },
        GE = (0, uD.jsxs)(uD.Fragment, {
          children: [null === ME && (qD.current ? mD("respawnPage:pressAnywhereToContinue") : nE ? mD("respawnPage:respawning") : PE(mD("general:respawn"))), null !== ME && (0, uD.jsx)(dm.b, {
            text: mD("controller:screensPressToContinue", {
              button: dm.e
            }),
            glyph: ME,
            className: "AutoRespawnContinueGlyph"
          })]
        });
      return (0, uD.jsx)(Pm.e, {
        showing: ID && !fD,
        globallyUniqueKey: "RespawnComponent",
        alwaysMountChildren: !0,
        children: (0, uD.jsx)(rm.c, {
          show: ID || eE,
          className: vD()({
            RespawnFramingPostMatch: eE,
            RespawnBannerTail: eE && !uE,
            RespawnOverGameResults: yE
          }),
          "data-holds-camera-keeper": "",
          children: (0, uD.jsxs)(Nm.c, {
            close: aE,
            escDoesExit: qD.current,
            togglePointerLock: !1,
            closeOnPressBackground: !1,
            className: "RespawnBackgroundScreen",
            padLayerKind: RD.current || TD || fD ? null : "death",
            padBackCloses: !1,
            cameraKeeper: !0,
            children: [(0, om.is99NightsCrazyGamesBundle)() && (0, uD.jsx)(Hm.d, {
              onClick: Jm.d,
              children: mD("homePage:backToGames")
            }), (0, uD.jsxs)("div", {
              className: "RespawnContainer",
              "data-click-sound": "off",
              onClick: aE,
              children: [(0, uD.jsxs)("div", {
                className: "RespawnTop",
                children: [(0, uD.jsx)("div", {
                  ref: OD,
                  className: "RespawnSideSquareBannerDiv",
                  children: aD[0] > 925 && (0, Ek.o)() && (0, uD.jsx)(Km.c, {
                    info: {
                      adType: "square",
                      adId: 1,
                      adAlias: "banner_respawn_1"
                    },
                    sizeInfo: {
                      parentRef: OD
                    },
                    showing: bE,
                    covered: wE,
                    coverPausesRefresh: !0,
                    keepsAd: WE,
                    horizontalAlign: "start",
                    extraContrastBackgroundBox: "left",
                    noFillShowBloxdAdProbability: 0
                  })
                }), (0, uD.jsx)("div", {
                  ref: DE,
                  className: "RespawnMainContent",
                  children: (0, uD.jsxs)(tm.c, {
                    level: 3,
                    surface: "page",
                    className: vD()("RespawnMainContentInner", {
                      RespawnMainContentInnerPad: nD
                    }),
                    children: [RD.current && (null === AD || void 0 === AD ? void 0 : AD({
                      secondsLeft: rD.current,
                      totalSeconds: BD.current,
                      alive: qD.current,
                      showing: ID,
                      status: GE
                    })), RD.current && !AD && (0, uD.jsxs)("div", {
                      className: "AutoRespawnDeathInfo",
                      children: [(0, uD.jsxs)("div", {
                        className: "AutoRespawnDeathTitle FullyFancyText",
                        children: [(0, uD.jsx)(JD.e, {
                          name: "skull",
                          className: "AutoRespawnDeathIcon"
                        }), mD("respawnPage:youDied")]
                      }), (0, uD.jsx)("div", {
                        className: "AutoRespawnDeathCause FullyFancyText",
                        children: GE
                      }), IE && (0, uD.jsx)("div", {
                        className: "AutoRespawnStatus",
                        children: IE
                      })]
                    }), !RD.current && (KE = (0, uD.jsxs)(uD.Fragment, {
                      children: [(0, uD.jsxs)("div", {
                        className: vD()("RespawnPageButtons", {
                          RespawnPageButtonsVertical: !vE
                        }),
                        children: [KD && (0, uD.jsx)(Hm.m, {
                          className: "RespawnPageButton",
                          padDefaultFocus: !0,
                          onClick: ND,
                          disabled: !nE || !iD,
                          touchPressOn: "pointerup",
                          children: NE(mD("respawnPage:playAgain"))
                        }), HD && (0, uD.jsx)(Hm.h, {
                          className: "RespawnPageButton",
                          onClick: TE,
                          padDefaultFocus: !KD,
                          padBack: "sessionBasedGame:stayInLobby" === tD,
                          disabled: !nE || !iD,
                          touchPressOn: "pointerup",
                          children: NE(mD(tD))
                        }), !(0, om.is99NightsCrazyGamesBundle)() && (0, uD.jsx)(Hm.R, {
                          className: "RespawnPageButton",
                          onClick: Jm.d,
                          disabled: !nE || !iD,
                          touchPressOn: "pointerup",
                          children: NE(mD("respawnPage:exitGame"))
                        })]
                      }), vE && (0, uD.jsxs)("div", {
                        className: "RespawnPageOtherGames",
                        children: [(0, uD.jsx)("div", {
                          className: "RespawnPanelSectionTitle",
                          children: mD("respawnPage:orTry")
                        }), (0, uD.jsx)("div", {
                          className: "RespawnPageOtherGameThumbnails",
                          children: vE.map((DD => (0, uD.jsx)(Xm.e, {
                            source: {
                              type: "game",
                              gameNameWithVariation: DD
                            },
                            disabled: !nE || !iD,
                            gameWidth: "13rem",
                            hideDescription: !0,
                            hideFavourites: !0,
                            hideCcu: !0,
                            onClick: () => {
                              (0, bD.j)("inGameReplay"), cD((0, Gm.e)(DD))
                            }
                          }, DD)))
                        })]
                      })]
                    }), PD ? PD(KE, ID) : KE), ID && (0, uD.jsx)(Zm, {})]
                  })
                }), (0, uD.jsx)("div", {
                  ref: dD,
                  className: "RespawnSideSquareBannerDiv"
                })]
              }), (0, uD.jsx)("div", {
                ref: ZD,
                className: "RespawnBottom",
                children: (0, Ek.o)() && (0, uD.jsx)(Km.c, {
                  info: {
                    adType: "leaderboard",
                    adId: 1,
                    adAlias: "banner_respawn_2"
                  },
                  sizeInfo: {
                    parentRef: ZD
                  },
                  showing: bE,
                  covered: wE,
                  coverPausesRefresh: !0,
                  keepsAd: WE,
                  verticalAlign: "end",
                  extraContrastBackgroundBox: "bottom",
                  noFillShowBloxdAdProbability: 1
                })
              })]
            })]
          })
        })
      });
      var KE
    }));

    function Vk(DD) {
      let {
        children: ED
      } = DD;
      return (0, YD.h)("connectedGame", (DD => DD.replay)) ? null : (0, kD.createElement)(kD.Fragment, null, ED)
    }
    var ek = aD(40291),
      bk = aD(1854),
      Wk = aD(10880),
      wk = aD(10876),
      Mk = aD(10870);

    function Ak(DD) {
      let {
        children: ED
      } = DD;
      return (0, uD.jsx)("div", {
        className: "PostMatchTitleBand",
        children: ED
      })
    }

    function Pk(DD) {
      let {
        view: ED
      } = DD;
      const {
        t: aD
      } = (0, MD.H)(), {
        report: cD,
        winningGroup: mD
      } = ED;
      if ("victory" === ED.result) return (0, uD.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: aD("postMatch:victory")
      });
      const kD = (0, Wk.x)(ED),
        TD = null !== kD && void 0 !== kD ? kD : ED.winners[0];
      var vD;
      if ("teamWin" === cD.outcome && void 0 !== mD && void 0 === kD) return (0, uD.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, uD.jsx)(wk.j, {
          report: cD,
          group: mD
        }), " ", aD(void 0 === (null === (vD = cD.teamLabels) || void 0 === vD ? void 0 : vD[mD.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === cD.outcome && void 0 !== TD) {
        const DD = aD("postMatch:playerWins", {
          name: TD.name
        });
        return (0, uD.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: Nk(DD),
          children: DD
        })
      }
      return (0, uD.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: aD("draw" === cD.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function Nk(DD) {
      return {
        "--nameChars": Math.max([...DD].length, 1)
      }
    }

    function Gk(DD) {
      let {
        report: ED,
        skip: aD
      } = DD;
      const cD = (0, YD.j)("players"),
        mD = (0, kD.useMemo)((() => {
          var DD;
          return (0, Wk.k)(ED, null !== (DD = cD.localId) && void 0 !== DD ? DD : null)
        }), [ED, cD.localId]),
        TD = ck(),
        nD = mk();
      return (0, uD.jsx)(Nm.c, {
        close: aD,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: vD()("PostMatchScreen", "PostMatchTitleScreen", `Result-${mD.result}`, {
          WithBanners: TD,
          WithSideBanner: TD && nD
        }),
        cameraKeeper: !0,
        children: (0, uD.jsx)(Ak, {
          children: (0, uD.jsx)(Pk, {
            view: mD
          })
        })
      })
    }
    var tk = aD(43139),
      Kk = aD(40306),
      Hk = aD(7407);
    const Qk = (0, kD.lazy)((() => (0, bk.c)(Promise.all([aD.e(328), aD.e(327)]).then((() => aD(55503))), (DD => DD.PostMatchWinners)))),
      rk = (0, kD.memo)((function() {
        var DD;
        const ED = (0, WD.l)("postMatchReport"),
          aD = (0, ak.g)(),
          cD = (0, ek.i)(),
          mD = !0 === aD && !cD,
          [TD, vD] = (0, kD.useState)(null),
          {
            isUiHidden: nD
          } = (0, bD.n)(["isUiHidden"]),
          sD = null !== ED && mD && TD !== ED.matchKey && !nD,
          ID = null !== (DD = null === ED || void 0 === ED ? void 0 : ED.matchKey) && void 0 !== DD ? DD : null,
          yD = (0, kD.useRef)({
            key: null,
            at: 0
          });
        null !== ID && yD.current.key !== ID && (yD.current = {
          key: ID,
          at: performance.now()
        });
        const SD = (0, WD.l)("postMatchLobby"),
          CD = (0, kD.useRef)({
            lobby: null,
            at: 0
          });
        CD.current.lobby !== SD && (CD.current = {
          lobby: SD,
          at: performance.now()
        }), (0, kD.useEffect)((() => {
          null === ID ? (0, ak.d)() : (0, ak.c)(ID)
        }), [ID]), (0, kD.useEffect)((() => {
          null !== ID && void 0 !== aD && (0, ak.e)(ID, aD)
        }), [ID, aD]), (0, Kk.o)(sD), (0, Kk.c)(sD);
        const {
          titleShowing: FD,
          skip: jD
        } = function(DD, ED) {
          var aD;
          const cD = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.matchKey) && void 0 !== aD ? aD : null,
            mD = (0, kD.useRef)({
              key: null,
              at: 0
            });
          ED && null !== cD && mD.current.key !== cD && (mD.current = {
            key: cD,
            at: performance.now()
          });
          const TD = null !== DD && (0, Wk.t)(DD) && mD.current.key === cD ? mD.current.at + Wk.f : null,
            [vD, nD] = (0, kD.useState)(null),
            sD = null !== TD && vD !== TD && performance.now() < TD;
          return (0, kD.useEffect)((() => {
            if (null === TD || !sD) return;
            const DD = setTimeout((() => {
              nD(TD)
            }), Math.max(TD - performance.now(), 0));
            return () => {
              clearTimeout(DD)
            }
          }), [TD, sD]), {
            titleShowing: sD,
            skip: () => {
              nD(TD)
            }
          }
        }(ED, sD);
        return (0, uD.jsxs)(Pm.e, {
          showing: sD,
          globallyUniqueKey: "PostMatchScreen",
          children: [sD && null !== ED && FD && (0, uD.jsx)(Gk, {
            report: ED,
            skip: jD
          }), sD && null !== ED && !FD && (0, uD.jsx)(Bk, {
            report: ED,
            arrivedAt: yD.current.at,
            lobbyStartsAt: qk(SD, CD.current.at),
            close: () => {
              vD(ED.matchKey)
            }
          }, ED.matchKey)]
        })
      }));

    function qk(DD, ED) {
      if (null !== DD) return DD.neverStarts ? "never" : null === DD.startsInMs ? null : ED + DD.startsInMs
    }

    function Bk(DD) {
      let {
        report: ED,
        arrivedAt: aD,
        lobbyStartsAt: cD,
        close: mD
      } = DD;
      const TD = (0, YD.j)("players"),
        nD = (0, kD.useMemo)((() => {
          var DD;
          return (0, Wk.k)(ED, null !== (DD = TD.localId) && void 0 !== DD ? DD : null)
        }), [ED, TD.localId]),
        sD = (0, tk.i)("number" === typeof cD ? cD : aD + 1e3 * ED.secsUntilLobby),
        ID = "number" === typeof cD,
        [yD] = (0, kD.useState)((() => performance.now())),
        SD = (0, kD.useRef)({
          soon: ID,
          at: 0
        });
      SD.current.soon !== ID && (SD.current = {
        soon: ID,
        at: performance.now()
      });
      const CD = (0, Kk.g)(yD),
        FD = (0, Kk.k)(SD.current.at),
        [jD, VD] = (0, kD.useState)(!1),
        eD = nD.advanced.length > 0,
        WD = ck(),
        wD = mk(),
        {
          isTouchScreen: MD
        } = (0, bD.n)(["isTouchScreen"]),
        AD = nD.winners.length > 0 && !jD,
        PD = (0, kD.useRef)(null),
        ND = (0, kD.useRef)(null);
      return function(DD, ED) {
        (0, kD.useEffect)((() => {
          const aD = DD.current,
            cD = ED.current;
          if (!aD || !cD || "undefined" === typeof ResizeObserver) return;
          const mD = new ResizeObserver((() => {
            aD.style.setProperty("--postMatchHeaderSide", `${Math.floor(cD.getBoundingClientRect().height)}px`)
          }));
          return mD.observe(cD, {
            box: "border-box"
          }), () => {
            mD.disconnect()
          }
        }), [DD, ED])
      }(PD, ND), (0, uD.jsx)(Nm.c, {
        close: mD,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: vD()("PostMatchScreen", `Result-${nD.result}`, {
          WithBanners: WD,
          WithSideBanner: WD && wD,
          TouchScreen: MD
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, uD.jsxs)("div", {
          className: "PostMatchLayout",
          ref: PD,
          children: [(0, uD.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, uD.jsx)(Xk, {
              view: nD
            }), AD && (0, uD.jsx)(kD.Suspense, {
              fallback: null,
              children: (0, uD.jsx)(Qk, {
                view: nD
              })
            }), (0, uD.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: ND,
              children: ["never" !== cD && (0, uD.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === cD ? (0, uD.jsx)(Rk, {}) : (0, uD.jsx)(Jk, {
                  seconds: sD
                })
              }), (0, uD.jsx)(xk, {
                enabled: CD,
                settled: FD,
                close: mD,
                inLobby: void 0 !== cD,
                startingSoon: ID,
                advancedToggle: eD ? {
                  open: jD,
                  toggle: () => {
                    VD(!jD)
                  }
                } : null
              }), (0, uD.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: Hk.c
              })]
            })]
          }), (0, uD.jsx)(Mk.e, {
            report: ED,
            view: nD,
            advancedOpen: jD
          })]
        })
      })
    }

    function Jk(DD) {
      let {
        seconds: ED
      } = DD;
      const {
        t: aD
      } = (0, MD.H)();
      return (0, uD.jsx)(uD.Fragment, {
        children: aD("postMatch:nextGameIn", {
          seconds: String(ED)
        })
      })
    }

    function Rk() {
      const {
        t: DD
      } = (0, MD.H)();
      return (0, uD.jsx)(uD.Fragment, {
        children: DD("clientGameLobby:waiting")
      })
    }

    function Xk(DD) {
      var ED;
      let {
        view: aD
      } = DD;
      const {
        t: cD
      } = (0, MD.H)(), {
        report: mD,
        result: kD
      } = aD, TD = aD.winningGroup;
      return (0, uD.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, uD.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: cD(Mk.b[kD])
        }), (0, uD.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== mD.headline && (0, uD.jsx)(ID.c, {
            text: mD.headline
          }), null === mD.headline && void 0 !== TD && (0, uD.jsxs)("span", {
            children: [(0, uD.jsx)(wk.j, {
              report: mD,
              group: TD
            }), " ", cD(void 0 === (null === (ED = mD.teamLabels) || void 0 === ED ? void 0 : ED[TD.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === mD.headline && void 0 === TD && !mD.teams && (0, uD.jsx)(Lk, {
            view: aD
          })]
        })]
      })
    }

    function Lk(DD) {
      let {
        view: ED
      } = DD;
      const {
        t: aD
      } = (0, MD.H)(), {
        local: cD
      } = ED, mD = ED.rows.filter((DD => !0 !== DD.left)), kD = mD.find((DD => DD.won)), TD = mD.filter((DD => !DD.isLocal));
      if (null !== cD && cD.won) {
        var vD, nD;
        if (2 === mD.length) return (0, uD.jsx)("span", {
          children: aD("postMatch:youBeat", {
            name: null !== (vD = null === (nD = TD[0]) || void 0 === nD ? void 0 : nD.name) && void 0 !== vD ? vD : ""
          })
        });
        if (mD.length < 2) return null
      }
      return null !== cD && mD.length > 2 && (0, Wk.n)(ED.report) ? (0, uD.jsxs)("span", {
        children: [aD("postMatch:yourPlace", {
          place: String((0, Wk.r)(cD)),
          count: String(ED.rows.length)
        }), !cD.won && void 0 !== kD && ` \xb7 ${aD("postMatch:playerWins",{name:kD.name})}`]
      }) : void 0 !== kD ? (0, uD.jsx)("span", {
        children: aD("postMatch:playerWins", {
          name: kD.name
        })
      }) : null
    }

    function xk(DD) {
      let {
        enabled: ED,
        settled: aD,
        close: cD,
        inLobby: mD,
        startingSoon: kD,
        advancedToggle: TD
      } = DD;
      const {
        t: vD
      } = (0, MD.H)(), nD = (0, vk.e)(), sD = (0, WD.l)("usePlayAgainButton");
      return (0, uD.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== TD && (0, uD.jsxs)(Hm.i, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: TD.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: TD.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, uD.jsx)(JD.e, {
            name: TD.open ? "arrow-left" : "list"
          }), " ", vD(TD.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), kD && (0, uD.jsx)(Hm.m, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            aD && (Tk(), cD())
          },
          analyticsClick: aD ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !ED,
          touchPressOn: "pointerup",
          children: vD("postMatch:playInLobby")
        }), !kD && (0, uD.jsx)(Hm.h, {
          className: "PostMatchAction",
          onClick: () => {
            aD && (mD && Tk(), cD())
          },
          analyticsClick: aD ? {
            id: "post_match.stay",
            value: mD ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !sD,
          padBack: !mD,
          disabled: !ED,
          touchPressOn: "pointerup",
          children: vD("sessionBasedGame:stayInLobby")
        }), !kD && sD && (0, uD.jsx)(Hm.m, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: aD ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            aD && nD()
          },
          disabled: !ED,
          touchPressOn: "pointerup",
          children: vD("respawnPage:playAgain")
        }), (0, om.is99NightsCrazyGamesBundle)() ? (0, uD.jsx)(Hm.d, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            ED && aD && (0, Jm.d)()
          },
          padDestructive: !0,
          children: vD("homePage:backToGames")
        }) : (0, uD.jsx)(Hm.R, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: aD ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            aD && (0, Jm.d)()
          },
          disabled: !ED,
          touchPressOn: "pointerup",
          children: vD("respawnPage:exitGame")
        })]
      })
    }
    aD(40016);
    var ik = aD(43145),
      zk = aD(43150),
      fk = aD(39991),
      lk = aD(40007);
    const hk = (0, kD.memo)((function() {
      var DD;
      const {
        isTouchScreen: ED,
        clientEscMenuOptions: aD,
        scriptedCameraFacing: cD,
        crosshairShownOverride: mD,
        crosshairGameView: TD
      } = (0, bD.n)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), vD = (0, WD.l)("gunshotOrigin"), nD = (0, kD.useRef)(null), ID = (0, kD.useRef)(!1), [yD, SD] = (0, kD.useState)(Yk);
      (0, sD.e)("cameraZoomSet", SD), (0, kD.useEffect)((() => {
        SD(Yk())
      }), []);
      const CD = (0, YD.j)("heldItemAim"),
        FD = (0, Da.m)(),
        jD = (0, WD.l)("_spectatorHud"),
        VD = null !== (DD = null === jD || void 0 === jD ? void 0 : jD.watchingId) && void 0 !== DD ? DD : null,
        eD = !0 === (null === jD || void 0 === jD ? void 0 : jD.close),
        wD = null === jD || void 0 === jD ? void 0 : jD.viewedCrosshair,
        MD = null === jD || void 0 === jD ? void 0 : jD.holdsGun,
        AD = (0, kD.useMemo)((() => function(DD, ED) {
          if (null === DD || void 0 === DD || null === DD.watchingId || !DD.close) return null;
          const aD = void 0 === DD.viewedCrosshair ? null : (0, dE.h)(DD.viewedCrosshair);
          return {
            settings: null !== aD && void 0 !== aD ? aD : ED,
            gun: !0 === DD.holdsGun
          }
        }({
          watchingId: VD,
          close: eD,
          viewedCrosshair: wD,
          holdsGun: MD
        }, FD)), [VD, eD, wD, MD, FD]),
        PD = null === AD ? CD.gun : AD.gun,
        ND = null === AD ? FD : AD.settings,
        GD = (0, kD.useRef)(ND);
      GD.current = ND;
      const tD = (0, kD.useRef)(!0);
      tD.current = null === AD;
      const [KD, HD] = (0, kD.useState)(!1);
      (0, kD.useEffect)((() => (0, zk.d)("crosshairAccuracy", DT)), []), (0, sD.e)("mouseState", (DD => {
        var ED;
        let {
          isDown: aD
        } = DD;
        const cD = aD && tD.current;
        ID.current = cD, null === (ED = nD.current) || void 0 === ED || ED.call(nD, cD), "shapes" === GD.current.style && HD(cD)
      }));
      const QD = (0, fk.e)(ED, aD.touchActionButtons),
        rD = (0, ik.c)(TD, mD);
      if (null !== AD) {
        if (!1 === rD) return null
      } else {
        if (!(null !== rD && void 0 !== rD ? rD : (0, ik.i)(CD, yD > 1, QD, vD))) return null;
        if ("movement" === cD || "cursor" === cD) return null
      }
      return (0, uD.jsxs)(uD.Fragment, {
        children: [PD && (0, uD.jsx)(mT, {
          custom: ND.forGuns && "shapes" === ND.style ? ND : null,
          touch: ED,
          watched: null !== AD
        }), !PD && (0, uD.jsx)(lk.b, {
          settings: ND,
          touch: ED,
          pressRef: nD,
          pressed: "shapes" === ND.style ? KD : ID.current
        })]
      })
    }));

    function Yk() {
      return CD.gameBridge.lookup("cameraZoom", null)
    }
    const Uk = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      pk = {
        current: null
      },
      gk = {
        current: null
      };
    let Zk = 0,
      Ok = 0,
      dk = !1;

    function DT(DD) {
      Ok = DD, Uk[0].current || pk.current || gk.current ? cT(ET()) : Zk = DD
    }

    function ET() {
      return dk ? 0 : Ok
    }

    function aT(DD) {
      return ((0, ik.f)(DD) - (0, ik.f)(0)) * window.innerHeight / 100
    }

    function cT(DD) {
      var ED;
      if (null === (ED = gk.current) || void 0 === ED || ED.call(gk, aT(DD)), Uk[0].current) {
        const ED = `${(0,ik.f)(DD)}vh`;
        Uk[0].current.style.transform = `translateX(calc(0px - ${ED}))`, Uk[1].current.style.transform = `translateX(calc(0px + ${ED}))`, Uk[2].current.style.transform = `translateY(calc(0px - ${ED}))`, Uk[3].current.style.transform = `translateY(calc(0px + ${ED}))`
      }
      pk.current && (pk.current.style.filter = `blur(${Math.round(DD/10)}px)`)
    }

    function mT(DD) {
      let {
        custom: ED,
        touch: aD,
        watched: cD
      } = DD;
      const mD = (0, sD.i)("aimingOverlay", "none"),
        TD = "1.2vh",
        vD = "0.3vh";
      (0, kD.useEffect)((() => {
        Zk && !dk && cT(Zk)
      }), []);
      const nD = (0, kD.useRef)(null !== ED),
        ID = (0, kD.useRef)(!1);
      return (0, kD.useLayoutEffect)((() => {
        var DD;
        (dk = cD, ED) ? null === (DD = gk.current) || void 0 === DD || DD.call(gk, aT(ET())): (nD.current || cD || ID.current) && cT(ET());
        nD.current = null !== ED, ID.current = cD
      }), [ED, cD]), (0, kD.useLayoutEffect)((() => () => {
        dk = !1
      }), []), (0, uD.jsxs)(uD.Fragment, {
        children: ["sniper" === mD && (0, uD.jsxs)("div", {
          ref: pk,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, uD.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, uD.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, uD.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, uD.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, uD.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === mD ? 0 : 1
          },
          children: [ED && (0, uD.jsx)(lk.b, {
            settings: ED,
            touch: aD,
            spreadRef: gk
          }), !ED && (0, uD.jsxs)(uD.Fragment, {
            children: [(0, uD.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: TD,
                height: vD,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Uk[0]
            }), (0, uD.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: TD,
                height: vD,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Uk[1]
            }), (0, uD.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: vD,
                height: TD,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Uk[2]
            }), (0, uD.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: vD,
                height: TD,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Uk[3]
            })]
          })]
        })]
      })
    }
    const kT = [{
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
      TT = [{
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
      vT = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      nT = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      sT = (0, kD.memo)((function() {
        const DD = (0, kD.useRef)(null),
          ED = (0, kD.useRef)(null);

        function aD(aD) {
          var cD;
          let {
            eD: mD,
            screenPos: kD
          } = aD;
          const TD = DD.current;
          null === (cD = ED.current) || void 0 === cD || cD.cancel(), TD.classList.remove("HitmarkerCrit"), kD ? (TD.style.left = `${kD.x}%`, TD.style.top = `${kD.y}%`) : (TD.style.left = "50%", TD.style.top = "50%"), TD.style.rotate = 16 * (Math.random() - .5) + "deg", mD && TD.classList.add("HitmarkerCrit");
          const vD = TD.animate(mD ? TT : kT, mD ? nT : vT);
          ED.current = vD, vD.onfinish = () => {
            TD.classList.remove("HitmarkerCrit")
          }
        }
        return (0, sD.e)("localGunHitmarker", (DD => {
          let {
            eD: ED
          } = DD;
          aD({
            eD: ED
          })
        })), (0, sD.e)("yourAttackHit", (DD => {
          let {
            eD: ED,
            screenPos: cD
          } = DD;
          aD({
            eD: ED,
            screenPos: bD.d.get("isTouchScreen") ? cD : void 0
          })
        })), (0, sD.e)("sendHitmarker", (DD => {
          let {
            eD: ED,
            screenPos: cD
          } = DD;
          aD({
            eD: ED,
            screenPos: cD
          })
        })), (0, uD.jsxs)("div", {
          ref: DD,
          className: "Hitmarker",
          children: [(0, uD.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, uD.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, uD.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, uD.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var IT = aD(13624);

    function uT() {
      const DD = (0, kD.useRef)(!0);
      return (0, sD.e)("localBlockMined", (() => {
        ga.i.play("blockMined")
      })), (0, sD.e)("yourAttackHit", (0, IT.i)((() => {
        ga.i.play("hitLanded")
      }))), (0, sD.e)("localGunHitmarker", (() => {
        ga.i.play("hitLanded")
      })), (0, sD.e)("damagedByOtherPlayer", (0, IT.i)((() => {
        ga.i.play("damageTaken")
      }))), (0, YD.e)("localPlayerAliveSet", (ED => {
        !ED && DD.current && ga.i.play("death"), DD.current = ED
      })), null
    }
    var yT = aD(5059),
      ST = aD.n(yT),
      CT = aD(2828),
      FT = aD(2814),
      jT = aD(6974),
      VT = aD(40103),
      eT = aD(2371);
    const bT = [0, 0, 1.35, 1.2, 1.1, 1.1, 1.05],
      WT = bT[4];

    function wT(DD, ED) {
      const {
        top: aD
      } = DD.getBoundingClientRect(), cD = [], mD = DD => {
        const ED = cD.filter((ED => ED <= DD));
        return ED.length > 0 ? Math.max(...ED) : null
      };
      for (const vD of null !== (kD = null === (TD = DD.querySelector(".TextFromServer")) || void 0 === TD ? void 0 : TD.children) && void 0 !== kD ? kD : []) {
        var kD, TD;
        for (const DD of vD.getClientRects()) {
          if (0 === DD.width) continue;
          const kD = DD.bottom - aD;
          if (kD > ED) return mD(kD - DD.height / 2);
          cD.push(kD)
        }
      }
      return mD(ED)
    }

    function MT(DD, ED, aD) {
      DD.style[ED] !== aD && (DD.style[ED] = aD)
    }

    function AT(DD) {
      const ED = DD.querySelector(".RightInfoDivInner"),
        aD = DD.parentElement,
        cD = aD.parentElement;
      let mD = 0,
        kD = 0,
        TD = !1,
        vD = 0,
        nD = 0,
        sD = null,
        ID = 0,
        uD = 0,
        yD = 0,
        SD = "",
        CD = 0,
        FD = [],
        jD = null,
        VD = null,
        eD = null;
      const bD = () => ED.getBoundingClientRect().height,
        WD = ED => {
          mD = ED, DD.toggleAttribute("data-gaps", mD > 0), DD.toggleAttribute("data-tight", mD >= 2), DD.toggleAttribute("data-no-lead", mD >= 5), DD.toggleAttribute("data-no-gaps", mD >= 6), mD >= 2 ? DD.style.setProperty("--tight-line-height", String(bT[mD])) : DD.style.removeProperty("--tight-line-height")
        },
        wD = () => ED.hasAttribute("data-ranks"),
        MD = () => {
          mD < 2 ? aD.style.removeProperty(FE.f) : aD.style.setProperty(FE.f, `${Math.max(0,kD-aD.offsetWidth)}px`)
        },
        AD = ED => {
          TD = ED, DD.toggleAttribute("data-scrolls", ED)
        },
        PD = () => {
          null !== sD && (clearTimeout(sD), sD = null), ID = 0
        },
        ND = () => {
          PD(), WD(0), AD(!1), xD(), aD.style.removeProperty(FE.f)
        },
        GD = () => {
          const DD = ID;
          0 !== DD ? (PD(), WD(DD), MD()) : ND()
        },
        tD = (ED, aD) => mD > 0 ? ED <= aD + .5 : ED <= aD + eT.d || DD.scrollHeight <= DD.clientHeight + eT.d,
        KD = (ED, cD) => {
          TD || (uD = DD.offsetHeight - DD.clientHeight);
          const vD = cD - uD;
          if (tD(ED, vD)) return mD > 0 && (DD => {
            const ED = mD;
            let aD = ID;
            for (; aD < ED && (WD(aD), !tD(bD(), DD)); aD++);
            WD(ED), aD !== ED ? (ID = aD, sD ??= setTimeout(GD, 1e4)) : PD()
          })(vD), ED;
          PD();
          let nD = ED;
          for (; !tD(nD, vD) && mD < (wD() ? 6 : 4);) mD + 1 === 2 && (kD = aD.offsetWidth), WD(mD + 1), MD(), nD = bD();
          return nD
        },
        HD = ED => ED - (DD.getBoundingClientRect().top - aD.getBoundingClientRect().top),
        QD = DD => DD.isPinned && "heading" === DD.kind,
        rD = DD => DD.isPinned && !DD.isTopOnly,
        qD = aD => {
          const cD = parseFloat(getComputedStyle(ED).paddingTop) || 0;
          let mD = cD;
          const kD = [...ED.querySelectorAll(".RightInfoRow")].map((DD => {
              const {
                height: ED
              } = DD.getBoundingClientRect(), aD = {
                element: DD,
                kind: DD.dataset.row,
                top: mD,
                height: ED,
                isPinned: !1,
                isTopOnly: !1,
                above: 0,
                below: 0
              };
              return mD += ED, aD
            })),
            TD = DD => kD.filter((ED => ED.kind === DD)),
            vD = TD("heading"),
            nD = TD("own"),
            sD = 1 === vD.length,
            ID = DD.classList.contains("NoBackground") ? [] : [...sD || wD() ? [...nD, ...vD] : [...vD, ...nD], ...TD("clock")];
          let uD = aD - (wD() ? cD : 2 * BD(kD));
          for (const DD of ID) {
            const {
              needs: ED
            } = DD.element.dataset, aD = kD.filter((aD => void 0 !== ED && aD.kind === ED && aD.top < DD.top)), cD = [DD, ...aD.slice(-1)].filter((DD => {
              let {
                isPinned: ED
              } = DD;
              return !ED
            })), mD = cD.reduce(((DD, ED) => DD + ED.height), 0);
            if (mD <= uD) {
              for (const DD of cD) DD.isPinned = !0;
              uD -= mD
            }
          }
          sD && (vD[0].isTopOnly = !nD.some((DD => DD.isPinned && DD.top > vD[0].top)));
          let yD = 0;
          for (const DD of kD) DD.above = yD, yD += QD(DD) ? DD.height : 0;
          let SD = 0;
          for (const DD of [...kD].reverse()) DD.below = SD, SD += rD(DD) ? DD.height : 0;
          return kD
        },
        BD = DD => {
          var ED;
          const aD = DD.filter((DD => {
            let {
              kind: ED
            } = DD;
            return "text" === ED
          })).map((DD => {
            let {
              height: ED
            } = DD;
            return ED
          })).sort(((DD, ED) => DD - ED));
          return null !== (ED = aD[Math.floor(aD.length / 2)]) && void 0 !== ED ? ED : 0
        },
        JD = (ED, aD) => ED.find((ED => !rD(ED) && ED.top + ED.height > aD + DD.clientHeight - ED.below + 1)),
        RD = ED => {
          var aD;
          if (VD = null, null === jD) return;
          const cD = JD(ED, jD),
            mD = cD ? jD + DD.clientHeight - cD.below - cD.top : 0;
          if (!cD || mD <= 1) return;
          const kD = null !== (aD = wT(cD.element, mD + .5)) && void 0 !== aD ? aD : 0;
          mD - kD < 2 * BD(ED) && (VD = {
            element: cD.element,
            clip: cD.height - kD
          })
        },
        XD = () => null !== jD && Math.abs(DD.scrollTop - jD) <= 1 ? jD : DD.scrollTop,
        oD = () => {
          LD(), (() => {
            var DD;
            const ED = TD && XD() === jD ? VD : null;
            eD && eD !== (null === ED || void 0 === ED ? void 0 : ED.element) && MT(eD, "clipPath", ""), ED && MT(ED.element, "clipPath", `inset(0px 0px ${ED.clip.toFixed(1)}px)`), eD = null !== (DD = null === ED || void 0 === ED ? void 0 : ED.element) && void 0 !== DD ? DD : null
          })()
        },
        LD = () => {
          if (0 === FD.length) return;
          const {
            scrollTop: ED,
            clientHeight: aD
          } = DD;
          for (const DD of FD) {
            const cD = QD(DD) && DD.top < ED + DD.above - 1,
              mD = rD(DD) && DD.top + DD.height > ED + aD - DD.below + 1;
            DD.element.toggleAttribute("data-displaced", cD || mD)
          }
        },
        xD = () => {
          var aD, kD;
          const vD = .9 * yD,
            nD = TD ? HD(cD.getBoundingClientRect().height) - vD : 0;
          CD = nD;
          const sD = TD ? qD(nD) : [],
            ID = null !== (aD = null === (kD = sD[0]) || void 0 === kD ? void 0 : kD.top) && void 0 !== aD ? aD : 0,
            uD = sD.reduce(((DD, ED) => DD + (ED.isPinned ? ED.height : 0)), 0);
          let SD = wD() && uD > 0 ? ID + uD : 0,
            VD = SD;
          for (const DD of sD) {
            const ED = DD.top + DD.height + DD.below;
            if (ED > nD) {
              const ED = wT(DD.element, nD - DD.below - DD.top);
              null !== ED && (SD = DD.top + ED + DD.below, VD = SD);
              break
            }
            SD = ED, VD = "gap" === DD.kind || "none" === DD.kind ? VD : ED
          }
          const eD = (6 === mD ? bT[mD] : WT) * parseFloat(getComputedStyle(ED).fontSize),
            bD = TD && VD - ID < 2 * eD - .5 && nD - ID < 4 * eD;
          DD.toggleAttribute("data-no-room", bD);
          const WD = TD && SD >= nD / 2,
            MD = Math.floor(SD + vD);
          MT(DD, "maxHeight", WD ? `${MD}px` : "");
          const AD = WD ? ED.getBoundingClientRect().height - (MD - vD) : 0,
            PD = sD.find((DD => !QD(DD) && DD.height > 0 && DD.top - DD.above >= AD)),
            ND = WD && PD ? PD.top - PD.above - AD : 0;
          MT(ED, "marginBottom", ND > 0 && ND < 2 * BD(sD) ? `${ND.toFixed(1)}px` : ""), FD = sD.filter((DD => DD.isPinned));
          for (const DD of ED.querySelectorAll("[data-pinned]")) FD.some((ED => ED.element === DD)) || (DD.removeAttribute("data-pinned"), DD.removeAttribute("data-displaced"), MT(DD, "top", ""), MT(DD, "bottom", ""));
          for (const DD of FD) DD.element.toggleAttribute("data-pinned", !0), MT(DD.element, "top", QD(DD) ? `${DD.above}px` : ""), MT(DD.element, "bottom", rD(DD) ? `${DD.below}px` : "");
          TD || (jD = null), RD(sD), oD()
        },
        iD = ED => {
          const {
            left: aD,
            right: cD,
            bottom: mD
          } = DD.getBoundingClientRect(), kD = ED.clientY >= mD - 36 && Math.abs(ED.clientX - (aD + cD) / 2) <= 36, vD = ED.target instanceof Element && ED.target.closest(".ClickableIndividualText"), {
            clientHeight: nD,
            scrollHeight: sD
          } = DD, ID = XD();
          if (!TD || !kD || vD || ID + nD >= sD - eT.d) return;
          (0, PE.q)();
          const uD = qD(CD),
            yD = JD(uD, ID),
            SD = yD ? yD.top - yD.above : 0;
          jD = Math.min(SD > ID + 2 ? SD : ID + nD / 2, sD - nD), RD(uD), DD.scrollTo({
            top: jD,
            behavior: "smooth"
          })
        },
        zD = () => {
          yD = parseFloat(getComputedStyle(document.documentElement).fontSize);
          const DD = `${window.innerWidth} ${yD} ${wD()}`;
          DD !== SD && (SD = DD, vD = 0, ND());
          let ED = bD();
          const aD = HD((0, nk.e)(cD).height);
          0 === ED || aD <= 0 || (ED === vD && aD === nD || (vD = ED, nD = aD, ED = KD(ED, aD)), AD(!tD(ED, HD(cD.getBoundingClientRect().height) - uD)), xD())
        },
        fD = new ResizeObserver(zD);
      fD.observe(ED), fD.observe(aD), fD.observe(cD);
      let lD = 0;
      const hD = new MutationObserver((() => {
        TD && (cancelAnimationFrame(lD), lD = requestAnimationFrame(xD))
      }));
      return hD.observe(ED, {
        attributeFilter: ["style", "data-row", "data-needs"],
        characterData: !0,
        childList: !0,
        subtree: !0
      }), hD.observe(DD, {
        attributeFilter: ["class"]
      }), DD.addEventListener("click", iD), DD.addEventListener("scroll", oD, {
        passive: !0
      }), {
        layout: zD,
        clear: () => {
          DD.removeEventListener("click", iD), DD.removeEventListener("scroll", oD), fD.disconnect(), hD.disconnect(), cancelAnimationFrame(lD), ND()
        }
      }
    }
    const PT = fD.dd ? 7e7 : 7e3,
      NT = ST()("#ffffff").alpha(.5).string();

    function GT(DD) {
      const ED = (0, jT.d)(DD);
      return void 0 !== ED && "Gun" === (0, VT.itemTypeOf)(ED)
    }

    function tT(DD) {
      if (!DD) return console.error(`Killfeed colour was ${DD}`), null;
      try {
        return ST()(DD)
      } catch {
        return console.warn(`Killfeed colour ${DD} is not a colour`), null
      }
    }

    function KT(DD) {
      return (0, IT.c)(DD.id, (() => DD.local))
    }
    const HT = "MeasuringRows",
      QT = "NoRoom";

    function rT(DD) {
      const ED = DD.closest(".RightElements"),
        aD = null === ED || void 0 === ED ? void 0 : ED.querySelector(".RightInfoDivContainer"),
        cD = null === aD || void 0 === aD ? void 0 : aD.querySelector(".RightInfoDivInner[data-ranks]");
      if (!ED || !aD || !cD) return 0;
      const mD = ED.getBoundingClientRect().bottom - parseFloat(getComputedStyle(ED).paddingBottom);
      return Math.max(0, aD.getBoundingClientRect().top + function(DD) {
        const ED = parseFloat(getComputedStyle(document.documentElement).fontSize);
        return [...DD.querySelectorAll('.RightInfoRow[data-row="heading"], .RightInfoRow[data-row="own"]')].reduce(((DD, ED) => DD + ED.getBoundingClientRect().height), (parseFloat(getComputedStyle(DD).paddingTop) || 0) + .9 * ED)
      }(cD) - mD)
    }

    function qT(DD) {
      const [ED, aD] = (0, kD.useState)(0), cD = (0, kD.useCallback)((DD => {
        const ED = () => {
            var ED, cD, mD, kD;
            DD.classList.add(HT);
            const TD = [...DD.querySelectorAll(":scope > .IndividualKillWrapper")],
              vD = TD.map((DD => DD.getBoundingClientRect()));
            let nD = vD.length > 0 ? rT(DD) : 0;
            const sD = nD > 0 ? function(DD) {
              return (parseFloat(getComputedStyle(DD[0]).marginTop) || 0) + (parseFloat(getComputedStyle(DD.at(-1)).marginBottom) || 0)
            }(TD) : 0;
            DD.classList.remove(HT);
            const ID = Math.max(0, vD.findIndex((DD => {
                let {
                  top: ED,
                  bottom: aD
                } = DD;
                return aD > ED
              }))),
              uD = null !== (ED = null === (cD = vD[ID]) || void 0 === cD ? void 0 : cD.top) && void 0 !== ED ? ED : 0,
              yD = null !== (mD = null === (kD = vD.at(-1)) || void 0 === kD ? void 0 : kD.bottom) && void 0 !== mD ? mD : 0;
            nD > yD - uD + sD && (nD = 0);
            const SD = [];
            let CD = 1 / 0,
              FD = -1 / 0;
            for (let DD = vD.length - 1; DD >= 0; DD--) CD = Math.min(CD, vD[DD].left), FD = Math.max(FD, vD[DD].right), SD[DD] = {
              left: CD,
              right: FD
            };
            let jD = ID;
            for (; jD < vD.length;) {
              const DD = vD[jD].top - uD;
              if (DD < nD) {
                jD++;
                continue
              }
              const ED = (0, FE.j)(SD[jD].left, SD[jD].right, uD);
              if (null === ED || yD - DD <= ED - FE.d) break;
              jD++
            }
            aD(jD)
          },
          cD = document.querySelector(sk.j),
          mD = new ResizeObserver(ED);
        return cD && mD.observe(cD), ED(), {
          layout: ED,
          clear: () => {
            mD.disconnect(), aD(0)
          }
        }
      }), []), mD = (0, FE.z)(DD, cD);
      return (0, kD.useLayoutEffect)((() => {
        mD()
      })), (0, sD.e)(sk.h, mD), ED
    }
    const BT = (0, kD.memo)((function() {
        const {
          t: DD
        } = (0, MD.H)(), ED = (0, kD.useRef)([]), aD = (0, oD.b)(), [cD, mD] = (0, kD.useState)(null), TD = qT(cD), {
          isTouchScreen: nD
        } = (0, bD.n)(["isTouchScreen"]), ID = (0, Ba.c)("experimentalNewHud") && nD;
        (0, sD.e)(cE.j, aD), (0, YD.e)("kill", (function(cD) {
          var mD, kD, TD, vD, nD, sD, ID, uD, yD, SD;
          const {
            killer: FD,
            victim: jD,
            withItem: VD,
            killstreak: eD
          } = cD, bD = ED.current;
          if (bD.length >= 3) {
            const DD = bD.shift();
            clearTimeout(DD.timeout)
          }
          const WD = CD.gameBridge.latest("hiddenPlayerNames"),
            wD = (0, cE.m)(),
            MD = tT(FD.colour),
            AD = tT(jD.colour),
            PD = {
              deadName: Lm(jD, DD),
              killerName: Lm(FD, DD),
              isFriend: {
                killer: (0, CT.d)(FD.realName, WD),
                dead: (0, CT.d)(jD.realName, WD)
              },
              withItem: VD,
              wasHeadshot: null !== FD.id && null !== jD.id && null !== (mD = null === wD || void 0 === wD || null === (kD = wD.headshot) || void 0 === kD ? void 0 : kD.call(wD, FD.id, jD.id)) && void 0 !== mD && mD,
              killstreakLabel: eD >= 2 && null !== (TD = null === wD || void 0 === wD || null === (vD = wD.streakLabel) || void 0 === vD ? void 0 : vD.call(wD, eD)) && void 0 !== TD ? TD : null,
              killstreak: eD,
              isLocal: KT(FD) || KT(jD),
              timeout: setTimeout((() => {
                bD.shift(), aD()
              }), PT),
              reactId: `${null!==(nD=FD.id)&&void 0!==nD?nD:FD.shownName}|${null!==(sD=jD.id)&&void 0!==sD?sD:jD.shownName}|${Date.now()}`,
              kill: cD,
              arrivedAt: performance.now(),
              killerBackground: null !== (ID = null === MD || void 0 === MD ? void 0 : MD.alpha(.5).string()) && void 0 !== ID ? ID : NT,
              deadBackground: null !== (uD = null === AD || void 0 === AD ? void 0 : AD.alpha(.5).string()) && void 0 !== uD ? uD : NT,
              killerColour: null !== (yD = null === MD || void 0 === MD ? void 0 : MD.string()) && void 0 !== yD ? yD : null,
              deadColour: null !== (SD = null === AD || void 0 === AD ? void 0 : AD.string()) && void 0 !== SD ? SD : null
            };
          bD.push(PD), aD()
        })), (0, kD.useEffect)((() => {
          const DD = ED.current;
          return () => {
            for (; DD.length > 0;) {
              const {
                timeout: ED
              } = DD.pop();
              clearTimeout(ED)
            }
          }
        }), []);
        const yD = (0, cE.m)(),
          SD = new Set(ED.current.slice(0, TD).map((DD => {
            let {
              reactId: ED
            } = DD;
            return ED
          })));
        return (0, uD.jsx)("div", {
          ref: mD,
          className: vD()("Killfeed", {
            TouchLarge: ID
          }),
          children: ED.current.map((DD => {
            var ED, aD, cD;
            let {
              kill: mD,
              arrivedAt: kD,
              deadName: TD,
              killerName: nD,
              withItem: sD,
              wasHeadshot: ID,
              killstreak: CD,
              killstreakLabel: FD,
              isLocal: jD,
              killerBackground: VD,
              deadBackground: eD,
              killerColour: bD,
              deadColour: WD,
              reactId: wD,
              isFriend: MD
            } = DD;
            const AD = null !== (ED = null === yD || void 0 === yD || null === (aD = yD.mark) || void 0 === aD ? void 0 : aD.call(yD, mD, kD)) && void 0 !== ED ? ED : null;
            return (0, uD.jsxs)(tm.c, {
              level: 3,
              className: vD()("IndividualKillWrapper SmallTextLight", null === AD || void 0 === AD ? void 0 : AD.className, {
                Local: jD,
                [QT]: SD.has(wD)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${VD} calc(100% - 10rem), ${eD} 100%)`,
                "--killfeedKillerColour": null !== bD && void 0 !== bD ? bD : void 0,
                "--killfeedDeadColour": null !== WD && void 0 !== WD ? WD : void 0
              },
              children: [CD >= 2 && null === FD && (0, uD.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, fD.F)(CD)
              }), (0, uD.jsx)("div", {
                className: "KillfeedKillerName",
                children: nD
              }), MD.killer && (0, uD.jsx)(FT.e, {}), null !== FD && (0, uD.jsx)("div", {
                className: "KillfeedKillstreak",
                children: FD
              }), (0, uD.jsx)("div", {
                className: vD()("KillfeedItem", {
                  Gun: GT(sD)
                }),
                children: (0, uD.jsx)(qD.e, {
                  itemName: sD,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), ID ? (0, uD.jsx)(JD.e, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === AD || void 0 === AD ? void 0 : AD.tag) && (0, uD.jsx)("div", {
                className: "KillfeedTag",
                children: AD.tag
              }), (0, uD.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (cD = null === AD || void 0 === AD ? void 0 : AD.victimName) && void 0 !== cD ? cD : TD
              }), MD.dead && (0, uD.jsx)(FT.e, {})]
            }, wD)
          }))
        })
      })),
      JT = [RT()];

    function RT() {
      return {
        source: null,
        direction: null,
        WaD: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function XT(DD) {
      return JT.find((ED => null !== ED.source && ED.source === DD))
    }

    function oT(DD) {
      clearTimeout(DD.timeout), DD.source = null, DD.direction = null, DD.writtenAngle = null, DD.WaD && (DD.WaD.style.rotate = "")
    }
    const LT = (0, kD.memo)((function() {
      const [, DD] = (0, kD.useReducer)((DD => DD + 1), 0);
      return (0, sD.e)("damagedByOtherPlayer", (ED => {
        let {
          ra: aD,
          direction: cD
        } = ED;
        const mD = aD || "nonDirectional",
          kD = function(DD) {
            var ED;
            const aD = null !== (ED = XT(DD)) && void 0 !== ED ? ED : JT.find((DD => null === DD.source));
            if (aD) return aD;
            const cD = {
              source: null,
              direction: null,
              WaD: null,
              timeout: void 0,
              writtenAngle: null
            };
            return JT.push(cD), cD
          }(mD);
        clearTimeout(kD.timeout), kD.source = mD, kD.direction = cD, kD.timeout = setTimeout((() => {
          oT(kD), DD()
        }), 800), DD()
      })), (0, YD.e)("kill", (ED => {
        let {
          killer: aD,
          victim: cD
        } = ED;
        const mD = (0, IT.c)(aD.id, (() => aD.local)) && XT(cD.id);
        mD && (oT(mD), DD())
      })), (0, kD.useEffect)((() => {
        const DD = (0, zk.d)("turnDamageIndicators", xT);
        return () => {
          DD(), JT.forEach(oT)
        }
      }), []), (0, uD.jsx)("div", {
        className: "DirectionalDamage",
        children: JT.map(((DD, ED) => (0, uD.jsx)("div", {
          ref: ED => {
            DD.WaD = ED
          },
          className: vD()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, uE.L)(DD.direction),
            DamageIndicatorIdle: null === DD.source
          })
        }, ED)))
      })
    }));

    function xT(DD) {
      for (const ED of JT) {
        if (null === ED.source || (0, uE.L)(ED.direction)) continue;
        const aD = ED.direction - DD;
        aD !== ED.writtenAngle && (ED.writtenAngle = aD, ED.WaD.style.rotate = `${aD}rad`)
      }
    }
    var iT = aD(43152),
      zT = aD(43155);
    const fT = 20 * Math.PI / 180,
      lT = new Map,
      hT = 25 * Math.PI / 180,
      YT = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        WaD: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let UT = null,
      pT = null,
      gT = [];

    function ZT(DD) {
      const ED = "combat" === DD.kind || "explosion" === DD.kind,
        aD = null !== pT && null !== DD.writtenAngle && function(DD, ED, aD, cD) {
          const mD = ED.width / 3.8,
            kD = (cD ? .7 : .35) * mD + 1,
            TD = (cD ? .175 : .1) * mD + 1,
            vD = ED.width / 2 - TD,
            nD = Math.sin(DD),
            sD = Math.cos(DD),
            ID = ED.left + ED.width / 2 + nD * vD,
            uD = ED.top + ED.height / 2 - sD * vD,
            yD = Math.abs(sD) * kD + Math.abs(nD) * TD,
            SD = Math.abs(nD) * kD + Math.abs(sD) * TD;
          return aD.some((DD => ID + yD > DD.left - 2 && ID - yD < DD.right + 2 && uD + SD > DD.top - 2 && uD - SD < DD.bottom + 2))
        }(DD.writtenAngle, pT, gT, ED);
      aD !== DD.away && DD.WaD && (DD.away = aD, DD.WaD.classList.toggle("SoundCueAway", aD))
    }
    let OT = 0;

    function dT(DD) {
      var ED;
      clearTimeout(DD.timeout), null === (ED = DD.fade) || void 0 === ED || ED.cancel(), DD.fade = null, DD.kind = null, DD.writtenAngle = null, DD.away = !1, DD.WaD && (DD.WaD.className = "SoundCue SoundCueIdle", DD.WaD.style.rotate = "")
    }

    function Dv(DD, ED) {
      var aD, cD, mD;
      const kD = performance.now();
      if (Math.abs((0, iT.A)(OT, ED)) < fT || kD - (null !== (aD = lT.get(DD)) && void 0 !== aD ? aD : -1 / 0) < 250) return;
      lT.set(DD, kD), null === (cD = UT) || void 0 === cD || cD();
      const TD = function(DD, ED) {
          const aD = YT.find((aD => aD.kind === DD && Math.abs((0, iT.A)(aD.direction, ED)) < hT));
          if (aD) return aD;
          return YT.find((DD => null === DD.kind)) || YT.reduce(((DD, ED) => ED.shownAt < DD.shownAt ? ED : DD))
        }(DD, ED),
        vD = TD.WaD;
      vD && (clearTimeout(TD.timeout), null === (mD = TD.fade) || void 0 === mD || mD.cancel(), TD.kind = DD, TD.direction = ED, TD.shownAt = kD, vD.className = `SoundCue SoundCue-${DD}`, TD.away = !1, Ev(TD, OT), ZT(TD), TD.fade = vD.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), TD.timeout = setTimeout((() => {
        dT(TD)
      }), 1200))
    }

    function Ev(DD, ED) {
      const aD = DD.direction - ED;
      aD !== DD.writtenAngle && DD.WaD && (DD.writtenAngle = aD, DD.WaD.style.rotate = `${aD}rad`, ZT(DD))
    }

    function av(DD) {
      OT = DD;
      for (const ED of YT) null !== ED.kind && Ev(ED, DD)
    }
    const cv = (0, kD.memo)((function() {
        const DD = (0, kD.useRef)(null);
        return (0, kD.useEffect)((() => {
          const ED = DD.current,
            aD = () => {
              const {
                anywhere: DD,
                boxes: aD
              } = (0, Im.d)();
              ED.classList.toggle("SoundDirectionsHidden", DD), pT = ED.getBoundingClientRect(), gT = aD;
              for (const ED of YT) ZT(ED)
            };
          let cD = 0;
          const mD = () => {
            cancelAnimationFrame(cD), cD = requestAnimationFrame((() => {
              cD = requestAnimationFrame(aD)
            }))
          };
          aD(), UT = aD, window.addEventListener("resize", mD);
          const kD = (0, Im.i)(aD),
            TD = new ResizeObserver(aD);
          return TD.observe(ED), () => {
            TD.disconnect(), kD(), window.removeEventListener("resize", mD), cancelAnimationFrame(cD), UT = null, pT = null, gT = []
          }
        }), []), (0, kD.useEffect)((() => {
          const DD = (0, zk.d)("turnSoundCues", av),
            ED = (0, zT.b)(Dv);
          return () => {
            ED(), DD(), YT.forEach(dT), lT.clear()
          }
        }), []), (0, uD.jsx)("div", {
          ref: DD,
          className: "SoundDirections",
          children: YT.map(((DD, ED) => (0, uD.jsx)("div", {
            ref: ED => {
              DD.WaD = ED
            },
            className: "SoundCue SoundCueIdle"
          }, ED)))
        })
      })),
      mv = (0, kD.memo)((function() {
        const {
          clientEscMenuOptions: DD
        } = (0, bD.n)(["clientEscMenuOptions"]);
        return DD.showSoundDirections ? (0, uD.jsxs)(uD.Fragment, {
          children: [(0, uD.jsx)(cv, {}), (0, uD.jsx)(kv, {})]
        }) : null
      })),
      kv = (0, kD.memo)((function() {
        const [DD, ED] = (0, kD.useState)((() => {
          var DD;
          return null === (DD = CD.gameBridge.latest("localPlayerAlive")) || void 0 === DD || DD
        }));
        return (0, YD.e)("localPlayerAliveSet", ED), (0, Im.h)(!DD), null
      }));
    var Tv = aD(42402);
    const vv = (0, kD.memo)((function() {
      const {
        clientEscMenuOptions: DD
      } = (0, bD.n)(["clientEscMenuOptions"]), ED = DD.showTeamSymbols;
      return (0, kD.useEffect)((() => {
        (0, Tv.e)(ED)
      }), [ED]), null
    }));
    var nv = aD(7110),
      sv = aD(43161),
      Iv = aD(1656);
    const uv = {},
      yv = (0, kD.memo)((function() {
        const DD = (0, kD.useRef)({}),
          [, ED] = (0, kD.useReducer)((DD => DD + 1), 0);
        (0, sD.e)("setDirectionArrow", (aD => {
          let {
            id: cD,
            position: mD,
            style: kD,
            text: TD,
            PD: vD
          } = aD;
          const nD = DD.current,
            sD = kD || uv,
            ID = TD,
            uD = nD[cD];
          if (!uD) return nD[cD] = {
            position: mD,
            style: sD,
            text: ID,
            shouldShowDistance: vD,
            WaD: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void ED();
          const yD = !ym()(uD.style, sD) || !ym()(uD.text, ID) || uD.shouldShowDistance !== vD;
          uD.position = mD, uD.style = sD, uD.text = ID, uD.shouldShowDistance = vD, yD && ED()
        })), (0, sD.e)("clearDirectionArrow", (aD => {
          let {
            id: cD
          } = aD;
          const mD = DD.current;
          if (null === cD)
            for (const DD in mD) delete mD[DD];
          else delete mD[cD];
          ED()
        })), (0, kD.useEffect)((() => {
          const ED = DD.current,
            aD = (0, Iv.pb)((() => {
              ! function(DD) {
                const ED = CD.gameBridge.lookup("localPos", null),
                  aD = nv.e - Sv,
                  cD = (0, nv.l)() - Sv;
                for (const mD in DD) {
                  const kD = DD[mD];
                  if (!kD.WaD) continue;
                  const TD = CD.gameBridge.lookup("screenPos", kD.position),
                    vD = TD.x - 50,
                    nD = TD.y - 50;
                  TD.x === kD.lastScreenX && TD.y === kD.lastScreenY || (kD.lastScreenX = TD.x, kD.lastScreenY = TD.y, kD.WaD.style.translate = `${TD.x}vw ${TD.y}vh`, kD.chevronElement && (kD.chevronElement.style.rotate = `${fD.c.fastATan2(nD,vD)}rad`));
                  const sD = Math.abs(vD) < aD && Math.abs(nD) < cD;
                  if (sD !== kD.onScreen && (kD.onScreen = sD, kD.WaD.classList.toggle("DirectionArrowOnScreen", sD)), kD.shouldShowDistance && kD.distanceElement) {
                    const DD = kD.position[0] - ED[0],
                      aD = kD.position[1] - ED[1],
                      cD = kD.position[2] - ED[2],
                      mD = Math.round(Math.sqrt(DD * DD + aD * aD + cD * cD));
                    (-1 === kD.lastRenderedDist || (0, sv.c)(mD, kD.lastRenderedDist, kD.lastDistUpdateTime)) && (kD.distanceElement.textContent = `${mD}m`, kD.lastRenderedDist = mD, kD.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(ED)
            }));
          return () => {
            aD();
            for (const DD in ED) delete ED[DD]
          }
        }), []);
        const aD = DD.current;
        return (0, uD.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(aD).map((DD => {
            var ED;
            let [cD, mD] = DD;
            const kD = null !== (ED = (0, lD.rc)(mD.style)) && void 0 !== ED ? ED : "#ffffff";
            return (0, uD.jsxs)("div", {
              ref: DD => {
                aD[cD] && (aD[cD].WaD = DD)
              },
              className: "DirectionArrow",
              style: {
                fontSize: mD.style.fontSize,
                opacity: mD.style.opacity
              },
              children: [(0, uD.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: DD => {
                  aD[cD] && (aD[cD].chevronElement = DD)
                },
                children: [(0, uD.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, uD.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, uD.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, uD.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, uD.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: kD
                    }
                  }), (0, uD.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: kD
                    }
                  })]
                })]
              }), (0, uD.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: kD,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${kD}`
                }
              }), mD.text && (0, uD.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: kD,
                  fontWeight: mD.style.fontWeight,
                  fontStyle: mD.style.fontStyle
                },
                children: (0, uD.jsx)(ID.c, {
                  text: mD.text
                })
              }), mD.shouldShowDistance && (0, uD.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: DD => {
                  aD[cD] && (aD[cD].distanceElement = DD)
                },
                style: {
                  color: kD,
                  fontWeight: mD.style.fontWeight,
                  fontStyle: mD.style.fontStyle
                }
              })]
            }, cD)
          }))
        })
      })),
      Sv = .5;
    const Cv = (0, kD.memo)((function(DD) {
        let {
          isTouchScreen: ED
        } = DD;
        return (0, uD.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, uD.jsx)(ev, {}), ED && (0, uD.jsx)(Yc, {})]
        })
      })),
      Fv = {
        readyForNext: 0,
        running: 1
      },
      jv = 50;

    function Vv(DD) {
      console.assert(DD.state.current === Fv.readyForNext);
      const ED = DD.queue.current,
        aD = DD.foreground.current;
      if (ED.length > 0 && aD) {
        const {
          toFraction: cD,
          toDuration: mD
        } = ED.shift();
        DD.state.current = Fv.running, aD.style.transition = `transform ${Math.max(mD-jv,0)}ms linear`, aD.classList.remove("Complete"), DD.timeout.current = setTimeout((() => {
          aD.style.transform = `scaleX(${cD})`, DD.timeout.current = setTimeout((() => {
            1 === cD && aD.classList.add("Complete"), DD.state.current = Fv.readyForNext, Vv(DD)
          }), Math.max(mD - jv, 0))
        }), jv)
      }
    }

    function ev() {
      const DD = (0, kD.useRef)([]),
        ED = (0, kD.useRef)(Fv.readyForNext),
        aD = (0, kD.useRef)(void 0),
        cD = (0, kD.useRef)(null),
        mD = (0, kD.useRef)({
          queue: DD,
          state: ED,
          timeout: aD,
          foreground: cD
        }),
        TD = (0, WD.h)("showProgressBar");
      if ((0, kD.useLayoutEffect)((() => (TD && ED.current === Fv.readyForNext && Vv(mD.current), () => {
          ED.current = Fv.readyForNext, clearTimeout(aD.current), TD && (DD.current.length = 0)
        })), [TD]), (0, kD.useEffect)((() => (0, IT.m)((() => {
          clearTimeout(aD.current), ED.current = Fv.readyForNext, DD.current.length = 0;
          const mD = cD.current;
          mD && (mD.style.transition = "none", mD.style.transform = "scaleX(0)", mD.classList.remove("Complete"))
        }))), []), (0, sD.e)("progressBarUpdate", (aD => {
          let {
            toFraction: cD,
            toDuration: kD
          } = aD;
          DD.current.push({
            toFraction: cD,
            toDuration: kD
          }), ED.current === Fv.readyForNext && Vv(mD.current)
        })), !TD) return null;
      return (0, uD.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, uD.jsx)("div", {
          className: "ProgressBarForeground",
          ref: cD,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    const bv = /[([]you[)\]]/i,
      Wv = /^\s*(\d+[.)]|#\d+|\ud83e\udd47|\ud83e\udd48|\ud83e\udd49|\ud83c\udfc5)/u,
      wv = /^[\s>\xb7\u2022]/,
      Mv = /^\s*(\.{3}|\u2026)\s*$/,
      Av = /[\p{L}\p{N}_]/u,
      Pv = /[+-]?\d+(?:[.,:/]\d+)*/g,
      Nv = /^\d+$/,
      Gv = /^\d{1,3}(:[0-5]\d){1,2}$/;

    function tv() {
      return {
        said: [],
        counts: new Map
      }
    }

    function Kv(DD) {
      return "object" === typeof DD && null !== DD && ("entityName" in DD || "translationKey" in DD)
    }

    function Hv(DD) {
      if ("string" === typeof DD || Kv(DD)) return DD;
      if ("object" !== typeof DD || null === DD) return "";
      if ((0, lD.Lb)(DD) || (0, lD.Hb)(DD) || "icon" in DD || "item" in DD) return null;
      const ED = DD.str;
      return "string" === typeof ED || Kv(ED) ? ED : ""
    }

    function Qv(DD) {
      const ED = Hv(DD);
      return "string" === typeof ED ? ED : null
    }

    function rv(DD) {
      var ED;
      const aD = Hv(DD);
      if (null === aD || "string" === typeof aD) return [];
      if ("entityName" in aD) return [aD.entityName];
      return ("translationKey" in aD ? Object.values(null !== (ED = aD.params) && void 0 !== ED ? ED : {}) : []).flatMap((DD => "object" === typeof DD && null !== DD && "entityName" in DD ? [DD.entityName] : []))
    }

    function qv(DD) {
      return DD.map((DD => {
        var ED;
        const aD = Hv(DD);
        if ("string" === typeof aD) return aD;
        return ` ${(Kv(aD)&&"translationKey"in aD?Object.values(null!==(ED=aD.params)&&void 0!==ED?ED:{}):[]).filter((DD=>"object"!==typeof DD)).join(" ")} `
      })).join("")
    }

    function Bv(DD) {
      return [...DD.matchAll(Pv)].map((ED => {
        var aD;
        const [cD] = ED, mD = null !== (aD = ED.index) && void 0 !== aD ? aD : 0;
        return {
          number: cD,
          rest: DD.slice(0, mD) + "\ue000" + DD.slice(mD + cD.length)
        }
      }))
    }

    function Jv(DD) {
      return Gv.test(DD) ? DD.split(":").reduce(((DD, ED) => 60 * DD + Number(ED)), 0) : Nv.test(DD) ? Number(DD) : NaN
    }

    function Rv(DD, ED) {
      const aD = new Map;
      ED.forEach(((ED, cD) => {
        const mD = void 0 === DD.said[cD] || DD.said[cD] === ED ? [] : Bv(DD.said[cD]);
        Bv(ED).forEach(((ED, cD) => {
          var kD;
          let {
            number: TD,
            rest: vD
          } = ED;
          const nD = (null === (kD = mD[cD]) || void 0 === kD ? void 0 : kD.rest) === vD ? Jv(TD) - Jv(mD[cD].number) : 0,
            sD = -1 === nD ? "down" : 1 === nD ? "up" : DD.counts.get(vD);
          sD && aD.set(vD, sD)
        }))
      })), DD.said = ED, DD.counts = aD
    }
    const Xv = /\bunranked\b/i;

    function ov(DD) {
      return "object" === typeof DD && null !== DD && "icon" in DD && "string" === typeof DD.icon ? DD.icon : null
    }

    function Lv(DD) {
      var ED;
      const [aD, cD, mD] = DD, kD = ov(mD);
      if (null === kD || 0 === rv(aD).length || "-" !== (null === (ED = Qv(cD)) || void 0 === ED ? void 0 : ED.trim())) return {};
      const TD = "Damage Reduction" === kD && Xv.test(qv(DD.slice(3)));
      return {
        hasRank: !0,
        ...TD && {
          isUnranked: TD
        }
      }
    }

    function xv(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tv();
      const cD = function(DD) {
        const ED = [
          []
        ];
        for (const aD of DD) {
          const DD = Qv(aD);
          if (null === DD || !DD.includes("\n")) {
            ED[ED.length - 1].push(aD);
            continue
          }
          const cD = DD.split("\n");
          if (ED.length + cD.length > 200) return null;
          const mD = "string" === typeof aD ? null : aD;
          cD.forEach(((DD, aD) => {
            var kD;
            const TD = aD === cD.length - 1,
              vD = TD ? DD : `${DD}\n`;
            ("" !== vD || null !== mD && void 0 !== mD && null !== (kD = mD.style) && void 0 !== kD && kD.fontSize) && ED[ED.length - 1].push(mD ? {
              ...mD,
              str: vD
            } : vD), TD || ED.push([])
          }))
        }
        return ED[ED.length - 1].every((DD => "" === Qv(DD))) && ED.pop(), ED
      }(DD);
      if (!cD) return Rv(aD, []), [{
        kind: "text",
        pieces: DD
      }];
      const mD = cD.map((DD => DD.flatMap(rv))),
        kD = cD.map((DD => DD.every((DD => {
          var ED;
          return "" === (null === (ED = Qv(DD)) || void 0 === ED ? void 0 : ED.trim())
        })))),
        TD = cD.map(qv),
        vD = TD.map((DD => ED.some((ED => function(DD, ED) {
          for (let mD = DD.indexOf(ED); - 1 !== mD && "" !== ED; mD = DD.indexOf(ED, mD + 1)) {
            var aD, cD;
            if (!Av.test(null !== (aD = DD[mD - 1]) && void 0 !== aD ? aD : "") && !Av.test(null !== (cD = DD[mD + ED.length]) && void 0 !== cD ? cD : "")) return !0
          }
          return !1
        }(DD, ED))))),
        nD = mD.findIndex((DD => DD.length > 0)),
        sD = cD.map(((DD, ED) => {
          var aD, cD;
          return !kD[ED] && 0 === mD[ED].length && (null !== (aD = null === (cD = mD[ED + 1]) || void 0 === cD ? void 0 : cD.length) && void 0 !== aD ? aD : 0) > 0 && (ED < nD || kD[ED - 1])
        })),
        ID = sD.indexOf(!0) === sD.lastIndexOf(!0),
        uD = sD.map(((DD, ED) => DD && !(ID && vD[ED]))),
        yD = TD.map(((DD, aD) => !uD[aD] && (bv.test(DD) || ED.some((DD => mD[aD].includes(DD)))))),
        SD = yD.includes(!0) ? yD : vD.map(((DD, ED) => DD && !uD[ED])),
        CD = cD.map(((DD, ED) => `${TD[ED]}\n${function(DD){return DD.flatMap((DD=>{const ED=Hv(DD);return Kv(ED)&&"translationKey"in ED?[ED.translationKey]:[]})).join(" ")}(DD)}`));
      Rv(aD, CD);
      const FD = CD.map(((DD, ED) => SD[ED] || mD[ED].length > 0 || Wv.test(DD) ? 0 : function(DD, ED) {
          let {
            counts: aD
          } = ED;
          const cD = Bv(DD).map((DD => {
            let {
              number: ED,
              rest: cD
            } = DD;
            return Gv.test(ED) ? "up" === aD.get(cD) ? 0 : /\([^)]*\uE000[^(]*\)/.test(cD) ? 2 : 3 : "down" === aD.get(cD) ? 1 : 0
          }));
          return Math.max(0, ...cD)
        }(DD, aD))),
        jD = Math.max(...FD),
        VD = jD > 0 ? FD.indexOf(jD) : -1,
        {
          own: eD,
          title: bD,
          needs: WD
        } = function(DD, ED, aD, cD, mD, kD) {
          const TD = DD.map((DD => DD.find((DD => "" !== Qv(DD))))),
            vD = TD.map(((DD, cD) => {
              var mD;
              return !aD[cD] && void 0 !== DD && (Wv.test(ED[cD]) || wv.test(null !== (mD = Qv(DD)) && void 0 !== mD ? mD : ""))
            })),
            nD = TD.map(((DD, ED) => {
              const aD = void 0 === DD ? "" : Hv(DD);
              return vD[ED] || Kv(aD) && "entityName" in aD
            }));
          let sD = cD.lastIndexOf(!0),
            ID = sD;
          if (vD[sD])
            for (; vD[ID] || Mv.test(null !== (uD = ED[ID]) && void 0 !== uD ? uD : ""); ID--) {
              var uD;
              sD = cD[ID] ? ID : sD
            } else
              for (; ID >= 0 && !aD[ID] && !mD[ID];) ID--;
          const yD = aD[ID] ? -1 : ID,
            SD = nD.lastIndexOf(!0, ID);
          return !nD[sD] || ID < 0 || -1 === SD ? {
            own: sD,
            title: yD
          } : -1 !== yD ? {
            own: sD,
            title: yD,
            needs: yD === kD ? "clock" : "heading"
          } : kD > SD && kD < sD && ED[sD].trim() !== ED[cD.indexOf(!0)].trim() ? {
            own: sD,
            title: yD,
            needs: "clock"
          } : {
            own: -1,
            title: yD
          }
        }(cD, TD, kD, SD, uD, VD),
        wD = kD.lastIndexOf(!1);
      return cD.map(((DD, ED) => kD[ED] ? {
        kind: ED > 0 && ED < wD && !kD[ED - 1] ? "gap" : "none",
        pieces: DD
      } : ED === eD ? {
        kind: "own",
        ...WD && {
          needs: WD
        },
        ...Lv(DD),
        pieces: DD
      } : {
        kind: uD[ED] ? "heading" : ED === VD ? "clock" : ED === bD ? "heading" : "text",
        ...Lv(DD),
        pieces: DD
      }))
    }

    function iv(DD) {
      const [, ED] = (0, kD.useReducer)((DD => DD + 1), 0);
      return (0, sD.e)(cE.c, ED), (0, kD.useEffect)(ED, [ED]), (0, cE.q)() && null !== DD && function(DD) {
        return 2 === DD.filter((DD => {
          var ED;
          let {
            kind: aD,
            pieces: [cD]
          } = DD;
          return "heading" === aD && (null === (ED = ov(cD)) || void 0 === ED ? void 0 : ED.endsWith(" Bed"))
        })).length && DD.some((DD => {
          let {
            hasRank: ED
          } = DD;
          return ED
        }))
      }(DD)
    }
    var zv = aD(5120);
    const fv = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function lv() {
      const DD = document.documentElement;
      return ac.R.map(CE.y).filter((ED => DD.classList.contains(ED)))
    }

    function hv(DD) {
      const ED = document.documentElement;
      return ED.classList.remove(...DD), () => {
        ED.classList.add(...DD)
      }
    }

    function Yv(DD) {
      const {
        isTouchScreen: ED
      } = (0, bD.n)(["isTouchScreen"]);
      (0, kD.useLayoutEffect)((() => {
        if (!ED) return;
        const aD = DD.current,
          cD = document.querySelector(`.${sk.z}`),
          mD = DD => {
            const ED = () => {
              const ED = DD.querySelector(zv.i),
                cD = lv();
              ED && (0, zv.D)(ED, cD.length > 0, (() => hv(cD)));
              const mD = `${Math.floor(function(DD,ED,aD){const cD=document.documentElement,mD=cD.classList.contains((0,CE.D)("menu")),kD=cD.style.getPropertyValue((0,CE.K)("menu"));if(!mD&&""===kD)return DD.getBoundingClientRect().left;const TD=ED?(0,zv.m)(ED):()=>{},vD=hv(aD);cD.classList.remove((0,CE.D)("menu")),cD.style.removeProperty((0,CE.K)("menu"));const nD=DD.getBoundingClientRect().left;return vD(),TD(),mD&&cD.classList.add((0,CE.D)("menu")),""!==kD&&cD.style.setProperty((0,CE.K)("menu"),kD),nD}(DD,ED,cD)-aD.getBoundingClientRect().left-4)}px`;
              aD.style.getPropertyValue("--InGameHeaderMaxWidth") !== mD && aD.style.setProperty("--InGameHeaderMaxWidth", mD)
            };
            ED();
            const mD = new ResizeObserver(ED);
            mD.observe(DD), mD.observe(cD), window.addEventListener("resize", ED);
            const kD = () => fv.map((DD => document.documentElement.style.getPropertyValue(DD))).join();
            let TD = kD();
            const vD = new MutationObserver((() => {
              const DD = kD();
              DD !== TD && (TD = DD, ED())
            }));
            vD.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const nD = (0, SD.m)(CE.f, ED),
              sD = new MutationObserver((() => {
                (function(DD) {
                  if (lv().length > 0) return !0;
                  const ED = DD.querySelector(zv.i);
                  return null !== ED && (0, zv.t)(ED)
                })(DD) && ED()
              }));
            return sD.observe(DD, {
              childList: !0,
              subtree: !0
            }), () => {
              mD.disconnect(), vD.disconnect(), sD.disconnect(), nD(), window.removeEventListener("resize", ED);
              const aD = DD.querySelector(zv.i);
              aD && (0, zv.m)(aD)
            }
          },
          kD = () => cD.querySelector(".TopRightIconsContainer"),
          TD = kD();
        let vD;
        if (TD) vD = mD(TD);
        else {
          const DD = new MutationObserver((() => {
            const ED = kD();
            ED && (DD.disconnect(), vD = mD(ED))
          }));
          DD.observe(cD, {
            childList: !0,
            subtree: !0
          }), vD = () => {
            DD.disconnect()
          }
        }
        return () => {
          vD(), aD.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [ED, DD])
    }
    var Uv = aD(4130),
      pv = aD(7310),
      gv = aD(2062),
      Zv = aD(2246),
      Ov = aD(2255),
      dv = aD(1456),
      Dn = aD(4048),
      En = aD(1877);
    const an = 2e4,
      cn = 6e5,
      mn = new Set;

    function kn() {
      const {
        gameEntrySource: DD,
        loadingOverlayVisible: ED
      } = (0, bD.n)(["gameEntrySource", "loadingOverlayVisible"]), aD = (0, YD.h)("connectedGame", (DD => (0, Dn.j)(DD) ? DD.lobbyName : null)), cD = (0, YD.j)("localPlayerAlive"), TD = (0, YD.h)("players", (DD => null !== DD.localId && void 0 !== DD.byId[DD.localId])), [vD, nD] = (0, kD.useState)(null);
      return !ED && cD && TD && null !== aD && vD !== aD && nD(aD), (0, kD.useEffect)((() => {
        if (!(0, Dn.k)(DD) || null === vD || vD !== aD || mn.has(vD)) return;
        const ED = setTimeout((() => {
          mn.add(vD), async function(DD) {
            const ED = await dv.userContextManager.getCurrentUserContext();
            let aD;
            try {
              aD = (await gv.b.getWorldOwnerFriendOffer(ED)).owner
            } catch (kD) {
              return void console.warn("Couldn't ask who owns this world", kD)
            }
            if (!aD || (0, Dn.p)(aD.name, Date.now())) return;
            const cD = aD;
            ! function(DD, ED) {
              const aD = Date.now() + cn;
              let cD = Date.now(),
                mD = 0;
              const kD = () => {
                const TD = Date.now(),
                  vD = CD.gameBridge.latest("connectedGame");
                vD.lobbyName !== DD || TD > aD || (null === vD.websocketUrl ? cD = 1 / 0 : cD === 1 / 0 && !bD.d.get("loadingOverlayVisible") && CD.gameBridge.latest("localPlayerAlive") && (cD = TD + an), mD = TD < cD || !CD.gameBridge.latest("localPlayerAlive") || bD.d.get("isUiHidden") || bD.d.get("isUiHiddenByCamera") || (0, tD.isTypingInInput)() || bD.d.get("loadingOverlayVisible") || (0, va.t)() || (0, Uv.g)() || (0, En.o)() ? 0 : mD + 1, mD >= 2 ? ED() : setTimeout(kD, 500))
              };
              kD()
            }(DD, (() => {
              (0, Dn.g)(Zv.b.getSocialState().friends, cD.name) || ((0, Dn.m)(cD.name, Date.now()), Ov.h.showWorldOwnerOffer(cD), (0, mD.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(vD).catch((DD => {
            console.error("Failed to offer the world's owner as a friend", DD)
          }))
        }), an);
        return () => {
          clearTimeout(ED)
        }
      }), [DD, vD, aD]), null
    }
    var Tn = aD(5583),
      vn = aD(785),
      nn = aD(3087),
      sn = aD(43168),
      In = aD(5273),
      un = aD(4125),
      yn = aD(4792);
    const Sn = "dailyDropInGameAnnounced";
    let Cn = null,
      Fn = !1;

    function jn() {
      const {
        userContext: DD
      } = (0, Ym.d)(), ED = (0, kD.useRef)(DD);
      ED.current = DD;
      const {
        health: aD,
        shield: cD
      } = (0, YD.j)("health");
      return Vn(aD), Vn(cD), (0, sn.b)((() => {
        (0, un.t)(Date.now())
      })), (0, kD.useEffect)((() => {
        let DD = 0;
        const aD = setInterval((() => {
          const aD = Date.now();
          "inGame" === bD.d.get("gameState") && CD.gameBridge.latest("localPlayerAlive") && !bD.d.get("loadingOverlayVisible") && !document.hidden && (0, un.e)(1e3);
          const cD = (0, un.l)();
          cD >= 18e4 && !Fn && (Fn = !0, async function(DD) {
            var ED;
            return {
              signIn: !DD.isLoggedIn() && (0, yn.b)().length > 0 && await (0, nn.g)(),
              dailyDrop: "ready" === (null === (ED = (0, In.j)(DD.dailyDrop, (0, gm.A)())) || void 0 === ED ? void 0 : ED.kind)
            }
          }(ED.current).then((DD => {
            Cn = DD, DD.dailyDrop && (0, vn.e)("daily_drop_ingame_v1") && ((0, vn.g)("daily_drop_ingame_v1"), (0, Tn.reportAbTestClick)("daily_drop_ingame_v1", "prompt.exposed", "daily_drop_ingame_v1"))
          }), (DD => {
            console.error("Couldn't read who the in-game prompts may ask", DD)
          }))), DD = (0, un.q)(aD) ? 0 : DD + 1, DD >= 2 && function(DD, ED) {
            var aD;
            if (null === Cn || (0, un.m)()) return;
            const cD = DD.dailyDrop;
            if (null !== cD && Cn.dailyDrop && "toast" === vn.b.daily_drop_ingame_v1 && ED >= 18e4 && "ready" === (null === (aD = (0, In.j)(cD, (0, gm.A)())) || void 0 === aD ? void 0 : aD.kind) && wD.h.getItem(Sn) !== cD.collected.length && (0, un.k)()) return wD.h.setItem(Sn, cD.collected.length), (0, In.m)("daily_drop.shown", "toast"), void Ov.h.showInGamePrompt("dailyDrop");
            ED >= 12e5 && Cn.signIn && !DD.isLoggedIn() && (0, un.h)("signIn") && Ov.h.showInGamePrompt("signIn")
          }(ED.current, cD)
        }), 1e3);
        return () => {
          clearInterval(aD)
        }
      }), []), null
    }

    function Vn(DD) {
      const ED = (0, kD.useRef)(null),
        aD = !(0, IT.e)();
      (0, kD.useEffect)((() => (0, IT.m)((() => {
        ED.current = null
      }))), []), (0, kD.useEffect)((() => {
        var cD;
        aD && null !== DD && !0 === (null === (cD = ED.current) || void 0 === cD ? void 0 : cD.own) && DD < ED.current.value && (0, un.t)(Date.now()), ED.current = null === DD ? null : {
          value: DD,
          own: aD
        }
      }), [DD, aD])
    }
    var en = aD(2904);
    const bn = (0, kD.memo)((function(DD) {
        let {
          durationMs: ED,
          endsAtMs: aD
        } = DD;
        const [, cD] = (0, kD.useReducer)((DD => DD + 1), 0), mD = null === aD ? ED : Math.max(aD - Date.now(), 0);
        return (0, kD.useEffect)((() => {
          if (null === aD || mD <= 0) return;
          const DD = setTimeout(cD, mD - 1e3 * (Math.ceil(mD / 1e3) - 1));
          return () => {
            clearTimeout(DD)
          }
        })), (0, uD.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, fD.W)(mD)
        })
      })),
      Wn = (0, kD.memo)((function() {
        const DD = (0, YD.j)("localEffects");
        return (0, uD.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(DD).map((DD => {
            let [ED, {
              icon: aD,
              displayName: cD,
              durationMs: mD,
              endsAtMs: kD,
              level: TD
            }] = DD;
            return (0, uD.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, uD.jsx)(en.b, {
                icon: aD,
                className: "EffectInfoIcon"
              }), (0, uD.jsxs)("div", {
                className: vD()("EffectInfoRightSide", {
                  Untimed: null === mD
                }),
                children: [(0, uD.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, uD.jsx)(ID.c, {
                    text: null !== cD && void 0 !== cD ? cD : ED,
                    className: "EffectInfoName SmallTextBold"
                  }), TD > 1 && (0, uD.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, fD.F)(TD)
                  })]
                }), null !== mD && (0, uD.jsx)(bn, {
                  durationMs: mD,
                  endsAtMs: kD
                })]
              })]
            }, ED)
          })), (0, uD.jsx)(Wm.b, {
            placement: "bottomLeft"
          })]
        })
      }));
    var wn = aD(3016),
      Mn = aD(7705);

    function An(DD) {
      let {
        className: ED,
        style: aD,
        vw: cD,
        maxPx: mD,
        children: kD
      } = DD;
      console.assert("number" === typeof cD && "number" === typeof mD, "vw and maxPx passed to Text must be numbers");
      const TD = window.innerWidth * (cD / 100) > mD ? `${mD}px` : `${cD}vw`;
      return (0, uD.jsx)("div", {
        className: ED,
        style: {
          ...aD,
          fontSize: TD
        },
        children: kD
      })
    }
    var Pn = aD(43171);

    function Nn(DD) {
      let {
        tasks: ED,
        lastDisplayedTasks: aD
      } = DD;
      return (0, uD.jsx)(uD.Fragment, {
        children: Object.keys(ED).map((DD => (0, uD.jsx)(Gn, {
          task: ED[DD],
          lastDisplayedAs: aD[DD]
        }, ED[DD].text)))
      })
    }

    function Gn(DD) {
      let {
        task: ED,
        lastDisplayedAs: aD
      } = DD;
      const [cD, mD] = (0, kD.useState)(null !== aD && void 0 !== aD && aD.progress ? aD.progress / ED.goal : 0), [TD, vD] = (0, kD.useState)(!1), [nD, sD] = (0, kD.useState)(ED.claimed || !1);
      return (0, kD.useEffect)((() => {
        mD(ED.progress / ED.goal)
      }), [ED.progress, ED.goal]), nD ? null : (0, uD.jsxs)("div", {
        className: "Task",
        children: [(0, uD.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, uD.jsx)(An, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: ED.text
          })
        }), ED.progress < ED.goal ? (0, uD.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== cD ? (0, uD.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * cD + "%"
            }
          }) : null, (0, uD.jsx)("div", {
            className: "TaskProgressText",
            children: `${ED.progress}/${ED.goal}`
          })]
        }) : (0, uD.jsx)(Hm.m, {
          className: "ClaimRewardButton",
          onClick: () => {
            vD(!0)
          },
          children: (0, uD.jsx)(An, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), TD ? (0, uD.jsx)(tn, {
          task: ED,
          close: () => {
            ED.claimed = !0, sD(!0), vD(!1)
          }
        }) : null]
      })
    }

    function tn(DD) {
      let {
        task: ED,
        close: aD
      } = DD;
      const [cD, mD] = (0, kD.useState)({}), [TD, vD] = (0, kD.useState)("closed");
      (0, kD.useEffect)((() => {
        let DD;
        return "animStart" === TD && (DD = setTimeout((() => {
          vD("animEnd")
        }), 700)), () => {
          clearTimeout(DD)
        }
      }), [TD]), (0, Pn.b)((() => {
        CD.gameBridge.send("completeTask", ED.text)
      }));
      const nD = (0, WD.l)("currencyAmounts");
      return (0, uD.jsxs)("div", {
        className: "RewardBackground",
        "data-click-sound": "animStart" === TD ? "off" : "on",
        onClick: () => {
          if ("animEnd" === TD)
            if (0 === ED.rewards.length) aD(), CD.gameBridge.send("completeTask", ED.text);
            else {
              const DD = {
                ...Bm.e.get("currencyAmounts")
              };
              for (const ED in cD) DD[ED] = {
                ...DD[ED],
                amount: DD[ED].amount + cD[ED]
              };
              Bm.e.apply({
                currencyAmounts: DD
              }), vD("closed")
            }
          else "closed" === TD && (mD(ED.rewards.pop()), vD("animStart"))
        },
        children: [(0, uD.jsx)("img", {
          className: "Chest",
          alt: "closed" !== TD ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==TD?"open":"closed"}.png`
        }), (0, uD.jsx)("div", {
          className: "Rewards",
          children: "closed" !== TD ? Object.keys(cD).map((DD => {
            const ED = null === nD || void 0 === nD ? void 0 : nD[DD];
            return !ED || ED.hidden ? null : (0, uD.jsxs)("div", {
              className: "Reward",
              children: [(0, uD.jsx)(JD.e, {
                name: ED.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: ED.iconColour
                }
              }), (0, uD.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === TD ? 0 : cD[DD]
              })]
            }, DD)
          })) : null
        }), "animStart" === TD ? (0, uD.jsx)(Kn, {}) : null, (0, uD.jsx)("div", {
          className: "ChestsLeft",
          children: ED.rewards.length
        })]
      })
    }

    function Kn() {
      const [DD, ED] = (0, kD.useState)(0);
      (0, kD.useEffect)((() => {
        ED(1)
      }), []);
      return (0, uD.jsx)(uD.Fragment, {
        children: Array.from({
          length: 40
        }).map(((ED, aD) => (0, uD.jsx)(JD.e, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * DD * Math.cos(aD / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * DD * Math.sin(aD / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === DD ? 1 : 0
          }
        }, aD)))
      })
    }

    function Hn() {
      setTimeout((() => {
        const DD = new Image,
          ED = new Image;
        DD.src = "/textures/miscImages/Treasure Chest open.png", ED.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    bD.d.get("requiredLibrariesLoaded") ? Hn() : SD.l.subscribe("requiredLibrariesLoaded", Hn);
    var Qn = aD(6082),
      rn = aD(2025);

    function qn(DD) {
      var ED, aD;
      let {
        byId: cD,
        localId: mD
      } = DD;
      return null === mD ? null : null !== (ED = null === (aD = cD[mD]) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : null
    }

    function Bn(DD) {
      let {
        lbStats: ED,
        storedState: aD = {}
      } = DD;
      const {
        userContext: cD
      } = (0, Ym.d)(), mD = (0, YD.h)("players", qn), [TD, vD] = (0, kD.useState)(aD.selectedCat || (null === ED || void 0 === ED ? void 0 : ED[0]) || null), [nD, yD] = (0, kD.useState)(aD.selectedTimeframe || "Today"), [SD, FD] = (0, kD.useState)(null);
      (0, kD.useEffect)((() => {
        null === TD && null !== ED && ED.length > 0 && vD(ED[0])
      }), [ED, TD]);
      const [jD, VD] = (0, kD.useState)(aD.seeingTop || !1), [eD, bD] = (0, kD.useState)(!1), WD = (0, kD.useRef)(null), wD = (0, kD.useCallback)((() => {
        null !== TD && null !== nD && (WD.current = {
          category: TD.value,
          timeframe: nD,
          seeTop: jD
        }, CD.gameBridge.send("requestLeaderboard", {
          category: TD.value,
          timeframe: nD,
          seeTop: jD
        }), AD(!0), tD && KD(null))
      }), [TD, nD, aD, jD]);
      (0, kD.useEffect)((() => {
        wD(), aD.selectedCat = TD, aD.selectedTimeframe = nD, aD.seeingTop = jD
      }), [TD, nD, aD, jD, wD]), (0, kD.useEffect)((() => {
        if ((null === SD || void 0 === SD ? void 0 : SD.length) > 0)
          if (jD) jD && bD(null === PD(SD));
          else {
            for (const DD of SD)
              if (1 === DD.place) return void bD(!1);
            bD(!0)
          }
      }), [SD, jD]), (0, sD.e)("leaderboardResponse", (DD => {
        let {
          category: ED,
          timeframe: aD,
          seeTop: cD,
          data: mD
        } = DD;
        const kD = WD.current;
        ED === (null === kD || void 0 === kD ? void 0 : kD.category) && aD === kD.timeframe && cD === kD.seeTop && (FD(mD), AD(!1))
      }));
      const [MD, AD] = (0, kD.useState)(!0);

      function PD(DD) {
        const ED = qn(CD.gameBridge.latest("players"));
        for (let aD = 0; aD < DD.length; aD++)
          if (DD[aD].name === ED) return DD[aD].place;
        return null
      }
      const [ND, GD] = (0, kD.useState)(!1), [tD, KD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        if (SD && !ND) {
          const DD = PD(SD);
          null !== DD && DD < (aD.lastSeenPlayerPlace || 0) && KD(aD.lastSeenPlayerPlace - DD), GD(!0)
        }
      }), [SD, aD, ND]), (0, kD.useEffect)((() => () => {
        (null === SD || void 0 === SD ? void 0 : SD.length) > 0 && (aD.lastSeenPlayerPlace = PD(SD))
      }), [SD, aD]), cD.isLoggedIn() ? (0, uD.jsxs)(uD.Fragment, {
        children: [(0, uD.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, uD.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, uD.jsx)(Qn.c, {
              options: ED,
              value: TD,
              onChange: DD => {
                vD(DD)
              }
            })
          }), (0, uD.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, uD.jsx)(Qn.c, {
              options: fD.Bc,
              value: nD,
              onChange: DD => {
                yD(DD.label)
              }
            })
          }), eD ? (0, uD.jsx)("div", {
            className: "SeeTopText",
            "data-click-sound": "on",
            onClick: () => {
              VD(!jD)
            },
            children: jD ? "See Yourself" : "See Top"
          }) : null]
        }), (0, uD.jsx)("div", {
          className: "LBTableWrapper",
          children: MD ? (0, uD.jsx)("div", {
            className: "LoaderContainer",
            children: (0, uD.jsx)(rn.c, {})
          }) : null === tD ? (0, uD.jsxs)("table", {
            className: "LBTable",
            children: [(0, uD.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, uD.jsxs)("tr", {
                children: [(0, uD.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, uD.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, uD.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: TD.label.toUpperCase()
                })]
              })
            }), (0, uD.jsx)("tbody", {
              children: SD.map((DD => (0, uD.jsxs)("tr", {
                className: "LBTableTR " + (DD.name === mD ? "LBTableTRYou" : ""),
                children: [(0, uD.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${DD.place}`
                }), (0, uD.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, uD.jsx)(ID.c, {
                    text: [{
                      entityName: DD.name
                    }]
                  })
                }), (0, uD.jsx)("td", {
                  className: "LBTableTD",
                  children: DD.stat
                })]
              }, DD.place)))
            })]
          }) : (0, uD.jsx)("div", {
            className: "LBIncreaseWrapper",
            "data-click-sound": "on",
            onClick: () => {
              KD(null)
            },
            children: (0, uD.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, uD.jsx)("div", {
                className: "TriangleUp"
              }), (0, uD.jsx)("div", {
                className: "LBIncreaseText",
                children: `${tD} Place${tD>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, uD.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, uD.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, uD.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var Jn = aD(5160);
    const Rn = (0, kD.memo)((function(DD) {
      let {
        show: ED,
        onClose: aD
      } = DD;
      (0, GD.e)();
      const cD = (0, WD.l)("_tasks"),
        mD = (0, WD.l)("_availableLeaderboards"),
        [TD, vD] = (0, kD.useState)({});
      cD && Object.keys(cD).length > 0 && 0 === Object.keys(TD).length && vD(cD);
      const [nD] = (0, kD.useState)({
        tasks: {},
        leaderboard: {}
      }), sD = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!cD && Object.keys(cD).length > 0,
          content: (0, uD.jsx)(Nn, {
            tasks: cD,
            lastDisplayedTasks: TD
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === mD || void 0 === mD ? void 0 : mD.length) > 0,
          content: (0, uD.jsx)(Bn, {
            lbStats: mD,
            storedState: nD.leaderboard
          })
        }
      };

      function ID() {
        for (const DD in sD)
          if (sD[DD].getIsDefined()) return DD;
        return null
      }
      const [yD, SD] = (0, kD.useState)(ID());

      function CD() {
        vD({
          ...cD
        }), aD()
      }(0, kD.useEffect)((() => {
        yD || SD(ID())
      }), [ID()]), (0, Mn.d)(!0, yD && ED), (0, kD.useEffect)((() => {
        ED && !yD && (console.log("CLOSE"), CD())
      }), [ED, yD]);
      const [FD, jD] = (0, kD.useState)(!1);
      return (0, kD.useEffect)((() => {
        ED && yD && !FD && jD(!0)
      }), [ED, FD, yD]), (0, kD.useEffect)((() => {
        !FD && cD && "tasks" !== yD && SD("tasks")
      }), [FD, cD, yD]), (0, uD.jsx)(uD.Fragment, {
        children: yD ? (0, uD.jsx)(rm.c, {
          className: "RetentionFeaturesWrapper",
          show: ED,
          children: (0, uD.jsxs)(Nm.c, {
            close: CD,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, uD.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, uD.jsx)(Ln, {}), (0, uD.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, uD.jsx)(Xn, {
                  setCategory: SD,
                  menuCategories: sD,
                  selectedCat: yD
                }), (0, uD.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: sD[yD].content
                })]
              })]
            }), (0, uD.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: ka.featureFlags.useDiscord && (0, uD.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, uD.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, uD.jsx)(xn, {
                    tasks: cD
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function Xn(DD) {
      let {
        selectedCat: ED,
        setCategory: aD,
        menuCategories: cD
      } = DD;
      return (0, uD.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(cD).map((DD => cD[DD].getIsDefined() ? (0, uD.jsx)(tm.c, {
          level: 2,
          className: "MenuHeaderCategory " + (DD === ED ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          "data-click-sound": "on",
          onClick: () => {
            aD(DD)
          },
          children: cD[DD].Title
        }, DD) : null))
      })
    }

    function Ln() {
      const DD = (0, WD.l)("currencyAmounts");
      return (0, uD.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== DD && void 0 !== DD ? DD : {}).map((ED => {
          const aD = DD[ED];
          return aD.hidden ? null : (0, uD.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, uD.jsx)(JD.e, {
              name: aD.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: aD.iconColour
              }
            }), (0, uD.jsx)("div", {
              className: "UiCurrencyAmount",
              children: aD.amount
            })]
          }, ED)
        }))
      })
    }

    function xn(DD) {
      let {
        tasks: ED
      } = DD;
      return (0, uD.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          wD.h.setItem("DiscordPressed", !0), CD.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, Jn.b)("discord_visit"), "joinDiscord" in ED && SD.l.Ou("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, uD.jsx)(JD.e, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, uD.jsx)(wn.e, {})]
      })
    }
    var zn = aD(39923),
      fn = aD(8726),
      hn = aD(412),
      Yn = aD(734),
      Un = aD(1883),
      pn = aD(4022),
      gn = aD(3217),
      Zn = aD(3320),
      On = aD(2835),
      dn = aD(1572),
      Ds = aD(43177),
      Es = aD(43183),
      as = aD(43191);

    function cs() {
      return (0, uD.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((DD, ED) => (0, uD.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, uD.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, uD.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, uD.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, uD.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, uD.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, ED)))
      })
    }
    var ms = aD(43193),
      ks = aD(43196),
      Ts = aD(3392);

    function vs(DD) {
      let {
        playersHere: ED,
        exclude: aD,
        iK: cD
      } = DD;
      const {
        t: mD
      } = (0, MD.H)(), TD = (0, Ts.h)(Ts.g), [vD, nD] = (0, kD.useState)([]), sD = [], ID = (DD, ED) => {
        const cD = [...aD, ...sD.map((DD => DD.player.name))];
        sD.length < 3 && !(0, Es.m)(cD, DD.name) && sD.push({
          player: DD,
          status: ED
        })
      };
      for (const kD of ED) ID((0, ks.k)(kD.name, kD.cosmetics, kD.ranks), mD("worldSocial:inThisWorld"));
      if ("loaded" === TD.state.status)
        for (const kD of TD.state.recentPlayers) kD.preview.name && !kD.preview.isError && ID({
          ...kD.preview,
          location: {
            status: "offline"
          }
        }, mD("worldSocial:playedWithYou"));
      const yD = DD => {
        nD((ED => [...ED, DD])), cD(DD).finally((() => {
          nD((ED => ED.filter((ED => ED !== DD))))
        }))
      };
      return (0, uD.jsx)(uD.Fragment, {
        children: sD.map(((DD, ED) => {
          let {
            player: aD,
            status: cD
          } = DD;
          return (0, uD.jsx)(ks.h, {
            zIndex: sD.length - ED,
            player: aD,
            status: cD,
            onSendFriendRequest: () => {
              yD(aD.name)
            },
            actions: (0, uD.jsx)(Un.d, {
              tooltipInner: (0, uD.jsx)(uD.Fragment, {
                children: mD("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, uD.jsx)(Hm.h, {
                className: "FriendRequestButton",
                disabled: vD.includes(aD.name),
                ariaLabel: `${mD("recentPlayers:addFriend")} ${aD.name}`,
                onClick: () => {
                  yD(aD.name)
                },
                children: (0, uD.jsx)(JD.e, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${aD.name}`)
        }))
      })
    }
    var ns = aD(43208),
      ss = aD(3237),
      Is = aD(715),
      us = aD(7784);
    const ys = ["auto", "auto_existing"];

    function Ss(DD) {
      return ys.includes(DD)
    }

    function Cs(DD, ED) {
      const aD = (0, Is.fb)(DD);
      return null !== ED && (0, Is.fb)(ED) === aD || (0, us.e)().some((DD => (0, Is.fb)(DD.name) === aD))
    }
    const Fs = new Set;

    function Vs(DD) {
      return `worldSocialSeen:${DD}`
    }

    function es(DD) {
      return !DD || Fs.has(DD) || !0 === wD.h.getItem(Vs(DD))
    }

    function bs(DD) {
      DD && !Fs.has(DD) && (Fs.add(DD), wD.h.setItem(Vs(DD), !0))
    }
    var Ws = aD(4983),
      ws = aD(4989);

    function Ms(DD) {
      let {
        show: ED,
        onClose: aD,
        opener: cD
      } = DD;
      const {
        lobbyName: TD,
        shownLobbyName: vD
      } = (0, YD.j)("connectedGame");
      return (0, kD.useEffect)((() => {
        ED && (0, mD.reportAnalyticsClick)({
          id: "world_social.open",
          value: cD
        })
      }), [ED]), (0, uD.jsx)(Nm.c, {
        show: ED && null !== TD,
        close: aD,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== cD,
        children: ED && null !== TD && (0, uD.jsx)(As, {
          lobbyName: TD,
          worldCode: null !== vD && void 0 !== vD ? vD : TD,
          onClose: aD
        }, TD)
      })
    }

    function As(DD) {
      var ED;
      let {
        lobbyName: aD,
        worldCode: cD,
        onClose: TD
      } = DD;
      const {
        t: vD
      } = (0, MD.H)(), nD = (0, kD.useRef)(null), {
        settings: sD,
        unconfirmed: ID,
        loading: yD,
        change: SD,
        retry: CD
      } = (0, Ds.j)(aD), FD = (0, Zv.j)(), jD = (0, YD.j)("players"), VD = (0, YD.j)("hiddenPlayerNames"), [eD, bD] = (0, kD.useState)([]), [WD, wD] = (0, kD.useState)([]), [AD, PD] = (0, kD.useState)(!1), ND = (0, Ws.d)(), GD = (0, kD.useMemo)((() => {
        var DD, ED;
        const aD = null === jD.localId ? null : null !== (DD = null === (ED = jD.byId[jD.localId]) || void 0 === ED ? void 0 : ED.name) && void 0 !== DD ? DD : null;
        return jD.ids.flatMap((DD => {
          const ED = jD.byId[DD];
          return null !== ED && void 0 !== ED && ED.name && ED.name !== aD ? [{
            name: ED.name,
            cosmetics: ED.cosmetics,
            ranks: ED.ranks
          }] : []
        }))
      }), [jD]), tD = (0, kD.useMemo)((() => (0, Es.i)(FD.friends, aD, GD.map((DD => DD.name)))), [FD.friends, aD, GD]), KD = ka.featureFlags.canSeeRealPlayerNames ? GD.filter((DD => null === (0, dn.c)(DD.name, VD))) : [], HD = null !== sD && void 0 !== sD && sD.canManage ? sD : null, QD = null !== HD, rD = null !== (ED = null === sD || void 0 === sD ? void 0 : sD.visibility) && void 0 !== ED ? ED : null, qD = "whitelist" === (null === HD || void 0 === HD ? void 0 : HD.visibility), BD = "private" === rD || "whitelist" === rD && !QD, {
        userContext: RD
      } = (0, Ym.d)();
      (0, kD.useEffect)((() => {
        QD && Cs(aD, RD.getPersonalWorldLobbyName()) && bs(RD.whamm)
      }), [QD, aD, RD]);
      const XD = BD ? vD("whitelist" === rD ? "socialBar:inviteWorldManagersOnly" : QD ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        oD = null === XD;
      (0, kD.useEffect)((() => BD ? void 0 : Ov.h.quietFriendAdded()), [BD]), (0, kD.useEffect)((() => Ov.h.quietFriendRequests()), []);
      const LD = (0, kD.useRef)(!1);
      (0, kD.useEffect)((() => {
        const DD = nD.current,
          ED = !LD.current;
        LD.current = !0;
        const aD = null === document.activeElement || document.activeElement === document.body;
        null !== DD && void 0 !== DD && DD.contains(document.activeElement) || !ED && !aD || (0, Ga.f)() || null === DD || void 0 === DD || DD.focus({
          preventScroll: !0
        })
      }), [oD]), (0, kD.useEffect)((() => {
        const DD = DD => {
          "Escape" !== DD.key || (0, va.z)() || null !== document.activeElement && document.activeElement !== document.body || TD()
        };
        return document.addEventListener("keydown", DD), () => {
          document.removeEventListener("keydown", DD)
        }
      }), [TD]);
      const xD = FD.loading && 0 === FD.friends.length,
        iD = FD.friends.flatMap((DD => DD.name ? [DD.name] : [])),
        zD = eD.filter((DD => !(0, Es.m)(iD, DD))),
        fD = tD.length + 3,
        lD = zD.length + fD,
        hD = AD ? FD.requests : FD.requests.slice(0, 1),
        UD = async function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const aD of (0, Es.n)(DD, fn.D)) {
            if (!await SD({
                whitelistAdd: aD
              }, (DD => (0, Es.s)(DD, aD, !0)), {
                quiet: ED
              })) return !1
          }
          return !0
        }, pD = DD => {
          if (qD && HD) return {
            on: (0, Es.m)(HD.whitelist, DD),
            onChange: ED => {
              (0, mD.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: ED ? "on" : "off"
              }), SD(ED ? {
                whitelistAdd: [DD]
              } : {
                whitelistRemove: DD
              }, (aD => (0, Es.s)(aD, [DD], ED)))
            }
          }
        }, gD = async (DD, ED) => {
          (0, mD.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: ED
          });
          const aD = await (0, Zn.f)(DD, "world_social");
          return (0, Zn.c)(aD, DD, {
            announceSent: !1
          }), "failed" !== aD.kind && ("sent" === aD.kind && bD((ED => (0, Es.m)(ED, DD) ? ED : [...ED, DD])), qD && await UD([DD]), !0)
        };
      return (0, uD.jsxs)(tm.c, {
        level: 3,
        surface: "panel",
        ref: nD,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: DD => {
          DD.target === DD.currentTarget && " " === DD.key && DD.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, uD.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, uD.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: vD("worldSocial:title")
          }), (0, uD.jsx)(Hm.l, {
            className: "WorldSocialClose",
            onClick: TD
          })]
        }), (0, uD.jsx)(as.c, {
          worldCode: cD,
          message: XD,
          discordInvite: (0, om.isDiscordClient)(),
          pending: ID
        }), null === sD && !yD && (0, uD.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: CD,
          children: vD("worldSocial:loadFailed")
        }), QD && null !== rD && (0, uD.jsx)(ms.e, {
          visibility: rD,
          onPick: DD => {
            (async DD => {
              if (DD === rD) return;
              (0, mD.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: DD
              });
              const ED = [...ss.f.getRecentlyInvited(aD), ...WD],
                cD = "whitelist" === DD && sD ? (0, Es.f)(tD, ED, sD.whitelist) : [];
              await SD({
                setVisibility: DD
              }, (ED => ({
                ...ED,
                visibility: DD
              }))) && await UD(cD)
            })(DD)
          }
        }), FD.requests.length > 0 && (0, uD.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, uD.jsx)(pn.i, {
            label: (0, uD.jsxs)(uD.Fragment, {
              children: [(0, uD.jsx)(JD.e, {
                name: On.d
              }), " ", vD("socialBar:requests")]
            }),
            meta: (0, uD.jsxs)(uD.Fragment, {
              children: [FD.requests.length, FD.requests.length === Yn.r && (0, uD.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: vD("socialBar:limitReached")
              }), !AD && FD.requests.length > 1 && (0, uD.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  PD(!0)
                },
                children: vD("worldSocial:moreRequests", {
                  count: FD.requests.length - 1
                })
              })]
            })
          }), (0, uD.jsx)("div", {
            className: "PlayerRows",
            children: hD.map(((DD, ED) => (0, uD.jsx)(ks.h, {
              zIndex: hD.length - ED,
              player: DD,
              actions: (0, uD.jsxs)(uD.Fragment, {
                children: [(0, uD.jsx)(Un.d, {
                  tooltipInner: (0, uD.jsx)(uD.Fragment, {
                    children: vD("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, uD.jsx)(Hm.h, {
                    className: "FriendRequestButton",
                    ariaLabel: `${vD("general:accept")} ${DD.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Zn.d)(DD.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, uD.jsx)(JD.e, {
                      name: "check"
                    })
                  })
                }), (0, uD.jsx)(Un.d, {
                  tooltipInner: (0, uD.jsx)(uD.Fragment, {
                    children: vD("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, uD.jsx)(Hm.i, {
                    className: "FriendRequestButton",
                    ariaLabel: `${vD("general:decline")} ${DD.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Zn.d)(DD.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, uD.jsx)(JD.e, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${DD.name}`)))
          })]
        }), (0, uD.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, uD.jsx)(pn.i, {
            label: (0, uD.jsxs)(uD.Fragment, {
              children: [(0, uD.jsx)(JD.e, {
                name: On.c
              }), " ", vD("socialBar:friends")]
            }),
            meta: FD.loaded && !BD ? FD.friends.length : void 0
          }), (0, uD.jsx)(ns.b, {
            label: vD("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: vD("worldSocial:addFriendPlaceholder"),
            onSubmit: async DD => await gD(DD, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), xD && (0, uD.jsx)(cs, {}), !xD && (0, uD.jsxs)(uD.Fragment, {
            children: [(0, uD.jsxs)("div", {
              className: "PlayerRows",
              children: [zD.map(((DD, ED) => (0, uD.jsx)(ks.h, {
                zIndex: lD - ED,
                player: (0, ks.k)(DD, null),
                status: vD("worldSocial:requestSent"),
                My: pD(DD)
              }, `request:${DD}`))), !BD && tD.map(((DD, ED) => (0, uD.jsx)(ks.e, {
                zIndex: fD - ED,
                row: DD,
                My: pD(DD.friend.name),
                canInvite: (0, Es.d)(sD) && "here" !== DD.place,
                pending: ID,
                invited: WD.includes(DD.friend.name),
                onInvite: () => {
                  (async DD => {
                    (0, mD.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const ED = () => {
                      wD((ED => ED.filter((ED => ED !== DD))))
                    };
                    wD((ED => [...ED, DD]));
                    const cD = (0, Es.p)(sD, DD);
                    if ("none" !== cD) {
                      const aD = UD([DD], "quiet" === cD);
                      if ("required" === cD && !await aD) return void ED()
                    }
                    await (0, gn.n)(DD, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (ss.f.record(aD, DD), setTimeout(ED, hn.D)) : ED()
                  })(DD.friend.name)
                }
              }, DD.friend.name))), FD.loaded && 0 === FD.friends.length && (0, uD.jsx)(vs, {
                playersHere: KD,
                exclude: eD,
                iK: DD => gD(DD, "suggestion")
              })]
            }), qD && FD.loaded && 0 === FD.friends.length && 0 === zD.length && (0, uD.jsx)("div", {
              className: "WorldSocialEmpty",
              children: vD("worldSocial:whitelistNoFriends")
            })]
          })]
        }), ND && (0, uD.jsxs)(Hm.Y, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, ws.g)({
              page: "players",
              source: "invite_popup"
            }), TD()
          },
          children: [(0, uD.jsx)(JD.e, {
            name: "users-gear"
          }), " ", vD("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var Ps = aD(5011);

    function Ns(DD) {
      let {
        show: ED,
        onClose: aD,
        option: cD
      } = DD;
      const mD = (0, YD.h)("connectedGame", (DD => (0, Ps.e)(DD) ? DD.lobbyName : null));
      return function(DD) {
        const {
          gameEntrySource: ED,
          loadingOverlayVisible: aD
        } = (0, bD.n)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: cD
        } = (0, Ym.d)(), mD = (0, YD.j)("localPlayerAlive"), TD = (0, YD.h)("players", (DD => null !== DD.localId && void 0 !== DD.byId[DD.localId])), vD = (0, jD.l)(), nD = (0, kD.useRef)(null), sD = (0, kD.useRef)(null), ID = "worldCreation" === ED, uD = cD.whamm, yD = cD.getPersonalWorldLobbyName();
        (0, kD.useEffect)((() => {
          var ED;
          null !== DD && (null === (ED = sD.current) || void 0 === ED ? void 0 : ED.lobbyName) !== DD && null !== Hs(DD, ID, uD, yD) && (sD.current = (0, Ds.i)(DD))
        }), [ID, DD, uD, yD]), (0, kD.useEffect)((() => {
          if (null !== DD && (!aD && mD && TD)) return vD.whenShown((() => {
            var ED;
            const aD = nD.current === DD ? null : Hs(DD, ID, uD, yD);
            if (null === aD) return;
            const cD = (null === (ED = sD.current) || void 0 === ED ? void 0 : ED.lobbyName) === DD ? sD.current : (0, Ds.i)(DD);
            sD.current = null, nD.current = DD,
              function(DD, ED, aD, cD) {
                const {
                  lobbyName: mD
                } = DD, kD = () => {
                  ! function(DD, ED) {
                    if (!Rs()) return void ED(!0);
                    const aD = performance.now() + qs;
                    let cD = 0;
                    const mD = () => {
                      cD = Rs() ? 0 : cD + 1, cD >= 2 ? ED(!0) : !Bs(DD) || performance.now() > aD ? ED(!1) : setTimeout(mD, rs)
                    };
                    setTimeout(mD, rs)
                  }(mD, (kD => {
                    var TD;
                    cD();
                    const vD = "auto_existing" === ED && es(aD);
                    kD && Bs(mD) && !ts(mD) && !vD && (Qs(DD) ? Ks(mD) : (Ks(mD), bs(aD), (0, Ds.e)(DD), sE.f.toggleDialog("inviteLink", ED), "inviteLink" !== (null === (TD = sE.f.topDialog()) || void 0 === TD ? void 0 : TD.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === ED && !Qs(DD)) return void kD();
                DD.response.then((DD => {
                  if (!("error" in DD)) return DD.settings.canManage ? void kD() : (Ks(mD), void cD());
                  cD()
                }))
              }(cD, aD, uD, (() => {
                nD.current === DD && (nD.current = null)
              }))
          }))
        }), [vD, ID, aD, DD, mD, TD, uD, yD])
      }(mD), (0, kD.useEffect)((() => {
        ED && null !== mD && Ks(mD)
      }), [ED, mD]), null !== mD ? (0, uD.jsx)(Ms, {
        show: ED,
        onClose: aD,
        opener: Ss(cD) ? cD : "icon"
      }) : (0, uD.jsx)(zn.c, {
        show: ED,
        onClose: aD
      })
    }
    const Gs = new Set;

    function ts(DD) {
      return Gs.has(DD) || !!wD.j.getItem(`worldSocialShown:${DD}`)
    }

    function Ks(DD) {
      Gs.add(DD), wD.j.setItem(`worldSocialShown:${DD}`, !0)
    }

    function Hs(DD, ED, aD, cD) {
      return ts(DD) ? null : function(DD) {
        let {
          justMade: ED,
          playerId: aD,
          lobbyName: cD,
          personalWorld: mD
        } = DD;
        return ED ? "auto" : !es(aD) && Cs(cD, mD) ? "auto_existing" : null
      }({
        justMade: ED,
        playerId: aD,
        lobbyName: DD,
        personalWorld: cD
      })
    }

    function Qs(DD) {
      let {
        answer: ED
      } = DD;
      return null !== ED && "settings" in ED && !ED.settings.canManage
    }
    const rs = 500,
      qs = 3e4;

    function Bs(DD) {
      return "inGame" === bD.d.get("gameState") && CD.gameBridge.latest("connectedGame").lobbyName === DD
    }

    function Rs() {
      return (0, Ga.f)() || bD.d.get("loadingOverlayVisible") || (0, va.t)()
    }
    var Xs = aD(42448),
      os = aD(6824),
      Ls = aD(2740),
      xs = aD(1626),
      zs = aD(6820);

    function fs(DD, ED, aD) {
      return zs.b.overridesTexture(DD) ? zs.b.getTexture(DD, ED).url : aD
    }
    var ls = aD(14962);
    const hs = (DD, ED) => {
      (0, kD.useEffect)((() => {
        setTimeout((() => {
          DD && DD.current && DD.current.focus()
        }), 1)
      }), [ED])
    };

    function Ys(DD) {
      let {
        text: ED,
        fit: aD,
        onText: cD,
        areaRef: mD,
        ...TD
      } = DD;
      const [vD, nD] = (0, kD.useState)(null);
      (0, kD.useEffect)((() => {
        nD((DD => (null === DD || void 0 === DD ? void 0 : DD.fitted) === ED ? DD : null))
      }), [ED]);
      const sD = (DD, mD) => {
        const kD = aD(DD);
        nD(mD ? {
          typed: DD,
          fitted: kD
        } : null), kD !== ED && cD(kD)
      };
      return (0, uD.jsx)("textarea", {
        ...TD,
        ref: mD,
        value: (null === vD || void 0 === vD ? void 0 : vD.fitted) === ED ? vD.typed : ED,
        onChange: DD => {
          sD(DD.target.value, (0, xs.b)(DD.nativeEvent))
        },
        onCompositionEnd: DD => {
          null !== vD && sD(DD.currentTarget.value, !1)
        }
      })
    }
    const Us = (0, kD.memo)((function(DD) {
      let {
        onClose: ED,
        fit: aD,
        onText: cD,
        textAreaRef: mD,
        fontSize: kD,
        lineHeight: TD,
        currText: vD
      } = DD;
      return (0, uD.jsxs)("div", {
        className: "WriteOnBoardWrapper",
        children: [(0, uD.jsx)("img", {
          src: fs("board_full", os.f.BLOCK, ls),
          alt: "Board",
          className: "WriteOnBoardImg"
        }), (0, uD.jsx)(Ys, {
          className: "WriteOnBoardTextArea",
          text: vD,
          fit: aD,
          onText: cD,
          areaRef: mD,
          style: {
            fontSize: `${kD}rem`,
            lineHeight: `${TD}rem`
          },
          onKeyDown: DD => {
            (0, ua.c)(DD.nativeEvent) ? DD.stopPropagation(): "Escape" !== DD.key && (DD.stopPropagation(), "Tab" === DD.key && function(DD) {
              DD.preventDefault();
              const ED = DD.target,
                {
                  value: aD
                } = ED;
              let cD = ED.selectionStart,
                mD = ED.selectionEnd,
                kD = aD.slice(cD, mD);
              if (!kD.includes("\n") && !DD.shiftKey) return void document.execCommand("insertText", !1, "\t");
              for (; cD > 0 && "\n" !== aD[cD - 1];) cD--;
              const TD = "\n" === aD[mD - 1];
              TD && mD--;
              kD = aD.slice(cD, mD);
              const vD = kD.split("\n").map((ED => DD.shiftKey ? ED.replace(/^\t/, "") : "\t" + ED)).join("\n");
              if (DD.shiftKey && aD.slice(cD, mD) === vD) return;
              let {
                selectionStart: nD
              } = ED;
              ED.setSelectionRange(cD, mD), nD > cD && (!DD.shiftKey || "\t" === kD[0]) && (nD += DD.shiftKey ? -1 : 1);
              mD = cD + vD.length + (TD ? 1 : 0), document.execCommand("insertText", !1, vD), ED.setSelectionRange(nD, mD)
            }(DD), (0, Ls.y)(DD.code) && ED())
          },
          spellCheck: "false",
          autoComplete: "off"
        })]
      })
    }));

    function ps(DD) {
      return 1.3 * DD
    }

    function gs(DD, ED, aD) {
      return aD ? (0, Xs.r)(DD, ED, aD.width, aD.height) : (0, Xs.j)(DD, ED)
    }
    const Zs = (0, kD.memo)((function(DD) {
        var ED, aD, cD;
        let {
          show: mD,
          onOpen: TD,
          onClose: vD
        } = DD;
        const [nD, sD] = (0, kD.useState)(null), ID = (0, kD.useRef)(null), yD = DD => {
          ID.current = DD, sD(DD)
        }, SD = (0, kD.useCallback)((() => {
          const DD = ID.current;
          ID.current = null, DD && function(DD) {
            let {
              pos: ED,
              noticeboardSpan: aD,
              text: cD,
              textSize: mD,
              openedWith: kD
            } = DD;
            aD && cD === kD.text && mD === kD.textSize || CD.gameBridge.send("writeOnBoard", {
              pos: ED,
              text: cD,
              RT: (0, Xs.x)(kD.text),
              textSize: mD
            })
          }(DD)
        }), []);
        (0, kD.useLayoutEffect)((() => mD ? SD : void 0), [mD, SD]), (0, YD.e)("boardEditRequested", (DD => {
          var ED, aD;
          if (!ka.featureFlags.canSeePlayerWrittenText) return;
          if (mD) return void vD();
          if (null === DD) return;
          const {
            pos: cD,
            noticeboardSpan: kD,
            text: nD
          } = DD, sD = null !== (ED = null !== (aD = DD.textSize) && void 0 !== aD ? aD : wD.h.getItem("lastBoardTextSize")) && void 0 !== ED ? ED : 0;
          yD({
            pos: cD,
            noticeboardSpan: kD,
            text: nD,
            typed: nD,
            textSize: sD,
            openedWith: {
              text: nD,
              textSize: sD
            }
          }), wD.h.setItem("lastBoardTextSize", sD), TD()
        }));
        const FD = (0, kD.useRef)(null);
        hs(FD, mD), (0, na.u)(FD, {
          kind: "sign",
          submit: vD
        });
        const jD = (0, kD.useRef)(null);
        (0, kD.useLayoutEffect)((() => {
          if (mD) return (0, ba.b)((DD => {
            var ED;
            let {
              top: aD
            } = DD;
            null === (ED = jD.current) || void 0 === ED || ED.style.setProperty("--visible-top", `${aD}px`)
          }))
        }), [mD]), (0, Ha.d)("WriteOnBoardOpen", mD);
        const VD = null !== (ED = null === nD || void 0 === nD ? void 0 : nD.textSize) && void 0 !== ED ? ED : 0,
          eD = function(DD, ED) {
            const aD = Xs.e[DD];
            if (!ED) return aD.uiFontSize;
            const {
              numLines: cD,
              charsPerLine: mD
            } = (0, Xs.E)(ED.width, ED.height, DD);
            return aD.uiFontSize * Math.min(aD.charsPerLine / mD, aD.numLines / cD)
          }(VD, null !== (aD = null === nD || void 0 === nD ? void 0 : nD.noticeboardSpan) && void 0 !== aD ? aD : null),
          bD = ps(eD);
        return (0, uD.jsxs)(Nm.c, {
          className: "WriteOnBoardBg WriteOnBoardWithTextSize",
          close: vD,
          escDoesExit: !0,
          show: mD,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, uD.jsx)(Us, {
            onClose: vD,
            fit: DD => gs(DD, VD, nD.noticeboardSpan),
            onText: DD => {
              yD({
                ...nD,
                text: DD,
                typed: DD
              })
            },
            textAreaRef: FD,
            fontSize: eD,
            lineHeight: bD,
            currText: null !== (cD = null === nD || void 0 === nD ? void 0 : nD.text) && void 0 !== cD ? cD : ""
          }), (0, uD.jsxs)("div", {
            className: "WriteOnBoardTextSize",
            ref: jD,
            onMouseDown: DD => {
              DD.preventDefault()
            },
            children: [(0, uD.jsx)("div", {
              className: "WriteOnBoardTextSizeHeader SmallTextBold",
              children: "Text Size"
            }), (0, uD.jsx)("div", {
              className: "WriteOnBoardTextSizeButtons",
              children: ["Small", "Medium", "Large"].map(((DD, ED) => (0, uD.jsx)(Hm.h, {
                className: "WriteOnBoardTextSizeButton",
                onClick: () => {
                  var DD;
                  DD = ED, yD({
                    ...nD,
                    textSize: DD,
                    text: gs(nD.typed, DD, nD.noticeboardSpan)
                  }), wD.h.setItem("lastBoardTextSize", DD)
                },
                disabled: VD === ED,
                children: DD
              }, DD)))
            })]
          })]
        })
      })),
      Os = (0, kD.memo)((function(DD) {
        let {
          show: ED,
          onOpen: aD,
          onClose: cD
        } = DD;
        const [mD, TD] = (0, kD.useState)(""), vD = () => {
          cD(), CD.gameBridge.send("writeNameTag", mD)
        };
        (0, sD.e)("EditNameTag", (DD => {
          ka.featureFlags.canSeePlayerWrittenText && null !== DD && (TD(DD), aD())
        }));
        const nD = (0, kD.useRef)(null);
        hs(nD, ED), (0, na.u)(nD, {
          kind: "nameTag",
          submit: vD
        });
        const ID = Xs.N.nameTag.uiFontSize,
          yD = ps(ID);
        return (0, uD.jsxs)(Nm.c, {
          className: "WriteOnBoardBg",
          close: vD,
          escDoesExit: !0,
          show: ED,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, uD.jsx)("div", {
            className: "NameTagTrim",
            children: (0, uD.jsx)(Us, {
              onClose: vD,
              fit: DD => (0, Xs.u)(DD.replaceAll("\n", ""), "nameTag"),
              onText: TD,
              textAreaRef: nD,
              fontSize: ID,
              lineHeight: yD,
              currText: mD
            })
          }), (0, uD.jsx)(Hm.h, {
            onClick: vD,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var ds = aD(727),
      DI = aD(23060);

    function EI(DD, ED, aD, cD, mD) {
      const kD = (0, ds.Q)(DD);
      return kD[ED] = aD, {
        pages: kD,
        title: cD,
        published: mD
      }
    }
    class aI {
      constructor(DD) {
        this.read = DD, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(DD) {
        this.clearTimer(), this.sentKey = JSON.stringify(DD), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(DD) {
        const ED = this.sentAt + 600 - Date.now();
        ED <= 0 ? this.sendIfChanged(DD) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), ED))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(DD) {
        this.clearTimer();
        const ED = JSON.stringify(DD);
        this.opening || ED === this.sentKey || (this.sentKey = ED, this.sentSinceOpen = !0, this.sentAt = Date.now(), CD.gameBridge.send("writeBook", DD))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const cI = (0, kD.memo)((function(DD) {
      let {
        show: ED,
        onOpen: aD,
        onClose: cD
      } = DD;
      const [mD, TD] = (0, kD.useState)(""), [vD, nD] = (0, kD.useState)(0), [ID, yD] = (0, kD.useState)(!1), [SD, CD] = (0, kD.useState)((0, ds.Q)([])), [FD, jD] = (0, kD.useState)("Title"), [VD, eD] = (0, kD.useState)(!0), bD = () => EI(SD, vD, mD, FD, !VD), WD = (0, kD.useRef)(bD), [wD] = (0, kD.useState)((() => new aI((() => WD.current()))));
      (0, kD.useLayoutEffect)((() => {
        WD.current = bD, wD.rendered()
      })), (0, kD.useEffect)((() => {
        if (!ED) return;
        const DD = () => {
            "hidden" === document.visibilityState && wD.saveNow()
          },
          aD = () => {
            wD.saveNow()
          };
        return document.addEventListener("visibilitychange", DD), window.addEventListener("pagehide", aD), () => {
          document.removeEventListener("visibilitychange", DD), window.removeEventListener("pagehide", aD), wD.saveNow()
        }
      }), [ED, wD]);
      (0, sD.e)("gameConnectionResumed", (() => {
        wD.resumed()
      })), (0, sD.e)("EditBook", (DD => {
        let {
          pages: ED,
          title: cD,
          isPublished: mD
        } = DD;
        var kD, vD;
        ka.featureFlags.canSeePlayerWrittenText && (null !== ED ? (wD.opened(EI(ED, 0, null !== (kD = ED[0]) && void 0 !== kD ? kD : "", cD, mD)), CD(ED), TD(null !== (vD = ED[0]) && void 0 !== vD ? vD : ""), jD(cD), nD(0), yD(!1), eD(!mD), aD()) : CD((0, ds.Q)([])))
      }));
      const MD = (0, kD.useRef)(null),
        AD = (0, kD.useRef)(null);
      hs(MD, ED), (0, na.u)(MD, {
        kind: "book"
      }), (0, na.u)(AD, {
        kind: "zu"
      });
      const PD = Xs.N.book.uiFontSize,
        ND = ps(PD),
        GD = DD => {
          ID && (SD[vD] = mD, yD(!1)), TD(SD[DD]), nD(DD)
        };
      return (0, uD.jsxs)(Nm.c, {
        className: "WriteOnBoardBg",
        close: () => {
          wD.saveNow(), cD()
        },
        escDoesExit: !0,
        show: ED,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, uD.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, uD.jsx)(Ys, {
            className: "BookTitleTextArea SmallTextLight",
            text: FD,
            fit: DD => (0, Xs.u)(DD, "zu"),
            onText: jD,
            areaRef: AD,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${ND}rem`
            },
            onKeyDown: DD => {
              VD && DD.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            readOnly: !VD
          }), (0, uD.jsx)("img", {
            src: fs("book_page", os.f.ITEM, DI),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, uD.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, uD.jsx)(Ys, {
              className: "WriteOnBookPageTextArea",
              text: mD,
              fit: DD => (0, Xs.u)(DD, "book"),
              onText: DD => {
                TD(DD), yD(!0)
              },
              areaRef: MD,
              style: {
                fontSize: `${PD}rem`,
                lineHeight: `${ND}rem`
              },
              onKeyDown: DD => {
                VD && DD.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              readOnly: !VD
            })
          })]
        }), (0, uD.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, uD.jsx)(Hm.h, {
            disabled: 0 === vD,
            onClick: () => {
              GD(vD - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, uD.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, uD.jsx)(Hm.h, {
            disabled: 9 === vD,
            onClick: () => {
              GD(vD + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, uD.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, uD.jsx)(Hm.h, {
            onClick: () => {
              eD(!VD), wD.save({
                ...bD(),
                published: VD
              })
            },
            className: "BookNavButton",
            children: VD ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var mI = aD(5e3),
      kI = aD(13581);

    function TI(DD) {
      let {
        show: ED,
        buttons: aD
      } = DD;
      const {
        t: cD
      } = (0, MD.H)(), mD = (0, kD.useRef)(null);
      return (0, kD.useEffect)((() => {
        var DD, aD;
        const cD = ED ? (0, mI.y)() : null;
        if (!cD || !(0, gD.j)()) return;
        const kD = (0, mI.j)().findIndex((DD => DD.id === cD));
        (0, kI.p)(null !== (DD = null === (aD = mD.current) || void 0 === aD ? void 0 : aD.children[kD]) && void 0 !== DD ? DD : null)
      }), [ED]), 0 === aD.length ? null : (0, uD.jsx)("div", {
        ref: mD,
        className: "ClientGameInventoryButtons",
        onPointerDown: DD => {
          DD.stopPropagation()
        },
        onPointerUp: DD => {
          DD.stopPropagation()
        },
        children: aD.map((DD => {
          const ED = cD(DD.labelKey);
          return (0, uD.jsxs)(Hm.m, {
            className: DD.className,
            disabled: DD.disabled,
            onClick: () => {
              (0, mI.r)(DD)
            },
            ariaLabel: DD.iconOnly ? ED : void 0,
            title: DD.iconOnly ? ED : void 0,
            children: [DD.icon && (0, uD.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === DD.icon.kind && (0, uD.jsx)(qD.e, {
                itemName: DD.icon.name,
                amount: 0
              }), "image" === DD.icon.kind && (0, uD.jsx)("img", {
                src: DD.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === DD.icon.kind && (0, uD.jsx)(JD.e, {
                name: DD.icon.name
              })]
            }), !DD.iconOnly && ED]
          }, DD.id)
        }))
      })
    }
    var vI = aD(40275),
      nI = aD(39774),
      sI = aD(1827);
    let II = null;
    window.setShowInventoryAdsOverride = DD => {
      II = DD
    };
    const uI = 24e4;
    var yI = aD(2466),
      SI = aD(2852),
      CI = aD(6743),
      FI = aD(4734);
    let jI = !1;

    function VI(DD) {
      var ED;
      let {
        draggedInfo: {
          name: aD,
          attributes: cD,
          amount: mD
        },
        toAddRef: kD
      } = DD;
      return (0, uD.jsx)("div", {
        className: "DraggedInvenItem",
        ref: kD,
        children: (0, uD.jsx)(qD.e, {
          itemName: aD,
          amount: mD,
          enchantmentTier: null === cD || void 0 === cD || null === (ED = cD.customAttributes) || void 0 === ED ? void 0 : ED.enchantmentTier,
          bar: (0, hD.l)(cD)
        })
      })
    }

    function eI(DD) {
      let {
        className: ED = "",
        displayInfo: aD,
        domRef: cD
      } = DD;
      return (0, uD.jsxs)(tm.c, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${ED}`,
        ref: cD,
        children: [(0, uD.jsx)(ID.c, {
          text: (0, fD.jb)(aD.name, {
            fontStyle: aD.fontStyle
          })
        }), (0, uD.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, uD.jsx)(ID.c, {
            text: aD.desc
          })
        })]
      })
    }

    function bI(DD) {
      let {
        info: ED,
        draggedInfo: aD
      } = DD;
      const cD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => {
        const DD = cD.current,
          {
            left: aD,
            top: mD
          } = function(DD, ED, aD, cD) {
            const mD = cD.left * aD.width / 100 + 4,
              kD = aD.width - cD.right * aD.width / 100 - 4 - ED.width,
              TD = cD.top * aD.height / 100 + 4,
              vD = aD.height - 4 - ED.height;
            return {
              left: Math.max(mD, Math.min(DD.x - ED.width / 2, kD)),
              top: Math.max(TD, Math.min(DD.y - 48 - ED.height, vD))
            }
          }({
            x: ED.initTouchX,
            y: ED.initTouchY
          }, {
            width: DD.offsetWidth,
            height: DD.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, bD.d.get("notchSize"));
        DD.style.left = `${aD}px`, DD.style.top = `${mD}px`
      }), [ED]), (0, uD.jsxs)(tm.c, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: cD,
        children: [(0, uD.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: aD.amount / ED.maxAmount * 100 + "%"
          }
        }), (0, uD.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [aD.amount, "/", ED.maxAmount]
        })]
      })
    }
    var WI = aD(879);
    const wI = (0, kD.memo)((function(DD) {
      let {
        show: ED,
        onOpen: aD,
        onClose: cD
      } = DD;
      const mD = (0, kD.useRef)({
          pos: null
        }),
        [TD, vD] = (0, kD.useState)([0, 0, 0, 0]),
        {
          userContext: nD
        } = (0, Ym.d)();
      (0, YD.e)("ironChestOpenRequested", (DD => {
        let {
          pos: ED,
          ownerDbId: cD,
          cachedPasskey: kD
        } = DD;
        if (mD.current.pos = ED, cD !== nD.whamm) return null !== kD ? (vD(kD), void sD(kD)) : void aD();
        sD(TD)
      })), (0, YD.e)("localEffectUpdated", (DD => {
        "Thief" === DD && cD()
      }));
      const sD = DD => {
        const {
          pos: ED
        } = mD.current;
        CD.gameBridge.send("openIronChest", {
          pos: ED,
          Rv: DD
        })
      };
      return (0, uD.jsx)(Nm.c, {
        className: "IronChestPasskeyInputScreenOuter",
        close: cD,
        escDoesExit: !0,
        show: ED,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, uD.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, uD.jsx)(MI, {
            Rv: TD,
            onPasskeyUpdated: vD,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              sD(TD)
            }
          })
        })
      })
    }));

    function MI(DD) {
      let {
        className: ED = "",
        Rv: aD,
        onPasskeyUpdated: cD,
        confirmText: mD,
        onConfirm: kD
      } = DD;
      const {
        t: TD
      } = (0, MD.H)();
      return (0, uD.jsxs)("div", {
        className: `${ED} IronChestPasskeyInput`,
        children: [(0, uD.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: TD("ironChest:passkeyInputTitle")
        }), (0, uD.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(WI.f.ironChestPasskeyLength).fill(0).map(((DD, ED) => (0, uD.jsx)(AI, {
            digit: aD[ED],
            onPasskeyDigitUpdated: DD => {
              const mD = [...aD];
              mD[ED] = DD, cD(mD)
            }
          }, ED)))
        }), (0, uD.jsx)(Hm.m, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: kD,
          children: TD(mD)
        })]
      })
    }

    function AI(DD) {
      let {
        digit: ED,
        onPasskeyDigitUpdated: aD
      } = DD;
      return (0, uD.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, uD.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, uD.jsx)(Hm.m, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              aD(fD.c.mod(ED + 1, 10))
            },
            children: (0, uD.jsx)(JD.e, {
              name: "angle-up"
            })
          }), (0, uD.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: ED
          }), (0, uD.jsx)(Hm.m, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              aD(fD.c.mod(ED - 1, 10))
            },
            children: (0, uD.jsx)(JD.e, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function PI(DD, ED) {
      return function(DD) {
        return "number" === typeof DD && Number.isFinite(DD) && DD > 0
      }(ED) ? Math.floor((null !== DD && void 0 !== DD ? DD : 0) / ED) : null
    }

    function NI(DD, ED, aD) {
      const cD = PI(DD, ED);
      return null === cD ? 0 : cD === aD ? 100 : (null !== DD && void 0 !== DD ? DD : 0) % ED / ED * 100
    }
    var GI = aD(40067),
      tI = aD(43216);

    function KI(DD) {
      let {
        specialItemInfo: ED,
        setHovered: aD,
        pointerDown: cD,
        pointerUp: mD,
        enchantingTablePosition: TD,
        enchantingTableBlockName: vD
      } = DD;
      const {
        t: nD
      } = (0, MD.H)(), [sD, ID] = (0, kD.useState)(null), [yD, SD] = (0, kD.useState)(null), FD = (0, WD.l)("auraPerLevel"), jD = PI((0, YD.j)("aura"), FD);
      (0, kD.useEffect)((() => {
        if (!ED) return void ID(null);
        let DD = !0;
        return CD.gameBridge.query("enchantingOffer", {
          slot: ED.idx,
          name: ED.name,
          blockName: vD
        }).then((aD => {
          var cD, mD;
          let {
            perks: kD,
            options: TD
          } = aD;
          if (!DD) return;
          const vD = {
            isEnchantable: kD.length > 0,
            possibleEnchantments: kD,
            options: TD.map((DD => {
              let {
                level: ED,
                odds: aD
              } = DD;
              return {
                level: ED,
                possibilities: Object.fromEntries(aD.map(((DD, ED) => [`Tier ${ED+1}`, DD])))
              }
            })),
            isAlreadyEnchanted: kD.length > 0 && void 0 !== (null === (cD = ED.attributes) || void 0 === cD || null === (mD = cD.customAttributes) || void 0 === mD ? void 0 : mD.enchantmentTier)
          };
          ID(vD), (DD => {
            const ED = DD.options.map((DD => Object.entries(DD.possibilities).map((DD => {
              let [ED, aD] = DD;
              return {
                str: `${ED}: ${aD>0?aD<.01?aD.toPrecision(1):aD.toFixed(2):0}%\n`,
                style: {
                  color: fD.eb[ED]
                }
              }
            }))));
            SD(ED)
          })(vD)
        })), () => {
          DD = !1
        }
      }), [ED, TD, vD]);
      const VD = [];
      for (let kD = 0; kD < tI.g; kD++) {
        const DD = null === sD || void 0 === sD ? void 0 : sD.options[kD],
          cD = !DD || null === jD || DD.level > jD;
        VD.push((0, uD.jsx)(Hm.h, {
          className: "EnchantmentButton",
          onPointerEnter: DD ? DD => null === aD || void 0 === aD ? void 0 : aD()(!0, {
            name: "",
            desc: yD[kD]
          }, DD) : void 0,
          onPointerLeave: DD ? () => null === aD || void 0 === aD ? void 0 : aD()(!1) : void 0,
          onClick: cD ? void 0 : () => {
            CD.gameBridge.send("enchantItem", {
              slot: ED.idx,
              level: DD.level,
              tablePos: TD
            }), ID(null)
          },
          disabled: cD,
          children: DD ? (0, uD.jsxs)(uD.Fragment, {
            children: [(0, uD.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [nD("enchantments:cost"), ": ", nD("enchantments:levels", {
                level: DD.level
              })]
            }), (0, uD.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, uD.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, uD.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: nD("enchantments:tier")
                }), Object.entries(DD.possibilities).map((DD => {
                  let [ED, aD] = DD;
                  return 0 === aD ? null : (0, uD.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: fD.eb[ED]
                    },
                    children: ED
                  }, ED)
                }))]
              }), (0, uD.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, uD.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: nD("enchantments:odds")
                }), Object.entries(DD.possibilities).map((DD => {
                  let [ED, aD] = DD;
                  return 0 === aD ? null : (0, uD.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: fD.eb[ED]
                    },
                    children: [aD > 0 && aD < .1 ? "<0.1" : aD.toFixed(0 < aD && aD < .95 ? 1 : 0), "%"]
                  }, ED)
                }))]
              })]
            })]
          }) : !1 === (null === sD || void 0 === sD ? void 0 : sD.isEnchantable) ? (0, uD.jsx)("h1", {
            className: "EnchantmentLevels",
            children: nD("enchantments:notEnchantable")
          }) : (0, uD.jsx)("h1", {
            className: "EnchantmentLevels",
            children: nD("enchantments:enterItem")
          })
        }, kD))
      }
      return (0, uD.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, uD.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: vD
        }), (0, uD.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, uD.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, uD.jsx)(DE, {
              idx: UD,
              setHovered: DD => {
                null === aD || void 0 === aD || aD(UD)(DD)
              },
              pointerDown: cD,
              pointerUp: mD,
              draggedInfo: null,
              specialItemInfo: ED,
              variation: "Enchanting Table"
            }), sD && sD.possibleEnchantments.length > 0 && (0, uD.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, uD.jsx)("h2", {
                children: "Possible Perks:"
              }), sD.possibleEnchantments.map((DD => (0, uD.jsxs)(kD.Fragment, {
                children: [(0, uD.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, uD.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, uD.jsx)(qD.e, {
                      itemName: `${DD} Enchantment`,
                      amount: 1
                    })
                  }), (0, uD.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: DD
                  })]
                }), (0, uD.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: nD((0, GI.e)(DD).translationKey)
                })]
              }, DD)))]
            })]
          }), (0, uD.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [sD && sD.isAlreadyEnchanted && (0, uD.jsx)(tm.c, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: nD("enchantments:alreadyEnchanted")
            }), VD]
          })]
        })]
      })
    }
    var HI = aD(43220);

    function QI(DD) {
      var ED;
      let {
        specialItemInfo: aD,
        setSpecialItemInfo: cD,
        setHovered: mD,
        pointerDown: TD,
        pointerUp: vD
      } = DD;
      const {
        t: nD
      } = (0, MD.H)(), sD = (0, YD.h)("inventory", (DD => DD.freeSlots)), [ID, yD] = (0, kD.useState)(null);
      (0, kD.useEffect)((() => {
        if (aD) {
          const DD = (0, HI.b)(aD.name, aD.amount);
          yD({
            salvageable: !!DD,
            produces: DD
          })
        } else yD(null)
      }), [aD, null === aD || void 0 === aD ? void 0 : aD.name, null === aD || void 0 === aD ? void 0 : aD.amount]);
      const SD = !!aD && !(null === ID || void 0 === ID || !ID.salvageable) && !(null !== (ED = ID.produces) && void 0 !== ED && ED.some((DD => {
        let {
          amt: ED
        } = DD;
        return ED < 1
      })));
      return (0, uD.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, uD.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: nD("item:salvagingTable")
        }), (0, uD.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, uD.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, uD.jsx)(DE, {
              idx: UD,
              setHovered: DD => {
                null === mD || void 0 === mD || mD(UD)(DD)
              },
              pointerDown: TD,
              pointerUp: vD,
              draggedInfo: null,
              specialItemInfo: aD,
              variation: "Salvaging Table"
            })
          }), (0, uD.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, uD.jsx)(Hm.h, {
              className: "SalvageButton",
              onClick: SD ? () => {
                const {
                  idx: DD,
                  name: ED,
                  amount: mD
                } = aD;
                CD.gameBridge.send("salvageItem", {
                  slot: DD,
                  name: ED,
                  amount: mD
                }) && (yD(null), cD(null))
              } : void 0,
              disabled: !SD,
              children: ID ? ID.salvageable ? ID.produces.some((DD => {
                let {
                  amt: ED
                } = DD;
                return ED < 1
              })) ? (0, uD.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, uD.jsx)("div", {
                  className: "SalvageText Error",
                  children: nD("salvagingTable:notEnoughResources")
                })
              }) : sD < ID.produces.length ? (0, uD.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, uD.jsx)("div", {
                  className: "SalvageText Error",
                  children: nD("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, uD.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, uD.jsx)("div", {
                  className: "SalvageText",
                  children: nD("salvagingTable:salvage")
                }), (0, uD.jsx)("div", {
                  className: "SalvageIcons",
                  children: ID.produces.map(((DD, ED) => {
                    let {
                      item: aD,
                      amt: cD
                    } = DD;
                    return (0, uD.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, uD.jsx)(qD.e, {
                        itemName: aD,
                        amount: Math.floor(cD)
                      })
                    }, ED)
                  }))
                })]
              }) : (0, uD.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, uD.jsx)("div", {
                  className: "SalvageText Error",
                  children: nD("salvagingTable:unsalvageable")
                })
              }) : (0, uD.jsx)(uD.Fragment, {})
            })
          })]
        })]
      })
    }
    var rI = aD(140),
      qI = aD(10504),
      BI = aD(4008),
      JI = aD(2361),
      RI = aD(13586),
      XI = aD(2345);

    function oI(DD, ED) {
      const aD = DD.map((DD => {
          let {
            items: ED
          } = DD;
          return function(DD) {
            return JSON.stringify([...new Set(DD)].sort())
          }(ED)
        })),
        cD = new Map;
      for (const TD of aD) {
        var mD;
        cD.set(TD, (null !== (mD = cD.get(TD)) && void 0 !== mD ? mD : 0) + 1)
      }
      const kD = new Map;
      return DD.map(((DD, mD) => {
        let {
          items: TD,
          amt: vD
        } = DD, nD = 0;
        const sD = [];
        for (const aD of new Set(TD)) {
          const DD = ED(aD);
          nD += DD, DD > 0 && sD.push(aD)
        }
        0 === sD.length && sD.push(TD[0]);
        const ID = aD[mD];
        let uD = nD;
        if (cD.get(ID) > 1) {
          var yD;
          const DD = null !== (yD = kD.get(ID)) && void 0 !== yD ? yD : nD;
          uD = Math.max(Math.min(vD, DD), 0), kD.set(ID, DD - uD)
        }
        return {
          shownItems: sD,
          need: vD,
          have: uD,
          missing: Math.max(vD - uD, 0)
        }
      }))
    }

    function LI(DD, ED, aD) {
      const cD = DD.trim().toLowerCase();
      if ("" === cD) return 0;
      let mD = null;
      for (const kD of ED) {
        const DD = kD.toLowerCase().indexOf(cD);
        if (0 === DD) return 0;
        DD > 0 && (mD = 1)
      }
      if (null !== mD) return mD;
      for (const kD of aD)
        if (kD.toLowerCase().includes(cD)) return 2;
      return null
    }

    function xI(DD) {
      return DD.map((DD => {
        var ED;
        return DD ? {
          name: DD.name,
          amount: null !== (ED = DD.amount) && void 0 !== ED ? ED : 1
        } : null
      }))
    }

    function iI(DD) {
      return DD < 1e3 ? `${DD}` : DD < 1e4 ? Math.floor(DD / 100) / 10 + "k" : `${Math.floor(DD/1e3)}k`
    }
    var zI = aD(43228),
      fI = aD(3836);
    const lI = Hm.h,
      hI = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      YI = () => {
        const DD = (0, YE.d)();
        return DD ? DD.getPadRepeatTiming(hI) : hI
      };

    function UI(DD, ED, aD) {
      var cD, mD;
      const kD = (0, pD.y)(ED, DD);
      let TD = null === (cD = ED[DD]) || void 0 === cD ? void 0 : cD.description;
      if (aD && (null === (mD = (0, zI.g)().get(DD)) || void 0 === mD || !mD.hideIngredients)) {
        TD ? (TD = (0, fD.jb)(TD), TD.push({
          str: "\n"
        })) : TD = [], TD.push({
          str: "\n"
        }), TD.push({
          str: "Can be crafted from:\n"
        });
        for (const DD of aD) "string" === typeof DD && (TD.push({
          icon: DD,
          style: {
            fontSize: "1.5em"
          }
        }), TD.push({
          str: " "
        }), TD.push(...(0, fD.jb)((0, pD.y)(ED, DD))), TD.push({
          str: "\n"
        }))
      }
      return {
        name: kD,
        desc: TD
      }
    }

    function pI(DD) {
      let {
        name: ED,
        Uv: aD
      } = DD;
      return `${ED}_${aD}`
    }

    function gI(DD) {
      var ED;
      let {
        onClick: aD,
        itemName: cD,
        recipeId: mD,
        isSelected: TD,
        haveIngredients: nD,
        craftable: sD,
        setHovered: yD,
        padActions: SD,
        marked: CD,
        lock: FD,
        itemInfo: jD
      } = DD;
      const VD = (0, kD.useRef)(null);
      return (0, RI.h)(VD, {
        press: DD => !nD || "secondary" === DD && !sD ? (SD.refuse(), !1) : "primary" === DD ? (SD.choose(), !0) : SD.craft(),
        release: SD.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, uD.jsxs)("div", {
        ref: VD,
        className: vD()("InvenItem", {
          CraftableItemNotEnoughIngredients: !nD && !FD,
          CraftableItemMarked: CD,
          CraftableItemLocked: void 0 !== FD,
          CraftableItemLockedFar: (null !== (ED = null === FD || void 0 === FD ? void 0 : FD.stepsAway) && void 0 !== ED ? ED : 1) > 1
        }),
        "data-recipe-key": mD,
        "data-click-sound": "on",
        "data-pad-inventory-default": TD ? "" : void 0,
        onClick: aD,
        style: {
          cursor: TD ? null : "pointer"
        },
        onPointerEnter: DD => {
          null === yD || void 0 === yD || yD(!0, UI(cD, jD)), !TD && (0, XI.o)(DD.nativeEvent) && (0, aE.f)() && aD()
        },
        onPointerLeave: () => {
          null === yD || void 0 === yD || yD(!1)
        },
        children: [(0, uD.jsx)(qD.e, {
          itemName: cD,
          amount: 1
        }), CD && (0, uD.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), FD && (0, uD.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, uD.jsx)(JD.e, {
            name: "lock"
          }), (0, uD.jsx)(ID.c, {
            text: FD.tag
          })]
        })]
      })
    }

    function ZI(DD) {
      let {
        idx: ED,
        status: aD,
        shownItem: cD,
        dim: mD,
        onHoverStart: TD,
        onHoverEnd: nD,
        onPadBack: sD
      } = DD;
      const ID = (0, kD.useRef)(null);
      (0, RI.h)(ID, {
        press: () => !1,
        back: sD,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const yD = aD.need > 0 ? Math.min(aD.have / aD.need, 1) : 1;
      return (0, uD.jsxs)("div", {
        ref: ID,
        className: vD()("CupTile", {
          Short: aD.missing > 0
        }),
        style: {
          width: mD,
          height: mD
        },
        "data-craft-ingredient": ED,
        onPointerEnter: TD,
        onPointerLeave: nD,
        children: [(0, uD.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${yD})`
          }
        }), (0, uD.jsx)(qD.e, {
          itemName: cD,
          amount: 0
        }), (0, uD.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [iI(aD.have), "/", iI(aD.need)]
        })]
      })
    }

    function OI(DD) {
      var ED, aD, cD, mD, TD;
      let {
        show: nD,
        recipeItem: {
          name: sD,
          Uv: yD,
          requires: SD,
          produces: FD,
          haveIngredients: jD
        },
        detail: VD,
        onCraft: eD,
        setHovered: bD,
        craftButtonRef: WD,
        onPadBack: wD,
        showPadShortcut: AD,
        refusedCount: PD,
        lock: ND,
        itemInfo: GD
      } = DD;
      const {
        t: tD
      } = (0, MD.H)(), KD = null !== VD && !VD.roomForOne, HD = null !== (ED = null === VD || void 0 === VD ? void 0 : VD.craftAllTimes) && void 0 !== ED ? ED : 0, QD = oI(SD, (DD => {
        var ED;
        return null !== (ED = null === VD || void 0 === VD ? void 0 : VD.amounts[DD]) && void 0 !== ED ? ED : 0
      }));
      let rD = "4rem",
        BD = 4;
      3 === SD.length || 4 === SD.length ? rD = "3.75rem" : SD.length >= 5 && (rD = "3rem"), 4 === SD.length ? BD = 2 : SD.length <= 6 && (BD = 3);
      const JD = `calc(${BD} * ${rD} + ${BD-1} * 0.4rem + 1px)`,
        RD = (0, kD.useRef)(null),
        XD = (0, kD.useRef)(null);
      (0, kD.useLayoutEffect)((() => {
        RD.current.scrollTop = 0
      }), [sD, yD]);
      const oD = (0, kD.useRef)(PD);
      (0, kD.useEffect)((() => {
        if (PD === oD.current) return;
        oD.current = PD;
        const DD = (0, fI.e)() ? [{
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
        for (const cD of null !== (ED = null === (aD = RD.current) || void 0 === aD ? void 0 : aD.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== ED ? ED : []) {
          var ED, aD;
          cD.animate(DD, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [PD]);
      const LD = (DD, ED, aD) => {
          var cD;
          if ((0, zI.g)().has(sD)) return void(aD && clearInterval(xD.current));
          const mD = null !== (cD = null === VD || void 0 === VD ? void 0 : VD.resultStackable) && void 0 !== cD && cD,
            kD = xI(CD.gameBridge.latest("inventory").player),
            {
              pv: TD,
              yn: vD,
              amountAddedToSlot: nD
            } = CD.gameBridge.send("craftRecipe", {
              name: sD,
              Uv: yD,
              times: ED || DD && mD ? null : 1
            });
          if (TD > 0) {
            const ED = [],
              cD = new Set(SD.flatMap((DD => {
                let {
                  items: ED
                } = DD;
                return ED
              }))),
              TD = function(DD, ED, aD) {
                const cD = [];
                for (let mD = 0; mD < DD.length; mD++) {
                  const kD = DD[mD];
                  if (!kD || !aD.has(kD.name)) continue;
                  const TD = ED[mD],
                    vD = (null === TD || void 0 === TD ? void 0 : TD.name) === kD.name ? TD.amount : 0;
                  vD < kD.amount && cD.push({
                    idx: mD,
                    itemName: kD.name,
                    amount: kD.amount - vD
                  })
                }
                return cD
              }(kD, xI(CD.gameBridge.latest("inventory").player), cD).slice(0, 12),
              uD = aD ? 0 : Math.min(50, 400 / TD.length),
              yD = aD ? 220 : 320;
            for (const DD of TD) {
              var ID;
              const aD = SD.findIndex((ED => {
                  let {
                    items: aD
                  } = ED;
                  return aD.includes(DD.itemName)
                })),
                cD = null === (ID = RD.current) || void 0 === ID ? void 0 : ID.querySelector(`[data-craft-ingredient="${aD}"]`),
                mD = (0, pD.f)(DD.idx);
              cD && mD && ED.push({
                kind: "ingredient",
                itemName: DD.itemName,
                amount: DD.amount,
                yn: DD.idx,
                from: mD,
                to: (0, pD.f)(cD),
                delayMs: Math.round(ED.length * uD),
                durationMs: yD
              })
            }
            let FD;
            if (null !== vD && nD > 0 && XD.current) {
              const DD = ED.length > 0 ? ED[ED.length - 1].delayMs + .6 * yD : 0;
              FD = {
                itemName: sD,
                amount: nD,
                yn: vD,
                from: (0, pD.f)(XD.current),
                delayMs: Math.round(DD)
              }
            }
            eD(FD, DD && !mD ? vD : null, ED), nI.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        xD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => () => {
        clearInterval(xD.current)
      }), []);
      const iD = (DD, ED) => {
          LD(DD, !1, !1), clearInterval(xD.current), ED && (xD.current = setTimeout((() => {
            xD.current = setInterval((() => {
              LD(DD, !1, !0)
            }), ED.intervalMs)
          }), ED.initialDelayMs))
        },
        zD = () => {
          clearInterval(xD.current)
        },
        fD = !jD || KD || Boolean(ND),
        lD = (0, kD.useRef)(null),
        hD = null !== (aD = null === (cD = (0, Ia.c)()) || void 0 === cD ? void 0 : cD.hideButtonHints) && void 0 !== aD && aD,
        YD = null !== (mD = null === (TD = (0, YE.d)()) || void 0 === TD ? void 0 : TD.getBoundButton("inventorySecondary")) && void 0 !== mD ? mD : null,
        UD = () => !fD && (LD(!1, !0, !1), !0);
      (0, RI.h)(WD, {
        press: DD => "secondary" === DD ? UD() : !fD && (iD(!1, YI()), !0),
        release: zD,
        back: wD,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, RI.h)(lD, {
        press: UD,
        back: wD,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [gD, ZD] = (0, kD.useState)(0), [OD, dD] = (0, kD.useState)(null);
      (0, kD.useEffect)((() => {
        if (!0 === nD) {
          ZD(0);
          const DD = setInterval((() => {
            ZD((DD => DD + 1))
          }), 1e3);
          return () => {
            clearInterval(DD)
          }
        }
        return () => {}
      }), [nD]);
      const DE = null === VD || void 0 === VD ? void 0 : VD.ingredientsCraftedFrom,
        EE = (0, kD.useRef)(bD);
      (0, kD.useEffect)((() => {
        EE.current = bD
      }), [bD]);
      const aE = !(null === ND || void 0 === ND || !ND.hideIngredients);
      (0, kD.useEffect)((() => {
        var DD, ED;
        if (!OD) return;
        if (aE) return dD(null), void(null === (ED = EE.current) || void 0 === ED || ED.call(EE, !1));
        const aD = OD[gD % OD.length];
        null === (DD = EE.current) || void 0 === DD || DD.call(EE, !0, UI(aD, GD, null === DE || void 0 === DE ? void 0 : DE[aD]))
      }), [OD, gD, GD, DE, aE]);
      const cE = !!ND,
        mE = (0, kD.useRef)(!1);
      (0, kD.useEffect)((() => {
        var DD;
        cE && (clearInterval(xD.current), aE && mE.current && (mE.current = !1, null === (DD = EE.current) || void 0 === DD || DD.call(EE, !1)))
      }), [cE, aE]);
      const kE = (0, pD.y)(GD, sD);
      return (0, uD.jsxs)("div", {
        ref: RD,
        className: "CraftableInfo SmallTextBold",
        children: [(0, uD.jsx)("div", {
          className: "CraftableHeader",
          children: (0, uD.jsx)(ID.c, {
            text: kE
          })
        }), !aE && (0, uD.jsx)("div", {
          className: vD()("CraftableIngredients", {
            Compact: SD.length >= 5
          }),
          style: {
            maxWidth: JD
          },
          children: QD.map(((DD, ED) => {
            const aD = DD.shownItems[gD % DD.shownItems.length];
            return (0, uD.jsx)(ZI, {
              idx: ED,
              status: DD,
              shownItem: aD,
              dim: rD,
              onHoverStart: () => {
                dD(DD.shownItems)
              },
              onHoverEnd: () => {
                dD(null), null === bD || void 0 === bD || bD(!1)
              },
              onPadBack: wD
            }, ED)
          }))
        }), ND && (0, uD.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, uD.jsx)(ID.c, {
            text: ND.reason
          })
        }), !ND && (!jD || KD) && (0, uD.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!jD && "Missing ingredients", (0, uD.jsx)("br", {}), KD && "Inventory is full"]
        }), !aE && (0, uD.jsxs)(uD.Fragment, {
          children: [(0, uD.jsxs)(lI, {
            ref: WD,
            className: "DoCraftButton",
            clickSound: "off",
            onPointerDown: DD => {
              iD((0, pD.E)(DD), (0, XI.o)(DD.nativeEvent) ? YI() : hI)
            },
            onPointerUp: zD,
            onPointerLeave: zD,
            disabled: fD,
            children: [AD && YD && !fD && !hD && (0, uD.jsx)(sa.d, {
              className: "CraftShortcutGlyph",
              glyph: YD
            }), (0, uD.jsx)("div", {
              ref: XD,
              className: "DoCraftItem",
              onPointerEnter: () => {
                mE.current = !0, null === bD || void 0 === bD || bD(!0, UI(sD, GD))
              },
              onPointerLeave: () => {
                mE.current = !1, null === bD || void 0 === bD || bD(!1)
              },
              children: (0, uD.jsx)(qD.e, {
                itemName: sD,
                amount: FD
              })
            })]
          }), (0, uD.jsxs)(lI, {
            ref: lD,
            className: "DoCraftAllButton",
            clickSound: "off",
            onPointerDown: DD => {
              LD((0, pD.E)(DD), !0, !1)
            },
            disabled: fD,
            children: [(0, uD.jsx)("span", {
              className: "CraftAllLabel",
              children: tD("general:craftAll")
            }), HD > 0 && (0, uD.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", iI(HD)]
            })]
          })]
        })]
      })
    }

    function dI(DD) {
      let {
        selectedIdx: ED,
        hidden: aD
      } = DD;
      const cD = (0, gD.v)(),
        mD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => {
        const DD = mD.current,
          cD = null === DD || void 0 === DD ? void 0 : DD.parentElement;
        if (!cD || !DD) return;
        const kD = cD.querySelector(".CraftableItems");
        aD && (DD.style.opacity = "0");
        const TD = new ResizeObserver((() => {
            var mD, TD;
            if (aD) return void(DD.style.opacity = "0");
            const vD = null === kD || void 0 === kD ? void 0 : kD.children[ED],
              nD = null === (mD = null !== (TD = null === vD || void 0 === vD ? void 0 : vD.querySelector(".InvenItem")) && void 0 !== TD ? TD : vD) || void 0 === mD ? void 0 : mD.getBoundingClientRect();
            if (!nD || 0 === nD.width) return void(DD.style.opacity = "0");
            const sD = cD.getBoundingClientRect();
            DD.style.opacity = "1", DD.style.width = `${nD.width}px`, DD.style.height = `${nD.height}px`, DD.style.transform = `translate(${nD.left-sD.left+cD.scrollLeft}px, ${nD.top-sD.top+cD.scrollTop}px)`
          })),
          vD = new MutationObserver((() => {
            TD.unobserve(cD), TD.observe(cD)
          }));
        return TD.observe(cD), kD && (vD.observe(kD, {
          childList: !0,
          subtree: !0
        }), TD.observe(kD)), () => {
          vD.disconnect(), TD.disconnect()
        }
      }), [ED, aD]), (0, uD.jsx)("div", {
        ref: mD,
        className: vD()("SelectionReticle", {
          Secondary: cD
        })
      })
    }

    function Du(DD, ED, aD) {
      return DD ? (0, rI.b)(qI.m, DD) ? Eu(DD, ED, aD) : DD : aD("classicGame:handCrafting")
    }

    function Eu(DD, ED, aD) {
      var cD;
      const mD = null === (cD = ED[DD]) || void 0 === cD ? void 0 : cD.displayName;
      if ("string" === typeof mD) return aD(mD);
      const kD = CD.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(mD) ? mD.map((DD => {
        if ("string" === typeof DD) return DD;
        if ("translationKey" in DD) return aD(DD.translationKey, (0, MD.r)(DD.params, kD));
        if ("str" in DD) {
          if ("string" === typeof DD.str) return DD.str;
          if ("translationKey" in DD.str) return aD(DD.str.translationKey, (0, MD.r)(DD.str.params, kD))
        }
        return ""
      })).join("") : mD && "translationKey" in mD ? aD(mD.translationKey, (0, MD.r)(mD.params, kD)) : DD
    }

    function au(DD, ED) {
      return DD === ED || null !== DD && null !== ED && DD.name === ED.name && DD.Uv === ED.Uv
    }

    function cu(DD) {
      var ED, aD, cD;
      let {
        show: mD,
        onCraft: TD,
        dispatchSelectedCraftable: vD,
        selectedCraftable: nD,
        craftingStation: sD,
        setHovered: ID
      } = DD;
      const {
        t: yD
      } = (0, MD.H)(), [SD, FD] = (0, kD.useState)(""), [jD, VD] = (0, kD.useState)(0);
      (0, kD.useEffect)((() => {
        mD || (FD(""), VD((DD => DD + 1)))
      }), [mD]);
      const [eD, bD] = (0, kD.useState)(sD);
      eD !== sD && (bD(sD), "" !== SD && (FD(""), VD((DD => DD + 1))));
      const WD = (0, kD.useRef)(null),
        wD = (0, kD.useRef)(null),
        AD = (0, aE.h)(),
        PD = AD.showing && "recipe" === AD.kind,
        [ND, GD] = (0, kD.useState)(0),
        tD = null !== sD && void 0 !== sD ? sD : null,
        KD = (0, kD.useRef)(null),
        HD = DD => {
          return !((ED = KD.current) === (aD = DD) || null !== ED && null !== aD && ED.station === aD.station && au(ED.recipe, aD.recipe)) && (KD.current = DD, CD.gameBridge.send("focusCrafting", DD), !0);
          var ED, aD
        };
      HD(mD ? {
        station: tD,
        recipe: (null === (ED = KD.current) || void 0 === ED ? void 0 : ED.station) === tD ? KD.current.recipe : null
      } : null);
      let QD = CD.gameBridge.latest("crafting");
      const rD = (0, YD.j)("itemInfo"),
        qD = "" !== SD.trim(),
        BD = (0, zI.E)(),
        JD = (0, zI.B)(),
        RD = (0, zI.G)(),
        XD = function(DD, ED) {
          const [aD, cD] = (0, kD.useState)(!1);
          (0, kD.useEffect)((() => {
            if (!DD) return void cD(!1);
            const ED = setTimeout((() => {
              cD(!0)
            }), 0);
            return () => {
              clearTimeout(ED)
            }
          }), [DD]);
          const mD = DD && aD,
            TD = (0, kD.useRef)({
              station: ED,
              at: new Map
            });
          return (TD.current.station !== ED || !mD && TD.current.at.size > 0) && (TD.current = {
            station: ED,
            at: new Map
          }), mD ? TD.current.at : null
        }(mD, sD);
      let oD = QD.recipes.filter((DD => {
        let {
          listed: ED
        } = DD;
        return ED
      }));
      if (qD) {
        const DD = [];
        for (const ED of QD.recipes) {
          var LD;
          const aD = null !== (LD = JD.get(ED.name)) && void 0 !== LD && LD.hideIngredients ? [] : ED.requires.flatMap((DD => {
              let {
                items: ED
              } = DD;
              return ED.flatMap((DD => [DD, Eu(DD, rD, yD)]))
            })),
            cD = LI(SD, [ED.name, Eu(ED.name, rD, yD)], aD);
          null !== cD && DD.push({
            item: ED,
            rank: cD
          })
        }
        DD.sort(((DD, ED) => DD.rank - ED.rank)), oD = DD.map((DD => {
          let {
            item: ED
          } = DD;
          return ED
        }))
      } else {
        if (XD && XD.size > 0) {
          const DD = QD.recipes.filter((DD => !DD.listed && XD.has(pI(DD))));
          oD = oD.concat(DD)
        }
        oD = (0, zI.l)(oD, BD, JD, RD), XD && (oD = (0, zI.i)(oD, XD, pI))
      }
      const xD = DD => oD.find((ED => pI(ED) === DD)),
        iD = `${sD}|${SD}`,
        [zD, fD] = (0, kD.useState)(null),
        lD = (null === zD || void 0 === zD ? void 0 : zD.context) === iD ? zD.key : null,
        hD = nD ? pI(nD) : null,
        UD = null !== (aD = null !== (cD = xD(hD)) && void 0 !== cD ? cD : xD(lD)) && void 0 !== aD ? aD : oD[0],
        pD = UD ? pI(UD) : null,
        gD = UD ? {
          name: UD.name,
          Uv: UD.Uv
        } : null;
      mD && HD({
        station: tD,
        recipe: gD
      }) && (QD = CD.gameBridge.latest("crafting")), pD !== hD && pD !== lD && fD(pD ? {
        context: iD,
        key: pD
      } : null), (0, kD.useEffect)((() => () => {
        KD.current = null, CD.gameBridge.send("focusCrafting", null)
      }), []);
      const ZD = au(QD.detail, gD) ? QD.detail : null,
        OD = null !== ZD && !ZD.roomForOne,
        dD = oD.findIndex((DD => pI(DD) === pI(UD))),
        DE = () => wD.current ? (0, RI.e)(wD.current) : null,
        EE = (0, kD.useRef)(null),
        cE = (0, kD.useRef)(0);
      cE.current++;
      const mE = cE.current;
      (0, kD.useEffect)((() => {
        const DD = EE.current;
        if (!DD || mE <= DD.afterRender) return;
        if (EE.current = null, DD.key !== pD) return;
        const ED = DE();
        var aD;
        null !== ED && void 0 !== ED && ED.press("primary") && !DD.held && (null === (aD = ED.release) || void 0 === aD || aD.call(ED))
      }));
      const kE = DD => {
          const ED = {
            name: DD.name,
            Uv: DD.Uv
          };
          return {
            choose: () => {
              (0, PE.q)(), vD(ED), (0, kI.p)(wD.current)
            },
            craft: () => {
              var DD, aD;
              return vD(ED), pI(ED) !== pI(UD) ? (EE.current = {
                key: pI(ED),
                held: !0,
                afterRender: cE.current
              }, !0) : null !== (DD = null === (aD = DE()) || void 0 === aD ? void 0 : aD.press("primary")) && void 0 !== DD && DD
            },
            stopCraft: () => {
              var DD, ED;
              EE.current ? EE.current.held = !1 : null === (DD = DE()) || void 0 === DD || null === (ED = DD.release) || void 0 === ED || ED.call(DD)
            },
            refuse: () => {
              pI(ED) !== pI(UD) && vD(ED), GD((DD => DD + 1))
            }
          }
        },
        TE = () => {
          var DD, ED, aD;
          (0, kI.p)(null !== (DD = null === (ED = WD.current) || void 0 === ED || null === (aD = ED.querySelector(".CraftableItems")) || void 0 === aD ? void 0 : aD.children[dD]) && void 0 !== DD ? DD : null)
        },
        vE = oD.map(pI).join("|"),
        nE = (0, kD.useRef)(vE);
      return (0, kD.useEffect)((() => {
        nE.current !== vE && (nE.current = vE, PD && dD >= 0 && (0, aE.f)() && TE())
      })), (0, uD.jsxs)("div", {
        className: "Craftables",
        children: [(0, uD.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Du(sD, rD, yD)
        }), (0, uD.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, uD.jsx)(JI.c, {
            className: "CraftingSearch",
            placeholderText: yD("general:searchRecipes"),
            defaultValue: SD,
            maxLength: 100,
            onValueChange: DD => {
              FD(DD)
            },
            blurOnEnter: !0
          }, jD), 0 === oD.length && qD && (0, uD.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: yD("general:noRecipesMatchSearch")
          }), oD.length > 0 && (0, uD.jsxs)(uD.Fragment, {
            children: [(0, uD.jsxs)("div", {
              ref: WD,
              className: "CraftablesLeftSide",
              children: [(0, uD.jsx)(BI.e, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(oD.map((DD => {
                  let {
                    name: ED,
                    Uv: aD,
                    haveIngredients: cD
                  } = DD;
                  return {
                    name: ED,
                    Uv: aD,
                    haveIngredients: cD
                  }
                })))],
                observing: mD,
                children: oD.map((DD => {
                  const {
                    name: ED,
                    Uv: aD,
                    haveIngredients: cD
                  } = DD, mD = pI(DD);
                  return (0, uD.jsx)(gI, {
                    recipeId: mD,
                    itemName: ED,
                    onClick: () => {
                      vD({
                        name: ED,
                        Uv: aD
                      })
                    },
                    isSelected: pI(UD) === mD,
                    haveIngredients: cD,
                    craftable: cD && !JD.has(ED) && !(pI(UD) === mD && OD),
                    setHovered: ID,
                    padActions: kE(DD),
                    marked: BD.has(ED),
                    lock: JD.get(ED),
                    itemInfo: rD
                  }, mD)
                }))
              }), (0, uD.jsx)(dI, {
                selectedIdx: dD,
                hidden: PD && AD.steppingSlots
              })]
            }), (0, uD.jsx)(OI, {
              show: mD,
              recipeItem: UD,
              detail: ZD,
              onCraft: TD,
              setHovered: ID,
              craftButtonRef: wD,
              onPadBack: TE,
              showPadShortcut: PD,
              refusedCount: ND,
              lock: JD.get(UD.name),
              itemInfo: rD
            })]
          })]
        })]
      })
    }
    const mu = "ScrollbarTouchStrip";

    function ku(DD) {
      let {
        scrollerRef: ED,
        panel: aD,
        stopAt: cD
      } = DD;
      const mD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => {
        const DD = ED.current,
          kD = mD.current;
        if (!DD || !kD) return;
        const TD = () => {
          var ED, mD;
          const TD = DD.scrollHeight - DD.clientHeight > 1;
          kD.style.display = TD ? "" : "none";
          const vD = TD && kD.offsetParent ? function(DD, ED) {
            let aD = 0,
              cD = 0,
              mD = DD;
            for (; mD !== ED;) {
              aD += mD.offsetLeft, cD += mD.offsetTop;
              const DD = mD.offsetParent;
              if (!DD) return null;
              DD !== ED && (aD += DD.clientLeft, cD += DD.clientTop), mD = DD
            }
            return {
              x: aD,
              y: cD
            }
          }(DD, kD.offsetParent) : null;
          if (!vD) return void(kD.style.display = "none");
          const nD = vD.x + DD.clientLeft + DD.clientWidth,
            sD = vD.y + DD.clientTop;
          let ID = 44;
          const uD = DD.getBoundingClientRect(),
            yD = DD.offsetWidth / Math.max(1, uD.width),
            SD = uD.left + (DD.clientLeft + DD.clientWidth) / yD,
            CD = null === cD || void 0 === cD || null === (ED = cD()) || void 0 === ED ? void 0 : ED.getBoundingClientRect(),
            FD = !!CD && CD.top < uD.bottom && CD.bottom > uD.top && CD.left >= SD && CD ? CD.left : null === aD || void 0 === aD || null === (mD = aD()) || void 0 === mD ? void 0 : mD.getBoundingClientRect().right;
          void 0 !== FD && (ID = Math.max(0, Math.min(ID, (FD - SD) * yD))), kD.style.left = `${nD}px`, kD.style.top = `${sD}px`, kD.style.width = `${ID}px`, kD.style.height = `${DD.clientHeight}px`
        };
        TD(), window.addEventListener("resize", TD);
        const vD = new ResizeObserver(TD);
        vD.observe(DD);
        const nD = () => {
          for (const ED of DD.children) vD.observe(ED)
        };
        nD();
        const sD = new MutationObserver((() => {
          nD(), TD()
        }));
        sD.observe(DD, {
          childList: !0
        });
        for (const ED of [kD.parentElement, kD.offsetParent, null === aD || void 0 === aD ? void 0 : aD(), null === cD || void 0 === cD ? void 0 : cD()]) ED && vD.observe(ED);
        return () => {
          window.removeEventListener("resize", TD), vD.disconnect(), sD.disconnect()
        }
      }), [ED, aD, cD]);
      return (0, uD.jsx)("div", {
        ref: mD,
        className: mu,
        onPointerDown: DD => {
          const aD = ED.current,
            cD = mD.current;
          if (!aD || !cD) return;
          DD.preventDefault(), DD.stopPropagation();
          const kD = cD.getBoundingClientRect(),
            TD = cD.offsetHeight / Math.max(1, kD.height),
            vD = function(DD) {
              let {
                y: ED,
                clientHeight: aD,
                scrollHeight: cD,
                scrollTop: mD
              } = DD;
              const kD = aD,
                TD = Math.max(1, cD - aD),
                vD = Math.min(kD, kD * aD / Math.max(1, cD)),
                nD = (kD - vD) * Math.min(TD, Math.max(0, mD)) / TD,
                sD = Math.max(0, (44 - vD) / 2);
              return ED >= nD - sD && ED <= nD + vD + sD ? {
                kind: "drag",
                scrollPerPixel: TD / Math.max(1, kD - vD)
              } : {
                kind: "page",
                by: (ED < nD ? -1 : 1) * aD * .875
              }
            }({
              y: (DD.clientY - kD.top) * TD,
              clientHeight: aD.clientHeight,
              scrollHeight: aD.scrollHeight,
              scrollTop: aD.scrollTop
            });
          if ("page" === vD.kind) return void aD.scrollBy({
            top: vD.by,
            behavior: "smooth"
          });
          cD.setPointerCapture(DD.pointerId);
          const nD = DD.pointerId,
            sD = DD.clientY,
            ID = aD.scrollTop,
            uD = DD => {
              DD.pointerId === nD && (aD.scrollTop = ID + (DD.clientY - sD) * TD * vD.scrollPerPixel)
            },
            yD = DD => {
              DD.pointerId === nD && (cD.removeEventListener("pointermove", uD), cD.removeEventListener("pointerup", yD), cD.removeEventListener("pointercancel", yD))
            };
          cD.addEventListener("pointermove", uD), cD.addEventListener("pointerup", yD), cD.addEventListener("pointercancel", yD)
        },
        onWheel: DD => {
          const aD = ED.current;
          if (aD) {
            const ED = DD.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : DD.deltaMode === WheelEvent.DOM_DELTA_PAGE ? aD.clientHeight : 1;
            aD.scrollTop += DD.deltaY * ED
          }
        },
        onPointerUp: DD => DD.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var Tu = aD(3074),
      vu = aD(13573);
    class nu {
      constructor(DD, ED, aD) {
        this.commit = DD, this.delayMs = ED, this.defers = aD, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const DD = this.pending;
          null !== DD && (this.pending = null, this.commit(DD))
        }
      }
      type(DD) {
        this.pending = DD, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(DD) {
        var ED;
        return null !== (ED = this.pending) && void 0 !== ED ? ED : DD
      }
      isHeld() {
        return this.held
      }
      setHeld(DD) {
        this.held = DD, DD || this.flush()
      }
    }

    function su(DD, ED) {
      for (let aD = DD.indexOf(ED); - 1 !== aD; aD = DD.indexOf(ED, aD + 1))
        if (0 === aD || !/[\p{L}\p{N}]/u.test(DD[aD - 1])) return !0;
      return !1
    }
    const Iu = () => document.querySelector(".Inventory .InvenBodyRight"),
      uu = () => document.querySelector(".Inventory .InvenLeftSide");

    function yu(DD) {
      return null === DD ? "creativeInventory:all" : `creativeInventory:${DD}`
    }

    function Su(DD) {
      let {
        category: ED
      } = DD;
      return null === ED ? (0, uD.jsx)(JD.e, {
        name: "layer-group"
      }) : (0, uD.jsx)(qD.e, {
        itemName: VT.creativeItemCategoryIcons[ED],
        amount: 0
      })
    }

    function Cu(DD) {
      let {
        labelKey: ED,
        isSelected: aD,
        onSelect: cD,
        setHovered: mD,
        children: kD
      } = DD;
      return (0, uD.jsx)("div", {
        className: vD()("CreativeCategoryTab", {
          Selected: aD
        }),
        "data-click-sound": "on",
        onClick: cD,
        onPointerEnter: DD => {
          (0, pD.x)(DD) || mD(!0, {
            name: {
              translationKey: ED
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          mD(!1)
        },
        children: kD
      })
    }

    function Fu(DD) {
      let {
        categories: ED,
        selectedCategory: aD,
        onSelect: cD
      } = DD;
      const {
        t: mD
      } = (0, MD.H)(), [TD, nD] = (0, kD.useState)(!1), sD = (0, kD.useRef)(null), ID = (0, kD.useCallback)((() => {
        nD(!1)
      }), []);
      return (0, Tu.e)(sD, ID), (0, uD.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: sD,
        children: [(0, uD.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          "data-click-sound": "on",
          onClick: () => {
            nD(!TD)
          },
          children: [(0, uD.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, uD.jsx)(Su, {
              category: aD
            })
          }), (0, uD.jsx)("span", {
            children: mD(yu(aD))
          }), (0, uD.jsx)(JD.e, {
            name: TD ? "caret-up" : "caret-down"
          })]
        }), TD && (0, uD.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: ED.map((DD => (0, uD.jsxs)("div", {
            className: vD()("CreativeCategoryDropdownOption", {
              Selected: aD === DD
            }),
            "data-click-sound": "on",
            onClick: () => {
              cD(DD), nD(!1)
            },
            children: [(0, uD.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, uD.jsx)(Su, {
                category: DD
              })
            }), (0, uD.jsx)("span", {
              children: mD(yu(DD))
            })]
          }, null !== DD && void 0 !== DD ? DD : "all")))
        })]
      })
    }
    const ju = (0, kD.memo)((function(DD) {
      let {
        creativeScrollDiv: ED,
        playerInvenNumSlots: aD,
        getSetHoveringForIdx: cD,
        getPointerDownForIdx: mD,
        getPointerUpForIdx: TD,
        creativeSearchVal: nD,
        setCreativeSearchVal: ID,
        creativeCategory: yD,
        setCreativeCategory: SD,
        show: FD
      } = DD;
      const {
        t: jD
      } = (0, MD.H)(), VD = (0, YD.j)("creativeVisibility"), {
        userContext: eD
      } = (0, Ym.d)(), wD = (0, WD.l)("canUseDevCreativeItems"), AD = eD.playerHasRank("developer") || !!wD, PD = (0, kD.useMemo)((() => eu("", VD, AD)), [VD, AD]);
      (0, kD.useEffect)((() => {
        const DD = (0, VT.creativeItemIds)();
        CD.gameBridge.send("prewarmCreativeIcons", PD.filter((ED => !(0, VT.showOnlyInCreativeCategory)(DD[ED]))).slice(0, 63).map((ED => String(DD[ED]))))
      }), [PD]);
      const ND = (0, kD.useMemo)((() => {
          const DD = (0, VT.creativeItemIds)(),
            ED = new Set(PD.map((ED => (0, VT.creativeCategoryOf)(DD[ED]))));
          return VT.creativeItemCategories.filter((DD => ED.has(DD)))
        }), [PD]),
        GD = null !== yD && ND.includes(yD) ? yD : null,
        tD = (0, kD.useMemo)((() => "" === nD ? PD : eu(nD, VD, AD)), [PD, nD, VD, AD]),
        KD = (0, kD.useMemo)((() => {
          const DD = (0, VT.creativeItemIds)();
          if (null !== GD) {
            const ED = tD.filter((ED => (0, VT.creativeCategoryOf)(DD[ED]) === GD));
            return "" !== nD ? ED : (0, VT.orderCreativeTabIdxs)(ED)
          }
          return "" === nD ? tD.filter((ED => !(0, VT.showOnlyInCreativeCategory)(DD[ED]))) : tD
        }), [tD, GD, nD]),
        HD = cD();

      function QD(DD) {
        SD(DD), ED.current.scrollTop = 0
      }
      const rD = [null, ...ND],
        {
          isTouchScreen: qD
        } = (0, bD.n)(["isTouchScreen"]),
        BD = !qD,
        RD = (0, kD.useRef)(null),
        [XD, oD] = (0, kD.useState)(0);
      (0, kD.useEffect)((() => {
        const DD = RD.current;
        if (!DD) return;
        const ED = new ResizeObserver((DD => {
          oD(DD[0].contentRect.height)
        }));
        return ED.observe(DD), () => {
          ED.disconnect()
        }
      }), [BD]);
      const LD = (0, kD.useRef)(null),
        xD = (0, kD.useCallback)((function DD() {
          "up" === LD.current ? ED.current.scrollTop -= 10 : "down" === LD.current && (ED.current.scrollTop += 10), LD.current && requestAnimationFrame(DD)
        }), [ED]),
        iD = (0, kD.useCallback)((function(DD) {
          LD.current || (LD.current = DD, xD())
        }), [xD]);

      function zD() {
        LD.current = null
      }
      const fD = (0, kD.useRef)({
        creativeSearchVal: nD,
        setCreativeSearchVal: ID
      });
      fD.current = {
        creativeSearchVal: nD,
        setCreativeSearchVal: ID
      };
      const [lD] = (0, kD.useState)((() => new nu((DD => {
        fD.current.setCreativeSearchVal(DD)
      }), 250, gD.j))), hD = DD => {
        var aD;
        null === (aD = ED.current) || void 0 === aD || aD.classList.toggle("CreativeItemSlotsStale", DD)
      };
      (0, sD.e)(vu.c, (DD => {
        lD.setHeld(DD), DD || hD(!1)
      })), (0, kD.useEffect)((() => lD.flush), [lD]);
      const UD = (0, uD.jsx)(JI.c, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: nD,
          maxLength: 1e4,
          onValueChange: (DD, ED) => {
            "" === lD.getTyped(fD.current.creativeSearchVal) && "" !== DD && SD(null), lD.type(DD), hD(lD.isHeld())
          },
          onEnter: lD.flush,
          blurOnEnter: !0
        }),
        pD = (0, uD.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [qD && (0, uD.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, uD.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                (0, PE.q)(), iD("up")
              },
              onPointerLeave: zD,
              onPointerUp: zD,
              children: (0, uD.jsx)(JD.e, {
                name: "arrow-up"
              })
            }), (0, uD.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                (0, PE.q)(), iD("down")
              },
              onPointerLeave: zD,
              onPointerUp: zD,
              children: (0, uD.jsx)(JD.e, {
                name: "arrow-up"
              })
            })]
          }), (0, uD.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: ED,
            children: [0 === KD.length && "" !== nD && (0, uD.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: jD("general:noResults")
            }), (0, uD.jsx)(BI.e, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [nD, GD],
              observerRoot: "CreativeItemSlots",
              observing: FD,
              children: KD.map((DD => {
                const ED = aD + DD;
                return (0, uD.jsx)(DE, {
                  idx: ED,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: cD(ED),
                  pointerDown: mD(ED),
                  pointerUp: TD(ED)
                }, ED)
              }))
            })]
          }), qD && (0, uD.jsx)(ku, {
            scrollerRef: ED,
            panel: uu,
            stopAt: Iu
          })]
        });
      return (0, uD.jsxs)("div", {
        className: vD()("CreativeItemSlotsWrapper", BD ? "WithRail" : "WithDropdown"),
        children: [BD && (0, uD.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: RD,
          style: {
            "--rail-height": XD > 0 ? `${XD}px` : void 0,
            "--tab-rows": Math.ceil(rD.length / 2)
          },
          children: rD.map((DD => (0, uD.jsx)(Cu, {
            labelKey: yu(DD),
            isSelected: GD === DD,
            onSelect: () => {
              QD(DD)
            },
            setHovered: HD,
            children: (0, uD.jsx)(Su, {
              category: DD
            })
          }, null !== DD && void 0 !== DD ? DD : "all")))
        }), (0, uD.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, uD.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [UD, !BD && (0, uD.jsx)(Fu, {
              categories: rD,
              selectedCategory: GD,
              onSelect: QD
            })]
          }), pD]
        })]
      })
    }));

    function Vu(DD) {
      var ED;
      return null !== (ED = (0, jT.e)(DD)) && void 0 !== ED ? ED : ""
    }

    function eu(DD, ED, aD) {
      let {
        publicLobby: cD,
        shownInGame: mD
      } = ED;
      const kD = DD.toLowerCase(),
        TD = (0, VT.creativeItemIds)(),
        vD = DD => {
          var ED;
          const kD = TD[DD];
          return !(0, VT.itemIsDisabled)(kD, cD, null === (ED = mD[Vu(kD)]) || void 0 === ED || ED, aD)
        };
      if ("" === kD) return TD.map(((DD, ED) => ED)).filter((DD => !(0, VT.showOnlyInCreativeSearch)(TD[DD]))).filter(vD);
      const nD = function(DD, ED) {
        const aD = [],
          cD = [],
          mD = [];
        for (const [kD, TD] of DD.entries()) TD === ED ? aD.push(kD) : su(TD, ED) ? cD.push(kD) : TD.includes(ED) && mD.push(kD);
        return [...aD, ...cD, ...mD]
      }(TD.map((DD => Vu(DD).toLowerCase())), kD);
      for (const [sD, ID] of(0, VT.creativeAltNames)())
        for (const DD of ID)
          if (DD.toLowerCase().includes(kD)) {
            const DD = TD.indexOf(sD);
            nD.includes(DD) || nD.push(DD)
          } return nD.filter(vD)
    }
    var bu = aD(40080);

    function Wu(DD) {
      return DD > uE.e
    }

    function wu(DD) {
      const ED = DD / 2,
        aD = [];
      for (let cD = 0; cD < ED / 6; cD++)
        for (let DD = 0; DD < 12; DD++) {
          const mD = DD < 6 ? 0 : ED;
          aD.push(mD + 6 * cD + DD % 6)
        }
      return aD
    }

    function Mu(DD) {
      let {
        numSlots: ED,
        renderSlot: aD
      } = DD;
      const {
        t: cD
      } = (0, MD.H)(), mD = (0, kD.useRef)(null);
      var TD;
      return TD = mD, (0, kD.useLayoutEffect)((() => {
        var DD;
        const ED = null === (DD = TD.current) || void 0 === DD ? void 0 : DD.closest(".InvenBody");
        if (!ED) return;
        const aD = () => {
          ED.style.zoom = "";
          const DD = parseFloat(getComputedStyle(document.documentElement).fontSize),
            aD = window.innerWidth - 2 * DD,
            cD = ED.getBoundingClientRect().width;
          cD > aD && (ED.style.zoom = "" + aD / cD)
        };
        return aD(), window.addEventListener("resize", aD), () => {
          window.removeEventListener("resize", aD), ED.style.zoom = ""
        }
      }), [TD]), (0, uD.jsxs)("div", {
        ref: mD,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, uD.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: cD("doubleChest:title")
        }), (0, uD.jsx)("div", {
          className: "GridItemSlots",
          children: wu(ED).map((DD => aD(DD)))
        })]
      })
    }

    function Au(DD) {
      let {
        ba: ED,
        initialPasskey: aD
      } = DD;
      const {
        t: cD
      } = (0, MD.H)(), [mD, TD] = (0, kD.useState)(aD), [vD, nD] = (0, kD.useState)(aD);
      (0, kD.useEffect)((() => {
        TD(aD), nD(aD)
      }), [...ED]);
      return (0, uD.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, uD.jsx)("div", {
          className: "SmallTextBold",
          children: cD("ironChest:currentPasskey", {
            currentPasskey: mD.join("")
          })
        }), (0, uD.jsx)(MI, {
          className: "IronChestPasskeyEditor",
          Rv: vD,
          onPasskeyUpdated: nD,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            CD.gameBridge.send("changeIronChestPasskey", {
              pos: [...ED],
              Rv: [...vD]
            }), TD([...vD])
          }
        })]
      })
    }

    function Pu(DD, ED) {
      return "Iron" === DD.type && DD.ironChest.ownerDbId === ED
    }

    function Nu(DD) {
      let {
        variation: ED,
        canCraft: aD,
        show: cD,
        creativeMounted: mD,
        specialItemRef: kD,
        draggedInfo: TD,
        getSetHovering: nD,
        getPointerDownForIdx: sD,
        getPointerUpForIdx: ID,
        enchantingTablePosition: yD,
        enchantingTableBlockName: SD,
        selectedCraftable: CD,
        dispatchSelectedCraftable: FD,
        creativeScrollDiv: jD,
        creativeSearchVal: VD,
        setCreativeSearchVal: eD,
        creativeCategory: bD,
        setCreativeCategory: WD,
        onCraft: wD
      } = DD;
      const {
        userContext: AD
      } = (0, Ym.d)(), {
        t: PD
      } = (0, MD.H)(), ND = (0, YD.h)("inventory", (DD => DD.chest)), GD = (0, YD.h)("inventory", (DD => DD.player.length)), tD = (0, YD.h)("inventory", (DD => DD.creative));
      if (0 === GD) return null;
      let KD, HD;
      const QD = DD => {
          const ED = GD + DD;
          return (0, uD.jsx)(DE, {
            idx: ED,
            draggedInfo: TD,
            specialItemInfo: kD.current,
            setHovered: nD(ED),
            pointerDown: sD(ED),
            pointerUp: ID(ED)
          }, ED)
        },
        rD = ND ? (0, bu.b)(ND.type) : null;
      if (rD) KD = vD()("InvenLeftSideChestCustom", rD.className), HD = (0, uD.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: rD.render({
          ba: ND.pos,
          renderSlot: QD
        })
      });
      else if (ND) {
        const DD = ND.pos,
          ED = "Iron" === ND.type || "Moonstone" === ND.type ? ND.type : "Standard";
        KD = `InvenLeftSideChest${ED}`;
        const aD = Wu(ND.numSlots);
        HD = (0, uD.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [Pu(ND, AD.whamm) && (0, uD.jsx)(Au, {
            ba: DD,
            initialPasskey: ND.ironChest.Rv
          }), aD && (0, uD.jsx)(Mu, {
            numSlots: ND.numSlots,
            renderSlot: QD
          }), !aD && (0, uD.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, uD.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: PD("Moonstone" === ED ? "item:moonstoneChest" : "Iron" === ED ? "item:ironChest" : "item:chest")
            }), (0, uD.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(ND.numSlots).fill(0).map(((DD, ED) => QD(ED)))
            })]
          })]
        })
      } else if (!tD || ED && aD)
        if (aD && "Enchanting Table" === ED) KD = `InvenLeftSide${(null!==SD&&void 0!==SD?SD:"").replace(/ /gi,"")}`, HD = (0, uD.jsx)(KI, {
          specialItemInfo: kD.current,
          setHovered: nD,
          pointerDown: sD(UD),
          pointerUp: ID(UD),
          enchantingTablePosition: yD,
          enchantingTableBlockName: SD
        });
        else if (aD && "Salvaging Table" === ED) KD = "InvenLeftSideSalvagingTable", HD = (0, uD.jsx)(QI, {
        specialItemInfo: kD.current,
        setSpecialItemInfo: DD => {
          kD.current = DD
        },
        setHovered: nD,
        pointerDown: sD(UD),
        pointerUp: ID(UD)
      });
      else {
        if (!aD) return null;
        KD = `InvenLeftSide${(null!==ED&&void 0!==ED?ED:"HandCrafting").replace(/ /gi,"")}`, HD = (0, uD.jsx)(cu, {
          show: cD,
          onCraft: wD,
          craftingStation: ED,
          selectedCraftable: CD,
          dispatchSelectedCraftable: FD,
          setHovered: nD()
        })
      } else KD = "InvenLeftSideCreative", HD = mD ? (0, uD.jsx)(ju, {
        creativeScrollDiv: jD,
        playerInvenNumSlots: GD,
        getSetHoveringForIdx: nD,
        getPointerDownForIdx: sD,
        getPointerUpForIdx: ID,
        creativeSearchVal: VD,
        setCreativeSearchVal: eD,
        creativeCategory: bD,
        setCreativeCategory: WD,
        show: cD
      }) : null;
      const qD = !!ND || aD && !!ED;
      return (0, uD.jsx)(tm.c, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${KD}`,
        "data-pad-inventory-start": qD ? "" : void 0,
        children: HD
      })
    }
    var Gu = aD(421),
      tu = aD(24993),
      Ku = aD(24996),
      Hu = aD(25002);
    const Qu = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: aD(25011)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: Ku
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: Hu
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: aD(25016)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: tu
      }
    };

    function ru(DD) {
      const {
        sprite: ED,
        image: aD
      } = Qu[DD];
      return fs(ED, os.f.ITEM, aD)
    }

    function qu(DD) {
      let {
        draggedInfo: ED,
        specialItemInfo: aD,
        craftFlyAnims: cD,
        getSetHovering: mD,
        getPointerDownForIdx: kD,
        getPointerUpForIdx: TD,
        variation: vD,
        canCraft: nD,
        isNewSlot: sD
      } = DD;
      const ID = (0, YD.h)("inventory", (DD => DD.player.length));
      return 0 === ID ? null : (0, uD.jsxs)(tm.c, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, uD.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(Gu.e.length).fill(0).map(((DD, yD) => {
            const SD = ID - Gu.e.length + yD;
            return (0, uD.jsx)(DE, {
              idx: SD,
              draggedInfo: ED,
              specialItemInfo: aD,
              craftFlyHoldbackInfo: vE(cD, SD),
              setHovered: mD(SD),
              pointerDown: kD(SD),
              pointerUp: TD(SD),
              defaultIconB64: ru(Gu.e[yD]),
              variation: nD ? vD : void 0,
              showNewDot: sD(SD)
            }, SD)
          }))
        }), (0, uD.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(ID - 10 - Gu.e.length).fill(0).map(((DD, yD) => {
            const SD = ID - Gu.e.length - yD - 1;
            return (0, uD.jsx)(DE, {
              idx: SD,
              draggedInfo: ED,
              specialItemInfo: aD,
              craftFlyHoldbackInfo: vE(cD, SD),
              setHovered: mD(SD),
              pointerDown: kD(SD),
              pointerUp: TD(SD),
              variation: nD ? vD : void 0,
              showNewDot: sD(SD)
            }, SD)
          }))
        })]
      })
    }
    var Bu = aD(6422);
    const Ju = {};

    function Ru(DD, ED) {
      var aD, cD, mD, kD, TD, vD, nD, sD;
      return DD.name === ED.name && ((null === (aD = DD.attributes) || void 0 === aD || null === (cD = aD.customAttributes) || void 0 === cD ? void 0 : cD.stackKey) === (null === (mD = ED.attributes) || void 0 === mD || null === (kD = mD.customAttributes) || void 0 === kD ? void 0 : kD.stackKey) && (!0 !== (null === (TD = DD.attributes) || void 0 === TD || null === (vD = TD.customAttributes) || void 0 === vD ? void 0 : vD.unstackable) && !0 !== (null === (nD = ED.attributes) || void 0 === nD || null === (sD = nD.customAttributes) || void 0 === sD ? void 0 : sD.unstackable)))
    }

    function Xu(DD) {
      const {
        e: ED,
        idx: aD
      } = DD, cD = (0, pD.k)(DD.readInventory(), aD), mD = (0, pD.t)(ED); - 1 === aD ? function(DD, ED) {
        const {
          draggedInfoRef: aD,
          dropFromHeld: cD,
          close: mD
        } = DD, kD = aD.current;
        kD ? cD(kD, ED && kD.amount || 1) : ED && mD()
      }(DD, mD) : aD === UD ? function(DD, ED) {
        const {
          e: aD,
          draggedInfoRef: cD,
          specialItemRef: mD,
          moveAmtIntoSlot: kD,
          removeDraggedInfoRef: TD
        } = DD;
        if ((0, pD.E)(aD) && mD.current) mD.current = null;
        else if (cD.current && mD.current && (cD.current.idx === mD.current.idx || Ru(cD.current, mD.current)) && cD.current.amount > 0 && mD.current.amount > 0 && mD.current.amount < WI.f.maxItemStackSize)
          if (cD.current.idx === mD.current.idx) {
            if (ED) {
              const DD = Math.min(cD.current.amount, WI.f.maxItemStackSize - mD.current.amount);
              mD.current.amount += DD, cD.current.amount -= DD
            } else cD.current.amount--, mD.current.amount++;
            cD.current.amount <= 0 && TD()
          } else {
            const DD = ED ? Math.min(cD.current.amount, WI.f.maxItemStackSize - mD.current.amount) : 1;
            kD(mD.current.idx, DD) && mD.current && (mD.current.amount += DD)
          }
        else if (cD.current && !mD.current && !ED && cD.current.amount > 0) cD.current.amount--, mD.current = {
          idx: cD.current.idx,
          name: cD.current.name,
          attributes: cD.current.attributes,
          amount: 1
        }, cD.current.amount <= 0 && TD();
        else {
          const DD = cD.current;
          cD.current = mD.current, mD.current = DD
        }
      }(DD, mD) : (0, pD.E)(ED) ? function(DD, ED) {
        var aD, cD;
        const {
          idx: mD,
          draggedInfoRef: kD,
          specialItemRef: TD,
          canCraft: vD,
          variation: nD,
          swapSlots: sD,
          moveIntoSlots: ID
        } = DD;
        if (!ED) return;
        let uD = ED.amount;
        mD === (null === (aD = kD.current) || void 0 === aD ? void 0 : aD.idx) && (uD = kD.current.amount <= 0 ? 0 : ED.amount - kD.current.amount);
        mD === (null === (cD = TD.current) || void 0 === cD ? void 0 : cD.idx) && (uD = TD.current.amount <= 0 ? 0 : ED.amount - TD.current.amount);
        if (0 === uD) return;
        const yD = DD.readInventory(),
          SD = yD.player.length,
          CD = yD.chest,
          FD = SD - Gu.e.length,
          jD = () => {
            if (!(0, gD.j)()) return void ID(10, FD, mD, uD);
            const DD = DD => {
              const aD = (0, pD.k)(yD, DD);
              return aD ? {
                amount: aD.amount,
                stacksWithMoved: Ru(aD, ED)
              } : null
            };
            for (const ED of ((DD, ED, aD, cD, mD) => {
                const kD = [];
                let TD = cD;
                if (null !== cD) {
                  let vD = 0;
                  for (let cD = ED; cD < aD; cD++) {
                    const ED = DD(cD);
                    null !== ED && void 0 !== ED && ED.stacksWithMoved && null !== ED.amount && ED.amount > 0 && (vD += Math.max(0, mD - ED.amount))
                  }
                  const nD = Math.min(cD, vD);
                  if (nD > 0 && (kD.push({
                      start: ED,
                      end: aD,
                      amount: nD
                    }), TD = cD - nD), TD <= 0) return kD
                }
                for (let vD = aD - 1; vD >= ED; vD--)
                  if (null === DD(vD)) {
                    kD.push({
                      start: vD,
                      end: vD + 1,
                      amount: TD
                    });
                    break
                  } return kD
              })(DD, 10, FD, uD, WI.f.maxItemStackSize)) ID(ED.start, ED.end, mD, ED.amount)
          };
        if (!vD || "Enchanting Table" !== nD && "Salvaging Table" !== nD) {
          const aD = (0, fD.rb)(ED.name),
            cD = aD ? (0, fD.nb)(aD) : null;
          if (!Gu.e.includes(aD) || mD !== cD && (0, pD.p)(yD, DD.itemInfo, cD, mD))
            if (CD) {
              const [DD, ED] = (0, pD.A)(yD, mD);
              ID(DD, ED, mD, uD)
            } else yD.creative ? mD < 10 ? jD() : mD < SD ? ID(0, 10, mD, uD) : ID(0, SD - Gu.e.length, mD, null !== ED.amount ? WI.f.maxItemStackSize : null) : mD < 10 ? jD() : ID(0, 10, mD, uD);
          else mD < SD - Gu.e.length || mD >= SD ? !sD(cD, mD) && (0, pD.o)(yD, mD) && ID(0, FD, mD, uD) : (ID(0, SD - Gu.e.length, cD, uD), nI.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else TD.current = {
          idx: mD,
          name: ED.name,
          attributes: ED.attributes,
          amount: null !== ED.amount ? uD : 0
        }
      }(DD, cD) : DD.draggedInfoRef.current ? function(DD, ED, aD, cD) {
        const {
          draggedInfoRef: mD,
          specialItemRef: kD,
          moveAmtIntoSlot: TD,
          swapSlots: vD,
          removeItem: nD,
          removeDraggedInfoRef: sD
        } = DD, ID = DD.readInventory(), uD = mD.current.idx;
        if (aD && (ED === uD || Ru(mD.current, aD)) && mD.current.amount > 0 && (0, pD.d)(aD) > 0 && (aD.amount < WI.f.maxItemStackSize || ED === uD)) cD ? aD.amount + mD.current.amount <= WI.f.maxItemStackSize || ED === uD ? TD(ED, mD.current.amount) : TD(ED, WI.f.maxItemStackSize - aD.amount) : TD(ED, 1);
        else if (mD.current.amount > 0 && !aD) TD(ED, cD ? mD.current.amount : 1);
        else if (cD || aD || 0 === mD.current.amount)
          if ((0, pD.o)(ID, ED)) {
            const DD = 0 === mD.current.amount ? 1 : mD.current.amount;
            nD(mD.current.idx, DD, !1) && sD()
          } else {
            var yD;
            const aD = (null === (yD = kD.current) || void 0 === yD ? void 0 : yD.idx) === ED;
            if (vD(ED, mD.current.idx) && mD.current) {
              const cD = DD.readInventory(),
                TD = (0, pD.k)(cD, uD),
                vD = (0, pD.o)(cD, mD.current.idx);
              if (TD && mD.current.idx !== ED && !vD) {
                let DD = (0, pD.d)(TD);
                var SD, CD;
                if (aD) DD -= null !== (SD = null === (CD = kD.current) || void 0 === CD ? void 0 : CD.amount) && void 0 !== SD ? SD : 0;
                mD.current = aD && 0 === DD ? null : {
                  idx: mD.current.idx,
                  name: TD.name,
                  attributes: TD.attributes,
                  amount: DD
                }
              } else sD()
            }
          }
        else TD(ED, 1)
      }(DD, aD, cD, mD) : function(DD, ED, aD, cD) {
        var mD;
        const {
          draggedInfoRef: kD,
          specialItemRef: TD
        } = DD;
        if (!aD) return;
        let vD = (0, pD.d)(aD);
        const nD = (null === (mD = TD.current) || void 0 === mD ? void 0 : mD.idx) === ED;
        nD && (vD -= TD.current.amount);
        cD || (vD = Math.ceil(vD / 2));
        kD.current = nD && 0 === vD ? null : {
          idx: ED,
          name: aD.name,
          attributes: aD.attributes,
          amount: vD
        }
      }(DD, aD, cD, mD)
    }

    function ou(DD, ED, aD) {
      return Math.round((ED + DD) * aD) / aD - ED
    }
    const Lu = new WeakMap;

    function xu(DD) {
      const ED = window.devicePixelRatio || 1,
        aD = Lu.get(DD);
      if (aD && aD.pixelRatio === ED && aD.width === window.innerWidth && aD.height === window.innerHeight) return aD;
      let cD = 0,
        mD = 0;
      const kD = DD.offsetParent;
      if (kD) {
        const DD = kD.getBoundingClientRect();
        cD = DD.left + kD.clientLeft, mD = DD.top + kD.clientTop
      }
      const TD = {
        left: cD,
        top: mD,
        pixelRatio: ED,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, CE.V)(document)
      };
      return Lu.set(DD, TD), TD
    }

    function iu(DD, ED, aD) {
      const {
        left: cD,
        top: mD,
        pixelRatio: kD
      } = xu(DD);
      return `translate(${ou(ED,cD,kD)}px, ${ou(aD,mD,kD)}px)`
    }

    function zu(DD) {
      const {
        halfRem: ED
      } = xu(DD);
      return iu(DD, ED, ED)
    }

    function fu(DD, ED) {
      return !!ED && ED.name === DD.name
    }

    function lu(DD, ED, aD) {
      return fu(DD, ED) ? ED.amount - ((null === aD || void 0 === aD ? void 0 : aD.idx) === DD.idx ? aD.amount : 0) : 0
    }

    function hu(DD) {
      return (0, kD.useMemo)((() => {
        const ED = new Map;
        return function() {
          let aD = ED.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === aD && (aD = DD(...arguments), ED.set(arguments.length <= 0 ? void 0 : arguments[0], aD)), aD
        }
      }), [DD])
    }
    var Yu = aD(8559);

    function Uu(DD, ED, aD) {
      let cD = 0,
        mD = null;
      const kD = () => {
        const aD = DD.slice(cD, cD + 12);
        return cD += aD.length, ED(aD) && cD < DD.length
      };
      if (!kD()) return null;
      const TD = () => {
        mD = function(DD) {
          let ED = !1;
          const aD = (0, Yu.E)((() => {
            aD(), queueMicrotask((() => {
              ED || DD()
            }))
          }));
          return () => {
            ED = !0, aD()
          }
        }((() => {
          mD = null;
          let DD = !1;
          try {
            DD = kD()
          } finally {
            DD ? TD() : aD()
          }
        }))
      };
      return TD(), {
        cancel: () => {
          var DD;
          null === (DD = mD) || void 0 === DD || DD(), mD = null
        }
      }
    }

    function pu(DD, ED) {
      return Math.hypot(DD.x - ED.x, DD.y - ED.y) <= 24
    }

    function gu(DD, ED) {
      const aD = DD.player.length;
      return !(ED < 0) && (ED < aD ? ED < aD - Gu.e.length : !!DD.chest && ED < aD + DD.chest.numSlots)
    }

    function Zu(DD, ED, aD) {
      var cD, mD;
      const kD = (0, pD.k)(DD, ED.idx);
      if (!kD || null === kD.amount || ED.amount <= 0 || !gu(DD, ED.idx)) return null;
      const TD = DD.player.length,
        vD = !!(0, bu.b)(null !== (cD = null === (mD = DD.chest) || void 0 === mD ? void 0 : mD.type) && void 0 !== cD ? cD : null);
      if (ED.idx >= TD && vD) return null;
      let nD = WI.f.maxItemStackSize - kD.amount;
      const sD = function(DD) {
          var ED, aD;
          const cD = [],
            mD = DD.player.length + (null !== (ED = null === (aD = DD.chest) || void 0 === aD ? void 0 : aD.numSlots) && void 0 !== ED ? ED : 0);
          for (let kD = 0; kD < mD; kD++) gu(DD, kD) && cD.push(kD);
          return cD
        }(DD).flatMap((cD => {
          const mD = (0, pD.k)(DD, cD),
            nD = cD >= TD;
          return cD !== ED.idx && cD !== (null === aD || void 0 === aD ? void 0 : aD.idx) && !(vD && nD) && !!mD && null !== mD.amount && mD.amount > 0 && Ru(mD, kD) ? [{
            idx: cD,
            amount: mD.amount
          }] : []
        })),
        ID = DD => DD >= WI.f.maxItemStackSize ? 1 : 0;
      sD.sort(((DD, ED) => ID(DD.amount) - ID(ED.amount)));
      const uD = [];
      for (const yD of sD) {
        if (nD <= 0) break;
        const DD = Math.min(yD.amount, nD);
        uD.push({
          from: yD.idx,
          amount: DD
        }), nD -= DD
      }
      return 0 === uD.length ? null : {
        moves: uD,
        heldBase: lu(ED, kD, aD)
      }
    }

    function Ou(DD, ED, aD, cD) {
      if (ED.amount <= 0 || aD === (null === cD || void 0 === cD ? void 0 : cD.idx) || !gu(DD, aD) || (0, pD.o)(DD, ED.idx)) return null;
      const mD = (0, pD.k)(DD, aD);
      var kD;
      if (aD === ED.idx) return WI.f.maxItemStackSize - (mD ? (null !== (kD = mD.amount) && void 0 !== kD ? kD : 0) - ED.amount : 0);
      if (!mD) return WI.f.maxItemStackSize;
      if (null === mD.amount || !Ru(mD, ED)) return null;
      const TD = WI.f.maxItemStackSize - mD.amount;
      return TD > 0 ? TD : null
    }
    const du = "data-spread-amount";

    function Dy() {
      return CD.gameBridge.latest("inventory")
    }
    const Ey = new WeakSet;

    function ay(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.amount;
      if (!fu(DD, ED)) return null;
      const mD = lu(DD, ED, aD);
      return function(DD) {
        return Ey.has(DD)
      }(DD) && mD < cD ? mD > 0 ? mD : null : ED.amount < cD ? null : cD
    }

    function cy(DD) {
      return "mouse" === DD.pointerType && void 0 !== DD.pointerId && !(0, pD.E)(DD)
    }

    function my(DD) {
      return document.querySelectorAll(`[data-inven-idx="${DD}"]`)
    }

    function ky(DD) {
      for (const ED of DD) my(ED).forEach((DD => {
        DD.removeAttribute(du)
      }))
    }

    function Ty(DD) {
      const {
        show: ED
      } = DD, aD = (0, kD.useRef)(DD);
      aD.current = DD;
      const cD = (0, kD.useRef)(null),
        mD = (0, kD.useRef)(null),
        TD = (0, kD.useRef)(null),
        vD = (0, kD.useRef)(function() {
          let DD = null;
          return {
            Fy: ED => {
              DD = {
                ...ED,
                lifted: !1
              }
            },
            lift: (ED, aD, cD, mD) => {
              var kD;
              (null === (kD = DD) || void 0 === kD ? void 0 : kD.pointerId) === ED && (mD === DD.idx && pu(DD, {
                x: aD,
                y: cD
              }) ? DD.lifted = !0 : DD = null)
            },
            take: ED => {
              const aD = DD;
              if (DD = null, null === aD || void 0 === aD || !aD.lifted || aD.idx !== ED.idx) return !1;
              const cD = ED.timeStamp - aD.timeStamp;
              return cD >= 0 && cD <= 400 && pu(aD, ED)
            },
            forget: () => {
              DD = null
            }
          }
        }()),
        nD = (0, kD.useRef)([]),
        sD = (0, kD.useRef)(null),
        ID = (0, kD.useRef)(null),
        uD = (DD, ED) => function(DD, ED, aD, cD, mD) {
          if (0 === aD.length) return [];
          const kD = "even" === cD ? Math.floor(ED.amount / aD.length) : 1;
          return aD.map((aD => {
            var cD;
            return {
              idx: aD,
              amount: Math.min(kD, null !== (cD = Ou(DD, ED, aD, mD)) && void 0 !== cD ? cD : 0)
            }
          })).filter((DD => DD.amount > 0))
        }(Dy(), ED, DD.slots, DD.mode, aD.current.specialItemRef.current),
        yD = (0, kD.useCallback)((() => {
          var DD;
          const ED = mD.current;
          return mD.current = null, null === (DD = TD.current) || void 0 === DD || DD.remove(), TD.current = null, ky(nD.current), nD.current = [], ED
        }), []),
        SD = () => {
          ID.current = null
        },
        FD = (0, kD.useCallback)((() => {
          var DD;
          null === (DD = ID.current) || void 0 === DD || DD.cancel(), ID.current = null
        }), []),
        jD = DD => {
          const ED = yD();
          null !== ED && void 0 !== ED && ED.touch && (sD.current = ED.pointerId);
          const {
            draggedInfoRef: cD,
            click: mD,
            itemsMoveable: kD,
            moveAmtIntoSlot: TD,
            rerender: vD
          } = aD.current, nD = cD.current;
          if (!ED || !nD || !kD) return;
          const CD = DD ? Math.hypot(DD.clientX - ED.press.clientX, DD.clientY - ED.press.clientY) : 1 / 0,
            FD = DD && DD.timeStamp - ED.press.timeStamp <= 300 && CD <= 8;
          if (ED.jn && FD && eD(ED.slots[0])) return;
          if (1 === ED.slots.length) return void mD(ED.press, ED.slots[0]);
          const jD = uD(ED, nD).sort(((DD, ED) => Number(DD.idx === nD.idx) - Number(ED.idx === nD.idx)));
          let VD = !1;
          const bD = () => aD.current.itemsMoveable && (cD.current === nD || VD && !cD.current),
            WD = DD => {
              const ED = Dy();
              return !(0, pD.o)(ED, DD.idx) && !(0, pD.o)(ED, nD.idx) && lu(nD, (0, pD.k)(ED, nD.idx), aD.current.specialItemRef.current) >= DD.amount
            };
          ID.current = Uu(jD, (DD => {
            for (const ED of DD) !bD() || VD && !WD(ED) || (TD(ED.idx, ED.amount, nD), VD ||= !cD.current);
            return vD(), bD()
          }), SD)
        },
        VD = DD => {
          mD.current = DD;
          const ED = DD => {
              var ED;
              const cD = mD.current;
              if (!cD || DD.pointerId !== cD.pointerId || (0, XI.o)(DD)) return;
              if (0 === (DD.buttons & (0 === cD.button ? 1 : 2))) return void jD(DD);
              const {
                draggedInfoRef: kD,
                specialItemRef: TD
              } = aD.current, vD = kD.current, sD = null === (ED = document.elementFromPoint(DD.clientX, DD.clientY)) || void 0 === ED ? void 0 : ED.closest("[data-inven-idx]"), ID = sD ? parseInt(sD.getAttribute("data-inven-idx")) : NaN;
              vD && !Number.isNaN(ID) && function(DD, ED, aD, cD, mD) {
                return !aD.includes(cD) && aD.length < ED.amount && null !== Ou(DD, ED, cD, mD)
              }(Dy(), vD, cD.slots, ID, TD.current) && (cD.slots.push(ID), (DD => {
                ky(nD.current);
                const ED = aD.current.draggedInfoRef.current,
                  cD = ED && DD.slots.length >= 2 ? uD(DD, ED) : [];
                for (const aD of cD) my(aD.idx).forEach((DD => {
                  DD.setAttribute(du, String(aD.amount))
                }));
                nD.current = cD.map((DD => DD.idx))
              })(cD))
            },
            cD = DD => {
              const ED = mD.current;
              DD.pointerId === (null === ED || void 0 === ED ? void 0 : ED.pointerId) && (ED.touch && "pointercancel" === DD.type ? yD() : jD(DD))
            },
            kD = () => {
              var DD;
              if (null !== (DD = mD.current) && void 0 !== DD && DD.touch) return sD.current = mD.current.pointerId, void yD();
              jD()
            },
            vD = DD => {
              DD.preventDefault()
            };
          document.addEventListener("pointermove", ED, !0), document.addEventListener("pointerup", cD, !0), document.addEventListener("pointercancel", cD, !0), document.addEventListener("dragstart", vD, !0), window.addEventListener("blur", kD), TD.current = {
            remove: () => {
              document.removeEventListener("pointermove", ED, !0), document.removeEventListener("pointerup", cD, !0), document.removeEventListener("pointercancel", cD, !0), document.removeEventListener("dragstart", vD, !0), window.removeEventListener("blur", kD)
            }
          }
        },
        eD = DD => {
          var ED, cD;
          const {
            draggedInfoRef: mD,
            specialItemRef: kD,
            rerender: TD
          } = aD.current, vD = mD.current;
          if (!vD || vD.idx !== DD) return !1;
          const nD = Zu(Dy(), vD, kD.current);
          if (!nD) return !1;
          let sD = 0;
          const uD = (null !== (ED = null === (cD = (0, pD.k)(Dy(), DD)) || void 0 === cD ? void 0 : cD.amount) && void 0 !== ED ? ED : 0) - nD.heldBase;
          return ID.current = Uu(nD.moves, (ED => {
            if (mD.current !== vD || !aD.current.itemsMoveable) return !1;
            const cD = sD;
            for (const aD of ED) kD = DD, ID = aD.from, yD = aD.amount, CD.gameBridge.send("moveInventoryItem", {
              from: ID,
              to: kD,
              amount: yD
            }) && (sD += aD.amount);
            var kD, ID, yD, SD, FD;
            sD > cD && (vD.amount = (null !== (SD = null === (FD = (0, pD.k)(Dy(), DD)) || void 0 === FD ? void 0 : FD.amount) && void 0 !== SD ? SD : nD.heldBase + sD) - uD, Ey.add(vD), TD());
            return sD > cD
          }), SD), sD > 0
        },
        bD = (DD, ED) => !!eD(ED) && (sD.current = DD.pointerId, !0),
        WD = (DD, ED) => {
          var kD;
          const {
            draggedInfoRef: TD,
            specialItemRef: nD,
            click: uD
          } = aD.current, yD = function(DD) {
            return (0, pD.x)(DD) && void 0 !== DD.pointerId && !(0, pD.E)(DD)
          }(DD);
          if (sD.current = null, ID.current && (cy(DD) || yD)) return void(yD && (sD.current = DD.pointerId));
          if (!cy(DD) && !yD || ED < 0 || mD.current) return cD.current = null, vD.current.forget(), void uD(DD, ED);
          const SD = cD.current;
          cD.current = null;
          const CD = yD && 0 === DD.button ? {
              pointerId: DD.pointerId,
              idx: ED,
              x: DD.clientX,
              y: DD.clientY,
              timeStamp: DD.timeStamp
            } : null,
            FD = null !== CD && vD.current.take(CD);
          CD || vD.current.forget();
          const jD = !yD && 0 === DD.button && (null === SD || void 0 === SD ? void 0 : SD.idx) === ED && DD.timeStamp - SD.timeStamp <= 300,
            WD = TD.current;
          if (FD && (null === WD || void 0 === WD ? void 0 : WD.idx) === ED && bD(DD, ED)) return;
          if (WD && (yD ? 0 === DD.button : 0 === DD.button || 2 === DD.button) && null !== Ou(Dy(), WD, ED, nD.current)) return void VD({
            pointerId: DD.pointerId,
            button: DD.button,
            mode: 0 === DD.button ? "even" : "one",
            slots: [ED],
            press: DD,
            touch: yD,
            jn: jD
          });
          if (jD && eD(ED)) return;
          uD(DD, ED);
          const wD = !WD && (null === (kD = TD.current) || void 0 === kD ? void 0 : kD.idx) === ED;
          if (!yD && wD && 0 === DD.button && (cD.current = {
              idx: ED,
              timeStamp: DD.timeStamp
            }), CD && wD) {
            if (FD && bD(DD, ED)) return;
            vD.current.Fy(CD)
          }
        },
        wD = (0, kD.useRef)(WD);
      wD.current = WD;
      const MD = (0, kD.useCallback)(((DD, ED) => {
        wD.current(DD, ED)
      }), []);
      (0, kD.useEffect)((() => {
        if (!ED) return;
        const DD = vD.current,
          aD = ED => {
            var aD;
            const cD = null === (aD = document.elementFromPoint(ED.clientX, ED.clientY)) || void 0 === aD ? void 0 : aD.closest("[data-inven-idx]");
            DD.lift(ED.pointerId, ED.clientX, ED.clientY, cD ? parseInt(cD.getAttribute("data-inven-idx")) : NaN)
          },
          cD = () => {
            DD.forget()
          };
        return document.addEventListener("pointerup", aD, !0), document.addEventListener("pointercancel", cD, !0), () => {
          document.removeEventListener("pointerup", aD, !0), document.removeEventListener("pointercancel", cD, !0)
        }
      }), [ED]), (0, kD.useEffect)((() => (ED || (yD(), FD(), cD.current = null, vD.current.forget()), () => {
        yD(), FD()
      })), [ED, yD, FD]);
      const AD = (0, kD.useCallback)((() => null !== mD.current || null !== ID.current), []),
        PD = (0, kD.useCallback)((DD => sD.current === DD), []);
      return {
        slotPress: MD,
        spreadPending: AD,
        consumeSpreadRelease: (0, kD.useCallback)((DD => {
          const ED = sD.current === DD;
          return ED && (sD.current = null), ED
        }), []),
        touchPressConsumed: PD,
        cancelTouchSpread: (0, kD.useCallback)((() => {
          var DD;
          null !== (DD = mD.current) && void 0 !== DD && DD.touch && yD()
        }), [yD])
      }
    }

    function vy() {
      return CD.gameBridge.latest("inventory")
    }

    function ny(DD, ED, aD) {
      return CD.gameBridge.send("removeInventoryItem", {
        slot: DD,
        amount: ED,
        drop: aD
      })
    }

    function sy(DD) {
      return (0, pD.j)(DD, CD.gameBridge.latest("itemInfo"), CD.gameBridge.latest("stationItems").enchantable)
    }

    function Iy(DD) {
      let {
        show: ED,
        close: aD,
        canCraft: cD,
        variation: mD,
        inventoryItemsMoveable: TD,
        setCraftFlyAnims: vD
      } = DD;
      (0, YD.j)("itemInfo");
      const [nD, sD] = (0, kD.useState)(null), [ID, uD] = (0, kD.useState)(null), [yD, SD] = (0, kD.useState)(!1), FD = (0, kD.useRef)(null), jD = (0, kD.useRef)(null), VD = (0, kD.useRef)(null), eD = (0, kD.useRef)(null), [bD, WD] = (0, kD.useReducer)((DD => DD + 1), 0), wD = (0, kD.useCallback)((() => {
        ED && WD()
      }), [ED, WD]), MD = (0, kD.useCallback)((() => {
        jD.current = null, zD.current = null, wD()
      }), [wD]), AD = (0, kD.useCallback)(((DD, ED) => {
        vD((aD => aD.map((aD => "ingredient" === aD.kind ? aD : aD.yn === DD ? {
          ...aD,
          yn: ED,
          to: (0, pD.f)(ED)
        } : aD.yn === ED ? {
          ...aD,
          yn: DD,
          to: (0, pD.f)(DD)
        } : aD))))
      }), [vD]), PD = (0, kD.useCallback)(((DD, ED) => {
        const aD = gD.current;
        if (aD.x = DD, aD.y = ED, FD.current) !ZD.current.isTouch || ZD.current.itemBeingDragged && !zD.current ? (FD.current.style.transform = iu(FD.current, aD.x, aD.y), SD(ZD.current.isTouch && !zD.current)) : (FD.current.style.transform = zu(FD.current), SD(!0));
        else if (eD.current) {
          const aD = eD.current;
          let cD = DD + 10,
            mD = ED + 10;
          const kD = aD.offsetWidth,
            TD = aD.offsetHeight;
          cD + kD > window.innerWidth && (cD = DD - kD - 10), mD + TD > window.innerHeight && (mD = ED - TD - 10), cD < 0 && (cD = 0), mD < 0 && (mD = 0), eD.current.style.transform = `translate(${cD}px, ${mD}px)`
        }
      }), []), ND = (0, kD.useCallback)((DD => (ED, aD, cD) => {
        if (sD(ED && void 0 !== DD ? DD : null), ED) {
          if (void 0 === DD && !aD) return void
          function(DD, ED) {
            const aD = new Date;
            console.error(`${aD.getUTCHours()}:${aD.getUTCMinutes()}:${aD.getUTCSeconds()}`, DD, ED, null === ED || void 0 === ED ? void 0 : ED.stack), (0, Bu.logError)("warning", `${DD}\n ${ED} "\n" ${null===ED||void 0===ED?void 0:ED.stack}`);
            const cD = DD + ED + (null === ED || void 0 === ED ? void 0 : ED.stack);
            cD in Ju || ((0, Bu.logError)("error", `${DD}\n ${ED} "\n" ${null===ED||void 0===ED?void 0:ED.stack}`), Ju[cD] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== DD) {
            var mD;
            const ED = vy();
            let aD;
            if (aD = DD === UD ? VD.current ? (0, pD.k)(ED, VD.current.idx) : null : (0, pD.k)(ED, DD), !aD) return void uD(null);
            if ((null === (mD = VD.current) || void 0 === mD ? void 0 : mD.idx) === DD) {
              if (0 === (0, pD.d)(aD) - VD.current.amount) return void uD(null)
            }
            uD(sy(aD))
          } else uD({
            name: aD.name,
            desc: aD.desc,
            fontStyle: "normal"
          })
        } else uD(null);
        cD && setTimeout((() => {
          PD(cD.pageX, cD.pageY)
        }), 0)
      }), [PD]), GD = hu(ND), tD = (0, kD.useCallback)((function(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const mD = DD.amount,
          kD = aD();
        if (jD.current !== DD) return kD;
        const TD = vy(),
          vD = kD && cD === DD.idx ? ED : 0,
          nD = (kD ? mD - ED : mD) + vD,
          sD = (0, pD.o)(TD, DD.idx) ? nD : ay(DD, (0, pD.k)(TD, DD.idx), VD.current, nD);
        return DD.amount = (null !== sD && void 0 !== sD ? sD : 0) - vD, (null === sD || kD && DD.amount <= 0) && MD(), kD
      }), [MD]), KD = (0, kD.useCallback)(((DD, ED) => {
        tD(DD, ED, (() => ny(DD.idx, ED, !0)))
      }), [tD]), HD = (0, kD.useCallback)((function(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jD.current;
        const cD = tD(aD, ED, (() => CD.gameBridge.send("moveInventoryItem", {
          from: aD.idx,
          to: DD,
          amount: ED
        })), DD);
        return cD || console.error("moveInventoryItem failed"), cD
      }), [tD]), QD = (0, kD.useCallback)(((DD, ED) => {
        const aD = VD.current,
          cD = null === aD || void 0 === aD ? void 0 : aD.idx;
        aD && (aD.idx = function(DD, ED, aD) {
          return DD === ED ? aD : DD === aD ? ED : DD
        }(cD, DD, ED));
        const mD = CD.gameBridge.send("swapInventorySlots", {
          a: DD,
          b: ED
        });
        return mD ? AD(DD, ED) : aD && (aD.idx = cD), mD
      }), [AD]), rD = (0, kD.useCallback)(((DD, ED, aD, cD) => {
        const mD = CD.gameBridge.send("quickMoveInventoryItem", {
          slot: aD,
          start: DD,
          end: ED,
          amount: cD
        });
        null !== mD && AD(aD, mD)
      }), [AD]), qD = (0, kD.useCallback)(((DD, ED) => {
        var kD;
        ((DD, ED, aD) => {
          const cD = DD - (aD - Gu.e.length);
          return !(!ED || cD < 0 || cD >= Gu.e.length) && (0, fD.rb)(ED) !== Gu.e[cD]
        })(ED, null === (kD = jD.current) || void 0 === kD ? void 0 : kD.name, vy().player.length) || (Xu({
          e: DD,
          idx: ED,
          readInventory: vy,
          itemInfo: CD.gameBridge.latest("itemInfo"),
          draggedInfoRef: jD,
          specialItemRef: VD,
          moveAmtIntoSlot: HD,
          swapSlots: QD,
          moveIntoSlots: rD,
          removeItem: ny,
          dropFromHeld: KD,
          removeDraggedInfoRef: MD,
          close: aD,
          canCraft: cD,
          variation: mD
        }), wD())
      }), [cD, aD, HD, rD, KD, MD, QD, mD, wD]), BD = {
        show: ED,
        draggedInfoRef: jD,
        specialItemRef: VD,
        click: qD,
        itemsMoveable: TD,
        moveAmtIntoSlot: HD
      }, {
        slotPress: JD,
        spreadPending: RD,
        consumeSpreadRelease: XD,
        touchPressConsumed: oD,
        cancelTouchSpread: LD
      } = Ty({
        ...BD,
        rerender: wD
      }), xD = (0, kD.useRef)(0), iD = (0, kD.useRef)(null), zD = (0, kD.useRef)(null), lD = (0, kD.useRef)(null), hD = (0, kD.useRef)(new Set), gD = (0, kD.useRef)({
        x: 0,
        y: 0
      }), ZD = (0, kD.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), OD = (0, kD.useCallback)((() => (lD.current = null, ZD.current.itemBeingDragged = !1, clearTimeout(iD.current), !!zD.current && (zD.current = null, wD(), !0))), [wD]), dD = (0, kD.useCallback)((() => {
        OD(), hD.current.clear(), LD()
      }), [OD, LD]);
      (0, kD.useEffect)((() => {
        dD()
      }), [ED]), (0, kD.useEffect)((() => {
        if (!ED) return;
        const DD = DD => {
          var ED;
          DD.isPrimary && DD.pointerType === (null === (ED = lD.current) || void 0 === ED ? void 0 : ED.type) && dD()
        };
        return document.addEventListener("pointerdown", DD, !0), () => {
          document.removeEventListener("pointerdown", DD, !0)
        }
      }), [ED, dD]);
      const DE = DD => void 0 !== DD && (hD.current.has(DD) || null !== lD.current && DD !== lD.current.id),
        EE = DD => {
          ZD.current.isTouch = (0, pD.x)(DD)
        },
        aE = hu((0, kD.useCallback)((DD => ED => {
          const cD = (0, pD.x)(ED);
          if (cD || PD(ED.pageX, ED.pageY), TD)
            if (DE(ED.pointerId)) void 0 !== ED.pointerId && hD.current.add(ED.pointerId);
            else {
              if (EE(ED), cD) {
                xD.current = ED.timeStamp, ZD.current.itemBeingDragged = !0, lD.current = {
                  id: ED.pointerId,
                  type: ED.pointerType
                };
                const aD = (0, pD.k)(vy(), DD);
                if (aD && aD.amount && aD.amount > 0) {
                  const aD = ED.pageX,
                    cD = ED.pageY,
                    mD = gD.current.x,
                    kD = gD.current.y;
                  clearTimeout(iD.current), iD.current = setTimeout((() => {
                    if (jD.current && jD.current.idx === DD && (Math.abs(aD - gD.current.x) < 20 && Math.abs(cD - gD.current.y) < 20 || mD === gD.current.x && kD === gD.current.y) && ZD.current.itemBeingDragged && !RD() && !oD(ED.pointerId)) {
                      const DD = vy(),
                        aD = DD.creative && !DD.chest && jD.current.idx >= WI.f.numInvenSlots && null !== (0, pD.k)(DD, jD.current.idx).amount ? WI.f.maxItemStackSize : jD.current.amount;
                      zD.current = {
                        initTouchX: ED.pageX,
                        initTouchY: ED.pageY,
                        maxAmount: aD
                      }, jD.current.amount = Math.ceil(jD.current.amount / 2), FD.current.style.transform = zu(FD.current), SD(!0), wD()
                    }
                  }), 500)
                }
              }
              JD(ED, DD)
            }
          else - 1 === DD && (0, pD.t)(ED) && aD()
        }), [PD, qD, JD, RD, oD, TD, aD, wD])),
        cE = hu((0, kD.useCallback)((DD => DD => {
          if (DE(DD.pointerId)) return;
          const ED = (0, pD.x)(DD);
          if (EE(DD), OD()) return;
          const aD = ED && XD(DD.pointerId);
          if (ED && !aD && TD && jD.current && DD.timeStamp - xD.current > 150) {
            const ED = function(DD, ED, aD) {
              var cD;
              const mD = DD.elementFromPoint(ED, aD);
              return null !== mD && mD.classList.contains(mu) ? null !== (cD = DD.elementsFromPoint(ED, aD).find((DD => !DD.classList.contains(mu)))) && void 0 !== cD ? cD : null : mD
            }(document, DD.clientX, DD.clientY);
            if (null !== ED) {
              const aD = ED.getAttribute("data-inven-idx");
              null !== aD ? qD(DD, parseInt(aD)) : ED.classList.contains("InventoryBackgroundScreen") && qD(DD, -1)
            }
          }
          PD(DD.pageX, DD.pageY)
        }), [PD, qD, OD, XD, TD]));
      (0, kD.useEffect)((() => {
        let DD;
        const aD = ["pointerup", "pointercancel"],
          cD = DD => {
            var ED;
            hD.current.has(DD.pointerId) ? setTimeout((() => {
              hD.current.delete(DD.pointerId)
            }), 0) : DD.pointerId === (null === (ED = lD.current) || void 0 === ED ? void 0 : ED.id) && setTimeout((() => {
              var ED;
              (null === (ED = lD.current) || void 0 === ED ? void 0 : ED.id) === DD.pointerId && OD()
            }), 0)
          };
        if (ED) {
          for (const DD of aD) document.addEventListener(DD, cD, !0);
          if (!ZD.current.isTouch) {
            const DD = gD.current;
            PD(DD.x, DD.y)
          }
          DD = DD => {
            var ED;
            DD.preventDefault(), DE(DD.pointerId) || (EE(DD), PD(DD.pageX, DD.pageY), zD.current && DD.pointerId === (null === (ED = lD.current) || void 0 === ED ? void 0 : ED.id) && (DD => {
              if (!jD.current) return zD.current = null, void wD();
              const {
                initTouchX: ED,
                maxAmount: aD
              } = zD.current, cD = (DD.pageX - ED) * zD.current.maxAmount / 160, mD = Math.ceil(aD / 2) + Math.ceil(cD);
              jD.current.amount = Math.min(aD, Math.max(1, mD)), wD()
            })(DD))
          }, document.addEventListener("pointermove", DD, !0)
        }
        return () => {
          document.removeEventListener("pointermove", DD, !0);
          for (const DD of aD) document.removeEventListener(DD, cD, !0)
        }
      }));
      const mE = (0, kD.useCallback)((() => {
          const DD = jD.current;
          if (DD) {
            const ED = ay(DD, (0, pD.k)(vy(), DD.idx), VD.current);
            null === ED ? MD() : DD.amount = ED
          }
        }), [MD]),
        kE = (0, kD.useCallback)((() => {
          const DD = jD.current;
          if (DD) {
            const ED = (0, pD.k)(vy(), DD.idx);
            fu(DD, ED) && (DD.attributes = ED.attributes)
          }
        }), []);
      return {
        draggedDomRef: FD,
        draggedInfoRef: jD,
        specialItemRef: VD,
        hoverInfoDomRef: eD,
        longHoldSplitInfoRef: zD,
        currHoveredIdx: nD,
        currHoveredDisplayInfo: ID,
        displayDraggedItemName: yD,
        forceRerenderIfVisible: wD,
        dropFromHeld: KD,
        removeDraggedInfoRef: MD,
        checkDraggedItemConsistencyWithInven: mE,
        refreshDraggedAttributes: kE,
        swapSlots: QD,
        getPointerDownForIdx: aE,
        getPointerUpForIdx: cE,
        getSetHovering: GD,
        setCurrHoveredDisplayInfo: uD,
        moveFollowerTo: PD
      }
    }
    class uy {
      constructor(DD) {
        this.snapshot = [], this.newSlots = new Set, this.update(DD, !1)
      }
      update(DD, ED) {
        const aD = DD.map((DD => {
          var ED;
          return DD ? {
            name: DD.name,
            amount: null !== (ED = DD.amount) && void 0 !== ED ? ED : 1
          } : null
        }));
        aD.forEach(((DD, aD) => {
          const cD = this.snapshot[aD],
            mD = (null === DD || void 0 === DD ? void 0 : DD.name) !== (null === cD || void 0 === cD ? void 0 : cD.name);
          (!DD || mD || DD.amount < cD.amount) && this.newSlots.delete(aD), ED && DD && (mD || DD.amount > cD.amount) && this.newSlots.add(aD)
        })), this.snapshot = aD
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(DD) {
        return this.newSlots.has(DD)
      }
    }
    const yy = (DD, ED, aD) => ({
        button: ED,
        shiftKey: aD,
        pageX: DD.clientX,
        pageY: DD.clientY,
        clientX: DD.clientX,
        clientY: DD.clientY,
        pointerType: "mouse"
      }),
      Sy = DD => {
        const ED = (0, kD.useRef)(DD);
        ED.current = DD, (0, kD.useEffect)((() => {
          if (!DD.show) return;
          const aD = (DD, aD, cD, mD) => {
              const {
                getPointerDownForIdx: kD,
                getPointerUpForIdx: TD
              } = ED.current;
              kD(DD)(yy(aD, cD, mD)), TD(DD)(yy(aD, cD, mD))
            },
            cD = {
              primary: (DD, ED) => {
                aD(DD, ED, 0, !1)
              },
              secondary: (DD, ED) => {
                aD(DD, ED, 2, !1)
              },
              quickMove: (DD, ED) => {
                aD(DD, ED, 0, !0)
              },
              dropHeld: (DD, aD) => {
                ED.current.getPointerDownForIdx(-1)(yy(aD, DD ? 0 : 2, !1))
              },
              dropSlot: (DD, aD) => {
                ED.current.dropFromIdx(DD, aD)
              },
              swapWithHotbar: (DD, aD) => {
                ED.current.swapWithHotbar(DD, aD)
              },
              cancel: () => {
                ED.current.removeDraggedInfoRef()
              },
              isHolding: () => !!ED.current.draggedInfoRef.current,
              hasItemAt: DD => {
                const {
                  draggedInfoRef: aD,
                  specialItemRef: cD
                } = ED.current;
                if (DD === UD) return !!cD.current;
                const mD = (0, pD.k)(CD.gameBridge.latest("inventory"), DD);
                return !!mD && ((DD, ED, aD) => OD(ED, aD.map((ED => ZD(ED, DD)))))(DD, (0, pD.d)(mD), [aD.current, cD.current]).shown
              },
              hover: (DD, aD) => {
                const {
                  moveFollowerTo: cD,
                  getSetHovering: mD
                } = ED.current;
                cD(aD.clientX, aD.clientY), mD(null !== DD && void 0 !== DD ? DD : void 0)(null !== DD, void 0, {
                  pageX: aD.clientX,
                  pageY: aD.clientY
                })
              },
              moveTo: DD => {
                ED.current.moveFollowerTo(DD.clientX, DD.clientY)
              },
              close: () => {
                ED.current.close()
              }
            };
          return (0, kI.l)(cD)
        }), [DD.show])
      };

    function Cy(DD, ED) {
      return !!DD.chest && !!(0, pD.k)(DD, ED) && gu(DD, ED)
    }

    function Fy(DD, ED, aD) {
      const cD = DD.chest,
        mD = (0, pD.k)(DD, ED);
      if (!cD || !mD || !Cy(DD, ED)) return null;
      if (aD) {
        const [aD, cD] = (0, pD.A)(DD, ED);
        return {
          kind: "push",
          slot: ED,
          start: aD,
          end: cD,
          amount: null === mD.amount ? null : 1
        }
      }
      if (null === mD.amount || mD.amount >= WI.f.maxItemStackSize || (0, bu.b)(cD.type)) return null;
      const kD = DD.player.length,
        TD = ED < kD ? (vD = kD, (Wu(nD = cD.numSlots) ? wu(nD) : Array.from({
          length: nD
        }, ((DD, ED) => ED))).reverse().map((DD => vD + DD))) : function(DD) {
          const ED = DD - Gu.e.length,
            aD = [];
          for (let cD = 9; cD >= 0; cD--) aD.push(cD);
          for (let cD = 10; cD < ED; cD++) aD.push(cD);
          return aD
        }(kD);
      var vD, nD;
      const sD = TD.find((ED => {
        const aD = (0, pD.k)(DD, ED);
        return null !== aD && null !== aD.amount && aD.amount > 0 && Ru(aD, mD)
      }));
      return void 0 === sD ? null : {
        kind: "pull",
        from: sD,
        to: ED
      }
    }
    class jy {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(DD, ED, aD, cD) {
        if (0 === DD) return 0;
        const mD = DD > 0 ? 1 : -1;
        let kD = null;
        const TD = Math.abs(DD) >= 1;
        return 1 === ED && TD ? (this.notchLines = Math.min(this.notchLines, Math.abs(DD)), kD = Math.abs(DD) / this.notchLines) : 0 !== ED && 1 !== ED && TD ? kD = Math.abs(DD) : 0 === ED && aD && aD % 120 === 0 && aD !== -3 * DD && (kD = Math.abs(aD) / 120), null !== kD ? mD * Math.min(10, Math.max(1, Math.round(kD))) : cD - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = cD, mD)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function Vy(DD) {
      return "push" === DD.kind ? null !== CD.gameBridge.send("quickMoveInventoryItem", {
        slot: DD.slot,
        start: DD.start,
        end: DD.end,
        amount: DD.amount
      }) : CD.gameBridge.send("moveInventoryItem", {
        from: DD.from,
        to: DD.to,
        amount: 1
      })
    }

    function ey(DD) {
      let {
        show: ED,
        itemsMoveable: aD,
        draggedInfoRef: cD,
        specialItemRef: mD
      } = DD;
      const TD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => {
        if (!ED || !aD) return;
        TD.current ??= new jy;
        const DD = TD.current,
          kD = ED => {
            if (ED.shiftKey || ED.ctrlKey || ED.altKey || ED.metaKey || (0, XI.o)(ED)) return;
            const aD = function(DD) {
              const ED = DD instanceof Element ? DD.closest("[data-inven-idx]") : null;
              return ED ? Number(ED.getAttribute("data-inven-idx")) : null
            }(ED.target);
            if (null === aD || !Cy(CD.gameBridge.latest("inventory"), aD) || cD.current || mD.current) return void DD.reset();
            const kD = ED.deltaMode;
            if (0 === ED.deltaY) return;
            ED.preventDefault();
            const TD = ED.wheelDeltaY,
              vD = DD.take(ED.deltaY, kD, TD, ED.timeStamp);
            for (let DD = 0; DD < Math.abs(vD); DD++) {
              const DD = Fy(CD.gameBridge.latest("inventory"), aD, vD > 0);
              if (!DD || !Vy(DD)) break
            }
          };
        return window.addEventListener("wheel", kD, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", kD, {
            capture: !0
          })
        }
      }), [ED, aD, cD, mD])
    }
    var by = aD(40146),
      Wy = aD(85),
      wy = aD(5382),
      My = aD(40156),
      Ay = aD(42339),
      Py = aD(905),
      Ny = aD(7178),
      Gy = aD(40133);
    new URLSearchParams(window.location.search);
    const ty = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var Ky = aD(43240);
    var Hy = aD(1665),
      Qy = aD(42498);
    let ry = 0;

    function qy(DD, ED) {
      (0, kD.useEffect)((() => DD ? function(DD) {
        const ED = performance.now(),
          aD = (0, Ay.e)();
        let cD = !1;
        const mD = () => {
            var mD;
            if (cD) return;
            cD = !0, document.removeEventListener("visibilitychange", kD);
            const TD = aD(),
              vD = performance.now() - ED;
            if (vD < 1e3 || ry >= 10) return;
            ry++;
            const nD = vD / 1e3;
            (0, Hy.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * nD) / 10,
              draws: TD.draws,
              draws_per_s: Math.round(TD.draws / nD * 10) / 10,
              draw_ms: 0 === TD.draws ? 0 : Math.round(TD.costMs / TD.draws * 100) / 100,
              draw_max_ms: Math.round(100 * TD.maxMs) / 100,
              main_ms_per_s: Math.round(TD.costMs / nD * 10) / 10
            }, {
              mode: DD,
              backend: null !== (mD = (0, Qy.E)()) && void 0 !== mD ? mD : "none",
              cost: "pass"
            })
          },
          kD = () => {
            "hidden" === document.visibilityState && mD()
          };
        return document.addEventListener("visibilitychange", kD), mD
      }(ED) : void 0), [DD, ED])
    }
    var By = aD(3805);
    const Jy = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${CE.b}`,
      Ry = ".EffectInfosWrapper, .ChatIcons",
      Xy = {
        height: 0,
        top: 0
      };

    function oy(DD) {
      let {
        show: ED
      } = DD;
      const aD = (0, kD.useRef)(null),
        {
          isTouchScreen: cD
        } = (0, bD.n)(["isTouchScreen"]),
        {
          height: mD,
          top: TD
        } = function(DD, ED, aD) {
          const [cD, mD] = (0, kD.useState)(Xy), TD = (0, kD.useCallback)((DD => {
            (0, Wy.flushSync)((() => {
              mD((ED => ED.height === DD.height && ED.top === DD.top ? ED : DD))
            }))
          }), []);
          return (0, kD.useLayoutEffect)((() => {
            var cD;
            const mD = null === (cD = DD.current) || void 0 === cD ? void 0 : cD.parentElement,
              kD = null === mD || void 0 === mD ? void 0 : mD.querySelector(".InvenBody"),
              vD = null === mD || void 0 === mD ? void 0 : mD.closest(".EntireInventoryWrapper");
            if (!mD || !(kD instanceof HTMLElement) || !(vD instanceof HTMLElement)) return;
            const nD = () => {
              if ("column" === getComputedStyle(kD).flexDirection) return void TD(Xy);
              const DD = mD.getBoundingClientRect().left,
                ED = kD.getBoundingClientRect(),
                cD = vD.getBoundingClientRect().left + (parseFloat(getComputedStyle(vD).paddingLeft) || 0),
                nD = aD ? function() {
                  const DD = document.querySelector(".InGameHeaderAndChat");
                  if (!(DD instanceof HTMLElement) || null === DD.querySelector(".Chat")) return null;
                  const ED = DD.getBoundingClientRect();
                  if (0 === ED.width) return null;
                  const aD = parseFloat(getComputedStyle(DD).maxHeight),
                    cD = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                    mD = Number.isFinite(aD) ? aD : Math.min(22 * cD, .4 * window.innerHeight);
                  return {
                    floor: ED.top + mD,
                    right: ED.right
                  }
                }() : null,
                sD = mD.getBoundingClientRect().top,
                ID = aD => {
                  const cD = DD - Gy.e - aD * Ny.d,
                    mD = null !== nD && nD.right > cD ? nD.floor : -1 / 0,
                    kD = Math.ceil(Math.max(ED.top + (ED.height - aD * (1 - Gy.d)) / 2, mD) - sD);
                  return {
                    top: kD,
                    height: Math.min(aD, Math.floor((ED.bottom - sD - kD) / (1 - Gy.d)))
                  }
                },
                uD = (0, Gy.l)(DD - cD, ED.height);
              if (0 === uD) return void TD(Xy);
              const yD = ED.top + (ED.height - uD * (1 - Gy.d)) / 2,
                SD = null !== nD && nD.floor > yD ? ED.bottom : yD + uD * (1 - Gy.d);
              let CD = cD;
              for (const aD of document.querySelectorAll(Jy)) {
                const ED = aD.getBoundingClientRect();
                ED.width > 0 && ED.height > 0 && ED.left < DD && ED.top < SD && ED.bottom > yD && "visible" === getComputedStyle(aD).visibility && (CD = Math.max(CD, ED.right))
              }
              const FD = (0, Gy.l)(DD - CD, ED.height);
              let jD = ID(FD);
              if (null !== nD) {
                const ED = ID(Math.min(FD, Math.floor((DD - Gy.e - nD.right) / Ny.d)));
                jD = ED.height >= jD.height ? ED : jD
              }
              TD(jD.height < Gy.g ? Xy : jD)
            };
            let sD = null;
            const ID = () => {
                sD ??= (0, Py.f)((() => {
                  sD = null, nD()
                }), {
                  timeoutMs: 1e3
                })
              },
              uD = ED ? nD : ID,
              yD = new ResizeObserver(uD);
            yD.observe(mD), yD.observe(kD), yD.observe(vD);
            for (const DD of document.querySelectorAll(Ry)) yD.observe(DD);
            const SD = document.querySelector(".TopLeftElements");
            ED && aD && null !== SD && yD.observe(SD);
            const CD = new MutationObserver(uD),
              FD = document.querySelector(".InGameUi");
            return null !== FD && CD.observe(FD, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              var DD;
              yD.disconnect(), CD.disconnect(), null === (DD = sD) || void 0 === DD || DD()
            }
          }), [DD, ED, aD, TD]), cD
        }(aD, ED, !cD),
        nD = mD > 0,
        sD = ED && nD,
        [ID, yD] = (0, kD.useState)((() => (0, Gy.h)(Ly(CD.gameBridge.latest("inventory").player)))),
        {
          rig: SD,
          warmed: FD,
          wornNow: VD
        } = function(DD, ED, aD, cD) {
          var mD;
          const TD = (0, kD.useRef)(null),
            [vD, nD] = (0, kD.useState)(!1),
            [sD, ID] = (0, kD.useState)(!1),
            uD = (0, jD.l)(),
            {
              userContext: yD
            } = (0, Ym.d)(),
            SD = (0, YD.h)("players", (DD => {
              var ED, aD;
              const cD = null === DD.localId ? null : null !== (ED = null === (aD = DD.byId[DD.localId]) || void 0 === aD ? void 0 : aD.cosmetics) && void 0 !== ED ? ED : null;
              return null === cD ? null : JSON.stringify(cD)
            })),
            FD = (0, kD.useMemo)((() => ({
              ...null === SD ? yD.getPlayerCosmetics() : JSON.parse(SD),
              ...ty.wear
            })), [SD, yD]),
            VD = (0, kD.useRef)(FD),
            eD = (0, kD.useRef)(new Map),
            bD = (0, kD.useCallback)((() => {
              const DD = TD.current;
              if (null !== DD)
                for (const aD of ds.t) {
                  var ED;
                  const cD = null !== (ED = VD.current[aD]) && void 0 !== ED ? ED : (0, wy.c)(aD);
                  eD.current.get(aD) !== cD && (eD.current.set(aD, cD), DD.setCosmetic(aD, cD))
                }
            }), []);
          (0, kD.useEffect)((() => {
            if (!sD && aD) {
              if (!ED) return uD.whenShown((() => function(DD) {
                let ED, aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ky.c,
                  cD = 0,
                  mD = 0;
                const kD = () => {
                  const TD = aD();
                  null !== TD ? (mD ||= performance.now() + 9e4, cD = TD ? cD + 1 : 0, cD >= 4 || performance.now() >= mD ? DD() : ED = setTimeout(kD, 500)) : 0 === mD && DD()
                };
                return ED = setTimeout(kD, 6e3), () => {
                  clearTimeout(ED)
                }
              }((() => {
                ID(!0)
              }))));
              ID(!0)
            }
          }), [sD, aD, ED, uD]), (0, kD.useEffect)((() => {
            const ED = DD.current;
            if (!sD || null === ED) return;
            const aD = My.j.openCharacter(ED, "player");
            TD.current = aD, aD.setStill(!0), eD.current.clear(), bD(), aD.setArmour(Ly(CD.gameBridge.latest("inventory").player));
            const cD = (0, Ay.l)();
            let mD = !1;
            const kD = aD.ready.then((() => {
              if (!mD) return Promise.all(ds.t.map((DD => aD.untilDrawn(DD))))
            })).then((() => {
              var DD;
              return mD || null === (DD = aD.untilShown) || void 0 === DD ? void 0 : DD.call(aD)
            }));
            let vD;
            const ID = new Promise((DD => {
              vD = setTimeout(DD, 1e4)
            }));
            return Promise.race([kD, ID]).catch((DD => {
              console.warn("[inventory-character] the character couldn't draw", DD)
            })).finally((() => {
              cD(), mD || nD(!0)
            })), () => {
              mD = !0, clearTimeout(vD), cD(), TD.current = null, aD.close()
            }
          }), [sD, DD, bD]), (0, kD.useEffect)((() => {
            VD.current = FD;
            const DD = TD.current;
            if (null === DD) return;
            if (bD(), !ED) return void DD.setParked(vD);
            let aD = requestAnimationFrame((() => {
              aD = requestAnimationFrame((() => {
                DD.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(aD)
            }
          }), [ED, vD, FD, bD]);
          const WD = null !== (mD = ty.fps) && void 0 !== mD ? mD : Gy.b,
            wD = "still" === WD ? null : WD,
            MD = (0, Gy.n)(cD, (0, Gy.q)(FD), null === wD),
            AD = "still" !== MD;
          return (0, kD.useEffect)((() => {
            const DD = TD.current;
            if (!sD || null === DD || !AD || null === wD) return;
            DD.setStill(!1);
            const aD = ED && wD > 0 ? (0, Ay.l)(wD, {
              costAware: ty.costAware
            }) : void 0;
            return () => {
              null === aD || void 0 === aD || aD(), DD.setStill(!0)
            }
          }), [sD, ED, AD, wD]), qy(sD && ED, MD), (0, kD.useEffect)((() => {
            const ED = DD.current;
            if (!sD || null === ED) return;
            const aD = new ResizeObserver((DD => {
              let [ED] = DD;
              const {
                width: aD,
                height: cD
              } = ED.contentRect;
              var mD;
              aD > 0 && cD > 0 && (null === (mD = TD.current) || void 0 === mD || mD.resize(aD, cD))
            }));
            return aD.observe(ED), () => {
              aD.disconnect()
            }
          }), [sD, DD]), {
            rig: TD,
            warmed: vD,
            wornNow: FD
          }
        }(aD, sD, nD, ID),
        eD = sD && !FD;
      (0, YD.e)("inventory", (DD => {
        var ED;
        let {
          player: aD
        } = DD;
        const cD = Ly(aD);
        null === (ED = SD.current) || void 0 === ED || ED.setArmour(cD), yD((0, Gy.h)(cD))
      }));
      const WD = Math.round(mD * Ny.d);
      return (0, uD.jsx)("div", {
        ref: aD,
        className: vD()("InventoryCharacter", {
          InventoryCharacterHidden: !sD,
          InventoryCharacterLoading: eD
        }),
        style: {
          height: mD,
          width: WD,
          right: `calc(100% + ${Gy.e}px)`,
          top: TD
        },
        "aria-hidden": !0,
        children: eD && (0, uD.jsx)(By.f, {
          outfit: VD
        })
      })
    }

    function Ly(DD) {
      var ED;
      return null !== (ED = function(DD) {
        const ED = ty.armour;
        return null === ED ? null : Uint32Array.from(Gu.e, (aD => {
          const cD = DD(`${ED.material} ${aD}`);
          return void 0 === cD ? 0 : cD | ED.tier << 16
        }))
      }(jT.d)) && void 0 !== ED ? ED : (0, Gy.j)(DD, jT.d)
    }
    const xy = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      iy = xy || "beside" === vn.b.inventory_character_v1;
    const zy = (0, kD.memo)((function(DD) {
      var ED;
      let {
        show: aD,
        onOpen: cD,
        onClose: mD,
        variation: TD
      } = DD;
      const nD = (0, kD.useRef)(null),
        ID = (0, kD.useRef)(null),
        {
          adsDue: yD,
          showAds: SD
        } = function(DD) {
          const [ED, aD] = (0, kD.useState)(!0), [cD, mD] = (0, kD.useState)(!1), TD = (0, kD.useRef)(null), vD = (0, kD.useRef)(null), nD = (0, WD.l)("_shield"), sD = (0, kD.useRef)(null), ID = (0, WD.l)("_health"), uD = (0, kD.useRef)(null);

          function yD(DD) {
            const ED = Date.now() + DD;
            ED < vD.current || (aD(!1), clearTimeout(TD.current), vD.current = ED, TD.current = setTimeout((() => {
              aD(!0)
            }), DD))
          }
          return (0, kD.useEffect)((() => {
            yD(uI);
            const DD = sI.d.subscribe("requestingPlayVideoAd", (() => {
              yD(uI)
            }));
            return () => {
              clearTimeout(TD.current), sI.d.unsubscribe(DD)
            }
          }), []), (0, kD.useEffect)((() => {
            (sD.current > nD || uD.current > ID) && yD(6e4), sD.current = nD, uD.current = ID
          }), [nD, ID]), (0, kD.useEffect)((() => {
            let ED = null;
            return DD ? ED = setTimeout((() => {
              mD(!0)
            }), 250) : mD(!1), () => {
              clearTimeout(ED)
            }
          }), [DD]), {
            adsDue: ED,
            showAds: ED && cD
          }
        }(aD),
        {
          hideAds: FD
        } = (0, bD.n)(["hideAds"]),
        {
          onFit: VD,
          onFilled: eD,
          waitsForCards: wD
        } = function(DD, ED) {
          const [aD, cD] = (0, kD.useState)(null), [mD, TD] = (0, kD.useState)(!1), [vD, nD] = (0, kD.useState)(jI), [sD, ID] = (0, kD.useState)("none"), uD = (0, FI.i)(), yD = (0, CI.b)("top"), SD = null === aD ? 1 / 0 : (window.innerWidth - aD.width) / 2 - yD.width / 2 * (0, tD.getRemInPx)(), CD = uD > SD, FD = SD < 38 * (0, tD.getRemInPx)(), jD = CD && "under" !== sD, VD = ED && !jD && null !== aD;
          (0, kD.useLayoutEffect)((() => {
            if (!VD) return;
            const DD = () => {
              jI = mD, nD(mD)
            };
            if (mD) return void DD();
            const ED = setTimeout(DD, yI.c);
            return () => {
              clearTimeout(ED)
            }
          }), [VD, mD]);
          const eD = DD && vD && null !== aD;
          (0, kD.useLayoutEffect)((() => {
            0 === uD ? ID(eD ? FD ? "under" : "beside" : "none") : eD && !CD && ID((DD => "none" === DD ? "beside" : DD))
          }), [uD, CD, FD, eD]);
          const bD = "none" !== sD;
          (0, kD.useLayoutEffect)((() => ((0, FI.b)(bD), () => {
            (0, FI.b)(!1)
          })), [bD]);
          const WD = (0, SI.usePurchasesAllowed)(),
            wD = null !== aD && bD ? `calc(${aD.height}px + ${yD.height+(WD?1.6:0)}rem)` : null;
          return (0, Ha.d)("InventoryAdUnderToasts", null !== wD && "under" === sD), (0, kD.useLayoutEffect)((() => {
            if (null === wD) return;
            const DD = document.documentElement.style;
            return DD.setProperty("--inventory-ad-height", wD), () => {
              DD.removeProperty("--inventory-ad-height")
            }
          }), [wD]), {
            onFit: cD,
            onFilled: TD,
            waitsForCards: jD
          }
        }(aD && yD && !FD, aD && SD && !FD);
      (0, sD.i)(mI.c, null);
      const MD = (0, mI.j)(),
        AD = MD.some((DD => DD.panel)),
        {
          userContext: PD
        } = (0, Ym.d)(),
        ND = (0, YD.h)("inventory", (DD => {
          const ED = DD.chest;
          return null !== ED && (Wu(ED.numSlots) || Pu(ED, PD.whamm))
        })),
        GD = (0, by.c)(aD),
        KD = (0, vI.b)(aD && GD),
        HD = (0, by.c)(aD);
      (0, kD.useEffect)((() => {
        aD && (xy || (0, vn.g)("inventory_character_v1"))
      }), [aD]);
      const [QD, rD] = (0, kD.useState)([]), qD = (0, kD.useCallback)((DD => {
        rD((ED => ED.filter((ED => ED.id !== DD))))
      }), []), BD = (0, kD.useRef)(null), JD = (0, kD.useRef)(0), RD = (0, kD.useCallback)((() => {
        BD.current && (JD.current = BD.current.scrollTop), mD()
      }), [mD]), XD = (0, zD.l)(), oD = (0, WD.l)("inventoryItemsMoveable") && !XD, LD = (0, WD.l)("canCraft"), {
        clientEscMenuOptions: xD
      } = (0, bD.n)(["clientEscMenuOptions"]), iD = (0, kD.useRef)(null);
      iD.current || (iD.current = new uy(CD.gameBridge.latest("inventory").player));
      const lD = iD.current,
        {
          draggedDomRef: hD,
          draggedInfoRef: gD,
          specialItemRef: ZD,
          hoverInfoDomRef: OD,
          longHoldSplitInfoRef: dD,
          currHoveredIdx: DE,
          currHoveredDisplayInfo: EE,
          displayDraggedItemName: aE,
          forceRerenderIfVisible: cE,
          dropFromHeld: mE,
          removeDraggedInfoRef: kE,
          checkDraggedItemConsistencyWithInven: vE,
          refreshDraggedAttributes: sE,
          swapSlots: IE,
          getPointerDownForIdx: uE,
          getPointerUpForIdx: yE,
          getSetHovering: SE,
          setCurrHoveredDisplayInfo: CE,
          moveFollowerTo: FE
        } = Iy({
          show: aD,
          close: RD,
          canCraft: LD,
          variation: TD,
          inventoryItemsMoveable: oD,
          setCraftFlyAnims: rD
        });
      (0, kD.useEffect)((() => {
        const DD = !aD && null !== CD.gameBridge.latest("inventory").chest;
        if (DD && CD.gameBridge.send("closeChest", null), aD || (lD.clearMarks(), SE(null)(!1)), DD) {
          nI.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [aD]), (0, YD.e)("chestToggled", (DD => {
        if (DD ? cD() : aD && RD(), DD) {
          nI.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const jE = (0, jD.l)(),
        VE = (0, kD.useRef)(!1);
      (0, YD.e)("inventory", (DD => {
        let {
          player: ED
        } = DD;
        const cD = (0, zD.d)();
        var mD, kD, TD;
        (cD && !VE.current && lD.clearMarks(), lD.update(ED, !aD && jE.shown && !cD && !VE.current), VE.current = cD, ZD.current) && (ZD.current = (kD = ZD.current, TD = null !== (mD = ED[ZD.current.idx]) && void 0 !== mD ? mD : null, fu(kD, TD) ? (kD.attributes = TD.attributes, null !== TD.amount && kD.amount > TD.amount && (kD.amount = TD.amount), kD) : null));
        sE(), null !== DE && SE(DE)(!0), cE()
      })), (0, kD.useEffect)((() => (CD.gameBridge.send("setInventoryOpen", aD), () => {
        CD.gameBridge.send("setInventoryOpen", !1)
      })), [aD]);
      const eE = (DD, ED) => {
        if (XD) return;
        if (DD === UD) return void(DD => {
          const ED = ZD.current;
          if (!ED || null === (0, pD.k)(CD.gameBridge.latest("inventory"), ED.idx)) return;
          const aD = DD ? Math.max(ED.amount, 1) : 1,
            cD = ED.amount - aD;
          if (!CD.gameBridge.send("removeInventoryItem", {
              slot: ED.idx,
              amount: aD,
              drop: !0
            })) return;
          const mD = ZD.current;
          mD && (mD.amount = Math.min(mD.amount, cD), mD.amount <= 0 && (ZD.current = null)), cE()
        })(ED);
        const aD = CD.gameBridge.latest("inventory");
        if (null !== DD && !oD && (0, pD.o)(aD, DD)) return;
        const cD = null === DD ? null : (0, pD.k)(aD, DD);
        if (null !== cD) {
          var mD, kD;
          const aD = ED && null !== (mD = cD.amount) && void 0 !== mD ? mD : 1,
            TD = gD.current;
          DD === (null === TD || void 0 === TD ? void 0 : TD.idx) ? (mE(TD, aD), cE()) : CD.gameBridge.send("removeInventoryItem", {
            slot: DD,
            amount: aD,
            drop: !0
          }), DD === (null === (kD = ZD.current) || void 0 === kD ? void 0 : kD.idx) && (ZD.current = null, cE())
        }
      };
      (0, YD.e)("inventoryDropRequested", (DD => {
        aD && DE !== UD && eE(DE, DD)
      }));
      const bE = (DD, ED) => {
        if (!oD) return;
        let aD = ED;
        if (ED === UD) {
          if (!ZD.current) return;
          aD = ZD.current.idx
        }
        const cD = IE(DD, aD);
        if (cD && gD.current && (gD.current.idx === aD ? gD.current.idx = DD : gD.current.idx === DD && (gD.current.idx = aD)), cD && ED === UD) {
          const DD = (0, pD.k)(CD.gameBridge.latest("inventory"), aD);
          ZD.current = DD ? {
            idx: aD,
            name: DD.name,
            attributes: DD.attributes,
            amount: (0, pD.d)(DD)
          } : null
        }
        cE()
      };
      (0, YD.e)("numberKeyPressed", (DD => {
        null !== DE && aD && bE(DD - 1, DE)
      })), (0, kD.useEffect)((() => {
        aD || (ZD.current = null, kE(), CE(null))
      }), [aD, kE, CE, ZD]), (0, kD.useEffect)((() => {
        XD && (ZD.current = null, kE())
      }), [XD, kE, ZD]);
      const WE = ZD.current;
      (0, kD.useEffect)((() => {
        DE === UD && SE(UD)(!0)
      }), [WE, DE, SE]);
      const wE = () => {
        vE(), sE(), cE()
      };
      (0, YD.e)("chestRefreshed", wE), (0, YD.e)("inventorySynced", wE);
      const [ME, AE] = (0, kD.useState)(new Map), PE = null !== (ED = ME.get(TD)) && void 0 !== ED ? ED : null, NE = (DD, ED) => {
        AE((aD => {
          const cD = aD.get(DD);
          return cD && cD.name === ED.name && cD.Uv === ED.Uv ? aD : new Map(aD).set(DD, ED)
        }))
      };
      (0, sD.e)("craftingRecipesEdited", (() => {
        cE()
      })), (0, sD.e)(zI.c, (DD => {
        let {
          variation: ED,
          itemName: aD
        } = DD;
        NE(ED, {
          name: aD,
          Uv: 0
        })
      }));
      const [GE, tE] = (0, kD.useState)(null), [KE, HE] = (0, kD.useState)(null);
      (0, YD.e)("enchantingTableOpened", (DD => {
        let {
          position: ED,
          blockName: aD
        } = DD;
        tE(ED), HE(aD)
      }));
      const [QE, rE] = (0, kD.useState)(""), [qE, BE] = (0, kD.useState)(null);
      (0, kD.useEffect)((() => {
        aD && BD.current && (BD.current.scrollTop = JD.current)
      }), [aD]);
      return ey({
        show: aD,
        itemsMoveable: oD,
        draggedInfoRef: gD,
        specialItemRef: ZD
      }), Sy({
        show: aD,
        close: RD,
        draggedInfoRef: gD,
        specialItemRef: ZD,
        getPointerDownForIdx: uE,
        getPointerUpForIdx: yE,
        getSetHovering: SE,
        moveFollowerTo: FE,
        removeDraggedInfoRef: kE,
        dropFromIdx: eE,
        swapWithHotbar: bE
      }), (0, kD.useEffect)((() => {
        RE({
          draggedInfo: gD.current,
          specialItemInfo: ZD.current,
          setHovered: SE,
          pointerDown: uE,
          pointerUp: yE,
          variation: LD ? TD : void 0,
          craftFlyAnims: QD
        })
      })), (0, kD.useEffect)((() => XE), []), (0, uD.jsxs)(rm.c, {
        show: aD,
        style: {
          touchAction: aD ? "none" : void 0
        },
        children: [gD.current && (0, uD.jsx)(VI, {
          draggedInfo: gD.current,
          toAddRef: hD
        }), gD.current && aE && (0, uD.jsx)(eI, {
          className: "DraggedInvenItemName",
          displayInfo: sy(gD.current),
          domRef: null
        }), !gD.current && EE && (0, uD.jsx)(eI, {
          displayInfo: EE,
          domRef: OD
        }), dD.current && gD.current && (0, uD.jsx)(bI, {
          info: dD.current,
          draggedInfo: gD.current
        }), QD.map((DD => (0, uD.jsx)(nE, {
          anim: DD,
          onComplete: qD
        }, DD.id))), (0, uD.jsx)(Nm.c, {
          show: aD,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: RD,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: uE(-1),
          pointerUp: yE(-1),
          doGameplayStartStopOnShow: !0
        }), GD && (0, uD.jsxs)("div", {
          ref: KD,
          className: "EntireInventoryWrapper",
          children: [(0, uD.jsx)("div", {
            ref: nD,
            className: "InventoryAdOuter",
            children: (0, Ek.o)() && (0, uD.jsx)(Km.c, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: nD
              },
              verticalAlign: "start",
              showing: aD && SD && !wD,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none",
              onFit: VD,
              onFilled: eD
            })
          }), (0, uD.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, uD.jsxs)("div", {
              className: vD()("Inventory", {
                WithGameButtons: MD.length > 0,
                WithPanelButtons: AD,
                WideChestOpen: ND
              }),
              children: [(0, uD.jsx)("div", {
                className: "InventoryFiller"
              }), (0, uD.jsx)(TI, {
                show: aD,
                buttons: MD
              }), (0, uD.jsxs)("div", {
                className: "InvenBody",
                children: [(0, uD.jsx)(Nu, {
                  variation: TD,
                  canCraft: LD,
                  show: aD,
                  creativeMounted: HD,
                  specialItemRef: ZD,
                  draggedInfo: gD.current,
                  getSetHovering: SE,
                  getPointerDownForIdx: uE,
                  getPointerUpForIdx: yE,
                  enchantingTablePosition: GE,
                  enchantingTableBlockName: KE,
                  selectedCraftable: PE,
                  dispatchSelectedCraftable: DD => {
                    NE(TD, DD)
                  },
                  creativeScrollDiv: BD,
                  creativeSearchVal: QE,
                  setCreativeSearchVal: rE,
                  creativeCategory: qE,
                  setCreativeCategory: BE,
                  onCraft: function(DD, ED) {
                    let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (vE(), (DD || aD.length > 0) && rD((ED => {
                        const cD = [...ED],
                          mD = ED.filter((DD => "ingredient" === DD.kind)).length;
                        for (const DD of aD.slice(0, Math.max(0, 24 - mD))) cD.push({
                          id: TE(),
                          ...DD,
                          to: DD.to
                        });
                        return DD && cD.push({
                          id: TE(),
                          ...DD,
                          to: (0, pD.f)(DD.yn)
                        }), cD
                      })), null !== ED && oD) {
                      var cD;
                      const DD = CD.gameBridge.latest("inventory");
                      (0, fD.rb)(null === (cD = (0, pD.k)(DD, ED)) || void 0 === cD ? void 0 : cD.name) ? uE(ED)({
                        button: 0,
                        shiftKey: !0
                      }): IE(ED, DD.selectedSlot)
                    }
                  }
                }), (0, uD.jsx)(qu, {
                  draggedInfo: gD.current,
                  specialItemInfo: ZD.current,
                  craftFlyAnims: QD,
                  getSetHovering: SE,
                  getPointerDownForIdx: uE,
                  getPointerUpForIdx: yE,
                  variation: TD,
                  canCraft: LD,
                  isNewSlot: DD => xD.showNewItemIndicator && lD.isNew(DD)
                })]
              }), iy && (0, uD.jsx)(oy, {
                show: aD && !XD
              })]
            }), (0, uD.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, uD.jsx)("div", {
                ref: ID,
                className: "InventoryAd",
                children: (0, uD.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var fy = aD(1991);
    const ly = (0, kD.memo)((function(DD) {
      let {
        show: ED,
        onOpen: aD,
        onClose: cD
      } = DD;
      const mD = (0, kD.useRef)(0),
        TD = () => (0, fy.l)() && !(0, fy.u)() && mD.current <= 2;
      ED = TD() && ED;
      const vD = () => {
        mD.current++, cD()
      };
      (0, sD.e)("ctrlCrouchWithoutFullscreen", (() => {
        TD() && aD()
      })), (0, sD.e)("displaymodeFullscreenChange", (DD => {
        ED && DD && vD()
      }));
      const nD = "crazygames" === om.siteUsed;
      return (0, uD.jsx)(Nm.c, {
        close: vD,
        escDoesExit: !0,
        show: ED,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, uD.jsxs)(tm.c, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, uD.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), nD && (0, uD.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, uD.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, uD.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!nD && (0, uD.jsx)(Hm.m, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, fy.C)(), vD()
              },
              children: (0, uD.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, uD.jsx)(Hm.R, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                vD()
              },
              children: (0, uD.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var hy = aD(3896),
      Yy = aD(3926),
      Uy = aD(3386),
      py = aD(3979),
      gy = aD(3876),
      Zy = aD(3882);

    function Oy(DD, ED) {
      return (0, py.j)(!0, DD, ED) ? () => {
        !async function(DD) {
          await Uy.c.refresh();
          const {
            data: ED,
            failed: aD
          } = Uy.c.getState();
          if (null === ED || aD) return;
          const cD = Uy.c.getExclusion(DD);
          if ("blocked" === cD) return;
          const mD = null === cD;
          Rc.NotificationProvider.showCustomPopup({
            body: ED => {
              const aD = aD => ({
                text: gy.k[aD].text,
                onClick: () => {
                  ED(), (0, Zy.f)(aD, DD, null)
                }
              });
              return (0, uD.jsx)(En.k, {
                title: mD ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: DD
                  }
                },
                secondary: mD ? aD("ignore") : void 0,
                confirm: aD("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: ED
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(DD)
      } : null
    }
    aD(3908);
    const dy = (0, kD.memo)((function(DD) {
      let {
        show: ED,
        onOpen: aD,
        onClose: cD
      } = DD;
      const [mD, TD] = (0, kD.useState)(""), [vD, nD] = (0, kD.useState)(""), [ID, yD] = (0, kD.useState)(null), [SD, FD] = (0, kD.useState)(null), jD = (0, YD.j)("hiddenPlayerNames"), VD = {
        kind: "worldCodeLine",
        onSubmit: (DD, ED) => {
          cD(), CD.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: SD,
            policy: DD,
            details: ED
          })
        }
      }, eD = {
        kind: "player",
        shownPlayerName: (0, dn.f)(mD, jD),
        onSubmit: (DD, ED) => {
          cD(), (0, Yy.b)({
            playerId: vD,
            playerName: mD,
            chatMsgId: SD,
            policyId: DD,
            details: ED,
            onAccepted: Oy(mD, jD)
          })
        }
      };
      return (0, sD.e)("OpenReportMenu", (DD => {
        let {
          playerEId: ED,
          playerName: cD,
          eu: mD,
          serverChatMsgId: kD
        } = DD;
        nD(ED), TD(cD), yD(mD), FD(kD), aD()
      })), (0, uD.jsx)(Nm.c, {
        show: ED,
        close: cD,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, uD.jsx)(tm.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: ED && (0, uD.jsx)(hy.e, {
            reported: null === vD ? VD : eD,
            chatMessage: ID,
            inGame: !0,
            onCancel: cD
          })
        })
      })
    }));
    var DS = aD(3984),
      ES = aD(42785),
      aS = aD(5024),
      cS = aD(3901);
    const mS = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      kS = (0, kD.memo)((function(DD) {
        var ED, aD;
        let {
          show: cD,
          onOpen: mD,
          onClose: TD
        } = DD;
        const {
          t: vD
        } = (0, MD.H)(), [nD, ID] = (0, kD.useState)(null), [yD, SD] = (0, kD.useState)(0), [FD, jD] = (0, kD.useState)(null);
        (0, sD.e)("OpenDiscordReportBox", (DD => {
          let {
            playerId: ED,
            policyId: aD
          } = DD;
          CD.gameBridge.send("requestDiscordReportKey", ED), jD((0, DS.c)(aD)), ID(null), SD(0), mD()
        })), (0, sD.e)("setDiscordReportKey", ID);
        const VD = cD && null === nD;
        (0, kD.useEffect)((() => {
          if (!VD) return;
          const DD = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), ID({
              Ec: null,
              mc: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(DD)
          }
        }), [VD]);
        const eD = null !== (ED = null === nD || void 0 === nD ? void 0 : nD.Ec) && void 0 !== ED ? ED : null,
          bD = null !== (aD = null === nD || void 0 === nD ? void 0 : nD.mc) && void 0 !== aD ? aD : null;
        return (0, uD.jsx)(Nm.c, {
          show: cD,
          close: TD,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, uD.jsx)(tm.c, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, uD.jsxs)(En.k, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === bD ? "report:discordReportDescription" : void 0,
              confirm: null === bD ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(ES.d, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === bD ? "general:cancel" : "general:ok",
                onClick: TD
              },
              padStartsOn: "cancel",
              children: [null !== bD && (0, uD.jsx)(cS.d, {
                children: vD(mS[bD])
              }), null === bD && (0, uD.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, uD.jsx)(tm.c, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== eD && void 0 !== eD ? eD : vD("report:loadingReportKey")
                }), (0, uD.jsx)(Hm.h, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    (0, aS.j)(eD).then((() => {
                      SD(Date.now())
                    }), (DD => {
                      console.error("Failed to copy report key:", DD)
                    }))
                  },
                  disabled: Date.now() - yD < 1e3 || !eD,
                  children: Date.now() - yD < 1e3 ? vD("general:copied") : vD("general:copy")
                })]
              }), null === bD && null !== FD && (0, uD.jsx)(cS.d, {
                children: vD(FD.translationKey, FD.params)
              })]
            })
          })
        })
      })),
      TS = {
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
      vS = (0, kD.memo)((function(DD) {
        let {
          show: ED,
          onOpen: aD,
          onClose: cD
        } = DD;
        const [mD, TD] = (0, kD.useState)(null), vD = (0, kD.useRef)(0), nD = (0, kD.useRef)(null), {
          t: ID
        } = (0, MD.H)();
        (0, sD.e)("EditCustomLobbyBlock", (DD => {
          let {
            pos: ED
          } = DD;
          TD(ED), null !== ED && aD(), nD.current.scrollTo(0, vD.current)
        }));
        const yD = DD => {
          CD.gameBridge.send("setCustomLobbyBlock", {
            pos: mD,
            blockName: DD
          }), cD()
        };
        return (0, uD.jsx)(Nm.c, {
          className: "CustomLobbyBlockEditorOuter",
          close: cD,
          escDoesExit: !0,
          show: ED,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, uD.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: nD,
            onScroll: () => {
              vD.current = nD.current.scrollTop
            },
            children: (0, uD.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(TS).map((DD => {
                let [ED, aD] = DD;
                return (0, uD.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, uD.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: ID(ED)
                  }), (0, uD.jsx)(tm.c, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(aD).map((DD => {
                      let [ED, {
                        tooltip: aD,
                        blocks: cD
                      }] = DD;
                      return (0, uD.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, uD.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [ID(ED), (0, uD.jsx)(Un.c, {
                            hoverInfo: ID(aD),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, uD.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: cD.map((DD => (0, uD.jsx)(nS, {
                            blockName: DD,
                            selectBlock: yD
                          }, DD)))
                        })]
                      }, ED)
                    }))
                  })]
                }, ED)
              }))
            })
          })
        })
      })),
      nS = (0, kD.memo)((function(DD) {
        var ED;
        let {
          blockName: aD,
          selectBlock: cD
        } = DD;
        const mD = (0, jT.d)(aD),
          kD = null !== (ED = void 0 === mD ? void 0 : (0, VT.displayNameOf)(mD)) && void 0 !== ED ? ED : aD,
          TD = void 0 === mD ? void 0 : (0, VT.descriptionOf)(mD);
        return (0, uD.jsx)(Un.d, {
          tooltipInner: (0, uD.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, uD.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, uD.jsx)(ID.c, {
                text: kD
              })
            }), TD && (0, uD.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, uD.jsx)(ID.c, {
                text: TD
              })
            })]
          }),
          children: (0, uD.jsx)(tm.c, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            "data-click-sound": "on",
            onClick: () => cD(aD),
            children: (0, uD.jsx)(qD.e, {
              itemName: aD,
              amount: 1
            })
          })
        }, aD)
      }));
    var sS = aD(4687);

    function IS() {
      const DD = (0, YD.j)("itemInfo");
      return (0, kD.useMemo)((() => function(DD) {
        return {
          getDefaultItemStat(ED, aD) {
            var cD;
            const mD = DD[ED];
            return "description" === aD ? null === mD || void 0 === mD ? void 0 : mD.description : null !== (cD = null === mD || void 0 === mD ? void 0 : mD.displayName) && void 0 !== cD ? cD : ED
          }
        }
      }(DD)), [DD])
    }
    const uS = (0, kD.memo)((function(DD) {
        var ED, aD, cD, mD, TD, nD, ID, yD, SD, CD, FD, jD, VD, eD, bD, WD, wD, AD, PD, ND, GD, tD, KD;
        let {
          togglePointerLock: HD,
          show: QD,
          onOpen: rD,
          onClose: BD
        } = DD;
        const {
          t: RD
        } = (0, MD.H)(), XD = IS(), LD = (0, kD.useRef)(null), xD = (0, kD.useRef)(sS.c.MobHungerLevel.Hungry), iD = (0, kD.useRef)(null), zD = (0, oD.b)(), fD = (0, kD.useRef)(null), lD = (0, kD.useRef)(null), hD = LD.current;
        (0, kD.useEffect)((() => {
          if (!QD) return;
          const DD = My.j.openPet(fD.current);
          return lD.current = DD, () => {
            DD.close(), lD.current = null
          }
        }), [QD]), (0, kD.useEffect)((() => {
          QD && hD && lD.current.show(function(DD) {
            var ED;
            let {
              mobType: aD,
              mobSettings: cD
            } = DD;
            return {
              mobType: aD,
              variation: null !== (ED = cD.variation) && void 0 !== ED ? ED : "default",
              metaInfo: cD.metaInfo,
              tamed: !(0, uE.L)(cD.ownerDbId)
            }
          }(hD))
        }), [QD, hD]), (0, im.j)(QD), (0, kD.useEffect)((() => {
          const DD = () => {
            var DD;
            const ED = (0, gm.A)(),
              aD = null === (DD = LD.current) || void 0 === DD ? void 0 : DD.mobSettings.petInfo.lastFedAt,
              cD = sS.c.getMobHungerLevel(aD, ED);
            if (cD !== xD.current && (xD.current = cD, zD()), iD.current) {
              const DD = sS.c.getNextStateAt(aD, ED);
              let cD = Math.floor((DD - ED) / 1e3),
                mD = "";
              if (cD > 3600) {
                mD += Math.floor(cD / 60 / 60).toString().padStart(2, "0"), mD += ":", cD %= 3600
              }
              const kD = cD % 60;
              mD += Math.floor(cD / 60).toString().padStart(2, "0"), mD += ":", mD += kD.toString().padStart(2, "0"), iD.current.textContent = mD
            }
          };
          DD();
          const ED = setInterval(DD, 250);
          return () => {
            clearInterval(ED)
          }
        }), [hD, zD]), (0, sD.e)("showPetUi", (DD => {
          let {
            mobType: ED,
            mobSettings: aD
          } = DD;
          LD.current = {
            mobType: ED,
            mobSettings: aD
          }, QD || rD()
        }));
        const YD = null === (ED = LD.current) || void 0 === ED ? void 0 : ED.mobSettings.health,
          UD = null === (aD = LD.current) || void 0 === aD ? void 0 : aD.mobSettings.maxHealth,
          pD = sS.c.getFriendshipLevelInfo(null !== (cD = null === (mD = LD.current) || void 0 === mD ? void 0 : mD.mobSettings.petInfo.friendshipPoints) && void 0 !== cD ? cD : 0);
        return (0, uD.jsx)(Nm.c, {
          className: "PetUIOuter",
          close: BD,
          escDoesExit: !0,
          show: QD,
          togglePointerLock: HD,
          forcePointerUnlock: QD,
          globallyUniqueKey: "PetUI",
          children: (0, uD.jsx)("div", {
            className: "PetUI",
            children: (0, uD.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, uD.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, uD.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (TD = null === (nD = LD.current) || void 0 === nD ? void 0 : nD.mobSettings.name) && void 0 !== TD ? TD : "Your Pet"
                }), (0, uD.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: fD
                })]
              }), (0, uD.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, uE.L)(null === (ID = LD.current) || void 0 === ID ? void 0 : ID.mobSettings.petInfo.friendshipPoints) && (0, uD.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, uD.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: RD("mobAiPlugin:friendshipTitle")
                  }), (0, uD.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: sS.c.getIconsFromFriendshipPoints(null !== (yD = LD.current.mobSettings.petInfo.friendshipPoints) && void 0 !== yD ? yD : 0).map(((DD, ED) => (0, uD.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, uD.jsx)(qD.e, {
                        itemName: DD,
                        amount: 1
                      })
                    }, ED)))
                  }), (0, uD.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, uD.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, uD.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${pD.totalPointsForNextLevel>0?Math.max(pD.pointsIntoCurrentLevel/pD.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, uD.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: sS.c.getFriendshipBarText(pD)
                      })]
                    })
                  })]
                }), (0, uD.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, uD.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: RD("mobAiPlugin:hungerTitle")
                  }), (0, uD.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: sS.c.hungerLevelIcons[xD.current].map(((DD, ED) => (0, uD.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, uD.jsx)(qD.e, {
                        itemName: DD,
                        amount: 1
                      })
                    }, ED)))
                  }), (0, uD.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [RD(sS.c.hungerLevelTranslations[xD.current].translationKey), xD.current !== sS.c.MobHungerLevel.Starving && !(0, uE.L)(null === (SD = LD.current) || void 0 === SD ? void 0 : SD.mobSettings.petInfo.lastFedAt) && (0, uD.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [RD("mobAiPlugin:nextFeedIn", {
                        state: RD(sS.c.hungerLevelTranslations[xD.current + 1].translationKey)
                      }), ":", " ", (0, uD.jsx)("span", {
                        ref: iD
                      })]
                    })]
                  })]
                }), (0, uD.jsx)(Un.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, uD.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: RD("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, uD.jsxs)("div", {
                    className: vD()("PetUIQuickStatsItem", {
                      Disabled: (0, uE.L)(YD) || (0, uE.L)(UD)
                    }),
                    children: [(0, uD.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, uD.jsx)(qD.e, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, uD.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, uE.L)(YD) || (0, uE.L)(UD) ? "" : (0, uD.jsxs)(uD.Fragment, {
                        children: [Math.ceil(YD), (0, uD.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(UD)]
                        })]
                      })
                    })]
                  })
                }), (0, uD.jsx)(Un.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, uD.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: RD("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, uD.jsxs)("div", {
                    className: vD()("PetUIQuickStatsItem", {
                      Disabled: (0, uE.L)(null === (CD = LD.current) || void 0 === CD ? void 0 : CD.mobSettings.attackDamage) || LD.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, uD.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, uD.jsx)(qD.e, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, uD.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (FD = LD.current) || void 0 === FD ? void 0 : FD.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, uD.jsx)(Un.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, uD.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: RD("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, uD.jsxs)("div", {
                    className: vD()("PetUIQuickStatsItem", {
                      Disabled: (0, uE.L)(null === (jD = LD.current) || void 0 === jD ? void 0 : jD.mobSettings.secondaryAttackDamage) || LD.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, uD.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, uD.jsx)(qD.e, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, uD.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (VD = LD.current) || void 0 === VD ? void 0 : VD.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, uD.jsx)(Un.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, uD.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: RD("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, uD.jsxs)("div", {
                    className: vD()("PetUIQuickStatsItem", {
                      Disabled: (0, uE.L)(null === (eD = LD.current) || void 0 === eD ? void 0 : eD.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, uD.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, uD.jsx)(qD.e, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, uD.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (bD = null === (WD = LD.current) || void 0 === WD || null === (wD = WD.mobSettings.baseRunningSpeed) || void 0 === wD ? void 0 : wD.toFixed(2)) && void 0 !== bD ? bD : ""
                    })]
                  })
                }), (0, uD.jsx)(Un.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, uD.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: RD("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, uD.jsxs)("div", {
                    className: vD()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (AD = LD.current) || void 0 === AD ? void 0 : AD.mobSettings.metaInfo)
                    }),
                    children: [(0, uD.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, uD.jsx)(qD.e, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, uD.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (PD = LD.current) || void 0 === PD ? void 0 : PD.mobSettings.metaInfo) ? (0, uD.jsx)(JD.e, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, uE.L)(null === (ND = LD.current) || void 0 === ND ? void 0 : ND.mobSettings.tameInfo) && (0, uD.jsxs)(uD.Fragment, {
                  children: [(0, uD.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, uD.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, uD.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, uD.jsx)(SS, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: sS.c.feedTextColours[sS.c.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, uD.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, uD.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: LD.current.mobSettings.petInfo.superlikedFoodKnown ? (0, uD.jsx)(yS, {
                            food: LD.current.mobSettings.petInfo.superlikedFood
                          }) : (0, uD.jsx)(SS, {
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
                    }), (0, uD.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, uD.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, uD.jsx)(SS, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: sS.c.feedTextColours[sS.c.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, uD.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (GD = LD.current.mobSettings.tameInfo.likedFoods) || void 0 === GD ? void 0 : GD.filter((DD => !LD.current.mobSettings.petInfo.superlikedFoodKnown || DD !== LD.current.mobSettings.petInfo.superlikedFood)).map((DD => (0, uD.jsx)(yS, {
                          food: DD
                        }, DD)))
                      })]
                    }), (0, uD.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, uD.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, uD.jsx)(SS, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: sS.c.feedTextColours[sS.c.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, uD.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (tD = LD.current.mobSettings.tameInfo.neutralFoods) || void 0 === tD ? void 0 : tD.map((DD => (0, uD.jsx)(yS, {
                          food: DD
                        }, DD)))
                      })]
                    }), (0, uD.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, uD.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, uD.jsx)(SS, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: sS.c.feedTextColours[sS.c.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, uD.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (KD = LD.current.mobSettings.tameInfo.dislikedFoods) || void 0 === KD ? void 0 : KD.map((DD => (0, uD.jsx)(yS, {
                          food: DD
                        }, DD)))
                      })]
                    })]
                  }), LD.current.mobSettings.tameInfo.levelUpBonuses && (0, uD.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: sS.c.MAX_LEVEL + 1
                    }).map(((DD, ED) => {
                      const aD = ED;
                      if (0 === aD) return null;
                      const cD = LD.current.mobSettings.tameInfo.levelUpBonuses[aD],
                        mD = sS.c.getBonusDisplayInfo(XD, LD.current.mobSettings, LD.current.mobType, cD);
                      return (0, uD.jsxs)("div", {
                        className: vD()("PetUIFeedDropContainer", {
                          Selected: aD === sS.c.getFriendshipLevelInfo(LD.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, uD.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: aD
                          }).map(((DD, ED) => (0, uD.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, uD.jsx)(qD.e, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${aD}-${ED}`)))
                        }), (0, uD.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: mD && (0, uD.jsx)(SS, {
                            icon: mD.icon,
                            displayName: mD.displayName,
                            description: mD.description
                          })
                        })]
                      }, aD)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      yS = (0, kD.memo)((function(DD) {
        let {
          food: ED,
          includeDescription: aD = !1
        } = DD;
        const cD = IS(),
          mD = cD.getDefaultItemStat(ED, "displayName"),
          kD = cD.getDefaultItemStat(ED, "description");
        return (0, uD.jsx)(SS, {
          icon: ED,
          displayName: mD,
          description: aD ? kD : null
        })
      })),
      SS = (0, kD.memo)((function(DD) {
        let {
          icon: ED,
          displayName: aD,
          description: cD,
          tintColor: mD,
          className: kD = "PetUIFoodItem"
        } = DD;
        return (0, uD.jsx)(Un.d, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, uD.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, uD.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, uD.jsx)(ID.c, {
                text: aD
              })
            }), cD && (0, uD.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, uD.jsx)(ID.c, {
                text: cD
              })
            })]
          }),
          children: (0, uD.jsx)("div", {
            className: kD,
            children: (0, uD.jsx)(qD.e, {
              itemName: ED,
              amount: 1,
              tintColor: mD
            })
          })
        })
      }));
    var CS = aD(43242);

    function FS(DD) {
      return "inventory" === DD
    }

    function jS(DD) {
      return () => {
        sE.f.toggleDialog(DD)
      }
    }

    function VS() {
      sE.f.closeDialog()
    }
    const eS = {
        cantCrouchIfNotFullscreen: jS("cantCrouchIfNotFullscreen"),
        makeReport: jS("makeReport"),
        makeDiscordReport: jS("makeDiscordReport"),
        editBook: jS("editBook"),
        editNameTag: jS("editNameTag"),
        inventory: () => {
          if (!CD.gameBridge.latest("localPlayerAlive")) return void CD.gameBridge.send("closeChest", null);
          const DD = sE.f.topDialog();
          "inventory" === (null === DD || void 0 === DD ? void 0 : DD.menu) && null === DD.opt || sE.f.toggleDialog("inventory")
        },
        writeOnBoard: jS("writeOnBoard"),
        codeEditor: jS("codeEditor"),
        customLobbyBlockEditor: jS("customLobbyBlockEditor"),
        ironChestPasskeyInput: jS("ironChestPasskeyInput"),
        petUi: jS("petUi")
      },
      bS = (0, kD.memo)((function() {
        var DD, ED;
        const aD = (0, sE.w)(),
          cD = null !== (DD = null === aD || void 0 === aD ? void 0 : aD.menu) && void 0 !== DD ? DD : null,
          mD = null !== (ED = null === aD || void 0 === aD ? void 0 : aD.opt) && void 0 !== ED ? ED : null,
          TD = (0, YD.j)("fullInventory"),
          vD = (0, jD.l)();
        return (0, kD.useEffect)((() => vD.whenShown((() => sE.f.registerDialogGate((DD => ! function(DD, ED) {
          return DD && "ironChestPasskeyInput" === ED
        }(!CD.gameBridge.latest("localPlayerAlive"), DD)))))), [vD]), (0, sD.e)("appManagerUpdated|menuStack", (DD => {
          const ED = (0, IE.K)(DD);
          null !== ED && (0, kc.v)(kc.d, {
            keepsMovement: FS(ED.menu)
          })
        })), (0, kD.useEffect)((() => {
          null === cD && (0, kc.s)(kc.d)
        }), [cD]), (0, YD.e)("localPlayerAliveSet", (DD => {
          DD || function() {
            (0, tE.m)();
            const DD = sE.f.topDialog();
            null !== DD && KE.has(DD.menu) && sE.f.closeDialog()
          }()
        })), (0, uD.jsxs)(uD.Fragment, {
          children: [(0, uD.jsx)(Wm.f, {
            show: "clientGame" === cD
          }), (0, uD.jsx)(ly, {
            show: "cantCrouchIfNotFullscreen" === cD,
            onOpen: eS.cantCrouchIfNotFullscreen,
            onClose: VS
          }), (0, uD.jsx)(dy, {
            show: "makeReport" === cD,
            onOpen: eS.makeReport,
            onClose: VS
          }), (0, uD.jsx)(kS, {
            show: "makeDiscordReport" === cD,
            onOpen: eS.makeDiscordReport,
            onClose: VS
          }), (0, uD.jsx)(cI, {
            show: "editBook" === cD,
            onOpen: eS.editBook,
            onClose: VS
          }), (0, uD.jsx)(Os, {
            show: "editNameTag" === cD,
            onOpen: eS.editNameTag,
            onClose: VS
          }), TD && (0, uD.jsx)(zy, {
            show: "inventory" === cD,
            onOpen: eS.inventory,
            onClose: VS,
            variation: "inventory" === cD ? mD : null
          }), (0, uD.jsx)(Ns, {
            show: "inviteLink" === cD,
            onClose: VS,
            option: "inviteLink" === cD ? mD : null
          }), (0, uD.jsx)(Rn, {
            show: "retentionFeatures" === cD,
            onClose: VS
          }), (0, uD.jsx)(Zs, {
            show: "writeOnBoard" === cD,
            onOpen: eS.writeOnBoard,
            onClose: VS
          }), (0, uD.jsx)(CS.CodeEditor, {
            show: "codeEditor" === cD,
            onOpen: eS.codeEditor,
            onClose: VS,
            isLobbyCode: !1
          }), (0, uD.jsx)(vS, {
            show: "customLobbyBlockEditor" === cD,
            onOpen: eS.customLobbyBlockEditor,
            onClose: VS
          }), (0, uD.jsx)(wI, {
            show: "ironChestPasskeyInput" === cD,
            onOpen: eS.ironChestPasskeyInput,
            onClose: VS
          }), (0, uD.jsx)(uS, {
            togglePointerLock: !0,
            show: "petUi" === cD,
            onOpen: eS.petUi,
            onClose: VS
          })]
        })
      }));
    var WS = aD(7280),
      wS = aD(6418);
    var MS = aD(6455);

    function AS(DD, ED) {
      (0, kD.useLayoutEffect)((() => {
        let ED, aD;
        const cD = requestAnimationFrame((() => {
          aD = setTimeout((() => {
            aD = void 0;
            const cD = DD();
            ED = "function" === typeof cD ? cD : void 0
          }), 0)
        }));
        return () => {
          var DD;
          cancelAnimationFrame(cD), clearTimeout(aD), null === (DD = ED) || void 0 === DD || DD()
        }
      }), ED)
    }

    function PS(DD, ED) {
      const aD = Math.max(1, Math.round(DD));
      return {
        width: Math.max(1, Math.round(aD * ED)),
        height: aD,
        fontSizePx: aD
      }
    }
    const NS = [5, 5, 5],
      GS = [5, 4, 5],
      tS = [7, 4, 4, 4],
      KS = [6, 3.5, 3.5, 3.5];

    function HS(DD) {
      return DD.reduce(((DD, ED) => DD + ED), 0)
    }

    function QS(DD, ED, aD, cD, mD) {
      const kD = DD.getContext("2d");
      if (!kD) return null;
      const TD = ED.color,
        vD = ED.fontWeight,
        nD = ED.fontFamily;
      let sD = PS(parseFloat(ED.fontSize) * (window.devicePixelRatio || 1), aD);
      const ID = () => {
        DD.width = sD.width, DD.height = sD.height, kD.fillStyle = TD, kD.textAlign = "center", kD.textBaseline = "middle", kD.font = `${vD} ${sD.fontSizePx}px ${nD}`, cD && (kD.strokeStyle = "black", kD.lineWidth = sD.fontSizePx / 6, kD.lineJoin = "round")
      };
      ID();
      const uD = function(DD, ED) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const aD = new ResizeObserver((DD => {
            var aD, cD;
            const mD = DD[DD.length - 1],
              kD = null === (aD = mD.devicePixelContentBoxSize) || void 0 === aD || null === (cD = aD[0]) || void 0 === cD ? void 0 : cD.blockSize,
              TD = null !== kD && void 0 !== kD ? kD : mD.contentRect.height * (window.devicePixelRatio || 1);
            TD > 0 && ED(TD)
          })),
          cD = () => {
            try {
              aD.observe(DD, {
                box: "device-pixel-content-box"
              })
            } catch {
              aD.observe(DD)
            }
          };
        cD();
        let mD = null;
        const kD = () => {
            TD(), aD.unobserve(DD), cD()
          },
          TD = () => {
            var DD, ED;
            null === (DD = mD) || void 0 === DD || DD.removeEventListener("change", kD), mD = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (ED = mD) || void 0 === ED || ED.addEventListener("change", kD)
          };
        return TD(), () => {
          var DD;
          aD.disconnect(), null === (DD = mD) || void 0 === DD || DD.removeEventListener("change", kD)
        }
      }(DD, (DD => {
        const ED = PS(DD, aD);
        ED.width === sD.width && ED.height === sD.height && ED.fontSizePx === sD.fontSizePx || (sD = ED, ID(), mD())
      }));
      return {
        ctx: kD,
        reset: ID,
        fontSizePx: () => sD.fontSizePx,
        stop: uD
      }
    }

    function rS(DD) {
      var ED;
      null === (ED = DD.current) || void 0 === ED || ED.call(DD), DD.current = null
    }
    const qS = (0, kD.memo)((function(DD) {
      let {
        show: ED,
        asText: aD,
        outlined: cD = !1
      } = DD;
      const mD = (0, kD.useRef)(null),
        TD = (0, kD.useRef)(null),
        vD = (0, kD.useRef)(null),
        nD = (0, kD.useRef)(null),
        sD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => () => {
        rS(sD)
      }), []);
      const ID = (0, jD.l)();
      return (0, kD.useEffect)((() => ID.whenShown((() => {
        let DD = 0,
          ED = 0,
          aD = performance.now(),
          cD = 0;
        const mD = (0, Iv.pb)((() => {
          var mD, kD, TD;
          DD++, ED++;
          const sD = performance.now();
          if (sD - aD < 1e3) return;
          const ID = Math.round(DD / (sD - aD) * 1e3);
          if (vD.current = ID, null === (mD = nD.current) || void 0 === mD || mD.call(nD, ID), DD = 0, aD = sD, ID >= 55) return void(cD = 0);
          if (cD += 1, cD < 15) return;
          const uD = null !== (kD = wD.h.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== kD ? kD : 0,
            [yD, FD] = Bm.e.get("minChunkAddDist");
          if (function(DD, ED) {
              const aD = CD.gameBridge.lookup("dW", null);
              return null !== aD && (aD.horizontal > DD || aD.vertical > ED)
            }(yD, FD) && (null !== (TD = wD.h.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== TD ? TD : 0) + 432e5 < Date.now() && uD < 3) {
            wD.h.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            Rc.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((DD => {
              "notificationTornDown" !== DD && (DD ? (CD.gameBridge.send("setChunkAddDistance", {
                horizontal: yD,
                vertical: FD
              }), wD.h.setItem("chunkHorizAddDist", yD), wD.h.setItem("chunkVertAddDist", FD), SD.l.Ou("updatedChunkLoadDist"), wD.h.setItem("decreaseLoadDistPromptDeniedCount", 0)) : wD.h.setItem("decreaseLoadDistPromptDeniedCount", uD + 1))
            }))
          }
        }));
        let kD = performance.now();
        ED = 0;
        let TD = !document.hidden,
          sD = !1;

        function ID() {
          const DD = performance.now() - kD,
            aD = 1e3 * ED / DD;
          TD && !sD && wS.e.setFps(aD, kD), ED = 0, kD = performance.now()
        }
        let uD = setInterval(ID, MS.c);

        function yD() {
          ED = 0, kD = performance.now(), clearInterval(uD), uD = setInterval(ID, MS.c)
        }

        function FD() {
          const DD = TD;
          TD = !document.hidden, !DD && TD && yD()
        }
        document.addEventListener("visibilitychange", FD);
        const jD = (0, SD.m)(qm.D, (DD => {
          const ED = sD;
          sD = (0, qm.L)(DD), ED && !sD && yD()
        }));
        return () => {
          mD(), document.removeEventListener("visibilitychange", FD), jD(), clearInterval(uD)
        }
      }))), [ID]), AS((() => {
        if (aD) {
          rS(sD);
          const DD = document.createTextNode("");
          TD.current.appendChild(DD);
          const ED = function(DD) {
            return ED => {
              const aD = ED.toString();
              DD.data !== aD && (DD.data = aD)
            }
          }(DD);
          return nD.current = ED, null !== vD.current && ED(vD.current), () => {
            DD.remove(), nD.current = null
          }
        }
        if (!ED || nD.current) return;
        const DD = mD.current,
          kD = window.getComputedStyle(DD.parentElement),
          ID = QS(DD, kD, 3, cD, (() => {
            var DD;
            null !== vD.current && (null === (DD = nD.current) || void 0 === DD || DD.call(nD, vD.current))
          }));
        if (!ID) return;
        rS(sD), sD.current = ID.stop;
        const {
          ctx: uD,
          reset: yD
        } = ID, SD = (0, ka.isWebKit)(), CD = ED => {
          SD ? yD() : uD.clearRect(0, 0, DD.width, DD.height), cD && uD.strokeText(ED.toString(), DD.width / 2, DD.height / 2), uD.fillText(ED.toString(), DD.width / 2, DD.height / 2)
        };
        SD || DD.addEventListener("contextrestored", (() => {
          yD(), null !== vD.current && CD(vD.current)
        })), nD.current = CD, null !== vD.current && CD(vD.current)
      }), [ED, aD, cD]), (0, uD.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: ED ? "flex" : "none"
        },
        children: [(0, uD.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), aD && (0, uD.jsx)("span", {
          className: "FpsText",
          ref: TD
        }), !aD && (0, uD.jsx)("canvas", {
          className: "FpsCanvas",
          ref: mD,
          width: 48,
          height: 16
        })]
      })
    }));

    function BS(DD) {
      return Math.sign(DD) * Math.round(100 * Math.abs(DD))
    }

    function JS(DD) {
      let {
        getCoordinates: ED,
        showChunkCoords: aD,
        columns: cD,
        outlined: mD
      } = DD;
      const TD = (0, kD.useRef)(null);
      return AS((() => {
        const DD = TD.current,
          kD = window.getComputedStyle(DD.parentElement);
        let vD = !0,
          nD = null;
        const sD = QS(DD, kD, HS(cD), mD, (() => {
          var DD;
          vD = !0, null === (DD = nD) || void 0 === DD || DD()
        }));
        if (!sD) return;
        const {
          ctx: ID,
          reset: uD
        } = sD;
        let yD = 0,
          SD = 0,
          FD = 0,
          jD = 0,
          VD = 0,
          eD = 0;
        const bD = () => {
          vD = !0
        };
        document.fonts.load(ID.font).then(bD, bD);
        const WD = () => {
          uD(), bD()
        };
        DD.addEventListener("contextrestored", WD);
        const wD = (0, ka.isWebKit)();
        let MD = performance.now();
        const AD = () => {
          var kD, TD, nD, WD, AD, PD;
          const ND = performance.now();
          wD && ND - MD >= 1e3 && (MD = ND, uD(), bD());
          const [GD, tD, KD] = ED(), HD = BS(GD), QD = BS(tD), rD = BS(KD);
          let qD = null;
          if (aD) {
            const DD = CD.gameBridge.lookup("localPos", null);
            qD = (0, uE.V)(DD[0], DD[1], DD[2])
          }
          const BD = null !== (kD = null === (TD = qD) || void 0 === TD ? void 0 : TD[0]) && void 0 !== kD ? kD : 0,
            JD = null !== (nD = null === (WD = qD) || void 0 === WD ? void 0 : WD[1]) && void 0 !== nD ? nD : 0,
            RD = null !== (AD = null === (PD = qD) || void 0 === PD ? void 0 : PD[2]) && void 0 !== AD ? AD : 0;
          if (!vD && HD === yD && QD === SD && rD === FD && BD === jD && JD === VD && RD === eD) return;
          vD = !1, yD = HD, SD = QD, FD = rD, jD = BD, VD = JD, eD = RD;
          const XD = [(HD / 100).toFixed(2), (QD / 100).toFixed(2), (rD / 100).toFixed(2)];
          qD && XD.unshift(`${BD} ${JD} ${RD}`), ID.clearRect(0, 0, DD.width, DD.height);
          const oD = DD.height / 2;
          let LD = 0;
          const xD = sD.fontSizePx();
          for (let DD = 0; DD < XD.length; DD++) {
            const ED = xD * cD[DD];
            mD && ID.strokeText(XD[DD], LD + ED / 2, oD, ED), ID.fillText(XD[DD], LD + ED / 2, oD, ED), LD += ED
          }
        };
        nD = AD;
        const PD = (0, Iv.ub)(AD);
        return () => {
          PD(), sD.stop(), DD.removeEventListener("contextrestored", WD)
        }
      }), [ED, aD, cD, mD]), (0, uD.jsx)("div", {
        className: "CoordinateUI",
        children: (0, uD.jsx)("canvas", {
          ref: TD,
          className: "CoordinateCanvas",
          width: 16 * HS(cD),
          height: 16
        })
      })
    }
    const RS = (0, kD.memo)((function(DD) {
        let {
          outlined: ED = !1
        } = DD;
        const aD = (0, kD.useCallback)((() => {
          const DD = CD.gameBridge.lookup("localPos", null);
          return [DD[0], DD[1], DD[2]]
        }), []);
        return (0, uD.jsx)(JS, {
          getCoordinates: aD,
          showChunkCoords: !1,
          columns: ED ? GS : NS,
          outlined: ED
        })
      })),
      XS = (0, kD.memo)((function(DD) {
        let {
          outlined: ED = !1
        } = DD;
        const aD = (0, kD.useCallback)((() => {
          const DD = CD.gameBridge.lookup("localPos", null),
            ED = WI.f.Sy;
          let aD = DD[0] % ED,
            cD = DD[1] % ED,
            mD = DD[2] % ED;
          return aD < 0 && (aD += ED), cD < 0 && (cD += ED), mD < 0 && (mD += ED), [aD, cD, mD]
        }), []);
        return (0, uD.jsx)(JS, {
          getCoordinates: aD,
          showChunkCoords: !0,
          columns: ED ? KS : tS,
          outlined: ED
        })
      }));
    var oS = aD(3004),
      LS = aD(2017);
    const xS = (0, kD.memo)((function() {
      const DD = (0, WD.h)("maxAuraLevel");
      return 0 === DD ? null : (0, uD.jsx)(iS, {
        maxLevel: DD
      })
    }));

    function iS(DD) {
      let {
        maxLevel: ED
      } = DD;
      const aD = (0, WD.h)("auraPerLevel"),
        cD = (0, kD.useRef)(aD);
      cD.current = aD;
      const [mD, TD] = (0, kD.useState)((() => {
        var DD;
        return null !== (DD = CD.gameBridge.latest("aura")) && void 0 !== DD ? DD : void 0
      })), [vD, nD] = (0, kD.useState)((() => NI(mD, aD, ED))), [sD, ID] = (0, kD.useReducer)((DD => DD + 1), 0), yD = (0, kD.useRef)(null), SD = (0, kD.useRef)([]), FD = (0, kD.useRef)({
        width: 0,
        level: 0
      }), jD = (0, kD.useRef)(null), VD = (0, kD.useRef)(null), eD = (0, kD.useRef)(!1);

      function bD() {
        clearTimeout(VD.current), clearTimeout(jD.current), VD.current = null, jD.current = null, SD.current = [], FD.current = {
          width: 0,
          level: 0
        }, eD.current = !0, TD(void 0), nD(0)
      }

      function wD(DD) {
        VD.current && clearTimeout(VD.current), VD.current = setTimeout((() => {
          const aD = eD.current ? void 0 : mD;
          eD.current = !1;
          const kD = cD.current,
            vD = PI(DD, kD);
          if (null === vD) return VD.current = null, void TD(DD);
          const nD = Math.floor(aD / kD),
            sD = NI(DD, kD, ED);
          DD > aD && nI.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), vD > nD ? (vD % 5 === 0 && nI.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), ID(), SD.current.push({
            width: 100,
            level: nD
          })) : vD < nD && SD.current.push({
            width: 0,
            level: nD
          }), DD === aD && vD === nD || SD.current.push({
            width: sD,
            level: vD
          }), TD(DD), AD()
        }), 50)
      }(0, kD.useEffect)((() => () => {
        PD(), clearTimeout(VD.current), VD.current = null
      }), []), (0, YD.e)("aura", (DD => {
        null !== DD ? wD(DD) : bD()
      }));
      const MD = (0, kD.useRef)(wD);

      function AD() {
        if (null !== jD.current) return;
        if (0 === SD.current.length) return;
        const {
          width: DD,
          level: ED
        } = SD.current.shift();
        let aD;
        if (ED !== FD.current.level && ED > FD.current.level !== DD > FD.current.width) {
          const cD = ED > FD.current.level;
          aD = cD ? DD : 100 - DD, yD.current.style.transition = "none", yD.current.style.width = cD ? "0%" : "100%", yD.current.offsetWidth
        } else aD = Math.abs(DD - FD.current.width);
        const cD = 100 * aD / 20;
        yD.current.style.transition = `width ${cD}ms linear`, nD(DD), FD.current = {
          width: DD,
          level: ED
        }, SD.current.length > 0 && (jD.current = setTimeout((() => {
          jD.current = null, AD()
        }), cD))
      }

      function PD() {
        clearTimeout(jD.current), jD.current = null, SD.current = []
      }
      MD.current = wD, (0, kD.useEffect)((() => (0, IT.m)((() => {
        bD();
        const DD = CD.gameBridge.latest("aura");
        null !== DD && MD.current(DD)
      }))), []);
      const ND = PI(mD, aD),
        tD = null !== ND;
      return (0, kD.useLayoutEffect)((() => {
        if (PD(), !tD) return;
        const DD = NI(mD, aD, ED);
        FD.current = {
          width: DD,
          level: ND
        }, nD(DD)
      }), [tD]), (0, GD.h)(), tD ? (0, uD.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, uD.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, uD.jsx)(LS.c, {
            showSignal: sD,
            particleElement: (0, uD.jsx)("img", {
              src: (0, zs.d)("glint"),
              alt: ""
            })
          }), (0, uD.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, zs.d)("glint"),
            alt: "aura"
          }), (0, uD.jsx)("div", {
            className: "AuraBarLabelText",
            children: ND
          })]
        }), (0, uD.jsx)(tm.c, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, uD.jsx)("div", {
            ref: yD,
            className: "AuraBarBackground",
            style: {
              width: `${vD}%`
            }
          })
        })]
      }) : null
    }
    var zS = aD(6170);

    function fS(DD) {
      DD.timed && (DD.endedAnimation = DD.timed.animation, DD.timed = null)
    }
    const lS = (0, kD.memo)((function() {
      const DD = (0, kD.useRef)(null),
        ED = (0, kD.useRef)(null),
        aD = (0, kD.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, sD.e)("middleScreenBarInitiate", (DD => {
        var cD;
        let {
          duration: mD,
          mD: kD,
          horizBarRemOffset: TD
        } = DD;
        const vD = aD.current;
        fS(vD);
        const nD = ED.current;
        if (!(mD >= 0) || !nD) return;
        null === (cD = vD.endedAnimation) || void 0 === cD || cD.cancel(), vD.endedAnimation = null;
        const sD = nD.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: mD,
          fill: "forwards"
        });
        vD.timed = {
          mD: kD,
          horizBarRemOffset: TD,
          animation: sD
        }
      })), (0, sD.e)("middleScreenBarRemove", (() => {
        fS(aD.current)
      })), (0, kD.useEffect)((() => {
        const cD = aD.current;
        let mD = Number.NaN,
          kD = Number.NaN,
          TD = Number.NaN;
        return (0, Iv.ob)((() => {
          var aD, vD, nD, sD;
          const ID = DD.current,
            uD = ED.current;
          if (!ID || !uD) return;
          null !== (aD = cD.timed) && void 0 !== aD && aD.mD && "finished" === cD.timed.animation.playState && fS(cD), null === (vD = cD.endedAnimation) || void 0 === vD || vD.cancel(), cD.endedAnimation = null;
          let yD = cD.timed ? 1 : 0;
          if (!cD.timed) {
            const DD = CD.gameBridge.lookup("momentumFrac", null);
            yD = DD > 0 ? 1 : 0, DD !== TD && (TD = DD, uD.style.transform = `scaleX(${DD})`)
          }
          const SD = null !== (nD = null === (sD = cD.timed) || void 0 === sD ? void 0 : sD.horizBarRemOffset) && void 0 !== nD ? nD : 0;
          SD === mD && yD === kD || (mD = SD, kD = yD, ID.style.transform = `translateX(calc(-50% + ${SD}rem)) scaleX(${yD})`)
        }))
      }), []), (0, uD.jsx)("div", {
        className: "MiddleScreenBar",
        ref: DD,
        children: (0, uD.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: ED
        })
      })
    }));
    var hS = aD(8002),
      YS = aD(6377);

    function US() {
      const {
        t: DD
      } = (0, MD.H)(), ED = (0, sD.i)("serverUpdating", null), aD = (0, YS.b)(250, null !== ED);
      return null === ED || aD - ED > 3e4 ? null : (0, uD.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, uD.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: DD("updateWaiting:updatingIn", {
            countdown: (0, hS.q)(ED - aD)
          })
        }), (0, uD.jsx)("div", {
          children: DD("updateWaiting:bringYouBack")
        })]
      })
    }
    var pS = aD(43398),
      gS = aD(2759),
      ZS = aD(2734);
    const OS = [{
        translationKey: "general:interact"
      }],
      dS = (0, kD.memo)((function() {
        var DD;
        const ED = (0, WD.h)("crosshairText"),
          {
            interactPrompt: aD,
            blockText: cD,
            neededTool: mD
          } = (0, YD.j)("crosshairTarget"),
          {
            isTouchScreen: TD
          } = (0, bD.n)(["isTouchScreen"]),
          vD = (0, gD.v)(),
          nD = (0, gS.c)("alt-fire");
        (0, kD.useEffect)((() => {
          CD.gameBridge.send("setCrosshairInteractPrompt", !TD || vD ? "key" : "touch")
        }), [TD, vD]);
        const [yD, SD] = (0, kD.useReducer)((DD => DD + 1), 0);
        (0, sD.e)("customBindingsChanged", SD);
        const FD = null !== aD && (vD && null !== nD || !TD && null !== (0, Ls.s)("alt-fire"));
        let jD = null;
        null !== cD ? jD = cD : null !== ED && "" !== ED ? jD = ED : null !== mD && (jD = [{
          icon: mD,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const VD = (0, kD.useRef)(null),
          eD = JSON.stringify(FD ? null !== (DD = aD.label) && void 0 !== DD ? DD : OS : jD);
        var wD;
        return (0, Im.h)(FD || !!jD, VD, eD), FD ? (0, uD.jsxs)("div", {
          ref: VD,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, uD.jsx)(ZS.e, {
            noaAction: "alt-fire"
          }), (0, uD.jsx)(ID.c, {
            text: null !== (wD = aD.label) && void 0 !== wD ? wD : OS
          })]
        }) : jD ? (0, uD.jsx)("div", {
          ref: VD,
          className: "CrosshairText SmallTextBold",
          children: (0, uD.jsx)(ID.c, {
            text: jD
          })
        }) : null
      }));
    var DC = aD(6175);
    const EC = (0, kD.memo)((function() {
      var DD;
      const {
        interactPrompt: ED
      } = (0, YD.j)("crosshairTarget"), {
        menuStack: aD
      } = (0, bD.n)(["menuStack"]), cD = (0, sD.i)("aimingOverlay", "none"), mD = (0, HE.q)(), kD = (0, DC.b)();
      return null === ED || aD.length > 0 || "sniper" === cD || mD || kD ? null : (0, uD.jsx)(aC, {
        label: null !== (DD = ED.label) && void 0 !== DD ? DD : OS
      })
    }));

    function aC(DD) {
      let {
        label: ED
      } = DD;
      const aD = (0, Ac.o)(za.b.Interact, !1);
      return (0, kD.useEffect)((() => (SD.l.Ou(CE.s), () => {
        SD.l.Ou(CE.s)
      })), []), (0, uD.jsx)("div", {
        ref: aD,
        className: "TouchInteractHit",
        children: (0, uD.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, uD.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, uD.jsx)(JD.e, {
              name: "hand-back-point-up"
            })
          }), (0, uD.jsx)(ID.c, {
            text: ED
          })]
        })
      })
    }
    var cC = aD(39934),
      mC = aD(2487),
      kC = aD(39943),
      TC = aD(2007);
    const vC = "ScreenshotMode";
    let nC = [];
    const sC = new Set;

    function IC(DD) {
      nC = DD;
      for (const ED of sC) ED(DD)
    }
    const uC = (0, kD.memo)((function() {
      const {
        screenshotMode: DD,
        isTouchScreen: ED,
        menuStack: aD
      } = (0, bD.n)(["screenshotMode", "isTouchScreen", "menuStack"]), cD = aD.length > 0, mD = (0, YD.j)("localPlayerAlive");
      return (0, kD.useEffect)((() => {
        !DD || !cD && ED && mD || (0, cC.i)()
      }), [DD, cD, ED, mD]), (0, kD.useEffect)((() => cC.i), []), (0, kD.useEffect)((() => {
        if (DD) return document.documentElement.classList.add(vC), (0, fa.l)(xa.x.ScreenshotMode, xa.x.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(vC), (0, fa.l)(xa.x.ScreenshotMode, 0, "screenshotMode")
        }
      }), [DD]), DD ? (0, Wy.createPortal)((0, uD.jsx)(yC, {}), (0, TC.d)()) : null
    }));

    function yC() {
      const {
        t: DD
      } = (0, MD.H)(), [ED, aD] = (0, kD.useState)(!1), [cD, mD] = (0, kD.useState)(0), [TD, vD] = (0, kD.useState)(null), nD = function() {
        const [DD, ED] = (0, kD.useState)(nC);
        return (0, kD.useEffect)((() => (sC.add(ED), ED(nC), () => {
          sC.delete(ED)
        })), []), DD
      }(), sD = (0, kD.useRef)(), ID = (0, kD.useRef)(!1);
      (0, kD.useEffect)((() => () => {
        clearTimeout(sD.current)
      }), []);
      const yD = DD => {
          clearTimeout(sD.current), vD(DD), DD && (sD.current = setTimeout((() => {
            vD(null)
          }), 2e3))
        },
        SD = (ED, aD) => {
          switch (ED) {
            case "saved":
              yD(DD("screenshotMode:saved"));
              break;
            case "denied":
              yD(DD("screenshotMode:denied"));
              break;
            case "needsTap":
              nC.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), yD(DD("screenshotMode:saveWaitingFirst"))) : IC([...nC, aD])
          }
        },
        CD = ED => {
          console.error("Screenshot mode: the photo wasn't saved", ED), yD(DD(ED instanceof cC.b ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, uD.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, uD.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, uD.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), cD > 0 && (0, uD.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, cD), (0, uD.jsx)(tm.c, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": DD("screenshotMode:back"),
          onClick: cC.i,
          children: (0, uD.jsx)(JD.e, {
            name: "arrow-left"
          })
        }), (0, uD.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": DD("screenshotMode:takePhoto"),
          "aria-busy": ED,
          onClick: () => {
            (async () => {
              if (!ED) {
                aD(!0), yD(null);
                try {
                  const DD = await (0, cC.l)();
                  mD((DD => DD + 1)), SD(await (0, kC.f)(DD), DD)
                } catch (DD) {
                  CD(DD)
                } finally {
                  aD(!1)
                }
              }
            })()
          },
          children: (0, uD.jsx)(JD.e, {
            name: "camera-alt"
          })
        }), null !== TD ? (0, uD.jsx)(tm.c, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: TD
        }) : nD.length > 0 && (0, uD.jsxs)(tm.c, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (ID.current) return;
            ID.current = !0;
            const [DD] = nC;
            IC(nC.slice(1));
            const ED = ED => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", ED), (0, mC.d)(DD, DD.name), SD("saved", DD)
            };
            (0, kC.g)(DD).then((aD => {
              "needsTap" === aD ? ED(aD) : SD(aD, DD)
            }), ED).catch(CD).finally((() => {
              ID.current = !1
            }))
          },
          children: [(0, uD.jsx)(JD.e, {
            name: "image"
          }), DD("screenshotMode:savePhoto"), nD.length > 1 && ` (${nD.length})`]
        })]
      })
    }
    var SC = aD(8541),
      CC = aD(8624);
    const FC = (0, kD.forwardRef)((function(DD, ED) {
        let {
          text: aD,
          className: cD,
          children: mD
        } = DD;
        return aD.hasText ? (0, uD.jsx)("div", {
          ref: ED,
          className: vD()("HudTextPanel", cD, {
            NoBackground: !aD.showBackground
          }),
          children: null !== mD && void 0 !== mD ? mD : (0, uD.jsx)(ID.c, {
            text: aD.content
          })
        }) : null
      })),
      jC = (0, kD.memo)((function() {
        const DD = (0, WD.m)("middleTextTop"),
          [ED, aD] = (0, kD.useState)(null),
          cD = (0, sk.P)(ED);
        return DD.hasText ? (0, uD.jsx)("div", {
          className: vD()("MiddleTextTopContainer", {
            MiddleTextTopBelow: cD
          }),
          children: (0, uD.jsx)(FC, {
            ref: aD,
            className: "MiddleTextTop",
            text: DD
          })
        }) : null
      }));
    var VC = aD(144),
      eC = aD(7782);
    const bC = (0, kD.memo)((function() {
      const {
        t: DD
      } = (0, MD.H)(), [ED, aD] = (0, kD.useState)(!1), cD = (0, kD.useRef)(!1), mD = function(DD) {
        let {
          gameNameWithVariation: ED,
          lobbyName: aD
        } = DD;
        if ((0, VC.k)(ED)) return "customGame";
        if ((0, Is.u)(aD)) return "lobby";
        return null
      }((0, YD.j)("connectedGame"));
      if (!mD || ED) return null;
      const TD = eC.c[mD];
      return (0, uD.jsx)(Un.d, {
        tooltipInner: (0, uD.jsx)("div", {
          children: DD(TD.reportButtonTooltip)
        }),
        children: (0, uD.jsx)("div", {
          children: (0, uD.jsx)(Hm.W, {
            onClick: () => {
              cD.current || (cD.current = !0, (0, eC.f)(TD).then((DD => {
                null !== DD && void 0 !== DD && DD.selectedPolicyId && (CD.gameBridge.send("reportLobbyOrGame", {
                  target: mD,
                  policy: DD.selectedPolicyId,
                  details: DD.Vv
                }), aD(!0))
              })).finally((() => {
                cD.current = !1
              })))
            }
          })
        })
      })
    }));
    var WC = aD(40144);
    const wC = (0, kD.memo)((function(DD) {
      let {
        logoFace: ED
      } = DD;
      const {
        t: aD
      } = (0, MD.H)(), {
        userContext: cD,
        isUserContextUpdating: mD
      } = (0, Ym.d)(), {
        lobbyName: TD,
        shownLobbyName: vD
      } = (0, YD.j)("connectedGame"), nD = (0, WC.c)(), [sD, ID] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        mD || gv.b.getFavouriteLobbies(cD).then((DD => {
          console.log("Got favourite lobbies", DD), ID(DD)
        }))
      }), [mD, cD]), (0, uD.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, uD.jsxs)("div", {
          className: "InGameHeaderLogo",
          "data-click-sound": "on",
          onMouseDown: DD => {
            DD.stopPropagation(), DD.preventDefault()
          },
          onClick: () => {
            sE.f.toggleFromKey(IE.H)
          },
          children: [ED && (0, uD.jsx)(rn.c, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, uD.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, uD.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === nD && (0, uD.jsx)(rn.c, {}), nD]
        }), (0, uD.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, uD.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: vD
        }), (0, Is.u)(TD) && (0, uD.jsx)(Un.d, {
          tooltipInner: (0, uD.jsx)("div", {
            children: aD(null !== sD && sD.includes(TD) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, uD.jsx)("div", {
            children: (0, uD.jsx)(Hm.A, {
              isLiked: null !== sD && sD.includes(TD),
              onClick: () => {
                try {
                  if (!sD) return;
                  sD.includes(TD) ? (gv.b.unfavouriteLobby(cD, TD).catch((DD => {
                    console.error("Failed to favourite lobby", DD)
                  })), ID(sD.filter((DD => DD !== TD)))) : (gv.b.favouriteLobby(cD, TD).catch((DD => {
                    console.error("Failed to favourite lobby", DD)
                  })), ID([...sD, TD]))
                } catch (DD) {
                  console.error("Failed to like lobby", DD)
                }
              },
              isLoading: null === sD
            })
          })
        }), (0, uD.jsx)(bC, {})]
      })
    }));
    var MC = aD(5254),
      AC = aD(4952);

    function PC(DD) {
      let {
        hudId: ED,
        glyph: aD,
        name: cD,
        noaAction: mD,
        analyticsClick: kD,
        onClick: TD,
        touchPressOn: nD = "pointerup",
        cameraKeeper: sD = !1,
        clickSound: ID,
        children: yD
      } = DD;
      const {
        isTouchScreen: SD
      } = (0, bD.n)(["isTouchScreen"]);
      return (0, uD.jsxs)(Hm.Y, {
        className: vD()("LeftMenuButton", null !== ED && CE.q[ED]),
        title: cD,
        analyticsClick: kD,
        showPress: !0,
        touchPressOn: nD,
        cameraKeeper: sD && SD,
        clickSound: ID,
        focusOnClick: !1,
        onClick: TD,
        children: [aD, (0, uD.jsx)("span", {
          className: "VisuallyHidden",
          children: cD
        }), yD && (0, uD.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: yD
        }), null !== mD && !SD && (0, uD.jsx)(ZS.e, {
          className: "LeftMenuButtonKey",
          noaAction: mD,
          padHidesKey: !0
        })]
      })
    }
    const NC = (0, kD.memo)((function(DD) {
        let {
          showChat: ED
        } = DD;
        const {
          isTouchScreen: aD
        } = (0, bD.n)(["isTouchScreen"]), cD = (0, sE.p)(), mD = (0, QE.c)(), TD = (0, AC.s)(), {
          t: nD
        } = (0, MD.H)(), sD = (0, zv.u)((0, uc.c)().hudElements, !0).join(), ID = !aD || ((0, IE.m)(cD) || !(0, IE.d)(cD)) && !mD, yD = (0, kD.useRef)(!1);
        if ((0, kD.useLayoutEffect)((() => {
            if (aD && "" !== sD) return SD.l.Ou(CE.s), () => {
              SD.l.Ou(CE.s)
            }
          }), [aD, sD, ID, ED]), !ID) return null;
        const CD = (0, uD.jsx)(PC, {
          hudId: "settings",
          glyph: (0, uD.jsx)(rn.c, {
            showFace: !0,
            faceHat: !1,
            loading: !1
          }),
          name: nD("general:menu"),
          noaAction: "OpenSettings",
          cameraKeeper: !0,
          onClick: () => {
            sE.f.toggleFromKey(IE.H)
          }
        });
        return (0, uD.jsxs)("div", {
          className: vD()("LeftMenuButtons", {
            WithTitleBar: !aD
          }),
          "data-holds-camera-keeper": aD ? "" : void 0,
          onPointerDownCapture: () => {
            yD.current = (0, Ga.e)()
          },
          children: [aD && CD, !aD && (0, uD.jsxs)("div", {
            className: "LeftMenuTitleBar",
            children: [CD, (0, uD.jsx)(wC, {
              logoFace: !1
            })]
          }), aD && ED && (0, uD.jsx)(PC, {
            hudId: "menuChat",
            glyph: (0, uD.jsx)(JD.e, {
              name: "comment-dots"
            }),
            name: nD("general:chat"),
            noaAction: null,
            onClick: () => {
              yD.current || (0, Ga.o)()
            }
          }), aD && ka.featureFlags.useSocialFeatures && (0, uD.jsx)(PC, {
            hudId: "social",
            glyph: (0, uD.jsx)(JD.e, {
              name: "user-group"
            }),
            name: nD("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              sE.f.openPage(lD.p.SOCIAL)
            },
            children: (0, uD.jsx)(MC.d, {})
          }), (0, uD.jsx)(PC, {
            hudId: "perspective",
            glyph: (0, uD.jsx)(JD.e, {
              name: "video"
            }),
            name: nD("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            clickSound: "off",
            onClick: DD => {
              (0, ia.g)(xa.u.Pov, DD.nativeEvent)
            }
          }), (0, uD.jsx)(PC, {
            hudId: "emotes",
            glyph: (0, uD.jsx)(JD.e, {
              name: AC.k.icon
            }),
            name: nD("general:emotes"),
            noaAction: AC.k.noaAction,
            onClick: AC.k.open
          }), !aD && TD.map((DD => (0, uD.jsx)(PC, {
            hudId: null,
            glyph: (0, uD.jsx)(JD.e, {
              name: DD.icon
            }),
            name: nD("general:invite"),
            noaAction: DD.noaAction,
            onClick: DD.open
          }, DD.id)))]
        })
      })),
      GC = (0, kD.memo)((function() {
        const DD = (0, WD.d)();
        return (0, uD.jsx)(uD.Fragment, {
          children: DD.map(((DD, ED) => (0, uD.jsx)(FC, {
            className: "HeaderChip",
            text: DD
          }, ED)))
        })
      }));
    var tC = aD(39949);
    const KC = (0, kD.memo)((function(DD) {
      let {
        position: ED
      } = DD;
      return (0, Ba.c)("experimentalNewHud") ? (0, uD.jsx)(HC, {
        position: ED
      }) : null
    }));

    function HC(DD) {
      let {
        position: ED
      } = DD;
      const {
        clientEscMenuOptions: aD,
        sessionReplayRecording: cD,
        isTouchScreen: mD
      } = (0, bD.n)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), kD = (0, WD.l)("hideCoordinates"), {
        t: TD
      } = (0, MD.H)();
      return (0, tC.g)(aD, mD) !== ED ? null : (0, uD.jsxs)("div", {
        className: vD()("HudInfo", {
          TopLeft: "topLeft" === ED,
          TopRight: "topRight" === ED,
          BottomLeft: "bottomLeft" === ED,
          Hotbar: "hotbar" === ED,
          Touch: mD
        }),
        children: [(0, uD.jsx)("div", {
          className: vD()("HudInfoSegment", {
            Hidden: !aD.showFPS
          }),
          children: (0, uD.jsx)(qS, {
            show: aD.showFPS,
            asText: cD,
            outlined: !0
          })
        }), !kD && aD.showCoordinates && (0, uD.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": TD("hudInfo:worldPosition"),
          children: [(0, uD.jsx)(JD.e, {
            name: "globe"
          }), (0, uD.jsx)(RS, {
            outlined: !0
          })]
        }), !kD && aD.showChunkCoordinates && (0, uD.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": TD("hudInfo:chunk"),
          children: [(0, uD.jsx)(JD.e, {
            name: "grid-2"
          }), (0, uD.jsx)(XS, {
            outlined: !0
          })]
        }), (0, uD.jsx)("div", {
          className: "HudInfoChips",
          children: (0, uD.jsx)(GC, {})
        })]
      })
    }
    const QC = (0, kD.memo)((function(DD) {
      let {
        showChat: ED
      } = DD;
      const {
        isTouchScreen: aD
      } = (0, bD.n)(["isTouchScreen"]), cD = (0, kD.useRef)(null), mD = (0, kD.useRef)(null), TD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => {
        const DD = (0, sk.U)(cD.current, document.documentElement, sk.i),
          ED = (0, sk.U)(mD.current, TD.current, "--chat-column-height");
        return () => {
          DD(), ED()
        }
      }), []), (0, uD.jsxs)(uD.Fragment, {
        children: [(0, uD.jsxs)("div", {
          className: sk.m,
          ref: cD,
          "data-holds-camera-keeper": aD ? "" : void 0,
          children: [aD && (0, uD.jsx)(wC, {
            logoFace: !1
          }), (0, uD.jsx)(NC, {
            showChat: ED
          })]
        }), (0, uD.jsx)("div", {
          className: "TopLeftElements",
          ref: mD,
          "data-holds-camera-keeper": "",
          children: (0, uD.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: ED && (0, uD.jsx)(oa, {})
          })
        }), (0, uD.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: TD,
          children: (0, uD.jsx)(KC, {
            position: "topLeft"
          })
        })]
      })
    }));
    var rC = aD(13687),
      qC = aD(43423),
      BC = aD(10917),
      JC = aD(43428),
      RC = aD(40028),
      XC = aD(4700),
      oC = aD(4174),
      LC = aD(4208),
      xC = aD.n(LC);
    const iC = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      zC = "EV_boolean",
      fC = "EV_double",
      lC = "EV_string",
      hC = "EV_doubleArr",
      YC = "EV_armour",
      UC = "EV_other",
      pC = "EV_cosmetics",
      gC = "OEV_boolean",
      ZC = "OEV_int",
      OC = "OEV_double",
      dC = "OEV_string",
      DF = "OEV_stringArr",
      EF = "OEV_meshScaling",
      aF = "IV_int",
      cF = "IV_string",
      mF = "IV_doubleArr",
      kF = "IV_double",
      TF = "HV_int",
      vF = "HV_slots",
      nF = "EnvV_string",
      sF = "EnvV_double",
      IF = "EnvV_doubleArr",
      uF = "EnvV_boolean",
      yF = {
        type: lC,
        name: lC,
        position: hC,
        rotation: hC,
        scale: fC,
        speed: fC,
        jumping: zC,
        crouching: zC,
        cameraPitch: fC,
        armSwinging: zC,
        heldItemName: lC,
        heldItemEnchantmentTier: lC,
        pose: lC,
        followingEId: lC,
        ridingVehicleEId: lC,
        leaderboardTop: lC,
        meshKind: lC,
        meshOpts: lC,
        followingOffset: hC,
        shouldMatchFollowingEntityRotation: zC,
        meshOffset: hC,
        baseRenderHeading: fC,
        armour: YC,
        Yy: UC,
        playerCustomisations: pC,
        variation: lC,
        metaInfo: lC,
        soundName: lC,
        volume: fC,
        refDistance: fC,
        maxHearDist: fC,
        rate: fC,
        aiState: lC,
        meshAttachments: lC,
        meshParticleSystems: lC,
        breaking: lC
      },
      SF = {
        opacity: OC,
        zIndex: ZC,
        overlayColour: dC,
        canSee: gC,
        meshScaling: EF,
        nameTagInfo: dC,
        multilineTextBox: dC,
        hasPriorityNametag: gC,
        ranks: DF,
        nameColour: dC,
        _isAlive: gC,
        _invisibleEffect: gC,
        _invincible: gC,
        killfeedColour: dC,
        hideNameSeed: ZC,
        _glowingEffect: gC,
        lockHeadToBody: gC
      },
      CF = {
        itemName: cF,
        amount: aF,
        position: mF,
        size: kF,
        attributes: cF
      },
      FF = {
        skyBox: nF,
        fogColourOverride: nF,
        fogChunkDistanceOverride: sF,
        cameraTint: IF,
        fogOnSkybox: uF,
        fogBlockDistanceOverride: sF
      },
      jF = {
        type: "array",
        items: "double"
      },
      VF = {
        type: "array",
        items: "int"
      },
      eF = {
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
      bF = {
        type: "map",
        values: jF
      };

    function WF(DD, ED) {
      return {
        type: "record",
        name: DD,
        fields: [{
          name: "x",
          type: ED
        }]
      }
    }
    const wF = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", WF(gC, "boolean"), WF(ZC, "int"), WF(OC, "double"), WF(dC, "string"), WF(DF, {
              type: "array",
              items: "string"
            }), WF(EF, bF)]
          }]
        }
      },
      MF = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", WF(zC, "boolean"), WF(fC, "double"), WF(lC, "string"), WF(hC, jF), WF(YC, eF), WF(UC, wF), WF(pC, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      AF = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", WF(aF, "int"), WF(cF, "string"), WF(kF, "double"), WF(mF, jF)]
          }]
        }
      },
      PF = {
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
      NF = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", WF(TF, "int"), WF(vF, PF)]
        }]
      },
      GF = {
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
      tF = {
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
      KF = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", WF(nF, "string"), WF(sF, "double"), WF(IF, jF), WF(uF, "boolean")]
          }]
        }
      },
      HF = [{
        name: "Uy",
        type: "record",
        fields: [{
          name: "pos",
          type: VF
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
          type: VF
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
      QF = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "Yc",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "Zc",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "Oc",
              type: ["null", "string", jF],
              default: null
            }, {
              name: "dc",
              type: ["null", "double"],
              default: null
            }, {
              name: "Dm",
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
          name: "ND",
          type: "string"
        }, {
          name: "GD",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "tD",
          type: "double"
        }, {
          name: "KD",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "ra",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: jF
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "OD",
          type: "string"
        }, {
          name: "da",
          type: ["null", "double"],
          default: null
        }, {
          name: "Dc",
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
          name: "Ka",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "Ha",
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
      rF = [{
        name: "position",
        type: jF
      }, {
        name: "direction",
        type: jF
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

    function qF() {
      const DD = [{
        name: "entities",
        type: {
          type: "map",
          values: MF
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: AF
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: rF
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
              items: NF
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", GF],
        default: null
      }];
      return DD.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "OD",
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
      }), DD.push({
        name: "uiElements",
        type: tF
      }, {
        name: "environment",
        type: KF
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: HF
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: QF
        }
      }), DD
    }
    const BF = {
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
                name: "My",
                type: "int"
              }, {
                name: "position",
                type: jF
              }, {
                name: "direction",
                type: jF
              }, {
                name: "easing",
                type: jF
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
    let JF;

    function RF(DD) {
      if (9 === DD) return JF ??= (ED = [{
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
            name: "py",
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
              type: VF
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
            fields: qF()
          }
        }
      }, BF], xC().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: ED
      }, {
        vy: Object.create(null)
      })), JF;
      var ED
    }
    var XF = aD(43435);
    let oF, LF, xF, iF;
    const zF = 12;
    var fF, lF;
    const hF = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 88, 91, 8191, 13, 14, 3, 16, 33554432, 2, 67108864, 4, 112, 113, 114, !0, 15, 109, null, 10, void 0, !1, 5, 11, 9, "k"];

    function YF(DD) {
      return typeof fF[DD] === hF[5] ? fF[DD] = function(DD) {
        var ED, aD, cD, mD, kD, TD, vD;
        for (gF(ED = "" + (DD || ""), aD = ED.length, cD = [], mD = hF[0], kD = hF[0], TD = -hF[1]), vD = hF[0]; vD < aD; vD++) {
          var nD = ';Pfo#BxvK+!rqcA<&m}2S?,nZG"U:6R5LTh*X$dJjFH%3bOw=De@Mikl[7z/NVIEpsyW.u)C01Q48]{9Y~gta|`>(_^'.indexOf(ED[vD]);
          if (nD !== -hF[1])
            if (TD < hF[0]) TD = nD;
            else {
              gF(TD += nD * hF[13], mD |= TD << kD, kD += (TD & hF[14]) > hF[12] ? hF[15] : hF[16]);
              do {
                gF(cD.push(mD & hF[3]), mD >>= hF[2], kD -= hF[2])
              } while (kD > hF[9]);
              TD = -hF[1]
            }
        }
        return TD > -hF[1] && cD.push((mD | TD << kD) & hF[3]), UF(cD)
      }(lF[DD]) : fF[DD]
    }

    function UF(DD) {
      return typeof gj !== hF[5] && gj ? (new gj).decode(new Zj(DD)) : typeof Oj !== hF[5] && Oj ? Oj.from(DD).toString("utf-8") : EV(DD)
    }

    function pF() {}

    function gF() {
      gF = function() {}
    }
    var ZF, OF;
    gF(fF = {}, lF = ["/+mkTw+cf7=:f~`hmL46ezG6m7.1u#", ")H):yIxZ;yWLog*5:.@!y~PGvp:8S/K2:QRl#06FL7=ua#", "9:l8X*IfYETsAB{2JQnDg~Hf", '`/U]tdzZ&q))k$YJKD`8.0ah~+x.+~$Zm+a6b[!z"S', "B.H6wz,f*k@1u~n6T7L1@EI`_s3I!B~JF.P", '(b!L"1.}yEsDF#NFZL8BSdXXN/C*b#=U{m)5P=m6Cp!!7#rdROoQ?', "m+eLqeIZGmR0k$u$*QY+%4[zv", "}E/LGj{Zo", "o7h@c=MOWNf0{uTnQ.o", "8I:6lEqf@pN[tf*$&$OlyQeOKmr0F&!", '7j}0@4kj8INr_#"*zC.]El;', 'b"h@%$;', "NoIlRC;", "E+<TjYUw1Ahoecjdw7r6Y~22Ksg]0/j2,jL+N9azm<", "3C4B~doEVrl)g)/m(rXQOgAz]r", "mq{#7E)OmN[DLtfR1bl+:ddZqmI/YCx}xP", '^bn:DD})(SC]UA!2f6[k<I54OK_)&N_6t/q5bgw23?"s(oPHThae.lqKo', "jC46KN+Fxl3:*eh})@<xea}f!mlE+&U6^[E#", "5x+kois4I[8KjUTn(rmU&8ciB!Xu{fShY5:]U", "Skn:5|NYFs;UP", "t@$MR|ZX)2200<[:V.GL*1!ZT71]@dC5?N|e6juP", "X7+@Gj(IO[(]yzVnGN[x19QOD<I[P", ")n5:NO[jPE~6kV?Uwh=x`TuFA}V/5fhXAq{8.Q{q#", "<@b8uhtctN{G(<mU/jLx", "27|88X;", "c%eUa{,O22qgF&jdijaiEQtF?p{XgGA", "|@R8j18}%SM8j=!", "mO!@zh$4yko&wgv}ehr]dkSf", "Lj,vq`|vDkY#LwrdsoyKd.@*s+CyP", '&">MY~EFv', "9bfU$/jZ*+Sx`D_F!n4Le]NQqAOI7#", "h<LD9lA`9<", "7k1ke@@4~E$vBNj}?jW].98Z#", "O7@i]X(MFI9[*A_:F@MlYtlc:?B9^AkUF$H@&C^qzSM", ".1l#$V}zOrDuXwW$rQjD8IP*O}l1DD.Z|A267OQjQAfU5eAjh.P", 'yh86ql2v^Ik*?XU6B"o', "=7_@[04F[m9OP", 'Us`8Ez6F<y!ogGr"8/>:V05w1I^OJfR6#%]"K9)Z22', "so=ki4|cWkT9;", "=CWQpaFw}NL9M0+Jh$dlq=RZ+s;S)~)$<P", "~5$l^k9cxzMuS/Rm<+!@ME,zDE/", "Vj,:Sj0}9q?!%AbJHxl+m8gZ1AR8(XIm?.[@e]lv~kS0t<M:", '#";{HgUwDke1S/Kdj%dl>b+v~<q@F&v$W+xMS', 'CbulP`t*{<)<ID!SV:GkEO^O4Iw/|Z"FL.OD@OxH,2m.60^,9Sk5@JJc[S', "V/o0X*jfCSp1s~`&x*|eAQ[frS", "!C$lN)kM_S", "C.4L6w66~<", 'exLDoh;X[zGmJ"&jRj[+(MEFa+>]"B3"n._x0h4@A?]L(tx', "v.+@fa9PFz_~z~pHA#QKS", 'ZNV!^MqM7Ic."VX}?ESvc=XX>c', "Aql:q=5E3KF/Mt;%(Sp+K9(jL+%", '0.R534,O5<B9}Aq"HQc5<XUv_SEM4).dExI#c', 'WbBv27BcPEP+PXRRbI_@Xk$Et2<$"DLX1H_xOD~*gqK@pon:Njl:(//c)c', 'QIa"D.hf7SY[P', "Uk_K)lPGjSN", ".=j1tu=Me7,oN<mU_/(xV0Rp27/v^D#5mqil^/]6qm>]rffnC.nkfi1c_Sj", ">SwDBlsuSk3I8o", "8[B5[@AzEE#SN/b2FQD@/0.`wEQ[p/<Jgs.e4d1F1AJ9j&f$jI]#", 'AEu"aIgZWq', "jm<MHD7*^m|]rJyRl+t6^k~9OKP4aYLn#.dvC~;", "0k&kxIdYT7Z8J/)$#6B5w@LZWpwr{G#dI5cla/1Ec?R5P", 'r#8]VJ"R%/$', '*nn#=g5v%m:U4AVRx"6!vQVw7Sqgtf%G8haexhMpUs?l5A+G', "Q5F4PiHR(mP40<UnJoB5;X|6_zF", "J++x79pR&}B@KU<JHj[Duu=zFzb5po.m1sP", "H.$Mr~LQi2bDzVBZ0H.]>8t9=q59oedGwkmL{eP2)z!!3/#Z[+HUM[;", "3@+x*/p`vlI}R$4G|oeKuhdqnz4}uX+54h;xuis6&7J9hA{24/k#C9uco", 'z=7KYCxz~7B9fGR6"nw8P~hR_sEA0U)}*x6!z]EP', "|Sk8vQmvy2D52A?h)@iMtu6i]Kz)I~WR=+zKc8J2%/Lo&oKdeoOM}I;", "7m65p9%wEK,8Rf{2`G,M/J;)Xk+4JoUX+EUQ3@DFTNjA<f", "gsG{*YyR_I7YP", 'Cm]"sldMo', '(KtiOE"XB', "91I:pJ.}DE)OUg:Ru:r02dAf", "@s`MyaJu^IY,9fcURjBv0l{Zb[fVG#", '_r5D+XyR^sgEsNhRj%TxgtdMLys:qUY"{I20uuSf', '}"4]kg;', 'wC]"r~fK5}fh~#;mTokvi48xoqWLlA5Hd@k8|ucP', "E+xlKln*;<P.0002SP", '/.9k%E:M^I!0_~;}A")v)un*#', "rD$#2~;", 'Txn8,Cu7"S/*#<B$3q4ixitFopC]Kt(*h%B5Z', '3sy]NJt7e+~DkG_h{IiMVi628im9$#PX6N]"Sex}7zQ#P', "esAM*Y.}(S]<Lwsm8SoBs~8q:meYwd^HY$?lVN`O,pf0IA2Up@f", 'M"l#CQ^Za+.*a<>*:P', "lA]vk0wwMpo4SXz6mOuem7tv]K?cZwYjvkvRxNX}PkP&P", 'vk,5$*w2TkW*b#_*E/."&d;X@2%/%A1d"+QL!I6wW+', '9s@!<dF2A}KnRB/X)k<x^/"Q]iPc*dLR!%)#OzDP', "A7Sv70jf", "9=Mv}tLf", "7.*L7]}f", '1it"#uNf', "{oH6u", "K#D%:)VQ", "ANRd)+ng", "~q9/EaGG", "/#bIXqPU", "d$Dy!u)N", '?(zv18xb[l.F,I|HryETPP~tZk&0@d|HZKYWZr?<>*0=fir(d("%T', "gu9VDyex?E~z!l4vN]*too$.)B3%rq4vz@aM88FSND~#JX!H>^", "w.DyO~`N", "3|~oD|,A", "CHGFBh,A", "LH+kmh5?", "7M@#&K}?", ">O0A", "<9s6lDCU", "eeY|W", "+7j=$xw3", "zV:^#Dj3", "ADUs%n83", "<^($h", "EFH?", "vFUs[693", "I^A}", "]Fka0{Q3", "Q@($gw83", "?6D<3VT:", "nL%tJeN[", "TQR@", "8>R217aM", "H*(2)5gM"]), gF(pj = function() {
      var DD, ED, aD, cD = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      gF(DD = void 0, ED = []);
      try {
        gF(DD = Object, ED[hF[11]]("".__proto__.constructor.name))
      } catch (Zj) {}
      DD: for (aD = hF[0]; aD < cD[hF[4]]; aD++) try {
        var mD;
        for (DD = cD[aD](), mD = hF[0]; mD < ED[hF[4]]; mD++)
          if (typeof DD[ED[mD]] === hF[5]) continue DD;
        return DD
      } catch (Zj) {}
      return DD || this
    }() || {}, gj = pj.TextDecoder, Zj = pj.Uint8Array, Oj = pj.du, dj = pj.String || String, DV = pj.Array || Array, EV = function() {
      var DD, ED, aD = new DV(128);
      return gF(DD = dj[hF[8]] || dj.fromCharCode, ED = []),
        function(cD) {
          var mD, kD, TD, vD;
          for (gF(kD = void 0, TD = cD[hF[4]], ED[hF[4]] = hF[0]), vD = hF[0]; vD < TD;) gF(kD = cD[vD++], kD <= 127 ? mD = kD : kD <= 223 ? mD = (31 & kD) << hF[7] | cD[vD++] & hF[6] : kD <= 239 ? mD = (kD & hF[27]) << hF[10] | (cD[vD++] & hF[6]) << hF[7] | cD[vD++] & hF[6] : dj[hF[8]] ? mD = (kD & hF[9]) << 18 | (cD[vD++] & hF[6]) << hF[10] | (cD[vD++] & hF[6]) << hF[7] | cD[vD++] & hF[6] : (mD = hF[6], vD += hF[17]), ED[hF[11]](aD[mD] || (aD[mD] = DD(mD))));
          return ED.join("")
        }
    }()), YF(hF[12]) in pF && function() {
      var DD = function(DD) {
        var ED, aD, cD, mD, kD = DD.length;
        for (gF(ED = [], aD = hF[0], cD = hF[0], DD.sort(((DD, ED) => DD - ED))), mD = hF[0]; mD < kD; mD++)
          if (!(mD > hF[0] && DD[mD] === DD[mD - hF[1]]))
            for (gF(aD = mD + hF[1], cD = kD - hF[1]); aD < cD;)
              if (DD[mD] + DD[aD] + DD[cD] < hF[0]) aD++;
              else if (DD[mD] + DD[aD] + DD[cD] > hF[0]) cD--;
        else {
          for (ED.push([DD[mD], DD[aD], DD[cD]]); aD < cD && DD[aD] === DD[aD + hF[1]];) aD++;
          for (; aD < cD && DD[cD] === DD[cD - hF[1]];) cD--;
          gF(aD++, cD--)
        }
        return ED
      };
      console.log(DD)
    }(), (() => {
      YF(89) in pF && function() {
        var DD = function(DD) {
          var ED, aD, cD, mD, kD, TD, vD = hF[0];
          for (gF(ED = {}, aD = hF[0], cD = hF[0], mD = hF[0], kD = DD.length), TD = hF[0]; TD < kD; TD++) {
            var nD;
            for (gF(ED = {}, aD = hF[0], cD = hF[1]), nD = TD + hF[1]; nD < kD; nD++) DD[TD].x !== DD[nD].x || DD[TD].y !== DD[nD].y ? (ED[mD = DD[TD].y === DD[nD].y ? Number.MAX_SAFE_INTEGER : (DD[TD].x - DD[nD].x) / (DD[TD].y - DD[nD].y)] || (ED[mD] = hF[0]), gF(ED[mD]++, aD = Math.max(aD, ED[mD]))) : cD++;
            gF(aD += cD, vD = Math.max(vD, aD))
          }
          return vD
        };
        console.log(DD)
      }();
      const DD = hF[18],
        ED = YF(90) + YF(hF[13]) + function(DD) {
          return typeof fF[DD] === hF[5] ? fF[DD] = function(DD) {
            var ED, aD, cD, mD, kD, TD, vD;
            for (gF(ED = "" + (DD || ""), aD = ED.length, cD = [], mD = hF[0], kD = hF[0], TD = -hF[1]), vD = hF[0]; vD < aD; vD++) {
              var nD = '3&d8y%LMwrQh|USoJx?Dv12ZR(uizgE{CH*cj"mp_nNGe/VT;0P4.f<k[$5`sbI=#tB+>!6,KY7a}@)]lqOXWAF9:^~'.indexOf(ED[vD]);
              if (nD !== -hF[1])
                if (TD < hF[0]) TD = nD;
                else {
                  gF(TD += nD * hF[13], mD |= TD << kD, kD += (TD & hF[14]) > hF[12] ? hF[15] : hF[16]);
                  do {
                    gF(cD.push(mD & hF[3]), mD >>= hF[2], kD -= hF[2])
                  } while (kD > hF[9]);
                  TD = -hF[1]
                }
            }
            return TD > -hF[1] && cD.push((mD | TD << kD) & hF[3]), UF(cD)
          }(lF[DD]) : fF[DD]
        }(92),
        aD = [hF[0], hF[1], hF[20], hF[17]].map((DD => {
          (function(DD) {
            return typeof fF[DD] === hF[5] ? fF[DD] = function(DD) {
              var ED, aD, cD, mD, kD, TD, vD;
              for (gF(ED = "" + (DD || ""), aD = ED.length, cD = [], mD = hF[0], kD = hF[0], TD = -hF[1]), vD = hF[0]; vD < aD; vD++) {
                var nD = '[QKqIOaDAU6|lzZ,B&S/vh3{N}k@nsEb9%5wc0y~P*f`CVm.]MxW;T=>Y)2G#JdeR8!L+1_jHXuF4i:gr$"^7p(?to<'.indexOf(ED[vD]);
                if (nD !== -hF[1])
                  if (TD < hF[0]) TD = nD;
                  else {
                    gF(TD += nD * hF[13], mD |= TD << kD, kD += (TD & hF[14]) > hF[12] ? hF[15] : hF[16]);
                    do {
                      gF(cD.push(mD & hF[3]), mD >>= hF[2], kD -= hF[2])
                    } while (kD > hF[9]);
                    TD = -hF[1]
                  }
              }
              return TD > -hF[1] && cD.push((mD | TD << kD) & hF[3]), UF(cD)
            }(lF[DD]) : fF[DD]
          })(93) + "C" in pF && function() {
            function DD(DD) {
              var ED, aD, cD, mD, kD, TD, vD, nD = '4GgQtrVceqYoSkRDKhnpmPXiBIjx^Jb)/u3O!.5N$}16T>~W=dl#M[0E?v":F<f`]2@9CUa+sZ&w{H;%yAz,L(_7|*8';
              for (gF(ED = "" + (DD || ""), aD = ED.length, cD = [], mD = hF[0], kD = hF[0], TD = -hF[1]), vD = hF[0]; vD < aD; vD++) {
                var sD = nD.indexOf(ED[vD]);
                if (sD !== -hF[1])
                  if (TD < hF[0]) TD = sD;
                  else {
                    gF(TD += sD * hF[13], mD |= TD << kD, kD += (TD & hF[14]) > hF[12] ? hF[15] : hF[16]);
                    do {
                      gF(cD.push(mD & hF[3]), mD >>= hF[2], kD -= hF[2])
                    } while (kD > hF[9]);
                    TD = -hF[1]
                  }
              }
              return TD > -hF[1] && cD.push((mD | TD << kD) & hF[3]), UF(cD)
            }

            function ED(ED) {
              return typeof fF[ED] === hF[5] ? fF[ED] = DD(lF[ED]) : fF[ED]
            }
            const aD = require("path"),
              {
                version: cD
              } = require("../../package"),
              {
                version: mD
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: kD
              } = require("@redacted/components/package"),
              {
                sdkVersion: TD
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), aD.resolve(__dirname, ED(94) + ED(95) + "js")
          }();
          let aD = hF[0];
          for (let cD = hF[17]; cD >= hF[0]; cD--) {
            function mD(DD) {
              var ED, aD, cD, mD, kD, TD, vD;
              for (gF(ED = "" + (DD || ""), aD = ED.length, cD = [], mD = hF[0], kD = hF[0], TD = -hF[1]), vD = hF[0]; vD < aD; vD++) {
                var nD = ')cUmI|uzM7%5O8;e!>fQ?S=9wV{0BWEnPdvk].hlC~^K`q[D@y+Rs6<&r1:#LxF_i3j$YZgb2GAt}Hp"/(4,aXJ*TNo'.indexOf(ED[vD]);
                if (nD !== -hF[1])
                  if (TD < hF[0]) TD = nD;
                  else {
                    gF(TD += nD * hF[13], mD |= TD << kD, kD += (TD & hF[14]) > hF[12] ? hF[15] : hF[16]);
                    do {
                      gF(cD.push(mD & hF[3]), mD >>= hF[2], kD -= hF[2])
                    } while (kD > hF[9]);
                    TD = -hF[1]
                  }
              }
              return TD > -hF[1] && cD.push((mD | TD << kD) & hF[3]), UF(cD)
            }

            function kD(DD) {
              return typeof fF[DD] === hF[5] ? fF[DD] = mD(lF[DD]) : fF[DD]
            }
            kD(96), aD = aD << hF[2] | ED[kD(106) + kD(107)](DD * hF[22] + cD)
          }
          return aD >>> hF[0]
        })),
        cD = (DD, ED) => DD << ED | DD >>> 32 - ED,
        mD = (DD, ED, aD, mD, kD) => {
          gF(DD[ED] += DD[aD], DD[kD] = cD(DD[kD] ^ DD[ED], hF[18]), DD[mD] += DD[kD], DD[aD] = cD(DD[aD] ^ DD[mD], hF[10]), DD[ED] += DD[aD], DD[kD] = cD(DD[kD] ^ DD[ED], hF[2]), DD[mD] += DD[kD], DD[aD] = cD(DD[aD] ^ DD[mD], hF[9]))
        };
      iF = (ED, cD, kD, TD) => {
        function vD(DD) {
          return typeof fF[DD] === hF[5] ? fF[DD] = function(DD) {
            var ED, aD, cD, mD, kD, TD, vD;
            for (gF(ED = "" + (DD || ""), aD = ED.length, cD = [], mD = hF[0], kD = hF[0], TD = -hF[1]), vD = hF[0]; vD < aD; vD++) {
              var nD = '5:31})y[$@?Xt/zFuOvckH8]L&QW#hE`sKl|qA9~b*Y."PjT7=w,<2^nNZMpV>GCRBIUmS;DgJ6i%a0x!{4(_+odrfe'.indexOf(ED[vD]);
              if (nD !== -hF[1])
                if (TD < hF[0]) TD = nD;
                else {
                  gF(TD += nD * hF[13], mD |= TD << kD, kD += (TD & hF[14]) > hF[12] ? hF[15] : hF[16]);
                  do {
                    gF(cD.push(mD & hF[3]), mD >>= hF[2], kD -= hF[2])
                  } while (kD > hF[9]);
                  TD = -hF[1]
                }
            }
            return TD > -hF[1] && cD.push((mD | TD << kD) & hF[3]), UF(cD)
          }(lF[DD]) : fF[DD]
        }
        vD(108) + "x" in pF && function() {
          function DD(DD) {
            return DD[hF[1]] * hF[21] + (DD[hF[0]] < hF[0] ? hF[19] | DD[hF[0]] : DD[hF[0]])
          }

          function ED(DD) {
            switch (((DD & hF[19]) !== hF[0]) * hF[1] + (DD < hF[0]) * hF[20]) {
              case hF[0]:
                return [DD % hF[19], Math.trunc(DD / hF[21])];
              case hF[1]:
                return [DD % hF[19] - hF[19], Math.trunc(DD / hF[21]) + hF[1]];
              case hF[20]:
                return [((DD + hF[19]) % hF[19] + hF[19]) % hF[19], Math.round(DD / hF[21])];
              case hF[17]:
                return [DD % hF[19], Math.trunc(DD / hF[21])]
            }
          }
          let aD = DD([hF[20], hF[22]]),
            cD = DD([hF[1], hF[20]]),
            mD = aD + cD,
            kD = mD - cD,
            TD = kD * hF[20],
            vD = TD / hF[20];
          gF(console.log(ED(mD)), console.log(ED(kD)), console.log(ED(TD)), console.log(ED(vD)))
        }();
        const nD = new DataView(cD[vD(hF[28])], cD[vD(110) + vD(111)], zF),
          sD = new Uint32Array(DD);
        gF(sD[vD(hF[23])](aD), sD[vD(hF[23])](ED, hF[22]), sD[hF[15]] = nD[vD(hF[24]) + vD(hF[25])](hF[0], hF[26]), sD[hF[16]] = nD[vD(hF[24]) + vD(hF[25])](hF[22], hF[26]), sD[hF[27]] = nD[vD(hF[24]) + vD(hF[25])](hF[2], hF[26]));
        const ID = new Uint32Array(DD),
          uD = new Uint8Array(ID[vD(hF[28])]);
        for (let yD = hF[0], SD = kD; yD < TD[vD(115)]; yD += DD * hF[22], SD++) {
          function CD(DD) {
            var ED, aD, cD, mD, kD, TD, vD;
            for (gF(ED = "" + (DD || ""), aD = ED.length, cD = [], mD = hF[0], kD = hF[0], TD = -hF[1]), vD = hF[0]; vD < aD; vD++) {
              var nD = 'pmMWlAikGY"B:uU>EfIJRbF8?HadqCcX|r%Kt<gZN$DPoQs^/hO{S=je0.VTLv9@`wyz;6)*]+x3_215[7#(!}~&n4,'.indexOf(ED[vD]);
              if (nD !== -hF[1])
                if (TD < hF[0]) TD = nD;
                else {
                  gF(TD += nD * hF[13], mD |= TD << kD, kD += (TD & hF[14]) > hF[12] ? hF[15] : hF[16]);
                  do {
                    gF(cD.push(mD & hF[3]), mD >>= hF[2], kD -= hF[2])
                  } while (kD > hF[9]);
                  TD = -hF[1]
                }
            }
            return TD > -hF[1] && cD.push((mD | TD << kD) & hF[3]), UF(cD)
          }

          function FD(DD) {
            return typeof fF[DD] === hF[5] ? fF[DD] = CD(lF[DD]) : fF[DD]
          }

          function jD() {
            var DD;

            function ED() {}
            gF(DD = function(DD, aD) {
              var cD, mD, kD, TD, vD, nD = hF[0];
              for (gF(cD = hF[0], mD = new ED(hF[0]), kD = mD, TD = DD, vD = aD); TD !== hF[29] || vD !== hF[29];) gF(cD = (TD ? TD.val : hF[0]) + (vD ? vD.val : hF[0]) + nD, nD = Math.floor(cD / hF[30]), kD.next = new ED(cD % hF[30]), kD = kD.next, TD = TD ? TD.next : hF[29], vD = vD ? vD.next : hF[29]);
              return nD && (kD.next = new ED(nD)), mD.next
            }, console.log(DD))
          }
          vD(116) + hF[36] in pF && jD(), gF(sD[hF[10]] = SD, ID[vD(hF[23])](sD));
          for (let eD = hF[0]; eD < hF[30]; eD++) {
            function bD() {
              var DD;
              gF(DD = function(ED, aD, cD) {
                var mD, kD, TD, vD = {};
                if (ED[aD + cD] !== hF[31]) return ED[aD + cD];
                if (aD === cD) return hF[26];
                for (mD = hF[0]; mD < aD.length; mD++) vD[aD[mD]] === hF[31] && (vD[aD[mD]] = hF[0]), vD[cD[mD]] === hF[31] && (vD[cD[mD]] = hF[0]), gF(vD[aD[mD]]++, vD[cD[mD]]--);
                for (kD in vD)
                  if (vD[kD] !== hF[0]) return ED[aD + cD] = hF[32], hF[32];
                for (TD = hF[1]; TD < aD.length; TD++)
                  if (DD(ED, aD.substr(hF[0], TD), cD.substr(hF[0], TD)) && DD(ED, aD.substr(TD), cD.substr(TD)) || DD(ED, aD.substr(hF[0], TD), cD.substr(cD.length - TD)) && DD(ED, aD.substr(TD), cD.substr(hF[0], cD.length - TD))) return ED[aD + cD] = hF[26], hF[26];
                return ED[aD + cD] = hF[32], hF[32]
              }, console.log((function(ED, aD) {
                return DD({}, ED, aD)
              })))
            }
            vD(117) in pF && bD(), gF(mD(ID, hF[0], hF[22], hF[2], hF[10]), mD(ID, hF[1], hF[33], hF[35], hF[15]), mD(ID, hF[20], hF[7], hF[30], hF[16]), mD(ID, hF[17], hF[9], hF[34], hF[27]), mD(ID, hF[0], hF[33], hF[30], hF[27]), mD(ID, hF[1], hF[7], hF[34], hF[10]), mD(ID, hF[20], hF[9], hF[2], hF[15]), mD(ID, hF[17], hF[22], hF[35], hF[16]))
          }
          for (let WD = hF[0]; WD < DD; WD++) {
            function wD(DD) {
              var ED, aD, cD, mD, kD, TD, vD;
              for (gF(ED = "" + (DD || ""), aD = ED.length, cD = [], mD = hF[0], kD = hF[0], TD = -hF[1]), vD = hF[0]; vD < aD; vD++) {
                var nD = 'd[w"+vu6:#|OzhgL~&1}`rqlAn5t*cmKX.;@k4)BfN%{?b2o/ER<0_iJFaY8P^7e,UCVx]$ysH!WTZDQj3=pGSI>M9('.indexOf(ED[vD]);
                if (nD !== -hF[1])
                  if (TD < hF[0]) TD = nD;
                  else {
                    gF(TD += nD * hF[13], mD |= TD << kD, kD += (TD & hF[14]) > hF[12] ? hF[15] : hF[16]);
                    do {
                      gF(cD.push(mD & hF[3]), mD >>= hF[2], kD -= hF[2])
                    } while (kD > hF[9]);
                    TD = -hF[1]
                  }
              }
              return TD > -hF[1] && cD.push((mD | TD << kD) & hF[3]), UF(cD)
            }

            function MD(DD) {
              return typeof fF[DD] === hF[5] ? fF[DD] = wD(lF[DD]) : fF[DD]
            }

            function AD() {
              console.log((function(DD) {
                var ED, aD, cD, mD, kD = DD.length;
                for (gF(ED = [], aD = hF[0]), cD = hF[0]; cD < kD; cD++) ED.push(cD !== hF[0] && DD[cD] > DD[cD - hF[1]] ? ED[cD - hF[1]] + hF[1] : hF[1]);
                for (mD = kD - hF[1]; mD >= hF[0]; mD--) mD !== kD - hF[1] && DD[mD] > DD[mD + hF[1]] && (ED[mD] = Math.max(ED[mD], ED[mD + hF[1]] + hF[1])), aD += ED[mD];
                return aD
              }))
            }
            MD(118) + hF[36] in pF && AD(), ID[WD] += sD[WD]
          }
          const VD = Math[vD(119)](DD * hF[22], TD[FD(120)] - yD);
          for (let PD = hF[0]; PD < VD; PD++) {
            FD(121), TD[yD + PD] ^= uD[PD]
          }
        }
      }
    })();
    const dF = [16, 0, 1, "h", 217, 10, "i", 7, "e", 6, "d", 8, 255, "length", "undefined", "c", 63, "fromCodePoint", 12, "push", "a", 228, 91, 8191, 88, 13, 14, 9, 3, 2, 5, 223, "g", 35, "f", 4, "b", 128, 101, 237, 119, 104, 216, 158, 49, 65, 83, 107, 109, 122, !0, void 0, !1];

    function Dj(...DD) {
      return DD[dF[13]] = dF[2], typeof gj !== dF[14] && gj ? (new gj).decode(new Zj(DD[dF[1]])) : typeof Oj !== dF[14] && Oj ? Oj.from(DD[dF[1]]).toString("utf-8") : EV(DD[dF[1]])
    }

    function Ej() {}

    function aj() {
      aj = function() {}
    }
    aj(ZF = {}, OF = ["(7HjC#wjc", "H:#N2ky&TaYAatvlJqKI0]gN@C0yHp;&qA.;<]g2hvTkG", 'X)/*^ZZ+osAE<1xu0d*iu"b7VUR<S=m//764`O2]fr', "vAH3~kcK>Uf", 'Qy(j&DoH^]1#G|IAvOBj~b3uTRWlKk1Bt9"&6B&r.[oTxXmANP', "XwMjD]RvoC#,X#Gu", "D^0gn`E7<:Leq8wU$Q0qm@27?4{}G", '6[X~=2#!#[ddM=u!Ck$DX2*+fr=OY):lq"_jmt,Uy=lyPwHj][WL)wP', "@7`DiMx>{#|i4J_fH4!jd]au;04Tkt&uJdO~p%TUW:AE*#X9yAvDfozfs3", ">Qih9tnlUrniNhST`d[<HN:V", "(:hXwL@!cU/H}_AKiTTy+,@+;rAEj8_Sw^64iLIKE!^DwwLxXs7j0", 'bk@wUM5}W:"DXu(T?AG<WCcUR)_', "AOwya1e*7dt{(eu9W(09z,Tg?]+~Hp%fc{qL~`UG", "0#{X=@D7>=z@ZZJuY]0hT1jNMU*!@cQxOy6*j", "xLEq]sel(:bsr)0f([}4y2U=}]QqfeJf4Q<3E6e+)#q6tVUB?9;d?bL>evBRG", "k7Wju<(=|d", "K^`ha_V&cr", 'h)F<(Jh!!#;*tn["h;Fy$Mg<WR8ITh,z/^%g', 'K[.;!ohH6H$?9n0q4O9*Cs]<I[p*n,"9Mw$4%Qn"5=@un,^Ax;z@y>s=MU', "sk|xXLQ2!4qZ3c#S?:E4ibW*I:0Ec`R", 'P0GoH7}*L_J0aI/"^cG4u_8*&_^008Afj+EDs6Nf^!gn`,?9:[,yR', "c{^4(ppUr^?qG", 'HkOX|Q(]9)FkUVM"|QAy{kN=j!;Ba)0"YG', 'p#+,Uozg/Upc#IX(o7"y2Lq*OvE)`pQI!+goq}8+I_BEyngpfBd<?6bgX', "E^ug;w:!W^k0{p:&hs<Nu%$AY^}u;I?uqwc", "5:B7uOgT9s9^X#<`_4k7h>i]+0s{7ndU$_OXh>DGX", ">ekI4+aLLRF2yJ}zc0[I;t_<_[", "wp>gcZP", "6cqi2u3&kNz@^ukIXf4*26,Uc](24`_jA;c", '?AZ,m_X<0Uucrc8B.kQLB4)NWY8Z"1vAZYZ,CZB*sC~^gxw9', 'JAQLl`BlW0;E:RPpk]8oT"stq_4hGZ_AsRA,V>NA}!)H,h', 'SpYitO0KJNL};I9uNc:goM>"9)ned#jAhLo*K<[NS[', 'Rw?j"fw7q[@sZci`s_[7{L]scdVV>2,"Tjb4x1,KzH2iP', "))54CZ33k]?}Yc]f+p3yyB~+i3G&bl0Id,]4>`pU.YIk$V6j5cCDrkP", "h)b7{b+V`U^TatJu9)@Ln2u}?d=Olw{p_x2xu4R*7v6RYnkz@7*~", ":9(ZL]L!DHz@]b<`@P", ")p$,!17f#[^q7Rg9%_H3OBt=gHwfBTclg]b7UMNj!)&RNh~", "iquiduhH@YwTpknB*B2~", 'fc{;&%fUkdsC(Rt"^OX9SD$gl=Z+!ph92A"D"f9sHRbXd#%""agd.1<GVs4', "+OOL.F0f+sH}NJHK^:oqz4<=+{S}K={A]7G", "fO#6LkS*OU&Z4Hc!Z4/D<kmfd[nMAnlS?d8d", ">eHj=1M++!>e))~TkdAqk|hl:Yl6%u{u9+$*Vk7U!)):+JJAE:G;ut`rX=ZeP", 'U]ai&4"+~RQ*)Vg`4c9DhBUN/vEe4Hw9qO8dRL/Vy=.+e2P&Q[e*buNAHR+DG', ']:j~._&!Ps2T]h$/~On;I%ig#^d^zR"UCB)Fm`FKN=)yYn./ZP', "5qcXk<bEQNk", ")+ihA27K^]m/]l%BepR*6eAfsN0cEx+z.C4DS4dNHR{!N8tI", "S787Gu8lV4b3JuD9mSF4!uxuD:Q0phd", 'Sx:6zs"llH13ac5K}yQ~dkL+/UmT/brx$Q!Zx', "6Q?~,zq*B#S", 'r!A*CH#li38ZBXEx=!ZD9fLy24;:I`DT$qK&7pS"o_0@YtP&l^1LJzGN*UM', "ZCp*sHqu+)KkqIW`N];4hualDHv}Z1BlU)Dy;DRuLYO_rc", "][Pd;wP!zHSl}_L`bekd{bl+t)b?P8z`i9Ui4nDjF#zE`R@UKy4g", "^d}D86llkNGI/XZxhL&6iL*&&_`DM`f&7^t@r6uV", "#9d4&%$[*dFZyJ]qh4l7=Lz2FdYOatfp", "X]#Nruo+x^t_iuUBA+6DYMQf}!ukERB9sAo@yBmgLRDi/xj[f72MI]P", ".Siw*p?=W__gcn`!XO~71w]KMdj^BJlf!j(Zq1Xb3HH", ";rl&@@7sn4>)ut{!oOr~u<oH]^ee!X^A?cu~e#(UQ:BE8kjunkw@8", "ZSFIyEl3Ha1Cv_^A|R:9S,@ru=!E?)PSo9C,uoq!uUnCe2Ol)xZ,K,5+?rW", 'l#K;=M_G3[+@awpU?k"&oLP', 'csI;X28e!#?3:=9p:_qLyBn"j!POl_5q#p?iwbRu+0{i{=3', "@Ql7>*Gf3[N}lhExNk1;1MSVE!2TNhIS<7XMOL$G", '!s"&KC~3<:Q_:Tg9laH;LbYUF{e/Z)epchCD)M!V', 'O4(;CB$[m[7s}_w!laTo6z"!5HvGL2M"kP', "KOJL~b**8]gA#)AB[;Pof4Fj.^1eP", ";+pg(}:+SRZe6eplL[1X", '6A=Lq"jfb4u6@cRI]Q84/@^]3~hEdbu`=+Ed2N;&"[,Rjk(`2P', "#w?L)1;vGdG<^p4K*^!iFo(t}r`", "x;CD:|@y1#B2qcAjrxci8*7K;#Ce`R0fXO3yc+HVv)N*Fh8xgAX9q13+X", "o:Y~<br*q0", "_OvyNp^Kn#POdJ!a?Qn;PB[b_^1/.bc!>^BIvk]A~_r8[Z7I$7G&BoB!M#l", "9yR*s|**E)}?Tp)IS:2~wEh&y", 'Xf@LuO"*r:*}E)vASAV</%?GOUp2^hpl4a>gwb,Kav<Y4=`UUdOLb]5L+3', "HA=gQf3!jR1YRJ%fC:?iA@YsV4UcyXJu/a>qX2Rvo!H*Gky", '9"2MJk^]6v*D1xy!KL6DobYK6vjB2ZtIe:eDx"&>JYQ0hz"!CP', 'a]EyMOz]4HkYSJvu0O{7P>elu="fG', "9yo9a*aV?#L3&X", "g!T<LL7gR0kD%h4fLQAd5tV}|vC", '>keqrM5*(R$]7eNfC"n3c+Q=!Ue)=uf&?D<NKtNK#[C', ',"v4`n<s;#%#>T&f_A8FP>fgyU8<Y`Zx/)(j8u7f,{7gI`_f]P', "R]pg`J(sn#TIx,F[@YygYM@H:!$jKh", "QxR6&*7Ad6(6EefppAl,uo[UiN)&)R`9wY(iKJbgs)", "{d_[V*fq{=u=C>>", ")slR6P5Trt5^/_T", "mgt)s,ae|/=3~>", "(dw!<~./>sSiU>", "wI8B@UYT^=PRU>", "^M@a.<zY>sD_<q", "@?n[]lcXgj?+N>", "S#!x|<9e_[L#:q", "fr*H!~&;C=S", ",wK=nP8j", "7*HmhZji", "EwC>hR{i", "SU?F*yIE", "t*~LmV5i", "yaN0ZN1j", "Y@9+??wMJGN", "M%`BaySo", "7g609y_o", "p%Ln", "%%#imyHo", "ycqwK", "t%&pvw#", "t%>*Z=]o", "T%vn", "!#K^0Wtq", "R.B@b)pm", "9+&9{T?u9M", "s{>]h|km", "[<Gv", "=+fvp", "|7(v", "G{Y94D>", "+D3b3,z>", "a.I}qlkm"]), aj(pj = function() {
      var DD, ED, aD, cD = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      aj(DD = void 0, ED = []);
      try {
        aj(DD = Object, ED[dF[19]]("".__proto__.constructor.name))
      } catch (Zj) {}
      DD: for (aD = dF[1]; aD < cD[dF[13]]; aD++) try {
        var mD;
        for (DD = cD[aD](), mD = dF[1]; mD < ED[dF[13]]; mD++)
          if (typeof DD[ED[mD]] === dF[14]) continue DD;
        return DD
      } catch (Zj) {}
      return DD || this
    }() || {}, gj = pj.TextDecoder, Zj = pj.Uint8Array, Oj = pj.du, dj = pj.String || String, DV = pj.Array || Array, EV = function(...DD) {
      return aj(DD[dF[13]] = dF[1], DD[dF[20]] = new DV(dF[37]), DD[dF[21]] = dj[dF[17]] || dj.fromCharCode, DD[dF[15]] = []),
        function(ED) {
          var aD, cD, mD, kD;
          for (aj(cD = void 0, mD = ED[dF[13]], DD[dF[15]][dF[13]] = dF[1]), kD = dF[1]; kD < mD;) aj(cD = ED[kD++], cD <= 127 ? aD = cD : cD <= dF[31] ? aD = (31 & cD) << dF[9] | ED[kD++] & dF[16] : cD <= 239 ? aD = (15 & cD) << dF[18] | (ED[kD++] & dF[16]) << dF[9] | ED[kD++] & dF[16] : dj[dF[17]] ? aD = (cD & dF[7]) << 18 | (ED[kD++] & dF[16]) << dF[18] | (ED[kD++] & dF[16]) << dF[9] | ED[kD++] & dF[16] : (aD = dF[16], kD += dF[28]), DD[dF[15]][dF[19]](DD[dF[20]][aD] || (DD[dF[20]][aD] = DD[dF[21]](aD))));
          return DD[dF[15]].join("")
        }
    }()), (() => {
      function DD(...DD) {
        return DD[dF[13]] = dF[2], typeof ZF[DD[dF[1]]] === dF[14] ? ZF[DD[dF[1]]] = function(DD) {
          var ED, aD, cD, mD, kD, TD, vD;
          for (aj(ED = "" + (DD || ""), aD = ED.length, cD = [], mD = dF[1], kD = dF[1], TD = -dF[2]), vD = dF[1]; vD < aD; vD++) {
            var nD = 'ngq?>AI9x[k|cTdQL/Xetp}mS"BaoE6b@l;YN~<:UCu1DvZV%!O#3$s)K7(rf2=jwMh4*5RHi^WyJ0P+_],zF8&.{G`'.indexOf(ED[vD]);
            if (nD !== -dF[2])
              if (TD < dF[1]) TD = nD;
              else {
                aj(TD += nD * dF[22], mD |= TD << kD, kD += (TD & dF[23]) > dF[24] ? dF[25] : dF[26]);
                do {
                  aj(cD.push(mD & dF[12]), mD >>= dF[11], kD -= dF[11])
                } while (kD > dF[7]);
                TD = -dF[2]
              }
          }
          return TD > -dF[2] && cD.push((mD | TD << kD) & dF[12]), Dj(cD)
        }(OF[DD[dF[1]]]) : ZF[DD[dF[1]]]
      } [][dF[13]] = dF[1];
      const ED = dF[27],
        aD = DD(81) + DD(82) + DD(dF[46]),
        cD = {
          [dF[27]]: DD(84) + DD(85) + DD(86) + DD(87) + DD(dF[24]) + DD(89)
        },
        mD = (...DD) => {
          function ED(...DD) {
            return DD[dF[13]] = dF[2], typeof ZF[DD[dF[1]]] === dF[14] ? ZF[DD[dF[1]]] = function(DD) {
              var ED, aD, cD, mD, kD, TD, vD;
              for (aj(ED = "" + (DD || ""), aD = ED.length, cD = [], mD = dF[1], kD = dF[1], TD = -dF[2]), vD = dF[1]; vD < aD; vD++) {
                var nD = '5jDFOgSLIqHBET(v4ZAKxfeRcMs#k),azW~2<+b_UQ}`YXw]!.|o>%;7^C{&uy$/im6:9Gln[?01N=VP@3dhJ8*tr"p'.indexOf(ED[vD]);
                if (nD !== -dF[2])
                  if (TD < dF[1]) TD = nD;
                  else {
                    aj(TD += nD * dF[22], mD |= TD << kD, kD += (TD & dF[23]) > dF[24] ? dF[25] : dF[26]);
                    do {
                      aj(cD.push(mD & dF[12]), mD >>= dF[11], kD -= dF[11])
                    } while (kD > dF[7]);
                    TD = -dF[2]
                  }
              }
              return TD > -dF[2] && cD.push((mD | TD << kD) & dF[12]), Dj(cD)
            }(OF[DD[dF[1]]]) : ZF[DD[dF[1]]]
          }
          DD[dF[13]] = dF[2], ED(90) in Ej && function(...DD) {
            DD[dF[13]] = dF[1]
          }();
          const aD = cD[DD[dF[1]]];
          if (!aD) {
            function mD(...DD) {
              for (aj(DD[dF[13]] = dF[2], DD[dF[20]] = 'EUixw732"o>W_fP=dngz{}Jc`.qvDtShL(b^NGpsu[j*|?rm:;5~Xe&@QY+0aC,4IBTlV#<Z8!ARFMHkyOK%)9]$1/6', DD[-dF[31]] = "" + (DD[dF[1]] || ""), DD[dF[15]] = DD[-dF[31]].length, DD[dF[35]] = [], DD[dF[33]] = dF[1], DD[dF[34]] = dF[1], DD[dF[32]] = -dF[2]), DD[dF[3]] = dF[1]; DD[dF[3]] < DD[dF[15]]; DD[dF[3]]++)
                if (DD[dF[27]] = DD[dF[20]].indexOf(DD[-dF[31]][DD[dF[3]]]), DD[dF[27]] !== -dF[2])
                  if (DD[dF[32]] < dF[1]) DD[dF[32]] = DD[dF[27]];
                  else {
                    aj(DD[dF[32]] += DD[dF[27]] * dF[22], DD[dF[33]] |= DD[dF[32]] << DD[dF[34]], DD[dF[34]] += (DD[dF[32]] & dF[23]) > dF[24] ? dF[25] : dF[26]);
                    do {
                      aj(DD[dF[35]].push(DD[dF[33]] & dF[12]), DD[dF[33]] >>= dF[11], DD[dF[34]] -= dF[11])
                    } while (DD[dF[34]] > dF[7]);
                    DD[dF[32]] = -dF[2]
                  } return DD[dF[32]] > -dF[2] && DD[dF[35]].push((DD[dF[33]] | DD[dF[32]] << DD[dF[34]]) & dF[12]), Dj(DD[dF[35]])
            }

            function kD(DD) {
              return typeof ZF[DD] === dF[14] ? ZF[DD] = mD(OF[DD]) : ZF[DD]
            }
            throw new Error(kD(dF[22]) + kD(92) + kD(93) + kD(94) + " v" + DD[dF[1]])
          }
          return [dF[1], dF[2], dF[29], dF[28], dF[35], dF[30], dF[9], dF[7]].map(((...DD) => (DD[dF[13]] = dF[2], ED(95) + "Z" in Ej && function(...DD) {
            aj(DD[dF[13]] = dF[1], DD[dF[38]] = function(...DD) {
              for (aj(DD[dF[13]] = dF[2], DD[-dF[37]] = DD[dF[1]].length, DD[dF[29]] = [], DD[dF[15]] = dF[1], DD[dF[35]] = dF[1], DD[dF[1]].sort(((DD, ED) => DD - ED))), DD[dF[8]] = dF[1]; DD[dF[8]] < DD[-dF[37]]; DD[dF[8]]++)
                if (!(DD[dF[8]] > dF[1] && DD[dF[1]][DD[dF[8]]] === DD[dF[1]][DD[dF[8]] - dF[2]]))
                  for (aj(DD[dF[15]] = DD[dF[8]] + dF[2], DD[dF[35]] = DD[-dF[37]] - dF[2]); DD[dF[15]] < DD[dF[35]];)
                    if (DD[dF[1]][DD[dF[8]]] + DD[dF[1]][DD[dF[15]]] + DD[dF[1]][DD[dF[35]]] < dF[1]) DD[dF[15]]++;
                    else if (DD[dF[1]][DD[dF[8]]] + DD[dF[1]][DD[dF[15]]] + DD[dF[1]][DD[dF[35]]] > dF[1]) DD[dF[35]]--;
              else {
                for (DD[dF[29]].push([DD[dF[1]][DD[dF[8]]], DD[dF[1]][DD[dF[15]]], DD[dF[1]][DD[dF[35]]]]); DD[dF[15]] < DD[dF[35]] && DD[dF[1]][DD[dF[15]]] === DD[dF[1]][DD[dF[15]] + dF[2]];) DD[dF[15]]++;
                for (; DD[dF[15]] < DD[dF[35]] && DD[dF[1]][DD[dF[35]]] === DD[dF[1]][DD[dF[35]] - dF[2]];) DD[dF[35]]--;
                aj(DD[dF[15]]++, DD[dF[35]]--)
              }
              return DD[dF[29]]
            }, console.log(DD[dF[38]]))
          }(), parseInt(aD[function(DD) {
            return typeof ZF[DD] === dF[14] ? ZF[DD] = function(...DD) {
              for (aj(DD[dF[13]] = dF[2], DD[dF[2]] = 'uFdDsegZPLR*:wQ9~n3bW[zEl|/&xa1Y<AS27]JIcB5;Ovq_jXHN`M=r>.0i@kCTG#6^V$K!"U,y+%fmo?4p8h{}(t)', DD[dF[36]] = "" + (DD[dF[1]] || ""), DD[dF[15]] = DD[dF[36]].length, DD[dF[35]] = [], DD[dF[8]] = dF[1], DD[dF[34]] = dF[1], DD[dF[7]] = -dF[2]), DD[dF[11]] = dF[1]; DD[dF[11]] < DD[dF[15]]; DD[dF[11]]++)
                if (DD[dF[6]] = DD[dF[2]].indexOf(DD[dF[36]][DD[dF[11]]]), DD[dF[6]] !== -dF[2])
                  if (DD[dF[7]] < dF[1]) DD[dF[7]] = DD[dF[6]];
                  else {
                    aj(DD[dF[7]] += DD[dF[6]] * dF[22], DD[dF[8]] |= DD[dF[7]] << DD[dF[34]], DD[dF[34]] += (DD[dF[7]] & dF[23]) > dF[24] ? dF[25] : dF[26]);
                    do {
                      aj(DD[dF[35]].push(DD[dF[8]] & dF[12]), DD[dF[8]] >>= dF[11], DD[dF[34]] -= dF[11])
                    } while (DD[dF[34]] > dF[7]);
                    DD[dF[7]] = -dF[2]
                  } return DD[dF[7]] > -dF[2] && DD[dF[35]].push((DD[dF[8]] | DD[dF[7]] << DD[dF[34]]) & dF[12]), Dj(DD[dF[35]])
            }(OF[DD]) : ZF[DD]
          }(96)](DD[dF[1]] * dF[11], DD[dF[1]] * dF[11] + dF[11]), dF[0]))))
        };
      aj(oF = (...DD) => (DD[dF[13]] = dF[2], DD[dF[1]] >= ED), LF = (...DD) => {
        function ED(...DD) {
          return DD[dF[13]] = dF[2], typeof ZF[DD[dF[1]]] === dF[14] ? ZF[DD[dF[1]]] = function(...DD) {
            for (aj(DD[dF[13]] = dF[2], DD[dF[2]] = '#OoPQeqldinDfLX%C@M)>v`t</]73KT+p}_|E5Sxa9AgFUYm;JHcuh0B"64{(RN:?VzWy~[br^2!w*ZkG=1&8s$.,Ij', DD[dF[39]] = "" + (DD[dF[1]] || ""), DD[dF[28]] = DD[dF[39]].length, DD[dF[10]] = [], DD[dF[8]] = dF[1], DD[dF[34]] = dF[1], DD[dF[7]] = -dF[2]), DD[-dF[40]] = dF[1]; DD[-dF[40]] < DD[dF[28]]; DD[-dF[40]]++)
              if (DD[dF[6]] = DD[dF[2]].indexOf(DD[dF[39]][DD[-dF[40]]]), DD[dF[6]] !== -dF[2])
                if (DD[dF[7]] < dF[1]) DD[dF[7]] = DD[dF[6]];
                else {
                  aj(DD[dF[7]] += DD[dF[6]] * dF[22], DD[dF[8]] |= DD[dF[7]] << DD[dF[34]], DD[dF[34]] += (DD[dF[7]] & dF[23]) > dF[24] ? dF[25] : dF[26]);
                  do {
                    aj(DD[dF[10]].push(DD[dF[8]] & dF[12]), DD[dF[8]] >>= dF[11], DD[dF[34]] -= dF[11])
                  } while (DD[dF[34]] > dF[7]);
                  DD[dF[7]] = -dF[2]
                } return DD[dF[7]] > -dF[2] && DD[dF[10]].push((DD[dF[8]] | DD[dF[7]] << DD[dF[34]]) & dF[12]), Dj(DD[dF[10]])
          }(OF[DD[dF[1]]]) : ZF[DD[dF[1]]]
        }
        DD[dF[13]] = dF[29];
        const aD = crypto[ED(97) + ED(98) + ED(99)](new Uint8Array(zF)),
          cD = XF[dF[15]][ED(100) + ED(dF[38])](DD[dF[2]], {
            [ED(102)]: dF[2]
          });
        iF(mD(DD[dF[1]]), aD, dF[2], cD);
        const kD = new Uint8Array(zF + cD[ED(103)]);
        return aj(kD[ED(dF[41])](aD), kD[ED(dF[41])](cD, zF)), kD
      }, xF = (ED, cD) => {
        function kD(DD) {
          return typeof ZF[DD] === dF[14] ? ZF[DD] = function(...DD) {
            for (aj(DD[dF[13]] = dF[2], DD[dF[2]] = '>jmA<([6u]vw?f&.xsKyBMSRLqpd=aY9}`5JNH/i{ZVX%Gnh:ek7g*~4C"3I+WzrQ#P0|cDE;_,tl@bFT)128^UO$o!', DD[dF[11]] = "" + (DD[dF[1]] || ""), DD[dF[28]] = DD[dF[11]].length, DD[-dF[44]] = [], DD[-dF[43]] = dF[1], DD[dF[9]] = dF[1], DD[dF[32]] = -dF[2]), DD[dF[42]] = dF[1]; DD[dF[42]] < DD[dF[28]]; DD[dF[42]]++)
              if (DD[dF[6]] = DD[dF[2]].indexOf(DD[dF[11]][DD[dF[42]]]), DD[dF[6]] !== -dF[2])
                if (DD[dF[32]] < dF[1]) DD[dF[32]] = DD[dF[6]];
                else {
                  aj(DD[dF[32]] += DD[dF[6]] * dF[22], DD[-dF[43]] |= DD[dF[32]] << DD[dF[9]], DD[dF[9]] += (DD[dF[32]] & dF[23]) > dF[24] ? dF[25] : dF[26]);
                  do {
                    aj(DD[-dF[44]].push(DD[-dF[43]] & dF[12]), DD[-dF[43]] >>= dF[11], DD[dF[9]] -= dF[11])
                  } while (DD[dF[9]] > dF[7]);
                  DD[dF[32]] = -dF[2]
                } return DD[dF[32]] > -dF[2] && DD[-dF[44]].push((DD[-dF[43]] | DD[dF[32]] << DD[dF[9]]) & dF[12]), Dj(DD[-dF[44]])
          }(OF[DD]) : ZF[DD]
        }
        if (DD(105) in Ej && function() {
            var DD = function(...DD) {
              for (aj(DD[dF[13]] = dF[2], DD[dF[2]] = dF[1], DD[-dF[45]] = {}, DD[dF[28]] = dF[1], DD[dF[10]] = dF[1], DD[dF[30]] = dF[1], DD[dF[9]] = DD[dF[1]].length), DD[dF[7]] = dF[1]; DD[dF[7]] < DD[dF[9]]; DD[dF[7]]++) {
                for (aj(DD[-dF[45]] = {}, DD[dF[28]] = dF[1], DD[dF[10]] = dF[2]), DD[-dF[46]] = DD[dF[7]] + dF[2]; DD[-dF[46]] < DD[dF[9]]; DD[-dF[46]]++) DD[dF[1]][DD[dF[7]]].x !== DD[dF[1]][DD[-dF[46]]].x || DD[dF[1]][DD[dF[7]]].y !== DD[dF[1]][DD[-dF[46]]].y ? (DD[dF[1]][DD[dF[7]]].y === DD[dF[1]][DD[-dF[46]]].y ? DD[dF[30]] = Number.MAX_SAFE_INTEGER : DD[dF[30]] = (DD[dF[1]][DD[dF[7]]].x - DD[dF[1]][DD[-dF[46]]].x) / (DD[dF[1]][DD[dF[7]]].y - DD[dF[1]][DD[-dF[46]]].y), DD[-dF[45]][DD[dF[30]]] || (DD[-dF[45]][DD[dF[30]]] = dF[1]), aj(DD[-dF[45]][DD[dF[30]]]++, DD[dF[28]] = Math.max(DD[dF[28]], DD[-dF[45]][DD[dF[30]]]))) : DD[dF[10]]++;
                aj(DD[dF[28]] += DD[dF[10]], DD[dF[2]] = Math.max(DD[dF[2]], DD[dF[28]]))
              }
              return DD[dF[2]]
            };
            console.log(DD)
          }(), cD[kD(106)] < zF) throw new Error(aD);
        const TD = new Uint8Array(cD[kD(dF[47])](zF));
        iF(mD(ED), cD[kD(dF[47])](dF[1], zF), dF[2], TD);
        const vD = new(XF[dF[15]][kD(108) + dF[8]])({
          [kD(dF[48])]: dF[50]
        });
        if (vD[kD(110)](TD), vD[kD(111)] || !vD[kD(112)]) {
          function nD(...DD) {
            for (aj(DD[dF[13]] = dF[2], DD[dF[30]] = '(V>arEY8]Db_cC/+7q*`lu4U=n9BQiHFm5R|v?zgKG~#3@yIpP%"WetNwfM:AL^,x.oSk02;J{h!$T1<6}s)[Xj&dZO', DD[dF[29]] = "" + (DD[dF[1]] || ""), DD[dF[15]] = DD[dF[29]].length, DD[-dF[49]] = [], DD[dF[8]] = dF[1], DD[dF[48]] = dF[1], DD[dF[32]] = -dF[2]), DD[dF[3]] = dF[1]; DD[dF[3]] < DD[dF[15]]; DD[dF[3]]++)
              if (DD[-dF[40]] = DD[dF[30]].indexOf(DD[dF[29]][DD[dF[3]]]), DD[-dF[40]] !== -dF[2])
                if (DD[dF[32]] < dF[1]) DD[dF[32]] = DD[-dF[40]];
                else {
                  aj(DD[dF[32]] += DD[-dF[40]] * dF[22], DD[dF[8]] |= DD[dF[32]] << DD[dF[48]], DD[dF[48]] += (DD[dF[32]] & dF[23]) > dF[24] ? dF[25] : dF[26]);
                  do {
                    aj(DD[-dF[49]].push(DD[dF[8]] & dF[12]), DD[dF[8]] >>= dF[11], DD[dF[48]] -= dF[11])
                  } while (DD[dF[48]] > dF[7]);
                  DD[dF[32]] = -dF[2]
                } return DD[dF[32]] > -dF[2] && DD[-dF[49]].push((DD[dF[8]] | DD[dF[32]] << DD[dF[48]]) & dF[12]), Dj(DD[-dF[49]])
          }

          function sD(...DD) {
            return DD[dF[13]] = dF[2], typeof ZF[DD[dF[1]]] === dF[14] ? ZF[DD[dF[1]]] = nD(OF[DD[dF[1]]]) : ZF[DD[dF[1]]]
          }

          function ID() {
            var DD;
            aj(DD = function(...ED) {
              if (aj(ED[dF[13]] = dF[28], ED[dF[28]] = {}), ED[dF[1]][ED[dF[2]] + ED[dF[29]]] !== dF[51]) return ED[dF[1]][ED[dF[2]] + ED[dF[29]]];
              if (ED[dF[2]] === ED[dF[29]]) return dF[50];
              for (ED[dF[35]] = dF[1]; ED[dF[35]] < ED[dF[2]].length; ED[dF[35]]++) ED[dF[28]][ED[dF[2]][ED[dF[35]]]] === dF[51] && (ED[dF[28]][ED[dF[2]][ED[dF[35]]]] = dF[1]), ED[dF[28]][ED[dF[29]][ED[dF[35]]]] === dF[51] && (ED[dF[28]][ED[dF[29]][ED[dF[35]]]] = dF[1]), aj(ED[dF[28]][ED[dF[2]][ED[dF[35]]]]++, ED[dF[28]][ED[dF[29]][ED[dF[35]]]]--);
              for (ED[dF[30]] in ED[dF[28]])
                if (ED[dF[28]][ED[dF[30]]] !== dF[1]) return ED[dF[1]][ED[dF[2]] + ED[dF[29]]] = dF[52], dF[52];
              for (ED[dF[9]] = dF[2]; ED[dF[9]] < ED[dF[2]].length; ED[dF[9]]++)
                if (DD(ED[dF[1]], ED[dF[2]].substr(dF[1], ED[dF[9]]), ED[dF[29]].substr(dF[1], ED[dF[9]])) && DD(ED[dF[1]], ED[dF[2]].substr(ED[dF[9]]), ED[dF[29]].substr(ED[dF[9]])) || DD(ED[dF[1]], ED[dF[2]].substr(dF[1], ED[dF[9]]), ED[dF[29]].substr(ED[dF[29]].length - ED[dF[9]])) && DD(ED[dF[1]], ED[dF[2]].substr(ED[dF[9]]), ED[dF[29]].substr(dF[1], ED[dF[29]].length - ED[dF[9]]))) return ED[dF[1]][ED[dF[2]] + ED[dF[29]]] = dF[50], dF[50];
              return ED[dF[1]][ED[dF[2]] + ED[dF[29]]] = dF[52], dF[52]
            }, console.log((function(...ED) {
              return ED[dF[13]] = dF[29], DD({}, ED[dF[1]], ED[dF[2]])
            })))
          }
          throw sD(113) + "L" in Ej && ID(), new Error(aD)
        }
        return vD[kD(114)]
      })
    })();
    var cj = aD(43441);
    let mj;
    var kj, Tj;
    const vj = ["b", 0, 1, 27, "c", 26, 9, 7, "e", "f", "d", 8, 255, "length", 158, 204, 63, 4, "undefined", void 0, 3, 100, 175, 6, "fromCodePoint", 12, "push", 2, !1, 5, "a", 14, 199, 214, 224, 91, 83, 8191, 88, 13, "du", 104, 105, null, 159, 178, 210, 176, 101, 102, 103, !0, "version"];

    function nj(...DD) {
      return DD[vj[13]] = vj[2], typeof gj !== vj[18] && gj ? (new gj).decode(new Zj(DD[vj[1]])) : typeof Oj !== vj[18] && Oj ? Oj.from(DD[vj[1]]).toString("utf-8") : EV(DD[vj[1]])
    }

    function sj() {
      sj = function() {}
    }

    function Ij(DD) {
      const ED = [];
      for (const aD of Object.keys(DD)) {
        const cD = DD[aD];
        for (const DD of Object.keys(cD)) ED.push({
          OD: aD,
          name: DD,
          ...cD[DD]
        })
      }
      return ED
    }
    sj(kj = {}, Tj = ['uxGyix9e`J~{wqn<K,t{`E.,_a0__T4=(,XaVJ``piESy"j35Bk(2Y}uU>WuH', "TdJo,lB(:axWrt(oz=:uJ#b>FrZG!EO<VxRL^JaWxP", "GI0(5imH#h_6!ZI8shPMVFteOrUTZ?I,nx?YSJ;BtPd", "n*SYHj>CPG3p];L]c,#R@}UP4J@lif43}YKL6(n3UxdGuL", 'X&`|59E$:j{R[_i3]V"G*S`O#x1n"R', "6u:a6.DP>h!+yR", "gfA/A+)8NPn;MR~sHx]R,%JAL", "L>IYM.^(5x/gis{ZQfp", "G9]uZwI!mVe}$O`5%o*aFz#CYO@!h9J=XNHTTZbH", "*J2]$Bo0R:rnM}v=Ya:aafJ&$rM+2l$3xQ4C{xsA", "a*HT}g@iTrq|fpLd:Qxe59Z_/bA`!zB*%N9ow`U", "?x`EOFgexjR,jf*Zb&aTMy?jNbymest_*ek(t+4(})3", 'bvIC|wrP5xwlpv:1aB^e"_z.Pc6uhlO', "RvxjFfl!/X/bKmC+BJsu>xB(>P?T}Toeb>9aO", ',&E}bZSh,)j",v(*y)2{l$;hPIR&dwJ1wd?YyFX*:ap`"x[,QfRc4%U', "ViLFWxt,E>D1I8a", "PdJGAJoP[IATsp1,jf9Y~%:1|hm!xld<*inYp}>,o6B6+tjo", 'W>yPcibWOKSH]Zp?;rYo1(2Bin|(WE43DC]R`">e$b!Ffs%T', "a,9R3YD0|x0xhl03Y+?u}x,H<)o#GVyZXU", 'J]q]|*5W":/HifS+&fz/D%PP`bATH', 'x9@c3&T5EV|l8le!L|C}zE4{2Jbs)VE*sBa1l$w3c);q=$X=!YBm)">3)i(', "u|nC4%`eO6)C#q$epi0a=qU", "P&LF9#nO):~g(T0k", "{=HT^zfBoljFb<MQ_V@/@JFh3n{qDQF<IJ<y2>kPdJz{jOEoI+iuO", "7+a1m^C!i)ggdA.*k)~(;Zs_4)CS?fK_lQzjY>B*Jj>B79R8?H", 'U{`L5i55fxFBpE@DG+v}}FiOdn+"JOk+&+ECdX5W}I;>%"Sv?IC}b"wwph', "mp9mWE,3trqK[8q]D>PTu}Q!U6#V]Eu?3QT|Zyc_VKaC5vH=kCA", "1{hc.EfBFIl|AtQ]9In|Z&Ku2j|}U", "IY*1A+u(ynZ+,EAQ}JjoKJee]hqy=md?_d1FAJD8:h>DXVqZN9?T=!U", "|*EC[y.3FlsnI8]n9I!}:<}1lPJD29i!/)Gycgh0]V.X.8>=X))e}g?wRat>H", "8IM|~NbHsin`cr?,fiFL0MbjDiH}dwfTg)NGk(t3tbISdl,3;U", "4J5e(<{1AVFPBQ;*C9fa4%Y(8IY", "mvrGKBX*|V_+0gy5[NU1>+8P{r", '!f|T2Q65Fljoj}7krx^efq:Bfam"js|D.pMTx^oA', 'Gr$P)ET52j!c)Tx_`QN{r"2*4n6#7zwv3uA', 'Mp_cRj_:gVYy^Vzokh/9iC^{"5a}<;v3N]au>js(?)W#krI88YH', "]&2c7(nwaGvf0mSTvVQc", '`QgCj`"H!:.qH', "$fyu9x5H", '?&{P%iuD~$~{wTE*"o^E;g_(z5vGafEos>^]z9VWWO|G_lvos>5|r', "F)OWM*552J>!axK8)>BWv%``R", "Wvqo&{BBR:Ptvt3]DeVat+4(`))udvVvSCtR", '>]8a;(uBzY@?>qleb{*Yu";{Dx)G(zk*^<?Co', '2C"98lN!?rlDXzL?TY9a:B"W4J^{:8Bvmi]1/_mH', "t&/{dq]38Iz{CVe,{U", ')9"WdC;+B6Io`Z0sVYv`790B=J]+Nsr', '%q{C/EAPbrEK%gie0y#F9_8_xl)uU94sMQ"]x}DB:V[{)9QQ1H', "Sq}a#GBhk$@6M}x_Y,rW4F?w/Xp,@$_]rxJ]?.e!Ci=f6fP", "B*z|!mN58$I![_VvKafatC+:>jfr,v.*", "3d|ag(@CWOn#^Rp1TI)/dS`Cu", "^l2/?lqDzYa`QRl=}]Oc2C|hw>`!.f11Gr3YG;F8]hfn^p+,%oA", 'R{2cZ*O5saY"m?2?!V<m4%]!c),u=Q&1)>`vv', "?|/](/DAAa{R+t@]p!%W", "A!LEOgK$fDGS,wR]tJrFG>U", "=JrW8(!>?I`S;mP5~C*1*;$Bgio}rr@8biJWu#UDUK]Gvt7owuWMC`ZADV", "Io:ucZS*R5*l,A", "MhF{k%WWMD", '|iOFj}Wg$r[{:VHd$*aT6"N5nij]gSSvhmLEMw)8l)xSMRZ?AD/v<`hA', "QduFQ.$*u", "`,+}1t|(0$GF1t6*c9)e*&J8xrkI&pOZ", '3CzLJ}%0"5yo:l0s()Cj><(A', "8|8mv%?g{Jg|!vInll2{2&0(`nr#g_zT+duGq+5W4IcTH", ".=BFp0i3sa]#cEz369A`4%FhHa", "OQVa1(W?vIUI5;8=Jrau_tXAwD5$[S(T*h1]k", "OR<(#E<WlXxWPVL1CYXa.l0hp5aYH", "_Yj{A{dO@YO}XsBvsBqo/fGwf>+#8wpQ&&h{89]!Wc", '?9Wu."CenYe"Y?mvT*WabgcBdP', 'h>*Yq+K1hlHQST}5j+j]gic_jOgBZ?r<",WadtV5KY5`^p/5_VA', "xIa`l}te^iatrQjTVi{|jC{*(YpCdv{Z%C8M0(ag[Ifm8p", "c&ka8Z>eziWsa}_Z@U", "@]E|!mY*JPvp._(oniZmG;U", '/JE|5g"WnK!W9$R]amd|b{`#sD/D<qT,rDBGS{65rVS_ZQens>H', "_9{PQXF85iS_QRn)e9=C^ldwtJFbef+Q*d<mW_<5nx:H5;1n9Nmu.(f(p", ":Y4C2>l,vrz{cLn+bQp}X}RP@5Y", "Nu>mS_jH", "Te?T%J^(el_", 'z=]RD"3WfV/gH', "[p.]x#M5MDuwH", "%lQW;NH!`n;@.R1_d)p", ";f!e*YP(k:DQGqs)hmo]G<s8Jl,J3}i3Cuau(>VgC53", "i&GoWJ4S3nIq^V8evQ9mcZC3Hh]J}z]eyU", "b{a%<wkPtr", "W|c|olh8sVIXbE*Da&2{Lg/WwhqS%qJ8yU", '.l.F&+W5AiLa(VCT*9,FEmw`>Vfy/"jT!i^v7(!5FP', "bRJ(0MF**$I/gRv!:&G(rE78vJx|<AQDY&cTT*cq<OOGcL$_2&j(f<U", "N+CeyJuDy)[efwsv<,Xu", 'Gfhc6(c(|x5]/xleHdh{c0XA`XK?M}!QyX)]V"gemY|', "2I[Pt/[#0$D1(z=?", "SIW%gM?3u", 'DiH1:^]iBj]rdr/<lf%F=`e>%X">wr1n`N,Yy_w3j$4v=Ou', 'xYxe"fr_j5;xVAPZ"aCP""iO_i|p^pH]aD){K{7*JVp%J$dvGf"W', 'A6"Wj/t3[J~?}z?3"nsaV{X*7IV`bV0*MuCjh', "ECHC%GFDm>Gqpqy5QeFEEqeW=)yb2z1=t&!cUxFB`nD`Jm8+~o9m/gwH", "UKYoki5W4rtS5p", "<C.WAJICcrVT_wenRx@|N!o:NbS_H_2Z)id}T!A=;a", 'hB@j9g=D~O8f_9`ZWR@j%"Mwl)2r!v<DL&t]tfiwQ$Go$OV', "ZJy|tC9W<$Lapq3?5a[Cvl63:V}qZrp],IKP", 'W,L]595Of>,pgxx!0<E|&B>>GOP`jOu?OicTJ#a?9ODfJ"o!xv8Y!l1A', '4)JWH0zHCYFm@q=v$Q,RlCoPJDt(RzsTQ)3Ty"A1.:z/%qkoKo4|e', "P9KP:_/H", "ydgqg", "rF&$:W;_", "6W}qncU_", "X$Mu3", "6W}qo,2_", "~2]ik", "3{du(Fc&", "mN#A,,w&", "WrNTR0F=", "W/U4", "QFrQYb*uQ]", "QFb?T|;_", "Q{pu", "`HXIL;F_", "Q{Bi"]), sj(pj = function(...DD) {
        sj(DD[vj[13]] = vj[1], DD[-vj[16]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], DD[vj[0]] = vj[19], DD[-vj[14]] = []);
        try {
          sj(DD[vj[0]] = Object, DD[-vj[14]][vj[26]]("".__proto__.constructor.name))
        } catch (Tj) {}
        DD: for (DD[vj[15]] = vj[1]; DD[vj[15]] < DD[-vj[16]][vj[13]]; DD[vj[15]]++) try {
          for (DD[vj[0]] = DD[-vj[16]][DD[vj[15]]](), DD[vj[17]] = vj[1]; DD[vj[17]] < DD[-vj[14]][vj[13]]; DD[vj[17]]++)
            if (typeof DD[vj[0]][DD[-vj[14]][DD[vj[17]]]] === vj[18]) continue DD;
          return DD[vj[0]]
        } catch (Tj) {}
        return DD[vj[0]] || this
      }() || {}, gj = pj.TextDecoder, Zj = pj.Uint8Array, Oj = pj[vj[40]], dj = pj.String || String, DV = pj.Array || Array, EV = function() {
        var DD, ED, aD = new DV(128);
        return sj(DD = dj[vj[24]] || dj.fromCharCode, ED = []),
          function(...cD) {
            for (sj(cD[vj[13]] = vj[2], cD[-vj[22]] = vj[19], cD[vj[21]] = vj[19], cD[vj[20]] = cD[vj[1]][vj[13]], ED[vj[13]] = vj[1]), cD[vj[10]] = vj[1]; cD[vj[10]] < cD[vj[20]];) sj(cD[vj[21]] = cD[vj[1]][cD[vj[10]]++], cD[vj[21]] <= 127 ? cD[-vj[22]] = cD[vj[21]] : cD[vj[21]] <= 223 ? cD[-vj[22]] = (31 & cD[vj[21]]) << vj[23] | cD[vj[1]][cD[vj[10]]++] & vj[16] : cD[vj[21]] <= 239 ? cD[-vj[22]] = (15 & cD[vj[21]]) << vj[25] | (cD[vj[1]][cD[vj[10]]++] & vj[16]) << vj[23] | cD[vj[1]][cD[vj[10]]++] & vj[16] : dj[vj[24]] ? cD[-vj[22]] = (cD[vj[21]] & vj[7]) << 18 | (cD[vj[1]][cD[vj[10]]++] & vj[16]) << vj[25] | (cD[vj[1]][cD[vj[10]]++] & vj[16]) << vj[23] | cD[vj[1]][cD[vj[10]]++] & vj[16] : (cD[-vj[22]] = vj[16], cD[vj[10]] += vj[20]), ED[vj[26]](aD[cD[-vj[22]]] || (aD[cD[-vj[22]]] = DD(cD[-vj[22]]))));
            return ED.join("")
          }
      }()),
      function(...DD) {
        return DD[vj[13]] = vj[2], typeof kj[DD[vj[1]]] === vj[18] ? kj[DD[vj[1]]] = function(...DD) {
          for (sj(DD[vj[13]] = vj[2], DD[-vj[5]] = 'UHApRLuWPacbhOrVsnD5)6k,8?vToe1]|M+!_QZ<*3=d2NBwfmEC(jYGXi$lxtJ>:IK@&"q9}y{`F/%#Sg;z^.0~7[4', DD[vj[0]] = "" + (DD[vj[1]] || ""), DD[vj[4]] = DD[vj[0]].length, DD[vj[10]] = [], DD[vj[8]] = vj[1], DD[vj[9]] = vj[1], DD[vj[7]] = -vj[2]), DD[vj[3]] = vj[1]; DD[vj[3]] < DD[vj[4]]; DD[vj[3]]++)
            if (DD[vj[6]] = DD[-vj[5]].indexOf(DD[vj[0]][DD[vj[3]]]), DD[vj[6]] !== -vj[2])
              if (DD[vj[7]] < vj[1]) DD[vj[7]] = DD[vj[6]];
              else {
                sj(DD[vj[7]] += DD[vj[6]] * vj[35], DD[vj[8]] |= DD[vj[7]] << DD[vj[9]], DD[vj[9]] += (DD[vj[7]] & vj[37]) > vj[38] ? vj[39] : vj[31]);
                do {
                  sj(DD[vj[10]].push(DD[vj[8]] & vj[12]), DD[vj[8]] >>= vj[11], DD[vj[9]] -= vj[11])
                } while (DD[vj[9]] > vj[7]);
                DD[vj[7]] = -vj[2]
              } return DD[vj[7]] > -vj[2] && DD[vj[10]].push((DD[vj[8]] | DD[vj[7]] << DD[vj[9]]) & vj[12]), nj(DD[vj[10]])
        }(Tj[DD[vj[1]]]) : kj[DD[vj[1]]]
      }(99) + "z" in function() {} && function(...DD) {
        sj(DD[vj[13]] = vj[1], DD[vj[30]] = function(...ED) {
          return sj(ED[vj[13]] = vj[20], ED[vj[20]] = {}), ED[vj[27]].length !== ED[vj[1]].length + ED[vj[2]].length ? vj[28] : DD[vj[0]](ED[vj[1]], ED[vj[2]], ED[vj[27]], vj[1], vj[1], vj[1], ED[vj[20]])
        }, DD[vj[0]] = function(...ED) {
          return sj(ED[vj[13]] = vj[7], ED[vj[7]] = vj[28]), ED[vj[29]] >= ED[vj[27]].length ? vj[51] : ED[vj[23]]["" + ED[vj[20]] + ED[vj[17]] + ED[vj[29]]] !== vj[19] ? ED[vj[23]]["" + ED[vj[20]] + ED[vj[17]] + ED[vj[29]]] : (ED[vj[27]][ED[vj[29]]] === ED[vj[1]][ED[vj[20]]] && ED[vj[27]][ED[vj[29]]] === ED[vj[2]][ED[vj[17]]] ? ED[vj[7]] = DD[vj[0]](ED[vj[1]], ED[vj[2]], ED[vj[27]], ED[vj[20]] + vj[2], ED[vj[17]], ED[vj[29]] + vj[2], ED[vj[23]]) || DD[vj[0]](ED[vj[1]], ED[vj[2]], ED[vj[27]], ED[vj[20]], ED[vj[17]] + vj[2], ED[vj[29]] + vj[2], ED[vj[23]]) : ED[vj[27]][ED[vj[29]]] === ED[vj[1]][ED[vj[20]]] ? ED[vj[7]] = DD[vj[0]](ED[vj[1]], ED[vj[2]], ED[vj[27]], ED[vj[20]] + vj[2], ED[vj[17]], ED[vj[29]] + vj[2], ED[vj[23]]) : ED[vj[27]][ED[vj[29]]] === ED[vj[2]][ED[vj[17]]] && (ED[vj[7]] = DD[vj[0]](ED[vj[1]], ED[vj[2]], ED[vj[27]], ED[vj[20]], ED[vj[17]] + vj[2], ED[vj[29]] + vj[2], ED[vj[23]])), ED[vj[23]]["" + ED[vj[20]] + ED[vj[17]] + ED[vj[29]]] = ED[vj[7]], ED[vj[7]])
        }, console.log(DD[vj[30]]))
      }(), mj = (...DD) => {
        function ED(...DD) {
          return DD[vj[13]] = vj[2], typeof kj[DD[vj[1]]] === vj[18] ? kj[DD[vj[1]]] = function(...DD) {
            for (sj(DD[vj[13]] = vj[2], DD[vj[33]] = '"&_/v(Zzu?iO*Br{a.Vh2]U>K<kg:34QqxT=E6eDY!sm%9;w#ARdX,$cGNt8F1H0@Lo}PyfWSljpnI|+b^~M7)5`J[C', DD[vj[31]] = "" + (DD[vj[1]] || ""), DD[vj[4]] = DD[vj[31]].length, DD[vj[10]] = [], DD[vj[8]] = vj[1], DD[-vj[36]] = vj[1], DD[vj[7]] = -vj[2]), DD[vj[32]] = vj[1]; DD[vj[32]] < DD[vj[4]]; DD[vj[32]]++)
              if (DD[-vj[34]] = DD[vj[33]].indexOf(DD[vj[31]][DD[vj[32]]]), DD[-vj[34]] !== -vj[2])
                if (DD[vj[7]] < vj[1]) DD[vj[7]] = DD[-vj[34]];
                else {
                  sj(DD[vj[7]] += DD[-vj[34]] * vj[35], DD[vj[8]] |= DD[vj[7]] << DD[-vj[36]], DD[-vj[36]] += (DD[vj[7]] & vj[37]) > vj[38] ? vj[39] : vj[31]);
                  do {
                    sj(DD[vj[10]].push(DD[vj[8]] & vj[12]), DD[vj[8]] >>= vj[11], DD[-vj[36]] -= vj[11])
                  } while (DD[-vj[36]] > vj[7]);
                  DD[vj[7]] = -vj[2]
                } return DD[vj[7]] > -vj[2] && DD[vj[10]].push((DD[vj[8]] | DD[vj[7]] << DD[-vj[36]]) & vj[12]), nj(DD[vj[10]])
          }(Tj[DD[vj[1]]]) : kj[DD[vj[1]]]
        }
        DD[vj[13]] = vj[2];
        const aD = oC[vj[40]][ED(vj[21])](DD[vj[1]][ED(vj[48])], DD[vj[1]][ED(vj[49]) + ED(vj[50])], DD[vj[1]][ED(vj[41]) + ED(vj[42])]),
          cD = aD[ED(vj[41]) + ED(vj[42])] >= vj[17] ? aD[ED(106) + ED(107)](vj[1]) : vj[43];
        if (cD === vj[43] || !(0, cj.h)(cD)) {
          function vD(...DD) {
            for (sj(DD[vj[13]] = vj[2], DD[vj[15]] = 'y;=_1MIe4Tn{zt~/j6(&HOsi|8@$[)`WZgRwG+YJVkDaC%FpQ"*LcB72b]fhr^XoxE?SA!.3,KdUm}05N:>lvuqP9#<', DD[vj[27]] = "" + (DD[vj[1]] || ""), DD[-vj[45]] = DD[vj[27]].length, DD[vj[47]] = [], DD[vj[29]] = vj[1], DD[-vj[46]] = vj[1], DD[-vj[25]] = -vj[2]), DD[-vj[44]] = vj[1]; DD[-vj[44]] < DD[-vj[45]]; DD[-vj[44]]++)
              if (DD[vj[6]] = DD[vj[15]].indexOf(DD[vj[27]][DD[-vj[44]]]), DD[vj[6]] !== -vj[2])
                if (DD[-vj[25]] < vj[1]) DD[-vj[25]] = DD[vj[6]];
                else {
                  sj(DD[-vj[25]] += DD[vj[6]] * vj[35], DD[vj[29]] |= DD[-vj[25]] << DD[-vj[46]], DD[-vj[46]] += (DD[-vj[25]] & vj[37]) > vj[38] ? vj[39] : vj[31]);
                  do {
                    sj(DD[vj[47]].push(DD[vj[29]] & vj[12]), DD[vj[29]] >>= vj[11], DD[-vj[46]] -= vj[11])
                  } while (DD[-vj[46]] > vj[7]);
                  DD[-vj[25]] = -vj[2]
                } return DD[-vj[25]] > -vj[2] && DD[vj[47]].push((DD[vj[29]] | DD[-vj[25]] << DD[-vj[46]]) & vj[12]), nj(DD[vj[47]])
          }

          function nD(...DD) {
            return DD[vj[13]] = vj[2], typeof kj[DD[vj[1]]] === vj[18] ? kj[DD[vj[1]]] = vD(Tj[DD[vj[1]]]) : kj[DD[vj[1]]]
          }
          return {
            [nD(108) + nD(109)]: vj[28],
            [vj[52]]: cD
          }
        }
        const mD = aD[ED(110)](vj[17]),
          kD = oF(cD) ? xF(cD, mD) : mD,
          TD = oC[vj[40]][ED(vj[21])](kD[ED(vj[48])], kD[ED(vj[49]) + ED(vj[50])], kD[ED(vj[41]) + ED(vj[42])]);
        return {
          [ED(111) + ED(112)]: vj[51],
          [vj[52]]: cD,
          [ED(113) + ED(114)]: TD
        }
      };
    class uj extends Error {
      constructor(DD) {
        super(`Unsupported recording format: header ${null!==DD&&void 0!==DD?DD:"missing"}, reading v${cj.c.join(", v")}`), this.older = void 0, this.older = (0, cj.g)(DD)
      }
    }
    const yj = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      Sj = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      Cj = ["itemName", "amount", "position", "size", "attributes"],
      Fj = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      jj = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "Yy", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      Vj = ["selectedSlotIndex", "slots"],
      ej = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function bj(DD) {
      return oC.du.from(Uint8Array.from(DD))
    }

    function Wj(DD) {
      return Array.from(DD)
    }

    function wj(DD, ED) {
      return {
        [DD]: {
          x: ED
        }
      }
    }

    function Mj(DD) {
      if (null === DD || "object" !== typeof DD || Array.isArray(DD)) return DD;
      const ED = Object.keys(DD);
      if (1 !== ED.length) return DD;
      const aD = DD[ED[0]];
      return null !== aD && "object" === typeof aD && !Array.isArray(aD) && "x" in aD ? aD.x : DD
    }

    function Aj(DD, ED) {
      return void 0 === ED ? null : iC.has(DD) ? null === ED ? null : JSON.stringify(ED) : ED
    }

    function Pj(DD, ED) {
      return null === ED && iC.has(DD) ? null : "string" === typeof ED && iC.has(DD) ? JSON.parse(ED) : ED
    }

    function Nj(DD, ED, aD) {
      return (0, uE.L)(aD) ? null : wj(DD, Aj(ED, aD))
    }

    function Gj(DD, ED) {
      return (0, uE.L)(ED) ? null : Pj(DD, Mj(ED))
    }

    function tj(DD) {
      const ED = {};
      for (const aD in DD) {
        const cD = DD[aD];
        ED[aD] = void 0 === cD ? null : cD
      }
      return ED
    }

    function Kj(DD) {
      const ED = {};
      for (const aD in DD) {
        const cD = DD[aD];
        null !== cD && void 0 !== cD && (ED[aD] = cD)
      }
      return ED
    }

    function Hj(DD, ED) {
      return Object.prototype.hasOwnProperty.call(DD, ED)
    }

    function Qj(DD, ED) {
      const aD = {};
      for (const cD in DD) {
        const mD = DD[cD];
        aD[cD] = ED(mD)
      }
      return aD
    }

    function rj(DD, ED, aD) {
      const cD = [];
      for (let mD = 0; mD < ED.length; mD++) {
        const kD = ED[mD];
        Hj(DD, kD) && cD.push({
          i: mD,
          v: aD(kD, DD[kD])
        })
      }
      return cD
    }

    function qj(DD, ED, aD) {
      const cD = {};
      for (const mD of DD) {
        const DD = ED[mD.i];
        void 0 !== DD ? cD[DD] = aD(DD, mD.v) : console.error(`Unknown Partial field index ${mD.i}`)
      }
      return cD
    }

    function Bj(DD, ED) {
      return (0, uE.L)(ED) ? null : "Yy" === DD ? function(DD) {
        return wj(UC, rj(DD, Fj, ((DD, ED) => Nj(SF[DD], DD, ED))))
      }(ED) : Nj(yF[DD], DD, ED)
    }

    function Jj(DD, ED) {
      return (0, uE.L)(ED) ? null : "Yy" === DD ? function(DD) {
        return (0, uE.L)(DD) ? null : qj(DD, Fj, Gj)
      }(Mj(ED)) : Gj(DD, ED)
    }

    function Rj(DD) {
      const {
        type: ED,
        ...aD
      } = DD, cD = {};
      for (const TD in aD) {
        const DD = aD[TD];
        cD[TD] = Aj(TD, DD)
      }
      if ("chunkAdded" === ED || "chunkRemoved" === ED) cD.rle = bj(cD.rle);
      else if ("playSound" === ED) {
        const DD = cD.Zc;
        cD.Zc = (0, uE.L)(DD) ? null : tj(DD)
      } else if ("customKillfeed" === ED) {
        var mD, kD;
        cD.killer = tj(null !== (mD = cD.killer) && void 0 !== mD ? mD : {}), cD.victim = tj(null !== (kD = cD.victim) && void 0 !== kD ? kD : {})
      }
      return {
        [ED]: cD
      }
    }

    function Xj(DD) {
      const ED = Object.keys(DD)[0],
        aD = DD[ED],
        cD = {};
      for (const TD in aD) {
        const DD = aD[TD];
        cD[TD] = Pj(TD, DD)
      }
      if ("chunkAdded" === ED || "chunkRemoved" === ED) cD.rle = Wj(cD.rle);
      else if ("playSound" === ED) {
        const DD = cD.Zc;
        cD.Zc = (0, uE.L)(DD) ? null : Kj(DD)
      } else if ("customKillfeed" === ED) {
        var mD, kD;
        cD.killer = Kj(null !== (mD = cD.killer) && void 0 !== mD ? mD : {}), cD.victim = Kj(null !== (kD = cD.victim) && void 0 !== kD ? kD : {})
      } else "animateEntity" === ED && function(DD) {
        const ED = null === DD || void 0 === DD ? void 0 : DD.RD;
        if ((0, uE.L)(ED)) return;
        for (const aD in ED) ED[aD].scale ??= []
      }(cD.animationScript);
      return {
        type: ED,
        ...cD
      }
    }

    function oj(DD) {
      var ED, aD;
      return (0, uE.L)(DD) ? null : {
        name: DD.name,
        amount: null !== (ED = DD.amount) && void 0 !== ED ? ED : null,
        attributes: JSON.stringify(null !== (aD = DD.attributes) && void 0 !== aD ? aD : {})
      }
    }

    function Lj(DD) {
      if ((0, uE.L)(DD)) return null;
      const ED = DD;
      return {
        name: ED.name,
        amount: ED.amount,
        attributes: JSON.parse(ED.attributes)
      }
    }

    function xj(DD) {
      if ((0, uE.L)(DD)) return null;
      const ED = Array.isArray(DD.slots),
        aD = rj(DD, Vj, ((DD, ED) => {
          if ((0, uE.L)(ED)) return null;
          if ("slots" === DD) {
            const DD = Array.isArray(ED) ? function(DD) {
              const ED = {};
              for (let aD = 0; aD < DD.length; aD++) ED[aD] = DD[aD];
              return ED
            }(ED) : ED;
            return wj(vF, function(DD) {
              const ED = {};
              for (const aD in DD) {
                const cD = DD[aD];
                ED[aD] = oj(cD)
              }
              return ED
            }(DD))
          }
          return wj(TF, ED)
        }));
      return {
        fullSlotsArray: ED,
        entries: aD
      }
    }

    function ij(DD) {
      if ((0, uE.L)(DD)) return;
      const ED = DD.fullSlotsArray;
      return qj(DD.entries, Vj, ((DD, aD) => {
        if ((0, uE.L)(aD)) return null;
        if ("slots" === DD) {
          const DD = function(DD) {
            const ED = {};
            for (const aD in DD) {
              const cD = DD[aD];
              ED[Number(aD)] = Lj(cD)
            }
            return ED
          }(Mj(aD));
          return ED ? function(DD) {
            const ED = [];
            for (let aD = 0; aD < uE.h; aD++) ED.push(aD in DD ? DD[aD] : null);
            return ED
          }(DD) : DD
        }
        return Mj(aD)
      }))
    }

    function zj(DD) {
      return {
        entities: Qj(DD.entities, (DD => rj(DD, jj, Bj))),
        items: Qj(DD.items, (DD => rj(DD, Cj, ((DD, ED) => Nj(CF[DD], DD, ED))))),
        camera: DD.camera,
        hotbar: xj(DD.hotbar),
        playerHud: (0, uE.L)(DD.playerHud) ? null : rj(DD.playerHud, ej, ((DD, ED) => (0, uE.L)(ED) ? null : function(DD, ED) {
          return {
            [DD]: ED
          }
        }("double", ED))),
        effects: (0, uE.L)(DD.effects) ? null : Ij(DD.effects),
        uiElements: rj(DD.uiElements, yj, ((DD, ED) => (0, uE.L)(ED) ? null : JSON.stringify(ED))),
        environment: rj(DD.environment, Sj, ((DD, ED) => Nj(FF[DD], DD, ED))),
        structuralEvents: DD.structuralEvents.map(Rj),
        ephemeralEvents: DD.ephemeralEvents.map(Rj)
      }
    }

    function fj(DD) {
      var ED;
      const aD = {
          entities: Qj(DD.entities, (DD => {
            const ED = qj(DD, jj, Jj),
              aD = ED.type ? (0, XC.k)(ED.type) : null;
            return aD && (ED.type = "Mesh", ED.meshKind = aD.meshKind, ED.meshOpts = aD.meshOpts), ED
          })),
          items: Qj(DD.items, (DD => qj(DD, Cj, Gj))),
          camera: {
            ...DD.camera,
            charging: null !== (ED = DD.camera.charging) && void 0 !== ED && ED
          },
          uiElements: qj(DD.uiElements, yj, ((DD, ED) => "string" === typeof ED ? JSON.parse(ED) : ED)),
          environment: qj(DD.environment, Sj, Gj),
          structuralEvents: DD.structuralEvents.map((DD => {
            const ED = Xj(DD);
            return "Uy" === ED.type ? (ED.fromBlockData ??= null, ED.toBlockData ??= null) : "chunkAdded" !== ED.type && "chunkRemoved" !== ED.type || (ED.sharedBlockData ??= []), ED
          })),
          ephemeralEvents: DD.ephemeralEvents.map((DD => Xj(DD)))
        },
        cD = ij(DD.hotbar);
      return void 0 !== cD && (aD.hotbar = cD), (0, uE.L)(DD.playerHud) || (aD.playerHud = qj(DD.playerHud, ej, ((DD, ED) => (0, uE.L)(ED) ? null : function(DD) {
        if (null === DD || "object" !== typeof DD || Array.isArray(DD)) return DD;
        const ED = Object.keys(DD);
        return 1 !== ED.length || "int" !== ED[0] && "double" !== ED[0] ? DD : DD[ED[0]]
      }(ED)))), (0, uE.L)(DD.effects) || (aD.effects = function(DD) {
        const ED = {};
        for (const kD of DD) {
          var aD, cD, mD;
          ED[kD.OD] || (ED[kD.OD] = {}), ED[kD.OD][kD.name] = {
            icon: kD.icon,
            level: kD.level,
            displayName: null !== (aD = kD.displayName) && void 0 !== aD ? aD : null,
            endTick: null !== (cD = kD.endTick) && void 0 !== cD ? cD : null,
            showInNametag: null === (mD = kD.showInNametag) || void 0 === mD || mD
          }
        }
        return ED
      }(DD.effects)), aD
    }
    let lj, hj;
    var Yj, Uj, pj, gj, Zj, Oj, dj, DV, EV, aV, cV;
    const mV = [2, 0, 1, 8, "c", 243, 49, "g", 203, "f", 57, 255, "length", 3, 116, "e", "undefined", void 0, "d", 64, "b", 140, 63, 6, "fromCodePoint", 7, 12, "push", 217, 46, "a", 71, null, 91, 8191, 88, 13, 14, 20, "i", 4, 9, 5, 60, 165, 73, !1, "h", 31, 183, 118, 227, 21, 176, 194, 85, 211, ".", 241, !0, 102, 35, 138, "=", ";", 110, 100, 32, 220, 127, 52, 103, 169, 173, 128, 99, 178, 92, 17, 26, 205, "_", 30, 101, 131, 24, 1e3, "s=", "/", "du", 124, 192, 65, 235, "M", 93, "Q", 218, 50, 62, "version"];

    function kV(...DD) {
      return DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16] ? Yj[DD[mV[1]]] = function(...DD) {
        for (sV(DD[mV[12]] = mV[2], DD[mV[5]] = 'ZNfuxRg{7ny_}hzX=E~G5,C;BQoa/Us+`lLKvT<Y(A!rHimI0[%|2JVkF3>)PcMSt6Dq?eOWw4pbj"^*$]:.1@&8#d9', DD[mV[0]] = "" + (DD[mV[1]] || ""), DD[mV[4]] = DD[mV[0]].length, DD[mV[10]] = [], DD[-mV[8]] = mV[1], DD[mV[9]] = mV[1], DD[mV[7]] = -mV[2]), DD[mV[3]] = mV[1]; DD[mV[3]] < DD[mV[4]]; DD[mV[3]]++)
          if (DD[mV[6]] = DD[mV[5]].indexOf(DD[mV[0]][DD[mV[3]]]), DD[mV[6]] !== -mV[2])
            if (DD[mV[7]] < mV[1]) DD[mV[7]] = DD[mV[6]];
            else {
              sV(DD[mV[7]] += DD[mV[6]] * mV[33], DD[-mV[8]] |= DD[mV[7]] << DD[mV[9]], DD[mV[9]] += (DD[mV[7]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
              do {
                sV(DD[mV[10]].push(DD[-mV[8]] & mV[11]), DD[-mV[8]] >>= mV[3], DD[mV[9]] -= mV[3])
              } while (DD[mV[9]] > mV[25]);
              DD[mV[7]] = -mV[2]
            } return DD[mV[7]] > -mV[2] && DD[mV[10]].push((DD[-mV[8]] | DD[mV[7]] << DD[mV[9]]) & mV[11]), TV(DD[mV[10]])
      }(Uj[DD[mV[1]]]) : Yj[DD[mV[1]]]
    }

    function TV(...DD) {
      return DD[mV[12]] = mV[2], typeof gj !== mV[16] && gj ? (new gj).decode(new Zj(DD[mV[1]])) : typeof Oj !== mV[16] && Oj ? Oj.from(DD[mV[1]]).toString("utf-8") : EV(DD[mV[1]])
    }

    function vV() {}

    function nV(DD, ED, aD, cD = {}, mD, kD, TD, vD) {
      if (kD || (kD = function(...DD) {
          return DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16] ? Yj[DD[mV[1]]] = mD(Uj[DD[mV[1]]]) : Yj[DD[mV[1]]]
        }), mD || (mD = function(DD) {
          var ED, aD, cD, mD, kD, TD, vD;
          for (sV(ED = "" + (DD || ""), aD = ED.length, cD = [], mD = mV[1], kD = mV[1], TD = -mV[2]), vD = mV[1]; vD < aD; vD++) {
            var nD = 'Aj}9a3{x*Z.#LTgdER0~!w<BKPMn1mJsG`FcCQ6_DYSothzrqkbI&2lv5OH?pN[y]X7fWi@(V8e,%=>4:|;)/"^+$Uu'.indexOf(ED[vD]);
            if (nD !== -mV[2])
              if (TD < mV[1]) TD = nD;
              else {
                sV(TD += nD * mV[33], mD |= TD << kD, kD += (TD & mV[34]) > mV[35] ? mV[36] : mV[37]);
                do {
                  sV(cD.push(mD & mV[11]), mD >>= mV[3], kD -= mV[3])
                } while (kD > mV[25]);
                TD = -mV[2]
              }
          }
          return TD > -mV[2] && cD.push((mD | TD << kD) & mV[11]), TV(cD)
        }), sV(TD = void 0, vD = {
          [kV(mV[75])]: function(...DD) {
            function ED(...DD) {
              return DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16] ? Yj[DD[mV[1]]] = function(...DD) {
                for (sV(DD[mV[12]] = mV[2], DD[mV[30]] = 'eumSri$@j`d&~Mvaq(+5np)FJs]}I/"3XY^WA[_R1Lzt=4k#>6{oQ%bUcT;7Zlg,.|?wDNVyB<:Hhx!08E2K*9fOCGP', DD[mV[20]] = "" + (DD[mV[1]] || ""), DD[mV[4]] = DD[mV[20]].length, DD[mV[40]] = [], DD[mV[15]] = mV[1], DD[mV[23]] = mV[1], DD[mV[7]] = -mV[2]), DD[-mV[38]] = mV[1]; DD[-mV[38]] < DD[mV[4]]; DD[-mV[38]]++)
                  if (DD[mV[39]] = DD[mV[30]].indexOf(DD[mV[20]][DD[-mV[38]]]), DD[mV[39]] !== -mV[2])
                    if (DD[mV[7]] < mV[1]) DD[mV[7]] = DD[mV[39]];
                    else {
                      sV(DD[mV[7]] += DD[mV[39]] * mV[33], DD[mV[15]] |= DD[mV[7]] << DD[mV[23]], DD[mV[23]] += (DD[mV[7]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
                      do {
                        sV(DD[mV[40]].push(DD[mV[15]] & mV[11]), DD[mV[15]] >>= mV[3], DD[mV[23]] -= mV[3])
                      } while (DD[mV[23]] > mV[25]);
                      DD[mV[7]] = -mV[2]
                    } return DD[mV[7]] > -mV[2] && DD[mV[40]].push((DD[mV[15]] | DD[mV[7]] << DD[mV[23]]) & mV[11]), TV(DD[mV[40]])
              }(Uj[DD[mV[1]]]) : Yj[DD[mV[1]]]
            }
            ED(mV[66]) + mV[81] in vV && function(...DD) {
              DD[mV[12]] = mV[1]
            }(), sV([
              [DD[mV[20]], DD[mV[4]], DD[mV[18]]], DD[mV[13]]
            ] = cV, console[ED(mV[71])]("" + DD[mV[20]][ED(104)](mV[57]) + (ED(105) + ED(106)) + DD[mV[18]][ED(107) + "me"] + ED(108) + DD[mV[4]]))
          }
        }), ED === kD(109) + kD(mV[65])) {
        kD(111) + mV[4] in vV && (module.exports = async (DD = (...DD) => {
          throw DD[mV[12]] = mV[1], new Error(function(...DD) {
            if (DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16]) return Yj[DD[mV[1]]] = function(DD) {
              var ED, aD, cD, mD, kD, TD, vD, nD = 'fE%u)(l1k}MDQ~Sq9"P@,Cg?B*4XRoFW!b][{vw#m3tL<$7hJ^;>+T|p=`Nr6&eY:aAx58Zy2Oj.K/GUinIVd_zsH0c';
              for (sV(ED = "" + (DD || ""), aD = ED.length, cD = [], mD = mV[1], kD = mV[1], TD = -mV[2]), vD = mV[1]; vD < aD; vD++) {
                var sD = nD.indexOf(ED[vD]);
                if (sD !== -mV[2])
                  if (TD < mV[1]) TD = sD;
                  else {
                    sV(TD += sD * mV[33], mD |= TD << kD, kD += (TD & mV[34]) > mV[35] ? mV[36] : mV[37]);
                    do {
                      sV(cD.push(mD & mV[11]), mD >>= mV[3], kD -= mV[3])
                    } while (kD > mV[25]);
                    TD = -mV[2]
                  }
              }
              TD > -mV[2] && cD.push((mD | TD << kD) & mV[11]);
              return TV(cD)
            }(Uj[DD[mV[1]]]);
            return Yj[DD[mV[1]]]
          }(112))
        }) => {
          function ED(...DD) {
            return DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16] ? Yj[DD[mV[1]]] = function(...DD) {
              for (sV(DD[mV[12]] = mV[2], DD[mV[2]] = 'yOsCPjctQqh+TA0;>SkKJ/M3FdZ_91mU<fVn(WLei%gx:,|){^.@B`RN$~"#!I6}5lG?Ybao42]zp=X*E[7wDvHu&8r', DD[mV[44]] = "" + (DD[mV[1]] || ""), DD[mV[13]] = DD[mV[44]].length, DD[mV[18]] = [], DD[mV[15]] = mV[1], DD[mV[45]] = mV[1], DD[mV[25]] = -mV[2]), DD[mV[3]] = mV[1]; DD[mV[3]] < DD[mV[13]]; DD[mV[3]]++)
                if (DD[mV[41]] = DD[mV[2]].indexOf(DD[mV[44]][DD[mV[3]]]), DD[mV[41]] !== -mV[2])
                  if (DD[mV[25]] < mV[1]) DD[mV[25]] = DD[mV[41]];
                  else {
                    sV(DD[mV[25]] += DD[mV[41]] * mV[33], DD[mV[15]] |= DD[mV[25]] << DD[mV[45]], DD[mV[45]] += (DD[mV[25]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
                    do {
                      sV(DD[mV[18]].push(DD[mV[15]] & mV[11]), DD[mV[15]] >>= mV[3], DD[mV[45]] -= mV[3])
                    } while (DD[mV[45]] > mV[25]);
                    DD[mV[25]] = -mV[2]
                  } DD[mV[25]] > -mV[2] && DD[mV[18]].push((DD[mV[15]] | DD[mV[25]] << DD[mV[45]]) & mV[11]);
              return TV(DD[mV[18]])
            }(Uj[DD[mV[1]]]) : Yj[DD[mV[1]]]
          }
          const aD = new Set(process.argv.slice(mV[0]));
          if (!aD.has(ED(113))) {
            if (aD.size !== mV[2]) return mV[46];
            if (!aD.has("-v")) return mV[46]
          }
          return await (async () => {
            function ED(...DD) {
              return DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16] ? Yj[DD[mV[1]]] = function(...DD) {
                for (sV(DD[mV[12]] = mV[2], DD[mV[2]] = '#5u`Am7av&g3,B2*n>FM]Rp?oPH(+T6k4YO)l[8V~1=Cbcf"z<|r_$sU}0^S/QwW:L.I9yK%!qxE;jDt{@JNhZXdGei', DD[mV[20]] = "" + (DD[mV[1]] || ""), DD[mV[4]] = DD[mV[20]].length, DD[mV[40]] = [], DD[-mV[49]] = mV[1], DD[mV[23]] = mV[1], DD[mV[25]] = -mV[2]), DD[mV[47]] = mV[1]; DD[mV[47]] < DD[mV[4]]; DD[mV[47]]++)
                  if (DD[mV[48]] = DD[mV[2]].indexOf(DD[mV[20]][DD[mV[47]]]), DD[mV[48]] !== -mV[2])
                    if (DD[mV[25]] < mV[1]) DD[mV[25]] = DD[mV[48]];
                    else {
                      sV(DD[mV[25]] += DD[mV[48]] * mV[33], DD[-mV[49]] |= DD[mV[25]] << DD[mV[23]], DD[mV[23]] += (DD[mV[25]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
                      do {
                        sV(DD[mV[40]].push(DD[-mV[49]] & mV[11]), DD[-mV[49]] >>= mV[3], DD[mV[23]] -= mV[3])
                      } while (DD[mV[23]] > mV[25]);
                      DD[mV[25]] = -mV[2]
                    } DD[mV[25]] > -mV[2] && DD[mV[40]].push((DD[-mV[49]] | DD[mV[25]] << DD[mV[23]]) & mV[11]);
                return TV(DD[mV[40]])
              }(Uj[DD[mV[1]]]) : Yj[DD[mV[1]]]
            }
            return void 0 === await DD() ? ED(mV[14]) + "l)" : ""
          })(), mV[59]
        }), cV = []
      }
      if (ED === kD(117) + kD(mV[50])) {
        function nD(...DD) {
          for (sV(DD[mV[12]] = mV[2], DD[mV[50]] = '/*)<z@YRH=e6$uvh.r[1G%3!4jyF7Q;dXV8Eq&",9Db{mSkPlC2`WBgf+J5s>LIx^Unwo0(K|aMc#~iA_T]Ntp}Z:O?', DD[mV[20]] = "" + (DD[mV[1]] || ""), DD[mV[4]] = DD[mV[20]].length, DD[mV[18]] = [], DD[-mV[52]] = mV[1], DD[mV[29]] = mV[1], DD[mV[25]] = -mV[2]), DD[mV[3]] = mV[1]; DD[mV[3]] < DD[mV[4]]; DD[mV[3]]++)
            if (DD[-mV[51]] = DD[mV[50]].indexOf(DD[mV[20]][DD[mV[3]]]), DD[-mV[51]] !== -mV[2])
              if (DD[mV[25]] < mV[1]) DD[mV[25]] = DD[-mV[51]];
              else {
                sV(DD[mV[25]] += DD[-mV[51]] * mV[33], DD[-mV[52]] |= DD[mV[25]] << DD[mV[29]], DD[mV[29]] += (DD[mV[25]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
                do {
                  sV(DD[mV[18]].push(DD[-mV[52]] & mV[11]), DD[-mV[52]] >>= mV[3], DD[mV[29]] -= mV[3])
                } while (DD[mV[29]] > mV[25]);
                DD[mV[25]] = -mV[2]
              } return DD[mV[25]] > -mV[2] && DD[mV[18]].push((DD[-mV[52]] | DD[mV[25]] << DD[mV[29]]) & mV[11]), TV(DD[mV[18]])
        }

        function sD(...DD) {
          return DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16] ? Yj[DD[mV[1]]] = nD(Uj[DD[mV[1]]]) : Yj[DD[mV[1]]]
        }

        function ID(...DD) {
          DD[mV[12]] = mV[1]
        }

        function uD(...ED) {
          var aD;
          return ED[mV[12]] = mV[1],
            function(DD) {
              return typeof Yj[DD] === mV[16] ? Yj[DD] = function(...DD) {
                for (sV(DD[mV[12]] = mV[2], DD[mV[2]] = 'u13%5x9=*`2!y>[?z8}47_"<v#w+$S.A0^{troBUlCPsiDEaHdpZhgFeIRMQVTqOKYbLJf;km|nG@(]j6N)W:&~,Xc/', DD[mV[20]] = "" + (DD[mV[1]] || ""), DD[-mV[54]] = DD[mV[20]].length, DD[-mV[55]] = [], DD[mV[42]] = mV[1], DD[mV[23]] = mV[1], DD[mV[7]] = -mV[2]), DD[mV[47]] = mV[1]; DD[mV[47]] < DD[-mV[54]]; DD[mV[47]]++)
                  if (DD[mV[39]] = DD[mV[2]].indexOf(DD[mV[20]][DD[mV[47]]]), DD[mV[39]] !== -mV[2])
                    if (DD[mV[7]] < mV[1]) DD[mV[7]] = DD[mV[39]];
                    else {
                      sV(DD[mV[7]] += DD[mV[39]] * mV[33], DD[mV[42]] |= DD[mV[7]] << DD[mV[23]], DD[mV[23]] += (DD[mV[7]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
                      do {
                        sV(DD[-mV[55]].push(DD[mV[42]] & mV[11]), DD[mV[42]] >>= mV[3], DD[mV[23]] -= mV[3])
                      } while (DD[mV[23]] > mV[25]);
                      DD[mV[7]] = -mV[2]
                    } return DD[mV[7]] > -mV[2] && DD[-mV[55]].push((DD[mV[42]] | DD[mV[7]] << DD[mV[23]]) & mV[11]), TV(DD[-mV[55]])
              }(Uj[DD]) : Yj[DD]
            }(120) in vV && function() {
              var DD, ED, aD, cD = function(...ED) {
                return sV(ED[mV[12]] = mV[2], ED[mV[30]] = []), (ED[mV[1]] === mV[2] || ED[mV[1]] >= mV[40]) && DD(ED[mV[30]], [], ED[mV[1]], mV[1]), ED[mV[30]]
              };
              sV(DD = function(...cD) {
                for (cD[mV[12]] = mV[40], cD[mV[30]] = cD[mV[13]]; cD[mV[30]] < cD[mV[0]]; cD[mV[30]]++) {
                  if (cD[mV[2]].length !== cD[mV[30]]) return;
                  for (cD[-mV[56]] = mV[1]; cD[-mV[56]] < cD[mV[0]]; cD[-mV[56]]++) aD(cD[mV[2]], [cD[mV[30]], cD[-mV[56]]]) && (sV(cD[mV[2]].push([cD[mV[30]], cD[-mV[56]]]), DD(cD[mV[1]], cD[mV[2]], cD[mV[0]], cD[mV[30]] + mV[2])), cD[mV[2]].length === cD[mV[0]] && cD[mV[1]].push(ED(cD[mV[2]])), cD[mV[2]].pop())
                }
              }, ED = function(...DD) {
                for (sV(DD[mV[12]] = mV[2], DD[mV[2]] = [], DD[-mV[29]] = DD[mV[1]].length), DD[mV[4]] = mV[1]; DD[mV[4]] < DD[-mV[29]]; DD[mV[4]]++)
                  for (DD[mV[2]][DD[mV[4]]] = "", DD[mV[40]] = mV[1]; DD[mV[40]] < DD[-mV[29]]; DD[mV[40]]++) DD[mV[2]][DD[mV[4]]] += DD[mV[1]][DD[mV[4]]][mV[2]] === DD[mV[40]] ? mV[96] : mV[57];
                return DD[mV[2]]
              }, aD = function(...DD) {
                for (sV(DD[mV[12]] = mV[0], DD[-mV[58]] = DD[mV[1]].length), DD[mV[20]] = mV[1]; DD[mV[20]] < DD[-mV[58]]; DD[mV[20]]++) {
                  if (DD[mV[1]][DD[mV[20]]][mV[1]] === DD[mV[2]][mV[1]] || DD[mV[1]][DD[mV[20]]][mV[2]] === DD[mV[2]][mV[2]]) return mV[46];
                  if (Math.abs((DD[mV[1]][DD[mV[20]]][mV[1]] - DD[mV[2]][mV[1]]) / (DD[mV[1]][DD[mV[20]]][mV[2]] - DD[mV[2]][mV[2]])) === mV[2]) return mV[46]
                }
                return mV[59]
              }, console.log(cD))
            }(), sV(aD = function(...ED) {
              return cV = ED, vD[DD].apply(this)
            }, ED[mV[30]] = cD[DD]), ED[mV[30]] && ED[mV[30]], aD
        }
        sD(119) in vV && ID(), TD = aV[DD] || (aV[DD] = uD())
      } else TD = vD[DD]();
      if (aD === kD(121) + kD(122)) {
        function yD(...DD) {
          for (sV(DD[mV[12]] = mV[2], DD[mV[2]] = '_eFku~j5DW"&hmY9Ic@nv}$SZ/X[?T;=43w]L:#78OJ(xrGbtN!{%yzHgVs,E6PB`l^ioU0d*.A)p1fR2+C|Kq>MQa<', DD[mV[20]] = "" + (DD[mV[1]] || ""), DD[-mV[61]] = DD[mV[20]].length, DD[-mV[62]] = [], DD[mV[42]] = mV[1], DD[mV[9]] = mV[1], DD[mV[25]] = -mV[2]), DD[-mV[60]] = mV[1]; DD[-mV[60]] < DD[-mV[61]]; DD[-mV[60]]++)
            if (DD[mV[39]] = DD[mV[2]].indexOf(DD[mV[20]][DD[-mV[60]]]), DD[mV[39]] !== -mV[2])
              if (DD[mV[25]] < mV[1]) DD[mV[25]] = DD[mV[39]];
              else {
                sV(DD[mV[25]] += DD[mV[39]] * mV[33], DD[mV[42]] |= DD[mV[25]] << DD[mV[9]], DD[mV[9]] += (DD[mV[25]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
                do {
                  sV(DD[-mV[62]].push(DD[mV[42]] & mV[11]), DD[mV[42]] >>= mV[3], DD[mV[9]] -= mV[3])
                } while (DD[mV[9]] > mV[25]);
                DD[mV[25]] = -mV[2]
              } return DD[mV[25]] > -mV[2] && DD[-mV[62]].push((DD[mV[42]] | DD[mV[25]] << DD[mV[9]]) & mV[11]), TV(DD[-mV[62]])
        }

        function SD(...DD) {
          return DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16] ? Yj[DD[mV[1]]] = yD(Uj[DD[mV[1]]]) : Yj[DD[mV[1]]]
        }

        function CD(...DD) {
          DD[mV[12]] = mV[1]
        }
        return SD(123) in vV && CD(), {
          [SD(mV[90]) + SD(125)]: TD
        }
      }
      return TD
    }

    function sV() {
      sV = function() {}
    }
    sV(Yj = {}, Uj = ["U;h{@%j&r)JSVh`!*Ex%>O)N", "BW{nFP1B9z", "4z>71<ysD}^FTxVK])EaW%=>2tdRuo}", ">iNV^<dE^_VeEcXY<E1U1Wl3,V7cPXsU%3u", "Pui{:2iG0D_*8IJ(sL&2G<%~V>m{J=HYKgf`DwzvM7RV#.+;L|NVhjt}u", "L?m[YKZ", "BmQ^1)Z", "xS+j/Wt~d6[F#ux<OVBaSk&($S>~.f9=}Ts+?p)I)7ZI=WIa;nb`{Py~*SP", "1Qe%7v#pO>)2r>J(`|`bXvw}|3oenP8Lkulg?0zBm)ygN", '<M,j(K"hy6oe=.,A_;eoiSJ;R', '^Q+2V"3I"MIj<O`~jFV+xL#BrMz?5X&(vgdg?m>mB>(/30SU', "cu82{v_{|}", 'o5</6k6K`,Rg2aMBaT(g^v"{,tx|G<Ps2|Ea9)hJW5', '#_Asee9B"JywOhWGH(HpZ*Qb_)~s/.Gar|?{XW6Axh]R/u', 'piD"0OcSnECuRv:/L|;4X<S3)6Nb$06B4!Hp<:NJ@GucN', ":4*xWLx~fS][F.Z~g}mj6JH>pMghr<$(0|vp!FC7t}3", "E(la%T;{fV$SxWnYtVb%HFDmJ>76oRQ;P6eW{]+I45UE60aE!|T/h", "J0dV2bC7QzCkn0T+#6:RlIo7U~i):Q%(ZDBbN]EKXD^[xa?<jM8[5ecABh", 'vrx"i["A>5%)DQn~I|YxG', '|LkxQ2)bDPEgex#Kw)"p(FL~7>P$qzA~#4tn&id{23_sAwpoR3u', "e??W!VvffX/e:fvQUV=^kY?}r_DSS<kLh[1{,", '!(b"ZP{ALX,jC]R+n?@W}', '9FCk?*[b[ShbS>>AB?|Ud)~vT>?"jWSEvuzjJYThDV!D?)y', "S/n^l2<f", "Gm]|@ezmuP|Fiw<Q,3*g?kB$mD;6(u", "nrZV}kI{hzhw):d;nS~aYKkIOhA4X%4QIL~a^iPf", 'M?o`i|DgiJ!k)>TQ>5IjL(52SP+EQws!D+/yWeXIyE~e#WOBZmb"!F"hAEo', "Z}ow#3Z", ":5s/zeGIoM0$/wfTP5,+!bLs+,+z5)|AJ6u", '))tV..lSjFW"Pv=Y$i,y', "p6q`z<kA%33{N", "WiWV+2ws^S(MN", "U;O+yvPmZPh?*ozY<6ij2S3Ax", "<p?oT(3U@V:C:Qv+Lu^/}0UG]nBuK>QAXSHpMpFf", "unD7mTRhq3$7N", "vu*xd<Z~AERfaf", "F(<+|T02.3!$kO.AY|[V7*YN", "zPp7,%yv8h3O#B>/:O!UpPThWhT{fcq+iTUpdjWei,ZIeveGx`*42bZ", 'On[V/W<f*PQgjakLyS2"kL[GY><4m[W+unEb+^52[PR>N', "|V+/U(EeP7{5aoQ;K3:JEeW3tX?/Xo)K?MBlL$TK,Vp$PauER?z{", "3MQ|{k7>G3~|;onGn?8/8^5f", 'JgEgd^MgSPM[t)lTb|nsZL!tr_BuOhN!eV"2N0H~unRf7Xur]0,js^Hm^~', 'm|x"_&osU~pJFXtU^M*V$kZ', "tg:``$92]3m,5W,(<5O+2>uhc)+*9QfsMVry", "bgf|hkEhrM!0R=WT(3n|2Yq3[XU*x11ad!B49.>B#hQgN", "F65Uv$3K~39ND]K~;XfbeP{SKGwC&[K+P?mk:.7~=Px?,=xQdE5Us", 'oPi2!4$(=P1vZa"<v|Yg*v1mkhp_|zvQm}AV3P*N', "9EJp1%nA.G.CXzDT[Lu", "5;s{1^_QPJoeFuP![V+[vF.eO>V4Mz6samBbKVXN", 'O+)"XMEI%nDSPa(GtTOxJST3=,/|$K$aD0uR1<Pmx', "~g*j2bLB@tWK})[YuDx+[|T]q3E*jw}<Kr8x7vxBGPzbN", "zTt[nM`pb67hv.+UaXW2&WIG3E][hPLTMEwVo4IA^)2j*<9!9u.R", 'Zm&+a(Cm$Pgf$uv<"5A|$W|G6Pk2"P&L7Uo`U4J{qn_b[PlT', "m+%7=.zm53DO/)JA.)`bQ4<24E,LycPsNP,jQ2wg+D^QM[%LyN", "GP*[XW[I/6XsHuQ;>MAs[F~vun<*RT=Lo?+43PM>PE", ",|XgZpGK.}5e3hFA%}?RY4yOg", '(6v"H:QI$~OC8<+T"Q^x0bb{tP.Ot01/,?cj@e1LP7c', '26`4GM52`}3jGf(+y(vyNw9&M~*XZu"Y>VKyfM3Igt9"}=~LR3x+5WHs{', "*4{l_p[AH,:[@v3;M+s/(It}S}R;[xAoTX9`1WYb!znam[@/<p_`l?Z", "^_.R!T<fQz~|5u6;z31%H$@A]VYzQ=gr973VT?4AK3au]wdAxW,kbMYN", ")EEaO%/svn5eZ", 'h}=Vl$<~t3@qRwE5qV0aM1Bs=D_hFXCLm}~w.iRG=,)"<[kK8g(s)|S|=n', '!Ulg>O}&9zH2_:NEM)O+Hci@a)Ka2X]o1i;lc"Z', 'Sg/y.^BvHFq"z]QKQVO{cPvppM]Xtu', "n}7lAIj}E~5u0a%/mn3g", "?0.`Dm=f[}Q", 'TU%|YI~p4EI)M]IaH?AasWeAa5uaDh(oInQ|Kb8{/zX55a)/ET2p^%0f"zr$Z', 'K;!b"3,I3M:"+<:/X[1pm"3;{>2FN', '#4naA[Vp`DJ,KfcKT?"WwvX{n5GwjBha^)$Vg03Ua)}w4]NB@L$4v@6AZ}', 'CU?%"%xBuG', "c0Q`%OTGa5:U0Iz(;g>7E", "ZDD|L^kAS}pJ@xts7Uf`C@/fChCydBEo)?,xE]de]3j_j.NvVuu", "+mc+Yct?a)QgS>+!A3j{z", "F(E^?P$g<G[,Ha6v;`2y2|zfR", "L0tV7kd*#52BWz]o", 'Vz8j5.D>SS3"_u@(C(q7~];K$~1%G<,a)6m{G^QKlPv{PuEL+Pay!b:2a):qZ', "TTS29^[b`PfbI>RrM6h{&e,Ks~k{6vbQgooaO*(BEStO{o#CdFO/s", "$uvU$.)KGtK+I:Rr.+D|8<]U%3NItuLvSVCx", "^)/+`2w>=,aywuCA@i~wHTU3w5t_ZaY+PVN", 'ZrA|JFf>Gn9O})W+)0V{*pWhu3Zg"0/KiLsktLBf', "WV82ee;N", "9Fhk}Muef}D)8O=5w|<22112n>e/8fKQD+KUeP}mXX^pAx6!jM4VM1|h.P9JN", "Ar*no(w}D3pm#XAQr57gkLF(s)}wrahYFL0gOelGYt_w8fD+KnfatvZ", "#Yb`o4;IF>`BQx+T1/r`zvv~ehe`2arYkzs+^vTe75y?Z=PASnu", "N[qU7%p><>M)0)rGUp?o{MYhi,~6<T{<e+,kkOx&GGM)Txk(35f", 'vXD`EvTGtP9J`.pod0&2m"!f', '+?H"p%8;%Vq"_:}o,nD`lW~B@GH0[0(~B`rUP1hIc~76}Y8CHE=^9^*N', "5p#nNY{JSJM{K<c;L08ny3kSfPwK%T#CgpQb}jBpcJ<", 'q;8n9l7>gG9q$$RQ/LW/X]g7wER|:Q1(N~Y2"]B7$X', "jLW2p0w}TG", "&/KwIbwBI}%F`IJ(fp<j_%vBrFX6$.n", "XP*[}p4|i_]]t.>U%(WxTIiN", "0LHym[<B]XSF_ze~o?UkqmL}Yh1UR=+TU5AatkGJKtAuQx$o:OQ^N1~f(hH", ".!O+e07vmXG+2u(TIn8/L2^pIX[E+:V/2Z", "*Q=l[bV~2t+uHuT~z~PUL?{Gt3bpgR8/2VYsG<UGXDXw0PhYGmG`C", "$LUkUI)Ap_P~6v|LIVf", "uxNs)YhS`~ohnP5/[0&4?kaKgtxI8oio@)qJ;IIN", "FTj%AbAN", 'D|<+"]5f', "i}zjZ10f", "<vfImf^m", "fhdm&iLK", "Yc2l&J+H", "DoQxt8e", "Ytsb}", "ZP1r{Rdu", "XTKjy)e", "UyWX~U~m", "kP}K91Xe", "$!Pn<(3j", "{Z^%1", "<o7I16hj", '(LGhWy.1L"e+v)##F`9}GGIz.a@>t^Q', "cW[<%E;``KN", "XM+h^YLs", "N`Aj/j]u", "Dpujhy,u", "ceH*.Cyj", "&Xu3L", "o!,WdKI)", "j{^.fjP3", "BGx&]vS}", "FIzv0", "~B0u>%le", "{l}pcP$F", "`.p~;", "Z>*>L19C", "+s)mXNoV", "E+9?&3rf", 'LnG?."8rUBXiV2HZ^!>R%%pmTDz9}`HZTuAoT^LIx49*N,^n`n1dR', '+Vl%o/8a;M"$i<[D9w]LGG_n5xU@(.[D$`4YmmSH9o"*Q)i0s!', "kYalD:d;", "f]a5P]+;", "%_cj}H+;", "0_J,rHKy", "[xvlzMuy", "(~^;", "..bwYm!TLh", "8ho>UdHC", "g4r`iyJR", "SdMCM6XR", "Ex~]zb:T", "vOH[(pZ", "d5s;19/ci", "vOH[(pbV", "?(|s", '"O}w9/f2', "=v)%}p12", "<FOa}BtV", 'p2XVM">G', "KZG*kTu", "+KT/zVAW", "0^:2$@8W", "i*Oq![rR", "5W3Vr.>R", "5z@h", "xOwdK3%;", "YHtLI3Q=1}zA1", "@>q)I3u;", "ehRs"]), sV(pj = function(...DD) {
      sV(DD[mV[12]] = mV[1], DD[mV[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], DD[mV[2]] = mV[17], DD[mV[4]] = []);
      try {
        sV(DD[mV[2]] = Object, DD[mV[4]][mV[27]]("".__proto__.constructor.name))
      } catch (Uj) {}
      DD: for (DD[mV[13]] = mV[1]; DD[mV[13]] < DD[mV[14]][mV[12]]; DD[mV[13]]++) try {
        for (DD[mV[2]] = DD[mV[14]][DD[mV[13]]](), DD[mV[15]] = mV[1]; DD[mV[15]] < DD[mV[4]][mV[12]]; DD[mV[15]]++)
          if (typeof DD[mV[2]][DD[mV[4]][DD[mV[15]]]] === mV[16]) continue DD;
        return DD[mV[2]]
      } catch (Uj) {}
      return DD[mV[2]] || this
    }() || {}, gj = pj.TextDecoder, Zj = pj.Uint8Array, Oj = pj[mV[89]], dj = pj.String || String, DV = pj.Array || Array, EV = function(...DD) {
      return sV(DD[mV[12]] = mV[1], DD[mV[28]] = new DV(mV[74]), DD[mV[29]] = dj[mV[24]] || dj.fromCharCode, DD[mV[18]] = []),
        function(...ED) {
          for (sV(ED[mV[12]] = mV[2], ED[-mV[21]] = mV[17], ED[mV[20]] = mV[17], ED[mV[4]] = ED[mV[1]][mV[12]], DD[mV[18]][mV[12]] = mV[1]), ED[mV[19]] = mV[1]; ED[mV[19]] < ED[mV[4]];) sV(ED[mV[20]] = ED[mV[1]][ED[mV[19]]++], ED[mV[20]] <= mV[69] ? ED[-mV[21]] = ED[mV[20]] : ED[mV[20]] <= 223 ? ED[-mV[21]] = (ED[mV[20]] & mV[48]) << mV[23] | ED[mV[1]][ED[mV[19]]++] & mV[22] : ED[mV[20]] <= 239 ? ED[-mV[21]] = (15 & ED[mV[20]]) << mV[26] | (ED[mV[1]][ED[mV[19]]++] & mV[22]) << mV[23] | ED[mV[1]][ED[mV[19]]++] & mV[22] : dj[mV[24]] ? ED[-mV[21]] = (ED[mV[20]] & mV[25]) << 18 | (ED[mV[1]][ED[mV[19]]++] & mV[22]) << mV[26] | (ED[mV[1]][ED[mV[19]]++] & mV[22]) << mV[23] | ED[mV[1]][ED[mV[19]]++] & mV[22] : (ED[-mV[21]] = mV[22], ED[mV[19]] += mV[13]), DD[mV[18]][mV[27]](DD[mV[28]][ED[-mV[21]]] || (DD[mV[28]][ED[-mV[21]]] = DD[mV[29]](ED[-mV[21]]))));
          return DD[mV[18]].join("")
        }
    }()), kV(97) + "I" in vV && function(...DD) {
      sV(DD[mV[12]] = mV[1], DD[-mV[31]] = function(...ED) {
        return sV(ED[mV[12]] = mV[0], ED[mV[30]] = [], ED[mV[13]] = ED[mV[1]].length, ED[mV[1]].sort(((DD, ED) => DD - ED)), DD[mV[18]](ED[mV[30]], [], mV[1], ED[mV[13]], ED[mV[1]], ED[mV[2]])), ED[mV[30]]
      }, DD[mV[18]] = function(ED, aD, cD, mD, kD, TD) {
        var vD, nD = mV[32];
        if (!(TD < mV[1])) {
          if (TD === mV[1]) return ED.push(aD);
          for (vD = cD; vD < mD && !(kD[vD] > TD); vD++) vD > cD && kD[vD] === kD[vD - mV[2]] || sV(nD = Array.from(aD), nD.push(kD[vD]), DD[mV[18]](ED, nD, vD + mV[2], mD, kD, TD - kD[vD]))
        }
      }, console.log(DD[-mV[31]]))
    }(), sV(aV = Object[kV(98)](mV[32]), cV = void 0), (() => {
      function DD(...DD) {
        return DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16] ? Yj[DD[mV[1]]] = function(DD) {
          var ED, aD, cD, mD, kD, TD, vD;
          for (sV(ED = "" + (DD || ""), aD = ED.length, cD = [], mD = mV[1], kD = mV[1], TD = -mV[2]), vD = mV[1]; vD < aD; vD++) {
            var nD = 'uCVQGHsYgmBitleU)v(9r4z#"J{=o7DS&$ZMpWdF@y2nwqOL~16ER,3x0;A/X!<^}].jaTfb|h>K+*IN:8P5k[%c?`_'.indexOf(ED[vD]);
            if (nD !== -mV[2])
              if (TD < mV[1]) TD = nD;
              else {
                sV(TD += nD * mV[33], mD |= TD << kD, kD += (TD & mV[34]) > mV[35] ? mV[36] : mV[37]);
                do {
                  sV(cD.push(mD & mV[11]), mD >>= mV[3], kD -= mV[3])
                } while (kD > mV[25]);
                TD = -mV[2]
              }
          }
          return TD > -mV[2] && cD.push((mD | TD << kD) & mV[11]), TV(cD)
        }(Uj[DD[mV[1]]]) : Yj[DD[mV[1]]]
      } [][mV[12]] = mV[1], DD(126) in vV && function(...DD) {
        DD[mV[12]] = mV[1];
        const ED = require("big-integer");
        sV(DD[-mV[67]] = class {
          static randomPrime(...DD) {
            DD[mV[12]] = mV[2];
            const aD = ED.one.shiftLeft(DD[mV[1]] - mV[2]),
              cD = ED.one.shiftLeft(DD[mV[1]]).prev();
            for (; mV[59];) {
              let DD = ED.randBetween(aD, cD);
              if (DD.isProbablePrime(256)) return DD
            }
          }
          static generate(...DD) {
            DD[mV[12]] = mV[2];
            const aD = ED(65537);
            let cD, mD;
            DD[mV[2]] = mV[17];
            do {
              sV(cD = this.randomPrime(DD[mV[1]] / mV[0]), mD = this.randomPrime(DD[mV[1]] / mV[0]), DD[mV[2]] = ED.lcm(cD.prev(), mD.prev()))
            } while (ED.gcd(aD, DD[mV[2]]).notEquals(mV[2]) || cD.minus(mD).abs().shiftRight(DD[mV[1]] / mV[0] - mV[66]).isZero());
            return {
              e: aD,
              n: cD.multiply(mD),
              d: aD.modInv(DD[mV[2]])
            }
          }
          static encrypt(...DD) {
            return DD[mV[12]] = mV[13], ED(DD[mV[1]]).modPow(DD[mV[0]], DD[mV[2]])
          }
          static decrypt(...DD) {
            return DD[mV[12]] = mV[13], ED(DD[mV[1]]).modPow(DD[mV[2]], DD[mV[0]])
          }
          static encode(...DD) {
            DD[mV[12]] = mV[2];
            const aD = DD[mV[1]].split("").map((DD => DD.charCodeAt())).join("");
            return ED(aD)
          }
          static decode(...DD) {
            DD[mV[12]] = mV[2];
            const ED = DD[mV[1]].toString();
            DD[mV[30]] = "";
            for (let aD = mV[1]; aD < ED.length; aD += mV[0]) {
              let cD = Number(ED.substr(aD, mV[0]));
              cD <= mV[82] ? (DD[mV[30]] += String.fromCharCode(Number(ED.substr(aD, mV[13]))), aD++) : DD[mV[30]] += String.fromCharCode(cD)
            }
            return DD[mV[30]]
          }
        }, module.exports = DD[-mV[67]])
      }(), sV(lj = (...ED) => {
        function aD(...DD) {
          return DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16] ? Yj[DD[mV[1]]] = function(...DD) {
            for (sV(DD[mV[12]] = mV[2], DD[mV[30]] = '{WE)Dj.gH/hn#pCk]0>O=q3PTYL$<cJBz`l@bu}?^(Z[SI1*GQyK7UR6,o&4F8_isw5M:"%V9;xrt2~Av|!adN+Xfem', DD[mV[0]] = "" + (DD[mV[1]] || ""), DD[mV[13]] = DD[mV[0]].length, DD[mV[18]] = [], DD[mV[42]] = mV[1], DD[mV[9]] = mV[1], DD[mV[7]] = -mV[2]), DD[mV[47]] = mV[1]; DD[mV[47]] < DD[mV[13]]; DD[mV[47]]++)
              if (DD[mV[39]] = DD[mV[30]].indexOf(DD[mV[0]][DD[mV[47]]]), DD[mV[39]] !== -mV[2])
                if (DD[mV[7]] < mV[1]) DD[mV[7]] = DD[mV[39]];
                else {
                  sV(DD[mV[7]] += DD[mV[39]] * mV[33], DD[mV[42]] |= DD[mV[7]] << DD[mV[9]], DD[mV[9]] += (DD[mV[7]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
                  do {
                    sV(DD[mV[18]].push(DD[mV[42]] & mV[11]), DD[mV[42]] >>= mV[3], DD[mV[9]] -= mV[3])
                  } while (DD[mV[9]] > mV[25]);
                  DD[mV[7]] = -mV[2]
                } return DD[mV[7]] > -mV[2] && DD[mV[18]].push((DD[mV[42]] | DD[mV[7]] << DD[mV[9]]) & mV[11]), TV(DD[mV[18]])
          }(Uj[DD[mV[1]]]) : Yj[DD[mV[1]]]
        }
        ED[mV[12]] = mV[2];
        const cD = function(DD) {
            var ED;
            return {
              meta: {
                ...DD.meta,
                formatVersion: 9,
                variation: null !== (ED = DD.meta.variation) && void 0 !== ED ? ED : null
              },
              initialChunks: DD.initialChunks.map((DD => ({
                chunkPos: DD.chunkPos,
                rle: bj(DD.rle),
                sharedBlockData: Aj("sharedBlockData", DD.sharedBlockData)
              }))),
              ticks: DD.ticks.map(zj),
              editState: DD.editState
            }
          }(ED[mV[1]]),
          mD = RF(9);
        ED[-mV[77]] = mV[17];
        try {
          function vD(...DD) {
            for (sV(DD[mV[12]] = mV[2], DD[mV[2]] = 'erHF@Yslu*LV=:C[cn|fh,>Iv7DPw$Tb#6!RG^)`Xt&.E0B2+}]p5zA_U9<k%JxKOZ~Qjqy(m481;M?{3a/"NgWiSdo', DD[-mV[68]] = "" + (DD[mV[1]] || ""), DD[mV[4]] = DD[-mV[68]].length, DD[mV[40]] = [], DD[mV[42]] = mV[1], DD[mV[23]] = mV[1], DD[mV[7]] = -mV[2]), DD[mV[0]] = mV[1]; DD[mV[0]] < DD[mV[4]]; DD[mV[0]]++)
              if (DD[mV[31]] = DD[mV[2]].indexOf(DD[-mV[68]][DD[mV[0]]]), DD[mV[31]] !== -mV[2])
                if (DD[mV[7]] < mV[1]) DD[mV[7]] = DD[mV[31]];
                else {
                  sV(DD[mV[7]] += DD[mV[31]] * mV[33], DD[mV[42]] |= DD[mV[7]] << DD[mV[23]], DD[mV[23]] += (DD[mV[7]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
                  do {
                    sV(DD[mV[40]].push(DD[mV[42]] & mV[11]), DD[mV[42]] >>= mV[3], DD[mV[23]] -= mV[3])
                  } while (DD[mV[23]] > mV[25]);
                  DD[mV[7]] = -mV[2]
                } return DD[mV[7]] > -mV[2] && DD[mV[40]].push((DD[mV[42]] | DD[mV[7]] << DD[mV[23]]) & mV[11]), TV(DD[mV[40]])
          }

          function nD(...DD) {
            return DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16] ? Yj[DD[mV[1]]] = vD(Uj[DD[mV[1]]]) : Yj[DD[mV[1]]]
          }

          function sD(...DD) {
            DD[mV[12]] = mV[1]
          }
          DD(mV[69]) in vV && sD(), ED[-mV[77]] = mD[nD(137)](cD)
        } catch (kV) {
          function uD(...DD) {
            for (sV(DD[mV[12]] = mV[2], DD[mV[30]] = 'ZV2lGkiKaseMmjnAoR7,1xE:c8_#3h;t%6y)f$?r|Y}(NFu"TU`OHb5d]=Q><Lqg{JD@v~XSzB/w9[ICp0W^4*.P&!+', DD[mV[0]] = "" + (DD[mV[1]] || ""), DD[mV[13]] = DD[mV[0]].length, DD[mV[78]] = [], DD[mV[15]] = mV[1], DD[mV[9]] = mV[1], DD[mV[25]] = -mV[2]), DD[mV[10]] = mV[1]; DD[mV[10]] < DD[mV[13]]; DD[mV[10]]++)
              if (DD[mV[39]] = DD[mV[30]].indexOf(DD[mV[0]][DD[mV[10]]]), DD[mV[39]] !== -mV[2])
                if (DD[mV[25]] < mV[1]) DD[mV[25]] = DD[mV[39]];
                else {
                  sV(DD[mV[25]] += DD[mV[39]] * mV[33], DD[mV[15]] |= DD[mV[25]] << DD[mV[9]], DD[mV[9]] += (DD[mV[25]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
                  do {
                    sV(DD[mV[78]].push(DD[mV[15]] & mV[11]), DD[mV[15]] >>= mV[3], DD[mV[9]] -= mV[3])
                  } while (DD[mV[9]] > mV[25]);
                  DD[mV[25]] = -mV[2]
                } return DD[mV[25]] > -mV[2] && DD[mV[78]].push((DD[mV[15]] | DD[mV[25]] << DD[mV[9]]) & mV[11]), TV(DD[mV[78]])
          }

          function yD(DD) {
            return typeof Yj[DD] === mV[16] ? Yj[DD] = uD(Uj[DD]) : Yj[DD]
          }

          function SD(...DD) {
            function ED(...DD) {
              return DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16] ? Yj[DD[mV[1]]] = function(...DD) {
                for (sV(DD[mV[12]] = mV[2], DD[mV[33]] = 'PRTLkh`v:~[%*+7F}W8n"D>grp(0)cYHtudN&|@/3JQS^xOX5I6]f{zys_bGBAZo;a=?KeiUj<qClE$m!M,1V#w.492', DD[mV[20]] = "" + (DD[mV[1]] || ""), DD[mV[13]] = DD[mV[20]].length, DD[mV[18]] = [], DD[mV[15]] = mV[1], DD[-mV[80]] = mV[1], DD[mV[79]] = -mV[2]), DD[mV[47]] = mV[1]; DD[mV[47]] < DD[mV[13]]; DD[mV[47]]++)
                  if (DD[mV[41]] = DD[mV[33]].indexOf(DD[mV[20]][DD[mV[47]]]), DD[mV[41]] !== -mV[2])
                    if (DD[mV[79]] < mV[1]) DD[mV[79]] = DD[mV[41]];
                    else {
                      sV(DD[mV[79]] += DD[mV[41]] * mV[33], DD[mV[15]] |= DD[mV[79]] << DD[-mV[80]], DD[-mV[80]] += (DD[mV[79]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
                      do {
                        sV(DD[mV[18]].push(DD[mV[15]] & mV[11]), DD[mV[15]] >>= mV[3], DD[-mV[80]] -= mV[3])
                      } while (DD[-mV[80]] > mV[25]);
                      DD[mV[79]] = -mV[2]
                    } return DD[mV[79]] > -mV[2] && DD[mV[18]].push((DD[mV[15]] | DD[mV[79]] << DD[-mV[80]]) & mV[11]), TV(DD[mV[18]])
              }(Uj[DD[mV[1]]]) : Yj[DD[mV[1]]]
            }

            function aD(DD) {
              if (!DD) return -mV[2];
              const ED = aD(DD.left),
                cD = aD(DD.right),
                mD = Math.abs(ED - cD);
              if (ED === 1 / 0 || cD === 1 / 0 || mD > mV[2]) return 1 / 0;
              return Math.max(ED, cD) + mV[2]
            }
            DD[mV[12]] = mV[1], window[ED(139) + ED(mV[21]) + ED(141) + mV[81]] = {
              buildCharacterMap: function(...DD) {
                DD[mV[12]] = mV[2];
                const ED = {};
                for (let aD of DD[mV[1]].replace(/[^w]/g, "").toLowerCase()) ED[aD] = ED[aD] + mV[2] || mV[2];
                return ED
              },
              isAnagrams: function(...DD) {
                DD[mV[12]] = mV[0];
                const ED = buildCharMap(DD[mV[1]]),
                  aD = buildCharMap(DD[mV[2]]);
                for (let cD in ED)
                  if (ED[cD] !== aD[cD]) return mV[46];
                return Object.keys(ED).length !== Object.keys(aD).length ? mV[46] : mV[59]
              },
              isBalanced: function(...DD) {
                return DD[mV[12]] = mV[2], aD(DD[mV[1]]) !== 1 / 0
              },
              getHeightBalanced: aD
            }
          }
          throw DD(mV[62]) + mV[94] in vV && SD(), sV(console[yD(142)](cD), mD[yD(143)](cD, {
            [yD(144) + yD(145)]: (...DD) => (yD(146) + "w" in vV && function(...DD) {
              DD[mV[12]] = mV[1]
            }(), cV = [DD, {}], nV(function(...DD) {
              return DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16] ? Yj[DD[mV[1]]] = function(...DD) {
                for (sV(DD[mV[12]] = mV[2], DD[mV[2]] = 'MKGqlu~8(bD12OXa3W;dxz*gC#)H}ZQctoEU7v{|eFyTkpi0>%J6B.P4,$RIArLY`hN<wm@j+9nsVS_&f!]["^=5/:?', DD[mV[20]] = "" + (DD[mV[1]] || ""), DD[mV[4]] = DD[mV[20]].length, DD[mV[40]] = [], DD[mV[15]] = mV[1], DD[mV[82]] = mV[1], DD[mV[25]] = -mV[2]), DD[mV[83]] = mV[1]; DD[mV[83]] < DD[mV[4]]; DD[mV[83]]++)
                  if (DD[-mV[84]] = DD[mV[2]].indexOf(DD[mV[20]][DD[mV[83]]]), DD[-mV[84]] !== -mV[2])
                    if (DD[mV[25]] < mV[1]) DD[mV[25]] = DD[-mV[84]];
                    else {
                      sV(DD[mV[25]] += DD[-mV[84]] * mV[33], DD[mV[15]] |= DD[mV[25]] << DD[mV[82]], DD[mV[82]] += (DD[mV[25]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
                      do {
                        sV(DD[mV[40]].push(DD[mV[15]] & mV[11]), DD[mV[15]] >>= mV[3], DD[mV[82]] -= mV[3])
                      } while (DD[mV[82]] > mV[25]);
                      DD[mV[25]] = -mV[2]
                    } return DD[mV[25]] > -mV[2] && DD[mV[40]].push((DD[mV[15]] | DD[mV[25]] << DD[mV[82]]) & mV[11]), TV(DD[mV[40]])
              }(Uj[DD[mV[1]]]) : Yj[DD[mV[1]]]
            }(149)))
          })), kV
        }
        const kD = LF(9, ED[-mV[77]]),
          TD = oC[mV[89]][DD(150)](mV[40]);
        return TD[aD(151) + aD(152) + "E"](9), oC[mV[89]].concat([TD, kD])
      }, hj = (...DD) => {
        function ED(...DD) {
          return DD[mV[12]] = mV[2], typeof Yj[DD[mV[1]]] === mV[16] ? Yj[DD[mV[1]]] = function(...DD) {
            for (sV(DD[mV[12]] = mV[2], DD[-mV[90]] = 'T0RMmZ~qhVaIgD/zKN$yx!C"E#JF|OB5sHr%Qb+S*4_?(w>v2<Y&nP=i:Uj6WfpLl]kGo`1[dtA@ec.83),{;^9u}7X', DD[mV[20]] = "" + (DD[mV[1]] || ""), DD[mV[4]] = DD[mV[20]].length, DD[mV[40]] = [], DD[mV[42]] = mV[1], DD[mV[93]] = mV[1], DD[-mV[92]] = -mV[2]), DD[-mV[91]] = mV[1]; DD[-mV[91]] < DD[mV[4]]; DD[-mV[91]]++)
              if (DD[mV[41]] = DD[-mV[90]].indexOf(DD[mV[20]][DD[-mV[91]]]), DD[mV[41]] !== -mV[2])
                if (DD[-mV[92]] < mV[1]) DD[-mV[92]] = DD[mV[41]];
                else {
                  sV(DD[-mV[92]] += DD[mV[41]] * mV[33], DD[mV[42]] |= DD[-mV[92]] << DD[mV[93]], DD[mV[93]] += (DD[-mV[92]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
                  do {
                    sV(DD[mV[40]].push(DD[mV[42]] & mV[11]), DD[mV[42]] >>= mV[3], DD[mV[93]] -= mV[3])
                  } while (DD[mV[93]] > mV[25]);
                  DD[-mV[92]] = -mV[2]
                } return DD[-mV[92]] > -mV[2] && DD[mV[40]].push((DD[mV[42]] | DD[-mV[92]] << DD[mV[93]]) & mV[11]), TV(DD[mV[40]])
          }(Uj[DD[mV[1]]]) : Yj[DD[mV[1]]]
        }
        DD[mV[12]] = mV[2], ED(153) + mV[94] in vV && function() {
          var DD, ED, aD, cD = function(...ED) {
            return sV(ED[mV[12]] = mV[2], ED[mV[30]] = []), (ED[mV[1]] === mV[2] || ED[mV[1]] >= mV[40]) && DD(ED[mV[30]], [], ED[mV[1]], mV[1]), ED[mV[30]]
          };
          sV(DD = function(...cD) {
            for (cD[mV[12]] = mV[40], cD[mV[30]] = cD[mV[13]]; cD[mV[30]] < cD[mV[0]]; cD[mV[30]]++) {
              if (cD[mV[2]].length !== cD[mV[30]]) return;
              for (cD[mV[42]] = mV[1]; cD[mV[42]] < cD[mV[0]]; cD[mV[42]]++) aD(cD[mV[2]], [cD[mV[30]], cD[mV[42]]]) && (sV(cD[mV[2]].push([cD[mV[30]], cD[mV[42]]]), DD(cD[mV[1]], cD[mV[2]], cD[mV[0]], cD[mV[30]] + mV[2])), cD[mV[2]].length === cD[mV[0]] && cD[mV[1]].push(ED(cD[mV[2]])), cD[mV[2]].pop())
            }
          }, ED = function(...DD) {
            for (sV(DD[mV[12]] = mV[2], DD[-mV[95]] = [], DD[mV[20]] = DD[mV[1]].length), DD[mV[13]] = mV[1]; DD[mV[13]] < DD[mV[20]]; DD[mV[13]]++)
              for (DD[-mV[95]][DD[mV[13]]] = "", DD[mV[40]] = mV[1]; DD[mV[40]] < DD[mV[20]]; DD[mV[40]]++) DD[-mV[95]][DD[mV[13]]] += DD[mV[1]][DD[mV[13]]][mV[2]] === DD[mV[40]] ? mV[96] : mV[57];
            return DD[-mV[95]]
          }, aD = function(...DD) {
            for (sV(DD[mV[12]] = mV[0], DD[mV[0]] = DD[mV[1]].length), DD[mV[97]] = mV[1]; DD[mV[97]] < DD[mV[0]]; DD[mV[97]]++) {
              if (DD[mV[1]][DD[mV[97]]][mV[1]] === DD[mV[2]][mV[1]] || DD[mV[1]][DD[mV[97]]][mV[2]] === DD[mV[2]][mV[2]]) return mV[46];
              if (Math.abs((DD[mV[1]][DD[mV[97]]][mV[1]] - DD[mV[2]][mV[1]]) / (DD[mV[1]][DD[mV[97]]][mV[2]] - DD[mV[2]][mV[2]])) === mV[2]) return mV[46]
            }
            return mV[59]
          }, console.log(cD))
        }();
        const aD = mj(DD[mV[1]]);
        if (aD[ED(154) + ED(155)]) {
          function cD(...DD) {
            for (sV(DD[mV[12]] = mV[2], DD[-mV[98]] = 'K1;CxX*o^dsiWR%hw!EF8rl`fgpt&UQeLG"2=k#S]PNOcn3Zj[JHq/b4mV|vua>}TIB:DYA6{<975)~(z.+$_y,@0?M', DD[mV[0]] = "" + (DD[mV[1]] || ""), DD[mV[4]] = DD[mV[0]].length, DD[-mV[95]] = [], DD[mV[99]] = mV[1], DD[mV[9]] = mV[1], DD[mV[25]] = -mV[2]), DD[mV[3]] = mV[1]; DD[mV[3]] < DD[mV[4]]; DD[mV[3]]++)
              if (DD[mV[41]] = DD[-mV[98]].indexOf(DD[mV[0]][DD[mV[3]]]), DD[mV[41]] !== -mV[2])
                if (DD[mV[25]] < mV[1]) DD[mV[25]] = DD[mV[41]];
                else {
                  sV(DD[mV[25]] += DD[mV[41]] * mV[33], DD[mV[99]] |= DD[mV[25]] << DD[mV[9]], DD[mV[9]] += (DD[mV[25]] & mV[34]) > mV[35] ? mV[36] : mV[37]);
                  do {
                    sV(DD[-mV[95]].push(DD[mV[99]] & mV[11]), DD[mV[99]] >>= mV[3], DD[mV[9]] -= mV[3])
                  } while (DD[mV[9]] > mV[25]);
                  DD[mV[25]] = -mV[2]
                } return DD[mV[25]] > -mV[2] && DD[-mV[95]].push((DD[mV[99]] | DD[mV[25]] << DD[mV[9]]) & mV[11]), TV(DD[-mV[95]])
          }

          function mD(DD) {
            return typeof Yj[DD] === mV[16] ? Yj[DD] = cD(Uj[DD]) : Yj[DD]
          }

          function kD(...DD) {
            var ED;
            sV(DD[mV[12]] = mV[1], ED = function(...DD) {
              sV(DD[mV[12]] = mV[2], this.capacity = DD[mV[1]], this.length = mV[1], this.map = {}, this.head = mV[32], this.tail = mV[32])
            }, ED.prototype.get = function(DD) {
              var ED = this.map[DD];
              return ED ? (this.remove(ED), this.insert(ED.key, ED.val), ED.val) : -mV[2]
            }, ED.prototype.put = function(DD, ED) {
              this.map[DD] ? (this.remove(this.map[DD]), this.insert(DD, ED)) : this.length === this.capacity ? (this.remove(this.head), this.insert(DD, ED)) : (this.insert(DD, ED), this.length++)
            }, ED.prototype.remove = function(...DD) {
              sV(DD[mV[12]] = mV[2], DD[mV[30]] = DD[mV[1]].prev, DD[mV[20]] = DD[mV[1]].next), DD[mV[20]] && (DD[mV[20]].prev = DD[mV[30]]), DD[mV[30]] && (DD[mV[30]].next = DD[mV[20]]), this.head === DD[mV[1]] && (this.head = DD[mV[20]]), this.tail === DD[mV[1]] && (this.tail = DD[mV[30]]), delete this.map[DD[mV[1]].key]
            }, ED.prototype.insert = function(...DD) {
              sV(DD[mV[12]] = mV[0], DD[mV[30]] = new List(DD[mV[1]], DD[mV[2]]), this.tail ? (this.tail.next = DD[mV[30]], DD[mV[30]].prev = this.tail, this.tail = DD[mV[30]]) : (this.tail = DD[mV[30]], this.head = DD[mV[30]]), this.map[DD[mV[1]]] = DD[mV[30]])
            }, console.log(ED))
          }
          return mD(156) in vV && kD(),
            function(DD) {
              var ED, aD, cD, mD, kD;
              const TD = null === (ED = DD.meta) || void 0 === ED ? void 0 : ED.formatVersion;
              if (!(0, cj.h)(TD)) throw new Error(`Unsupported recording format version: ${TD}`);
              if (!Array.isArray(DD.initialChunks) || !Array.isArray(DD.ticks)) throw new Error("Recording is missing initialChunks or ticks");
              for (const nD of DD.ticks)
                if (!Array.isArray(nD.structuralEvents) || !Array.isArray(nD.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
              const vD = {
                ...DD.meta
              };
              return vD.formatVersion = 9, (0, uE.L)(vD.variation) && delete vD.variation, {
                meta: vD,
                initialChunks: DD.initialChunks.map((DD => {
                  var ED;
                  return {
                    chunkPos: DD.chunkPos,
                    rle: Wj(DD.rle),
                    sharedBlockData: null !== (ED = Pj("sharedBlockData", DD.sharedBlockData)) && void 0 !== ED ? ED : []
                  }
                })),
                ticks: DD.ticks.map(fj),
                editState: {
                  cameraKeyframes: null !== (aD = null === (cD = DD.editState) || void 0 === cD ? void 0 : cD.cameraKeyframes) && void 0 !== aD ? aD : [],
                  playbackMark: null !== (mD = null === (kD = DD.editState) || void 0 === kD ? void 0 : kD.playbackMark) && void 0 !== mD ? mD : null
                }
              }
            }(RF(aD[mV[100]])[mD(157)](aD[mD(158) + mD(159)]))
        }
        throw new uj(aD[mV[100]])
      })
    })();
    var IV = aD(837);
    const uV = {
      description: "Bloxd Replay",
      accept: {
        [RC.g]: RC.c
      }
    };

    function yV() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, IV.b)()
    }

    function SV(DD) {
      return DD instanceof DOMException && "AbortError" === DD.name
    }
    async function CV(DD) {
      if (DD && await async function(DD) {
          const ED = {
            mode: "readwrite"
          };
          return "granted" === await DD.queryPermission(ED) || "granted" === await DD.requestPermission(ED)
        }(DD)) return DD;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, RC.q)(),
          types: [uV]
        })
      } catch (ED) {
        if (SV(ED)) return null;
        throw ED
      }
    }
    async function FV(DD, ED) {
      const aD = await DD.createWritable();
      await aD.write(new Blob([ED], {
        type: RC.g
      })), await aD.close()
    }
    var jV = aD(10903);
    let VV = !1;
    async function eV(DD, ED) {
      var aD, cD;
      const {
        files: mD
      } = ED, kD = mD.replayKey();
      if (null === kD) return "none";
      if (VV) throw new Error(jV.b.saveBusy.text);
      const TD = null !== (aD = null === (cD = mD.saveRefusal) || void 0 === cD ? void 0 : cD.call(mD)) && void 0 !== aD ? aD : null;
      if (null !== TD) throw new Error(TD);
      if (!ED.pickerSupported() && !ED.downloadSupported()) throw new Error(jV.b.appCantSave.text);
      VV = !0;
      try {
        return await async function(DD, ED, aD) {
          const {
            files: cD
          } = ED, mD = () => cD.replayKey() === aD, kD = (DD, ED) => {
            mD() && cD.markSaved(DD, ED)
          };
          let TD = null;
          if (ED.pickerSupported()) {
            try {
              if (TD = await ED.chooseFile(DD ? null : cD.fileHandle()), null === TD) return "ka"
            } catch (nD) {
              ED.onFallback(nD)
            }
            if (!mD()) throw new Error(jV.b.saveClosed.text)
          }
          const vD = await cD.encode();
          if (null === vD) {
            if (null !== TD) throw new Error(jV.b.saveClosed.text);
            return "none"
          }
          if (null !== TD) try {
            return await ED.write(TD, vD), kD(TD), "written"
          } catch (nD) {
            ED.onFallback(nD)
          }
          return kD(null, ED.download(vD)), "downloaded"
        }(DD, ED, kD)
      } finally {
        VV = !1
      }
    }
    var bV = aD(43450),
      WV = aD(10901),
      wV = aD(10928),
      MV = aD(43458);
    const AV = [{
        label: "Linear",
        easing: MV.n
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: MV.h
      }, {
        label: "Ease Out",
        easing: MV.l
      }, {
        label: "Ease In Out",
        easing: MV.d
      }],
      PV = 200,
      NV = 150;

    function GV(DD) {
      const ED = DD => Number(DD.toFixed(3)).toString();
      return `cubic-bezier(${ED(DD[0])}, ${ED(DD[1])}, ${ED(DD[2])}, ${ED(DD[3])})`
    }

    function tV(DD, ED) {
      return {
        cx: 25 + DD * NV,
        cy: 25 + (1 - ED) * NV
      }
    }

    function KV(DD, ED, aD) {
      const cD = DD - aD.left,
        mD = ED - aD.top;
      return {
        x: fD.c.clamp((cD - 25) / NV, 0, 1),
        y: fD.c.clamp(1 - (mD - 25) / NV, -1, 2)
      }
    }

    function HV(DD, ED, aD, cD, mD) {
      return {
        x: (0, MV.x)(DD, aD, mD),
        y: (0, MV.x)(ED, cD, mD)
      }
    }
    const QV = (0, kD.memo)((function(DD) {
        let {
          value: ED,
          onChange: aD
        } = DD;
        const cD = (0, kD.useRef)(null),
          mD = (0, kD.useRef)(null),
          [TD, vD] = (0, kD.useState)(null),
          nD = (0, kD.useCallback)((() => {
            const DD = cD.current;
            if (!DD) return;
            const aD = DD.getContext("2d");
            if (!aD) return;
            const mD = window.devicePixelRatio || 1;
            DD.width = PV * mD, DD.height = PV * mD, aD.setTransform(mD, 0, 0, mD, 0, 0), aD.clearRect(0, 0, PV, PV), aD.fillStyle = "rgba(38, 52, 93, 0.85)", aD.fillRect(0, 0, PV, PV), aD.beginPath();
            const kD = tV(0, 0),
              vD = tV(1, 1);
            aD.moveTo(kD.cx, kD.cy), aD.lineTo(vD.cx, vD.cy), aD.strokeStyle = "rgba(164, 164, 164, 0.35)", aD.setLineDash([3, 3]), aD.stroke(), aD.setLineDash([]);
            const [nD, sD, ID, uD] = ED, yD = tV(nD, sD), SD = tV(ID, uD);
            aD.strokeStyle = "rgba(252, 211, 115, 0.55)", aD.lineWidth = 1.5, aD.beginPath(), aD.moveTo(kD.cx, kD.cy), aD.lineTo(yD.cx, yD.cy), aD.moveTo(vD.cx, vD.cy), aD.lineTo(SD.cx, SD.cy), aD.stroke(), aD.strokeStyle = "#fcd373", aD.lineWidth = 2, aD.beginPath();
            for (let ED = 0; ED <= 50; ED++) {
              const DD = HV(nD, sD, ID, uD, ED / 50),
                cD = tV(DD.x, DD.y);
              0 === ED ? aD.moveTo(cD.cx, cD.cy) : aD.lineTo(cD.cx, cD.cy)
            }
            aD.stroke();
            const CD = (DD, ED, cD) => {
              aD.beginPath(), aD.arc(DD, ED, cD ? 6 : 5, 0, 2 * Math.PI), aD.fillStyle = cD ? "#ffb914" : "#fcd373", aD.fill(), aD.strokeStyle = "#1a1f2e", aD.lineWidth = 1.5, aD.stroke()
            };
            CD(yD.cx, yD.cy, "p1" === TD), CD(SD.cx, SD.cy, "p2" === TD)
          }), [TD, ED]);
        (0, kD.useEffect)((() => {
          nD()
        }), [nD]);
        const sD = (0, kD.useCallback)(((DD, kD) => {
            const TD = cD.current,
              vD = mD.current;
            if (!TD || !vD) return;
            const nD = TD.getBoundingClientRect(),
              {
                x: sD,
                y: ID
              } = KV(DD, kD, nD);
            aD("p1" === vD ? [sD, ID, ED[2], ED[3]] : [ED[0], ED[1], sD, ID])
          }), [aD, ED]),
          ID = (0, kD.useCallback)((DD => {
            const aD = cD.current;
            if (!aD) return;
            const kD = aD.getBoundingClientRect();
            let {
              x: TD,
              y: nD
            } = KV(DD.clientX, DD.clientY, kD);
            TD = fD.c.clamp(TD, 0, 1), nD = fD.c.clamp(nD, 0, 1);
            const [ID, uD, yD, SD] = ED.map((DD => fD.c.clamp(DD, 0, 1))), CD = Math.hypot(TD - ID, nD - uD), FD = Math.hypot(TD - yD, nD - SD), jD = CD <= FD ? "p1" : "p2";
            ("p1" === jD ? CD : FD) > .12 || (mD.current = jD, vD(jD), aD.setPointerCapture(DD.pointerId), sD(DD.clientX, DD.clientY))
          }), [sD, ED]),
          yD = (0, kD.useCallback)((DD => {
            mD.current && sD(DD.clientX, DD.clientY)
          }), [sD]),
          SD = (0, kD.useCallback)((DD => {
            mD.current = null, vD(null), DD.currentTarget.hasPointerCapture(DD.pointerId) && DD.currentTarget.releasePointerCapture(DD.pointerId)
          }), []);
        return (0, uD.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, uD.jsx)("canvas", {
            ref: cD,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: PV,
              height: PV
            },
            onPointerDown: ID,
            onPointerMove: yD,
            onPointerUp: SD,
            onPointerCancel: SD
          }), (0, uD.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: GV(ED)
          })]
        })
      })),
      rV = 12;

    function qV(DD) {
      return {
        left: DD.left + DD.width / 2,
        top: DD.top - 8
      }
    }

    function BV(DD, ED) {
      const [aD, cD] = (0, kD.useState)(null);
      return (0, kD.useLayoutEffect)((() => {
        const aD = DD.current;
        if (!aD) return;
        const {
          width: mD,
          height: kD
        } = aD.getBoundingClientRect();
        cD(function(DD, ED, aD) {
          const cD = window.innerWidth,
            mD = window.innerHeight,
            kD = ED / 2;
          let TD = DD.left + DD.width / 2;
          TD = Math.max(rV + kD, Math.min(TD, cD - rV - kD));
          const vD = DD.top - 8 - rV,
            nD = mD - DD.bottom - 8 - rV,
            sD = vD < aD && nD >= vD;
          let ID;
          sD ? (ID = DD.bottom + 8, ID + aD > mD - rV && (ID = mD - rV - aD), ID = Math.max(rV, ID)) : (ID = DD.top - 8, ID - aD < rV && (ID = rV + aD));
          return {
            left: TD,
            top: ID,
            placeBelow: sD
          }
        }(ED, mD, kD))
      }), [ED, DD]), aD
    }

    function JV(DD, ED, aD) {
      (0, kD.useEffect)((() => (0, XI.c)("pointerdown", (cD => {
        var mD, kD;
        const TD = cD.target;
        TD instanceof Node && (null !== (mD = DD.current) && void 0 !== mD && mD.contains(TD) || null !== aD && void 0 !== aD && null !== (kD = aD.current) && void 0 !== kD && kD.contains(TD) || (0, na.l)(TD) || ED())
      }))), [aD, ED, DD])
    }

    function RV(DD) {
      let {
        label: ED,
        value: aD,
        onChange: cD
      } = DD;
      return (0, uD.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, uD.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: ED
        }), (0, uD.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((DD, ED) => (0, uD.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, uD.jsx)("span", {
              children: DD
            }), (0, uD.jsx)("input", {
              type: "number",
              step: "any",
              value: aD[ED],
              onChange: DD => {
                const mD = Number.parseFloat(DD.target.value);
                if (Number.isNaN(mD)) return;
                const kD = [aD[0], aD[1], aD[2]];
                kD[ED] = mD, cD(kD)
              }
            })]
          }, DD)))
        })]
      })
    }
    const XV = (0, kD.memo)((function(DD) {
        var ED, aD, cD;
        let {
          keyframe: mD,
          anchor: TD,
          hasOutgoingSegment: nD,
          onClose: sD,
          onApply: ID,
          onDelete: yD,
          onUseCurrentCamera: SD
        } = DD;
        const CD = (0, kD.useRef)(null),
          FD = BV(CD, TD.rect),
          [jD, VD] = (0, kD.useState)((() => [mD.position[0], mD.position[1], mD.position[2]])),
          [eD, bD] = (0, kD.useState)((() => [mD.direction[0], mD.direction[1], mD.direction[2]])),
          [WD, wD] = (0, kD.useState)((() => mD.easing));
        (0, kD.useEffect)((() => {
          VD([mD.position[0], mD.position[1], mD.position[2]]), bD([mD.direction[0], mD.direction[1], mD.direction[2]]), wD(mD.easing)
        }), [mD]), JV(CD, sD);
        const MD = (0, kD.useCallback)((() => {
            ID({
              My: mD.My,
              position: jD,
              direction: eD,
              easing: WD
            }), sD()
          }), [eD, WD, mD.My, ID, sD, jD]),
          AD = (0, kD.useCallback)((() => {
            yD(mD.My), sD()
          }), [mD.My, yD, sD]),
          PD = (0, kD.useCallback)((() => {
            const DD = SD();
            DD && (VD([DD.position[0], DD.position[1], DD.position[2]]), bD([DD.direction[0], DD.direction[1], DD.direction[2]]))
          }), [SD]),
          ND = qV(TD.rect);
        return (0, uD.jsxs)(tm.c, {
          level: 3,
          ref: CD,
          className: vD()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (ED = null === FD || void 0 === FD ? void 0 : FD.placeBelow) && void 0 !== ED && ED,
            Positioned: null !== FD
          }),
          style: {
            left: `${null!==(aD=null===FD||void 0===FD?void 0:FD.left)&&void 0!==aD?aD:ND.left}px`,
            top: `${null!==(cD=null===FD||void 0===FD?void 0:FD.top)&&void 0!==cD?cD:ND.top}px`
          },
          onPointerDown: DD => {
            DD.stopPropagation()
          },
          children: [(0, uD.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, uD.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, uD.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", TD.My]
            })]
          }), (0, uD.jsx)(RV, {
            label: "Position",
            value: jD,
            onChange: VD
          }), (0, uD.jsx)(RV, {
            label: "Direction",
            value: eD,
            onChange: bD
          }), nD && (0, uD.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, uD.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, uD.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: AV.map((DD => {
                const ED = (aD = WD, cD = DD.easing, aD[0] === cD[0] && aD[1] === cD[1] && aD[2] === cD[2] && aD[3] === cD[3]);
                var aD, cD;
                return (0, uD.jsx)(Hm.Y, {
                  className: vD()("ReplayKeyframePopoverPreset", {
                    Active: ED
                  }),
                  onClick: () => {
                    wD(DD.easing)
                  },
                  children: DD.label
                }, DD.label)
              }))
            }), (0, uD.jsx)(QV, {
              value: WD,
              onChange: wD
            })]
          }), (0, uD.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, uD.jsx)(Hm.h, {
              className: "ReplayViewerCompactButton",
              onClick: PD,
              children: "Use current view"
            }), (0, uD.jsx)(Hm.m, {
              className: "ReplayViewerCompactButton",
              onClick: MD,
              children: "Apply"
            }), (0, uD.jsx)(Hm.R, {
              className: "ReplayViewerCompactButton",
              onClick: AD,
              children: "Delete"
            })]
          })]
        })
      })),
      oV = (0, kD.memo)((function(DD) {
        var ED, aD, cD;
        let {
          anchor: mD,
          hasPlaybackMark: TD,
          onClose: nD,
          onMark: sD,
          onZoom: ID,
          onCrop: yD,
          onDeleteKeyframes: SD,
          onClearMark: CD
        } = DD;
        const FD = (0, kD.useRef)(null),
          jD = BV(FD, mD.rect),
          VD = qV(mD.rect),
          eD = {
            startTick: mD.startTick,
            endTick: mD.endTick
          },
          bD = mD.endTick > mD.startTick;
        return JV(FD, nD), (0, uD.jsx)(tm.c, {
          level: 3,
          ref: FD,
          className: vD()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (ED = null === jD || void 0 === jD ? void 0 : jD.placeBelow) && void 0 !== ED && ED,
            Positioned: null !== jD
          }),
          style: {
            left: `${null!==(aD=null===jD||void 0===jD?void 0:jD.left)&&void 0!==aD?aD:VD.left}px`,
            top: `${null!==(cD=null===jD||void 0===jD?void 0:jD.top)&&void 0!==cD?cD:VD.top}px`
          },
          onPointerDown: DD => {
            DD.stopPropagation()
          },
          children: (0, uD.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, uD.jsx)(Hm.m, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                sD(eD)
              },
              disabled: !bD,
              children: (0, uD.jsx)("span", {
                children: " Play range "
              })
            }), (0, uD.jsx)(Hm.h, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                ID(eD)
              },
              children: (0, uD.jsx)("span", {
                children: " Zoom "
              })
            }), (0, uD.jsx)(Hm.Y, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                yD(eD)
              },
              disabled: !bD,
              children: (0, uD.jsx)("span", {
                children: " Crop "
              })
            }), (0, uD.jsx)(Hm.Y, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                SD(eD)
              },
              children: (0, uD.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), TD && (0, uD.jsx)(Hm.Y, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                CD()
              },
              children: (0, uD.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var LV = aD(5867);

    function xV(DD) {
      DD.stopPropagation()
    }

    function iV(DD) {
      let {
        cluster: ED,
        py: aD,
        onSeek: cD
      } = DD;
      const [mD] = ED.markers, kD = ED.markers.length, TD = ED.markers.every((DD => DD.tone === mD.tone));
      return (0, uD.jsx)(Un.d, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, uD.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: ED.markers.map(((DD, ED) => (0, uD.jsxs)("div", {
            children: [(0, uD.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: (0, wV.p)(DD.My, aD)
            }), " ", DD.label]
          }, ED)))
        }),
        children: (0, uD.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": TD ? mD.tone : "neutral",
          style: {
            left: `${ED.left}%`
          },
          onPointerDown: xV,
          onClick: () => {
            cD(mD.My)
          },
          "aria-label": 1 === kD ? mD.label : `${kD} moments, the first: ${mD.label}`,
          children: 1 === kD ? (0, uD.jsx)(JD.e, {
            name: mD.icon
          }) : kD
        })
      })
    }
    const zV = (0, kD.memo)((function(DD) {
        let {
          moments: ED,
          viewStart: aD,
          viewEnd: cD,
          py: mD,
          onSeekMoment: TD
        } = DD;
        const vD = (0, kD.useRef)(null),
          [nD, sD] = (0, kD.useState)({
            track: 0,
            marker: 0
          });
        (0, kD.useEffect)((() => {
          const DD = vD.current,
            ED = () => {
              sD({
                track: DD.clientWidth,
                marker: parseFloat(getComputedStyle(DD).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            aD = new ResizeObserver(ED);
          aD.observe(DD), window.addEventListener("resize", ED);
          const cD = window.matchMedia("(pointer: coarse)");
          return cD.addEventListener("change", ED), () => {
            aD.disconnect(), window.removeEventListener("resize", ED), cD.removeEventListener("change", ED)
          }
        }), []);
        const ID = (0, kD.useMemo)((() => nD.track > 0 ? function(DD, ED, aD, cD, mD) {
          const kD = [];
          for (const TD of DD) {
            const DD = (0, wV.Q)(TD.My, ED, aD),
              vD = kD[kD.length - 1];
            void 0 !== vD && (DD - vD.left) / 100 * cD < mD ? vD.markers.push(TD) : kD.push({
              left: DD,
              markers: [TD]
            })
          }
          return kD.flatMap((DD => {
            const cD = DD.markers.filter((DD => DD.My >= ED)),
              mD = 0 === cD.length ? -1 : (0, wV.Q)(cD[0].My, ED, aD);
            return mD >= 0 && mD <= 100 ? [{
              left: mD,
              markers: cD
            }] : []
          }))
        }(ED.markers, aD, cD, nD.track, nD.marker) : []), [ED.markers, cD, aD, nD]);
        return (0, uD.jsx)("div", {
          ref: vD,
          className: "ReplayTimelineMoments",
          children: ID.map((DD => (0, uD.jsx)(iV, {
            cluster: DD,
            py: mD,
            onSeek: TD
          }, DD.markers[0].My)))
        })
      })),
      fV = (0, kD.memo)((function(DD) {
        let {
          moments: ED
        } = DD;
        return null === ED.followed ? null : (0, uD.jsx)(LV.c, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, uD.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: ED.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: ED.scope,
          onChange: ED.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      lV = (0, kD.memo)((function(DD) {
        var ED, aD;
        let {
          maxTick: cD,
          displayTick: mD,
          py: TD,
          cameraKeyframes: nD,
          playbackMark: sD,
          moments: ID,
          onSeek: yD,
          onPause: SD,
          onScrubTickChange: CD,
          onMoveCameraKeyframe: FD,
          onUpdateCameraKeyframe: jD,
          onDeleteCameraKeyframe: VD,
          onUseCurrentCamera: eD,
          onMarkRange: bD,
          onCropRange: WD,
          onDeleteKeyframesInRange: wD,
          onClearMark: MD,
          zoomLevel: AD,
          onZoomLevelChange: PD
        } = DD;
        const ND = (0, kD.useRef)(null),
          GD = (0, kD.useRef)(null),
          tD = (0, kD.useRef)(!1),
          KD = (0, kD.useRef)(!1),
          HD = (0, kD.useRef)(AD),
          QD = (0, kD.useRef)(null),
          rD = (0, kD.useRef)(null),
          qD = (0, kD.useRef)(null),
          BD = (0, kD.useRef)(null),
          [JD, RD] = (0, kD.useState)(null),
          [XD, oD] = (0, kD.useState)(mD),
          [LD, xD] = (0, kD.useState)(null),
          [iD, zD] = (0, kD.useState)(null),
          [fD, lD] = (0, kD.useState)(null),
          [hD, YD] = (0, kD.useState)(null),
          UD = (0, kD.useMemo)((() => nD.map((DD => DD.My))), [nD]),
          pD = null !== JD && void 0 !== JD ? JD : mD,
          {
            viewStart: gD,
            viewEnd: ZD
          } = (0, kD.useMemo)((() => (0, wV.m)({
            maxTick: cD,
            zoomLevel: AD,
            centerTick: XD
          })), [cD, AD, XD]);
        (0, kD.useEffect)((() => {
          if (null !== JD || null !== rD.current || null !== qD.current || null !== BD.current) return;
          if (tD.current) return void(tD.current = !1);
          if (KD.current) return void(KD.current = !1);
          const DD = HD.current !== AD;
          HD.current = AD, DD && oD(mD)
        }), [AD, mD, JD]);
        const OD = (0, kD.useCallback)((DD => {
            let ED = (0, wV.i)(DD, cD);
            return sD && (ED = Math.max(sD.inTick, Math.min(ED, sD.outTick))), ED
          }), [cD, sD]),
          dD = (0, kD.useCallback)((DD => {
            var ED;
            const aD = (0, wV.I)(DD, TD, sD, null !== (ED = null === ID || void 0 === ID ? void 0 : ID.gameMark) && void 0 !== ED ? ED : null);
            aD.clearMark && MD(), aD.pastMark ? (SD(), yD(aD.My, {
              ignorePlaybackMark: !0
            })) : yD(aD.My)
          }), [null === ID || void 0 === ID ? void 0 : ID.gameMark, MD, SD, yD, sD, TD]),
          DE = (0, kD.useCallback)(((DD, ED) => {
            const aD = OD(DD);
            yD(aD), ED && oD(aD)
          }), [OD, yD]),
          EE = (0, kD.useCallback)(((DD, ED) => {
            const aD = OD(DD);
            RD(aD), CD(aD), DE(aD, ED)
          }), [OD, DE, CD]),
          aE = (0, kD.useCallback)((() => {
            RD((DD => (null !== DD && oD(DD), null))), CD(null)
          }), [CD]),
          cE = (0, kD.useCallback)((() => {
            lD(null), YD(null)
          }), []),
          mE = (0, kD.useCallback)((DD => {
            const ED = ND.current;
            if (!ED) return 0;
            const aD = (0, wV.v)(DD, ED);
            return (0, wV.i)((0, wV.E)(aD, gD, ZD), cD)
          }), [cD, ZD, gD]),
          kE = (0, kD.useCallback)((DD => {
            const ED = GD.current;
            if (!ED) return 0;
            const aD = (0, wV.v)(DD, ED);
            return (0, wV.i)((0, wV.E)(aD, 0, cD), cD)
          }), [cD]),
          TE = (0, kD.useMemo)((() => {
            if (!LD) return [...UD];
            const DD = UD.filter((DD => DD !== LD.fromTick));
            return DD.push(LD.previewTick), DD.sort(((DD, ED) => DD - ED)), DD
          }), [UD, LD]),
          vE = (0, kD.useMemo)((() => {
            var DD;
            return iD && null !== (DD = nD.find((DD => DD.My === iD.My))) && void 0 !== DD ? DD : null
          }), [nD, iD]),
          nE = (0, kD.useMemo)((() => !!vE && nD.some((DD => DD.My > vE.My))), [nD, vE]);
        (0, kD.useEffect)((() => {
          iD && !vE && zD(null)
        }), [iD, vE]), (0, kD.useEffect)((() => {
          if (!hD) return () => {};
          const DD = DD => {
            "Escape" === DD.key && cE()
          };
          return window.addEventListener("keydown", DD), () => {
            window.removeEventListener("keydown", DD)
          }
        }), [cE, hD]);
        const sE = (0, kD.useCallback)(((DD, ED) => {
            cE(), SD(), yD(DD, {
              ignorePlaybackMark: !0
            }), zD({
              My: DD,
              rect: ED.getBoundingClientRect()
            })
          }), [cE, SD, yD]),
          IE = (0, kD.useCallback)(((DD, ED) => aD => {
            0 === aD.button && (aD.stopPropagation(), zD(null), cE(), SD(), QD.current = {
              fromTick: DD,
              startX: aD.clientX,
              startY: aD.clientY,
              didDrag: !1,
              track: ED
            }, xD({
              fromTick: DD,
              previewTick: DD,
              track: ED
            }), aD.currentTarget.setPointerCapture(aD.pointerId))
          }), [cE, SD]),
          uE = (0, kD.useCallback)((DD => {
            if (!LD) return;
            DD.stopPropagation();
            const ED = QD.current;
            if (ED && !ED.didDrag) {
              const aD = DD.clientX - ED.startX,
                cD = DD.clientY - ED.startY;
              Math.hypot(aD, cD) > wV.e && (ED.didDrag = !0, (0, PE.x)())
            }
            const aD = "detail" === LD.track ? mE(DD.clientX) : kE(DD.clientX);
            aD !== LD.previewTick && xD({
              ...LD,
              previewTick: aD
            })
          }), [LD, mE, kE]),
          yE = (0, kD.useCallback)((DD => {
            if (!LD) return;
            DD.stopPropagation();
            const ED = QD.current,
              aD = "detail" === LD.track ? mE(DD.clientX) : kE(DD.clientX);
            ED && !ED.didDrag ? sE(ED.fromTick, DD.currentTarget) : aD !== LD.fromTick && FD(LD.fromTick, aD), xD(null), QD.current = null, DD.currentTarget.releasePointerCapture(DD.pointerId)
          }), [LD, FD, sE, mE, kE]),
          SE = (0, kD.useCallback)((DD => {
            if (0 !== DD.button) return;
            zD(null), SD();
            const ED = mE(DD.clientX);
            rD.current = {
              pointerId: DD.pointerId,
              startX: DD.clientX,
              startY: DD.clientY,
              startTick: ED,
              currentTick: ED,
              didSelect: !1
            }, lD(null), YD(null), DD.currentTarget.setPointerCapture(DD.pointerId)
          }), [SD, mE]),
          CE = (0, kD.useCallback)((DD => {
            const ED = rD.current;
            if (!ED || ED.pointerId !== DD.pointerId) return;
            const aD = mE(DD.clientX);
            if (ED.currentTick = aD, !ED.didSelect) {
              const aD = DD.clientX - ED.startX,
                cD = DD.clientY - ED.startY;
              if (Math.hypot(aD, cD) <= wV.e) return;
              ED.didSelect = !0
            }
            const cD = Math.min(ED.startTick, aD),
              mD = Math.max(ED.startTick, aD);
            lD({
              startTick: cD,
              endTick: mD
            })
          }), [mE]),
          FE = (0, kD.useCallback)((DD => {
            const ED = rD.current;
            if (!ED || ED.pointerId !== DD.pointerId) return;
            if (rD.current = null, DD.currentTarget.releasePointerCapture(DD.pointerId), !ED.didSelect) return cE(), void DE(ED.startTick, !0);
            const aD = mE(DD.clientX),
              cD = Math.min(ED.startTick, aD),
              mD = Math.max(ED.startTick, aD),
              kD = {
                startTick: cD,
                endTick: mD
              };
            lD(kD);
            const TD = ND.current;
            if (!TD) return;
            const vD = TD.getBoundingClientRect(),
              nD = (0, wV.Q)(cD, gD, ZD) / 100,
              sD = (0, wV.Q)(mD, gD, ZD) / 100,
              ID = vD.left + nD * vD.width,
              uD = vD.left + sD * vD.width;
            YD({
              ...kD,
              rect: new DOMRect(ID, vD.top, Math.max(uD - ID, 1), vD.height)
            })
          }), [cE, DE, mE, ZD, gD]),
          jE = (0, kD.useCallback)((DD => ED => {
            if (0 !== ED.button) return;
            ED.stopPropagation(), zD(null), cE(), SD(), qD.current = {
              pointerId: ED.pointerId,
              track: DD
            }, ED.currentTarget.setPointerCapture(ED.pointerId);
            const aD = "detail" === DD ? mE(ED.clientX) : kE(ED.clientX);
            EE(aD, !1)
          }), [cE, SD, EE, mE, kE]),
          VE = (0, kD.useCallback)((DD => {
            const ED = qD.current;
            if (!ED || ED.pointerId !== DD.pointerId) return;
            DD.stopPropagation();
            const aD = "detail" === ED.track ? mE(DD.clientX) : kE(DD.clientX);
            EE(aD, !1)
          }), [EE, mE, kE]),
          eE = (0, kD.useCallback)((DD => {
            const ED = qD.current;
            ED && ED.pointerId === DD.pointerId && (DD.stopPropagation(), qD.current = null, DD.currentTarget.releasePointerCapture(DD.pointerId), aE())
          }), [aE]),
          bE = (0, kD.useCallback)((DD => {
            0 === DD.button && (cE(), SD(), BD.current = {
              pointerId: DD.pointerId
            }, DD.currentTarget.setPointerCapture(DD.pointerId), EE(kE(DD.clientX), !0))
          }), [cE, SD, EE, kE]),
          WE = (0, kD.useCallback)((DD => {
            const ED = BD.current;
            ED && ED.pointerId === DD.pointerId && EE(kE(DD.clientX), !0)
          }), [EE, kE]),
          wE = (0, kD.useCallback)((DD => {
            const ED = BD.current;
            ED && ED.pointerId === DD.pointerId && (BD.current = null, DD.currentTarget.releasePointerCapture(DD.pointerId), aE())
          }), [aE]),
          ME = (0, kD.useCallback)((DD => {
            const ED = Math.max(1, DD.endTick - DD.startTick + 1),
              aD = cD + 1,
              mD = aD / ED,
              kD = Math.max(1, Math.ceil(aD / mD)),
              TD = DD.startTick + Math.floor((kD - 1) / 2);
            KD.current = !0, HD.current = mD, oD((0, wV.i)(TD, cD)), PD(mD), cE()
          }), [cE, cD, PD]),
          AE = (0, kD.useCallback)((DD => {
            bD(DD), cE()
          }), [cE, bD]),
          NE = (0, kD.useCallback)((DD => {
            WD(DD), cE()
          }), [cE, WD]),
          GE = (0, kD.useCallback)((DD => {
            wD(DD), cE()
          }), [cE, wD]),
          tE = (0, kD.useCallback)((() => {
            MD(), cE()
          }), [cE, MD]);
        (0, kD.useEffect)((() => {
          const DD = ND.current;
          if (!DD) return () => {};
          const ED = ED => {
            ED.preventDefault();
            const aD = (0, wV.v)(ED.clientX, DD),
              mD = (0, wV.i)((0, wV.E)(aD, gD, ZD), cD),
              kD = ED.deltaY < 0 ? "in" : "out",
              TD = (0, wV.M)(AD, kD);
            TD !== AD && (tD.current = !0, oD(mD), PD(TD))
          };
          return DD.addEventListener("wheel", ED, {
            passive: !1
          }), () => {
            DD.removeEventListener("wheel", ED)
          }
        }), [cD, PD, ZD, gD, AD]);
        const KE = (0, wV.Q)(pD, gD, ZD),
          HE = (0, wV.B)(pD, cD),
          QE = (0, wV.B)(gD, cD),
          rE = cD > 0 ? (0, wV.B)(ZD, cD) : 100,
          qE = null !== sD,
          BE = null !== (ED = null === sD || void 0 === sD ? void 0 : sD.inTick) && void 0 !== ED ? ED : 0,
          JE = null !== (aD = null === sD || void 0 === sD ? void 0 : sD.outTick) && void 0 !== aD ? aD : cD,
          RE = (0, wV.B)(BE, cD),
          XE = Math.max((0, wV.B)(JE, cD) - RE, 0),
          oE = (0, wV.Q)(Math.max(BE, gD), gD, ZD),
          LE = (0, wV.Q)(Math.min(JE, ZD), gD, ZD),
          xE = Math.max(LE - oE, 0),
          iE = qE && JE >= gD && BE <= ZD,
          zE = (0, wV.Q)(BE, gD, ZD),
          fE = (0, wV.Q)(JE, gD, ZD),
          lE = qE && BE >= gD && BE <= ZD,
          hE = qE && JE >= gD && JE <= ZD,
          YE = (0, wV.B)(BE, cD),
          UE = (0, wV.B)(JE, cD),
          pE = null !== fD && void 0 !== fD ? fD : hD ? {
            startTick: hD.startTick,
            endTick: hD.endTick
          } : null,
          gE = pE ? (0, wV.Q)(Math.max(pE.startTick, gD), gD, ZD) : 0,
          ZE = pE ? (0, wV.Q)(Math.min(pE.endTick, ZD), gD, ZD) : 0,
          OE = Math.max(ZE - gE, 0),
          dE = null !== pE && pE.endTick >= gD && pE.startTick <= ZD,
          Da = (0, kD.useMemo)((() => (0, wV.x)(0, cD, TD)), [cD, TD]),
          Ea = (0, kD.useMemo)((() => (0, wV.x)(gD, ZD, TD)), [gD, ZD, TD]),
          aa = (0, kD.useMemo)((() => TE.filter((DD => DD >= gD && DD <= ZD))), [TE, ZD, gD]),
          ca = (0, kD.useCallback)(((DD, ED, aD) => {
            const mD = "detail" === ED ? (0, wV.Q)(DD, gD, ZD) : (0, wV.B)(DD, cD),
              kD = null !== LD && aD === LD.fromTick,
              TD = null !== iD && iD.My === aD;
            return (0, uD.jsx)("button", {
              type: "button",
              className: vD()("ReplayTimelineCameraKeyframeMarker", "detail" === ED ? "Detail" : "Overview", {
                Dragging: kD,
                Selected: TD
              }),
              style: {
                left: `${mD}%`
              },
              onPointerDown: IE(aD, ED),
              onPointerMove: uE,
              onPointerUp: yE,
              onPointerCancel: yE,
              "aria-label": `Camera keyframe at tick ${aD}`
            }, `cam-${ED}-${aD}`)
          }), [IE, iD, yE, LD, cD, uE, ZD, gD]),
          ma = (0, kD.useCallback)((DD => LD && DD === LD.previewTick ? LD.fromTick : DD), [LD]);
        return cD <= 0 ? null : (0, uD.jsxs)("div", {
          className: "ReplayTimeline",
          children: [iD && vE && (0, Wy.createPortal)((0, uD.jsx)(XV, {
            keyframe: vE,
            anchor: iD,
            hasOutgoingSegment: nE,
            onClose: () => {
              zD(null)
            },
            onApply: jD,
            onDelete: VD,
            onUseCurrentCamera: eD
          }), (0, TC.d)()), hD && (0, Wy.createPortal)((0, uD.jsx)(oV, {
            anchor: hD,
            hasPlaybackMark: qE,
            onClose: cE,
            onMark: AE,
            onZoom: ME,
            onCrop: NE,
            onDeleteKeyframes: GE,
            onClearMark: tE
          }), (0, TC.d)()), (0, uD.jsxs)("div", {
            className: vD()("ReplayTimelineOverviewSection", {
              Hidden: AD <= 1
            }),
            children: [(0, uD.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, uD.jsxs)("div", {
              ref: GD,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: bE,
              onPointerMove: WE,
              onPointerUp: wE,
              onPointerCancel: wE,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": cD,
              "aria-valuenow": pD,
              tabIndex: 0,
              children: [Da.map((DD => {
                const ED = (0, wV.B)(DD, cD);
                return (0, uD.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${ED}%`
                  }
                }, DD)
              })), qE && (0, uD.jsxs)(uD.Fragment, {
                children: [(0, uD.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${RE}%`,
                    width: `${XE}%`
                  }
                }), (0, uD.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${YE}%`
                  },
                  "aria-hidden": !0
                }), (0, uD.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${UE}%`
                  },
                  "aria-hidden": !0
                })]
              }), TE.map((DD => ca(DD, "overview", ma(DD)))), (0, uD.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${QE}%`,
                  width: `${Math.max(rE-QE,.5)}%`
                }
              }), (0, uD.jsx)("button", {
                type: "button",
                className: vD()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== JD
                }),
                "data-click-sound": "off",
                style: {
                  left: `${HE}%`
                },
                onPointerDown: jE("overview"),
                onPointerMove: VE,
                onPointerUp: eE,
                onPointerCancel: eE,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, uD.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, uD.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, uD.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), ID && (0, uD.jsx)(fV, {
                moments: ID
              }), (0, uD.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [(0, wV.p)(gD, TD), " \u2013 ", (0, wV.p)(ZD, TD), AD > 1 && (0, uD.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: (0, wV.s)(AD)
                })]
              })]
            }), (0, uD.jsxs)("div", {
              ref: ND,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: SE,
              onPointerMove: CE,
              onPointerUp: FE,
              onPointerCancel: FE,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": gD,
              "aria-valuemax": ZD,
              "aria-valuenow": pD,
              tabIndex: 0,
              children: [Ea.map((DD => {
                const ED = (0, wV.Q)(DD, gD, ZD);
                return (0, uD.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${ED}%`
                  }
                }, DD)
              })), iE && (0, uD.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${oE}%`,
                  width: `${xE}%`
                }
              }), lE && (0, uD.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${zE}%`
                },
                "aria-label": `Play range start at tick ${BE}`
              }), hE && (0, uD.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${fE}%`
                },
                "aria-label": `Play range end at tick ${JE}`
              }), dE && pE && (0, uD.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${gE}%`,
                  width: `${OE}%`
                }
              }), ID && (0, uD.jsx)(zV, {
                moments: ID,
                viewStart: gD,
                viewEnd: ZD,
                py: TD,
                onSeekMoment: dD
              }), aa.map((DD => ca(DD, "detail", ma(DD)))), (0, uD.jsx)("button", {
                type: "button",
                className: vD()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== JD
                }),
                "data-click-sound": "off",
                style: {
                  left: `${KE}%`
                },
                onPointerDown: jE("detail"),
                onPointerMove: VE,
                onPointerUp: eE,
                onPointerCancel: eE,
                "aria-label": "Scrub playhead"
              })]
            }), (0, uD.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, uD.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var hV = aD(10913);
    const YV = (0, kD.memo)((function(DD) {
      let {
        enabled: ED
      } = DD;
      const aD = (0, kD.useRef)(!1),
        cD = (0, kD.useRef)(null),
        [mD, TD] = (0, kD.useState)(!1),
        nD = (0, kD.useCallback)((DD => {
          ED && 0 === DD.button && (aD.current = !0, TD(!0), cD.current = {
            x: DD.clientX,
            y: DD.clientY
          }, DD.currentTarget.setPointerCapture(DD.pointerId))
        }), [ED]),
        sD = (0, kD.useCallback)((DD => {
          if (!ED || !aD.current || !cD.current) return;
          const mD = DD.clientX - cD.current.x,
            kD = DD.clientY - cD.current.y;
          cD.current = {
            x: DD.clientX,
            y: DD.clientY
          }, CD.gameBridge.send("dragReplayCamera", {
            dx: mD,
            dy: kD
          })
        }), [ED]),
        ID = (0, kD.useCallback)((DD => {
          aD.current && (aD.current = !1, TD(!1), cD.current = null, DD.currentTarget.releasePointerCapture(DD.pointerId))
        }), []);
      return ED ? (0, uD.jsx)("div", {
        className: vD()("ReplayViewerCameraDragSurface", {
          Dragging: mD
        }),
        onPointerDown: nD,
        onPointerMove: sD,
        onPointerUp: ID,
        onPointerCancel: ID,
        "aria-hidden": !0
      }) : null
    }));
    var UV = aD(7336),
      pV = aD(7333),
      gV = aD(7544);
    const ZV = (0, kD.memo)((function(DD) {
        var ED, aD, cD;
        let {
          anchorRect: mD,
          anchorRef: TD,
          onClose: nD
        } = DD;
        const ID = (0, kD.useRef)(null),
          yD = BV(ID, mD),
          [SD, CD] = (0, kD.useState)(pV.c),
          FD = (0, kD.useMemo)((() => Object.values(SD).every((DD => DD))), [SD]);
        (0, sD.e)("replayViewer|uiVisibilityChanged", (() => {
          CD((0, pV.c)())
        })), JV(ID, nD, TD);
        const jD = (0, kD.useCallback)(((DD, ED) => {
            (0, pV.k)(DD, ED), CD((0, pV.c)())
          }), []),
          VD = (0, kD.useCallback)((DD => {
            for (const {
                group: ED
              }
              of UV.f)(0, pV.k)(ED, DD);
            CD((0, pV.c)())
          }), []),
          eD = qV(mD);
        return (0, Wy.createPortal)((0, uD.jsxs)(tm.c, {
          level: 3,
          ref: ID,
          className: vD()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (ED = null === yD || void 0 === yD ? void 0 : yD.placeBelow) && void 0 !== ED && ED,
            Positioned: null !== yD
          }),
          style: {
            left: `${null!==(aD=null===yD||void 0===yD?void 0:yD.left)&&void 0!==aD?aD:eD.left}px`,
            top: `${null!==(cD=null===yD||void 0===yD?void 0:yD.top)&&void 0!==cD?cD:eD.top}px`
          },
          onPointerDown: DD => {
            DD.stopPropagation()
          },
          children: [(0, uD.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, uD.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, uD.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, uD.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, uD.jsx)(gV.d, {
                checked: FD,
                onChange: DD => {
                  VD(DD.target.checked)
                }
              }), (0, uD.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), UV.f.map((DD => {
              let {
                group: ED,
                label: aD
              } = DD;
              return (0, uD.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, uD.jsx)(gV.d, {
                  checked: SD[ED],
                  onChange: DD => {
                    jD(ED, DD.target.checked)
                  }
                }), (0, uD.jsx)("span", {
                  children: aD
                })]
              }, ED)
            }))]
          })]
        }), (0, TC.d)())
      })),
      OV = (0, kD.memo)((function(DD) {
        let {
          disabled: ED
        } = DD;
        const aD = (0, kD.useRef)(null),
          [cD, mD] = (0, kD.useState)(!1),
          [TD, vD] = (0, kD.useState)(null),
          nD = (0, kD.useCallback)((() => {
            aD.current && (vD(aD.current.getBoundingClientRect()), mD((DD => !DD)))
          }), []),
          sD = (0, kD.useCallback)((() => {
            mD(!1)
          }), []);
        return (0, uD.jsxs)(uD.Fragment, {
          children: [(0, uD.jsx)("div", {
            ref: aD,
            children: (0, uD.jsx)(Hm.h, {
              className: "ReplayViewerActionButton",
              onClick: nD,
              disabled: ED,
              children: (0, uD.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), cD && TD && (0, uD.jsx)(ZV, {
            anchorRect: TD,
            anchorRef: aD,
            onClose: sD
          })]
        })
      })),
      dV = ["freeCamUp", "freeCamDown"];

    function De(DD, ED) {
      CD.gameBridge.send("holdReplayFreecamVertical", {
        action: DD,
        held: ED
      })
    }
    const Ee = (0, kD.memo)((function() {
      (0, kD.useEffect)((() => () => {
        ! function() {
          CD.gameBridge.send("moveReplayFreecam", null);
          for (const DD of dV) De(DD, !1)
        }()
      }), []);
      const DD = (0, kD.useCallback)((DD => {
          CD.gameBridge.send("moveReplayFreecam", DD)
        }), []),
        ED = (0, kD.useCallback)((DD => ({
          onTouchStart: ED => {
            ED.preventDefault(), ED.stopPropagation(), De(DD, !0)
          },
          onTouchEnd: ED => {
            ED.preventDefault(), ED.stopPropagation(), De(DD, !1)
          },
          onTouchCancel: ED => {
            ED.preventDefault(), ED.stopPropagation(), De(DD, !1)
          }
        })), []);
      return (0, uD.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, uD.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, uD.jsx)(bc, {
            onMove: DD,
            mode: "pinned"
          })
        }), (0, uD.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, uD.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam up",
            ...ED("freeCamUp"),
            children: (0, uD.jsx)(JD.e, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, uD.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam down",
            ...ED("freeCamDown"),
            children: (0, uD.jsx)(JD.e, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var ae = aD(6761),
      ce = aD(40297),
      me = aD(10897),
      ke = aD(10935),
      Te = aD(10939),
      ve = aD(43035);
    const ne = [];
    let se = !1;
    const Ie = (0, kD.memo)((function() {
        const DD = (0, HE.q)(),
          {
            gameState: ED
          } = (0, bD.n)(["gameState"]),
          aD = "inGame" === ED;
        return (0, YD.e)("replayViewerRequested", (DD => {
          (0, HE.m)("toggle" === DD ? !(0, HE.g)() : "open" === DD)
        })), (0, kD.useEffect)((() => {
          if (!aD) return;
          const DD = (0, WV.m)(),
            ED = null !== DD || (0, bV.e)(),
            cD = ED && !se;
          se = !0, ED && HE.i.set(!0), cD && (0, ve.g)(), (0, bV.j)().then((async ED => {
            null !== ED ? await (0, me.g)(ED) : null !== DD && await (0, me.m)(DD.key, DD.start)
          })).catch((DD => {
            (0, HE.m)(!0), (0, ce.g)(DD)
          })).finally((() => {
            ED && (cD && (0, me.e)() && (0, ve.n)(), HE.i.set(!1))
          }))
        }), [aD]), DD ? (0, uD.jsx)(ue, {}) : null
      })),
      ue = (0, kD.memo)((function() {
        var DD, ED, aD, cD, mD, TD, nD, sD, ID, yD, SD, FD, jD, VD;
        const eD = kD.useRef(null),
          [WD, wD] = (0, kD.useState)(1),
          [AD, PD] = (0, kD.useState)(null),
          [ND, GD] = (0, kD.useState)(!1),
          {
            isTouchScreen: tD
          } = (0, bD.n)(["isTouchScreen"]),
          KD = (0, YD.j)("replay"),
          HD = (0, YD.j)("replayEdits"),
          QD = null !== KD,
          rD = null !== (DD = null === KD || void 0 === KD ? void 0 : KD.My) && void 0 !== DD ? DD : 0,
          qD = null !== (ED = null === KD || void 0 === KD ? void 0 : KD.totalTicks) && void 0 !== ED ? ED : 0,
          BD = Math.max(0, qD - 1),
          RD = null !== (aD = null === KD || void 0 === KD ? void 0 : KD.playing) && void 0 !== aD && aD,
          XD = null !== (cD = null === KD || void 0 === KD ? void 0 : KD.speed) && void 0 !== cD ? cD : 1,
          oD = null !== (mD = null === KD || void 0 === KD ? void 0 : KD.py) && void 0 !== mD ? mD : 20,
          LD = null !== AD && void 0 !== AD ? AD : rD,
          xD = null !== (TD = null === KD || void 0 === KD ? void 0 : KD.freecam) && void 0 !== TD && TD,
          iD = null !== (nD = null === KD || void 0 === KD ? void 0 : KD.cameraMode) && void 0 !== nD ? nD : "recording",
          zD = null !== (sD = null === HD || void 0 === HD ? void 0 : HD.cameraKeyframes) && void 0 !== sD ? sD : ne,
          fD = null !== (ID = null === HD || void 0 === HD ? void 0 : HD.playbackMark) && void 0 !== ID ? ID : null,
          lD = (0, hV.k)(null !== (yD = null === KD || void 0 === KD ? void 0 : KD.id) && void 0 !== yD ? yD : null, fD),
          hD = QD && (0, hV.d)() && (0, wV.z)(fD, null !== (SD = null === lD || void 0 === lD ? void 0 : lD.gameMark) && void 0 !== SD ? SD : null),
          {
            t: UD
          } = (0, MD.H)(),
          pD = null !== (FD = null === HD || void 0 === HD ? void 0 : HD.fileName) && void 0 !== FD ? FD : null,
          gD = null !== (jD = null === HD || void 0 === HD ? void 0 : HD.unsavedChanges) && void 0 !== jD && jD,
          ZD = null !== (VD = null === HD || void 0 === HD ? void 0 : HD.suggestSaveAs) && void 0 !== VD && VD,
          OD = (0, YD.j)("replayVideoExporting"),
          dD = !OD && QD && ("freecam" === iD || ("recording" === iD || "keyframe" === iD) && !RD),
          DE = tD && QD && "freecam" === iD && !OD && !ND;
        (0, ma.c)(!0, !0, "ReplayViewerOverlay"), (0, kD.useEffect)((() => {
          CD.gameBridge.send("syncReplayCameraMode", null)
        }), [xD]);
        const EE = (0, kD.useCallback)(((DD, ED) => {
            CD.gameBridge.send("seekReplay", {
              My: DD,
              ignorePlaybackMark: null === ED || void 0 === ED ? void 0 : ED.ignorePlaybackMark
            })
          }), []),
          aE = (0, kD.useCallback)((() => {
            CD.gameBridge.send("setReplayPlaying", !1)
          }), []),
          cE = (0, kD.useCallback)(((DD, ED) => {
            CD.gameBridge.send("moveReplayCameraKeyframe", {
              from: DD,
              to: ED
            })
          }), []),
          mE = (0, kD.useCallback)((DD => {
            CD.gameBridge.send("setReplayCameraKeyframe", DD)
          }), []),
          kE = (0, kD.useCallback)((DD => {
            CD.gameBridge.send("deleteReplayCameraKeyframes", {
              start: DD,
              end: DD
            })
          }), []),
          TE = (0, kD.useCallback)((DD => {
            CD.gameBridge.send("deleteReplayCameraKeyframes", {
              start: DD.startTick,
              end: DD.endTick
            })
          }), []),
          vE = (0, kD.useCallback)((() => CD.gameBridge.lookup("replayCamera", null)), []),
          nE = (0, kD.useCallback)((DD => {
            PD(DD)
          }), []),
          sE = (0, kD.useCallback)((DD => {
            CD.gameBridge.send("setReplayPlaybackMark", {
              inTick: DD.startTick,
              outTick: DD.endTick
            })
          }), []),
          IE = (0, kD.useCallback)((() => {
            CD.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          uE = (0, kD.useCallback)((DD => {
            const ED = CD.gameBridge.latest("replay");
            if (null === ED || DD.endTick <= DD.startTick) return;
            const aD = DD.startTick,
              cD = DD.endTick;
            Rc.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((DD => {
              var mD;
              if (!0 !== DD) return;
              if ((null === (mD = CD.gameBridge.latest("replay")) || void 0 === mD ? void 0 : mD.id) !== ED.id) return;
              CD.gameBridge.send("cropReplay", {
                start: aD,
                end: cD
              }) && ((0, hV.h)(ED.id, aD, cD), PD(null), wD(1))
            }))
          }), []),
          yE = (0, kD.useCallback)(((DD, ED) => {
            wD(1), PD(null), (0, hV.j)(DD, ED).catch(ce.g)
          }), []),
          SE = (0, kD.useCallback)(((DD, ED) => {
            (0, ke.b)().then((aD => {
              aD && yE(DD, ED)
            }))
          }), [yE]),
          CE = (0, kD.useCallback)((DD => {
            var ED;
            const aD = null === (ED = DD.target.files) || void 0 === ED ? void 0 : ED[0];
            if (DD.target.value = "", !aD) return;
            const cD = new FileReader;
            cD.onload = () => {
              SE(new Uint8Array(cD.result), {
                fileName: aD.name
              })
            }, cD.onerror = () => {
              (0, ce.g)(cD.error)
            }, cD.readAsArrayBuffer(aD)
          }), [SE]),
          FE = (0, kD.useCallback)((() => {
            const DD = () => {
              null !== eD.current && (0, ae.f)(eD.current)
            };
            yV() ? async function() {
              try {
                const [DD] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [uV]
                }), ED = await DD.getFile();
                return {
                  handle: DD,
                  bytes: new Uint8Array(await ED.arrayBuffer())
                }
              } catch (DD) {
                if (SV(DD)) return null;
                throw DD
              }
            }().then((DD => {
              DD && SE(DD.bytes, {
                fileHandle: DD.handle
              })
            })).catch((ED => {
              console.error(ED), Rc.NotificationProvider.showPromptPopup({
                title: ce.d,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((ED => {
                !0 === ED && DD()
              }))
            })): DD()
          }), [SE]),
          jE = (0, kD.useCallback)((async function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let ED;
            try {
              ED = await eV(DD, {
                files: (0, BC.e)(),
                pickerSupported: yV,
                chooseFile: CV,
                write: FV,
                downloadSupported: RC.k,
                download: RC.o,
                onFallback: console.error
              })
            } catch (aD) {
              return void(0, ce.h)("Failed to save recording", aD)
            }
            "written" !== ED && "downloaded" !== ED || (() => {
              const DD = Rc.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                DD.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          VE = (0, kD.useCallback)((DD => {
            CD.gameBridge.send("replayAction", DD)
          }), []),
          eE = (0, kD.useCallback)((DD => {
            wD((ED => (0, wV.M)(ED, DD)))
          }), []),
          bE = (0, kD.useCallback)((DD => {
            if (!CD.gameBridge.latest("replayVideoExporting")) switch (DD) {
              case "replayLoad":
                FE();
                break;
              case "replaySave":
                jE(!1);
                break;
              case "replaySaveAs":
                jE(!0);
                break;
              case "replayTimelineZoomIn":
                eE("in");
                break;
              case "replayTimelineZoomOut":
                eE("out")
            }
          }), [FE, jE, eE]);
        (0, YD.e)("replayUiActionRequested", bE);
        const WE = (0, kD.useCallback)((DD => {
            CD.gameBridge.send("setReplayCameraMode", DD)
          }), []),
          wE = QD ? Hm.h : Hm.m,
          ME = gD && !ZD ? Hm.m : Hm.h,
          AE = gD && ZD ? Hm.m : Hm.h;
        return (0, uD.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, uD.jsx)(YV, {
            enabled: dD
          }), DE && (0, uD.jsx)(Ee, {}), (0, uD.jsx)("input", {
            ref: eD,
            type: "file",
            accept: RC.c,
            className: "ReplayViewerFileInput",
            onChange: CE
          }), (0, uD.jsxs)("div", {
            className: vD()("ReplayViewerBar", {
              Collapsed: ND
            }),
            children: [hD && (0, uD.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, uD.jsx)(JD.e, {
                name: "trophy"
              }), " ", UD("matchHistory:potgWatching")]
            }), (0, uD.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                ND ? GD(!1) : QD ? GD(!0) : (0, HE.e)()
              },
              "aria-expanded": !ND,
              "aria-label": ND ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, uD.jsx)(JD.e, {
                name: ND ? "angle-up" : "angle-down"
              })
            }), !ND && (0, uD.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [QD && qD > 0 && (0, uD.jsx)(lV, {
                maxTick: BD,
                displayTick: LD,
                py: oD,
                cameraKeyframes: zD,
                playbackMark: fD,
                moments: lD,
                onSeek: EE,
                onPause: aE,
                onScrubTickChange: nE,
                onMoveCameraKeyframe: cE,
                onUpdateCameraKeyframe: mE,
                onDeleteCameraKeyframe: kE,
                onUseCurrentCamera: vE,
                onMarkRange: sE,
                onCropRange: uE,
                onDeleteKeyframesInRange: TE,
                onClearMark: IE,
                zoomLevel: WD,
                onZoomLevelChange: wD
              }, BD), (0, uD.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, uD.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, uD.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [QD && (0, uD.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== pD && void 0 !== pD ? pD : "Unsaved recording", gD ? " *" : ""]
                    }), (0, uD.jsxs)(wE, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        bE("replayLoad")
                      },
                      children: [(0, uD.jsx)(ZS.e, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, uD.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, uD.jsxs)(Hm.h, {
                      className: "ReplayViewerActionButton",
                      onClick: HE.e,
                      children: [(0, uD.jsx)(ZS.e, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, uD.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, uD.jsxs)(ME, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        bE("replaySave")
                      },
                      disabled: !QD,
                      children: [(0, uD.jsx)(ZS.e, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, uD.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, uD.jsxs)(Hm.h, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        CD.gameBridge.send("leaveGame", {
                          reloadPath: (0, Te.f)()
                        })
                      },
                      disabled: !QD,
                      children: [(0, uD.jsx)(ZS.e, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, uD.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, uD.jsxs)(AE, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        bE("replaySaveAs")
                      },
                      disabled: !QD,
                      children: [(0, uD.jsx)(ZS.e, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, uD.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, uD.jsxs)(Hm.h, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        CD.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !QD || 0 === qD || OD,
                      children: [(0, uD.jsx)(ZS.e, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, uD.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, uD.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, uD.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, uD.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, uD.jsx)(ZS.e, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, uD.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, uD.jsx)(Un.d, {
                        tooltipInner: (0, uD.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, uD.jsxs)(Hm.Y, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === iD,
                          onClick: () => {
                            WE("recording")
                          },
                          disabled: !QD,
                          children: ["Recorded ", (0, uD.jsx)(JD.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, uD.jsx)(Un.d, {
                        tooltipInner: (0, uD.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, uD.jsxs)(Hm.Y, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === iD,
                          onClick: () => {
                            WE("freecam")
                          },
                          disabled: !QD,
                          children: ["Free ", (0, uD.jsx)(JD.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, uD.jsx)(Un.d, {
                        tooltipInner: (0, uD.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, uD.jsxs)(Hm.Y, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === iD,
                          onClick: () => {
                            WE("keyframe")
                          },
                          disabled: !QD,
                          children: ["Preview ", (0, uD.jsx)(JD.e, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, uD.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, uD.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, uD.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, uD.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: (0, wV.p)(LD, oD)
                      }), (0, uD.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, uD.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: (0, wV.p)(BD, oD)
                      })]
                    }), (0, uD.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", LD, " / ", BD]
                    })]
                  }), (0, uD.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, uD.jsxs)(Hm.h, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        VE("replaySkipBack")
                      },
                      disabled: !QD,
                      children: [(0, uD.jsxs)("span", {
                        children: [" ", (0, uD.jsx)(JD.e, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, uD.jsx)(ZS.e, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, uD.jsxs)(Hm.m, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        CD.gameBridge.send("setReplayPlaying", !RD)
                      },
                      disabled: !QD,
                      children: [(0, uD.jsxs)("span", {
                        children: [" ", RD ? (0, uD.jsx)(JD.e, {
                          name: "pause"
                        }) : (0, uD.jsx)(JD.e, {
                          name: "play"
                        }), " "]
                      }), (0, uD.jsx)(ZS.e, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, uD.jsxs)(Hm.h, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        VE("replaySkipForward")
                      },
                      disabled: !QD,
                      children: [(0, uD.jsxs)("span", {
                        children: [" ", (0, uD.jsx)(JD.e, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, uD.jsx)(ZS.e, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, uD.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, uD.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, uD.jsxs)(Hm.m, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        VE("replayRecordKeyframe")
                      },
                      disabled: !QD,
                      children: [(0, uD.jsx)(ZS.e, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, uD.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, uD.jsx)(OV, {
                      disabled: !QD
                    }), fD && (0, uD.jsx)(Hm.Y, {
                      className: "ReplayViewerActionButton",
                      onClick: IE,
                      disabled: !QD,
                      children: (0, uD.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, uD.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, uD.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, uD.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, uD.jsx)(Hm.h, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          VE("replaySpeedDown")
                        },
                        disabled: !QD || (0, JC.g)(XD),
                        children: (0, uD.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, uD.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [XD, "\xd7"]
                      }), (0, uD.jsx)(Hm.h, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          VE("replaySpeedUp")
                        },
                        disabled: !QD || (0, JC.c)(XD),
                        children: (0, uD.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, uD.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, uD.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, uD.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, uD.jsxs)(Hm.h, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          bE("replayTimelineZoomOut")
                        },
                        disabled: !QD || WD <= wV.h[0],
                        children: [(0, uD.jsx)("span", {
                          children: " \u2212 "
                        }), (0, uD.jsx)(ZS.e, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, uD.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: (0, wV.s)(WD)
                      }), (0, uD.jsxs)(Hm.h, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          bE("replayTimelineZoomIn")
                        },
                        disabled: !QD || WD >= wV.h[wV.h.length - 1],
                        children: [(0, uD.jsx)("span", {
                          children: " + "
                        }), (0, uD.jsx)(ZS.e, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, uD.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !QD && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var ye = aD(7325),
      Se = aD(40025),
      Ce = aD(13637);
    const Fe = new Set(Object.values(lD.r));

    function je(DD) {
      CD.gameBridge.send("pressCustomButton", {
        id: DD,
        down: !0
      }), CD.gameBridge.send("pressCustomButton", {
        id: DD,
        down: !1
      })
    }
    var Ve = aD(13631);
    const ee = (0, kD.memo)((function() {
      var DD, ED, aD;
      const cD = (0, WD.l)("customButtons");
      (0, kD.useEffect)((() => cD ? (CD.gameBridge.send("bindCustomButtonKeys", cD.filter(Ce.f).map((DD => {
        let {
          id: ED,
          keycode: aD
        } = DD;
        return {
          id: ED,
          keycode: aD
        }
      }))), () => {
        CD.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [cD]);
      const mD = (0, zD.h)(),
        TD = null !== (DD = null === cD || void 0 === cD ? void 0 : cD.filter((DD => {
          return (0, Ce.f)(DD) && !(mD && (ED = DD.id, Fe.has(ED)));
          var ED
        }))) && void 0 !== DD ? DD : [],
        vD = (0, Ve.l)(),
        nD = null !== (ED = null === (aD = (0, Ia.c)()) || void 0 === aD ? void 0 : aD.hideButtonHints) && void 0 !== ED && ED,
        sD = "customButton" !== (null === vD || void 0 === vD ? void 0 : vD.kind) || nD ? null : vD.id,
        ID = TD.length > 0,
        yD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => {
        if (!ID) return () => {};
        const DD = yD.current,
          ED = DD.closest(".InGameUi"),
          aD = () => {
            ED.style.setProperty("--custom-buttons-top", `${DD.offsetTop}px`)
          };
        aD();
        const cD = new ResizeObserver(aD);
        return cD.observe(DD), cD.observe(DD.parentElement), () => {
          cD.disconnect(), ED.style.removeProperty("--custom-buttons-top")
        }
      }), [ID]), (0, uD.jsx)("div", {
        ref: yD,
        className: "" + ((0, ka.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: TD.map((DD => {
          var ED, aD;
          return (0, uD.jsx)(be, {
            button: DD,
            padGlyph: DD.id === sD && null !== (ED = null === (aD = (0, YE.d)()) || void 0 === aD ? void 0 : aD.getBoundButton("actionButton")) && void 0 !== ED ? ED : null
          }, DD.id)
        }))
      })
    }));

    function be(DD) {
      let {
        button: ED,
        padGlyph: aD
      } = DD;
      const cD = (0, kD.useRef)(null),
        mD = () => {
          null !== cD.current && (cD.current = null, CD.gameBridge.send("pressCustomButton", {
            id: ED.id,
            down: !1
          }))
        };
      (0, kD.useEffect)((() => mD), []);
      const TD = (0, Nc.c)(mD, {
          pressesOnPointerDown: !0
        }),
        vD = DD => {
          cD.current === DD.pointerId && mD()
        };
      return (0, uD.jsxs)("div", {
        className: "CustomIcon",
        ...TD,
        onLostPointerCapture: vD,
        children: [(0, uD.jsx)(xD.b, {
          icon: ED.icon,
          keyboardHint: (0, Ce.d)(ED.keycode),
          padGlyph: aD,
          onPointerDown: DD => {
            try {
              DD.currentTarget.setPointerCapture(DD.pointerId)
            } catch {
              return
            }
            null === cD.current && CD.gameBridge.send("pressCustomButton", {
              id: ED.id,
              down: !0
            }), cD.current = DD.pointerId
          },
          onPointerUp: vD,
          onPointerCancel: vD,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), ED.description && (0, uD.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: ED.description
        })]
      })
    }
    const We = {
        [lD.r.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [lD.r.next]: "sessionBasedGame:spectatorNextPlayer",
        [lD.r.swapView]: "sessionBasedGame:spectatorSwapView",
        [lD.r.flyFree]: "sessionBasedGame:spectatorFreecam",
        [lD.r.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [lD.r.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      we = new Set([lD.r.previous, lD.r.next, lD.r.swapView]);

    function Me(DD, ED) {
      return [...document.querySelectorAll(DD)].flatMap((DD => {
        const aD = DD.getBoundingClientRect();
        return aD.width > 0 && ED(aD) && "hidden" !== getComputedStyle(DD).visibility ? [aD] : []
      }))
    }

    function Ae(DD) {
      return null === DD.watching ? "flying" : DD.close ? "close" : "chase"
    }

    function Pe() {
      const DD = (0, WD.l)("_spectatorHud"),
        {
          deathScreenShown: ED
        } = (0, bD.n)(["deathScreenShown"]);
      return ED ? null : DD
    }
    const Ne = (0, kD.memo)((function() {
        const DD = Pe(),
          {
            t: ED
          } = (0, MD.H)();
        return DD ? (0, uD.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": Ae(DD),
          children: (0, uD.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, uD.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, uD.jsx)(JD.e, {
                name: "eye"
              }), ED("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      Ge = (0, kD.memo)((function() {
        const DD = Pe(),
          ED = (0, WD.l)("customButtons"),
          {
            t: aD
          } = (0, MD.H)();
        if (!DD) return null;
        const cD = (null !== ED && void 0 !== ED ? ED : []).filter((DD => void 0 !== We[DD.id]));
        return 0 === cD.length ? null : (0, uD.jsx)(te, {
          children: cD.map((DD => (0, uD.jsx)(Ke, {
            button: DD,
            label: aD(We[DD.id])
          }, DD.id)))
        })
      }));

    function te(DD) {
      let {
        children: ED
      } = DD;
      const aD = (0, kD.useRef)(null),
        {
          isTouchScreen: cD
        } = (0, bD.n)(["isTouchScreen"]),
        mD = (0, kD.useRef)(null);
      return (0, sD.e)(FE.c, (() => {
        var DD;
        null === (DD = mD.current) || void 0 === DD || DD.call(mD)
      })), (0, kD.useLayoutEffect)((() => {
        const DD = aD.current;
        if (!cD || !DD) return;
        const ED = () => {
          DD.style.removeProperty("translate");
          const ED = DD.getBoundingClientRect(),
            aD = Me(".JoystickBase, .TouchSprintHit", (DD => DD.left < ED.right && DD.right > ED.left && DD.bottom > ED.top)).map((DD => DD.top)),
            cD = (0, FE.n)(ED.left, ED.right, -1 / 0);
          null !== cD && aD.push(cD);
          let mD = 0 === aD.length ? 0 : ED.bottom + 6 - Math.min(...aD);
          for (let DD = 0; mD > 0 && DD < 3; DD++) {
            const DD = ED.top - mD,
              aD = ED.bottom - mD,
              cD = Me(".Joystick.Resting .JoystickBase, .TouchSprintHit", (cD => cD.left < ED.right && cD.right > ED.left && cD.top < aD + 6 && cD.bottom > DD)).map((DD => DD.top));
            if (0 === cD.length) break;
            mD = ED.bottom + 6 - Math.min(...cD)
          }
          mD > 0 && DD.style.setProperty("translate", `0 ${-Math.ceil(mD)}px`)
        };
        mD.current = ED, ED();
        const kD = new ResizeObserver(ED);
        return kD.observe(DD), kD.observe(DD.parentElement), window.addEventListener("resize", ED), () => {
          mD.current = null, kD.disconnect(), window.removeEventListener("resize", ED), DD.style.removeProperty("translate")
        }
      }), [cD]), (0, uD.jsx)("div", {
        ref: aD,
        className: "SpectatorControlsBar",
        children: ED
      })
    }

    function Ke(DD) {
      let {
        button: ED,
        label: aD
      } = DD;
      const cD = ED.id === lD.r.playAgain,
        mD = we.has(ED.id),
        kD = cD ? Hm.m : Hm.h,
        TD = (0, Ce.d)(ED.keycode);
      return (0, uD.jsx)(kD, {
        className: vD()("SpectatorButton", {
          SpectatorIconButton: mD,
          SpectatorPlayAgain: cD
        }),
        onClick: () => {
          je(ED.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: mD ? aD : void 0,
        title: mD ? void 0 === TD ? aD : `${aD} (${TD})` : void 0,
        children: (0, uD.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, uD.jsx)(JD.e, {
            name: ED.icon
          }), !mD && (0, uD.jsxs)(uD.Fragment, {
            children: [(0, uD.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: aD
            }), (0, uD.jsx)(ZS.e, {
              className: "SpectatorButtonKey",
              keyCode: ED.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var He = aD(43460),
      Qe = aD(1162);

    function re(DD) {
      const ED = bD.d.get("clientEscMenuOptions");
      return "mouse" === DD ? ED.mouseSensitivity : (0, Qe.t)(ED)
    }
    const qe = (0, kD.memo)((function() {
      const DD = (0, WD.l)("_spectatorHud");
      return DD && null !== DD.watching ? (0, uD.jsx)(Be, {}) : null
    }));

    function Be() {
      const DD = (0, kD.useRef)(null);
      return (0, kD.useEffect)((() => {
        const ED = DD.current,
          aD = (0, Ca.t)(ED);
        let cD = null;
        const mD = DD => {
            if (null !== cD && cD.pointerId !== DD.pointerId) return;
            const aD = 0 === DD.button || 2 === DD.button && "mouse" === DD.pointerType;
            if (cD = aD ? {
                pointerId: DD.pointerId,
                button: DD.button,
                x: DD.clientX,
                y: DD.clientY,
                dragging: !1,
                lastX: DD.clientX,
                lastY: DD.clientY,
                sensitivity: re(DD.pointerType)
              } : null, null !== cD) try {
              ED.setPointerCapture(DD.pointerId)
            } catch {}
          },
          kD = (DD, ED) => {
            if (DD.dragging)(0, He.c)(ED.clientX - DD.lastX, ED.clientY - DD.lastY, DD.sensitivity);
            else {
              if (Math.hypot(ED.clientX - DD.x, ED.clientY - DD.y) <= 12) return;
              DD.dragging = !0
            }
            DD.lastX = ED.clientX, DD.lastY = ED.clientY
          },
          TD = DD => {
            var ED;
            (null === (ED = cD) || void 0 === ED ? void 0 : ED.pointerId) === DD.pointerId && kD(cD, DD)
          },
          vD = DD => {
            var ED;
            if ((null === (ED = cD) || void 0 === ED ? void 0 : ED.pointerId) !== DD.pointerId) return;
            const aD = cD;
            cD = null, aD.dragging ? kD(aD, DD) : aD.button === DD.button && Math.hypot(DD.clientX - aD.x, DD.clientY - aD.y) <= 12 && je(2 === aD.button ? lD.r.previous : lD.r.view)
          },
          nD = DD => {
            var ED;
            (null === (ED = cD) || void 0 === ED ? void 0 : ED.pointerId) === DD.pointerId && (cD = null)
          };
        return ED.addEventListener("pointerdown", mD), ED.addEventListener("pointermove", TD), ED.addEventListener("pointerup", vD), ED.addEventListener("pointercancel", nD), ED.addEventListener("lostpointercapture", nD), () => {
          aD(), ED.removeEventListener("pointerdown", mD), ED.removeEventListener("pointermove", TD), ED.removeEventListener("pointerup", vD), ED.removeEventListener("pointercancel", nD), ED.removeEventListener("lostpointercapture", nD), (0, He.d)()
        }
      }), []), (0, uD.jsx)("div", {
        ref: DD,
        className: "SpectatorViewCatcher"
      })
    }
    const Je = function(DD) {
      const ED = new URLSearchParams(DD).get("prepaint");
      return "zero" === ED || "near" === ED ? ED : null
    }("undefined" === typeof window ? "" : window.location.search);

    function Re(DD) {
      null !== Je && console.log(`[prepaint] ${DD} at ${Math.round(performance.now())} ms`)
    }
    var Xe = aD(43463),
      oe = aD(13737);

    function Le(DD) {
      return function(DD) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return DD("hidden"), () => {};
        let ED, aD = !1;
        const cD = cD => {
            aD || (aD = !0, cancelAnimationFrame(mD), clearTimeout(ED), clearTimeout(kD), DD(cD))
          },
          mD = requestAnimationFrame((() => {
            ED = setTimeout((() => {
              cD("frame")
            }), 0)
          })),
          kD = setTimeout((() => {
            cD("backstop")
          }), 1e3);
        return () => {
          aD = !0, cancelAnimationFrame(mD), clearTimeout(ED), clearTimeout(kD)
        }
      }((ED => {
        Re(`starting what waited for the show (${ED})`), (0, Wy.unstable_batchedUpdates)(DD)
      }))
    }
    const xe = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var ie = aD(5191),
      ze = aD(7628);
    const fe = (0, ie.d)() ? (0, kD.lazy)((() => Promise.all([aD.e(321), aD.e(316), aD.e(319), aD.e(301)]).then((() => aD(55500))))) : null,
      le = (0, kD.memo)((function(DD) {
        let {
          shown: ED
        } = DD;
        const aD = function(DD) {
            const [ED] = (0, kD.useState)((() => new jD.d(DD, null === Je || DD ? null : Le)));
            return (0, kD.useEffect)((() => () => {
              ED.dispose()
            }), [ED]), ED
          }(ED),
          [mD] = (0, kD.useState)((() => ED ? null : new Xe.i(void 0, void 0, (DD => {
            cD.b.noteWorkDuringAdmissionWait(DD)
          }))));
        return (0, kD.useEffect)((() => null === mD ? void 0 : (0, Xe.r)(mD)), [mD]), (0, kD.useLayoutEffect)((() => {
          ED && (null === mD || void 0 === mD || mD.show(), aD.show())
        }), [ED, aD, mD]), (0, uD.jsx)(jD.c.Provider, {
          value: aD,
          children: (0, uD.jsx)(Xe.e.Provider, {
            value: mD,
            children: (0, uD.jsx)(he, {})
          })
        })
      })),
      he = (0, kD.memo)((function() {
        const {
          isUiHidden: DD,
          isUiHiddenByCamera: ED,
          isUiHiddenByPostMatch: aD,
          isChatFoldedByPostMatch: cD,
          worldPanelHud: TD,
          isTouchScreen: nD
        } = (0, bD.n)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), sD = (0, WS.c)(), ID = (0, Ba.c)("experimentalNewHud"), yD = (0, ye.d)(), SD = (0, jD.l)(), CD = (0, kD.useRef)(null), FD = (0, WD.l)("showKillfeed");
        return function() {
            const DD = (0, jD.l)();
            (0, kD.useEffect)((() => DD.whenShown(VD)), [DD])
          }(),
          function() {
            const DD = (0, WD.l)("inventoryColourOverride");
            (0, kD.useEffect)((() => {
              if (!DD) return;
              const {
                panel: ED,
                slot: aD,
                slotSelected: cD,
                slotUnavailable: mD
              } = pE(DD), kD = document.documentElement.style;
              return kD.setProperty("--InventoryPanelColour", ED), kD.setProperty("--InventorySlotColour", aD), kD.setProperty("--InventorySlotSelectedColour", cD), kD.setProperty("--InventorySlotUnavailableColour", mD), () => {
                kD.removeProperty("--InventoryPanelColour"), kD.removeProperty("--InventorySlotColour"), kD.removeProperty("--InventorySlotSelectedColour"), kD.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [DD])
          }(), Ea(), (0, WS.h)(), (0, kD.useLayoutEffect)((() => SD.atShow((() => {
            var DD;
            null === (DD = CD.current) || void 0 === DD || DD.classList.remove("PreMounted")
          }))), [SD]),
          function(DD, ED) {
            const aD = (0, kD.useContext)(Xe.e);
            (0, kD.useEffect)((() => {
              const cD = Je;
              if (null === cD || null === aD || ED.shown) return;
              let mD = !1,
                kD = null;
              const TD = () => {
                  var ED, aD, mD;
                  null === (ED = kD) || void 0 === ED || ED(), kD = null, null === (aD = DD.current) || void 0 === aD || aD.classList.remove(xe[cD]), null === (mD = DD.current) || void 0 === mD || mD.removeAttribute("inert")
                },
                vD = aD.whenAllMounted((() => {
                  const ED = DD.current;
                  null === ED || bD.d.get("isAppSkipped") ? Re(null === ED ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (mD = !0, ED.setAttribute("inert", ""), ED.classList.add(xe[cD]), Re(`drawing ${cD}`), kD = (0, oe.c)((() => {
                    kD = null, TD(), Re("drawn")
                  })))
                })),
                nD = ED.atShow((() => {
                  null !== kD ? (TD(), Re("cut short as the UI showed")) : mD || Re("not drawn before the UI showed")
                }));
              return () => {
                vD(), nD(), TD()
              }
            }), [DD, ED, aD])
          }(CD, SD), (0, kD.useEffect)((() => ID ? SD.whenShown((() => {
            (0, mD.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [ID, SD]), (0, uD.jsxs)(uD.Fragment, {
            children: [(0, uD.jsxs)("div", {
              ref: CD,
              className: vD()("InGameUi", {
                PreMounted: !SD.shown,
                Hidden: DD,
                HiddenByCamera: ED,
                HiddenByPostMatch: aD,
                ChatFoldedByPostMatch: cD,
                HiddenByWorldPanel: null !== TD,
                WorldPanelTouchControl: "touchControls" === TD,
                [ze.d]: ID
              }),
              ...yD,
              children: [(0, uD.jsxs)(Xe.k, {
                children: [(0, uD.jsx)(qe, {}), (0, uD.jsx)(hk, {}), (0, uD.jsx)(sT, {})]
              }), (0, uD.jsx)(jD.h, {
                children: (0, uD.jsx)(uT, {})
              }), (0, uD.jsxs)(Xe.k, {
                children: [(0, uD.jsx)(lS, {}), (0, uD.jsx)(dS, {}), nD && (0, uD.jsx)(EC, {})]
              }), (0, uD.jsxs)(Xe.k, {
                children: [(0, uD.jsx)(em, {}), (0, uD.jsx)(LT, {}), (0, uD.jsx)(mv, {}), (0, uD.jsx)(vv, {}), (0, uD.jsx)(yv, {})]
              }), (0, uD.jsx)(jD.h, {
                children: (0, uD.jsx)(Vk, {
                  children: (0, uD.jsx)(jk, {})
                })
              }), (0, uD.jsx)(jD.h, {
                children: (0, uD.jsx)(rk, {})
              }), (0, uD.jsxs)(Xe.k, {
                children: [(0, uD.jsx)(pS.c, {}), (0, uD.jsx)(Ie, {})]
              }), null, (0, uD.jsxs)(Xe.k, {
                children: [(0, uD.jsx)(SC.d, {}), (0, uD.jsx)(CC.e, {})]
              }), (0, uD.jsx)(Xe.k, {
                children: (0, uD.jsx)(Wm.k, {})
              }), (0, uD.jsxs)(Xe.k, {
                children: [ID && (0, uD.jsx)(QC, {
                  showChat: sD
                }), !ID && (0, uD.jsx)(de, {
                  showChat: sD
                })]
              }), (0, uD.jsxs)(Xe.k, {
                children: [(0, uD.jsx)(jC, {}), (0, uD.jsx)(US, {}), (0, uD.jsx)(Ne, {}), (0, uD.jsx)(Wm.i, {})]
              }), (0, uD.jsx)(KC, {
                position: "topRight"
              }), (0, uD.jsxs)("div", {
                className: vD()("RightElements", {
                  RightElementsTouchscreen: nD
                }),
                "data-camera-keeper-host": "",
                children: [(0, uD.jsxs)("div", {
                  className: sk.z,
                  "data-holds-camera-keeper": "",
                  children: [(0, uD.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, uD.jsx)(Xe.k, {
                      children: !ID && (0, uD.jsx)(oS.b, {})
                    }), (0, uD.jsxs)("div", {
                      className: sk.A,
                      "data-holds-camera-keeper": "",
                      children: [(0, uD.jsx)(Xe.k, {
                        children: (0, uD.jsx)(Uv.c, {})
                      }), ka.featureFlags.useSocialFeatures && (0, uD.jsx)(jD.h, {
                        children: (0, uD.jsx)(pv.d, {
                          placement: "inGame"
                        })
                      })]
                    }), (0, uD.jsx)(Xe.k, {
                      children: (0, uD.jsx)(RD, {})
                    }), ka.featureFlags.useSocialFeatures && (0, uD.jsx)(jD.h, {
                      children: (0, uD.jsx)(kn, {})
                    }), ka.featureFlags.useSocialFeatures && (0, uD.jsx)(jD.h, {
                      children: (0, uD.jsx)(jn, {})
                    }), FD && (0, uD.jsx)(jD.h, {
                      children: (0, uD.jsx)(BT, {})
                    }), (0, uD.jsx)(Xe.k, {
                      children: (0, uD.jsx)(Se.b, {})
                    })]
                  }), ka.featureFlags.useSocialFeatures && !ID && (0, uD.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, uD.jsx)(Xe.k, {
                      children: (0, uD.jsx)(zS.d, {})
                    })
                  })]
                }), (0, uD.jsxs)(Xe.k, {
                  children: [(0, uD.jsx)(Wm.b, {
                    placement: "topRight"
                  }), (0, uD.jsx)(Db, {})]
                })]
              }), fe && (0, uD.jsx)(kD.Suspense, {
                fallback: null,
                children: (0, uD.jsx)(fe, {})
              }), (0, uD.jsx)("div", {
                className: "LeftCentre",
                children: (0, uD.jsx)(Xe.k, {
                  children: (0, uD.jsx)(ee, {})
                })
              }), (0, uD.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": nD ? "" : void 0,
                children: [(0, uD.jsxs)(jD.h, {
                  children: [(0, uD.jsx)(eD.d, {}), (0, uD.jsx)(rD, {})]
                }), (0, uD.jsx)(Xe.k, {
                  children: (0, uD.jsx)(Ue, {})
                }), (0, uD.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": nD ? "" : void 0,
                  children: [(0, uD.jsx)("div", {
                    className: vD()("BottomLeftElements", {
                      Touch: nD
                    }),
                    children: (0, uD.jsxs)(Xe.k, {
                      children: [(0, uD.jsx)(Wn, {}), !nD && !ID && (0, uD.jsx)(AC.e, {}), (0, uD.jsx)(KC, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, uD.jsx)(Xe.k, {
                    children: (0, uD.jsx)(Oe, {
                      isTouchScreen: nD
                    })
                  }), (0, uD.jsx)(Xe.k, {
                    children: (0, uD.jsx)(Cv, {
                      isTouchScreen: nD
                    })
                  })]
                })]
              }), (0, uD.jsx)("div", {
                className: "MiddleLeft"
              }), nD && (0, uD.jsx)(Xe.k, {
                children: (0, uD.jsx)(hc, {})
              }), (0, uD.jsx)("div", {
                className: "CameraFadeHost",
                ref: Ca.p
              })]
            }), (0, uD.jsx)(jD.h, {
              children: (0, uD.jsx)(rC.c, {})
            }), (0, uD.jsx)(jD.h, {
              children: (0, uD.jsx)(uC, {})
            }), (0, uD.jsx)(Xe.k, {
              first: !0,
              children: (0, uD.jsx)(bS, {})
            }), (0, uD.jsx)(Xe.k, {
              first: !0,
              children: (0, uD.jsx)(qC.h, {})
            }), (0, uD.jsx)(jD.h, {
              children: (0, uD.jsx)(Ye, {})
            })]
          })
      }));

    function Ye() {
      return (0, kD.useEffect)((() => {
        const DD = setTimeout((() => {
          (0, SD.j)()
        }), 0);
        return () => {
          clearTimeout(DD), SD.l.YF(!1)
        }
      }), []), null
    }
    const Ue = (0, kD.memo)((function() {
        const {
          isTouchScreen: DD
        } = (0, bD.n)(["isTouchScreen"]), ED = (0, WD.l)("canCrouch"), aD = (0, sD.i)("aimingOverlay", "none");
        (0, GD.e)();
        const cD = (0, WD.m)("middleTextUpper"),
          mD = (0, WD.m)("middleTextLower"),
          kD = "sniper" === aD;
        return (0, uD.jsxs)("div", {
          className: "MiddleTextBottom",
          style: kD ? {
            visibility: "hidden"
          } : {},
          children: [(0, uD.jsx)(Ze, {
            text: cD,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: pe,
            shown: !kD
          }), (0, uD.jsx)(Ze, {
            text: mD,
            className: "MiddleText",
            boxClassName: DD && !1 !== ED ? "BesideCrouchKey" : void 0,
            maxHeightFraction: ge,
            shown: !kD
          })]
        })
      })),
      pe = .3,
      ge = .2;

    function Ze(DD) {
      let {
        text: ED,
        className: aD,
        boxClassName: cD,
        maxHeightFraction: mD,
        shown: TD
      } = DD;
      const nD = (0, kD.useRef)(null),
        sD = (0, kD.useRef)(null);
      return function(DD, ED, aD, cD) {
        (0, kD.useLayoutEffect)((() => {
          const cD = DD.current,
            mD = ED.current;
          if (!cD || !mD) return;
          let kD = -1,
            TD = -1;
          const vD = DD => (mD.style.setProperty("zoom", String(DD)), cD.getBoundingClientRect().height),
            nD = () => {
              const DD = document.documentElement.clientHeight * aD;
              let ED = 1;
              if (vD(1) > DD) {
                let aD = .5,
                  cD = 1;
                for (let ED = 0; ED < 6; ED++) {
                  const ED = (aD + cD) / 2;
                  vD(ED) <= DD ? aD = ED : cD = ED
                }
                ED = aD
              }
              TD = vD(ED), kD = cD.getBoundingClientRect().width
            };
          nD();
          let sD = 0;
          const ID = () => {
              cancelAnimationFrame(sD), sD = requestAnimationFrame(nD)
            },
            uD = new ResizeObserver((() => {
              const {
                width: DD,
                height: ED
              } = cD.getBoundingClientRect();
              DD === kD && ED === TD || ID()
            }));
          return uD.observe(cD), window.addEventListener("resize", ID), () => {
            uD.disconnect(), window.removeEventListener("resize", ID), cancelAnimationFrame(sD), mD.style.removeProperty("zoom")
          }
        }), [DD, ED, aD, cD])
      }(nD, sD, mD, ED.content), (0, Im.h)(TD && ED.hasText, sD, ED.content), (0, uD.jsx)("div", {
        ref: nD,
        className: vD()("MiddleTextFit", cD),
        children: (0, uD.jsx)(FC, {
          ref: sD,
          text: ED,
          className: aD
        })
      })
    }
    const Oe = (0, kD.memo)((function(DD) {
        let {
          isTouchScreen: ED
        } = DD;
        const aD = (0, sD.i)("aimingOverlay", "none");
        (0, GD.e)();
        const cD = (0, WD.l)("useInventory"),
          mD = ED ? 1 : hE.c.scale();
        return (0, uD.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === aD ? "hidden" : void 0,
            zoom: 1 === mD ? void 0 : mD
          },
          children: [(0, uD.jsx)(yD, {}), (0, uD.jsx)(Wm.b, {}), (0, uD.jsx)(Ge, {}), (0, uD.jsx)(wm, {}), (0, uD.jsx)(jD.h, {
            children: (0, uD.jsx)(xS, {})
          }), (0, uD.jsxs)("div", {
            className: "HotBarRow",
            children: [cD ? (0, uD.jsx)(oE, {}) : (0, uD.jsx)(xE, {}), (0, uD.jsx)(UE, {}), (0, uD.jsx)(KC, {
              position: "hotbar"
            })]
          })]
        })
      })),
      de = (0, kD.memo)((function(DD) {
        let {
          showChat: ED
        } = DD;
        const {
          clientEscMenuOptions: aD,
          sessionReplayRecording: cD,
          isTouchScreen: mD
        } = (0, bD.n)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, GD.e)();
        const TD = (0, WD.l)("hideCoordinates"),
          nD = (0, kD.useRef)(null);
        return (0, kD.useLayoutEffect)((() => (0, sk.U)(nD.current, document.documentElement, sk.i)), []), Yv(nD), (0, uD.jsxs)(uD.Fragment, {
          children: [(0, uD.jsxs)("div", {
            className: vD()(sk.t, {
              Touchscreen: mD
            }),
            ref: nD,
            children: [(0, uD.jsx)(wC, {
              logoFace: !0
            }), (0, uD.jsx)(qS, {
              show: aD.showFPS,
              asText: cD
            }), !TD && aD.showCoordinates && (0, uD.jsx)(RS, {}), !TD && aD.showChunkCoordinates && (0, uD.jsx)(XS, {}), (0, uD.jsx)(GC, {})]
          }), (0, uD.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, uD.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: ED && (0, uD.jsx)(oa, {})
            })
          })]
        })
      })),
      Db = (0, kD.memo)((function() {
        var DD, ED, aD;
        (0, GD.e)();
        const cD = (0, WD.m)("RightInfoText"),
          mD = null !== (DD = null === (ED = (0, WD.l)("survivalOnboarding")) || void 0 === ED ? void 0 : ED.goals) && void 0 !== DD ? DD : null,
          [TD, nD] = (0, kD.useState)(null);
        (0, FE.v)(TD, ".RightElements", ".RightInfoDivContainer");
        const sD = (0, kD.useRef)(null),
          [yD, SD] = (0, kD.useState)(null),
          CD = (0, kD.useCallback)((DD => {
            sD.current = DD, SD(DD)
          }), []);
        (0, FE.z)(yD, AT);
        const FD = (0, eT.j)(sD, "y", String(cD.hasText)),
          {
            isTouchScreen: jD
          } = (0, bD.n)(["isTouchScreen"]),
          {
            content: VD
          } = cD,
          eD = (0, Ym.d)().userContext.getPlayerName(),
          wD = (0, dn.c)(eD, (0, YD.j)("hiddenPlayerNames")),
          [MD] = (0, kD.useState)(tv),
          AD = (0, kD.useMemo)((() => {
            const DD = "string" === typeof VD ? [VD] : VD,
              ED = [eD, wD].filter((DD => null !== DD));
            return jD && Array.isArray(DD) ? xv(DD, ED, MD) : null
          }), [VD, jD, eD, wD, MD]),
          PD = iv(AD),
          ND = null !== (aD = null === AD || void 0 === AD ? void 0 : AD.findIndex((DD => {
            let {
              kind: ED
            } = DD;
            return "heading" === ED
          }))) && void 0 !== aD ? aD : -1;
        return cD.hasText || mD ? (0, uD.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, uD.jsxs)("div", {
            ref: nD,
            className: "RightInfoStack",
            children: [mD && (0, uD.jsx)(BD, {
              goals: mD
            }), (0, uD.jsx)(FC, {
              ref: CD,
              text: cD,
              className: vD()("RightInfoDiv", {
                Scrollable: jD && (FD.before || FD.after),
                MoreBelow: FD.after
              }),
              children: (0, uD.jsx)("div", {
                className: "RightInfoDivInner",
                "data-ranks": PD ? "" : void 0,
                children: null === AD ? (0, uD.jsx)(ID.c, {
                  text: VD
                }) : AD.map(((DD, ED) => {
                  let {
                    kind: aD,
                    needs: cD,
                    hasRank: mD,
                    isUnranked: kD,
                    pieces: TD
                  } = DD;
                  const nD = PD && mD,
                    sD = nD && !kD ? TD.slice(2, 4) : null;
                  return (0, uD.jsxs)("div", {
                    className: "RightInfoRow",
                    "data-row": aD,
                    "data-needs": cD,
                    "data-rank": nD ? "" : void 0,
                    "data-lead": PD && ED < ND ? "" : void 0,
                    children: [(0, uD.jsx)(ID.c, {
                      text: nD ? TD.slice(0, 1) : TD,
                      className: vD()({
                        PlainText: "string" === typeof VD
                      })
                    }), sD && (0, uD.jsx)(ID.c, {
                      text: sD
                    })]
                  }, ED)
                }))
              })
            })]
          })
        }) : null
      }))
  },
  8428: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      g: () => sD,
      j: () => nD
    });
    var cD = aD(70),
      mD = aD(28),
      kD = aD(7110),
      TD = aD(7116);

    function vD(DD, ED, aD) {
      (0, cD.useLayoutEffect)((() => {
        const cD = document.documentElement.classList;
        return DD && (cD.add("TouchHotbar"), cD.toggle("TouchHotbarKeysAbove", "above" === ED), cD.toggle("TouchHotbarBagOnly", "bagOnly" === ED), cD.toggle("TouchHotbarHasBag", aD)), (0, kD.j)(), mD.l.Ou(TD.c), () => {
          cD.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, kD.j)(), (0, TD.r)()
        }
      }), [DD, ED, aD])
    }

    function nD(DD) {
      const ED = DD.documentElement.classList;
      return ED.contains("TouchHotbar") ? ED.contains("TouchHotbarKeysAbove") ? "above" : ED.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function sD(DD, ED, aD) {
      (0, cD.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", ED), mD.l.Ou(TD.c), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [ED]), (0, cD.useLayoutEffect)((() => {
        const ED = DD.current.closest(".BottomMiddleElements");
        return ED.classList.toggle("TouchInventoryOpen", aD), () => {
          ED.classList.remove("TouchInventoryOpen")
        }
      }), [DD, aD])
    }
  },
  43477: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => PD
    });
    var cD = aD(70),
      mD = aD(85),
      kD = aD(1399),
      TD = aD.n(kD),
      vD = aD(25),
      nD = aD(6820),
      sD = aD(28),
      ID = aD(1522),
      uD = aD(42983),
      yD = aD(2381),
      SD = aD(13739),
      CD = aD(1454),
      FD = aD(5362),
      jD = aD(13695),
      VD = aD(13725),
      eD = aD(43423),
      bD = aD(3476),
      WD = aD(13737),
      wD = aD(5769),
      MD = (aD(13754), aD(2007)),
      AD = aD(1435);

    function PD() {
      const {
        t: DD
      } = (0, ID.H)(), {
        userContext: ED
      } = (0, CD.d)(), aD = (0, cD.useMemo)((() => (0, jD.p)((0, FD.v)(ED))), [ED, ED.getOwnedCosmeticPacks(), ED.dailyDrop]), kD = (0, cD.useRef)(aD);
      kD.current = aD;
      const [TD, PD] = (0, cD.useState)(null), [GD, tD] = (0, cD.useState)(null);
      return (0, cD.useEffect)((() => {
        if ((0, wD.i)(), "off" === (0, yD.l)("joinWarm")) return void(0, SD.C)();
        const DD = "nearZero" === (0, VD.h)();
        let ED, aD = !1,
          cD = !1,
          mD = () => {},
          TD = null,
          ID = !1,
          CD = "pending",
          FD = null;
        const MD = () => !aD && (0, uD.h)() && !vD.d.get("isAppSkipped"),
          AD = () => {
            const DD = (0, jD.e)(kD.current),
              ED = DD.join(" ");
            if (null === FD || FD.urls !== ED) {
              const aD = {
                urls: ED,
                decoded: "pending"
              };
              FD = aD, (0, WD.e)(DD, WD.b, {
                lowPriority: !0
              }).then((DD => {
                aD.decoded = DD, KD()
              }))
            }
            return "decoded" === FD.decoded
          },
          ND = () => {
            let ED = !1;
            if (DD) {
              const DD = (0, jD.l)(kD.current),
                cD = DD >= 0 && !(0, wD.m)("emote wheel highlight");
              if (!(0, wD.m)("emote wheel closed") || cD && !ID) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (cD) {
                var aD;
                if (AD()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: DD
                };
                ED = "pending" === (null === (aD = FD) || void 0 === aD ? void 0 : aD.decoded)
              }
            }
            const cD = (0, eD.l)("all"),
              mD = void 0 !== cD ? (0, eD.i)(cD) : (0, eD.p)();
            if (void 0 !== mD) {
              if ("decoded" === CD) return {
                kind: "line",
                look: mD.look,
                line: mD
              };
              ED = ED || "pending" === CD
            }
            return ED ? "wait" : null
          },
          GD = (DD, ED) => {
            const kD = performance.now(),
              vD = (0, wD.q)(DD.look),
              nD = mD => {
                TD = null, aD || ("line" === DD.kind ? tD(null) : PD({
                  Vy: !1,
                  highlightSlotIdx: null
                })), mD && vD(), (0, SD.A)(DD.look, mD ? "drawn" : "cut short as the join's waits closed", performance.now() - kD), ED(), cD = !1
              };
            TD = () => {
              mD(), nD(!1)
            }, "line" === DD.kind ? tD(DD.line) : (ID = !0, PD({
              Vy: !0,
              highlightSlotIdx: DD.highlightSlotIdx
            })), mD = (0, WD.c)((() => {
              if ("emote wheel highlight" !== DD.look) return nD(!0), void KD();
              const ED = setTimeout((() => {
                nD(!0), KD()
              }), VD.e);
              mD = () => {
                clearTimeout(ED)
              }
            }))
          };

        function KD() {
          if (cD || !MD()) return;
          const DD = ND();
          if ("wait" !== DD) {
            if (null === DD) return ID = !1, void PD(null);
            cD = !0, mD = (0, WD.p)(WD.l, (DD => {
              const ED = MD() ? ND() : null;
              if ("wait" === ED || null === ED) return DD(), cD = !1, void KD();
              GD(ED, DD)
            }))
          }
        }
        const HD = () => {
            null !== TD ? TD() : (mD(), cD = !1)
          },
          QD = () => {
            HD(), ID = !1, PD(null)
          };
        (0, bD.i)(), (0, WD.e)(Object.values(bD.b), eD.e, {
          lowPriority: !0
        }).then((DD => {
          CD = DD, KD()
        })), AD();
        const rD = (0, uD.l)((() => {
            clearTimeout(ED), (0, uD.h)() ? KD() : ED = setTimeout((() => {
              (0, uD.h)() || QD()
            }), 0)
          })),
          qD = nD.b.onShownPackChange(wD.i),
          BD = sD.l.subscribe("appManagerUpdated|isAppSkipped", (DD => {
            DD ? QD() : KD()
          }));
        return KD(), () => {
          aD = !0, clearTimeout(ED), rD(), qD(), sD.l.unsubscribe(BD), HD()
        }
      }), []), (0, AD.jsxs)(AD.Fragment, {
        children: [null !== TD && (0, mD.createPortal)((0, AD.jsx)(ND, {
          slots: aD,
          look: TD,
          centreLabel: (0, jD.h)(aD, TD.highlightSlotIdx, DD)
        }), (0, MD.d)()), null !== GD && (0, AD.jsx)(eD.g, {
          ...GD
        })]
      })
    }

    function ND(DD) {
      let {
        slots: ED,
        look: aD,
        centreLabel: mD
      } = DD;
      const kD = (0, cD.useRef)(null);
      return (0, cD.useLayoutEffect)((() => {
        var DD;
        null === (DD = kD.current) || void 0 === DD || DD.toggleAttribute("inert", !0)
      }), []), (0, AD.jsx)("div", {
        ref: kD,
        className: TD()((0, jD.k)({
          closed: !0,
          closedDrawing: aD.Vy,
          closedHighlight: null !== aD.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, AD.jsx)(jD.c, {
          slots: ED,
          highlightedSlotIdx: aD.highlightSlotIdx,
          centreLabel: mD
        })
      })
    }
  },
  43465: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => LD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(727),
      vD = aD(10294),
      nD = aD(2820),
      sD = aD(2828),
      ID = aD(1522),
      uD = aD(5132),
      yD = aD(43468),
      SD = aD(2961),
      CD = aD(104),
      FD = aD(28),
      jD = aD(43068),
      VD = aD(409),
      eD = aD(715),
      bD = aD(442),
      WD = aD(1574),
      wD = aD(2952);

    function MD(DD, ED) {
      var aD;
      let {
        name: cD,
        ranks: mD,
        cosmetics: kD
      } = DD;
      const TD = (null !== (aD = null === ED || void 0 === ED ? void 0 : ED.tags) && void 0 !== aD ? aD : []).flatMap((DD => 0 === DD.length ? DD : [...DD, String.fromCharCode(8198)])),
        vD = (null === kD || void 0 === kD ? void 0 : kD.nameColour) === VD.d || null === kD || void 0 === kD ? void 0 : kD.nameColour;
      return [...TD, ...(0, eD.p)(mD, cD, vD)]
    }
    var AD = aD(43073),
      PD = aD(3979),
      ND = aD(3794),
      GD = aD(3788),
      tD = aD(3863),
      KD = aD(3769),
      HD = aD(3882),
      QD = aD(2729),
      rD = aD(1435);
    const qD = (0, cD.memo)((function(DD) {
      let {
        playerId: ED,
        player: aD,
        row: mD,
        columnKeys: TD,
        inTeamTable: vD,
        isOtherPlayer: nD,
        isFriend: sD,
        hiddenNames: ID
      } = DD;
      const uD = (0, cD.useRef)(null),
        {
          name: yD,
          cosmetics: VD
        } = aD,
        eD = (0, PD.j)(nD, yD, ID),
        bD = vD ? null : null === mD || void 0 === mD ? void 0 : mD.colour,
        WD = (0, cD.useMemo)((() => (0, SD.e)(bD, (DD => CSS.supports("color", DD)))), [bD]);
      ! function(DD, ED, aD) {
        (0, cD.useLayoutEffect)((() => {
          const aD = DD.current;
          if (!ED || !aD) return;
          const cD = [...aD.querySelectorAll(".LobbyLeaderboardValueBg")],
            mD = cD.map((DD => DD.parentElement)),
            kD = () => {
              const DD = aD.offsetWidth,
                ED = mD.map((DD => DD.offsetLeft + DD.clientLeft));
              cD.forEach(((aD, cD) => {
                aD.style.backgroundSize = `${DD}px 100%`, aD.style.backgroundPosition = ED[0] - ED[cD] + "px 0"
              }))
            };
          kD();
          const TD = new ResizeObserver(kD);
          for (const DD of mD) TD.observe(DD);
          return () => {
            TD.disconnect();
            for (const DD of cD) DD.style.backgroundSize = "", DD.style.backgroundPosition = ""
          }
        }), [DD, ED, aD])
      }(uD, WD.backgroundImage, TD);
      const wD = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            FD.l.Ou("OpenReportMenu", {
              playerEId: ED,
              playerName: yD,
              eu: null,
              serverChatMsgId: null
            })
          }
        },
        qD = (0, tD.e)(uD, (() => {
          var DD;
          return {
            ...(0, PD.h)(ED, yD),
            showLocation: !1,
            status: null,
            extraActions: [wD],
            moderationActions: null === yD ? [] : (0, AD.e)(yD),
            friendRequestSource: "leaderboard",
            anchor: null !== (DD = uD.current.querySelector(".PlayerPfpAndName")) && void 0 !== DD ? DD : uD.current
          }
        }), [ED, yD], eD);
      return (0, rD.jsxs)("tr", {
        ref: uD,
        className: kD()({
          LobbyLeaderboardOwnRow: !nD
        }),
        "data-pad-focusable": eD || void 0,
        "data-pad-key": `player:${ED}`,
        [GD.f]: eD || void 0,
        onClick: eD ? qD.toggle : void 0,
        onContextMenu: eD ? DD => {
          qD.openOnContextMenu(DD, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: eD ? DD => {
          (0, ND.c)(DD, (() => (0, PD.h)(ED, yD).playerSocialPreview))
        } : void 0,
        children: [TD.map((DD => {
          var ED, cD;
          return (0, rD.jsxs)("td", {
            className: kD()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === DD,
              LobbyLeaderboardValueHighlighted: !nD && ("name" === DD || !!bD)
            }),
            children: [(0, rD.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === DD && (0, rD.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [VD && (0, rD.jsx)(KD.e, {
                  cosmetics: VD
                }), (0, rD.jsx)(QD.c, {
                  text: MD(aD, mD),
                  friendBadgeFor: sD ? yD : void 0
                })]
              }), "name" !== DD && (0, rD.jsx)(QD.c, {
                text: null !== (ED = null === mD || void 0 === mD || null === (cD = mD.values) || void 0 === cD ? void 0 : cD[DD]) && void 0 !== ED ? ED : ""
              })]
            }), (0, rD.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: WD
            })]
          }, DD)
        })), nD && !eD && (0, rD.jsx)(jD.e, {
          triggerElementRef: uD,
          options: [{
            icon: wD.icon,
            text: wD.text,
            onPointerDown: wD.onClick
          }, ...null === yD || CD.featureFlags.useSocialFeatures ? [] : (0, HD.d)(null, yD)]
        })]
      })
    }));
    var BD = aD(43475),
      JD = aD(8689),
      RD = aD(1450),
      XD = aD(1170);

    function oD(DD) {
      return function(DD, ED) {
        return Math.round(DD / Math.max(1.35 * ED, 11))
      }(DD, (0, uD.V)(document))
    }
    const LD = (0, cD.memo)((function(DD) {
      let {
        fillsPage: ED = !1,
        teamColumns: aD = null
      } = DD;
      const {
        t: mD
      } = (0, ID.H)(), uD = (0, BD.c)(), SD = (0, nD.j)("players"), CD = (0, nD.j)("lobbyLeaderboardRows"), FD = (0, nD.j)("hiddenPlayerNames"), jD = (0, XD.k)(oD), eD = (0, RD.r)() && null !== aD, AD = (0, cD.useRef)(new Map), PD = (0, cD.useRef)(1), [, ND] = (0, cD.useReducer)((DD => DD + 1), 0);
      (0, cD.useEffect)((() => (0, sD.c)(ND)), []);
      const GD = (0, cD.useMemo)((() => aD ? ["name", ...aD] : Object.keys(null !== uD && void 0 !== uD ? uD : {}).filter((DD => !0 !== uD[DD].hidden))), [uD, aD]);
      if (!uD) return null;
      const tD = Object.keys(uD);
      tD.sort(((DD, ED) => uD[DD].sortPriority - uD[ED].sortPriority));
      const KD = [...SD.ids];
      KD.sort(((DD, ED) => {
        var aD, cD;
        const mD = null === (aD = CD[DD]) || void 0 === aD ? void 0 : aD.values,
          kD = null === (cD = CD[ED]) || void 0 === cD ? void 0 : cD.values;
        if (!mD || !kD) return 0;
        for (const TD of tD) {
          const DD = mD[TD],
            ED = kD[TD];
          let aD = 0;
          if ("string" == typeof DD && "string" == typeof ED ? aD = DD.localeCompare(ED) : "number" == typeof DD && "number" == typeof ED ? aD = DD - ED : "number" == typeof DD && "string" == typeof ED ? aD = 1 : "string" == typeof DD && "number" == typeof ED && (aD = -1), aD) return aD * ("ascending" === uD[TD].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const HD = DD => {
        var ED, aD;
        return null === (ED = CD[DD]) || void 0 === ED || null === (aD = ED.values) || void 0 === aD ? void 0 : aD[TD.D.team]
      };
      let LD, xD = [KD];
      if (ED) {
        const DD = DD => {
            const ED = "object" === typeof DD ? [DD].flat() : [String(DD)];
            return function(DD, ED) {
              let aD = .65 * Math.max(...DD.split("\n").map((DD => DD.length)));
              for (const mD of ED)
                if ("object" === typeof mD && "icon" in mD) aD += 1.8;
                else if ("object" === typeof mD && "entityName" in mD) {
                var cD;
                aD += 1.35 * (null !== (cD = mD.ranks) && void 0 !== cD ? cD : []).filter((DD => VD.n[DD].visible)).length
              } else(0, bD.Lb)(mD) && (aD += (0, wD.y)(mD, 16).width / 16 + .7);
              return aD
            }((0, yD.e)(mD, ED, FD), ED)
          },
          ED = GD.reduce(((ED, aD) => {
            var cD, mD;
            const kD = KD.map((ED => {
                var cD, mD, kD;
                return DD("name" === aD ? MD(SD.byId[ED], CD[ED]) : null !== (cD = null === (mD = CD[ED]) || void 0 === mD || null === (kD = mD.values) || void 0 === kD ? void 0 : kD[aD]) && void 0 !== cD ? cD : "")
              })),
              TD = Math.max(null !== (cD = AD.current.get(aD)) && void 0 !== cD ? cD : 0, DD(null !== (mD = uD[aD].displayName) && void 0 !== mD ? mD : ""), ...kD);
            return AD.current.set(aD, TD), ED + function(DD, ED) {
              return ("name" === DD ? Math.min(2 + Math.max(ED, .65 * WD.j), 32) : Math.min(ED, 24)) + 1
            }(aD, TD)
          }), 0);
        aD ? xD = function(DD, ED, aD) {
          const cD = new Map;
          for (const kD of DD) {
            var mD;
            const DD = ED(kD);
            cD.set(DD, [...null !== (mD = cD.get(DD)) && void 0 !== mD ? mD : [], kD])
          }
          return [...cD.values()].sort(((DD, ED) => Number(ED.includes(aD)) - Number(DD.includes(aD))))
        }(KD, HD, SD.localId) : (xD = function(DD, ED, aD, cD) {
          const mD = Math.min(cD, Math.round(DD.length / 5)),
            kD = Math.max(mD, Math.round(DD.length / 7)),
            TD = Math.max(1, Math.min(kD, Math.floor(aD / ED)));
          return Array.from({
            length: TD
          }, ((ED, aD) => DD.slice(Math.ceil(aD * DD.length / TD), Math.ceil((aD + 1) * DD.length / TD))))
        }(KD, ED, jD, PD.current), PD.current = xD.length);
        const cD = xD.map((DD => DD.length));
        LD = {
          "--rows": Math.max(1, eD ? KD.length : Math.max(...cD)),
          "--headings": eD ? xD.length : 1,
          "--tablesEms": (eD ? 1 : xD.length) * ED
        }
      }
      const iD = DD => {
          var ED;
          const aD = DD.includes(SD.localId),
            cD = DD.length,
            kD = 1 === cD ? mD("lobbyManage:playerCountOne") : mD("lobbyManage:playerCount", {
              count: String(cD)
            });
          return (0, rD.jsxs)(rD.Fragment, {
            children: [(0, rD.jsx)("b", {
              children: (0, rD.jsx)(QD.c, {
                text: null !== (ED = HD(DD[0])) && void 0 !== ED ? ED : ""
              })
            }), aD && mD("lobbyManage:yourTeam"), aD && !eD && " \u2022 ", !(aD && eD) && kD]
          })
        },
        zD = DD => GD.map((ED => {
          var cD;
          const mD = null !== aD && "name" === ED;
          return {
            key: ED,
            header: (0, rD.jsxs)("div", {
              className: kD()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === ED
              }),
              children: [mD && iD(DD), !mD && (0, rD.jsx)(QD.c, {
                text: null !== (cD = uD[ED].displayName) && void 0 !== cD ? cD : ""
              })]
            })
          }
        })),
        fD = vD.b.lobbyLeaderboardInfo.name.displayName,
        lD = !aD && 1 === GD.length && uD[GD[0]].displayName === fD;
      return (0, rD.jsx)("div", {
        className: kD()("LobbyLeaderboard", {
          FillsPage: ED,
          NoHeadings: lD,
          ByTeam: aD,
          Stacked: eD
        }),
        children: (0, rD.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: LD,
          children: xD.map(((DD, ED) => {
            var cD;
            return (0, rD.jsx)(JD.e, {
              columns: zD(DD),
              style: aD ? {
                "--team": null === (cD = CD[DD[0]]) || void 0 === cD ? void 0 : cD.colour
              } : void 0,
              rows: DD,
              getRowKey: DD => DD,
              renderRow: DD => {
                const ED = SD.byId[DD];
                return (0, rD.jsx)(qD, {
                  playerId: DD,
                  player: ED,
                  row: CD[DD],
                  columnKeys: GD,
                  inTeamTable: null !== aD,
                  isOtherPlayer: DD !== SD.localId,
                  isFriend: (0, sD.d)(ED.name, FD),
                  hiddenNames: FD
                })
              }
            }, ED)
          }))
        })
      })
    }))
  },
  43468: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      f: () => TD
    });
    var cD = aD(148),
      mD = aD(1522);

    function kD(DD, ED, aD) {
      return ED.map((ED => {
        if ("string" === typeof ED) return ED;
        const cD = "str" in ED ? ED.str : ED;
        return "string" === typeof cD ? cD : "entityName" in cD ? cD.entityName : "translationKey" in cD ? DD(cD.translationKey, (0, mD.r)(cD.params, aD)) : ""
      })).join("")
    }

    function TD(DD, ED, aD, kD, TD) {
      return TD - kD < 6e4 ? DD(`${aD}JustNow`) : DD(aD, {
        time: (0, cD.U)((0, mD.p)(ED, aD), kD, TD)
      })
    }
  },
  43398: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => MD,
      f: () => wD
    });
    var cD = aD(4753),
      mD = aD(2e3),
      kD = aD(70),
      TD = aD(43402),
      vD = aD(4705),
      nD = aD(1645),
      sD = aD(2772),
      ID = aD(2729),
      uD = aD(2012),
      yD = aD(1522),
      SD = aD(43408),
      CD = aD(1399),
      FD = aD.n(CD),
      jD = aD(1803),
      VD = aD(25),
      eD = aD(1911),
      bD = aD(1606),
      WD = aD(1435);
    const wD = "SleepingOverlay";

    function MD() {
      const {
        t: DD
      } = (0, yD.H)(), {
        hideAds: ED
      } = (0, VD.n)(["hideAds"]), [aD, CD] = (0, kD.useState)(!1), [MD, PD] = (0, kD.useState)(null), [ND, GD] = (0, kD.useState)(1), [tD, KD] = (0, kD.useState)(!1), [HD, QD] = (0, kD.useState)(!1), rD = HD || ED, qD = (0, kD.useRef)(0), BD = (0, kD.useRef)(!1), JD = (0, kD.useRef)(!1), RD = (0, kD.useRef)(), XD = (0, kD.useRef)(null);

      function oD() {
        const DD = HD ? "Rested Speed" : null;
        sD.gameBridge.send("wakeUp", rD ? null !== MD && void 0 !== MD ? MD : DD : null), XD.current = null, CD(!1), PD(null), GD(1), KD(!1), QD(!1)
      }

      function LD() {
        return !tD && (oD(), !0)
      }
      return (0, mD.e)("PlayerPhysicsTypeUpdate", (DD => {
        DD !== XD.current && (XD.current = DD, DD === TD.p.SLEEPING ? (JD.current || (qD.current = sD.gameBridge.lookup("cameraZoom", null), JD.current = !0), BD.current = !0, sD.gameBridge.send("setCameraZoom", 3), CD(!0), GD(function() {
          for (const DD of sD.gameBridge.lookup("blocksStandingOn", null)) {
            if (SD.d.leafBeds.includes(DD)) return console.log(`Found leaf bed: ${DD}`), 1;
            if (SD.d.woolBeds.includes(DD)) return console.log(`Found woold bed: ${DD}`), 2;
            if (SD.d.strongBeds.includes(DD)) return console.log(`Found strong bed ${DD}`), 3
          }
          return 1
        }())) : (JD.current = !1, CD(!1), PD(null), GD(1)))
      })), (0, kD.useEffect)((() => () => {
        (0, nD.s)(wD)
      }), []), (0, kD.useEffect)((() => {
        aD ? (0, nD.v)(wD) : ((0, nD.s)(wD), BD.current && (sD.gameBridge.send("setCameraZoom", qD.current), BD.current = !1))
      }), [aD]), (0, bD.v)("overlay", RD, LD, aD), (0, WD.jsx)(cD.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: aD,
        timeout: 300,
        nodeRef: RD,
        unmountOnExit: !0,
        children: (0, WD.jsx)("div", {
          ref: RD,
          "data-click-sound": "off",
          onClick: DD => {
            LD() && DD.stopPropagation()
          },
          children: (0, WD.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [ED && (0, WD.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: DD("classicGame:chooseARestedPerk")
            }), (0, WD.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: vD.g.map((aD => (0, WD.jsxs)(AD, {
                restedEffect: aD,
                Sv: MD,
                setChosenRestedEffect: PD,
                canClear: ED,
                children: [(0, WD.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, WD.jsx)(ID.c, {
                    text: [{
                      icon: aD
                    }]
                  }), vD.d[aD].shortName]
                }), (0, WD.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: DD(vD.d[aD].description, {
                    time: vD.d[aD].effectLevelDurations[ND] / 6e4
                  })
                })]
              }, aD)))
            }), (0, WD.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, WD.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, WD.jsxs)(uD.h, {
                className: "SleepingOverlayWakeUpButton",
                onClick: DD => {
                  rD ? oD() : (KD(!0), (0, jD.cb)((() => {
                    KD(!1), QD(!0)
                  }), !0)), DD.stopPropagation()
                },
                loading: tD,
                children: [!rD && (0, WD.jsxs)(WD.Fragment, {
                  children: [(0, WD.jsx)(eD.e, {
                    name: "film"
                  }), " ", DD("classicGame:watchAdToGetRestedPerk")]
                }), rD && DD("classicGame:wakeUp")]
              }), (0, WD.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, WD.jsx)("div", {
                  className: FD()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === ND
                  }),
                  children: (0, WD.jsx)(ID.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, WD.jsx)("div", {
                  className: FD()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === ND
                  }),
                  children: (0, WD.jsx)(ID.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, WD.jsx)("div", {
                  className: FD()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === ND
                  }),
                  children: (0, WD.jsx)(ID.c, {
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
    const AD = (0, kD.memo)((function(DD) {
      let {
        children: ED,
        restedEffect: aD,
        Sv: cD,
        setChosenRestedEffect: mD,
        canClear: kD
      } = DD;
      return aD === cD ? (0, WD.jsx)(uD.m, {
        onClick: DD => {
          kD && mD(null), DD.stopPropagation()
        },
        children: ED
      }) : (0, WD.jsx)(uD.i, {
        onClick: DD => {
          mD(aD), DD.stopPropagation()
        },
        children: ED
      })
    }))
  },
  43112: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => FD,
      g: () => CD,
      j: () => bD,
      k: () => VD,
      l: () => eD,
      n: () => jD,
      o: () => SD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(43105),
      vD = aD(28),
      nD = aD(4945),
      sD = aD(1598),
      ID = aD(7116),
      uD = aD(43121),
      yD = aD(1435);

    function SD(DD, ED) {
      const aD = (0, cD.useRef)(null);
      return (0, cD.useLayoutEffect)((() => (TD.k.set(DD, aD.current, ED), () => {
        TD.k.set(DD, null)
      })), [DD, ED]), aD
    }
    const CD = {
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
      FD = (0, cD.forwardRef)((function(DD, ED) {
        let {
          slot: aD,
          canvasZone: mD = !1,
          lit: TD = !1,
          label: nD,
          className: sD,
          children: uD,
          ...SD
        } = DD;
        return (0, cD.useEffect)((() => (vD.l.Ou(ID.c), ID.r)), []), (0, yD.jsx)("div", {
          ref: ED,
          className: kD()("TouchKeyHit", `TouchSlot${aD}`, sD, {
            CanvasZone: mD
          }),
          ...SD,
          children: (0, yD.jsxs)("div", {
            className: kD()("TouchKey", {
              Lit: TD,
              Labelled: void 0 !== nD
            }),
            children: [uD, void 0 !== nD && (0, yD.jsx)("span", {
              className: "TouchKeyLabel",
              children: nD
            })]
          })
        })
      }));

    function jD(DD, ED) {
      (0, cD.useEffect)((() => () => {
        ED.current && (ED.current = !1, (0, nD.w)(DD, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function VD(DD) {
      const ED = ED => aD => {
        (0, sD.i)(aD.currentTarget, ED), DD(ED, aD.nativeEvent)
      };
      return {
        onPointerDown: ED(!0),
        onPointerUp: ED(!1),
        onPointerCancel: ED(!1)
      }
    }

    function eD(DD, ED) {
      const aD = (0, cD.useRef)(!1);
      jD(DD, aD);
      const mD = (0, cD.useRef)(null),
        kD = (ED, cD) => {
          ED && aD.current && (0, nD.w)(DD, !1, cD), aD.current = ED, (0, nD.w)(DD, ED, cD)
        },
        TD = () => {
          aD.current && (mD.current && (0, sD.i)(mD.current, !1), kD(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, cD.useEffect)((() => {
        ED || TD()
      }), [ED]);
      const vD = (0, uD.c)(TD, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: mD,
        handlers: {
          ...vD,
          ...VD(kD)
        }
      }
    }

    function bD(DD, ED) {
      return DD.filter((DD => null !== DD)).slice(0, ED.length).map(((DD, aD) => {
        const mD = ED[aD];
        return (0, yD.jsx)(cD.Fragment, {
          children: DD.render(mD)
        }, `${DD.id}:${mD}`)
      }))
    }
  },
  8689: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1435);

    function vD(DD) {
      let {
        columns: ED,
        rows: aD,
        getRowKey: mD,
        renderRow: vD,
        className: nD,
        style: sD
      } = DD;
      return (0, TD.jsxs)("table", {
        className: kD()("Table", nD),
        style: sD,
        children: [(0, TD.jsx)("thead", {
          children: (0, TD.jsx)("tr", {
            children: ED.map((DD => (0, TD.jsx)("th", {
              children: DD.header
            }, DD.key)))
          })
        }), (0, TD.jsx)("tbody", {
          children: aD.map(((DD, ED) => (0, TD.jsx)(cD.Fragment, {
            children: vD(DD, ED)
          }, mD(DD))))
        })]
      })
    }
  },
  43042: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      h: () => vD,
      i: () => sD
    });
    var cD = aD(70);
    const mD = new Set,
      kD = new Set;

    function TD() {
      for (const DD of kD) DD()
    }

    function vD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, cD.useEffect)((() => DD ? function() {
        const DD = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return mD.add(DD), TD(), () => {
          mD.delete(DD) && TD()
        }
      }(ED) : void 0), [DD, ED]), (0, cD.useEffect)((() => {
        DD && TD()
      }), [DD, aD])
    }

    function nD() {
      const DD = [];
      for (const {
          element: aD
        }
        of mD) {
        var ED;
        if (null === aD) return {
          anywhere: !0,
          boxes: []
        };
        const cD = null === (ED = aD.current) || void 0 === ED ? void 0 : ED.getBoundingClientRect();
        cD && cD.width > 0 && DD.push(cD)
      }
      return {
        anywhere: !1,
        boxes: DD
      }
    }

    function sD(DD) {
      return kD.add(DD), () => {
        kD.delete(DD)
      }
    }
  },
  43168: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(70),
      mD = aD(13624),
      kD = aD(2820);

    function TD(DD) {
      (0, kD.e)("shotDamageToShow", DD);
      const ED = (0, cD.useRef)(DD);
      (0, cD.useLayoutEffect)((() => {
        ED.current = DD
      })), (0, cD.useEffect)((() => (0, mD.k)((() => {
        ED.current()
      }))), [])
    }
  },
  43121: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD
    });
    var cD = aD(70);
    const mD = new Set;

    function kD(DD) {
      const ED = new Set(Array.from(DD.touches, (DD => DD.identifier)));
      for (const aD of mD) {
        for (const DD of aD.ids) ED.has(DD) || aD.ids.delete(DD);
        if (0 === aD.ids.size) {
          mD.delete(aD);
          aD.pressesOnPointerDown && "touchstart" === DD.type && Array.from(DD.changedTouches).some((DD => DD.target instanceof Node && aD.element.contains(DD.target))) || aD.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const vD of ["touchstart", "touchmove"]) window.addEventListener(vD, kD, {
        capture: !0,
        passive: !0
      });

    function TD(DD) {
      let {
        pressesOnPointerDown: ED = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aD = (0, cD.useRef)(DD);
      aD.current = DD;
      const kD = (0, cD.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: ED,
        release: () => {
          aD.current()
        }
      });
      (0, cD.useEffect)((() => {
        const DD = kD.current;
        return () => {
          mD.delete(DD), DD.ids.clear()
        }
      }), []);
      const TD = DD => {
        const ED = kD.current;
        for (const aD of Array.from(DD.changedTouches)) ED.ids.delete(aD.identifier);
        0 === ED.ids.size && mD.delete(ED)
      };
      return {
        onTouchStart: DD => {
          const ED = kD.current;
          ED.element = DD.currentTarget;
          for (const aD of Array.from(DD.changedTouches)) aD.target instanceof Node && DD.currentTarget.contains(aD.target) && ED.ids.add(aD.identifier);
          ED.ids.size > 0 && mD.add(ED)
        },
        onTouchEnd: TD,
        onTouchCancel: TD
      }
    }
  },
  43139: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      e: () => mD,
      i: () => kD
    });
    var cD = aD(70);

    function mD(DD) {
      return vD(DD, nD)
    }

    function kD(DD) {
      return vD(DD, sD)
    }

    function TD(DD) {
      return `${Math.floor(DD/60)}:${String(DD%60).padStart(2,"0")}`
    }

    function vD(DD, ED) {
      const [, aD] = (0, cD.useState)(null);
      return (0, cD.useEffect)((() => {
        if (0 === DD) return;
        const cD = window.setInterval((() => {
          const cD = ED(DD);
          aD((ED => (null === ED || void 0 === ED ? void 0 : ED.endsAt) === DD && ED.value === cD ? ED : {
            endsAt: DD,
            value: cD
          }))
        }), 250);
        return () => {
          window.clearInterval(cD)
        }
      }), [DD, ED]), ED(DD)
    }

    function nD(DD) {
      return (DD - performance.now()) / 1e3
    }

    function sD(DD) {
      return Math.max(0, Math.ceil(nD(DD)))
    }
  },
  43208: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => uD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(2361),
      vD = aD(2012),
      nD = aD(2025),
      sD = aD(1911),
      ID = aD(1435);

    function uD(DD) {
      let {
        label: ED,
        icon: aD,
        placeholder: mD,
        onSubmit: uD
      } = DD;
      const yD = (0, cD.useRef)(null),
        [SD, CD] = (0, cD.useState)(""),
        [FD, jD] = (0, cD.useState)("Enter"),
        [VD, eD] = (0, cD.useState)(null);
      (0, cD.useEffect)((() => {
        if ("Success" !== FD && "Error" !== FD) return;
        const DD = setTimeout((() => {
          "Success" === FD && yD.current && (yD.current.value = "", CD("")), jD("Enter")
        }), "Success" === FD ? 1e3 : 4e3);
        return () => {
          clearTimeout(DD)
        }
      }), [FD]);
      const bD = () => {
        const DD = SD.trim();
        "" !== DD && "Enter" === FD && (jD("Loading"), uD(DD).then((DD => {
          yD.current && ("error" in DD ? null === DD.error ? jD("Enter") : (eD(DD.error), jD("Error")) : jD("Success"))
        })))
      };
      return (0, ID.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: DD => {
          DD.target === yD.current && "Escape" !== DD.key && DD.stopPropagation()
        },
        children: [(0, ID.jsxs)("div", {
          className: kD()("AddFriendBodyOverlay", `AddFriendBodyOverlay${FD}`),
          children: ["Loading" === FD && (0, ID.jsx)(nD.c, {}), "Success" === FD && (0, ID.jsx)(sD.e, {
            name: "check"
          }), "Error" === FD && VD]
        }), (0, ID.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, ID.jsx)(TD.c, {
            className: "PlayerSearchInput",
            domRef: yD,
            maxLength: 32,
            placeholderText: mD,
            ariaLabel: mD,
            stopPropagation: !1,
            onValueChange: DD => {
              CD(DD)
            },
            onEnter: bD
          }), (0, ID.jsxs)(vD.h, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== FD || "" === SD.trim(),
            onClick: bD,
            children: [(0, ID.jsx)(sD.e, {
              name: aD
            }), " ", ED]
          })]
        })]
      })
    }
  },
  43193: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => uD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1522),
      vD = aD(1911),
      nD = aD(1435);
    const sD = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      ID = ["unlisted", "public", "whitelist", "private"];

    function uD(DD) {
      let {
        visibility: ED,
        onPick: aD
      } = DD;
      const {
        t: mD
      } = (0, TD.H)(), uD = (0, cD.useRef)([]);
      return (0, nD.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": mD("worldSocial:whoCanJoin"),
        children: ID.map(((DD, cD) => {
          const TD = DD === ED;
          return (0, nD.jsxs)("button", {
            ref: DD => {
              uD.current[cD] = DD
            },
            type: "button",
            className: kD()("WorldSocialTile", {
              WorldSocialTileSelected: TD
            }),
            "aria-pressed": TD,
            tabIndex: TD ? 0 : -1,
            onKeyDown: DD => {
              ((DD, ED) => {
                const aD = "ArrowRight" === DD.key || "ArrowDown" === DD.key ? 1 : "ArrowLeft" === DD.key || "ArrowUp" === DD.key ? -1 : 0;
                var cD;
                0 !== aD && (DD.preventDefault(), null === (cD = uD.current[(ED + aD + ID.length) % ID.length]) || void 0 === cD || cD.focus())
              })(DD, cD)
            },
            onClick: () => {
              aD(DD)
            },
            children: [(0, nD.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, nD.jsx)(vD.e, {
                name: sD[DD]
              })
            }), (0, nD.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, nD.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: mD(`worldSocial:${DD}`)
              }), (0, nD.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: mD(`worldSocial:${DD}Description`)
              })]
            })]
          }, DD)
        }))
      })
    }
  },
  43201: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD
    });
    var cD = aD(1522),
      mD = aD(4014),
      kD = aD(7544),
      TD = aD(1435);

    function vD(DD) {
      let {
        My: ED,
        children: aD,
        ...vD
      } = DD;
      const {
        t: nD
      } = (0, cD.H)();
      return (0, TD.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          ED.onChange(!ED.on)
        },
        children: (0, TD.jsx)(mD.g, {
          ...vD,
          opensProfileCard: !1,
          children: (0, TD.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: DD => {
              DD.stopPropagation()
            },
            children: [aD, (0, TD.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, TD.jsx)(kD.d, {
                checked: ED.on,
                disabled: !1,
                ariaLabel: nD("worldSocial:letJoin", {
                  playerName: vD.playerSocialPreview.name
                }),
                onChange: DD => {
                  ED.onChange(DD.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  43191: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => uD
    });
    var cD = aD(1522),
      mD = aD(5006),
      kD = aD(7457),
      TD = aD(39923),
      vD = aD(39928),
      nD = aD(2012),
      sD = aD(1911),
      ID = aD(1435);

    function uD(DD) {
      let {
        worldCode: ED,
        message: aD,
        discordInvite: uD,
        pending: yD
      } = DD;
      const {
        t: SD
      } = (0, cD.H)(), CD = (0, mD.e)(), FD = (0, TD.f)(CD && null === aD);
      return null !== aD ? (0, ID.jsxs)("div", {
        className: "InviteLinkRow WorldLinkRowMessage",
        children: [(0, ID.jsx)(sD.e, {
          name: "lock"
        }), (0, ID.jsx)("span", {
          children: aD
        })]
      }) : (0, ID.jsx)(vD.b, {
        kind: CD ? "link" : "code",
        text: CD ? FD : ED,
        label: SD(CD ? "worldSocial:worldLink" : "worldSocial:worldCode"),
        clickId: "world_social.copy_link",
        pending: yD,
        extraButton: uD && (0, ID.jsxs)(nD.h, {
          className: "InviteLinkRowCopy",
          disabled: yD,
          onClick: kD.openDiscordInvite,
          children: [(0, ID.jsx)(sD.e, {
            name: "user-plus"
          }), " ", SD("general:invite")]
        })
      })
    }
  },
  43196: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => SD,
      h: () => yD,
      k: () => uD
    });
    var cD = aD(409),
      mD = aD(1522),
      kD = aD(2246),
      TD = aD(4014),
      vD = aD(3401),
      nD = aD(2012),
      sD = aD(43201),
      ID = aD(1435);

    function uD(DD, ED) {
      var aD;
      return {
        isError: !1,
        name: DD,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== ED && void 0 !== ED ? ED : {},
        nameColour: null !== (aD = null === ED || void 0 === ED ? void 0 : ED.nameColour) && void 0 !== aD ? aD : cD.d,
        location: {
          status: "offline"
        }
      }
    }

    function yD(DD) {
      let {
        player: ED,
        isFriend: aD = !1,
        status: cD,
        showLocation: nD = void 0 === cD,
        My: uD,
        onSendFriendRequest: yD,
        actions: SD,
        zIndex: CD
      } = DD;
      const {
        t: FD
      } = (0, mD.H)();
      let jD = cD;
      null !== uD && void 0 !== uD && uD.on && (jD = (0, ID.jsxs)(ID.Fragment, {
        children: [null !== cD && void 0 !== cD ? cD : (0, ID.jsx)(vD.b, {
          socialPreview: ED
        }), (0, ID.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", FD("worldSocial:canJoin")]
        })]
      }));
      const VD = {
        playerSocialPreview: ED,
        isFriend: aD,
        hideFriendBadge: !0,
        onFriendRemoved: aD ? DD => {
          kD.b.removeFriendFromState(DD)
        } : void 0,
        status: jD,
        showLocation: nD,
        onSendFriendRequest: yD,
        zIndex: CD
      };
      return uD ? (0, ID.jsx)(sD.d, {
        ...VD,
        My: uD,
        children: SD
      }) : (0, ID.jsx)(TD.g, {
        ...VD,
        opensProfileCard: !1,
        children: SD || void 0
      })
    }

    function SD(DD) {
      let {
        row: ED,
        My: aD,
        canInvite: cD,
        pending: kD,
        invited: TD,
        onInvite: vD,
        zIndex: sD
      } = DD;
      const {
        t: uD
      } = (0, mD.H)(), SD = "online" === ED.place ? nD.h : nD.i;
      return (0, ID.jsx)(yD, {
        player: ED.friend,
        isFriend: !0,
        status: "here" === ED.place ? uD("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        My: aD,
        zIndex: sD,
        actions: cD && (0, ID.jsx)(SD, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: kD || TD,
          onClick: vD,
          ariaLabel: `${uD("worldSocial:invite")} ${ED.friend.name}`,
          children: uD(TD ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  43177: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID,
      i: () => nD,
      j: () => SD
    });
    var cD = aD(70),
      mD = aD(3259),
      kD = aD(2797),
      TD = aD(1456),
      vD = aD(2255);

    function nD(DD) {
      const ED = {
        lobbyName: DD,
        answer: null,
        response: mD.b.getSocialSettings(DD)
      };
      return ED.response.then((DD => {
        ED.answer = DD
      })), ED
    }
    const sD = new Map;

    function ID(DD) {
      sD.set(DD.lobbyName, DD)
    }
    const uD = new Map;

    function yD() {
      var DD, ED;
      return null !== (DD = null === (ED = TD.userContextManager.peekCurrentUserContextOwner()) || void 0 === ED ? void 0 : ED.whamm) && void 0 !== DD ? DD : null
    }

    function SD(DD) {
      const [ED] = (0, cD.useState)((() => function(DD) {
        var ED;
        const aD = null !== (ED = sD.get(DD)) && void 0 !== ED ? ED : null;
        return null !== aD && void 0 !== aD && aD.answer && "error" in aD.answer ? null : aD
      }(DD))), [aD] = (0, cD.useState)((() => function(DD, ED) {
        if (null !== ED && void 0 !== ED && ED.answer && "settings" in ED.answer) return {
          settings: ED.answer.settings,
          cached: !1
        };
        const aD = function(DD) {
          var ED;
          if (!DD) return null;
          const aD = "owner" === DD.you.role || "coOwner" === DD.you.role;
          return {
            visibility: DD.visibility,
            canManage: aD,
            whitelist: aD ? [...null !== (ED = DD.whitelist) && void 0 !== ED ? ED : []] : []
          }
        }(kD.e.get("lobbyManage"));
        if (aD) return {
          settings: aD,
          cached: !1
        };
        const cD = uD.get(DD),
          mD = yD(),
          TD = cD && null !== mD && cD.account === mD && !cD.settings.canManage ? cD.settings : null;
        return {
          settings: TD,
          cached: null !== TD
        }
      }(DD, ED))), [TD, nD] = (0, cD.useState)(aD.settings), [ID, SD] = (0, cD.useState)(null === aD.settings || aD.cached), [CD, FD] = (0, cD.useState)(!0), jD = (0, cD.useRef)(TD);
      jD.current = TD;
      const VD = (0, cD.useRef)(aD.cached),
        eD = (0, cD.useRef)(0),
        bD = (0, cD.useRef)(0),
        WD = (0, cD.useRef)(!1),
        wD = (0, cD.useRef)(!0),
        MD = (0, cD.useCallback)(((ED, aD) => {
          VD.current = !1, null !== aD && aD === yD() && uD.set(DD, {
            account: aD,
            settings: ED
          })
        }), [DD]),
        AD = (0, cD.useCallback)((async ED => {
          const aD = ++eD.current,
            cD = yD(),
            kD = await (null !== ED && void 0 !== ED ? ED : mD.b.getSocialSettings(DD));
          wD.current && aD === eD.current && (FD(!1), SD(!1), "error" in kD ? VD.current && (VD.current = !1, uD.delete(DD), jD.current = null, nD(null)) : (MD(kD.settings, cD), nD(kD.settings)))
        }), [DD, MD]),
        PD = (0, cD.useCallback)((() => {
          FD(!0), AD()
        }), [AD]),
        ND = (0, cD.useCallback)((() => {
          bD.current > 0 ? WD.current = !0 : AD()
        }), [AD]);
      (0, cD.useEffect)((() => (wD.current = !0, sD.delete(DD), FD(!0), AD(null === ED || void 0 === ED ? void 0 : ED.response), () => {
        wD.current = !1
      })), [AD, DD, ED]);
      const GD = DD => {
        eD.current++, VD.current = !1, FD(!1), SD(!1), jD.current = DD, nD(DD)
      };
      return {
        settings: TD,
        unconfirmed: ID,
        loading: CD,
        retry: PD,
        refresh: ND,
        change: async function(ED, aD) {
          let {
            quiet: cD = !1,
            onAnswer: kD
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const TD = jD.current;
          if (null === TD) return !1;
          const nD = yD();
          GD(aD(TD)), bD.current > 0 && (WD.current = !0), bD.current++;
          const sD = await mD.b.setSocialSettings(DD, ED);
          bD.current--;
          const ID = !("error" in sD);
          if (!wD.current) return ID;
          if (null === kD || void 0 === kD || kD(sD), cD);
          else if ("error" in sD) vD.h.showMessage({
            translationKey: sD.error
          });
          else
            for (const DD of sD.notFound) vD.h.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: DD
              }
            });
          if (bD.current > 0) return ID;
          const uD = WD.current;
          return WD.current = !1, !uD && "settings" in sD ? (MD(sD.settings, nD), GD(sD.settings)) : (uD || GD(TD), AD()), ID
        }
      }
    }
  },
  43183: (DD, ED, aD) => {
    function cD(DD, ED) {
      const aD = ED.toLowerCase();
      for (const cD of DD)
        if (cD.toLowerCase() === aD) return !0;
      return !1
    }

    function mD(DD, ED, aD) {
      const mD = [],
        kD = [],
        TD = [];
      for (const vD of DD) !vD.isError && vD.name && ("inGame" === vD.location.status && vD.location.inLobbyName === ED || cD(aD, vD.name) ? kD.push({
        friend: vD,
        place: "here"
      }) : "offline" === vD.location.status ? TD.push({
        friend: vD,
        place: "offline"
      }) : mD.push({
        friend: vD,
        place: "online"
      }));
      return [...mD, ...kD, ...TD]
    }

    function kD(DD, ED, aD) {
      const mD = [],
        kD = DD.flatMap((DD => "here" === DD.place ? [DD.friend.name] : []));
      for (const TD of [...kD, ...ED]) cD(mD, TD) || cD(aD, TD) || mD.push(TD);
      return mD
    }

    function TD(DD, ED) {
      return null === DD || void 0 === DD || !DD.canManage || cD(DD.whitelist, ED) ? "none" : "whitelist" === DD.visibility ? "required" : "quiet"
    }

    function vD(DD) {
      if (null === DD) return !0;
      const {
        visibility: ED
      } = DD;
      return "public" === ED || "unlisted" === ED || "whitelist" === ED && DD.canManage
    }

    function nD(DD, ED, aD) {
      if (aD) {
        const aD = ED.filter((ED => !cD(DD.whitelist, ED)));
        return {
          ...DD,
          whitelist: [...DD.whitelist, ...aD]
        }
      }
      return {
        ...DD,
        whitelist: DD.whitelist.filter((DD => !cD(ED, DD)))
      }
    }

    function sD(DD, ED) {
      const aD = [];
      for (let cD = 0; cD < DD.length; cD += ED) aD.push(DD.slice(cD, cD + ED));
      return aD
    }
    aD.d(ED, {
      d: () => vD,
      f: () => kD,
      i: () => mD,
      m: () => cD,
      n: () => sD,
      p: () => TD,
      s: () => nD
    })
  },
  43123: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      f: () => nD
    });
    var cD = aD(70),
      mD = aD(28),
      kD = aD(2e3);
    const TD = "crouchKeyHint";

    function vD(DD) {
      mD.l.Ou(TD, DD)
    }

    function nD() {
      const [DD, ED] = (0, cD.useState)(!1), aD = (0, cD.useRef)(null);
      return (0, kD.e)("crouchKeyHint", (DD => {
        null !== aD.current && clearTimeout(aD.current), ED(DD > 0), aD.current = DD > 0 ? setTimeout((() => {
          ED(!1)
        }), DD) : null
      })), (0, cD.useEffect)((() => () => {
        null !== aD.current && clearTimeout(aD.current)
      }), []), DD
    }
  },
  43463: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => uD,
      i: () => TD,
      k: () => yD,
      l: () => ID,
      o: () => sD,
      r: () => nD
    });
    var cD = aD(70),
      mD = aD(905);
    const kD = {
      frame: DD => {
        const ED = requestAnimationFrame((() => {
          DD()
        }));
        return () => {
          cancelAnimationFrame(ED)
        }
      },
      afterFrame: DD => {
        const ED = setTimeout(DD, 0);
        return () => {
          clearTimeout(ED)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class TD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mD.f,
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = DD, this.page = ED, this.onHiddenMount = aD, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (DD(), () => {}) : (ED ? this.waiting.unshift(DD) : this.waiting.push(DD), this.schedule(), () => {
          const ED = this.waiting.indexOf(DD);
          ED >= 0 && (this.waiting.splice(ED, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(DD) {
        this.finishing = !0, this.allMounted.length = 0;
        const ED = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? DD() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(ED))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? ED() : this.page.afterFrame(ED)
      }
      whenAllMounted(DD) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (DD(), () => {}) : (this.allMounted.push(DD), () => {
          const ED = this.allMounted.indexOf(DD);
          ED >= 0 && this.allMounted.splice(ED, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const ED = performance.now();
        for (; this.waiting.length > 0 && DD() && (this.mountNext(), !(performance.now() - ED >= 30)););
      }
      mountWhile(DD) {
        for (; this.waiting.length > 0 && DD();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((DD => {
          this.cancelIdle = null, this.mountForTask((() => DD.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const DD = this.waiting.shift(),
          ED = !this.shown,
          aD = performance.now();
        try {
          DD()
        } finally {
          ED && this.onHiddenMount(performance.now() - aD), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const DD of this.allMounted.splice(0)) DD()
        }
      }
      stop() {
        var DD, ED, aD;
        null === (DD = this.cancelIdle) || void 0 === DD || DD.call(this), this.cancelIdle = null, null === (ED = this.cancelFrame) || void 0 === ED || ED.call(this), this.cancelFrame = null, null === (aD = this.cancelAfterFrame) || void 0 === aD || aD.call(this), this.cancelAfterFrame = null
      }
    }
    let vD = null;

    function nD(DD) {
      return vD = DD, () => {
        vD === DD && (vD = null)
      }
    }

    function sD() {
      var DD;
      null === (DD = vD) || void 0 === DD || DD.hurry()
    }

    function ID(DD) {
      null !== vD ? vD.finish(DD) : DD()
    }
    const uD = (0, cD.createContext)(null);

    function yD(DD) {
      let {
        children: ED,
        first: aD = !1
      } = DD;
      const mD = (0, cD.useContext)(uD),
        [kD, TD] = (0, cD.useState)(null === mD);
      return (0, cD.useEffect)((() => {
        if (!kD && null !== mD) return mD.request((() => {
          TD(!0)
        }), aD)
      }), [aD, kD, mD]), kD ? (0, cD.createElement)(cD.Fragment, null, ED) : null
    }
  },
  43475: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD
    });
    var cD = aD(70),
      mD = aD(4967);

    function kD() {
      const DD = (0, mD.l)("lobbyLeaderboardInfo");
      return (0, cD.useMemo)((() => function(DD) {
        if (null === DD) return null;
        const ED = Object.entries(DD),
          aD = ED.filter((DD => {
            let [, ED] = DD;
            return void 0 !== ED
          }));
        if (aD.length === ED.length) return DD;
        const cD = Object.fromEntries(aD),
          mD = Object.keys(DD).filter((DD => !Object.hasOwn(cD, DD)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${mD.join(", ")}`), cD
      }(DD)), [DD])
    }
  },
  43131: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD
    });
    var cD = aD(120),
      mD = aD(25),
      kD = aD(2820),
      TD = aD(1803),
      vD = aD(2079);

    function nD() {
      const DD = (0, vD.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: ED,
          review: aD
        } = (0, kD.j)("connectedGame");
      return () => {
        aD ? (0, vD.navigateToHomePage)() : (0, TD.eb)((() => {
          (0, mD.j)("inGameReplay"), DD((0, cD.e)(ED))
        }), "video_start")
      }
    }
  },
  43161: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD
    });
    const cD = [{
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

    function mD(DD, ED, aD) {
      const mD = Math.abs(DD - ED),
        kD = Date.now() - aD;
      for (const TD of cD)
        if (DD < TD.maxDist) return mD >= TD.hardUpdateDist || kD > TD.timeBetweenSoftChecks && mD >= TD.softUpdateDist;
      return !1
    }
  },
  43450: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      h: () => uD,
      j: () => SD
    });
    var cD = aD(433),
      mD = aD(44),
      kD = aD(10903);
    const TD = "replayFileKeptForReload",
      vD = "replayFileKeptForReloadAt",
      nD = "replayFileKeptForReloadTab",
      sD = 3e5,
      ID = 5e3;
    async function uD(DD, ED) {
      const aD = Date.now(),
        kD = {
          at: aD,
          bytes: DD,
          source: ED
        },
        sD = await Promise.race([(async () => await mD.d.setItem(vD, aD) && mD.d.setItem(TD, kD))(), (0, cD.S)(ID).then((() => !1))]);
      sD || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const uD = {
        at: aD,
        Dy: sD
      };
      mD.j.setItem(nD, uD)
    }

    function yD() {
      return null !== mD.j.getItem(nD)
    }
    async function SD() {
      var DD;
      const ED = mD.j.getItem(nD);
      null !== ED && mD.j.removeItem(nD);
      const aD = Date.now(),
        cD = await mD.d.getItem(vD),
        ID = null !== ED && aD - ED.at <= sD,
        uD = null !== ED && cD === ED.at;
      let yD = null;
      if (null !== cD && (uD || ("number" !== typeof cD || aD - cD > sD)) && (yD = ID && uD && ED.Dy ? await mD.d.getItem(TD) : null, await Promise.all([mD.d.removeItem(vD), mD.d.removeItem(TD)])), !ID) return null;
      if ((null === (DD = yD) || void 0 === DD ? void 0 : DD.at) !== ED.at) throw new Error(kD.b.replayNotKept.text);
      return {
        bytes: yD.bytes,
        source: yD.source
      }
    }
  },
  43441: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD,
      g: () => kD,
      h: () => mD
    });
    const cD = [9];

    function mD(DD) {
      return cD.includes(DD)
    }

    function kD(DD) {
      return null !== DD && DD >= 3 && DD < cD[0]
    }
  },
  43428: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      g: () => kD,
      i: () => mD
    });
    const cD = [.25, .5, 1, 2, 4, 8, 16];

    function mD(DD, ED) {
      const aD = cD;
      let mD = aD.indexOf(DD);
      return -1 === mD && (mD = aD.findIndex((ED => ED >= DD)), -1 === mD && (mD = aD.length - 1)), "up" === ED ? aD[Math.min(mD + 1, aD.length - 1)] : aD[Math.max(mD - 1, 0)]
    }

    function kD(DD) {
      return DD <= cD[0]
    }

    function TD(DD) {
      return DD >= cD[cD.length - 1]
    }
  },
  43049: (DD, ED, aD) => {
    aD.d(ED, {
      D: () => SD,
      c: () => ID,
      f: () => CD,
      j: () => kD,
      k: () => jD,
      m: () => vD,
      q: () => yD,
      u: () => nD,
      w: () => VD,
      z: () => sD
    });
    var cD = aD(28),
      mD = aD(1815);
    const kD = "clientGameKillfeedChanged";
    let TD = null;

    function vD() {
      return (0, mD.f)() ? null : TD
    }

    function nD() {
      cD.l.Ou(kD)
    }

    function sD(DD) {
      return TD = DD, nD(), () => {
        TD === DD && (TD = null, nD())
      }
    }
    const ID = "clientGameBesideCornerChanged";
    let uD = !1;

    function yD() {
      return !(0, mD.f)() && uD
    }

    function SD() {
      return uD = !0, cD.l.Ou(ID), () => {
        uD = !1, cD.l.Ou(ID)
      }
    }
    const CD = "clientGameHeldItemLabelChanged";
    let FD = null;

    function jD() {
      return (0, mD.f)() ? null : FD
    }

    function VD(DD) {
      return FD = DD, cD.l.Ou(CD), () => {
        FD === DD && (FD = null, cD.l.Ou(CD))
      }
    }
  },
  42983: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      e: () => TD,
      h: () => nD,
      l: () => sD
    });
    let cD = 0;
    const mD = new Set;

    function kD() {
      for (const DD of [...mD]) DD()
    }

    function TD(DD) {
      let ED = !0;
      cD++, 1 === cD && kD();
      const aD = () => {
        ED && (ED = !1, null === DD || void 0 === DD || DD.removeEventListener("abort", aD), cD--, 0 === cD && kD())
      };
      return null !== DD && void 0 !== DD && DD.aborted ? aD() : null === DD || void 0 === DD || DD.addEventListener("abort", aD, {
        once: !0
      }), aD
    }

    function vD(DD, ED) {
      const aD = TD(ED);
      return DD.then(aD, aD), DD
    }

    function nD() {
      return cD > 0
    }

    function sD(DD) {
      return mD.add(DD), () => {
        mD.delete(DD)
      }
    }
  },
  43035: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      g: () => nD,
      j: () => ID,
      n: () => sD
    });
    var cD = aD(442),
      mD = aD(806),
      kD = aD(44);

    function TD() {
      kD.h.setItem(cD.$b, kD.h.getItem(cD.$b) + 1), (0, mD.is99NightsCrazyGamesBundle)() && kD.h.setItem(cD.Yb, kD.h.getItem(cD.Yb) + 1)
    }
    const vD = "numReplayPages";

    function nD() {
      kD.h.setItem(vD, kD.h.getItem(vD) + 1)
    }

    function sD() {
      kD.h.setItem(vD, kD.h.getItem(vD) - 1)
    }

    function ID() {
      return kD.h.getItem(cD.$b) - kD.h.getItem(vD)
    }
  },
  39774: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      soundManager: () => VD,
      soundVolumes: () => FD
    });
    var cD = aD(14255),
      mD = aD(8652),
      kD = aD(14245),
      TD = aD(39778),
      vD = aD(39803),
      nD = aD(28),
      sD = aD(25),
      ID = aD(39785),
      uD = aD(14260),
      yD = aD(14264),
      SD = aD(14253),
      CD = aD(39794);
    const FD = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class jD {
      constructor(DD, ED) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vD.e, this._volumeMultiplier.setMultiplierType("globalVolume", ED), this._howl = (0, TD.countDecodesAs)(new mD.Howl({
          src: [...(0, cD.s)(DD).src],
          pool: 15
        }), "sound")
      }
      play(DD) {
        if (DD > 1) throw new Error("Volume should be <= 1");
        const ED = sD.d.get("soundOnFromAd") ? DD : 0,
          aD = (0, kD.c)(this._howl, Math.min(1, ED * this._volumeMultiplier.getTotalMultipliedVal())),
          cD = {
            stop: () => {
              var DD;
              return null === (DD = this.liveHowl()) || void 0 === DD || DD.stop(aD), cD
            },
            fade: (DD, ED, mD) => {
              var kD;
              return null === (kD = this.liveHowl()) || void 0 === kD || kD.fade(DD, ED, mD, aD), cD
            },
            rate: DD => {
              var ED;
              return null === (ED = this.liveHowl()) || void 0 === ED || ED.rate(DD, aD), cD
            }
          };
        return cD
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, kD.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(DD) {
        this._volumeMultiplier.setMultiplierType("globalVolume", DD), this._howl.volume(DD)
      }
    }
    const VD = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, nD.l.subscribe("appManagerUpdated|soundVolume", (DD => {
          for (const ED of Object.values(this.stereoSounds)) ED.setGlobalVolume(DD)
        }))
      }
      play(DD, ED) {
        return this.loadSound(this.stereoSounds, DD).play(ED)
      }
      preload(DD) {
        const ED = (0, cD.p)(DD) ? [DD] : (0, cD.u)(DD);
        if (0 === ED.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
        for (const aD of ED) this.loadSound(this.stereoSounds, aD)
      }
      preloadAtIdle(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yD.g;
        const aD = DD.filter((DD => !this.idlePreloads.has(DD)));
        for (const mD of aD) this.idlePreloads.add(mD);
        const cD = this.idlePreloadGeneration;
        (0, uD.d)(aD, {
          ...ED,
          ka: () => cD !== this.idlePreloadGeneration,
          fetchFile: DD => {
            this.idlePreloads.delete(DD);
            try {
              return this.preload(DD), Promise.resolve()
            } catch (ED) {
              return Promise.reject(ED)
            }
          }
        })
      }
      loadSound(DD, ED) {
        const aD = DD[ED];
        if (aD) return aD;
        const mD = this.makeSound(DD, ED);
        for (const TD of null !== (kD = (0, cD.r)(ED)) && void 0 !== kD ? kD : []) {
          var kD;
          DD[TD] || this.makeSound(DD, TD)
        }
        return mD
      }
      makeSound(DD, ED) {
        (0, SD.e)(ED);
        const aD = new jD(ED, sD.d.get("soundVolume"));
        return DD[ED] = aD, aD
      }
      freeSoundsAfterGame() {
        (0, CD.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [DD, ED] of Object.entries(this.stereoSounds)) !ID.e.has((0, cD.l)(DD)) && ED.loaded() && (ED.unloadOnceIdle(), delete this.stereoSounds[DD])
      }
    }
  },
  42402: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => MD,
      e: () => tD,
      h: () => KD,
      l: () => HD
    });
    var cD = aD(42405),
      mD = aD(11471),
      kD = aD(11566),
      TD = aD(42412),
      vD = aD(42420),
      nD = aD(42427),
      sD = aD(11944),
      ID = aD(12081),
      uD = aD(42430),
      yD = aD(12322),
      SD = aD(11319),
      CD = aD(12606),
      FD = aD(42432),
      jD = aD(42437),
      VD = aD(12631),
      eD = aD(42441),
      bD = aD(42443),
      WD = aD(148);
    const wD = {
        redTeam: kD.e,
        blueTeam: jD.c,
        greenTeam: bD.g,
        yellowTeam: VD.e,
        cyanTeam: nD.e,
        whiteTeam: SD.faPlus,
        pinkTeam: ID.g,
        grayTeam: uD.e,
        blackTeam: FD.e,
        orangeTeam: eD.h,
        lilacTeam: TD.g,
        purpleTeam: yD.h,
        magentaTeam: vD.d,
        brownTeam: cD.f,
        limeTeam: mD.faBolt,
        lightGrayTeam: sD.i,
        lightBlueTeam: CD.h
      },
      MD = Object.fromEntries(Object.values(wD).map((DD => [AD(DD), DD])));

    function AD(DD) {
      return `team-${DD.iconName}`
    }
    const PD = new Map;
    for (const [QD, rD] of Object.entries(wD)) {
      const DD = AD(rD),
        ED = WD.w[QD];
      ED && PD.set(ED.toLowerCase(), {
        icon: DD,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let ND = !1;
    const GD = new Set;

    function tD(DD) {
      if (DD !== ND) {
        ND = DD;
        for (const DD of GD) DD()
      }
    }

    function KD(DD) {
      var ED;
      return "string" === typeof DD && ND && null !== (ED = PD.get(DD.toLowerCase())) && void 0 !== ED ? ED : null
    }

    function HD(DD) {
      return GD.add(DD), () => {
        GD.delete(DD)
      }
    }
  },
  43240: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      g: () => kD
    });
    var cD = aD(42519);
    let mD = null;

    function kD(DD) {
      mD = DD
    }

    function TD() {
      const DD = mD;
      if (void 0 === (null === DD || void 0 === DD ? void 0 : DD.uL)) return null;
      if ((0, cD.h)(DD)) return !1;
      try {
        return DD.uL()
      } catch (ED) {
        return (0, cD.l)(DD, ED), !1
      }
    }
  },
  42339: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => PD,
      b: () => rD,
      d: () => bD,
      e: () => QD,
      f: () => ND,
      h: () => wD,
      j: () => AD,
      l: () => WD,
      o: () => qD,
      p: () => GD,
      t: () => tD,
      x: () => MD
    });
    var cD = aD(7842);
    const mD = 30,
      kD = 4,
      TD = 10,
      vD = 5,
      nD = 3;
    let sD = 0,
      ID = [],
      uD = !1,
      yD = !1,
      SD = null,
      CD = !1,
      FD = Number.NEGATIVE_INFINITY,
      jD = [],
      VD = [],
      eD = [];

    function bD() {
      0 === sD && (uD = !1, yD = !1, SD = null, CD = !1), sD++;
      let DD = !1;
      return () => {
        DD || (DD = !0, sD--)
      }
    }

    function WD() {
      var DD;
      let ED = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mD,
        aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      sD + ID.length === 0 && (uD = !1);
      const cD = {
        fps: ED,
        costAware: null !== (DD = aD.costAware) && void 0 !== DD && DD
      };
      return cD.costAware && !ID.some(KD) && (VD = []), ID.push(cD), () => {
        const DD = ID.indexOf(cD);
        DD >= 0 && ID.splice(DD, 1)
      }
    }

    function wD(DD) {
      DD && !yD && (yD = !0, SD = performance.now())
    }

    function MD() {
      return SD
    }

    function AD(DD) {
      CD = DD
    }

    function PD() {
      return CD
    }

    function ND(DD) {
      uD = DD
    }

    function GD() {
      return sD > 0
    }

    function tD(DD) {
      if ((0, cD.c)(DD), sD + ID.length > 0) {
        const ED = HD() ? VD.length < nD ? 0 : Math.min(...VD) : 0;
        if (uD || DD - FD < function(DD, ED) {
            return Math.max(1e3 / DD, TD * ED)
          }(Math.min(sD > 0 ? mD : 1 / 0, ...ID.map((DD => DD.fps))), ED) - kD) return !1
      }
      return FD = DD, !0
    }

    function KD(DD) {
      return DD.costAware
    }

    function HD() {
      return 0 === sD && ID.length > 0 && ID.every(KD)
    }

    function QD() {
      const DD = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return eD.push(DD), () => (eD = eD.filter((ED => ED !== DD)), DD)
    }

    function rD(DD) {
      return jD.push(DD), () => {
        jD = jD.filter((ED => ED !== DD))
      }
    }

    function qD(DD) {
      HD() && (VD.push(DD), VD.length > vD && VD.shift());
      for (const cD of eD) cD.draws++, cD.costMs += DD, cD.maxMs = Math.max(cD.maxMs, DD);
      if (0 === jD.length) return;
      const ED = jD;
      jD = [];
      for (const cD of ED) try {
        cD()
      } catch (aD) {
        console.warn("[bloxd-previews] an after-draw callback threw", aD)
      }
    }
  },
  43416: (DD, ED, aD) => {
    function cD(DD) {
      return DD.includes("Leaf Bed")
    }

    function mD(DD) {
      return / Bed(?: Head)?(?:\||$)/.test(DD) && !cD(DD)
    }

    function kD(DD) {
      return DD.includes(" Strongbed")
    }

    function TD(DD) {
      return cD(DD) || mD(DD) || kD(DD)
    }
    aD.d(ED, {
      c: () => TD,
      g: () => cD,
      k: () => kD,
      o: () => mD
    })
  },
  43408: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD
    });
    var cD = aD(43416),
      mD = aD(10504);
    let kD = null;

    function TD() {
      if (null !== kD) return kD;
      const DD = [],
        ED = [],
        aD = [],
        TD = [];
      for (const kD of Object.keys(mD.r))(0, cD.g)(kD) ? DD.push(kD) : (0, cD.o)(kD) && ED.push(kD), (0, cD.k)(kD) && aD.push(kD), (kD.includes(" Bed Head") || kD.includes(" Strongbed Head")) && TD.push(kD);
      return kD = {
        leafBeds: DD,
        woolBeds: ED,
        strongBeds: aD,
        beds: [...DD, ...ED, ...aD],
        bedHeads: TD
      }, kD
    }
    const vD = {
      get leafBeds() {
        return TD().leafBeds
      },
      get woolBeds() {
        return TD().woolBeds
      },
      get strongBeds() {
        return TD().strongBeds
      },
      get beds() {
        return TD().beds
      },
      get bedHeads() {
        return TD().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  14962: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  23060: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  24993: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24996: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  25002: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  25011: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  25016: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);