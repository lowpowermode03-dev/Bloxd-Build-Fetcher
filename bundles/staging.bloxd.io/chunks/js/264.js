export const id = 264;
export const ids = [264, 275];
export const modules = {
  42652: (II, LI, eI) => {
    eI.d(LI, {
      d: () => hI,
      f: () => wI,
      i: () => CI,
      l: () => BI,
      o: () => dI
    });
    var AI = eI(73),
      XI = eI(97),
      aI = eI(3921),
      KI = eI(42228),
      SI = eI(12724),
      fI = eI(2532),
      GI = eI(4850),
      uI = eI(1615),
      yI = eI(26),
      TI = eI(435),
      HI = eI(1326),
      vI = eI(1840),
      cI = eI(12729),
      JI = (eI(42205), eI(1336));
    const BI = Object.entries(aI.c),
      hI = 3e4;

    function pI() {
      return null === fI.gameBridge.untilState("players") ? fI.gameBridge.latest("players") : null
    }

    function zI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI();
      if ("all" === II || fI.gameBridge.latest("connectedGame").replay) return BI.map((II => {
        let [LI] = II;
        return LI
      }));
      if (null === LI) return [];
      const eI = new Set;
      for (const aI of LI.ids) {
        var AI, XI;
        eI.add(null === (AI = LI.byId[aI]) || void 0 === AI || null === (XI = AI.cosmetics) || void 0 === XI ? void 0 : XI.profileEffect)
      }
      return BI.flatMap((II => {
        let [LI] = II;
        return eI.has(LI) ? [LI] : []
      }))
    }

    function dI(II) {
      var LI;
      const eI = pI(),
        AI = zI(II, eI).filter((II => !(0, GI.n)((0, GI.b)(II)))),
        XI = null === eI ? void 0 : function(II) {
          var LI, eI, AI;
          return null === II.localId ? void 0 : null !== (LI = null === (eI = II.byId[II.localId]) || void 0 === eI || null === (AI = eI.cosmetics) || void 0 === AI ? void 0 : AI.profileEffect) && void 0 !== LI ? LI : void 0
        }(eI),
        aI = null !== (LI = AI.find((II => II === XI))) && void 0 !== LI ? LI : AI[0];
      return void 0 === aI ? void 0 : BI.findIndex((II => {
        let [LI] = II;
        return LI === aI
      }))
    }

    function CI() {
      const [II, LI] = (0, AI.useState)(null), eI = (0, AI.useRef)((() => {})), XI = (0, SI.k)("chat effect", (II => {
        const AI = "all" === (0, uI.o)("chatWarm") ? "all" : "present",
          XI = (0, SI.j)(Object.values(KI.c), hI, {
            lowPriority: !0
          });
        let aI = "drew",
          fI = null,
          vI = !1,
          JI = !1,
          pI = !1,
          CI = !1,
          wI = !1;
        const mI = () => {
            var II;
            if (CI) return;
            CI = !0;
            const LI = wI ? aI : 0 === zI(AI).length ? "found no effect worn" : "drew in the join's waits";
            (0, cI.A)("chat effect", LI, performance.now() - (null !== (II = fI) && void 0 !== II ? II : performance.now()))
          },
          UI = () => {
            pI = !1, mI()
          },
          sI = () => {
            const II = dI(AI);
            if (void 0 !== II) return {
              index: II,
              why: "worn"
            };
            const LI = function() {
              const II = (0, HI.u)(yI.e.get("menuStack"));
              return II === TI.r.CUSTOMISATION || II === TI.r.COSMETIC_SHOP || II === TI.r.SEASON_PASS
            }() ? function() {
              const II = BI.findIndex((II => {
                let [LI] = II;
                return !(0, GI.n)((0, GI.b)(LI)) && !(0, GI.n)((0, GI.i)(LI))
              }));
              return -1 === II ? void 0 : II
            }() : void 0;
            return void 0 === LI ? void 0 : {
              index: LI,
              why: "menu"
            }
          },
          WI = () => {
            void 0 !== sI() ? (pI = !0, II.whenIdle((eI => {
              const AI = sI();
              if (void 0 === AI) return eI(), void UI();
              const {
                index: XI,
                why: aI
              } = AI;
              "menu" === aI && mI();
              const KI = BI[XI][0],
                SI = performance.now();
              LI(XI);
              const fI = (0, GI.o)((0, GI.b)(KI));
              II.afterFrames((() => {
                LI(null), fI(), eI(), wI = !0, CI && (0, cI.c)(KI, performance.now() - SI, aI), WI()
              }))
            }))) : UI()
          };
        eI.current = () => {
          !JI || pI || II.over() || II.paused() || WI()
        }, II.whenShown((() => {
          pI = !1, JI = !1, LI(null), fI ??= performance.now(), XI.then((LI => {
            II.over() || II.paused() || JI || (vI || (vI = !0, aI = "decoded" === LI ? "drew" : "drew, its pictures timed out", (0, cI.e)(AI, zI("present"))), JI = !0, eI.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, AI.useEffect)((() => fI.gameBridge.subscribe("players", (() => {
        eI.current()
      }))), []), (0, vI.i)("appManagerUpdated|menuStack", (() => {
        eI.current()
      })), XI && null !== II ? (0, JI.jsx)(wI, {
        index: II
      }) : null
    }

    function wI(II) {
      let {
        index: LI
      } = II;
      const eI = BI[LI];
      if (void 0 === eI) return null;
      const [, AI] = eI;
      return (0, XI.createPortal)((0, JI.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, JI.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, JI.jsx)(AI, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, JI.jsx)("div", {
            className: "TextFromServer",
            children: (0, JI.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  42142: (II, LI, eI) => {
    eI.d(LI, {
      d: () => FI,
      e: () => UI,
      f: () => sI,
      j: () => wI,
      n: () => mI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(4910),
      SI = eI(435),
      fI = eI(4126),
      GI = eI(6299),
      uI = eI(29),
      yI = eI(2562),
      TI = eI(42),
      HI = eI(2593),
      vI = eI(26),
      cI = eI(2494),
      JI = eI(1784),
      BI = eI(12757),
      hI = eI(2523),
      pI = eI(1438),
      zI = eI(42148),
      dI = eI(1336);
    const CI = 7e3;

    function wI() {
      const {
        loadingOverlayVisible: II,
        menuStack: LI
      } = (0, vI.n)(["loadingOverlayVisible", "menuStack"]), eI = (0, GI.d)();
      return II || LI.length > 0 || eI
    }

    function mI(II, LI, eI) {
      const XI = (0, AI.useRef)(eI);
      XI.current = eI;
      const aI = (0, AI.useRef)({
        card: II,
        ms: 0
      });
      (0, AI.useEffect)((() => {
        if (LI || null === II) return;
        aI.current.card !== II && (aI.current = {
          card: II,
          ms: 0
        });
        const eI = aI.current,
          AI = performance.now(),
          KI = setTimeout((() => {
            XI.current()
          }), CI - eI.ms);
        return () => {
          clearTimeout(KI), eI.ms += performance.now() - AI
        }
      }), [LI, II])
    }
    const UI = (0, AI.memo)((function() {
      const {
        isTouchScreen: II
      } = (0, vI.n)(["isTouchScreen"]), LI = (0, JI.w)();
      (0, KI.e)();
      const eI = (0, fI.j)("showBasicMovementControls"),
        [XI, GI] = (0, AI.useState)("movement"),
        yI = "movement" === XI,
        HI = LI && !1 !== eI;
      (0, AI.useEffect)((() => {
        "padActions" !== XI || HI || GI("done")
      }), [XI, HI]);
      const cI = wI();
      mI("done" === XI ? null : XI, cI, (() => {
        GI("movement" === XI && (0, JI.j)() ? "padActions" : "done")
      }));
      const BI = TI.g.getItem(SI.oc) > 2,
        hI = (!II || LI) && yI && !1 !== eI,
        pI = "padActions" === XI && HI,
        CI = (0, AI.useRef)(null);
      (0, zI.e)(!BI && !cI && hI, CI), (0, zI.e)(!BI && !cI && pI);
      const UI = !BI && hI;
      return (0, AI.useEffect)((() => {
        UI && !cI && uI.i.zy("controlsTutorialShown", "movement")
      }), [UI, cI]), BI ? (0, dI.jsx)(lI, {
        showingMovementControls: !1
      }) : (0, dI.jsxs)(dI.Fragment, {
        children: [hI ? (0, dI.jsxs)("div", {
          ref: CI,
          className: aI()("ControlsTutorialDiv", {
            Covered: cI
          }),
          children: [(0, dI.jsx)(sI, {}), (0, dI.jsx)(FI, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, dI.jsx)(FI, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, pI && (0, dI.jsx)(WI, {
          covered: cI
        }), (0, dI.jsx)(lI, {
          showingMovementControls: "done" !== XI
        })]
      })
    }));

    function sI() {
      const II = (0, JI.w)();
      return (0, dI.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, dI.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), II && (0, dI.jsx)(cI.d, {
          noaAction: "forward"
        }), !II && (0, dI.jsxs)(dI.Fragment, {
          children: [(0, dI.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, dI.jsx)(cI.d, {
              noaAction: "forward"
            })
          }), (0, dI.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, dI.jsx)(cI.d, {
              noaAction: "left"
            }), (0, dI.jsx)(cI.d, {
              noaAction: "backward"
            }), (0, dI.jsx)(cI.d, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function WI(II) {
      let {
        covered: LI
      } = II;
      const {
        t: eI
      } = (0, pI.C)(), AI = (0, fI.j)("useInventory");
      return (0, dI.jsxs)("div", {
        className: aI()("ControlsTutorialDiv", {
          Covered: LI
        }),
        children: [(0, dI.jsx)(FI, {
          header: eI("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, dI.jsx)(FI, {
          header: eI("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== AI && (0, dI.jsx)(FI, {
          header: eI("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, dI.jsx)(FI, {
          header: eI("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function FI(II) {
      let {
        header: LI,
        noaAction: eI
      } = II;
      return (0, dI.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, dI.jsx)("div", {
          className: "KeyHeader",
          children: LI
        }), (0, dI.jsx)(cI.d, {
          noaAction: eI
        })]
      })
    }

    function lI(II) {
      let {
        showingMovementControls: LI
      } = II;
      const {
        isTouchScreen: eI
      } = (0, vI.n)(["isTouchScreen"]), XI = (0, JI.w)(), aI = (0, hI.d)("OpenShop"), [KI, SI] = (0, AI.useState)(!1), GI = `SeenShopControls|${(0,HI.i)("connectedGame",(II=>II.gameNameWithVariation))}`, cI = () => (!(0, JI.j)() || null !== (0, BI.e)("OpenShop")) && !TI.g.getItem(GI) && yI.c.get("shopInfo") && !LI, pI = () => (SI(!0), TI.g.setItem(GI, !0), (0, JI.j)() || uI.i.zy("showShopTouchTutorial"), setTimeout((() => {
        SI(!1)
      }), 7e3));
      (0, AI.useEffect)((() => {
        let II;
        const LI = uI.i.subscribe("showShopTutorial", (() => {
          cI() && (II = pI())
        }));
        return () => {
          clearTimeout(II), uI.i.unsubscribe(LI)
        }
      }), [LI]);
      const zI = (0, AI.useRef)();
      return (0, fI.g)("currencyAmounts", (II => {
        if (cI()) {
          let eI = !1;
          const AI = yI.c.get("shopInfo");
          for (const XI in AI) {
            for (const aI in AI[XI].items) {
              var LI;
              const KI = AI[XI].items[aI];
              if (void 0 !== KI.currency && II[KI.currency] && KI.cost <= II[KI.currency].amount && (null === (LI = KI.hidden) || void 0 === LI || !LI)) {
                eI = !0;
                break
              }
            }
            if (eI) break
          }
          eI && (zI.current = pI())
        }
      })), (0, AI.useEffect)((() => () => {
        clearTimeout(zI.current)
      }), [LI]), !KI || XI && !aI ? null : (0, dI.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: eI && !XI ? null : (0, dI.jsx)(FI, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42228: (II, LI, eI) => {
    eI.d(LI, {
      c: () => UI,
      f: () => sI
    });
    var AI = eI(73);
    const XI = eI.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      aI = eI.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      KI = eI.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      SI = eI.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      fI = eI.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      GI = eI.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      uI = eI.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      yI = eI.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      TI = eI.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      HI = eI.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      vI = eI.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      cI = eI.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      JI = eI.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      BI = eI.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      hI = eI.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      pI = eI.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      zI = eI.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      dI = eI.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      CI = eI.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var wI = eI(3152),
      mI = eI(2081);
    const UI = {
      "aurora-cyan": XI,
      "aurora-green": aI,
      "aurora-ridge": KI,
      "aurora-violet": SI,
      "bee-comb": fI,
      "candy-cane": GI,
      "halloween-bat-body": uI,
      "halloween-bat-wing": yI,
      "halloween-bat-wing-right": TI,
      "halloween-hills-far": HI,
      "halloween-hills-near": vI,
      "halloween-manor": cI,
      "halloween-manor-windows": JI,
      "halloween-tree": BI,
      "jingle-bell": hI,
      "jingle-bow": pI,
      "jingle-garland": zI,
      "jingle-mistletoe": dI,
      "snowflakes-crystal": CI
    };

    function sI() {
      (0, AI.useEffect)((() => {
        (0, mI.d)((() => {
          for (const II of Object.values(UI))(0, wI.i)(II)
        }))
      }), [])
    }
  },
  42131: (II, LI, eI) => {
    eI.d(LI, {
      b: () => RB
    });
    eI(42125);
    var AI = eI(2410),
      XI = eI(1887),
      aI = eI(73),
      KI = eI(1309),
      SI = eI.n(KI),
      fI = eI(42139),
      GI = eI(1840),
      uI = eI(2492),
      yI = eI(1336);

    function TI() {
      const II = 2e3,
        [LI, eI] = (0, aI.useState)(null),
        [AI, XI] = (0, aI.useState)(null),
        KI = (0, aI.useRef)(null);
      (0, GI.i)("showBottomMessage", (LI => {
        let {
          message: eI,
          timeoutLength: AI = II,
          type: aI,
          raised: SI
        } = LI;
        XI({
          message: eI,
          type: aI,
          raised: SI
        }), clearTimeout(KI.current), KI.current = setTimeout((() => {
          XI(null)
        }), AI)
      })), (0, GI.i)("hideBottomMessage", (II => {
        XI((LI => (null === LI || void 0 === LI ? void 0 : LI.message) === II ? null : LI))
      })), (0, GI.i)("showPermanentBottomMessage", (II => {
        eI(II)
      })), (0, aI.useEffect)((() => ((0, fI.b)((() => {
        eI(null)
      })), () => {
        clearTimeout(KI.current)
      })), []);
      const TI = AI || LI;
      return TI ? (0, yI.jsx)("div", {
        className: SI()("BottomScreenMessage", TI.type, {
          Raised: TI.raised
        }),
        children: (0, yI.jsx)(uI.b, {
          text: TI.message
        })
      }) : null
    }
    var HI = eI(29),
      vI = eI(2532),
      cI = eI(1921),
      JI = eI(4129);

    function BI() {
      let II;
      const LI = () => {
          clearTimeout(II), II = setTimeout((() => {
            vI.gameBridge.latest("connectedGame").replay || (HI.i.zy("kickedForAfk"), vI.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, cI.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        eI = () => {
          clearTimeout(II)
        };
      return window.addEventListener("focus", eI), window.addEventListener("blur", LI), () => {
        window.removeEventListener("blur", LI), window.removeEventListener("focus", eI), clearTimeout(II)
      }
    }
    var hI = eI(42142),
      pI = eI(26),
      zI = eI(4126),
      dI = eI(42),
      CI = eI(1438);
    const wI = "SeenSurvivalTouchArm";

    function mI() {
      return (0, yI.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, yI.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const UI = (0, aI.memo)((function() {
      const {
        t: II
      } = (0, CI.C)(), LI = (0, hI.j)(), [eI, AI] = (0, aI.useState)((() => !dI.g.getItem(wI))), XI = (0, aI.useRef)(0);
      if ((0, aI.useEffect)((() => {
          if (!eI || LI) return;
          dI.g.setItem(wI, !0);
          const II = performance.now(),
            aI = setTimeout((() => {
              AI(!1)
            }), 9e3 - XI.current);
          return () => {
            clearTimeout(aI), XI.current += performance.now() - II
          }
        }), [eI, LI]), !eI) return null;
      const KI = [
        ["Stick", II("controls:touchCardMove")],
        ["Swipe", II("controls:touchCardLook")],
        ["Hold", II("controls:touchCardBreak")],
        ["Jump", II("controls:touchCardJump")]
      ];
      return (0, yI.jsx)("div", {
        className: SI()("TouchControlsCard", {
          Covered: LI
        }),
        children: KI.map((II => {
          let [LI, eI] = II;
          return (0, yI.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, yI.jsxs)("div", {
              className: SI()("TouchCardPicture", LI),
              children: [(0, yI.jsx)("div", {
                className: "TouchCardMark"
              }), (0, yI.jsx)(mI, {})]
            }), (0, yI.jsx)("div", {
              children: eI
            })]
          }, LI)
        }))
      })
    }));
    var sI = eI(4910),
      WI = eI(2294),
      FI = eI(3889);

    function lI() {
      var II;
      const LI = null === (II = document.querySelector(".JoystickZone")) || void 0 === II ? void 0 : II.getBoundingClientRect();
      return LI && LI.width > 0 ? LI : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const nI = (0, aI.memo)((function() {
        const {
          t: II
        } = (0, CI.C)(), LI = (0, hI.j)();
        (0, sI.e)();
        const [eI, AI] = (0, aI.useState)((() => dI.g.getItem(wI) ? null : "move")), XI = (0, aI.useRef)({
          step: eI,
          covered: LI
        });
        XI.current = {
          step: eI,
          covered: LI
        };
        const KI = null !== eI;
        (0, aI.useEffect)((() => {
          if (KI) return (0, FI.e)()
        }), [KI]), (0, aI.useEffect)((() => {
          if (!KI) return;
          const II = new Map,
            LI = new Map,
            eI = eI => {
              if (XI.current.covered) return;
              const aI = lI();
              for (const GI of Array.from(eI.changedTouches)) {
                const eI = (KI = aI, SI = GI.clientX, fI = GI.clientY, SI >= KI.left && SI <= KI.right && fI >= KI.top && fI <= KI.bottom);
                LI.set(GI.identifier, {
                  x: GI.clientX,
                  onStick: eI
                }), "break" !== XI.current.step || eI || II.set(GI.identifier, setTimeout((() => {
                  AI("done")
                }), 700))
              }
              var KI, SI, fI
            },
            aI = II => {
              for (const eI of Array.from(II.changedTouches)) {
                const II = LI.get(eI.identifier);
                void 0 === II || XI.current.covered || ("move" === XI.current.step && II.onStick ? AI("look") : "look" === XI.current.step && !II.onStick && Math.abs(eI.clientX - II.x) > 30 && AI("break"))
              }
            },
            SI = eI => {
              for (const AI of Array.from(eI.changedTouches)) clearTimeout(II.get(AI.identifier)), II.delete(AI.identifier), LI.delete(AI.identifier)
            };
          return document.addEventListener("touchstart", eI, {
            passive: !0
          }), document.addEventListener("touchmove", aI, {
            passive: !0
          }), document.addEventListener("touchend", SI, {
            passive: !0
          }), document.addEventListener("touchcancel", SI, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", eI), document.removeEventListener("touchmove", aI), document.removeEventListener("touchend", SI), document.removeEventListener("touchcancel", SI);
            for (const LI of II.values()) clearTimeout(LI)
          }
        }), [KI]), (0, aI.useEffect)((() => {
          KI && !LI && dI.g.setItem(wI, !0)
        }), [KI, LI]);
        const [, fI] = (0, aI.useState)(0);
        if ((0, aI.useEffect)((() => {
            if ("move" !== eI) return;
            const II = setInterval((() => {
              fI((II => II + 1))
            }), 500);
            return () => {
              clearInterval(II)
            }
          }), [eI]), (0, aI.useEffect)((() => {
            if ("done" !== eI) return;
            const II = setTimeout((() => {
              AI(null)
            }), 2500);
            return () => {
              clearTimeout(II)
            }
          }), [eI]), null === eI) return null;
        const GI = {
            move: II("controls:touchCoachMove"),
            look: II("controls:touchCoachLook"),
            break: II("controls:touchCoachBreak"),
            done: II("controls:touchCoachDone")
          } [eI],
          uI = "move" === eI ? function() {
            var II;
            const LI = null === (II = document.querySelector(".JoystickBase")) || void 0 === II ? void 0 : II.getBoundingClientRect(),
              eI = LI && LI.width > 0 ? LI : lI();
            return {
              left: eI.right + 4 * (0, WI.getRemInPx)(),
              top: eI.top + eI.height / 2
            }
          }() : null;
        return (0, yI.jsxs)("div", {
          className: SI()("TouchControlsCoach", `Step-${eI}`, {
            Covered: LI
          }),
          children: ["done" !== eI && (0, yI.jsxs)("div", {
            className: "TouchCoachTarget",
            style: uI ? {
              left: uI.left,
              top: uI.top
            } : void 0,
            children: ["move" !== eI && (0, yI.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, yI.jsx)(mI, {})]
          }), (0, yI.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== eI && (0, yI.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(eI) + 1, "/3"
              ]
            }), GI]
          })]
        })
      })),
      DI = (0, aI.memo)((function() {
        const II = (0, zI.j)("survivalOnboarding"),
          {
            isTouchScreen: LI
          } = (0, pI.n)(["isTouchScreen"]);
        return II ? (0, yI.jsxs)(yI.Fragment, {
          children: [LI && "coach" === II.touch && (0, yI.jsx)(nI, {}), LI && "card" === II.touch && (0, yI.jsx)(UI, {})]
        }) : null
      }));
    var OI = eI(2706);

    function MI(II) {
      let {
        goals: LI
      } = II;
      const {
        t: eI
      } = (0, CI.C)(), {
        steps: AI,
        current: XI
      } = LI, aI = AI.filter((II => II.done)).length, KI = AI[XI];
      return (0, yI.jsxs)("div", {
        className: SI()("StarterGoalsCard", {
          AllDone: void 0 === KI
        }),
        children: [(0, yI.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, yI.jsx)("span", {
            children: eI("classicGame:starterGoalsTitle")
          }), (0, yI.jsxs)("span", {
            children: [aI, "/", AI.length]
          })]
        }), KI && (0, yI.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, yI.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, yI.jsx)(OI.b, {
              itemName: KI.icon,
              amount: 0
            })
          }), (0, yI.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, yI.jsx)("div", {
              children: eI(KI.textKey)
            }), (0, yI.jsx)("div", {
              className: "StarterGoalsHint",
              children: eI(KI.hintKey)
            })]
          })]
        }, KI.textKey)]
      })
    }
    var NI = eI(1771);
    const ZI = (0, aI.memo)((function() {
      return (0, sI.e)(), (0, yI.jsx)(jI, {})
    }));
    class jI extends aI.Component {
      constructor(II) {
        super(II), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = HI.i.subscribe("TopRightHelper", (II => {
          this.showQueue.push(II), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        HI.i.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(II, LI) {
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
        let II, LI, eI, AI, XI, aI = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, II = "slideIn") : "slideOut" === this.state.currState ? II = "slideOut" : null === this.currMessage && (aI = !1), this.currMessage) {
          const aI = this.currMessage.color || "rgb(102, 102, 102)";
          LI = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === II ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, eI = {
            backgroundColor: aI
          }, AI = {
            animation: "2s " + ("slideOut" === II ? "CloseNotification" : "ExpandNotification")
          }, XI = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === II ? "textDisappear" : "textAppear")
          }
        }
        return aI ? (0, yI.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...LI
          },
          children: [(0, yI.jsx)("div", {
            className: "LeftSide",
            style: eI,
            children: (0, yI.jsx)(NI.d, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, yI.jsx)("div", {
            className: "RightSide",
            style: AI,
            children: (0, yI.jsx)("div", {
              className: "HelperText",
              style: XI,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var QI = eI(3846),
      iI = eI(10065),
      VI = eI(2794),
      EI = eI(12768),
      xI = eI(6299),
      YI = eI(441),
      rI = eI(435),
      RI = eI(2713),
      qI = eI(2593);
    const tI = -2;
    var gI = eI(39190),
      PI = eI(1784);
    const bI = (II, LI) => (null === II || void 0 === II ? void 0 : II.idx) === LI ? II.amount : null,
      kI = (II, LI) => {
        let eI = II,
          AI = !1;
        for (const XI of LI) null !== XI && (AI = !0, eI > 0 && (eI -= XI));
        return {
          displayedAmt: eI,
          shown: !AI || eI > 0
        }
      };
    const oI = II => {
      let {
        idx: LI
      } = II;
      return (0, PI.w)() ? null : (0, yI.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: LI < 9 ? LI + 1 : 0
      })
    };

    function IL(II) {
      let {
        idx: LI,
        draggedInfo: eI,
        specialItemInfo: AI,
        craftFlyHoldbackInfo: XI,
        ...aI
      } = II;
      const KI = LI === tI ? AI : null;
      return (0, yI.jsx)(LL, {
        idx: LI,
        draggedHeld: bI(eI, LI),
        specialHeld: bI(AI, LI),
        craftHeld: bI(XI, LI),
        specialName: null === KI || void 0 === KI ? void 0 : KI.name,
        specialAmount: null === KI || void 0 === KI ? void 0 : KI.amount,
        specialAttributes: null === KI || void 0 === KI ? void 0 : KI.attributes,
        ...aI
      })
    }
    const LL = (0, aI.memo)((function(II) {
      var LI, eI, AI;
      let {
        idx: XI,
        setHovered: aI,
        pointerDown: KI,
        pointerUp: fI,
        draggedHeld: GI,
        specialHeld: uI,
        craftHeld: TI,
        specialName: HI,
        specialAmount: cI,
        specialAttributes: JI,
        defaultIconB64: BI = null,
        variation: hI,
        isSelected: pI = !1,
        hotbarHighlighted: zI = !1,
        hoverDisabled: dI = !1,
        showNumber: CI = !1,
        showNewDot: wI = !1
      } = II;
      const mI = (0, qI.i)("inventory", (II => XI === tI ? null : (0, gI.j)(II, XI)));
      let UI, sI, WI, FI;
      if (XI === tI) void 0 !== HI && (UI = HI, WI = cI, FI = JI);
      else if (mI) {
        var lI;
        UI = mI.name, sI = mI.icon, WI = null !== (lI = mI.amount) && void 0 !== lI ? lI : 0, FI = mI.attributes
      }
      const nI = null === (LI = FI) || void 0 === LI || null === (eI = LI.customAttributes) || void 0 === eI ? void 0 : eI.enchantmentTier,
        DI = (0, RI.g)(FI),
        {
          displayedAmt: MI,
          shown: NI
        } = kI(WI, [GI, uI, TI]),
        ZI = UI && NI,
        jI = void 0 !== hI && function(II, LI) {
          const {
            enchantable: eI,
            salvageable: AI
          } = vI.gameBridge.latest("stationItems");
          return "Enchanting Table" === II ? !0 === eI[LI] : "Salvaging Table" === II && !0 === AI[LI]
        }(hI, UI);
      return (0, yI.jsxs)("div", {
        className: SI()("InvenItem", {
          Highlighted: ZI && jI,
          Selected: pI,
          HotbarHighlighted: zI,
          HoverDisabled: dI
        }),
        onPointerEnter: () => {
          null === aI || void 0 === aI || aI(!0)
        },
        onPointerLeave: () => {
          null === aI || void 0 === aI || aI(!1)
        },
        onPointerDown: KI,
        onPointerUp: fI,
        "data-inven-idx": XI,
        children: [ZI && (0, yI.jsx)(OI.b, {
          itemName: null !== (AI = sI) && void 0 !== AI ? AI : UI,
          amount: MI,
          enchantmentTier: nI,
          bar: DI
        }), ZI && wI && (0, yI.jsx)("div", {
          className: "InvenItemNewDot"
        }), CI && (0, yI.jsx)(oI, {
          idx: XI
        }), BI && !ZI && (0, yI.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${BI})`
          }
        })]
      })
    }));
    var eL = eI(12547),
      AL = eI(42157);

    function XL(II) {
      var LI, eI, AI, XI;
      let {
        slotIdx: KI
      } = II;
      const fI = (0, qI.i)("hotbar", (II => {
          var LI;
          return null !== (LI = II.items[KI]) && void 0 !== LI ? LI : null
        })),
        TI = (0, qI.i)("hotbar", (II => II.ammo)),
        [HI, vI] = (0, aI.useState)(!1),
        cI = (0, aI.useRef)(null),
        [JI, BI] = (0, aI.useState)(null),
        [hI, pI] = (0, aI.useState)(null),
        dI = (0, zI.c)("maxAuraLevel"),
        CI = (0, xI.d)(),
        wI = (0, QI.b)(),
        mI = (0, aI.useCallback)((() => {
          if (clearTimeout(cI.current), fI) {
            var II, LI, eI, AI;
            const SI = fI.displayName,
              GI = [],
              uI = Array.isArray(SI) ? SI : [SI],
              yI = {
                fontStyle: null !== (II = fI.attributes.customAttributes) && void 0 !== II && II.author ? "italic" : "normal"
              };
            for (const II of uI) II.str ? GI.push(II) : GI.push({
              str: II,
              style: yI
            });
            if (null !== (LI = fI.attributes.customAttributes) && void 0 !== LI && LI.enchantments) {
              GI.push(" ");
              const II = Object.entries(fI.attributes.customAttributes.enchantments).sort(((II, LI) => LI[1] - II[1])),
                LI = fI.attributes.customAttributes.enchantmentData;
              for (const [eI, AI] of II) {
                var XI, aI;
                const II = null !== (XI = null === LI || void 0 === LI || null === (aI = LI[eI]) || void 0 === aI ? void 0 : aI.icon) && void 0 !== XI ? XI : `${eI} Enchantment`;
                var KI;
                if (AI < 4)
                  for (let LI = 0; LI < AI; LI++) GI.push({
                    icon: II,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else GI.push({
                  icon: II,
                  style: {
                    fontSize: "1.5em"
                  }
                }), GI.push(null !== (KI = (0, YI.G)(AI)) && void 0 !== KI ? KI : AI.toString())
              }
            }
            BI(GI), pI(null !== (eI = null === (AI = fI.attributes.customAttributes) || void 0 === AI ? void 0 : AI.enchantmentTier) && void 0 !== eI ? eI : null)
          } else BI(null), pI(null);
          vI(!0), wI();
          const SI = null === fI || void 0 === fI ? void 0 : fI.attributes.customAttributes;
          void 0 === (null === SI || void 0 === SI ? void 0 : SI.shotsLeft) && (cI.current = setTimeout((() => {
            vI(!1)
          }), 2e3))
        }), [null === fI || void 0 === fI ? void 0 : fI.name, KI, null === fI || void 0 === fI ? void 0 : fI.instance, null === fI || void 0 === fI ? void 0 : fI.displayName]);
      (0, aI.useEffect)((() => (mI(), () => {
        clearTimeout(cI.current), vI(!1)
      })), [null === fI || void 0 === fI ? void 0 : fI.name, KI, null === fI || void 0 === fI ? void 0 : fI.instance, mI]);
      const UI = null === fI || void 0 === fI || null === (LI = fI.attributes.customAttributes) || void 0 === LI ? void 0 : LI.shotsLeft,
        sI = void 0 === UI ? null : (0, yI.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${UI}|${fI.requiresAmmo?`${TI}x${fI.clipSize}`:fI.clipSize}`
        }),
        WI = (0, eL.g)();
      (0, GI.i)(AL.e, wI);
      const FI = fI && null !== (eI = null === (AI = (0, AL.h)()) || void 0 === AI ? void 0 : AI(fI)) && void 0 !== eI ? eI : null;
      return (0, yI.jsx)(yI.Fragment, {
        children: HI && fI && !WI.showing && !CI ? (0, yI.jsxs)("div", {
          className: SI()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === dI,
            Enchanted: null !== hI
          }),
          style: {
            "--enchantmentColour": null !== (XI = YI.gb[hI]) && void 0 !== XI ? XI : YI.gb.None,
            "--duration": hI ? (0, YI.fb)(hI) + "s" : void 0
          },
          children: [FI, null === FI && hI && (0, yI.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, yI.jsx)(uI.b, {
              text: JI
            }), sI]
          }), null === FI && (0, yI.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, yI.jsx)(uI.b, {
              text: JI
            }), sI]
          })]
        }) : null
      })
    }
    let aL = 0;

    function KL() {
      return aL += 1, aL
    }

    function SL(II, LI) {
      let eI = 0;
      for (const AI of II) "ingredient" !== AI.kind && AI.Nf === LI && (eI += AI.amount);
      return eI > 0 ? {
        idx: LI,
        amount: eI
      } : null
    }

    function fL(II) {
      var LI, eI;
      let {
        anim: AI,
        onComplete: XI
      } = II;
      const KI = null !== (LI = AI.delayMs) && void 0 !== LI ? LI : 0,
        fI = null !== (eI = AI.durationMs) && void 0 !== eI ? eI : 350,
        [GI, uI] = (0, aI.useState)(AI.from),
        [TI, HI] = (0, aI.useState)(0 === KI),
        [vI, cI] = (0, aI.useState)(!1),
        JI = (0, aI.useRef)(!1);
      return (0, aI.useEffect)((() => {
        let II, LI;
        const eI = () => {
            JI.current = !0, HI(!0), II = requestAnimationFrame((() => {
              LI = requestAnimationFrame((() => {
                uI({
                  x: AI.to.x,
                  y: AI.to.y
                }), cI(!0)
              }))
            }))
          },
          aI = JI.current ? 0 : KI;
        let SI;
        aI > 0 ? SI = setTimeout(eI, aI) : eI();
        const GI = setTimeout((() => {
          XI(AI.id)
        }), aI + fI + 50);
        return () => {
          clearTimeout(SI), cancelAnimationFrame(II), cancelAnimationFrame(LI), clearTimeout(GI)
        }
      }), [AI.id, AI.to.x, AI.to.y, XI, KI, fI]), (0, yI.jsx)("div", {
        className: SI()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === AI.kind,
          Waiting: !TI,
          Arrived: vI
        }),
        style: {
          left: GI.x,
          top: GI.y,
          "--fly-duration": `${fI}ms`
        },
        children: (0, yI.jsx)(OI.b, {
          itemName: AI.itemName,
          amount: AI.amount
        })
      })
    }
    var GL = eI(1315),
      uL = eI(1326),
      yL = eI(725),
      TL = eI(6248),
      HL = eI(6254);
    var vL = eI(12897),
      cL = eI(4284),
      JL = eI(12867),
      BL = eI(12883),
      hL = eI(12890);
    var pL = eI(12873),
      zL = eI(1360);
    const dL = "--touch-hotbar-moved-keys-reach";

    function CL(II) {
      var LI, eI, AI;
      const XI = II.documentElement,
        aI = XI.classList,
        KI = null === (LI = II.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === LI ? void 0 : LI.closest(".BottomMiddleElements"),
        SI = II.querySelector(".EntireInventoryWrapper"),
        fI = null === SI || void 0 === SI ? void 0 : SI.querySelector(".Inventory");
      if (!aI.contains("TouchHotbar") || !aI.contains("TouchHotbarKeysAbove") || !JL.i.some((II => aI.contains(II))) || null === KI || void 0 === KI || !KI.classList.contains("TouchInventoryOpen") || !SI || !fI || !1 !== (null === (eI = II.defaultView) || void 0 === eI || null === (AI = eI.matchMedia) || void 0 === AI ? void 0 : AI.call(eI, zL.f).matches)) return void XI.style.removeProperty(dL);
      const GI = XI.style.getPropertyValue(dL);
      XI.style.setProperty(dL, "0px");
      const uI = fI.getBoundingClientRect();
      if (0 === uI.width) return void("" === GI ? XI.style.removeProperty(dL) : XI.style.setProperty(dL, GI));
      const yI = Array.from(KI.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        TI = yI.filter((II => II.hasAttribute("data-pressing"))).map((II => {
          const LI = II.style.transform;
          return II.style.transform = "none", {
            key: II,
            own: LI
          }
        })),
        HI = yI.map(pL.f).filter((II => null !== II));
      for (const {
          key: vI,
          own: cI
        }
        of TI) vI.style.transform = cI;
      XI.style.setProperty(dL, `${function(II,LI,eI){const AI=II.filter((II=>II.left<LI.right+JL.b&&II.right>LI.left-JL.b));if(0===AI.length)return 0;const XI=Math.min(...AI.map((II=>II.top)));return Math.max(0,Math.ceil(eI-XI))}(HI,uI,SI.getBoundingClientRect().bottom)}px`)
    }
    var wL = eI(1541),
      mL = eI(39224),
      UL = eI(39208),
      sL = eI(4155);
    const WL = new Set(["inventory", "ironChestPasskeyInput"]);
    var FL = eI(6448),
      lL = eI(2813);
    const nL = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      DL = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let OL = null;

    function ML() {
      var II, LI;
      return null !== (II = null === (LI = OL) || void 0 === LI ? void 0 : LI.state) && void 0 !== II ? II : null
    }

    function NL(II) {
      const LI = function(II) {
          return DL.flatMap((LI => {
            if ("draggedInfo" !== LI && "specialItemInfo" !== LI) return [II[LI]];
            const eI = II[LI];
            return [eI, ...nL.map((II => null === eI || void 0 === eI ? void 0 : eI[II]))]
          }))
        }(II),
        eI = null === OL || (AI = OL.key, XI = LI, !AI.every(((II, LI) => Object.is(II, XI[LI]))));
      var AI, XI;
      OL = {
        state: II,
        key: LI
      }, eI && HI.i.zy("inventoryDraggedItemUpdated", II)
    }

    function ZL() {
      OL = null
    }
    const jL = (0, aI.memo)((function() {
        const [II, LI] = (0, aI.useState)(0), eI = (0, zI.j)("useFullInventory"), AI = (0, zI.c)("highlightedHotbarSlots"), {
          isTouchScreen: XI,
          deathScreenShown: KI
        } = (0, pI.n)(["isTouchScreen", "deathScreenShown"]), fI = (0, GL.n)(), uI = null !== fI && "inventory" !== fI, TI = (0, lL.b)(), cI = function(II, LI, eI) {
          return II && !LI && !eI
        }(KI, TI, (0, FL.j)()), JI = (0, vL.c)(), BI = XI && "above" === JI;
        ! function(II, LI, eI) {
          (0, aI.useLayoutEffect)((() => {
            const AI = document.documentElement.classList;
            return II && (AI.add("TouchHotbar"), AI.toggle("TouchHotbarKeysAbove", "above" === LI), AI.toggle("TouchHotbarBagOnly", "bagOnly" === LI), AI.toggle("TouchHotbarHasBag", eI)), (0, TL.g)(), HI.i.zy(HL.b), () => {
              AI.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, TL.g)(), (0, HL.j)()
            }
          }), [II, LI, eI])
        }(XI, JI, eI);
        const [hI, dI] = (0, iI.b)("changedHotbarUsingNumkeys", !0), CI = (0, qI.i)("hotbar", (II => II.selectedSlot)), wI = null !== CI && void 0 !== CI ? CI : II, mI = (0, xI.i)(), UI = (0, QI.b)(), sI = (0, aI.useRef)(ML()), WI = (0, GI.m)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, GI.i)("inventoryDraggedItemUpdated", (II => {
          sI.current = II, UI()
        })), (0, aI.useEffect)((() => {
          const II = ML();
          II !== sI.current && (sI.current = II, UI())
        }), [UI]), (0, qI.c)("hotbarScrolled", (II => {
          null === CI && lI(II)
        })), (0, qI.c)("hotbarSlotRequested", (II => {
          FI(II), dI(!1)
        })), (0, qI.c)("numberKeyPressed", (() => {
          dI(!1)
        })), (0, qI.c)("hotbarDropRequested", (II => {
          if (mI) return;
          const LI = vI.gameBridge.latest("hotbar").items[wI];
          if (LI) {
            var eI;
            const AI = II && null !== (eI = LI.amount) && void 0 !== eI ? eI : 1;
            vI.gameBridge.send("removeInventoryItem", {
              slot: wI,
              amount: AI,
              drop: !0
            })
          }
        }));
        const FI = II => {
            vI.gameBridge.send("selectHotbarSlot", II), LI(II)
          },
          lI = II => {
            mI || FI((wI + II + yL.k) % yL.k)
          };
        let nI, DI = null,
          OI = null,
          MI = II => II => {},
          NI = II => LI => {
            mI || FI(II)
          },
          ZI = II => II => {},
          jI = [];
        if (TI) {
          var VI;
          const II = sI.current;
          if (null === II || void 0 === II || !II.setHovered) return (0, yI.jsx)("div", {
            className: SI()("HotBarContainer", {
              Touch: XI,
              KeysAbove: BI
            }),
            children: (0, yI.jsx)("div", {
              className: "HotBar"
            })
          });
          DI = II.draggedInfo, OI = II.specialItemInfo, MI = II.setHovered, NI = II.pointerDown, ZI = II.pointerUp, nI = II.variation, jI = null !== (VI = II.craftFlyAnims) && void 0 !== VI ? VI : []
        }
        return (0, yI.jsxs)("div", {
          className: SI()("HotBarContainer", {
            Touch: XI,
            PopupOpen: XI && uI,
            KeysAbove: BI
          }),
          children: [(0, yI.jsxs)("div", {
            className: SI()("HotBar", {
              HoverDisabled: WI
            }),
            children: [XI && (0, yI.jsx)(QL, {
              useFullInventory: eI,
              inventoryOpen: TI,
              bagHidden: cI
            }), !XI && (0, yI.jsxs)(yI.Fragment, {
              children: [(0, yI.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, yI.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, yI.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((II, LI) => (0, yI.jsx)(IL, {
                idx: LI,
                draggedInfo: DI,
                specialItemInfo: OI,
                craftFlyHoldbackInfo: SL(jI, LI),
                setHovered: MI(LI),
                pointerDown: NI(LI),
                pointerUp: ZI(LI),
                variation: nI,
                isSelected: LI === wI,
                hotbarHighlighted: !0 === (null === AI || void 0 === AI ? void 0 : AI.includes(LI)),
                hoverDisabled: WI,
                showNumber: hI && !XI
              }, LI)))
            }), !XI && (0, yI.jsxs)(yI.Fragment, {
              children: [(0, yI.jsx)("div", {
                className: "HotBarFiller"
              }), (0, yI.jsxs)("div", {
                className: SI()("HotBarBagStack", {
                  NoBag: !eI
                }),
                children: [(0, yI.jsx)(iL, {
                  holdingItem: null !== DI
                }), (0, yI.jsx)("div", {
                  className: SI()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !eI || cI
                  }),
                  onPointerDown: () => {
                    GL.h.toggleDialog("inventory")
                  },
                  children: (0, yI.jsx)(xL, {})
                })]
              })]
            })]
          }), (0, yI.jsx)(XL, {
            slotIdx: wI
          })]
        })
      })),
      QL = (0, aI.memo)((function(II) {
        let {
          useFullInventory: LI,
          inventoryOpen: eI,
          bagHidden: AI
        } = II;
        const XI = (0, zI.c)("maxAuraLevel"),
          KI = (0, aI.useRef)(null),
          fI = (0, xI.e)(),
          GI = (0, EI.d)() && !fI;
        return function(II, LI, eI) {
            (0, aI.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", LI), HI.i.zy(HL.b), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [LI]), (0, aI.useLayoutEffect)((() => {
              const LI = II.current.closest(".BottomMiddleElements");
              return LI.classList.toggle("TouchInventoryOpen", eI), () => {
                LI.classList.remove("TouchInventoryOpen")
              }
            }), [II, eI])
          }(KI, GI, eI),
          function(II, LI, eI) {
            (0, aI.useLayoutEffect)((() => {
              var LI;
              const AI = null === (LI = II.current) || void 0 === LI ? void 0 : LI.closest(".BottomMiddleElements");
              if (!AI || eI) return;
              const XI = document.querySelector(hL.h),
                aI = document.querySelector(hL.e),
                KI = new ResizeObserver((() => {
                  vI(!1)
                }));
              let SI = "";
              const fI = new MutationObserver((II => {
                  const LI = (0, hL.p)(II[0].target);
                  LI !== SI && (SI = LI, vI(!1))
                })),
                GI = new MutationObserver((() => {
                  vI(!1)
                })),
                uI = () => {
                  KI.disconnect(), fI.disconnect(), GI.disconnect();
                  const II = document.querySelector(hL.f);
                  II && GI.observe(II, {
                    childList: !0
                  });
                  const LI = document.querySelector(".JoystickZone"),
                    eI = null === LI || void 0 === LI ? void 0 : LI.querySelector(".Joystick");
                  eI && (SI = (0, hL.p)(eI), fI.observe(eI, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const XI of [LI, document.querySelector(".BottomRightElements"), AI, AI.querySelector(".HotBarGameItemsContainer"), ...(0, JL.A)(AI), ...AI.querySelectorAll(JL.f), ...document.querySelectorAll(hL.k), II]) XI && KI.observe(XI)
                };
              let yI = null,
                TI = !1;
              const vI = II => {
                  TI ||= II, yI ??= requestAnimationFrame((() => {
                    yI = null, TI && (TI = !1, uI()), (0, BL.b)(document)
                  }))
                },
                cI = new MutationObserver((() => {
                  vI(!0)
                }));
              cI.observe(AI, {
                childList: !0
              });
              for (const II of (0, JL.C)(AI)) cI.observe(II, {
                childList: !0,
                subtree: !0
              });
              cI.observe(XI, {
                childList: !0,
                subtree: !0
              }), cI.observe(aI, {
                childList: !0
              }), (0, BL.b)(document), uI();
              const JI = () => {
                  vI(!0)
                },
                BI = [(0, HI.j)(cL.i, JI), (0, HI.j)(HL.b, JI)],
                hI = new MutationObserver((() => {
                  vI(!1)
                }));
              return II.current && hI.observe(II.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                hI.disconnect(), null !== yI && cancelAnimationFrame(yI), KI.disconnect(), fI.disconnect(), GI.disconnect(), cI.disconnect();
                for (const II of BI) II()
              }
            }), [II, LI, eI])
          }(KI, GI, eI),
          function(II, LI) {
            (0, aI.useLayoutEffect)((() => {
              if (!LI || !II.current) return;
              const eI = new ResizeObserver((() => {
                SI()
              }));
              let AI = null;
              const XI = () => {
                const II = document.querySelector(".EntireInventoryWrapper .Inventory");
                return II && II !== AI && (AI = II, eI.observe(II)), null !== II
              };
              let aI = null,
                KI = 0;
              const SI = () => {
                aI ??= requestAnimationFrame((() => {
                  aI = null;
                  const II = XI();
                  CL(document), !II && ++KI < 60 && SI()
                }))
              };
              XI(), CL(document), SI(), eI.observe(II.current), window.addEventListener("resize", SI);
              const fI = [(0, HI.j)(cL.i, SI), (0, HI.j)(HL.b, SI)];
              return () => {
                eI.disconnect(), window.removeEventListener("resize", SI);
                for (const II of fI) II();
                null !== aI && cancelAnimationFrame(aI), document.documentElement.style.removeProperty(dL)
              }
            }), [II, LI])
          }(KI, eI), (0, yI.jsxs)("div", {
            ref: KI,
            className: SI()("TouchInventoryKeys", {
              NoAuraBar: 0 === XI,
              InventoryOpen: eI
            }),
            children: [(0, yI.jsx)(iL, {
              touchKey: !0
            }), (0, yI.jsx)("div", {
              className: SI()("TouchInventoryKey BagKey", {
                Hidden: !LI,
                HiddenByDeathScreen: AI
              }),
              ...wL.f,
              children: (0, yI.jsx)(xL, {
                touchKey: !0
              })
            })]
          })
      })),
      iL = (0, aI.memo)((function(II) {
        var LI, eI;
        let {
          touchKey: AI = !1,
          holdingItem: XI = !1
        } = II;
        const aI = (0, EI.d)(),
          KI = (0, xI.e)(),
          fI = (0, mL.e)(),
          GI = AI && null !== (LI = null === fI || void 0 === fI ? void 0 : fI.opens) && void 0 !== LI ? LI : null;
        return (0, yI.jsx)("div", {
          className: AI ? SI()("TouchInventoryKey ShopKey", {
            Hidden: !aI || KI,
            ShopKeyGlow: null !== GI
          }) : SI()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !aI
          }),
          ...AI ? wL.f : {},
          children: (0, yI.jsx)(VI.e, {
            icon: (0, YI.bc)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              XI || (null !== GI ? HI.i.zy(UL.o, GI) : aI && GL.h.openPage(rI.r.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (eI = null === fI || void 0 === fI ? void 0 : fI.goldDot) && void 0 !== eI ? eI : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function VL(II) {
      let {
        player: LI
      } = II;
      return LI.some((II => null !== II && YI.Fc.includes(II.name)))
    }

    function EL(II) {
      II.creative || dI.g.getItem("LogInInventoryRedDotTutorialComplete") || (VL(II) ? (HI.i.zy("RedDotOpenInventoryIcon", !0), HI.i.zy("TouchTutorialOpenInventoryIcon", !0)) : (HI.i.zy("RedDotOpenInventoryIcon", !1), HI.i.zy("TouchTutorialOpenInventoryIcon", !1)))
    }
    const xL = (0, aI.memo)((function(II) {
      let {
        touchKey: LI = !1
      } = II;
      return (0, aI.useEffect)((() => {
        (0, xI.b)() || EL(vI.gameBridge.latest("inventory"))
      }), []), (0, qI.c)("inventory", (II => {
        (0, xI.b)() || EL(II)
      })), (0, GI.i)("appManagerUpdated|menuStack", (II => {
        "inventory" === (0, uL.t)(II) && !(0, xI.b)() && VL(vI.gameBridge.latest("inventory")) && (dI.g.setItem("LogInInventoryRedDotTutorialComplete", !0), HI.i.zy("RedDotOpenInventoryIcon", !1), HI.i.zy("TouchTutorialOpenInventoryIcon", !1))
      })), LI ? (0, yI.jsx)(VI.e, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          GL.h.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, yI.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          GL.h.toggleDialog("inventory")
        },
        children: (0, yI.jsx)(VI.e, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: II => {
            GL.h.toggleDialog("inventory"), II.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var YL = eI(5742),
      rL = eI(1794);
    const RL = (0, rL.l)((II => II.PadSneakChip));

    function qL(II) {
      const [LI, eI, AI] = function(II) {
        const LI = parseInt(II.substring(1), 16),
          eI = (LI >> 16) / 255,
          AI = (LI >> 8 & 255) / 255,
          XI = (255 & LI) / 255,
          aI = Math.max(eI, AI, XI),
          KI = Math.min(eI, AI, XI),
          SI = (aI + KI) / 2,
          fI = aI - KI;
        if (0 === fI) return [0, 0, SI];
        const GI = fI / (1 - Math.abs(2 * SI - 1));
        let uI;
        uI = aI === eI ? (AI - XI) / fI % 6 : aI === AI ? (XI - eI) / fI + 2 : (eI - AI) / fI + 4;
        return [(60 * uI + 360) % 360, GI, SI]
      }(II), XI = 0 === eI ? 0 : Math.min(.6, eI + .03), aI = AI > .5 ? -1 : 1, KI = tL(AI + .09 * aI);
      return {
        panel: II,
        slot: gL(LI, XI, KI),
        slotSelected: gL(LI, XI, tL(KI + .2 * aI)),
        slotUnavailable: gL(LI, XI, tL(AI + -.1 * aI))
      }
    }

    function tL(II) {
      return Math.min(1, Math.max(0, II))
    }

    function gL(II, LI, eI) {
      const AI = (1 - Math.abs(2 * eI - 1)) * LI,
        XI = AI * (1 - Math.abs(II / 60 % 2 - 1)),
        aI = eI - AI / 2;
      let KI;
      return KI = II < 60 ? [AI, XI, 0] : II < 120 ? [XI, AI, 0] : II < 180 ? [0, AI, XI] : II < 240 ? [0, XI, AI] : II < 300 ? [XI, 0, AI] : [AI, 0, XI], "#" + KI.map((II => function(II) {
        return Math.round(255 * II).toString(16).padStart(2, "0")
      }(II + aI))).join("")
    }
    var PL = eI(4132),
      bL = eI(39151),
      kL = eI(39153);

    function oL() {
      (0, aI.useEffect)((() => function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          eI = null,
          AI = -1 / 0,
          XI = null;
        const aI = () => {
          XI = null;
          const aI = (0, bL.m)((0, kL.e)());
          aI !== eI && (eI = aI, AI = LI(), II(aI))
        };
        aI();
        const KI = (0, kL.i)((() => {
          null === XI && (XI = setTimeout(aI, Math.max(0, AI + 500 - LI())))
        }));
        return () => {
          KI(), null !== XI && (clearTimeout(XI), XI = null)
        }
      }((II => {
        vI.gameBridge.send("setServerCookie", {
          key: PL.e,
          value: II
        })
      }))), [])
    }
    var Ie = eI(42161),
      Le = eI.n(Ie),
      ee = eI(6826),
      Ae = eI(121),
      Xe = eI(767),
      ae = eI(2089),
      Ke = eI(2211),
      Se = eI(2516),
      fe = eI(2804),
      Ge = eI(5497),
      ue = eI(42170),
      ye = eI(42213),
      Te = eI(1880);

    function He(II, LI) {
      for (let eI = 0; eI < II.length; eI++)
        if (II[eI].identifier === LI) return II[eI];
      return null
    }

    function ve(II, LI) {
      return null !== He(II, LI)
    }
    var ce = eI(6751),
      Je = eI(1547);
    const Be = ["touchstart", "touchend", "touchcancel"];
    const he = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = II => {
          this.touchesDown = II.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const II of Be) window.addEventListener(II, this.countTouches, {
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
          x: II,
          y: LI,
          viewportTop: eI,
          viewportLeft: AI
        } = this.saved, XI = window.visualViewport;
        if (window.scrollX === II && window.scrollY === LI && XI.offsetTop === eI && XI.offsetLeft === AI || window.scrollTo(II, LI), this.settled) {
          this.saved = null, this.settled = !1;
          for (const II of Be) window.removeEventListener(II, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    ce.e.onRelease((() => {
      he.keyboardSettled()
    }));
    var pe = eI(12672),
      ze = eI(12669),
      de = eI(1114);

    function Ce() {
      const {
        t: II
      } = (0, CI.C)(), [LI, eI] = (0, aI.useState)(!1), [AI, XI] = (0, aI.useState)(0), [KI, fI] = (0, aI.useState)(null), GI = (0, aI.useRef)(null), uI = (0, aI.useRef)(null), TI = (0, pe.o)(), HI = (0, pe.n)();
      (0, aI.useEffect)((() => {
        if (!LI) return;
        const II = II => {
          var LI;
          II.target instanceof Node && null !== (LI = GI.current) && void 0 !== LI && LI.contains(II.target) || eI(!1)
        };
        return document.addEventListener("pointerdown", II, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", II, {
            capture: !0
          })
        }
      }), [LI]), (0, aI.useEffect)((() => {
        const II = AI - performance.now();
        if (!LI || II <= 0) return;
        const eI = setTimeout((() => {
          XI(0)
        }), II);
        return () => {
          clearTimeout(eI)
        }
      }), [LI, AI]), (0, aI.useLayoutEffect)((() => {
        var II;
        const eI = uI.current,
          AI = GI.current;
        if (!LI || !eI || !AI) return void fI(null);
        const XI = () => {
          const II = AI.getBoundingClientRect(),
            LI = window.innerWidth - 8 - II.left;
          eI.style.maxWidth = `${LI>=256?LI:window.innerWidth-16}px`;
          const XI = Math.max(8, Math.min(II.left, window.innerWidth - 8 - eI.offsetWidth));
          fI({
            above: II.bottom + eI.offsetHeight + 8 > window.innerHeight && II.top > window.innerHeight - II.bottom,
            shiftPx: XI - II.left
          })
        };
        XI();
        const aI = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(XI);
        null === aI || void 0 === aI || aI.observe(null !== (II = AI.closest(".Chat")) && void 0 !== II ? II : AI);
        const KI = (0, de.n)(XI);
        return () => {
          null === aI || void 0 === aI || aI.disconnect(), KI()
        }
      }), [LI]);
      const vI = AI > performance.now();
      return (0, yI.jsxs)("div", {
        ref: GI,
        className: "QuickChat",
        children: [(0, yI.jsx)("button", {
          type: "button",
          className: SI()("QuickChatIconWrapper SmallTextLight", {
            Open: LI
          }),
          "aria-label": II("touchKeys:quickChat"),
          "aria-expanded": LI,
          ...(0, Te.c)((() => {
            eI(!LI), XI(ze.h.nextClaimMs())
          }), "pointerup"),
          children: (0, yI.jsx)(NI.d, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), LI && (0, yI.jsx)("div", {
          ref: uI,
          className: SI()("QuickChatMenu", {
            Above: null === KI || void 0 === KI ? void 0 : KI.above
          }),
          style: {
            left: (null === KI || void 0 === KI ? void 0 : KI.shiftPx) || void 0
          },
          role: "menu",
          children: TI.map(((II, LI) => (0, yI.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: SI()("QuickChatPhrase SmallTextLight", {
              Waiting: vI
            }),
            "data-replay-mask-text": void 0 !== HI[ze.g[LI]] || void 0,
            "aria-disabled": vI,
            ...(0, Te.c)((() => {
              var LI;
              ze.h.claim(performance.now()) ? (eI(!1), null === (LI = (0, Ke.d)()) || void 0 === LI || LI.sendLine(II)) : XI(ze.h.nextClaimMs())
            }), "pointerup"),
            children: (0, yI.jsx)("span", {
              className: "QuickChatPhraseText",
              children: II
            })
          }, ze.g[LI])))
        })]
      })
    }
    var we = eI(42196),
      me = eI(42228),
      Ue = eI(4116),
      se = eI(39380),
      We = eI(97);
    class Fe {
      constructor(II, LI) {
        this.list = II, this.held = LI, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readNewest()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }
      }
      scroll() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(II, !1)
      }
      dispose() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null
      }
      readNewest() {
        this.atNewest = this.list.scrollTop > -1
      }
      slide(II, LI) {
        this.held() || (II && this.readNewest(), this.sliding ? this.lineDuringSlide ||= !LI : this.atNewest || (this.sliding = !0, this.slidingOn = LI, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(II) {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1, this.slidingOn && !this.lineDuringSlide || this.slide(II, !0)
      }
    }
    var le = eI(39373);
    const ne = eI(42352),
      De = ["enter", "t", "/"];

    function Oe() {
      var II, LI;
      (0, fe.e)();
      const eI = null !== (II = null === (LI = (0, rL.i)()) || void 0 === LI ? void 0 : LI.getBoundButton("keyboardChannel")) && void 0 !== II ? II : null;
      return eI ? (0, yI.jsx)(Se.b, {
        className: "ChatInputChannelGlyph",
        glyph: eI
      }) : null
    }

    function Me() {
      const {
        t: II
      } = (0, CI.C)(), {
        isTouchScreen: LI,
        isChatFoldedByPostMatch: eI,
        isUiHiddenByPostMatch: AI,
        isUiHiddenByCamera: XI
      } = (0, pI.n)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), KI = (0, le.d)("experimentalNewHud"), fI = KI && LI && !AI && !eI, TI = (0, lL.b)(), HI = LI && TI, cI = (0, PI.w)(), [BI, hI] = (0, aI.useState)(!1), zI = (0, aI.useRef)(BI), dI = (0, aI.useRef)(BI), wI = II => {
        dI.current = II, hI(II)
      }, mI = (0, aI.useRef)(null), UI = function(II) {
        const [LI, eI] = (0, aI.useState)(!1);
        return (0, aI.useLayoutEffect)((() => {
          var LI;
          const AI = null === (LI = II.current) || void 0 === LI ? void 0 : LI.closest(".InGameUi");
          if (!AI) return;
          eI(AI.hasAttribute(ye.i));
          const XI = new MutationObserver((() => {
            (0, We.flushSync)((() => {
              eI(AI.hasAttribute(ye.i))
            }))
          }));
          return XI.observe(AI, {
            attributes: !0,
            attributeFilter: [ye.i]
          }), () => {
            XI.disconnect()
          }
        }), [II]), LI
      }(mI), {
        messages: sI,
        reportedPlayers: FI,
        channel: lI
      } = (0, Ge.l)(), nI = (0, aI.useRef)(0), DI = (0, aI.useRef)(""), OI = (0, aI.useRef)(null);
      var MI;
      MI = OI, (0, aI.useEffect)((() => {
        if (!(0, Ae.isIOS)()) return;
        const II = MI.current;
        let LI = null;
        const eI = eI => {
            const AI = eI.changedTouches[0];
            LI = "none" === getComputedStyle(II).pointerEvents ? {
              id: AI.identifier,
              y: AI.clientY
            } : null
          },
          AI = eI => {
            const AI = LI,
              XI = AI && He(eI.changedTouches, AI.id);
            XI && (eI.preventDefault(), II.scrollBy({
              top: AI.y - XI.clientY,
              behavior: "instant"
            }), AI.y = XI.clientY)
          };
        return II.addEventListener("touchstart", eI, {
          passive: !0
        }), II.addEventListener("touchmove", AI, {
          passive: !1
        }), () => {
          II.removeEventListener("touchstart", eI), II.removeEventListener("touchmove", AI)
        }
      }), [MI]);
      const [ZI, jI] = (0, aI.useState)(!1), [QI, iI] = (0, aI.useState)(!1), VI = (0, aI.useRef)(ZI), EI = (0, aI.useRef)(null), xI = (0, aI.useRef)(!1), rI = (0, aI.useRef)(null), RI = (0, aI.useRef)(null), qI = (0, aI.useRef)(null), tI = (0, aI.useRef)(null), gI = (0, aI.useRef)(LL);
      gI.current = LL;
      const bI = (0, JI.n)();

      function kI() {
        wI(!0), tI.current.style.display = "flex", (0, Ae.isIOS)() && qI.current.focus()
      }

      function oI() {
        zI.current = !1, wI(!1), qI.current.blur()
      }

      function IL(II) {
        VI.current = II, jI(II)
      }

      function LL() {
        const II = qI.current.value;
        qI.current.value = "", eL(II)
      }

      function eL(II) {
        (0, Ge.j)(II), (0, we.k)(), nI.current = 0, IL(!1)
      }

      function AL(II, LI) {
        0 === nI.current && (DI.current = qI.current.value);
        const eI = (0, Ge.g)(nI.current + II, LI);
        nI.current = eI.stepsBack, qI.current.value = 0 === eI.stepsBack ? DI.current : eI.text, setTimeout((() => {
          qI.current && qI.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function XL() {
        var II;
        let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (II = rI.current) || void 0 === II || II.scroll(LI)
      }
      return (0, ee.d)(!0, BI, "ChatComponent", !0), (0, se.b)("ChatOpen", BI), (0, aI.useEffect)((() => ((0, we.q)(BI), () => {
          (0, we.q)(!1)
        })), [BI]), (0, me.f)(), (0, GI.i)("appManagerUpdated|menuStack", (() => {
          (0, ae.z)() && wI(!1)
        })), (0, aI.useEffect)((() => {
          qI.current.addEventListener("blur", (II => {
            if (null === qI.current) return;
            Array.from(document.querySelectorAll(":hover")).some((II => II.classList.contains("ChatInputChannel") || II.classList.contains("ChatMsgSelectWrapper"))) || ((0, Ae.isMobile)() && zI.current && "" !== qI.current.value && gI.current(), wI(!1))
          }));
          const II = II => {
            mI.current.contains(II.target) || (0, Ke.o)(II.target) || wI(!1)
          };
          document.addEventListener("touchstart", II, {
            capture: !0
          });
          const LI = II => {
            (0, ye.l)(II.target) && (zI.current = !1, wI(!1))
          };
          document.addEventListener("mousedown", LI, {
            capture: !0
          });
          const eI = () => {
              clearTimeout(EI.current), IL(!0)
            },
            AI = () => {
              clearTimeout(EI.current), EI.current = setTimeout((() => {
                IL(!1), XL()
              }), 4e3)
            },
            XI = II => {
              II.preventDefault()
            },
            aI = () => {
              (0, Ae.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", XI, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", XI, {
                capture: !0
              })), document.pointerLockElement ? (dI.current && wI(!1), iI(!0), xI.current = !1, VI.current && IL(!1), XL()) : iI(!1)
            },
            KI = new Fe(OI.current, (() => VI.current));
          rI.current = KI, OI.current.addEventListener("scroll", KI.onScroll, {
            passive: !0
          }), OI.current.addEventListener("scrollend", KI.onScrollEnd, {
            passive: !0
          }), OI.current.addEventListener("pointermove", (II => {
            "touch" === II.pointerType || xI.current || document.pointerLockElement || (xI.current = !0, clearTimeout(EI.current))
          })), OI.current.addEventListener("pointerleave", (II => {
            "touch" !== II.pointerType && (xI.current = !1, VI.current && AI())
          })), OI.current.addEventListener("pointerdown", (II => {
            "touch" === II.pointerType || document.pointerLockElement || (xI.current = !0, eI())
          })), OI.current.addEventListener("wheel", (II => {
            document.pointerLockElement || II.deltaY >= 0 && Math.abs(OI.current.scrollTop) < 1 || (eI(), xI.current || (EI.current = setTimeout((() => {
              IL(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), OI.current.addEventListener("touchstart", eI), OI.current.addEventListener("touchend", AI), OI.current.addEventListener("touchcancel", AI), document.addEventListener("pointerlockchange", aI);
          const SI = II => {
            if (bI.shown && (zI.current || ! function(II) {
                if ((0, WI.isTypingInInput)()) return !0;
                const LI = document.activeElement;
                return (LI instanceof HTMLButtonElement || "button" === (null === LI || void 0 === LI ? void 0 : LI.getAttribute("role"))) && ["Enter", " "].includes(II.key)
              }(II)) && !(0, Ue.i)(GL.h.stack()) && !vI.gameBridge.latest("connectedGame").replay)
              if (zI.current || !(0, ae.z)()) {
                if (zI.current) {
                  if ("ArrowUp" === II.code || "ArrowDown" === II.code) return AL("ArrowUp" === II.code ? 1 : -1, !1), void II.stopPropagation();
                  if ("Tab" === II.code) return Ge.c.selectNextChannel(), II.stopPropagation(), void II.preventDefault();
                  if (II.ctrlKey && Ne.includes(ne[II.keyCode])) return II.preventDefault(), void II.stopPropagation()
                }
                if ([...De, "esc"].includes(Le()(II)))
                  if ("esc" !== Le()(II)) {
                    if (!zI.current || "/" !== Le()(II)) {
                      if ("t" === Le()(II)) {
                        if (zI.current) return void II.stopPropagation();
                        II.preventDefault()
                      }
                      zI.current && "" !== qI.current.value && gI.current(), II.repeat || (zI.current || "/" === Le()(II) && (qI.current.value = "/", II.preventDefault()), wI(!zI.current))
                    }
                  } else zI.current && (wI(!1), II.stopPropagation());
                else zI.current && II.stopPropagation()
              } else De.includes(Le()(II)) && !(0, ae.P)() && (II.preventDefault(), II.stopPropagation(), (0, ae.h)(II))
          };
          document.addEventListener("keydown", SI, {
            capture: !0
          });
          const fI = OI.current;
          let GI = !1;
          const uI = new ResizeObserver((() => {
              GI && (GI = !1, XL(!0))
            })),
            yI = () => {
              GI = !0, uI.unobserve(fI), uI.observe(fI)
            };
          RI.current = yI;
          const TI = new MutationObserver(yI);
          return TI.observe(fI, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", SI, {
              capture: !0
            }), document.removeEventListener("touchstart", II, {
              capture: !0
            }), document.removeEventListener("mousedown", LI, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", aI), document.removeEventListener("wheel", XI, {
              capture: !0
            }), RI.current = null, KI.dispose(), rI.current = null, TI.disconnect(), uI.disconnect(), clearTimeout(EI.current)
          }
        }), []), (0, Ke.t)(qI, {
          open: () => {
            wI(!0)
          },
          close: () => {
            oI()
          },
          submit: () => {
            "" !== qI.current.value && LL(), oI()
          },
          stepHistory: () => {
            AL(1, !0)
          },
          sendLine: II => {
            eL(II), oI()
          },
          selectNextChannel: () => {
            Ge.c.selectNextChannel()
          }
        }), (0, aI.useEffect)((() => ((0, we.r)(kI), () => {
          (0, we.r)(null)
        })), []), (0, aI.useEffect)((() => {
          var II;
          (zI.current = BI, qI.current) && (BI ? (nI.current = 0, qI.current.focus()) : (qI.current.blur(), null === (II = RI.current) || void 0 === II || II.call(RI)))
        }), [BI]),
        function(II, LI) {
          (0, aI.useLayoutEffect)((() => {
            if (!LI) return;
            ce.e.hold(), he.keyboardUp();
            const eI = II.current.closest(".InGameHeaderAndChat"),
              AI = (0, Je.b)((II => {
                let {
                  top: LI,
                  height: AI
                } = II;
                eI.style.setProperty("--keyboard-top", `${LI+AI}px`)
              }));
            return () => {
              AI(), eI.style.removeProperty("--keyboard-top"), ce.e.release(), he.keyboardDown()
            }
          }), [II, LI])
        }(mI, BI && LI), (0, yI.jsx)(yI.Fragment, {
          children: (0, yI.jsxs)("div", {
            ref: mI,
            className: SI()("Chat", {
              Chatting: BI,
              UnderTouchInventory: HI,
              LinesWait: HI && !BI,
              ClosedOverPostMatch: AI && !BI,
              MinTouchText: KI && LI
            }),
            "data-camera-keeper": BI && (XI || UI) ? "" : void 0,
            children: [(0, yI.jsx)("div", {
              ref: OI,
              className: SI()("ChatMessages", {
                HideScrollbar: !ZI && !BI,
                NoScrolling: !(0, Ae.isMobile)() && QI,
                LinesLimited: KI && LI && !BI
              }),
              children: (0, yI.jsx)(ue.c, {
                messages: sI,
                reportedPlayers: FI,
                linesLimited: KI && LI
              })
            }), (LI || eI) && !fI && !BI && !HI && (0, yI.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, yI.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": II("general:chat"),
                ...(0, Te.c)(kI, "pointerup"),
                children: (0, yI.jsx)(NI.d, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), LI && !KI && (0, yI.jsx)(Ce, {})]
            }), (0, yI.jsxs)("div", {
              ref: tI,
              className: "ChatInputWrapper",
              style: {
                display: "" + (BI ? "flex" : "none")
              },
              children: [lI && (0, yI.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: lI.elementBgColor
                },
                onClick: II => {
                  Ge.c.selectNextChannel(), qI.current.focus()
                },
                children: (0, yI.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, yI.jsx)(uI.b, {
                    text: lI.elementContent
                  })
                })
              }), lI && cI && (0, yI.jsx)(Oe, {}), (0, yI.jsx)("input", {
                className: "ChatInput",
                maxLength: YI.Gc,
                ref: qI,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": II("general:chat"),
                placeholder: lI ? `${lI.channelName} Chat${"touchOnly"===(0,Xe.d)()||cI?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const Ne = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var Ze = eI(4100),
      je = eI(4102),
      Qe = eI(42359),
      ie = eI(7548);
    const Ve = "AtFloatingSpot",
      Ee = "--floating-stick-size";

    function xe(II, LI, eI, AI) {
      II.style.display = "";
      const XI = II.offsetWidth,
        aI = II.offsetHeight,
        KI = Math.min(Math.max((LI.left + LI.right) / 2 - XI / 2, 8), window.innerWidth - 8 - XI);
      let SI = LI.top - eI - aI;
      const fI = [...AI].sort(((II, LI) => LI.top - II.top));
      for (const GI of fI) KI < GI.right && KI + XI > GI.left && SI < GI.bottom && SI + aI > GI.top && (SI = GI.top - 8 - aI);
      return SI < 8 ? (II.style.display = "none", null) : (II.style.transform = `translate(${KI-LI.left}px, ${SI-LI.top}px)`, {
        left: KI,
        top: SI,
        right: KI + XI,
        bottom: SI + aI
      })
    }

    function Ye(II) {
      const LI = [];
      for (const eI of document.querySelectorAll(II)) {
        const II = eI.getBoundingClientRect();
        II.width > 0 && "visible" === getComputedStyle(eI).visibility && LI.push(II)
      }
      return LI
    }

    function re(II, LI) {
      return II.clientX >= LI.left - 8 && II.clientX <= LI.right + 8 && II.clientY >= LI.top - 8 && II.clientY <= LI.bottom + 8
    }
    var Re = eI(12827);
    const qe = 1e3;
    class te {
      constructor(II) {
        this.deps = II, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(II) {
        II && "armed" === this.phase ? this.setPhase("ready") : II || "ready" !== this.phase || this.setPhase("armed")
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
      hold(II, LI) {
        this.suspended || (this.offered ? LI || this.setPhase("idle") : II && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), qe)) : II || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(II) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const LI = this.phase;
        this.phase = II, this.deps.onPhase(II, LI)
      }
    }
    const ge = 25 * Math.PI / 180,
      Pe = 45 * Math.PI / 180;
    class be extends te {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(II, LI, eI) {
        this.speed = eI;
        const AI = Math.hypot(II, LI),
          XI = AI > 0 ? Math.acos(Math.min(1, -LI / AI)) : Math.PI;
        this.hold(AI >= .8 && XI <= ge, AI >= .5 && XI <= Pe)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var ke = eI(4191);

    function oe(II) {
      return II.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const IA = (0, aI.forwardRef)((function(II, LI) {
      let {
        className: eI
      } = II;
      const AI = "round" === (0, ke.ob)().hudShape;
      return (0, yI.jsx)("svg", {
        className: eI,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, yI.jsx)("rect", {
          ref: LI,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: AI ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var LA = eI(1565);

    function eA(II, LI) {
      const eI = (0, aI.useRef)(LI);
      eI.current = LI;
      const AI = (0, aI.useRef)(II);
      AI.current = II, (0, aI.useEffect)((() => {
        if (!II) return;
        const LI = II => {
            eI.current(II)
          },
          AI = () => {
            "hidden" === document.visibilityState && LI({
              cause: "hidden"
            })
          },
          XI = () => {
            LI({
              cause: "blur"
            })
          };
        let aI = window.innerWidth;
        const KI = () => {
            const II = window.innerWidth !== aI;
            aI = window.innerWidth, LI({
              cause: "resize",
              widthChanged: II
            })
          },
          SI = (0, LA.o)((II => {
            let {
              keepsMovement: eI
            } = II;
            LI({
              cause: "unlock",
              keepsMovement: eI
            })
          }));
        return document.addEventListener("visibilitychange", AI), window.addEventListener("blur", XI), window.addEventListener("resize", KI), () => {
          SI(), document.removeEventListener("visibilitychange", AI), window.removeEventListener("blur", XI), window.removeEventListener("resize", KI)
        }
      }), [II]), (0, qI.c)("localPlayerAliveSet", (() => {
        AI.current && eI.current({
          cause: "aliveSet"
        })
      }))
    }

    function AA(II, LI) {
      const eI = (0, aI.useRef)(null),
        AI = (0, aI.useRef)(LI);
      return AI.current = LI, (0, aI.useEffect)((() => {
        if (!II) return;
        const {
          create: LI,
          elementRef: XI,
          ringRef: aI,
          classPrefix: KI
        } = AI.current, SI = {
          charging: `${KI}Charging`,
          armed: `${KI}Armed`,
          ready: `${KI}Ready`,
          locked: `${KI}Locked`
        };
        let fI = null;
        const GI = LI({
          onPhase: (II, LI) => {
            const eI = XI.current;
            if (null !== eI) {
              for (const [LI, AI] of Object.entries(SI)) eI.classList.toggle(AI, LI === II);
              if ("charging" === II) fI = oe(aI.current);
              else if ("idle" === II) {
                var KI;
                null === (KI = fI) || void 0 === KI || KI.cancel(), fI = null
              }
              var GI, uI;
              if ("armed" === II && "charging" === LI && AI.current.onArmed(), "ready" === II && Re.h.play("lockReady"), "locked" === II) Re.h.play("lockLocked"), null === (GI = (uI = AI.current).onLocked) || void 0 === GI || GI.call(uI);
              "locked" === LI && AI.current.onUnlocked()
            }
          }
        });
        return eI.current = GI, () => {
          GI.cancel(), eI.current = null
        }
      }), [II]), eA(II, (II => {
        const LI = eI.current;
        if (null === LI) return;
        const {
          keptBehindMovementPanels: XI,
          resizeEnds: aI
        } = AI.current;
        "unlock" === II.cause && II.keepsMovement && XI || "resize" === II.cause && !(aI && II.widthChanged) ? LI.suspendArming() : LI.suspend()
      })), eI
    }
    const XA = "data-joystick-tap";

    function aA(II) {
      var LI, eI;
      const AI = null === (LI = (eI = II).closest) || void 0 === LI ? void 0 : LI.call(eI, `[${XA}]`);
      return AI instanceof HTMLElement ? AI : null
    }
    class KA {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var II, LI;
        return null !== (II = null === (LI = this.tap) || void 0 === LI ? void 0 : LI.id) && void 0 !== II ? II : null
      }
      land(II, LI) {
        null === this.tap && (this.tap = {
          key: II,
          id: LI.identifier,
          x: LI.clientX,
          y: LI.clientY
        }, (0, wL.j)(II, !0))
      }
      slidFrom(II) {
        const LI = this.tap,
          eI = LI ? II.find((II => II.identifier === LI.id)) : void 0;
        return !eI || Math.hypot(eI.clientX - LI.x, eI.clientY - LI.y) <= 12 ? null : (this.end(!1), {
          identifier: LI.id,
          clientX: LI.x,
          clientY: LI.y
        })
      }
      end(II) {
        const LI = this.tap;
        LI && (this.tap = null, (0, wL.j)(LI.key, !1), II && LI.key.click())
      }
    }
    var SA = eI(4275);

    function fA(II, LI, eI) {
      const AI = function(II, LI, eI) {
        const AI = eI.map((eI => ({
            left: Math.max(0, eI.left),
            top: Math.max(0, eI.top),
            right: Math.min(II, eI.right),
            bottom: Math.min(LI, eI.bottom)
          }))).filter((II => II.right > II.left && II.bottom > II.top)),
          XI = [...new Set([0, LI, ...AI.flatMap((II => [II.top, II.bottom]))])].sort(((II, LI) => II - LI)),
          aI = [];
        for (let KI = 0; KI < XI.length - 1; KI++) {
          const LI = XI[KI],
            eI = XI[KI + 1],
            SI = AI.filter((II => II.top <= LI && II.bottom >= eI)).map((II => [II.left, II.right])).sort(((II, LI) => II[0] - LI[0]));
          let fI = 0;
          for (const [II, AI] of SI) II > fI && aI.push({
            left: fI,
            top: LI,
            right: II,
            bottom: eI
          }), fI = Math.max(fI, AI);
          fI < II && aI.push({
            left: fI,
            top: LI,
            right: II,
            bottom: eI
          })
        }
        return aI
      }(II, LI, eI);
      if (0 === AI.length) return 'path("M0 0Z")';
      if (1 === AI.length && 0 === AI[0].left && 0 === AI[0].top && AI[0].right === II && AI[0].bottom === LI) return "";
      const XI = II => Math.round(10 * II) / 10;
      return `path("${AI.map((II=>`M${XI(II.left)} ${XI(II.top)}H${XI(II.right)}V${XI(II.bottom)}H${XI(II.left)}Z`)).join("")}")`
    }

    function GA(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const XI = [],
        aI = 2 * eI / AI;
      for (let KI = 0; KI < AI; KI++) {
        const AI = LI - eI + KI * aI,
          SI = AI + aI,
          fI = Math.min(Math.max(LI, AI), SI) - LI,
          GI = Math.sqrt(Math.max(0, eI * eI - fI * fI));
        XI.push({
          left: II - GI,
          top: AI,
          right: II + GI,
          bottom: SI
        })
      }
      return XI
    }
    var uA = eI(12844);

    function yA(II) {
      const LI = II.getBoundingClientRect(),
        eI = {
          left: LI.left,
          top: LI.top,
          right: LI.right,
          bottom: LI.bottom
        },
        AI = (0, Qe.d)(II);
      if (AI.whole) return [eI];
      const XI = function(II) {
          const LI = II.right - II.left,
            eI = II.bottom - II.top,
            AI = Math.min(LI, eI) / 2,
            XI = (II.left + II.right) / 2,
            aI = (II.top + II.bottom) / 2;
          return LI >= eI ? [{
            left: II.left + AI,
            top: II.top,
            right: II.right - AI,
            bottom: II.bottom
          }, ...GA(II.left + AI, aI, AI), ...GA(II.right - AI, aI, AI)] : [{
            left: II.left,
            top: II.top + AI,
            right: II.right,
            bottom: II.bottom - AI
          }, ...GA(XI, II.top + AI, AI), ...GA(XI, II.bottom - AI, AI)]
        }(eI),
        aI = AI.keyBox;
      if (aI) {
        const II = (eI.left + eI.right) / 2,
          LI = (eI.top + eI.bottom) / 2;
        XI.push({
          left: II - aI.width / 2,
          top: LI - aI.height / 2,
          right: II + aI.width / 2,
          bottom: LI + aI.height / 2
        })
      }
      return XI
    }

    function TA(II) {
      const LI = II.getBoundingClientRect();
      return 0 === LI.width && 0 === LI.height || "visible" !== getComputedStyle(II).visibility ? [] : [(0, uA.s)(LI, 44)]
    }

    function HA(II, LI) {
      (0, aI.useEffect)((() => {
        const eI = II.current;
        if (!LI || !eI) return;
        const AI = () => {
          const II = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            LI = II.find((II => II.classList.contains("TouchInteractHit")));
          LI !== XI && (XI && aI.unobserve(XI), XI = LI, LI && aI.observe(LI));
          const AI = Array.from(document.querySelectorAll(cL.e)),
            KI = [...II.flatMap((II => yA(II))), ...AI.flatMap(TA)],
            SI = function(II, LI) {
              const eI = LI.map((LI => ({
                left: LI.left - II.left,
                top: LI.top - II.top,
                right: LI.right - II.left,
                bottom: LI.bottom - II.top
              })));
              return fA(Math.ceil(II.width), Math.ceil(II.height), eI)
            }(eI.getBoundingClientRect(), KI);
          eI.style.clipPath !== SI && (eI.style.clipPath = SI)
        };
        let XI;
        const aI = new ResizeObserver((() => {
          AI()
        }));
        AI(), aI.observe(eI);
        const KI = eI.closest(".InGameUi"),
          SI = new MutationObserver(AI);
        KI && SI.observe(KI, {
          attributes: !0,
          attributeFilter: ["class", ye.i]
        });
        const fI = [(0, HI.j)(HL.b, AI), (0, HI.j)(cL.y, AI), (0, HI.j)(cL.i, AI)];
        return () => {
          aI.disconnect(), SI.disconnect();
          for (const II of fI) II();
          eI.style.clipPath = ""
        }
      }), [II, LI])
    }
    var vA = eI(6727);

    function cA(II) {
      let {
        onMove: LI,
        mode: eI,
        speedCurve: AI,
        autorun: XI = !1,
        keys: KI
      } = II;
      const SI = (0, aI.useRef)(null),
        fI = (0, aI.useRef)(null),
        GI = (0, aI.useRef)(null),
        uI = (0, aI.useRef)(null),
        TI = (0, aI.useRef)(null),
        cI = (0, aI.useRef)(null),
        JI = (0, aI.useRef)(new KA).current,
        BI = (0, aI.useRef)(null),
        hI = (0, aI.useRef)(null),
        zI = (0, aI.useRef)(null),
        dI = (0, aI.useRef)(!1),
        wI = (0, aI.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: mI
        } = (0, CI.C)(),
        UI = (0, vA.u)(eI),
        sI = (0, pI.n)(["notchSize"]).notchSize,
        WI = sI.left,
        FI = (0, aI.useRef)(16),
        lI = (0, SA.f)(),
        [nI, DI, OI] = "pinned" === eI ? (0, ke.q)("joystick") : (0, ke.F)(lI.hudElements, "joystick"),
        MI = "pinned" === eI ? null : lI.hudSafe,
        ZI = Math.max(vA.p, vA.r * OI);
      HA(fI, "pinned" !== eI);
      const jI = function(II, LI, eI, AI, XI) {
        const KI = (0, aI.useRef)(null),
          SI = () => {
            clearInterval(KI.current), KI.current = null
          },
          fI = AA(II, {
            create: II => new be(II),
            elementRef: LI,
            ringRef: eI,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: XI,
            onLocked: () => {
              KI.current = setInterval((() => {
                vI.gameBridge.lookup("dropAhead", null) && (Re.h.play("autorunLedgeStop"), fI.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              SI(), AI()
            }
          });
        return (0, aI.useEffect)((() => SI), []), fI
      }(XI, GI, BI, (() => {
        qI(), RI()
      }), (() => {
        QI(), null === zI.current && jI.current.suspend()
      }));

      function QI() {
        const II = GI.current.getBoundingClientRect();
        zI.current = xe(hI.current, II, 80, Ye(`.TouchInventoryKey, .TouchSprintKey, ${cL.e}`)), dI.current = null !== zI.current && re(wI.current, zI.current)
      }

      function iI() {
        const {
          innerWidth: II,
          innerHeight: LI
        } = window, eI = (0, cL.M)(MI, II, LI, (0, cL.R)(sI, II, LI), FI.current);
        return {
          left: eI[3],
          bottom: eI[2]
        }
      }

      function VI() {
        const {
          innerWidth: II,
          innerHeight: LI
        } = window, eI = iI(), AI = WI * II / 100 + eI.left, XI = SI.current.offsetHeight || LI, aI = ((0, zL.g)(II, LI) ? vA.i : vA.e) + eI.bottom;
        return {
          x: Math.min(II - ZI, Math.max(ZI, AI + vA.m + nI * II)),
          y: Math.min(XI - ZI, Math.max(ZI, XI - aI + DI * XI))
        }
      }

      function EI(II) {
        GI.current.style.transform = `translate(${II.x-ZI}px, ${II.y-ZI}px)`
      }

      function xI(II) {
        const LI = GI.current;
        LI.classList.add("Resting"), LI.classList.remove("AutorunHome"), LI.classList.toggle("Returning", II), LI.style.display = "fixed_hidden" === eI ? "none" : "block", EI(VI())
      }

      function YI() {
        var II;
        if (null !== (II = jI.current) && void 0 !== II && II.locked) {
          const II = GI.current;
          II.classList.remove("Resting", "Returning"), II.classList.add("AutorunHome"), II.style.display = "block", EI(VI())
        } else xI(!1)
      }
      const rI = (0, aI.useRef)({
        rehomeFixed: YI,
        release: tI
      });

      function RI() {
        UI ? xI("fixed_shown" === eI) : "floating" === eI && (GI.current.style.display = "none"), LI({
          x: 0,
          y: 0
        })
      }

      function qI() {
        cI.current = null, TI.current = null, GI.current.classList.remove("Held"), uI.current.style.transform = "translate(-50%, -50%)"
      }

      function tI(II) {
        qI();
        const eI = jI.current;
        II && null !== eI && void 0 !== eI && eI.lift() ? LI({
          x: 0,
          y: -eI.lockedSpeed
        }) : (null === eI || void 0 === eI || eI.cancel(), RI())
      }

      function gI(II) {
        var LI;
        if (null === (LI = jI.current) || void 0 === LI || LI.startTouch(), GI.current.classList.add("Held"), GI.current.classList.remove(Ve), "pinned" === eI) {
          const II = GI.current.getBoundingClientRect();
          TI.current = {
            x: II.left + II.width / 2,
            y: II.top + II.height / 2
          }
        } else {
          TI.current = {
            x: II.clientX,
            y: II.clientY
          }, GI.current.classList.remove("Resting", "Returning", "AutorunHome"), GI.current.style.display = "block";
          const LI = SI.current.getBoundingClientRect();
          EI({
            x: II.clientX - LI.left,
            y: II.clientY - LI.top
          }), XI && (wI.current = {
            clientX: II.clientX,
            clientY: II.clientY
          }, QI())
        }
      }

      function PI(II) {
        const eI = JI.slidFrom(Array.from(II.touches));
        eI && null === cI.current && (cI.current = eI.identifier, gI(eI));
        const XI = Array.from(II.touches).find((II => II.identifier === cI.current));
        if (null === TI.current || null === cI.current || (0, yL.G)(XI)) return;
        const aI = jI.current,
          KI = XI.clientX - TI.current.x,
          SI = XI.clientY - TI.current.y,
          fI = Math.hypot(KI, SI),
          GI = fI > 0 ? Math.min(1, ZI / fI) : 0,
          yI = KI * GI,
          HI = SI * GI,
          vI = Math.hypot(yI, HI) / ZI,
          BI = AI && vI > 0 ? AI(vI) / vI : 1;
        uI.current.style.transform = `translate(calc(-50% + ${yI}px), calc(-50% + ${HI}px))`;
        const hI = yI / ZI,
          pI = HI / ZI;
        if (LI({
            x: hI * BI,
            y: pI * BI
          }), null !== aI && null !== zI.current) {
          aI.move(hI, pI, vI * BI), wI.current = {
            clientX: XI.clientX,
            clientY: XI.clientY
          };
          const II = dI.current;
          dI.current = re(XI, zI.current), dI.current !== II && aI.target(dI.current)
        }
      }
      return rI.current = {
          rehomeFixed: YI,
          release: tI
        }, (0, aI.useLayoutEffect)((() => {
          if (!UI) return;
          const II = () => {
            FI.current = (0, cL.Z)(document)
          };
          II(), null === cI.current && rI.current.rehomeFixed();
          const LI = () => {
              II(), null === cI.current && rI.current.rehomeFixed()
            },
            eI = new ResizeObserver(LI);
          eI.observe(SI.current);
          const AI = (0, HI.j)(cL.i, LI),
            XI = GI.current;
          return () => {
            eI.disconnect(), AI(), XI.classList.remove("Resting", "Returning", "AutorunHome"), null === cI.current && (XI.style.display = "", XI.style.transform = "")
          }
        }), [UI, eI, sI, nI, DI, ZI, MI]),
        function(II, LI, eI) {
          (0, aI.useLayoutEffect)((() => {
            const AI = II.current;
            if (AI.classList.toggle(Ve, "floating" === LI && "" === AI.style.display), "floating" !== LI) return;
            const XI = document.documentElement.style;
            return XI.setProperty(Ee, 2 * eI + "px"), () => {
              XI.removeProperty(Ee)
            }
          }), [II, LI, eI])
        }(GI, eI, ZI), (0, aI.useEffect)((() => {
          const II = (II, LI) => void 0 === LI || null === LI || Array.from(II.touches).some((II => II.identifier === LI)) ? null : {
              lifted: "touchend" === II.type && Array.from(II.changedTouches).some((II => II.identifier === LI))
            },
            LI = LI => {
              const eI = II(LI, cI.current);
              eI && rI.current.release(eI.lifted);
              const AI = II(LI, JI.touchId);
              AI && JI.end(AI.lifted)
            },
            eI = () => {
              null !== cI.current && rI.current.release(!1), JI.end(!1)
            },
            AI = () => {
              "hidden" === document.visibilityState && eI()
            };
          document.addEventListener("touchstart", LI, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", LI, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", LI, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", LI, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", eI), document.addEventListener("visibilitychange", AI);
          const XI = (0, LA.o)((II => {
            let {
              keepsMovement: LI
            } = II;
            LI || eI()
          }));
          return () => {
            XI(), document.removeEventListener("touchstart", LI, {
              capture: !0
            }), document.removeEventListener("touchmove", LI, {
              capture: !0
            }), document.removeEventListener("touchend", LI, {
              capture: !0
            }), document.removeEventListener("touchcancel", LI, {
              capture: !0
            }), window.removeEventListener("blur", eI), document.removeEventListener("visibilitychange", AI)
          }
        }), []), (0, aI.useEffect)((() => {
          const II = SI.current,
            LI = II => {
              II.preventDefault()
            };
          return II.addEventListener("touchstart", LI, {
            passive: !1
          }), () => {
            II.removeEventListener("touchstart", LI)
          }
        }), []), (0, yI.jsxs)("div", {
          ref: SI,
          className: "JoystickZone",
          style: UI && (nI > 0 || OI > 1 || iI().left > 0) ? {
            width: `max(35vw, calc(${WI+100*nI}vw + ${iI().left+vA.m+ZI+24}px))`
          } : void 0,
          onTouchStart: function(II) {
            const LI = Array.from(II.changedTouches).filter((II => {
              var LI;
              return null === (LI = SI.current) || void 0 === LI ? void 0 : LI.contains(II.target)
            }));
            for (const AI of LI) {
              const II = aA(AI.target);
              II && JI.land(II, AI)
            }
            const eI = LI.find((II => null === aA(II.target)));
            eI && null === cI.current && (cI.current = eI.identifier, gI(eI), PI(II))
          },
          onTouchMove: PI,
          children: [(0, yI.jsx)("div", {
            ref: fI,
            className: "JoystickTouchLayer"
          }), (0, yI.jsxs)("div", {
            ref: GI,
            className: "Joystick",
            style: {
              width: 2 * ZI + "px",
              height: 2 * ZI + "px",
              transform: "pinned" === eI ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, yI.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * ZI + "px",
                height: 2 * ZI + "px"
              }
            }), XI && (0, yI.jsxs)(yI.Fragment, {
              children: [(0, yI.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, yI.jsx)("circle", {
                  ref: BI,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, yI.jsxs)("div", {
                ref: hI,
                className: "AutorunTarget",
                children: [(0, yI.jsx)(NI.d, {
                  name: "lock"
                }), mI("settingsMenu:autoRun")]
              })]
            }), (0, yI.jsx)("div", {
              ref: uI,
              className: "JoystickKnob",
              style: {
                width: `${ZI}px`,
                height: `${ZI}px`
              }
            })]
          }), KI]
        })
    }
    const JA = .35,
      BA = .22;

    function hA(II) {
      if (II < .1) return 0;
      if (II < JA) {
        const LI = (II - .1) / (JA - .1);
        return .06 + .16 * LI * LI
      }
      return II < .85 ? BA + .78 * (II - JA) / .5 : 1
    }
    var pA = eI(42367);
    class zA extends te {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(II, LI) {
        this.start = {
          x: II,
          y: LI
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(II, LI, eI) {
        const AI = Math.hypot(II - this.start.x, LI - this.start.y) <= 12;
        this.moved ||= !AI;
        const XI = null !== eI && LI < this.start.y - 12 && re({
          clientX: II,
          clientY: LI
        }, eI);
        this.hold(!this.moved, AI || XI)
      }
    }
    var dA = eI(42371);

    function CA(II, LI) {
      return null === LI ? null : He(II.nativeEvent.changedTouches, LI.id)
    }

    function wA(II) {
      let {
        lockable: LI
      } = II;
      const {
        t: eI
      } = (0, CI.C)(), AI = (0, aI.useRef)(!1);
      (0, pA.l)(Ze.u.Jump, AI);
      const XI = (0, aI.useRef)(null),
        KI = (0, aI.useRef)(null),
        SI = (0, aI.useRef)(null),
        fI = (0, aI.useRef)(null),
        GI = (0, aI.useRef)(null),
        uI = (0, aI.useRef)(null),
        TI = (0, aI.useRef)(!1),
        HI = (II, LI) => {
          AI.current = II, (0, je.k)(Ze.u.Jump, II, LI)
        },
        vI = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          AI.current && (XI.current && (0, wL.j)(XI.current, !1), HI(!1, II))
        },
        cI = AA(LI, {
          create: II => new zA(II),
          elementRef: XI,
          ringRef: KI,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const II = XI.current.getBoundingClientRect(),
              LI = SI.current.parentElement,
              eI = LI.getBoundingClientRect(),
              AI = {
                left: eI.left + LI.clientLeft,
                top: eI.top + LI.clientTop,
                right: eI.right - LI.clientLeft,
                bottom: eI.bottom - LI.clientTop
              };
            if (GI.current = xe(SI.current, AI, 16, Ye(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${cL.e}`)), null === GI.current) return void cI.current.suspend();
            const aI = GI.current;
            uI.current = {
              left: Math.min(II.left, aI.left),
              top: aI.top,
              right: Math.max(II.right, aI.right),
              bottom: II.bottom
            }, TI.current = null !== fI.current && re({
              clientX: fI.current.x,
              clientY: fI.current.y
            }, aI)
          },
          onUnlocked: () => {
            null === fI.current && vI()
          }
        }),
        JI = II => {
          var LI;
          fI.current = null, null === (LI = cI.current) || void 0 === LI || LI.cancel(), vI(II)
        },
        BI = (0, dA.e)((() => {
          JI()
        })),
        hI = II => {
          const LI = fI.current;
          var eI;
          return null === LI ? null !== (eI = cI.current) && void 0 !== eI && eI.locked ? null : "lifted" : CA(II, LI) ? "lifted" : ve(II.nativeEvent.touches, LI.id) ? null : "dropped"
        };
      return (0, yI.jsxs)(pA.b, {
        ref: XI,
        slot: pA.f.Jump,
        className: "JumpKey",
        onTouchStart: II => {
          BI.onTouchStart(II), (0, wL.j)(II.currentTarget, !0), null === fI.current || ve(II.nativeEvent.touches, fI.current.id) || JI();
          const LI = II.changedTouches[0];
          var eI;
          null === fI.current && LI && (fI.current = {
            id: LI.identifier,
            x: LI.clientX,
            y: LI.clientY
          }, null === (eI = cI.current) || void 0 === eI || eI.press(LI.clientX, LI.clientY));
          AI.current || HI(!0, II.nativeEvent)
        },
        onTouchMove: II => {
          const LI = fI.current,
            eI = CA(II, LI);
          if (!eI) return;
          const AI = cI.current;
          if (null === AI || void 0 === AI || AI.move(eI.clientX, eI.clientY, uI.current), null !== AI && void 0 !== AI && AI.offered) {
            const II = re(eI, GI.current);
            II !== TI.current && (TI.current = II, AI.target(II))
          }
          LI.x = eI.clientX, LI.y = eI.clientY
        },
        onTouchEnd: II => {
          var LI;
          BI.onTouchEnd(II);
          const eI = hI(II);
          null !== eI && ("dropped" !== eI ? (fI.current = null, null !== (LI = cI.current) && void 0 !== LI && LI.lift() ? (0, wL.j)(II.currentTarget, !1) : vI(II.nativeEvent)) : JI(II.nativeEvent))
        },
        onTouchCancel: II => {
          BI.onTouchCancel(II), null !== hI(II) && JI(II.nativeEvent)
        },
        children: [(0, yI.jsx)(NI.d, {
          name: "arrow-up-from-line"
        }), LI && (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, yI.jsx)(NI.d, {
              name: "lock"
            })
          }), (0, yI.jsx)(IA, {
            ref: KI,
            className: "JumpLockRing"
          }), (0, yI.jsxs)("div", {
            ref: SI,
            className: "JumpLockTarget",
            children: [(0, yI.jsx)(NI.d, {
              name: "lock"
            }), eI("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var mA = eI(2197);

    function UA(II) {
      let {
        hidden: LI
      } = II;
      const {
        t: eI
      } = (0, CI.C)(), AI = (0, zI.j)("useInventory"), XI = (0, aI.useRef)(null), KI = (0, aI.useRef)(null), SI = (0, aI.useRef)(null), fI = () => {
        var II;
        const LI = SI.current;
        null !== LI && (SI.current = null, clearTimeout(LI.timer), LI.ring.cancel(), LI.stopWatching(), null === (II = XI.current) || void 0 === II || II.classList.remove("DropKeyCharging"))
      }, GI = () => {
        fI(), XI.current && (0, wL.j)(XI.current, !1)
      }, uI = II => {
        null !== SI.current && SI.current.pointerId !== II.pointerId || GI()
      };
      (0, qI.c)("hotbarSlotRequested", fI), (0, qI.c)("hotbarScrolled", fI);
      const TI = !1 !== AI;
      eA(TI, GI), (0, aI.useEffect)((() => {
        !LI && TI || GI()
      }), [LI, TI]), (0, aI.useEffect)((() => fI), []);
      const HI = (0, dA.e)(GI, {
        pressesOnPointerDown: !0
      });
      return TI ? (0, yI.jsxs)(pA.b, {
        ref: XI,
        slot: pA.f.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": eI("touchKeys:drop"),
        ...HI,
        onPointerDown: II => {
          (0, wL.j)(II.currentTarget, !0), "touch" !== II.pointerType && (0, mA.d)(II.currentTarget, II.pointerId), fI();
          const LI = II.nativeEvent;
          if (!(0, je.c)(Ze.u.Drop, LI)) return;
          II.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: eI
          } = LI, AI = II => {
            II.pointerId !== eI && GI()
          };
          window.addEventListener("pointerdown", AI, {
            capture: !0
          });
          let XI = () => {};
          if (null === vI.gameBridge.untilState("hotbar")) {
            const II = vI.gameBridge.latest("hotbar").selectedSlot;
            XI = vI.gameBridge.subscribe("hotbar", (LI => {
              LI.selectedSlot !== II && GI()
            }))
          }
          const {
            isTrusted: aI
          } = LI;
          SI.current = {
            pointerId: eI,
            ring: oe(KI.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", AI, {
                capture: !0
              }), XI()
            },
            timer: setTimeout((() => {
              fI(), (0, je.c)(Ze.u.DropStack, {
                isTrusted: aI,
                timeStamp: performance.now()
              }) && Re.h.play("lockLocked")
            }), qe)
          }
        },
        onPointerUp: uI,
        onPointerCancel: uI,
        onPointerMove: II => {
          null !== SI.current && (SI.current.pointerId !== II.pointerId || re(II, II.currentTarget.getBoundingClientRect()) || GI())
        },
        children: [(0, yI.jsx)(NI.d, {
          name: "hand-holding-box"
        }), (0, yI.jsx)(IA, {
          ref: KI,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var sA = eI(12825);

    function WA(II) {
      let {
        atHome: LI
      } = II;
      const {
        t: eI
      } = (0, CI.C)(), AI = (0, sA.i)((0, zI.j)("runningSpeed"), (0, zI.j)("walkingSpeed")), XI = (0, ke.w)((0, SA.f)().hudElements, "sprint"), KI = (0, GI.m)(sA.c, (0, sA.d)()), fI = (0, lL.b)();
      return (0, aI.useEffect)((() => {
        AI && !XI || (0, sA.h)(!0)
      }), [AI, XI]), (0, aI.useEffect)((() => () => {
        (0, sA.h)(!0)
      }), []), !AI || fI ? null : (0, yI.jsx)("div", {
        className: SI()("TouchSprintHit", {
          AtHome: LI
        }),
        role: "switch",
        "aria-checked": KI,
        "aria-label": eI("touchKeys:sprint"),
        [XA]: "",
        onClick: () => {
          (0, sA.h)(!(0, sA.d)())
        },
        children: (0, yI.jsx)("div", {
          className: SI()("TouchKey TouchSprintKey", {
            Lit: KI
          }),
          children: (0, yI.jsx)(NI.d, {
            name: KI ? "person-running" : "person-walking"
          })
        })
      })
    }
    const FA = new WeakMap;
    class lA {
      constructor(II) {
        this.zones = II, this.followed = new Map, this.onStart = II => {
          if (this.releaseMissing(II.touches), II.target instanceof HTMLCanvasElement)
            for (let eI = 0; eI < II.changedTouches.length; eI++) {
              var LI;
              const {
                identifier: AI,
                clientX: XI,
                clientY: aI
              } = II.changedTouches[eI];
              this.release(AI);
              const KI = this.zones.hitZone(XI, aI);
              if (!KI) continue;
              const {
                key: SI
              } = KI;
              null === (LI = FA.get(SI)) || void 0 === LI || LI.cancel();
              const fI = {
                hit: KI.element,
                key: SI,
                x: KI.x,
                y: KI.y,
                reach: .6 * KI.radius
              };
              this.followed.set(AI, fI), (0, wL.j)(KI.element, !0), nA(fI, XI, aI)
            }
        }, this.onMove = II => {
          this.releaseMissing(II.touches);
          for (let LI = 0; LI < II.changedTouches.length; LI++) {
            const {
              identifier: eI,
              clientX: AI,
              clientY: XI
            } = II.changedTouches[LI], aI = this.followed.get(eI);
            aI && nA(aI, AI, XI)
          }
        }, this.onEnd = II => {
          for (let LI = 0; LI < II.changedTouches.length; LI++) this.release(II.changedTouches[LI].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const II = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, II), document.addEventListener("touchmove", this.onMove, II), document.addEventListener("touchend", this.onEnd, II), document.addEventListener("touchcancel", this.onEnd, II), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(II) {
        for (const LI of [...this.followed.keys()]) ve(II, LI) || this.release(LI)
      }
      releaseAll() {
        for (const II of [...this.followed.keys()]) this.release(II)
      }
      release(II) {
        const LI = this.followed.get(II);
        if (!LI) return;
        this.followed.delete(II);
        for (const XI of this.followed.values())
          if (XI.key === LI.key) return;
        (0, wL.j)(LI.hit, !1);
        const {
          key: eI
        } = LI, AI = eI.style.translate;
        eI.style.translate = "", AI && FA.set(eI, eI.animate({
          translate: [AI, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function nA(II, LI, eI) {
      let {
        key: AI,
        x: XI,
        y: aI,
        reach: KI
      } = II;
      const SI = LI - XI,
        fI = eI - aI,
        GI = Math.min(1, KI / (Math.hypot(SI, fI) || 1));
      AI.style.translate = `${SI*GI}px ${fI*GI}px`
    }
    var DA = eI(1736);
    const OA = "threeFingerHintShown",
      MA = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let NA = 0,
      ZA = !1;

    function jA() {
      const II = new Set;
      let LI = -1 / 0,
        eI = -1 / 0,
        AI = null,
        aI = 0;
      const KI = () => {
          II.clear()
        },
        SI = KI => {
          if (KI.touches.length > 0) return;
          for (let LI = 0; LI < KI.changedTouches.length; LI++) II.add(KI.changedTouches[LI].identifier);
          const SI = II.size;
          if (SI < 3 || !(0, LA.A)()) return;
          if (aI = SI, null !== AI) return;
          const fI = performance.now(),
            GI = LI >= fI - 200;
          AI = setTimeout((() => {
            if (AI = null, !(0, LA.A)()) return;
            const II = eI >= fI - 200 || document.hidden;
            ! function(II, LI) {
              var eI;
              const AI = (0, Ae.getOperatingSystem)();
              NA < 5 && (NA++, (0, XI.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === LI ? `${AI}:${II}` : `${AI}:${II}:${LI}`
              })), null === LI && (ZA || !0 === dI.g.getItem(OA) || (ZA = !0, dI.g.setItem(OA, !0), DA.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (eI = MA[AI]) && void 0 !== eI ? eI : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(aI, II ? "hide" : GI ? "blur" : null)
          }), 500)
        },
        fI = () => {
          eI = performance.now()
        },
        GI = () => {
          LI = performance.now()
        },
        uI = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", KI, uI), document.addEventListener("touchcancel", SI, uI), document.addEventListener("visibilitychange", fI), window.addEventListener("blur", GI), window.addEventListener("resize", fI), window.addEventListener("orientationchange", fI), () => {
        document.removeEventListener("touchstart", KI, uI), document.removeEventListener("touchcancel", SI, uI), document.removeEventListener("visibilitychange", fI), window.removeEventListener("blur", GI), window.removeEventListener("resize", fI), window.removeEventListener("orientationchange", fI), null !== AI && clearTimeout(AI)
      }
    }
    var QA = eI(42374);
    const iA = () => {
      const II = (0, FL.j)(),
        LI = (0, PI.x)(),
        eI = (0, xI.e)();
      return II || LI || eI
    };

    function VA(II) {
      (0, Qe.g)(II.x, II.y), 0 === II.x && 0 === II.y || HI.i.zy("stickMoved")
    }
    const EA = (0, aI.memo)((function() {
        const II = iA(),
          LI = (0, lL.b)(),
          {
            joystickMode: eI,
            touchSpeedCurve: AI,
            autorun: XI
          } = (0, pI.n)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, aI.useEffect)((() => ((0, ie.j)(Ze.x.TouchControls, Ze.x.TouchControls), () => {
          (0, ie.j)(Ze.x.TouchControls, 0), (0, Qe.g)(0, 0)
        })), []), (0, aI.useEffect)(jA, []), (0, yI.jsx)("div", {
          className: SI()("TouchMovementWrapper", {
            Hidden: II,
            UnderInventory: LI
          }),
          "data-camera-keeper": "",
          children: (0, yI.jsx)(cA, {
            onMove: VA,
            mode: eI,
            speedCurve: AI ? hA : void 0,
            autorun: XI,
            keys: (0, yI.jsx)(WA, {
              atHome: !(0, vA.u)(eI)
            })
          })
        })
      })),
      xA = (0, aI.memo)((function() {
        const II = iA(),
          LI = (0, lL.b)(),
          eI = II || LI,
          {
            clientEscMenuOptions: AI
          } = (0, pI.n)(["clientEscMenuOptions"]),
          XI = AI.touchActionButtons;
        (0, aI.useEffect)((() => new lA(Qe.e).start()), []), (0, aI.useEffect)((() => {
          HI.i.zy(HL.b)
        }), [eI]);
        const KI = (0, aI.useRef)(null),
          fI = (0, pL.g)(XI, KI);
        return (0, yI.jsxs)("div", {
          ref: KI,
          className: SI()("TouchComponentsButtons", {
            Hidden: eI
          }),
          "data-camera-keeper": "",
          children: [(0, yI.jsx)(wA, {
            lockable: AI.jumpLock && !eI
          }), (0, yI.jsx)(LX, {
            hidden: eI,
            actionButtons: XI,
            contextSlots: fI
          }), (0, yI.jsx)(YA, {}), (0, yI.jsx)(rA, {}), (0, yI.jsx)(UA, {
            hidden: eI
          })]
        })
      }));

    function YA() {
      const II = (0, zI.j)("canCrouch"),
        LI = (0, qI.m)("crouching"),
        {
          keyRef: eI,
          handlers: AI
        } = (0, pA.k)(Ze.u.Crouch, !1 !== II),
        XI = (0, QA.i)();
      return !1 === II ? null : (0, yI.jsx)(pA.b, {
        ref: eI,
        slot: pA.f.Crouch,
        className: SI()("CrouchKey", {
          CrouchKeyHinted: XI
        }),
        lit: LI,
        ...AI,
        children: (0, yI.jsx)(NI.d, {
          name: "arrow-down-to-line"
        })
      })
    }

    function rA() {
      const {
        t: II
      } = (0, CI.C)(), LI = (0, zI.j)("canUseZoomKey"), {
        keyRef: eI,
        handlers: AI
      } = (0, pA.k)(Ze.u.Zoom, !1 !== LI);
      return !1 === LI ? null : (0, yI.jsx)(pA.b, {
        ref: eI,
        slot: pA.f.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": II("touchKeys:zoom"),
        ...AI,
        children: (0, yI.jsx)(NI.d, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const RA = [{
        icon: "arrows-rotate"
      }],
      qA = [{
        icon: "Arrow"
      }],
      tA = [{
        icon: "crosshairs"
      }],
      gA = [{
        icon: "swords"
      }],
      PA = [{
        icon: "hand-back-point-up"
      }],
      bA = [{
        icon: "Firecracker"
      }];

    function kA(II, LI, eI, AI) {
      return {
        id: JSON.stringify(LI),
        render: XI => (0, yI.jsx)(eX, {
          code: II,
          slot: XI,
          icon: LI,
          label: AI,
          hidden: eI
        })
      }
    }

    function oA(II, LI) {
      return {
        id: "fly",
        render: eI => (0, yI.jsx)(IX, {
          slot: eI,
          flying: II,
          label: LI
        })
      }
    }

    function IX(II) {
      let {
        slot: LI,
        flying: eI,
        label: AI
      } = II;
      return (0, yI.jsx)(pA.b, {
        slot: LI,
        className: "FlyKey",
        lit: eI,
        label: AI,
        ...(0, pA.i)(((II, LI) => {
          (0, je.k)(Ze.u.Fly, II, LI)
        })),
        children: (0, yI.jsx)(NI.d, {
          name: "feather-pointed"
        })
      })
    }

    function LX(II) {
      var LI, eI, AI, XI, aI, KI;
      let {
        hidden: SI,
        actionButtons: fI,
        contextSlots: GI
      } = II;
      const {
        t: uI
      } = (0, CI.C)(), {
        gun: TI,
        aimable: HI,
        chargeName: vI,
        dashName: cI
      } = (0, qI.m)("heldItemAim"), JI = (0, qI.m)("gliderBoostFuel"), {
        canFly: BI,
        flying: hI
      } = (0, qI.m)("flight"), pI = (0, zI.j)("touchscreenActionButton"), dI = (0, ke.w)((0, SA.f)().hudElements, "extra"), wI = TI ? RA : pI, mI = HI ? {
        icon: qA,
        label: uI("touchKeys:aim")
      } : null, UI = null !== vI ? {
        icon: [{
          icon: vI
        }]
      } : null, sI = null !== cI ? {
        icon: [{
          icon: cI
        }],
        label: uI("touchKeys:dash"),
        zone: Qe.b.Use
      } : null, WI = TI && mI ? {
        icon: gA,
        label: uI("touchKeys:fire")
      } : null, FI = null !== (LI = null !== (eI = null !== WI && void 0 !== WI ? WI : mI) && void 0 !== eI ? eI : UI) && void 0 !== LI ? LI : sI, lI = null !== (AI = null === (XI = null !== (aI = null !== UI && void 0 !== UI ? UI : mI) && void 0 !== aI ? aI : sI) || void 0 === XI ? void 0 : XI.icon) && void 0 !== AI ? AI : PA, nI = [!fI && FI ? kA(null !== (KI = FI.zone) && void 0 !== KI ? KI : Qe.b.Action2, FI.icon, SI, FI.label) : null, TI ? kA(Qe.b.Action3, tA, SI, uI("touchKeys:scope")) : null, BI ? oA(hI, uI("touchKeys:fly")) : null];
      return (0, yI.jsxs)(yI.Fragment, {
        children: [wI && (0, yI.jsx)(eX, {
          code: Qe.b.Action1,
          slot: pA.f.Game,
          icon: wI,
          label: TI ? uI("touchKeys:reload") : void 0,
          hidden: SI
        }, JSON.stringify(wI)), fI && (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)(eX, {
            code: Qe.b.Attack,
            slot: pA.f.Attack,
            icon: gA,
            name: uI("touchKeys:attack"),
            hidden: SI
          }), (!TI || dI) && (0, yI.jsx)(eX, {
            code: Qe.b.Use,
            slot: pA.f.Use,
            icon: lI,
            name: uI("touchKeys:use"),
            hidden: SI
          })]
        }), (0, pA.g)(nI, GI), JI > 0 && (0, yI.jsx)(eX, {
          code: Qe.b.Boost,
          slot: pA.f.Context,
          className: "BoostKey",
          icon: bA,
          label: uI("touchKeys:boost", {
            fuel: JI > 99 ? "99+" : JI
          }),
          hidden: SI
        })]
      })
    }

    function eX(II) {
      let {
        code: LI,
        slot: eI,
        icon: AI,
        label: XI,
        name: aI,
        hidden: KI,
        className: fI
      } = II;
      const GI = (0, pA.n)(LI, KI);
      return (0, yI.jsx)(pA.b, {
        ref: GI,
        slot: eI,
        className: SI()("TouchActionKey", fI),
        canvasZone: !0,
        label: XI,
        role: void 0 !== aI ? "img" : void 0,
        "aria-label": aI,
        children: (0, yI.jsx)(uI.b, {
          text: AI
        })
      })
    }
    var AX = eI(3867),
      XX = eI(1091),
      aX = eI(42148),
      KX = eI(1380),
      SX = eI.n(KX);

    function fX(II) {
      return "string" === typeof II ? II : "str" in II && "string" === typeof II.str ? II.str : null
    }

    function GX(II) {
      let LI = null,
        eI = !1;
      for (let aI = 0; aI < II.length; aI++) {
        const KI = fX(II[aI]);
        if (null === KI) continue;
        const SI = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(KI);
        if (null !== LI || null === SI && /\d/.test(KI)) return null;
        if (null !== SI && (eI || SI[1].includes("+"))) {
          var AI, XI;
          const II = null !== (AI = null === (XI = SI[3]) || void 0 === XI ? void 0 : XI.length) && void 0 !== AI ? AI : 0;
          LI = {
            part: aI,
            before: SI[1],
            amount: Number(0 === II ? SI[2] : `${SI[2]}.${SI[3]}`),
            decimals: II
          }
        }
        eI ||= KI.includes("+")
      }
      return LI
    }

    function uX(II) {
      return "string" === typeof II ? "" : {
        ...II,
        str: ""
      }
    }

    function yX(II, LI) {
      const eI = GX(II),
        AI = GX(LI);
      if (null === eI || null === AI || II.length !== LI.length || eI.part !== AI.part || eI.before !== AI.before) return null;
      if (!II.every(((II, AI) => AI === eI.part ? SX()(uX(II), uX(LI[AI])) : SX()(II, LI[AI])))) return null;
      const XI = Math.max(eI.decimals, AI.decimals);
      if (XI > 20) return null;
      const aI = (eI.amount + AI.amount).toFixed(XI);
      if (Number(aI) > Number.MAX_SAFE_INTEGER) return null;
      const KI = `${eI.before}${0===XI?aI:aI.replace(/\.?0+$/,"")} XP`;
      return II.map(((II, LI) => LI !== eI.part ? II : "string" === typeof II ? KI : {
        ...II,
        str: KI
      }))
    }

    function TX(II) {
      return null !== GX(II)
    }
    const HX = (0, aI.memo)((function() {
      (0, sI.e)();
      const II = (0, aI.useRef)([]),
        LI = (0, QI.b)(),
        eI = (0, aI.useRef)(0),
        AI = (0, aI.useRef)(0),
        XI = (0, aI.useRef)([]),
        KI = (0, aI.useRef)(null);

      function SI(LI) {
        II.current = II.current.filter((II => II.id !== LI))
      }

      function fI(eI, AI, XI, aI, KI) {
        if (KI && TX(eI)) {
          const LI = II.current.filter((II => II.isMessage && TX(II.content)));
          LI.length >= 6 && (clearTimeout(LI[0].removeTimeout), SI(LI[0].id))
        }
        const fI = (0, XX.e)(),
          GI = setTimeout((() => {
            SI(fI), LI()
          }), aI);
        vI.gameBridge.send("recordFlyingMiddleText", {
          content: eI,
          Ha: AI,
          angle: XI,
          va: aI
        }), II.current.push({
          id: fI,
          content: eI,
          Ha: AI,
          va: aI,
          removeTimeout: GI,
          angle: XI,
          isMessage: KI
        }), LI()
      }
      return (0, qI.c)("shotDamageToShow", (II => {
        let {
          damage: LI,
          wasCrit: eI,
          distance: AI
        } = II;
        const XI = -Math.PI / 4 + Math.random() * Math.PI / 2;
        fI(eI ? [{
          str: LI.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [LI.toString()], AI, XI, 1e3, !1)
      })), (0, GI.i)("flyingMiddleMessage", (II => {
        let {
          content: LI,
          Ha: aI,
          va: SI
        } = II, GI = !1;
        for (let eI = XI.current.length - 1; eI >= 0 && !GI; eI--) {
          const II = XI.current[eI],
            AI = II.Ha === aI && II.va === SI ? yX(II.content, LI) : null;
          null !== AI && (II.content = AI, GI = !0)
        }
        GI || XI.current.push({
          content: LI,
          Ha: aI,
          va: SI
        });
        const uI = () => {
          const {
            content: II,
            Ha: LI,
            va: aI
          } = XI.current.shift(), KI = function(II) {
            const LI = -Math.PI / 4,
              eI = Math.PI / 4,
              AI = eI - LI,
              XI = (1 + Math.sqrt(5)) / 2,
              aI = 2 * Math.PI / (XI * XI);
            let KI = II + aI;
            for (; KI > eI;) KI -= AI;
            for (; KI < LI;) KI += AI;
            const SI = Math.PI / 6;
            if (Math.abs(KI - II) < SI) {
              KI = II + (Math.sign(KI - II) || 1) * SI, KI > eI && (KI = II - SI), KI < LI && (KI = II + SI)
            }
            return KI
          }(AI.current);
          AI.current = KI, eI.current = Date.now(), fI(II, LI, KI, aI, !0)
        };
        if (!KI.current) {
          const II = () => {
            XI.current.length > 0 && uI(), 0 === XI.current.length && (clearInterval(KI.current), KI.current = null)
          };
          KI.current = setInterval(II, 200), eI.current + 200 < Date.now() && II()
        }
        for (; XI.current.length > 4;) uI()
      })), (0, GI.i)("forceFlyingMiddleMessage", (II => {
        let {
          content: LI,
          Ha: eI,
          angle: AI,
          va: XI
        } = II;
        fI(LI, eI, AI, XI, !0)
      })), (0, aI.useEffect)((() => () => {
        clearInterval(KI.current), KI.current = null;
        for (const LI of II.current) clearTimeout(LI.removeTimeout)
      }), []), (0, aX.e)(II.current.some((II => II.isMessage))), (0, yI.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: II.current.map((II => {
          const {
            id: LI,
            content: eI,
            Ha: AI,
            va: XI,
            angle: aI
          } = II;
          return II.pos || (II.pos = function(II, LI) {
            const eI = 50 / (II ** .7 * .35);
            return {
              x: eI * Math.sin(LI),
              y: -eI * Math.cos(LI)
            }
          }(AI, aI)), (0, yI.jsx)(vX, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: XI,
            enterActiveStyle: {
              transform: `translate(${II.pos.x}vw, ${II.pos.y}vh)`,
              transition: `transform ${XI}ms ease-out`
            },
            children: (0, yI.jsx)("div", {
              children: (0, yI.jsx)(uI.b, {
                text: eI
              })
            })
          }, LI)
        }))
      })
    }));

    function vX(II) {
      let {
        children: LI,
        className: eI,
        classNames: AI,
        timeout: XI,
        enterActiveStyle: KI
      } = II;
      const [SI, fI] = (0, aI.useState)(!1), [GI, uI] = (0, aI.useState)(!1), TI = (0, aI.useRef)(null);
      return (0, aI.useEffect)((() => {
        fI(!0)
      }), []), (0, yI.jsx)(AX.e, {
        className: eI,
        classNames: AI || eI,
        in: SI,
        timeout: XI,
        nodeRef: TI,
        onEntering: () => {
          uI(!0)
        },
        children: (0, aI.cloneElement)(LI, {
          ref: TI,
          style: GI && KI || void 0
        })
      })
    }
    var cX = eI(42380);

    function JX() {
      var II, LI;
      const eI = (0, qI.m)("health"),
        AI = null !== (II = null === (LI = (0, zI.j)("_spectatorHud")) || void 0 === LI ? void 0 : LI.watchingId) && void 0 !== II ? II : null;
      return (0, yI.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, yI.jsx)(cX.d, {
          placement: "statBars"
        }), (0, yI.jsx)(BX, {
          actualValue: eI.shield,
          maxValue: eI.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, yI.jsx)(BX, {
          actualValue: eI.health,
          maxValue: eI.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (XI = eI.health, aI = eI.maxHealth, null !== XI && null !== aI && aI > 0 && XI > 0 && Math.ceil(XI) < .2 * aI && (0, yI.jsx)(hX, {
            health: eI.health
          }, null !== AI && void 0 !== AI ? AI : ""))
        })]
      });
      var XI, aI
    }

    function BX(II) {
      let {
        actualValue: LI,
        maxValue: eI,
        hideAtValue: AI,
        icon: XI,
        className: aI,
        outline: KI
      } = II;
      return (0, sI.i)(), null === LI || null === eI || LI === AI || eI === AI ? null : (0, yI.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, yI.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, yI.jsx)("div", {
            className: `BottomScreenStatBar ${aI}`,
            style: {
              transform: `scaleX(${Math.max(LI/eI,0)})`,
              transformOrigin: "left center"
            }
          }), (0, yI.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, yI.jsx)(NI.d, {
              name: XI
            }), ` ${Math.ceil(LI)}/${eI}`]
          })]
        }), KI]
      })
    }

    function hX(II) {
      let {
        health: LI
      } = II;
      const [eI, AI] = (0, aI.useState)({
        health: LI,
        hits: 0
      });
      return LI !== eI.health && AI({
        health: LI,
        hits: LI < eI.health ? eI.hits + 1 : eI.hits
      }), (0, yI.jsx)("div", {
        className: "LowHealthOutline"
      }, eI.hits)
    }
    var pX = eI(39175),
      zX = eI(6828),
      dX = eI(139),
      CX = eI(1533),
      wX = eI(5590),
      mX = eI(1853),
      UX = eI(1702),
      sX = eI(6258),
      WX = eI(3310),
      FX = eI(2562),
      lX = eI(2951),
      nX = eI(146),
      DX = eI(6332),
      OX = eI(813);

    function MX(II, LI) {
      let {
        shownName: eI,
        lifeformType: AI
      } = II;
      return null !== eI ? eI : null !== AI ? LI(`lifeform:${(0,YI.sd)(AI)}`) : null
    }
    var NX = eI(5213),
      ZX = eI(5236),
      jX = eI(6429),
      QX = eI(5062),
      iX = eI(5076),
      VX = eI(39362),
      EX = eI(1367),
      xX = eI(5034);

    function YX(II) {
      let {
        config: LI,
        track: eI,
        xp: AI,
        tileState: XI
      } = II;
      const {
        t: aI
      } = (0, CI.C)(), KI = (0, EX.d)().userContext.getOwnedCosmeticPacks(), fI = (0, QX.h)(LI, AI), GI = (0, QX.i)(LI, AI), uI = fI < LI.tierCount ? fI + 1 : null, TI = Math.min(4, LI.tierCount), HI = Math.max(1, Math.min(fI - 1, LI.tierCount - TI + 1)), vI = null !== uI ? uI - HI : fI - HI, cI = null !== uI && uI > HI ? uI - HI : vI + 1, JI = GI.xpForNextTier - GI.xpIntoTier, BI = GI.xpForNextTier > 0 ? GI.xpIntoTier / GI.xpForNextTier : 1, hI = {
        "--road-cols": TI,
        "--road-fill": vI,
        "--road-chip": cI
      }, pI = [];
      for (let SI = 0; SI < TI; SI++) pI.push(HI + SI);
      return (0, yI.jsxs)("div", {
        className: "SeasonPassRoad",
        style: hI,
        children: [(0, yI.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, yI.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, yI.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), pI.map((II => (0, yI.jsxs)("div", {
            className: SI()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: II === uI,
              SeasonPassRoadColumnAhead: null !== uI && II > uI
            }),
            children: [(0, yI.jsx)(iX.e, {
              reward: (0, QX.d)(LI, {
                tier: II,
                track: eI
              }),
              tileState: XI(II),
              track: eI,
              size: "small",
              ownedSuperGems: (0, xX.f)(LI, {
                tier: II,
                track: eI
              }, KI)
            }), (0, yI.jsx)(VX.b, {
              tier: II,
              state: II === uI ? "earning" : II <= fI ? "reached" : "locked",
              progress: BI,
              size: "small"
            })]
          }, II))), null !== uI && (0, yI.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: aI("seasonPass:xpToGo", {
              xp: JI
            })
          })]
        }), HI + TI - 1 < LI.tierCount && (0, yI.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", LI.tierCount]
        })]
      })
    }
    var rX = eI(5054);
    const RX = (0, aI.memo)((function() {
      const {
        t: II
      } = (0, CI.C)(), LI = (0, jX.c)(), eI = (0, ZX.d)("listen");
      if (null === LI || LI.seasonPassRoomXp <= 0) return null;
      const AI = "loaded" === eI.status ? eI.view : null,
        XI = AI ? AI.config : (0, rX.b)(),
        aI = ZX.c.getProvisionalXp(LI),
        KI = LI.seasonPassLifeXp > 0 ? II("seasonPass:xpThisLife", {
          xp: LI.seasonPassLifeXp
        }) : II("seasonPass:xpSinceJoined", {
          xp: LI.seasonPassRoomXp
        }),
        SI = AI ? (0, NX.i)(AI) : null;
      return (0, yI.jsxs)(CX.b, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, yI.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [KI, SI && (0, yI.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, yI.jsx)(NI.d, {
              name: "angles-up"
            }), " ", II("seasonPass:xpBoostMultiplier", {
              multiplier: SI.multiplier
            })]
          })]
        }), XI && null !== aI && (0, yI.jsx)(qX, {
          config: XI,
          view: AI,
          xp: aI
        })]
      })
    }));

    function qX(II) {
      var LI;
      let {
        config: eI,
        view: AI,
        xp: XI
      } = II;
      const aI = null !== AI && void 0 !== AI && AI.state.hasHyperRank ? "hyper" : "free",
        KI = AI ? {
          ...AI.state,
          xp: Math.max(XI, AI.state.xp)
        } : null;
      return (0, yI.jsx)(YX, {
        config: eI,
        track: aI,
        xp: null !== (LI = null === KI || void 0 === KI ? void 0 : KI.xp) && void 0 !== LI ? LI : XI,
        tileState: II => KI ? (0, NX.k)(eI, KI, {
          tier: II,
          track: aI
        }) : "locked"
      })
    }
    var tX = eI(6271),
      gX = eI(6278),
      PX = eI(5794),
      bX = eI(6475);

    function kX() {
      const {
        isUiHiddenByPostMatch: II
      } = (0, pI.n)(["isUiHiddenByPostMatch"]), LI = !0 === (0, bX.i)();
      return II && LI && (0, PX.i)()
    }

    function oX() {
      const [II] = (0, sI.e)();
      return II > 925
    }
    const Ia = "postMatchPlayInLobby";

    function La() {
      HI.i.zy(Ia, null)
    }
    var ea = eI(42387);
    const Aa = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      Xa = (0, aI.memo)((function() {
        var II, LI;
        const eI = (0, sI.e)(),
          AI = (0, cI.useNavigatePreserveSearch)(),
          {
            t: XI
          } = (0, CI.C)(),
          {
            loadingOverlayVisible: KI
          } = (0, pI.n)(["loadingOverlayVisible"]),
          fI = (0, PI.w)(),
          [uI, TI] = (0, aI.useState)(!1),
          [HI, JI] = (0, aI.useState)(!0),
          [BI, hI] = (0, aI.useState)(null),
          dI = (0, QI.b)();
        (0, GI.i)(sL.c, dI);
        const wI = (0, sL.v)(),
          mI = (0, sL.s)(),
          UI = (0, ea.b)(),
          WI = (0, zI.j)("respawnButtonText"),
          FI = (0, zI.j)("usePlayAgainButton"),
          lI = (0, zI.j)("useRespawnButton"),
          {
            gameNameWithVariation: nI
          } = (0, qI.m)("connectedGame"),
          DI = (0, aI.useRef)(FX.c.get("secsToRespawn")),
          OI = (0, aI.useRef)(vI.gameBridge.latest("localPlayerAlive")),
          MI = (0, aI.useRef)(FX.c.get("secsToRespawn")),
          ZI = (0, aI.useRef)(FX.c.get("autoRespawn")),
          jI = (0, aI.useRef)(null);
        (0, aI.useEffect)((() => () => {
          clearInterval(jI.current)
        }), []);
        const iI = (0, aI.useRef)(0),
          VI = (0, aI.useRef)(0),
          [EI, xI] = (0, aI.useState)(!1),
          [YI, rI] = (0, aI.useState)(!1),
          RI = (0, aI.useRef)(!1),
          tI = (0, aI.useRef)(null),
          gI = II => {
            RI.current = II, rI(II), II || (clearTimeout(tI.current), tI.current = null)
          };
        (0, aI.useEffect)((() => () => {
          clearTimeout(tI.current)
        }), []);
        const bI = (0, aI.useRef)(null),
          kI = (0, aI.useRef)(null),
          oI = (0, aI.useRef)(null);
        (0, zI.g)("secsToRespawn", (II => {
          console.log("Received new secsToRespawn with", II, "and current canRespawn value of ", ZI.current), MI.current = II, AL()
        })), (0, zI.g)("autoRespawn", (II => {
          console.log("Received autorespawn", II, "current canRespawn value of ", DI.current), ZI.current = II, AL()
        }));
        const IL = II => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", II), II || iI.current++, OI.current = II, AL()
        };
        (0, qI.c)("localPlayerAliveSet", IL), (0, GI.i)(WX.y, (II => {
          "connected" === II && !OI.current && ZI.current && DI.current <= 0 && (VI.current = 0, aL())
        })), (0, GI.i)(Ia, (() => {
          OI.current || ZI.current || !FX.c.get("useRespawnButton") || (gI(!0), XL(1e3 * Math.max(DI.current, 0)), DI.current <= 0 && aL())
        })), (0, aI.useEffect)((() => {
          const II = vI.gameBridge.latest("localPlayerAlive");
          II === OI.current ? (console.log("Updating respawn component from initial mount"), AL()) : IL(II)
        }), []), (0, aI.useEffect)((() => {
          if (uI) return pI.e.set({
            deathScreenShown: !0
          }), () => {
            pI.e.set({
              deathScreenShown: !1
            })
          }
        }), [uI]), (0, aI.useEffect)((() => {
          if (uI) {
            xI(!1);
            const II = setTimeout((() => {
              xI(!0)
            }), 600);
            return () => {
              clearTimeout(II)
            }
          }
          return () => {}
        }), [uI]);
        (0, qI.c)("kill", (II => {
          let {
            killer: LI,
            victim: eI,
            withItem: AI
          } = II;
          if (!eI.local) return;
          const aI = ((II, LI) => {
            if (II.local) {
              const II = Aa[LI];
              return II ? XI(II) : null
            }
            const eI = MX(II, XI);
            return eI ? XI("respawnPage:killedBy", {
              name: eI
            }) : null
          })(LI, AI);
          aI && hI({
            text: aI,
            deathCount: OI.current ? iI.current + 1 : iI.current
          })
        }));
        const LL = () => {
            uI && ZI.current && OI.current && EI && TI(!1)
          },
          eL = uI && ZI.current && OI.current && EI && !KI;
        (0, GI.i)("usedKeyboard", (() => {
          LL()
        })), (0, gX.e)("respawn", eL, LL);
        const AL = () => {
            JI(MI.current >= 3 || !ZI.current), OI.current ? (clearInterval(jI.current), jI.current = null, RI.current && gI(!1), ZI.current && !(0, sL.i)() ? dI() : TI(!1)) : (TI(!0), DI.current = MI.current, dI(), console.log("Running respawn stats updated", ZI.current, DI.current), ZI.current && DI.current <= 0 && aL(), clearInterval(jI.current), DI.current > 0 && (jI.current = setInterval((() => {
              DI.current = Math.max(DI.current - 1, 0), dI(), DI.current <= 0 && (clearInterval(jI.current), jI.current = null, (FX.c.get("autoRespawn") || RI.current) && aL())
            }), 1e3)))
          },
          XL = function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            RI.current && (clearTimeout(tI.current), tI.current = setTimeout((() => {
              RI.current && !OI.current && gI(!1)
            }), 5e3 + II))
          },
          aL = () => {
            if (Date.now() - VI.current > 1e3) {
              const II = () => {
                vI.gameBridge.send("respawn", null), VI.current = Date.now(), XL()
              };
              FX.c.get("autoRespawn") ? II() : (clearTimeout(tI.current), tI.current = null, (0, UX.qb)((() => {
                II()
              }), "video_respawn"))
            } else XL()
          },
          KL = (0, aI.useMemo)((() => {
            var II;
            return null === (II = (0, nX.s)(nI)) || void 0 === II ? void 0 : II.otherGameLinksOnRespawnPage
          }), [nI]),
          SL = 0 === DI.current,
          fL = (null === BI || void 0 === BI ? void 0 : BI.deathCount) === iI.current ? BI.text : null,
          GL = kX(),
          uL = !1 === (0, bX.i)(),
          yL = null === (0, zI.j)("postMatchReport"),
          [TL, HL] = (0, aI.useState)(!1),
          [vL, cL] = (0, aI.useState)(GL);
        vL !== GL ? (cL(GL), HL(!GL && yL)) : TL && uI && HL(!1), (0, aI.useEffect)((() => {
          if (!TL) return;
          const II = setTimeout((() => {
            HL(!1)
          }), 3e3);
          return () => {
            clearTimeout(II)
          }
        }), [TL]);
        const JL = GL || TL && !uI && !OI.current || YI,
          BL = (uI && HI || JL) && !KI,
          hL = function(II, LI) {
            const {
              isUiHiddenByPostMatch: eI
            } = (0, pI.n)(["isUiHiddenByPostMatch"]), AI = kX(), [XI, KI] = (0, aI.useState)(!1), [SI, fI] = (0, aI.useState)(!1);
            !XI && II && AI && KI(!0), !SI || XI && !eI ? XI && SI && !II && KI(!1) : fI(!1);
            const GI = XI && !eI && !SI && !LI;
            return (0, aI.useEffect)((() => {
              if (!GI) return;
              const II = setTimeout((() => {
                fI(!0)
              }), 1e4);
              return () => {
                clearTimeout(II)
              }
            }), [GI]), XI
          }(BL, KI),
          pL = fI && eL && null !== (II = null === (LI = (0, rL.i)()) || void 0 === LI ? void 0 : LI.getBoundButton("menuConfirm")) && void 0 !== II ? II : null,
          zL = (II, LI) => XI("respawnPage:actionInSeconds", {
            action: II,
            seconds: LI
          }),
          dL = II => SL ? II : zL(II, DI.current),
          CL = II => {
            const LI = MI.current;
            return (0, yI.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": LI > 0 ? zL(II, LI) : II,
              children: (0, yI.jsx)("span", {
                children: dL(II)
              })
            })
          },
          wL = (0, yI.jsxs)(yI.Fragment, {
            children: [null === pL && (OI.current ? XI("respawnPage:pressAnywhereToContinue") : SL ? XI("respawnPage:respawning") : dL(XI("general:respawn"))), null !== pL && (0, yI.jsx)(tX.b, {
              text: XI("controller:screensPressToContinue", {
                button: tX.e
              }),
              glyph: pL,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, yI.jsx)(pX.e, {
          showing: uI && !YI,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, yI.jsx)(sX.b, {
            show: uI || JL,
            className: SI()({
              RespawnFramingPostMatch: JL,
              RespawnBannerTail: JL && !GL,
              RespawnOverGameResults: uL
            }),
            "data-holds-camera-keeper": "",
            children: (0, yI.jsxs)(zX.b, {
              close: () => {
                TI(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: ZI.current || KI || YI ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, OX.is99NightsCrazyGamesBundle)() && (0, yI.jsx)(mX.e, {
                onClick: lX.f,
                children: XI("homePage:backToGames")
              }), (0, yI.jsxs)("div", {
                className: "RespawnContainer",
                onClick: LL,
                children: [(0, yI.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, yI.jsx)("div", {
                    ref: kI,
                    className: "RespawnSideSquareBannerDiv",
                    children: eI[0] > 925 && (0, PX.i)() && (0, yI.jsx)(wX.c, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: kI
                      },
                      showing: BL,
                      keepsAd: hL,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, yI.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, yI.jsxs)(CX.b, {
                      level: 3,
                      surface: "page",
                      className: SI()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: fI
                      }),
                      children: [ZI.current && (null === wI || void 0 === wI ? void 0 : wI({
                        secondsLeft: DI.current,
                        totalSeconds: MI.current,
                        alive: OI.current,
                        showing: uI,
                        status: wL
                      })), ZI.current && !wI && (0, yI.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, yI.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, yI.jsx)(NI.d, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), XI("respawnPage:youDied")]
                        }), (0, yI.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: wL
                        }), fL && (0, yI.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: fL
                        })]
                      }), !ZI.current && (mL = (0, yI.jsxs)(yI.Fragment, {
                        children: [(0, yI.jsxs)("div", {
                          className: SI()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !KL
                          }),
                          children: [FI && (0, yI.jsx)(mX.k, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: UI,
                            disabled: !SL || !EI,
                            touchPressOn: "pointerup",
                            children: CL(XI("respawnPage:playAgain"))
                          }), lI && (0, yI.jsx)(mX.f, {
                            className: "RespawnPageButton",
                            onClick: aL,
                            padDefaultFocus: !FI,
                            padBack: "sessionBasedGame:stayInLobby" === WI,
                            disabled: !SL || !EI,
                            touchPressOn: "pointerup",
                            children: CL(XI(WI))
                          }), !(0, OX.is99NightsCrazyGamesBundle)() && (0, yI.jsx)(mX.N, {
                            className: "RespawnPageButton",
                            onClick: lX.f,
                            disabled: !SL || !EI,
                            touchPressOn: "pointerup",
                            children: CL(XI("respawnPage:exitGame"))
                          })]
                        }), KL && (0, yI.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, yI.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: XI("respawnPage:orTry")
                          }), (0, yI.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: KL.map((II => (0, yI.jsx)(DX.e, {
                              source: {
                                type: "game",
                                gameNameWithVariation: II
                              },
                              disabled: !SL || !EI,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, pI.m)("inGameReplay"), AI((0, dX.d)(II))
                              }
                            }, II)))
                          })]
                        })]
                      }), mI ? mI(mL, uI) : mL), uI && (0, yI.jsx)(RX, {})]
                    })
                  }), (0, yI.jsx)("div", {
                    ref: oI,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, yI.jsx)("div", {
                  ref: bI,
                  className: "RespawnBottom",
                  children: (0, PX.i)() && (0, yI.jsx)(wX.c, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: bI
                    },
                    showing: BL,
                    keepsAd: hL,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var mL
      }));

    function aa(II) {
      let {
        children: LI
      } = II;
      return (0, qI.i)("connectedGame", (II => II.replay)) ? null : (0, aI.createElement)(aI.Fragment, null, LI)
    }
    var Ka = eI(39386),
      Sa = eI(4419),
      fa = eI(9911),
      Ga = eI(9906),
      ua = eI(9903);

    function ya(II) {
      let {
        children: LI
      } = II;
      return (0, yI.jsx)("div", {
        className: "PostMatchTitleBand",
        children: LI
      })
    }

    function Ta(II) {
      let {
        view: LI
      } = II;
      const {
        t: eI
      } = (0, CI.C)(), {
        report: AI,
        winningGroup: XI
      } = LI;
      if ("victory" === LI.result) return (0, yI.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: eI("postMatch:victory")
      });
      const aI = (0, fa.y)(LI),
        KI = null !== aI && void 0 !== aI ? aI : LI.winners[0];
      var SI;
      if ("teamWin" === AI.outcome && void 0 !== XI && void 0 === aI) return (0, yI.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, yI.jsx)(Ga.j, {
          report: AI,
          group: XI
        }), " ", eI(void 0 === (null === (SI = AI.teamLabels) || void 0 === SI ? void 0 : SI[XI.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === AI.outcome && void 0 !== KI) {
        const II = eI("postMatch:playerWins", {
          name: KI.name
        });
        return (0, yI.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: Ha(II),
          children: II
        })
      }
      return (0, yI.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: eI("draw" === AI.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function Ha(II) {
      return {
        "--nameChars": Math.max([...II].length, 1)
      }
    }

    function va(II) {
      let {
        report: LI,
        skip: eI
      } = II;
      const AI = (0, qI.m)("players"),
        XI = (0, aI.useMemo)((() => {
          var II;
          return (0, fa.l)(LI, null !== (II = AI.localId) && void 0 !== II ? II : null)
        }), [LI, AI.localId]),
        KI = kX(),
        fI = oX();
      return (0, yI.jsx)(zX.b, {
        close: eI,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: SI()("PostMatchScreen", "PostMatchTitleScreen", `Result-${XI.result}`, {
          WithBanners: KI,
          WithSideBanner: KI && fI
        }),
        cameraKeeper: !0,
        children: (0, yI.jsx)(ya, {
          children: (0, yI.jsx)(Ta, {
            view: XI
          })
        })
      })
    }
    var ca = eI(42394),
      Ja = eI(39397),
      Ba = eI(6480);
    const ha = (0, aI.lazy)((() => (0, Sa.d)(Promise.all([eI.e(321), eI.e(320)]).then((() => eI(54666))), (II => II.PostMatchWinners)))),
      pa = (0, aI.memo)((function() {
        var II;
        const LI = (0, zI.j)("postMatchReport"),
          eI = (0, bX.i)(),
          AI = (0, Ka.b)(),
          XI = !0 === eI && !AI,
          [KI, SI] = (0, aI.useState)(null),
          {
            isUiHidden: fI
          } = (0, pI.n)(["isUiHidden"]),
          GI = null !== LI && XI && KI !== LI.matchKey && !fI,
          uI = null !== (II = null === LI || void 0 === LI ? void 0 : LI.matchKey) && void 0 !== II ? II : null,
          TI = (0, aI.useRef)({
            key: null,
            at: 0
          });
        null !== uI && TI.current.key !== uI && (TI.current = {
          key: uI,
          at: performance.now()
        });
        const HI = (0, zI.j)("postMatchLobby"),
          vI = (0, aI.useRef)({
            lobby: null,
            at: 0
          });
        vI.current.lobby !== HI && (vI.current = {
          lobby: HI,
          at: performance.now()
        }), (0, aI.useEffect)((() => {
          null === uI ? (0, bX.e)() : (0, bX.c)(uI)
        }), [uI]), (0, aI.useEffect)((() => {
          null !== uI && void 0 !== eI && (0, bX.g)(uI, eI)
        }), [uI, eI]), (0, Ja.o)(GI), (0, Ja.e)(GI);
        const {
          titleShowing: cI,
          skip: JI
        } = function(II, LI) {
          var eI;
          const AI = null !== (eI = null === II || void 0 === II ? void 0 : II.matchKey) && void 0 !== eI ? eI : null,
            XI = (0, aI.useRef)({
              key: null,
              at: 0
            });
          LI && null !== AI && XI.current.key !== AI && (XI.current = {
            key: AI,
            at: performance.now()
          });
          const KI = null !== II && (0, fa.w)(II) && XI.current.key === AI ? XI.current.at + fa.e : null,
            [SI, fI] = (0, aI.useState)(null),
            GI = null !== KI && SI !== KI && performance.now() < KI;
          return (0, aI.useEffect)((() => {
            if (null === KI || !GI) return;
            const II = setTimeout((() => {
              fI(KI)
            }), Math.max(KI - performance.now(), 0));
            return () => {
              clearTimeout(II)
            }
          }), [KI, GI]), {
            titleShowing: GI,
            skip: () => {
              fI(KI)
            }
          }
        }(LI, GI);
        return (0, yI.jsxs)(pX.e, {
          showing: GI,
          globallyUniqueKey: "PostMatchScreen",
          children: [GI && null !== LI && cI && (0, yI.jsx)(va, {
            report: LI,
            skip: JI
          }), GI && null !== LI && !cI && (0, yI.jsx)(da, {
            report: LI,
            arrivedAt: TI.current.at,
            lobbyStartsAt: za(HI, vI.current.at),
            close: () => {
              SI(LI.matchKey)
            }
          }, LI.matchKey)]
        })
      }));

    function za(II, LI) {
      if (null !== II) return II.neverStarts ? "never" : null === II.startsInMs ? null : LI + II.startsInMs
    }

    function da(II) {
      let {
        report: LI,
        arrivedAt: eI,
        lobbyStartsAt: AI,
        close: XI
      } = II;
      const KI = (0, qI.m)("players"),
        fI = (0, aI.useMemo)((() => {
          var II;
          return (0, fa.l)(LI, null !== (II = KI.localId) && void 0 !== II ? II : null)
        }), [LI, KI.localId]),
        GI = (0, ca.i)("number" === typeof AI ? AI : eI + 1e3 * LI.secsUntilLobby),
        uI = "number" === typeof AI,
        [TI] = (0, aI.useState)((() => performance.now())),
        HI = (0, aI.useRef)({
          soon: uI,
          at: 0
        });
      HI.current.soon !== uI && (HI.current = {
        soon: uI,
        at: performance.now()
      });
      const vI = (0, Ja.m)(TI),
        cI = (0, Ja.n)(HI.current.at),
        [JI, BI] = (0, aI.useState)(!1),
        hI = fI.advanced.length > 0,
        zI = kX(),
        dI = oX(),
        {
          isTouchScreen: CI
        } = (0, pI.n)(["isTouchScreen"]),
        wI = fI.winners.length > 0 && !JI,
        mI = (0, aI.useRef)(null),
        UI = (0, aI.useRef)(null);
      return function(II, LI) {
        (0, aI.useEffect)((() => {
          const eI = II.current,
            AI = LI.current;
          if (!eI || !AI || "undefined" === typeof ResizeObserver) return;
          const XI = new ResizeObserver((() => {
            eI.style.setProperty("--postMatchHeaderSide", `${Math.floor(AI.getBoundingClientRect().height)}px`)
          }));
          return XI.observe(AI, {
            box: "border-box"
          }), () => {
            XI.disconnect()
          }
        }), [II, LI])
      }(mI, UI), (0, yI.jsx)(zX.b, {
        close: XI,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: SI()("PostMatchScreen", `Result-${fI.result}`, {
          WithBanners: zI,
          WithSideBanner: zI && dI,
          TouchScreen: CI
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, yI.jsxs)("div", {
          className: "PostMatchLayout",
          ref: mI,
          children: [(0, yI.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, yI.jsx)(ma, {
              view: fI
            }), wI && (0, yI.jsx)(aI.Suspense, {
              fallback: null,
              children: (0, yI.jsx)(ha, {
                view: fI
              })
            }), (0, yI.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: UI,
              children: ["never" !== AI && (0, yI.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === AI ? (0, yI.jsx)(wa, {}) : (0, yI.jsx)(Ca, {
                  seconds: GI
                })
              }), (0, yI.jsx)(sa, {
                enabled: vI,
                settled: cI,
                close: XI,
                inLobby: void 0 !== AI,
                startingSoon: uI,
                advancedToggle: hI ? {
                  open: JI,
                  toggle: () => {
                    BI(!JI)
                  }
                } : null
              }), (0, yI.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: Ba.c
              })]
            })]
          }), (0, yI.jsx)(ua.f, {
            report: LI,
            view: fI,
            advancedOpen: JI
          })]
        })
      })
    }

    function Ca(II) {
      let {
        seconds: LI
      } = II;
      const {
        t: eI
      } = (0, CI.C)();
      return (0, yI.jsx)(yI.Fragment, {
        children: eI("postMatch:nextGameIn", {
          seconds: String(LI)
        })
      })
    }

    function wa() {
      const {
        t: II
      } = (0, CI.C)();
      return (0, yI.jsx)(yI.Fragment, {
        children: II("clientGameLobby:waiting")
      })
    }

    function ma(II) {
      var LI;
      let {
        view: eI
      } = II;
      const {
        t: AI
      } = (0, CI.C)(), {
        report: XI,
        result: aI
      } = eI, KI = eI.winningGroup;
      return (0, yI.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, yI.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: AI(ua.e[aI])
        }), (0, yI.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== XI.headline && (0, yI.jsx)(uI.b, {
            text: XI.headline
          }), null === XI.headline && void 0 !== KI && (0, yI.jsxs)("span", {
            children: [(0, yI.jsx)(Ga.j, {
              report: XI,
              group: KI
            }), " ", AI(void 0 === (null === (LI = XI.teamLabels) || void 0 === LI ? void 0 : LI[KI.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === XI.headline && void 0 === KI && !XI.teams && (0, yI.jsx)(Ua, {
            view: eI
          })]
        })]
      })
    }

    function Ua(II) {
      let {
        view: LI
      } = II;
      const {
        t: eI
      } = (0, CI.C)(), {
        local: AI
      } = LI, XI = LI.rows.filter((II => !0 !== II.left)), aI = XI.find((II => II.won)), KI = XI.filter((II => !II.isLocal));
      if (null !== AI && AI.won) {
        var SI, fI;
        if (2 === XI.length) return (0, yI.jsx)("span", {
          children: eI("postMatch:youBeat", {
            name: null !== (SI = null === (fI = KI[0]) || void 0 === fI ? void 0 : fI.name) && void 0 !== SI ? SI : ""
          })
        });
        if (XI.length < 2) return null
      }
      return null !== AI && XI.length > 2 && (0, fa.o)(LI.report) ? (0, yI.jsxs)("span", {
        children: [eI("postMatch:yourPlace", {
          place: String((0, fa.q)(AI)),
          count: String(LI.rows.length)
        }), !AI.won && void 0 !== aI && ` \xb7 ${eI("postMatch:playerWins",{name:aI.name})}`]
      }) : void 0 !== aI ? (0, yI.jsx)("span", {
        children: eI("postMatch:playerWins", {
          name: aI.name
        })
      }) : null
    }

    function sa(II) {
      let {
        enabled: LI,
        settled: eI,
        close: AI,
        inLobby: XI,
        startingSoon: aI,
        advancedToggle: KI
      } = II;
      const {
        t: SI
      } = (0, CI.C)(), fI = (0, ea.b)(), GI = (0, zI.j)("usePlayAgainButton");
      return (0, yI.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== KI && (0, yI.jsxs)(mX.g, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: KI.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: KI.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, yI.jsx)(NI.d, {
            name: KI.open ? "arrow-left" : "list"
          }), " ", SI(KI.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), aI && (0, yI.jsx)(mX.k, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            eI && (La(), AI())
          },
          analyticsClick: eI ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !LI,
          touchPressOn: "pointerup",
          children: SI("postMatch:playInLobby")
        }), !aI && (0, yI.jsx)(mX.f, {
          className: "PostMatchAction",
          onClick: () => {
            eI && (XI && La(), AI())
          },
          analyticsClick: eI ? {
            id: "post_match.stay",
            value: XI ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !GI,
          padBack: !XI,
          disabled: !LI,
          touchPressOn: "pointerup",
          children: SI("sessionBasedGame:stayInLobby")
        }), !aI && GI && (0, yI.jsx)(mX.k, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: eI ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            eI && fI()
          },
          disabled: !LI,
          touchPressOn: "pointerup",
          children: SI("respawnPage:playAgain")
        }), (0, OX.is99NightsCrazyGamesBundle)() ? (0, yI.jsx)(mX.e, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            LI && eI && (0, lX.f)()
          },
          padDestructive: !0,
          children: SI("homePage:backToGames")
        }) : (0, yI.jsx)(mX.N, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: eI ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            eI && (0, lX.f)()
          },
          disabled: !LI,
          touchPressOn: "pointerup",
          children: SI("respawnPage:exitGame")
        })]
      })
    }
    eI(39147);
    var Wa = eI(42397),
      Fa = eI(42403),
      la = eI(39131),
      na = eI(39145);
    const Da = (0, aI.memo)((function() {
      var II;
      const {
        isTouchScreen: LI,
        clientEscMenuOptions: eI,
        scriptedCameraFacing: AI,
        crosshairShownOverride: XI,
        crosshairGameView: KI
      } = (0, pI.n)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), SI = (0, zI.j)("gunshotOrigin"), fI = (0, aI.useRef)(null), uI = (0, aI.useRef)(!1), [TI, HI] = (0, aI.useState)(Oa);
      (0, GI.i)("cameraZoomSet", HI), (0, aI.useEffect)((() => {
        HI(Oa())
      }), []);
      const vI = (0, qI.m)("heldItemAim"),
        cI = (0, kL.j)(),
        JI = (0, zI.j)("_spectatorHud"),
        BI = null !== (II = null === JI || void 0 === JI ? void 0 : JI.watchingId) && void 0 !== II ? II : null,
        hI = !0 === (null === JI || void 0 === JI ? void 0 : JI.close),
        dI = null === JI || void 0 === JI ? void 0 : JI.viewedCrosshair,
        CI = null === JI || void 0 === JI ? void 0 : JI.holdsGun,
        wI = (0, aI.useMemo)((() => function(II, LI) {
          if (null === II || void 0 === II || null === II.watchingId || !II.close) return null;
          const eI = void 0 === II.viewedCrosshair ? null : (0, bL.i)(II.viewedCrosshair);
          return {
            settings: null !== eI && void 0 !== eI ? eI : LI,
            gun: !0 === II.holdsGun
          }
        }({
          watchingId: BI,
          close: hI,
          viewedCrosshair: dI,
          holdsGun: CI
        }, cI)), [BI, hI, dI, CI, cI]),
        mI = null === wI ? vI.gun : wI.gun,
        UI = null === wI ? cI : wI.settings,
        sI = (0, aI.useRef)(UI);
      sI.current = UI;
      const WI = (0, aI.useRef)(!0);
      WI.current = null === wI;
      const [FI, lI] = (0, aI.useState)(!1);
      (0, aI.useEffect)((() => (0, Fa.g)("crosshairAccuracy", Va)), []), (0, GI.i)("mouseState", (II => {
        var LI;
        let {
          isDown: eI
        } = II;
        const AI = eI && WI.current;
        uI.current = AI, null === (LI = fI.current) || void 0 === LI || LI.call(fI, AI), "shapes" === sI.current.style && lI(AI)
      }));
      const nI = (0, la.g)(LI, eI.touchActionButtons),
        DI = (0, Wa.b)(KI, XI);
      if (null !== wI) {
        if (!1 === DI) return null
      } else {
        if (!(null !== DI && void 0 !== DI ? DI : (0, Wa.j)(vI, TI > 1, nI, SI))) return null;
        if ("movement" === AI || "cursor" === AI) return null
      }
      return (0, yI.jsxs)(yI.Fragment, {
        children: [mI && (0, yI.jsx)(ra, {
          custom: UI.forGuns && "shapes" === UI.style ? UI : null,
          touch: LI,
          watched: null !== wI
        }), !mI && (0, yI.jsx)(na.e, {
          settings: UI,
          touch: LI,
          pressRef: fI,
          pressed: "shapes" === UI.style ? FI : uI.current
        })]
      })
    }));

    function Oa() {
      return vI.gameBridge.lookup("cameraZoom", null)
    }
    const Ma = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      Na = {
        current: null
      },
      Za = {
        current: null
      };
    let ja = 0,
      Qa = 0,
      ia = !1;

    function Va(II) {
      Qa = II, Ma[0].current || Na.current || Za.current ? Ya(Ea()) : ja = II
    }

    function Ea() {
      return ia ? 0 : Qa
    }

    function xa(II) {
      return ((0, Wa.f)(II) - (0, Wa.f)(0)) * window.innerHeight / 100
    }

    function Ya(II) {
      var LI;
      if (null === (LI = Za.current) || void 0 === LI || LI.call(Za, xa(II)), Ma[0].current) {
        const LI = `${(0,Wa.f)(II)}vh`;
        Ma[0].current.style.transform = `translateX(calc(0px - ${LI}))`, Ma[1].current.style.transform = `translateX(calc(0px + ${LI}))`, Ma[2].current.style.transform = `translateY(calc(0px - ${LI}))`, Ma[3].current.style.transform = `translateY(calc(0px + ${LI}))`
      }
      Na.current && (Na.current.style.filter = `blur(${Math.round(II/10)}px)`)
    }

    function ra(II) {
      let {
        custom: LI,
        touch: eI,
        watched: AI
      } = II;
      const XI = (0, GI.m)("aimingOverlay", "none"),
        KI = "1.2vh",
        SI = "0.3vh";
      (0, aI.useEffect)((() => {
        ja && !ia && Ya(ja)
      }), []);
      const fI = (0, aI.useRef)(null !== LI),
        uI = (0, aI.useRef)(!1);
      return (0, aI.useLayoutEffect)((() => {
        var II;
        (ia = AI, LI) ? null === (II = Za.current) || void 0 === II || II.call(Za, xa(Ea())): (fI.current || AI || uI.current) && Ya(Ea());
        fI.current = null !== LI, uI.current = AI
      }), [LI, AI]), (0, aI.useLayoutEffect)((() => () => {
        ia = !1
      }), []), (0, yI.jsxs)(yI.Fragment, {
        children: ["sniper" === XI && (0, yI.jsxs)("div", {
          ref: Na,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, yI.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, yI.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, yI.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, yI.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, yI.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === XI ? 0 : 1
          },
          children: [LI && (0, yI.jsx)(na.e, {
            settings: LI,
            touch: eI,
            spreadRef: Za
          }), !LI && (0, yI.jsxs)(yI.Fragment, {
            children: [(0, yI.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: KI,
                height: SI,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Ma[0]
            }), (0, yI.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: KI,
                height: SI,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Ma[1]
            }), (0, yI.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: SI,
                height: KI,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Ma[2]
            }), (0, yI.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: SI,
                height: KI,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Ma[3]
            })]
          })]
        })]
      })
    }
    const Ra = [{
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
      qa = [{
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
      ta = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      ga = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      Pa = (0, aI.memo)((function() {
        const II = (0, aI.useRef)(null),
          LI = (0, aI.useRef)(null);

        function eI(eI) {
          var AI;
          let {
            UL: XI,
            screenPos: aI
          } = eI;
          const KI = II.current;
          null === (AI = LI.current) || void 0 === AI || AI.cancel(), KI.classList.remove("HitmarkerCrit"), aI ? (KI.style.left = `${aI.x}%`, KI.style.top = `${aI.y}%`) : (KI.style.left = "50%", KI.style.top = "50%"), KI.style.rotate = 16 * (Math.random() - .5) + "deg", XI && KI.classList.add("HitmarkerCrit");
          const SI = KI.animate(XI ? qa : Ra, XI ? ga : ta);
          LI.current = SI, SI.onfinish = () => {
            KI.classList.remove("HitmarkerCrit")
          }
        }
        return (0, GI.i)("localGunHitmarker", (II => {
          let {
            UL: LI
          } = II;
          eI({
            UL: LI
          })
        })), (0, GI.i)("yourAttackHit", (II => {
          let {
            UL: LI,
            screenPos: AI
          } = II;
          eI({
            UL: LI,
            screenPos: pI.e.get("isTouchScreen") ? AI : void 0
          })
        })), (0, GI.i)("sendHitmarker", (II => {
          let {
            UL: LI,
            screenPos: AI
          } = II;
          eI({
            UL: LI,
            screenPos: AI
          })
        })), (0, yI.jsxs)("div", {
          ref: II,
          className: "Hitmarker",
          children: [(0, yI.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, yI.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, yI.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, yI.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var ba = eI(12602);

    function ka() {
      const II = (0, aI.useRef)(!0);
      return (0, GI.i)("localBlockMined", (() => {
        Re.h.play("blockMined")
      })), (0, GI.i)("yourAttackHit", (0, ba.h)((() => {
        Re.h.play("hitLanded")
      }))), (0, GI.i)("localGunHitmarker", (() => {
        Re.h.play("hitLanded")
      })), (0, GI.i)("damagedByOtherPlayer", (0, ba.h)((() => {
        Re.h.play("damageTaken")
      }))), (0, qI.c)("localPlayerAliveSet", (LI => {
        !LI && II.current && Re.h.play("death"), II.current = LI
      })), null
    }
    var oa = eI(4208),
      IK = eI.n(oa),
      LK = eI(2599),
      eK = eI(2575),
      AK = eI(6120),
      XK = eI(39211),
      aK = eI(12858);
    const KK = YI.jd ? 7e7 : 7e3,
      SK = IK()("#ffffff").alpha(.5).string();

    function fK(II) {
      const LI = (0, AK.d)(II);
      return void 0 !== LI && "Gun" === (0, XK.itemTypeOf)(LI)
    }

    function GK(II) {
      if (!II) return console.error(`Killfeed colour was ${II}`), null;
      try {
        return IK()(II)
      } catch {
        return console.warn(`Killfeed colour ${II} is not a colour`), null
      }
    }

    function uK(II) {
      return (0, ba.d)(II.id, (() => II.local))
    }
    const yK = "MeasuringRows",
      TK = "OverTouchKeys";
    const HK = (0, aI.memo)((function() {
        const {
          t: II
        } = (0, CI.C)(), LI = (0, aI.useRef)([]), eI = (0, QI.b)(), [AI, XI] = (0, aI.useState)(null), KI = function(II) {
          const [LI, eI] = (0, aI.useState)(0), AI = (0, aI.useCallback)((II => {
            const LI = () => {
                var LI, AI, XI, aI;
                II.classList.add(yK);
                const KI = [...II.querySelectorAll(":scope > .IndividualKillWrapper")].map((II => II.getBoundingClientRect()));
                II.classList.remove(yK);
                const SI = null !== (LI = null === (AI = KI[0]) || void 0 === AI ? void 0 : AI.top) && void 0 !== LI ? LI : 0,
                  fI = null !== (XI = null === (aI = KI.at(-1)) || void 0 === aI ? void 0 : aI.bottom) && void 0 !== XI ? XI : 0,
                  GI = [];
                let uI = 1 / 0,
                  yI = -1 / 0;
                for (let II = KI.length - 1; II >= 0; II--) uI = Math.min(uI, KI[II].left), yI = Math.max(yI, KI[II].right), GI[II] = {
                  left: uI,
                  right: yI
                };
                let TI = 0;
                for (; TI < KI.length;) {
                  const II = (0, HL.h)(GI[TI].left, GI[TI].right, SI);
                  if (null === II || fI - (KI[TI].top - SI) <= II - HL.c) break;
                  TI++
                }
                eI(TI)
              },
              AI = document.querySelector(aK.f),
              XI = new ResizeObserver(LI);
            return AI && XI.observe(AI), LI(), {
              layout: LI,
              clear: () => {
                XI.disconnect(), eI(0)
              }
            }
          }), []), XI = (0, HL.n)(II, AI);
          return (0, aI.useLayoutEffect)((() => {
            XI()
          })), (0, GI.i)(aK.c, XI), LI
        }(AI), {
          isTouchScreen: fI
        } = (0, pI.n)(["isTouchScreen"]), uI = (0, le.d)("experimentalNewHud") && fI;
        (0, GI.i)(AL.g, eI), (0, qI.c)("kill", (function(AI) {
          var XI, aI, KI, SI, fI, GI, uI, yI, TI, HI;
          const {
            killer: cI,
            victim: JI,
            withItem: BI,
            killstreak: hI
          } = AI, pI = LI.current;
          if (pI.length >= 3) {
            const II = pI.shift();
            clearTimeout(II.timeout)
          }
          const zI = vI.gameBridge.latest("hiddenPlayerNames"),
            dI = (0, AL.l)(),
            CI = GK(cI.colour),
            wI = GK(JI.colour),
            mI = {
              deadName: MX(JI, II),
              killerName: MX(cI, II),
              isFriend: {
                killer: (0, LK.f)(cI.realName, zI),
                dead: (0, LK.f)(JI.realName, zI)
              },
              withItem: BI,
              wasHeadshot: null !== cI.id && null !== JI.id && null !== (XI = null === dI || void 0 === dI || null === (aI = dI.headshot) || void 0 === aI ? void 0 : aI.call(dI, cI.id, JI.id)) && void 0 !== XI && XI,
              killstreakLabel: hI >= 2 && null !== (KI = null === dI || void 0 === dI || null === (SI = dI.streakLabel) || void 0 === SI ? void 0 : SI.call(dI, hI)) && void 0 !== KI ? KI : null,
              killstreak: hI,
              isLocal: uK(cI) || uK(JI),
              timeout: setTimeout((() => {
                pI.shift(), eI()
              }), KK),
              reactId: `${null!==(fI=cI.id)&&void 0!==fI?fI:cI.shownName}|${null!==(GI=JI.id)&&void 0!==GI?GI:JI.shownName}|${Date.now()}`,
              kill: AI,
              arrivedAt: performance.now(),
              killerBackground: null !== (uI = null === CI || void 0 === CI ? void 0 : CI.alpha(.5).string()) && void 0 !== uI ? uI : SK,
              deadBackground: null !== (yI = null === wI || void 0 === wI ? void 0 : wI.alpha(.5).string()) && void 0 !== yI ? yI : SK,
              killerColour: null !== (TI = null === CI || void 0 === CI ? void 0 : CI.string()) && void 0 !== TI ? TI : null,
              deadColour: null !== (HI = null === wI || void 0 === wI ? void 0 : wI.string()) && void 0 !== HI ? HI : null
            };
          pI.push(mI), eI()
        })), (0, aI.useEffect)((() => {
          const II = LI.current;
          return () => {
            for (; II.length > 0;) {
              const {
                timeout: LI
              } = II.pop();
              clearTimeout(LI)
            }
          }
        }), []);
        const TI = (0, AL.l)(),
          HI = new Set(LI.current.slice(0, KI).map((II => {
            let {
              reactId: LI
            } = II;
            return LI
          })));
        return (0, yI.jsx)("div", {
          ref: XI,
          className: SI()("Killfeed", {
            TouchLarge: uI
          }),
          children: LI.current.map((II => {
            var LI, eI, AI;
            let {
              kill: XI,
              arrivedAt: aI,
              deadName: KI,
              killerName: fI,
              withItem: GI,
              wasHeadshot: uI,
              killstreak: vI,
              killstreakLabel: cI,
              isLocal: JI,
              killerBackground: BI,
              deadBackground: hI,
              killerColour: pI,
              deadColour: zI,
              reactId: dI,
              isFriend: CI
            } = II;
            const wI = null !== (LI = null === TI || void 0 === TI || null === (eI = TI.mark) || void 0 === eI ? void 0 : eI.call(TI, XI, aI)) && void 0 !== LI ? LI : null;
            return (0, yI.jsxs)(CX.b, {
              level: 3,
              className: SI()("IndividualKillWrapper SmallTextLight", null === wI || void 0 === wI ? void 0 : wI.className, {
                Local: JI,
                [TK]: HI.has(dI)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${BI} calc(100% - 10rem), ${hI} 100%)`,
                "--killfeedKillerColour": null !== pI && void 0 !== pI ? pI : void 0,
                "--killfeedDeadColour": null !== zI && void 0 !== zI ? zI : void 0
              },
              children: [vI >= 2 && null === cI && (0, yI.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, YI.G)(vI)
              }), (0, yI.jsx)("div", {
                className: "KillfeedKillerName",
                children: fI
              }), CI.killer && (0, yI.jsx)(eK.c, {}), null !== cI && (0, yI.jsx)("div", {
                className: "KillfeedKillstreak",
                children: cI
              }), (0, yI.jsx)("div", {
                className: SI()("KillfeedItem", {
                  Gun: fK(GI)
                }),
                children: (0, yI.jsx)(OI.b, {
                  itemName: GI,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), uI ? (0, yI.jsx)(NI.d, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === wI || void 0 === wI ? void 0 : wI.tag) && (0, yI.jsx)("div", {
                className: "KillfeedTag",
                children: wI.tag
              }), (0, yI.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (AI = null === wI || void 0 === wI ? void 0 : wI.victimName) && void 0 !== AI ? AI : KI
              }), CI.dead && (0, yI.jsx)(eK.c, {})]
            }, dI)
          }))
        })
      })),
      vK = [cK()];

    function cK() {
      return {
        source: null,
        direction: null,
        TAI: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function JK(II) {
      return vK.find((LI => null !== LI.source && LI.source === II))
    }

    function BK(II) {
      clearTimeout(II.timeout), II.source = null, II.direction = null, II.writtenAngle = null, II.TAI && (II.TAI.style.rotate = "")
    }
    const hK = (0, aI.memo)((function() {
      const [, II] = (0, aI.useReducer)((II => II + 1), 0);
      return (0, GI.i)("damagedByOtherPlayer", (LI => {
        let {
          ua: eI,
          direction: AI
        } = LI;
        const XI = eI || "nonDirectional",
          aI = function(II) {
            var LI;
            const eI = null !== (LI = JK(II)) && void 0 !== LI ? LI : vK.find((II => null === II.source));
            if (eI) return eI;
            const AI = {
              source: null,
              direction: null,
              TAI: null,
              timeout: void 0,
              writtenAngle: null
            };
            return vK.push(AI), AI
          }(XI);
        clearTimeout(aI.timeout), aI.source = XI, aI.direction = AI, aI.timeout = setTimeout((() => {
          BK(aI), II()
        }), 800), II()
      })), (0, qI.c)("kill", (LI => {
        let {
          killer: eI,
          victim: AI
        } = LI;
        const XI = (0, ba.d)(eI.id, (() => eI.local)) && JK(AI.id);
        XI && (BK(XI), II())
      })), (0, aI.useEffect)((() => {
        const II = (0, Fa.g)("turnDamageIndicators", pK);
        return () => {
          II(), vK.forEach(BK)
        }
      }), []), (0, yI.jsx)("div", {
        className: "DirectionalDamage",
        children: vK.map(((II, LI) => (0, yI.jsx)("div", {
          ref: LI => {
            II.TAI = LI
          },
          className: SI()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, yL.G)(II.direction),
            DamageIndicatorIdle: null === II.source
          })
        }, LI)))
      })
    }));

    function pK(II) {
      for (const LI of vK) {
        if (null === LI.source || (0, yL.G)(LI.direction)) continue;
        const eI = LI.direction - II;
        eI !== LI.writtenAngle && (LI.writtenAngle = eI, LI.TAI.style.rotate = `${eI}rad`)
      }
    }
    var zK = eI(42406),
      dK = eI(42411);
    const CK = 20 * Math.PI / 180,
      wK = new Map,
      mK = 25 * Math.PI / 180,
      UK = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        TAI: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let sK = null,
      WK = null,
      FK = [];

    function lK(II) {
      const LI = "combat" === II.kind || "explosion" === II.kind,
        eI = null !== WK && null !== II.writtenAngle && function(II, LI, eI, AI) {
          const XI = LI.width / 3.8,
            aI = (AI ? .7 : .35) * XI + 1,
            KI = (AI ? .175 : .1) * XI + 1,
            SI = LI.width / 2 - KI,
            fI = Math.sin(II),
            GI = Math.cos(II),
            uI = LI.left + LI.width / 2 + fI * SI,
            yI = LI.top + LI.height / 2 - GI * SI,
            TI = Math.abs(GI) * aI + Math.abs(fI) * KI,
            HI = Math.abs(fI) * aI + Math.abs(GI) * KI;
          return eI.some((II => uI + TI > II.left - 2 && uI - TI < II.right + 2 && yI + HI > II.top - 2 && yI - HI < II.bottom + 2))
        }(II.writtenAngle, WK, FK, LI);
      eI !== II.away && II.TAI && (II.away = eI, II.TAI.classList.toggle("SoundCueAway", eI))
    }
    let nK = 0;

    function DK(II) {
      var LI;
      clearTimeout(II.timeout), null === (LI = II.fade) || void 0 === LI || LI.cancel(), II.fade = null, II.kind = null, II.writtenAngle = null, II.away = !1, II.TAI && (II.TAI.className = "SoundCue SoundCueIdle", II.TAI.style.rotate = "")
    }

    function OK(II, LI) {
      var eI, AI, XI;
      const aI = performance.now();
      if (Math.abs((0, zK.x)(nK, LI)) < CK || aI - (null !== (eI = wK.get(II)) && void 0 !== eI ? eI : -1 / 0) < 250) return;
      wK.set(II, aI), null === (AI = sK) || void 0 === AI || AI();
      const KI = function(II, LI) {
          const eI = UK.find((eI => eI.kind === II && Math.abs((0, zK.x)(eI.direction, LI)) < mK));
          if (eI) return eI;
          return UK.find((II => null === II.kind)) || UK.reduce(((II, LI) => LI.shownAt < II.shownAt ? LI : II))
        }(II, LI),
        SI = KI.TAI;
      SI && (clearTimeout(KI.timeout), null === (XI = KI.fade) || void 0 === XI || XI.cancel(), KI.kind = II, KI.direction = LI, KI.shownAt = aI, SI.className = `SoundCue SoundCue-${II}`, KI.away = !1, MK(KI, nK), lK(KI), KI.fade = SI.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), KI.timeout = setTimeout((() => {
        DK(KI)
      }), 1200))
    }

    function MK(II, LI) {
      const eI = II.direction - LI;
      eI !== II.writtenAngle && II.TAI && (II.writtenAngle = eI, II.TAI.style.rotate = `${eI}rad`, lK(II))
    }

    function NK(II) {
      nK = II;
      for (const LI of UK) null !== LI.kind && MK(LI, II)
    }
    const ZK = (0, aI.memo)((function() {
        const II = (0, aI.useRef)(null);
        return (0, aI.useEffect)((() => {
          const LI = II.current,
            eI = () => {
              const {
                anywhere: II,
                boxes: eI
              } = (0, aX.b)();
              LI.classList.toggle("SoundDirectionsHidden", II), WK = LI.getBoundingClientRect(), FK = eI;
              for (const LI of UK) lK(LI)
            };
          let AI = 0;
          const XI = () => {
            cancelAnimationFrame(AI), AI = requestAnimationFrame((() => {
              AI = requestAnimationFrame(eI)
            }))
          };
          eI(), sK = eI, window.addEventListener("resize", XI);
          const aI = (0, aX.g)(eI),
            KI = new ResizeObserver(eI);
          return KI.observe(LI), () => {
            KI.disconnect(), aI(), window.removeEventListener("resize", XI), cancelAnimationFrame(AI), sK = null, WK = null, FK = []
          }
        }), []), (0, aI.useEffect)((() => {
          const II = (0, Fa.g)("turnSoundCues", NK),
            LI = (0, dK.d)(OK);
          return () => {
            LI(), II(), UK.forEach(DK), wK.clear()
          }
        }), []), (0, yI.jsx)("div", {
          ref: II,
          className: "SoundDirections",
          children: UK.map(((II, LI) => (0, yI.jsx)("div", {
            ref: LI => {
              II.TAI = LI
            },
            className: "SoundCue SoundCueIdle"
          }, LI)))
        })
      })),
      jK = (0, aI.memo)((function() {
        const {
          clientEscMenuOptions: II
        } = (0, pI.n)(["clientEscMenuOptions"]);
        return II.showSoundDirections ? (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)(ZK, {}), (0, yI.jsx)(QK, {})]
        }) : null
      })),
      QK = (0, aI.memo)((function() {
        const [II, LI] = (0, aI.useState)((() => {
          var II;
          return null === (II = vI.gameBridge.latest("localPlayerAlive")) || void 0 === II || II
        }));
        return (0, qI.c)("localPlayerAliveSet", LI), (0, aX.e)(!II), null
      }));
    var iK = eI(41541);
    const VK = (0, aI.memo)((function() {
      const {
        clientEscMenuOptions: II
      } = (0, pI.n)(["clientEscMenuOptions"]), LI = II.showTeamSymbols;
      return (0, aI.useEffect)((() => {
        (0, iK.h)(LI)
      }), [LI]), null
    }));
    var EK = eI(42413),
      xK = eI(1576);
    const YK = {},
      rK = (0, aI.memo)((function() {
        const II = (0, aI.useRef)({}),
          [, LI] = (0, aI.useReducer)((II => II + 1), 0);
        (0, GI.i)("setDirectionArrow", (eI => {
          let {
            id: AI,
            position: XI,
            style: aI,
            text: KI,
            mA: SI
          } = eI;
          const fI = II.current,
            GI = aI || YK,
            uI = KI,
            yI = fI[AI];
          if (!yI) return fI[AI] = {
            position: XI,
            style: GI,
            text: uI,
            shouldShowDistance: SI,
            TAI: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void LI();
          const TI = !SX()(yI.style, GI) || !SX()(yI.text, uI) || yI.shouldShowDistance !== SI;
          yI.position = XI, yI.style = GI, yI.text = uI, yI.shouldShowDistance = SI, TI && LI()
        })), (0, GI.i)("clearDirectionArrow", (eI => {
          let {
            id: AI
          } = eI;
          const XI = II.current;
          if (null === AI)
            for (const II in XI) delete XI[II];
          else delete XI[AI];
          LI()
        })), (0, aI.useEffect)((() => {
          const LI = II.current,
            eI = (0, xK.ab)((() => {
              ! function(II) {
                const LI = vI.gameBridge.lookup("localPos", null),
                  eI = TL.c - RK,
                  AI = (0, TL.h)() - RK;
                for (const XI in II) {
                  const aI = II[XI];
                  if (!aI.TAI) continue;
                  const KI = vI.gameBridge.lookup("screenPos", aI.position),
                    SI = KI.x - 50,
                    fI = KI.y - 50;
                  KI.x === aI.lastScreenX && KI.y === aI.lastScreenY || (aI.lastScreenX = KI.x, aI.lastScreenY = KI.y, aI.TAI.style.translate = `${KI.x}vw ${KI.y}vh`, aI.chevronElement && (aI.chevronElement.style.rotate = `${YI.d.fastATan2(fI,SI)}rad`));
                  const GI = Math.abs(SI) < eI && Math.abs(fI) < AI;
                  if (GI !== aI.onScreen && (aI.onScreen = GI, aI.TAI.classList.toggle("DirectionArrowOnScreen", GI)), aI.shouldShowDistance && aI.distanceElement) {
                    const II = aI.position[0] - LI[0],
                      eI = aI.position[1] - LI[1],
                      AI = aI.position[2] - LI[2],
                      XI = Math.round(Math.sqrt(II * II + eI * eI + AI * AI));
                    (-1 === aI.lastRenderedDist || (0, EK.d)(XI, aI.lastRenderedDist, aI.lastDistUpdateTime)) && (aI.distanceElement.textContent = `${XI}m`, aI.lastRenderedDist = XI, aI.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(LI)
            }));
          return () => {
            eI();
            for (const II in LI) delete LI[II]
          }
        }), []);
        const eI = II.current;
        return (0, yI.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(eI).map((II => {
            var LI;
            let [AI, XI] = II;
            const aI = null !== (LI = (0, rI.Hc)(XI.style)) && void 0 !== LI ? LI : "#ffffff";
            return (0, yI.jsxs)("div", {
              ref: II => {
                eI[AI] && (eI[AI].TAI = II)
              },
              className: "DirectionArrow",
              style: {
                fontSize: XI.style.fontSize,
                opacity: XI.style.opacity
              },
              children: [(0, yI.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: II => {
                  eI[AI] && (eI[AI].chevronElement = II)
                },
                children: [(0, yI.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, yI.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, yI.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, yI.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, yI.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: aI
                    }
                  }), (0, yI.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: aI
                    }
                  })]
                })]
              }), (0, yI.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: aI,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${aI}`
                }
              }), XI.text && (0, yI.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: aI,
                  fontWeight: XI.style.fontWeight,
                  fontStyle: XI.style.fontStyle
                },
                children: (0, yI.jsx)(uI.b, {
                  text: XI.text
                })
              }), XI.shouldShowDistance && (0, yI.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: II => {
                  eI[AI] && (eI[AI].distanceElement = II)
                },
                style: {
                  color: aI,
                  fontWeight: XI.style.fontWeight,
                  fontStyle: XI.style.fontStyle
                }
              })]
            }, AI)
          }))
        })
      })),
      RK = .5;
    const qK = (0, aI.memo)((function(II) {
        let {
          isTouchScreen: LI
        } = II;
        return (0, yI.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, yI.jsx)(bK, {}), LI && (0, yI.jsx)(xA, {})]
        })
      })),
      tK = {
        readyForNext: 0,
        running: 1
      },
      gK = 50;

    function PK(II) {
      console.assert(II.state.current === tK.readyForNext);
      const LI = II.queue.current,
        eI = II.foreground.current;
      if (LI.length > 0 && eI) {
        const {
          toFraction: AI,
          toDuration: XI
        } = LI.shift();
        II.state.current = tK.running, eI.style.transition = `transform ${Math.max(XI-gK,0)}ms linear`, eI.classList.remove("Complete"), II.timeout.current = setTimeout((() => {
          eI.style.transform = `scaleX(${AI})`, II.timeout.current = setTimeout((() => {
            1 === AI && eI.classList.add("Complete"), II.state.current = tK.readyForNext, PK(II)
          }), Math.max(XI - gK, 0))
        }), gK)
      }
    }

    function bK() {
      const II = (0, aI.useRef)([]),
        LI = (0, aI.useRef)(tK.readyForNext),
        eI = (0, aI.useRef)(void 0),
        AI = (0, aI.useRef)(null),
        XI = (0, aI.useRef)({
          queue: II,
          state: LI,
          timeout: eI,
          foreground: AI
        }),
        KI = (0, zI.c)("showProgressBar");
      if ((0, aI.useLayoutEffect)((() => (KI && LI.current === tK.readyForNext && PK(XI.current), () => {
          LI.current = tK.readyForNext, clearTimeout(eI.current), KI && (II.current.length = 0)
        })), [KI]), (0, aI.useEffect)((() => (0, ba.l)((() => {
          clearTimeout(eI.current), LI.current = tK.readyForNext, II.current.length = 0;
          const XI = AI.current;
          XI && (XI.style.transition = "none", XI.style.transform = "scaleX(0)", XI.classList.remove("Complete"))
        }))), []), (0, GI.i)("progressBarUpdate", (eI => {
          let {
            toFraction: AI,
            toDuration: aI
          } = eI;
          II.current.push({
            toFraction: AI,
            toDuration: aI
          }), LI.current === tK.readyForNext && PK(XI.current)
        })), !KI) return null;
      return (0, yI.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, yI.jsx)("div", {
          className: "ProgressBarForeground",
          ref: AI,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var kK = eI(6877),
      oK = eI(4269);
    const IS = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function LS() {
      const II = document.documentElement;
      return ke.H.map(cL.G).filter((LI => II.classList.contains(LI)))
    }

    function eS(II) {
      const LI = document.documentElement;
      return LI.classList.remove(...II), () => {
        LI.classList.add(...II)
      }
    }

    function AS(II) {
      const {
        isTouchScreen: LI
      } = (0, pI.n)(["isTouchScreen"]);
      (0, aI.useLayoutEffect)((() => {
        if (!LI) return;
        const eI = II.current,
          AI = document.querySelector(`.${aK.s}`),
          XI = II => {
            const LI = () => {
              const LI = II.querySelector(oK.i),
                AI = LS();
              LI && (0, oK.y)(LI, AI.length > 0, (() => eS(AI)));
              const XI = `${Math.floor(function(II,LI,eI){const AI=document.documentElement,XI=AI.classList.contains((0,cL.K)("menu")),aI=AI.style.getPropertyValue((0,cL.O)("menu"));if(!XI&&""===aI)return II.getBoundingClientRect().left;const KI=LI?(0,oK.m)(LI):()=>{},SI=eS(eI);AI.classList.remove((0,cL.K)("menu")),AI.style.removeProperty((0,cL.O)("menu"));const fI=II.getBoundingClientRect().left;return SI(),KI(),XI&&AI.classList.add((0,cL.K)("menu")),""!==aI&&AI.style.setProperty((0,cL.O)("menu"),aI),fI}(II,LI,AI)-eI.getBoundingClientRect().left-4)}px`;
              eI.style.getPropertyValue("--InGameHeaderMaxWidth") !== XI && eI.style.setProperty("--InGameHeaderMaxWidth", XI)
            };
            LI();
            const XI = new ResizeObserver(LI);
            XI.observe(II), XI.observe(AI), window.addEventListener("resize", LI);
            const aI = () => IS.map((II => document.documentElement.style.getPropertyValue(II))).join();
            let KI = aI();
            const SI = new MutationObserver((() => {
              const II = aI();
              II !== KI && (KI = II, LI())
            }));
            SI.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const fI = (0, HI.j)(cL.i, LI),
              GI = new MutationObserver((() => {
                (function(II) {
                  if (LS().length > 0) return !0;
                  const LI = II.querySelector(oK.i);
                  return null !== LI && (0, oK.r)(LI)
                })(II) && LI()
              }));
            return GI.observe(II, {
              childList: !0,
              subtree: !0
            }), () => {
              XI.disconnect(), SI.disconnect(), GI.disconnect(), fI(), window.removeEventListener("resize", LI);
              const eI = II.querySelector(oK.i);
              eI && (0, oK.m)(eI)
            }
          },
          aI = () => AI.querySelector(".TopRightIconsContainer"),
          KI = aI();
        let SI;
        if (KI) SI = XI(KI);
        else {
          const II = new MutationObserver((() => {
            const LI = aI();
            LI && (II.disconnect(), SI = XI(LI))
          }));
          II.observe(AI, {
            childList: !0,
            subtree: !0
          }), SI = () => {
            II.disconnect()
          }
        }
        return () => {
          SI(), eI.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [LI, II])
    }
    var XS = eI(3239),
      aS = eI(6440),
      KS = eI(1905),
      SS = eI(2102),
      fS = eI(2120),
      GS = eI(1374),
      uS = eI(3119),
      yS = eI(1743);
    const TS = 2e4,
      HS = 6e5,
      vS = new Set;

    function cS() {
      const {
        gameEntrySource: II,
        loadingOverlayVisible: LI
      } = (0, pI.n)(["gameEntrySource", "loadingOverlayVisible"]), eI = (0, qI.i)("connectedGame", (II => (0, uS.k)(II) ? II.lobbyName : null)), AI = (0, qI.m)("localPlayerAlive"), KI = (0, qI.i)("players", (II => null !== II.localId && void 0 !== II.byId[II.localId])), [SI, fI] = (0, aI.useState)(null);
      return !LI && AI && KI && null !== eI && SI !== eI && fI(eI), (0, aI.useEffect)((() => {
        if (!(0, uS.n)(II) || null === SI || SI !== eI || vS.has(SI)) return;
        const LI = setTimeout((() => {
          vS.add(SI), async function(II) {
            const LI = await GS.userContextManager.getCurrentUserContext();
            let eI;
            try {
              eI = (await KS.b.getWorldOwnerFriendOffer(LI)).owner
            } catch (aI) {
              return void console.warn("Couldn't ask who owns this world", aI)
            }
            if (!eI || (0, uS.r)(eI.name, Date.now())) return;
            const AI = eI;
            ! function(II, LI) {
              const eI = Date.now() + HS;
              let AI = Date.now(),
                XI = 0;
              const aI = () => {
                const KI = Date.now(),
                  SI = vI.gameBridge.latest("connectedGame");
                SI.lobbyName !== II || KI > eI || (null === SI.websocketUrl ? AI = 1 / 0 : AI === 1 / 0 && !pI.e.get("loadingOverlayVisible") && vI.gameBridge.latest("localPlayerAlive") && (AI = KI + TS), XI = KI < AI || !vI.gameBridge.latest("localPlayerAlive") || pI.e.get("isUiHidden") || pI.e.get("isUiHiddenByCamera") || (0, WI.isTypingInInput)() || pI.e.get("loadingOverlayVisible") || (0, ae.x)() || (0, XS.f)() || (0, yS.o)() ? 0 : XI + 1, XI >= 2 ? LI() : setTimeout(aI, 500))
              };
              aI()
            }(II, (() => {
              (0, uS.h)(SS.d.getSocialState().friends, AI.name) || ((0, uS.q)(AI.name, Date.now()), fS.i.showWorldOwnerOffer(AI), (0, XI.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(SI).catch((II => {
            console.error("Failed to offer the world's owner as a friend", II)
          }))
        }), TS);
        return () => {
          clearTimeout(LI)
        }
      }), [II, SI, eI]), null
    }
    eI(3906);
    var JS = eI(791),
      BS = eI(2850),
      hS = eI(42421),
      pS = eI(4469),
      zS = eI(3214),
      dS = eI(3897),
      CS = eI(6506);
    const wS = "dailyDropInGameAnnounced";

    function mS(II) {
      const LI = JS.b.save_prompt_where_v1;
      return II.signIn && ("hud_chip" === LI || "exit_sheet" === LI) && (0, BS.e)("signIn")
    }

    function US() {
      const {
        userContext: II
      } = (0, EX.d)(), LI = (0, aI.useRef)(II);
      LI.current = II;
      const {
        health: eI,
        shield: AI
      } = (0, qI.m)("health");
      sS(eI), sS(AI), (0, hS.e)((() => {
        (0, zS.E)(Date.now())
      })), (0, aI.useEffect)((() => {
        let II = 0;
        const eI = setInterval((() => {
          const eI = Date.now();
          "inGame" === pI.e.get("gameState") && vI.gameBridge.latest("localPlayerAlive") && !pI.e.get("loadingOverlayVisible") && !document.hidden && (0, zS.c)(1e3);
          const AI = (0, zS.u)();
          AI >= 18e4 && (0, zS.i)() && async function(II) {
              var LI;
              return {
                signIn: !II.isLoggedIn() && (0, dS.i)().length > 0 && await (0, BS.g)(),
                appDownload: null !== (0, BS.o)(),
                dailyDrop: "ready" === (null === (LI = (0, pS.k)(II.dailyDrop, Date.now())) || void 0 === LI ? void 0 : LI.kind)
              }
            }(LI.current).then((II => {
              (0, zS.M)(II),
              function(II) {
                mS(II) || II.dailyDrop && (0, zS.q)("daily_drop_ingame_v1")
              }(II)
            }), (II => {
              console.error("Couldn't read who the in-game prompts may ask", II)
            })), II = (0, zS.A)(eI) ? 0 : II + 1,
            function(II, LI, eI, AI) {
              var XI;
              const aI = (0, zS.s)();
              if (null === aI || (0, zS.x)()) return;
              const KI = !II.isLoggedIn(),
                SI = JS.b.save_prompt_where_v1;
              if (aI.signIn && KI && "hud_chip" === SI && LI >= 3e5 && !(0, zS.d)() && (0, zS.f)("signIn", "hud")) return void(0, zS.P)(!0);
              if (KI && mS(aI)) return;
              if (!eI) return;
              const fI = II.dailyDrop;
              if (null !== fI && aI.dailyDrop && "toast" === JS.b.daily_drop_ingame_v1 && LI >= 18e4 && "ready" === (null === (XI = (0, pS.k)(fI, AI)) || void 0 === XI ? void 0 : XI.kind) && dI.g.getItem(wS) !== fI.collected.length && (0, zS.m)()) return dI.g.setItem(wS, fI.collected.length), (0, pS.q)("daily_drop.shown", "toast"), void fS.i.showInGamePrompt("dailyDrop");
              if (LI < 6e5) return;
              const GI = aI.signIn && KI && (0, BS.e)("signIn");
              GI && (0, zS.q)("save_prompt_where_v1"), GI && "in_game" === SI && (0, zS.f)("signIn", "in_game") ? fS.i.showInGamePrompt("signIn") : aI.appDownload && !GI && ((0, zS.q)("app_prompt_ingame_v1"), "in_game" === JS.b.app_prompt_ingame_v1 && (0, zS.f)("appDownload", "in_game") && fS.i.showInGamePrompt("appDownload"))
            }(LI.current, AI, II >= 2, eI)
        }), 1e3);
        return () => {
          clearInterval(eI)
        }
      }), []), (0, aI.useEffect)((() => (0, CS.e)()), []);
      const [XI, KI] = (0, aI.useState)(zS.D);
      return (0, aI.useEffect)((() => (KI((0, zS.D)()), (0, zS.G)((() => {
        KI((0, zS.D)())
      })))), []), !XI || II.isLoggedIn() ? null : (0, yI.jsx)(WS, {})
    }

    function sS(II) {
      const LI = (0, aI.useRef)(null),
        eI = !(0, ba.g)();
      (0, aI.useEffect)((() => (0, ba.l)((() => {
        LI.current = null
      }))), []), (0, aI.useEffect)((() => {
        var AI;
        eI && null !== II && !0 === (null === (AI = LI.current) || void 0 === AI ? void 0 : AI.own) && II < LI.current.value && (0, zS.E)(Date.now()), LI.current = null === II ? null : {
          value: II,
          own: eI
        }
      }), [II, eI])
    }

    function WS() {
      const {
        t: II
      } = (0, CI.C)(), {
        menuStack: LI,
        isTouchScreen: eI
      } = (0, pI.n)(["menuStack", "isTouchScreen"]), AI = LI.length > 0;
      if (AI && eI) return null;
      const XI = (0, yI.jsxs)("div", {
        className: AI ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, yI.jsxs)(mX.k, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, zS.n)() && (0, zS.K)("prompt.accept", "hud", "signIn"), (0, dS.q)("hud")
          },
          children: [(0, yI.jsx)(NI.d, {
            name: "shield"
          }), II("savePrompt:chip")]
        }), (0, yI.jsx)(mX.W, {
          className: "SaveProgressChipClose",
          ariaLabel: II("savePrompt:close"),
          onClick: () => {
            (0, zS.K)("prompt.dismiss", "hud", "signIn"), (0, zS.P)(!1)
          },
          children: (0, yI.jsx)(NI.d, {
            name: "xmark"
          })
        })]
      });
      return AI ? (0, We.createPortal)(XI, document.body) : XI
    }
    var FS = eI(2694);
    const lS = (0, aI.memo)((function(II) {
        let {
          durationMs: LI,
          endsAtMs: eI
        } = II;
        const [, AI] = (0, aI.useReducer)((II => II + 1), 0), XI = null === eI ? LI : Math.max(eI - Date.now(), 0);
        return (0, aI.useEffect)((() => {
          if (null === eI || XI <= 0) return;
          const II = setTimeout(AI, XI - 1e3 * (Math.ceil(XI / 1e3) - 1));
          return () => {
            clearTimeout(II)
          }
        })), (0, yI.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, YI._)(XI)
        })
      })),
      nS = (0, aI.memo)((function() {
        const II = (0, qI.m)("localEffects");
        return (0, yI.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(II).map((II => {
            let [LI, {
              icon: eI,
              displayName: AI,
              durationMs: XI,
              endsAtMs: aI,
              level: KI
            }] = II;
            return (0, yI.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, yI.jsx)(FS.c, {
                icon: eI,
                className: "EffectInfoIcon"
              }), (0, yI.jsxs)("div", {
                className: SI()("EffectInfoRightSide", {
                  Untimed: null === XI
                }),
                children: [(0, yI.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, yI.jsx)(uI.b, {
                    text: null !== AI && void 0 !== AI ? AI : LI,
                    className: "EffectInfoName SmallTextBold"
                  }), KI > 1 && (0, yI.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, YI.G)(KI)
                  })]
                }), null !== XI && (0, yI.jsx)(lS, {
                  durationMs: XI,
                  endsAtMs: aI
                })]
              })]
            }, LI)
          })), (0, yI.jsx)(cX.d, {
            placement: "bottomLeft"
          })]
        })
      }));
    var DS = eI(2798),
      OS = eI(6834);

    function MS(II) {
      let {
        className: LI,
        style: eI,
        vw: AI,
        maxPx: XI,
        children: aI
      } = II;
      console.assert("number" === typeof AI && "number" === typeof XI, "vw and maxPx passed to Text must be numbers");
      const KI = window.innerWidth * (AI / 100) > XI ? `${XI}px` : `${AI}vw`;
      return (0, yI.jsx)("div", {
        className: LI,
        style: {
          ...eI,
          fontSize: KI
        },
        children: aI
      })
    }
    var NS = eI(42426);

    function ZS(II) {
      let {
        tasks: LI,
        lastDisplayedTasks: eI
      } = II;
      return (0, yI.jsx)(yI.Fragment, {
        children: Object.keys(LI).map((II => (0, yI.jsx)(jS, {
          task: LI[II],
          lastDisplayedAs: eI[II]
        }, LI[II].text)))
      })
    }

    function jS(II) {
      let {
        task: LI,
        lastDisplayedAs: eI
      } = II;
      const [AI, XI] = (0, aI.useState)(null !== eI && void 0 !== eI && eI.progress ? eI.progress / LI.goal : 0), [KI, SI] = (0, aI.useState)(!1), [fI, GI] = (0, aI.useState)(LI.claimed || !1);
      return (0, aI.useEffect)((() => {
        XI(LI.progress / LI.goal)
      }), [LI.progress, LI.goal]), fI ? null : (0, yI.jsxs)("div", {
        className: "Task",
        children: [(0, yI.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, yI.jsx)(MS, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: LI.text
          })
        }), LI.progress < LI.goal ? (0, yI.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== AI ? (0, yI.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * AI + "%"
            }
          }) : null, (0, yI.jsx)("div", {
            className: "TaskProgressText",
            children: `${LI.progress}/${LI.goal}`
          })]
        }) : (0, yI.jsx)(mX.k, {
          className: "ClaimRewardButton",
          onClick: () => {
            SI(!0)
          },
          children: (0, yI.jsx)(MS, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), KI ? (0, yI.jsx)(QS, {
          task: LI,
          close: () => {
            LI.claimed = !0, GI(!0), SI(!1)
          }
        }) : null]
      })
    }

    function QS(II) {
      let {
        task: LI,
        close: eI
      } = II;
      const [AI, XI] = (0, aI.useState)({}), [KI, SI] = (0, aI.useState)("closed");
      (0, aI.useEffect)((() => {
        let II;
        return "animStart" === KI && (II = setTimeout((() => {
          SI("animEnd")
        }), 700)), () => {
          clearTimeout(II)
        }
      }), [KI]), (0, NS.b)((() => {
        vI.gameBridge.send("completeTask", LI.text)
      }));
      const fI = (0, zI.j)("currencyAmounts");
      return (0, yI.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === KI)
            if (0 === LI.rewards.length) eI(), vI.gameBridge.send("completeTask", LI.text);
            else {
              const II = {
                ...FX.c.get("currencyAmounts")
              };
              for (const LI in AI) II[LI] = {
                ...II[LI],
                amount: II[LI].amount + AI[LI]
              };
              FX.c.apply({
                currencyAmounts: II
              }), SI("closed")
            }
          else "closed" === KI && (XI(LI.rewards.pop()), SI("animStart"))
        },
        children: [(0, yI.jsx)("img", {
          className: "Chest",
          alt: "closed" !== KI ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==KI?"open":"closed"}.png`
        }), (0, yI.jsx)("div", {
          className: "Rewards",
          children: "closed" !== KI ? Object.keys(AI).map((II => {
            const LI = null === fI || void 0 === fI ? void 0 : fI[II];
            return !LI || LI.hidden ? null : (0, yI.jsxs)("div", {
              className: "Reward",
              children: [(0, yI.jsx)(NI.d, {
                name: LI.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: LI.iconColour
                }
              }), (0, yI.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === KI ? 0 : AI[II]
              })]
            }, II)
          })) : null
        }), "animStart" === KI ? (0, yI.jsx)(iS, {}) : null, (0, yI.jsx)("div", {
          className: "ChestsLeft",
          children: LI.rewards.length
        })]
      })
    }

    function iS() {
      const [II, LI] = (0, aI.useState)(0);
      (0, aI.useEffect)((() => {
        LI(1)
      }), []);
      return (0, yI.jsx)(yI.Fragment, {
        children: Array.from({
          length: 40
        }).map(((LI, eI) => (0, yI.jsx)(NI.d, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * II * Math.cos(eI / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * II * Math.sin(eI / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === II ? 1 : 0
          }
        }, eI)))
      })
    }

    function VS() {
      setTimeout((() => {
        const II = new Image,
          LI = new Image;
        II.src = "/textures/miscImages/Treasure Chest open.png", LI.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    pI.e.get("requiredLibrariesLoaded") ? VS() : HI.i.subscribe("requiredLibrariesLoaded", VS);
    var ES = eI(5136),
      xS = eI(1864);

    function YS(II) {
      var LI, eI;
      let {
        byId: AI,
        localId: XI
      } = II;
      return null === XI ? null : null !== (LI = null === (eI = AI[XI]) || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : null
    }

    function rS(II) {
      let {
        lbStats: LI,
        storedState: eI = {}
      } = II;
      const {
        userContext: AI
      } = (0, EX.d)(), XI = (0, qI.i)("players", YS), [KI, SI] = (0, aI.useState)(eI.selectedCat || (null === LI || void 0 === LI ? void 0 : LI[0]) || null), [fI, TI] = (0, aI.useState)(eI.selectedTimeframe || "Today"), [HI, cI] = (0, aI.useState)(null);
      (0, aI.useEffect)((() => {
        null === KI && null !== LI && LI.length > 0 && SI(LI[0])
      }), [LI, KI]);
      const [JI, BI] = (0, aI.useState)(eI.seeingTop || !1), [hI, pI] = (0, aI.useState)(!1), zI = (0, aI.useRef)(null), dI = (0, aI.useCallback)((() => {
        null !== KI && null !== fI && (zI.current = {
          category: KI.value,
          timeframe: fI,
          seeTop: JI
        }, vI.gameBridge.send("requestLeaderboard", {
          category: KI.value,
          timeframe: fI,
          seeTop: JI
        }), wI(!0), WI && FI(null))
      }), [KI, fI, eI, JI]);
      (0, aI.useEffect)((() => {
        dI(), eI.selectedCat = KI, eI.selectedTimeframe = fI, eI.seeingTop = JI
      }), [KI, fI, eI, JI, dI]), (0, aI.useEffect)((() => {
        if ((null === HI || void 0 === HI ? void 0 : HI.length) > 0)
          if (JI) JI && pI(null === mI(HI));
          else {
            for (const II of HI)
              if (1 === II.place) return void pI(!1);
            pI(!0)
          }
      }), [HI, JI]), (0, GI.i)("leaderboardResponse", (II => {
        let {
          category: LI,
          timeframe: eI,
          seeTop: AI,
          data: XI
        } = II;
        const aI = zI.current;
        LI === (null === aI || void 0 === aI ? void 0 : aI.category) && eI === aI.timeframe && AI === aI.seeTop && (cI(XI), wI(!1))
      }));
      const [CI, wI] = (0, aI.useState)(!0);

      function mI(II) {
        const LI = YS(vI.gameBridge.latest("players"));
        for (let eI = 0; eI < II.length; eI++)
          if (II[eI].name === LI) return II[eI].place;
        return null
      }
      const [UI, sI] = (0, aI.useState)(!1), [WI, FI] = (0, aI.useState)(null);
      return (0, aI.useEffect)((() => {
        if (HI && !UI) {
          const II = mI(HI);
          null !== II && II < (eI.lastSeenPlayerPlace || 0) && FI(eI.lastSeenPlayerPlace - II), sI(!0)
        }
      }), [HI, eI, UI]), (0, aI.useEffect)((() => () => {
        (null === HI || void 0 === HI ? void 0 : HI.length) > 0 && (eI.lastSeenPlayerPlace = mI(HI))
      }), [HI, eI]), AI.isLoggedIn() ? (0, yI.jsxs)(yI.Fragment, {
        children: [(0, yI.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, yI.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, yI.jsx)(ES.c, {
              options: LI,
              value: KI,
              onChange: II => {
                SI(II)
              }
            })
          }), (0, yI.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, yI.jsx)(ES.c, {
              options: YI.Cc,
              value: fI,
              onChange: II => {
                TI(II.label)
              }
            })
          }), hI ? (0, yI.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              BI(!JI)
            },
            children: JI ? "See Yourself" : "See Top"
          }) : null]
        }), (0, yI.jsx)("div", {
          className: "LBTableWrapper",
          children: CI ? (0, yI.jsx)("div", {
            className: "LoaderContainer",
            children: (0, yI.jsx)(xS.e, {})
          }) : null === WI ? (0, yI.jsxs)("table", {
            className: "LBTable",
            children: [(0, yI.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, yI.jsxs)("tr", {
                children: [(0, yI.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, yI.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, yI.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: KI.label.toUpperCase()
                })]
              })
            }), (0, yI.jsx)("tbody", {
              children: HI.map((II => (0, yI.jsxs)("tr", {
                className: "LBTableTR " + (II.name === XI ? "LBTableTRYou" : ""),
                children: [(0, yI.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${II.place}`
                }), (0, yI.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, yI.jsx)(uI.b, {
                    text: [{
                      entityName: II.name
                    }]
                  })
                }), (0, yI.jsx)("td", {
                  className: "LBTableTD",
                  children: II.stat
                })]
              }, II.place)))
            })]
          }) : (0, yI.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              FI(null)
            },
            children: (0, yI.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, yI.jsx)("div", {
                className: "TriangleUp"
              }), (0, yI.jsx)("div", {
                className: "LBIncreaseText",
                children: `${WI} Place${WI>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, yI.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, yI.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, yI.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var RS = eI(4315);
    const qS = (0, aI.memo)((function(II) {
      let {
        show: LI,
        onClose: eI
      } = II;
      (0, sI.e)();
      const AI = (0, zI.j)("_tasks"),
        XI = (0, zI.j)("_availableLeaderboards"),
        [KI, SI] = (0, aI.useState)({});
      AI && Object.keys(AI).length > 0 && 0 === Object.keys(KI).length && SI(AI);
      const [fI] = (0, aI.useState)({
        tasks: {},
        leaderboard: {}
      }), GI = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!AI && Object.keys(AI).length > 0,
          content: (0, yI.jsx)(ZS, {
            tasks: AI,
            lastDisplayedTasks: KI
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === XI || void 0 === XI ? void 0 : XI.length) > 0,
          content: (0, yI.jsx)(rS, {
            lbStats: XI,
            storedState: fI.leaderboard
          })
        }
      };

      function uI() {
        for (const II in GI)
          if (GI[II].getIsDefined()) return II;
        return null
      }
      const [TI, HI] = (0, aI.useState)(uI());

      function vI() {
        SI({
          ...AI
        }), eI()
      }(0, aI.useEffect)((() => {
        TI || HI(uI())
      }), [uI()]), (0, OS.c)(!0, TI && LI), (0, aI.useEffect)((() => {
        LI && !TI && (console.log("CLOSE"), vI())
      }), [LI, TI]);
      const [cI, JI] = (0, aI.useState)(!1);
      return (0, aI.useEffect)((() => {
        LI && TI && !cI && JI(!0)
      }), [LI, cI, TI]), (0, aI.useEffect)((() => {
        !cI && AI && "tasks" !== TI && HI("tasks")
      }), [cI, AI, TI]), (0, yI.jsx)(yI.Fragment, {
        children: TI ? (0, yI.jsx)(sX.b, {
          className: "RetentionFeaturesWrapper",
          show: LI,
          children: (0, yI.jsxs)(zX.b, {
            close: vI,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, yI.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, yI.jsx)(gS, {}), (0, yI.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, yI.jsx)(tS, {
                  setCategory: HI,
                  menuCategories: GI,
                  selectedCat: TI
                }), (0, yI.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: GI[TI].content
                })]
              })]
            }), (0, yI.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: Ae.featureFlags.useDiscord && (0, yI.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, yI.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, yI.jsx)(PS, {
                    tasks: AI
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function tS(II) {
      let {
        selectedCat: LI,
        setCategory: eI,
        menuCategories: AI
      } = II;
      return (0, yI.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(AI).map((II => AI[II].getIsDefined() ? (0, yI.jsx)(CX.b, {
          level: 2,
          className: "MenuHeaderCategory " + (II === LI ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            eI(II)
          },
          children: AI[II].Title
        }, II) : null))
      })
    }

    function gS() {
      const II = (0, zI.j)("currencyAmounts");
      return (0, yI.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== II && void 0 !== II ? II : {}).map((LI => {
          const eI = II[LI];
          return eI.hidden ? null : (0, yI.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, yI.jsx)(NI.d, {
              name: eI.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: eI.iconColour
              }
            }), (0, yI.jsx)("div", {
              className: "UiCurrencyAmount",
              children: eI.amount
            })]
          }, LI)
        }))
      })
    }

    function PS(II) {
      let {
        tasks: LI
      } = II;
      return (0, yI.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          dI.g.setItem("DiscordPressed", !0), vI.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, RS.c)("discord_visit"), "joinDiscord" in LI && HI.i.zy("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, yI.jsx)(NI.d, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, yI.jsx)(DS.e, {})]
      })
    }
    var bS = eI(39065),
      kS = eI(6925),
      oS = eI(707),
      If = eI(1473),
      Lf = eI(1745),
      ef = eI(5416),
      Af = eI(2994),
      Xf = eI(3072),
      af = eI(2602),
      Kf = eI(1509),
      Sf = eI(42428),
      ff = eI(42437),
      Gf = eI(42443);

    function uf() {
      return (0, yI.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((II, LI) => (0, yI.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, yI.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, yI.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, yI.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, yI.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, yI.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, LI)))
      })
    }
    var yf = eI(42445),
      Tf = eI(42452),
      Hf = eI(5290);

    function vf(II) {
      let {
        playersHere: LI,
        exclude: eI,
        fn: AI
      } = II;
      const {
        t: XI
      } = (0, CI.C)(), KI = (0, Hf.j)(Hf.h), [SI, fI] = (0, aI.useState)([]), GI = [], uI = (II, LI) => {
        const AI = [...eI, ...GI.map((II => II.player.name))];
        GI.length < 3 && !(0, ff.l)(AI, II.name) && GI.push({
          player: II,
          status: LI
        })
      };
      for (const aI of LI) uI((0, Tf.l)(aI.name, aI.cosmetics, aI.ranks), XI("worldSocial:inThisWorld"));
      if ("loaded" === KI.state.status)
        for (const aI of KI.state.recentPlayers) aI.preview.name && !aI.preview.isError && uI({
          ...aI.preview,
          location: {
            status: "offline"
          }
        }, XI("worldSocial:playedWithYou"));
      const TI = II => {
        fI((LI => [...LI, II])), AI(II).finally((() => {
          fI((LI => LI.filter((LI => LI !== II))))
        }))
      };
      return (0, yI.jsx)(yI.Fragment, {
        children: GI.map(((II, LI) => {
          let {
            player: eI,
            status: AI
          } = II;
          return (0, yI.jsx)(Tf.i, {
            zIndex: GI.length - LI,
            player: eI,
            status: AI,
            onSendFriendRequest: () => {
              TI(eI.name)
            },
            actions: (0, yI.jsx)(Lf.c, {
              tooltipInner: (0, yI.jsx)(yI.Fragment, {
                children: XI("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, yI.jsx)(mX.f, {
                className: "FriendRequestButton",
                disabled: SI.includes(eI.name),
                ariaLabel: `${XI("recentPlayers:addFriend")} ${eI.name}`,
                onClick: () => {
                  TI(eI.name)
                },
                children: (0, yI.jsx)(NI.d, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${eI.name}`)
        }))
      })
    }
    var Jf = eI(42467),
      Bf = eI(3006),
      hf = eI(424),
      pf = eI(6908);
    const zf = ["auto", "auto_existing"];

    function df(II) {
      return zf.includes(II)
    }

    function Cf(II, LI) {
      const eI = (0, hf.cb)(II);
      return null !== LI && (0, hf.cb)(LI) === eI || (0, pf.e)().some((II => (0, hf.cb)(II.name) === eI))
    }
    const wf = new Set;

    function mf(II) {
      return `worldSocialSeen:${II}`
    }

    function Uf(II) {
      return !II || wf.has(II) || !0 === dI.g.getItem(mf(II))
    }

    function sf(II) {
      II && !wf.has(II) && (wf.add(II), dI.g.setItem(mf(II), !0))
    }
    var Wf = eI(4137),
      Ff = eI(4146);

    function lf(II) {
      let {
        show: LI,
        onClose: eI,
        opener: AI
      } = II;
      const {
        lobbyName: KI,
        shownLobbyName: SI
      } = (0, qI.m)("connectedGame");
      return (0, aI.useEffect)((() => {
        LI && (0, XI.reportAnalyticsClick)({
          id: "world_social.open",
          value: AI
        })
      }), [LI]), (0, yI.jsx)(zX.b, {
        show: LI && null !== KI,
        close: eI,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== AI,
        children: LI && null !== KI && (0, yI.jsx)(nf, {
          lobbyName: KI,
          worldCode: null !== SI && void 0 !== SI ? SI : KI,
          onClose: eI
        }, KI)
      })
    }

    function nf(II) {
      var LI;
      let {
        lobbyName: eI,
        worldCode: AI,
        onClose: KI
      } = II;
      const {
        t: SI
      } = (0, CI.C)(), fI = (0, aI.useRef)(null), {
        settings: GI,
        unconfirmed: uI,
        loading: TI,
        change: HI,
        retry: vI
      } = (0, Sf.g)(eI), cI = (0, SS.i)(), JI = (0, qI.m)("players"), BI = (0, qI.m)("hiddenPlayerNames"), [hI, pI] = (0, aI.useState)([]), [zI, dI] = (0, aI.useState)([]), [wI, mI] = (0, aI.useState)(!1), UI = (0, Wf.c)(), sI = (0, aI.useMemo)((() => {
        var II, LI;
        const eI = null === JI.localId ? null : null !== (II = null === (LI = JI.byId[JI.localId]) || void 0 === LI ? void 0 : LI.name) && void 0 !== II ? II : null;
        return JI.ids.flatMap((II => {
          const LI = JI.byId[II];
          return null !== LI && void 0 !== LI && LI.name && LI.name !== eI ? [{
            name: LI.name,
            cosmetics: LI.cosmetics,
            ranks: LI.ranks
          }] : []
        }))
      }), [JI]), WI = (0, aI.useMemo)((() => (0, ff.h)(cI.friends, eI, sI.map((II => II.name)))), [cI.friends, eI, sI]), FI = Ae.featureFlags.canSeeRealPlayerNames ? sI.filter((II => null === (0, Kf.d)(II.name, BI))) : [], lI = null !== GI && void 0 !== GI && GI.canManage ? GI : null, nI = null !== lI, DI = null !== (LI = null === GI || void 0 === GI ? void 0 : GI.visibility) && void 0 !== LI ? LI : null, OI = "whitelist" === (null === lI || void 0 === lI ? void 0 : lI.visibility), MI = "private" === DI || "whitelist" === DI && !nI, {
        userContext: ZI
      } = (0, EX.d)();
      (0, aI.useEffect)((() => {
        nI && Cf(eI, ZI.getPersonalWorldLobbyName()) && sf(ZI.whamm)
      }), [nI, eI, ZI]);
      const jI = MI ? SI("whitelist" === DI ? "socialBar:inviteWorldManagersOnly" : nI ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        QI = null === jI;
      (0, aI.useEffect)((() => MI ? void 0 : fS.i.quietFriendAdded()), [MI]), (0, aI.useEffect)((() => fS.i.quietFriendRequests()), []);
      const iI = (0, aI.useRef)(!1);
      (0, aI.useEffect)((() => {
        const II = fI.current,
          LI = !iI.current;
        iI.current = !0;
        const eI = null === document.activeElement || document.activeElement === document.body;
        null !== II && void 0 !== II && II.contains(document.activeElement) || !LI && !eI || (0, we.g)() || null === II || void 0 === II || II.focus({
          preventScroll: !0
        })
      }), [QI]), (0, aI.useEffect)((() => {
        const II = II => {
          "Escape" !== II.key || null !== document.activeElement && document.activeElement !== document.body || KI()
        };
        return document.addEventListener("keydown", II), () => {
          document.removeEventListener("keydown", II)
        }
      }), [KI]);
      const VI = cI.loading && 0 === cI.friends.length,
        EI = cI.friends.flatMap((II => II.name ? [II.name] : [])),
        xI = hI.filter((II => !(0, ff.l)(EI, II))),
        YI = WI.length + 3,
        rI = xI.length + YI,
        RI = wI ? cI.requests : cI.requests.slice(0, 1),
        tI = async function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const eI of (0, ff.n)(II, kS.A)) {
            if (!await HI({
                whitelistAdd: eI
              }, (II => (0, ff.v)(II, eI, !0)), {
                quiet: LI
              })) return !1
          }
          return !0
        }, gI = II => {
          if (OI && lI) return {
            on: (0, ff.l)(lI.whitelist, II),
            onChange: LI => {
              (0, XI.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: LI ? "on" : "off"
              }), HI(LI ? {
                whitelistAdd: [II]
              } : {
                whitelistRemove: II
              }, (eI => (0, ff.v)(eI, [II], LI)))
            }
          }
        }, PI = async (II, LI) => {
          (0, XI.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: LI
          });
          const eI = await (0, Xf.g)(II, "world_social");
          return (0, Xf.e)(eI, II, {
            announceSent: !1
          }), "failed" !== eI.kind && ("sent" === eI.kind && pI((LI => (0, ff.l)(LI, II) ? LI : [...LI, II])), OI && await tI([II]), !0)
        };
      return (0, yI.jsxs)(CX.b, {
        level: 3,
        surface: "panel",
        ref: fI,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: II => {
          II.target === II.currentTarget && " " === II.key && II.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, yI.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, yI.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: SI("worldSocial:title")
          }), (0, yI.jsx)(mX.i, {
            className: "WorldSocialClose",
            onClick: KI
          })]
        }), (0, yI.jsx)(Gf.c, {
          worldCode: AI,
          message: jI,
          discordInvite: (0, OX.isDiscordClient)(),
          pending: uI
        }), null === GI && !TI && (0, yI.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: vI,
          children: SI("worldSocial:loadFailed")
        }), nI && null !== DI && (0, yI.jsx)(yf.b, {
          visibility: DI,
          onPick: II => {
            (async II => {
              if (II === DI) return;
              (0, XI.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: II
              });
              const LI = [...Bf.g.getRecentlyInvited(eI), ...zI],
                AI = "whitelist" === II && GI ? (0, ff.g)(WI, LI, GI.whitelist) : [];
              await HI({
                setVisibility: II
              }, (LI => ({
                ...LI,
                visibility: II
              }))) && await tI(AI)
            })(II)
          }
        }), cI.requests.length > 0 && (0, yI.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, yI.jsx)(ef.e, {
            label: (0, yI.jsxs)(yI.Fragment, {
              children: [(0, yI.jsx)(NI.d, {
                name: af.f
              }), " ", SI("socialBar:requests")]
            }),
            meta: (0, yI.jsxs)(yI.Fragment, {
              children: [cI.requests.length, cI.requests.length === If.w && (0, yI.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: SI("socialBar:limitReached")
              }), !wI && cI.requests.length > 1 && (0, yI.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  mI(!0)
                },
                children: SI("worldSocial:moreRequests", {
                  count: cI.requests.length - 1
                })
              })]
            })
          }), (0, yI.jsx)("div", {
            className: "PlayerRows",
            children: RI.map(((II, LI) => (0, yI.jsx)(Tf.i, {
              zIndex: RI.length - LI,
              player: II,
              actions: (0, yI.jsxs)(yI.Fragment, {
                children: [(0, yI.jsx)(Lf.c, {
                  tooltipInner: (0, yI.jsx)(yI.Fragment, {
                    children: SI("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, yI.jsx)(mX.f, {
                    className: "FriendRequestButton",
                    ariaLabel: `${SI("general:accept")} ${II.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Xf.f)(II.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, yI.jsx)(NI.d, {
                      name: "check"
                    })
                  })
                }), (0, yI.jsx)(Lf.c, {
                  tooltipInner: (0, yI.jsx)(yI.Fragment, {
                    children: SI("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, yI.jsx)(mX.g, {
                    className: "FriendRequestButton",
                    ariaLabel: `${SI("general:decline")} ${II.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Xf.f)(II.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, yI.jsx)(NI.d, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${II.name}`)))
          })]
        }), (0, yI.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, yI.jsx)(ef.e, {
            label: (0, yI.jsxs)(yI.Fragment, {
              children: [(0, yI.jsx)(NI.d, {
                name: af.b
              }), " ", SI("socialBar:friends")]
            }),
            meta: cI.loaded && !MI ? cI.friends.length : void 0
          }), (0, yI.jsx)(Jf.d, {
            label: SI("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: SI("worldSocial:addFriendPlaceholder"),
            onSubmit: async II => await PI(II, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), VI && (0, yI.jsx)(uf, {}), !VI && (0, yI.jsxs)(yI.Fragment, {
            children: [(0, yI.jsxs)("div", {
              className: "PlayerRows",
              children: [xI.map(((II, LI) => (0, yI.jsx)(Tf.i, {
                zIndex: rI - LI,
                player: (0, Tf.l)(II, null),
                status: SI("worldSocial:requestSent"),
                gy: gI(II)
              }, `request:${II}`))), !MI && WI.map(((II, LI) => (0, yI.jsx)(Tf.e, {
                zIndex: YI - LI,
                row: II,
                gy: gI(II.friend.name),
                canInvite: (0, ff.c)(GI) && "here" !== II.place,
                pending: uI,
                invited: zI.includes(II.friend.name),
                onInvite: () => {
                  (async II => {
                    (0, XI.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const LI = () => {
                      dI((LI => LI.filter((LI => LI !== II))))
                    };
                    dI((LI => [...LI, II]));
                    const AI = (0, ff.r)(GI, II);
                    if ("none" !== AI) {
                      const eI = tI([II], "quiet" === AI);
                      if ("required" === AI && !await eI) return void LI()
                    }
                    await (0, Af.j)(II, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (Bf.g.record(eI, II), setTimeout(LI, oS.A)) : LI()
                  })(II.friend.name)
                }
              }, II.friend.name))), cI.loaded && 0 === cI.friends.length && (0, yI.jsx)(vf, {
                playersHere: FI,
                exclude: hI,
                fn: II => PI(II, "suggestion")
              })]
            }), OI && cI.loaded && 0 === cI.friends.length && 0 === xI.length && (0, yI.jsx)("div", {
              className: "WorldSocialEmpty",
              children: SI("worldSocial:whitelistNoFriends")
            })]
          })]
        }), UI && (0, yI.jsxs)(mX.W, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, Ff.e)({
              page: "players",
              source: "invite_popup"
            }), KI()
          },
          children: [(0, yI.jsx)(NI.d, {
            name: "users-gear"
          }), " ", SI("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var Df = eI(4170);

    function Of(II) {
      let {
        show: LI,
        onClose: eI,
        option: AI
      } = II;
      const XI = (0, qI.i)("connectedGame", (II => (0, Df.e)(II) ? II.lobbyName : null));
      return function(II) {
        const {
          gameEntrySource: LI,
          loadingOverlayVisible: eI
        } = (0, pI.n)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: AI
        } = (0, EX.d)(), XI = (0, qI.m)("localPlayerAlive"), KI = (0, qI.i)("players", (II => null !== II.localId && void 0 !== II.byId[II.localId])), SI = (0, JI.n)(), fI = (0, aI.useRef)(null), GI = (0, aI.useRef)(null), uI = "worldCreation" === LI, yI = AI.whamm, TI = AI.getPersonalWorldLobbyName();
        (0, aI.useEffect)((() => {
          var LI;
          null !== II && (null === (LI = GI.current) || void 0 === LI ? void 0 : LI.lobbyName) !== II && null !== jf(II, uI, yI, TI) && (GI.current = (0, Sf.e)(II))
        }), [uI, II, yI, TI]), (0, aI.useEffect)((() => {
          if (null !== II && (!eI && XI && KI)) return SI.whenShown((() => {
            var LI;
            const eI = fI.current === II ? null : jf(II, uI, yI, TI);
            if (null === eI) return;
            const AI = (null === (LI = GI.current) || void 0 === LI ? void 0 : LI.lobbyName) === II ? GI.current : (0, Sf.e)(II);
            GI.current = null, fI.current = II,
              function(II, LI, eI, AI) {
                const {
                  lobbyName: XI
                } = II, aI = () => {
                  ! function(II, LI) {
                    if (!Yf()) return void LI(!0);
                    const eI = performance.now() + Ef;
                    let AI = 0;
                    const XI = () => {
                      AI = Yf() ? 0 : AI + 1, AI >= 2 ? LI(!0) : !xf(II) || performance.now() > eI ? LI(!1) : setTimeout(XI, Vf)
                    };
                    setTimeout(XI, Vf)
                  }(XI, (aI => {
                    var KI;
                    AI();
                    const SI = "auto_existing" === LI && Uf(eI);
                    aI && xf(XI) && !Nf(XI) && !SI && (Qf(II) ? Zf(XI) : (Zf(XI), sf(eI), (0, Sf.c)(II), GL.h.toggleDialog("inviteLink", LI), "inviteLink" !== (null === (KI = GL.h.topDialog()) || void 0 === KI ? void 0 : KI.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === LI && !Qf(II)) return void aI();
                II.response.then((II => {
                  if (!("error" in II)) return II.settings.canManage ? void aI() : (Zf(XI), void AI());
                  AI()
                }))
              }(AI, eI, yI, (() => {
                fI.current === II && (fI.current = null)
              }))
          }))
        }), [SI, uI, eI, II, XI, KI, yI, TI])
      }(XI), (0, aI.useEffect)((() => {
        LI && null !== XI && Zf(XI)
      }), [LI, XI]), null !== XI ? (0, yI.jsx)(lf, {
        show: LI,
        onClose: eI,
        opener: df(AI) ? AI : "icon"
      }) : (0, yI.jsx)(bS.b, {
        show: LI,
        onClose: eI
      })
    }
    const Mf = new Set;

    function Nf(II) {
      return Mf.has(II) || !!dI.j.getItem(`worldSocialShown:${II}`)
    }

    function Zf(II) {
      Mf.add(II), dI.j.setItem(`worldSocialShown:${II}`, !0)
    }

    function jf(II, LI, eI, AI) {
      return Nf(II) ? null : function(II) {
        let {
          justMade: LI,
          playerId: eI,
          lobbyName: AI,
          personalWorld: XI
        } = II;
        return LI ? "auto" : !Uf(eI) && Cf(AI, XI) ? "auto_existing" : null
      }({
        justMade: LI,
        playerId: eI,
        lobbyName: II,
        personalWorld: AI
      })
    }

    function Qf(II) {
      let {
        answer: LI
      } = II;
      return null !== LI && "settings" in LI && !LI.settings.canManage
    }
    const Vf = 500,
      Ef = 3e4;

    function xf(II) {
      return "inGame" === pI.e.get("gameState") && vI.gameBridge.latest("connectedGame").lobbyName === II
    }

    function Yf() {
      return (0, we.g)() || pI.e.get("loadingOverlayVisible") || (0, ae.x)()
    }
    var rf = eI(41590),
      Rf = eI(5989),
      qf = eI(2502),
      tf = eI(5982);

    function gf(II, LI, eI) {
      return tf.b.overridesTexture(II) ? tf.b.getTexture(II, LI).url : eI
    }
    var Pf = eI(13990);
    const bf = (II, LI) => {
        (0, aI.useEffect)((() => {
          setTimeout((() => {
            II && II.current && II.current.focus()
          }), 1)
        }), [LI])
      },
      kf = (0, aI.memo)((function(II) {
        let {
          isInputActive: LI,
          onClose: eI,
          onChange: AI,
          textAreaRef: XI,
          fontSize: aI,
          lineHeight: KI,
          currText: SI
        } = II;
        return (0, yI.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, yI.jsx)("img", {
            src: gf("board_full", Rf.c.BLOCK, Pf),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, yI.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: SI,
            ref: XI,
            style: {
              fontSize: `${aI}rem`,
              lineHeight: `${KI}rem`
            },
            onKeyDown: II => {
              "Escape" !== II.key && (II.stopPropagation(), "Tab" === II.key && function(II) {
                II.preventDefault();
                const LI = II.target,
                  {
                    value: eI
                  } = LI;
                let AI = LI.selectionStart,
                  XI = LI.selectionEnd,
                  aI = eI.slice(AI, XI);
                if (!aI.includes("\n") && !II.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; AI > 0 && "\n" !== eI[AI - 1];) AI--;
                const KI = "\n" === eI[XI - 1];
                KI && XI--;
                aI = eI.slice(AI, XI);
                const SI = aI.split("\n").map((LI => II.shiftKey ? LI.replace(/^\t/, "") : "\t" + LI)).join("\n");
                if (II.shiftKey && eI.slice(AI, XI) === SI) return;
                let {
                  selectionStart: fI
                } = LI;
                LI.setSelectionRange(AI, XI), fI > AI && (!II.shiftKey || "\t" === aI[0]) && (fI += II.shiftKey ? -1 : 1);
                XI = AI + SI.length + (KI ? 1 : 0), document.execCommand("insertText", !1, SI), LI.setSelectionRange(fI, XI)
              }(II), (0, qf.u)(II.code) && eI())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: AI
          })]
        })
      }));

    function of(II) {
      return 1.3 * II
    }
    const IG = (0, aI.memo)((function(II) {
        let {
          show: LI,
          onOpen: eI,
          onClose: AI
        } = II;
        const [XI, KI] = (0, aI.useState)(null), [SI, fI] = (0, aI.useState)(""), [GI, uI] = (0, aI.useState)(0), [TI, HI] = (0, aI.useState)(null), [cI, JI] = (0, aI.useState)({
          text: "",
          textSize: 0
        }), BI = (II, LI) => TI ? (0, rf.p)(II, LI, TI.width, TI.height) : (0, rf.l)(II, LI), hI = II => {
          fI(BI(SI, II)), uI(II), dI.g.setItem("lastBoardTextSize", II)
        }, pI = () => {
          AI(), TI && SI === cI.text && GI === cI.textSize || vI.gameBridge.send("writeOnBoard", {
            pos: XI,
            text: SI,
            Cf: (0, rf.x)(cI.text),
            textSize: GI
          })
        };
        (0, qI.c)("boardEditRequested", (II => {
          var XI, aI;
          if (!Ae.featureFlags.canSeePlayerWrittenText) return;
          if (null === II) return KI(null), void(LI && AI());
          const {
            pos: SI,
            noticeboardSpan: GI,
            text: yI
          } = II;
          KI(SI), HI(GI), fI(yI);
          const TI = null !== (XI = null !== (aI = II.textSize) && void 0 !== aI ? aI : dI.g.getItem("lastBoardTextSize")) && void 0 !== XI ? XI : 0;
          uI(TI), JI({
            text: yI,
            textSize: TI
          }), dI.g.setItem("lastBoardTextSize", TI), eI()
        }));
        const zI = (0, aI.useRef)(null);
        bf(zI, LI), (0, Ke.u)(zI, {
          kind: "sign",
          submit: pI
        });
        const CI = function(II, LI) {
            const eI = rf.e[II];
            if (!LI) return eI.uiFontSize;
            const {
              numLines: AI,
              charsPerLine: XI
            } = (0, rf.C)(LI.width, LI.height, II);
            return eI.uiFontSize * Math.min(eI.charsPerLine / XI, eI.numLines / AI)
          }(GI, TI),
          wI = of(CI);
        return (0, yI.jsxs)(zX.b, {
          className: "WriteOnBoardBg",
          close: pI,
          escDoesExit: !0,
          show: LI,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, yI.jsx)(kf, {
            isInputActive: () => LI,
            onClose: pI,
            onChange: II => {
              fI(BI(II.target.value, GI))
            },
            textAreaRef: zI,
            fontSize: CI,
            lineHeight: wI,
            currText: SI
          }), (0, yI.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, yI.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, yI.jsx)(mX.f, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                hI(0)
              },
              disabled: 0 === GI,
              children: "Small"
            }), (0, yI.jsx)(mX.f, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                hI(1)
              },
              disabled: 1 === GI,
              children: "Medium"
            }), (0, yI.jsx)(mX.f, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                hI(2)
              },
              disabled: 2 === GI,
              children: "Large"
            })]
          })]
        })
      })),
      LG = (0, aI.memo)((function(II) {
        let {
          show: LI,
          onOpen: eI,
          onClose: AI
        } = II;
        const [XI, KI] = (0, aI.useState)(""), SI = () => {
          AI(), vI.gameBridge.send("writeNameTag", XI)
        };
        (0, GI.i)("EditNameTag", (II => {
          Ae.featureFlags.canSeePlayerWrittenText && null !== II && (KI(II), eI())
        }));
        const fI = (0, aI.useRef)(null);
        bf(fI, LI), (0, Ke.u)(fI, {
          kind: "nameTag",
          submit: SI
        });
        const uI = rf.L.nameTag.uiFontSize,
          TI = of(uI);
        return (0, yI.jsxs)(zX.b, {
          className: "WriteOnBoardBg",
          close: SI,
          escDoesExit: !0,
          show: LI,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, yI.jsx)("div", {
            className: "NameTagTrim",
            children: (0, yI.jsx)(kf, {
              isInputActive: () => LI,
              onClose: SI,
              onChange: II => {
                const LI = II.target.value.replaceAll("\n", "");
                KI((0, rf.t)(LI, "nameTag"))
              },
              textAreaRef: fI,
              fontSize: uI,
              lineHeight: TI,
              currText: XI
            })
          }), (0, yI.jsx)(mX.f, {
            onClick: SI,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var eG = eI(757),
      AG = eI(21939);

    function XG(II, LI, eI, AI, XI) {
      const aI = (0, eG.V)(II);
      return aI[LI] = eI, {
        pages: aI,
        title: AI,
        published: XI
      }
    }
    class aG {
      constructor(II) {
        this.read = II, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(II) {
        this.clearTimer(), this.sentKey = JSON.stringify(II), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(II) {
        const LI = this.sentAt + 600 - Date.now();
        LI <= 0 ? this.sendIfChanged(II) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), LI))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(II) {
        this.clearTimer();
        const LI = JSON.stringify(II);
        this.opening || LI === this.sentKey || (this.sentKey = LI, this.sentSinceOpen = !0, this.sentAt = Date.now(), vI.gameBridge.send("writeBook", II))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const KG = (0, aI.memo)((function(II) {
      let {
        show: LI,
        onOpen: eI,
        onClose: AI
      } = II;
      const [XI, KI] = (0, aI.useState)(""), [SI, fI] = (0, aI.useState)(0), [uI, TI] = (0, aI.useState)(!1), [HI, vI] = (0, aI.useState)((0, eG.V)([])), [cI, JI] = (0, aI.useState)("Title"), [BI, hI] = (0, aI.useState)(!0), pI = () => XG(HI, SI, XI, cI, !BI), zI = (0, aI.useRef)(pI), [dI] = (0, aI.useState)((() => new aG((() => zI.current()))));
      (0, aI.useLayoutEffect)((() => {
        zI.current = pI, dI.rendered()
      })), (0, aI.useEffect)((() => {
        if (!LI) return;
        const II = () => {
            "hidden" === document.visibilityState && dI.saveNow()
          },
          eI = () => {
            dI.saveNow()
          };
        return document.addEventListener("visibilitychange", II), window.addEventListener("pagehide", eI), () => {
          document.removeEventListener("visibilitychange", II), window.removeEventListener("pagehide", eI), dI.saveNow()
        }
      }), [LI, dI]);
      (0, GI.i)("gameConnectionResumed", (() => {
        dI.resumed()
      })), (0, GI.i)("EditBook", (II => {
        let {
          pages: LI,
          title: AI,
          isPublished: XI
        } = II;
        var aI, SI;
        Ae.featureFlags.canSeePlayerWrittenText && (null !== LI ? (dI.opened(XG(LI, 0, null !== (aI = LI[0]) && void 0 !== aI ? aI : "", AI, XI)), vI(LI), KI(null !== (SI = LI[0]) && void 0 !== SI ? SI : ""), JI(AI), fI(0), TI(!1), hI(!XI), eI()) : vI((0, eG.V)([])))
      }));
      const CI = (0, aI.useRef)(null),
        wI = (0, aI.useRef)(null);
      bf(CI, LI), (0, Ke.u)(CI, {
        kind: "book"
      }), (0, Ke.u)(wI, {
        kind: "Ly"
      });
      const mI = rf.L.book.uiFontSize,
        UI = of(mI),
        sI = II => {
          uI && (HI[SI] = XI, TI(!1)), KI(HI[II]), fI(II)
        };
      return (0, yI.jsxs)(zX.b, {
        className: "WriteOnBoardBg",
        close: () => {
          dI.saveNow(), AI()
        },
        escDoesExit: !0,
        show: LI,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, yI.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, yI.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: cI,
            ref: wI,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${UI}rem`
            },
            onKeyDown: II => {
              BI && II.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: II => {
              let LI = II.target.value;
              LI = (0, rf.t)(LI, "Ly"), JI(LI)
            },
            readOnly: !BI
          }), (0, yI.jsx)("img", {
            src: gf("book_page", Rf.c.ITEM, AG),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, yI.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, yI.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: XI,
              ref: CI,
              style: {
                fontSize: `${mI}rem`,
                lineHeight: `${UI}rem`
              },
              onKeyDown: II => {
                BI && II.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: II => {
                const LI = II.target.value;
                KI((0, rf.t)(LI, "book")), TI(!0)
              },
              readOnly: !BI
            })
          })]
        }), (0, yI.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, yI.jsx)(mX.f, {
            disabled: 0 === SI,
            onClick: () => {
              sI(SI - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, yI.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, yI.jsx)(mX.f, {
            disabled: 9 === SI,
            onClick: () => {
              sI(SI + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, yI.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, yI.jsx)(mX.f, {
            onClick: () => {
              hI(!BI), dI.save({
                ...pI(),
                published: BI
              })
            },
            className: "BookNavButton",
            children: BI ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var SG = eI(4162),
      fG = eI(12544);

    function GG(II) {
      let {
        show: LI,
        buttons: eI
      } = II;
      const {
        t: AI
      } = (0, CI.C)(), XI = (0, aI.useRef)(null);
      return (0, aI.useEffect)((() => {
        var II, eI;
        const AI = LI ? (0, SG.x)() : null;
        if (!AI || !(0, PI.j)()) return;
        const aI = (0, SG.l)().findIndex((II => II.id === AI));
        (0, fG.q)(null !== (II = null === (eI = XI.current) || void 0 === eI ? void 0 : eI.children[aI]) && void 0 !== II ? II : null)
      }), [LI]), 0 === eI.length ? null : (0, yI.jsx)("div", {
        ref: XI,
        className: "ClientGameInventoryButtons",
        onPointerDown: II => {
          II.stopPropagation()
        },
        onPointerUp: II => {
          II.stopPropagation()
        },
        children: eI.map((II => {
          const LI = AI(II.labelKey);
          return (0, yI.jsxs)(mX.k, {
            className: II.className,
            disabled: II.disabled,
            onClick: () => {
              (0, SG.q)(II)
            },
            ariaLabel: II.iconOnly ? LI : void 0,
            title: II.iconOnly ? LI : void 0,
            children: [II.icon && (0, yI.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === II.icon.kind && (0, yI.jsx)(OI.b, {
                itemName: II.icon.name,
                amount: 0
              }), "image" === II.icon.kind && (0, yI.jsx)("img", {
                src: II.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === II.icon.kind && (0, yI.jsx)(NI.d, {
                name: II.icon.name
              })]
            }), !II.iconOnly && LI]
          }, II.id)
        }))
      })
    }
    var uG = eI(39378),
      yG = eI(38881),
      TG = eI(1722);
    let HG = null;
    window.setShowInventoryAdsOverride = II => {
      HG = II
    };
    const vG = 24e4;

    function cG(II) {
      var LI;
      let {
        draggedInfo: {
          name: eI,
          attributes: AI,
          amount: XI
        },
        toAddRef: aI
      } = II;
      return (0, yI.jsx)("div", {
        className: "DraggedInvenItem",
        ref: aI,
        children: (0, yI.jsx)(OI.b, {
          itemName: eI,
          amount: XI,
          enchantmentTier: null === AI || void 0 === AI || null === (LI = AI.customAttributes) || void 0 === LI ? void 0 : LI.enchantmentTier,
          bar: (0, RI.g)(AI)
        })
      })
    }

    function JG(II) {
      let {
        className: LI = "",
        displayInfo: eI,
        domRef: AI
      } = II;
      return (0, yI.jsxs)(CX.b, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${LI}`,
        ref: AI,
        children: [(0, yI.jsx)(uI.b, {
          text: (0, YI.ob)(eI.name, {
            fontStyle: eI.fontStyle
          })
        }), (0, yI.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, yI.jsx)(uI.b, {
            text: eI.desc
          })
        })]
      })
    }

    function BG(II) {
      let {
        info: LI,
        draggedInfo: eI
      } = II;
      const AI = (0, aI.useRef)(null);
      return (0, aI.useLayoutEffect)((() => {
        const II = AI.current,
          {
            left: eI,
            top: XI
          } = function(II, LI, eI, AI) {
            const XI = AI.left * eI.width / 100 + 4,
              aI = eI.width - AI.right * eI.width / 100 - 4 - LI.width,
              KI = AI.top * eI.height / 100 + 4,
              SI = eI.height - 4 - LI.height;
            return {
              left: Math.max(XI, Math.min(II.x - LI.width / 2, aI)),
              top: Math.max(KI, Math.min(II.y - 48 - LI.height, SI))
            }
          }({
            x: LI.initTouchX,
            y: LI.initTouchY
          }, {
            width: II.offsetWidth,
            height: II.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, pI.e.get("notchSize"));
        II.style.left = `${eI}px`, II.style.top = `${XI}px`
      }), [LI]), (0, yI.jsxs)(CX.b, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: AI,
        children: [(0, yI.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: eI.amount / LI.maxAmount * 100 + "%"
          }
        }), (0, yI.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [eI.amount, "/", LI.maxAmount]
        })]
      })
    }
    var hG = eI(896);
    const pG = (0, aI.memo)((function(II) {
      let {
        show: LI,
        onOpen: eI,
        onClose: AI
      } = II;
      const XI = (0, aI.useRef)({
          pos: null
        }),
        [KI, SI] = (0, aI.useState)([0, 0, 0, 0]),
        {
          userContext: fI
        } = (0, EX.d)();
      (0, qI.c)("ironChestOpenRequested", (II => {
        let {
          pos: LI,
          ownerDbId: AI,
          cachedPasskey: aI
        } = II;
        if (XI.current.pos = LI, AI !== fI.whamm) return null !== aI ? (SI(aI), void GI(aI)) : void eI();
        GI(KI)
      })), (0, qI.c)("localEffectUpdated", (II => {
        "Thief" === II && AI()
      }));
      const GI = II => {
        const {
          pos: LI
        } = XI.current;
        vI.gameBridge.send("openIronChest", {
          pos: LI,
          fS: II
        })
      };
      return (0, yI.jsx)(zX.b, {
        className: "IronChestPasskeyInputScreenOuter",
        close: AI,
        escDoesExit: !0,
        show: LI,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, yI.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, yI.jsx)(zG, {
            fS: KI,
            onPasskeyUpdated: SI,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              GI(KI)
            }
          })
        })
      })
    }));

    function zG(II) {
      let {
        className: LI = "",
        fS: eI,
        onPasskeyUpdated: AI,
        confirmText: XI,
        onConfirm: aI
      } = II;
      const {
        t: KI
      } = (0, CI.C)();
      return (0, yI.jsxs)("div", {
        className: `${LI} IronChestPasskeyInput`,
        children: [(0, yI.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: KI("ironChest:passkeyInputTitle")
        }), (0, yI.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(hG.i.ironChestPasskeyLength).fill(0).map(((II, LI) => (0, yI.jsx)(dG, {
            digit: eI[LI],
            onPasskeyDigitUpdated: II => {
              const XI = [...eI];
              XI[LI] = II, AI(XI)
            }
          }, LI)))
        }), (0, yI.jsx)(mX.k, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: aI,
          children: KI(XI)
        })]
      })
    }

    function dG(II) {
      let {
        digit: LI,
        onPasskeyDigitUpdated: eI
      } = II;
      return (0, yI.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, yI.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, yI.jsx)(mX.k, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              eI(YI.d.mod(LI + 1, 10))
            },
            children: (0, yI.jsx)(NI.d, {
              name: "angle-up"
            })
          }), (0, yI.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: LI
          }), (0, yI.jsx)(mX.k, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              eI(YI.d.mod(LI - 1, 10))
            },
            children: (0, yI.jsx)(NI.d, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function CG(II, LI) {
      return function(II) {
        return "number" === typeof II && Number.isFinite(II) && II > 0
      }(LI) ? Math.floor((null !== II && void 0 !== II ? II : 0) / LI) : null
    }

    function wG(II, LI, eI) {
      const AI = CG(II, LI);
      return null === AI ? 0 : AI === eI ? 100 : (null !== II && void 0 !== II ? II : 0) % LI / LI * 100
    }
    var mG = eI(39186),
      UG = eI(42472);

    function sG(II) {
      let {
        specialItemInfo: LI,
        setHovered: eI,
        pointerDown: AI,
        pointerUp: XI,
        enchantingTablePosition: KI,
        enchantingTableBlockName: SI
      } = II;
      const {
        t: fI
      } = (0, CI.C)(), [GI, uI] = (0, aI.useState)(null), [TI, HI] = (0, aI.useState)(null), cI = (0, zI.j)("auraPerLevel"), JI = CG((0, qI.m)("aura"), cI);
      (0, aI.useEffect)((() => {
        if (!LI) return void uI(null);
        let II = !0;
        return vI.gameBridge.query("enchantingOffer", {
          slot: LI.idx,
          name: LI.name,
          blockName: SI
        }).then((eI => {
          var AI, XI;
          let {
            perks: aI,
            options: KI
          } = eI;
          if (!II) return;
          const SI = {
            isEnchantable: aI.length > 0,
            possibleEnchantments: aI,
            options: KI.map((II => {
              let {
                level: LI,
                odds: eI
              } = II;
              return {
                level: LI,
                possibilities: Object.fromEntries(eI.map(((II, LI) => [`Tier ${LI+1}`, II])))
              }
            })),
            isAlreadyEnchanted: aI.length > 0 && void 0 !== (null === (AI = LI.attributes) || void 0 === AI || null === (XI = AI.customAttributes) || void 0 === XI ? void 0 : XI.enchantmentTier)
          };
          uI(SI), (II => {
            const LI = II.options.map((II => Object.entries(II.possibilities).map((II => {
              let [LI, eI] = II;
              return {
                str: `${LI}: ${eI>0?eI<.01?eI.toPrecision(1):eI.toFixed(2):0}%\n`,
                style: {
                  color: YI.gb[LI]
                }
              }
            }))));
            HI(LI)
          })(SI)
        })), () => {
          II = !1
        }
      }), [LI, KI, SI]);
      const BI = [];
      for (let aI = 0; aI < UG.f; aI++) {
        const II = null === GI || void 0 === GI ? void 0 : GI.options[aI],
          AI = !II || null === JI || II.level > JI;
        BI.push((0, yI.jsx)(mX.f, {
          className: "EnchantmentButton",
          onPointerEnter: II ? II => null === eI || void 0 === eI ? void 0 : eI()(!0, {
            name: "",
            desc: TI[aI]
          }, II) : void 0,
          onPointerLeave: II ? () => null === eI || void 0 === eI ? void 0 : eI()(!1) : void 0,
          onClick: AI ? void 0 : () => {
            vI.gameBridge.send("enchantItem", {
              slot: LI.idx,
              level: II.level,
              tablePos: KI
            }), uI(null)
          },
          disabled: AI,
          children: II ? (0, yI.jsxs)(yI.Fragment, {
            children: [(0, yI.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [fI("enchantments:cost"), ": ", fI("enchantments:levels", {
                level: II.level
              })]
            }), (0, yI.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, yI.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, yI.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: fI("enchantments:tier")
                }), Object.entries(II.possibilities).map((II => {
                  let [LI, eI] = II;
                  return 0 === eI ? null : (0, yI.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: YI.gb[LI]
                    },
                    children: LI
                  }, LI)
                }))]
              }), (0, yI.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, yI.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: fI("enchantments:odds")
                }), Object.entries(II.possibilities).map((II => {
                  let [LI, eI] = II;
                  return 0 === eI ? null : (0, yI.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: YI.gb[LI]
                    },
                    children: [eI > 0 && eI < .1 ? "<0.1" : eI.toFixed(0 < eI && eI < .95 ? 1 : 0), "%"]
                  }, LI)
                }))]
              })]
            })]
          }) : !1 === (null === GI || void 0 === GI ? void 0 : GI.isEnchantable) ? (0, yI.jsx)("h1", {
            className: "EnchantmentLevels",
            children: fI("enchantments:notEnchantable")
          }) : (0, yI.jsx)("h1", {
            className: "EnchantmentLevels",
            children: fI("enchantments:enterItem")
          })
        }, aI))
      }
      return (0, yI.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, yI.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: SI
        }), (0, yI.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, yI.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, yI.jsx)(IL, {
              idx: tI,
              setHovered: II => {
                null === eI || void 0 === eI || eI(tI)(II)
              },
              pointerDown: AI,
              pointerUp: XI,
              draggedInfo: null,
              specialItemInfo: LI,
              variation: "Enchanting Table"
            }), GI && GI.possibleEnchantments.length > 0 && (0, yI.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, yI.jsx)("h2", {
                children: "Possible Perks:"
              }), GI.possibleEnchantments.map((II => (0, yI.jsxs)(aI.Fragment, {
                children: [(0, yI.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, yI.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, yI.jsx)(OI.b, {
                      itemName: `${II} Enchantment`,
                      amount: 1
                    })
                  }), (0, yI.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: II
                  })]
                }), (0, yI.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: fI((0, mG.d)(II).translationKey)
                })]
              }, II)))]
            })]
          }), (0, yI.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [GI && GI.isAlreadyEnchanted && (0, yI.jsx)(CX.b, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: fI("enchantments:alreadyEnchanted")
            }), BI]
          })]
        })]
      })
    }
    var WG = eI(42481);

    function FG(II) {
      var LI;
      let {
        specialItemInfo: eI,
        setSpecialItemInfo: AI,
        setHovered: XI,
        pointerDown: KI,
        pointerUp: SI
      } = II;
      const {
        t: fI
      } = (0, CI.C)(), GI = (0, qI.i)("inventory", (II => II.freeSlots)), [uI, TI] = (0, aI.useState)(null);
      (0, aI.useEffect)((() => {
        if (eI) {
          const II = (0, WG.b)(eI.name, eI.amount);
          TI({
            salvageable: !!II,
            produces: II
          })
        } else TI(null)
      }), [eI, null === eI || void 0 === eI ? void 0 : eI.name, null === eI || void 0 === eI ? void 0 : eI.amount]);
      const HI = !!eI && !(null === uI || void 0 === uI || !uI.salvageable) && !(null !== (LI = uI.produces) && void 0 !== LI && LI.some((II => {
        let {
          amt: LI
        } = II;
        return LI < 1
      })));
      return (0, yI.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, yI.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: fI("item:salvagingTable")
        }), (0, yI.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, yI.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, yI.jsx)(IL, {
              idx: tI,
              setHovered: II => {
                null === XI || void 0 === XI || XI(tI)(II)
              },
              pointerDown: KI,
              pointerUp: SI,
              draggedInfo: null,
              specialItemInfo: eI,
              variation: "Salvaging Table"
            })
          }), (0, yI.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, yI.jsx)(mX.f, {
              className: "SalvageButton",
              onClick: HI ? () => {
                const {
                  idx: II,
                  name: LI,
                  amount: XI
                } = eI;
                vI.gameBridge.send("salvageItem", {
                  slot: II,
                  name: LI,
                  amount: XI
                }) && (TI(null), AI(null))
              } : void 0,
              disabled: !HI,
              children: uI ? uI.salvageable ? uI.produces.some((II => {
                let {
                  amt: LI
                } = II;
                return LI < 1
              })) ? (0, yI.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, yI.jsx)("div", {
                  className: "SalvageText Error",
                  children: fI("salvagingTable:notEnoughResources")
                })
              }) : GI < uI.produces.length ? (0, yI.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, yI.jsx)("div", {
                  className: "SalvageText Error",
                  children: fI("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, yI.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, yI.jsx)("div", {
                  className: "SalvageText",
                  children: fI("salvagingTable:salvage")
                }), (0, yI.jsx)("div", {
                  className: "SalvageIcons",
                  children: uI.produces.map(((II, LI) => {
                    let {
                      item: eI,
                      amt: AI
                    } = II;
                    return (0, yI.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, yI.jsx)(OI.b, {
                        itemName: eI,
                        amount: Math.floor(AI)
                      })
                    }, LI)
                  }))
                })]
              }) : (0, yI.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, yI.jsx)("div", {
                  className: "SalvageText Error",
                  children: fI("salvagingTable:unsalvageable")
                })
              }) : (0, yI.jsx)(yI.Fragment, {})
            })
          })]
        })]
      })
    }
    var lG = eI(162),
      nG = eI(9539),
      DG = eI(5412),
      OG = eI(2203),
      MG = eI(12554),
      NG = eI(2191);

    function ZG(II, LI) {
      const eI = II.map((II => {
          let {
            items: LI
          } = II;
          return function(II) {
            return JSON.stringify([...new Set(II)].sort())
          }(LI)
        })),
        AI = new Map;
      for (const KI of eI) {
        var XI;
        AI.set(KI, (null !== (XI = AI.get(KI)) && void 0 !== XI ? XI : 0) + 1)
      }
      const aI = new Map;
      return II.map(((II, XI) => {
        let {
          items: KI,
          amt: SI
        } = II, fI = 0;
        const GI = [];
        for (const eI of new Set(KI)) {
          const II = LI(eI);
          fI += II, II > 0 && GI.push(eI)
        }
        0 === GI.length && GI.push(KI[0]);
        const uI = eI[XI];
        let yI = fI;
        if (AI.get(uI) > 1) {
          var TI;
          const II = null !== (TI = aI.get(uI)) && void 0 !== TI ? TI : fI;
          yI = Math.max(Math.min(SI, II), 0), aI.set(uI, II - yI)
        }
        return {
          shownItems: GI,
          need: SI,
          have: yI,
          missing: Math.max(SI - yI, 0)
        }
      }))
    }

    function jG(II, LI, eI) {
      const AI = II.trim().toLowerCase();
      if ("" === AI) return 0;
      let XI = null;
      for (const aI of LI) {
        const II = aI.toLowerCase().indexOf(AI);
        if (0 === II) return 0;
        II > 0 && (XI = 1)
      }
      if (null !== XI) return XI;
      for (const aI of eI)
        if (aI.toLowerCase().includes(AI)) return 2;
      return null
    }

    function QG(II) {
      return II.map((II => {
        var LI;
        return II ? {
          name: II.name,
          amount: null !== (LI = II.amount) && void 0 !== LI ? LI : 1
        } : null
      }))
    }

    function iG(II) {
      return II < 1e3 ? `${II}` : II < 1e4 ? Math.floor(II / 100) / 10 + "k" : `${Math.floor(II/1e3)}k`
    }
    var VG = eI(42486),
      EG = eI(4409);
    const xG = mX.f,
      YG = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      rG = () => {
        const II = (0, rL.i)();
        return II ? II.getPadRepeatTiming(YG) : YG
      };

    function RG(II, LI, eI) {
      var AI, XI;
      const aI = (0, gI.u)(LI, II);
      let KI = null === (AI = LI[II]) || void 0 === AI ? void 0 : AI.description;
      if (eI && (null === (XI = (0, VG.f)().get(II)) || void 0 === XI || !XI.hideIngredients)) {
        KI ? (KI = (0, YI.ob)(KI), KI.push({
          str: "\n"
        })) : KI = [], KI.push({
          str: "\n"
        }), KI.push({
          str: "Can be crafted from:\n"
        });
        for (const II of eI) "string" === typeof II && (KI.push({
          icon: II,
          style: {
            fontSize: "1.5em"
          }
        }), KI.push({
          str: " "
        }), KI.push(...(0, YI.ob)((0, gI.u)(LI, II))), KI.push({
          str: "\n"
        }))
      }
      return {
        name: aI,
        desc: KI
      }
    }

    function qG(II) {
      let {
        name: LI,
        gK: eI
      } = II;
      return `${LI}_${eI}`
    }

    function tG(II) {
      var LI;
      let {
        onClick: eI,
        itemName: AI,
        recipeId: XI,
        isSelected: KI,
        haveIngredients: fI,
        craftable: GI,
        setHovered: TI,
        padActions: HI,
        marked: vI,
        lock: cI,
        itemInfo: JI
      } = II;
      const BI = (0, aI.useRef)(null);
      return (0, MG.e)(BI, {
        press: II => !fI || "secondary" === II && !GI ? (HI.refuse(), !1) : "primary" === II ? (HI.choose(), !0) : HI.craft(),
        release: HI.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, yI.jsxs)("div", {
        ref: BI,
        className: SI()("InvenItem", {
          CraftableItemNotEnoughIngredients: !fI && !cI,
          CraftableItemMarked: vI,
          CraftableItemLocked: void 0 !== cI,
          CraftableItemLockedFar: (null !== (LI = null === cI || void 0 === cI ? void 0 : cI.stepsAway) && void 0 !== LI ? LI : 1) > 1
        }),
        "data-recipe-key": XI,
        "data-pad-inventory-default": KI ? "" : void 0,
        onClick: eI,
        style: {
          cursor: KI ? null : "pointer"
        },
        onPointerEnter: II => {
          null === TI || void 0 === TI || TI(!0, RG(AI, JI)), !KI && (0, NG.q)(II.nativeEvent) && (0, eL.f)() && eI()
        },
        onPointerLeave: () => {
          null === TI || void 0 === TI || TI(!1)
        },
        children: [(0, yI.jsx)(OI.b, {
          itemName: AI,
          amount: 1
        }), vI && (0, yI.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), cI && (0, yI.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, yI.jsx)(NI.d, {
            name: "lock"
          }), (0, yI.jsx)(uI.b, {
            text: cI.tag
          })]
        })]
      })
    }

    function gG(II) {
      let {
        idx: LI,
        status: eI,
        shownItem: AI,
        dim: XI,
        onHoverStart: KI,
        onHoverEnd: fI,
        onPadBack: GI
      } = II;
      const uI = (0, aI.useRef)(null);
      (0, MG.e)(uI, {
        press: () => !1,
        back: GI,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const TI = eI.need > 0 ? Math.min(eI.have / eI.need, 1) : 1;
      return (0, yI.jsxs)("div", {
        ref: uI,
        className: SI()("CupTile", {
          Short: eI.missing > 0
        }),
        style: {
          width: XI,
          height: XI
        },
        "data-craft-ingredient": LI,
        onPointerEnter: KI,
        onPointerLeave: fI,
        children: [(0, yI.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${TI})`
          }
        }), (0, yI.jsx)(OI.b, {
          itemName: AI,
          amount: 0
        }), (0, yI.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [iG(eI.have), "/", iG(eI.need)]
        })]
      })
    }

    function PG(II) {
      var LI, eI, AI, XI, KI;
      let {
        show: fI,
        recipeItem: {
          name: GI,
          gK: TI,
          requires: HI,
          produces: cI,
          haveIngredients: JI
        },
        detail: BI,
        onCraft: hI,
        setHovered: pI,
        craftButtonRef: zI,
        onPadBack: dI,
        showPadShortcut: wI,
        refusedCount: mI,
        lock: UI,
        itemInfo: sI
      } = II;
      const {
        t: WI
      } = (0, CI.C)(), FI = null !== BI && !BI.roomForOne, lI = null !== (LI = null === BI || void 0 === BI ? void 0 : BI.craftAllTimes) && void 0 !== LI ? LI : 0, nI = ZG(HI, (II => {
        var LI;
        return null !== (LI = null === BI || void 0 === BI ? void 0 : BI.amounts[II]) && void 0 !== LI ? LI : 0
      }));
      let DI = "4rem",
        MI = 4;
      3 === HI.length || 4 === HI.length ? DI = "3.75rem" : HI.length >= 5 && (DI = "3rem"), 4 === HI.length ? MI = 2 : HI.length <= 6 && (MI = 3);
      const NI = `calc(${MI} * ${DI} + ${MI-1} * 0.4rem + 1px)`,
        ZI = (0, aI.useRef)(null),
        jI = (0, aI.useRef)(null);
      (0, aI.useLayoutEffect)((() => {
        ZI.current.scrollTop = 0
      }), [GI, TI]);
      const QI = (0, aI.useRef)(mI);
      (0, aI.useEffect)((() => {
        if (mI === QI.current) return;
        QI.current = mI;
        const II = (0, EG.e)() ? [{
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
        for (const AI of null !== (LI = null === (eI = ZI.current) || void 0 === eI ? void 0 : eI.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== LI ? LI : []) {
          var LI, eI;
          AI.animate(II, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [mI]);
      const iI = (II, LI, eI) => {
          var AI;
          if ((0, VG.f)().has(GI)) return void(eI && clearInterval(VI.current));
          const XI = null !== (AI = null === BI || void 0 === BI ? void 0 : BI.resultStackable) && void 0 !== AI && AI,
            aI = QG(vI.gameBridge.latest("inventory").player),
            {
              PK: KI,
              Nf: SI,
              amountAddedToSlot: fI
            } = vI.gameBridge.send("craftRecipe", {
              name: GI,
              gK: TI,
              times: LI || II && XI ? null : 1
            });
          if (KI > 0) {
            const LI = [],
              AI = new Set(HI.flatMap((II => {
                let {
                  items: LI
                } = II;
                return LI
              }))),
              KI = function(II, LI, eI) {
                const AI = [];
                for (let XI = 0; XI < II.length; XI++) {
                  const aI = II[XI];
                  if (!aI || !eI.has(aI.name)) continue;
                  const KI = LI[XI],
                    SI = (null === KI || void 0 === KI ? void 0 : KI.name) === aI.name ? KI.amount : 0;
                  SI < aI.amount && AI.push({
                    idx: XI,
                    itemName: aI.name,
                    amount: aI.amount - SI
                  })
                }
                return AI
              }(aI, QG(vI.gameBridge.latest("inventory").player), AI).slice(0, 12),
              yI = eI ? 0 : Math.min(50, 400 / KI.length),
              TI = eI ? 220 : 320;
            for (const II of KI) {
              var uI;
              const eI = HI.findIndex((LI => {
                  let {
                    items: eI
                  } = LI;
                  return eI.includes(II.itemName)
                })),
                AI = null === (uI = ZI.current) || void 0 === uI ? void 0 : uI.querySelector(`[data-craft-ingredient="${eI}"]`),
                XI = (0, gI.h)(II.idx);
              AI && XI && LI.push({
                kind: "ingredient",
                itemName: II.itemName,
                amount: II.amount,
                Nf: II.idx,
                from: XI,
                to: (0, gI.h)(AI),
                delayMs: Math.round(LI.length * yI),
                durationMs: TI
              })
            }
            let cI;
            if (null !== SI && fI > 0 && jI.current) {
              const II = LI.length > 0 ? LI[LI.length - 1].delayMs + .6 * TI : 0;
              cI = {
                itemName: GI,
                amount: fI,
                Nf: SI,
                from: (0, gI.h)(jI.current),
                delayMs: Math.round(II)
              }
            }
            hI(cI, II && !XI ? SI : null, LI), yG.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        VI = (0, aI.useRef)(null);
      (0, aI.useEffect)((() => () => {
        clearInterval(VI.current)
      }), []);
      const EI = (II, LI) => {
          iI(II, !1, !1), clearInterval(VI.current), LI && (VI.current = setTimeout((() => {
            VI.current = setInterval((() => {
              iI(II, !1, !0)
            }), LI.intervalMs)
          }), LI.initialDelayMs))
        },
        xI = () => {
          clearInterval(VI.current)
        },
        YI = !JI || FI || Boolean(UI),
        rI = (0, aI.useRef)(null),
        RI = null !== (eI = null === (AI = (0, fe.e)()) || void 0 === AI ? void 0 : AI.hideButtonHints) && void 0 !== eI && eI,
        qI = null !== (XI = null === (KI = (0, rL.i)()) || void 0 === KI ? void 0 : KI.getBoundButton("inventorySecondary")) && void 0 !== XI ? XI : null,
        tI = () => !YI && (iI(!1, !0, !1), !0);
      (0, MG.e)(zI, {
        press: II => "secondary" === II ? tI() : !YI && (EI(!1, rG()), !0),
        release: xI,
        back: dI,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, MG.e)(rI, {
        press: tI,
        back: dI,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [PI, bI] = (0, aI.useState)(0), [kI, oI] = (0, aI.useState)(null);
      (0, aI.useEffect)((() => {
        if (!0 === fI) {
          bI(0);
          const II = setInterval((() => {
            bI((II => II + 1))
          }), 1e3);
          return () => {
            clearInterval(II)
          }
        }
        return () => {}
      }), [fI]);
      const IL = null === BI || void 0 === BI ? void 0 : BI.ingredientsCraftedFrom,
        LL = (0, aI.useRef)(pI);
      (0, aI.useEffect)((() => {
        LL.current = pI
      }), [pI]);
      const eL = !(null === UI || void 0 === UI || !UI.hideIngredients);
      (0, aI.useEffect)((() => {
        var II, LI;
        if (!kI) return;
        if (eL) return oI(null), void(null === (LI = LL.current) || void 0 === LI || LI.call(LL, !1));
        const eI = kI[PI % kI.length];
        null === (II = LL.current) || void 0 === II || II.call(LL, !0, RG(eI, sI, null === IL || void 0 === IL ? void 0 : IL[eI]))
      }), [kI, PI, sI, IL, eL]);
      const AL = !!UI,
        XL = (0, aI.useRef)(!1);
      (0, aI.useEffect)((() => {
        var II;
        AL && (clearInterval(VI.current), eL && XL.current && (XL.current = !1, null === (II = LL.current) || void 0 === II || II.call(LL, !1)))
      }), [AL, eL]);
      const aL = (0, gI.u)(sI, GI);
      return (0, yI.jsxs)("div", {
        ref: ZI,
        className: "CraftableInfo SmallTextBold",
        children: [(0, yI.jsx)("div", {
          className: "CraftableHeader",
          children: (0, yI.jsx)(uI.b, {
            text: aL
          })
        }), !eL && (0, yI.jsx)("div", {
          className: SI()("CraftableIngredients", {
            Compact: HI.length >= 5
          }),
          style: {
            maxWidth: NI
          },
          children: nI.map(((II, LI) => {
            const eI = II.shownItems[PI % II.shownItems.length];
            return (0, yI.jsx)(gG, {
              idx: LI,
              status: II,
              shownItem: eI,
              dim: DI,
              onHoverStart: () => {
                oI(II.shownItems)
              },
              onHoverEnd: () => {
                oI(null), null === pI || void 0 === pI || pI(!1)
              },
              onPadBack: dI
            }, LI)
          }))
        }), UI && (0, yI.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, yI.jsx)(uI.b, {
            text: UI.reason
          })
        }), !UI && (!JI || FI) && (0, yI.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!JI && "Missing ingredients", (0, yI.jsx)("br", {}), FI && "Inventory is full"]
        }), !eL && (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsxs)(xG, {
            ref: zI,
            className: "DoCraftButton",
            onPointerDown: II => {
              EI((0, gI.A)(II), (0, NG.q)(II.nativeEvent) ? rG() : YG)
            },
            onPointerUp: xI,
            onPointerLeave: xI,
            disabled: YI,
            children: [wI && qI && !YI && !RI && (0, yI.jsx)(Se.b, {
              className: "CraftShortcutGlyph",
              glyph: qI
            }), (0, yI.jsx)("div", {
              ref: jI,
              className: "DoCraftItem",
              onPointerEnter: () => {
                XL.current = !0, null === pI || void 0 === pI || pI(!0, RG(GI, sI))
              },
              onPointerLeave: () => {
                XL.current = !1, null === pI || void 0 === pI || pI(!1)
              },
              children: (0, yI.jsx)(OI.b, {
                itemName: GI,
                amount: cI
              })
            })]
          }), (0, yI.jsxs)(xG, {
            ref: rI,
            className: "DoCraftAllButton",
            onPointerDown: II => {
              iI((0, gI.A)(II), !0, !1)
            },
            disabled: YI,
            children: [(0, yI.jsx)("span", {
              className: "CraftAllLabel",
              children: WI("general:craftAll")
            }), lI > 0 && (0, yI.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", iG(lI)]
            })]
          })]
        })]
      })
    }

    function bG(II) {
      let {
        selectedIdx: LI,
        hidden: eI
      } = II;
      const AI = (0, PI.w)(),
        XI = (0, aI.useRef)(null);
      return (0, aI.useLayoutEffect)((() => {
        const II = XI.current,
          AI = null === II || void 0 === II ? void 0 : II.parentElement;
        if (!AI || !II) return;
        const aI = AI.querySelector(".CraftableItems");
        eI && (II.style.opacity = "0");
        const KI = new ResizeObserver((() => {
            var XI, KI;
            if (eI) return void(II.style.opacity = "0");
            const SI = null === aI || void 0 === aI ? void 0 : aI.children[LI],
              fI = null === (XI = null !== (KI = null === SI || void 0 === SI ? void 0 : SI.querySelector(".InvenItem")) && void 0 !== KI ? KI : SI) || void 0 === XI ? void 0 : XI.getBoundingClientRect();
            if (!fI || 0 === fI.width) return void(II.style.opacity = "0");
            const GI = AI.getBoundingClientRect();
            II.style.opacity = "1", II.style.width = `${fI.width}px`, II.style.height = `${fI.height}px`, II.style.transform = `translate(${fI.left-GI.left+AI.scrollLeft}px, ${fI.top-GI.top+AI.scrollTop}px)`
          })),
          SI = new MutationObserver((() => {
            KI.unobserve(AI), KI.observe(AI)
          }));
        return KI.observe(AI), aI && (SI.observe(aI, {
          childList: !0,
          subtree: !0
        }), KI.observe(aI)), () => {
          SI.disconnect(), KI.disconnect()
        }
      }), [LI, eI]), (0, yI.jsx)("div", {
        ref: XI,
        className: SI()("SelectionReticle", {
          Secondary: AI
        })
      })
    }

    function kG(II, LI, eI) {
      return II ? (0, lG.b)(nG.j, II) ? oG(II, LI, eI) : II : eI("classicGame:handCrafting")
    }

    function oG(II, LI, eI) {
      var AI;
      const XI = null === (AI = LI[II]) || void 0 === AI ? void 0 : AI.displayName;
      if ("string" === typeof XI) return eI(XI);
      const aI = vI.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(XI) ? XI.map((II => {
        if ("string" === typeof II) return II;
        if ("translationKey" in II) return eI(II.translationKey, (0, CI.s)(II.params, aI));
        if ("str" in II) {
          if ("string" === typeof II.str) return II.str;
          if ("translationKey" in II.str) return eI(II.str.translationKey, (0, CI.s)(II.str.params, aI))
        }
        return ""
      })).join("") : XI && "translationKey" in XI ? eI(XI.translationKey, (0, CI.s)(XI.params, aI)) : II
    }

    function Iu(II, LI) {
      return II === LI || null !== II && null !== LI && II.name === LI.name && II.gK === LI.gK
    }

    function Lu(II) {
      var LI, eI, AI;
      let {
        show: XI,
        onCraft: KI,
        dispatchSelectedCraftable: SI,
        selectedCraftable: fI,
        craftingStation: GI,
        setHovered: uI
      } = II;
      const {
        t: TI
      } = (0, CI.C)(), [HI, cI] = (0, aI.useState)(""), [JI, BI] = (0, aI.useState)(0);
      (0, aI.useEffect)((() => {
        XI || (cI(""), BI((II => II + 1)))
      }), [XI]);
      const [hI, pI] = (0, aI.useState)(GI);
      hI !== GI && (pI(GI), "" !== HI && (cI(""), BI((II => II + 1))));
      const zI = (0, aI.useRef)(null),
        dI = (0, aI.useRef)(null),
        wI = (0, eL.g)(),
        mI = wI.showing && "recipe" === wI.kind,
        [UI, sI] = (0, aI.useState)(0),
        WI = null !== GI && void 0 !== GI ? GI : null,
        FI = (0, aI.useRef)(null),
        lI = II => {
          return !((LI = FI.current) === (eI = II) || null !== LI && null !== eI && LI.station === eI.station && Iu(LI.recipe, eI.recipe)) && (FI.current = II, vI.gameBridge.send("focusCrafting", II), !0);
          var LI, eI
        };
      lI(XI ? {
        station: WI,
        recipe: (null === (LI = FI.current) || void 0 === LI ? void 0 : LI.station) === WI ? FI.current.recipe : null
      } : null);
      let nI = vI.gameBridge.latest("crafting");
      const DI = (0, qI.m)("itemInfo"),
        OI = "" !== HI.trim(),
        MI = (0, VG.y)(),
        NI = (0, VG.w)(),
        ZI = (0, VG.B)(),
        jI = function(II, LI) {
          const [eI, AI] = (0, aI.useState)(!1);
          (0, aI.useEffect)((() => {
            if (!II) return void AI(!1);
            const LI = setTimeout((() => {
              AI(!0)
            }), 0);
            return () => {
              clearTimeout(LI)
            }
          }), [II]);
          const XI = II && eI,
            KI = (0, aI.useRef)({
              station: LI,
              at: new Map
            });
          return (KI.current.station !== LI || !XI && KI.current.at.size > 0) && (KI.current = {
            station: LI,
            at: new Map
          }), XI ? KI.current.at : null
        }(XI, GI);
      let QI = nI.recipes.filter((II => {
        let {
          listed: LI
        } = II;
        return LI
      }));
      if (OI) {
        const II = [];
        for (const LI of nI.recipes) {
          var iI;
          const eI = null !== (iI = NI.get(LI.name)) && void 0 !== iI && iI.hideIngredients ? [] : LI.requires.flatMap((II => {
              let {
                items: LI
              } = II;
              return LI.flatMap((II => [II, oG(II, DI, TI)]))
            })),
            AI = jG(HI, [LI.name, oG(LI.name, DI, TI)], eI);
          null !== AI && II.push({
            item: LI,
            rank: AI
          })
        }
        II.sort(((II, LI) => II.rank - LI.rank)), QI = II.map((II => {
          let {
            item: LI
          } = II;
          return LI
        }))
      } else {
        if (jI && jI.size > 0) {
          const II = nI.recipes.filter((II => !II.listed && jI.has(qG(II))));
          QI = QI.concat(II)
        }
        QI = (0, VG.h)(QI, MI, NI, ZI), jI && (QI = (0, VG.g)(QI, jI, qG))
      }
      const VI = II => QI.find((LI => qG(LI) === II)),
        EI = `${GI}|${HI}`,
        [xI, YI] = (0, aI.useState)(null),
        rI = (null === xI || void 0 === xI ? void 0 : xI.context) === EI ? xI.key : null,
        RI = fI ? qG(fI) : null,
        tI = null !== (eI = null !== (AI = VI(RI)) && void 0 !== AI ? AI : VI(rI)) && void 0 !== eI ? eI : QI[0],
        gI = tI ? qG(tI) : null,
        PI = tI ? {
          name: tI.name,
          gK: tI.gK
        } : null;
      XI && lI({
        station: WI,
        recipe: PI
      }) && (nI = vI.gameBridge.latest("crafting")), gI !== RI && gI !== rI && YI(gI ? {
        context: EI,
        key: gI
      } : null), (0, aI.useEffect)((() => () => {
        FI.current = null, vI.gameBridge.send("focusCrafting", null)
      }), []);
      const bI = Iu(nI.detail, PI) ? nI.detail : null,
        kI = null !== bI && !bI.roomForOne,
        oI = QI.findIndex((II => qG(II) === qG(tI))),
        IL = () => dI.current ? (0, MG.d)(dI.current) : null,
        LL = (0, aI.useRef)(null),
        AL = (0, aI.useRef)(0);
      AL.current++;
      const XL = AL.current;
      (0, aI.useEffect)((() => {
        const II = LL.current;
        if (!II || XL <= II.afterRender) return;
        if (LL.current = null, II.key !== gI) return;
        const LI = IL();
        var eI;
        null !== LI && void 0 !== LI && LI.press("primary") && !II.held && (null === (eI = LI.release) || void 0 === eI || eI.call(LI))
      }));
      const aL = II => {
          const LI = {
            name: II.name,
            gK: II.gK
          };
          return {
            choose: () => {
              SI(LI), (0, fG.q)(dI.current)
            },
            craft: () => {
              var II, eI;
              return SI(LI), qG(LI) !== qG(tI) ? (LL.current = {
                key: qG(LI),
                held: !0,
                afterRender: AL.current
              }, !0) : null !== (II = null === (eI = IL()) || void 0 === eI ? void 0 : eI.press("primary")) && void 0 !== II && II
            },
            stopCraft: () => {
              var II, LI;
              LL.current ? LL.current.held = !1 : null === (II = IL()) || void 0 === II || null === (LI = II.release) || void 0 === LI || LI.call(II)
            },
            refuse: () => {
              qG(LI) !== qG(tI) && SI(LI), sI((II => II + 1))
            }
          }
        },
        KL = () => {
          var II, LI, eI;
          (0, fG.q)(null !== (II = null === (LI = zI.current) || void 0 === LI || null === (eI = LI.querySelector(".CraftableItems")) || void 0 === eI ? void 0 : eI.children[oI]) && void 0 !== II ? II : null)
        },
        SL = QI.map(qG).join("|"),
        fL = (0, aI.useRef)(SL);
      return (0, aI.useEffect)((() => {
        fL.current !== SL && (fL.current = SL, mI && oI >= 0 && (0, eL.f)() && KL())
      })), (0, yI.jsxs)("div", {
        className: "Craftables",
        children: [(0, yI.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: kG(GI, DI, TI)
        }), (0, yI.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, yI.jsx)(OG.c, {
            className: "CraftingSearch",
            placeholderText: TI("general:searchRecipes"),
            defaultValue: HI,
            maxLength: 100,
            onValueChange: II => {
              cI(II)
            },
            blurOnEnter: !0
          }, JI), 0 === QI.length && OI && (0, yI.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: TI("general:noRecipesMatchSearch")
          }), QI.length > 0 && (0, yI.jsxs)(yI.Fragment, {
            children: [(0, yI.jsxs)("div", {
              ref: zI,
              className: "CraftablesLeftSide",
              children: [(0, yI.jsx)(DG.b, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(QI.map((II => {
                  let {
                    name: LI,
                    gK: eI,
                    haveIngredients: AI
                  } = II;
                  return {
                    name: LI,
                    gK: eI,
                    haveIngredients: AI
                  }
                })))],
                observing: XI,
                children: QI.map((II => {
                  const {
                    name: LI,
                    gK: eI,
                    haveIngredients: AI
                  } = II, XI = qG(II);
                  return (0, yI.jsx)(tG, {
                    recipeId: XI,
                    itemName: LI,
                    onClick: () => {
                      SI({
                        name: LI,
                        gK: eI
                      })
                    },
                    isSelected: qG(tI) === XI,
                    haveIngredients: AI,
                    craftable: AI && !NI.has(LI) && !(qG(tI) === XI && kI),
                    setHovered: uI,
                    padActions: aL(II),
                    marked: MI.has(LI),
                    lock: NI.get(LI),
                    itemInfo: DI
                  }, XI)
                }))
              }), (0, yI.jsx)(bG, {
                selectedIdx: oI,
                hidden: mI && wI.steppingSlots
              })]
            }), (0, yI.jsx)(PG, {
              show: XI,
              recipeItem: tI,
              detail: bI,
              onCraft: KI,
              setHovered: uI,
              craftButtonRef: dI,
              onPadBack: KL,
              showPadShortcut: mI,
              refusedCount: UI,
              lock: NI.get(tI.name),
              itemInfo: DI
            })]
          })]
        })]
      })
    }
    const eu = "ScrollbarTouchStrip";

    function Au(II) {
      let {
        scrollerRef: LI,
        panel: eI,
        stopAt: AI
      } = II;
      const XI = (0, aI.useRef)(null);
      (0, aI.useEffect)((() => {
        const II = LI.current,
          aI = XI.current;
        if (!II || !aI) return;
        const KI = () => {
          var LI, XI;
          const KI = II.scrollHeight - II.clientHeight > 1;
          aI.style.display = KI ? "" : "none";
          const SI = KI && aI.offsetParent ? function(II, LI) {
            let eI = 0,
              AI = 0,
              XI = II;
            for (; XI !== LI;) {
              eI += XI.offsetLeft, AI += XI.offsetTop;
              const II = XI.offsetParent;
              if (!II) return null;
              II !== LI && (eI += II.clientLeft, AI += II.clientTop), XI = II
            }
            return {
              x: eI,
              y: AI
            }
          }(II, aI.offsetParent) : null;
          if (!SI) return void(aI.style.display = "none");
          const fI = SI.x + II.clientLeft + II.clientWidth,
            GI = SI.y + II.clientTop;
          let uI = 44;
          const yI = II.getBoundingClientRect(),
            TI = II.offsetWidth / Math.max(1, yI.width),
            HI = yI.left + (II.clientLeft + II.clientWidth) / TI,
            vI = null === AI || void 0 === AI || null === (LI = AI()) || void 0 === LI ? void 0 : LI.getBoundingClientRect(),
            cI = !!vI && vI.top < yI.bottom && vI.bottom > yI.top && vI.left >= HI && vI ? vI.left : null === eI || void 0 === eI || null === (XI = eI()) || void 0 === XI ? void 0 : XI.getBoundingClientRect().right;
          void 0 !== cI && (uI = Math.max(0, Math.min(uI, (cI - HI) * TI))), aI.style.left = `${fI}px`, aI.style.top = `${GI}px`, aI.style.width = `${uI}px`, aI.style.height = `${II.clientHeight}px`
        };
        KI(), window.addEventListener("resize", KI);
        const SI = new ResizeObserver(KI);
        SI.observe(II);
        const fI = () => {
          for (const LI of II.children) SI.observe(LI)
        };
        fI();
        const GI = new MutationObserver((() => {
          fI(), KI()
        }));
        GI.observe(II, {
          childList: !0
        });
        for (const LI of [aI.parentElement, aI.offsetParent, null === eI || void 0 === eI ? void 0 : eI(), null === AI || void 0 === AI ? void 0 : AI()]) LI && SI.observe(LI);
        return () => {
          window.removeEventListener("resize", KI), SI.disconnect(), GI.disconnect()
        }
      }), [LI, eI, AI]);
      return (0, yI.jsx)("div", {
        ref: XI,
        className: eu,
        onPointerDown: II => {
          const eI = LI.current,
            AI = XI.current;
          if (!eI || !AI) return;
          II.preventDefault(), II.stopPropagation();
          const aI = AI.getBoundingClientRect(),
            KI = AI.offsetHeight / Math.max(1, aI.height),
            SI = function(II) {
              let {
                y: LI,
                clientHeight: eI,
                scrollHeight: AI,
                scrollTop: XI
              } = II;
              const aI = eI,
                KI = Math.max(1, AI - eI),
                SI = Math.min(aI, aI * eI / Math.max(1, AI)),
                fI = (aI - SI) * Math.min(KI, Math.max(0, XI)) / KI,
                GI = Math.max(0, (44 - SI) / 2);
              return LI >= fI - GI && LI <= fI + SI + GI ? {
                kind: "drag",
                scrollPerPixel: KI / Math.max(1, aI - SI)
              } : {
                kind: "page",
                by: (LI < fI ? -1 : 1) * eI * .875
              }
            }({
              y: (II.clientY - aI.top) * KI,
              clientHeight: eI.clientHeight,
              scrollHeight: eI.scrollHeight,
              scrollTop: eI.scrollTop
            });
          if ("page" === SI.kind) return void eI.scrollBy({
            top: SI.by,
            behavior: "smooth"
          });
          AI.setPointerCapture(II.pointerId);
          const fI = II.pointerId,
            GI = II.clientY,
            uI = eI.scrollTop,
            yI = II => {
              II.pointerId === fI && (eI.scrollTop = uI + (II.clientY - GI) * KI * SI.scrollPerPixel)
            },
            TI = II => {
              II.pointerId === fI && (AI.removeEventListener("pointermove", yI), AI.removeEventListener("pointerup", TI), AI.removeEventListener("pointercancel", TI))
            };
          AI.addEventListener("pointermove", yI), AI.addEventListener("pointerup", TI), AI.addEventListener("pointercancel", TI)
        },
        onWheel: II => {
          const eI = LI.current;
          if (eI) {
            const LI = II.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : II.deltaMode === WheelEvent.DOM_DELTA_PAGE ? eI.clientHeight : 1;
            eI.scrollTop += II.deltaY * LI
          }
        },
        onPointerUp: II => II.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var Xu = eI(2843),
      au = eI(12532);
    class Ku {
      constructor(II, LI, eI) {
        this.commit = II, this.delayMs = LI, this.defers = eI, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const II = this.pending;
          null !== II && (this.pending = null, this.commit(II))
        }
      }
      type(II) {
        this.pending = II, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(II) {
        var LI;
        return null !== (LI = this.pending) && void 0 !== LI ? LI : II
      }
      isHeld() {
        return this.held
      }
      setHeld(II) {
        this.held = II, II || this.flush()
      }
    }

    function Su(II, LI) {
      for (let eI = II.indexOf(LI); - 1 !== eI; eI = II.indexOf(LI, eI + 1))
        if (0 === eI || !/[\p{L}\p{N}]/u.test(II[eI - 1])) return !0;
      return !1
    }
    const fu = () => document.querySelector(".Inventory .InvenBodyRight"),
      Gu = () => document.querySelector(".Inventory .InvenLeftSide");

    function uu(II) {
      return null === II ? "creativeInventory:all" : `creativeInventory:${II}`
    }

    function yu(II) {
      let {
        category: LI
      } = II;
      return null === LI ? (0, yI.jsx)(NI.d, {
        name: "layer-group"
      }) : (0, yI.jsx)(OI.b, {
        itemName: XK.creativeItemCategoryIcons[LI],
        amount: 0
      })
    }

    function Tu(II) {
      let {
        labelKey: LI,
        isSelected: eI,
        onSelect: AI,
        setHovered: XI,
        children: aI
      } = II;
      return (0, yI.jsx)("div", {
        className: SI()("CreativeCategoryTab", {
          Selected: eI
        }),
        onClick: AI,
        onPointerEnter: II => {
          (0, gI.t)(II) || XI(!0, {
            name: {
              translationKey: LI
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          XI(!1)
        },
        children: aI
      })
    }

    function Hu(II) {
      let {
        categories: LI,
        selectedCategory: eI,
        onSelect: AI
      } = II;
      const {
        t: XI
      } = (0, CI.C)(), [KI, fI] = (0, aI.useState)(!1), GI = (0, aI.useRef)(null), uI = (0, aI.useCallback)((() => {
        fI(!1)
      }), []);
      return (0, Xu.b)(GI, uI), (0, yI.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: GI,
        children: [(0, yI.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            fI(!KI)
          },
          children: [(0, yI.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, yI.jsx)(yu, {
              category: eI
            })
          }), (0, yI.jsx)("span", {
            children: XI(uu(eI))
          }), (0, yI.jsx)(NI.d, {
            name: KI ? "caret-up" : "caret-down"
          })]
        }), KI && (0, yI.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: LI.map((II => (0, yI.jsxs)("div", {
            className: SI()("CreativeCategoryDropdownOption", {
              Selected: eI === II
            }),
            onClick: () => {
              AI(II), fI(!1)
            },
            children: [(0, yI.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, yI.jsx)(yu, {
                category: II
              })
            }), (0, yI.jsx)("span", {
              children: XI(uu(II))
            })]
          }, null !== II && void 0 !== II ? II : "all")))
        })]
      })
    }
    const vu = (0, aI.memo)((function(II) {
      let {
        creativeScrollDiv: LI,
        playerInvenNumSlots: eI,
        getSetHoveringForIdx: AI,
        getPointerDownForIdx: XI,
        getPointerUpForIdx: KI,
        creativeSearchVal: fI,
        setCreativeSearchVal: uI,
        creativeCategory: TI,
        setCreativeCategory: HI,
        show: cI
      } = II;
      const {
        t: JI
      } = (0, CI.C)(), BI = (0, qI.m)("creativeVisibility"), {
        userContext: hI
      } = (0, EX.d)(), dI = (0, zI.j)("canUseDevCreativeItems"), wI = hI.playerHasRank("developer") || !!dI, mI = (0, aI.useMemo)((() => Ju("", BI, wI)), [BI, wI]);
      (0, aI.useEffect)((() => {
        const II = (0, XK.creativeItemIds)();
        vI.gameBridge.send("prewarmCreativeIcons", mI.filter((LI => !(0, XK.showOnlyInCreativeCategory)(II[LI]))).slice(0, 63).map((LI => String(II[LI]))))
      }), [mI]);
      const UI = (0, aI.useMemo)((() => {
          const II = (0, XK.creativeItemIds)(),
            LI = new Set(mI.map((LI => (0, XK.creativeCategoryOf)(II[LI]))));
          return XK.creativeItemCategories.filter((II => LI.has(II)))
        }), [mI]),
        sI = null !== TI && UI.includes(TI) ? TI : null,
        WI = (0, aI.useMemo)((() => "" === fI ? mI : Ju(fI, BI, wI)), [mI, fI, BI, wI]),
        FI = (0, aI.useMemo)((() => {
          const II = (0, XK.creativeItemIds)();
          if (null !== sI) {
            const LI = WI.filter((LI => (0, XK.creativeCategoryOf)(II[LI]) === sI));
            return "" !== fI ? LI : (0, XK.orderCreativeTabIdxs)(LI)
          }
          return "" === fI ? WI.filter((LI => !(0, XK.showOnlyInCreativeCategory)(II[LI]))) : WI
        }), [WI, sI, fI]),
        lI = AI();

      function nI(II) {
        HI(II), LI.current.scrollTop = 0
      }
      const DI = [null, ...UI],
        {
          isTouchScreen: OI
        } = (0, pI.n)(["isTouchScreen"]),
        MI = !OI,
        ZI = (0, aI.useRef)(null),
        [jI, QI] = (0, aI.useState)(0);
      (0, aI.useEffect)((() => {
        const II = ZI.current;
        if (!II) return;
        const LI = new ResizeObserver((II => {
          QI(II[0].contentRect.height)
        }));
        return LI.observe(II), () => {
          LI.disconnect()
        }
      }), [MI]);
      const iI = (0, aI.useRef)(null),
        VI = (0, aI.useCallback)((function II() {
          "up" === iI.current ? LI.current.scrollTop -= 10 : "down" === iI.current && (LI.current.scrollTop += 10), iI.current && requestAnimationFrame(II)
        }), [LI]),
        EI = (0, aI.useCallback)((function(II) {
          iI.current || (iI.current = II, VI())
        }), [VI]);

      function xI() {
        iI.current = null
      }
      const YI = (0, aI.useRef)({
        creativeSearchVal: fI,
        setCreativeSearchVal: uI
      });
      YI.current = {
        creativeSearchVal: fI,
        setCreativeSearchVal: uI
      };
      const [rI] = (0, aI.useState)((() => new Ku((II => {
        YI.current.setCreativeSearchVal(II)
      }), 250, PI.j))), RI = II => {
        var eI;
        null === (eI = LI.current) || void 0 === eI || eI.classList.toggle("CreativeItemSlotsStale", II)
      };
      (0, GI.i)(au.d, (II => {
        rI.setHeld(II), II || RI(!1)
      })), (0, aI.useEffect)((() => rI.flush), [rI]);
      const tI = (0, yI.jsx)(OG.c, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: fI,
          maxLength: 1e4,
          onValueChange: (II, LI) => {
            "" === rI.getTyped(YI.current.creativeSearchVal) && "" !== II && HI(null), rI.type(II), RI(rI.isHeld())
          },
          onEnter: rI.flush,
          blurOnEnter: !0
        }),
        gI = (0, yI.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [OI && (0, yI.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, yI.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                EI("up")
              },
              onPointerLeave: xI,
              onPointerUp: xI,
              children: (0, yI.jsx)(NI.d, {
                name: "arrow-up"
              })
            }), (0, yI.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                EI("down")
              },
              onPointerLeave: xI,
              onPointerUp: xI,
              children: (0, yI.jsx)(NI.d, {
                name: "arrow-up"
              })
            })]
          }), (0, yI.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: LI,
            children: [0 === FI.length && "" !== fI && (0, yI.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: JI("general:noResults")
            }), (0, yI.jsx)(DG.b, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [fI, sI],
              observerRoot: "CreativeItemSlots",
              observing: cI,
              children: FI.map((II => {
                const LI = eI + II;
                return (0, yI.jsx)(IL, {
                  idx: LI,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: AI(LI),
                  pointerDown: XI(LI),
                  pointerUp: KI(LI)
                }, LI)
              }))
            })]
          }), OI && (0, yI.jsx)(Au, {
            scrollerRef: LI,
            panel: Gu,
            stopAt: fu
          })]
        });
      return (0, yI.jsxs)("div", {
        className: SI()("CreativeItemSlotsWrapper", MI ? "WithRail" : "WithDropdown"),
        children: [MI && (0, yI.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: ZI,
          style: {
            "--rail-height": jI > 0 ? `${jI}px` : void 0,
            "--tab-rows": Math.ceil(DI.length / 2)
          },
          children: DI.map((II => (0, yI.jsx)(Tu, {
            labelKey: uu(II),
            isSelected: sI === II,
            onSelect: () => {
              nI(II)
            },
            setHovered: lI,
            children: (0, yI.jsx)(yu, {
              category: II
            })
          }, null !== II && void 0 !== II ? II : "all")))
        }), (0, yI.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, yI.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [tI, !MI && (0, yI.jsx)(Hu, {
              categories: DI,
              selectedCategory: sI,
              onSelect: nI
            })]
          }), gI]
        })]
      })
    }));

    function cu(II) {
      var LI;
      return null !== (LI = (0, AK.f)(II)) && void 0 !== LI ? LI : ""
    }

    function Ju(II, LI, eI) {
      let {
        publicLobby: AI,
        shownInGame: XI
      } = LI;
      const aI = II.toLowerCase(),
        KI = (0, XK.creativeItemIds)(),
        SI = II => {
          var LI;
          const aI = KI[II];
          return !(0, XK.itemIsDisabled)(aI, AI, null === (LI = XI[cu(aI)]) || void 0 === LI || LI, eI)
        };
      if ("" === aI) return KI.map(((II, LI) => LI)).filter((II => !(0, XK.showOnlyInCreativeSearch)(KI[II]))).filter(SI);
      const fI = function(II, LI) {
        const eI = [],
          AI = [],
          XI = [];
        for (const [aI, KI] of II.entries()) KI === LI ? eI.push(aI) : Su(KI, LI) ? AI.push(aI) : KI.includes(LI) && XI.push(aI);
        return [...eI, ...AI, ...XI]
      }(KI.map((II => cu(II).toLowerCase())), aI);
      for (const [GI, uI] of(0, XK.creativeAltNames)())
        for (const II of uI)
          if (II.toLowerCase().includes(aI)) {
            const II = KI.indexOf(GI);
            fI.includes(II) || fI.push(II)
          } return fI.filter(SI)
    }
    var Bu = eI(39195);

    function hu(II) {
      return II > yL.h
    }

    function pu(II) {
      const LI = II / 2,
        eI = [];
      for (let AI = 0; AI < LI / 6; AI++)
        for (let II = 0; II < 12; II++) {
          const XI = II < 6 ? 0 : LI;
          eI.push(XI + 6 * AI + II % 6)
        }
      return eI
    }

    function zu(II) {
      let {
        numSlots: LI,
        renderSlot: eI
      } = II;
      const {
        t: AI
      } = (0, CI.C)(), XI = (0, aI.useRef)(null);
      var KI;
      return KI = XI, (0, aI.useLayoutEffect)((() => {
        var II;
        const LI = null === (II = KI.current) || void 0 === II ? void 0 : II.closest(".InvenBody");
        if (!LI) return;
        const eI = () => {
          LI.style.zoom = "";
          const II = parseFloat(getComputedStyle(document.documentElement).fontSize),
            eI = window.innerWidth - 2 * II,
            AI = LI.getBoundingClientRect().width;
          AI > eI && (LI.style.zoom = "" + eI / AI)
        };
        return eI(), window.addEventListener("resize", eI), () => {
          window.removeEventListener("resize", eI), LI.style.zoom = ""
        }
      }), [KI]), (0, yI.jsxs)("div", {
        ref: XI,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, yI.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: AI("doubleChest:title")
        }), (0, yI.jsx)("div", {
          className: "GridItemSlots",
          children: pu(LI).map((II => eI(II)))
        })]
      })
    }

    function du(II) {
      let {
        nL: LI,
        initialPasskey: eI
      } = II;
      const {
        t: AI
      } = (0, CI.C)(), [XI, KI] = (0, aI.useState)(eI), [SI, fI] = (0, aI.useState)(eI);
      (0, aI.useEffect)((() => {
        KI(eI), fI(eI)
      }), [...LI]);
      return (0, yI.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, yI.jsx)("div", {
          className: "SmallTextBold",
          children: AI("ironChest:currentPasskey", {
            currentPasskey: XI.join("")
          })
        }), (0, yI.jsx)(zG, {
          className: "IronChestPasskeyEditor",
          fS: SI,
          onPasskeyUpdated: fI,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            vI.gameBridge.send("changeIronChestPasskey", {
              pos: [...LI],
              fS: [...SI]
            }), KI([...SI])
          }
        })]
      })
    }

    function Cu(II, LI) {
      return "Iron" === II.type && II.ironChest.ownerDbId === LI
    }

    function wu(II) {
      let {
        variation: LI,
        canCraft: eI,
        show: AI,
        creativeMounted: XI,
        specialItemRef: aI,
        draggedInfo: KI,
        getSetHovering: fI,
        getPointerDownForIdx: GI,
        getPointerUpForIdx: uI,
        enchantingTablePosition: TI,
        enchantingTableBlockName: HI,
        selectedCraftable: vI,
        dispatchSelectedCraftable: cI,
        creativeScrollDiv: JI,
        creativeSearchVal: BI,
        setCreativeSearchVal: hI,
        creativeCategory: pI,
        setCreativeCategory: zI,
        onCraft: dI
      } = II;
      const {
        userContext: wI
      } = (0, EX.d)(), {
        t: mI
      } = (0, CI.C)(), UI = (0, qI.i)("inventory", (II => II.chest)), sI = (0, qI.i)("inventory", (II => II.player.length)), WI = (0, qI.i)("inventory", (II => II.creative));
      if (0 === sI) return null;
      let FI, lI;
      const nI = II => {
          const LI = sI + II;
          return (0, yI.jsx)(IL, {
            idx: LI,
            draggedInfo: KI,
            specialItemInfo: aI.current,
            setHovered: fI(LI),
            pointerDown: GI(LI),
            pointerUp: uI(LI)
          }, LI)
        },
        DI = UI ? (0, Bu.c)(UI.type) : null;
      if (DI) FI = SI()("InvenLeftSideChestCustom", DI.className), lI = (0, yI.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: DI.render({
          nL: UI.pos,
          renderSlot: nI
        })
      });
      else if (UI) {
        const II = UI.pos,
          LI = "Iron" === UI.type || "Moonstone" === UI.type ? UI.type : "Standard";
        FI = `InvenLeftSideChest${LI}`;
        const eI = hu(UI.numSlots);
        lI = (0, yI.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [Cu(UI, wI.whamm) && (0, yI.jsx)(du, {
            nL: II,
            initialPasskey: UI.ironChest.fS
          }), eI && (0, yI.jsx)(zu, {
            numSlots: UI.numSlots,
            renderSlot: nI
          }), !eI && (0, yI.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, yI.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: mI("Moonstone" === LI ? "item:moonstoneChest" : "Iron" === LI ? "item:ironChest" : "item:chest")
            }), (0, yI.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(UI.numSlots).fill(0).map(((II, LI) => nI(LI)))
            })]
          })]
        })
      } else if (!WI || LI && eI)
        if (eI && "Enchanting Table" === LI) FI = `InvenLeftSide${(null!==HI&&void 0!==HI?HI:"").replace(/ /gi,"")}`, lI = (0, yI.jsx)(sG, {
          specialItemInfo: aI.current,
          setHovered: fI,
          pointerDown: GI(tI),
          pointerUp: uI(tI),
          enchantingTablePosition: TI,
          enchantingTableBlockName: HI
        });
        else if (eI && "Salvaging Table" === LI) FI = "InvenLeftSideSalvagingTable", lI = (0, yI.jsx)(FG, {
        specialItemInfo: aI.current,
        setSpecialItemInfo: II => {
          aI.current = II
        },
        setHovered: fI,
        pointerDown: GI(tI),
        pointerUp: uI(tI)
      });
      else {
        if (!eI) return null;
        FI = `InvenLeftSide${(null!==LI&&void 0!==LI?LI:"HandCrafting").replace(/ /gi,"")}`, lI = (0, yI.jsx)(Lu, {
          show: AI,
          onCraft: dI,
          craftingStation: LI,
          selectedCraftable: vI,
          dispatchSelectedCraftable: cI,
          setHovered: fI()
        })
      } else FI = "InvenLeftSideCreative", lI = XI ? (0, yI.jsx)(vu, {
        creativeScrollDiv: JI,
        playerInvenNumSlots: sI,
        getSetHoveringForIdx: fI,
        getPointerDownForIdx: GI,
        getPointerUpForIdx: uI,
        creativeSearchVal: BI,
        setCreativeSearchVal: hI,
        creativeCategory: pI,
        setCreativeCategory: zI,
        show: AI
      }) : null;
      const OI = !!UI || eI && !!LI;
      return (0, yI.jsx)(CX.b, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${FI}`,
        "data-pad-inventory-start": OI ? "" : void 0,
        children: lI
      })
    }
    var mu = eI(716),
      Uu = eI(23930),
      su = eI(23937),
      Wu = eI(23944);
    const Fu = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: eI(23946)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: su
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: Wu
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: eI(23955)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: Uu
      }
    };

    function lu(II) {
      const {
        sprite: LI,
        image: eI
      } = Fu[II];
      return gf(LI, Rf.c.ITEM, eI)
    }

    function nu(II) {
      let {
        draggedInfo: LI,
        specialItemInfo: eI,
        craftFlyAnims: AI,
        getSetHovering: XI,
        getPointerDownForIdx: aI,
        getPointerUpForIdx: KI,
        variation: SI,
        canCraft: fI,
        isNewSlot: GI
      } = II;
      const uI = (0, qI.i)("inventory", (II => II.player.length));
      return 0 === uI ? null : (0, yI.jsxs)(CX.b, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, yI.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(mu.c.length).fill(0).map(((II, TI) => {
            const HI = uI - mu.c.length + TI;
            return (0, yI.jsx)(IL, {
              idx: HI,
              draggedInfo: LI,
              specialItemInfo: eI,
              craftFlyHoldbackInfo: SL(AI, HI),
              setHovered: XI(HI),
              pointerDown: aI(HI),
              pointerUp: KI(HI),
              defaultIconB64: lu(mu.c[TI]),
              variation: fI ? SI : void 0,
              showNewDot: GI(HI)
            }, HI)
          }))
        }), (0, yI.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(uI - 10 - mu.c.length).fill(0).map(((II, TI) => {
            const HI = uI - mu.c.length - TI - 1;
            return (0, yI.jsx)(IL, {
              idx: HI,
              draggedInfo: LI,
              specialItemInfo: eI,
              craftFlyHoldbackInfo: SL(AI, HI),
              setHovered: XI(HI),
              pointerDown: aI(HI),
              pointerUp: KI(HI),
              variation: fI ? SI : void 0,
              showNewDot: GI(HI)
            }, HI)
          }))
        })]
      })
    }
    var Du = eI(5639);
    const Ou = {};

    function Mu(II, LI) {
      var eI, AI, XI, aI, KI, SI, fI, GI;
      return II.name === LI.name && ((null === (eI = II.attributes) || void 0 === eI || null === (AI = eI.customAttributes) || void 0 === AI ? void 0 : AI.stackKey) === (null === (XI = LI.attributes) || void 0 === XI || null === (aI = XI.customAttributes) || void 0 === aI ? void 0 : aI.stackKey) && (!0 !== (null === (KI = II.attributes) || void 0 === KI || null === (SI = KI.customAttributes) || void 0 === SI ? void 0 : SI.unstackable) && !0 !== (null === (fI = LI.attributes) || void 0 === fI || null === (GI = fI.customAttributes) || void 0 === GI ? void 0 : GI.unstackable)))
    }

    function Nu(II) {
      const {
        e: LI,
        idx: eI
      } = II, AI = (0, gI.j)(II.readInventory(), eI), XI = (0, gI.r)(LI); - 1 === eI ? function(II, LI) {
        const {
          draggedInfoRef: eI,
          removeItem: AI,
          removeDraggedInfoRef: XI,
          close: aI
        } = II;
        if (eI.current) {
          const II = LI && eI.current.amount || 1;
          AI(eI.current.idx, II, !0) && (eI.current.amount -= II, eI.current.amount <= 0 && XI())
        } else LI && aI()
      }(II, XI) : eI === tI ? function(II, LI) {
        const {
          e: eI,
          draggedInfoRef: AI,
          specialItemRef: XI,
          moveAmtIntoSlot: aI,
          removeDraggedInfoRef: KI
        } = II;
        if ((0, gI.A)(eI) && XI.current) XI.current = null;
        else if (AI.current && XI.current && (AI.current.idx === XI.current.idx || Mu(AI.current, XI.current)) && AI.current.amount > 0 && XI.current.amount > 0 && XI.current.amount < hG.i.maxItemStackSize)
          if (AI.current.idx === XI.current.idx) {
            if (LI) {
              const II = Math.min(AI.current.amount, hG.i.maxItemStackSize - XI.current.amount);
              XI.current.amount += II, AI.current.amount -= II
            } else AI.current.amount--, XI.current.amount++;
            AI.current.amount <= 0 && KI()
          } else if (LI) {
          const II = Math.min(AI.current.amount, hG.i.maxItemStackSize - XI.current.amount);
          aI(XI.current.idx, II) && (XI.current.amount += II)
        } else {
          aI(XI.current.idx, 1) && XI.current.amount++
        } else if (AI.current && !XI.current && !LI && AI.current.amount > 0) AI.current.amount--, XI.current = {
          idx: AI.current.idx,
          name: AI.current.name,
          attributes: AI.current.attributes,
          amount: 1
        }, AI.current.amount <= 0 && KI();
        else {
          const II = AI.current;
          AI.current = XI.current, XI.current = II
        }
      }(II, XI) : (0, gI.A)(LI) ? function(II, LI) {
        var eI, AI;
        const {
          idx: XI,
          draggedInfoRef: aI,
          specialItemRef: KI,
          canCraft: SI,
          variation: fI,
          swapSlots: GI,
          moveIntoSlots: uI
        } = II;
        if (!LI) return;
        let yI = LI.amount;
        XI === (null === (eI = aI.current) || void 0 === eI ? void 0 : eI.idx) && (yI = aI.current.amount <= 0 ? 0 : LI.amount - aI.current.amount);
        XI === (null === (AI = KI.current) || void 0 === AI ? void 0 : AI.idx) && (yI = KI.current.amount <= 0 ? 0 : LI.amount - KI.current.amount);
        if (0 === yI) return;
        const TI = II.readInventory(),
          HI = TI.player.length,
          vI = TI.chest,
          cI = HI - mu.c.length,
          JI = () => {
            if (!(0, PI.j)()) return void uI(10, cI, XI, yI);
            const II = II => {
              const eI = (0, gI.j)(TI, II);
              return eI ? {
                amount: eI.amount,
                stacksWithMoved: Mu(eI, LI)
              } : null
            };
            for (const LI of ((II, LI, eI, AI, XI) => {
                const aI = [];
                let KI = AI;
                if (null !== AI) {
                  let SI = 0;
                  for (let AI = LI; AI < eI; AI++) {
                    const LI = II(AI);
                    null !== LI && void 0 !== LI && LI.stacksWithMoved && null !== LI.amount && LI.amount > 0 && (SI += Math.max(0, XI - LI.amount))
                  }
                  const fI = Math.min(AI, SI);
                  if (fI > 0 && (aI.push({
                      start: LI,
                      end: eI,
                      amount: fI
                    }), KI = AI - fI), KI <= 0) return aI
                }
                for (let SI = eI - 1; SI >= LI; SI--)
                  if (null === II(SI)) {
                    aI.push({
                      start: SI,
                      end: SI + 1,
                      amount: KI
                    });
                    break
                  } return aI
              })(II, 10, cI, yI, hG.i.maxItemStackSize)) uI(LI.start, LI.end, XI, LI.amount)
          };
        if (!SI || "Enchanting Table" !== fI && "Salvaging Table" !== fI) {
          const eI = (0, YI.wb)(LI.name),
            AI = eI ? (0, YI.sb)(eI) : null;
          if (!mu.c.includes(eI) || XI !== AI && (0, gI.n)(TI, II.itemInfo, AI, XI))
            if (vI) {
              const [II, LI] = (0, gI.y)(TI, XI);
              uI(II, LI, XI, yI)
            } else TI.creative ? XI < 10 ? JI() : XI < HI ? uI(0, 10, XI, yI) : uI(0, HI - mu.c.length, XI, null !== LI.amount ? hG.i.maxItemStackSize : null) : XI < 10 ? JI() : uI(0, 10, XI, yI);
          else XI < HI - mu.c.length || XI >= HI ? GI(AI, XI) : (uI(0, HI - mu.c.length, AI, yI), yG.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else KI.current = {
          idx: XI,
          name: LI.name,
          attributes: LI.attributes,
          amount: null !== LI.amount ? yI : 0
        }
      }(II, AI) : II.draggedInfoRef.current ? function(II, LI, eI, AI) {
        const {
          draggedInfoRef: XI,
          specialItemRef: aI,
          moveAmtIntoSlot: KI,
          swapSlots: SI,
          removeItem: fI,
          removeDraggedInfoRef: GI
        } = II, uI = II.readInventory(), yI = XI.current.idx;
        if (eI && (LI === yI || Mu(XI.current, eI)) && XI.current.amount > 0 && (0, gI.e)(eI) > 0 && (eI.amount < hG.i.maxItemStackSize || LI === yI)) AI ? eI.amount + XI.current.amount <= hG.i.maxItemStackSize || LI === yI ? KI(LI, XI.current.amount) : KI(LI, hG.i.maxItemStackSize - eI.amount) : KI(LI, 1);
        else if (XI.current.amount > 0 && !eI) KI(LI, AI ? XI.current.amount : 1);
        else if (AI || eI || 0 === XI.current.amount)
          if (uI.creative && !uI.chest && LI >= uI.player.length) {
            const II = 0 === XI.current.amount ? 1 : XI.current.amount;
            fI(XI.current.idx, II, !1) && GI()
          } else {
            var TI;
            const eI = (null === (TI = aI.current) || void 0 === TI ? void 0 : TI.idx) === LI;
            if (SI(LI, XI.current.idx)) {
              const AI = II.readInventory(),
                KI = (0, gI.j)(AI, yI),
                SI = !AI.chest && AI.creative && XI.current.idx >= AI.player.length;
              if (KI && XI.current.idx !== LI && !SI) {
                let II = (0, gI.e)(KI);
                eI && (II -= aI.current.amount), XI.current = eI && 0 === II ? null : {
                  idx: XI.current.idx,
                  name: KI.name,
                  attributes: KI.attributes,
                  amount: II
                }
              } else GI()
            }
          }
        else KI(LI, 1)
      }(II, eI, AI, XI) : function(II, LI, eI, AI) {
        var XI;
        const {
          draggedInfoRef: aI,
          specialItemRef: KI
        } = II;
        if (!eI) return;
        let SI = (0, gI.e)(eI);
        const fI = (null === (XI = KI.current) || void 0 === XI ? void 0 : XI.idx) === LI;
        fI && (SI -= KI.current.amount);
        AI || (SI = Math.ceil(SI / 2));
        aI.current = fI && 0 === SI ? null : {
          idx: LI,
          name: eI.name,
          attributes: eI.attributes,
          amount: SI
        }
      }(II, eI, AI, XI)
    }

    function Zu(II, LI, eI) {
      return Math.round((LI + II) * eI) / eI - LI
    }
    const ju = new WeakMap;

    function Qu(II) {
      const LI = window.devicePixelRatio || 1,
        eI = ju.get(II);
      if (eI && eI.pixelRatio === LI && eI.width === window.innerWidth && eI.height === window.innerHeight) return eI;
      let AI = 0,
        XI = 0;
      const aI = II.offsetParent;
      if (aI) {
        const II = aI.getBoundingClientRect();
        AI = II.left + aI.clientLeft, XI = II.top + aI.clientTop
      }
      const KI = {
        left: AI,
        top: XI,
        pixelRatio: LI,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, cL.Z)(document)
      };
      return ju.set(II, KI), KI
    }

    function iu(II, LI, eI) {
      const {
        left: AI,
        top: XI,
        pixelRatio: aI
      } = Qu(II);
      return `translate(${Zu(LI,AI,aI)}px, ${Zu(eI,XI,aI)}px)`
    }

    function Vu(II) {
      const {
        halfRem: LI
      } = Qu(II);
      return iu(II, LI, LI)
    }

    function Eu(II, LI) {
      return !!LI && LI.name === II.name
    }

    function xu(II) {
      return (0, aI.useMemo)((() => {
        const LI = new Map;
        return function() {
          let eI = LI.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === eI && (eI = II(...arguments), LI.set(arguments.length <= 0 ? void 0 : arguments[0], eI)), eI
        }
      }), [II])
    }
    var Yu = eI(7662);

    function ru(II, LI, eI) {
      let AI = 0,
        XI = null;
      const aI = () => {
        const eI = II.slice(AI, AI + 12);
        return AI += eI.length, LI(eI) && AI < II.length
      };
      if (!aI()) return null;
      const KI = () => {
        XI = function(II) {
          let LI = !1;
          const eI = (0, Yu.E)((() => {
            eI(), queueMicrotask((() => {
              LI || II()
            }))
          }));
          return () => {
            LI = !0, eI()
          }
        }((() => {
          XI = null;
          let II = !1;
          try {
            II = aI()
          } finally {
            II ? KI() : eI()
          }
        }))
      };
      return KI(), {
        cancel: () => {
          var II;
          null === (II = XI) || void 0 === II || II(), XI = null
        }
      }
    }

    function Ru(II, LI) {
      return Math.hypot(II.x - LI.x, II.y - LI.y) <= 24
    }

    function qu(II, LI) {
      const eI = II.player.length;
      return !(LI < 0) && (LI < eI ? LI < eI - mu.c.length : !!II.chest && LI < eI + II.chest.numSlots)
    }

    function tu(II, LI, eI) {
      var AI, XI;
      const aI = (0, gI.j)(II, LI.idx);
      if (!aI || null === aI.amount || LI.amount <= 0 || !qu(II, LI.idx)) return null;
      const KI = II.player.length,
        SI = !!(0, Bu.c)(null !== (AI = null === (XI = II.chest) || void 0 === XI ? void 0 : XI.type) && void 0 !== AI ? AI : null);
      if (LI.idx >= KI && SI) return null;
      let fI = hG.i.maxItemStackSize - aI.amount;
      const GI = function(II) {
          var LI, eI;
          const AI = [],
            XI = II.player.length + (null !== (LI = null === (eI = II.chest) || void 0 === eI ? void 0 : eI.numSlots) && void 0 !== LI ? LI : 0);
          for (let aI = 0; aI < XI; aI++) qu(II, aI) && AI.push(aI);
          return AI
        }(II).flatMap((AI => {
          const XI = (0, gI.j)(II, AI),
            fI = AI >= KI;
          return AI !== LI.idx && AI !== (null === eI || void 0 === eI ? void 0 : eI.idx) && !(SI && fI) && !!XI && null !== XI.amount && XI.amount > 0 && Mu(XI, aI) ? [{
            idx: AI,
            amount: XI.amount
          }] : []
        })),
        uI = II => II >= hG.i.maxItemStackSize ? 1 : 0;
      GI.sort(((II, LI) => uI(II.amount) - uI(LI.amount)));
      const yI = [];
      for (const HI of GI) {
        if (fI <= 0) break;
        const II = Math.min(HI.amount, fI);
        yI.push({
          from: HI.idx,
          amount: II
        }), fI -= II
      }
      if (0 === yI.length) return null;
      const TI = (null === eI || void 0 === eI ? void 0 : eI.idx) === LI.idx ? eI.amount : 0;
      return {
        moves: yI,
        heldBase: aI.amount - TI
      }
    }

    function gu(II, LI, eI, AI) {
      if (LI.amount <= 0 || eI === (null === AI || void 0 === AI ? void 0 : AI.idx) || !qu(II, eI) || function(II, LI) {
          return II.creative && !II.chest && LI >= II.player.length
        }(II, LI.idx)) return null;
      const XI = (0, gI.j)(II, eI);
      var aI;
      if (eI === LI.idx) return hG.i.maxItemStackSize - (XI ? (null !== (aI = XI.amount) && void 0 !== aI ? aI : 0) - LI.amount : 0);
      if (!XI) return hG.i.maxItemStackSize;
      if (null === XI.amount || !Mu(XI, LI)) return null;
      const KI = hG.i.maxItemStackSize - XI.amount;
      return KI > 0 ? KI : null
    }
    const Pu = "data-spread-amount";

    function bu() {
      return vI.gameBridge.latest("inventory")
    }
    const ku = new WeakSet;

    function ou(II, LI, eI) {
      if (!Eu(II, LI)) return null;
      const AI = LI.amount - ((null === eI || void 0 === eI ? void 0 : eI.idx) === II.idx ? eI.amount : 0);
      return function(II) {
        return ku.has(II)
      }(II) && AI < II.amount ? AI > 0 ? AI : null : LI.amount < II.amount ? null : II.amount
    }

    function Iy(II) {
      return "mouse" === II.pointerType && void 0 !== II.pointerId && !(0, gI.A)(II)
    }

    function Ly(II) {
      return document.querySelectorAll(`[data-inven-idx="${II}"]`)
    }

    function ey(II) {
      for (const LI of II) Ly(LI).forEach((II => {
        II.removeAttribute(Pu)
      }))
    }

    function Ay(II) {
      const {
        show: LI
      } = II, eI = (0, aI.useRef)(II);
      eI.current = II;
      const AI = (0, aI.useRef)(null),
        XI = (0, aI.useRef)(null),
        KI = (0, aI.useRef)(null),
        SI = (0, aI.useRef)(function() {
          let II = null;
          return {
            iy: LI => {
              II = {
                ...LI,
                lifted: !1
              }
            },
            lift: (LI, eI, AI, XI) => {
              var aI;
              (null === (aI = II) || void 0 === aI ? void 0 : aI.pointerId) === LI && (XI === II.idx && Ru(II, {
                x: eI,
                y: AI
              }) ? II.lifted = !0 : II = null)
            },
            take: LI => {
              const eI = II;
              if (II = null, null === eI || void 0 === eI || !eI.lifted || eI.idx !== LI.idx) return !1;
              const AI = LI.timeStamp - eI.timeStamp;
              return AI >= 0 && AI <= 400 && Ru(eI, LI)
            },
            forget: () => {
              II = null
            }
          }
        }()),
        fI = (0, aI.useRef)([]),
        GI = (0, aI.useRef)(null),
        uI = (0, aI.useRef)(null),
        yI = (II, LI) => function(II, LI, eI, AI, XI) {
          if (0 === eI.length) return [];
          const aI = "even" === AI ? Math.floor(LI.amount / eI.length) : 1;
          return eI.map((eI => {
            var AI;
            return {
              idx: eI,
              amount: Math.min(aI, null !== (AI = gu(II, LI, eI, XI)) && void 0 !== AI ? AI : 0)
            }
          })).filter((II => II.amount > 0))
        }(bu(), LI, II.slots, II.mode, eI.current.specialItemRef.current),
        TI = (0, aI.useCallback)((() => {
          var II;
          const LI = XI.current;
          return XI.current = null, null === (II = KI.current) || void 0 === II || II.remove(), KI.current = null, ey(fI.current), fI.current = [], LI
        }), []),
        HI = () => {
          uI.current = null
        },
        cI = (0, aI.useCallback)((() => {
          var II;
          null === (II = uI.current) || void 0 === II || II.cancel(), uI.current = null
        }), []),
        JI = II => {
          const LI = TI();
          null !== LI && void 0 !== LI && LI.touch && (GI.current = LI.pointerId);
          const {
            draggedInfoRef: AI,
            click: XI,
            itemsMoveable: aI,
            moveAmtIntoSlot: KI,
            rerender: SI
          } = eI.current, fI = AI.current;
          if (!LI || !fI || !aI) return;
          const vI = II ? Math.hypot(II.clientX - LI.press.clientX, II.clientY - LI.press.clientY) : 1 / 0,
            cI = II && II.timeStamp - LI.press.timeStamp <= 300 && vI <= 8;
          if (LI.OS && cI && hI(LI.slots[0])) return;
          if (1 === LI.slots.length) return void XI(LI.press, LI.slots[0]);
          const JI = yI(LI, fI).sort(((II, LI) => Number(II.idx === fI.idx) - Number(LI.idx === fI.idx)));
          uI.current = ru(JI, (II => {
            if (AI.current !== fI || !eI.current.itemsMoveable) return !1;
            for (const LI of II) AI.current && KI(LI.idx, LI.amount);
            return SI(), AI.current === fI
          }), HI)
        },
        BI = II => {
          XI.current = II;
          const LI = II => {
              var LI;
              const AI = XI.current;
              if (!AI || II.pointerId !== AI.pointerId || (0, NG.q)(II)) return;
              if (0 === (II.buttons & (0 === AI.button ? 1 : 2))) return void JI(II);
              const {
                draggedInfoRef: aI,
                specialItemRef: KI
              } = eI.current, SI = aI.current, GI = null === (LI = document.elementFromPoint(II.clientX, II.clientY)) || void 0 === LI ? void 0 : LI.closest("[data-inven-idx]"), uI = GI ? parseInt(GI.getAttribute("data-inven-idx")) : NaN;
              SI && !Number.isNaN(uI) && function(II, LI, eI, AI, XI) {
                return !eI.includes(AI) && eI.length < LI.amount && null !== gu(II, LI, AI, XI)
              }(bu(), SI, AI.slots, uI, KI.current) && (AI.slots.push(uI), (II => {
                ey(fI.current);
                const LI = eI.current.draggedInfoRef.current,
                  AI = LI && II.slots.length >= 2 ? yI(II, LI) : [];
                for (const eI of AI) Ly(eI.idx).forEach((II => {
                  II.setAttribute(Pu, String(eI.amount))
                }));
                fI.current = AI.map((II => II.idx))
              })(AI))
            },
            AI = II => {
              const LI = XI.current;
              II.pointerId === (null === LI || void 0 === LI ? void 0 : LI.pointerId) && (LI.touch && "pointercancel" === II.type ? TI() : JI(II))
            },
            aI = () => {
              var II;
              if (null !== (II = XI.current) && void 0 !== II && II.touch) return GI.current = XI.current.pointerId, void TI();
              JI()
            },
            SI = II => {
              II.preventDefault()
            };
          document.addEventListener("pointermove", LI, !0), document.addEventListener("pointerup", AI, !0), document.addEventListener("pointercancel", AI, !0), document.addEventListener("dragstart", SI, !0), window.addEventListener("blur", aI), KI.current = {
            remove: () => {
              document.removeEventListener("pointermove", LI, !0), document.removeEventListener("pointerup", AI, !0), document.removeEventListener("pointercancel", AI, !0), document.removeEventListener("dragstart", SI, !0), window.removeEventListener("blur", aI)
            }
          }
        },
        hI = II => {
          var LI, AI;
          const {
            draggedInfoRef: XI,
            specialItemRef: aI,
            rerender: KI
          } = eI.current, SI = XI.current;
          if (!SI || SI.idx !== II) return !1;
          const fI = tu(bu(), SI, aI.current);
          if (!fI) return !1;
          let GI = 0;
          const yI = (null !== (LI = null === (AI = (0, gI.j)(bu(), II)) || void 0 === AI ? void 0 : AI.amount) && void 0 !== LI ? LI : 0) - fI.heldBase;
          return uI.current = ru(fI.moves, (LI => {
            if (XI.current !== SI || !eI.current.itemsMoveable) return !1;
            const AI = GI;
            for (const eI of LI) aI = II, uI = eI.from, TI = eI.amount, vI.gameBridge.send("moveInventoryItem", {
              from: uI,
              to: aI,
              amount: TI
            }) && (GI += eI.amount);
            var aI, uI, TI, HI, cI;
            GI > AI && (SI.amount = (null !== (HI = null === (cI = (0, gI.j)(bu(), II)) || void 0 === cI ? void 0 : cI.amount) && void 0 !== HI ? HI : fI.heldBase + GI) - yI, ku.add(SI), KI());
            return GI > AI
          }), HI), GI > 0
        },
        pI = (II, LI) => !!hI(LI) && (GI.current = II.pointerId, !0),
        zI = (II, LI) => {
          var aI;
          const {
            draggedInfoRef: KI,
            specialItemRef: fI,
            click: yI
          } = eI.current, TI = function(II) {
            return (0, gI.t)(II) && void 0 !== II.pointerId && !(0, gI.A)(II)
          }(II);
          if (GI.current = null, uI.current && (Iy(II) || TI)) return void(TI && (GI.current = II.pointerId));
          if (!Iy(II) && !TI || LI < 0 || XI.current) return AI.current = null, SI.current.forget(), void yI(II, LI);
          const HI = AI.current;
          AI.current = null;
          const vI = TI && 0 === II.button ? {
              pointerId: II.pointerId,
              idx: LI,
              x: II.clientX,
              y: II.clientY,
              timeStamp: II.timeStamp
            } : null,
            cI = null !== vI && SI.current.take(vI);
          vI || SI.current.forget();
          const JI = !TI && 0 === II.button && (null === HI || void 0 === HI ? void 0 : HI.idx) === LI && II.timeStamp - HI.timeStamp <= 300,
            zI = KI.current;
          if (cI && (null === zI || void 0 === zI ? void 0 : zI.idx) === LI && pI(II, LI)) return;
          if (zI && (TI ? 0 === II.button : 0 === II.button || 2 === II.button) && null !== gu(bu(), zI, LI, fI.current)) return void BI({
            pointerId: II.pointerId,
            button: II.button,
            mode: 0 === II.button ? "even" : "one",
            slots: [LI],
            press: II,
            touch: TI,
            OS: JI
          });
          if (JI && hI(LI)) return;
          yI(II, LI);
          const dI = !zI && (null === (aI = KI.current) || void 0 === aI ? void 0 : aI.idx) === LI;
          if (!TI && dI && 0 === II.button && (AI.current = {
              idx: LI,
              timeStamp: II.timeStamp
            }), vI && dI) {
            if (cI && pI(II, LI)) return;
            SI.current.iy(vI)
          }
        },
        dI = (0, aI.useRef)(zI);
      dI.current = zI;
      const CI = (0, aI.useCallback)(((II, LI) => {
        dI.current(II, LI)
      }), []);
      (0, aI.useEffect)((() => {
        if (!LI) return;
        const II = SI.current,
          eI = LI => {
            var eI;
            const AI = null === (eI = document.elementFromPoint(LI.clientX, LI.clientY)) || void 0 === eI ? void 0 : eI.closest("[data-inven-idx]");
            II.lift(LI.pointerId, LI.clientX, LI.clientY, AI ? parseInt(AI.getAttribute("data-inven-idx")) : NaN)
          },
          AI = () => {
            II.forget()
          };
        return document.addEventListener("pointerup", eI, !0), document.addEventListener("pointercancel", AI, !0), () => {
          document.removeEventListener("pointerup", eI, !0), document.removeEventListener("pointercancel", AI, !0)
        }
      }), [LI]), (0, aI.useEffect)((() => (LI || (TI(), cI(), AI.current = null, SI.current.forget()), () => {
        TI(), cI()
      })), [LI, TI, cI]);
      const wI = (0, aI.useCallback)((() => null !== XI.current || null !== uI.current), []),
        mI = (0, aI.useCallback)((II => GI.current === II), []);
      return {
        slotPress: CI,
        spreadPending: wI,
        consumeSpreadRelease: (0, aI.useCallback)((II => {
          const LI = GI.current === II;
          return LI && (GI.current = null), LI
        }), []),
        touchPressConsumed: mI
      }
    }

    function Xy() {
      return vI.gameBridge.latest("inventory")
    }

    function ay(II, LI, eI) {
      return vI.gameBridge.send("removeInventoryItem", {
        slot: II,
        amount: LI,
        drop: eI
      })
    }

    function Ky(II) {
      return (0, gI.i)(II, vI.gameBridge.latest("itemInfo"), vI.gameBridge.latest("stationItems").enchantable)
    }

    function Sy(II) {
      let {
        show: LI,
        close: eI,
        canCraft: AI,
        variation: XI,
        inventoryItemsMoveable: KI,
        setCraftFlyAnims: SI
      } = II;
      (0, qI.m)("itemInfo");
      const [fI, GI] = (0, aI.useState)(null), [uI, yI] = (0, aI.useState)(null), [TI, HI] = (0, aI.useState)(!1), cI = (0, aI.useRef)(null), JI = (0, aI.useRef)(null), BI = (0, aI.useRef)(null), hI = (0, aI.useRef)(null), [pI, zI] = (0, aI.useReducer)((II => II + 1), 0), dI = (0, aI.useCallback)((() => {
        LI && zI()
      }), [LI, zI]), CI = (0, aI.useCallback)((() => {
        JI.current = null, iI.current = null, dI()
      }), [dI]), wI = (0, aI.useCallback)(((II, LI) => {
        SI((eI => eI.map((eI => "ingredient" === eI.kind ? eI : eI.Nf === II ? {
          ...eI,
          Nf: LI,
          to: (0, gI.h)(LI)
        } : eI.Nf === LI ? {
          ...eI,
          Nf: II,
          to: (0, gI.h)(II)
        } : eI))))
      }), [SI]), mI = (0, aI.useCallback)(((II, LI) => {
        const eI = xI.current;
        if (eI.x = II, eI.y = LI, cI.current) !rI.current.isTouch || rI.current.itemBeingDragged && !iI.current ? (cI.current.style.transform = iu(cI.current, eI.x, eI.y), HI(rI.current.isTouch && !iI.current)) : (cI.current.style.transform = Vu(cI.current), HI(!0));
        else if (hI.current) {
          const eI = hI.current;
          let AI = II + 10,
            XI = LI + 10;
          const aI = eI.offsetWidth,
            KI = eI.offsetHeight;
          AI + aI > window.innerWidth && (AI = II - aI - 10), XI + KI > window.innerHeight && (XI = LI - KI - 10), AI < 0 && (AI = 0), XI < 0 && (XI = 0), hI.current.style.transform = `translate(${AI}px, ${XI}px)`
        }
      }), []), UI = (0, aI.useCallback)((II => (LI, eI, AI) => {
        if (GI(LI && void 0 !== II ? II : null), LI) {
          if (void 0 === II && !eI) return void
          function(II, LI) {
            const eI = new Date;
            console.error(`${eI.getUTCHours()}:${eI.getUTCMinutes()}:${eI.getUTCSeconds()}`, II, LI, null === LI || void 0 === LI ? void 0 : LI.stack), (0, Du.logError)("warning", `${II}\n ${LI} "\n" ${null===LI||void 0===LI?void 0:LI.stack}`);
            const AI = II + LI + (null === LI || void 0 === LI ? void 0 : LI.stack);
            AI in Ou || ((0, Du.logError)("error", `${II}\n ${LI} "\n" ${null===LI||void 0===LI?void 0:LI.stack}`), Ou[AI] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== II) {
            var XI;
            const LI = Xy();
            let eI;
            if (eI = II === tI ? BI.current ? (0, gI.j)(LI, BI.current.idx) : null : (0, gI.j)(LI, II), !eI) return void yI(null);
            if ((null === (XI = BI.current) || void 0 === XI ? void 0 : XI.idx) === II) {
              if (0 === (0, gI.e)(eI) - BI.current.amount) return void yI(null)
            }
            yI(Ky(eI))
          } else yI({
            name: eI.name,
            desc: eI.desc,
            fontStyle: "normal"
          })
        } else yI(null);
        AI && setTimeout((() => {
          mI(AI.pageX, AI.pageY)
        }), 0)
      }), [mI]), sI = xu(UI), WI = (0, aI.useCallback)(((II, LI) => {
        const eI = vI.gameBridge.send("moveInventoryItem", {
          from: JI.current.idx,
          to: II,
          amount: LI
        });
        return eI ? (JI.current.amount -= LI, JI.current.amount <= 0 && CI()) : console.error("moveInventoryItem failed"), eI
      }), [CI]), FI = (0, aI.useCallback)(((II, LI) => {
        const eI = BI.current,
          AI = null === eI || void 0 === eI ? void 0 : eI.idx;
        eI && (eI.idx = function(II, LI, eI) {
          return II === LI ? eI : II === eI ? LI : II
        }(AI, II, LI));
        const XI = vI.gameBridge.send("swapInventorySlots", {
          a: II,
          b: LI
        });
        return XI ? wI(II, LI) : eI && (eI.idx = AI), XI
      }), [wI]), lI = (0, aI.useCallback)(((II, LI, eI, AI) => {
        const XI = vI.gameBridge.send("quickMoveInventoryItem", {
          slot: eI,
          start: II,
          end: LI,
          amount: AI
        });
        null !== XI && wI(eI, XI)
      }), [wI]), nI = (0, aI.useCallback)(((II, LI) => {
        var aI;
        ((II, LI, eI) => {
          const AI = II - (eI - mu.c.length);
          return !(!LI || AI < 0 || AI >= mu.c.length) && (0, YI.wb)(LI) !== mu.c[AI]
        })(LI, null === (aI = JI.current) || void 0 === aI ? void 0 : aI.name, Xy().player.length) || (Nu({
          e: II,
          idx: LI,
          readInventory: Xy,
          itemInfo: vI.gameBridge.latest("itemInfo"),
          draggedInfoRef: JI,
          specialItemRef: BI,
          moveAmtIntoSlot: WI,
          swapSlots: FI,
          moveIntoSlots: lI,
          removeItem: ay,
          removeDraggedInfoRef: CI,
          close: eI,
          canCraft: AI,
          variation: XI
        }), dI())
      }), [AI, eI, WI, lI, CI, FI, XI, dI]), DI = {
        show: LI,
        draggedInfoRef: JI,
        specialItemRef: BI,
        click: nI,
        itemsMoveable: KI,
        moveAmtIntoSlot: WI
      }, {
        slotPress: OI,
        spreadPending: MI,
        consumeSpreadRelease: NI,
        touchPressConsumed: ZI
      } = Ay({
        ...DI,
        rerender: dI
      }), jI = (0, aI.useRef)(0), QI = (0, aI.useRef)(null), iI = (0, aI.useRef)(null), VI = (0, aI.useRef)(null), EI = (0, aI.useRef)(new Set), xI = (0, aI.useRef)({
        x: 0,
        y: 0
      }), rI = (0, aI.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), RI = (0, aI.useCallback)((() => (VI.current = null, rI.current.itemBeingDragged = !1, clearTimeout(QI.current), !!iI.current && (iI.current = null, dI(), !0))), [dI]);
      (0, aI.useEffect)((() => {
        RI(), EI.current.clear()
      }), [LI]);
      const PI = II => void 0 !== II && (EI.current.has(II) || null !== VI.current && II !== VI.current),
        bI = II => {
          rI.current.isTouch = (0, gI.t)(II)
        },
        kI = xu((0, aI.useCallback)((II => LI => {
          const AI = (0, gI.t)(LI);
          if (AI || mI(LI.pageX, LI.pageY), KI)
            if (PI(LI.pointerId)) void 0 !== LI.pointerId && EI.current.add(LI.pointerId);
            else {
              if (bI(LI), AI) {
                jI.current = LI.timeStamp, rI.current.itemBeingDragged = !0, VI.current = LI.pointerId;
                const eI = (0, gI.j)(Xy(), II);
                if (eI && eI.amount && eI.amount > 0) {
                  const eI = LI.pageX,
                    AI = LI.pageY,
                    XI = xI.current.x,
                    aI = xI.current.y;
                  clearTimeout(QI.current), QI.current = setTimeout((() => {
                    if (JI.current && JI.current.idx === II && (Math.abs(eI - xI.current.x) < 20 && Math.abs(AI - xI.current.y) < 20 || XI === xI.current.x && aI === xI.current.y) && rI.current.itemBeingDragged && !MI() && !ZI(LI.pointerId)) {
                      const II = Xy(),
                        eI = II.creative && !II.chest && JI.current.idx >= hG.i.numInvenSlots && null !== (0, gI.j)(II, JI.current.idx).amount ? hG.i.maxItemStackSize : JI.current.amount;
                      iI.current = {
                        initTouchX: LI.pageX,
                        initTouchY: LI.pageY,
                        maxAmount: eI
                      }, JI.current.amount = Math.ceil(JI.current.amount / 2), cI.current.style.transform = Vu(cI.current), HI(!0), dI()
                    }
                  }), 500)
                }
              }
              OI(LI, II)
            }
          else - 1 === II && (0, gI.r)(LI) && eI()
        }), [mI, nI, OI, MI, ZI, KI, eI, dI])),
        oI = xu((0, aI.useCallback)((II => II => {
          if (PI(II.pointerId)) return;
          const LI = (0, gI.t)(II);
          if (bI(II), RI()) return;
          const eI = LI && NI(II.pointerId);
          if (LI && !eI && KI && JI.current && II.timeStamp - jI.current > 150) {
            const LI = function(II, LI, eI) {
              var AI;
              const XI = II.elementFromPoint(LI, eI);
              return null !== XI && XI.classList.contains(eu) ? null !== (AI = II.elementsFromPoint(LI, eI).find((II => !II.classList.contains(eu)))) && void 0 !== AI ? AI : null : XI
            }(document, II.clientX, II.clientY);
            if (null !== LI) {
              const eI = LI.getAttribute("data-inven-idx");
              null !== eI ? nI(II, parseInt(eI)) : LI.classList.contains("InventoryBackgroundScreen") && nI(II, -1)
            }
          }
          mI(II.pageX, II.pageY)
        }), [mI, nI, RI, NI, KI]));
      (0, aI.useEffect)((() => {
        let II;
        const eI = ["pointerup", "pointercancel"],
          AI = II => {
            EI.current.has(II.pointerId) ? setTimeout((() => {
              EI.current.delete(II.pointerId)
            }), 0) : II.pointerId === VI.current && setTimeout((() => {
              VI.current === II.pointerId && RI()
            }), 0)
          };
        if (LI) {
          for (const II of eI) document.addEventListener(II, AI, !0);
          if (!rI.current.isTouch) {
            const II = xI.current;
            mI(II.x, II.y)
          }
          II = II => {
            II.preventDefault(), PI(II.pointerId) || (bI(II), mI(II.pageX, II.pageY), iI.current && II.pointerId === VI.current && (II => {
              if (!JI.current) return iI.current = null, void dI();
              const {
                initTouchX: LI,
                maxAmount: eI
              } = iI.current, AI = (II.pageX - LI) * iI.current.maxAmount / 160, XI = Math.ceil(eI / 2) + Math.ceil(AI);
              JI.current.amount = Math.min(eI, Math.max(1, XI)), dI()
            })(II))
          }, document.addEventListener("pointermove", II, !0)
        }
        return () => {
          document.removeEventListener("pointermove", II, !0);
          for (const II of eI) document.removeEventListener(II, AI, !0)
        }
      }));
      const IL = (0, aI.useCallback)((() => {
          const II = JI.current;
          if (II) {
            const LI = ou(II, (0, gI.j)(Xy(), II.idx), BI.current);
            null === LI ? CI() : II.amount = LI
          }
        }), [CI]),
        LL = (0, aI.useCallback)((() => {
          const II = JI.current;
          if (II) {
            const LI = (0, gI.j)(Xy(), II.idx);
            Eu(II, LI) && (II.attributes = LI.attributes)
          }
        }), []);
      return {
        draggedDomRef: cI,
        draggedInfoRef: JI,
        specialItemRef: BI,
        hoverInfoDomRef: hI,
        longHoldSplitInfoRef: iI,
        currHoveredIdx: fI,
        currHoveredDisplayInfo: uI,
        displayDraggedItemName: TI,
        forceRerenderIfVisible: dI,
        removeDraggedInfoRef: CI,
        checkDraggedItemConsistencyWithInven: IL,
        refreshDraggedAttributes: LL,
        swapSlots: FI,
        getPointerDownForIdx: kI,
        getPointerUpForIdx: oI,
        getSetHovering: sI,
        setCurrHoveredDisplayInfo: yI,
        moveFollowerTo: mI
      }
    }
    class fy {
      constructor(II) {
        this.snapshot = [], this.newSlots = new Set, this.update(II, !1)
      }
      update(II, LI) {
        const eI = II.map((II => {
          var LI;
          return II ? {
            name: II.name,
            amount: null !== (LI = II.amount) && void 0 !== LI ? LI : 1
          } : null
        }));
        eI.forEach(((II, eI) => {
          const AI = this.snapshot[eI],
            XI = (null === II || void 0 === II ? void 0 : II.name) !== (null === AI || void 0 === AI ? void 0 : AI.name);
          (!II || XI || II.amount < AI.amount) && this.newSlots.delete(eI), LI && II && (XI || II.amount > AI.amount) && this.newSlots.add(eI)
        })), this.snapshot = eI
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(II) {
        return this.newSlots.has(II)
      }
    }
    const Gy = (II, LI, eI) => ({
        button: LI,
        shiftKey: eI,
        pageX: II.clientX,
        pageY: II.clientY,
        clientX: II.clientX,
        clientY: II.clientY,
        pointerType: "mouse"
      }),
      uy = II => {
        const LI = (0, aI.useRef)(II);
        LI.current = II, (0, aI.useEffect)((() => {
          if (!II.show) return;
          const eI = (II, eI, AI, XI) => {
              const {
                getPointerDownForIdx: aI,
                getPointerUpForIdx: KI
              } = LI.current;
              aI(II)(Gy(eI, AI, XI)), KI(II)(Gy(eI, AI, XI))
            },
            AI = {
              primary: (II, LI) => {
                eI(II, LI, 0, !1)
              },
              secondary: (II, LI) => {
                eI(II, LI, 2, !1)
              },
              quickMove: (II, LI) => {
                eI(II, LI, 0, !0)
              },
              dropHeld: (II, eI) => {
                LI.current.getPointerDownForIdx(-1)(Gy(eI, II ? 0 : 2, !1))
              },
              dropSlot: (II, eI) => {
                LI.current.dropFromIdx(II, eI)
              },
              swapWithHotbar: (II, eI) => {
                LI.current.swapWithHotbar(II, eI)
              },
              cancel: () => {
                LI.current.removeDraggedInfoRef()
              },
              isHolding: () => !!LI.current.draggedInfoRef.current,
              hasItemAt: II => {
                const {
                  draggedInfoRef: eI,
                  specialItemRef: AI
                } = LI.current;
                if (II === tI) return !!AI.current;
                const XI = (0, gI.j)(vI.gameBridge.latest("inventory"), II);
                return !!XI && ((II, LI, eI) => kI(LI, eI.map((LI => bI(LI, II)))))(II, (0, gI.e)(XI), [eI.current, AI.current]).shown
              },
              hover: (II, eI) => {
                const {
                  moveFollowerTo: AI,
                  getSetHovering: XI
                } = LI.current;
                AI(eI.clientX, eI.clientY), XI(null !== II && void 0 !== II ? II : void 0)(null !== II, void 0, {
                  pageX: eI.clientX,
                  pageY: eI.clientY
                })
              },
              moveTo: II => {
                LI.current.moveFollowerTo(II.clientX, II.clientY)
              },
              close: () => {
                LI.current.close()
              }
            };
          return (0, fG.n)(AI)
        }), [II.show])
      };

    function yy(II, LI) {
      return !!II.chest && !!(0, gI.j)(II, LI) && qu(II, LI)
    }

    function Ty(II, LI, eI) {
      const AI = II.chest,
        XI = (0, gI.j)(II, LI);
      if (!AI || !XI || !yy(II, LI)) return null;
      if (eI) {
        const [eI, AI] = (0, gI.y)(II, LI);
        return {
          kind: "push",
          slot: LI,
          start: eI,
          end: AI,
          amount: null === XI.amount ? null : 1
        }
      }
      if (null === XI.amount || XI.amount >= hG.i.maxItemStackSize || (0, Bu.c)(AI.type)) return null;
      const aI = II.player.length,
        KI = LI < aI ? (SI = aI, (hu(fI = AI.numSlots) ? pu(fI) : Array.from({
          length: fI
        }, ((II, LI) => LI))).reverse().map((II => SI + II))) : function(II) {
          const LI = II - mu.c.length,
            eI = [];
          for (let AI = 9; AI >= 0; AI--) eI.push(AI);
          for (let AI = 10; AI < LI; AI++) eI.push(AI);
          return eI
        }(aI);
      var SI, fI;
      const GI = KI.find((LI => {
        const eI = (0, gI.j)(II, LI);
        return null !== eI && null !== eI.amount && eI.amount > 0 && Mu(eI, XI)
      }));
      return void 0 === GI ? null : {
        kind: "pull",
        from: GI,
        to: LI
      }
    }
    class Hy {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(II, LI, eI, AI) {
        if (0 === II) return 0;
        const XI = II > 0 ? 1 : -1;
        let aI = null;
        const KI = Math.abs(II) >= 1;
        return 1 === LI && KI ? (this.notchLines = Math.min(this.notchLines, Math.abs(II)), aI = Math.abs(II) / this.notchLines) : 0 !== LI && 1 !== LI && KI ? aI = Math.abs(II) : 0 === LI && eI && eI % 120 === 0 && eI !== -3 * II && (aI = Math.abs(eI) / 120), null !== aI ? XI * Math.min(10, Math.max(1, Math.round(aI))) : AI - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = AI, XI)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function vy(II) {
      return "push" === II.kind ? null !== vI.gameBridge.send("quickMoveInventoryItem", {
        slot: II.slot,
        start: II.start,
        end: II.end,
        amount: II.amount
      }) : vI.gameBridge.send("moveInventoryItem", {
        from: II.from,
        to: II.to,
        amount: 1
      })
    }

    function cy(II) {
      let {
        show: LI,
        itemsMoveable: eI,
        draggedInfoRef: AI,
        specialItemRef: XI
      } = II;
      const KI = (0, aI.useRef)(null);
      (0, aI.useEffect)((() => {
        if (!LI || !eI) return;
        KI.current ??= new Hy;
        const II = KI.current,
          aI = LI => {
            if (LI.shiftKey || LI.ctrlKey || LI.altKey || LI.metaKey || (0, NG.q)(LI)) return;
            const eI = function(II) {
              const LI = II instanceof Element ? II.closest("[data-inven-idx]") : null;
              return LI ? Number(LI.getAttribute("data-inven-idx")) : null
            }(LI.target);
            if (null === eI || !yy(vI.gameBridge.latest("inventory"), eI) || AI.current || XI.current) return void II.reset();
            const aI = LI.deltaMode;
            if (0 === LI.deltaY) return;
            LI.preventDefault();
            const KI = LI.wheelDeltaY,
              SI = II.take(LI.deltaY, aI, KI, LI.timeStamp);
            for (let II = 0; II < Math.abs(SI); II++) {
              const II = Ty(vI.gameBridge.latest("inventory"), eI, SI > 0);
              if (!II || !vy(II)) break
            }
          };
        return window.addEventListener("wheel", aI, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", aI, {
            capture: !0
          })
        }
      }), [LI, eI, AI, XI])
    }
    var Jy = eI(39258),
      By = eI(4503),
      hy = eI(39272),
      py = eI(41471),
      zy = eI(6305),
      dy = eI(39241);
    new URLSearchParams(window.location.search);
    const Cy = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var wy = eI(42495);
    var my = eI(1584),
      Uy = eI(41643);
    let sy = 0;

    function Wy(II, LI) {
      (0, aI.useEffect)((() => II ? function(II) {
        const LI = performance.now(),
          eI = (0, py.f)();
        let AI = !1;
        const XI = () => {
            var XI;
            if (AI) return;
            AI = !0, document.removeEventListener("visibilitychange", aI);
            const KI = eI(),
              SI = performance.now() - LI;
            if (SI < 1e3 || sy >= 10) return;
            sy++;
            const fI = SI / 1e3;
            (0, my.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * fI) / 10,
              draws: KI.draws,
              draws_per_s: Math.round(KI.draws / fI * 10) / 10,
              draw_ms: 0 === KI.draws ? 0 : Math.round(KI.costMs / KI.draws * 100) / 100,
              draw_max_ms: Math.round(100 * KI.maxMs) / 100,
              main_ms_per_s: Math.round(KI.costMs / fI * 10) / 10
            }, {
              mode: II,
              backend: null !== (XI = (0, Uy.I)()) && void 0 !== XI ? XI : "none",
              cost: "pass"
            })
          },
          aI = () => {
            "hidden" === document.visibilityState && XI()
          };
        return document.addEventListener("visibilitychange", aI), XI
      }(LI) : void 0), [II, LI])
    }
    var Fy = eI(4382);
    const ly = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${cL.e}`,
      ny = ".EffectInfosWrapper, .ChatIcons",
      Dy = {
        height: 0,
        top: 0
      };

    function Oy(II) {
      let {
        show: LI
      } = II;
      const eI = (0, aI.useRef)(null),
        {
          isTouchScreen: AI
        } = (0, pI.n)(["isTouchScreen"]),
        {
          height: XI,
          top: KI
        } = function(II, LI, eI) {
          const [AI, XI] = (0, aI.useState)(Dy), KI = (0, aI.useCallback)((II => {
            (0, We.flushSync)((() => {
              XI((LI => LI.height === II.height && LI.top === II.top ? LI : II))
            }))
          }), []);
          return (0, aI.useLayoutEffect)((() => {
            var AI;
            const XI = null === (AI = II.current) || void 0 === AI ? void 0 : AI.parentElement,
              aI = null === XI || void 0 === XI ? void 0 : XI.querySelector(".InvenBody"),
              SI = null === XI || void 0 === XI ? void 0 : XI.closest(".EntireInventoryWrapper");
            if (!XI || !(aI instanceof HTMLElement) || !(SI instanceof HTMLElement)) return;
            const fI = () => {
                if ("column" === getComputedStyle(aI).flexDirection) return void KI(Dy);
                const II = XI.getBoundingClientRect().left,
                  LI = aI.getBoundingClientRect(),
                  AI = SI.getBoundingClientRect().left + (parseFloat(getComputedStyle(SI).paddingLeft) || 0),
                  fI = eI ? function() {
                    const II = document.querySelector(".InGameHeaderAndChat");
                    if (!(II instanceof HTMLElement) || null === II.querySelector(".Chat")) return null;
                    const LI = II.getBoundingClientRect();
                    if (0 === LI.width) return null;
                    const eI = parseFloat(getComputedStyle(II).maxHeight),
                      AI = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      XI = Number.isFinite(eI) ? eI : Math.min(22 * AI, .4 * window.innerHeight);
                    return {
                      floor: LI.top + XI,
                      right: LI.right
                    }
                  }() : null,
                  GI = XI.getBoundingClientRect().top,
                  uI = eI => {
                    const AI = II - dy.j - eI * zy.c,
                      XI = null !== fI && fI.right > AI ? fI.floor : -1 / 0,
                      aI = Math.ceil(Math.max(LI.top + (LI.height - eI * (1 - dy.f)) / 2, XI) - GI);
                    return {
                      top: aI,
                      height: Math.min(eI, Math.floor((LI.bottom - GI - aI) / (1 - dy.f)))
                    }
                  },
                  yI = (0, dy.s)(II - AI, LI.height);
                if (0 === yI) return void KI(Dy);
                const TI = LI.top + (LI.height - yI * (1 - dy.f)) / 2,
                  HI = null !== fI && fI.floor > TI ? LI.bottom : TI + yI * (1 - dy.f);
                let vI = AI;
                for (const eI of document.querySelectorAll(ly)) {
                  const LI = eI.getBoundingClientRect();
                  LI.width > 0 && LI.height > 0 && LI.left < II && LI.top < HI && LI.bottom > TI && "visible" === getComputedStyle(eI).visibility && (vI = Math.max(vI, LI.right))
                }
                const cI = (0, dy.s)(II - vI, LI.height);
                let JI = uI(cI);
                if (null !== fI) {
                  const LI = uI(Math.min(cI, Math.floor((II - dy.j - fI.right) / zy.c)));
                  JI = LI.height >= JI.height ? LI : JI
                }
                KI(JI.height < dy.n ? Dy : JI)
              },
              GI = new ResizeObserver(fI);
            GI.observe(XI), GI.observe(aI), GI.observe(SI);
            for (const II of document.querySelectorAll(ny)) GI.observe(II);
            const uI = document.querySelector(".TopLeftElements");
            LI && eI && null !== uI && GI.observe(uI);
            const yI = new MutationObserver(fI),
              TI = document.querySelector(".InGameUi");
            return null !== TI && yI.observe(TI, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              GI.disconnect(), yI.disconnect()
            }
          }), [II, LI, eI, KI]), AI
        }(eI, LI, !AI),
        fI = XI > 0,
        GI = LI && fI,
        [uI, TI] = (0, aI.useState)((() => (0, dy.o)(My(vI.gameBridge.latest("inventory").player)))),
        {
          rig: HI,
          warmed: cI,
          wornNow: BI
        } = function(II, LI, eI, AI) {
          var XI;
          const KI = (0, aI.useRef)(null),
            [SI, fI] = (0, aI.useState)(!1),
            [GI, uI] = (0, aI.useState)(!1),
            yI = (0, JI.n)(),
            {
              userContext: TI
            } = (0, EX.d)(),
            HI = (0, qI.i)("players", (II => {
              var LI, eI;
              const AI = null === II.localId ? null : null !== (LI = null === (eI = II.byId[II.localId]) || void 0 === eI ? void 0 : eI.cosmetics) && void 0 !== LI ? LI : null;
              return null === AI ? null : JSON.stringify(AI)
            })),
            cI = (0, aI.useMemo)((() => ({
              ...null === HI ? TI.getPlayerCosmetics() : JSON.parse(HI),
              ...Cy.wear
            })), [HI, TI]),
            BI = (0, aI.useRef)(cI),
            hI = (0, aI.useRef)(new Map),
            pI = (0, aI.useCallback)((() => {
              const II = KI.current;
              if (null !== II)
                for (const eI of eG.r) {
                  var LI;
                  const AI = null !== (LI = BI.current[eI]) && void 0 !== LI ? LI : (0, By.c)(eI);
                  hI.current.get(eI) !== AI && (hI.current.set(eI, AI), II.setCosmetic(eI, AI))
                }
            }), []);
          (0, aI.useEffect)((() => {
            if (!GI && eI) {
              if (!LI) return yI.whenShown((() => function(II) {
                let LI, eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wy.c,
                  AI = 0,
                  XI = 0;
                const aI = () => {
                  const KI = eI();
                  null !== KI ? (XI ||= performance.now() + 9e4, AI = KI ? AI + 1 : 0, AI >= 4 || performance.now() >= XI ? II() : LI = setTimeout(aI, 500)) : 0 === XI && II()
                };
                return LI = setTimeout(aI, 6e3), () => {
                  clearTimeout(LI)
                }
              }((() => {
                uI(!0)
              }))));
              uI(!0)
            }
          }), [GI, eI, LI, yI]), (0, aI.useEffect)((() => {
            const LI = II.current;
            if (!GI || null === LI) return;
            const eI = hy.h.openCharacter(LI, "player");
            KI.current = eI, eI.setStill(!0), hI.current.clear(), pI(), eI.setArmour(My(vI.gameBridge.latest("inventory").player));
            const AI = (0, py.s)();
            let XI = !1;
            const aI = eI.ready.then((() => {
              if (!XI) return Promise.all(eG.r.map((II => eI.untilDrawn(II))))
            }));
            let SI;
            const uI = new Promise((II => {
              SI = setTimeout(II, 1e4)
            }));
            return Promise.race([aI, uI]).catch((II => {
              console.warn("[inventory-character] the character couldn't draw", II)
            })).finally((() => {
              AI(), XI || fI(!0)
            })), () => {
              XI = !0, clearTimeout(SI), AI(), KI.current = null, eI.close()
            }
          }), [GI, II, pI]), (0, aI.useEffect)((() => {
            BI.current = cI;
            const II = KI.current;
            if (null === II) return;
            if (pI(), !LI) return void II.setParked(SI);
            let eI = requestAnimationFrame((() => {
              eI = requestAnimationFrame((() => {
                II.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(eI)
            }
          }), [LI, SI, cI, pI]);
          const zI = null !== (XI = Cy.fps) && void 0 !== XI ? XI : dy.d,
            dI = "still" === zI ? null : zI,
            CI = (0, dy.u)(AI, (0, dy.v)(cI), null === dI),
            wI = "still" !== CI;
          return (0, aI.useEffect)((() => {
            const II = KI.current;
            if (!GI || null === II || !wI || null === dI) return;
            II.setStill(!1);
            const eI = LI && dI > 0 ? (0, py.s)(dI, {
              costAware: Cy.costAware
            }) : void 0;
            return () => {
              null === eI || void 0 === eI || eI(), II.setStill(!0)
            }
          }), [GI, LI, wI, dI]), Wy(GI && LI, CI), (0, aI.useEffect)((() => {
            const LI = II.current;
            if (!GI || null === LI) return;
            const eI = new ResizeObserver((II => {
              let [LI] = II;
              const {
                width: eI,
                height: AI
              } = LI.contentRect;
              var XI;
              eI > 0 && AI > 0 && (null === (XI = KI.current) || void 0 === XI || XI.resize(eI, AI))
            }));
            return eI.observe(LI), () => {
              eI.disconnect()
            }
          }), [GI, II]), {
            rig: KI,
            warmed: SI,
            wornNow: cI
          }
        }(eI, GI, fI, uI),
        hI = GI && !cI;
      (0, qI.c)("inventory", (II => {
        var LI;
        let {
          player: eI
        } = II;
        const AI = My(eI);
        null === (LI = HI.current) || void 0 === LI || LI.setArmour(AI), TI((0, dy.o)(AI))
      }));
      const zI = Math.round(XI * zy.c);
      return (0, yI.jsx)("div", {
        ref: eI,
        className: SI()("InventoryCharacter", {
          InventoryCharacterHidden: !GI,
          InventoryCharacterLoading: hI
        }),
        style: {
          height: XI,
          width: zI,
          right: `calc(100% + ${dy.j}px)`,
          top: KI
        },
        "aria-hidden": !0,
        children: hI && (0, yI.jsx)(Fy.f, {
          outfit: BI
        })
      })
    }

    function My(II) {
      var LI;
      return null !== (LI = function(II) {
        const LI = Cy.armour;
        return null === LI ? null : Uint32Array.from(mu.c, (eI => {
          const AI = II(`${LI.material} ${eI}`);
          return void 0 === AI ? 0 : AI | LI.tier << 16
        }))
      }(AK.d)) && void 0 !== LI ? LI : (0, dy.r)(II, AK.d)
    }
    const Ny = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      Zy = Ny || "beside" === JS.b.inventory_character_v1;
    const jy = (0, aI.memo)((function(II) {
      var LI;
      let {
        show: eI,
        onOpen: AI,
        onClose: XI,
        variation: KI
      } = II;
      const fI = (0, aI.useRef)(null),
        uI = (0, aI.useRef)(null),
        TI = function(II) {
          const [LI, eI] = (0, aI.useState)(!0), [AI, XI] = (0, aI.useState)(!1), KI = (0, aI.useRef)(null), SI = (0, aI.useRef)(null), fI = (0, zI.j)("_shield"), GI = (0, aI.useRef)(null), uI = (0, zI.j)("_health"), yI = (0, aI.useRef)(null);

          function TI(II) {
            const LI = Date.now() + II;
            LI < SI.current || (eI(!1), clearTimeout(KI.current), SI.current = LI, KI.current = setTimeout((() => {
              eI(!0)
            }), II))
          }
          return (0, aI.useEffect)((() => {
            TI(vG);
            const II = TG.b.subscribe("requestingPlayVideoAd", (() => {
              TI(vG)
            }));
            return () => {
              clearTimeout(KI.current), TG.b.unsubscribe(II)
            }
          }), []), (0, aI.useEffect)((() => {
            (GI.current > fI || yI.current > uI) && TI(6e4), GI.current = fI, yI.current = uI
          }), [fI, uI]), (0, aI.useEffect)((() => {
            let LI = null;
            return II ? LI = setTimeout((() => {
              XI(!0)
            }), 250) : XI(!1), () => {
              clearTimeout(LI)
            }
          }), [II]), LI && AI
        }(eI);
      (0, GI.m)(SG.d, null);
      const HI = (0, SG.l)(),
        cI = HI.some((II => II.panel)),
        {
          userContext: BI
        } = (0, EX.d)(),
        hI = (0, qI.i)("inventory", (II => {
          const LI = II.chest;
          return null !== LI && (hu(LI.numSlots) || Cu(LI, BI.whamm))
        })),
        dI = (0, Jy.d)(eI),
        CI = (0, uG.e)(eI && dI),
        wI = (0, Jy.d)(eI);
      (0, aI.useEffect)((() => {
        eI && (Ny || (0, JS.l)("inventory_character_v1"))
      }), [eI]);
      const [mI, UI] = (0, aI.useState)([]), sI = (0, aI.useCallback)((II => {
        UI((LI => LI.filter((LI => LI.id !== II))))
      }), []), WI = (0, aI.useRef)(null), FI = (0, aI.useRef)(0), lI = (0, aI.useCallback)((() => {
        WI.current && (FI.current = WI.current.scrollTop), XI()
      }), [XI]), nI = (0, xI.i)(), DI = (0, zI.j)("inventoryItemsMoveable") && !nI, OI = (0, zI.j)("canCraft"), {
        clientEscMenuOptions: MI
      } = (0, pI.n)(["clientEscMenuOptions"]), NI = (0, aI.useRef)(null);
      NI.current || (NI.current = new fy(vI.gameBridge.latest("inventory").player));
      const ZI = NI.current,
        {
          draggedDomRef: jI,
          draggedInfoRef: QI,
          specialItemRef: iI,
          hoverInfoDomRef: VI,
          longHoldSplitInfoRef: EI,
          currHoveredIdx: rI,
          currHoveredDisplayInfo: RI,
          displayDraggedItemName: PI,
          forceRerenderIfVisible: bI,
          removeDraggedInfoRef: kI,
          checkDraggedItemConsistencyWithInven: oI,
          refreshDraggedAttributes: IL,
          swapSlots: LL,
          getPointerDownForIdx: eL,
          getPointerUpForIdx: AL,
          getSetHovering: XL,
          setCurrHoveredDisplayInfo: aL,
          moveFollowerTo: SL
        } = Sy({
          show: eI,
          close: lI,
          canCraft: OI,
          variation: KI,
          inventoryItemsMoveable: DI,
          setCraftFlyAnims: UI
        });
      (0, aI.useEffect)((() => {
        const II = !eI && null !== vI.gameBridge.latest("inventory").chest;
        if (II && vI.gameBridge.send("closeChest", null), eI || (ZI.clearMarks(), XL(null)(!1)), II) {
          yG.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [eI]), (0, qI.c)("chestToggled", (II => {
        if (II ? AI() : eI && lI(), II) {
          yG.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const GL = (0, JI.n)(),
        uL = (0, aI.useRef)(!1);
      (0, qI.c)("inventory", (II => {
        let {
          player: LI
        } = II;
        const AI = (0, xI.b)();
        var XI, aI, KI;
        (AI && !uL.current && ZI.clearMarks(), ZI.update(LI, !eI && GL.shown && !AI && !uL.current), uL.current = AI, iI.current) && (iI.current = (aI = iI.current, KI = null !== (XI = LI[iI.current.idx]) && void 0 !== XI ? XI : null, Eu(aI, KI) ? (aI.attributes = KI.attributes, null !== KI.amount && aI.amount > KI.amount && (aI.amount = KI.amount), aI) : null));
        IL(), null !== rI && XL(rI)(!0), bI()
      })), (0, aI.useEffect)((() => (vI.gameBridge.send("setInventoryOpen", eI), () => {
        vI.gameBridge.send("setInventoryOpen", !1)
      })), [eI]);
      const yL = (II, LI) => {
        if (nI) return;
        if (II === tI) return void(II => {
          const LI = iI.current;
          if (!LI || null === (0, gI.j)(vI.gameBridge.latest("inventory"), LI.idx)) return;
          const eI = II ? Math.max(LI.amount, 1) : 1,
            AI = LI.amount - eI;
          if (!vI.gameBridge.send("removeInventoryItem", {
              slot: LI.idx,
              amount: eI,
              drop: !0
            })) return;
          const XI = iI.current;
          XI && (XI.amount = Math.min(XI.amount, AI), XI.amount <= 0 && (iI.current = null)), bI()
        })(LI);
        const eI = null === II ? null : (0, gI.j)(vI.gameBridge.latest("inventory"), II);
        if (null !== eI) {
          var AI, XI, aI;
          const KI = LI && null !== (AI = eI.amount) && void 0 !== AI ? AI : 1;
          vI.gameBridge.send("removeInventoryItem", {
            slot: II,
            amount: KI,
            drop: !0
          }), II === (null === (XI = QI.current) || void 0 === XI ? void 0 : XI.idx) && (QI.current.amount -= KI, QI.current.amount <= 0 && kI(), bI()), II === (null === (aI = iI.current) || void 0 === aI ? void 0 : aI.idx) && (iI.current = null, bI())
        }
      };
      (0, qI.c)("inventoryDropRequested", (II => {
        eI && rI !== tI && yL(rI, II)
      }));
      const TL = (II, LI) => {
        if (!DI) return;
        let eI = LI;
        if (LI === tI) {
          if (!iI.current) return;
          eI = iI.current.idx
        }
        const AI = LL(II, eI);
        if (AI && QI.current && (QI.current.idx === eI ? QI.current.idx = II : QI.current.idx === II && (QI.current.idx = eI)), AI && LI === tI) {
          const II = (0, gI.j)(vI.gameBridge.latest("inventory"), eI);
          iI.current = II ? {
            idx: eI,
            name: II.name,
            attributes: II.attributes,
            amount: (0, gI.e)(II)
          } : null
        }
        bI()
      };
      (0, qI.c)("numberKeyPressed", (II => {
        null !== rI && eI && TL(II - 1, rI)
      })), (0, aI.useEffect)((() => {
        eI || (iI.current = null, kI(), aL(null))
      }), [eI, kI, aL, iI]), (0, aI.useEffect)((() => {
        nI && (iI.current = null, kI())
      }), [nI, kI, iI]);
      const HL = iI.current;
      (0, aI.useEffect)((() => {
        rI === tI && XL(tI)(!0)
      }), [HL, rI, XL]);
      const vL = () => {
        oI(), IL(), bI()
      };
      (0, qI.c)("chestRefreshed", vL), (0, qI.c)("inventorySynced", vL);
      const [cL, JL] = (0, aI.useState)(new Map), BL = null !== (LI = cL.get(KI)) && void 0 !== LI ? LI : null, hL = (II, LI) => {
        JL((eI => {
          const AI = eI.get(II);
          return AI && AI.name === LI.name && AI.gK === LI.gK ? eI : new Map(eI).set(II, LI)
        }))
      };
      (0, GI.i)("craftingRecipesEdited", (() => {
        bI()
      })), (0, GI.i)(VG.c, (II => {
        let {
          variation: LI,
          itemName: eI
        } = II;
        hL(LI, {
          name: eI,
          gK: 0
        })
      }));
      const [pL, zL] = (0, aI.useState)(null), [dL, CL] = (0, aI.useState)(null);
      (0, qI.c)("enchantingTableOpened", (II => {
        let {
          position: LI,
          blockName: eI
        } = II;
        zL(LI), CL(eI)
      }));
      const [wL, mL] = (0, aI.useState)(""), [UL, sL] = (0, aI.useState)(null);
      (0, aI.useEffect)((() => {
        eI && WI.current && (WI.current.scrollTop = FI.current)
      }), [eI]);
      return cy({
        show: eI,
        itemsMoveable: DI,
        draggedInfoRef: QI,
        specialItemRef: iI
      }), uy({
        show: eI,
        close: lI,
        draggedInfoRef: QI,
        specialItemRef: iI,
        getPointerDownForIdx: eL,
        getPointerUpForIdx: AL,
        getSetHovering: XL,
        moveFollowerTo: SL,
        removeDraggedInfoRef: kI,
        dropFromIdx: yL,
        swapWithHotbar: TL
      }), (0, aI.useEffect)((() => {
        NL({
          draggedInfo: QI.current,
          specialItemInfo: iI.current,
          setHovered: XL,
          pointerDown: eL,
          pointerUp: AL,
          variation: OI ? KI : void 0,
          craftFlyAnims: mI
        })
      })), (0, aI.useEffect)((() => ZL), []), (0, yI.jsxs)(sX.b, {
        show: eI,
        style: {
          touchAction: eI ? "none" : void 0
        },
        children: [QI.current && (0, yI.jsx)(cG, {
          draggedInfo: QI.current,
          toAddRef: jI
        }), QI.current && PI && (0, yI.jsx)(JG, {
          className: "DraggedInvenItemName",
          displayInfo: Ky(QI.current),
          domRef: null
        }), !QI.current && RI && (0, yI.jsx)(JG, {
          displayInfo: RI,
          domRef: VI
        }), EI.current && QI.current && (0, yI.jsx)(BG, {
          info: EI.current,
          draggedInfo: QI.current
        }), mI.map((II => (0, yI.jsx)(fL, {
          anim: II,
          onComplete: sI
        }, II.id))), (0, yI.jsx)(zX.b, {
          show: eI,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: lI,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: eL(-1),
          pointerUp: AL(-1),
          doGameplayStartStopOnShow: !0
        }), dI && (0, yI.jsxs)("div", {
          ref: CI,
          className: "EntireInventoryWrapper",
          children: [(0, yI.jsx)("div", {
            ref: fI,
            className: "InventoryAdOuter",
            children: (0, PX.i)() && (0, yI.jsx)(wX.c, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: fI
              },
              verticalAlign: "start",
              showing: eI && TI,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, yI.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, yI.jsxs)("div", {
              className: SI()("Inventory", {
                WithGameButtons: HI.length > 0,
                WithPanelButtons: cI,
                WideChestOpen: hI
              }),
              children: [(0, yI.jsx)("div", {
                className: "InventoryFiller"
              }), (0, yI.jsx)(GG, {
                show: eI,
                buttons: HI
              }), (0, yI.jsxs)("div", {
                className: "InvenBody",
                children: [(0, yI.jsx)(wu, {
                  variation: KI,
                  canCraft: OI,
                  show: eI,
                  creativeMounted: wI,
                  specialItemRef: iI,
                  draggedInfo: QI.current,
                  getSetHovering: XL,
                  getPointerDownForIdx: eL,
                  getPointerUpForIdx: AL,
                  enchantingTablePosition: pL,
                  enchantingTableBlockName: dL,
                  selectedCraftable: BL,
                  dispatchSelectedCraftable: II => {
                    hL(KI, II)
                  },
                  creativeScrollDiv: WI,
                  creativeSearchVal: wL,
                  setCreativeSearchVal: mL,
                  creativeCategory: UL,
                  setCreativeCategory: sL,
                  onCraft: function(II, LI) {
                    let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (oI(), (II || eI.length > 0) && UI((LI => {
                        const AI = [...LI],
                          XI = LI.filter((II => "ingredient" === II.kind)).length;
                        for (const II of eI.slice(0, Math.max(0, 24 - XI))) AI.push({
                          id: KL(),
                          ...II,
                          to: II.to
                        });
                        return II && AI.push({
                          id: KL(),
                          ...II,
                          to: (0, gI.h)(II.Nf)
                        }), AI
                      })), null !== LI && DI) {
                      var AI;
                      const II = vI.gameBridge.latest("inventory");
                      (0, YI.wb)(null === (AI = (0, gI.j)(II, LI)) || void 0 === AI ? void 0 : AI.name) ? eL(LI)({
                        button: 0,
                        shiftKey: !0
                      }): LL(LI, II.selectedSlot)
                    }
                  }
                }), (0, yI.jsx)(nu, {
                  draggedInfo: QI.current,
                  specialItemInfo: iI.current,
                  craftFlyAnims: mI,
                  getSetHovering: XL,
                  getPointerDownForIdx: eL,
                  getPointerUpForIdx: AL,
                  variation: KI,
                  canCraft: OI,
                  isNewSlot: II => MI.showNewItemIndicator && ZI.isNew(II)
                })]
              }), Zy && (0, yI.jsx)(Oy, {
                show: eI && !nI
              })]
            }), (0, yI.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, yI.jsx)("div", {
                ref: uI,
                className: "InventoryAd",
                children: (0, yI.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var Qy = eI(1828);
    const iy = (0, aI.memo)((function(II) {
      let {
        show: LI,
        onOpen: eI,
        onClose: AI
      } = II;
      const XI = (0, aI.useRef)(0),
        KI = () => (0, Qy.l)() && !(0, Qy.u)() && XI.current <= 2;
      LI = KI() && LI;
      const SI = () => {
        XI.current++, AI()
      };
      (0, GI.i)("ctrlCrouchWithoutFullscreen", (() => {
        KI() && eI()
      })), (0, GI.i)("displaymodeFullscreenChange", (II => {
        LI && II && SI()
      }));
      const fI = "crazygames" === OX.siteUsed;
      return (0, yI.jsx)(zX.b, {
        close: SI,
        escDoesExit: !0,
        show: LI,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, yI.jsxs)(CX.b, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, yI.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), fI && (0, yI.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, yI.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, yI.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!fI && (0, yI.jsx)(mX.k, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, Qy.A)(), SI()
              },
              children: (0, yI.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, yI.jsx)(mX.N, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                SI()
              },
              children: (0, yI.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var Vy = eI(5470),
      Ey = eI(5491),
      xy = eI(5285),
      Yy = eI(5423),
      ry = eI(6411),
      Ry = eI(6420);

    function qy(II, LI) {
      return (0, Yy.n)(!0, II, LI) ? () => {
        !async function(II) {
          await xy.c.refresh();
          const {
            data: LI,
            failed: eI
          } = xy.c.getState();
          if (null === LI || eI) return;
          const AI = xy.c.getExclusion(II);
          if ("blocked" === AI) return;
          const XI = null === AI;
          DA.NotificationProvider.showCustomPopup({
            body: LI => {
              const eI = eI => ({
                text: ry.i[eI].text,
                onClick: () => {
                  LI(), (0, Ry.d)(eI, II, null)
                }
              });
              return (0, yI.jsx)(yS.m, {
                title: XI ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: II
                  }
                },
                secondary: XI ? eI("ignore") : void 0,
                confirm: eI("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: LI
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(II)
      } : null
    }
    eI(5479);
    const ty = (0, aI.memo)((function(II) {
      let {
        show: LI,
        onOpen: eI,
        onClose: AI
      } = II;
      const [XI, KI] = (0, aI.useState)(""), [SI, fI] = (0, aI.useState)(""), [uI, TI] = (0, aI.useState)(null), [HI, cI] = (0, aI.useState)(null), JI = (0, qI.m)("hiddenPlayerNames"), BI = {
        kind: "worldCodeLine",
        onSubmit: (II, LI) => {
          AI(), vI.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: HI,
            policy: II,
            details: LI
          })
        }
      }, hI = {
        kind: "player",
        shownPlayerName: (0, Kf.e)(XI, JI),
        onSubmit: (II, LI) => {
          AI(), (0, Ey.e)({
            playerId: SI,
            playerName: XI,
            chatMsgId: HI,
            policyId: II,
            details: LI,
            onAccepted: qy(XI, JI)
          })
        }
      };
      return (0, GI.i)("OpenReportMenu", (II => {
        let {
          playerEId: LI,
          playerName: AI,
          Xy: XI,
          serverChatMsgId: aI
        } = II;
        fI(LI), KI(AI), TI(XI), cI(aI), eI()
      })), (0, yI.jsx)(zX.b, {
        show: LI,
        close: AI,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, yI.jsx)(CX.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: LI && (0, yI.jsx)(Vy.d, {
            reported: null === SI ? BI : hI,
            chatMessage: uI,
            inGame: !0,
            onCancel: AI
          })
        })
      })
    }));
    var gy = eI(5510),
      Py = eI(41893),
      by = eI(5476);
    const ky = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      oy = (0, aI.memo)((function(II) {
        var LI, eI;
        let {
          show: AI,
          onOpen: XI,
          onClose: KI
        } = II;
        const {
          t: SI
        } = (0, CI.C)(), [fI, uI] = (0, aI.useState)(null), [TI, HI] = (0, aI.useState)(0), [cI, JI] = (0, aI.useState)(null);
        (0, GI.i)("OpenDiscordReportBox", (II => {
          let {
            playerId: LI,
            policyId: eI
          } = II;
          vI.gameBridge.send("requestDiscordReportKey", LI), JI((0, gy.d)(eI)), uI(null), HI(0), XI()
        })), (0, GI.i)("setDiscordReportKey", uI);
        const BI = AI && null === fI;
        (0, aI.useEffect)((() => {
          if (!BI) return;
          const II = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), uI({
              ia: null,
              Va: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(II)
          }
        }), [BI]);
        const hI = null !== (LI = null === fI || void 0 === fI ? void 0 : fI.ia) && void 0 !== LI ? LI : null,
          pI = null !== (eI = null === fI || void 0 === fI ? void 0 : fI.Va) && void 0 !== eI ? eI : null;
        return (0, yI.jsx)(zX.b, {
          show: AI,
          close: KI,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, yI.jsx)(CX.b, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, yI.jsxs)(yS.m, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === pI ? "report:discordReportDescription" : void 0,
              confirm: null === pI ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(Py.d, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === pI ? "general:cancel" : "general:ok",
                onClick: KI
              },
              padStartsOn: "cancel",
              children: [null !== pI && (0, yI.jsx)(by.c, {
                children: SI(ky[pI])
              }), null === pI && (0, yI.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, yI.jsx)(CX.b, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== hI && void 0 !== hI ? hI : SI("report:loadingReportKey")
                }), (0, yI.jsx)(mX.f, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(hI).catch((II => {
                      console.error("Failed to copy report key:", II)
                    })), HI(Date.now())
                  },
                  disabled: Date.now() - TI < 1e3 || !hI,
                  children: Date.now() - TI < 1e3 ? SI("general:copied") : SI("general:copy")
                })]
              }), null === pI && null !== cI && (0, yI.jsx)(by.c, {
                children: SI(cI.translationKey, cI.params)
              })]
            })
          })
        })
      })),
      IT = {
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
      LT = (0, aI.memo)((function(II) {
        let {
          show: LI,
          onOpen: eI,
          onClose: AI
        } = II;
        const [XI, KI] = (0, aI.useState)(null), SI = (0, aI.useRef)(0), fI = (0, aI.useRef)(null), {
          t: uI
        } = (0, CI.C)();
        (0, GI.i)("EditCustomLobbyBlock", (II => {
          let {
            pos: LI
          } = II;
          KI(LI), null !== LI && eI(), fI.current.scrollTo(0, SI.current)
        }));
        const TI = II => {
          vI.gameBridge.send("setCustomLobbyBlock", {
            pos: XI,
            blockName: II
          }), AI()
        };
        return (0, yI.jsx)(zX.b, {
          className: "CustomLobbyBlockEditorOuter",
          close: AI,
          escDoesExit: !0,
          show: LI,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, yI.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: fI,
            onScroll: () => {
              SI.current = fI.current.scrollTop
            },
            children: (0, yI.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(IT).map((II => {
                let [LI, eI] = II;
                return (0, yI.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, yI.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: uI(LI)
                  }), (0, yI.jsx)(CX.b, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(eI).map((II => {
                      let [LI, {
                        tooltip: eI,
                        blocks: AI
                      }] = II;
                      return (0, yI.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, yI.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [uI(LI), (0, yI.jsx)(Lf.b, {
                            hoverInfo: uI(eI),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, yI.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: AI.map((II => (0, yI.jsx)(eT, {
                            blockName: II,
                            selectBlock: TI
                          }, II)))
                        })]
                      }, LI)
                    }))
                  })]
                }, LI)
              }))
            })
          })
        })
      })),
      eT = (0, aI.memo)((function(II) {
        var LI;
        let {
          blockName: eI,
          selectBlock: AI
        } = II;
        const XI = (0, AK.d)(eI),
          aI = null !== (LI = void 0 === XI ? void 0 : (0, XK.displayNameOf)(XI)) && void 0 !== LI ? LI : eI,
          KI = void 0 === XI ? void 0 : (0, XK.descriptionOf)(XI);
        return (0, yI.jsx)(Lf.c, {
          tooltipInner: (0, yI.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, yI.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, yI.jsx)(uI.b, {
                text: aI
              })
            }), KI && (0, yI.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, yI.jsx)(uI.b, {
                text: KI
              })
            })]
          }),
          children: (0, yI.jsx)(CX.b, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => AI(eI),
            children: (0, yI.jsx)(OI.b, {
              itemName: eI,
              amount: 1
            })
          })
        }, eI)
      }));
    var AT = eI(3823);

    function XT() {
      const II = (0, qI.m)("itemInfo");
      return (0, aI.useMemo)((() => function(II) {
        return {
          getDefaultItemStat(LI, eI) {
            var AI;
            const XI = II[LI];
            return "description" === eI ? null === XI || void 0 === XI ? void 0 : XI.description : null !== (AI = null === XI || void 0 === XI ? void 0 : XI.displayName) && void 0 !== AI ? AI : LI
          }
        }
      }(II)), [II])
    }
    const aT = (0, aI.memo)((function(II) {
        var LI, eI, AI, XI, KI, fI, uI, TI, HI, vI, cI, JI, BI, hI, pI, zI, dI, wI, mI, UI, sI, WI, FI;
        let {
          togglePointerLock: lI,
          show: nI,
          onOpen: DI,
          onClose: MI
        } = II;
        const {
          t: ZI
        } = (0, CI.C)(), jI = XT(), iI = (0, aI.useRef)(null), VI = (0, aI.useRef)(AT.e.MobHungerLevel.Hungry), EI = (0, aI.useRef)(null), xI = (0, QI.b)(), YI = (0, aI.useRef)(null), rI = (0, aI.useRef)(null), RI = iI.current;
        (0, aI.useEffect)((() => {
          if (!nI) return;
          const II = hy.h.openPet(YI.current);
          return rI.current = II, () => {
            II.close(), rI.current = null
          }
        }), [nI]), (0, aI.useEffect)((() => {
          nI && RI && rI.current.show(function(II) {
            var LI;
            let {
              mobType: eI,
              mobSettings: AI
            } = II;
            return {
              mobType: eI,
              variation: null !== (LI = AI.variation) && void 0 !== LI ? LI : "default",
              metaInfo: AI.metaInfo,
              tamed: !(0, yL.G)(AI.ownerDbId)
            }
          }(RI))
        }), [nI, RI]), (0, aI.useEffect)((() => {
          const II = () => {
            var II;
            const LI = AT.e.getMobHungerLevel(null === (II = iI.current) || void 0 === II ? void 0 : II.mobSettings.petInfo.lastFedAt);
            if (LI !== VI.current && (VI.current = LI, xI()), EI.current) {
              var eI;
              const II = Date.now(),
                LI = AT.e.getNextStateAt(null === (eI = iI.current) || void 0 === eI ? void 0 : eI.mobSettings.petInfo.lastFedAt);
              let AI = Math.floor((LI - II) / 1e3),
                XI = "";
              if (AI > 3600) {
                XI += Math.floor(AI / 60 / 60).toString().padStart(2, "0"), XI += ":", AI %= 3600
              }
              const aI = AI % 60;
              XI += Math.floor(AI / 60).toString().padStart(2, "0"), XI += ":", XI += aI.toString().padStart(2, "0"), EI.current.textContent = XI
            }
          };
          II();
          const LI = setInterval(II, 250);
          return () => {
            clearInterval(LI)
          }
        }), [RI, xI]), (0, GI.i)("showPetUi", (II => {
          let {
            mobType: LI,
            mobSettings: eI
          } = II;
          iI.current = {
            mobType: LI,
            mobSettings: eI
          }, nI || DI()
        }));
        const qI = null === (LI = iI.current) || void 0 === LI ? void 0 : LI.mobSettings.health,
          tI = null === (eI = iI.current) || void 0 === eI ? void 0 : eI.mobSettings.maxHealth,
          gI = AT.e.getFriendshipLevelInfo(null !== (AI = null === (XI = iI.current) || void 0 === XI ? void 0 : XI.mobSettings.petInfo.friendshipPoints) && void 0 !== AI ? AI : 0);
        return (0, yI.jsx)(zX.b, {
          className: "PetUIOuter",
          close: MI,
          escDoesExit: !0,
          show: nI,
          togglePointerLock: lI,
          forcePointerUnlock: nI,
          globallyUniqueKey: "PetUI",
          children: (0, yI.jsx)("div", {
            className: "PetUI",
            children: (0, yI.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, yI.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, yI.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (KI = null === (fI = iI.current) || void 0 === fI ? void 0 : fI.mobSettings.name) && void 0 !== KI ? KI : "Your Pet"
                }), (0, yI.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: YI
                })]
              }), (0, yI.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, yL.G)(null === (uI = iI.current) || void 0 === uI ? void 0 : uI.mobSettings.petInfo.friendshipPoints) && (0, yI.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, yI.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: ZI("mobAiPlugin:friendshipTitle")
                  }), (0, yI.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: AT.e.getIconsFromFriendshipPoints(null !== (TI = iI.current.mobSettings.petInfo.friendshipPoints) && void 0 !== TI ? TI : 0).map(((II, LI) => (0, yI.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, yI.jsx)(OI.b, {
                        itemName: II,
                        amount: 1
                      })
                    }, LI)))
                  }), (0, yI.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, yI.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, yI.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${gI.totalPointsForNextLevel>0?Math.max(gI.pointsIntoCurrentLevel/gI.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, yI.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: AT.e.getFriendshipBarText(gI)
                      })]
                    })
                  })]
                }), (0, yI.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, yI.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: ZI("mobAiPlugin:hungerTitle")
                  }), (0, yI.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: AT.e.hungerLevelIcons[VI.current].map(((II, LI) => (0, yI.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, yI.jsx)(OI.b, {
                        itemName: II,
                        amount: 1
                      })
                    }, LI)))
                  }), (0, yI.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [ZI(AT.e.hungerLevelTranslations[VI.current].translationKey), VI.current !== AT.e.MobHungerLevel.Starving && !(0, yL.G)(null === (HI = iI.current) || void 0 === HI ? void 0 : HI.mobSettings.petInfo.lastFedAt) && (0, yI.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [ZI("mobAiPlugin:nextFeedIn", {
                        state: ZI(AT.e.hungerLevelTranslations[VI.current + 1].translationKey)
                      }), ":", " ", (0, yI.jsx)("span", {
                        ref: EI
                      })]
                    })]
                  })]
                }), (0, yI.jsx)(Lf.c, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, yI.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ZI("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, yI.jsxs)("div", {
                    className: SI()("PetUIQuickStatsItem", {
                      Disabled: (0, yL.G)(qI) || (0, yL.G)(tI)
                    }),
                    children: [(0, yI.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, yI.jsx)(OI.b, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, yI.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, yL.G)(qI) || (0, yL.G)(tI) ? "" : (0, yI.jsxs)(yI.Fragment, {
                        children: [Math.ceil(qI), (0, yI.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(tI)]
                        })]
                      })
                    })]
                  })
                }), (0, yI.jsx)(Lf.c, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, yI.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ZI("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, yI.jsxs)("div", {
                    className: SI()("PetUIQuickStatsItem", {
                      Disabled: (0, yL.G)(null === (vI = iI.current) || void 0 === vI ? void 0 : vI.mobSettings.attackDamage) || iI.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, yI.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, yI.jsx)(OI.b, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, yI.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (cI = iI.current) || void 0 === cI ? void 0 : cI.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, yI.jsx)(Lf.c, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, yI.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ZI("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, yI.jsxs)("div", {
                    className: SI()("PetUIQuickStatsItem", {
                      Disabled: (0, yL.G)(null === (JI = iI.current) || void 0 === JI ? void 0 : JI.mobSettings.secondaryAttackDamage) || iI.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, yI.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, yI.jsx)(OI.b, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, yI.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (BI = iI.current) || void 0 === BI ? void 0 : BI.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, yI.jsx)(Lf.c, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, yI.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ZI("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, yI.jsxs)("div", {
                    className: SI()("PetUIQuickStatsItem", {
                      Disabled: (0, yL.G)(null === (hI = iI.current) || void 0 === hI ? void 0 : hI.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, yI.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, yI.jsx)(OI.b, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, yI.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (pI = null === (zI = iI.current) || void 0 === zI || null === (dI = zI.mobSettings.baseRunningSpeed) || void 0 === dI ? void 0 : dI.toFixed(2)) && void 0 !== pI ? pI : ""
                    })]
                  })
                }), (0, yI.jsx)(Lf.c, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, yI.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ZI("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, yI.jsxs)("div", {
                    className: SI()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (wI = iI.current) || void 0 === wI ? void 0 : wI.mobSettings.metaInfo)
                    }),
                    children: [(0, yI.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, yI.jsx)(OI.b, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, yI.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (mI = iI.current) || void 0 === mI ? void 0 : mI.mobSettings.metaInfo) ? (0, yI.jsx)(NI.d, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, yL.G)(null === (UI = iI.current) || void 0 === UI ? void 0 : UI.mobSettings.tameInfo) && (0, yI.jsxs)(yI.Fragment, {
                  children: [(0, yI.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, yI.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, yI.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, yI.jsx)(ST, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: AT.e.feedTextColours[AT.e.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, yI.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, yI.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: iI.current.mobSettings.petInfo.superlikedFoodKnown ? (0, yI.jsx)(KT, {
                            food: iI.current.mobSettings.petInfo.superlikedFood
                          }) : (0, yI.jsx)(ST, {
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
                    }), (0, yI.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, yI.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, yI.jsx)(ST, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: AT.e.feedTextColours[AT.e.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, yI.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (sI = iI.current.mobSettings.tameInfo.likedFoods) || void 0 === sI ? void 0 : sI.filter((II => !iI.current.mobSettings.petInfo.superlikedFoodKnown || II !== iI.current.mobSettings.petInfo.superlikedFood)).map((II => (0, yI.jsx)(KT, {
                          food: II
                        }, II)))
                      })]
                    }), (0, yI.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, yI.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, yI.jsx)(ST, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: AT.e.feedTextColours[AT.e.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, yI.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (WI = iI.current.mobSettings.tameInfo.neutralFoods) || void 0 === WI ? void 0 : WI.map((II => (0, yI.jsx)(KT, {
                          food: II
                        }, II)))
                      })]
                    }), (0, yI.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, yI.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, yI.jsx)(ST, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: AT.e.feedTextColours[AT.e.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, yI.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (FI = iI.current.mobSettings.tameInfo.dislikedFoods) || void 0 === FI ? void 0 : FI.map((II => (0, yI.jsx)(KT, {
                          food: II
                        }, II)))
                      })]
                    })]
                  }), iI.current.mobSettings.tameInfo.levelUpBonuses && (0, yI.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: AT.e.MAX_LEVEL + 1
                    }).map(((II, LI) => {
                      const eI = LI;
                      if (0 === eI) return null;
                      const AI = iI.current.mobSettings.tameInfo.levelUpBonuses[eI],
                        XI = AT.e.getBonusDisplayInfo(jI, iI.current.mobSettings, iI.current.mobType, AI);
                      return (0, yI.jsxs)("div", {
                        className: SI()("PetUIFeedDropContainer", {
                          Selected: eI === AT.e.getFriendshipLevelInfo(iI.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, yI.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: eI
                          }).map(((II, LI) => (0, yI.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, yI.jsx)(OI.b, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${eI}-${LI}`)))
                        }), (0, yI.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: XI && (0, yI.jsx)(ST, {
                            icon: XI.icon,
                            displayName: XI.displayName,
                            description: XI.description
                          })
                        })]
                      }, eI)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      KT = (0, aI.memo)((function(II) {
        let {
          food: LI,
          includeDescription: eI = !1
        } = II;
        const AI = XT(),
          XI = AI.getDefaultItemStat(LI, "displayName"),
          aI = AI.getDefaultItemStat(LI, "description");
        return (0, yI.jsx)(ST, {
          icon: LI,
          displayName: XI,
          description: eI ? aI : null
        })
      })),
      ST = (0, aI.memo)((function(II) {
        let {
          icon: LI,
          displayName: eI,
          description: AI,
          tintColor: XI,
          className: aI = "PetUIFoodItem"
        } = II;
        return (0, yI.jsx)(Lf.c, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, yI.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, yI.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, yI.jsx)(uI.b, {
                text: eI
              })
            }), AI && (0, yI.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, yI.jsx)(uI.b, {
                text: AI
              })
            })]
          }),
          children: (0, yI.jsx)("div", {
            className: aI,
            children: (0, yI.jsx)(OI.b, {
              itemName: LI,
              amount: 1,
              tintColor: XI
            })
          })
        })
      }));
    var fT = eI(42499);

    function GT(II) {
      return "inventory" === II
    }

    function uT(II) {
      return () => {
        GL.h.toggleDialog(II)
      }
    }

    function yT() {
      GL.h.closeDialog()
    }
    const TT = {
        cantCrouchIfNotFullscreen: uT("cantCrouchIfNotFullscreen"),
        makeReport: uT("makeReport"),
        makeDiscordReport: uT("makeDiscordReport"),
        editBook: uT("editBook"),
        editNameTag: uT("editNameTag"),
        inventory: () => {
          if (!vI.gameBridge.latest("localPlayerAlive")) return void vI.gameBridge.send("closeChest", null);
          const II = GL.h.topDialog();
          "inventory" === (null === II || void 0 === II ? void 0 : II.menu) && null === II.opt || GL.h.toggleDialog("inventory")
        },
        writeOnBoard: uT("writeOnBoard"),
        codeEditor: uT("codeEditor"),
        customLobbyBlockEditor: uT("customLobbyBlockEditor"),
        ironChestPasskeyInput: uT("ironChestPasskeyInput"),
        petUi: uT("petUi")
      },
      HT = (0, aI.memo)((function() {
        var II, LI;
        const eI = (0, GL.o)(),
          AI = null !== (II = null === eI || void 0 === eI ? void 0 : eI.menu) && void 0 !== II ? II : null,
          XI = null !== (LI = null === eI || void 0 === eI ? void 0 : eI.opt) && void 0 !== LI ? LI : null,
          KI = (0, qI.m)("fullInventory"),
          SI = (0, JI.n)();
        return (0, aI.useEffect)((() => SI.whenShown((() => GL.h.registerDialogGate((II => ! function(II, LI) {
          return II && "ironChestPasskeyInput" === LI
        }(!vI.gameBridge.latest("localPlayerAlive"), II)))))), [SI]), (0, GI.i)("appManagerUpdated|menuStack", (II => {
          const LI = (0, uL.C)(II);
          null !== LI && (0, LA.x)(LA.e, {
            keepsMovement: GT(LI.menu)
          })
        })), (0, aI.useEffect)((() => {
          null === AI && (0, LA.v)(LA.e)
        }), [AI]), (0, qI.c)("localPlayerAliveSet", (II => {
          II || function() {
            (0, sL.j)();
            const II = GL.h.topDialog();
            null !== II && WL.has(II.menu) && GL.h.closeDialog()
          }()
        })), (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)(cX.k, {
            show: "clientGame" === AI
          }), (0, yI.jsx)(iy, {
            show: "cantCrouchIfNotFullscreen" === AI,
            onOpen: TT.cantCrouchIfNotFullscreen,
            onClose: yT
          }), (0, yI.jsx)(ty, {
            show: "makeReport" === AI,
            onOpen: TT.makeReport,
            onClose: yT
          }), (0, yI.jsx)(oy, {
            show: "makeDiscordReport" === AI,
            onOpen: TT.makeDiscordReport,
            onClose: yT
          }), (0, yI.jsx)(KG, {
            show: "editBook" === AI,
            onOpen: TT.editBook,
            onClose: yT
          }), (0, yI.jsx)(LG, {
            show: "editNameTag" === AI,
            onOpen: TT.editNameTag,
            onClose: yT
          }), KI && (0, yI.jsx)(jy, {
            show: "inventory" === AI,
            onOpen: TT.inventory,
            onClose: yT,
            variation: "inventory" === AI ? XI : null
          }), (0, yI.jsx)(Of, {
            show: "inviteLink" === AI,
            onClose: yT,
            option: "inviteLink" === AI ? XI : null
          }), (0, yI.jsx)(qS, {
            show: "retentionFeatures" === AI,
            onClose: yT
          }), (0, yI.jsx)(IG, {
            show: "writeOnBoard" === AI,
            onOpen: TT.writeOnBoard,
            onClose: yT
          }), (0, yI.jsx)(fT.CodeEditor, {
            show: "codeEditor" === AI,
            onOpen: TT.codeEditor,
            onClose: yT,
            isLobbyCode: !1
          }), (0, yI.jsx)(LT, {
            show: "customLobbyBlockEditor" === AI,
            onOpen: TT.customLobbyBlockEditor,
            onClose: yT
          }), (0, yI.jsx)(pG, {
            show: "ironChestPasskeyInput" === AI,
            onOpen: TT.ironChestPasskeyInput,
            onClose: yT
          }), (0, yI.jsx)(aT, {
            togglePointerLock: !0,
            show: "petUi" === AI,
            onOpen: TT.petUi,
            onClose: yT
          })]
        })
      }));
    var vT = eI(39076),
      cT = eI(5632);
    var JT = eI(5669);

    function BT(II, LI) {
      (0, aI.useLayoutEffect)((() => {
        let LI, eI;
        const AI = requestAnimationFrame((() => {
          eI = setTimeout((() => {
            eI = void 0;
            const AI = II();
            LI = "function" === typeof AI ? AI : void 0
          }), 0)
        }));
        return () => {
          var II;
          cancelAnimationFrame(AI), clearTimeout(eI), null === (II = LI) || void 0 === II || II()
        }
      }), LI)
    }

    function hT(II, LI) {
      const eI = Math.max(1, Math.round(II));
      return {
        width: Math.max(1, Math.round(eI * LI)),
        height: eI,
        fontSizePx: eI
      }
    }
    const pT = [5, 5, 5],
      zT = [7, 4, 4, 4];

    function dT(II) {
      return II.reduce(((II, LI) => II + LI), 0)
    }

    function CT(II, LI, eI, AI, XI) {
      const aI = II.getContext("2d");
      if (!aI) return null;
      const KI = LI.color,
        SI = LI.fontWeight,
        fI = LI.fontFamily;
      let GI = hT(parseFloat(LI.fontSize) * (window.devicePixelRatio || 1), eI);
      const uI = () => {
        II.width = GI.width, II.height = GI.height, aI.fillStyle = KI, aI.textAlign = "center", aI.textBaseline = "middle", aI.font = `${SI} ${GI.fontSizePx}px ${fI}`, AI && (aI.strokeStyle = "black", aI.lineWidth = GI.fontSizePx / 6, aI.lineJoin = "round")
      };
      uI();
      const yI = function(II, LI) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const eI = new ResizeObserver((II => {
            var eI, AI;
            const XI = II[II.length - 1],
              aI = null === (eI = XI.devicePixelContentBoxSize) || void 0 === eI || null === (AI = eI[0]) || void 0 === AI ? void 0 : AI.blockSize,
              KI = null !== aI && void 0 !== aI ? aI : XI.contentRect.height * (window.devicePixelRatio || 1);
            KI > 0 && LI(KI)
          })),
          AI = () => {
            try {
              eI.observe(II, {
                box: "device-pixel-content-box"
              })
            } catch {
              eI.observe(II)
            }
          };
        AI();
        let XI = null;
        const aI = () => {
            KI(), eI.unobserve(II), AI()
          },
          KI = () => {
            var II, LI;
            null === (II = XI) || void 0 === II || II.removeEventListener("change", aI), XI = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (LI = XI) || void 0 === LI || LI.addEventListener("change", aI)
          };
        return KI(), () => {
          var II;
          eI.disconnect(), null === (II = XI) || void 0 === II || II.removeEventListener("change", aI)
        }
      }(II, (II => {
        const LI = hT(II, eI);
        LI.width === GI.width && LI.height === GI.height && LI.fontSizePx === GI.fontSizePx || (GI = LI, uI(), XI())
      }));
      return {
        ctx: aI,
        reset: uI,
        fontSizePx: () => GI.fontSizePx,
        stop: yI
      }
    }

    function wT(II) {
      var LI;
      null === (LI = II.current) || void 0 === LI || LI.call(II), II.current = null
    }
    const mT = (0, aI.memo)((function(II) {
      let {
        show: LI,
        asText: eI,
        outlined: AI = !1
      } = II;
      const XI = (0, aI.useRef)(null),
        KI = (0, aI.useRef)(null),
        SI = (0, aI.useRef)(null),
        fI = (0, aI.useRef)(null),
        GI = (0, aI.useRef)(null);
      (0, aI.useEffect)((() => () => {
        wT(GI)
      }), []);
      const uI = (0, JI.n)();
      return (0, aI.useEffect)((() => uI.whenShown((() => {
        let II = 0,
          LI = 0,
          eI = performance.now(),
          AI = 0;
        const XI = (0, xK.ab)((() => {
          var XI, aI, KI;
          II++, LI++;
          const GI = performance.now();
          if (GI - eI < 1e3) return;
          const uI = Math.round(II / (GI - eI) * 1e3);
          if (SI.current = uI, null === (XI = fI.current) || void 0 === XI || XI.call(fI, uI), II = 0, eI = GI, uI >= 55) return void(AI = 0);
          if (AI += 1, AI < 15) return;
          const yI = null !== (aI = dI.g.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== aI ? aI : 0,
            [TI, cI] = FX.c.get("minChunkAddDist");
          if (function(II, LI) {
              const eI = vI.gameBridge.lookup("YC", null);
              return null !== eI && (eI.horizontal > II || eI.vertical > LI)
            }(TI, cI) && (null !== (KI = dI.g.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== KI ? KI : 0) + 432e5 < Date.now() && yI < 3) {
            dI.g.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            DA.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((II => {
              "notificationTornDown" !== II && (II ? (vI.gameBridge.send("setChunkAddDistance", {
                horizontal: TI,
                vertical: cI
              }), dI.g.setItem("chunkHorizAddDist", TI), dI.g.setItem("chunkVertAddDist", cI), HI.i.zy("updatedChunkLoadDist"), dI.g.setItem("decreaseLoadDistPromptDeniedCount", 0)) : dI.g.setItem("decreaseLoadDistPromptDeniedCount", yI + 1))
            }))
          }
        }));
        let aI = performance.now();
        LI = 0;
        let KI = !document.hidden,
          GI = !1;

        function uI() {
          const II = performance.now() - aI,
            eI = 1e3 * LI / II;
          KI && !GI && cT.e.setFps(eI), LI = 0, aI = performance.now()
        }
        let yI = setInterval(uI, JT.b);

        function TI() {
          LI = 0, aI = performance.now(), clearInterval(yI), yI = setInterval(uI, JT.b)
        }

        function cI() {
          const II = KI;
          KI = !document.hidden, !II && KI && TI()
        }
        document.addEventListener("visibilitychange", cI);
        const JI = (0, HI.j)(WX.y, (II => {
          const LI = GI;
          GI = (0, WX.D)(II), LI && !GI && TI()
        }));
        return () => {
          XI(), document.removeEventListener("visibilitychange", cI), JI(), clearInterval(yI)
        }
      }))), [uI]), BT((() => {
        if (eI) {
          wT(GI);
          const II = document.createTextNode("");
          KI.current.appendChild(II);
          const LI = function(II) {
            return LI => {
              const eI = LI.toString();
              II.data !== eI && (II.data = eI)
            }
          }(II);
          return fI.current = LI, null !== SI.current && LI(SI.current), () => {
            II.remove(), fI.current = null
          }
        }
        if (!LI || fI.current) return;
        const II = XI.current,
          aI = window.getComputedStyle(II.parentElement),
          uI = CT(II, aI, 3, AI, (() => {
            var II;
            null !== SI.current && (null === (II = fI.current) || void 0 === II || II.call(fI, SI.current))
          }));
        if (!uI) return;
        wT(GI), GI.current = uI.stop;
        const {
          ctx: yI,
          reset: TI
        } = uI, HI = (0, Ae.isWebKit)(), vI = LI => {
          HI ? TI() : yI.clearRect(0, 0, II.width, II.height), AI && yI.strokeText(LI.toString(), II.width / 2, II.height / 2), yI.fillText(LI.toString(), II.width / 2, II.height / 2)
        };
        HI || II.addEventListener("contextrestored", (() => {
          TI(), null !== SI.current && vI(SI.current)
        })), fI.current = vI, null !== SI.current && vI(SI.current)
      }), [LI, eI, AI]), (0, yI.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: LI ? "flex" : "none"
        },
        children: [(0, yI.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), eI && (0, yI.jsx)("span", {
          className: "FpsText",
          ref: KI
        }), !eI && (0, yI.jsx)("canvas", {
          className: "FpsCanvas",
          ref: XI,
          width: 48,
          height: 16
        })]
      })
    }));

    function UT(II) {
      return Math.sign(II) * Math.round(100 * Math.abs(II))
    }

    function sT(II) {
      let {
        getCoordinates: LI,
        showChunkCoords: eI,
        columns: AI,
        outlined: XI
      } = II;
      const KI = (0, aI.useRef)(null);
      return BT((() => {
        const II = KI.current,
          aI = window.getComputedStyle(II.parentElement);
        let SI = !0,
          fI = null;
        const GI = CT(II, aI, dT(AI), XI, (() => {
          var II;
          SI = !0, null === (II = fI) || void 0 === II || II()
        }));
        if (!GI) return;
        const {
          ctx: uI,
          reset: yI
        } = GI;
        let TI = 0,
          HI = 0,
          cI = 0,
          JI = 0,
          BI = 0,
          hI = 0;
        const pI = () => {
          SI = !0
        };
        document.fonts.load(uI.font).then(pI, pI);
        const zI = () => {
          yI(), pI()
        };
        II.addEventListener("contextrestored", zI);
        const dI = (0, Ae.isWebKit)();
        let CI = performance.now();
        const wI = () => {
          var aI, KI, fI, zI, wI, mI;
          const UI = performance.now();
          dI && UI - CI >= 1e3 && (CI = UI, yI(), pI());
          const [sI, WI, FI] = LI(), lI = UT(sI), nI = UT(WI), DI = UT(FI);
          let OI = null;
          if (eI) {
            const II = vI.gameBridge.lookup("localPos", null);
            OI = (0, yL.R)(II[0], II[1], II[2])
          }
          const MI = null !== (aI = null === (KI = OI) || void 0 === KI ? void 0 : KI[0]) && void 0 !== aI ? aI : 0,
            NI = null !== (fI = null === (zI = OI) || void 0 === zI ? void 0 : zI[1]) && void 0 !== fI ? fI : 0,
            ZI = null !== (wI = null === (mI = OI) || void 0 === mI ? void 0 : mI[2]) && void 0 !== wI ? wI : 0;
          if (!SI && lI === TI && nI === HI && DI === cI && MI === JI && NI === BI && ZI === hI) return;
          SI = !1, TI = lI, HI = nI, cI = DI, JI = MI, BI = NI, hI = ZI;
          const jI = [(lI / 100).toFixed(2), (nI / 100).toFixed(2), (DI / 100).toFixed(2)];
          OI && jI.unshift(`${MI} ${NI} ${ZI}`), uI.clearRect(0, 0, II.width, II.height);
          const QI = II.height / 2;
          let iI = 0;
          const VI = GI.fontSizePx();
          for (let II = 0; II < jI.length; II++) {
            const LI = VI * AI[II];
            XI && uI.strokeText(jI[II], iI + LI / 2, QI, LI), uI.fillText(jI[II], iI + LI / 2, QI, LI), iI += LI
          }
        };
        fI = wI;
        const mI = (0, xK.fb)(wI);
        return () => {
          mI(), GI.stop(), II.removeEventListener("contextrestored", zI)
        }
      }), [LI, eI, AI, XI]), (0, yI.jsx)("div", {
        className: "CoordinateUI",
        children: (0, yI.jsx)("canvas", {
          ref: KI,
          className: "CoordinateCanvas",
          width: 16 * dT(AI),
          height: 16
        })
      })
    }
    const WT = (0, aI.memo)((function(II) {
        let {
          outlined: LI = !1
        } = II;
        const eI = (0, aI.useCallback)((() => {
          const II = vI.gameBridge.lookup("localPos", null);
          return [II[0], II[1], II[2]]
        }), []);
        return (0, yI.jsx)(sT, {
          getCoordinates: eI,
          showChunkCoords: !1,
          columns: pT,
          outlined: LI
        })
      })),
      FT = (0, aI.memo)((function(II) {
        let {
          outlined: LI = !1
        } = II;
        const eI = (0, aI.useCallback)((() => {
          const II = vI.gameBridge.lookup("localPos", null),
            LI = hG.i.jy;
          let eI = II[0] % LI,
            AI = II[1] % LI,
            XI = II[2] % LI;
          return eI < 0 && (eI += LI), AI < 0 && (AI += LI), XI < 0 && (XI += LI), [eI, AI, XI]
        }), []);
        return (0, yI.jsx)(sT, {
          getCoordinates: eI,
          showChunkCoords: !0,
          columns: zT,
          outlined: LI
        })
      }));
    var lT = eI(2789),
      nT = eI(1860);
    const DT = (0, aI.memo)((function() {
      const II = (0, zI.c)("maxAuraLevel");
      return 0 === II ? null : (0, yI.jsx)(OT, {
        maxLevel: II
      })
    }));

    function OT(II) {
      let {
        maxLevel: LI
      } = II;
      const eI = (0, zI.c)("auraPerLevel"),
        AI = (0, aI.useRef)(eI);
      AI.current = eI;
      const [XI, KI] = (0, aI.useState)((() => {
        var II;
        return null !== (II = vI.gameBridge.latest("aura")) && void 0 !== II ? II : void 0
      })), [SI, fI] = (0, aI.useState)((() => wG(XI, eI, LI))), [GI, uI] = (0, aI.useReducer)((II => II + 1), 0), TI = (0, aI.useRef)(null), HI = (0, aI.useRef)([]), cI = (0, aI.useRef)({
        width: 0,
        level: 0
      }), JI = (0, aI.useRef)(null), BI = (0, aI.useRef)(null), hI = (0, aI.useRef)(!1);

      function pI() {
        clearTimeout(BI.current), clearTimeout(JI.current), BI.current = null, JI.current = null, HI.current = [], cI.current = {
          width: 0,
          level: 0
        }, hI.current = !0, KI(void 0), fI(0)
      }

      function dI(II) {
        BI.current && clearTimeout(BI.current), BI.current = setTimeout((() => {
          const eI = hI.current ? void 0 : XI;
          hI.current = !1;
          const aI = AI.current,
            SI = CG(II, aI);
          if (null === SI) return BI.current = null, void KI(II);
          const fI = Math.floor(eI / aI),
            GI = wG(II, aI, LI);
          II > eI && yG.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), SI > fI ? (SI % 5 === 0 && yG.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), uI(), HI.current.push({
            width: 100,
            level: fI
          })) : SI < fI && HI.current.push({
            width: 0,
            level: fI
          }), II === eI && SI === fI || HI.current.push({
            width: GI,
            level: SI
          }), KI(II), wI()
        }), 50)
      }(0, aI.useEffect)((() => () => {
        mI(), clearTimeout(BI.current), BI.current = null
      }), []), (0, qI.c)("aura", (II => {
        null !== II ? dI(II) : pI()
      }));
      const CI = (0, aI.useRef)(dI);

      function wI() {
        if (null !== JI.current) return;
        if (0 === HI.current.length) return;
        const {
          width: II,
          level: LI
        } = HI.current.shift();
        let eI;
        if (LI !== cI.current.level && LI > cI.current.level !== II > cI.current.width) {
          const AI = LI > cI.current.level;
          eI = AI ? II : 100 - II, TI.current.style.transition = "none", TI.current.style.width = AI ? "0%" : "100%", TI.current.offsetWidth
        } else eI = Math.abs(II - cI.current.width);
        const AI = 100 * eI / 20;
        TI.current.style.transition = `width ${AI}ms linear`, fI(II), cI.current = {
          width: II,
          level: LI
        }, HI.current.length > 0 && (JI.current = setTimeout((() => {
          JI.current = null, wI()
        }), AI))
      }

      function mI() {
        clearTimeout(JI.current), JI.current = null, HI.current = []
      }
      CI.current = dI, (0, aI.useEffect)((() => (0, ba.l)((() => {
        pI();
        const II = vI.gameBridge.latest("aura");
        null !== II && CI.current(II)
      }))), []);
      const UI = CG(XI, eI),
        WI = null !== UI;
      return (0, aI.useLayoutEffect)((() => {
        if (mI(), !WI) return;
        const II = wG(XI, eI, LI);
        cI.current = {
          width: II,
          level: UI
        }, fI(II)
      }), [WI]), (0, sI.i)(), WI ? (0, yI.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, yI.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, yI.jsx)(nT.b, {
            showSignal: GI,
            particleElement: (0, yI.jsx)("img", {
              src: (0, tf.f)("glint"),
              alt: ""
            })
          }), (0, yI.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, tf.f)("glint"),
            alt: "aura"
          }), (0, yI.jsx)("div", {
            className: "AuraBarLabelText",
            children: UI
          })]
        }), (0, yI.jsx)(CX.b, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, yI.jsx)("div", {
            ref: TI,
            className: "AuraBarBackground",
            style: {
              width: `${SI}%`
            }
          })
        })]
      }) : null
    }
    var MT = eI(5242);

    function NT(II) {
      II.timed && (II.endedAnimation = II.timed.animation, II.timed = null)
    }
    const ZT = (0, aI.memo)((function() {
      const II = (0, aI.useRef)(null),
        LI = (0, aI.useRef)(null),
        eI = (0, aI.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, GI.i)("middleScreenBarInitiate", (II => {
        var AI;
        let {
          duration: XI,
          sA: aI,
          horizBarRemOffset: KI
        } = II;
        const SI = eI.current;
        NT(SI);
        const fI = LI.current;
        if (!(XI >= 0) || !fI) return;
        null === (AI = SI.endedAnimation) || void 0 === AI || AI.cancel(), SI.endedAnimation = null;
        const GI = fI.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: XI,
          fill: "forwards"
        });
        SI.timed = {
          sA: aI,
          horizBarRemOffset: KI,
          animation: GI
        }
      })), (0, GI.i)("middleScreenBarRemove", (() => {
        NT(eI.current)
      })), (0, aI.useEffect)((() => {
        const AI = eI.current;
        let XI = Number.NaN,
          aI = Number.NaN,
          KI = Number.NaN;
        return (0, xK.Y)((() => {
          var eI, SI, fI, GI;
          const uI = II.current,
            yI = LI.current;
          if (!uI || !yI) return;
          null !== (eI = AI.timed) && void 0 !== eI && eI.sA && "finished" === AI.timed.animation.playState && NT(AI), null === (SI = AI.endedAnimation) || void 0 === SI || SI.cancel(), AI.endedAnimation = null;
          let TI = AI.timed ? 1 : 0;
          if (!AI.timed) {
            const II = vI.gameBridge.lookup("momentumFrac", null);
            TI = II > 0 ? 1 : 0, II !== KI && (KI = II, yI.style.transform = `scaleX(${II})`)
          }
          const HI = null !== (fI = null === (GI = AI.timed) || void 0 === GI ? void 0 : GI.horizBarRemOffset) && void 0 !== fI ? fI : 0;
          HI === XI && TI === aI || (XI = HI, aI = TI, uI.style.transform = `translateX(calc(-50% + ${HI}rem)) scaleX(${TI})`)
        }))
      }), []), (0, yI.jsx)("div", {
        className: "MiddleScreenBar",
        ref: II,
        children: (0, yI.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: LI
        })
      })
    }));
    var jT = eI(7159),
      QT = eI(5586);

    function iT() {
      const {
        t: II
      } = (0, CI.C)(), LI = (0, GI.m)("serverUpdating", null), eI = (0, QT.b)(250, null !== LI);
      return null === LI || eI - LI > 3e4 ? null : (0, yI.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, yI.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: II("updateWaiting:updatingIn", {
            countdown: (0, jT.q)(LI - eI)
          })
        }), (0, yI.jsx)("div", {
          children: II("updateWaiting:bringYouBack")
        })]
      })
    }
    var VT = eI(42629),
      ET = eI(2523),
      xT = eI(2494);
    const YT = [{
        translationKey: "general:interact"
      }],
      rT = (0, aI.memo)((function() {
        var II;
        const LI = (0, zI.c)("crosshairText"),
          {
            interactPrompt: eI,
            blockText: AI,
            neededTool: XI
          } = (0, qI.m)("crosshairTarget"),
          {
            isTouchScreen: KI
          } = (0, pI.n)(["isTouchScreen"]),
          SI = (0, PI.w)(),
          fI = (0, ET.d)("alt-fire");
        (0, aI.useEffect)((() => {
          vI.gameBridge.send("setCrosshairInteractPrompt", !KI || SI ? "key" : "touch")
        }), [KI, SI]);
        const [TI, HI] = (0, aI.useReducer)((II => II + 1), 0);
        (0, GI.i)("customBindingsChanged", HI);
        const cI = null !== eI && (SI && null !== fI || !KI && null !== (0, qf.p)("alt-fire"));
        let JI = null;
        null !== AI ? JI = AI : null !== LI && "" !== LI ? JI = LI : null !== XI && (JI = [{
          icon: XI,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const BI = (0, aI.useRef)(null),
          hI = JSON.stringify(cI ? null !== (II = eI.label) && void 0 !== II ? II : YT : JI);
        var dI;
        return (0, aX.e)(cI || !!JI, BI, hI), cI ? (0, yI.jsxs)("div", {
          ref: BI,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, yI.jsx)(xT.d, {
            noaAction: "alt-fire"
          }), (0, yI.jsx)(uI.b, {
            text: null !== (dI = eI.label) && void 0 !== dI ? dI : YT
          })]
        }) : JI ? (0, yI.jsx)("div", {
          ref: BI,
          className: "CrosshairText SmallTextBold",
          children: (0, yI.jsx)(uI.b, {
            text: JI
          })
        }) : null
      }));
    var RT = eI(5250);
    const qT = (0, aI.memo)((function() {
      var II;
      const {
        interactPrompt: LI
      } = (0, qI.m)("crosshairTarget"), {
        menuStack: eI
      } = (0, pI.n)(["menuStack"]), AI = (0, GI.m)("aimingOverlay", "none"), XI = (0, FL.j)(), aI = (0, RT.c)();
      return null === LI || eI.length > 0 || "sniper" === AI || XI || aI ? null : (0, yI.jsx)(tT, {
        label: null !== (II = LI.label) && void 0 !== II ? II : YT
      })
    }));

    function tT(II) {
      let {
        label: LI
      } = II;
      const eI = (0, pA.n)(Qe.b.Interact, !1);
      return (0, aI.useEffect)((() => (HI.i.zy(cL.y), () => {
        HI.i.zy(cL.y)
      })), []), (0, yI.jsx)("div", {
        ref: eI,
        className: "TouchInteractHit",
        children: (0, yI.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, yI.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, yI.jsx)(NI.d, {
              name: "hand-back-point-up"
            })
          }), (0, yI.jsx)(uI.b, {
            text: LI
          })]
        })
      })
    }
    var gT = eI(39081),
      PT = eI(2303),
      bT = eI(39088);
    const kT = "ScreenshotMode";
    let oT = [];
    const IH = new Set;

    function LH(II) {
      oT = II;
      for (const LI of IH) LI(II)
    }
    const eH = (0, aI.memo)((function() {
      const {
        screenshotMode: II,
        isTouchScreen: LI,
        menuStack: eI
      } = (0, pI.n)(["screenshotMode", "isTouchScreen", "menuStack"]), AI = eI.length > 0, XI = (0, qI.m)("localPlayerAlive");
      return (0, aI.useEffect)((() => {
        !II || !AI && LI && XI || (0, gT.l)()
      }), [II, AI, LI, XI]), (0, aI.useEffect)((() => gT.l), []), (0, aI.useEffect)((() => {
        if (II) return document.documentElement.classList.add(kT), (0, ie.j)(Ze.x.ScreenshotMode, Ze.x.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(kT), (0, ie.j)(Ze.x.ScreenshotMode, 0, "screenshotMode")
        }
      }), [II]), II ? (0, We.createPortal)((0, yI.jsx)(AH, {}), document.body) : null
    }));

    function AH() {
      const {
        t: II
      } = (0, CI.C)(), [LI, eI] = (0, aI.useState)(!1), [AI, XI] = (0, aI.useState)(0), [KI, SI] = (0, aI.useState)(null), fI = function() {
        const [II, LI] = (0, aI.useState)(oT);
        return (0, aI.useEffect)((() => (IH.add(LI), LI(oT), () => {
          IH.delete(LI)
        })), []), II
      }(), GI = (0, aI.useRef)(), uI = (0, aI.useRef)(!1);
      (0, aI.useEffect)((() => () => {
        clearTimeout(GI.current)
      }), []);
      const TI = II => {
          clearTimeout(GI.current), SI(II), II && (GI.current = setTimeout((() => {
            SI(null)
          }), 2e3))
        },
        HI = (LI, eI) => {
          switch (LI) {
            case "saved":
              TI(II("screenshotMode:saved"));
              break;
            case "denied":
              TI(II("screenshotMode:denied"));
              break;
            case "needsTap":
              oT.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), TI(II("screenshotMode:saveWaitingFirst"))) : LH([...oT, eI])
          }
        },
        vI = LI => {
          console.error("Screenshot mode: the photo wasn't saved", LI), TI(II(LI instanceof gT.e ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, yI.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, yI.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, yI.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), AI > 0 && (0, yI.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, AI), (0, yI.jsx)(CX.b, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": II("screenshotMode:back"),
          onClick: gT.l,
          children: (0, yI.jsx)(NI.d, {
            name: "arrow-left"
          })
        }), (0, yI.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": II("screenshotMode:takePhoto"),
          "aria-busy": LI,
          onClick: () => {
            (async () => {
              if (!LI) {
                eI(!0), TI(null);
                try {
                  const II = await (0, gT.m)();
                  XI((II => II + 1)), HI(await (0, bT.d)(II), II)
                } catch (II) {
                  vI(II)
                } finally {
                  eI(!1)
                }
              }
            })()
          },
          children: (0, yI.jsx)(NI.d, {
            name: "camera-alt"
          })
        }), null !== KI ? (0, yI.jsx)(CX.b, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: KI
        }) : fI.length > 0 && (0, yI.jsxs)(CX.b, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (uI.current) return;
            uI.current = !0;
            const [II] = oT;
            LH(oT.slice(1));
            const LI = LI => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", LI), (0, PT.e)(II, II.name), HI("saved", II)
            };
            (0, bT.g)(II).then((eI => {
              "needsTap" === eI ? LI(eI) : HI(eI, II)
            }), LI).catch(vI).finally((() => {
              uI.current = !1
            }))
          },
          children: [(0, yI.jsx)(NI.d, {
            name: "image"
          }), II("screenshotMode:savePhoto"), fI.length > 1 && ` (${fI.length})`]
        })]
      })
    }
    var XH = eI(7649),
      aH = eI(7719);
    const KH = (0, aI.forwardRef)((function(II, LI) {
        let {
          text: eI,
          className: AI,
          children: XI
        } = II;
        return eI.hasText ? (0, yI.jsx)("div", {
          ref: LI,
          className: SI()("HudTextPanel", AI, {
            NoBackground: !eI.showBackground
          }),
          children: null !== XI && void 0 !== XI ? XI : (0, yI.jsx)(uI.b, {
            text: eI.content
          })
        }) : null
      })),
      SH = (0, aI.memo)((function() {
        const II = (0, zI.l)("middleTextTop"),
          [LI, eI] = (0, aI.useState)(null),
          AI = (0, aK.C)(LI);
        return II.hasText ? (0, yI.jsx)("div", {
          className: SI()("MiddleTextTopContainer", {
            MiddleTextTopBelow: AI
          }),
          children: (0, yI.jsx)(KH, {
            ref: eI,
            className: "MiddleTextTop",
            text: II
          })
        }) : null
      }));
    var fH = eI(733),
      GH = eI(6903);
    const uH = (0, aI.memo)((function() {
      const {
        t: II
      } = (0, CI.C)(), [LI, eI] = (0, aI.useState)(!1), AI = (0, aI.useRef)(!1), XI = function(II) {
        let {
          gameNameWithVariation: LI,
          lobbyName: eI
        } = II;
        if ((0, fH.l)(LI)) return "customGame";
        if ((0, hf.q)(eI)) return "lobby";
        return null
      }((0, qI.m)("connectedGame"));
      if (!XI || LI) return null;
      const KI = GH.d[XI];
      return (0, yI.jsx)(Lf.c, {
        tooltipInner: (0, yI.jsx)("div", {
          children: II(KI.reportButtonTooltip)
        }),
        children: (0, yI.jsx)("div", {
          children: (0, yI.jsx)(mX.S, {
            onClick: () => {
              AI.current || (AI.current = !0, (0, GH.f)(KI).then((II => {
                null !== II && void 0 !== II && II.selectedPolicyId && (vI.gameBridge.send("reportLobbyOrGame", {
                  target: XI,
                  policy: II.selectedPolicyId,
                  details: II.MS
                }), eI(!0))
              })).finally((() => {
                AI.current = !1
              })))
            }
          })
        })
      })
    }));
    var yH = eI(39252);
    const TH = (0, aI.memo)((function(II) {
      let {
        logoFace: LI
      } = II;
      const {
        t: eI
      } = (0, CI.C)(), {
        userContext: AI,
        isUserContextUpdating: XI
      } = (0, EX.d)(), {
        lobbyName: KI,
        shownLobbyName: SI
      } = (0, qI.m)("connectedGame"), fI = (0, yH.d)(), [GI, uI] = (0, aI.useState)(null);
      return (0, aI.useEffect)((() => {
        XI || KS.b.getFavouriteLobbies(AI).then((II => {
          console.log("Got favourite lobbies", II), uI(II)
        }))
      }), [XI, AI]), (0, yI.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, yI.jsxs)("div", {
          className: "InGameHeaderLogo",
          onMouseDown: II => {
            II.stopPropagation(), II.preventDefault()
          },
          onClick: () => {
            GL.h.toggleFromKey(uL.B)
          },
          children: [LI && (0, yI.jsx)(xS.e, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, yI.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, yI.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === fI && (0, yI.jsx)(xS.e, {}), fI]
        }), (0, yI.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, yI.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: SI
        }), (0, hf.q)(KI) && (0, yI.jsx)(Lf.c, {
          tooltipInner: (0, yI.jsx)("div", {
            children: eI(null !== GI && GI.includes(KI) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, yI.jsx)("div", {
            children: (0, yI.jsx)(mX.w, {
              isLiked: null !== GI && GI.includes(KI),
              onClick: () => {
                try {
                  if (!GI) return;
                  GI.includes(KI) ? (KS.b.unfavouriteLobby(AI, KI).catch((II => {
                    console.error("Failed to favourite lobby", II)
                  })), uI(GI.filter((II => II !== KI)))) : (KS.b.favouriteLobby(AI, KI).catch((II => {
                    console.error("Failed to favourite lobby", II)
                  })), uI([...GI, KI]))
                } catch (II) {
                  console.error("Failed to like lobby", II)
                }
              },
              isLoading: null === GI
            })
          })
        }), (0, yI.jsx)(uH, {})]
      })
    }));
    var HH = eI(4451),
      vH = eI(4114);

    function cH(II) {
      let {
        hudId: LI,
        glyph: eI,
        name: AI,
        noaAction: XI,
        analyticsClick: aI,
        onClick: KI,
        touchPressOn: fI = "pointerup",
        cameraKeeper: GI = !1,
        children: uI
      } = II;
      const {
        isTouchScreen: TI
      } = (0, pI.n)(["isTouchScreen"]);
      return (0, yI.jsxs)(mX.W, {
        className: SI()("LeftMenuButton", null !== LI && cL.s[LI]),
        title: AI,
        analyticsClick: aI,
        showPress: !0,
        touchPressOn: fI,
        cameraKeeper: GI && TI,
        focusOnClick: !1,
        onClick: KI,
        children: [eI, (0, yI.jsx)("span", {
          className: "VisuallyHidden",
          children: AI
        }), uI && (0, yI.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: uI
        }), null !== XI && !TI && (0, yI.jsx)(xT.d, {
          className: "LeftMenuButtonKey",
          noaAction: XI,
          padHidesKey: !0
        })]
      })
    }
    const JH = (0, aI.memo)((function(II) {
        let {
          showChat: LI
        } = II;
        const {
          isTouchScreen: eI
        } = (0, pI.n)(["isTouchScreen"]), AI = (0, GL.l)(), XI = (0, lL.b)(), KI = (0, vH.p)(), {
          t: fI
        } = (0, CI.C)(), GI = (0, oK.s)((0, SA.f)().hudElements, !0).join(), uI = ((0, uL.m)(AI) || !(0, uL.f)(AI)) && !(eI && XI), TI = (0, aI.useRef)(!1);
        return (0, aI.useLayoutEffect)((() => {
          if (eI && "" !== GI) return HI.i.zy(cL.y), () => {
            HI.i.zy(cL.y)
          }
        }), [eI, GI, uI, LI]), uI ? (0, yI.jsxs)("div", {
          className: SI()("LeftMenuButtons", {
            Fill: !eI
          }),
          "data-holds-camera-keeper": eI ? "" : void 0,
          onPointerDownCapture: () => {
            TI.current = (0, we.e)()
          },
          children: [(0, yI.jsx)(cH, {
            hudId: "settings",
            glyph: (0, yI.jsx)(xS.e, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }),
            name: fI("general:menu"),
            noaAction: "OpenSettings",
            cameraKeeper: !0,
            onClick: () => {
              GL.h.toggleFromKey(uL.B)
            }
          }), eI && LI && (0, yI.jsx)(cH, {
            hudId: "menuChat",
            glyph: (0, yI.jsx)(NI.d, {
              name: "comment-dots"
            }),
            name: fI("general:chat"),
            noaAction: null,
            onClick: () => {
              TI.current || (0, we.p)()
            }
          }), Ae.featureFlags.useSocialFeatures && (0, yI.jsx)(cH, {
            hudId: "social",
            glyph: (0, yI.jsx)(NI.d, {
              name: "user-group"
            }),
            name: fI("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              GL.h.openPage(rI.r.SOCIAL)
            },
            children: (0, yI.jsx)(HH.c, {})
          }), (0, yI.jsx)(cH, {
            hudId: "perspective",
            glyph: (0, yI.jsx)(NI.d, {
              name: "video"
            }),
            name: fI("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            onClick: II => {
              (0, je.c)(Ze.u.Pov, II.nativeEvent)
            }
          }), (0, yI.jsx)(cH, {
            hudId: "emotes",
            glyph: (0, yI.jsx)(NI.d, {
              name: vH.e.icon
            }),
            name: fI("general:emotes"),
            noaAction: vH.e.noaAction,
            onClick: vH.e.open
          }), !eI && KI.map((II => (0, yI.jsx)(cH, {
            hudId: null,
            glyph: (0, yI.jsx)(NI.d, {
              name: II.icon
            }),
            name: fI("general:invite"),
            noaAction: II.noaAction,
            onClick: II.open
          }, II.id)))]
        }) : null
      })),
      BH = (0, aI.memo)((function() {
        const II = (0, zI.b)();
        return (0, yI.jsx)(yI.Fragment, {
          children: II.map(((II, LI) => (0, yI.jsx)(KH, {
            className: "HeaderChip",
            text: II
          }, LI)))
        })
      }));
    var hH = eI(39091);
    const pH = (0, aI.memo)((function(II) {
      let {
        position: LI
      } = II;
      return (0, le.d)("experimentalNewHud") ? (0, yI.jsx)(zH, {
        position: LI
      }) : null
    }));

    function zH(II) {
      let {
        position: LI
      } = II;
      const {
        clientEscMenuOptions: eI,
        sessionReplayRecording: AI,
        isTouchScreen: XI
      } = (0, pI.n)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), aI = (0, zI.j)("hideCoordinates"), {
        t: KI
      } = (0, CI.C)();
      return (0, hH.f)(eI, XI) !== LI ? null : (0, yI.jsxs)("div", {
        className: SI()("HudInfo", {
          TopLeft: "topLeft" === LI,
          TopRight: "topRight" === LI,
          BottomLeft: "bottomLeft" === LI,
          Hotbar: "hotbar" === LI,
          Touch: XI
        }),
        children: [(0, yI.jsx)("div", {
          className: SI()("HudInfoSegment", {
            Hidden: !eI.showFPS
          }),
          children: (0, yI.jsx)(mT, {
            show: eI.showFPS,
            asText: AI,
            outlined: !0
          })
        }), !aI && eI.showCoordinates && (0, yI.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": KI("hudInfo:worldPosition"),
          children: [(0, yI.jsx)(NI.d, {
            name: "globe"
          }), (0, yI.jsx)(WT, {
            outlined: !0
          })]
        }), !aI && eI.showChunkCoordinates && (0, yI.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": KI("hudInfo:chunk"),
          children: [(0, yI.jsx)(NI.d, {
            name: "grid-2"
          }), (0, yI.jsx)(FT, {
            outlined: !0
          })]
        }), (0, yI.jsx)("div", {
          className: "HudInfoChips",
          children: (0, yI.jsx)(BH, {})
        })]
      })
    }
    const dH = (0, aI.memo)((function(II) {
      let {
        showChat: LI
      } = II;
      const {
        isTouchScreen: eI
      } = (0, pI.n)(["isTouchScreen"]), AI = (0, aI.useRef)(null), XI = (0, aI.useRef)(null), KI = (0, aI.useRef)(null);
      return (0, aI.useLayoutEffect)((() => {
        const II = (0, aK.I)(AI.current, document.documentElement, aK.d),
          LI = (0, aK.I)(XI.current, KI.current, "--chat-column-height");
        return () => {
          II(), LI()
        }
      }), []), (0, yI.jsxs)(yI.Fragment, {
        children: [(0, yI.jsxs)("div", {
          className: aK.i,
          ref: AI,
          "data-holds-camera-keeper": eI ? "" : void 0,
          children: [(0, yI.jsx)(TH, {
            logoFace: !1
          }), (0, yI.jsx)(JH, {
            showChat: LI
          })]
        }), (0, yI.jsx)("div", {
          className: "TopLeftElements",
          ref: XI,
          "data-holds-camera-keeper": "",
          children: (0, yI.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: LI && (0, yI.jsx)(Me, {})
          })
        }), (0, yI.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: KI,
          children: (0, yI.jsx)(pH, {
            position: "topLeft"
          })
        })]
      })
    }));
    var CH = eI(12677),
      wH = eI(42652),
      mH = eI(9960),
      UH = eI(42661),
      sH = eI(39161),
      WH = eI(3831),
      FH = eI(3292),
      lH = eI(3339),
      nH = eI.n(lH);
    const DH = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      OH = "EV_boolean",
      MH = "EV_double",
      NH = "EV_string",
      ZH = "EV_doubleArr",
      jH = "EV_armour",
      QH = "EV_other",
      iH = "EV_cosmetics",
      VH = "OEV_boolean",
      EH = "OEV_int",
      xH = "OEV_double",
      YH = "OEV_string",
      rH = "OEV_stringArr",
      RH = "OEV_meshScaling",
      qH = "IV_int",
      tH = "IV_string",
      gH = "IV_doubleArr",
      PH = "IV_double",
      bH = "HV_int",
      kH = "HV_slots",
      oH = "EnvV_string",
      Iv = "EnvV_double",
      Lv = "EnvV_doubleArr",
      ev = "EnvV_boolean",
      Av = {
        type: NH,
        name: NH,
        position: ZH,
        rotation: ZH,
        scale: MH,
        speed: MH,
        jumping: OH,
        crouching: OH,
        cameraPitch: MH,
        armSwinging: OH,
        heldItemName: NH,
        heldItemEnchantmentTier: NH,
        pose: NH,
        followingEId: NH,
        ridingVehicleEId: NH,
        leaderboardTop: NH,
        meshKind: NH,
        meshOpts: NH,
        followingOffset: ZH,
        shouldMatchFollowingEntityRotation: OH,
        meshOffset: ZH,
        baseRenderHeading: MH,
        armour: jH,
        hT: QH,
        playerCustomisations: iH,
        variation: NH,
        metaInfo: NH,
        soundName: NH,
        volume: MH,
        refDistance: MH,
        maxHearDist: MH,
        rate: MH,
        aiState: NH,
        meshAttachments: NH,
        meshParticleSystems: NH,
        breaking: NH
      },
      Xv = {
        opacity: xH,
        zIndex: EH,
        overlayColour: YH,
        canSee: VH,
        meshScaling: RH,
        nameTagInfo: YH,
        multilineTextBox: YH,
        hasPriorityNametag: VH,
        ranks: rH,
        nameColour: YH,
        _isAlive: VH,
        _invisibleEffect: VH,
        _invincible: VH,
        killfeedColour: YH,
        hideNameSeed: EH,
        _glowingEffect: VH,
        lockHeadToBody: VH
      },
      av = {
        itemName: tH,
        amount: qH,
        position: gH,
        size: PH,
        attributes: tH
      },
      Kv = {
        skyBox: oH,
        fogColourOverride: oH,
        fogChunkDistanceOverride: Iv,
        cameraTint: Lv,
        fogOnSkybox: ev,
        fogBlockDistanceOverride: Iv
      },
      Sv = {
        type: "array",
        items: "double"
      },
      fv = {
        type: "array",
        items: "int"
      },
      Gv = {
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
      uv = {
        type: "map",
        values: Sv
      };

    function yv(II, LI) {
      return {
        type: "record",
        name: II,
        fields: [{
          name: "x",
          type: LI
        }]
      }
    }
    const Tv = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", yv(VH, "boolean"), yv(EH, "int"), yv(xH, "double"), yv(YH, "string"), yv(rH, {
              type: "array",
              items: "string"
            }), yv(RH, uv)]
          }]
        }
      },
      Hv = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", yv(OH, "boolean"), yv(MH, "double"), yv(NH, "string"), yv(ZH, Sv), yv(jH, Gv), yv(QH, Tv), yv(iH, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      vv = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", yv(qH, "int"), yv(tH, "string"), yv(PH, "double"), yv(gH, Sv)]
          }]
        }
      },
      cv = {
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
      Jv = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", yv(bH, "int"), yv(kH, cv)]
        }]
      },
      Bv = {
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
      hv = {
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
      pv = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", yv(oH, "string"), yv(Iv, "double"), yv(Lv, Sv), yv(ev, "boolean")]
          }]
        }
      },
      zv = [{
        name: "pT",
        type: "record",
        fields: [{
          name: "pos",
          type: fv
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
          type: fv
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
      dv = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "nI",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "MI",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "NI",
              type: ["null", "string", Sv],
              default: null
            }, {
              name: "ZI",
              type: ["null", "double"],
              default: null
            }, {
              name: "jI",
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
          name: "pa",
          type: "string"
        }, {
          name: "za",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "da",
          type: "double"
        }, {
          name: "Ca",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "ua",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: Sv
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "mI",
          type: "string"
        }, {
          name: "CI",
          type: ["null", "double"],
          default: null
        }, {
          name: "wI",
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
          name: "Ha",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "va",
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
      Cv = [{
        name: "position",
        type: Sv
      }, {
        name: "direction",
        type: Sv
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

    function wv() {
      const II = [{
        name: "entities",
        type: {
          type: "map",
          values: Hv
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: vv
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: Cv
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
              items: Jv
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", Bv],
        default: null
      }];
      return II.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "mI",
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
      }), II.push({
        name: "uiElements",
        type: hv
      }, {
        name: "environment",
        type: pv
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: zv
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: dv
        }
      }), II
    }
    const mv = {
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
                name: "gy",
                type: "int"
              }, {
                name: "position",
                type: Sv
              }, {
                name: "direction",
                type: Sv
              }, {
                name: "easing",
                type: Sv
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
    let Uv;

    function sv(II) {
      if (9 === II) return Uv ??= (LI = [{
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
            name: "zT",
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
              type: fv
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
            fields: wv()
          }
        }
      }, mv], nH().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: LI
      }, {
        Dy: Object.create(null)
      })), Uv;
      var LI
    }
    var Wv = eI(42664);
    let Fv, lv, nv, Dv;
    const Ov = 12;
    var Mv, Nv;
    const Zv = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, 1023, 65536, 10, 55296, 56320, 16, 128, 31, 15, 18, 192, 224, 240, !1, 127, "?", 138, 4, 139, 140, !0, 135, 2, 5, 11, 9];

    function jv(II) {
      return typeof Ec !== Zv[5] && Ec ? (new Ec).decode(new xc(II)) : typeof Yc !== Zv[5] && Yc ? Yc.from(II).toString("utf-8") : qc(II)
    }

    function Qv() {}

    function iv() {
      iv = function() {}
    }
    var Vv, Ev;
    iv(Mv = {}, Nv = ['U62PA>.?iw5NVy$cs4xnzVm`GWXOJ!P$p,ytx@E?G"tR:!Dl.@`', '2PNH/4:uS*/3"Xq$+R#g;wzHN9', ",Iy8MQxOf&", "K,`7Si33W.*rP6`ctoto#z@?1Q7", 'Jk`F58CO)".S!77$MPL_{SM9&|nu7p00', "dJDl~K7[`W3C4y_Bbq+%fq1", "0Wy%wgwuaTi&Nz,v]olnv", "NSOPjVI]", "z#yt9<(Z]E", '{l0H}SYvvdQg!"QvvR.n', "~6|lxKFE<RFkPNTJg,!o;M39~x269W=vOWAk(B.=T.k{}+r%oEu?zN[9Rxq|]", "nIN{2jXEsO[0R7YvfZ{gDcbv1W4N^z6O&I84QWiG>w6P.6a,kv6", "SEP:L?UZiJ+J8z*l5P17pMh[k*]Fl`6%oIcvVBy.E|W?TXk%=J8_poZOC|", "8&2PW=?<%dV+W7[7b1", '!P849<#]PW/Kr"b!trCPA}t3cQ97e_', "DIVI]S]:.C[l8sJ79Q27$An=Ea+JgcfpU1", "8qoldV[H{wFN3Xo2lowCL?J+zQp2c7B+@2y83w@=R*", '0Q@z"eLH&aj?y6HOi^`FA8#3<a;@TN!7+,]oqT;y$|.o9!Gh3o_Kl?k?6', 'W}H%m8:HyaF4_"T%3rkircbvi&O7QyTv@QV<rGJ+hR', "%Z&vPi,u3Qd)/!8[", "yPFP}hH/aoyP%D+^/Z@_7w+:ba0?1hh[I&@?5BWyg:!G9sx%$,q4BjxyXWS", "/0Iz7wbQ7}&Fd0gheSF*uhU5f|xzQ!(/aZ:HDW1", "ln,*$IS=^}?{MWT,o*0HRe1", "HIPkt)?O6E5mtSb3kr%_}S2Ov}:$<s|", '+<UFWPgMi&eNs_/p"I}K03AGkdNmx6}c)w?<fr~vw.lJ"|s7q|i:[', "g&P:!KIPtTuKBz#BI^Y*JKu[^J0G<sP2y#t7H52`sOVOZA(3!]", "Aa}{4cV20[lR,U>hKw`", "G0eI*WaPVQTNi7f[KZpF$uPi3*Uq%D~OorcKO8l3FR", "]dc<+B&+D", "1Q}_xVKMGTERay52IaunDS7iK9TH&|b/RR@$eKU`SL):yw/+3p]8{cQ9H9", "&,/osth]", '?Qzk8}C@aQ18EIq$]#G_%IJ3DCH!/_Wve^OF4sq5f|z4a9m3"ztF4{}5!E2', "w}{<XQ*H@O&Kde8ZzIc<LQ[3EaHry6Zlu*5{DW!@TT92R6pvCz0ly", 'I&>K6K9[7a)"(I:352e<JcJ3!d%KhNa,sP3CPN[/D=`9qAuhG1', "%*F*Jc+3to4+v!102rJk5eDY`E7P0_", "SQ[gPN)=:[ak#B6J%]", "c6/7.<0HUoh30_j^G|7vnKw/O*n,uNW3^E2P7B;?XW`*~B{ps6uz#4T9H", "+v]nci[:Pxwk]", "tQ!P6SA/uL.!b_(/8qAvBMcxAQ#JFIry:ru*", "yrWv_@6/LoYc#Xp/GPV:5UgPB9@ylUvJ_W/nfqp`", "&zpiQW[3:[!Jt!YvMSi<ogd%9w_rQsEpuZCi5MR5ox<N4y4l3SCF}WX)kWS4]", 'not%.2Ccu"JniNzh', 'APgUv)x%i.UyZ6P/Ez<:"}#3/R]nmD97#JCF1GN%r*Ik,XWc$2U.&U1', "DkK_?gk5!W]%$ua0{P~UHcH]", 'p,iv]5U@+};N$uh0fa_UaW=Z"E', "+<EvpZ%5?x)N$u9h=w;D&A>e#J22]", "Jk/7M?@`k*Z", "Dryn}g]9IR<)GwW%729H", 'dnq*@TL/DoU{pBq$Okq*N<{ZzWF_5zm2SPJ%_GE@8O",W7=cn*:CBZfEX"', 'IR9ltZD[}"Ri4cGh=}5lwG"9"WX<z!D+z1', "iqaPIG+e<|*iKww3.p4oqN4/q9[7Zw|Z)0.n", '[*P:0j=@%"XNx6spEpUPa:=%vw4Nj0X$WZig8<V5=R6G/F]0}227Hs1', ':ntiXQ`cR*"JF7$ve1', '&<e<"<vHt*I~Eh_yfngH', '(wwv]5;rf|o$NsNOuaA.&Uz3"d9JU0~OTl9<yZk`', "{|AvHe1", 'u#hz?=<@"dk6*FZpe^~v8U<2(9BdNsDl1LLCbIAQ2WS?G`', "<&I?^j_.=wqNS!HOePfgB0)y~WIW,UVZoa)n7A$.fquL[p<B", "_OG{4c0[vLS4{S!7k0`", "QSCg~@Oc_oNz.A|ZGqM?gSGH?*", "`_7FuhZxsTJeoXb,Po~D#P3upRSJCj%ytEUP=NO`GO", "h}ntl8IH9|tR5+>BMaBzTWU=;a22IpnlIa5*^0w]", 'fa><0r*9%"Pw16#+6_O7oqncaWNT."(^;1', "*#*nto7itQ?3,Xpc`WP:A8>[Ix`2yI]J#2|?5Bc`", "cr|Kpwp<>::_L!3%$<{:CUQ/Mo^3qw,/xPWC", "_r5{wND9#arW,Uel", "&p8HQh,uzOSHOjW3OZglku(5D9i&4c?$", "#IzPMAMvW.dk`Dh+x,(*w@w]", "Fa%lCBPMtQLaK|t^FJI{xG5@(R4_;eFp2ZY4rWy.xQpe1", "HrN$mMLuLxs]fwY2HQrH.UE`", '"ksnUiYGC}aN+sUZ&z6vHeM]D=1i2U/+,"18iU`.tE]rf!!R"Phn', 'h*vH_<gTz"4kg_(v.@@?KP]TGTue_cb3]Wv$~<!`{adLY|~+""JP"U1', 'x};:JBy@xO0GUzKv<}Y*[ew,+|o{=so2k,8HEB}O@"v7]FE', 'WRN{ncl[]*^|!6q//<wgfjKH.KbsE"s2[]', 'B}elRZve:9tG_SIBqr0leSs9;&OF(y+$4PU:fj3v2"', "enSnyUX@_", "JO@H$8y?Ao4N(ygp?Prv9ABy&aTOn0<p#}~.Bz>[z*t", "cW/kq2I]WwFNkwCRh,}H=Fiip}_o#|o7e$eCx=1", "SI4obID]%Tz)pUdJ!Qqo}FN%;}B", "&rB?{U*H~[GNQz!RtvN{9cuHy=K+jyNy;a`", ";SH?NGG]", "UV_0HAe.mt;{M", ";|6h/)u:7P)vM", '>X(vCN((W"t{Y', "l<%]G)_9~s", "<(*^S`SpK>1@Y", "!h]+J.n;Dmj9M", "TdfKV!nR|SrOM", '9h"0;5nR5bvOY', "n&@jF:N9MWBnY", "|_U0BOnR]v9=M", "TZijxU?;7X,JOfdj+&LQcC/{<uRkhp9q_h>y&", "dUPAz.~H&mo!/!*bI_,5*.|y>EZ@2?wgCFKAp", "&dEQvg/{&r8|elUZt@V0H@MnCSTk;o0m9h>ya", "UVIVf1NRR+7=j|QmlBaQH@rRAmlk;ojW4haQ&", "$xaQRLZH2V|`rUt<Yf])/3Z=9D(N~ojW/hY", "CgG@jnmd", ">8Cu>RWA", "em#FXa2A", "+Z_.F", ":zhmP~{A", "AAS*?", "js+f@>>k", "CG4_%q*h", "F^1A2a[h", "/p_3GI6", "K3JTZA=h", "3HE|}m9h", "f{1,7qbh", "f{f_3", "[6;2EfTkv3S,{i]?m6G}i.4", "s#TQ2f&,A84iVcb]Cj>{z&`[PuGly9J", "m@|O(`)ey_9^E6Twp@AL6?d", "gO;Gw*I,NT10}j[LBbP$hId<y^r!{._", "|YWRt#VrIylE=_c}@kNJ$V>^Xu,.Ooe", "YL#EV.D8u`>6EK^m?A#sE*%8.Y`", ")~^]Nx1", "9#_+kO5t", "7[k:", "sjavi`9N", "@s/KZJ@i", "<*vb28[x", "QGC.AL>x", "uv1KcGXx", "t5C9>m`=", "$nI+m?}=", "nqC.VgV~U7zFx", "QH+4uO}=]vlNi", ";k:UsQ}b8VrGi", "NHfK=%}b%j2Gx", "}3Fl0[pNi`M}x", "8/@KMG}b+2Nwi", ";W,lo@|=DBAuG:kl43c9(1^andbyH~N&/H7ehYCSbdrrH~`jIV~KNz*7XV~%x", "Px:rvm@`]dZ|R|9nx:J961$qp]qp!E:T^H7e3zbf9vEQ:EojM:$?~fTZNr1@i", 'NH7e25b`3rxXjEBnbb<9fSJa6rGp>E}!Kb<9P|ga0Rqp!Ei`gHpKXG=qtsI"i', "beBki)wN", "})z{RC5N", "]k6<=", "x*Kh", ",*z{.%SN", "ck}/", "+*9v(MpN", "rt;tXuiN", "8v$G", '*"^bh@aC', "%?e.Q9Lb", "A(4D", "#v/zIS(d"]), iv(Vc = function() {
        var II, LI, eI, AI = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }];
        iv(II = void 0, LI = []);
        try {
          iv(II = Object, LI[Zv[11]]("".__proto__.constructor.name))
        } catch (xc) {}
        II: for (eI = Zv[0]; eI < AI[Zv[4]]; eI++) try {
          var XI;
          for (II = AI[eI](), XI = Zv[0]; XI < LI[Zv[4]]; XI++)
            if (typeof II[LI[XI]] === Zv[5]) continue II;
          return II
        } catch (xc) {}
        return II || this
      }() || {}, Ec = Vc.TextDecoder, xc = Vc.Uint8Array, Yc = Vc.Cy, rc = Vc.String || String, Rc = Vc.Array || Array, qc = function() {
        var II, LI, eI = new Rc(Zv[24]);
        return iv(II = rc[Zv[8]] || rc.fromCharCode, LI = []),
          function(AI) {
            var XI, aI, KI, SI;
            for (iv(aI = void 0, KI = AI[Zv[4]], LI[Zv[4]] = Zv[0]), SI = Zv[0]; SI < KI;) iv(aI = AI[SI++], aI <= Zv[32] ? XI = aI : aI <= 223 ? XI = (aI & Zv[25]) << Zv[7] | AI[SI++] & Zv[6] : aI <= 239 ? XI = (aI & Zv[26]) << Zv[10] | (AI[SI++] & Zv[6]) << Zv[7] | AI[SI++] & Zv[6] : rc[Zv[8]] ? XI = (aI & Zv[9]) << Zv[27] | (AI[SI++] & Zv[6]) << Zv[10] | (AI[SI++] & Zv[6]) << Zv[7] | AI[SI++] & Zv[6] : (XI = Zv[6], SI += Zv[17]), LI[Zv[11]](eI[XI] || (eI[XI] = II(XI))));
            return LI.join("")
          }
      }()),
      function(II) {
        return typeof Mv[II] === Zv[5] ? Mv[II] = function(II) {
          var LI, eI, AI, XI, aI, KI, SI;
          for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
            var fI = '1]`6_DnH.*C&E9|"!JO[RLm,y+p7$v%lkt23c0BhZ/^#f>@uSzUP?:oKqQ=wWj}Txad~reNIF4<i{g8G)sXAVM5Y(b;'.indexOf(LI[SI]);
            if (fI !== -Zv[1])
              if (KI < Zv[0]) KI = fI;
              else {
                iv(KI += fI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                do {
                  iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                } while (aI > Zv[9]);
                KI = -Zv[1]
              }
          }
          return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
        }(Nv[II]) : Mv[II]
      }(80) + "D" in Qv && function() {
        var II, LI, eI;

        function AI(II) {
          var LI, eI, AI, XI, aI, KI, SI, fI = 'MY;IlERDVFPadobZqmWsc~t&phQ01Ty^j3g<ef?%C$zL*xnHkJK{rvB+N=2X|uS>"@,i.!O)5#(A]`G:U/_4}w96[78';
          for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
            var GI = fI.indexOf(LI[SI]);
            if (GI !== -Zv[1])
              if (KI < Zv[0]) KI = GI;
              else {
                iv(KI += GI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                do {
                  iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                } while (aI > Zv[9]);
                KI = -Zv[1]
              }
          }
          return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
        }

        function XI(II) {
          return typeof Mv[II] === Zv[5] ? Mv[II] = AI(Nv[II]) : Mv[II]
        }
        iv(II = XI(81) + XI(82) + XI(83) + XI(84), LI = XI(85) + XI(86) + XI(87) + XI(Zv[14]) + XI(89) + XI(90) + Zv[33], eI = XI(Zv[12]) + XI(92) + XI(93) + XI(94) + XI(95), II.match(LI + eI))
      }(), (() => {
        function II(II) {
          return typeof Mv[II] === Zv[5] ? Mv[II] = function(II) {
            var LI, eI, AI, XI, aI, KI, SI;
            for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
              var fI = ')dAUXYHK&b0Jc!sZi=W,[I%zxtF*?v3+u_oCNnrP{qjB]/Q~|pV@hm:fL>G}217D"w4<8a.k`eg$SRE9;TM#y^O5l6('.indexOf(LI[SI]);
              if (fI !== -Zv[1])
                if (KI < Zv[0]) KI = fI;
                else {
                  iv(KI += fI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                  do {
                    iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                  } while (aI > Zv[9]);
                  KI = -Zv[1]
                }
            }
            return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
          }(Nv[II]) : Mv[II]
        }
        II(96) in Qv && function() {
          var II = function(II) {
            var LI, eI, AI, XI, aI, KI, SI = Zv[0];
            for (iv(LI = {}, eI = Zv[0], AI = Zv[0], XI = Zv[0], aI = II.length), KI = Zv[0]; KI < aI; KI++) {
              var fI;
              for (iv(LI = {}, eI = Zv[0], AI = Zv[1]), fI = KI + Zv[1]; fI < aI; fI++) II[KI].x !== II[fI].x || II[KI].y !== II[fI].y ? (LI[XI = II[KI].y === II[fI].y ? Number.MAX_SAFE_INTEGER : (II[KI].x - II[fI].x) / (II[KI].y - II[fI].y)] || (LI[XI] = Zv[0]), iv(LI[XI]++, eI = Math.max(eI, LI[XI]))) : AI++;
              iv(eI += AI, SI = Math.max(SI, eI))
            }
            return SI
          };
          console.log(II)
        }();
        const LI = Zv[23],
          eI = II(97) + II(98) + II(99),
          AI = [Zv[0], Zv[1], Zv[40], Zv[17]].map((LI => {
            let AI = Zv[0];
            for (let XI = Zv[17]; XI >= Zv[0]; XI--) {
              function aI(II) {
                var LI, eI, AI, XI, aI, KI, SI;
                for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                  var fI = 'Pu;@v*,B(2sO~KkAF}gT/4&Jbfid1?%7I8M5]X=+W<zH$#t[V_wx6c.03|9`CY")y!{LSQZ>UhG^n:jRlemENoqarpD'.indexOf(LI[SI]);
                  if (fI !== -Zv[1])
                    if (KI < Zv[0]) KI = fI;
                    else {
                      iv(KI += fI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                      do {
                        iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                      } while (aI > Zv[9]);
                      KI = -Zv[1]
                    }
                }
                return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
              }

              function KI(II) {
                return typeof Mv[II] === Zv[5] ? Mv[II] = aI(Nv[II]) : Mv[II]
              }
              AI = AI << Zv[2] | eI[II(100) + KI(101)](LI * Zv[35] + XI)
            }
            return AI >>> Zv[0]
          })),
          XI = (II, LI) => II << LI | II >>> 32 - LI,
          aI = (II, LI, eI, AI, aI) => {
            function KI(II) {
              return typeof Mv[II] === Zv[5] ? Mv[II] = function(II) {
                var LI, eI, AI, XI, aI, KI, SI;
                for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                  var fI = 'DktFZu}b{<g(JK0zpsU`2*Yv,ICE5X_+QNyW"].m#/nho?a@=c8>RB^H)w34j9dPAGi7%6rSOe&~fLV:l[xTM;1$!q|'.indexOf(LI[SI]);
                  if (fI !== -Zv[1])
                    if (KI < Zv[0]) KI = fI;
                    else {
                      iv(KI += fI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                      do {
                        iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                      } while (aI > Zv[9]);
                      KI = -Zv[1]
                    }
                }
                return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
              }(Nv[II]) : Mv[II]
            }
            KI(102) in Qv && function() {
              function II(II) {
                var LI, eI, AI, XI, aI, KI, SI, fI = 'My25z,0;:1|w~3([=&<Hn"ft$7vxPRWAKGg}Fh?#`li%Ldp/cB+YIC6ObjXEa]DSs_.ZJmNVU4@k>r9uQ*^)8Tq!eo{';
                for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                  var GI = fI.indexOf(LI[SI]);
                  if (GI !== -Zv[1])
                    if (KI < Zv[0]) KI = GI;
                    else {
                      iv(KI += GI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                      do {
                        iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                      } while (aI > Zv[9]);
                      KI = -Zv[1]
                    }
                }
                return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
              }

              function LI(LI) {
                return typeof Mv[LI] === Zv[5] ? Mv[LI] = II(Nv[LI]) : Mv[LI]
              }! function(II) {
                var LI, eI, AI, XI;

                function aI(II) {
                  var LI, eI, AI, XI, aI, KI, SI, fI = '1ywCauFqJ3&,!;@(l`:KPR^0GOEr+$2VHx}4sj_~SMc>=Wbde]|Tk<mgIQBnLZ.7fvD%zA5o*6p"X[?8N9hY#{)iUt/';
                  for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                    var GI = fI.indexOf(LI[SI]);
                    if (GI !== -Zv[1])
                      if (KI < Zv[0]) KI = GI;
                      else {
                        iv(KI += GI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                        do {
                          iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                        } while (aI > Zv[9]);
                        KI = -Zv[1]
                      }
                  }
                  return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
                }

                function SI(II) {
                  return typeof Mv[II] === Zv[5] ? Mv[II] = aI(Nv[II]) : Mv[II]
                }

                function fI(II) {
                  var LI, eI, AI, XI, aI = [];
                  for (iv(LI = Zv[0], eI = II.length, AI = void 0, XI = void 0); LI < eI;) iv(AI = II.charCodeAt(LI++), AI >= Zv[21] && AI <= 56319 && LI < eI ? (64512 & (XI = II.charCodeAt(LI++))) == Zv[22] ? aI.push(((AI & Zv[18]) << Zv[20]) + (XI & Zv[18]) + Zv[19]) : (aI.push(AI), LI--) : aI.push(AI));
                  return aI
                }

                function GI(II) {
                  var eI, AI, XI, aI = II.length;
                  for (iv(eI = -Zv[1], AI = void 0, XI = ""); ++eI < aI;)(AI = II[eI]) > 65535 && iv(AI -= Zv[19], XI += LI(AI >>> Zv[20] & Zv[18] | Zv[21]), AI = Zv[22] | AI & Zv[18]), XI += LI(AI);
                  return XI
                }

                function uI(II) {
                  if (II >= Zv[21] && II <= 57343) {
                    function LI(II) {
                      var LI, eI, AI, XI, aI, KI, SI, fI = '6HhC#ivd|&T.[JSp9Dj4!sqwy3xu?8I/_${:0tML=ZYG~5PR*E"^1,bN`Q)r<KzkeoV2+@X%aB7flA(WmOgUFn>c};]';
                      for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                        var GI = fI.indexOf(LI[SI]);
                        if (GI !== -Zv[1])
                          if (KI < Zv[0]) KI = GI;
                          else {
                            iv(KI += GI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                            do {
                              iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                            } while (aI > Zv[9]);
                            KI = -Zv[1]
                          }
                      }
                      return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
                    }

                    function eI(II) {
                      return typeof Mv[II] === Zv[5] ? Mv[II] = LI(Nv[II]) : Mv[II]
                    }
                    throw Error(eI(103) + eI(104) + eI(105) + II.toString(Zv[23]).toUpperCase() + (eI(106) + eI(107) + eI(108) + eI(109)))
                  }
                }

                function yI(II, eI) {
                  return LI(II >> eI & Zv[6] | Zv[24])
                }

                function TI(II) {
                  var eI;
                  return (4294967168 & II) == Zv[0] ? LI(II) : (eI = "", (4294965248 & II) == Zv[0] ? eI = LI(II >> Zv[7] & Zv[25] | Zv[28]) : (4294901760 & II) == Zv[0] ? iv(uI(II), eI = LI(II >> Zv[10] & Zv[26] | Zv[29]), eI += yI(II, Zv[7])) : (4292870144 & II) == Zv[0] && iv(eI = LI(II >> Zv[27] & Zv[9] | Zv[30]), eI += yI(II, Zv[10]), eI += yI(II, Zv[7])), eI += LI(II & Zv[6] | Zv[24]))
                }

                function HI(II) {
                  var LI, eI, AI, XI, aI = fI(II);
                  for (iv(LI = aI.length, eI = -Zv[1], AI = void 0, XI = ""); ++eI < LI;) iv(AI = aI[eI], XI += TI(AI));
                  return XI
                }

                function vI() {
                  var II;
                  if (XI >= AI) {
                    function LI(II) {
                      var LI, eI, AI, XI, aI, KI, SI, fI = '4`z*53$"1@_?yC|!=[B^EUPxkZgRwnG}2Q{]WYdH6lLXq%#t&mJOApNM0ob~IicvKS+sDau/rhT<fej7,8>;.V(9:)F';
                      for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                        var GI = fI.indexOf(LI[SI]);
                        if (GI !== -Zv[1])
                          if (KI < Zv[0]) KI = GI;
                          else {
                            iv(KI += GI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                            do {
                              iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                            } while (aI > Zv[9]);
                            KI = -Zv[1]
                          }
                      }
                      return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
                    }

                    function aI(II) {
                      return typeof Mv[II] === Zv[5] ? Mv[II] = LI(Nv[II]) : Mv[II]
                    }
                    throw Error(aI(110))
                  }
                  if (iv(II = eI[XI] & Zv[3], XI++), (II & Zv[28]) == Zv[24]) return II & Zv[6];
                  throw Error(KI(111))
                }

                function cI() {
                  var II, LI, aI, KI, SI;

                  function fI(II) {
                    var LI, eI, AI, XI, aI, KI, SI, fI = '"UpCoheWsqIAR{n/xY,mV}!g8w:b69Z=ES[;J1$OL|Trv4]&f_`+M7>?Q~zKBt%)uNk2^@X*P3Da.5Hj<Fl#cGdi(0y';
                    for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                      var GI = fI.indexOf(LI[SI]);
                      if (GI !== -Zv[1])
                        if (KI < Zv[0]) KI = GI;
                        else {
                          iv(KI += GI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                          do {
                            iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                          } while (aI > Zv[9]);
                          KI = -Zv[1]
                        }
                    }
                    return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
                  }

                  function GI(II) {
                    return typeof Mv[II] === Zv[5] ? Mv[II] = fI(Nv[II]) : Mv[II]
                  }
                  if (iv(II = void 0, LI = void 0, aI = void 0, KI = void 0, SI = void 0), XI > AI) {
                    function yI(II) {
                      var LI, eI, AI, XI, aI, KI, SI, fI = 'd}jxr_=btGMwRUJ+<mSW(2iXeHDBFZALOYETlPNq@gof{3*Q7p[cK/na#1z.;6vyV9hC8!Ik5u)]`~%>^&"|?4$,0:s';
                      for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                        var GI = fI.indexOf(LI[SI]);
                        if (GI !== -Zv[1])
                          if (KI < Zv[0]) KI = GI;
                          else {
                            iv(KI += GI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                            do {
                              iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                            } while (aI > Zv[9]);
                            KI = -Zv[1]
                          }
                      }
                      return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
                    }

                    function TI(II) {
                      return typeof Mv[II] === Zv[5] ? Mv[II] = yI(Nv[II]) : Mv[II]
                    }
                    throw Error(TI(112))
                  }
                  if (XI == AI) return Zv[31];
                  if (iv(II = eI[XI] & Zv[3], XI++), (II & Zv[24]) == Zv[0]) return II;
                  if ((II & Zv[29]) == Zv[28]) {
                    if (iv(LI = vI(), SI = (II & Zv[25]) << Zv[7] | LI), SI >= Zv[24]) return SI;
                    {
                      function HI(II) {
                        var LI, eI, AI, XI, aI, KI, SI, fI = 'a7C8c^H[$:x"_4Yh(gVdwAf3,XB2QW9EGD{pMLovOikFmu/K>jTPe&Usn@J1b.RyNr0Z=q5lt~I]*+})!<z;6%#?|`S';
                        for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                          var GI = fI.indexOf(LI[SI]);
                          if (GI !== -Zv[1])
                            if (KI < Zv[0]) KI = GI;
                            else {
                              iv(KI += GI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                              do {
                                iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                              } while (aI > Zv[9]);
                              KI = -Zv[1]
                            }
                        }
                        return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
                      }

                      function cI(II) {
                        return typeof Mv[II] === Zv[5] ? Mv[II] = HI(Nv[II]) : Mv[II]
                      }
                      throw Error(cI(113))
                    }
                  }
                  if ((II & Zv[30]) == Zv[29]) {
                    if (iv(LI = vI(), aI = vI(), SI = (II & Zv[26]) << Zv[10] | LI << Zv[7] | aI), SI >= 2048) return uI(SI), SI;
                    {
                      function JI(II) {
                        var LI, eI, AI, XI, aI, KI, SI, fI = '+5"~)u8cJb1peKh$0|A>t3%/r<@{Z&v*RPOQF}[SYnBdi(Hfa_yN4LCDmg:lkoGXI,ExM6TjUqVz#w=?.^7W!2]9;`s';
                        for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                          var GI = fI.indexOf(LI[SI]);
                          if (GI !== -Zv[1])
                            if (KI < Zv[0]) KI = GI;
                            else {
                              iv(KI += GI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                              do {
                                iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                              } while (aI > Zv[9]);
                              KI = -Zv[1]
                            }
                        }
                        return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
                      }

                      function BI(II) {
                        return typeof Mv[II] === Zv[5] ? Mv[II] = JI(Nv[II]) : Mv[II]
                      }
                      throw Error(BI(114))
                    }
                  }
                  if ((248 & II) == Zv[30] && (iv(LI = vI(), aI = vI(), KI = vI(), SI = (II & Zv[9]) << Zv[27] | LI << Zv[10] | aI << Zv[7] | KI), SI >= Zv[19] && SI <= 1114111)) return SI;
                  throw Error(GI(115))
                }

                function JI(II) {
                  var LI, aI;
                  for (iv(eI = fI(II), AI = eI.length, XI = Zv[0], LI = [], aI = void 0);
                    (aI = cI()) !== Zv[31];) LI.push(aI);
                  return GI(LI)
                }
                LI = String.fromCharCode, iv(eI = void 0, AI = void 0, XI = void 0), iv(II.version = SI(116), II.encode = HI, II.decode = JI)
              }(typeof exports === KI(117) + LI(118) ? this.utf8 = {} : exports)
            }(), iv(II[LI] += II[eI], II[aI] = XI(II[aI] ^ II[LI], Zv[23]), II[AI] += II[aI], II[eI] = XI(II[eI] ^ II[AI], Zv[10]), II[LI] += II[eI], II[aI] = XI(II[aI] ^ II[LI], Zv[2]), II[AI] += II[aI], II[eI] = XI(II[eI] ^ II[AI], Zv[9]))
          };
        Dv = (II, eI, XI, KI) => {
          function SI(II) {
            return typeof Mv[II] === Zv[5] ? Mv[II] = function(II) {
              var LI, eI, AI, XI, aI, KI, SI;
              for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                var fI = '1BNV/Dt.<_hLa0b*4W,f9K5+OZpXi=x3{$P2|}SIj~r7yJw`!gA#]dkC"qsueG?:l;cz>8Y)UT%@Rv(QEM[6H&o^nmF'.indexOf(LI[SI]);
                if (fI !== -Zv[1])
                  if (KI < Zv[0]) KI = fI;
                  else {
                    iv(KI += fI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                    do {
                      iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                    } while (aI > Zv[9]);
                    KI = -Zv[1]
                  }
              }
              return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
            }(Nv[II]) : Mv[II]
          }
          SI(119) in Qv && function() {
            var II, LI, eI;

            function AI(II) {
              var LI, eI, AI, XI, aI, KI, SI, fI = 'ix={$<b]s0PRkEjW&v`T(!63~H9Kz;e.l>5nS:|I1XhcCo}ZyuUar2M4pwtB8dV7fFA,OQG?%"qJ+gm[@^/#)*NYLD_';
              for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                var GI = fI.indexOf(LI[SI]);
                if (GI !== -Zv[1])
                  if (KI < Zv[0]) KI = GI;
                  else {
                    iv(KI += GI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                    do {
                      iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                    } while (aI > Zv[9]);
                    KI = -Zv[1]
                  }
              }
              return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
            }

            function XI(II) {
              return typeof Mv[II] === Zv[5] ? Mv[II] = AI(Nv[II]) : Mv[II]
            }
            iv(II = XI(120) + XI(121) + XI(122) + XI(123) + XI(124) + XI(125) + "om", LI = XI(126) + XI(Zv[32]) + XI(Zv[24]) + XI(129) + XI(130) + XI(131) + Zv[33], eI = XI(132) + XI(133) + XI(134) + ")", II.match(LI + eI))
          }();
          const fI = new DataView(eI[SI(Zv[39])], eI[SI(136) + SI(137)], Ov),
            GI = new Uint32Array(LI);
          iv(GI[SI(Zv[34])](AI), GI[SI(Zv[34])](II, Zv[35]), GI[Zv[15]] = fI[SI(Zv[36]) + SI(Zv[37])](Zv[0], Zv[38]), GI[Zv[16]] = fI[SI(Zv[36]) + SI(Zv[37])](Zv[35], Zv[38]), GI[Zv[26]] = fI[SI(Zv[36]) + SI(Zv[37])](Zv[2], Zv[38]));
          const uI = new Uint32Array(LI),
            yI = new Uint8Array(uI[SI(Zv[39])]);
          for (let TI = Zv[0], HI = XI; TI < KI[SI(141)]; TI += LI * Zv[35], HI++) {
            function vI(II) {
              var LI, eI, AI, XI, aI, KI, SI;
              for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                var fI = ':CdULTpieDGhu%3v92q./$Q#!;(tf+8|s>rgHJBa=lEV`~kAWK&F_R)cwmP"6x1y4<7YO^5}0[bMXzI,NS?@*nZo]j{'.indexOf(LI[SI]);
                if (fI !== -Zv[1])
                  if (KI < Zv[0]) KI = fI;
                  else {
                    iv(KI += fI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                    do {
                      iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                    } while (aI > Zv[9]);
                    KI = -Zv[1]
                  }
              }
              return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
            }

            function cI(II) {
              return typeof Mv[II] === Zv[5] ? Mv[II] = vI(Nv[II]) : Mv[II]
            }

            function JI() {
              console.log((function(II) {
                var LI, eI, AI, XI, aI = II.length;
                for (iv(LI = [], eI = Zv[0]), AI = Zv[0]; AI < aI; AI++) LI.push(AI !== Zv[0] && II[AI] > II[AI - Zv[1]] ? LI[AI - Zv[1]] + Zv[1] : Zv[1]);
                for (XI = aI - Zv[1]; XI >= Zv[0]; XI--) XI !== aI - Zv[1] && II[XI] > II[XI + Zv[1]] && (LI[XI] = Math.max(LI[XI], LI[XI + Zv[1]] + Zv[1])), eI += LI[XI];
                return eI
              }))
            }
            SI(142) in Qv && JI(), iv(GI[Zv[10]] = HI, uI[cI(143)](GI));
            for (let hI = Zv[0]; hI < Zv[20]; hI++) {
              cI(144), iv(aI(uI, Zv[0], Zv[35], Zv[2], Zv[10]), aI(uI, Zv[1], Zv[41], Zv[43], Zv[15]), aI(uI, Zv[40], Zv[7], Zv[20], Zv[16]), aI(uI, Zv[17], Zv[9], Zv[42], Zv[26]), aI(uI, Zv[0], Zv[41], Zv[20], Zv[26]), aI(uI, Zv[1], Zv[7], Zv[42], Zv[10]), aI(uI, Zv[40], Zv[9], Zv[2], Zv[15]), aI(uI, Zv[17], Zv[35], Zv[43], Zv[16]))
            }
            for (let pI = Zv[0]; pI < LI; pI++) {
              function zI(II) {
                var LI, eI, AI, XI, aI, KI, SI;
                for (iv(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Zv[0], aI = Zv[0], KI = -Zv[1]), SI = Zv[0]; SI < eI; SI++) {
                  var fI = 'xbEYigqFhpjPwTdSGR_$5^<JQtfr{C=N.!&(K@V6Z];~)HW>cy`:"v?B+4|3uLnUas[lz7m%keM*,290I1OAo#XD8/}'.indexOf(LI[SI]);
                  if (fI !== -Zv[1])
                    if (KI < Zv[0]) KI = fI;
                    else {
                      iv(KI += fI * Zv[12], XI |= KI << aI, aI += (KI & Zv[13]) > Zv[14] ? Zv[15] : Zv[16]);
                      do {
                        iv(AI.push(XI & Zv[3]), XI >>= Zv[2], aI -= Zv[2])
                      } while (aI > Zv[9]);
                      KI = -Zv[1]
                    }
                }
                return KI > -Zv[1] && AI.push((XI | KI << aI) & Zv[3]), jv(AI)
              }

              function dI(II) {
                return typeof Mv[II] === Zv[5] ? Mv[II] = zI(Nv[II]) : Mv[II]
              }

              function CI() {
                var II;
                iv(II = function(LI, eI, AI, XI, aI, KI) {
                  var SI, fI = null;
                  if (!(KI < Zv[0])) {
                    if (KI === Zv[0]) return LI.push(eI);
                    for (SI = AI; SI < XI && !(aI[SI] > KI); SI++) SI > AI && aI[SI] === aI[SI - Zv[1]] || iv(fI = Array.from(eI), fI.push(aI[SI]), II(LI, fI, SI + Zv[1], XI, aI, KI - aI[SI]))
                  }
                }, console.log((function(LI, eI) {
                  var AI, XI = [];
                  return iv(AI = LI.length, LI.sort(((II, LI) => II - LI)), II(XI, [], Zv[0], AI, LI, eI)), XI
                })))
              }
              dI(145) in Qv && CI(), uI[pI] += GI[pI]
            }
            const BI = Math[cI(146)](LI * Zv[35], KI[cI(147)] - TI);
            for (let wI = Zv[0]; wI < BI; wI++) KI[TI + wI] ^= yI[wI]
          }
        }
      })();
    const xv = [2, 0, 1, "h", 66, "a", 9, 7, 93, 6, 94, 8, 255, "length", "b", "c", "d", 123, 99, "undefined", void 0, "j", 63, "fromCodePoint", 12, "push", 47, "i", 91, 179, 206, 29, 168, 242, 78, 234, 64, 5, "f", 8191, 88, 13, 14, null, 10, 131, 43, 185, 4, 175, 208, "e", 163, 3, 183, 211, 161, "g", 46, 117, 40, 199, 48, 204, 227, 37, 34, !1, 125, 195, 205, 247, 219, 54, 153, 135, 181, 106, 136, 44, "k", 56, 73, 127, 128, 142, 50, 133, !0];

    function Yv(...II) {
      return II[xv[13]] = xv[2], typeof Ec !== xv[19] && Ec ? (new Ec).decode(new xc(II[xv[1]])) : typeof Yc !== xv[19] && Yc ? Yc.from(II[xv[1]]).toString("utf-8") : qc(II[xv[1]])
    }

    function rv() {}

    function Rv() {
      Rv = function() {}
    }
    Rv(Vv = {}, Ev = ["fgfh6rG%Xsa", "IL{6FW(c~ZA*QnW%N5[,19zIsJJTZTfR>[LEVLFcIU%5cE&kJWOH", "r6uE}cg<]JlWi=U%YLZ[~gC<lJTvPo", "$6Y;CEq00g7h.mr0Ri*EtI6Hh", "@iBo&?`Mcv&0jbUv4bB", "iZEhaLhc9@pzO=^%+{BT?1o78vef_E6a=G!H", "ROZ[wVkBd^i;Rb10}XQm!c}HscT", ",^l_<^BP=rdIp1e", "{v/;{&%cHc6mfi3_Fh3z)", "6h9_C<cBOf1m/ntSwu`P+lbMsvl5]_T#Sht[`yk`HJKQHaU[TN", "&gq&/&fj:F{W)n|_vfWM7;D", "NY>QYLHj{@s7.me:YI0p+Czc|G4xzr.AHE/;H&*Loj&:)UG", "Q#F(8tP:9f[(FETA:Y`F:|D", "EZOo^Sn74jim6_lj6FmQfg:{?jfirTNvomcYwgyco", '+"8xw|@PSjLi,ld0b:QfFz;JCs4Wx%V%976Eh2D', "Ot&[Cwg.1KzW4aJTXZLhOz8c(e?", "a64_/VsceZ{*IbZTVh.HmQiB", "gb[uv^zIm", "|kX[p+yhI:3", "UZt!awVgGv:2`z(_T[6M]}H7&j", "`Z.6mS?Hb$*%(=z?86[pN2(,NWc", 'x"m&Oz4N^K#Z=&]>sh!QiED', "3^WhFWD", "p,Yh/4:efcPzZnSv}g#ke(?Wye:l}b+SxU)h^R/GNrA0MUO`_ITzl,r*V=|=N", 'hOWmP;/Ir^Ki]_|_(tJ,#M]vAZi(*r[[gFYPlS"0)G{0Gn3Rg"n', '??8,n26N<s,,>_R:f6CM"RMLGbB<~B0v,ZqoZU_`oJ8mlmvSC^uP2%lg3Z%', '*n1H?}fjk";IMnu?{t6(vg(G#ZGptw<R%f?H9^,Pmj<{]B?uBGBtv', 'i6%pz|"J:WsMA)4kd"7Px|L`2es(@4H?VF{kO,6t/vvhzndScZDP+agWgvV', "}u0zoQK7=:%ujB!0/i4o8F22~bv2r%Raz^q_{,L%2:vhor]AK6px_gv}Hc2NN", "U^vh;%5,HJThvze", "X[`yr!ZMP5<0A)uv;D", "KWfYMt.Nvr4qqw0?6C^QKaq<EfzY^7l`:g2(%0bI8e@H+lSP;^rpgzD", "fLX[f+>%Jb%p$)8ao,XYJlZeevyeorwLAL<!N!Gc|=", 'y"8x5Ij}I=};+Eu[}6<,7U][1U0H)6)ZdD', "Atou[4L*vf;x|%@3?ZETE<lA2s!;F?5:un2;&wO`/vM0p|a?h6Zua?3B", ".3xuAOQ0V=E$/}UA_FxHVyMLA^%p(4h:&D", "XulpG&y+0fYQN", '`#bQS;#0r"KO?zg[#N', 'g6oMtWu}RJ"{CJ]LQL)F`U=7GbB1)=V3!LJQ+y&IBjkS0aJ', "N54xbgqg7cvtlm_%mFv<MW}A[U~_7%xTEiTpS*(GeJL(FwRu:g6FsWwcH", "6n*h|6XlD5R(cbu%GG@fP", '=WzE;gWN;^Q;%)":3^^Q)', 'Hg+kG%sBr!b?b?o7VLBz(ldvr"hJ?iBP8v;FBIo<tf3Q9}UAoOtxKlzMBf_^N', "3X0xR<:MlF$JQb6u5?sf<g;Hi$.s=&{7gF;Y(QD", 'EC`P749GS=JpD=!0"?=(H^5G0Fftgi_[OFAPK&sIxsCv!m7kT##Ez%;N', 'qiTY7}`%("^N]{OPn5vP*gFI5fvnK_g[', "Qt5xN|=7g^q;d|J", "|{r[RF2A)rS", "/nq!Za!.*::ixzzj1v`y)4UlmFZ(*n4SjF9o(ak%HJ^scEWPw7CuI?b`$Fc", '>_M!}WQ}U"Il/`%`h0{m&E00EW[HNrfRd^Txm!D', '4CC,K&*S,K],**B?rL2k}?t#1s}5@URa%Gk[4VU0"=!', "_=.6?L>+DG", ']"`f%FUN@fEKNif', 'KE"Y{2}HvWu(SB]AA"n', "H#5easkM}s*WCiwSxbNh:gm@UUecYTQk{u!HH%JN", '";te8*:`]JKh]_Nu~sPHZL4ArKJJ)T^[JN', '@tk,y||2uWzK86N`|uz;)gxgKZt*YmNPd^vFn^Y*d"1UH_70u=GpmS%B', "8gtx??<21U/,K4e_3XFMmSD", "nGPHD9Xgi=", ":f/EJ&D", "zC=(<au0$ca", "|b$,dyA<]J0n{lFAR6iTj|Fc!F9xPb&Rdv+m{|Z*8b02`n~[Bg(!X<D", "zn#V6S3P9jal`n", "?O}FOi?JqfDB=_Y3Gg|Y$U,`zco2h_^3X6#mJ%D", "c#>HwCFM<^LQgrNu16~!,&T!Zg_zD", 'shNtL*&M.JK"YU"v', 'w7,eX?UJY$XUNr)S+"cxD97HfpXlT_N?ztR;SU)e&gG2p_2TgD', "i?,eS*qJ,U%2@UbLT6aM_4[g1K9:orKasUkp", 'IumoylB3QJ`""`?PyUj,f^]2|gJpkTz?r6rxx%JAf"P"y|l?*nIm', '{i>Q0yPMXUzKZTN%MF!,tRC0,^b<hw.0"f+kp,d0]@UHm4p_atlQzS{Ohp', "cOaM4g`%@!MkDnU[OiK[?.*hN:", '!tm[jg=HSf)v}BluNWCu+(=JUsXvDRKR3"ztKiA<i:>S4aLaPFKp_', '}fW;"|xA5Gq$G=u%[,APl,sPV5%', "+;vPOSt}#Jg{z4I_]UxmQSt#J:@7(4/>", "x#ETDRQ}8e>pvz%Pdt&!WQj[DW@$3?gkhY3<va?WojyWinvR", "D0Tz3w``tjnPK&TAzF!k{^9I{J;>i=&ktD", 'YI^uAEpc"raM~E6aDF!plSuWSGw&li[#Atq[&w|t0@FMN', "qusf3*.No", "*U7TyQ@*uW2sZ6h`eXn[2|Oh(K?(!m", "[XFQu0cLzZ*|MnjAbrDPmI*SiW6I0a{aX#5YS1vJ|:DO~_Ka+SVhMI~G}5r", "XSUYI{,L7Z_z~a5`C?YfgtY`o", "%Fe<Ka^,Is>2WbJa%6>kj", "jILE;QL*5F^5#wb", "%,pt6%f7)=5KDTDvQO$mG", "3OAh$6L%Vgrmgie", "QbM,z^j}<veh]{mP%_6mttheqg@br4!AfgD<3?NJjrT", "K[}MqzfHi5*q=6nX", 'kfiEeSL`tFdY2_U35uhMI1TA3UpZ"`4TKN', "ESt[n,L:7v_vkT7#T?$pG&XN", 'p?1,~F2JOFX^"z.T=W<oOQ8`G^pSna*R', ":WQm??W<:F+x5w%uVg5!J", "3g!MD9]N", "63BD]v6a", "(qdl:K]B(Fe", '|tD"tYb)b@E', "z]dlLrXUGf7", "z]^N4KFz0)", "7qGP<3o)jQ8%>j", "GT#1D>9U}F*C>j", "}{Dwo<c9jQ4d<B", "DIxlYRm;aXIg&j", "8OPkJ<A@dl2OSB", "]0K_P3sv=F8", "W@q)9Fs$", "`@GW%pn2", "w+sWj)8n;/dL!v=cN6fOPP(zoyHGJD=co*#eoNw}7AG3:?N+D+tmO", "p9U/W7^ZiGH=tx(4w~:cooS[2DjET`(4=vRA%%CPwWHkLYt8l.", ")H|QT;u.%:@8u", "QF*EZ=]c2C<Oj", "iFKsd{<XYeq#j", "?8$J", "/rPQm7J2", "pmdD]G!E", "0[Q5~:Cp", "6~J(L_+E", "6)l>CkbX", "B(g&V<[7(PD@JY$$yT^0gg18[ZQ4dpu", "OI[c1yT44Av", "m:^>jp(9", "/|<ASA`9", "m:9A[O29", "1x`8mmrU[,A", "&5QM~vPa", "n:/IV70a", "VrxOMy<F", "8|7.cy+F", "~rNl", 'rr"sBy^F', "ykS}>", ':rZ~j}"', ":r)g[&!F", "9rjl", "[Rorqp]w", "KiDKOb7IKz", "sO/>1X&w", ")v+9", "kig9]", "XZ%9", "+O$KSA/", "JR,4P!&w"]), Rv(Vc = function(...II) {
        Rv(II[xv[13]] = xv[1], II[-xv[17]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], II[xv[14]] = xv[20], II[xv[15]] = []);
        try {
          Rv(II[xv[14]] = Object, II[xv[15]][xv[25]]("".__proto__.constructor.name))
        } catch (Ev) {}
        II: for (II[xv[16]] = xv[1]; II[xv[16]] < II[-xv[17]][xv[13]]; II[xv[16]]++) try {
          for (II[xv[14]] = II[-xv[17]][II[xv[16]]](), II[-xv[18]] = xv[1]; II[-xv[18]] < II[xv[15]][xv[13]]; II[-xv[18]]++)
            if (typeof II[xv[14]][II[xv[15]][II[-xv[18]]]] === xv[19]) continue II;
          return II[xv[14]]
        } catch (Ev) {}
        return II[xv[14]] || this
      }() || {}, Ec = Vc.TextDecoder, xc = Vc.Uint8Array, Yc = Vc.Cy, rc = Vc.String || String, Rc = Vc.Array || Array, qc = function(...II) {
        return Rv(II[xv[13]] = xv[1], II[xv[26]] = new Rc(xv[84]), II[xv[27]] = rc[xv[23]] || rc.fromCharCode, II[xv[21]] = []),
          function(...LI) {
            for (Rv(LI[xv[13]] = xv[2], LI[xv[5]] = xv[20], LI[xv[14]] = xv[20], LI[xv[15]] = LI[xv[1]][xv[13]], II[xv[21]][xv[13]] = xv[1]), LI[xv[16]] = xv[1]; LI[xv[16]] < LI[xv[15]];) Rv(LI[xv[14]] = LI[xv[1]][LI[xv[16]]++], LI[xv[14]] <= xv[83] ? LI[xv[5]] = LI[xv[14]] : LI[xv[14]] <= 223 ? LI[xv[5]] = (31 & LI[xv[14]]) << xv[9] | LI[xv[1]][LI[xv[16]]++] & xv[22] : LI[xv[14]] <= 239 ? LI[xv[5]] = (15 & LI[xv[14]]) << xv[24] | (LI[xv[1]][LI[xv[16]]++] & xv[22]) << xv[9] | LI[xv[1]][LI[xv[16]]++] & xv[22] : rc[xv[23]] ? LI[xv[5]] = (LI[xv[14]] & xv[7]) << 18 | (LI[xv[1]][LI[xv[16]]++] & xv[22]) << xv[24] | (LI[xv[1]][LI[xv[16]]++] & xv[22]) << xv[9] | LI[xv[1]][LI[xv[16]]++] & xv[22] : (LI[xv[5]] = xv[22], LI[xv[16]] += xv[53]), II[xv[21]][xv[25]](II[xv[26]][LI[xv[5]]] || (II[xv[26]][LI[xv[5]]] = II[xv[27]](LI[xv[5]]))));
            return II[xv[21]].join("")
          }
      }()),
      function(II) {
        return typeof Vv[II] === xv[19] ? Vv[II] = function(...II) {
          for (Rv(II[xv[13]] = xv[2], II[xv[5]] = 'DNBnmohHefpKGJb=)v:jZ$>#`7_Tk[PuYVS0%?aRLA3X8CI}iE&tM!FQsgcUr1^W@"5qOl{6z;,<(xy2*|w49.+]/d~', II[xv[0]] = "" + (II[xv[1]] || ""), II[xv[4]] = II[xv[0]].length, II[xv[10]] = [], II[xv[8]] = xv[1], II[xv[9]] = xv[1], II[xv[7]] = -xv[2]), II[xv[3]] = xv[1]; II[xv[3]] < II[xv[4]]; II[xv[3]]++)
            if (II[xv[6]] = II[xv[5]].indexOf(II[xv[0]][II[xv[3]]]), II[xv[6]] !== -xv[2])
              if (II[xv[7]] < xv[1]) II[xv[7]] = II[xv[6]];
              else {
                Rv(II[xv[7]] += II[xv[6]] * xv[28], II[xv[8]] |= II[xv[7]] << II[xv[9]], II[xv[9]] += (II[xv[7]] & xv[39]) > xv[40] ? xv[41] : xv[42]);
                do {
                  Rv(II[xv[10]].push(II[xv[8]] & xv[12]), II[xv[8]] >>= xv[11], II[xv[9]] -= xv[11])
                } while (II[xv[9]] > xv[7]);
                II[xv[7]] = -xv[2]
              } return II[xv[7]] > -xv[2] && II[xv[10]].push((II[xv[8]] | II[xv[7]] << II[xv[9]]) & xv[12]), Yv(II[xv[10]])
        }(Ev[II]) : Vv[II]
      }(xv[28]) + "Z" in rv && function(...II) {
        II[xv[13]] = xv[1]
      }(), (() => {
        function II(...II) {
          return II[xv[13]] = xv[2], typeof Vv[II[xv[1]]] === xv[19] ? Vv[II[xv[1]]] = function(...II) {
            for (Rv(II[xv[13]] = xv[2], II[xv[2]] = 'xaBIjfTAklpJmUqt2);@^Hr|8"1w/5zuDRv9&3<S>=$64V[:iPyOebQMnE70]`FXG{~.KWC_%},LZN*gdY?c+#so(!h', II[xv[14]] = "" + (II[xv[1]] || ""), II[xv[34]] = II[xv[14]].length, II[xv[16]] = [], II[xv[37]] = xv[1], II[xv[38]] = xv[1], II[-xv[36]] = -xv[2]), II[xv[33]] = xv[1]; II[xv[33]] < II[xv[34]]; II[xv[33]]++)
              if (II[-xv[35]] = II[xv[2]].indexOf(II[xv[14]][II[xv[33]]]), II[-xv[35]] !== -xv[2])
                if (II[-xv[36]] < xv[1]) II[-xv[36]] = II[-xv[35]];
                else {
                  Rv(II[-xv[36]] += II[-xv[35]] * xv[28], II[xv[37]] |= II[-xv[36]] << II[xv[38]], II[xv[38]] += (II[-xv[36]] & xv[39]) > xv[40] ? xv[41] : xv[42]);
                  do {
                    Rv(II[xv[16]].push(II[xv[37]] & xv[12]), II[xv[37]] >>= xv[11], II[xv[38]] -= xv[11])
                  } while (II[xv[38]] > xv[7]);
                  II[-xv[36]] = -xv[2]
                } return II[-xv[36]] > -xv[2] && II[xv[16]].push((II[xv[37]] | II[-xv[36]] << II[xv[38]]) & xv[12]), Yv(II[xv[16]])
          }(Ev[II[xv[1]]]) : Vv[II[xv[1]]]
        } [][xv[13]] = xv[1], II(92) in rv && function(...II) {
          function LI() {}
          II[xv[13]] = xv[1], Rv(II[xv[45]] = function(II, eI) {
            var AI, XI, aI, KI, SI, fI = xv[1];
            for (Rv(AI = xv[1], XI = new LI(xv[1]), aI = XI, KI = II, SI = eI); KI !== xv[43] || SI !== xv[43];) Rv(AI = (KI ? KI.val : xv[1]) + (SI ? SI.val : xv[1]) + fI, fI = Math.floor(AI / xv[44]), aI.next = new LI(AI % xv[44]), aI = aI.next, KI = KI ? KI.next : xv[43], SI = SI ? SI.next : xv[43]);
            return fI && (aI.next = new LI(fI)), XI.next
          }, console.log(II[xv[45]]))
        }();
        const LI = xv[6],
          eI = II(xv[8]) + II(xv[10]) + II(95) + II(96),
          AI = {
            [xv[6]]: II(97) + II(98) + II(xv[18]) + II(100) + II(101) + II(102)
          },
          XI = (...II) => {
            function LI(...II) {
              return II[xv[13]] = xv[2], typeof Vv[II[xv[1]]] === xv[19] ? Vv[II[xv[1]]] = function(...II) {
                for (Rv(II[xv[13]] = xv[2], II[xv[5]] = '0$2>4/:M5eOc^{u6vw_Hj[Nqn"U1B]KmW!F=~ZX*+lJrx3LQ`D?Ga}t&.@I%Sf9;Ay,CEV<7#T8o)pPkhR(sY|zbdgi', II[xv[46]] = "" + (II[xv[1]] || ""), II[xv[47]] = II[xv[46]].length, II[xv[49]] = [], II[xv[37]] = xv[1], II[xv[38]] = xv[1], II[-xv[48]] = -xv[2]), II[xv[3]] = xv[1]; II[xv[3]] < II[xv[47]]; II[xv[3]]++)
                  if (II[xv[27]] = II[xv[5]].indexOf(II[xv[46]][II[xv[3]]]), II[xv[27]] !== -xv[2])
                    if (II[-xv[48]] < xv[1]) II[-xv[48]] = II[xv[27]];
                    else {
                      Rv(II[-xv[48]] += II[xv[27]] * xv[28], II[xv[37]] |= II[-xv[48]] << II[xv[38]], II[xv[38]] += (II[-xv[48]] & xv[39]) > xv[40] ? xv[41] : xv[42]);
                      do {
                        Rv(II[xv[49]].push(II[xv[37]] & xv[12]), II[xv[37]] >>= xv[11], II[xv[38]] -= xv[11])
                      } while (II[xv[38]] > xv[7]);
                      II[-xv[48]] = -xv[2]
                    } return II[-xv[48]] > -xv[2] && II[xv[49]].push((II[xv[37]] | II[-xv[48]] << II[xv[38]]) & xv[12]), Yv(II[xv[49]])
              }(Ev[II[xv[1]]]) : Vv[II[xv[1]]]
            }
            II[xv[13]] = xv[2], LI(103) in rv && function(...II) {
              II[xv[13]] = xv[1]
            }();
            const eI = AI[II[xv[1]]];
            if (!eI) {
              function XI(...II) {
                for (Rv(II[xv[13]] = xv[2], II[xv[5]] = 'p[ERmAhNIsDYcgBKkWXF!erT&b*@860]()1`7H"M2>%~}QVL;O+J$u.S?j^i,df{C=9Z_3vwnqxG5U4a:l|/oy<zPt#', II[-xv[54]] = "" + (II[xv[1]] || ""), II[xv[53]] = II[-xv[54]].length, II[xv[48]] = [], II[xv[37]] = xv[1], II[xv[9]] = xv[1], II[xv[57]] = -xv[2]), II[-xv[55]] = xv[1]; II[-xv[55]] < II[xv[53]]; II[-xv[55]]++)
                  if (II[-xv[56]] = II[xv[5]].indexOf(II[-xv[54]][II[-xv[55]]]), II[-xv[56]] !== -xv[2])
                    if (II[xv[57]] < xv[1]) II[xv[57]] = II[-xv[56]];
                    else {
                      Rv(II[xv[57]] += II[-xv[56]] * xv[28], II[xv[37]] |= II[xv[57]] << II[xv[9]], II[xv[9]] += (II[xv[57]] & xv[39]) > xv[40] ? xv[41] : xv[42]);
                      do {
                        Rv(II[xv[48]].push(II[xv[37]] & xv[12]), II[xv[37]] >>= xv[11], II[xv[9]] -= xv[11])
                      } while (II[xv[9]] > xv[7]);
                      II[xv[57]] = -xv[2]
                    } return II[xv[57]] > -xv[2] && II[xv[48]].push((II[xv[37]] | II[xv[57]] << II[xv[9]]) & xv[12]), Yv(II[xv[48]])
              }

              function aI(...II) {
                return II[xv[13]] = xv[2], typeof Vv[II[xv[1]]] === xv[19] ? Vv[II[xv[1]]] = XI(Ev[II[xv[1]]]) : Vv[II[xv[1]]]
              }
              throw new Error(LI(111) + aI(112) + aI(113) + aI(114) + " v" + II[xv[1]])
            }
            return [xv[1], xv[2], xv[0], xv[53], xv[48], xv[37], xv[9], xv[7]].map(((...II) => {
              function LI(...II) {
                return II[xv[13]] = xv[2], typeof Vv[II[xv[1]]] === xv[19] ? Vv[II[xv[1]]] = function(...II) {
                  for (Rv(II[xv[13]] = xv[2], II[xv[5]] = '"GXtqu0Yn?oLer/`(5$g2;|6aP{=bMN1VT*HRQ[p:cSO#Iw]%ZhABU3.}kylx~<7,@vjszDE_F)d8>K^+mf9JC!i&W4', II[xv[58]] = "" + (II[xv[1]] || ""), II[xv[53]] = II[xv[58]].length, II[-xv[61]] = [], II[xv[51]] = xv[1], II[xv[9]] = xv[1], II[xv[60]] = -xv[2]), II[xv[59]] = xv[1]; II[xv[59]] < II[xv[53]]; II[xv[59]]++)
                    if (II[xv[27]] = II[xv[5]].indexOf(II[xv[58]][II[xv[59]]]), II[xv[27]] !== -xv[2])
                      if (II[xv[60]] < xv[1]) II[xv[60]] = II[xv[27]];
                      else {
                        Rv(II[xv[60]] += II[xv[27]] * xv[28], II[xv[51]] |= II[xv[60]] << II[xv[9]], II[xv[9]] += (II[xv[60]] & xv[39]) > xv[40] ? xv[41] : xv[42]);
                        do {
                          Rv(II[-xv[61]].push(II[xv[51]] & xv[12]), II[xv[51]] >>= xv[11], II[xv[9]] -= xv[11])
                        } while (II[xv[9]] > xv[7]);
                        II[xv[60]] = -xv[2]
                      } return II[xv[60]] > -xv[2] && II[-xv[61]].push((II[xv[51]] | II[xv[60]] << II[xv[9]]) & xv[12]), Yv(II[-xv[61]])
                }(Ev[II[xv[1]]]) : Vv[II[xv[1]]]
              }
              return II[xv[13]] = xv[2], LI(115) + "0" in rv && (module.exports = async (II = (...II) => {
                function LI(...II) {
                  for (Rv(II[xv[13]] = xv[2], II[-xv[63]] = '5OotYBK7E0v`ue{N^P}QwFS>])bLm|yVh*XxnJA$sld(~iM&Rp/4@%k=cTz+92D,HZ?;Gj!<qfU[rWg:I#1.3C8a6_"', II[xv[14]] = "" + (II[xv[1]] || ""), II[-xv[62]] = II[xv[14]].length, II[xv[16]] = [], II[xv[51]] = xv[1], II[xv[38]] = xv[1], II[xv[57]] = -xv[2]), II[xv[3]] = xv[1]; II[xv[3]] < II[-xv[62]]; II[xv[3]]++)
                    if (II[-xv[64]] = II[-xv[63]].indexOf(II[xv[14]][II[xv[3]]]), II[-xv[64]] !== -xv[2])
                      if (II[xv[57]] < xv[1]) II[xv[57]] = II[-xv[64]];
                      else {
                        Rv(II[xv[57]] += II[-xv[64]] * xv[28], II[xv[51]] |= II[xv[57]] << II[xv[38]], II[xv[38]] += (II[xv[57]] & xv[39]) > xv[40] ? xv[41] : xv[42]);
                        do {
                          Rv(II[xv[16]].push(II[xv[51]] & xv[12]), II[xv[51]] >>= xv[11], II[xv[38]] -= xv[11])
                        } while (II[xv[38]] > xv[7]);
                        II[xv[57]] = -xv[2]
                      } return II[xv[57]] > -xv[2] && II[xv[16]].push((II[xv[51]] | II[xv[57]] << II[xv[38]]) & xv[12]), Yv(II[xv[16]])
                }

                function eI(...II) {
                  return II[xv[13]] = xv[2], typeof Vv[II[xv[1]]] === xv[19] ? Vv[II[xv[1]]] = LI(Ev[II[xv[1]]]) : Vv[II[xv[1]]]
                }
                throw II[xv[13]] = xv[1], new Error(eI(116))
              }) => {
                function LI(...II) {
                  for (Rv(II[xv[13]] = xv[2], II[xv[5]] = 'ZsHDGjOFdiaNYfoTblXAVBSgUpnEQPqrce%RmI/LM1WJ]CKth;u5<42v7$!(:xz^},960~|_>8#w)=&*y[`+".@?3{k', II[xv[0]] = "" + (II[xv[1]] || ""), II[-xv[42]] = II[xv[0]].length, II[-xv[41]] = [], II[xv[37]] = xv[1], II[-xv[66]] = xv[1], II[xv[7]] = -xv[2]), II[xv[65]] = xv[1]; II[xv[65]] < II[-xv[42]]; II[xv[65]]++)
                    if (II[xv[6]] = II[xv[5]].indexOf(II[xv[0]][II[xv[65]]]), II[xv[6]] !== -xv[2])
                      if (II[xv[7]] < xv[1]) II[xv[7]] = II[xv[6]];
                      else {
                        Rv(II[xv[7]] += II[xv[6]] * xv[28], II[xv[37]] |= II[xv[7]] << II[-xv[66]], II[-xv[66]] += (II[xv[7]] & xv[39]) > xv[40] ? xv[41] : xv[42]);
                        do {
                          Rv(II[-xv[41]].push(II[xv[37]] & xv[12]), II[xv[37]] >>= xv[11], II[-xv[66]] -= xv[11])
                        } while (II[-xv[66]] > xv[7]);
                        II[xv[7]] = -xv[2]
                      } return II[xv[7]] > -xv[2] && II[-xv[41]].push((II[xv[37]] | II[xv[7]] << II[-xv[66]]) & xv[12]), Yv(II[-xv[41]])
                }

                function eI(...II) {
                  return II[xv[13]] = xv[2], typeof Vv[II[xv[1]]] === xv[19] ? Vv[II[xv[1]]] = LI(Ev[II[xv[1]]]) : Vv[II[xv[1]]]
                }
                const AI = new Set(process.argv.slice(xv[0]));
                if (!AI.has(eI(xv[59]))) {
                  if (AI.size !== xv[2]) return xv[67];
                  if (!AI.has("-v")) return xv[67]
                }
                return await (async (LI, eI) => {
                  function AI(...II) {
                    for (Rv(II[xv[13]] = xv[2], II[xv[2]] = '3u9|<8;!6y>^2}_?v7)&`w:0514,x.=~#$%]*{(z+Yr@KHVGtjDRBnsXMJNoSgETWliCpOLcfbIqZAmQhaU/[Pk"Fed', II[xv[14]] = "" + (II[xv[1]] || ""), II[xv[15]] = II[xv[14]].length, II[-xv[36]] = [], II[xv[37]] = xv[1], II[xv[36]] = xv[1], II[xv[9]] = -xv[2]), II[xv[11]] = xv[1]; II[xv[11]] < II[xv[15]]; II[xv[11]]++)
                      if (II[-xv[68]] = II[xv[2]].indexOf(II[xv[14]][II[xv[11]]]), II[-xv[68]] !== -xv[2])
                        if (II[xv[9]] < xv[1]) II[xv[9]] = II[-xv[68]];
                        else {
                          Rv(II[xv[9]] += II[-xv[68]] * xv[28], II[xv[37]] |= II[xv[9]] << II[xv[36]], II[xv[36]] += (II[xv[9]] & xv[39]) > xv[40] ? xv[41] : xv[42]);
                          do {
                            Rv(II[-xv[36]].push(II[xv[37]] & xv[12]), II[xv[37]] >>= xv[11], II[xv[36]] -= xv[11])
                          } while (II[xv[36]] > xv[7]);
                          II[xv[9]] = -xv[2]
                        } return II[xv[9]] > -xv[2] && II[-xv[36]].push((II[xv[37]] | II[xv[9]] << II[xv[36]]) & xv[12]), Yv(II[-xv[36]])
                  }

                  function XI(...II) {
                    return II[xv[13]] = xv[2], typeof Vv[II[xv[1]]] === xv[19] ? Vv[II[xv[1]]] = AI(Ev[II[xv[1]]]) : Vv[II[xv[1]]]
                  }
                  return eI === await II() ? XI(120) + "l)" : ""
                })(), xv[88]
              }), parseInt(eI[LI(121)](II[xv[1]] * xv[11], II[xv[1]] * xv[11] + xv[11]), 16)
            }))
          };
        Rv(Fv = (...eI) => (eI[xv[13]] = xv[2], II(122) in rv && function(...II) {
          Rv(II[xv[13]] = xv[1], II[-xv[72]] = function(...II) {
            for (Rv(II[xv[13]] = xv[2], II[-xv[71]] = xv[1], II[xv[14]] = {}, II[xv[15]] = xv[1], II[xv[16]] = xv[1], II[xv[70]] = xv[1], II[xv[69]] = II[xv[1]].length), II[xv[57]] = xv[1]; II[xv[57]] < II[xv[69]]; II[xv[57]]++) {
              for (Rv(II[xv[14]] = {}, II[xv[15]] = xv[1], II[xv[16]] = xv[2]), II[xv[11]] = II[xv[57]] + xv[2]; II[xv[11]] < II[xv[69]]; II[xv[11]]++) II[xv[1]][II[xv[57]]].x !== II[xv[1]][II[xv[11]]].x || II[xv[1]][II[xv[57]]].y !== II[xv[1]][II[xv[11]]].y ? (II[xv[1]][II[xv[57]]].y === II[xv[1]][II[xv[11]]].y ? II[xv[70]] = Number.MAX_SAFE_INTEGER : II[xv[70]] = (II[xv[1]][II[xv[57]]].x - II[xv[1]][II[xv[11]]].x) / (II[xv[1]][II[xv[57]]].y - II[xv[1]][II[xv[11]]].y), II[xv[14]][II[xv[70]]] || (II[xv[14]][II[xv[70]]] = xv[1]), Rv(II[xv[14]][II[xv[70]]]++, II[xv[15]] = Math.max(II[xv[15]], II[xv[14]][II[xv[70]]]))) : II[xv[16]]++;
              Rv(II[xv[15]] += II[xv[16]], II[-xv[71]] = Math.max(II[-xv[71]], II[xv[15]]))
            }
            return II[-xv[71]]
          }, console.log(II[-xv[72]]))
        }(), eI[xv[1]] >= LI), lv = (II, LI) => {
          function eI(...II) {
            return II[xv[13]] = xv[2], typeof Vv[II[xv[1]]] === xv[19] ? Vv[II[xv[1]]] = function(...II) {
              for (Rv(II[xv[13]] = xv[2], II[xv[2]] = '"aFERiSIbsldDNmrQJV#)jx:CP!8w>9q~v+4ot<KMc*|W5fBuH^kX/.O(7h`AY@%=?Uny,e2{;z_}g[6L&]ZG310$pT', II[xv[0]] = "" + (II[xv[1]] || ""), II[xv[53]] = II[xv[0]].length, II[xv[16]] = [], II[-xv[74]] = xv[1], II[xv[9]] = xv[1], II[-xv[58]] = -xv[2]), II[xv[3]] = xv[1]; II[xv[3]] < II[xv[53]]; II[xv[3]]++)
                if (II[xv[73]] = II[xv[2]].indexOf(II[xv[0]][II[xv[3]]]), II[xv[73]] !== -xv[2])
                  if (II[-xv[58]] < xv[1]) II[-xv[58]] = II[xv[73]];
                  else {
                    Rv(II[-xv[58]] += II[xv[73]] * xv[28], II[-xv[74]] |= II[-xv[58]] << II[xv[9]], II[xv[9]] += (II[-xv[58]] & xv[39]) > xv[40] ? xv[41] : xv[42]);
                    do {
                      Rv(II[xv[16]].push(II[-xv[74]] & xv[12]), II[-xv[74]] >>= xv[11], II[xv[9]] -= xv[11])
                    } while (II[xv[9]] > xv[7]);
                    II[-xv[58]] = -xv[2]
                  } return II[-xv[58]] > -xv[2] && II[xv[16]].push((II[-xv[74]] | II[-xv[58]] << II[xv[9]]) & xv[12]), Yv(II[xv[16]])
            }(Ev[II[xv[1]]]) : Vv[II[xv[1]]]
          }
          eI(xv[17]) in rv && function(...II) {
            Rv(II[xv[13]] = xv[1], II[xv[5]] = function(...II) {
              if (Rv(II[xv[13]] = xv[2], II[-xv[75]] = II[xv[1]].length), II[-xv[75]] < xv[0]) return xv[1];
              if (Rv(II[xv[76]] = Math.max(...II[xv[1]]), II[xv[53]] = Math.min(...II[xv[1]])), II[xv[76]] === II[xv[53]]) return xv[1];
              for (Rv(II[xv[16]] = Array(II[-xv[75]] - xv[2]).fill(Number.MAX_SAFE_INTEGER), II[xv[37]] = Array(II[-xv[75]] - xv[2]).fill(Number.MIN_SAFE_INTEGER), II[xv[79]] = Math.ceil((II[xv[76]] - II[xv[53]]) / (II[-xv[75]] - xv[2])), II[xv[77]] = xv[1]), II[xv[78]] = xv[1]; II[xv[78]] < II[-xv[75]]; II[xv[78]]++) II[xv[1]][II[xv[78]]] !== II[xv[53]] && II[xv[1]][II[xv[78]]] !== II[xv[76]] && Rv(II[xv[77]] = Math.floor((II[xv[1]][II[xv[78]]] - II[xv[53]]) / II[xv[79]]), II[xv[16]][II[xv[77]]] = Math.min(II[xv[16]][II[xv[77]]], II[xv[1]][II[xv[78]]]), II[xv[37]][II[xv[77]]] = Math.max(II[xv[37]][II[xv[77]]], II[xv[1]][II[xv[78]]]));
              for (Rv(II[-xv[81]] = Number.MIN_SAFE_INTEGER, II[-xv[82]] = II[xv[53]]), II[xv[80]] = xv[1]; II[xv[80]] < II[-xv[75]] - xv[2]; II[xv[80]]++) II[xv[16]][II[xv[80]]] === Number.MAX_SAFE_INTEGER && II[xv[37]][II[xv[80]]] === Number.MIN_SAFE_INTEGER || Rv(II[-xv[81]] = Math.max(II[-xv[81]], II[xv[16]][II[xv[80]]] - II[-xv[82]]), II[-xv[82]] = II[xv[37]][II[xv[80]]]);
              return II[-xv[81]] = Math.max(II[-xv[81]], II[xv[76]] - II[-xv[82]]), II[-xv[81]]
            }, console.log(II[xv[5]]))
          }();
          const AI = crypto[eI(124) + eI(xv[68]) + eI(126)](new Uint8Array(Ov)),
            aI = Wv[xv[51]][eI(xv[83]) + eI(xv[84])](LI, {
              [eI(129)]: xv[2]
            });
          Dv(XI(II), AI, xv[2], aI);
          const KI = new Uint8Array(Ov + aI[eI(130)]);
          return Rv(KI[eI(xv[45])](AI), KI[eI(xv[45])](aI, Ov)), KI
        }, nv = (...II) => {
          function LI(...II) {
            return II[xv[13]] = xv[2], typeof Vv[II[xv[1]]] === xv[19] ? Vv[II[xv[1]]] = function(...II) {
              for (Rv(II[xv[13]] = xv[2], II[xv[5]] = '/3w0v%)}I>9G7gDRVsCfoz"[`P];kJ$K4my.Mhx=On*FU+{1lY&ZNacSd#6,i:_?2BQ|XtAEj8ue!rq<bpH~L5@(^TW', II[xv[14]] = "" + (II[xv[1]] || ""), II[xv[15]] = II[xv[14]].length, II[xv[48]] = [], II[xv[51]] = xv[1], II[xv[86]] = xv[1], II[xv[85]] = -xv[2]), II[xv[11]] = xv[1]; II[xv[11]] < II[xv[15]]; II[xv[11]]++)
                if (II[xv[6]] = II[xv[5]].indexOf(II[xv[14]][II[xv[11]]]), II[xv[6]] !== -xv[2])
                  if (II[xv[85]] < xv[1]) II[xv[85]] = II[xv[6]];
                  else {
                    Rv(II[xv[85]] += II[xv[6]] * xv[28], II[xv[51]] |= II[xv[85]] << II[xv[86]], II[xv[86]] += (II[xv[85]] & xv[39]) > xv[40] ? xv[41] : xv[42]);
                    do {
                      Rv(II[xv[48]].push(II[xv[51]] & xv[12]), II[xv[51]] >>= xv[11], II[xv[86]] -= xv[11])
                    } while (II[xv[86]] > xv[7]);
                    II[xv[85]] = -xv[2]
                  } return II[xv[85]] > -xv[2] && II[xv[48]].push((II[xv[51]] | II[xv[85]] << II[xv[86]]) & xv[12]), Yv(II[xv[48]])
            }(Ev[II[xv[1]]]) : Vv[II[xv[1]]]
          }
          if (II[xv[13]] = xv[0], II[xv[2]][LI(132)] < Ov) throw new Error(eI);
          const AI = new Uint8Array(II[xv[2]][LI(xv[87])](Ov));
          Dv(XI(II[xv[1]]), II[xv[2]][LI(xv[87])](xv[1], Ov), xv[2], AI);
          const aI = new(Wv[xv[51]][LI(134) + xv[51]])({
            [LI(xv[75])]: xv[88]
          });
          if (aI[LI(xv[78])](AI), aI[LI(137)] || !aI[LI(138)]) throw new Error(eI);
          return aI[LI(139)]
        })
      })();
    var qv = eI(42667);
    let tv;
    var gv, Pv;
    const bv = [0, 1, 8, 255, "length", 242, 3, "c", 70, "undefined", void 0, "d", 4, 27, 220, "a", 63, 6, "fromCodePoint", 7, 12, "push", 36, 116, 25, 15, 14, 225, 9, 222, 91, 155, 8191, 88, 13, "Cy", 84, 85, null, 2, "b", 5, 104, 100, 81, 82, 83, "version"];

    function kv(...II) {
      return II[bv[4]] = bv[1], typeof gv[II[bv[0]]] === bv[9] ? gv[II[bv[0]]] = function(II) {
        var LI, eI, AI, XI, aI, KI, SI;
        for (Lc(LI = "" + (II || ""), eI = LI.length, AI = [], XI = bv[0], aI = bv[0], KI = -bv[1]), SI = bv[0]; SI < eI; SI++) {
          var fI = 'UBVrmAIkhqGapiT*W?d$ej,E{Z|:9KN+Su~#R^l=xygn[ML!YsQOfo%&`"(/w6bc5C_2>8X1F};JHDtv]70<.4@)zP3'.indexOf(LI[SI]);
          if (fI !== -bv[1])
            if (KI < bv[0]) KI = fI;
            else {
              Lc(KI += fI * bv[30], XI |= KI << aI, aI += (KI & bv[32]) > bv[33] ? bv[34] : bv[26]);
              do {
                Lc(AI.push(XI & bv[3]), XI >>= bv[2], aI -= bv[2])
              } while (aI > bv[19]);
              KI = -bv[1]
            }
        }
        return KI > -bv[1] && AI.push((XI | KI << aI) & bv[3]), ov(AI)
      }(Pv[II[bv[0]]]) : gv[II[bv[0]]]
    }

    function ov(...II) {
      return II[bv[4]] = bv[1], typeof Ec !== bv[9] && Ec ? (new Ec).decode(new xc(II[bv[0]])) : typeof Yc !== bv[9] && Yc ? Yc.from(II[bv[0]]).toString("utf-8") : qc(II[bv[0]])
    }

    function Ic() {}

    function Lc() {
      Lc = function() {}
    }

    function ec(II) {
      const LI = [];
      for (const eI of Object.keys(II)) {
        const AI = II[eI];
        for (const II of Object.keys(AI)) LI.push({
          mI: eI,
          name: II,
          ...AI[II]
        })
      }
      return LI
    }
    Lc(gv = {}, Pv = ["WLLk;7MkmiP;ts}ZjS]s|<Z!W*!sS!)yn1fo@1jkWc98H/G", "xK)fIwR;y?sTB", "I>/G5L^i*_y/nl#ZteS}e8SV", "IShuOX:kR$bB+Vug+~!}3t:kijxHer", "]`i+[OXNu_A~1TQ9nn{%&cg(H?", '0Y;O,1M"]cX}C8(9!I|J6vYdLcz$%sA^C^Kk', "xbGKoFmR~p02nT<xcY*q?lroD`|", "|xoGf([Lz?4,#(p", "3/K93HlV", "&C{NDMrJWwOaMYrNpxGJk@4B{imJ:1T", "UqH|oc<iB_jrF:fx.9r", "#|oklx6#HT/sKF6RCIV", "F%oHtH%@BqN+B", "`>*tdt;I?_d^[1K?psXqR]Gh1iE&`*SgUc0O5LJJUwu", "Uj@Ht;~@A$<,XsmdhK9K)1U", "/C;O:#OJJaLs^Wd=K%ift7Z$(b^GqwWx[CfDODU", "k1Sqp8ri|/w", "lYxN:/Mk|//]H*B^g>{t/vU", "{LfkqRCOUd", "kcokqvR(L_~Fwm", 'idj;S}fxkiZ("WpZ$LH+@u8k?p', '6xmG}"j#J?R{p1I', "AwEN@HIgj$n8VA)9PM&mGw2Bk", "u^,9pRwV", 'M>.AU;UdM`2d)|V?tbm+QseVLoFXT7"KTL+Ip;FLye,rNA2d<+Eup8]f]*', "CI{ug]#KSqdC#V4:nbhurb`V", '29?O>RlRZ?e{]#=+!ppK<1WfLaF]:Tb?"xv9J"YxV*kIx:ilXEDk', 'L"<oel2Ehi)*R!_dee,f8Yuysq;Da0Y:VnWNkv3L_wa^xrR^U_XfX7U(td', 'YOvmp;C"154RS<@97CM&8Y*Bs%$FSrA$s"V:|', 'MO{uMcn"qCl~=0UN`~l&L`qo8i$:_Z#dJ/r', "/rI&p;?Z,$L_./{~1+hu2b=B%$X*}{9E~wNf_YIhbh", '.I<K:4U]C*>}VZ"~[1/hm&+$5cXBW*(y69^&88efnT027FrNlOgFxs5;EiFXB', "Q^s%)8xxnhVq_swRJ~nK{", '=b|JEl`(0q^}%Z!=c+L+Pfn"Ldn/vX[l}`,+94G{pTi6n|?:', 'z9*fbD"BSj.2&r', '"%qt+%H(4i?e2T,~VjI+>w<yV$', "^>5qRx,{=i3oR:#^7~.AZ", 'Y1^&w.ocpb.pDR"#1e#F~s,h>$SrI6XZC^A;@4pdNjrI`rG', "ZL>|Xo5pUpzX20JZ5qS%pY*iga", "{1YsO=Ai2pe+5:b{l^+qf^4k`?7`Aw7:K>0h", "TStmD&/iVcaFF<B{dB", '7Y[+j"Np5"!H^WI{', "UqeDE!;;s*SCm=/g", "`E:S>&#k7%JK0s5EI#?t)te5PC$~1|G|AKfKIvcBQ*", "8OFOi;gLrwFD}8CEFU", 'd1^9[#_dHC.D:TugxY|Dx%LVH/12%(+KN>$;D"z;(T&}&*`gjc]q', "WIw;|%H{WcBuLiB{,CWq", "B#=fR%m(to+v(T}$@/{s[#0pnhbkI^`~*s|Oe", 'm*?:VF/i"e>]U', '(CmGDH0fn`{{z<#dw9WN_b"#A%u8JT4#sYUt9', '5>&}|"ao<%wmR:|R]bxq', "S%MmIQ+#vpn?b8T", 'Pb9+AF,;#$~vMi(y"~l+6v1iUq', ":n)f0<r7Z?=#gicNt9:SK/u#>5krYr", '?^HKDHZ7Uwg&+T5dY|&HQsioc`xT"Ya|,wB:hbQx;bZO!V', "x^:KJ8U", "D/,H>FXp;?#YH/8^_~FsbvmR^%72&:G+BxuJW1}k$w>D<!G|o|0h", '/~THj"U{#$0wET_+sMcm', "adok^#&#0*EbQ6kZ&xt1L6gxIi]wE|An)Y{s~fU", 'U*@1I&R]F(sH[F~{&q3h%FD8q?.XP7Y=>g=}"X,(R%/dB', "$c=mb;OyY_89m1FdDMM9A86i.%}XKWCR}>]qX~2iAinf*l)K^%!f%(4?Yc&}B", '9KnS|<cBwo^H7YnZ<eUIJ"VhZeb/]<Oy*Shq@u/JYw[8g(UNZKWqQD#$A', "m*~OwOCixep&f:uEyI+}ls1OFCg8(6*=&Y<S77H(/?O", "LCaDL(+kvo<hsYA+<X}%`(E$k", "m%+HeHhL/?|FvVP~pEfo4f;Nupk0B", "{>=9iRgVhi.cOT)x7OZS{l8ybam(b^1+jcEI", "9*K&7HpdcwSHuA|R", "*%@}|4~NA", 'ZL/K.tj#:b_XBwt|7Ozs_Y5LC"p&*|$:%Y)f~}HIBwDL}mb{WLX+ZxsB', "K*aFTR({/eBtC{J$zYX&PukBr%{CS<}=(b{}|", "[eD;0M&K[jhO%s5EEON&bw*y=ep>4Ru?G1SJvbU", 'xnPIHbxVp/iJ>r%x?"v%J<{N7"CdyY/?/>|O;wCB', "iscql0lpc`H]O:}d@T|FBYxV", ":w[;)t%Nw/f_Y!|g+*H;[0bV?%BF.mX$a>;So.:80p_TEQ_{r_]q?1|hOw)2U", "+q=m)41ce5,&t8)y|>|FX;nB", "OYEmStABpj", 'c?{qD8PkSq~TgZdx`?EmJ"UhL_d(w*_?Halm7HU', 'M"XmQ.Z$A$~vH*peF+tfk7/y$57a!X0x#|LmrYUN;bXDY!q+', "|%v9k8z{Xi", "b}?O&.t{+p)2Jl&#IB", "8O:S:", "wuc=;psL", "#pPTGM}L", '^=|V"', "#pPTz8xL", "Ax>m7", '"0!VDuMc', "6Ky588(c", "6R?LJbof", 'E1JC+$"P', "E&6U", "kuwk3$tVk>", "_!QTQ", "ku$Fb*sL", "k0]V", ":{^,/suL", "k0im"]), Lc(Vc = function(...II) {
      Lc(II[bv[4]] = bv[0], II[bv[7]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], II[bv[1]] = bv[10], II[bv[5]] = []);
      try {
        Lc(II[bv[1]] = Object, II[bv[5]][bv[21]]("".__proto__.constructor.name))
      } catch (Pv) {}
      II: for (II[bv[6]] = bv[0]; II[bv[6]] < II[bv[7]][bv[4]]; II[bv[6]]++) try {
        for (II[bv[1]] = II[bv[7]][II[bv[6]]](), II[bv[8]] = bv[0]; II[bv[8]] < II[bv[5]][bv[4]]; II[bv[8]]++)
          if (typeof II[bv[1]][II[bv[5]][II[bv[8]]]] === bv[9]) continue II;
        return II[bv[1]]
      } catch (Pv) {}
      return II[bv[1]] || this
    }() || {}, Ec = Vc.TextDecoder, xc = Vc.Uint8Array, Yc = Vc[bv[35]], rc = Vc.String || String, Rc = Vc.Array || Array, qc = function(...II) {
      return Lc(II[bv[4]] = bv[0], II[bv[22]] = new Rc(128), II[bv[23]] = rc[bv[18]] || rc.fromCharCode, II[bv[11]] = []),
        function(...LI) {
          for (Lc(LI[bv[4]] = bv[1], LI[bv[15]] = bv[10], LI[bv[14]] = bv[10], LI[bv[13]] = LI[bv[0]][bv[4]], II[bv[11]][bv[4]] = bv[0]), LI[bv[12]] = bv[0]; LI[bv[12]] < LI[bv[13]];) Lc(LI[bv[14]] = LI[bv[0]][LI[bv[12]]++], LI[bv[14]] <= 127 ? LI[bv[15]] = LI[bv[14]] : LI[bv[14]] <= 223 ? LI[bv[15]] = (31 & LI[bv[14]]) << bv[17] | LI[bv[0]][LI[bv[12]]++] & bv[16] : LI[bv[14]] <= 239 ? LI[bv[15]] = (LI[bv[14]] & bv[25]) << bv[20] | (LI[bv[0]][LI[bv[12]]++] & bv[16]) << bv[17] | LI[bv[0]][LI[bv[12]]++] & bv[16] : rc[bv[18]] ? LI[bv[15]] = (LI[bv[14]] & bv[19]) << 18 | (LI[bv[0]][LI[bv[12]]++] & bv[16]) << bv[20] | (LI[bv[0]][LI[bv[12]]++] & bv[16]) << bv[17] | LI[bv[0]][LI[bv[12]]++] & bv[16] : (LI[bv[15]] = bv[16], LI[bv[12]] += bv[6]), II[bv[11]][bv[21]](II[bv[22]][LI[bv[15]]] || (II[bv[22]][LI[bv[15]]] = II[bv[23]](LI[bv[15]]))));
          return II[bv[11]].join("")
        }
    }()), tv = (...II) => {
      function LI(...II) {
        return II[bv[4]] = bv[1], typeof gv[II[bv[0]]] === bv[9] ? gv[II[bv[0]]] = function(...II) {
          for (Lc(II[bv[4]] = bv[1], II[-bv[27]] = '9cLYUDelVFm?tiw0.RIdx>}HqJ7Q;"%kT<bov#WC31h6)ns(y5S!^8=MXK[2u+{&`/zPj_~pOZg]G,*a$BA|@E4:frN', II[bv[24]] = "" + (II[bv[0]] || ""), II[bv[6]] = II[bv[24]].length, II[-bv[25]] = [], II[bv[26]] = bv[0], II[-bv[31]] = bv[0], II[-bv[29]] = -bv[1]), II[bv[2]] = bv[0]; II[bv[2]] < II[bv[6]]; II[bv[2]]++)
            if (II[bv[28]] = II[-bv[27]].indexOf(II[bv[24]][II[bv[2]]]), II[bv[28]] !== -bv[1])
              if (II[-bv[29]] < bv[0]) II[-bv[29]] = II[bv[28]];
              else {
                Lc(II[-bv[29]] += II[bv[28]] * bv[30], II[bv[26]] |= II[-bv[29]] << II[-bv[31]], II[-bv[31]] += (II[-bv[29]] & bv[32]) > bv[33] ? bv[34] : bv[26]);
                do {
                  Lc(II[-bv[25]].push(II[bv[26]] & bv[3]), II[bv[26]] >>= bv[2], II[-bv[31]] -= bv[2])
                } while (II[-bv[31]] > bv[19]);
                II[-bv[29]] = -bv[1]
              } return II[-bv[29]] > -bv[1] && II[-bv[25]].push((II[bv[26]] | II[-bv[29]] << II[-bv[31]]) & bv[3]), ov(II[-bv[25]])
        }(Pv[II[bv[0]]]) : gv[II[bv[0]]]
      }
      II[bv[4]] = bv[1];
      const eI = FH[bv[35]][kv(80)](II[bv[0]][LI(bv[44])], II[bv[0]][LI(bv[45]) + LI(bv[46])], II[bv[0]][LI(bv[36]) + LI(bv[37])]),
        AI = eI[LI(bv[36]) + LI(bv[37])] >= bv[12] ? eI[LI(86) + LI(87)](bv[0]) : bv[38];
      if (AI === bv[38] || !(0, qv.g)(AI)) {
        function SI(II) {
          var LI, eI, AI, XI, aI, KI, SI;
          for (Lc(LI = "" + (II || ""), eI = LI.length, AI = [], XI = bv[0], aI = bv[0], KI = -bv[1]), SI = bv[0]; SI < eI; SI++) {
            var fI = '_fPmTKQYUCMwpN]&VBhz[nSX5djD2~7EvA+gy.%^4!?o0i"F:>rRkqGceZO@13lWu#*x`b;|L(/6{}$,J)8Hs=9tI<a'.indexOf(LI[SI]);
            if (fI !== -bv[1])
              if (KI < bv[0]) KI = fI;
              else {
                Lc(KI += fI * bv[30], XI |= KI << aI, aI += (KI & bv[32]) > bv[33] ? bv[34] : bv[26]);
                do {
                  Lc(AI.push(XI & bv[3]), XI >>= bv[2], aI -= bv[2])
                } while (aI > bv[19]);
                KI = -bv[1]
              }
          }
          return KI > -bv[1] && AI.push((XI | KI << aI) & bv[3]), ov(AI)
        }

        function fI(...II) {
          return II[bv[4]] = bv[1], typeof gv[II[bv[0]]] === bv[9] ? gv[II[bv[0]]] = SI(Pv[II[bv[0]]]) : gv[II[bv[0]]]
        }

        function GI(...II) {
          Lc(II[bv[4]] = bv[0], II[-bv[43]] = function(...LI) {
            return Lc(LI[bv[4]] = bv[39], LI[bv[39]] = [], LI[bv[6]] = LI[bv[0]].length, LI[bv[0]].sort(((II, LI) => II - LI)), II[bv[40]](LI[bv[39]], [], bv[0], LI[bv[6]], LI[bv[0]], LI[bv[1]])), LI[bv[39]]
          }, II[bv[40]] = function(...LI) {
            if (Lc(LI[bv[4]] = bv[17], LI[bv[24]] = bv[38]), !(LI[bv[41]] < bv[0])) {
              if (LI[bv[41]] === bv[0]) return LI[bv[0]].push(LI[bv[1]]);
              for (LI[-bv[42]] = LI[bv[39]]; LI[-bv[42]] < LI[bv[6]] && !(LI[bv[12]][LI[-bv[42]]] > LI[bv[41]]); LI[-bv[42]]++) LI[-bv[42]] > LI[bv[39]] && LI[bv[12]][LI[-bv[42]]] === LI[bv[12]][LI[-bv[42]] - bv[1]] || Lc(LI[bv[24]] = Array.from(LI[bv[1]]), LI[bv[24]].push(LI[bv[12]][LI[-bv[42]]]), II[bv[40]](LI[bv[0]], LI[bv[24]], LI[-bv[42]] + bv[1], LI[bv[6]], LI[bv[12]], LI[bv[41]] - LI[bv[12]][LI[-bv[42]]]))
            }
          }, console.log(II[-bv[43]]))
        }
        return fI(bv[33]) + "W" in Ic && GI(), {
          [fI(89) + fI(90)]: !1,
          [bv[47]]: AI
        }
      }
      const XI = eI[LI(bv[30])](bv[12]),
        aI = Fv(AI) ? nv(AI, XI) : XI,
        KI = FH[bv[35]][LI(92)](aI[LI(bv[44])], aI[LI(bv[45]) + LI(bv[46])], aI[LI(bv[36]) + LI(bv[37])]);
      return {
        [LI(93) + LI(94)]: !0,
        [bv[47]]: AI,
        [LI(95) + LI(96)]: KI
      }
    };
    class Ac extends Error {
      constructor(II) {
        super(`Unsupported recording format: header ${null!==II&&void 0!==II?II:"missing"}, reading v${qv.b.join(", v")}`), this.older = void 0, this.older = (0, qv.f)(II)
      }
    }
    const Xc = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      ac = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      Kc = ["itemName", "amount", "position", "size", "attributes"],
      Sc = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      fc = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "hT", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      Gc = ["selectedSlotIndex", "slots"],
      uc = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function yc(II) {
      return FH.Cy.from(Uint8Array.from(II))
    }

    function Tc(II) {
      return Array.from(II)
    }

    function Hc(II, LI) {
      return {
        [II]: {
          x: LI
        }
      }
    }

    function vc(II) {
      if (null === II || "object" !== typeof II || Array.isArray(II)) return II;
      const LI = Object.keys(II);
      if (1 !== LI.length) return II;
      const eI = II[LI[0]];
      return null !== eI && "object" === typeof eI && !Array.isArray(eI) && "x" in eI ? eI.x : II
    }

    function cc(II, LI) {
      return void 0 === LI ? null : DH.has(II) ? null === LI ? null : JSON.stringify(LI) : LI
    }

    function Jc(II, LI) {
      return null === LI && DH.has(II) ? null : "string" === typeof LI && DH.has(II) ? JSON.parse(LI) : LI
    }

    function Bc(II, LI, eI) {
      return (0, yL.G)(eI) ? null : Hc(II, cc(LI, eI))
    }

    function hc(II, LI) {
      return (0, yL.G)(LI) ? null : Jc(II, vc(LI))
    }

    function pc(II) {
      const LI = {};
      for (const eI in II) {
        const AI = II[eI];
        LI[eI] = void 0 === AI ? null : AI
      }
      return LI
    }

    function zc(II) {
      const LI = {};
      for (const eI in II) {
        const AI = II[eI];
        null !== AI && void 0 !== AI && (LI[eI] = AI)
      }
      return LI
    }

    function dc(II, LI) {
      return Object.prototype.hasOwnProperty.call(II, LI)
    }

    function Cc(II, LI) {
      const eI = {};
      for (const AI in II) {
        const XI = II[AI];
        eI[AI] = LI(XI)
      }
      return eI
    }

    function wc(II, LI, eI) {
      const AI = [];
      for (let XI = 0; XI < LI.length; XI++) {
        const aI = LI[XI];
        dc(II, aI) && AI.push({
          i: XI,
          v: eI(aI, II[aI])
        })
      }
      return AI
    }

    function mc(II, LI, eI) {
      const AI = {};
      for (const XI of II) {
        const II = LI[XI.i];
        void 0 !== II ? AI[II] = eI(II, XI.v) : console.error(`Unknown Partial field index ${XI.i}`)
      }
      return AI
    }

    function Uc(II, LI) {
      return (0, yL.G)(LI) ? null : "hT" === II ? function(II) {
        return Hc(QH, wc(II, Sc, ((II, LI) => Bc(Xv[II], II, LI))))
      }(LI) : Bc(Av[II], II, LI)
    }

    function sc(II, LI) {
      return (0, yL.G)(LI) ? null : "hT" === II ? function(II) {
        return (0, yL.G)(II) ? null : mc(II, Sc, hc)
      }(vc(LI)) : hc(II, LI)
    }

    function Wc(II) {
      const {
        type: LI,
        ...eI
      } = II, AI = {};
      for (const KI in eI) {
        const II = eI[KI];
        AI[KI] = cc(KI, II)
      }
      if ("chunkAdded" === LI || "chunkRemoved" === LI) AI.rle = yc(AI.rle);
      else if ("playSound" === LI) {
        const II = AI.MI;
        AI.MI = (0, yL.G)(II) ? null : pc(II)
      } else if ("customKillfeed" === LI) {
        var XI, aI;
        AI.killer = pc(null !== (XI = AI.killer) && void 0 !== XI ? XI : {}), AI.victim = pc(null !== (aI = AI.victim) && void 0 !== aI ? aI : {})
      }
      return {
        [LI]: AI
      }
    }

    function Fc(II) {
      const LI = Object.keys(II)[0],
        eI = II[LI],
        AI = {};
      for (const KI in eI) {
        const II = eI[KI];
        AI[KI] = Jc(KI, II)
      }
      if ("chunkAdded" === LI || "chunkRemoved" === LI) AI.rle = Tc(AI.rle);
      else if ("playSound" === LI) {
        const II = AI.MI;
        AI.MI = (0, yL.G)(II) ? null : zc(II)
      } else if ("customKillfeed" === LI) {
        var XI, aI;
        AI.killer = zc(null !== (XI = AI.killer) && void 0 !== XI ? XI : {}), AI.victim = zc(null !== (aI = AI.victim) && void 0 !== aI ? aI : {})
      } else "animateEntity" === LI && function(II) {
        const LI = null === II || void 0 === II ? void 0 : II.Fa;
        if ((0, yL.G)(LI)) return;
        for (const eI in LI) LI[eI].scale ??= []
      }(AI.animationScript);
      return {
        type: LI,
        ...AI
      }
    }

    function lc(II) {
      var LI, eI;
      return (0, yL.G)(II) ? null : {
        name: II.name,
        amount: null !== (LI = II.amount) && void 0 !== LI ? LI : null,
        attributes: JSON.stringify(null !== (eI = II.attributes) && void 0 !== eI ? eI : {})
      }
    }

    function nc(II) {
      if ((0, yL.G)(II)) return null;
      const LI = II;
      return {
        name: LI.name,
        amount: LI.amount,
        attributes: JSON.parse(LI.attributes)
      }
    }

    function Dc(II) {
      if ((0, yL.G)(II)) return null;
      const LI = Array.isArray(II.slots),
        eI = wc(II, Gc, ((II, LI) => {
          if ((0, yL.G)(LI)) return null;
          if ("slots" === II) {
            const II = Array.isArray(LI) ? function(II) {
              const LI = {};
              for (let eI = 0; eI < II.length; eI++) LI[eI] = II[eI];
              return LI
            }(LI) : LI;
            return Hc(kH, function(II) {
              const LI = {};
              for (const eI in II) {
                const AI = II[eI];
                LI[eI] = lc(AI)
              }
              return LI
            }(II))
          }
          return Hc(bH, LI)
        }));
      return {
        fullSlotsArray: LI,
        entries: eI
      }
    }

    function Oc(II) {
      if ((0, yL.G)(II)) return;
      const LI = II.fullSlotsArray;
      return mc(II.entries, Gc, ((II, eI) => {
        if ((0, yL.G)(eI)) return null;
        if ("slots" === II) {
          const II = function(II) {
            const LI = {};
            for (const eI in II) {
              const AI = II[eI];
              LI[Number(eI)] = nc(AI)
            }
            return LI
          }(vc(eI));
          return LI ? function(II) {
            const LI = [];
            for (let eI = 0; eI < yL.k; eI++) LI.push(eI in II ? II[eI] : null);
            return LI
          }(II) : II
        }
        return vc(eI)
      }))
    }

    function Mc(II) {
      return {
        entities: Cc(II.entities, (II => wc(II, fc, Uc))),
        items: Cc(II.items, (II => wc(II, Kc, ((II, LI) => Bc(av[II], II, LI))))),
        camera: II.camera,
        hotbar: Dc(II.hotbar),
        playerHud: (0, yL.G)(II.playerHud) ? null : wc(II.playerHud, uc, ((II, LI) => (0, yL.G)(LI) ? null : function(II, LI) {
          return {
            [II]: LI
          }
        }("double", LI))),
        effects: (0, yL.G)(II.effects) ? null : ec(II.effects),
        uiElements: wc(II.uiElements, Xc, ((II, LI) => (0, yL.G)(LI) ? null : JSON.stringify(LI))),
        environment: wc(II.environment, ac, ((II, LI) => Bc(Kv[II], II, LI))),
        structuralEvents: II.structuralEvents.map(Wc),
        ephemeralEvents: II.ephemeralEvents.map(Wc)
      }
    }

    function Nc(II) {
      var LI;
      const eI = {
          entities: Cc(II.entities, (II => {
            const LI = mc(II, fc, sc),
              eI = LI.type ? (0, WH.o)(LI.type) : null;
            return eI && (LI.type = "Mesh", LI.meshKind = eI.meshKind, LI.meshOpts = eI.meshOpts), LI
          })),
          items: Cc(II.items, (II => mc(II, Kc, hc))),
          camera: {
            ...II.camera,
            charging: null !== (LI = II.camera.charging) && void 0 !== LI && LI
          },
          uiElements: mc(II.uiElements, Xc, ((II, LI) => "string" === typeof LI ? JSON.parse(LI) : LI)),
          environment: mc(II.environment, ac, hc),
          structuralEvents: II.structuralEvents.map((II => {
            const LI = Fc(II);
            return "pT" === LI.type ? (LI.fromBlockData ??= null, LI.toBlockData ??= null) : "chunkAdded" !== LI.type && "chunkRemoved" !== LI.type || (LI.sharedBlockData ??= []), LI
          })),
          ephemeralEvents: II.ephemeralEvents.map((II => Fc(II)))
        },
        AI = Oc(II.hotbar);
      return void 0 !== AI && (eI.hotbar = AI), (0, yL.G)(II.playerHud) || (eI.playerHud = mc(II.playerHud, uc, ((II, LI) => (0, yL.G)(LI) ? null : function(II) {
        if (null === II || "object" !== typeof II || Array.isArray(II)) return II;
        const LI = Object.keys(II);
        return 1 !== LI.length || "int" !== LI[0] && "double" !== LI[0] ? II : II[LI[0]]
      }(LI)))), (0, yL.G)(II.effects) || (eI.effects = function(II) {
        const LI = {};
        for (const aI of II) {
          var eI, AI, XI;
          LI[aI.mI] || (LI[aI.mI] = {}), LI[aI.mI][aI.name] = {
            icon: aI.icon,
            level: aI.level,
            displayName: null !== (eI = aI.displayName) && void 0 !== eI ? eI : null,
            endTick: null !== (AI = aI.endTick) && void 0 !== AI ? AI : null,
            showInNametag: null === (XI = aI.showInNametag) || void 0 === XI || XI
          }
        }
        return LI
      }(II.effects)), eI
    }
    let Zc, jc;
    var Qc, ic, Vc, Ec, xc, Yc, rc, Rc, qc, tc, gc;
    const Pc = [2, 0, 1, 8, 3, 122, 59, 7, 17, 178, 183, 255, "length", 75, "d", 51, 187, "undefined", void 0, 169, 159, 138, 63, 6, "fromCodePoint", 12, "push", 228, "b", 218, 105, 91, 158, "f", 8191, 88, 13, 14, 4, "a", "i", "g", "e", 215, 64, 127, 117, 61, 115, 184, 9, 5, 232, "h", 95, 145, 82, "c", 1023, 195, 78, 65536, 10, 55296, 56320, 248, 206, 246, 58, 199, 128, 31, 15, 18, 132, 223, 124, 192, 83, 116, 226, 60, 224, 123, 240, !1, null, 107, 154, 235, 48, 190, 62, 55, 247, 68, "N", 53, 100, 142, 221, 231, 139, 241, 147, 102, "Cy", 47, "j", 93, 70, 170, 149, 175, 54, 16, "U", 512, 118, 20, 244, 27, 56319, 57343, 65535, 32, 24, 19, "version"];

    function bc(...II) {
      return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = function(...II) {
        for (eJ(II[Pc[12]] = Pc[2], II[-Pc[5]] = 'C)79K(Ba^VU$#XRQy?F`d04x}5@ogPO&tvc!nfEljz;|<mu[hwGY8i{eZ/.L32D1kH">:J+_%~b]I,srpMqSA=W*6NT', II[Pc[0]] = "" + (II[Pc[1]] || ""), II[Pc[4]] = II[Pc[0]].length, II[-Pc[10]] = [], II[Pc[8]] = Pc[1], II[Pc[9]] = Pc[1], II[Pc[7]] = -Pc[2]), II[Pc[3]] = Pc[1]; II[Pc[3]] < II[Pc[4]]; II[Pc[3]]++)
          if (II[Pc[6]] = II[-Pc[5]].indexOf(II[Pc[0]][II[Pc[3]]]), II[Pc[6]] !== -Pc[2])
            if (II[Pc[7]] < Pc[1]) II[Pc[7]] = II[Pc[6]];
            else {
              eJ(II[Pc[7]] += II[Pc[6]] * Pc[31], II[Pc[8]] |= II[Pc[7]] << II[Pc[9]], II[Pc[9]] += (II[Pc[7]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
              do {
                eJ(II[-Pc[10]].push(II[Pc[8]] & Pc[11]), II[Pc[8]] >>= Pc[3], II[Pc[9]] -= Pc[3])
              } while (II[Pc[9]] > Pc[7]);
              II[Pc[7]] = -Pc[2]
            } return II[Pc[7]] > -Pc[2] && II[-Pc[10]].push((II[Pc[8]] | II[Pc[7]] << II[Pc[9]]) & Pc[11]), kc(II[-Pc[10]])
      }(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
    }

    function kc(...II) {
      return II[Pc[12]] = Pc[2], typeof Ec !== Pc[17] && Ec ? (new Ec).decode(new xc(II[Pc[1]])) : typeof Yc !== Pc[17] && Yc ? Yc.from(II[Pc[1]]).toString("utf-8") : qc(II[Pc[1]])
    }

    function oc(...II) {
      if (II[Pc[12]] = Pc[4], II[Pc[1]] === function(...II) {
          return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = function(...II) {
            for (eJ(II[Pc[12]] = Pc[2], II[Pc[2]] = 'jD8[<ChMp/~TEf`>:qBwnmb.INUt#|%Yu;Azd?ZRWaik@&sQvrx4_eFcSL$0O36^{!PV5*,9ol21G(K+")J}gy=]XH7', II[Pc[28]] = "" + (II[Pc[1]] || ""), II[Pc[4]] = II[Pc[28]].length, II[Pc[38]] = [], II[-Pc[32]] = Pc[1], II[Pc[33]] = Pc[1], II[Pc[7]] = -Pc[2]), II[Pc[29]] = Pc[1]; II[Pc[29]] < II[Pc[4]]; II[Pc[29]]++)
              if (II[Pc[30]] = II[Pc[2]].indexOf(II[Pc[28]][II[Pc[29]]]), II[Pc[30]] !== -Pc[2])
                if (II[Pc[7]] < Pc[1]) II[Pc[7]] = II[Pc[30]];
                else {
                  eJ(II[Pc[7]] += II[Pc[30]] * Pc[31], II[-Pc[32]] |= II[Pc[7]] << II[Pc[33]], II[Pc[33]] += (II[Pc[7]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                  do {
                    eJ(II[Pc[38]].push(II[-Pc[32]] & Pc[11]), II[-Pc[32]] >>= Pc[3], II[Pc[33]] -= Pc[3])
                  } while (II[Pc[33]] > Pc[7]);
                  II[Pc[7]] = -Pc[2]
                } return II[Pc[7]] > -Pc[2] && II[Pc[38]].push((II[-Pc[32]] | II[Pc[7]] << II[Pc[33]]) & Pc[11]), kc(II[Pc[38]])
          }(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
        }(112) + Pc[116]) return II[Pc[2]] + II[Pc[0]]
    }

    function IJ() {}

    function LJ(II, LI, eI, AI = {}, XI, aI, KI, SI) {
      if (aI || (aI = function(II) {
          return typeof Qc[II] === Pc[17] ? Qc[II] = XI(ic[II]) : Qc[II]
        }), XI || (XI = function(...II) {
          for (eJ(II[Pc[12]] = Pc[2], II[Pc[39]] = 'a8^YFwE*yK<NQ?%Up.}&12A5OfX/=g(o$xV63vk+shCj|!9c`0P"RD]i>{MzS~ud7;L,nBr:b4HI#[G)_@mJTWeZtql', II[Pc[28]] = "" + (II[Pc[1]] || ""), II[Pc[4]] = II[Pc[28]].length, II[Pc[14]] = [], II[Pc[42]] = Pc[1], II[Pc[43]] = Pc[1], II[Pc[41]] = -Pc[2]), II[Pc[3]] = Pc[1]; II[Pc[3]] < II[Pc[4]]; II[Pc[3]]++)
            if (II[Pc[40]] = II[Pc[39]].indexOf(II[Pc[28]][II[Pc[3]]]), II[Pc[40]] !== -Pc[2])
              if (II[Pc[41]] < Pc[1]) II[Pc[41]] = II[Pc[40]];
              else {
                eJ(II[Pc[41]] += II[Pc[40]] * Pc[31], II[Pc[42]] |= II[Pc[41]] << II[Pc[43]], II[Pc[43]] += (II[Pc[41]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                do {
                  eJ(II[Pc[14]].push(II[Pc[42]] & Pc[11]), II[Pc[42]] >>= Pc[3], II[Pc[43]] -= Pc[3])
                } while (II[Pc[43]] > Pc[7]);
                II[Pc[41]] = -Pc[2]
              } return II[Pc[41]] > -Pc[2] && II[Pc[14]].push((II[Pc[42]] | II[Pc[41]] << II[Pc[43]]) & Pc[11]), kc(II[Pc[14]])
        }), eJ(KI = void 0, SI = {
          [aI(114)]: function(...II) {
            function LI(...II) {
              return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = function(...II) {
                for (eJ(II[Pc[12]] = Pc[2], II[Pc[2]] = '8oABN*jFJE|Sksxa9`}O>yvwD)u+4;Z&P,Whm2<eMl.rdn#L]p~YC{g!5@:zH[bRQt%G=3U(_"cT$q?1X76I^/0iKfV', II[Pc[28]] = "" + (II[Pc[1]] || ""), II[Pc[4]] = II[Pc[28]].length, II[Pc[14]] = [], II[Pc[42]] = Pc[1], II[Pc[23]] = Pc[1], II[Pc[46]] = -Pc[2]), II[Pc[44]] = Pc[1]; II[Pc[44]] < II[Pc[4]]; II[Pc[44]]++)
                  if (II[-Pc[45]] = II[Pc[2]].indexOf(II[Pc[28]][II[Pc[44]]]), II[-Pc[45]] !== -Pc[2])
                    if (II[Pc[46]] < Pc[1]) II[Pc[46]] = II[-Pc[45]];
                    else {
                      eJ(II[Pc[46]] += II[-Pc[45]] * Pc[31], II[Pc[42]] |= II[Pc[46]] << II[Pc[23]], II[Pc[23]] += (II[Pc[46]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                      do {
                        eJ(II[Pc[14]].push(II[Pc[42]] & Pc[11]), II[Pc[42]] >>= Pc[3], II[Pc[23]] -= Pc[3])
                      } while (II[Pc[23]] > Pc[7]);
                      II[Pc[46]] = -Pc[2]
                    } return II[Pc[46]] > -Pc[2] && II[Pc[14]].push((II[Pc[42]] | II[Pc[46]] << II[Pc[23]]) & Pc[11]), kc(II[Pc[14]])
              }(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
            }
            aI(Pc[48]) in IJ && function(...II) {
              function LI(...II) {
                for (eJ(II[Pc[12]] = Pc[2], II[Pc[39]] = '+FagDSpPe,r521Coj)9*UBq=M.bcx7f0$mniv[{@ROLAy83YT~lwN4"&QXKI]h`;>%HZsz(_/E|#dGuW!^k}V<J6?:t', II[-Pc[47]] = "" + (II[Pc[1]] || ""), II[Pc[49]] = II[-Pc[47]].length, II[Pc[14]] = [], II[Pc[51]] = Pc[1], II[Pc[52]] = Pc[1], II[Pc[41]] = -Pc[2]), II[Pc[48]] = Pc[1]; II[Pc[48]] < II[Pc[49]]; II[Pc[48]]++)
                  if (II[Pc[50]] = II[Pc[39]].indexOf(II[-Pc[47]][II[Pc[48]]]), II[Pc[50]] !== -Pc[2])
                    if (II[Pc[41]] < Pc[1]) II[Pc[41]] = II[Pc[50]];
                    else {
                      eJ(II[Pc[41]] += II[Pc[50]] * Pc[31], II[Pc[51]] |= II[Pc[41]] << II[Pc[52]], II[Pc[52]] += (II[Pc[41]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                      do {
                        eJ(II[Pc[14]].push(II[Pc[51]] & Pc[11]), II[Pc[51]] >>= Pc[3], II[Pc[52]] -= Pc[3])
                      } while (II[Pc[52]] > Pc[7]);
                      II[Pc[41]] = -Pc[2]
                    } return II[Pc[41]] > -Pc[2] && II[Pc[14]].push((II[Pc[51]] | II[Pc[41]] << II[Pc[52]]) & Pc[11]), kc(II[Pc[14]])
              }

              function eI(...II) {
                return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = LI(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
              }
              II[Pc[12]] = Pc[1],
                function(...II) {
                  function LI(...II) {
                    for (eJ(II[Pc[12]] = Pc[2], II[Pc[2]] = '|WLmkt_wA{H"lNXs`Q)?1r9xDb@OBio+IPC>0,E]vR=Tfdc#(~ZU&e6;Kn^u*M%h734y$G[z8ap}/.g5jF!2J<YS:Vq', II[Pc[28]] = "" + (II[Pc[1]] || ""), II[Pc[4]] = II[Pc[28]].length, II[Pc[56]] = [], II[Pc[42]] = Pc[1], II[-Pc[55]] = Pc[1], II[Pc[7]] = -Pc[2]), II[Pc[53]] = Pc[1]; II[Pc[53]] < II[Pc[4]]; II[Pc[53]]++)
                      if (II[Pc[54]] = II[Pc[2]].indexOf(II[Pc[28]][II[Pc[53]]]), II[Pc[54]] !== -Pc[2])
                        if (II[Pc[7]] < Pc[1]) II[Pc[7]] = II[Pc[54]];
                        else {
                          eJ(II[Pc[7]] += II[Pc[54]] * Pc[31], II[Pc[42]] |= II[Pc[7]] << II[-Pc[55]], II[-Pc[55]] += (II[Pc[7]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                          do {
                            eJ(II[Pc[56]].push(II[Pc[42]] & Pc[11]), II[Pc[42]] >>= Pc[3], II[-Pc[55]] -= Pc[3])
                          } while (II[-Pc[55]] > Pc[7]);
                          II[Pc[7]] = -Pc[2]
                        } return II[Pc[7]] > -Pc[2] && II[Pc[56]].push((II[Pc[42]] | II[Pc[7]] << II[-Pc[55]]) & Pc[11]), kc(II[Pc[56]])
                  }

                  function eI(...II) {
                    return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = LI(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
                  }

                  function AI(...II) {
                    for (eJ(II[Pc[12]] = Pc[2], II[Pc[39]] = [], II[Pc[0]] = Pc[1], II[Pc[57]] = II[Pc[1]].length, II[Pc[14]] = Pc[18], II[Pc[51]] = Pc[18]); II[Pc[0]] < II[Pc[57]];) eJ(II[Pc[14]] = II[Pc[1]].charCodeAt(II[Pc[0]]++), II[Pc[14]] >= Pc[63] && II[Pc[14]] <= Pc[122] && II[Pc[0]] < II[Pc[57]] ? (II[Pc[51]] = II[Pc[1]].charCodeAt(II[Pc[0]]++), (64512 & II[Pc[51]]) == Pc[64] ? II[Pc[39]].push(((II[Pc[14]] & Pc[58]) << Pc[62]) + (II[Pc[51]] & Pc[58]) + Pc[61]) : (II[Pc[39]].push(II[Pc[14]]), II[Pc[0]]--)) : II[Pc[39]].push(II[Pc[14]]));
                    return II[Pc[39]]
                  }

                  function XI(...LI) {
                    for (eJ(LI[Pc[12]] = Pc[2], LI[Pc[60]] = LI[Pc[1]].length, LI[-Pc[59]] = -Pc[2], LI[Pc[4]] = Pc[18], LI[Pc[25]] = ""); ++LI[-Pc[59]] < LI[Pc[60]];) LI[Pc[4]] = LI[Pc[1]][LI[-Pc[59]]], LI[Pc[4]] > Pc[124] && eJ(LI[Pc[4]] -= Pc[61], LI[Pc[25]] += II[Pc[39]](LI[Pc[4]] >>> Pc[62] & Pc[58] | Pc[63]), LI[Pc[4]] = Pc[64] | LI[Pc[4]] & Pc[58]), LI[Pc[25]] += II[Pc[39]](LI[Pc[4]]);
                    return LI[Pc[25]]
                  }

                  function KI(II) {
                    if (II >= Pc[63] && II <= Pc[123]) {
                      function LI(...II) {
                        for (eJ(II[Pc[12]] = Pc[2], II[Pc[2]] = ';CZTYRHIDKgbQlWOrSJ,6/]<>iM?ow8`!NtE7Xjns.Uk)~L&x[4(zuA2%{a0^=Vq1}|Gf5#+hcPve9@*yd:_m"3Bp$F', II[-Pc[65]] = "" + (II[Pc[1]] || ""), II[Pc[67]] = II[-Pc[65]].length, II[Pc[38]] = [], II[-Pc[69]] = Pc[1], II[Pc[23]] = Pc[1], II[Pc[68]] = -Pc[2]), II[Pc[66]] = Pc[1]; II[Pc[66]] < II[Pc[67]]; II[Pc[66]]++)
                          if (II[Pc[50]] = II[Pc[2]].indexOf(II[-Pc[65]][II[Pc[66]]]), II[Pc[50]] !== -Pc[2])
                            if (II[Pc[68]] < Pc[1]) II[Pc[68]] = II[Pc[50]];
                            else {
                              eJ(II[Pc[68]] += II[Pc[50]] * Pc[31], II[-Pc[69]] |= II[Pc[68]] << II[Pc[23]], II[Pc[23]] += (II[Pc[68]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                              do {
                                eJ(II[Pc[38]].push(II[-Pc[69]] & Pc[11]), II[-Pc[69]] >>= Pc[3], II[Pc[23]] -= Pc[3])
                              } while (II[Pc[23]] > Pc[7]);
                              II[Pc[68]] = -Pc[2]
                            } return II[Pc[68]] > -Pc[2] && II[Pc[38]].push((II[-Pc[69]] | II[Pc[68]] << II[Pc[23]]) & Pc[11]), kc(II[Pc[38]])
                      }

                      function eI(...II) {
                        return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = LI(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
                      }
                      throw Error(eI(Pc[79]) + eI(Pc[46]) + eI(Pc[118]) + II.toString(Pc[115]).toUpperCase() + (eI(119) + eI(120) + eI(121) + Pc[42]))
                    }
                  }

                  function SI(...LI) {
                    return LI[Pc[12]] = Pc[0], II[Pc[39]](LI[Pc[1]] >> LI[Pc[2]] & Pc[22] | Pc[70])
                  }

                  function fI(LI) {
                    var eI;
                    return (4294967168 & LI) == Pc[1] ? II[Pc[39]](LI) : (eI = "", (4294965248 & LI) == Pc[1] ? eI = II[Pc[39]](LI >> Pc[23] & Pc[71] | Pc[77]) : (4294901760 & LI) == Pc[1] ? eJ(KI(LI), eI = II[Pc[39]](LI >> Pc[25] & Pc[72] | Pc[82]), eI += SI(LI, Pc[23])) : (4292870144 & LI) == Pc[1] && eJ(eI = II[Pc[39]](LI >> Pc[73] & Pc[7] | Pc[84]), eI += SI(LI, Pc[25]), eI += SI(LI, Pc[23])), eI += II[Pc[39]](LI & Pc[22] | Pc[70]))
                  }

                  function GI(...II) {
                    for (eJ(II[Pc[12]] = Pc[2], II[Pc[39]] = AI(II[Pc[1]]), II[Pc[28]] = II[Pc[39]].length, II[Pc[4]] = -Pc[2], II[-Pc[70]] = Pc[18], II[Pc[74]] = ""); ++II[Pc[4]] < II[Pc[28]];) eJ(II[-Pc[70]] = II[Pc[39]][II[Pc[4]]], II[Pc[74]] += fI(II[-Pc[70]]));
                    return II[Pc[74]]
                  }

                  function uI(...LI) {
                    if (LI[Pc[12]] = Pc[1], II[Pc[28]] >= II[Pc[4]]) throw Error(aI(Pc[5]));
                    if (eJ(LI[Pc[76]] = II[Pc[75]][II[Pc[28]]] & Pc[11], II[Pc[28]]++), (LI[Pc[76]] & Pc[77]) == Pc[70]) return LI[Pc[76]] & Pc[22];
                    throw Error(aI(Pc[83]))
                  }

                  function yI(...LI) {
                    function eI(...II) {
                      for (eJ(II[Pc[12]] = Pc[2], II[Pc[2]] = 'Klx5[,%y`uFHZi2;<DM0T4(3BLIt1QXGk|+zq]b7cNmf"g&6Sa=sEWJC^Y{hr./o:P>ve#@}O~Rn_*9jAUwpV!?$d)8', II[Pc[0]] = "" + (II[Pc[1]] || ""), II[Pc[4]] = II[Pc[0]].length, II[Pc[14]] = [], II[Pc[42]] = Pc[1], II[-Pc[8]] = Pc[1], II[Pc[41]] = -Pc[2]), II[Pc[53]] = Pc[1]; II[Pc[53]] < II[Pc[4]]; II[Pc[53]]++)
                        if (II[Pc[78]] = II[Pc[2]].indexOf(II[Pc[0]][II[Pc[53]]]), II[Pc[78]] !== -Pc[2])
                          if (II[Pc[41]] < Pc[1]) II[Pc[41]] = II[Pc[78]];
                          else {
                            eJ(II[Pc[41]] += II[Pc[78]] * Pc[31], II[Pc[42]] |= II[Pc[41]] << II[-Pc[8]], II[-Pc[8]] += (II[Pc[41]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                            do {
                              eJ(II[Pc[14]].push(II[Pc[42]] & Pc[11]), II[Pc[42]] >>= Pc[3], II[-Pc[8]] -= Pc[3])
                            } while (II[-Pc[8]] > Pc[7]);
                            II[Pc[41]] = -Pc[2]
                          } return II[Pc[41]] > -Pc[2] && II[Pc[14]].push((II[Pc[42]] | II[Pc[41]] << II[-Pc[8]]) & Pc[11]), kc(II[Pc[14]])
                    }

                    function AI(...II) {
                      return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = eI(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
                    }
                    if (LI[Pc[12]] = Pc[1], eJ(LI[-Pc[81]] = Pc[18], LI[Pc[28]] = Pc[18], LI[Pc[0]] = Pc[18], LI[Pc[79]] = Pc[18], LI[Pc[42]] = Pc[18]), II[Pc[28]] > II[Pc[4]]) {
                      function XI(...II) {
                        for (eJ(II[Pc[12]] = Pc[2], II[Pc[39]] = '#^1*W.(H&95P[}GAx$K_Zn<2I3>bU8Bg=!:"i0+el7k{zXdQNoOC|vuDfMF)t~YJpy4/SmL@wT],6E`V?cj%;sahrRq', II[Pc[50]] = "" + (II[Pc[1]] || ""), II[Pc[57]] = II[Pc[50]].length, II[-Pc[80]] = [], II[Pc[42]] = Pc[1], II[Pc[23]] = Pc[1], II[Pc[7]] = -Pc[2]), II[Pc[53]] = Pc[1]; II[Pc[53]] < II[Pc[57]]; II[Pc[53]]++)
                          if (II[Pc[40]] = II[Pc[39]].indexOf(II[Pc[50]][II[Pc[53]]]), II[Pc[40]] !== -Pc[2])
                            if (II[Pc[7]] < Pc[1]) II[Pc[7]] = II[Pc[40]];
                            else {
                              eJ(II[Pc[7]] += II[Pc[40]] * Pc[31], II[Pc[42]] |= II[Pc[7]] << II[Pc[23]], II[Pc[23]] += (II[Pc[7]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                              do {
                                eJ(II[-Pc[80]].push(II[Pc[42]] & Pc[11]), II[Pc[42]] >>= Pc[3], II[Pc[23]] -= Pc[3])
                              } while (II[Pc[23]] > Pc[7]);
                              II[Pc[7]] = -Pc[2]
                            } return II[Pc[7]] > -Pc[2] && II[-Pc[80]].push((II[Pc[42]] | II[Pc[7]] << II[Pc[23]]) & Pc[11]), kc(II[-Pc[80]])
                      }

                      function SI(...II) {
                        return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = XI(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
                      }
                      throw Error(SI(Pc[76]))
                    }
                    if (II[Pc[28]] == II[Pc[4]]) return Pc[85];
                    if (eJ(LI[-Pc[81]] = II[Pc[75]][II[Pc[28]]] & Pc[11], II[Pc[28]]++), (LI[-Pc[81]] & Pc[70]) == Pc[1]) return LI[-Pc[81]];
                    if ((LI[-Pc[81]] & Pc[82]) == Pc[77]) {
                      if (eJ(LI[Pc[28]] = uI(), LI[Pc[42]] = (LI[-Pc[81]] & Pc[71]) << Pc[23] | LI[Pc[28]]), LI[Pc[42]] >= Pc[70]) return LI[Pc[42]];
                      throw Error(aI(Pc[83]))
                    }
                    if ((LI[-Pc[81]] & Pc[84]) == Pc[82]) {
                      if (eJ(LI[Pc[28]] = uI(), LI[Pc[0]] = uI(), LI[Pc[42]] = (LI[-Pc[81]] & Pc[72]) << Pc[25] | LI[Pc[28]] << Pc[23] | LI[Pc[0]]), LI[Pc[42]] >= 2048) return KI(LI[Pc[42]]), LI[Pc[42]];
                      throw Error(aI(Pc[83]))
                    }
                    if ((LI[-Pc[81]] & Pc[65]) == Pc[84] && (eJ(LI[Pc[28]] = uI(), LI[Pc[0]] = uI(), LI[Pc[79]] = uI(), LI[Pc[42]] = (LI[-Pc[81]] & Pc[7]) << Pc[73] | LI[Pc[28]] << Pc[25] | LI[Pc[0]] << Pc[23] | LI[Pc[79]]), LI[Pc[42]] >= Pc[61] && LI[Pc[42]] <= 1114111)) return LI[Pc[42]];
                    throw Error(AI(125))
                  }

                  function TI(...LI) {
                    for (eJ(LI[Pc[12]] = Pc[2], II[Pc[75]] = AI(LI[Pc[1]]), II[Pc[4]] = II[Pc[75]].length, II[Pc[28]] = Pc[1], LI[-Pc[69]] = [], LI[Pc[28]] = Pc[18]);
                      (LI[Pc[28]] = yI()) !== Pc[85];) LI[-Pc[69]].push(LI[Pc[28]]);
                    return XI(LI[-Pc[69]])
                  }
                  II[Pc[12]] = Pc[2], II[Pc[39]] = String.fromCharCode, eJ(II[Pc[75]] = Pc[18], II[Pc[4]] = Pc[18], II[Pc[28]] = Pc[18]), eJ(II[Pc[1]].version = eI(126), II[Pc[1]].encode = GI, II[Pc[1]].decode = TI)
                }(typeof exports === eI(Pc[45]) + eI(Pc[70]) ? this.utf8 = {} : exports)
            }(), eJ([
              [II[Pc[39]], II[Pc[2]], II[Pc[0]]], II[Pc[4]]
            ] = gc, console[LI(129)]("" + II[Pc[39]][LI(130)](".") + (LI(131) + LI(Pc[74])) + II[Pc[0]][LI(133) + "me"] + LI(134) + II[Pc[2]]))
          }
        }), LI === aI(135) + aI(136)) {
        function fI(...II) {
          II[Pc[12]] = Pc[1]
        }
        aI(137) + Pc[96] in IJ && fI(), gc = []
      }
      if (LI === aI(Pc[21]) + aI(Pc[102])) {
        function GI(II) {
          var LI, eI, AI, XI, aI, KI, SI;
          for (eJ(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Pc[1], aI = Pc[1], KI = -Pc[2]), SI = Pc[1]; SI < eI; SI++) {
            var fI = '/dgqmIZjWHrAaVNTlpoBifXSCPMYkehcDELUFGyJKsb`n.x~Q0;R$_#^[|w2)vt135O49{&*:=}!76",u@8z?%]<>(+'.indexOf(LI[SI]);
            if (fI !== -Pc[2])
              if (KI < Pc[1]) KI = fI;
              else {
                eJ(KI += fI * Pc[31], XI |= KI << aI, aI += (KI & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                do {
                  eJ(AI.push(XI & Pc[11]), XI >>= Pc[3], aI -= Pc[3])
                } while (aI > Pc[7]);
                KI = -Pc[2]
              }
          }
          return KI > -Pc[2] && AI.push((XI | KI << aI) & Pc[11]), kc(AI)
        }

        function uI(II) {
          return typeof Qc[II] === Pc[17] ? Qc[II] = GI(ic[II]) : Qc[II]
        }

        function yI(...II) {
          II[Pc[12]] = Pc[1];
          const LI = require("path"),
            {
              version: eI
            } = require("../../package"),
            {
              version: AI
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: XI
            } = require("@redacted/components/package"),
            {
              sdkVersion: aI
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), LI.resolve(__dirname, uI(141) + uI(Pc[99]) + "js")
        }

        function TI(...LI) {
          var eI;
          return eJ(LI[Pc[12]] = Pc[1], eI = function(...LI) {
            return gc = LI, SI[II].apply(this)
          }, LI[Pc[87]] = AI[II]), LI[Pc[87]] && function() {
            bc(162) in IJ && II();

            function II() {}
          }(LI[Pc[87]]), eI
        }
        uI(140) in IJ && yI(), KI = tc[II] || (tc[II] = TI())
      } else KI = SI[II]();
      if (eI === aI(143)) {
        function HI(II) {
          var LI, eI, AI, XI, aI, KI, SI;
          for (eJ(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Pc[1], aI = Pc[1], KI = -Pc[2]), SI = Pc[1]; SI < eI; SI++) {
            var fI = '@HfjOAWMeZbDsaPqtBnRXrIGmdUQLFpTkVJchNoiz;`SlKEY.C$w!~g%[,8436#^xvy59/?02&(u:>_){+"7*]1|}=<'.indexOf(LI[SI]);
            if (fI !== -Pc[2])
              if (KI < Pc[1]) KI = fI;
              else {
                eJ(KI += fI * Pc[31], XI |= KI << aI, aI += (KI & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                do {
                  eJ(AI.push(XI & Pc[11]), XI >>= Pc[3], aI -= Pc[3])
                } while (aI > Pc[7]);
                KI = -Pc[2]
              }
          }
          return KI > -Pc[2] && AI.push((XI | KI << aI) & Pc[11]), kc(AI)
        }

        function vI(...II) {
          return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = HI(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
        }

        function cI(...II) {
          eJ(II[Pc[12]] = Pc[1], II[Pc[39]] = function(II) {
            var LI, eI, AI, XI, aI, KI, SI = Pc[1];
            for (eJ(LI = {}, eI = Pc[1], AI = Pc[1], XI = Pc[1], aI = II.length), KI = Pc[1]; KI < aI; KI++) {
              var fI;
              for (eJ(LI = {}, eI = Pc[1], AI = Pc[2]), fI = KI + Pc[2]; fI < aI; fI++) II[KI].x !== II[fI].x || II[KI].y !== II[fI].y ? (LI[XI = II[KI].y === II[fI].y ? Number.MAX_SAFE_INTEGER : (II[KI].x - II[fI].x) / (II[KI].y - II[fI].y)] || (LI[XI] = Pc[1]), eJ(LI[XI]++, eI = Math.max(eI, LI[XI]))) : AI++;
              eJ(eI += AI, SI = Math.max(SI, eI))
            }
            return SI
          }, console.log(II[Pc[39]]))
        }
        return vI(144) + "4" in IJ && cI(), {
          [vI(Pc[55]) + vI(146)]: KI
        }
      } {
        function JI(...II) {
          for (eJ(II[Pc[12]] = Pc[2], II[Pc[39]] = 'xoqJXeraKMSbgVCQGnThIcNpAEBL8%jZ@vYuHtfP.:W*RkD7`>0!F(i5dO}]?m=+/Uzs4_l{"w12#3y9)&<,|;[$6~^', II[-Pc[88]] = "" + (II[Pc[1]] || ""), II[Pc[4]] = II[-Pc[88]].length, II[-Pc[91]] = [], II[Pc[51]] = Pc[1], II[-Pc[90]] = Pc[1], II[Pc[7]] = -Pc[2]), II[Pc[3]] = Pc[1]; II[Pc[3]] < II[Pc[4]]; II[Pc[3]]++)
            if (II[Pc[89]] = II[Pc[39]].indexOf(II[-Pc[88]][II[Pc[3]]]), II[Pc[89]] !== -Pc[2])
              if (II[Pc[7]] < Pc[1]) II[Pc[7]] = II[Pc[89]];
              else {
                eJ(II[Pc[7]] += II[Pc[89]] * Pc[31], II[Pc[51]] |= II[Pc[7]] << II[-Pc[90]], II[-Pc[90]] += (II[Pc[7]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                do {
                  eJ(II[-Pc[91]].push(II[Pc[51]] & Pc[11]), II[Pc[51]] >>= Pc[3], II[-Pc[90]] -= Pc[3])
                } while (II[-Pc[90]] > Pc[7]);
                II[Pc[7]] = -Pc[2]
              } return II[Pc[7]] > -Pc[2] && II[-Pc[91]].push((II[Pc[51]] | II[Pc[7]] << II[-Pc[90]]) & Pc[11]), kc(II[-Pc[91]])
        }

        function BI(...II) {
          return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = JI(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
        }

        function hI(...II) {
          function LI(II) {
            return typeof Qc[II] === Pc[17] ? Qc[II] = function(...II) {
              for (eJ(II[Pc[12]] = Pc[2], II[-Pc[93]] = 'Xmix3t9>a0BG"U%~wz1&Vq`MD;^4WQ|rJAK_sbTC$F]L=7c,H@j+(gZdP/h:#yn2Yv[INS*uE5leR?!.p)fk6O}8<{o', II[Pc[28]] = "" + (II[Pc[1]] || ""), II[Pc[92]] = II[Pc[28]].length, II[Pc[14]] = [], II[-Pc[71]] = Pc[1], II[-Pc[94]] = Pc[1], II[Pc[41]] = -Pc[2]), II[Pc[3]] = Pc[1]; II[Pc[3]] < II[Pc[92]]; II[Pc[3]]++)
                if (II[Pc[40]] = II[-Pc[93]].indexOf(II[Pc[28]][II[Pc[3]]]), II[Pc[40]] !== -Pc[2])
                  if (II[Pc[41]] < Pc[1]) II[Pc[41]] = II[Pc[40]];
                  else {
                    eJ(II[Pc[41]] += II[Pc[40]] * Pc[31], II[-Pc[71]] |= II[Pc[41]] << II[-Pc[94]], II[-Pc[94]] += (II[Pc[41]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                    do {
                      eJ(II[Pc[14]].push(II[-Pc[71]] & Pc[11]), II[-Pc[71]] >>= Pc[3], II[-Pc[94]] -= Pc[3])
                    } while (II[-Pc[94]] > Pc[7]);
                    II[Pc[41]] = -Pc[2]
                  } return II[Pc[41]] > -Pc[2] && II[Pc[14]].push((II[-Pc[71]] | II[Pc[41]] << II[-Pc[94]]) & Pc[11]), kc(II[Pc[14]])
            }(ic[II]) : Qc[II]
          }
          II[Pc[12]] = Pc[1], eJ(II[-Pc[95]] = LI(148) + LI(Pc[112]) + LI(150) + LI(151) + LI(152) + LI(153) + "om", II[Pc[45]] = LI(Pc[88]) + LI(155) + LI(156) + LI(157) + LI(Pc[32]) + "?", II[Pc[0]] = LI(Pc[20]) + LI(160) + LI(161) + ")", II[-Pc[95]].match(II[Pc[45]] + II[Pc[0]]))
        }
        return BI(Pc[104]) in IJ && hI(), KI
      }
    }

    function eJ() {
      eJ = function() {}
    }
    eJ(Qc = {}, ic = ["txfU|pUFBXv}&@;&d)", "u/Xe|!q#g0Wt^9.nSm+VR/T:?V", "<H)tCr:B7{iF1E*c`{F,|!>Jr1N5N}7OkY7(", ">V?]Z1ma:kfa2%.g[_z]}Ie!=`", "j_?YXMI8Lde1DX4!AR{&D.~zb$FJyhrl8/R&cL$`?3[!l7", "Jf+_|]k}vVrnB(kfh@,a48m`n{)[)", ".mU%2.:FQ#LRd[pcOxLiPL$Xx.M3,hB", '?V!,"hV5Y`<J335P<@cYh+w`[Fr+C9C|Rw,@FEm/uFP}0n9ODR:@3+Z7', "J;nbE=C", "eV9($SGj>k8~OG#@VfqYc~#}.$H~9GU@.f<PF", "m_28upv/H3J0=hyc=B=&t~)!,D_$^9", "HcSivjpWTR", "pR8b+e6uQQ@%z2!FFPBeInAu3H|p+w};", "c9IiG,(5d/YJ)", '@@T^+e)Jf`(XPh|5Z96{0=LPw"k~z%8g,dVo/%$)', "f/ztoSj}Ve+QOfJ&pLS,)Msc!#Bq}_@PbDTPIeI#hQ", "e/>(v{(zJX<Dl7B", "t:}vjwoP)1D+*!qc,gQ8pnb.q1|h^QK5Ah^o68DFY/.pGRQ@h9Ra", "FfZ~Cu[!1^", "FY[{gSF7;?*bEXC|f:Aax[d.)Q{J&LFdy/ewkeGF~R", "l{JG2,.u2$|}~%%@d#=b[qp8@Lip<%#@gQ0a1A=!2D5", "}:/t0S5MG{!9&7", "`@]i7AOF7##xMK?lzDSPoESrp3r5)", "kBReO2yuf.&})%mlA+>^SDbO}.[L=p5P", "P:^B+Mj}^.V{IoE}|&jOo=4}W`Ibs@!n*9_go!C", "xj)o23ku9", "qHAaW/_X}HbPEfC}+~tw73t83i1+&[D;", "tYwobIrXq#`fIQVl", "?_pwbb`PZHVB^S4guj9(qMbO8VT+lEI@7K!,_eB;S#", "dbcYv[:BFQz?jo!n?j:PWvwX:`^yxE#", '5Q&8TEku:/wL"f*P7/X&{1_)CVuwxE<l6Y2I)Wz!bd0d!GycEbXeEj+}?QPc)', "+hOe]S:}({+~6KDP?_9PKch7", "}P+I:r)!oLk5>Ez&sZtoJJl!#HsiS+wlQQeIMva)F/$hUfi!=BB8~3l)", "awqY]G_]^.R?H%_E5Pq^css.0XB[oq/Pu|8P6s]rjdAQ>+^&", '9w8a8,)i"`vI99v;', '3{vtFIE8M3@HH}Gg8/"tl:[1,$=5!7KEYY+e)AM=BUBVz%P?zde8^W#7', "*h8i!~$amLPIMpOP>:VY{Z^^*XkZ$Gp@.LVsl:C", "s+DwKugn_XH$lE~l@|uKo", '.{AbwwP`5d~)VAV`"c5s?/sc(XmeSE:}.cOewAAbyF7[n_NxSht~krC', "nB8UL.e!/?J1}9*y%dCvg!6jp1Kqa@>?p5woP2~P,FJ+j[af/:X8@", "zY*Bwl}bOF6,a@9OZYd&<Y1[[0{gdoePbH9", "AYWgEf95ND,^:Q5g[VW&{1rzu1_4qMozIY4w3uKn$?}?D5f5/:Zw?J4.,DBO)", ">{M^3+TDJXv&DJv&lV7YF/`z9", "k9JeK3N)+X=iH3(}ThcY;:48Y3[8*E+5", 'rf/{l]e[Q"IPl+^', "pZ|U6Ip#?QGpkoFc<d=@Jhu7", "8j(Gn=&JNH}", 'K"vB;+s#R1kFhL%&2L2eBb3W@R?BKl$@XuH^', "lxCBKh[[7{gHE2~`Sg}BMv|=Q0/", "fY*{@/C", "1~ia7DJPW.wp)", "V|GY*[rPK/9c&E%&sZ4e=IMab?arl@NPE/8U;{WDF{*1x@|@t#_~`SZ7", "n#s8ReA#W.#yZLv}FjEaH3Z8|^QH!q!F", "gjdP_3>!TRb)5K", "cPwo;2suq`EJ5MI@bZ+g[],P|HzLL.izSC", '_hcPyef!c`l8CQ"nPjDeKri)AV0U#Q(F$|w{WIxPh"j', "tPu&)he)}?]uTJ0g@|lI;fO7", "<:}V)3`)BeD5.J>F71c]Dl/)`{v", "lP^OG:Ausih$)y(&`1I@Ibg^W`f0(%`c:;hB~IC.930rbR&n)K*ww+5a9", "Bw)]o[@7kiu0:Lh@3xbt~/;#AXeweE_Fpci&LcnOPFb4I9Rj+{hY$GnF9", 'JhZ~Efm`"/TnQqylqhUob/@7', "ML#ae+E.jX~^5K", "A+VoE:|JOF5?42*PM5:PtsJ13Du}t9V@L:cP!sC", "fP]tsETuv35", "l#[KNso!bD;Ld[^@<@*KJnU}gHgcZ9I5d)", "y3T,zp+8$?QrH5fFhd[8>iC", "?3vYcpUnod;88L~&[B}O7%>z){5?V%Fg", "%:mUaDhFu$Nk)y!&1g2b_n^.A{zLfhcnqY>,0", "v9[~e1!PR0:iB2(5|x*8dI(zsQk$lECxLc1~q/*)", "RQPeNE9J[1YZ%QL?:Y|,EwVzHF", "Rfug,e@kEkI,@R^&cYPeW_j8w/mRr7B&l:XIwAw)KXN)~3Dnpd7", "{Y$U58?P?F;", "pLaOY.]/({}YsJwj&xXbg89`=.XrU@(&B{[B", "Uf&gx_c8,ZKXK_64YC", "B1U%P~{7", 'jDGismH!h#tJR2*4eH{a`/HXdV!0A_O},c6V"hI})3G"n_^', '4VVY+G=x7{L"xR^FQ)', "l/{&*/5!=kq$DfW4qL3iDcNanXhI}nU", "bB$%rDOWv/hg1Rg;j_n&ZY_a|^w~AKFgrHqYQSi=8{4r#_XouD9", "K3!tiiI.RF*1HK", "kL;okccFh1:5BMhcq+7", 'u?FoBn0[m"Qq|.,`@c7o|ZC^ld', "n_|bRE8pJX,bNh&OB1JG`L+#@H+,ny>?nPj~23nOOLbbf2O?nh7", "~Lw^gLhFHVCsE@_Ee{dPybKW?1@", "Jhi8Vr(zk/j~+55PZRI@1,+B@H^9u2:}zjdPoL1!8`wpTE}gc3,gE:C", "*?e~xEK;F3ng~KL;!:s&4/!!IHddWJ6gxH:Pj[O7", ".@c]G+[/^U^{LqU", 'w/:,CAjjY/OrT+gO|#]P@/2]O""+42&xrd<bDl=PM1&e6_(}', "^|%Vy/oi)FCVkL/zwYJUz]:#*d]KK9r@,Ynei%6p)/pMdL/zQ33i}", "PVJbSG&z3i.!{5~lk9Ttt84}3ZDZPy5g2H9,>%ZFzDhp++dcrC", "cYCvaG2]<R9{?y2n!bS(krJz!VuL)", "fxOe_3i)", 'lHQBc8xJi`ayeqm`hBCV3r*?w{a2;wgO";EK$W5PL$o', "b:bthld7", "`B18RIs#M#T(*RI5o{=b+bX5C0drRMV", "awIbZA(1TDdcM3/zmxNB", "L9VOd84pr1&dd97&{YRI{fK.PRKr)", "uDYPBJyW{.O.IQH}V1rVPjO}G#&IBfZc.D[g(3i!D$Hw4f;@X@Fo<Yy^kV;!)", "6m(eoL+OIi3$;X~&?t1wuZ0i|ZRf42[l", "NH:U(JP/<Z6kZSP?sD%Vj!*)", 'Nl)O!wkBed2"h9', "r+$U_M@8dX~Pr7", "Q#EKf:u#YVhK=nc?hY.^", "|j!,;pr1$L*nK9a", ".j7]F/e[8kv0)", "9QTtDrDb)1[I5Kuj69;o=v7FEXPJuRxcCV;%+nuj,F?r]9", "r5`Pv_1X)F{1}S.gpm~^lq*aTdz~kQ,oUt9", "Vb1gaGg#mLsK=}vnr&SP+i3O<L@JhLC;", "%YZYPp=XwQb>/f#d4YW~%eWcB`hg}_L;lVFtF", 'O:{grMv`v#oY5hRj+;){)%:O[1fJa_c?o3DVxE"O$d){75a}y{mbbDV)3$', "@P8Ukl|Jn{l8OwPxjYAGTsQa>VW/c(7xg)", "EV8U(h}8edRo>EtFBtY,(ignnk8", "O9E~?3b8", '"YE&,Md7', "|Vi0j>K8", 'i1V"T:*8', "Tk,!+]xZ", "m(z9GhQZ", "`O!ik8;", "=ilg.93>I", 'OTN#"505H', "1(@&[fL8I", ".sJ$1#HOdw;_V~6N0s(o~Ta", '.sJ$1#HO7PzLG0*vXS"yUH&@dw;_V~Q', '$l%=Z6]IJ.y?:~"PolBg~;#', "DcpkT_RB:=J1khe0CHp`k}/B_D=", "Y]9~jP|", "hRf0F/xa", ".o#e", "=YCqrX8", ",r)g+", "HVMN~e|o", "P@IJ(v8", "!(hPk!kA", "#V+I/MP8", "Lo:#8DD8", "e.n<g", ")zQi8DS^", "U}qEC6]^", "T4]=?", "[RLDF[1d", "@JN0c*og", "xH4D^&dd", "74GF=G&cmdL_8", "?9bkIzZH", "hw1CPo^H", ".TgLF", "Ip~rL.so", "paf4,epX", "tOz9g#.m", "S*=r[<Am", "@z$4L*Fm", "hK=^A!1i", "3_CR!uci", "_l=rn?nDj2WviUt", "`2(gl`hD5d~+&*>", "gM@a6rI+M(o/73t", '/P>@WY_MJq#(bE"', "~x%r9LhDB(Z*7Ut", 'Q~IJ7pTi{:[@*b"JdML^V$)+_y9H;D}wf;2|]8=s9y((;D1%CnD4}WO2FnDEm', "Bmb(z!p1>y,TGT^_mbe^`$3lP>lPqUb&);2|MW9Y^zUSbU7%Zb3uDY&,}($pX", "};2|gK91M(mF%U:_99t^Yse+`(*PAUcq49t^BT?+0GlPqUX1?;P4F*ilhaC5X", "NZA(~nz)", "4xGo/Y~)", "ss*xd9.&fe", "K9a|O/t", "YZuTHd%5S", "K9a|O/MA", "(OUu", "?lXJ1}Q&", "7Hj2;RJ`", "*iSg1y{&", "h<3Q[", "(iqhQqV}%y~!`", "|W*2:0y`", 'YX?Q"', "56r+|MT", "8gFbKt#&", "BpA+2$0&", "&3pVcsu7", "%b=Z", "[}fzi_+H", "SEjZ", "_DtUk$fos^Oy$WP$", "ub`ZN$;E6ABx!.lI", "@ys5I/R@.#734<kR", "bo`IY|K^z~,)q<(k", "7[9IwgzevJYYE5@", "m;#c<`ty", "<LKi~dbH", "+Yr+9$Np", "OAq|V", '_]")n5Sp', "+Yr+@w`M", '0l"de', "DwJ9%ySv%Nz", ',D".wjk&hHe', "nN/4s}44)Yy", "{]0D&gF{yb_", "2ENL#W;;T%N", "RYSM%SSIy_x", "8L;h<so/wjB", "O`)<!&hdHSP;H", "<W~lY(a)", "jF.h"]), eJ(Vc = function(...II) {
      eJ(II[Pc[12]] = Pc[1], II[-Pc[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], II[-Pc[13]] = Pc[18], II[Pc[0]] = []);
      try {
        eJ(II[-Pc[13]] = Object, II[Pc[0]][Pc[26]]("".__proto__.constructor.name))
      } catch (ic) {}
      II: for (II[Pc[14]] = Pc[1]; II[Pc[14]] < II[-Pc[15]][Pc[12]]; II[Pc[14]]++) try {
        for (II[-Pc[13]] = II[-Pc[15]][II[Pc[14]]](), II[-Pc[16]] = Pc[1]; II[-Pc[16]] < II[Pc[0]][Pc[12]]; II[-Pc[16]]++)
          if (typeof II[-Pc[13]][II[Pc[0]][II[-Pc[16]]]] === Pc[17]) continue II;
        return II[-Pc[13]]
      } catch (ic) {}
      return II[-Pc[13]] || this
    }() || {}, Ec = Vc.TextDecoder, xc = Vc.Uint8Array, Yc = Vc[Pc[106]], rc = Vc.String || String, Rc = Vc.Array || Array, qc = function(...II) {
      return eJ(II[Pc[12]] = Pc[1], II[-Pc[27]] = new Rc(Pc[70]), II[Pc[2]] = rc[Pc[24]] || rc.fromCharCode, II[-Pc[19]] = []),
        function(...LI) {
          for (eJ(LI[Pc[12]] = Pc[2], LI[Pc[21]] = Pc[18], LI[Pc[0]] = Pc[18], LI[Pc[20]] = LI[Pc[1]][Pc[12]], II[-Pc[19]][Pc[12]] = Pc[1]), LI[Pc[14]] = Pc[1]; LI[Pc[14]] < LI[Pc[20]];) eJ(LI[Pc[0]] = LI[Pc[1]][LI[Pc[14]]++], LI[Pc[0]] <= Pc[45] ? LI[Pc[21]] = LI[Pc[0]] : LI[Pc[0]] <= Pc[75] ? LI[Pc[21]] = (LI[Pc[0]] & Pc[71]) << Pc[23] | LI[Pc[1]][LI[Pc[14]]++] & Pc[22] : LI[Pc[0]] <= 239 ? LI[Pc[21]] = (LI[Pc[0]] & Pc[72]) << Pc[25] | (LI[Pc[1]][LI[Pc[14]]++] & Pc[22]) << Pc[23] | LI[Pc[1]][LI[Pc[14]]++] & Pc[22] : rc[Pc[24]] ? LI[Pc[21]] = (LI[Pc[0]] & Pc[7]) << Pc[73] | (LI[Pc[1]][LI[Pc[14]]++] & Pc[22]) << Pc[25] | (LI[Pc[1]][LI[Pc[14]]++] & Pc[22]) << Pc[23] | LI[Pc[1]][LI[Pc[14]]++] & Pc[22] : (LI[Pc[21]] = Pc[22], LI[Pc[14]] += Pc[4]), II[-Pc[19]][Pc[26]](II[-Pc[27]][LI[Pc[21]]] || (II[-Pc[27]][LI[Pc[21]]] = II[Pc[2]](LI[Pc[21]]))));
          return II[-Pc[19]].join("")
        }
    }()), eJ(tc = Object[bc(113)](Pc[86]), gc = void 0), [][Pc[12]] = Pc[1], bc(163) + Pc[96] in IJ && function(...II) {
      eJ(II[Pc[12]] = Pc[1], II[Pc[98]] = function(...II) {
        for (eJ(II[Pc[12]] = Pc[2], II[Pc[2]] = II[Pc[1]].length, II[-Pc[97]] = [], II[Pc[87]] = Pc[1], II[Pc[14]] = Pc[1], II[Pc[1]].sort(((II, LI) => II - LI))), II[Pc[42]] = Pc[1]; II[Pc[42]] < II[Pc[2]]; II[Pc[42]]++)
          if (!(II[Pc[42]] > Pc[1] && II[Pc[1]][II[Pc[42]]] === II[Pc[1]][II[Pc[42]] - Pc[2]]))
            for (eJ(II[Pc[87]] = II[Pc[42]] + Pc[2], II[Pc[14]] = II[Pc[2]] - Pc[2]); II[Pc[87]] < II[Pc[14]];)
              if (II[Pc[1]][II[Pc[42]]] + II[Pc[1]][II[Pc[87]]] + II[Pc[1]][II[Pc[14]]] < Pc[1]) II[Pc[87]]++;
              else if (II[Pc[1]][II[Pc[42]]] + II[Pc[1]][II[Pc[87]]] + II[Pc[1]][II[Pc[14]]] > Pc[1]) II[Pc[14]]--;
        else {
          for (II[-Pc[97]].push([II[Pc[1]][II[Pc[42]]], II[Pc[1]][II[Pc[87]]], II[Pc[1]][II[Pc[14]]]]); II[Pc[87]] < II[Pc[14]] && II[Pc[1]][II[Pc[87]]] === II[Pc[1]][II[Pc[87]] + Pc[2]];) II[Pc[87]]++;
          for (; II[Pc[87]] < II[Pc[14]] && II[Pc[1]][II[Pc[14]]] === II[Pc[1]][II[Pc[14]] - Pc[2]];) II[Pc[14]]--;
          eJ(II[Pc[87]]++, II[Pc[14]]--)
        }
        return II[-Pc[97]]
      }, console.log(II[Pc[98]]))
    }(), eJ(Zc = (...II) => {
      function LI(...II) {
        return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = function(...II) {
          for (eJ(II[Pc[12]] = Pc[2], II[Pc[101]] = 'T&mHraCEObk?ewRnxBv.)"_YF4y2jhlXK(6$%Z<Jp~1isV^cP},gNz>*IoDdf09uW/[SAM;tG7L53+q#Q@`U|{8!=:]', II[-Pc[99]] = "" + (II[Pc[1]] || ""), II[Pc[4]] = II[-Pc[99]].length, II[Pc[14]] = [], II[Pc[42]] = Pc[1], II[Pc[23]] = Pc[1], II[Pc[32]] = -Pc[2]), II[-Pc[100]] = Pc[1]; II[-Pc[100]] < II[Pc[4]]; II[-Pc[100]]++)
            if (II[Pc[40]] = II[Pc[101]].indexOf(II[-Pc[99]][II[-Pc[100]]]), II[Pc[40]] !== -Pc[2])
              if (II[Pc[32]] < Pc[1]) II[Pc[32]] = II[Pc[40]];
              else {
                eJ(II[Pc[32]] += II[Pc[40]] * Pc[31], II[Pc[42]] |= II[Pc[32]] << II[Pc[23]], II[Pc[23]] += (II[Pc[32]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                do {
                  eJ(II[Pc[14]].push(II[Pc[42]] & Pc[11]), II[Pc[42]] >>= Pc[3], II[Pc[23]] -= Pc[3])
                } while (II[Pc[23]] > Pc[7]);
                II[Pc[32]] = -Pc[2]
              } return II[Pc[32]] > -Pc[2] && II[Pc[14]].push((II[Pc[42]] | II[Pc[32]] << II[Pc[23]]) & Pc[11]), kc(II[Pc[14]])
        }(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
      }
      II[Pc[12]] = Pc[2];
      const eI = function(II) {
          var LI;
          return {
            meta: {
              ...II.meta,
              formatVersion: 9,
              variation: null !== (LI = II.meta.variation) && void 0 !== LI ? LI : null
            },
            initialChunks: II.initialChunks.map((II => ({
              chunkPos: II.chunkPos,
              rle: yc(II.rle),
              sharedBlockData: cc("sharedBlockData", II.sharedBlockData)
            }))),
            ticks: II.ticks.map(Mc),
            editState: II.editState
          }
        }(II[Pc[1]]),
        AI = sv(9);
      II[Pc[39]] = Pc[18];
      try {
        function KI(...II) {
          for (eJ(II[Pc[12]] = Pc[2], II[Pc[2]] = '2FJHmdtrVjfAMTYig<,BeKk!)"paxN&*5(./Ic$X`C7swOWESG8Z3v]h;0P[~n1+>Du4Q%?o9Rzly=q^L|6{U_:@#b}', II[Pc[0]] = "" + (II[Pc[1]] || ""), II[Pc[57]] = II[Pc[0]].length, II[Pc[38]] = [], II[Pc[42]] = Pc[1], II[Pc[102]] = Pc[1], II[Pc[7]] = -Pc[2]), II[Pc[53]] = Pc[1]; II[Pc[53]] < II[Pc[57]]; II[Pc[53]]++)
            if (II[-Pc[103]] = II[Pc[2]].indexOf(II[Pc[0]][II[Pc[53]]]), II[-Pc[103]] !== -Pc[2])
              if (II[Pc[7]] < Pc[1]) II[Pc[7]] = II[-Pc[103]];
              else {
                eJ(II[Pc[7]] += II[-Pc[103]] * Pc[31], II[Pc[42]] |= II[Pc[7]] << II[Pc[102]], II[Pc[102]] += (II[Pc[7]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                do {
                  eJ(II[Pc[38]].push(II[Pc[42]] & Pc[11]), II[Pc[42]] >>= Pc[3], II[Pc[102]] -= Pc[3])
                } while (II[Pc[102]] > Pc[7]);
                II[Pc[7]] = -Pc[2]
              } return II[Pc[7]] > -Pc[2] && II[Pc[38]].push((II[Pc[42]] | II[Pc[7]] << II[Pc[102]]) & Pc[11]), kc(II[Pc[38]])
        }

        function SI(...II) {
          return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = KI(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
        }
        II[Pc[39]] = AI[SI(164)](eI)
      } catch (tc) {
        function GI(...II) {
          for (eJ(II[Pc[12]] = Pc[2], II[Pc[104]] = 'tA.ICPSV)ugEDo>:LQ`iHv$~58}3h]TB2?W;1k(lU6^OJjre&mp9aMZYcfs7FGzX[#N0K+Rb<y%qd|wx/,4!"_=@*{n', II[Pc[0]] = "" + (II[Pc[1]] || ""), II[Pc[57]] = II[Pc[0]].length, II[Pc[36]] = [], II[Pc[51]] = Pc[1], II[Pc[33]] = Pc[1], II[Pc[7]] = -Pc[2]), II[Pc[53]] = Pc[1]; II[Pc[53]] < II[Pc[57]]; II[Pc[53]]++)
            if (II[-Pc[105]] = II[Pc[104]].indexOf(II[Pc[0]][II[Pc[53]]]), II[-Pc[105]] !== -Pc[2])
              if (II[Pc[7]] < Pc[1]) II[Pc[7]] = II[-Pc[105]];
              else {
                eJ(II[Pc[7]] += II[-Pc[105]] * Pc[31], II[Pc[51]] |= II[Pc[7]] << II[Pc[33]], II[Pc[33]] += (II[Pc[7]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                do {
                  eJ(II[Pc[36]].push(II[Pc[51]] & Pc[11]), II[Pc[51]] >>= Pc[3], II[Pc[33]] -= Pc[3])
                } while (II[Pc[33]] > Pc[7]);
                II[Pc[7]] = -Pc[2]
              } return II[Pc[7]] > -Pc[2] && II[Pc[36]].push((II[Pc[51]] | II[Pc[7]] << II[Pc[33]]) & Pc[11]), kc(II[Pc[36]])
        }

        function uI(II) {
          return typeof Qc[II] === Pc[17] ? Qc[II] = GI(ic[II]) : Qc[II]
        }
        throw eJ(console[uI(165)](eI), AI[uI(166)](eI, {
          [uI(167) + uI(168)](...II) {
            function LI(...II) {
              return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = function(...II) {
                for (eJ(II[Pc[12]] = Pc[2], II[Pc[2]] = 'F`&Iht#g+J5A[x:B_l@V.Ea)sM/CQ"OXwPH<|m01eT>;7zb}Y28W{L?jRDG=^6Sy(9~Krd$3viuno4qU!]%kfN*,cpZ', II[Pc[0]] = "" + (II[Pc[1]] || ""), II[Pc[4]] = II[Pc[0]].length, II[Pc[38]] = [], II[Pc[42]] = Pc[1], II[Pc[33]] = Pc[1], II[Pc[41]] = -Pc[2]), II[Pc[3]] = Pc[1]; II[Pc[3]] < II[Pc[4]]; II[Pc[3]]++)
                  if (II[Pc[50]] = II[Pc[2]].indexOf(II[Pc[0]][II[Pc[3]]]), II[Pc[50]] !== -Pc[2])
                    if (II[Pc[41]] < Pc[1]) II[Pc[41]] = II[Pc[50]];
                    else {
                      eJ(II[Pc[41]] += II[Pc[50]] * Pc[31], II[Pc[42]] |= II[Pc[41]] << II[Pc[33]], II[Pc[33]] += (II[Pc[41]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                      do {
                        eJ(II[Pc[38]].push(II[Pc[42]] & Pc[11]), II[Pc[42]] >>= Pc[3], II[Pc[33]] -= Pc[3])
                      } while (II[Pc[33]] > Pc[7]);
                      II[Pc[41]] = -Pc[2]
                    } return II[Pc[41]] > -Pc[2] && II[Pc[38]].push((II[Pc[42]] | II[Pc[41]] << II[Pc[33]]) & Pc[11]), kc(II[Pc[38]])
              }(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
            }
            return LI(Pc[19]) + Pc[39] in IJ && function(...II) {
              function LI() {}
              II[Pc[12]] = Pc[1], eJ(II[-Pc[21]] = function(II, eI) {
                var AI, XI, aI, KI, SI, fI = Pc[1];
                for (eJ(AI = Pc[1], XI = new LI(Pc[1]), aI = XI, KI = II, SI = eI); KI !== Pc[86] || SI !== Pc[86];) eJ(AI = (KI ? KI.val : Pc[1]) + (SI ? SI.val : Pc[1]) + fI, fI = Math.floor(AI / Pc[62]), aI.next = new LI(AI % Pc[62]), aI = aI.next, KI = KI ? KI.next : Pc[86], SI = SI ? SI.next : Pc[86]);
                return fI && (aI.next = new LI(fI)), XI.next
              }, console.log(II[-Pc[21]]))
            }(), gc = [II, {}], new LJ(LI(Pc[111]), LI(171) + LI(172), LI(173))[LI(174) + LI(Pc[113])]
          }
        })), tc
      }
      const XI = lv(9, II[Pc[39]]),
        aI = FH[Pc[106]][LI(176)](Pc[38]);
      return aI[LI(177) + LI(Pc[9]) + "E"](9), FH[Pc[106]].concat([aI, XI])
    }, jc = (...II) => {
      function LI(II) {
        return typeof Qc[II] === Pc[17] ? Qc[II] = function(...II) {
          for (eJ(II[Pc[12]] = Pc[2], II[Pc[2]] = 'sH[DUXEaZAcYoW(b6u^+vlp:7Fm)*@h%<,$IdM3RfG9w4"&JL}x`Ty2Nk>1g.rVS~!|j]O;i?z/=nqQtP_BCK#8e{05', II[Pc[0]] = "" + (II[Pc[1]] || ""), II[-Pc[87]] = II[Pc[0]].length, II[Pc[14]] = [], II[Pc[51]] = Pc[1], II[Pc[23]] = Pc[1], II[Pc[7]] = -Pc[2]), II[-Pc[107]] = Pc[1]; II[-Pc[107]] < II[-Pc[87]]; II[-Pc[107]]++)
            if (II[Pc[108]] = II[Pc[2]].indexOf(II[Pc[0]][II[-Pc[107]]]), II[Pc[108]] !== -Pc[2])
              if (II[Pc[7]] < Pc[1]) II[Pc[7]] = II[Pc[108]];
              else {
                eJ(II[Pc[7]] += II[Pc[108]] * Pc[31], II[Pc[51]] |= II[Pc[7]] << II[Pc[23]], II[Pc[23]] += (II[Pc[7]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                do {
                  eJ(II[Pc[14]].push(II[Pc[51]] & Pc[11]), II[Pc[51]] >>= Pc[3], II[Pc[23]] -= Pc[3])
                } while (II[Pc[23]] > Pc[7]);
                II[Pc[7]] = -Pc[2]
              } return II[Pc[7]] > -Pc[2] && II[Pc[14]].push((II[Pc[51]] | II[Pc[7]] << II[Pc[23]]) & Pc[11]), kc(II[Pc[14]])
        }(ic[II]) : Qc[II]
      }
      II[Pc[12]] = Pc[2];
      const eI = tv(II[Pc[1]]);
      if (eI[bc(179) + LI(180)]) {
        function AI(...II) {
          for (eJ(II[Pc[12]] = Pc[2], II[-Pc[65]] = '2")5v!{zuZh9#.$F;HKx3t]?4y&kwJpjcIR_L017E:%s@8(g|dbX~TVmDe^*afW+OY,qQC6GinP[Nl}o=B/S>Ar<`UM', II[Pc[28]] = "" + (II[Pc[1]] || ""), II[Pc[57]] = II[Pc[28]].length, II[Pc[38]] = [], II[Pc[51]] = Pc[1], II[Pc[23]] = Pc[1], II[Pc[7]] = -Pc[2]), II[Pc[3]] = Pc[1]; II[Pc[3]] < II[Pc[57]]; II[Pc[3]]++)
            if (II[-Pc[109]] = II[-Pc[65]].indexOf(II[Pc[28]][II[Pc[3]]]), II[-Pc[109]] !== -Pc[2])
              if (II[Pc[7]] < Pc[1]) II[Pc[7]] = II[-Pc[109]];
              else {
                eJ(II[Pc[7]] += II[-Pc[109]] * Pc[31], II[Pc[51]] |= II[Pc[7]] << II[Pc[23]], II[Pc[23]] += (II[Pc[7]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                do {
                  eJ(II[Pc[38]].push(II[Pc[51]] & Pc[11]), II[Pc[51]] >>= Pc[3], II[Pc[23]] -= Pc[3])
                } while (II[Pc[23]] > Pc[7]);
                II[Pc[7]] = -Pc[2]
              } return II[Pc[7]] > -Pc[2] && II[Pc[38]].push((II[Pc[51]] | II[Pc[7]] << II[Pc[23]]) & Pc[11]), kc(II[Pc[38]])
        }

        function XI(II) {
          return typeof Qc[II] === Pc[17] ? Qc[II] = AI(ic[II]) : Qc[II]
        }

        function aI(...II) {
          eJ(II[Pc[12]] = Pc[1], II[Pc[32]] = function(...II) {
            function eI(...II) {
              return II[Pc[12]] = Pc[0], KI(XI(SI(II[Pc[1]]), SI(II[Pc[2]])))
            }

            function AI(...II) {
              return II[Pc[12]] = Pc[4],
                function(...II) {
                  var LI, eI, AI, XI;
                  for (eJ(II[Pc[12]] = Pc[0], II[Pc[39]] = II[Pc[2]].length, II[Pc[20]] = Array()), II[Pc[38]] = Array(Math.ceil(II[Pc[1]].length / Pc[0])), LI = Pc[1]; LI < II[Pc[38]].length; LI++) II[Pc[38]][LI] = II[Pc[1]].charCodeAt(LI * Pc[0]) << Pc[3] | II[Pc[1]].charCodeAt(LI * Pc[0] + Pc[2]);
                  for (; II[Pc[38]].length > Pc[1];) {
                    for (eJ(XI = Array(), AI = Pc[1]), LI = Pc[1]; LI < II[Pc[38]].length; LI++) eJ(AI = (AI << Pc[115]) + II[Pc[38]][LI], eI = Math.floor(AI / II[Pc[39]]), AI -= eI * II[Pc[39]]), (XI.length > Pc[1] || eI > Pc[1]) && (XI[XI.length] = eI);
                    eJ(II[Pc[20]][II[Pc[20]].length] = AI, II[Pc[38]] = XI)
                  }
                  for (II[-Pc[121]] = "", LI = II[Pc[20]].length - Pc[2]; LI >= Pc[1]; LI--) II[-Pc[121]] += II[Pc[2]].charAt(II[Pc[20]][LI]);
                  for (II[Pc[42]] = Math.ceil(II[Pc[1]].length * Pc[3] / (Math.log(II[Pc[2]].length) / Math.log(Pc[0]))), LI = II[-Pc[121]].length; LI < II[Pc[42]]; LI++) II[-Pc[121]] = II[Pc[2]][Pc[1]] + II[-Pc[121]];
                  return II[-Pc[121]]
                }(XI(SI(II[Pc[1]]), SI(II[Pc[2]])), II[Pc[0]])
            }

            function XI(...II) {
              II[Pc[12]] = Pc[0], II[Pc[39]] = fI(II[Pc[1]]), II[Pc[39]].length > Pc[115] && (II[Pc[39]] = hI(II[Pc[39]], II[Pc[1]].length * Pc[3]));
              var LI = Array(Pc[115]),
                eI = Array(Pc[115]);
              for (II[-Pc[114]] = Pc[1]; II[-Pc[114]] < Pc[115]; II[-Pc[114]]++) eJ(LI[II[-Pc[114]]] = 909522486 ^ II[Pc[39]][II[-Pc[114]]], eI[II[-Pc[114]]] = 1549556828 ^ II[Pc[39]][II[-Pc[114]]]);
              return II[Pc[57]] = hI(LI.concat(fI(II[Pc[2]])), Pc[117] + II[Pc[2]].length * Pc[3]), GI(hI(eI.concat(II[Pc[57]]), oc(function(...II) {
                return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = function(...II) {
                  for (eJ(II[Pc[12]] = Pc[2], II[Pc[2]] = '8CyHUnxB2!c"#f6p$|jel^tDsqEZJ.{u+M@v5<TQ(rK%[>Rzd=A)OVw]Fi0:m`,X_~kb/W?;P&N*LI3SYGo491a7g}h', II[Pc[0]] = "" + (II[Pc[1]] || ""), II[Pc[57]] = II[Pc[0]].length, II[Pc[14]] = [], II[Pc[51]] = Pc[1], II[Pc[33]] = Pc[1], II[Pc[41]] = -Pc[2]), II[Pc[114]] = Pc[1]; II[Pc[114]] < II[Pc[57]]; II[Pc[114]]++)
                    if (II[Pc[50]] = II[Pc[2]].indexOf(II[Pc[0]][II[Pc[114]]]), II[Pc[50]] !== -Pc[2])
                      if (II[Pc[41]] < Pc[1]) II[Pc[41]] = II[Pc[50]];
                      else {
                        eJ(II[Pc[41]] += II[Pc[50]] * Pc[31], II[Pc[51]] |= II[Pc[41]] << II[Pc[33]], II[Pc[33]] += (II[Pc[41]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                        do {
                          eJ(II[Pc[14]].push(II[Pc[51]] & Pc[11]), II[Pc[51]] >>= Pc[3], II[Pc[33]] -= Pc[3])
                        } while (II[Pc[33]] > Pc[7]);
                        II[Pc[41]] = -Pc[2]
                      } return II[Pc[41]] > -Pc[2] && II[Pc[14]].push((II[Pc[51]] | II[Pc[41]] << II[Pc[33]]) & Pc[11]), kc(II[Pc[14]])
                }(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
              }(188) + Pc[116], Pc[117], 256)))
            }

            function aI(...eI) {
              function XI(...II) {
                return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = function(II) {
                  var LI, eI, AI, XI, aI, KI, SI;
                  for (eJ(LI = "" + (II || ""), eI = LI.length, AI = [], XI = Pc[1], aI = Pc[1], KI = -Pc[2]), SI = Pc[1]; SI < eI; SI++) {
                    var fI = 'JpMUsicjhqBAlt`S,V}uXmobQek+{D<0_f@I5%2vrNW3x$G(];E|gdHa:6*LT4!CnY/FwRK)Z8yP>~?9.&7["=z#^1O'.indexOf(LI[SI]);
                    if (fI !== -Pc[2])
                      if (KI < Pc[1]) KI = fI;
                      else {
                        eJ(KI += fI * Pc[31], XI |= KI << aI, aI += (KI & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                        do {
                          eJ(AI.push(XI & Pc[11]), XI >>= Pc[3], aI -= Pc[3])
                        } while (aI > Pc[7]);
                        KI = -Pc[2]
                      }
                  }
                  return KI > -Pc[2] && AI.push((XI | KI << aI) & Pc[11]), kc(AI)
                }(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
              }
              eI[Pc[12]] = Pc[2];
              try {
                II[Pc[39]]
              } catch (AI) {
                II[Pc[39]] = Pc[1]
              }
              for (eJ(eI[-Pc[114]] = II[Pc[39]] ? LI(189) + XI(Pc[91]) + XI(191) : XI(Pc[77]) + XI(193) + XI(194), eI[Pc[0]] = "", eI[Pc[4]] = Pc[18]), eI[Pc[38]] = Pc[1]; eI[Pc[38]] < eI[Pc[1]].length; eI[Pc[38]]++) eJ(eI[Pc[4]] = eI[Pc[1]].charCodeAt(eI[Pc[38]]), eI[Pc[0]] += eI[-Pc[114]].charAt(eI[Pc[4]] >>> Pc[38] & Pc[72]) + eI[-Pc[114]].charAt(eI[Pc[4]] & Pc[72]));
              return eI[Pc[0]]
            }

            function KI(...LI) {
              function eI(...II) {
                return II[Pc[12]] = Pc[2], typeof Qc[II[Pc[1]]] === Pc[17] ? Qc[II[Pc[1]]] = function(...II) {
                  for (eJ(II[Pc[12]] = Pc[2], II[Pc[119]] = '8&~[^9w=;]3<T:Han?b"oBQ*xFZhV.0DR#E@zAsUve(P7t/{y|614_LjdNI5Y}Xm>%ck`,!Oglu+KMWr$)fJS2CGiqp', II[-Pc[118]] = "" + (II[Pc[1]] || ""), II[-Pc[75]] = II[-Pc[118]].length, II[Pc[14]] = [], II[Pc[42]] = Pc[1], II[-Pc[48]] = Pc[1], II[Pc[41]] = -Pc[2]), II[Pc[3]] = Pc[1]; II[Pc[3]] < II[-Pc[75]]; II[Pc[3]]++)
                    if (II[Pc[120]] = II[Pc[119]].indexOf(II[-Pc[118]][II[Pc[3]]]), II[Pc[120]] !== -Pc[2])
                      if (II[Pc[41]] < Pc[1]) II[Pc[41]] = II[Pc[120]];
                      else {
                        eJ(II[Pc[41]] += II[Pc[120]] * Pc[31], II[Pc[42]] |= II[Pc[41]] << II[-Pc[48]], II[-Pc[48]] += (II[Pc[41]] & Pc[34]) > Pc[35] ? Pc[36] : Pc[37]);
                        do {
                          eJ(II[Pc[14]].push(II[Pc[42]] & Pc[11]), II[Pc[42]] >>= Pc[3], II[-Pc[48]] -= Pc[3])
                        } while (II[-Pc[48]] > Pc[7]);
                        II[Pc[41]] = -Pc[2]
                      } return II[Pc[41]] > -Pc[2] && II[Pc[14]].push((II[Pc[42]] | II[Pc[41]] << II[-Pc[48]]) & Pc[11]), kc(II[Pc[14]])
                }(ic[II[Pc[1]]]) : Qc[II[Pc[1]]]
              }
              LI[Pc[12]] = Pc[2];
              try {
                II[Pc[2]]
              } catch (AI) {
                II[Pc[2]] = ""
              }
              for (eJ(LI[Pc[39]] = eI(Pc[59]) + eI(196) + eI(197) + eI(198) + eI(Pc[69]) + eI(200) + eI(201) + "/", LI[Pc[0]] = "", LI[Pc[4]] = LI[Pc[1]].length), LI[Pc[38]] = Pc[1]; LI[Pc[38]] < LI[Pc[4]]; LI[Pc[38]] += Pc[4])
                for (LI[Pc[51]] = LI[Pc[1]].charCodeAt(LI[Pc[38]]) << Pc[115] | (LI[Pc[38]] + Pc[2] < LI[Pc[4]] ? LI[Pc[1]].charCodeAt(LI[Pc[38]] + Pc[2]) << Pc[3] : Pc[1]) | (LI[Pc[38]] + Pc[0] < LI[Pc[4]] ? LI[Pc[1]].charCodeAt(LI[Pc[38]] + Pc[0]) : Pc[1]), LI[Pc[23]] = Pc[1]; LI[Pc[23]] < Pc[38]; LI[Pc[23]]++) LI[Pc[38]] * Pc[3] + LI[Pc[23]] * Pc[23] > LI[Pc[1]].length * Pc[3] ? LI[Pc[0]] += II[Pc[2]] : LI[Pc[0]] += LI[Pc[39]].charAt(LI[Pc[51]] >>> Pc[23] * (Pc[4] - LI[Pc[23]]) & Pc[22]);
              return LI[Pc[0]]
            }

            function SI(...II) {
              var LI, eI;
              for (eJ(II[Pc[12]] = Pc[2], II[Pc[2]] = "", II[Pc[0]] = -Pc[2]); ++II[Pc[0]] < II[Pc[1]].length;) eJ(LI = II[Pc[1]].charCodeAt(II[Pc[0]]), eI = II[Pc[0]] + Pc[2] < II[Pc[1]].length ? II[Pc[1]].charCodeAt(II[Pc[0]] + Pc[2]) : Pc[1]), Pc[63] <= LI && LI <= Pc[122] && Pc[64] <= eI && eI <= Pc[123] && eJ(LI = Pc[61] + ((LI & Pc[58]) << Pc[62]) + (eI & Pc[58]), II[Pc[0]]++), LI <= Pc[45] ? II[Pc[2]] += String.fromCharCode(LI) : LI <= 2047 ? II[Pc[2]] += String.fromCharCode(Pc[77] | LI >>> Pc[23] & Pc[71], Pc[70] | LI & Pc[22]) : LI <= Pc[124] ? II[Pc[2]] += String.fromCharCode(Pc[82] | LI >>> Pc[25] & Pc[72], Pc[70] | LI >>> Pc[23] & Pc[22], Pc[70] | LI & Pc[22]) : LI <= 2097151 && (II[Pc[2]] += String.fromCharCode(Pc[84] | LI >>> Pc[73] & Pc[7], Pc[70] | LI >>> Pc[25] & Pc[22], Pc[70] | LI >>> Pc[23] & Pc[22], Pc[70] | LI & Pc[22]));
              return II[Pc[2]]
            }

            function fI(...II) {
              for (eJ(II[Pc[12]] = Pc[2], II[Pc[39]] = Array(II[Pc[1]].length >> Pc[0])), II[Pc[72]] = Pc[1]; II[Pc[72]] < II[Pc[39]].length; II[Pc[72]]++) II[Pc[39]][II[Pc[72]]] = Pc[1];
              for (II[Pc[72]] = Pc[1]; II[Pc[72]] < II[Pc[1]].length * Pc[3]; II[Pc[72]] += Pc[3]) II[Pc[39]][II[Pc[72]] >> Pc[51]] |= (II[Pc[1]].charCodeAt(II[Pc[72]] / Pc[3]) & Pc[11]) << Pc[126] - II[Pc[72]] % Pc[125];
              return II[Pc[39]]
            }

            function GI(...II) {
              for (eJ(II[Pc[12]] = Pc[2], II[Pc[2]] = ""), II[Pc[28]] = Pc[1]; II[Pc[28]] < II[Pc[1]].length * Pc[125]; II[Pc[28]] += Pc[3]) II[Pc[2]] += String.fromCharCode(II[Pc[1]][II[Pc[28]] >> Pc[51]] >>> Pc[126] - II[Pc[28]] % Pc[125] & Pc[11]);
              return II[Pc[2]]
            }

            function uI(...II) {
              return II[Pc[12]] = Pc[0], II[Pc[1]] >>> II[Pc[2]] | II[Pc[1]] << Pc[125] - II[Pc[2]]
            }

            function yI(...II) {
              return II[Pc[12]] = Pc[0], II[Pc[1]] >>> II[Pc[2]]
            }

            function TI(...II) {
              return II[Pc[12]] = Pc[4], II[Pc[1]] & II[Pc[2]] ^ ~II[Pc[1]] & II[Pc[0]]
            }

            function HI(...II) {
              return II[Pc[12]] = Pc[4], II[Pc[1]] & II[Pc[2]] ^ II[Pc[1]] & II[Pc[0]] ^ II[Pc[2]] & II[Pc[0]]
            }

            function vI(...II) {
              return II[Pc[12]] = Pc[2], uI(II[Pc[1]], Pc[0]) ^ uI(II[Pc[1]], Pc[36]) ^ uI(II[Pc[1]], 22)
            }

            function cI(...II) {
              return II[Pc[12]] = Pc[2], uI(II[Pc[1]], Pc[23]) ^ uI(II[Pc[1]], 11) ^ uI(II[Pc[1]], 25)
            }

            function JI(...II) {
              return II[Pc[12]] = Pc[2], uI(II[Pc[1]], Pc[7]) ^ uI(II[Pc[1]], Pc[73]) ^ yI(II[Pc[1]], Pc[4])
            }

            function BI(...II) {
              return II[Pc[12]] = Pc[2], uI(II[Pc[1]], Pc[8]) ^ uI(II[Pc[1]], Pc[127]) ^ yI(II[Pc[1]], Pc[62])
            }

            function hI(...LI) {
              var eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, hI, zI;
              for (eJ(LI[Pc[12]] = Pc[0], LI[Pc[39]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), LI[Pc[28]] = new Array(Pc[44])), eJ(LI[Pc[1]][LI[Pc[2]] >> Pc[51]] |= Pc[70] << Pc[126] - LI[Pc[2]] % Pc[125], LI[Pc[1]][(LI[Pc[2]] + Pc[44] >> Pc[50] << Pc[38]) + Pc[72]] = LI[Pc[2]]), uI = Pc[1]; uI < LI[Pc[1]].length; uI += Pc[115]) {
                for (eJ(eI = LI[Pc[39]][Pc[1]], AI = LI[Pc[39]][Pc[2]], XI = LI[Pc[39]][Pc[0]], aI = LI[Pc[39]][Pc[4]], KI = LI[Pc[39]][Pc[38]], SI = LI[Pc[39]][Pc[51]], fI = LI[Pc[39]][Pc[23]], GI = LI[Pc[39]][Pc[7]]), yI = Pc[1]; yI < Pc[44]; yI++) eJ(yI < Pc[115] ? LI[Pc[28]][yI] = LI[Pc[1]][yI + uI] : LI[Pc[28]][yI] = pI(pI(pI(BI(LI[Pc[28]][yI - Pc[0]]), LI[Pc[28]][yI - Pc[7]]), JI(LI[Pc[28]][yI - Pc[72]])), LI[Pc[28]][yI - Pc[115]]), hI = pI(pI(pI(pI(GI, cI(KI)), TI(KI, SI, fI)), II[Pc[0]][yI]), LI[Pc[28]][yI]), zI = pI(vI(eI), HI(eI, AI, XI)), GI = fI, fI = SI, SI = KI, KI = pI(aI, hI), aI = XI, XI = AI, AI = eI, eI = pI(hI, zI));
                eJ(LI[Pc[39]][Pc[1]] = pI(eI, LI[Pc[39]][Pc[1]]), LI[Pc[39]][Pc[2]] = pI(AI, LI[Pc[39]][Pc[2]]), LI[Pc[39]][Pc[0]] = pI(XI, LI[Pc[39]][Pc[0]]), LI[Pc[39]][Pc[4]] = pI(aI, LI[Pc[39]][Pc[4]]), LI[Pc[39]][Pc[38]] = pI(KI, LI[Pc[39]][Pc[38]]), LI[Pc[39]][Pc[51]] = pI(SI, LI[Pc[39]][Pc[51]]), LI[Pc[39]][Pc[23]] = pI(fI, LI[Pc[39]][Pc[23]]), LI[Pc[39]][Pc[7]] = pI(GI, LI[Pc[39]][Pc[7]]))
              }
              return LI[Pc[39]]
            }

            function pI(II, LI) {
              var eI = (II & Pc[124]) + (LI & Pc[124]);
              return (II >> Pc[115]) + (LI >> Pc[115]) + (eI >> Pc[115]) << Pc[115] | eI & Pc[124]
            }
            return eJ(II[Pc[12]] = Pc[1], II[Pc[39]] = Pc[1], II[Pc[2]] = ""), II[Pc[0]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
              hex: function(II) {
                return aI(function(...II) {
                  return II[Pc[12]] = Pc[2], GI(hI(fI(II[Pc[1]]), II[Pc[1]].length * Pc[3]))
                }(SI(II)))
              },
              b64: eI,
              any: AI,
              hex_hmac: function(...II) {
                return II[Pc[12]] = Pc[0], aI(XI(SI(II[Pc[1]]), SI(II[Pc[2]])))
              },
              b64_hmac: eI,
              any_hmac: AI
            }
          }(), console.log(II[Pc[32]]))
        }
        return LI(181) in IJ && aI(),
          function(II) {
            var LI, eI, AI, XI, aI;
            const KI = null === (LI = II.meta) || void 0 === LI ? void 0 : LI.formatVersion;
            if (!(0, qv.g)(KI)) throw new Error(`Unsupported recording format version: ${KI}`);
            if (!Array.isArray(II.initialChunks) || !Array.isArray(II.ticks)) throw new Error("Recording is missing initialChunks or ticks");
            for (const fI of II.ticks)
              if (!Array.isArray(fI.structuralEvents) || !Array.isArray(fI.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
            const SI = {
              ...II.meta
            };
            return SI.formatVersion = 9, (0, yL.G)(SI.variation) && delete SI.variation, {
              meta: SI,
              initialChunks: II.initialChunks.map((II => {
                var LI;
                return {
                  chunkPos: II.chunkPos,
                  rle: Tc(II.rle),
                  sharedBlockData: null !== (LI = Jc("sharedBlockData", II.sharedBlockData)) && void 0 !== LI ? LI : []
                }
              })),
              ticks: II.ticks.map(Nc),
              editState: {
                cameraKeyframes: null !== (eI = null === (AI = II.editState) || void 0 === AI ? void 0 : AI.cameraKeyframes) && void 0 !== eI ? eI : [],
                playbackMark: null !== (XI = null === (aI = II.editState) || void 0 === aI ? void 0 : aI.playbackMark) && void 0 !== XI ? XI : null
              }
            }
          }(sv(eI[Pc[128]])[LI(202)](eI[XI(203) + XI(204)]))
      }
      throw new Ac(eI[Pc[128]])
    });
    var AJ = eI(844);
    const XJ = {
      description: "Bloxd Replay",
      accept: {
        [sH.g]: sH.d
      }
    };

    function aJ() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, AJ.c)()
    }

    function KJ(II) {
      return II instanceof DOMException && "AbortError" === II.name
    }
    async function SJ(II) {
      if (II && await async function(II) {
          const LI = {
            mode: "readwrite"
          };
          return "granted" === await II.queryPermission(LI) || "granted" === await II.requestPermission(LI)
        }(II)) return II;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, sH.o)(),
          types: [XJ]
        })
      } catch (LI) {
        if (KJ(LI)) return null;
        throw LI
      }
    }
    async function fJ(II, LI) {
      const eI = await II.createWritable();
      await eI.write(new Blob([LI], {
        type: sH.g
      })), await eI.close()
    }
    var GJ = eI(9938);
    let uJ = !1;
    async function yJ(II, LI) {
      var eI, AI;
      const {
        files: XI
      } = LI, aI = XI.replayKey();
      if (null === aI) return "none";
      if (uJ) throw new Error(GJ.b.saveBusy.text);
      const KI = null !== (eI = null === (AI = XI.saveRefusal) || void 0 === AI ? void 0 : AI.call(XI)) && void 0 !== eI ? eI : null;
      if (null !== KI) throw new Error(KI);
      if (!LI.pickerSupported() && !LI.downloadSupported()) throw new Error(GJ.b.appCantSave.text);
      uJ = !0;
      try {
        return await async function(II, LI, eI) {
          const {
            files: AI
          } = LI, XI = () => AI.replayKey() === eI, aI = (II, LI) => {
            XI() && AI.markSaved(II, LI)
          };
          let KI = null;
          if (LI.pickerSupported()) {
            try {
              if (KI = await LI.chooseFile(II ? null : AI.fileHandle()), null === KI) return "VL"
            } catch (fI) {
              LI.onFallback(fI)
            }
            if (!XI()) throw new Error(GJ.b.saveClosed.text)
          }
          const SI = await AI.encode();
          if (null === SI) {
            if (null !== KI) throw new Error(GJ.b.saveClosed.text);
            return "none"
          }
          if (null !== KI) try {
            return await LI.write(KI, SI), aI(KI), "written"
          } catch (fI) {
            LI.onFallback(fI)
          }
          return aI(null, LI.download(SI)), "downloaded"
        }(II, LI, aI)
      } finally {
        uJ = !1
      }
    }
    var TJ = eI(42675),
      HJ = eI(9930);
    const vJ = [1, 2, 4, 8, 16, 32, 64];

    function cJ(II, LI) {
      return Math.max(0, Math.min(II, LI))
    }

    function JJ(II, LI, eI) {
      return eI <= LI ? 0 : (II - LI) / (eI - LI) * 100
    }

    function BJ(II, LI, eI) {
      const AI = eI - LI;
      return Math.round(LI + II / 100 * AI)
    }

    function hJ(II, LI) {
      const eI = Math.floor(II / LI / 60),
        AI = Math.floor(II / LI % 60),
        XI = II % LI;
      return `${eI.toString().padStart(2,"0")}:${AI.toString().padStart(2,"0")}:${XI.toString().padStart(2,"0")}`
    }

    function pJ(II) {
      return Number.isInteger(II) || vJ.includes(II) ? `${Math.round(II)}\xd7` : `${II.toFixed(1)}\xd7`
    }

    function zJ(II, LI) {
      const eI = vJ.indexOf(II);
      if (-1 !== eI) return "in" === LI ? vJ[Math.min(eI + 1, vJ.length - 1)] : vJ[Math.max(eI - 1, 0)];
      if ("in" === LI) {
        for (const LI of vJ)
          if (LI >= II) return LI;
        return II
      }
      for (let AI = vJ.length - 1; AI >= 0; AI--)
        if (vJ[AI] <= II) return vJ[AI];
      return vJ[0]
    }

    function dJ(II, LI) {
      const eI = LI.getBoundingClientRect();
      if (eI.width <= 0) return 0;
      const AI = (II - eI.left) / eI.width * 100;
      return Math.max(0, Math.min(100, AI))
    }

    function CJ(II, LI) {
      return LI <= 0 ? 0 : II / LI * 100
    }

    function wJ(II, LI, eI) {
      const AI = [];
      let XI = Math.ceil(II / eI) * eI;
      for (; XI <= LI;) AI.push(XI), XI += eI;
      return AI
    }

    function mJ(II, LI) {
      return null !== II && null !== LI && II.inTick === LI.inTick && II.outTick === LI.outTick
    }
    var UJ = eI(42683);
    const sJ = [{
        label: "Linear",
        easing: UJ.i
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: UJ.g
      }, {
        label: "Ease Out",
        easing: UJ.h
      }, {
        label: "Ease In Out",
        easing: UJ.e
      }],
      WJ = 200,
      FJ = 150;

    function lJ(II) {
      const LI = II => Number(II.toFixed(3)).toString();
      return `cubic-bezier(${LI(II[0])}, ${LI(II[1])}, ${LI(II[2])}, ${LI(II[3])})`
    }

    function nJ(II, LI) {
      return {
        cx: 25 + II * FJ,
        cy: 25 + (1 - LI) * FJ
      }
    }

    function DJ(II, LI, eI) {
      const AI = II - eI.left,
        XI = LI - eI.top;
      return {
        x: YI.d.clamp((AI - 25) / FJ, 0, 1),
        y: YI.d.clamp(1 - (XI - 25) / FJ, -1, 2)
      }
    }

    function OJ(II, LI, eI, AI, XI) {
      return {
        x: (0, UJ.o)(II, eI, XI),
        y: (0, UJ.o)(LI, AI, XI)
      }
    }
    const MJ = (0, aI.memo)((function(II) {
        let {
          value: LI,
          onChange: eI
        } = II;
        const AI = (0, aI.useRef)(null),
          XI = (0, aI.useRef)(null),
          [KI, SI] = (0, aI.useState)(null),
          fI = (0, aI.useCallback)((() => {
            const II = AI.current;
            if (!II) return;
            const eI = II.getContext("2d");
            if (!eI) return;
            const XI = window.devicePixelRatio || 1;
            II.width = WJ * XI, II.height = WJ * XI, eI.setTransform(XI, 0, 0, XI, 0, 0), eI.clearRect(0, 0, WJ, WJ), eI.fillStyle = "rgba(38, 52, 93, 0.85)", eI.fillRect(0, 0, WJ, WJ), eI.beginPath();
            const aI = nJ(0, 0),
              SI = nJ(1, 1);
            eI.moveTo(aI.cx, aI.cy), eI.lineTo(SI.cx, SI.cy), eI.strokeStyle = "rgba(164, 164, 164, 0.35)", eI.setLineDash([3, 3]), eI.stroke(), eI.setLineDash([]);
            const [fI, GI, uI, yI] = LI, TI = nJ(fI, GI), HI = nJ(uI, yI);
            eI.strokeStyle = "rgba(252, 211, 115, 0.55)", eI.lineWidth = 1.5, eI.beginPath(), eI.moveTo(aI.cx, aI.cy), eI.lineTo(TI.cx, TI.cy), eI.moveTo(SI.cx, SI.cy), eI.lineTo(HI.cx, HI.cy), eI.stroke(), eI.strokeStyle = "#fcd373", eI.lineWidth = 2, eI.beginPath();
            for (let LI = 0; LI <= 50; LI++) {
              const II = OJ(fI, GI, uI, yI, LI / 50),
                AI = nJ(II.x, II.y);
              0 === LI ? eI.moveTo(AI.cx, AI.cy) : eI.lineTo(AI.cx, AI.cy)
            }
            eI.stroke();
            const vI = (II, LI, AI) => {
              eI.beginPath(), eI.arc(II, LI, AI ? 6 : 5, 0, 2 * Math.PI), eI.fillStyle = AI ? "#ffb914" : "#fcd373", eI.fill(), eI.strokeStyle = "#1a1f2e", eI.lineWidth = 1.5, eI.stroke()
            };
            vI(TI.cx, TI.cy, "p1" === KI), vI(HI.cx, HI.cy, "p2" === KI)
          }), [KI, LI]);
        (0, aI.useEffect)((() => {
          fI()
        }), [fI]);
        const GI = (0, aI.useCallback)(((II, aI) => {
            const KI = AI.current,
              SI = XI.current;
            if (!KI || !SI) return;
            const fI = KI.getBoundingClientRect(),
              {
                x: GI,
                y: uI
              } = DJ(II, aI, fI);
            eI("p1" === SI ? [GI, uI, LI[2], LI[3]] : [LI[0], LI[1], GI, uI])
          }), [eI, LI]),
          uI = (0, aI.useCallback)((II => {
            const eI = AI.current;
            if (!eI) return;
            const aI = eI.getBoundingClientRect();
            let {
              x: KI,
              y: fI
            } = DJ(II.clientX, II.clientY, aI);
            KI = YI.d.clamp(KI, 0, 1), fI = YI.d.clamp(fI, 0, 1);
            const [uI, yI, TI, HI] = LI.map((II => YI.d.clamp(II, 0, 1))), vI = Math.hypot(KI - uI, fI - yI), cI = Math.hypot(KI - TI, fI - HI), JI = vI <= cI ? "p1" : "p2";
            ("p1" === JI ? vI : cI) > .12 || (XI.current = JI, SI(JI), eI.setPointerCapture(II.pointerId), GI(II.clientX, II.clientY))
          }), [GI, LI]),
          TI = (0, aI.useCallback)((II => {
            XI.current && GI(II.clientX, II.clientY)
          }), [GI]),
          HI = (0, aI.useCallback)((II => {
            XI.current = null, SI(null), II.currentTarget.hasPointerCapture(II.pointerId) && II.currentTarget.releasePointerCapture(II.pointerId)
          }), []);
        return (0, yI.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, yI.jsx)("canvas", {
            ref: AI,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: WJ,
              height: WJ
            },
            onPointerDown: uI,
            onPointerMove: TI,
            onPointerUp: HI,
            onPointerCancel: HI
          }), (0, yI.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: lJ(LI)
          })]
        })
      })),
      NJ = 12;

    function ZJ(II) {
      return {
        left: II.left + II.width / 2,
        top: II.top - 8
      }
    }

    function jJ(II, LI) {
      const [eI, AI] = (0, aI.useState)(null);
      return (0, aI.useLayoutEffect)((() => {
        const eI = II.current;
        if (!eI) return;
        const {
          width: XI,
          height: aI
        } = eI.getBoundingClientRect();
        AI(function(II, LI, eI) {
          const AI = window.innerWidth,
            XI = window.innerHeight,
            aI = LI / 2;
          let KI = II.left + II.width / 2;
          KI = Math.max(NJ + aI, Math.min(KI, AI - NJ - aI));
          const SI = II.top - 8 - NJ,
            fI = XI - II.bottom - 8 - NJ,
            GI = SI < eI && fI >= SI;
          let uI;
          GI ? (uI = II.bottom + 8, uI + eI > XI - NJ && (uI = XI - NJ - eI), uI = Math.max(NJ, uI)) : (uI = II.top - 8, uI - eI < NJ && (uI = NJ + eI));
          return {
            left: KI,
            top: uI,
            placeBelow: GI
          }
        }(LI, XI, aI))
      }), [LI, II]), eI
    }

    function QJ(II, LI, eI) {
      (0, aI.useEffect)((() => (0, NG.d)("pointerdown", (AI => {
        var XI, aI;
        const KI = AI.target;
        KI instanceof Node && (null !== (XI = II.current) && void 0 !== XI && XI.contains(KI) || null !== eI && void 0 !== eI && null !== (aI = eI.current) && void 0 !== aI && aI.contains(KI) || (0, Ke.o)(KI) || LI())
      }))), [eI, LI, II])
    }

    function iJ(II) {
      let {
        label: LI,
        value: eI,
        onChange: AI
      } = II;
      return (0, yI.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, yI.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: LI
        }), (0, yI.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((II, LI) => (0, yI.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, yI.jsx)("span", {
              children: II
            }), (0, yI.jsx)("input", {
              type: "number",
              step: "any",
              value: eI[LI],
              onChange: II => {
                const XI = Number.parseFloat(II.target.value);
                if (Number.isNaN(XI)) return;
                const aI = [eI[0], eI[1], eI[2]];
                aI[LI] = XI, AI(aI)
              }
            })]
          }, II)))
        })]
      })
    }
    const VJ = (0, aI.memo)((function(II) {
        var LI, eI, AI;
        let {
          keyframe: XI,
          anchor: KI,
          hasOutgoingSegment: fI,
          onClose: GI,
          onApply: uI,
          onDelete: TI,
          onUseCurrentCamera: HI
        } = II;
        const vI = (0, aI.useRef)(null),
          cI = jJ(vI, KI.rect),
          [JI, BI] = (0, aI.useState)((() => [XI.position[0], XI.position[1], XI.position[2]])),
          [hI, pI] = (0, aI.useState)((() => [XI.direction[0], XI.direction[1], XI.direction[2]])),
          [zI, dI] = (0, aI.useState)((() => XI.easing));
        (0, aI.useEffect)((() => {
          BI([XI.position[0], XI.position[1], XI.position[2]]), pI([XI.direction[0], XI.direction[1], XI.direction[2]]), dI(XI.easing)
        }), [XI]), QJ(vI, GI);
        const CI = (0, aI.useCallback)((() => {
            uI({
              gy: XI.gy,
              position: JI,
              direction: hI,
              easing: zI
            }), GI()
          }), [hI, zI, XI.gy, uI, GI, JI]),
          wI = (0, aI.useCallback)((() => {
            TI(XI.gy), GI()
          }), [XI.gy, TI, GI]),
          mI = (0, aI.useCallback)((() => {
            const II = HI();
            II && (BI([II.position[0], II.position[1], II.position[2]]), pI([II.direction[0], II.direction[1], II.direction[2]]))
          }), [HI]),
          UI = ZJ(KI.rect);
        return (0, yI.jsxs)(CX.b, {
          level: 3,
          ref: vI,
          className: SI()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (LI = null === cI || void 0 === cI ? void 0 : cI.placeBelow) && void 0 !== LI && LI,
            Positioned: null !== cI
          }),
          style: {
            left: `${null!==(eI=null===cI||void 0===cI?void 0:cI.left)&&void 0!==eI?eI:UI.left}px`,
            top: `${null!==(AI=null===cI||void 0===cI?void 0:cI.top)&&void 0!==AI?AI:UI.top}px`
          },
          onPointerDown: II => {
            II.stopPropagation()
          },
          children: [(0, yI.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, yI.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, yI.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", KI.gy]
            })]
          }), (0, yI.jsx)(iJ, {
            label: "Position",
            value: JI,
            onChange: BI
          }), (0, yI.jsx)(iJ, {
            label: "Direction",
            value: hI,
            onChange: pI
          }), fI && (0, yI.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, yI.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, yI.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: sJ.map((II => {
                const LI = (eI = zI, AI = II.easing, eI[0] === AI[0] && eI[1] === AI[1] && eI[2] === AI[2] && eI[3] === AI[3]);
                var eI, AI;
                return (0, yI.jsx)(mX.W, {
                  className: SI()("ReplayKeyframePopoverPreset", {
                    Active: LI
                  }),
                  onClick: () => {
                    dI(II.easing)
                  },
                  children: II.label
                }, II.label)
              }))
            }), (0, yI.jsx)(MJ, {
              value: zI,
              onChange: dI
            })]
          }), (0, yI.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, yI.jsx)(mX.f, {
              className: "ReplayViewerCompactButton",
              onClick: mI,
              children: "Use current view"
            }), (0, yI.jsx)(mX.k, {
              className: "ReplayViewerCompactButton",
              onClick: CI,
              children: "Apply"
            }), (0, yI.jsx)(mX.N, {
              className: "ReplayViewerCompactButton",
              onClick: wI,
              children: "Delete"
            })]
          })]
        })
      })),
      EJ = (0, aI.memo)((function(II) {
        var LI, eI, AI;
        let {
          anchor: XI,
          hasPlaybackMark: KI,
          onClose: fI,
          onMark: GI,
          onZoom: uI,
          onCrop: TI,
          onDeleteKeyframes: HI,
          onClearMark: vI
        } = II;
        const cI = (0, aI.useRef)(null),
          JI = jJ(cI, XI.rect),
          BI = ZJ(XI.rect),
          hI = {
            startTick: XI.startTick,
            endTick: XI.endTick
          },
          pI = XI.endTick > XI.startTick;
        return QJ(cI, fI), (0, yI.jsx)(CX.b, {
          level: 3,
          ref: cI,
          className: SI()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (LI = null === JI || void 0 === JI ? void 0 : JI.placeBelow) && void 0 !== LI && LI,
            Positioned: null !== JI
          }),
          style: {
            left: `${null!==(eI=null===JI||void 0===JI?void 0:JI.left)&&void 0!==eI?eI:BI.left}px`,
            top: `${null!==(AI=null===JI||void 0===JI?void 0:JI.top)&&void 0!==AI?AI:BI.top}px`
          },
          onPointerDown: II => {
            II.stopPropagation()
          },
          children: (0, yI.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, yI.jsx)(mX.k, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                GI(hI)
              },
              disabled: !pI,
              children: (0, yI.jsx)("span", {
                children: " Play range "
              })
            }), (0, yI.jsx)(mX.f, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                uI(hI)
              },
              children: (0, yI.jsx)("span", {
                children: " Zoom "
              })
            }), (0, yI.jsx)(mX.W, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                TI(hI)
              },
              disabled: !pI,
              children: (0, yI.jsx)("span", {
                children: " Crop "
              })
            }), (0, yI.jsx)(mX.W, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                HI(hI)
              },
              children: (0, yI.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), KI && (0, yI.jsx)(mX.W, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                vI()
              },
              children: (0, yI.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var xJ = eI(4953);

    function YJ(II) {
      II.stopPropagation()
    }

    function rJ(II) {
      let {
        cluster: LI,
        zT: eI,
        onSeek: AI
      } = II;
      const [XI] = LI.markers, aI = LI.markers.length, KI = LI.markers.every((II => II.tone === XI.tone));
      return (0, yI.jsx)(Lf.c, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, yI.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: LI.markers.map(((II, LI) => (0, yI.jsxs)("div", {
            children: [(0, yI.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: hJ(II.gy, eI)
            }), " ", II.label]
          }, LI)))
        }),
        children: (0, yI.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": KI ? XI.tone : "neutral",
          style: {
            left: `${LI.left}%`
          },
          onPointerDown: YJ,
          onClick: () => {
            AI(XI.gy)
          },
          "aria-label": 1 === aI ? XI.label : `${aI} moments, the first: ${XI.label}`,
          children: 1 === aI ? (0, yI.jsx)(NI.d, {
            name: XI.icon
          }) : aI
        })
      })
    }
    const RJ = (0, aI.memo)((function(II) {
        let {
          moments: LI,
          viewStart: eI,
          viewEnd: AI,
          zT: XI,
          onSeekMoment: KI
        } = II;
        const SI = (0, aI.useRef)(null),
          [fI, GI] = (0, aI.useState)({
            track: 0,
            marker: 0
          });
        (0, aI.useEffect)((() => {
          const II = SI.current,
            LI = () => {
              GI({
                track: II.clientWidth,
                marker: parseFloat(getComputedStyle(II).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            eI = new ResizeObserver(LI);
          eI.observe(II), window.addEventListener("resize", LI);
          const AI = window.matchMedia("(pointer: coarse)");
          return AI.addEventListener("change", LI), () => {
            eI.disconnect(), window.removeEventListener("resize", LI), AI.removeEventListener("change", LI)
          }
        }), []);
        const uI = (0, aI.useMemo)((() => fI.track > 0 ? function(II, LI, eI, AI, XI) {
          const aI = [];
          for (const KI of II) {
            const II = JJ(KI.gy, LI, eI),
              SI = aI[aI.length - 1];
            void 0 !== SI && (II - SI.left) / 100 * AI < XI ? SI.markers.push(KI) : aI.push({
              left: II,
              markers: [KI]
            })
          }
          return aI.flatMap((II => {
            const AI = II.markers.filter((II => II.gy >= LI)),
              XI = 0 === AI.length ? -1 : JJ(AI[0].gy, LI, eI);
            return XI >= 0 && XI <= 100 ? [{
              left: XI,
              markers: AI
            }] : []
          }))
        }(LI.markers, eI, AI, fI.track, fI.marker) : []), [LI.markers, AI, eI, fI]);
        return (0, yI.jsx)("div", {
          ref: SI,
          className: "ReplayTimelineMoments",
          children: uI.map((II => (0, yI.jsx)(rJ, {
            cluster: II,
            zT: XI,
            onSeek: KI
          }, II.markers[0].gy)))
        })
      })),
      qJ = (0, aI.memo)((function(II) {
        let {
          moments: LI
        } = II;
        return null === LI.followed ? null : (0, yI.jsx)(xJ.b, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, yI.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: LI.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: LI.scope,
          onChange: LI.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      tJ = (0, aI.memo)((function(II) {
        var LI, eI;
        let {
          maxTick: AI,
          displayTick: XI,
          zT: KI,
          cameraKeyframes: fI,
          playbackMark: GI,
          moments: uI,
          onSeek: TI,
          onPause: HI,
          onScrubTickChange: vI,
          onMoveCameraKeyframe: cI,
          onUpdateCameraKeyframe: JI,
          onDeleteCameraKeyframe: BI,
          onUseCurrentCamera: hI,
          onMarkRange: pI,
          onCropRange: zI,
          onDeleteKeyframesInRange: dI,
          onClearMark: CI,
          zoomLevel: wI,
          onZoomLevelChange: mI
        } = II;
        const UI = (0, aI.useRef)(null),
          sI = (0, aI.useRef)(null),
          WI = (0, aI.useRef)(!1),
          FI = (0, aI.useRef)(!1),
          lI = (0, aI.useRef)(wI),
          nI = (0, aI.useRef)(null),
          DI = (0, aI.useRef)(null),
          OI = (0, aI.useRef)(null),
          MI = (0, aI.useRef)(null),
          [NI, ZI] = (0, aI.useState)(null),
          [jI, QI] = (0, aI.useState)(XI),
          [iI, VI] = (0, aI.useState)(null),
          [EI, xI] = (0, aI.useState)(null),
          [YI, rI] = (0, aI.useState)(null),
          [RI, qI] = (0, aI.useState)(null),
          tI = (0, aI.useMemo)((() => fI.map((II => II.gy))), [fI]),
          gI = null !== NI && void 0 !== NI ? NI : XI,
          {
            viewStart: PI,
            viewEnd: bI
          } = (0, aI.useMemo)((() => function(II) {
            const LI = II.maxTick + 1,
              eI = Math.max(1, Math.ceil(LI / II.zoomLevel)),
              AI = Math.floor(eI / 2);
            let XI = II.centerTick - AI;
            return XI = Math.max(0, Math.min(XI, II.maxTick - eI + 1)), {
              viewStart: XI,
              viewEnd: Math.min(II.maxTick, XI + eI - 1)
            }
          }({
            maxTick: AI,
            zoomLevel: wI,
            centerTick: jI
          })), [AI, wI, jI]);
        (0, aI.useEffect)((() => {
          if (null !== NI || null !== DI.current || null !== OI.current || null !== MI.current) return;
          if (WI.current) return void(WI.current = !1);
          if (FI.current) return void(FI.current = !1);
          const II = lI.current !== wI;
          lI.current = wI, II && QI(XI)
        }), [wI, XI, NI]);
        const kI = (0, aI.useCallback)((II => {
            let LI = cJ(II, AI);
            return GI && (LI = Math.max(GI.inTick, Math.min(LI, GI.outTick))), LI
          }), [AI, GI]),
          oI = (0, aI.useCallback)((II => {
            var LI;
            const eI = function(II, LI, eI, AI) {
              const XI = null !== eI && (II < eI.inTick || II > eI.outTick),
                aI = mJ(eI, AI);
              return {
                gy: Math.max(0, II - 3 * LI),
                clearMark: XI && aI,
                pastMark: XI && !aI
              }
            }(II, KI, GI, null !== (LI = null === uI || void 0 === uI ? void 0 : uI.gameMark) && void 0 !== LI ? LI : null);
            eI.clearMark && CI(), eI.pastMark ? (HI(), TI(eI.gy, {
              ignorePlaybackMark: !0
            })) : TI(eI.gy)
          }), [null === uI || void 0 === uI ? void 0 : uI.gameMark, CI, HI, TI, GI, KI]),
          IL = (0, aI.useCallback)(((II, LI) => {
            const eI = kI(II);
            TI(eI), LI && QI(eI)
          }), [kI, TI]),
          LL = (0, aI.useCallback)(((II, LI) => {
            const eI = kI(II);
            ZI(eI), vI(eI), IL(eI, LI)
          }), [kI, IL, vI]),
          eL = (0, aI.useCallback)((() => {
            ZI((II => (null !== II && QI(II), null))), vI(null)
          }), [vI]),
          AL = (0, aI.useCallback)((() => {
            rI(null), qI(null)
          }), []),
          XL = (0, aI.useCallback)((II => {
            const LI = UI.current;
            if (!LI) return 0;
            return cJ(BJ(dJ(II, LI), PI, bI), AI)
          }), [AI, bI, PI]),
          aL = (0, aI.useCallback)((II => {
            const LI = sI.current;
            if (!LI) return 0;
            return cJ(BJ(dJ(II, LI), 0, AI), AI)
          }), [AI]),
          KL = (0, aI.useMemo)((() => {
            if (!iI) return [...tI];
            const II = tI.filter((II => II !== iI.fromTick));
            return II.push(iI.previewTick), II.sort(((II, LI) => II - LI)), II
          }), [tI, iI]),
          SL = (0, aI.useMemo)((() => {
            var II;
            return EI && null !== (II = fI.find((II => II.gy === EI.gy))) && void 0 !== II ? II : null
          }), [fI, EI]),
          fL = (0, aI.useMemo)((() => !!SL && fI.some((II => II.gy > SL.gy))), [fI, SL]);
        (0, aI.useEffect)((() => {
          EI && !SL && xI(null)
        }), [EI, SL]), (0, aI.useEffect)((() => {
          if (!RI) return () => {};
          const II = II => {
            "Escape" === II.key && AL()
          };
          return window.addEventListener("keydown", II), () => {
            window.removeEventListener("keydown", II)
          }
        }), [AL, RI]);
        const GL = (0, aI.useCallback)(((II, LI) => {
            AL(), HI(), TI(II, {
              ignorePlaybackMark: !0
            }), xI({
              gy: II,
              rect: LI.getBoundingClientRect()
            })
          }), [AL, HI, TI]),
          uL = (0, aI.useCallback)(((II, LI) => eI => {
            0 === eI.button && (eI.stopPropagation(), xI(null), AL(), HI(), nI.current = {
              fromTick: II,
              startX: eI.clientX,
              startY: eI.clientY,
              didDrag: !1,
              track: LI
            }, VI({
              fromTick: II,
              previewTick: II,
              track: LI
            }), eI.currentTarget.setPointerCapture(eI.pointerId))
          }), [AL, HI]),
          yL = (0, aI.useCallback)((II => {
            if (!iI) return;
            II.stopPropagation();
            const LI = nI.current;
            if (LI && !LI.didDrag) {
              const eI = II.clientX - LI.startX,
                AI = II.clientY - LI.startY;
              Math.hypot(eI, AI) > 5 && (LI.didDrag = !0)
            }
            const eI = "detail" === iI.track ? XL(II.clientX) : aL(II.clientX);
            eI !== iI.previewTick && VI({
              ...iI,
              previewTick: eI
            })
          }), [iI, XL, aL]),
          TL = (0, aI.useCallback)((II => {
            if (!iI) return;
            II.stopPropagation();
            const LI = nI.current,
              eI = "detail" === iI.track ? XL(II.clientX) : aL(II.clientX);
            LI && !LI.didDrag ? GL(LI.fromTick, II.currentTarget) : eI !== iI.fromTick && cI(iI.fromTick, eI), VI(null), nI.current = null, II.currentTarget.releasePointerCapture(II.pointerId)
          }), [iI, cI, GL, XL, aL]),
          HL = (0, aI.useCallback)((II => {
            if (0 !== II.button) return;
            xI(null), HI();
            const LI = XL(II.clientX);
            DI.current = {
              pointerId: II.pointerId,
              startX: II.clientX,
              startY: II.clientY,
              startTick: LI,
              currentTick: LI,
              didSelect: !1
            }, rI(null), qI(null), II.currentTarget.setPointerCapture(II.pointerId)
          }), [HI, XL]),
          vL = (0, aI.useCallback)((II => {
            const LI = DI.current;
            if (!LI || LI.pointerId !== II.pointerId) return;
            const eI = XL(II.clientX);
            if (LI.currentTick = eI, !LI.didSelect) {
              const eI = II.clientX - LI.startX,
                AI = II.clientY - LI.startY;
              if (Math.hypot(eI, AI) <= 5) return;
              LI.didSelect = !0
            }
            const AI = Math.min(LI.startTick, eI),
              XI = Math.max(LI.startTick, eI);
            rI({
              startTick: AI,
              endTick: XI
            })
          }), [XL]),
          cL = (0, aI.useCallback)((II => {
            const LI = DI.current;
            if (!LI || LI.pointerId !== II.pointerId) return;
            if (DI.current = null, II.currentTarget.releasePointerCapture(II.pointerId), !LI.didSelect) return AL(), void IL(LI.startTick, !0);
            const eI = XL(II.clientX),
              AI = Math.min(LI.startTick, eI),
              XI = Math.max(LI.startTick, eI),
              aI = {
                startTick: AI,
                endTick: XI
              };
            rI(aI);
            const KI = UI.current;
            if (!KI) return;
            const SI = KI.getBoundingClientRect(),
              fI = JJ(AI, PI, bI) / 100,
              GI = JJ(XI, PI, bI) / 100,
              uI = SI.left + fI * SI.width,
              yI = SI.left + GI * SI.width;
            qI({
              ...aI,
              rect: new DOMRect(uI, SI.top, Math.max(yI - uI, 1), SI.height)
            })
          }), [AL, IL, XL, bI, PI]),
          JL = (0, aI.useCallback)((II => LI => {
            if (0 !== LI.button) return;
            LI.stopPropagation(), xI(null), AL(), HI(), OI.current = {
              pointerId: LI.pointerId,
              track: II
            }, LI.currentTarget.setPointerCapture(LI.pointerId);
            const eI = "detail" === II ? XL(LI.clientX) : aL(LI.clientX);
            LL(eI, !1)
          }), [AL, HI, LL, XL, aL]),
          BL = (0, aI.useCallback)((II => {
            const LI = OI.current;
            if (!LI || LI.pointerId !== II.pointerId) return;
            II.stopPropagation();
            const eI = "detail" === LI.track ? XL(II.clientX) : aL(II.clientX);
            LL(eI, !1)
          }), [LL, XL, aL]),
          hL = (0, aI.useCallback)((II => {
            const LI = OI.current;
            LI && LI.pointerId === II.pointerId && (II.stopPropagation(), OI.current = null, II.currentTarget.releasePointerCapture(II.pointerId), eL())
          }), [eL]),
          pL = (0, aI.useCallback)((II => {
            0 === II.button && (AL(), HI(), MI.current = {
              pointerId: II.pointerId
            }, II.currentTarget.setPointerCapture(II.pointerId), LL(aL(II.clientX), !0))
          }), [AL, HI, LL, aL]),
          zL = (0, aI.useCallback)((II => {
            const LI = MI.current;
            LI && LI.pointerId === II.pointerId && LL(aL(II.clientX), !0)
          }), [LL, aL]),
          dL = (0, aI.useCallback)((II => {
            const LI = MI.current;
            LI && LI.pointerId === II.pointerId && (MI.current = null, II.currentTarget.releasePointerCapture(II.pointerId), eL())
          }), [eL]),
          CL = (0, aI.useCallback)((II => {
            const LI = Math.max(1, II.endTick - II.startTick + 1),
              eI = AI + 1,
              XI = eI / LI,
              aI = Math.max(1, Math.ceil(eI / XI)),
              KI = II.startTick + Math.floor((aI - 1) / 2);
            FI.current = !0, lI.current = XI, QI(cJ(KI, AI)), mI(XI), AL()
          }), [AL, AI, mI]),
          wL = (0, aI.useCallback)((II => {
            pI(II), AL()
          }), [AL, pI]),
          mL = (0, aI.useCallback)((II => {
            zI(II), AL()
          }), [AL, zI]),
          UL = (0, aI.useCallback)((II => {
            dI(II), AL()
          }), [AL, dI]),
          sL = (0, aI.useCallback)((() => {
            CI(), AL()
          }), [AL, CI]);
        (0, aI.useEffect)((() => {
          const II = UI.current;
          if (!II) return () => {};
          const LI = LI => {
            LI.preventDefault();
            const eI = cJ(BJ(dJ(LI.clientX, II), PI, bI), AI),
              XI = LI.deltaY < 0 ? "in" : "out",
              aI = zJ(wI, XI);
            aI !== wI && (WI.current = !0, QI(eI), mI(aI))
          };
          return II.addEventListener("wheel", LI, {
            passive: !1
          }), () => {
            II.removeEventListener("wheel", LI)
          }
        }), [AI, mI, bI, PI, wI]);
        const WL = JJ(gI, PI, bI),
          FL = CJ(gI, AI),
          lL = CJ(PI, AI),
          nL = AI > 0 ? CJ(bI, AI) : 100,
          DL = null !== GI,
          OL = null !== (LI = null === GI || void 0 === GI ? void 0 : GI.inTick) && void 0 !== LI ? LI : 0,
          ML = null !== (eI = null === GI || void 0 === GI ? void 0 : GI.outTick) && void 0 !== eI ? eI : AI,
          NL = CJ(OL, AI),
          ZL = Math.max(CJ(ML, AI) - NL, 0),
          jL = JJ(Math.max(OL, PI), PI, bI),
          QL = JJ(Math.min(ML, bI), PI, bI),
          iL = Math.max(QL - jL, 0),
          VL = DL && ML >= PI && OL <= bI,
          EL = JJ(OL, PI, bI),
          xL = JJ(ML, PI, bI),
          YL = DL && OL >= PI && OL <= bI,
          rL = DL && ML >= PI && ML <= bI,
          RL = CJ(OL, AI),
          qL = CJ(ML, AI),
          tL = null !== YI && void 0 !== YI ? YI : RI ? {
            startTick: RI.startTick,
            endTick: RI.endTick
          } : null,
          gL = tL ? JJ(Math.max(tL.startTick, PI), PI, bI) : 0,
          PL = tL ? JJ(Math.min(tL.endTick, bI), PI, bI) : 0,
          bL = Math.max(PL - gL, 0),
          kL = null !== tL && tL.endTick >= PI && tL.startTick <= bI,
          oL = (0, aI.useMemo)((() => wJ(0, AI, KI)), [AI, KI]),
          Ie = (0, aI.useMemo)((() => wJ(PI, bI, KI)), [PI, bI, KI]),
          Le = (0, aI.useMemo)((() => KL.filter((II => II >= PI && II <= bI))), [KL, bI, PI]),
          ee = (0, aI.useCallback)(((II, LI, eI) => {
            const XI = "detail" === LI ? JJ(II, PI, bI) : CJ(II, AI),
              aI = null !== iI && eI === iI.fromTick,
              KI = null !== EI && EI.gy === eI;
            return (0, yI.jsx)("button", {
              type: "button",
              className: SI()("ReplayTimelineCameraKeyframeMarker", "detail" === LI ? "Detail" : "Overview", {
                Dragging: aI,
                Selected: KI
              }),
              style: {
                left: `${XI}%`
              },
              onPointerDown: uL(eI, LI),
              onPointerMove: yL,
              onPointerUp: TL,
              onPointerCancel: TL,
              "aria-label": `Camera keyframe at tick ${eI}`
            }, `cam-${LI}-${eI}`)
          }), [uL, EI, TL, iI, AI, yL, bI, PI]),
          Ae = (0, aI.useCallback)((II => iI && II === iI.previewTick ? iI.fromTick : II), [iI]);
        return AI <= 0 ? null : (0, yI.jsxs)("div", {
          className: "ReplayTimeline",
          children: [EI && SL && (0, We.createPortal)((0, yI.jsx)(VJ, {
            keyframe: SL,
            anchor: EI,
            hasOutgoingSegment: fL,
            onClose: () => {
              xI(null)
            },
            onApply: JI,
            onDelete: BI,
            onUseCurrentCamera: hI
          }), document.body), RI && (0, We.createPortal)((0, yI.jsx)(EJ, {
            anchor: RI,
            hasPlaybackMark: DL,
            onClose: AL,
            onMark: wL,
            onZoom: CL,
            onCrop: mL,
            onDeleteKeyframes: UL,
            onClearMark: sL
          }), document.body), (0, yI.jsxs)("div", {
            className: SI()("ReplayTimelineOverviewSection", {
              Hidden: wI <= 1
            }),
            children: [(0, yI.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, yI.jsxs)("div", {
              ref: sI,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: pL,
              onPointerMove: zL,
              onPointerUp: dL,
              onPointerCancel: dL,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": AI,
              "aria-valuenow": gI,
              tabIndex: 0,
              children: [oL.map((II => {
                const LI = CJ(II, AI);
                return (0, yI.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${LI}%`
                  }
                }, II)
              })), DL && (0, yI.jsxs)(yI.Fragment, {
                children: [(0, yI.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${NL}%`,
                    width: `${ZL}%`
                  }
                }), (0, yI.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${RL}%`
                  },
                  "aria-hidden": !0
                }), (0, yI.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${qL}%`
                  },
                  "aria-hidden": !0
                })]
              }), KL.map((II => ee(II, "overview", Ae(II)))), (0, yI.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${lL}%`,
                  width: `${Math.max(nL-lL,.5)}%`
                }
              }), (0, yI.jsx)("button", {
                type: "button",
                className: SI()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== NI
                }),
                style: {
                  left: `${FL}%`
                },
                onPointerDown: JL("overview"),
                onPointerMove: BL,
                onPointerUp: hL,
                onPointerCancel: hL,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, yI.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, yI.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, yI.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), uI && (0, yI.jsx)(qJ, {
                moments: uI
              }), (0, yI.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [hJ(PI, KI), " \u2013 ", hJ(bI, KI), wI > 1 && (0, yI.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: pJ(wI)
                })]
              })]
            }), (0, yI.jsxs)("div", {
              ref: UI,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: HL,
              onPointerMove: vL,
              onPointerUp: cL,
              onPointerCancel: cL,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": PI,
              "aria-valuemax": bI,
              "aria-valuenow": gI,
              tabIndex: 0,
              children: [Ie.map((II => {
                const LI = JJ(II, PI, bI);
                return (0, yI.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${LI}%`
                  }
                }, II)
              })), VL && (0, yI.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${jL}%`,
                  width: `${iL}%`
                }
              }), YL && (0, yI.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${EL}%`
                },
                "aria-label": `Play range start at tick ${OL}`
              }), rL && (0, yI.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${xL}%`
                },
                "aria-label": `Play range end at tick ${ML}`
              }), kL && tL && (0, yI.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${gL}%`,
                  width: `${bL}%`
                }
              }), uI && (0, yI.jsx)(RJ, {
                moments: uI,
                viewStart: PI,
                viewEnd: bI,
                zT: KI,
                onSeekMoment: oI
              }), Le.map((II => ee(II, "detail", Ae(II)))), (0, yI.jsx)("button", {
                type: "button",
                className: SI()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== NI
                }),
                style: {
                  left: `${WL}%`
                },
                onPointerDown: JL("detail"),
                onPointerMove: BL,
                onPointerUp: hL,
                onPointerCancel: hL,
                "aria-label": "Scrub playhead"
              })]
            }), (0, yI.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, yI.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var gJ = eI(9956);
    const PJ = (0, aI.memo)((function(II) {
      let {
        enabled: LI
      } = II;
      const eI = (0, aI.useRef)(!1),
        AI = (0, aI.useRef)(null),
        [XI, KI] = (0, aI.useState)(!1),
        fI = (0, aI.useCallback)((II => {
          LI && 0 === II.button && (eI.current = !0, KI(!0), AI.current = {
            x: II.clientX,
            y: II.clientY
          }, II.currentTarget.setPointerCapture(II.pointerId))
        }), [LI]),
        GI = (0, aI.useCallback)((II => {
          if (!LI || !eI.current || !AI.current) return;
          const XI = II.clientX - AI.current.x,
            aI = II.clientY - AI.current.y;
          AI.current = {
            x: II.clientX,
            y: II.clientY
          }, vI.gameBridge.send("dragReplayCamera", {
            dx: XI,
            dy: aI
          })
        }), [LI]),
        uI = (0, aI.useCallback)((II => {
          eI.current && (eI.current = !1, KI(!1), AI.current = null, II.currentTarget.releasePointerCapture(II.pointerId))
        }), []);
      return LI ? (0, yI.jsx)("div", {
        className: SI()("ReplayViewerCameraDragSurface", {
          Dragging: XI
        }),
        onPointerDown: fI,
        onPointerMove: GI,
        onPointerUp: uI,
        onPointerCancel: uI,
        "aria-hidden": !0
      }) : null
    }));
    var bJ = eI(7069),
      kJ = eI(7060),
      oJ = eI(6636);
    const IB = (0, aI.memo)((function(II) {
        var LI, eI, AI;
        let {
          anchorRect: XI,
          anchorRef: KI,
          onClose: fI
        } = II;
        const uI = (0, aI.useRef)(null),
          TI = jJ(uI, XI),
          [HI, vI] = (0, aI.useState)(kJ.c),
          cI = (0, aI.useMemo)((() => Object.values(HI).every((II => II))), [HI]);
        (0, GI.i)("replayViewer|uiVisibilityChanged", (() => {
          vI((0, kJ.c)())
        })), QJ(uI, fI, KI);
        const JI = (0, aI.useCallback)(((II, LI) => {
            (0, kJ.f)(II, LI), vI((0, kJ.c)())
          }), []),
          BI = (0, aI.useCallback)((II => {
            for (const {
                group: LI
              }
              of bJ.e)(0, kJ.f)(LI, II);
            vI((0, kJ.c)())
          }), []),
          hI = ZJ(XI);
        return (0, We.createPortal)((0, yI.jsxs)(CX.b, {
          level: 3,
          ref: uI,
          className: SI()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (LI = null === TI || void 0 === TI ? void 0 : TI.placeBelow) && void 0 !== LI && LI,
            Positioned: null !== TI
          }),
          style: {
            left: `${null!==(eI=null===TI||void 0===TI?void 0:TI.left)&&void 0!==eI?eI:hI.left}px`,
            top: `${null!==(AI=null===TI||void 0===TI?void 0:TI.top)&&void 0!==AI?AI:hI.top}px`
          },
          onPointerDown: II => {
            II.stopPropagation()
          },
          children: [(0, yI.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, yI.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, yI.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, yI.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, yI.jsx)(oJ.e, {
                checked: cI,
                onChange: II => {
                  BI(II.target.checked)
                }
              }), (0, yI.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), bJ.e.map((II => {
              let {
                group: LI,
                label: eI
              } = II;
              return (0, yI.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, yI.jsx)(oJ.e, {
                  checked: HI[LI],
                  onChange: II => {
                    JI(LI, II.target.checked)
                  }
                }), (0, yI.jsx)("span", {
                  children: eI
                })]
              }, LI)
            }))]
          })]
        }), document.body)
      })),
      LB = (0, aI.memo)((function(II) {
        let {
          disabled: LI
        } = II;
        const eI = (0, aI.useRef)(null),
          [AI, XI] = (0, aI.useState)(!1),
          [KI, SI] = (0, aI.useState)(null),
          fI = (0, aI.useCallback)((() => {
            eI.current && (SI(eI.current.getBoundingClientRect()), XI((II => !II)))
          }), []),
          GI = (0, aI.useCallback)((() => {
            XI(!1)
          }), []);
        return (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)("div", {
            ref: eI,
            children: (0, yI.jsx)(mX.f, {
              className: "ReplayViewerActionButton",
              onClick: fI,
              disabled: LI,
              children: (0, yI.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), AI && KI && (0, yI.jsx)(IB, {
            anchorRect: KI,
            anchorRef: eI,
            onClose: GI
          })]
        })
      })),
      eB = ["freeCamUp", "freeCamDown"];

    function AB(II, LI) {
      vI.gameBridge.send("holdReplayFreecamVertical", {
        action: II,
        held: LI
      })
    }
    const XB = (0, aI.memo)((function() {
      (0, aI.useEffect)((() => () => {
        ! function() {
          vI.gameBridge.send("moveReplayFreecam", null);
          for (const II of eB) AB(II, !1)
        }()
      }), []);
      const II = (0, aI.useCallback)((II => {
          vI.gameBridge.send("moveReplayFreecam", II)
        }), []),
        LI = (0, aI.useCallback)((II => ({
          onTouchStart: LI => {
            LI.preventDefault(), LI.stopPropagation(), AB(II, !0)
          },
          onTouchEnd: LI => {
            LI.preventDefault(), LI.stopPropagation(), AB(II, !1)
          },
          onTouchCancel: LI => {
            LI.preventDefault(), LI.stopPropagation(), AB(II, !1)
          }
        })), []);
      return (0, yI.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, yI.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, yI.jsx)(cA, {
            onMove: II,
            mode: "pinned"
          })
        }), (0, yI.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, yI.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...LI("freeCamUp"),
            children: (0, yI.jsx)(NI.d, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, yI.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...LI("freeCamDown"),
            children: (0, yI.jsx)(NI.d, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var aB = eI(5923),
      KB = eI(39389),
      SB = eI(9928),
      fB = eI(9964),
      GB = eI(9971);
    const uB = [],
      yB = (0, aI.memo)((function() {
        const II = (0, FL.j)(),
          {
            gameState: LI
          } = (0, pI.n)(["gameState"]),
          eI = "inGame" === LI;
        return (0, qI.c)("replayViewerRequested", (II => {
          (0, FL.g)("toggle" === II ? !(0, FL.e)() : "open" === II)
        })), (0, aI.useEffect)((() => {
          if (!eI) return;
          const II = (0, HJ.i)();
          (0, TJ.h)().then((LI => null !== LI ? (0, SB.b)(LI) : null === II ? void 0 : (0, SB.j)(II.key, II.start))).catch((II => {
            (0, FL.g)(!0), (0, KB.c)(II)
          }))
        }), [eI]), II ? (0, yI.jsx)(TB, {}) : null
      })),
      TB = (0, aI.memo)((function() {
        var II, LI, eI, AI, XI, KI, fI, GI, uI, TI, HI, cI, JI, BI;
        const hI = aI.useRef(null),
          [zI, dI] = (0, aI.useState)(1),
          [wI, mI] = (0, aI.useState)(null),
          [UI, sI] = (0, aI.useState)(!1),
          {
            isTouchScreen: WI
          } = (0, pI.n)(["isTouchScreen"]),
          FI = (0, qI.m)("replay"),
          lI = (0, qI.m)("replayEdits"),
          nI = null !== FI,
          DI = null !== (II = null === FI || void 0 === FI ? void 0 : FI.gy) && void 0 !== II ? II : 0,
          OI = null !== (LI = null === FI || void 0 === FI ? void 0 : FI.totalTicks) && void 0 !== LI ? LI : 0,
          MI = Math.max(0, OI - 1),
          ZI = null !== (eI = null === FI || void 0 === FI ? void 0 : FI.playing) && void 0 !== eI && eI,
          jI = null !== (AI = null === FI || void 0 === FI ? void 0 : FI.speed) && void 0 !== AI ? AI : 1,
          QI = null !== (XI = null === FI || void 0 === FI ? void 0 : FI.zT) && void 0 !== XI ? XI : 20,
          iI = null !== wI && void 0 !== wI ? wI : DI,
          VI = null !== (KI = null === FI || void 0 === FI ? void 0 : FI.freecam) && void 0 !== KI && KI,
          EI = null !== (fI = null === FI || void 0 === FI ? void 0 : FI.cameraMode) && void 0 !== fI ? fI : "recording",
          xI = null !== (GI = null === lI || void 0 === lI ? void 0 : lI.cameraKeyframes) && void 0 !== GI ? GI : uB,
          YI = null !== (uI = null === lI || void 0 === lI ? void 0 : lI.playbackMark) && void 0 !== uI ? uI : null,
          rI = (0, gJ.l)(null !== (TI = null === FI || void 0 === FI ? void 0 : FI.id) && void 0 !== TI ? TI : null),
          RI = nI && (0, gJ.d)() && mJ(YI, null !== (HI = null === rI || void 0 === rI ? void 0 : rI.gameMark) && void 0 !== HI ? HI : null),
          {
            t: tI
          } = (0, CI.C)(),
          gI = null !== (cI = null === lI || void 0 === lI ? void 0 : lI.fileName) && void 0 !== cI ? cI : null,
          PI = null !== (JI = null === lI || void 0 === lI ? void 0 : lI.unsavedChanges) && void 0 !== JI && JI,
          bI = null !== (BI = null === lI || void 0 === lI ? void 0 : lI.suggestSaveAs) && void 0 !== BI && BI,
          kI = (0, qI.m)("replayVideoExporting"),
          oI = !kI && nI && ("freecam" === EI || ("recording" === EI || "keyframe" === EI) && !ZI),
          IL = WI && nI && "freecam" === EI && !kI && !UI;
        (0, ee.d)(!0, !0, "ReplayViewerOverlay"), (0, aI.useEffect)((() => {
          vI.gameBridge.send("syncReplayCameraMode", null)
        }), [VI]);
        const LL = (0, aI.useCallback)(((II, LI) => {
            vI.gameBridge.send("seekReplay", {
              gy: II,
              ignorePlaybackMark: null === LI || void 0 === LI ? void 0 : LI.ignorePlaybackMark
            })
          }), []),
          eL = (0, aI.useCallback)((() => {
            vI.gameBridge.send("setReplayPlaying", !1)
          }), []),
          AL = (0, aI.useCallback)(((II, LI) => {
            vI.gameBridge.send("moveReplayCameraKeyframe", {
              from: II,
              to: LI
            })
          }), []),
          XL = (0, aI.useCallback)((II => {
            vI.gameBridge.send("setReplayCameraKeyframe", II)
          }), []),
          aL = (0, aI.useCallback)((II => {
            vI.gameBridge.send("deleteReplayCameraKeyframes", {
              start: II,
              end: II
            })
          }), []),
          KL = (0, aI.useCallback)((II => {
            vI.gameBridge.send("deleteReplayCameraKeyframes", {
              start: II.startTick,
              end: II.endTick
            })
          }), []),
          SL = (0, aI.useCallback)((() => vI.gameBridge.lookup("replayCamera", null)), []),
          fL = (0, aI.useCallback)((II => {
            mI(II)
          }), []),
          GL = (0, aI.useCallback)((II => {
            vI.gameBridge.send("setReplayPlaybackMark", {
              inTick: II.startTick,
              outTick: II.endTick
            })
          }), []),
          uL = (0, aI.useCallback)((() => {
            vI.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          yL = (0, aI.useCallback)((II => {
            const LI = vI.gameBridge.latest("replay");
            if (null === LI || II.endTick <= II.startTick) return;
            const eI = II.startTick,
              AI = II.endTick;
            DA.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((II => {
              var XI;
              if (!0 !== II) return;
              if ((null === (XI = vI.gameBridge.latest("replay")) || void 0 === XI ? void 0 : XI.id) !== LI.id) return;
              vI.gameBridge.send("cropReplay", {
                start: eI,
                end: AI
              }) && ((0, gJ.f)(LI.id, eI, AI), mI(null), dI(1))
            }))
          }), []),
          TL = (0, aI.useCallback)(((II, LI) => {
            dI(1), mI(null), (0, gJ.j)(II, LI).catch(KB.c)
          }), []),
          HL = (0, aI.useCallback)(((II, LI) => {
            (0, fB.d)().then((eI => {
              eI && TL(II, LI)
            }))
          }), [TL]),
          vL = (0, aI.useCallback)((II => {
            var LI;
            const eI = null === (LI = II.target.files) || void 0 === LI ? void 0 : LI[0];
            if (II.target.value = "", !eI) return;
            const AI = new FileReader;
            AI.onload = () => {
              HL(new Uint8Array(AI.result), {
                fileName: eI.name
              })
            }, AI.onerror = () => {
              (0, KB.c)(AI.error)
            }, AI.readAsArrayBuffer(eI)
          }), [HL]),
          cL = (0, aI.useCallback)((() => {
            const II = () => {
              null !== hI.current && (0, aB.c)(hI.current)
            };
            aJ() ? async function() {
              try {
                const [II] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [XJ]
                }), LI = await II.getFile();
                return {
                  handle: II,
                  bytes: new Uint8Array(await LI.arrayBuffer())
                }
              } catch (II) {
                if (KJ(II)) return null;
                throw II
              }
            }().then((II => {
              II && HL(II.bytes, {
                fileHandle: II.handle
              })
            })).catch((LI => {
              console.error(LI), DA.NotificationProvider.showPromptPopup({
                title: KB.b,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((LI => {
                !0 === LI && II()
              }))
            })): II()
          }), [HL]),
          JL = (0, aI.useCallback)((async function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let LI;
            try {
              LI = await yJ(II, {
                files: (0, mH.b)(),
                pickerSupported: aJ,
                chooseFile: SJ,
                write: fJ,
                downloadSupported: sH.i,
                download: sH.l,
                onFallback: console.error
              })
            } catch (eI) {
              return void(0, KB.f)("Failed to save recording", eI)
            }
            "written" !== LI && "downloaded" !== LI || (() => {
              const II = DA.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                II.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          BL = (0, aI.useCallback)((II => {
            vI.gameBridge.send("replayAction", II)
          }), []),
          hL = (0, aI.useCallback)((II => {
            dI((LI => zJ(LI, II)))
          }), []),
          pL = (0, aI.useCallback)((II => {
            if (!vI.gameBridge.latest("replayVideoExporting")) switch (II) {
              case "replayLoad":
                cL();
                break;
              case "replaySave":
                JL(!1);
                break;
              case "replaySaveAs":
                JL(!0);
                break;
              case "replayTimelineZoomIn":
                hL("in");
                break;
              case "replayTimelineZoomOut":
                hL("out")
            }
          }), [cL, JL, hL]);
        (0, qI.c)("replayUiActionRequested", pL);
        const zL = (0, aI.useCallback)((II => {
            vI.gameBridge.send("setReplayCameraMode", II)
          }), []),
          dL = nI ? mX.f : mX.k,
          CL = PI && !bI ? mX.k : mX.f,
          wL = PI && bI ? mX.k : mX.f;
        return (0, yI.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, yI.jsx)(PJ, {
            enabled: oI
          }), IL && (0, yI.jsx)(XB, {}), (0, yI.jsx)("input", {
            ref: hI,
            type: "file",
            accept: sH.d,
            className: "ReplayViewerFileInput",
            onChange: vL
          }), (0, yI.jsxs)("div", {
            className: SI()("ReplayViewerBar", {
              Collapsed: UI
            }),
            children: [RI && (0, yI.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, yI.jsx)(NI.d, {
                name: "trophy"
              }), " ", tI("matchHistory:potgWatching")]
            }), (0, yI.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                UI ? sI(!1) : nI ? sI(!0) : (0, FL.b)()
              },
              "aria-expanded": !UI,
              "aria-label": UI ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, yI.jsx)(NI.d, {
                name: UI ? "angle-up" : "angle-down"
              })
            }), !UI && (0, yI.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [nI && OI > 0 && (0, yI.jsx)(tJ, {
                maxTick: MI,
                displayTick: iI,
                zT: QI,
                cameraKeyframes: xI,
                playbackMark: YI,
                moments: rI,
                onSeek: LL,
                onPause: eL,
                onScrubTickChange: fL,
                onMoveCameraKeyframe: AL,
                onUpdateCameraKeyframe: XL,
                onDeleteCameraKeyframe: aL,
                onUseCurrentCamera: SL,
                onMarkRange: GL,
                onCropRange: yL,
                onDeleteKeyframesInRange: KL,
                onClearMark: uL,
                zoomLevel: zI,
                onZoomLevelChange: dI
              }, MI), (0, yI.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, yI.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, yI.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [nI && (0, yI.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== gI && void 0 !== gI ? gI : "Unsaved recording", PI ? " *" : ""]
                    }), (0, yI.jsxs)(dL, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        pL("replayLoad")
                      },
                      children: [(0, yI.jsx)(xT.d, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, yI.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, yI.jsxs)(mX.f, {
                      className: "ReplayViewerActionButton",
                      onClick: FL.b,
                      children: [(0, yI.jsx)(xT.d, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, yI.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, yI.jsxs)(CL, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        pL("replaySave")
                      },
                      disabled: !nI,
                      children: [(0, yI.jsx)(xT.d, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, yI.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, yI.jsxs)(mX.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        vI.gameBridge.send("leaveGame", {
                          reloadPath: (0, GB.f)()
                        })
                      },
                      disabled: !nI,
                      children: [(0, yI.jsx)(xT.d, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, yI.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, yI.jsxs)(wL, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        pL("replaySaveAs")
                      },
                      disabled: !nI,
                      children: [(0, yI.jsx)(xT.d, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, yI.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, yI.jsxs)(mX.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        vI.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !nI || 0 === OI || kI,
                      children: [(0, yI.jsx)(xT.d, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, yI.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, yI.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, yI.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, yI.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, yI.jsx)(xT.d, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, yI.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, yI.jsx)(Lf.c, {
                        tooltipInner: (0, yI.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, yI.jsxs)(mX.W, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === EI,
                          onClick: () => {
                            zL("recording")
                          },
                          disabled: !nI,
                          children: ["Recorded ", (0, yI.jsx)(NI.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, yI.jsx)(Lf.c, {
                        tooltipInner: (0, yI.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, yI.jsxs)(mX.W, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === EI,
                          onClick: () => {
                            zL("freecam")
                          },
                          disabled: !nI,
                          children: ["Free ", (0, yI.jsx)(NI.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, yI.jsx)(Lf.c, {
                        tooltipInner: (0, yI.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, yI.jsxs)(mX.W, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === EI,
                          onClick: () => {
                            zL("keyframe")
                          },
                          disabled: !nI,
                          children: ["Preview ", (0, yI.jsx)(NI.d, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, yI.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, yI.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, yI.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, yI.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: hJ(iI, QI)
                      }), (0, yI.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, yI.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: hJ(MI, QI)
                      })]
                    }), (0, yI.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", iI, " / ", MI]
                    })]
                  }), (0, yI.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, yI.jsxs)(mX.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        BL("replaySkipBack")
                      },
                      disabled: !nI,
                      children: [(0, yI.jsxs)("span", {
                        children: [" ", (0, yI.jsx)(NI.d, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, yI.jsx)(xT.d, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, yI.jsxs)(mX.k, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        vI.gameBridge.send("setReplayPlaying", !ZI)
                      },
                      disabled: !nI,
                      children: [(0, yI.jsxs)("span", {
                        children: [" ", ZI ? (0, yI.jsx)(NI.d, {
                          name: "pause"
                        }) : (0, yI.jsx)(NI.d, {
                          name: "play"
                        }), " "]
                      }), (0, yI.jsx)(xT.d, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, yI.jsxs)(mX.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        BL("replaySkipForward")
                      },
                      disabled: !nI,
                      children: [(0, yI.jsxs)("span", {
                        children: [" ", (0, yI.jsx)(NI.d, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, yI.jsx)(xT.d, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, yI.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, yI.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, yI.jsxs)(mX.k, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        BL("replayRecordKeyframe")
                      },
                      disabled: !nI,
                      children: [(0, yI.jsx)(xT.d, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, yI.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, yI.jsx)(LB, {
                      disabled: !nI
                    }), YI && (0, yI.jsx)(mX.W, {
                      className: "ReplayViewerActionButton",
                      onClick: uL,
                      disabled: !nI,
                      children: (0, yI.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, yI.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, yI.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, yI.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, yI.jsx)(mX.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          BL("replaySpeedDown")
                        },
                        disabled: !nI || (0, UH.d)(jI),
                        children: (0, yI.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, yI.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [jI, "\xd7"]
                      }), (0, yI.jsx)(mX.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          BL("replaySpeedUp")
                        },
                        disabled: !nI || (0, UH.b)(jI),
                        children: (0, yI.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, yI.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, yI.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, yI.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, yI.jsxs)(mX.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          pL("replayTimelineZoomOut")
                        },
                        disabled: !nI || zI <= vJ[0],
                        children: [(0, yI.jsx)("span", {
                          children: " \u2212 "
                        }), (0, yI.jsx)(xT.d, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, yI.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: pJ(zI)
                      }), (0, yI.jsxs)(mX.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          pL("replayTimelineZoomIn")
                        },
                        disabled: !nI || zI >= vJ[vJ.length - 1],
                        children: [(0, yI.jsx)("span", {
                          children: " + "
                        }), (0, yI.jsx)(xT.d, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, yI.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !nI && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var HB = eI(1713);

    function vB() {
      const [, II] = (0, aI.useState)(0);
      return (0, GI.i)("replayViewer|uiVisibilityChanged", (() => {
          II((II => II + 1))
        })), (0, GI.i)("replayViewer|replayLoaded", (() => {
          II((II => II + 1))
        })),
        function() {
          if (!(0, HB.g)()) return {};
          const II = {
              [bJ.d]: "true"
            },
            LI = (0, kJ.c)();
          for (const {
              group: eI,
              dataAttr: AI
            }
            of bJ.e) AI && !LI[eI] && (II[AI] = "true");
          return II
        }()
    }
    var cB = eI(39158),
      JB = eI(12625);
    const BB = new Set(Object.values(rI.t));

    function hB(II) {
      vI.gameBridge.send("pressCustomButton", {
        id: II,
        down: !0
      }), vI.gameBridge.send("pressCustomButton", {
        id: II,
        down: !1
      })
    }
    var pB = eI(12610);
    const zB = (0, aI.memo)((function() {
      var II, LI, eI;
      const AI = (0, zI.j)("customButtons");
      (0, aI.useEffect)((() => AI ? (vI.gameBridge.send("bindCustomButtonKeys", AI.filter(JB.g).map((II => {
        let {
          id: LI,
          keycode: eI
        } = II;
        return {
          id: LI,
          keycode: eI
        }
      }))), () => {
        vI.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [AI]);
      const XI = (0, xI.d)(),
        KI = null !== (II = null === AI || void 0 === AI ? void 0 : AI.filter((II => {
          return (0, JB.g)(II) && !(XI && (LI = II.id, BB.has(LI)));
          var LI
        }))) && void 0 !== II ? II : [],
        SI = (0, pB.g)(),
        fI = null !== (LI = null === (eI = (0, fe.e)()) || void 0 === eI ? void 0 : eI.hideButtonHints) && void 0 !== LI && LI,
        GI = "customButton" !== (null === SI || void 0 === SI ? void 0 : SI.kind) || fI ? null : SI.id,
        uI = KI.length > 0,
        TI = (0, aI.useRef)(null);
      return (0, aI.useLayoutEffect)((() => {
        if (!uI) return () => {};
        const II = TI.current,
          LI = II.closest(".InGameUi"),
          eI = () => {
            LI.style.setProperty("--custom-buttons-top", `${II.offsetTop}px`)
          };
        eI();
        const AI = new ResizeObserver(eI);
        return AI.observe(II), AI.observe(II.parentElement), () => {
          AI.disconnect(), LI.style.removeProperty("--custom-buttons-top")
        }
      }), [uI]), (0, yI.jsx)("div", {
        ref: TI,
        className: "" + ((0, Ae.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: KI.map((II => {
          var LI, eI;
          return (0, yI.jsx)(dB, {
            button: II,
            padGlyph: II.id === GI && null !== (LI = null === (eI = (0, rL.i)()) || void 0 === eI ? void 0 : eI.getBoundButton("actionButton")) && void 0 !== LI ? LI : null
          }, II.id)
        }))
      })
    }));

    function dB(II) {
      let {
        button: LI,
        padGlyph: eI
      } = II;
      const AI = (0, aI.useRef)(null),
        XI = () => {
          null !== AI.current && (AI.current = null, vI.gameBridge.send("pressCustomButton", {
            id: LI.id,
            down: !1
          }))
        };
      (0, aI.useEffect)((() => XI), []);
      const KI = (0, dA.e)(XI, {
          pressesOnPointerDown: !0
        }),
        SI = II => {
          AI.current === II.pointerId && XI()
        };
      return (0, yI.jsxs)("div", {
        className: "CustomIcon",
        ...KI,
        onLostPointerCapture: SI,
        children: [(0, yI.jsx)(VI.e, {
          icon: LI.icon,
          keyboardHint: (0, JB.d)(LI.keycode),
          padGlyph: eI,
          onPointerDown: II => {
            try {
              II.currentTarget.setPointerCapture(II.pointerId)
            } catch {
              return
            }
            null === AI.current && vI.gameBridge.send("pressCustomButton", {
              id: LI.id,
              down: !0
            }), AI.current = II.pointerId
          },
          onPointerUp: SI,
          onPointerCancel: SI,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), LI.description && (0, yI.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: LI.description
        })]
      })
    }
    const CB = {
        [rI.t.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [rI.t.next]: "sessionBasedGame:spectatorNextPlayer",
        [rI.t.swapView]: "sessionBasedGame:spectatorSwapView",
        [rI.t.flyFree]: "sessionBasedGame:spectatorFreecam",
        [rI.t.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [rI.t.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      wB = new Set([rI.t.previous, rI.t.next, rI.t.swapView]);

    function mB(II, LI) {
      return [...document.querySelectorAll(II)].flatMap((II => {
        const eI = II.getBoundingClientRect();
        return eI.width > 0 && LI(eI) && "hidden" !== getComputedStyle(II).visibility ? [eI] : []
      }))
    }

    function UB(II) {
      return null === II.watching ? "flying" : II.close ? "close" : "chase"
    }
    const sB = (0, aI.memo)((function() {
        const II = (0, zI.j)("_spectatorHud"),
          {
            t: LI
          } = (0, CI.C)();
        return II ? (0, yI.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": UB(II),
          children: (0, yI.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, yI.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, yI.jsx)(NI.d, {
                name: "eye"
              }), LI("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      WB = (0, aI.memo)((function() {
        const II = (0, zI.j)("_spectatorHud"),
          LI = (0, zI.j)("customButtons"),
          {
            t: eI
          } = (0, CI.C)();
        if (!II) return null;
        const AI = (null !== LI && void 0 !== LI ? LI : []).filter((II => void 0 !== CB[II.id]));
        return 0 === AI.length ? null : (0, yI.jsx)(FB, {
          children: AI.map((II => (0, yI.jsx)(lB, {
            button: II,
            label: eI(CB[II.id])
          }, II.id)))
        })
      }));

    function FB(II) {
      let {
        children: LI
      } = II;
      const eI = (0, aI.useRef)(null),
        {
          isTouchScreen: AI
        } = (0, pI.n)(["isTouchScreen"]),
        XI = (0, aI.useRef)(null);
      return (0, GI.i)(HL.b, (() => {
        var II;
        null === (II = XI.current) || void 0 === II || II.call(XI)
      })), (0, aI.useLayoutEffect)((() => {
        const II = eI.current;
        if (!AI || !II) return;
        const LI = () => {
          II.style.removeProperty("translate");
          const LI = II.getBoundingClientRect(),
            eI = mB(".JoystickBase, .TouchSprintHit", (II => II.left < LI.right && II.right > LI.left && II.bottom > LI.top)).map((II => II.top)),
            AI = (0, HL.i)(LI.left, LI.right, -1 / 0);
          null !== AI && eI.push(AI);
          let XI = 0 === eI.length ? 0 : LI.bottom + 6 - Math.min(...eI);
          for (let II = 0; XI > 0 && II < 3; II++) {
            const II = LI.top - XI,
              eI = LI.bottom - XI,
              AI = mB(".Joystick.Resting .JoystickBase, .TouchSprintHit", (AI => AI.left < LI.right && AI.right > LI.left && AI.top < eI + 6 && AI.bottom > II)).map((II => II.top));
            if (0 === AI.length) break;
            XI = LI.bottom + 6 - Math.min(...AI)
          }
          XI > 0 && II.style.setProperty("translate", `0 ${-Math.ceil(XI)}px`)
        };
        XI.current = LI, LI();
        const aI = new ResizeObserver(LI);
        return aI.observe(II), aI.observe(II.parentElement), window.addEventListener("resize", LI), () => {
          XI.current = null, aI.disconnect(), window.removeEventListener("resize", LI), II.style.removeProperty("translate")
        }
      }), [AI]), (0, yI.jsx)("div", {
        ref: eI,
        className: "SpectatorControlsBar",
        children: LI
      })
    }

    function lB(II) {
      let {
        button: LI,
        label: eI
      } = II;
      const AI = LI.id === rI.t.playAgain,
        XI = wB.has(LI.id),
        aI = AI ? mX.k : mX.f,
        KI = (0, JB.d)(LI.keycode);
      return (0, yI.jsx)(aI, {
        className: SI()("SpectatorButton", {
          SpectatorIconButton: XI,
          SpectatorPlayAgain: AI
        }),
        onClick: () => {
          hB(LI.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: XI ? eI : void 0,
        title: XI ? void 0 === KI ? eI : `${eI} (${KI})` : void 0,
        children: (0, yI.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, yI.jsx)(NI.d, {
            name: LI.icon
          }), !XI && (0, yI.jsxs)(yI.Fragment, {
            children: [(0, yI.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: eI
            }), (0, yI.jsx)(xT.d, {
              className: "SpectatorButtonKey",
              keyCode: LI.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var nB = eI(42692),
      DB = eI(1110);

    function OB(II) {
      const LI = pI.e.get("clientEscMenuOptions");
      return "mouse" === II ? LI.mouseSensitivity : (0, DB.p)(LI)
    }
    const MB = (0, aI.memo)((function() {
      const II = (0, zI.j)("_spectatorHud");
      return II && null !== II.watching ? (0, yI.jsx)(NB, {}) : null
    }));

    function NB() {
      const II = (0, aI.useRef)(null);
      return (0, aI.useEffect)((() => {
        const LI = II.current,
          eI = (0, ye.q)(LI);
        let AI = null;
        const XI = II => {
            if (null !== AI && AI.pointerId !== II.pointerId) return;
            const eI = 0 === II.button || 2 === II.button && "mouse" === II.pointerType;
            if (AI = eI ? {
                pointerId: II.pointerId,
                button: II.button,
                x: II.clientX,
                y: II.clientY,
                dragging: !1,
                lastX: II.clientX,
                lastY: II.clientY,
                sensitivity: OB(II.pointerType)
              } : null, null !== AI) try {
              LI.setPointerCapture(II.pointerId)
            } catch {}
          },
          aI = (II, LI) => {
            if (II.dragging)(0, nB.f)(LI.clientX - II.lastX, LI.clientY - II.lastY, II.sensitivity);
            else {
              if (Math.hypot(LI.clientX - II.x, LI.clientY - II.y) <= 12) return;
              II.dragging = !0
            }
            II.lastX = LI.clientX, II.lastY = LI.clientY
          },
          KI = II => {
            var LI;
            (null === (LI = AI) || void 0 === LI ? void 0 : LI.pointerId) === II.pointerId && aI(AI, II)
          },
          SI = II => {
            var LI;
            if ((null === (LI = AI) || void 0 === LI ? void 0 : LI.pointerId) !== II.pointerId) return;
            const eI = AI;
            AI = null, eI.dragging ? aI(eI, II) : eI.button === II.button && Math.hypot(II.clientX - eI.x, II.clientY - eI.y) <= 12 && hB(2 === eI.button ? rI.t.previous : rI.t.view)
          },
          fI = II => {
            var LI;
            (null === (LI = AI) || void 0 === LI ? void 0 : LI.pointerId) === II.pointerId && (AI = null)
          };
        return LI.addEventListener("pointerdown", XI), LI.addEventListener("pointermove", KI), LI.addEventListener("pointerup", SI), LI.addEventListener("pointercancel", fI), LI.addEventListener("lostpointercapture", fI), () => {
          eI(), LI.removeEventListener("pointerdown", XI), LI.removeEventListener("pointermove", KI), LI.removeEventListener("pointerup", SI), LI.removeEventListener("pointercancel", fI), LI.removeEventListener("lostpointercapture", fI), (0, nB.h)()
        }
      }), []), (0, yI.jsx)("div", {
        ref: II,
        className: "SpectatorViewCatcher"
      })
    }
    const ZB = function(II) {
      const LI = new URLSearchParams(II).get("prepaint");
      return "zero" === LI || "near" === LI ? LI : null
    }("undefined" === typeof window ? "" : window.location.search);

    function jB(II) {
      null !== ZB && console.log(`[prepaint] ${II} at ${Math.round(performance.now())} ms`)
    }
    var QB = eI(42695),
      iB = eI(12724);

    function VB(II) {
      return function(II) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return II("hidden"), () => {};
        let LI, eI = !1;
        const AI = AI => {
            eI || (eI = !0, cancelAnimationFrame(XI), clearTimeout(LI), clearTimeout(aI), II(AI))
          },
          XI = requestAnimationFrame((() => {
            LI = setTimeout((() => {
              AI("frame")
            }), 0)
          })),
          aI = setTimeout((() => {
            AI("backstop")
          }), 1e3);
        return () => {
          eI = !0, cancelAnimationFrame(XI), clearTimeout(LI), clearTimeout(aI)
        }
      }((LI => {
        jB(`starting what waited for the show (${LI})`), (0, We.unstable_batchedUpdates)(II)
      }))
    }
    const EB = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var xB = eI(4340),
      YB = eI(6744);
    const rB = (0, xB.d)() ? (0, aI.lazy)((() => Promise.all([eI.e(314), eI.e(308), eI.e(312), eI.e(296)]).then((() => eI(54657))))) : null,
      RB = (0, aI.memo)((function(II) {
        let {
          shown: LI
        } = II;
        const eI = function(II) {
            const [LI] = (0, aI.useState)((() => new JI.g(II, null === ZB || II ? null : VB)));
            return (0, aI.useEffect)((() => () => {
              LI.dispose()
            }), [LI]), LI
          }(LI),
          [XI] = (0, aI.useState)((() => LI ? null : new QB.g(void 0, void 0, (II => {
            AI.b.noteWorkDuringAdmissionWait(II)
          }))));
        return (0, aI.useEffect)((() => null === XI ? void 0 : (0, QB.q)(XI)), [XI]), (0, aI.useLayoutEffect)((() => {
          LI && (null === XI || void 0 === XI || XI.show(), eI.show())
        }), [LI, eI, XI]), (0, yI.jsx)(JI.c.Provider, {
          value: eI,
          children: (0, yI.jsx)(QB.c.Provider, {
            value: XI,
            children: (0, yI.jsx)(qB, {})
          })
        })
      })),
      qB = (0, aI.memo)((function() {
        const {
          isUiHidden: II,
          isUiHiddenByCamera: LI,
          isUiHiddenByPostMatch: eI,
          isChatFoldedByPostMatch: AI,
          worldPanelHud: KI,
          isTouchScreen: fI
        } = (0, pI.n)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), GI = (0, vT.g)(), uI = (0, le.d)("experimentalNewHud"), TI = vB(), HI = (0, JI.n)(), vI = (0, aI.useRef)(null), cI = (0, zI.j)("showKillfeed");
        return function() {
            const II = (0, JI.n)();
            (0, aI.useEffect)((() => II.whenShown(BI)), [II])
          }(),
          function() {
            const II = (0, zI.j)("inventoryColourOverride");
            (0, aI.useEffect)((() => {
              if (!II) return;
              const {
                panel: LI,
                slot: eI,
                slotSelected: AI,
                slotUnavailable: XI
              } = qL(II), aI = document.documentElement.style;
              return aI.setProperty("--InventoryPanelColour", LI), aI.setProperty("--InventorySlotColour", eI), aI.setProperty("--InventorySlotSelectedColour", AI), aI.setProperty("--InventorySlotUnavailableColour", XI), () => {
                aI.removeProperty("--InventoryPanelColour"), aI.removeProperty("--InventorySlotColour"), aI.removeProperty("--InventorySlotSelectedColour"), aI.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [II])
          }(), oL(), (0, vT.j)(), (0, aI.useLayoutEffect)((() => HI.atShow((() => {
            var II;
            null === (II = vI.current) || void 0 === II || II.classList.remove("PreMounted")
          }))), [HI]),
          function(II, LI) {
            const eI = (0, aI.useContext)(QB.c);
            (0, aI.useEffect)((() => {
              const AI = ZB;
              if (null === AI || null === eI || LI.shown) return;
              let XI = !1,
                aI = null;
              const KI = () => {
                  var LI, eI, XI;
                  null === (LI = aI) || void 0 === LI || LI(), aI = null, null === (eI = II.current) || void 0 === eI || eI.classList.remove(EB[AI]), null === (XI = II.current) || void 0 === XI || XI.removeAttribute("inert")
                },
                SI = eI.whenAllMounted((() => {
                  const LI = II.current;
                  null === LI || pI.e.get("isAppSkipped") ? jB(null === LI ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (XI = !0, LI.setAttribute("inert", ""), LI.classList.add(EB[AI]), jB(`drawing ${AI}`), aI = (0, iB.h)((() => {
                    aI = null, KI(), jB("drawn")
                  })))
                })),
                fI = LI.atShow((() => {
                  null !== aI ? (KI(), jB("cut short as the UI showed")) : XI || jB("not drawn before the UI showed")
                }));
              return () => {
                SI(), fI(), KI()
              }
            }), [II, LI, eI])
          }(vI, HI), (0, aI.useEffect)((() => uI ? HI.whenShown((() => {
            (0, XI.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [uI, HI]), (0, yI.jsxs)(yI.Fragment, {
            children: [(0, yI.jsxs)("div", {
              ref: vI,
              className: SI()("InGameUi", {
                PreMounted: !HI.shown,
                Hidden: II,
                HiddenByCamera: LI,
                HiddenByPostMatch: eI,
                ChatFoldedByPostMatch: AI,
                HiddenByWorldPanel: null !== KI,
                WorldPanelTouchControl: "touchControls" === KI,
                [YB.e]: uI
              }),
              ...TI,
              children: [(0, yI.jsxs)(QB.i, {
                children: [(0, yI.jsx)(MB, {}), (0, yI.jsx)(Da, {}), (0, yI.jsx)(Pa, {})]
              }), (0, yI.jsx)(JI.k, {
                children: (0, yI.jsx)(ka, {})
              }), (0, yI.jsxs)(QB.i, {
                children: [(0, yI.jsx)(ZT, {}), (0, yI.jsx)(rT, {}), fI && (0, yI.jsx)(qT, {})]
              }), (0, yI.jsxs)(QB.i, {
                children: [(0, yI.jsx)(HX, {}), (0, yI.jsx)(hK, {}), (0, yI.jsx)(jK, {}), (0, yI.jsx)(VK, {}), (0, yI.jsx)(rK, {})]
              }), (0, yI.jsx)(JI.k, {
                children: (0, yI.jsx)(aa, {
                  children: (0, yI.jsx)(Xa, {})
                })
              }), (0, yI.jsx)(JI.k, {
                children: (0, yI.jsx)(pa, {})
              }), (0, yI.jsxs)(QB.i, {
                children: [(0, yI.jsx)(VT.b, {}), (0, yI.jsx)(yB, {})]
              }), null, (0, yI.jsxs)(QB.i, {
                children: [(0, yI.jsx)(XH.e, {}), (0, yI.jsx)(aH.d, {})]
              }), (0, yI.jsx)(QB.i, {
                children: (0, yI.jsx)(cX.o, {})
              }), (0, yI.jsxs)(QB.i, {
                children: [uI && (0, yI.jsx)(dH, {
                  showChat: GI
                }), !uI && (0, yI.jsx)(Ih, {
                  showChat: GI
                })]
              }), (0, yI.jsxs)(QB.i, {
                children: [(0, yI.jsx)(SH, {}), (0, yI.jsx)(iT, {}), (0, yI.jsx)(sB, {}), (0, yI.jsx)(cX.n, {})]
              }), (0, yI.jsx)(pH, {
                position: "topRight"
              }), (0, yI.jsxs)("div", {
                className: SI()("RightElements", {
                  RightElementsTouchscreen: fI
                }),
                "data-camera-keeper-host": "",
                children: [(0, yI.jsxs)("div", {
                  className: aK.s,
                  "data-holds-camera-keeper": "",
                  children: [(0, yI.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, yI.jsx)(QB.i, {
                      children: !uI && (0, yI.jsx)(lT.b, {})
                    }), (0, yI.jsx)(QB.i, {
                      children: (0, yI.jsx)(ZI, {})
                    }), (0, yI.jsxs)("div", {
                      className: aK.u,
                      "data-holds-camera-keeper": "",
                      children: [(0, yI.jsx)(QB.i, {
                        children: (0, yI.jsx)(XS.c, {})
                      }), Ae.featureFlags.useSocialFeatures && (0, yI.jsx)(JI.k, {
                        children: (0, yI.jsx)(aS.d, {
                          placement: "inGame"
                        })
                      })]
                    }), Ae.featureFlags.useSocialFeatures && (0, yI.jsx)(JI.k, {
                      children: (0, yI.jsx)(cS, {})
                    }), Ae.featureFlags.useSocialFeatures && (0, yI.jsx)(JI.k, {
                      children: (0, yI.jsx)(US, {})
                    }), cI && (0, yI.jsx)(JI.k, {
                      children: (0, yI.jsx)(HK, {})
                    }), (0, yI.jsx)(QB.i, {
                      children: (0, yI.jsx)(cB.e, {})
                    })]
                  }), Ae.featureFlags.useSocialFeatures && !uI && (0, yI.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, yI.jsx)(QB.i, {
                      children: (0, yI.jsx)(MT.b, {})
                    })
                  })]
                }), (0, yI.jsxs)(QB.i, {
                  children: [(0, yI.jsx)(cX.d, {
                    placement: "topRight"
                  }), (0, yI.jsx)(Lh, {})]
                })]
              }), rB && (0, yI.jsx)(aI.Suspense, {
                fallback: null,
                children: (0, yI.jsx)(rB, {})
              }), (0, yI.jsx)("div", {
                className: "LeftCentre",
                children: (0, yI.jsx)(QB.i, {
                  children: (0, yI.jsx)(zB, {})
                })
              }), (0, yI.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": fI ? "" : void 0,
                children: [(0, yI.jsxs)(JI.k, {
                  children: [(0, yI.jsx)(hI.e, {}), (0, yI.jsx)(DI, {})]
                }), (0, yI.jsx)(QB.i, {
                  children: (0, yI.jsx)(gB, {})
                }), (0, yI.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": fI ? "" : void 0,
                  children: [(0, yI.jsx)("div", {
                    className: SI()("BottomLeftElements", {
                      Touch: fI
                    }),
                    children: (0, yI.jsxs)(QB.i, {
                      children: [(0, yI.jsx)(nS, {}), !fI && !uI && (0, yI.jsx)(vH.c, {}), (0, yI.jsx)(pH, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, yI.jsx)(QB.i, {
                    children: (0, yI.jsx)(oB, {
                      isTouchScreen: fI
                    })
                  }), (0, yI.jsx)(QB.i, {
                    children: (0, yI.jsx)(qK, {
                      isTouchScreen: fI
                    })
                  })]
                })]
              }), (0, yI.jsx)("div", {
                className: "MiddleLeft"
              }), fI && (0, yI.jsx)(QB.i, {
                children: (0, yI.jsx)(EA, {})
              }), (0, yI.jsx)("div", {
                className: "CameraFadeHost",
                ref: ye.o
              })]
            }), (0, yI.jsx)(JI.k, {
              children: (0, yI.jsx)(CH.c, {})
            }), (0, yI.jsx)(JI.k, {
              children: (0, yI.jsx)(eH, {})
            }), (0, yI.jsx)(QB.i, {
              first: !0,
              children: (0, yI.jsx)(HT, {})
            }), (0, yI.jsx)(QB.i, {
              first: !0,
              children: (0, yI.jsx)(wH.i, {})
            }), (0, yI.jsx)(JI.k, {
              children: (0, yI.jsx)(tB, {})
            })]
          })
      }));

    function tB() {
      return (0, aI.useEffect)((() => {
        const II = setTimeout((() => {
          (0, HI.h)()
        }), 0);
        return () => {
          clearTimeout(II), HI.i.dJ(!1)
        }
      }), []), null
    }
    const gB = (0, aI.memo)((function() {
        const II = (0, GI.m)("aimingOverlay", "none");
        (0, sI.e)();
        const LI = (0, zI.l)("middleTextUpper"),
          eI = (0, zI.l)("middleTextLower"),
          AI = "sniper" === II;
        return (0, yI.jsxs)("div", {
          className: "MiddleTextBottom",
          style: AI ? {
            visibility: "hidden"
          } : {},
          children: [(0, yI.jsx)(kB, {
            text: LI,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: PB,
            shown: !AI
          }), (0, yI.jsx)(kB, {
            text: eI,
            className: "MiddleText",
            maxHeightFraction: bB,
            shown: !AI
          })]
        })
      })),
      PB = .3,
      bB = .2;

    function kB(II) {
      let {
        text: LI,
        className: eI,
        maxHeightFraction: AI,
        shown: XI
      } = II;
      const KI = (0, aI.useRef)(null),
        SI = (0, aI.useRef)(null);
      return function(II, LI, eI, AI) {
        (0, aI.useLayoutEffect)((() => {
          const AI = II.current,
            XI = LI.current;
          if (!AI || !XI) return;
          let aI = -1,
            KI = -1;
          const SI = II => (XI.style.setProperty("zoom", String(II)), AI.getBoundingClientRect().height),
            fI = () => {
              const II = document.documentElement.clientHeight * eI;
              let LI = 1;
              if (SI(1) > II) {
                let eI = .5,
                  AI = 1;
                for (let LI = 0; LI < 6; LI++) {
                  const LI = (eI + AI) / 2;
                  SI(LI) <= II ? eI = LI : AI = LI
                }
                LI = eI
              }
              KI = SI(LI), aI = AI.getBoundingClientRect().width
            };
          fI();
          let GI = 0;
          const uI = () => {
              cancelAnimationFrame(GI), GI = requestAnimationFrame(fI)
            },
            yI = new ResizeObserver((() => {
              const {
                width: II,
                height: LI
              } = AI.getBoundingClientRect();
              II === aI && LI === KI || uI()
            }));
          return yI.observe(AI), window.addEventListener("resize", uI), () => {
            yI.disconnect(), window.removeEventListener("resize", uI), cancelAnimationFrame(GI), XI.style.removeProperty("zoom")
          }
        }), [II, LI, eI, AI])
      }(KI, SI, AI, LI.content), (0, aX.e)(XI && LI.hasText, SI, LI.content), (0, yI.jsx)("div", {
        ref: KI,
        className: "MiddleTextFit",
        children: (0, yI.jsx)(KH, {
          ref: SI,
          text: LI,
          className: eI
        })
      })
    }
    const oB = (0, aI.memo)((function(II) {
        let {
          isTouchScreen: LI
        } = II;
        const eI = (0, GI.m)("aimingOverlay", "none");
        (0, sI.e)();
        const AI = (0, zI.j)("useInventory"),
          XI = LI ? 1 : YL.c.scale();
        return (0, yI.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === eI ? "hidden" : void 0,
            zoom: 1 === XI ? void 0 : XI
          },
          children: [(0, yI.jsx)(TI, {}), (0, yI.jsx)(cX.d, {}), (0, yI.jsx)(WB, {}), (0, yI.jsx)(JX, {}), (0, yI.jsx)(JI.k, {
            children: (0, yI.jsx)(DT, {})
          }), (0, yI.jsxs)("div", {
            className: "HotBarRow",
            children: [AI ? (0, yI.jsx)(jL, {}) : (0, yI.jsx)(iL, {}), (0, yI.jsx)(RL, {}), (0, yI.jsx)(pH, {
              position: "hotbar"
            })]
          })]
        })
      })),
      Ih = (0, aI.memo)((function(II) {
        let {
          showChat: LI
        } = II;
        const {
          clientEscMenuOptions: eI,
          sessionReplayRecording: AI,
          isTouchScreen: XI
        } = (0, pI.n)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, sI.e)();
        const KI = (0, zI.j)("hideCoordinates"),
          fI = (0, aI.useRef)(null);
        return (0, aI.useLayoutEffect)((() => (0, aK.I)(fI.current, document.documentElement, aK.d)), []), AS(fI), (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsxs)("div", {
            className: SI()(aK.n, {
              Touchscreen: XI
            }),
            ref: fI,
            children: [(0, yI.jsx)(TH, {
              logoFace: !0
            }), (0, yI.jsx)(mT, {
              show: eI.showFPS,
              asText: AI
            }), !KI && eI.showCoordinates && (0, yI.jsx)(WT, {}), !KI && eI.showChunkCoordinates && (0, yI.jsx)(FT, {}), (0, yI.jsx)(BH, {})]
          }), (0, yI.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, yI.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: LI && (0, yI.jsx)(Me, {})
            })
          })]
        })
      })),
      Lh = (0, aI.memo)((function() {
        var II, LI;
        (0, sI.e)();
        const eI = (0, zI.l)("RightInfoText"),
          AI = null !== (II = null === (LI = (0, zI.j)("survivalOnboarding")) || void 0 === LI ? void 0 : LI.goals) && void 0 !== II ? II : null,
          [XI, KI] = (0, aI.useState)(null);
        (0, HL.k)(XI, ".RightElements");
        const fI = (0, aI.useRef)(null),
          GI = (0, kK.g)(fI, "y", String(eI.hasText)),
          {
            isTouchScreen: TI
          } = (0, pI.n)(["isTouchScreen"]);
        return eI.hasText || AI ? (0, yI.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, yI.jsxs)("div", {
            ref: KI,
            className: "RightInfoStack",
            children: [AI && (0, yI.jsx)(MI, {
              goals: AI
            }), (0, yI.jsx)(KH, {
              ref: fI,
              text: eI,
              className: SI()("RightInfoDiv", {
                Scrollable: TI && (GI.before || GI.after)
              }),
              children: (0, yI.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, yI.jsx)(uI.b, {
                  text: eI.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  42720: (II, LI, eI) => {
    eI.d(LI, {
      e: () => mI
    });
    var AI = eI(73),
      XI = eI(97),
      aI = eI(1309),
      KI = eI.n(aI),
      SI = eI(26),
      fI = eI(5982),
      GI = eI(29),
      uI = eI(1438),
      yI = eI(42099),
      TI = eI(12729),
      HI = eI(1367),
      vI = eI(4473),
      cI = eI(12680),
      JI = eI(12709),
      BI = eI(42652),
      hI = eI(42228),
      pI = eI(12724),
      zI = eI(4850),
      dI = eI(1615),
      CI = eI(791);
    eI(12751);
    var wI = eI(1336);

    function mI() {
      const {
        t: II
      } = (0, uI.C)(), {
        userContext: LI
      } = (0, HI.d)(), eI = (0, AI.useMemo)((() => (0, cI.m)((0, vI.u)(LI))), [LI, LI.getOwnedCosmeticPacks(), LI.dailyDrop]), aI = (0, AI.useRef)(eI);
      aI.current = eI;
      const [KI, mI] = (0, AI.useState)(null), [sI, WI] = (0, AI.useState)(null);
      return (0, AI.useEffect)((() => {
        (0, zI.l)();
        const II = function() {
          return II = (0, dI.o)("joinWarm"), LI = CI.b.join_wait_prewarm_v1, "on" === II ? null : "off" === II ? "joinWarm=off" : "join_waits" === LI ? null : "control arm";
          var II, LI
        }();
        if (null !== II) return void(0, TI.w)(II);
        const LI = "nearZero" === (0, JI.f)();
        let eI, AI = !1,
          XI = !1,
          KI = () => {},
          uI = null,
          HI = !1,
          vI = "pending",
          wI = null;
        const UI = () => !AI && (0, yI.j)() && !SI.e.get("isAppSkipped"),
          sI = () => {
            const II = (0, cI.f)(aI.current),
              LI = II.join(" ");
            if (null === wI || wI.urls !== LI) {
              const eI = {
                urls: LI,
                decoded: "pending"
              };
              wI = eI, (0, pI.j)(II, pI.e, {
                lowPriority: !0
              }).then((II => {
                eI.decoded = II, nI()
              }))
            }
            return "decoded" === wI.decoded
          },
          FI = () => {
            let II = !1;
            if (LI) {
              const LI = (0, cI.l)(aI.current),
                AI = LI >= 0 && !(0, zI.n)("emote wheel highlight");
              if (!(0, zI.n)("emote wheel closed") || AI && !HI) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (AI) {
                var eI;
                if (sI()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: LI
                };
                II = "pending" === (null === (eI = wI) || void 0 === eI ? void 0 : eI.decoded)
              }
            }
            const AI = (0, BI.o)("all");
            if (void 0 !== AI) {
              if ("decoded" === vI) return {
                kind: "line",
                look: (0, zI.b)(BI.l[AI][0]),
                line: AI
              };
              II = II || "pending" === vI
            }
            return II ? "wait" : null
          },
          lI = (II, LI) => {
            const eI = performance.now(),
              aI = (0, zI.o)(II.look),
              SI = KI => {
                uI = null, AI || ("line" === II.kind ? WI(null) : mI({
                  Ey: !1,
                  highlightSlotIdx: null
                })), KI && aI(), (0, TI.u)(II.look, KI ? "drawn" : "cut short as the join's waits closed", performance.now() - eI), LI(), XI = !1
              };
            uI = () => {
              KI(), SI(!1)
            }, "line" === II.kind ? WI(II.line) : (HI = !0, mI({
              Ey: !0,
              highlightSlotIdx: II.highlightSlotIdx
            })), KI = (0, pI.h)((() => {
              if ("emote wheel highlight" !== II.look) return SI(!0), void nI();
              const LI = setTimeout((() => {
                SI(!0), nI()
              }), JI.e);
              KI = () => {
                clearTimeout(LI)
              }
            }))
          };

        function nI() {
          if (XI || !UI()) return;
          const II = FI();
          if ("wait" !== II) {
            if (null === II) return HI = !1, void mI(null);
            XI = !0, KI = (0, pI.r)(pI.m, (II => {
              const LI = UI() ? FI() : null;
              if ("wait" === LI || null === LI) return II(), XI = !1, void nI();
              lI(LI, II)
            }))
          }
        }
        const DI = () => {
            null !== uI ? uI() : (KI(), XI = !1)
          },
          OI = () => {
            DI(), HI = !1, mI(null)
          };
        (0, pI.j)(Object.values(hI.c), BI.d, {
          lowPriority: !0
        }).then((II => {
          vI = II, nI()
        })), sI();
        const MI = (0, yI.m)((() => {
            clearTimeout(eI), (0, yI.j)() ? nI() : eI = setTimeout((() => {
              (0, yI.j)() || OI()
            }), 0)
          })),
          NI = fI.b.onShownPackChange(zI.l),
          ZI = GI.i.subscribe("appManagerUpdated|isAppSkipped", (II => {
            II ? OI() : nI()
          }));
        return nI(), () => {
          AI = !0, clearTimeout(eI), MI(), NI(), GI.i.unsubscribe(ZI), DI()
        }
      }), []), (0, wI.jsxs)(wI.Fragment, {
        children: [null !== KI && (0, XI.createPortal)((0, wI.jsx)(UI, {
          slots: eI,
          look: KI,
          centreLabel: (0, cI.g)(eI, KI.highlightSlotIdx, II)
        }), document.body), null !== sI && (0, wI.jsx)(BI.f, {
          index: sI
        })]
      })
    }

    function UI(II) {
      let {
        slots: LI,
        look: eI,
        centreLabel: XI
      } = II;
      const aI = (0, AI.useRef)(null);
      return (0, AI.useLayoutEffect)((() => {
        var II;
        null === (II = aI.current) || void 0 === II || II.toggleAttribute("inert", !0)
      }), []), (0, wI.jsx)("div", {
        ref: aI,
        className: KI()((0, cI.h)({
          closed: !0,
          closedDrawing: eI.Ey,
          closedHighlight: null !== eI.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, wI.jsx)(cI.d, {
          slots: LI,
          highlightedSlotIdx: eI.highlightSlotIdx,
          centreLabel: XI
        })
      })
    }
  },
  42704: (II, LI, eI) => {
    eI.d(LI, {
      d: () => iI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(757),
      SI = eI(9355),
      fI = eI(2593),
      GI = eI(2599),
      uI = eI(1438),
      yI = eI(4284),
      TI = eI(42708),
      HI = eI(2759),
      vI = eI(121),
      cI = eI(29),
      JI = eI(42172),
      BI = eI(703),
      hI = eI(424),
      pI = eI(435),
      zI = eI(1518),
      dI = eI(2750);

    function CI(II, LI) {
      var eI;
      let {
        name: AI,
        ranks: XI,
        cosmetics: aI
      } = II;
      const KI = (null !== (eI = null === LI || void 0 === LI ? void 0 : LI.tags) && void 0 !== eI ? eI : []).flatMap((II => 0 === II.length ? II : [...II, String.fromCharCode(8198)])),
        SI = (null === aI || void 0 === aI ? void 0 : aI.nameColour) === BI.c || null === aI || void 0 === aI ? void 0 : aI.nameColour;
      return [...KI, ...(0, hI.l)(XI, AI, SI)]
    }
    var wI = eI(42181),
      mI = eI(5423),
      UI = eI(4821),
      sI = eI(4812),
      WI = eI(4843),
      FI = eI(4081),
      lI = eI(6420),
      nI = eI(2492),
      DI = eI(1336);
    const OI = (0, AI.memo)((function(II) {
      let {
        playerId: LI,
        player: eI,
        row: XI,
        columnKeys: KI,
        inTeamTable: SI,
        isOtherPlayer: fI,
        isFriend: GI,
        hiddenNames: uI
      } = II;
      const yI = (0, AI.useRef)(null),
        {
          name: TI,
          cosmetics: BI
        } = eI,
        hI = (0, mI.n)(fI, TI, uI),
        pI = SI ? null : null === XI || void 0 === XI ? void 0 : XI.colour,
        zI = (0, AI.useMemo)((() => (0, HI.e)(pI, (II => CSS.supports("color", II)))), [pI]);
      ! function(II, LI, eI) {
        (0, AI.useLayoutEffect)((() => {
          const eI = II.current;
          if (!LI || !eI) return;
          const AI = [...eI.querySelectorAll(".LobbyLeaderboardValueBg")],
            XI = AI.map((II => II.parentElement)),
            aI = () => {
              const II = eI.offsetWidth,
                LI = XI.map((II => II.offsetLeft + II.clientLeft));
              AI.forEach(((eI, AI) => {
                eI.style.backgroundSize = `${II}px 100%`, eI.style.backgroundPosition = LI[0] - LI[AI] + "px 0"
              }))
            };
          aI();
          const KI = new ResizeObserver(aI);
          for (const II of XI) KI.observe(II);
          return () => {
            KI.disconnect();
            for (const II of AI) II.style.backgroundSize = "", II.style.backgroundPosition = ""
          }
        }), [II, LI, eI])
      }(yI, zI.backgroundImage, KI);
      const dI = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            cI.i.zy("OpenReportMenu", {
              playerEId: LI,
              playerName: TI,
              Xy: null,
              serverChatMsgId: null
            })
          }
        },
        OI = (0, WI.d)(yI, (() => {
          var II;
          return {
            ...(0, mI.l)(LI, TI),
            showLocation: !1,
            status: null,
            extraActions: [dI],
            moderationActions: null === TI ? [] : (0, wI.c)(TI),
            friendRequestSource: "leaderboard",
            anchor: null !== (II = yI.current.querySelector(".PlayerPfpAndName")) && void 0 !== II ? II : yI.current
          }
        }), [LI, TI], hI);
      return (0, DI.jsxs)("tr", {
        ref: yI,
        className: aI()({
          LobbyLeaderboardOwnRow: !fI
        }),
        "data-pad-focusable": hI || void 0,
        "data-pad-key": `player:${LI}`,
        [sI.e]: hI || void 0,
        onClick: hI ? OI.toggle : void 0,
        onContextMenu: hI ? II => {
          OI.openOnContextMenu(II, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: hI ? II => {
          (0, UI.c)(II, (() => (0, mI.l)(LI, TI).playerSocialPreview))
        } : void 0,
        children: [KI.map((II => {
          var LI, AI;
          return (0, DI.jsxs)("td", {
            className: aI()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === II,
              LobbyLeaderboardValueHighlighted: !fI && ("name" === II || !!pI)
            }),
            children: [(0, DI.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === II && (0, DI.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [BI && (0, DI.jsx)(FI.c, {
                  cosmetics: BI
                }), (0, DI.jsx)(nI.b, {
                  text: CI(eI, XI),
                  friendBadgeFor: GI ? TI : void 0
                })]
              }), "name" !== II && (0, DI.jsx)(nI.b, {
                text: null !== (LI = null === XI || void 0 === XI || null === (AI = XI.values) || void 0 === AI ? void 0 : AI[II]) && void 0 !== LI ? LI : ""
              })]
            }), (0, DI.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: zI
            })]
          }, II)
        })), fI && !hI && (0, DI.jsx)(JI.d, {
          triggerElementRef: yI,
          options: [{
            icon: dI.icon,
            text: dI.text,
            onPointerDown: dI.onClick
          }, ...null === TI || vI.featureFlags.useSocialFeatures ? [] : (0, lI.c)(null, TI)]
        })]
      })
    }));
    var MI = eI(42712),
      NI = eI(7793),
      ZI = eI(1360),
      jI = eI(1114);

    function QI(II) {
      return function(II, LI) {
        return Math.round(II / Math.max(1.35 * LI, 11))
      }(II, (0, yI.Z)(document))
    }
    const iI = (0, AI.memo)((function(II) {
      let {
        fillsPage: LI = !1,
        teamColumns: eI = null
      } = II;
      const {
        t: XI
      } = (0, uI.C)(), yI = (0, MI.c)(), HI = (0, fI.m)("players"), vI = (0, fI.m)("lobbyLeaderboardRows"), cI = (0, fI.m)("hiddenPlayerNames"), JI = (0, jI.m)(QI), hI = (0, ZI.u)() && null !== eI, wI = (0, AI.useRef)(new Map), mI = (0, AI.useRef)(1), [, UI] = (0, AI.useReducer)((II => II + 1), 0);
      (0, AI.useEffect)((() => (0, GI.c)(UI)), []);
      const sI = (0, AI.useMemo)((() => eI ? ["name", ...eI] : Object.keys(null !== yI && void 0 !== yI ? yI : {}).filter((II => !0 !== yI[II].hidden))), [yI, eI]);
      if (!yI) return null;
      const WI = Object.keys(yI);
      WI.sort(((II, LI) => yI[II].sortPriority - yI[LI].sortPriority));
      const FI = [...HI.ids];
      FI.sort(((II, LI) => {
        var eI, AI;
        const XI = null === (eI = vI[II]) || void 0 === eI ? void 0 : eI.values,
          aI = null === (AI = vI[LI]) || void 0 === AI ? void 0 : AI.values;
        if (!XI || !aI) return 0;
        for (const KI of WI) {
          const II = XI[KI],
            LI = aI[KI];
          let eI = 0;
          if ("string" == typeof II && "string" == typeof LI ? eI = II.localeCompare(LI) : "number" == typeof II && "number" == typeof LI ? eI = II - LI : "number" == typeof II && "string" == typeof LI ? eI = 1 : "string" == typeof II && "number" == typeof LI && (eI = -1), eI) return eI * ("ascending" === yI[KI].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const lI = II => {
        var LI, eI;
        return null === (LI = vI[II]) || void 0 === LI || null === (eI = LI.values) || void 0 === eI ? void 0 : eI[KI.I.team]
      };
      let iI, VI = [FI];
      if (LI) {
        const II = II => {
            const LI = "object" === typeof II ? [II].flat() : [String(II)];
            return function(II, LI) {
              let eI = .65 * Math.max(...II.split("\n").map((II => II.length)));
              for (const XI of LI)
                if ("object" === typeof XI && "icon" in XI) eI += 1.8;
                else if ("object" === typeof XI && "entityName" in XI) {
                var AI;
                eI += 1.35 * (null !== (AI = XI.ranks) && void 0 !== AI ? AI : []).filter((II => BI.g[II].visible)).length
              } else(0, pI.Vb)(XI) && (eI += (0, dI.u)(XI, 16).width / 16 + .7);
              return eI
            }((0, TI.b)(XI, LI, cI), LI)
          },
          LI = sI.reduce(((LI, eI) => {
            var AI, XI;
            const aI = FI.map((LI => {
                var AI, XI, aI;
                return II("name" === eI ? CI(HI.byId[LI], vI[LI]) : null !== (AI = null === (XI = vI[LI]) || void 0 === XI || null === (aI = XI.values) || void 0 === aI ? void 0 : aI[eI]) && void 0 !== AI ? AI : "")
              })),
              KI = Math.max(null !== (AI = wI.current.get(eI)) && void 0 !== AI ? AI : 0, II(null !== (XI = yI[eI].displayName) && void 0 !== XI ? XI : ""), ...aI);
            return wI.current.set(eI, KI), LI + function(II, LI) {
              return ("name" === II ? Math.min(2 + Math.max(LI, .65 * zI.g), 32) : Math.min(LI, 24)) + 1
            }(eI, KI)
          }), 0);
        eI ? VI = function(II, LI, eI) {
          const AI = new Map;
          for (const aI of II) {
            var XI;
            const II = LI(aI);
            AI.set(II, [...null !== (XI = AI.get(II)) && void 0 !== XI ? XI : [], aI])
          }
          return [...AI.values()].sort(((II, LI) => Number(LI.includes(eI)) - Number(II.includes(eI))))
        }(FI, lI, HI.localId) : (VI = function(II, LI, eI, AI) {
          const XI = Math.min(AI, Math.round(II.length / 5)),
            aI = Math.max(XI, Math.round(II.length / 7)),
            KI = Math.max(1, Math.min(aI, Math.floor(eI / LI)));
          return Array.from({
            length: KI
          }, ((LI, eI) => II.slice(Math.ceil(eI * II.length / KI), Math.ceil((eI + 1) * II.length / KI))))
        }(FI, LI, JI, mI.current), mI.current = VI.length);
        const AI = VI.map((II => II.length));
        iI = {
          "--rows": Math.max(1, hI ? FI.length : Math.max(...AI)),
          "--headings": hI ? VI.length : 1,
          "--tablesEms": (hI ? 1 : VI.length) * LI
        }
      }
      const EI = II => {
          var LI;
          const eI = II.includes(HI.localId),
            AI = II.length,
            aI = 1 === AI ? XI("lobbyManage:playerCountOne") : XI("lobbyManage:playerCount", {
              count: String(AI)
            });
          return (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)("b", {
              children: (0, DI.jsx)(nI.b, {
                text: null !== (LI = lI(II[0])) && void 0 !== LI ? LI : ""
              })
            }), eI && XI("lobbyManage:yourTeam"), eI && !hI && " \u2022 ", !(eI && hI) && aI]
          })
        },
        xI = II => sI.map((LI => {
          var AI;
          const XI = null !== eI && "name" === LI;
          return {
            key: LI,
            header: (0, DI.jsxs)("div", {
              className: aI()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === LI
              }),
              children: [XI && EI(II), !XI && (0, DI.jsx)(nI.b, {
                text: null !== (AI = yI[LI].displayName) && void 0 !== AI ? AI : ""
              })]
            })
          }
        })),
        YI = SI.b.lobbyLeaderboardInfo.name.displayName,
        rI = !eI && 1 === sI.length && yI[sI[0]].displayName === YI;
      return (0, DI.jsx)("div", {
        className: aI()("LobbyLeaderboard", {
          FillsPage: LI,
          NoHeadings: rI,
          ByTeam: eI,
          Stacked: hI
        }),
        children: (0, DI.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: iI,
          children: VI.map(((II, LI) => {
            var AI;
            return (0, DI.jsx)(NI.b, {
              columns: xI(II),
              style: eI ? {
                "--team": null === (AI = vI[II[0]]) || void 0 === AI ? void 0 : AI.colour
              } : void 0,
              rows: II,
              getRowKey: II => II,
              renderRow: II => {
                const LI = HI.byId[II];
                return (0, DI.jsx)(OI, {
                  playerId: II,
                  player: LI,
                  row: vI[II],
                  columnKeys: sI,
                  inTeamTable: null !== eI,
                  isOtherPlayer: II !== HI.localId,
                  isFriend: (0, GI.f)(LI.name, cI),
                  hiddenNames: cI
                })
              }
            }, LI)
          }))
        })
      })
    }))
  },
  42708: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      c: () => KI
    });
    var AI = eI(441),
      XI = eI(1438);

    function aI(II, LI, eI) {
      return LI.map((LI => {
        if ("string" === typeof LI) return LI;
        const AI = "str" in LI ? LI.str : LI;
        return "string" === typeof AI ? AI : "entityName" in AI ? AI.entityName : "translationKey" in AI ? II(AI.translationKey, (0, XI.s)(AI.params, eI)) : ""
      })).join("")
    }

    function KI(II, LI, eI, aI, KI) {
      return KI - aI < 6e4 ? II(`${eI}JustNow`) : II(eI, {
        time: (0, AI.Y)((0, XI.o)(LI, eI), aI, KI)
      })
    }
  },
  42629: (II, LI, eI) => {
    eI.d(LI, {
      b: () => dI,
      d: () => zI
    });
    var AI = eI(3867),
      XI = eI(1840),
      aI = eI(73),
      KI = eI(42634),
      SI = eI(3834),
      fI = eI(1565),
      GI = eI(2532),
      uI = eI(2492),
      yI = eI(1853),
      TI = eI(1438),
      HI = eI(42643),
      vI = eI(1309),
      cI = eI.n(vI),
      JI = eI(1702),
      BI = eI(1771),
      hI = eI(1543),
      pI = eI(1336);
    const zI = "SleepingOverlay";

    function dI() {
      const {
        t: II
      } = (0, TI.C)(), [LI, eI] = (0, aI.useState)(!1), [vI, dI] = (0, aI.useState)(null), [wI, mI] = (0, aI.useState)(1), [UI, sI] = (0, aI.useState)(!1), [WI, FI] = (0, aI.useState)(!1), lI = (0, aI.useRef)(0), nI = (0, aI.useRef)(!1), DI = (0, aI.useRef)(!1), OI = (0, aI.useRef)(), MI = (0, aI.useRef)(null);

      function NI() {
        const II = null !== vI && void 0 !== vI ? vI : "Rested Speed";
        GI.gameBridge.send("wakeUp", WI ? II : null), MI.current = null, eI(!1), dI(null), mI(1), sI(!1), FI(!1)
      }

      function ZI() {
        return !UI && (NI(), !0)
      }
      return (0, XI.i)("PlayerPhysicsTypeUpdate", (II => {
        II !== MI.current && (MI.current = II, II === KI.m.SLEEPING ? (DI.current || (lI.current = GI.gameBridge.lookup("cameraZoom", null), DI.current = !0), nI.current = !0, GI.gameBridge.send("setCameraZoom", 3), eI(!0), mI(function() {
          for (const II of GI.gameBridge.lookup("blocksStandingOn", null)) {
            if (HI.b.leafBeds.includes(II)) return console.log(`Found leaf bed: ${II}`), 1;
            if (HI.b.woolBeds.includes(II)) return console.log(`Found woold bed: ${II}`), 2;
            if (HI.b.strongBeds.includes(II)) return console.log(`Found strong bed ${II}`), 3
          }
          return 1
        }())) : (DI.current = !1, eI(!1), dI(null), mI(1)))
      })), (0, aI.useEffect)((() => () => {
        (0, fI.v)(zI)
      }), []), (0, aI.useEffect)((() => {
        LI ? (0, fI.x)(zI) : ((0, fI.v)(zI), nI.current && (GI.gameBridge.send("setCameraZoom", lI.current), nI.current = !1))
      }), [LI]), (0, hI.p)("overlay", OI, ZI, LI), (0, pI.jsx)(AI.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: LI,
        timeout: 300,
        nodeRef: OI,
        unmountOnExit: !0,
        children: (0, pI.jsx)("div", {
          ref: OI,
          onClick: II => {
            ZI() && II.stopPropagation()
          },
          children: (0, pI.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, pI.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: SI.f.map((LI => (0, pI.jsxs)(CI, {
                restedEffect: LI,
                oS: vI,
                setChosenRestedEffect: dI,
                children: [(0, pI.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, pI.jsx)(uI.b, {
                    text: [{
                      icon: LI
                    }]
                  }), SI.d[LI].shortName]
                }), (0, pI.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: II(SI.d[LI].description, {
                    time: SI.d[LI].effectLevelDurations[wI] / 6e4
                  })
                })]
              }, LI)))
            }), (0, pI.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, pI.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, pI.jsxs)(yI.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: II => {
                  WI ? NI() : (sI(!0), (0, JI.pb)((() => {
                    sI(!1), FI(!0)
                  }), !0)), II.stopPropagation()
                },
                loading: UI,
                children: [!WI && (0, pI.jsxs)(pI.Fragment, {
                  children: [(0, pI.jsx)(BI.d, {
                    name: "film"
                  }), " ", II("classicGame:watchAdToGetRestedPerk")]
                }), WI && II("classicGame:wakeUp")]
              }), (0, pI.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, pI.jsx)("div", {
                  className: cI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === wI
                  }),
                  children: (0, pI.jsx)(uI.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, pI.jsx)("div", {
                  className: cI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === wI
                  }),
                  children: (0, pI.jsx)(uI.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, pI.jsx)("div", {
                  className: cI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === wI
                  }),
                  children: (0, pI.jsx)(uI.b, {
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
    const CI = (0, aI.memo)((function(II) {
      let {
        children: LI,
        restedEffect: eI,
        oS: AI,
        setChosenRestedEffect: XI
      } = II;
      return eI === AI ? (0, pI.jsx)(yI.k, {
        onClick: II => {
          II.stopPropagation()
        },
        children: LI
      }) : (0, pI.jsx)(yI.g, {
        onClick: II => {
          XI(eI), II.stopPropagation()
        },
        children: LI
      })
    }))
  },
  42367: (II, LI, eI) => {
    eI.d(LI, {
      b: () => cI,
      f: () => vI,
      g: () => pI,
      i: () => BI,
      k: () => hI,
      l: () => JI,
      n: () => HI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(42359),
      SI = eI(29),
      fI = eI(4102),
      GI = eI(1541),
      uI = eI(6254),
      yI = eI(42371),
      TI = eI(1336);

    function HI(II, LI) {
      const eI = (0, AI.useRef)(null);
      return (0, AI.useLayoutEffect)((() => (KI.e.set(II, eI.current, LI), () => {
        KI.e.set(II, null)
      })), [II, LI]), eI
    }
    const vI = {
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
      cI = (0, AI.forwardRef)((function(II, LI) {
        let {
          slot: eI,
          canvasZone: XI = !1,
          lit: KI = !1,
          label: fI,
          className: GI,
          children: yI,
          ...HI
        } = II;
        return (0, AI.useEffect)((() => (SI.i.zy(uI.b), uI.j)), []), (0, TI.jsx)("div", {
          ref: LI,
          className: aI()("TouchKeyHit", `TouchSlot${eI}`, GI, {
            CanvasZone: XI
          }),
          ...HI,
          children: (0, TI.jsxs)("div", {
            className: aI()("TouchKey", {
              Lit: KI,
              Labelled: void 0 !== fI
            }),
            children: [yI, void 0 !== fI && (0, TI.jsx)("span", {
              className: "TouchKeyLabel",
              children: fI
            })]
          })
        })
      }));

    function JI(II, LI) {
      (0, AI.useEffect)((() => () => {
        LI.current && (LI.current = !1, (0, fI.k)(II, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function BI(II) {
      const LI = LI => eI => {
        (0, GI.j)(eI.currentTarget, LI), II(LI, eI.nativeEvent)
      };
      return {
        onPointerDown: LI(!0),
        onPointerUp: LI(!1),
        onPointerCancel: LI(!1)
      }
    }

    function hI(II, LI) {
      const eI = (0, AI.useRef)(!1);
      JI(II, eI);
      const XI = (0, AI.useRef)(null),
        aI = (LI, AI) => {
          LI && eI.current && (0, fI.k)(II, !1, AI), eI.current = LI, (0, fI.k)(II, LI, AI)
        },
        KI = () => {
          eI.current && (XI.current && (0, GI.j)(XI.current, !1), aI(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, AI.useEffect)((() => {
        LI || KI()
      }), [LI]);
      const SI = (0, yI.e)(KI, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: XI,
        handlers: {
          ...SI,
          ...BI(aI)
        }
      }
    }

    function pI(II, LI) {
      return II.filter((II => null !== II)).slice(0, LI.length).map(((II, eI) => {
        const XI = LI[eI];
        return (0, TI.jsx)(AI.Fragment, {
          children: II.render(XI)
        }, `${II.id}:${XI}`)
      }))
    }
  },
  42148: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      e: () => SI,
      g: () => GI
    });
    var AI = eI(73);
    const XI = new Set,
      aI = new Set;

    function KI() {
      for (const II of aI) II()
    }

    function SI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, AI.useEffect)((() => II ? function() {
        const II = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return XI.add(II), KI(), () => {
          XI.delete(II) && KI()
        }
      }(LI) : void 0), [II, LI]), (0, AI.useEffect)((() => {
        II && KI()
      }), [II, eI])
    }

    function fI() {
      const II = [];
      for (const {
          element: eI
        }
        of XI) {
        var LI;
        if (null === eI) return {
          anywhere: !0,
          boxes: []
        };
        const AI = null === (LI = eI.current) || void 0 === LI ? void 0 : LI.getBoundingClientRect();
        AI && AI.width > 0 && II.push(AI)
      }
      return {
        anywhere: !1,
        boxes: II
      }
    }

    function GI(II) {
      return aI.add(II), () => {
        aI.delete(II)
      }
    }
  },
  42421: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI
    });
    var AI = eI(12602),
      XI = eI(2593),
      aI = eI(1840);

    function KI(II) {
      (0, XI.c)("shotDamageToShow", II);
      const LI = (0, AI.h)(II);
      (0, aI.i)("yourAttackHit", LI), (0, aI.i)("localGunHitmarker", II), (0, aI.i)("damagedByOtherPlayer", LI)
    }
  },
  42371: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI
    });
    var AI = eI(73);
    const XI = new Set;

    function aI(II) {
      const LI = new Set(Array.from(II.touches, (II => II.identifier)));
      for (const eI of XI) {
        for (const II of eI.ids) LI.has(II) || eI.ids.delete(II);
        if (0 === eI.ids.size) {
          XI.delete(eI);
          eI.pressesOnPointerDown && "touchstart" === II.type && Array.from(II.changedTouches).some((II => II.target instanceof Node && eI.element.contains(II.target))) || eI.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const SI of ["touchstart", "touchmove"]) window.addEventListener(SI, aI, {
        capture: !0,
        passive: !0
      });

    function KI(II) {
      let {
        pressesOnPointerDown: LI = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eI = (0, AI.useRef)(II);
      eI.current = II;
      const aI = (0, AI.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: LI,
        release: () => {
          eI.current()
        }
      });
      (0, AI.useEffect)((() => {
        const II = aI.current;
        return () => {
          XI.delete(II), II.ids.clear()
        }
      }), []);
      const KI = II => {
        const LI = aI.current;
        for (const eI of Array.from(II.changedTouches)) LI.ids.delete(eI.identifier);
        0 === LI.ids.size && XI.delete(LI)
      };
      return {
        onTouchStart: II => {
          const LI = aI.current;
          LI.element = II.currentTarget;
          for (const eI of Array.from(II.changedTouches)) eI.target instanceof Node && II.currentTarget.contains(eI.target) && LI.ids.add(eI.identifier);
          LI.ids.size > 0 && XI.add(LI)
        },
        onTouchEnd: KI,
        onTouchCancel: KI
      }
    }
  },
  42467: (II, LI, eI) => {
    eI.d(LI, {
      d: () => yI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(2203),
      SI = eI(1853),
      fI = eI(1864),
      GI = eI(1771),
      uI = eI(1336);

    function yI(II) {
      let {
        label: LI,
        icon: eI,
        placeholder: XI,
        onSubmit: yI
      } = II;
      const TI = (0, AI.useRef)(null),
        [HI, vI] = (0, AI.useState)(""),
        [cI, JI] = (0, AI.useState)("Enter"),
        [BI, hI] = (0, AI.useState)(null);
      (0, AI.useEffect)((() => {
        if ("Success" !== cI && "Error" !== cI) return;
        const II = setTimeout((() => {
          "Success" === cI && TI.current && (TI.current.value = "", vI("")), JI("Enter")
        }), "Success" === cI ? 1e3 : 4e3);
        return () => {
          clearTimeout(II)
        }
      }), [cI]);
      const pI = () => {
        const II = HI.trim();
        "" !== II && "Enter" === cI && (JI("Loading"), yI(II).then((II => {
          TI.current && ("error" in II ? null === II.error ? JI("Enter") : (hI(II.error), JI("Error")) : JI("Success"))
        })))
      };
      return (0, uI.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: II => {
          II.target === TI.current && "Escape" !== II.key && II.stopPropagation()
        },
        children: [(0, uI.jsxs)("div", {
          className: aI()("AddFriendBodyOverlay", `AddFriendBodyOverlay${cI}`),
          children: ["Loading" === cI && (0, uI.jsx)(fI.e, {}), "Success" === cI && (0, uI.jsx)(GI.d, {
            name: "check"
          }), "Error" === cI && BI]
        }), (0, uI.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, uI.jsx)(KI.c, {
            className: "PlayerSearchInput",
            domRef: TI,
            maxLength: 32,
            placeholderText: XI,
            ariaLabel: XI,
            stopPropagation: !1,
            onValueChange: II => {
              vI(II)
            },
            onEnter: pI
          }), (0, uI.jsxs)(SI.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== cI || "" === HI.trim(),
            onClick: pI,
            children: [(0, uI.jsx)(GI.d, {
              name: eI
            }), " ", LI]
          })]
        })]
      })
    }
  },
  42445: (II, LI, eI) => {
    eI.d(LI, {
      b: () => yI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1438),
      SI = eI(1771),
      fI = eI(1336);
    const GI = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      uI = ["unlisted", "public", "whitelist", "private"];

    function yI(II) {
      let {
        visibility: LI,
        onPick: eI
      } = II;
      const {
        t: XI
      } = (0, KI.C)(), yI = (0, AI.useRef)([]);
      return (0, fI.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": XI("worldSocial:whoCanJoin"),
        children: uI.map(((II, AI) => {
          const KI = II === LI;
          return (0, fI.jsxs)("button", {
            ref: II => {
              yI.current[AI] = II
            },
            type: "button",
            className: aI()("WorldSocialTile", {
              WorldSocialTileSelected: KI
            }),
            "aria-pressed": KI,
            tabIndex: KI ? 0 : -1,
            onKeyDown: II => {
              ((II, LI) => {
                const eI = "ArrowRight" === II.key || "ArrowDown" === II.key ? 1 : "ArrowLeft" === II.key || "ArrowUp" === II.key ? -1 : 0;
                var AI;
                0 !== eI && (II.preventDefault(), null === (AI = yI.current[(LI + eI + uI.length) % uI.length]) || void 0 === AI || AI.focus())
              })(II, AI)
            },
            onClick: () => {
              eI(II)
            },
            children: [(0, fI.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, fI.jsx)(SI.d, {
                name: GI[II]
              })
            }), (0, fI.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, fI.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: XI(`worldSocial:${II}`)
              }), (0, fI.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: XI(`worldSocial:${II}Description`)
              })]
            })]
          }, II)
        }))
      })
    }
  },
  42461: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI
    });
    var AI = eI(1438),
      XI = eI(5274),
      aI = eI(6636),
      KI = eI(1336);

    function SI(II) {
      let {
        gy: LI,
        children: eI,
        ...SI
      } = II;
      const {
        t: fI
      } = (0, AI.C)();
      return (0, KI.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          LI.onChange(!LI.on)
        },
        children: (0, KI.jsx)(XI.c, {
          ...SI,
          opensProfileCard: !1,
          children: (0, KI.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: II => {
              II.stopPropagation()
            },
            children: [eI, (0, KI.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, KI.jsx)(aI.e, {
                checked: LI.on,
                disabled: !1,
                ariaLabel: fI("worldSocial:letJoin", {
                  playerName: SI.playerSocialPreview.name
                }),
                onChange: II => {
                  LI.onChange(II.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42443: (II, LI, eI) => {
    eI.d(LI, {
      c: () => hI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1438),
      SI = eI(2120),
      fI = eI(121),
      GI = eI(26),
      uI = eI(1887),
      yI = eI(5322),
      TI = eI(6539),
      HI = eI(39065),
      vI = eI(1853),
      cI = eI(1771),
      JI = eI(1533),
      BI = eI(1336);

    function hI(II) {
      let {
        worldCode: LI,
        message: eI,
        discordInvite: XI,
        pending: hI
      } = II;
      const {
        t: pI
      } = (0, KI.C)(), {
        isTouchScreen: zI
      } = (0, GI.n)(["isTouchScreen"]), [dI] = (0, AI.useState)(zI), CI = fI.featureFlags.canUseInviteLinks || (0, yI.d)(), wI = (0, HI.i)(CI && null === eI), [mI, UI] = (0, yI.i)(), sI = (0, AI.useRef)(null);
      if (null !== eI) return (0, BI.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, BI.jsx)(cI.d, {
          name: "lock"
        }), (0, BI.jsx)("span", {
          children: eI
        })]
      });
      const WI = CI ? wI : LI,
        FI = dI && CI && (0, yI.e)(),
        lI = II => {
          null !== WI && (0, yI.g)(WI, {
            useShareSheet: II,
            shareText: pI("socialBar:worldLinkShareText"),
            onOutcome: II => {
              if ((0, uI.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== II || CI ? II : "code"
                }), "copied" === II) UI();
              else if ("failed" === II) {
                var LI;
                null === (LI = sI.current) || void 0 === LI || LI.focus(), SI.i.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, BI.jsxs)("div", {
        className: aI()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: FI
        }),
        children: [!CI && (0, BI.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: pI("worldSocial:worldCode")
        }), (0, BI.jsx)(JI.b, {
          as: "input",
          level: 2,
          surface: "input",
          ref: sI,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== WI && void 0 !== WI ? WI : "",
          "aria-label": pI(CI ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: II => {
            II.currentTarget.select()
          }
        }), (0, BI.jsxs)(vI.f, {
          className: "WorldSocialCopy",
          disabled: hI || null === WI,
          onClick: () => {
            lI(!1)
          },
          children: [(0, BI.jsx)(cI.d, {
            name: mI ? "check" : "copy"
          }), " ", pI(mI ? "general:copied" : "general:copy")]
        }), XI && (0, BI.jsxs)(vI.f, {
          className: "WorldSocialCopy",
          disabled: hI,
          onClick: TI.openDiscordInvite,
          children: [(0, BI.jsx)(cI.d, {
            name: "user-plus"
          }), " ", pI("general:invite")]
        }), FI && (0, BI.jsxs)(vI.f, {
          className: "WorldSocialShare",
          disabled: hI || null === WI,
          onClick: () => {
            lI(!0)
          },
          children: [(0, BI.jsx)(cI.d, {
            name: "up-from-bracket"
          }), " ", pI("worldSocial:share")]
        })]
      })
    }
  },
  42452: (II, LI, eI) => {
    eI.d(LI, {
      e: () => HI,
      i: () => TI,
      l: () => yI
    });
    var AI = eI(703),
      XI = eI(1438),
      aI = eI(2102),
      KI = eI(5274),
      SI = eI(4810),
      fI = eI(1853),
      GI = eI(42461),
      uI = eI(1336);

    function yI(II, LI) {
      var eI;
      return {
        isError: !1,
        name: II,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== LI && void 0 !== LI ? LI : {},
        nameColour: null !== (eI = null === LI || void 0 === LI ? void 0 : LI.nameColour) && void 0 !== eI ? eI : AI.c,
        location: {
          status: "offline"
        }
      }
    }

    function TI(II) {
      let {
        player: LI,
        isFriend: eI = !1,
        status: AI,
        showLocation: fI = void 0 === AI,
        gy: yI,
        onSendFriendRequest: TI,
        actions: HI,
        zIndex: vI
      } = II;
      const {
        t: cI
      } = (0, XI.C)();
      let JI = AI;
      null !== yI && void 0 !== yI && yI.on && (JI = (0, uI.jsxs)(uI.Fragment, {
        children: [null !== AI && void 0 !== AI ? AI : (0, uI.jsx)(SI.d, {
          socialPreview: LI
        }), (0, uI.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", cI("worldSocial:canJoin")]
        })]
      }));
      const BI = {
        playerSocialPreview: LI,
        isFriend: eI,
        hideFriendBadge: !0,
        onFriendRemoved: eI ? II => {
          aI.d.removeFriendFromState(II)
        } : void 0,
        status: JI,
        showLocation: fI,
        onSendFriendRequest: TI,
        zIndex: vI
      };
      return yI ? (0, uI.jsx)(GI.c, {
        ...BI,
        gy: yI,
        children: HI
      }) : (0, uI.jsx)(KI.c, {
        ...BI,
        opensProfileCard: !1,
        children: HI || void 0
      })
    }

    function HI(II) {
      let {
        row: LI,
        gy: eI,
        canInvite: AI,
        pending: aI,
        invited: KI,
        onInvite: SI,
        zIndex: GI
      } = II;
      const {
        t: yI
      } = (0, XI.C)(), HI = "online" === LI.place ? fI.f : fI.g;
      return (0, uI.jsx)(TI, {
        player: LI.friend,
        isFriend: !0,
        status: "here" === LI.place ? yI("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        gy: eI,
        zIndex: GI,
        actions: AI && (0, uI.jsx)(HI, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: aI || KI,
          onClick: SI,
          ariaLabel: `${yI("worldSocial:invite")} ${LI.friend.name}`,
          children: yI(KI ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42428: (II, LI, eI) => {
    eI.d(LI, {
      c: () => uI,
      e: () => fI,
      g: () => HI
    });
    var AI = eI(73),
      XI = eI(3015),
      aI = eI(2562),
      KI = eI(1374),
      SI = eI(2120);

    function fI(II) {
      const LI = {
        lobbyName: II,
        answer: null,
        response: XI.e.getSocialSettings(II)
      };
      return LI.response.then((II => {
        LI.answer = II
      })), LI
    }
    const GI = new Map;

    function uI(II) {
      GI.set(II.lobbyName, II)
    }
    const yI = new Map;

    function TI() {
      var II, LI;
      return null !== (II = null === (LI = KI.userContextManager.peekCurrentUserContextOwner()) || void 0 === LI ? void 0 : LI.whamm) && void 0 !== II ? II : null
    }

    function HI(II) {
      const [LI] = (0, AI.useState)((() => function(II) {
        var LI;
        const eI = null !== (LI = GI.get(II)) && void 0 !== LI ? LI : null;
        return null !== eI && void 0 !== eI && eI.answer && "error" in eI.answer ? null : eI
      }(II))), [eI] = (0, AI.useState)((() => function(II, LI) {
        if (null !== LI && void 0 !== LI && LI.answer && "settings" in LI.answer) return {
          settings: LI.answer.settings,
          cached: !1
        };
        const eI = function(II) {
          var LI;
          if (!II) return null;
          const eI = "owner" === II.you.role || "coOwner" === II.you.role;
          return {
            visibility: II.visibility,
            canManage: eI,
            whitelist: eI ? [...null !== (LI = II.whitelist) && void 0 !== LI ? LI : []] : []
          }
        }(aI.c.get("lobbyManage"));
        if (eI) return {
          settings: eI,
          cached: !1
        };
        const AI = yI.get(II),
          XI = TI(),
          KI = AI && null !== XI && AI.account === XI && !AI.settings.canManage ? AI.settings : null;
        return {
          settings: KI,
          cached: null !== KI
        }
      }(II, LI))), [KI, fI] = (0, AI.useState)(eI.settings), [uI, HI] = (0, AI.useState)(null === eI.settings || eI.cached), [vI, cI] = (0, AI.useState)(!0), JI = (0, AI.useRef)(KI);
      JI.current = KI;
      const BI = (0, AI.useRef)(eI.cached),
        hI = (0, AI.useRef)(0),
        pI = (0, AI.useRef)(0),
        zI = (0, AI.useRef)(!1),
        dI = (0, AI.useRef)(!0),
        CI = (0, AI.useCallback)(((LI, eI) => {
          BI.current = !1, null !== eI && eI === TI() && yI.set(II, {
            account: eI,
            settings: LI
          })
        }), [II]),
        wI = (0, AI.useCallback)((async LI => {
          const eI = ++hI.current,
            AI = TI(),
            aI = await (null !== LI && void 0 !== LI ? LI : XI.e.getSocialSettings(II));
          dI.current && eI === hI.current && (cI(!1), HI(!1), "error" in aI ? BI.current && (BI.current = !1, yI.delete(II), JI.current = null, fI(null)) : (CI(aI.settings, AI), fI(aI.settings)))
        }), [II, CI]),
        mI = (0, AI.useCallback)((() => {
          cI(!0), wI()
        }), [wI]),
        UI = (0, AI.useCallback)((() => {
          pI.current > 0 ? zI.current = !0 : wI()
        }), [wI]);
      (0, AI.useEffect)((() => (dI.current = !0, GI.delete(II), cI(!0), wI(null === LI || void 0 === LI ? void 0 : LI.response), () => {
        dI.current = !1
      })), [wI, II, LI]);
      const sI = II => {
        hI.current++, BI.current = !1, cI(!1), HI(!1), JI.current = II, fI(II)
      };
      return {
        settings: KI,
        unconfirmed: uI,
        loading: vI,
        retry: mI,
        refresh: UI,
        change: async function(LI, eI) {
          let {
            quiet: AI = !1,
            onAnswer: aI
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const KI = JI.current;
          if (null === KI) return !1;
          const fI = TI();
          sI(eI(KI)), pI.current > 0 && (zI.current = !0), pI.current++;
          const GI = await XI.e.setSocialSettings(II, LI);
          pI.current--;
          const uI = !("error" in GI);
          if (!dI.current) return uI;
          if (null === aI || void 0 === aI || aI(GI), AI);
          else if ("error" in GI) SI.i.showMessage({
            translationKey: GI.error
          });
          else
            for (const II of GI.notFound) SI.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: II
              }
            });
          if (pI.current > 0) return uI;
          const yI = zI.current;
          return zI.current = !1, !yI && "settings" in GI ? (CI(GI.settings, fI), sI(GI.settings)) : (yI || sI(KI), wI()), uI
        }
      }
    }
  },
  42437: (II, LI, eI) => {
    function AI(II, LI) {
      const eI = LI.toLowerCase();
      for (const AI of II)
        if (AI.toLowerCase() === eI) return !0;
      return !1
    }

    function XI(II, LI, eI) {
      const XI = [],
        aI = [],
        KI = [];
      for (const SI of II) !SI.isError && SI.name && ("inGame" === SI.location.status && SI.location.inLobbyName === LI || AI(eI, SI.name) ? aI.push({
        friend: SI,
        place: "here"
      }) : "offline" === SI.location.status ? KI.push({
        friend: SI,
        place: "offline"
      }) : XI.push({
        friend: SI,
        place: "online"
      }));
      return [...XI, ...aI, ...KI]
    }

    function aI(II, LI, eI) {
      const XI = [],
        aI = II.flatMap((II => "here" === II.place ? [II.friend.name] : []));
      for (const KI of [...aI, ...LI]) AI(XI, KI) || AI(eI, KI) || XI.push(KI);
      return XI
    }

    function KI(II, LI) {
      return null === II || void 0 === II || !II.canManage || AI(II.whitelist, LI) ? "none" : "whitelist" === II.visibility ? "required" : "quiet"
    }

    function SI(II) {
      if (null === II) return !0;
      const {
        visibility: LI
      } = II;
      return "public" === LI || "unlisted" === LI || "whitelist" === LI && II.canManage
    }

    function fI(II, LI, eI) {
      if (eI) {
        const eI = LI.filter((LI => !AI(II.whitelist, LI)));
        return {
          ...II,
          whitelist: [...II.whitelist, ...eI]
        }
      }
      return {
        ...II,
        whitelist: II.whitelist.filter((II => !AI(LI, II)))
      }
    }

    function GI(II, LI) {
      const eI = [];
      for (let AI = 0; AI < II.length; AI += LI) eI.push(II.slice(AI, AI + LI));
      return eI
    }
    eI.d(LI, {
      c: () => SI,
      g: () => aI,
      h: () => XI,
      l: () => AI,
      n: () => GI,
      r: () => KI,
      v: () => fI
    })
  },
  42374: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      i: () => fI
    });
    var AI = eI(73),
      XI = eI(29),
      aI = eI(1840);
    const KI = "crouchKeyHint";

    function SI(II) {
      XI.i.zy(KI, II)
    }

    function fI() {
      const [II, LI] = (0, AI.useState)(!1), eI = (0, AI.useRef)(null);
      return (0, aI.i)("crouchKeyHint", (II => {
        null !== eI.current && clearTimeout(eI.current), LI(II > 0), eI.current = II > 0 ? setTimeout((() => {
          LI(!1)
        }), II) : null
      })), (0, AI.useEffect)((() => () => {
        null !== eI.current && clearTimeout(eI.current)
      }), []), II
    }
  },
  42695: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      g: () => KI,
      i: () => TI,
      l: () => uI,
      o: () => GI,
      q: () => fI
    });
    var AI = eI(73),
      XI = eI(915);
    const aI = {
      frame: II => {
        const LI = requestAnimationFrame((() => {
          II()
        }));
        return () => {
          cancelAnimationFrame(LI)
        }
      },
      afterFrame: II => {
        const LI = setTimeout(II, 0);
        return () => {
          clearTimeout(LI)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class KI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XI.f,
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aI,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = II, this.page = LI, this.onHiddenMount = eI, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (II(), () => {}) : (LI ? this.waiting.unshift(II) : this.waiting.push(II), this.schedule(), () => {
          const LI = this.waiting.indexOf(II);
          LI >= 0 && (this.waiting.splice(LI, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(II) {
        this.finishing = !0, this.allMounted.length = 0;
        const LI = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? II() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(LI))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? LI() : this.page.afterFrame(LI)
      }
      whenAllMounted(II) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (II(), () => {}) : (this.allMounted.push(II), () => {
          const LI = this.allMounted.indexOf(II);
          LI >= 0 && this.allMounted.splice(LI, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const LI = performance.now();
        for (; this.waiting.length > 0 && II() && (this.mountNext(), !(performance.now() - LI >= 30)););
      }
      mountWhile(II) {
        for (; this.waiting.length > 0 && II();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((II => {
          this.cancelIdle = null, this.mountForTask((() => II.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const II = this.waiting.shift(),
          LI = !this.shown,
          eI = performance.now();
        try {
          II()
        } finally {
          LI && this.onHiddenMount(performance.now() - eI), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const II of this.allMounted.splice(0)) II()
        }
      }
      stop() {
        var II, LI, eI;
        null === (II = this.cancelIdle) || void 0 === II || II.call(this), this.cancelIdle = null, null === (LI = this.cancelFrame) || void 0 === LI || LI.call(this), this.cancelFrame = null, null === (eI = this.cancelAfterFrame) || void 0 === eI || eI.call(this), this.cancelAfterFrame = null
      }
    }
    let SI = null;

    function fI(II) {
      return SI = II, () => {
        SI === II && (SI = null)
      }
    }

    function GI() {
      var II;
      null === (II = SI) || void 0 === II || II.hurry()
    }

    function uI(II) {
      null !== SI ? SI.finish(II) : II()
    }
    const yI = (0, AI.createContext)(null);

    function TI(II) {
      let {
        children: LI,
        first: eI = !1
      } = II;
      const XI = (0, AI.useContext)(yI),
        [aI, KI] = (0, AI.useState)(null === XI);
      return (0, AI.useEffect)((() => {
        if (!aI && null !== XI) return XI.request((() => {
          KI(!0)
        }), eI)
      }), [eI, aI, XI]), aI ? (0, AI.createElement)(AI.Fragment, null, LI) : null
    }
  },
  42712: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI
    });
    var AI = eI(73),
      XI = eI(4126);

    function aI() {
      const II = (0, XI.j)("lobbyLeaderboardInfo");
      return (0, AI.useMemo)((() => function(II) {
        if (null === II) return null;
        const LI = Object.entries(II),
          eI = LI.filter((II => {
            let [, LI] = II;
            return void 0 !== LI
          }));
        if (eI.length === LI.length) return II;
        const AI = Object.fromEntries(eI),
          XI = Object.keys(II).filter((II => !Object.hasOwn(AI, II)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${XI.join(", ")}`), AI
      }(II)), [II])
    }
  },
  42387: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI
    });
    var AI = eI(139),
      XI = eI(26),
      aI = eI(2593),
      KI = eI(1702),
      SI = eI(1921);

    function fI() {
      const II = (0, SI.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: LI,
          review: eI
        } = (0, aI.m)("connectedGame");
      return () => {
        eI ? (0, SI.navigateToHomePage)() : (0, KI.qb)((() => {
          (0, XI.m)("inGameReplay"), II((0, AI.d)(LI))
        }), "video_start")
      }
    }
  },
  42413: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    const AI = [{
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

    function XI(II, LI, eI) {
      const XI = Math.abs(II - LI),
        aI = Date.now() - eI;
      for (const KI of AI)
        if (II < KI.maxDist) return XI >= KI.hardUpdateDist || aI > KI.timeBetweenSoftChecks && XI >= KI.softUpdateDist;
      return !1
    }
  },
  42675: (II, LI, eI) => {
    eI.d(LI, {
      e: () => yI,
      h: () => TI
    });
    var AI = eI(725),
      XI = eI(42),
      aI = eI(9938);
    const KI = "replayFileKeptForReload",
      SI = "replayFileKeptForReloadAt",
      fI = "replayFileKeptForReloadTab",
      GI = 3e5,
      uI = 5e3;
    async function yI(II, LI) {
      const eI = Date.now(),
        aI = {
          at: eI,
          bytes: II,
          source: LI
        },
        GI = await Promise.race([(async () => await XI.d.setItem(SI, eI) && XI.d.setItem(KI, aI))(), (0, AI.L)(uI).then((() => !1))]);
      GI || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const yI = {
        at: eI,
        my: GI
      };
      XI.j.setItem(fI, yI)
    }
    async function TI() {
      var II;
      const LI = XI.j.getItem(fI);
      null !== LI && XI.j.removeItem(fI);
      const eI = Date.now(),
        AI = await XI.d.getItem(SI),
        uI = null !== LI && eI - LI.at <= GI,
        yI = null !== LI && AI === LI.at;
      let TI = null;
      if (null !== AI && (yI || ("number" !== typeof AI || eI - AI > GI)) && (TI = uI && yI && LI.my ? await XI.d.getItem(KI) : null, await Promise.all([XI.d.removeItem(SI), XI.d.removeItem(KI)])), !uI) return null;
      if ((null === (II = TI) || void 0 === II ? void 0 : II.at) !== LI.at) throw new Error(aI.b.replayNotKept.text);
      return {
        bytes: TI.bytes,
        source: TI.source
      }
    }
  },
  42667: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI,
      f: () => aI,
      g: () => XI
    });
    const AI = [9];

    function XI(II) {
      return AI.includes(II)
    }

    function aI(II) {
      return null !== II && II >= 3 && II < AI[0]
    }
  },
  42661: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      d: () => aI,
      h: () => XI
    });
    const AI = [.25, .5, 1, 2, 4, 8, 16];

    function XI(II, LI) {
      const eI = AI;
      let XI = eI.indexOf(II);
      return -1 === XI && (XI = eI.findIndex((LI => LI >= II)), -1 === XI && (XI = eI.length - 1)), "up" === LI ? eI[Math.min(XI + 1, eI.length - 1)] : eI[Math.max(XI - 1, 0)]
    }

    function aI(II) {
      return II <= AI[0]
    }

    function KI(II) {
      return II >= AI[AI.length - 1]
    }
  },
  42099: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      g: () => KI,
      j: () => fI,
      m: () => GI
    });
    let AI = 0;
    const XI = new Set;

    function aI() {
      for (const II of [...XI]) II()
    }

    function KI(II) {
      let LI = !0;
      AI++, 1 === AI && aI();
      const eI = () => {
        LI && (LI = !1, null === II || void 0 === II || II.removeEventListener("abort", eI), AI--, 0 === AI && aI())
      };
      return null !== II && void 0 !== II && II.aborted ? eI() : null === II || void 0 === II || II.addEventListener("abort", eI, {
        once: !0
      }), eI
    }

    function SI(II, LI) {
      const eI = KI(LI);
      return II.then(eI, eI), II
    }

    function fI() {
      return AI > 0
    }

    function GI(II) {
      return XI.add(II), () => {
        XI.delete(II)
      }
    }
  },
  38881: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      soundManager: () => BI,
      soundVolumes: () => cI
    });
    var AI = eI(13280),
      XI = eI(7735),
      aI = eI(13274),
      KI = eI(38887),
      SI = eI(38941),
      fI = eI(29),
      GI = eI(26),
      uI = eI(38895),
      yI = eI(38901),
      TI = eI(38909),
      HI = eI(38925),
      vI = eI(38933);
    const cI = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class JI {
      constructor(II, LI) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new SI.g, this._volumeMultiplier.setMultiplierType("globalVolume", LI), this._howl = (0, KI.countDecodesAs)(new XI.Howl({
          src: [...(0, AI.u)(II).src],
          pool: 15
        }), "sound")
      }
      play() {
        const II = this._howl.play(aI.c);
        (0, aI.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), II);
        const LI = {
          stop: () => {
            var eI;
            return null === (eI = this.liveHowl()) || void 0 === eI || eI.stop(II), LI
          },
          fade: (eI, AI, XI) => {
            var aI;
            return null === (aI = this.liveHowl()) || void 0 === aI || aI.fade(eI, AI, XI, II), LI
          },
          rate: eI => {
            var AI;
            return null === (AI = this.liveHowl()) || void 0 === AI || AI.rate(eI, II), LI
          },
          setRelativeVolume: eI => {
            if (eI > 1) throw new Error("Volume should be <= 1");
            const AI = GI.e.get("soundOnFromAd") ? eI : 0,
              XI = this.liveHowl();
            return XI && (0, aI.d)(XI, Math.min(1, AI * this._volumeMultiplier.getTotalMultipliedVal()), II), LI
          }
        };
        return LI
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, aI.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(II) {
        this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
      }
    }
    const BI = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, fI.i.subscribe("appManagerUpdated|soundVolume", (II => {
          for (const LI of Object.values(this.stereoSounds)) LI.setGlobalVolume(II)
        }))
      }
      play(II, LI) {
        const eI = this.loadSound(this.stereoSounds, II).play();
        return eI.setRelativeVolume(LI), eI
      }
      preload(II) {
        const LI = (0, AI.o)(II) ? [II] : (0, AI.v)(II);
        if (0 === LI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
        for (const eI of LI) this.loadSound(this.stereoSounds, eI)
      }
      preloadAtIdle(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI.g;
        const eI = II.filter((II => !this.idlePreloads.has(II)));
        for (const XI of eI) this.idlePreloads.add(XI);
        const AI = this.idlePreloadGeneration;
        (0, yI.b)(eI, {
          ...LI,
          VL: () => AI !== this.idlePreloadGeneration,
          fetchFile: II => {
            this.idlePreloads.delete(II);
            try {
              return this.preload(II), Promise.resolve()
            } catch (LI) {
              return Promise.reject(LI)
            }
          }
        })
      }
      loadSound(II, LI) {
        const eI = II[LI];
        if (eI) return eI;
        const XI = this.makeSound(II, LI);
        for (const KI of null !== (aI = (0, AI.r)(LI)) && void 0 !== aI ? aI : []) {
          var aI;
          II[KI] || this.makeSound(II, KI)
        }
        return XI
      }
      makeSound(II, LI) {
        (0, HI.e)(LI);
        const eI = new JI(LI, GI.e.get("soundVolume"));
        return II[LI] = eI, eI
      }
      freeSoundsAfterGame() {
        (0, vI.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [II, LI] of Object.entries(this.stereoSounds)) !uI.d.has((0, AI.i)(II)) && LI.loaded() && (LI.unloadOnceIdle(), delete this.stereoSounds[II])
      }
    }
  },
  41541: (II, LI, eI) => {
    eI.d(LI, {
      e: () => CI,
      h: () => WI,
      i: () => FI,
      k: () => lI
    });
    var AI = eI(41545),
      XI = eI(10503),
      aI = eI(10599),
      KI = eI(41549),
      SI = eI(41555),
      fI = eI(41564),
      GI = eI(10931),
      uI = eI(11060),
      yI = eI(41571),
      TI = eI(11277),
      HI = eI(10356),
      vI = eI(11551),
      cI = eI(41575),
      JI = eI(41577),
      BI = eI(11586),
      hI = eI(41585),
      pI = eI(41587),
      zI = eI(441);
    const dI = {
        redTeam: aI.f,
        blueTeam: JI.f,
        greenTeam: pI.h,
        yellowTeam: BI.h,
        cyanTeam: fI.g,
        whiteTeam: HI.faPlus,
        pinkTeam: uI.c,
        grayTeam: yI.g,
        blackTeam: cI.f,
        orangeTeam: hI.g,
        lilacTeam: KI.f,
        purpleTeam: TI.f,
        magentaTeam: SI.g,
        brownTeam: AI.e,
        limeTeam: XI.faBolt,
        lightGrayTeam: GI.c,
        lightBlueTeam: vI.h
      },
      CI = Object.fromEntries(Object.values(dI).map((II => [wI(II), II])));

    function wI(II) {
      return `team-${II.iconName}`
    }
    const mI = new Map;
    for (const [nI, DI] of Object.entries(dI)) {
      const II = wI(DI),
        LI = zI.x[nI];
      LI && mI.set(LI.toLowerCase(), {
        icon: II,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let UI = !1;
    const sI = new Set;

    function WI(II) {
      if (II !== UI) {
        UI = II;
        for (const II of sI) II()
      }
    }

    function FI(II) {
      var LI;
      return "string" === typeof II && UI && null !== (LI = mI.get(II.toLowerCase())) && void 0 !== LI ? LI : null
    }

    function lI(II) {
      return sI.add(II), () => {
        sI.delete(II)
      }
    }
  },
  42495: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      g: () => aI
    });
    var AI = eI(41666);
    let XI = null;

    function aI(II) {
      XI = II
    }

    function KI() {
      const II = XI;
      if (void 0 === (null === II || void 0 === II ? void 0 : II.fY)) return null;
      if ((0, AI.i)(II)) return !1;
      try {
        return II.fY()
      } catch (LI) {
        return (0, AI.m)(II, LI), !1
      }
    }
  },
  41471: (II, LI, eI) => {
    eI.d(LI, {
      A: () => WI,
      C: () => CI,
      D: () => mI,
      c: () => DI,
      d: () => pI,
      f: () => nI,
      j: () => UI,
      m: () => dI,
      p: () => wI,
      s: () => zI,
      u: () => OI,
      w: () => sI
    });
    var AI = eI(7003);
    const XI = 30,
      aI = 4,
      KI = 10,
      SI = 5,
      fI = 3;
    let GI = 0,
      uI = [],
      yI = !1,
      TI = !1,
      HI = null,
      vI = !1,
      cI = Number.NEGATIVE_INFINITY,
      JI = [],
      BI = [],
      hI = [];

    function pI() {
      0 === GI && (yI = !1, TI = !1, HI = null, vI = !1), GI++;
      let II = !1;
      return () => {
        II || (II = !0, GI--)
      }
    }

    function zI() {
      var II;
      let LI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XI,
        eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      GI + uI.length === 0 && (yI = !1);
      const AI = {
        fps: LI,
        costAware: null !== (II = eI.costAware) && void 0 !== II && II
      };
      return AI.costAware && !uI.some(FI) && (BI = []), uI.push(AI), () => {
        const II = uI.indexOf(AI);
        II >= 0 && uI.splice(II, 1)
      }
    }

    function dI(II) {
      II && !TI && (TI = !0, HI = performance.now())
    }

    function CI() {
      return HI
    }

    function wI(II) {
      vI = II
    }

    function mI() {
      return vI
    }

    function UI(II) {
      yI = II
    }

    function sI() {
      return GI > 0
    }

    function WI(II) {
      if ((0, AI.e)(II), GI + uI.length > 0) {
        const LI = lI() ? BI.length < fI ? 0 : Math.min(...BI) : 0;
        if (yI || II - cI < function(II, LI) {
            return Math.max(1e3 / II, KI * LI)
          }(Math.min(GI > 0 ? XI : 1 / 0, ...uI.map((II => II.fps))), LI) - aI) return !1
      }
      return cI = II, !0
    }

    function FI(II) {
      return II.costAware
    }

    function lI() {
      return 0 === GI && uI.length > 0 && uI.every(FI)
    }

    function nI() {
      const II = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return hI.push(II), () => (hI = hI.filter((LI => LI !== II)), II)
    }

    function DI(II) {
      return JI.push(II), () => {
        JI = JI.filter((LI => LI !== II))
      }
    }

    function OI(II) {
      lI() && (BI.push(II), BI.length > SI && BI.shift());
      for (const AI of hI) AI.draws++, AI.costMs += II, AI.maxMs = Math.max(AI.maxMs, II);
      if (0 === JI.length) return;
      const LI = JI;
      JI = [];
      for (const AI of LI) try {
        AI()
      } catch (eI) {
        console.warn("[bloxd-previews] an after-draw callback threw", eI)
      }
    }
  },
  42647: (II, LI, eI) => {
    function AI(II) {
      return II.includes("Leaf Bed")
    }

    function XI(II) {
      return / Bed(?: Head)?(?:\||$)/.test(II) && !AI(II)
    }

    function aI(II) {
      return II.includes(" Strongbed")
    }

    function KI(II) {
      return AI(II) || XI(II) || aI(II)
    }
    eI.d(LI, {
      e: () => KI,
      h: () => AI,
      l: () => aI,
      m: () => XI
    })
  },
  42643: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI
    });
    var AI = eI(42647),
      XI = eI(9539);
    let aI = null;

    function KI() {
      if (null !== aI) return aI;
      const II = [],
        LI = [],
        eI = [],
        KI = [];
      for (const aI of Object.keys(XI.m))(0, AI.h)(aI) ? II.push(aI) : (0, AI.m)(aI) && LI.push(aI), (0, AI.l)(aI) && eI.push(aI), (aI.includes(" Bed Head") || aI.includes(" Strongbed Head")) && KI.push(aI);
      return aI = {
        leafBeds: II,
        woolBeds: LI,
        strongBeds: eI,
        beds: [...II, ...LI, ...eI],
        bedHeads: KI
      }, aI
    }
    const SI = {
      get leafBeds() {
        return KI().leafBeds
      },
      get woolBeds() {
        return KI().woolBeds
      },
      get strongBeds() {
        return KI().strongBeds
      },
      get beds() {
        return KI().beds
      },
      get bedHeads() {
        return KI().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  13990: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  21939: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  23930: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  23937: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  23944: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  23946: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  23955: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);