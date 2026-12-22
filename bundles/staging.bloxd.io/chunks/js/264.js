export const id = 264;
export const ids = [264, 275];
export const modules = {
  42760: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => vF,
      f: () => RF,
      h: () => aF,
      l: () => bF,
      o: () => wF
    });
    var EF = yF(70),
      VF = yF(87),
      UF = yF(3966),
      ZF = yF(42320),
      pF = yF(12881),
      uF = yF(2639),
      HF = yF(4932),
      NF = yF(1669),
      rF = yF(15),
      AF = yF(430),
      CF = yF(1325),
      JF = yF(1920),
      GF = yF(12889),
      eF = (yF(42301), yF(1343));
    const bF = Object.entries(UF.g),
      vF = 3e4;

    function QF() {
      return null === uF.gameBridge.untilState("players") ? uF.gameBridge.latest("players") : null
    }

    function MF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QF();
      if ("all" === FF || uF.gameBridge.latest("connectedGame").replay) return bF.map((FF => {
        let [LF] = FF;
        return LF
      }));
      if (null === LF) return [];
      const yF = new Set;
      for (const UF of LF.ids) {
        var EF, VF;
        yF.add(null === (EF = LF.byId[UF]) || void 0 === EF || null === (VF = EF.cosmetics) || void 0 === VF ? void 0 : VF.profileEffect)
      }
      return bF.flatMap((FF => {
        let [LF] = FF;
        return yF.has(LF) ? [LF] : []
      }))
    }

    function wF(FF) {
      var LF;
      const yF = QF(),
        EF = MF(FF, yF).filter((FF => !(0, HF.p)((0, HF.c)(FF)))),
        VF = null === yF ? void 0 : function(FF) {
          var LF, yF, EF;
          return null === FF.localId ? void 0 : null !== (LF = null === (yF = FF.byId[FF.localId]) || void 0 === yF || null === (EF = yF.cosmetics) || void 0 === EF ? void 0 : EF.profileEffect) && void 0 !== LF ? LF : void 0
        }(yF),
        UF = null !== (LF = EF.find((FF => FF === VF))) && void 0 !== LF ? LF : EF[0];
      return void 0 === UF ? void 0 : bF.findIndex((FF => {
        let [LF] = FF;
        return LF === UF
      }))
    }

    function aF() {
      const [FF, LF] = (0, EF.useState)(null), yF = (0, EF.useRef)((() => {})), VF = (0, pF.i)("chat effect", (FF => {
        const EF = "all" === (0, NF.k)("chatWarm") ? "all" : "present",
          VF = (0, pF.h)(Object.values(ZF.d), vF, {
            lowPriority: !0
          });
        let UF = "drew",
          uF = null,
          JF = !1,
          eF = !1,
          QF = !1,
          aF = !1,
          RF = !1;
        const qF = () => {
            var FF;
            if (aF) return;
            aF = !0;
            const LF = RF ? UF : 0 === MF(EF).length ? "found no effect worn" : "drew in the join's waits";
            (0, GF.A)("chat effect", LF, performance.now() - (null !== (FF = uF) && void 0 !== FF ? FF : performance.now()))
          },
          gF = () => {
            QF = !1, qF()
          },
          fF = () => {
            const FF = wF(EF);
            if (void 0 !== FF) return {
              index: FF,
              why: "worn"
            };
            const LF = function() {
              const FF = (0, CF.A)(rF.b.get("menuStack"));
              return FF === AF.m.CUSTOMISATION || FF === AF.m.COSMETIC_SHOP || FF === AF.m.SEASON_PASS
            }() ? function() {
              const FF = bF.findIndex((FF => {
                let [LF] = FF;
                return !(0, HF.p)((0, HF.c)(LF)) && !(0, HF.p)((0, HF.j)(LF))
              }));
              return -1 === FF ? void 0 : FF
            }() : void 0;
            return void 0 === LF ? void 0 : {
              index: LF,
              why: "menu"
            }
          },
          tF = () => {
            void 0 !== fF() ? (QF = !0, FF.whenIdle((yF => {
              const EF = fF();
              if (void 0 === EF) return yF(), void gF();
              const {
                index: VF,
                why: UF
              } = EF;
              "menu" === UF && qF();
              const ZF = bF[VF][0],
                pF = performance.now();
              LF(VF);
              const uF = (0, HF.r)((0, HF.c)(ZF));
              FF.afterFrames((() => {
                LF(null), uF(), yF(), RF = !0, aF && (0, GF.d)(ZF, performance.now() - pF, UF), tF()
              }))
            }))) : gF()
          };
        yF.current = () => {
          !eF || QF || FF.over() || FF.paused() || tF()
        }, FF.whenShown((() => {
          QF = !1, eF = !1, LF(null), uF ??= performance.now(), VF.then((LF => {
            FF.over() || FF.paused() || eF || (JF || (JF = !0, UF = "decoded" === LF ? "drew" : "drew, its pictures timed out", (0, GF.e)(EF, MF("present"))), eF = !0, yF.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, EF.useEffect)((() => uF.gameBridge.subscribe("players", (() => {
        yF.current()
      }))), []), (0, JF.f)("appManagerUpdated|menuStack", (() => {
        yF.current()
      })), VF && null !== FF ? (0, eF.jsx)(RF, {
        index: FF
      }) : null
    }

    function RF(FF) {
      let {
        index: LF
      } = FF;
      const yF = bF[LF];
      if (void 0 === yF) return null;
      const [, EF] = yF;
      return (0, VF.createPortal)((0, eF.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, eF.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, eF.jsx)(EF, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, eF.jsx)("div", {
            className: "TextFromServer",
            children: (0, eF.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  42259: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => XF,
      g: () => gF,
      k: () => fF,
      m: () => RF,
      p: () => qF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(4973),
      pF = yF(430),
      uF = yF(4224),
      HF = yF(6433),
      NF = yF(22),
      rF = yF(2669),
      AF = yF(36),
      CF = yF(2687),
      JF = yF(15),
      GF = yF(2605),
      eF = yF(1842),
      bF = yF(12916),
      vF = yF(2625),
      QF = yF(1469),
      MF = yF(42261),
      wF = yF(1343);
    const aF = 7e3;

    function RF() {
      const {
        loadingOverlayVisible: FF,
        menuStack: LF
      } = (0, JF.k)(["loadingOverlayVisible", "menuStack"]), yF = (0, HF.e)();
      return FF || LF.length > 0 || yF
    }

    function qF(FF, LF, yF) {
      const VF = (0, EF.useRef)(yF);
      VF.current = yF;
      const UF = (0, EF.useRef)({
        card: FF,
        ms: 0
      });
      (0, EF.useEffect)((() => {
        if (LF || null === FF) return;
        UF.current.card !== FF && (UF.current = {
          card: FF,
          ms: 0
        });
        const yF = UF.current,
          EF = performance.now(),
          ZF = setTimeout((() => {
            VF.current()
          }), aF - yF.ms);
        return () => {
          clearTimeout(ZF), yF.ms += performance.now() - EF
        }
      }), [LF, FF])
    }
    const gF = (0, EF.memo)((function() {
      const {
        isTouchScreen: FF
      } = (0, JF.k)(["isTouchScreen"]), LF = (0, eF.D)();
      (0, ZF.b)();
      const yF = (0, uF.j)("showBasicMovementControls"),
        [VF, HF] = (0, EF.useState)("movement"),
        rF = "movement" === VF,
        CF = LF && !1 !== yF;
      (0, EF.useEffect)((() => {
        "padActions" !== VF || CF || HF("done")
      }), [VF, CF]);
      const GF = RF();
      qF("done" === VF ? null : VF, GF, (() => {
        HF("movement" === VF && (0, eF.m)() ? "padActions" : "done")
      }));
      const bF = AF.g.getItem(pF.Zb) > 2,
        vF = (!FF || LF) && rF && !1 !== yF,
        QF = "padActions" === VF && CF,
        aF = (0, EF.useRef)(null);
      (0, MF.d)(!bF && !GF && vF, aF), (0, MF.d)(!bF && !GF && QF);
      const gF = !bF && vF;
      return (0, EF.useEffect)((() => {
        gF && !GF && NF.j.Hr("controlsTutorialShown", "movement")
      }), [gF, GF]), bF ? (0, wF.jsx)(kF, {
        showingMovementControls: !1
      }) : (0, wF.jsxs)(wF.Fragment, {
        children: [vF ? (0, wF.jsxs)("div", {
          ref: aF,
          className: UF()("ControlsTutorialDiv", {
            Covered: GF
          }),
          children: [(0, wF.jsx)(fF, {}), (0, wF.jsx)(XF, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, wF.jsx)(XF, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, QF && (0, wF.jsx)(tF, {
          covered: GF
        }), (0, wF.jsx)(kF, {
          showingMovementControls: "done" !== VF
        })]
      })
    }));

    function fF() {
      const FF = (0, eF.D)();
      return (0, wF.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, wF.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), FF && (0, wF.jsx)(GF.c, {
          noaAction: "forward"
        }), !FF && (0, wF.jsxs)(wF.Fragment, {
          children: [(0, wF.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, wF.jsx)(GF.c, {
              noaAction: "forward"
            })
          }), (0, wF.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, wF.jsx)(GF.c, {
              noaAction: "left"
            }), (0, wF.jsx)(GF.c, {
              noaAction: "backward"
            }), (0, wF.jsx)(GF.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function tF(FF) {
      let {
        covered: LF
      } = FF;
      const {
        t: yF
      } = (0, QF.H)(), EF = (0, uF.j)("useInventory");
      return (0, wF.jsxs)("div", {
        className: UF()("ControlsTutorialDiv", {
          Covered: LF
        }),
        children: [(0, wF.jsx)(XF, {
          header: yF("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, wF.jsx)(XF, {
          header: yF("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== EF && (0, wF.jsx)(XF, {
          header: yF("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, wF.jsx)(XF, {
          header: yF("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function XF(FF) {
      let {
        header: LF,
        noaAction: yF
      } = FF;
      return (0, wF.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, wF.jsx)("div", {
          className: "KeyHeader",
          children: LF
        }), (0, wF.jsx)(GF.c, {
          noaAction: yF
        })]
      })
    }

    function kF(FF) {
      let {
        showingMovementControls: LF
      } = FF;
      const {
        isTouchScreen: yF
      } = (0, JF.k)(["isTouchScreen"]), VF = (0, eF.D)(), UF = (0, vF.e)("OpenShop"), [ZF, pF] = (0, EF.useState)(!1), HF = `SeenShopControls|${(0,CF.f)("connectedGame",(FF=>FF.gameNameWithVariation))}`, GF = () => (!(0, eF.m)() || null !== (0, bF.b)("OpenShop")) && !AF.g.getItem(HF) && rF.c.get("shopInfo") && !LF, QF = () => (pF(!0), AF.g.setItem(HF, !0), (0, eF.m)() || NF.j.Hr("showShopTouchTutorial"), setTimeout((() => {
        pF(!1)
      }), 7e3));
      (0, EF.useEffect)((() => {
        let FF;
        const LF = NF.j.subscribe("showShopTutorial", (() => {
          GF() && (FF = QF())
        }));
        return () => {
          clearTimeout(FF), NF.j.unsubscribe(LF)
        }
      }), [LF]);
      const MF = (0, EF.useRef)();
      return (0, uF.g)("currencyAmounts", (FF => {
        if (GF()) {
          let yF = !1;
          const EF = rF.c.get("shopInfo");
          for (const VF in EF) {
            for (const UF in EF[VF].items) {
              var LF;
              const ZF = EF[VF].items[UF];
              if (void 0 !== ZF.currency && FF[ZF.currency] && ZF.cost <= FF[ZF.currency].amount && (null === (LF = ZF.hidden) || void 0 === LF || !LF)) {
                yF = !0;
                break
              }
            }
            if (yF) break
          }
          yF && (MF.current = QF())
        }
      })), (0, EF.useEffect)((() => () => {
        clearTimeout(MF.current)
      }), [LF]), !ZF || VF && !UF ? null : (0, wF.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: yF && !VF ? null : (0, wF.jsx)(XF, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42320: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => gF,
      h: () => fF
    });
    var EF = yF(70);
    const VF = yF.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      UF = yF.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      ZF = yF.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      pF = yF.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      uF = yF.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      HF = yF.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      NF = yF.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      rF = yF.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      AF = yF.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      CF = yF.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      JF = yF.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      GF = yF.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      eF = yF.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      bF = yF.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      vF = yF.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      QF = yF.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      MF = yF.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      wF = yF.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      aF = yF.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var RF = yF(3245),
      qF = yF(2162);
    const gF = {
      "aurora-cyan": VF,
      "aurora-green": UF,
      "aurora-ridge": ZF,
      "aurora-violet": pF,
      "bee-comb": uF,
      "candy-cane": HF,
      "halloween-bat-body": NF,
      "halloween-bat-wing": rF,
      "halloween-bat-wing-right": AF,
      "halloween-hills-far": CF,
      "halloween-hills-near": JF,
      "halloween-manor": GF,
      "halloween-manor-windows": eF,
      "halloween-tree": bF,
      "jingle-bell": vF,
      "jingle-bow": QF,
      "jingle-garland": MF,
      "jingle-mistletoe": wF,
      "snowflakes-crystal": aF
    };

    function fF() {
      (0, EF.useEffect)((() => {
        (0, qF.e)((() => {
          for (const FF of Object.values(gF))(0, RF.h)(FF)
        }))
      }), [])
    }
  },
  42250: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => Bb
    });
    yF(42246);
    var EF = yF(2498),
      VF = yF(1965),
      UF = yF(70),
      ZF = yF(1302),
      pF = yF.n(ZF),
      uF = yF(42255),
      HF = yF(1920),
      NF = yF(2597),
      rF = yF(1343);

    function AF() {
      const FF = 2e3,
        [LF, yF] = (0, UF.useState)(null),
        [EF, VF] = (0, UF.useState)(null),
        ZF = (0, UF.useRef)(null);
      (0, HF.f)("showBottomMessage", (LF => {
        let {
          message: yF,
          timeoutLength: EF = FF,
          type: UF,
          raised: pF
        } = LF;
        VF({
          message: yF,
          type: UF,
          raised: pF
        }), clearTimeout(ZF.current), ZF.current = setTimeout((() => {
          VF(null)
        }), EF)
      })), (0, HF.f)("hideBottomMessage", (FF => {
        VF((LF => (null === LF || void 0 === LF ? void 0 : LF.message) === FF ? null : LF))
      })), (0, HF.f)("showPermanentBottomMessage", (FF => {
        yF(FF)
      })), (0, UF.useEffect)((() => ((0, uF.b)((() => {
        yF(null)
      })), () => {
        clearTimeout(ZF.current)
      })), []);
      const AF = EF || LF;
      return AF ? (0, rF.jsx)("div", {
        className: pF()("BottomScreenMessage", AF.type, {
          Raised: AF.raised
        }),
        children: (0, rF.jsx)(NF.b, {
          text: AF.message
        })
      }) : null
    }
    var CF = yF(22),
      JF = yF(2639),
      GF = yF(2001),
      eF = yF(4231);

    function bF() {
      let FF;
      const LF = () => {
          clearTimeout(FF), FF = setTimeout((() => {
            JF.gameBridge.latest("connectedGame").replay || (CF.j.Hr("kickedForAfk"), JF.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, GF.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        yF = () => {
          clearTimeout(FF)
        };
      return window.addEventListener("focus", yF), window.addEventListener("blur", LF), () => {
        window.removeEventListener("blur", LF), window.removeEventListener("focus", yF), clearTimeout(FF)
      }
    }
    var vF = yF(42259),
      QF = yF(15),
      MF = yF(4224),
      wF = yF(36),
      aF = yF(1469);
    const RF = "SeenSurvivalTouchArm";

    function qF() {
      return (0, rF.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, rF.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const gF = (0, UF.memo)((function() {
      const {
        t: FF
      } = (0, aF.H)(), LF = (0, vF.m)(), [yF, EF] = (0, UF.useState)((() => !wF.g.getItem(RF))), VF = (0, UF.useRef)(0);
      if ((0, UF.useEffect)((() => {
          if (!yF || LF) return;
          wF.g.setItem(RF, !0);
          const FF = performance.now(),
            UF = setTimeout((() => {
              EF(!1)
            }), 9e3 - VF.current);
          return () => {
            clearTimeout(UF), VF.current += performance.now() - FF
          }
        }), [yF, LF]), !yF) return null;
      const ZF = [
        ["Stick", FF("controls:touchCardMove")],
        ["Swipe", FF("controls:touchCardLook")],
        ["Hold", FF("controls:touchCardBreak")],
        ["Jump", FF("controls:touchCardJump")]
      ];
      return (0, rF.jsx)("div", {
        className: pF()("TouchControlsCard", {
          Covered: LF
        }),
        children: ZF.map((FF => {
          let [LF, yF] = FF;
          return (0, rF.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, rF.jsxs)("div", {
              className: pF()("TouchCardPicture", LF),
              children: [(0, rF.jsx)("div", {
                className: "TouchCardMark"
              }), (0, rF.jsx)(qF, {})]
            }), (0, rF.jsx)("div", {
              children: yF
            })]
          }, LF)
        }))
      })
    }));
    var fF = yF(4973),
      tF = yF(2378),
      XF = yF(3940);

    function kF() {
      var FF;
      const LF = null === (FF = document.querySelector(".JoystickZone")) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
      return LF && LF.width > 0 ? LF : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const PF = (0, UF.memo)((function() {
        const {
          t: FF
        } = (0, aF.H)(), LF = (0, vF.m)();
        (0, fF.b)();
        const [yF, EF] = (0, UF.useState)((() => wF.g.getItem(RF) ? null : "move")), VF = (0, UF.useRef)({
          step: yF,
          covered: LF
        });
        VF.current = {
          step: yF,
          covered: LF
        };
        const ZF = null !== yF;
        (0, UF.useEffect)((() => {
          if (ZF) return (0, XF.g)()
        }), [ZF]), (0, UF.useEffect)((() => {
          if (!ZF) return;
          const FF = new Map,
            LF = new Map,
            yF = yF => {
              if (VF.current.covered) return;
              const UF = kF();
              for (const HF of Array.from(yF.changedTouches)) {
                const yF = (ZF = UF, pF = HF.clientX, uF = HF.clientY, pF >= ZF.left && pF <= ZF.right && uF >= ZF.top && uF <= ZF.bottom);
                LF.set(HF.identifier, {
                  x: HF.clientX,
                  onStick: yF
                }), "break" !== VF.current.step || yF || FF.set(HF.identifier, setTimeout((() => {
                  EF("done")
                }), 700))
              }
              var ZF, pF, uF
            },
            UF = FF => {
              for (const yF of Array.from(FF.changedTouches)) {
                const FF = LF.get(yF.identifier);
                void 0 === FF || VF.current.covered || ("move" === VF.current.step && FF.onStick ? EF("look") : "look" === VF.current.step && !FF.onStick && Math.abs(yF.clientX - FF.x) > 30 && EF("break"))
              }
            },
            pF = yF => {
              for (const EF of Array.from(yF.changedTouches)) clearTimeout(FF.get(EF.identifier)), FF.delete(EF.identifier), LF.delete(EF.identifier)
            };
          return document.addEventListener("touchstart", yF, {
            passive: !0
          }), document.addEventListener("touchmove", UF, {
            passive: !0
          }), document.addEventListener("touchend", pF, {
            passive: !0
          }), document.addEventListener("touchcancel", pF, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", yF), document.removeEventListener("touchmove", UF), document.removeEventListener("touchend", pF), document.removeEventListener("touchcancel", pF);
            for (const LF of FF.values()) clearTimeout(LF)
          }
        }), [ZF]), (0, UF.useEffect)((() => {
          ZF && !LF && wF.g.setItem(RF, !0)
        }), [ZF, LF]);
        const [, uF] = (0, UF.useState)(0);
        if ((0, UF.useEffect)((() => {
            if ("move" !== yF) return;
            const FF = setInterval((() => {
              uF((FF => FF + 1))
            }), 500);
            return () => {
              clearInterval(FF)
            }
          }), [yF]), (0, UF.useEffect)((() => {
            if ("done" !== yF) return;
            const FF = setTimeout((() => {
              EF(null)
            }), 2500);
            return () => {
              clearTimeout(FF)
            }
          }), [yF]), null === yF) return null;
        const HF = {
            move: FF("controls:touchCoachMove"),
            look: FF("controls:touchCoachLook"),
            break: FF("controls:touchCoachBreak"),
            done: FF("controls:touchCoachDone")
          } [yF],
          NF = "move" === yF ? function() {
            var FF;
            const LF = null === (FF = document.querySelector(".JoystickBase")) || void 0 === FF ? void 0 : FF.getBoundingClientRect(),
              yF = LF && LF.width > 0 ? LF : kF();
            return {
              left: yF.right + 4 * (0, tF.getRemInPx)(),
              top: yF.top + yF.height / 2
            }
          }() : null;
        return (0, rF.jsxs)("div", {
          className: pF()("TouchControlsCoach", `Step-${yF}`, {
            Covered: LF
          }),
          children: ["done" !== yF && (0, rF.jsxs)("div", {
            className: "TouchCoachTarget",
            style: NF ? {
              left: NF.left,
              top: NF.top
            } : void 0,
            children: ["move" !== yF && (0, rF.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, rF.jsx)(qF, {})]
          }), (0, rF.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== yF && (0, rF.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(yF) + 1, "/3"
              ]
            }), HF]
          })]
        })
      })),
      nF = (0, UF.memo)((function() {
        const FF = (0, MF.j)("survivalOnboarding"),
          {
            isTouchScreen: LF
          } = (0, QF.k)(["isTouchScreen"]);
        return FF ? (0, rF.jsxs)(rF.Fragment, {
          children: [LF && "coach" === FF.touch && (0, rF.jsx)(PF, {}), LF && "card" === FF.touch && (0, rF.jsx)(gF, {})]
        }) : null
      }));
    var IF = yF(2783);

    function DF(FF) {
      let {
        goals: LF
      } = FF;
      const {
        t: yF
      } = (0, aF.H)(), {
        steps: EF,
        current: VF
      } = LF, UF = EF.filter((FF => FF.done)).length, ZF = EF[VF];
      return (0, rF.jsxs)("div", {
        className: pF()("StarterGoalsCard", {
          AllDone: void 0 === ZF
        }),
        children: [(0, rF.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, rF.jsx)("span", {
            children: yF("classicGame:starterGoalsTitle")
          }), (0, rF.jsxs)("span", {
            children: [UF, "/", EF.length]
          })]
        }), ZF && (0, rF.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, rF.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, rF.jsx)(IF.d, {
              itemName: ZF.icon,
              amount: 0
            })
          }), (0, rF.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, rF.jsx)("div", {
              children: yF(ZF.textKey)
            }), (0, rF.jsx)("div", {
              className: "StarterGoalsHint",
              children: yF(ZF.hintKey)
            })]
          })]
        }, ZF.textKey)]
      })
    }
    var WF = yF(1824);
    const KF = (0, UF.memo)((function() {
      return (0, fF.b)(), (0, rF.jsx)(cF, {})
    }));
    class cF extends UF.Component {
      constructor(FF) {
        super(FF), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = CF.j.subscribe("TopRightHelper", (FF => {
          this.showQueue.push(FF), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        CF.j.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(FF, LF) {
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
        let FF, LF, yF, EF, VF, UF = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, FF = "slideIn") : "slideOut" === this.state.currState ? FF = "slideOut" : null === this.currMessage && (UF = !1), this.currMessage) {
          const UF = this.currMessage.color || "rgb(102, 102, 102)";
          LF = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === FF ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, yF = {
            backgroundColor: UF
          }, EF = {
            animation: "2s " + ("slideOut" === FF ? "CloseNotification" : "ExpandNotification")
          }, VF = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === FF ? "textDisappear" : "textAppear")
          }
        }
        return UF ? (0, rF.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...LF
          },
          children: [(0, rF.jsx)("div", {
            className: "LeftSide",
            style: yF,
            children: (0, rF.jsx)(WF.b, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, rF.jsx)("div", {
            className: "RightSide",
            style: EF,
            children: (0, rF.jsx)("div", {
              className: "HelperText",
              style: VF,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var mF = yF(3907),
      hF = yF(10250),
      zF = yF(2869),
      BF = yF(12925),
      oF = yF(6433),
      sF = yF(439),
      SF = yF(430),
      lF = yF(2788),
      OF = yF(2687);
    const jF = -2;
    var YF = yF(39287),
      xF = yF(1842);
    const TF = (FF, LF) => (null === FF || void 0 === FF ? void 0 : FF.idx) === LF ? FF.amount : null,
      iF = (FF, LF) => {
        let yF = FF,
          EF = !1;
        for (const VF of LF) null !== VF && (EF = !0, yF > 0 && (yF -= VF));
        return {
          displayedAmt: yF,
          shown: !EF || yF > 0
        }
      };
    const dF = FF => {
      let {
        idx: LF
      } = FF;
      return (0, xF.D)() ? null : (0, rF.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: LF < 9 ? LF + 1 : 0
      })
    };

    function FL(FF) {
      let {
        idx: LF,
        draggedInfo: yF,
        specialItemInfo: EF,
        craftFlyHoldbackInfo: VF,
        ...UF
      } = FF;
      const ZF = LF === jF ? EF : null;
      return (0, rF.jsx)(LL, {
        idx: LF,
        draggedHeld: TF(yF, LF),
        specialHeld: TF(EF, LF),
        craftHeld: TF(VF, LF),
        specialName: null === ZF || void 0 === ZF ? void 0 : ZF.name,
        specialAmount: null === ZF || void 0 === ZF ? void 0 : ZF.amount,
        specialAttributes: null === ZF || void 0 === ZF ? void 0 : ZF.attributes,
        ...UF
      })
    }
    const LL = (0, UF.memo)((function(FF) {
      var LF, yF, EF;
      let {
        idx: VF,
        setHovered: UF,
        pointerDown: ZF,
        pointerUp: uF,
        draggedHeld: HF,
        specialHeld: NF,
        craftHeld: AF,
        specialName: CF,
        specialAmount: GF,
        specialAttributes: eF,
        defaultIconB64: bF = null,
        variation: vF,
        isSelected: QF = !1,
        hotbarHighlighted: MF = !1,
        hoverDisabled: wF = !1,
        showNumber: aF = !1,
        showNewDot: RF = !1
      } = FF;
      const qF = (0, OF.f)("inventory", (FF => VF === jF ? null : (0, YF.j)(FF, VF)));
      let gF, fF, tF, XF;
      if (VF === jF) void 0 !== CF && (gF = CF, tF = GF, XF = eF);
      else if (qF) {
        var kF;
        gF = qF.name, fF = qF.icon, tF = null !== (kF = qF.amount) && void 0 !== kF ? kF : 0, XF = qF.attributes
      }
      const PF = null === (LF = XF) || void 0 === LF || null === (yF = LF.customAttributes) || void 0 === yF ? void 0 : yF.enchantmentTier,
        nF = (0, lF.k)(XF),
        {
          displayedAmt: DF,
          shown: WF
        } = iF(tF, [HF, NF, AF]),
        KF = gF && WF,
        cF = void 0 !== vF && function(FF, LF) {
          const {
            enchantable: yF,
            salvageable: EF
          } = JF.gameBridge.latest("stationItems");
          return "Enchanting Table" === FF ? !0 === yF[LF] : "Salvaging Table" === FF && !0 === EF[LF]
        }(vF, gF);
      return (0, rF.jsxs)("div", {
        className: pF()("InvenItem", {
          Highlighted: KF && cF,
          Selected: QF,
          HotbarHighlighted: MF,
          HoverDisabled: wF
        }),
        onPointerEnter: () => {
          null === UF || void 0 === UF || UF(!0)
        },
        onPointerLeave: () => {
          null === UF || void 0 === UF || UF(!1)
        },
        onPointerDown: ZF,
        onPointerUp: uF,
        "data-inven-idx": VF,
        children: [KF && (0, rF.jsx)(IF.d, {
          itemName: null !== (EF = fF) && void 0 !== EF ? EF : gF,
          amount: DF,
          enchantmentTier: PF,
          bar: nF
        }), KF && RF && (0, rF.jsx)("div", {
          className: "InvenItemNewDot"
        }), aF && (0, rF.jsx)(dF, {
          idx: VF
        }), bF && !KF && (0, rF.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${bF})`
          }
        })]
      })
    }));
    var yL = yF(12721),
      EL = yF(42267);

    function VL(FF) {
      var LF, yF, EF, VF;
      let {
        slotIdx: ZF
      } = FF;
      const uF = (0, OF.f)("hotbar", (FF => {
          var LF;
          return null !== (LF = FF.items[ZF]) && void 0 !== LF ? LF : null
        })),
        AF = (0, OF.f)("hotbar", (FF => FF.ammo)),
        [CF, JF] = (0, UF.useState)(!1),
        GF = (0, UF.useRef)(null),
        [eF, bF] = (0, UF.useState)(null),
        [vF, QF] = (0, UF.useState)(null),
        wF = (0, MF.e)("maxAuraLevel"),
        aF = (0, oF.e)(),
        RF = (0, mF.e)(),
        qF = (0, UF.useCallback)((() => {
          if (clearTimeout(GF.current), uF) {
            var FF, LF, yF, EF;
            const pF = uF.displayName,
              HF = [],
              NF = Array.isArray(pF) ? pF : [pF],
              rF = {
                fontStyle: null !== (FF = uF.attributes.customAttributes) && void 0 !== FF && FF.author ? "italic" : "normal"
              };
            for (const FF of NF) FF.str ? HF.push(FF) : HF.push({
              str: FF,
              style: rF
            });
            if (null !== (LF = uF.attributes.customAttributes) && void 0 !== LF && LF.enchantments) {
              HF.push(" ");
              const FF = Object.entries(uF.attributes.customAttributes.enchantments).sort(((FF, LF) => LF[1] - FF[1])),
                LF = uF.attributes.customAttributes.enchantmentData;
              for (const [yF, EF] of FF) {
                var VF, UF;
                const FF = null !== (VF = null === LF || void 0 === LF || null === (UF = LF[yF]) || void 0 === UF ? void 0 : UF.icon) && void 0 !== VF ? VF : `${yF} Enchantment`;
                var ZF;
                if (EF < 4)
                  for (let LF = 0; LF < EF; LF++) HF.push({
                    icon: FF,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else HF.push({
                  icon: FF,
                  style: {
                    fontSize: "1.5em"
                  }
                }), HF.push(null !== (ZF = (0, sF.B)(EF)) && void 0 !== ZF ? ZF : EF.toString())
              }
            }
            bF(HF), QF(null !== (yF = null === (EF = uF.attributes.customAttributes) || void 0 === EF ? void 0 : EF.enchantmentTier) && void 0 !== yF ? yF : null)
          } else bF(null), QF(null);
          JF(!0), RF();
          const pF = null === uF || void 0 === uF ? void 0 : uF.attributes.customAttributes;
          void 0 === (null === pF || void 0 === pF ? void 0 : pF.shotsLeft) && (GF.current = setTimeout((() => {
            JF(!1)
          }), 2e3))
        }), [null === uF || void 0 === uF ? void 0 : uF.name, ZF, null === uF || void 0 === uF ? void 0 : uF.instance, null === uF || void 0 === uF ? void 0 : uF.displayName]);
      (0, UF.useEffect)((() => (qF(), () => {
        clearTimeout(GF.current), JF(!1)
      })), [null === uF || void 0 === uF ? void 0 : uF.name, ZF, null === uF || void 0 === uF ? void 0 : uF.instance, qF]);
      const gF = null === uF || void 0 === uF || null === (LF = uF.attributes.customAttributes) || void 0 === LF ? void 0 : LF.shotsLeft,
        fF = void 0 === gF ? null : (0, rF.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${gF}|${uF.requiresAmmo?`${AF}x${uF.clipSize}`:uF.clipSize}`
        }),
        tF = (0, yL.i)();
      (0, HF.f)(EL.b, RF);
      const XF = uF && null !== (yF = null === (EF = (0, EL.e)()) || void 0 === EF ? void 0 : EF(uF)) && void 0 !== yF ? yF : null;
      return (0, rF.jsx)(rF.Fragment, {
        children: CF && uF && !tF.showing && !aF ? (0, rF.jsxs)("div", {
          className: pF()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === wF,
            Enchanted: null !== vF
          }),
          style: {
            "--enchantmentColour": null !== (VF = sF.fb[vF]) && void 0 !== VF ? VF : sF.fb.None,
            "--duration": vF ? (0, sF.eb)(vF) + "s" : void 0
          },
          children: [XF, null === XF && vF && (0, rF.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, rF.jsx)(NF.b, {
              text: eF
            }), fF]
          }), null === XF && (0, rF.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, rF.jsx)(NF.b, {
              text: eF
            }), fF]
          })]
        }) : null
      })
    }
    let UL = 0;

    function ZL() {
      return UL += 1, UL
    }

    function pL(FF, LF) {
      let yF = 0;
      for (const EF of FF) "ingredient" !== EF.kind && EF.ku === LF && (yF += EF.amount);
      return yF > 0 ? {
        idx: LF,
        amount: yF
      } : null
    }

    function uL(FF) {
      var LF, yF;
      let {
        anim: EF,
        onComplete: VF
      } = FF;
      const ZF = null !== (LF = EF.delayMs) && void 0 !== LF ? LF : 0,
        uF = null !== (yF = EF.durationMs) && void 0 !== yF ? yF : 350,
        [HF, NF] = (0, UF.useState)(EF.from),
        [AF, CF] = (0, UF.useState)(0 === ZF),
        [JF, GF] = (0, UF.useState)(!1),
        eF = (0, UF.useRef)(!1);
      return (0, UF.useEffect)((() => {
        let FF, LF;
        const yF = () => {
            eF.current = !0, CF(!0), FF = requestAnimationFrame((() => {
              LF = requestAnimationFrame((() => {
                NF({
                  x: EF.to.x,
                  y: EF.to.y
                }), GF(!0)
              }))
            }))
          },
          UF = eF.current ? 0 : ZF;
        let pF;
        UF > 0 ? pF = setTimeout(yF, UF) : yF();
        const HF = setTimeout((() => {
          VF(EF.id)
        }), UF + uF + 50);
        return () => {
          clearTimeout(pF), cancelAnimationFrame(FF), cancelAnimationFrame(LF), clearTimeout(HF)
        }
      }), [EF.id, EF.to.x, EF.to.y, VF, ZF, uF]), (0, rF.jsx)("div", {
        className: pF()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === EF.kind,
          Waiting: !AF,
          Arrived: JF
        }),
        style: {
          left: HF.x,
          top: HF.y,
          "--fly-duration": `${uF}ms`
        },
        children: (0, rF.jsx)(IF.d, {
          itemName: EF.itemName,
          amount: EF.amount
        })
      })
    }
    var HL = yF(1309),
      NL = yF(1325),
      rL = yF(698),
      AL = yF(6383),
      CL = yF(6391);
    var JL = yF(13051),
      GL = yF(4380),
      eL = yF(13031),
      bL = yF(13043),
      vL = yF(13046);
    var QL = yF(13034),
      ML = yF(1368);
    const wL = "--touch-hotbar-moved-keys-reach";

    function aL(FF) {
      var LF, yF, EF;
      const VF = FF.documentElement,
        UF = VF.classList,
        ZF = null === (LF = FF.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === LF ? void 0 : LF.closest(".BottomMiddleElements"),
        pF = FF.querySelector(".EntireInventoryWrapper"),
        uF = null === pF || void 0 === pF ? void 0 : pF.querySelector(".Inventory");
      if (!UF.contains("TouchHotbar") || !UF.contains("TouchHotbarKeysAbove") || !eL.l.some((FF => UF.contains(FF))) || null === ZF || void 0 === ZF || !ZF.classList.contains("TouchInventoryOpen") || !pF || !uF || !1 !== (null === (yF = FF.defaultView) || void 0 === yF || null === (EF = yF.matchMedia) || void 0 === EF ? void 0 : EF.call(yF, ML.i).matches)) return void VF.style.removeProperty(wL);
      const HF = VF.style.getPropertyValue(wL);
      VF.style.setProperty(wL, "0px");
      const NF = uF.getBoundingClientRect();
      if (0 === NF.width) return void("" === HF ? VF.style.removeProperty(wL) : VF.style.setProperty(wL, HF));
      const rF = Array.from(ZF.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        AF = rF.filter((FF => FF.hasAttribute("data-pressing"))).map((FF => {
          const LF = FF.style.transform;
          return FF.style.transform = "none", {
            key: FF,
            own: LF
          }
        })),
        CF = rF.map(QL.e).filter((FF => null !== FF));
      for (const {
          key: JF,
          own: GF
        }
        of AF) JF.style.transform = GF;
      VF.style.setProperty(wL, `${function(FF,LF,yF){const EF=FF.filter((FF=>FF.left<LF.right+eL.e&&FF.right>LF.left-eL.e));if(0===EF.length)return 0;const VF=Math.min(...EF.map((FF=>FF.top)));return Math.max(0,Math.ceil(yF-VF))}(CF,NF,pF.getBoundingClientRect().bottom)}px`)
    }
    var RL = yF(1555),
      qL = yF(39327),
      gL = yF(39304),
      fL = yF(4263);
    const tL = new Set(["inventory", "ironChestPasskeyInput"]);
    var XL = yF(6571),
      kL = yF(2896);
    const PL = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      nL = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let IL = null;

    function DL() {
      var FF, LF;
      return null !== (FF = null === (LF = IL) || void 0 === LF ? void 0 : LF.state) && void 0 !== FF ? FF : null
    }

    function WL(FF) {
      const LF = function(FF) {
          return nL.flatMap((LF => {
            if ("draggedInfo" !== LF && "specialItemInfo" !== LF) return [FF[LF]];
            const yF = FF[LF];
            return [yF, ...PL.map((FF => null === yF || void 0 === yF ? void 0 : yF[FF]))]
          }))
        }(FF),
        yF = null === IL || (EF = IL.key, VF = LF, !EF.every(((FF, LF) => Object.is(FF, VF[LF]))));
      var EF, VF;
      IL = {
        state: FF,
        key: LF
      }, yF && CF.j.Hr("inventoryDraggedItemUpdated", FF)
    }

    function KL() {
      IL = null
    }
    const cL = (0, UF.memo)((function() {
        const [FF, LF] = (0, UF.useState)(0), yF = (0, MF.j)("useFullInventory"), EF = (0, MF.e)("highlightedHotbarSlots"), {
          isTouchScreen: VF,
          deathScreenShown: ZF
        } = (0, QF.k)(["isTouchScreen", "deathScreenShown"]), uF = (0, HL.o)(), NF = null !== uF && "inventory" !== uF, AF = (0, kL.e)(), GF = function(FF, LF, yF) {
          return FF && !LF && !yF
        }(ZF, AF, (0, XL.j)()), eF = (0, JL.e)(), bF = VF && "above" === eF;
        ! function(FF, LF, yF) {
          (0, UF.useLayoutEffect)((() => {
            const EF = document.documentElement.classList;
            return FF && (EF.add("TouchHotbar"), EF.toggle("TouchHotbarKeysAbove", "above" === LF), EF.toggle("TouchHotbarBagOnly", "bagOnly" === LF), EF.toggle("TouchHotbarHasBag", yF)), (0, AL.f)(), CF.j.Hr(CL.c), () => {
              EF.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, AL.f)(), (0, CL.s)()
            }
          }), [FF, LF, yF])
        }(VF, eF, yF);
        const [vF, wF] = (0, hF.c)("changedHotbarUsingNumkeys", !0), aF = (0, OF.f)("hotbar", (FF => FF.selectedSlot)), RF = null !== aF && void 0 !== aF ? aF : FF, qF = (0, oF.i)(), gF = (0, mF.e)(), fF = (0, UF.useRef)(DL()), tF = (0, HF.g)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, HF.f)("inventoryDraggedItemUpdated", (FF => {
          fF.current = FF, gF()
        })), (0, UF.useEffect)((() => {
          const FF = DL();
          FF !== fF.current && (fF.current = FF, gF())
        }), [gF]), (0, OF.c)("hotbarScrolled", (FF => {
          null === aF && kF(FF)
        })), (0, OF.c)("hotbarSlotRequested", (FF => {
          XF(FF), wF(!1)
        })), (0, OF.c)("numberKeyPressed", (() => {
          wF(!1)
        })), (0, OF.c)("hotbarDropRequested", (FF => {
          if (qF) return;
          const LF = JF.gameBridge.latest("hotbar").items[RF];
          if (LF) {
            var yF;
            const EF = FF && null !== (yF = LF.amount) && void 0 !== yF ? yF : 1;
            JF.gameBridge.send("removeInventoryItem", {
              slot: RF,
              amount: EF,
              drop: !0
            })
          }
        }));
        const XF = FF => {
            JF.gameBridge.send("selectHotbarSlot", FF), LF(FF)
          },
          kF = FF => {
            qF || XF((RF + FF + rL.n) % rL.n)
          };
        let PF, nF = null,
          IF = null,
          DF = FF => FF => {},
          WF = FF => LF => {
            qF || XF(FF)
          },
          KF = FF => FF => {},
          cF = [];
        if (AF) {
          var zF;
          const FF = fF.current;
          if (null === FF || void 0 === FF || !FF.setHovered) return (0, rF.jsx)("div", {
            className: pF()("HotBarContainer", {
              Touch: VF,
              KeysAbove: bF
            }),
            children: (0, rF.jsx)("div", {
              className: "HotBar"
            })
          });
          nF = FF.draggedInfo, IF = FF.specialItemInfo, DF = FF.setHovered, WF = FF.pointerDown, KF = FF.pointerUp, PF = FF.variation, cF = null !== (zF = FF.craftFlyAnims) && void 0 !== zF ? zF : []
        }
        return (0, rF.jsxs)("div", {
          className: pF()("HotBarContainer", {
            Touch: VF,
            PopupOpen: VF && NF,
            KeysAbove: bF
          }),
          children: [(0, rF.jsxs)("div", {
            className: pF()("HotBar", {
              HoverDisabled: tF
            }),
            children: [VF && (0, rF.jsx)(mL, {
              useFullInventory: yF,
              inventoryOpen: AF,
              bagHidden: GF
            }), !VF && (0, rF.jsxs)(rF.Fragment, {
              children: [(0, rF.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, rF.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, rF.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((FF, LF) => (0, rF.jsx)(FL, {
                idx: LF,
                draggedInfo: nF,
                specialItemInfo: IF,
                craftFlyHoldbackInfo: pL(cF, LF),
                setHovered: DF(LF),
                pointerDown: WF(LF),
                pointerUp: KF(LF),
                variation: PF,
                isSelected: LF === RF,
                hotbarHighlighted: !0 === (null === EF || void 0 === EF ? void 0 : EF.includes(LF)),
                hoverDisabled: tF,
                showNumber: vF && !VF
              }, LF)))
            }), !VF && (0, rF.jsxs)(rF.Fragment, {
              children: [(0, rF.jsx)("div", {
                className: "HotBarFiller"
              }), (0, rF.jsxs)("div", {
                className: pF()("HotBarBagStack", {
                  NoBag: !yF
                }),
                children: [(0, rF.jsx)(hL, {
                  holdingItem: null !== nF
                }), (0, rF.jsx)("div", {
                  className: pF()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !yF || GF
                  }),
                  onPointerDown: () => {
                    HL.e.toggleDialog("inventory")
                  },
                  children: (0, rF.jsx)(oL, {})
                })]
              })]
            })]
          }), (0, rF.jsx)(VL, {
            slotIdx: RF
          })]
        })
      })),
      mL = (0, UF.memo)((function(FF) {
        let {
          useFullInventory: LF,
          inventoryOpen: yF,
          bagHidden: EF
        } = FF;
        const VF = (0, MF.e)("maxAuraLevel"),
          ZF = (0, UF.useRef)(null),
          uF = (0, oF.g)(),
          HF = (0, BF.e)() && !uF;
        return function(FF, LF, yF) {
            (0, UF.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", LF), CF.j.Hr(CL.c), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [LF]), (0, UF.useLayoutEffect)((() => {
              const LF = FF.current.closest(".BottomMiddleElements");
              return LF.classList.toggle("TouchInventoryOpen", yF), () => {
                LF.classList.remove("TouchInventoryOpen")
              }
            }), [FF, yF])
          }(ZF, HF, yF),
          function(FF, LF, yF) {
            (0, UF.useLayoutEffect)((() => {
              var LF;
              const EF = null === (LF = FF.current) || void 0 === LF ? void 0 : LF.closest(".BottomMiddleElements");
              if (!EF || yF) return;
              const VF = document.querySelector(vL.f),
                UF = document.querySelector(vL.c),
                ZF = new ResizeObserver((() => {
                  JF(!1)
                }));
              let pF = "";
              const uF = new MutationObserver((FF => {
                  const LF = (0, vL.m)(FF[0].target);
                  LF !== pF && (pF = LF, JF(!1))
                })),
                HF = new MutationObserver((() => {
                  JF(!1)
                })),
                NF = () => {
                  ZF.disconnect(), uF.disconnect(), HF.disconnect();
                  const FF = document.querySelector(vL.d);
                  FF && HF.observe(FF, {
                    childList: !0
                  });
                  const LF = document.querySelector(".JoystickZone"),
                    yF = null === LF || void 0 === LF ? void 0 : LF.querySelector(".Joystick");
                  yF && (pF = (0, vL.m)(yF), uF.observe(yF, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const VF of [LF, document.querySelector(".BottomRightElements"), EF, EF.querySelector(".HotBarGameItemsContainer"), ...(0, eL.x)(EF), ...EF.querySelectorAll(eL.k), ...document.querySelectorAll(vL.g), FF]) VF && ZF.observe(VF)
                };
              let rF = null,
                AF = !1;
              const JF = FF => {
                  AF ||= FF, rF ??= requestAnimationFrame((() => {
                    rF = null, AF && (AF = !1, NF()), (0, bL.c)(document)
                  }))
                },
                GF = new MutationObserver((() => {
                  JF(!0)
                }));
              GF.observe(EF, {
                childList: !0
              });
              for (const FF of (0, eL.A)(EF)) GF.observe(FF, {
                childList: !0,
                subtree: !0
              });
              GF.observe(VF, {
                childList: !0,
                subtree: !0
              }), GF.observe(UF, {
                childList: !0
              }), (0, bL.c)(document), NF();
              const eF = () => {
                  JF(!0)
                },
                bF = [(0, CF.l)(GL.f, eF), (0, CF.l)(CL.c, eF)],
                vF = new MutationObserver((() => {
                  JF(!1)
                }));
              return FF.current && vF.observe(FF.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                vF.disconnect(), null !== rF && cancelAnimationFrame(rF), ZF.disconnect(), uF.disconnect(), HF.disconnect(), GF.disconnect();
                for (const FF of bF) FF()
              }
            }), [FF, LF, yF])
          }(ZF, HF, yF),
          function(FF, LF) {
            (0, UF.useLayoutEffect)((() => {
              if (!LF || !FF.current) return;
              const yF = new ResizeObserver((() => {
                pF()
              }));
              let EF = null;
              const VF = () => {
                const FF = document.querySelector(".EntireInventoryWrapper .Inventory");
                return FF && FF !== EF && (EF = FF, yF.observe(FF)), null !== FF
              };
              let UF = null,
                ZF = 0;
              const pF = () => {
                UF ??= requestAnimationFrame((() => {
                  UF = null;
                  const FF = VF();
                  aL(document), !FF && ++ZF < 60 && pF()
                }))
              };
              VF(), aL(document), pF(), yF.observe(FF.current), window.addEventListener("resize", pF);
              const uF = [(0, CF.l)(GL.f, pF), (0, CF.l)(CL.c, pF)];
              return () => {
                yF.disconnect(), window.removeEventListener("resize", pF);
                for (const FF of uF) FF();
                null !== UF && cancelAnimationFrame(UF), document.documentElement.style.removeProperty(wL)
              }
            }), [FF, LF])
          }(ZF, yF), (0, rF.jsxs)("div", {
            ref: ZF,
            className: pF()("TouchInventoryKeys", {
              NoAuraBar: 0 === VF,
              InventoryOpen: yF
            }),
            children: [(0, rF.jsx)(hL, {
              touchKey: !0
            }), (0, rF.jsx)("div", {
              className: pF()("TouchInventoryKey BagKey", {
                Hidden: !LF,
                HiddenByDeathScreen: EF
              }),
              ...RL.e,
              children: (0, rF.jsx)(oL, {
                touchKey: !0
              })
            })]
          })
      })),
      hL = (0, UF.memo)((function(FF) {
        var LF, yF;
        let {
          touchKey: EF = !1,
          holdingItem: VF = !1
        } = FF;
        const UF = (0, BF.e)(),
          ZF = (0, oF.g)(),
          uF = (0, qL.d)(),
          HF = EF && null !== (LF = null === uF || void 0 === uF ? void 0 : uF.opens) && void 0 !== LF ? LF : null;
        return (0, rF.jsx)("div", {
          className: EF ? pF()("TouchInventoryKey ShopKey", {
            Hidden: !UF || ZF,
            ShopKeyGlow: null !== HF
          }) : pF()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !UF
          }),
          ...EF ? RL.e : {},
          children: (0, rF.jsx)(zF.c, {
            icon: (0, sF.Ub)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              VF || (null !== HF ? CF.j.Hr(gL.l, HF) : UF && HL.e.openPage(SF.m.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (yF = null === uF || void 0 === uF ? void 0 : uF.goldDot) && void 0 !== yF ? yF : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function zL(FF) {
      let {
        player: LF
      } = FF;
      return LF.some((FF => null !== FF && sF.Bc.includes(FF.name)))
    }

    function BL(FF) {
      FF.creative || wF.g.getItem("LogInInventoryRedDotTutorialComplete") || (zL(FF) ? (CF.j.Hr("RedDotOpenInventoryIcon", !0), CF.j.Hr("TouchTutorialOpenInventoryIcon", !0)) : (CF.j.Hr("RedDotOpenInventoryIcon", !1), CF.j.Hr("TouchTutorialOpenInventoryIcon", !1)))
    }
    const oL = (0, UF.memo)((function(FF) {
      let {
        touchKey: LF = !1
      } = FF;
      return (0, UF.useEffect)((() => {
        (0, oF.b)() || BL(JF.gameBridge.latest("inventory"))
      }), []), (0, OF.c)("inventory", (FF => {
        (0, oF.b)() || BL(FF)
      })), (0, HF.f)("appManagerUpdated|menuStack", (FF => {
        "inventory" === (0, NL.w)(FF) && !(0, oF.b)() && zL(JF.gameBridge.latest("inventory")) && (wF.g.setItem("LogInInventoryRedDotTutorialComplete", !0), CF.j.Hr("RedDotOpenInventoryIcon", !1), CF.j.Hr("TouchTutorialOpenInventoryIcon", !1))
      })), LF ? (0, rF.jsx)(zF.c, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          HL.e.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, rF.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          HL.e.toggleDialog("inventory")
        },
        children: (0, rF.jsx)(zF.c, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: FF => {
            HL.e.toggleDialog("inventory"), FF.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var sL = yF(5880),
      SL = yF(1867);
    const lL = (0, SL.g)((FF => FF.PadSneakChip));

    function OL(FF) {
      const [LF, yF, EF] = function(FF) {
        const LF = parseInt(FF.substring(1), 16),
          yF = (LF >> 16) / 255,
          EF = (LF >> 8 & 255) / 255,
          VF = (255 & LF) / 255,
          UF = Math.max(yF, EF, VF),
          ZF = Math.min(yF, EF, VF),
          pF = (UF + ZF) / 2,
          uF = UF - ZF;
        if (0 === uF) return [0, 0, pF];
        const HF = uF / (1 - Math.abs(2 * pF - 1));
        let NF;
        NF = UF === yF ? (EF - VF) / uF % 6 : UF === EF ? (VF - yF) / uF + 2 : (yF - EF) / uF + 4;
        return [(60 * NF + 360) % 360, HF, pF]
      }(FF), VF = 0 === yF ? 0 : Math.min(.6, yF + .03), UF = EF > .5 ? -1 : 1, ZF = jL(EF + .09 * UF);
      return {
        panel: FF,
        slot: YL(LF, VF, ZF),
        slotSelected: YL(LF, VF, jL(ZF + .2 * UF)),
        slotUnavailable: YL(LF, VF, jL(EF + -.1 * UF))
      }
    }

    function jL(FF) {
      return Math.min(1, Math.max(0, FF))
    }

    function YL(FF, LF, yF) {
      const EF = (1 - Math.abs(2 * yF - 1)) * LF,
        VF = EF * (1 - Math.abs(FF / 60 % 2 - 1)),
        UF = yF - EF / 2;
      let ZF;
      return ZF = FF < 60 ? [EF, VF, 0] : FF < 120 ? [VF, EF, 0] : FF < 180 ? [0, EF, VF] : FF < 240 ? [0, VF, EF] : FF < 300 ? [VF, 0, EF] : [EF, 0, VF], "#" + ZF.map((FF => function(FF) {
        return Math.round(255 * FF).toString(16).padStart(2, "0")
      }(FF + UF))).join("")
    }
    var xL = yF(4238),
      TL = yF(39240),
      iL = yF(39246);

    function dL() {
      (0, UF.useEffect)((() => function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          yF = null,
          EF = -1 / 0,
          VF = null;
        const UF = () => {
          VF = null;
          const UF = (0, TL.h)((0, iL.c)());
          UF !== yF && (yF = UF, EF = LF(), FF(UF))
        };
        UF();
        const ZF = (0, iL.f)((() => {
          null === VF && (VF = setTimeout(UF, Math.max(0, EF + 500 - LF())))
        }));
        return () => {
          ZF(), null !== VF && (clearTimeout(VF), VF = null)
        }
      }((FF => {
        JF.gameBridge.send("setServerCookie", {
          key: xL.b,
          value: FF
        })
      }))), [])
    }
    var Fy = yF(42273),
      Ly = yF.n(Fy),
      yy = yF(6981),
      Ey = yF(104),
      Vy = yF(736),
      Uy = yF(2172),
      Zy = yF(2298),
      py = yF(2621),
      uy = yF(2882),
      Hy = yF(5620),
      Ny = yF(42276),
      ry = yF(42307),
      Ay = yF(1958);

    function Cy(FF, LF) {
      for (let yF = 0; yF < FF.length; yF++)
        if (FF[yF].identifier === LF) return FF[yF];
      return null
    }

    function Jy(FF, LF) {
      return null !== Cy(FF, LF)
    }
    var Gy = yF(6882),
      ey = yF(1572);
    const by = ["touchstart", "touchend", "touchcancel"];
    const vy = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = FF => {
          this.touchesDown = FF.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const FF of by) window.addEventListener(FF, this.countTouches, {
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
          x: FF,
          y: LF,
          viewportTop: yF,
          viewportLeft: EF
        } = this.saved, VF = window.visualViewport;
        if (window.scrollX === FF && window.scrollY === LF && VF.offsetTop === yF && VF.offsetLeft === EF || window.scrollTo(FF, LF), this.settled) {
          this.saved = null, this.settled = !1;
          for (const FF of by) window.removeEventListener(FF, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    Gy.c.onRelease((() => {
      vy.keyboardSettled()
    }));
    var Qy = yF(12832),
      My = yF(12823),
      wy = yF(1078);

    function ay() {
      const {
        t: FF
      } = (0, aF.H)(), [LF, yF] = (0, UF.useState)(!1), [EF, VF] = (0, UF.useState)(0), [ZF, uF] = (0, UF.useState)(null), HF = (0, UF.useRef)(null), NF = (0, UF.useRef)(null), AF = (0, Qy.r)(), CF = (0, Qy.n)();
      (0, UF.useEffect)((() => {
        if (!LF) return;
        const FF = FF => {
          var LF;
          FF.target instanceof Node && null !== (LF = HF.current) && void 0 !== LF && LF.contains(FF.target) || yF(!1)
        };
        return document.addEventListener("pointerdown", FF, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", FF, {
            capture: !0
          })
        }
      }), [LF]), (0, UF.useEffect)((() => {
        const FF = EF - performance.now();
        if (!LF || FF <= 0) return;
        const yF = setTimeout((() => {
          VF(0)
        }), FF);
        return () => {
          clearTimeout(yF)
        }
      }), [LF, EF]), (0, UF.useLayoutEffect)((() => {
        var FF;
        const yF = NF.current,
          EF = HF.current;
        if (!LF || !yF || !EF) return void uF(null);
        const VF = () => {
          const FF = EF.getBoundingClientRect(),
            LF = window.innerWidth - 8 - FF.left;
          yF.style.maxWidth = `${LF>=256?LF:window.innerWidth-16}px`;
          const VF = Math.max(8, Math.min(FF.left, window.innerWidth - 8 - yF.offsetWidth));
          uF({
            above: FF.bottom + yF.offsetHeight + 8 > window.innerHeight && FF.top > window.innerHeight - FF.bottom,
            shiftPx: VF - FF.left
          })
        };
        VF();
        const UF = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(VF);
        null === UF || void 0 === UF || UF.observe(null !== (FF = EF.closest(".Chat")) && void 0 !== FF ? FF : EF);
        const ZF = (0, wy.n)(VF);
        return () => {
          null === UF || void 0 === UF || UF.disconnect(), ZF()
        }
      }), [LF]);
      const JF = EF > performance.now();
      return (0, rF.jsxs)("div", {
        ref: HF,
        className: "QuickChat",
        children: [(0, rF.jsx)("button", {
          type: "button",
          className: pF()("QuickChatIconWrapper SmallTextLight", {
            Open: LF
          }),
          "aria-label": FF("touchKeys:quickChat"),
          "aria-expanded": LF,
          ...(0, Ay.f)((() => {
            yF(!LF), VF(My.j.nextClaimMs())
          }), "pointerup"),
          children: (0, rF.jsx)(WF.b, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), LF && (0, rF.jsx)("div", {
          ref: NF,
          className: pF()("QuickChatMenu", {
            Above: null === ZF || void 0 === ZF ? void 0 : ZF.above
          }),
          style: {
            left: (null === ZF || void 0 === ZF ? void 0 : ZF.shiftPx) || void 0
          },
          role: "menu",
          children: AF.map(((FF, LF) => (0, rF.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: pF()("QuickChatPhrase SmallTextLight", {
              Waiting: JF
            }),
            "data-replay-mask-text": void 0 !== CF[My.g[LF]] || void 0,
            "aria-disabled": JF,
            ...(0, Ay.f)((() => {
              var LF;
              My.j.claim(performance.now()) ? (yF(!1), null === (LF = (0, Zy.d)()) || void 0 === LF || LF.sendLine(FF)) : VF(My.j.nextClaimMs())
            }), "pointerup"),
            children: (0, rF.jsx)("span", {
              className: "QuickChatPhraseText",
              children: FF
            })
          }, My.g[LF])))
        })]
      })
    }
    var Ry = yF(42293),
      qy = yF(42320),
      gy = yF(4213),
      fy = yF(39506),
      ty = yF(87);
    class Xy {
      constructor(FF, LF) {
        this.list = FF, this.held = LF, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readNewest()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }
      }
      scroll() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(FF, !1)
      }
      dispose() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null
      }
      readNewest() {
        this.atNewest = this.list.scrollTop > -1
      }
      slide(FF, LF) {
        this.held() || (FF && this.readNewest(), this.sliding ? this.lineDuringSlide ||= !LF : this.atNewest || (this.sliding = !0, this.slidingOn = LF, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(FF) {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1, this.slidingOn && !this.lineDuringSlide || this.slide(FF, !0)
      }
    }
    var ky = yF(39492);
    const Py = yF(42421),
      ny = ["enter", "t", "/"];

    function Iy() {
      var FF, LF;
      (0, uy.c)();
      const yF = null !== (FF = null === (LF = (0, SL.d)()) || void 0 === LF ? void 0 : LF.getBoundButton("keyboardChannel")) && void 0 !== FF ? FF : null;
      return yF ? (0, rF.jsx)(py.b, {
        className: "ChatInputChannelGlyph",
        glyph: yF
      }) : null
    }

    function Dy() {
      const {
        t: FF
      } = (0, aF.H)(), {
        isTouchScreen: LF,
        isChatFoldedByPostMatch: yF,
        isUiHiddenByPostMatch: EF,
        isUiHiddenByCamera: VF
      } = (0, QF.k)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), ZF = (0, ky.b)("experimentalNewHud"), uF = ZF && LF && !EF && !yF, AF = (0, kL.e)(), CF = LF && AF, GF = (0, xF.D)(), [bF, vF] = (0, UF.useState)(!1), MF = (0, UF.useRef)(bF), wF = (0, UF.useRef)(bF), RF = FF => {
        wF.current = FF, vF(FF)
      }, qF = (0, UF.useRef)(null), gF = function(FF) {
        const [LF, yF] = (0, UF.useState)(!1);
        return (0, UF.useLayoutEffect)((() => {
          var LF;
          const EF = null === (LF = FF.current) || void 0 === LF ? void 0 : LF.closest(".InGameUi");
          if (!EF) return;
          yF(EF.hasAttribute(ry.i));
          const VF = new MutationObserver((() => {
            (0, ty.flushSync)((() => {
              yF(EF.hasAttribute(ry.i))
            }))
          }));
          return VF.observe(EF, {
            attributes: !0,
            attributeFilter: [ry.i]
          }), () => {
            VF.disconnect()
          }
        }), [FF]), LF
      }(qF), {
        messages: fF,
        reportedPlayers: XF,
        channel: kF
      } = (0, Hy.n)(), PF = (0, UF.useRef)(0), nF = (0, UF.useRef)(""), IF = (0, UF.useRef)(null);
      var DF;
      DF = IF, (0, UF.useEffect)((() => {
        if (!(0, Ey.isIOS)()) return;
        const FF = DF.current;
        let LF = null;
        const yF = yF => {
            const EF = yF.changedTouches[0];
            LF = "none" === getComputedStyle(FF).pointerEvents ? {
              id: EF.identifier,
              y: EF.clientY
            } : null
          },
          EF = yF => {
            const EF = LF,
              VF = EF && Cy(yF.changedTouches, EF.id);
            VF && (yF.preventDefault(), FF.scrollBy({
              top: EF.y - VF.clientY,
              behavior: "instant"
            }), EF.y = VF.clientY)
          };
        return FF.addEventListener("touchstart", yF, {
          passive: !0
        }), FF.addEventListener("touchmove", EF, {
          passive: !1
        }), () => {
          FF.removeEventListener("touchstart", yF), FF.removeEventListener("touchmove", EF)
        }
      }), [DF]);
      const [KF, cF] = (0, UF.useState)(!1), [mF, hF] = (0, UF.useState)(!1), zF = (0, UF.useRef)(KF), BF = (0, UF.useRef)(null), oF = (0, UF.useRef)(!1), SF = (0, UF.useRef)(null), lF = (0, UF.useRef)(null), OF = (0, UF.useRef)(null), jF = (0, UF.useRef)(null), YF = (0, UF.useRef)(LL);
      YF.current = LL;
      const TF = (0, eF.l)();

      function iF() {
        RF(!0), jF.current.style.display = "flex", (0, Ey.isIOS)() && OF.current.focus()
      }

      function dF() {
        MF.current = !1, RF(!1), OF.current.blur()
      }

      function FL(FF) {
        zF.current = FF, cF(FF)
      }

      function LL() {
        const FF = OF.current.value;
        OF.current.value = "", yL(FF)
      }

      function yL(FF) {
        (0, Hy.l)(FF), (0, Ry.i)(), PF.current = 0, FL(!1)
      }

      function EL(FF, LF) {
        0 === PF.current && (nF.current = OF.current.value);
        const yF = (0, Hy.k)(PF.current + FF, LF);
        PF.current = yF.stepsBack, OF.current.value = 0 === yF.stepsBack ? nF.current : yF.text, setTimeout((() => {
          OF.current && OF.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function VL() {
        var FF;
        let LF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (FF = SF.current) || void 0 === FF || FF.scroll(LF)
      }
      return (0, yy.c)(!0, bF, "ChatComponent", !0), (0, fy.b)("ChatOpen", bF), (0, UF.useEffect)((() => ((0, Ry.s)(bF), () => {
          (0, Ry.s)(!1)
        })), [bF]), (0, qy.h)(), (0, HF.f)("appManagerUpdated|menuStack", (() => {
          (0, Uy.q)() && RF(!1)
        })), (0, UF.useEffect)((() => {
          OF.current.addEventListener("blur", (FF => {
            if (null === OF.current) return;
            Array.from(document.querySelectorAll(":hover")).some((FF => FF.classList.contains("ChatInputChannel") || FF.classList.contains("ChatMsgSelectWrapper"))) || ((0, Ey.isMobile)() && MF.current && "" !== OF.current.value && YF.current(), RF(!1))
          }));
          const FF = FF => {
            qF.current.contains(FF.target) || (0, Zy.p)(FF.target) || RF(!1)
          };
          document.addEventListener("touchstart", FF, {
            capture: !0
          });
          const LF = FF => {
            (0, ry.k)(FF.target) && (MF.current = !1, RF(!1))
          };
          document.addEventListener("mousedown", LF, {
            capture: !0
          });
          const yF = () => {
              clearTimeout(BF.current), FL(!0)
            },
            EF = () => {
              clearTimeout(BF.current), BF.current = setTimeout((() => {
                FL(!1), VL()
              }), 4e3)
            },
            VF = FF => {
              FF.preventDefault()
            },
            UF = () => {
              (0, Ey.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", VF, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", VF, {
                capture: !0
              })), document.pointerLockElement ? (wF.current && RF(!1), hF(!0), oF.current = !1, zF.current && FL(!1), VL()) : hF(!1)
            },
            ZF = new Xy(IF.current, (() => zF.current));
          SF.current = ZF, IF.current.addEventListener("scroll", ZF.onScroll, {
            passive: !0
          }), IF.current.addEventListener("scrollend", ZF.onScrollEnd, {
            passive: !0
          }), IF.current.addEventListener("pointermove", (FF => {
            "touch" === FF.pointerType || oF.current || document.pointerLockElement || (oF.current = !0, clearTimeout(BF.current))
          })), IF.current.addEventListener("pointerleave", (FF => {
            "touch" !== FF.pointerType && (oF.current = !1, zF.current && EF())
          })), IF.current.addEventListener("pointerdown", (FF => {
            "touch" === FF.pointerType || document.pointerLockElement || (oF.current = !0, yF())
          })), IF.current.addEventListener("wheel", (FF => {
            document.pointerLockElement || FF.deltaY >= 0 && Math.abs(IF.current.scrollTop) < 1 || (yF(), oF.current || (BF.current = setTimeout((() => {
              FL(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), IF.current.addEventListener("touchstart", yF), IF.current.addEventListener("touchend", EF), IF.current.addEventListener("touchcancel", EF), document.addEventListener("pointerlockchange", UF);
          const pF = FF => {
            if (TF.shown && (MF.current || ! function(FF) {
                if ((0, tF.isTypingInInput)()) return !0;
                const LF = document.activeElement;
                return (LF instanceof HTMLButtonElement || "button" === (null === LF || void 0 === LF ? void 0 : LF.getAttribute("role"))) && ["Enter", " "].includes(FF.key)
              }(FF)) && !(0, gy.l)(HL.e.stack()) && !JF.gameBridge.latest("connectedGame").replay)
              if (MF.current || !(0, Uy.q)()) {
                if (MF.current) {
                  if ("ArrowUp" === FF.code || "ArrowDown" === FF.code) return EL("ArrowUp" === FF.code ? 1 : -1, !1), void FF.stopPropagation();
                  if ("Tab" === FF.code) return Hy.d.selectNextChannel(), FF.stopPropagation(), void FF.preventDefault();
                  if (FF.ctrlKey && Wy.includes(Py[FF.keyCode])) return FF.preventDefault(), void FF.stopPropagation()
                }
                if ([...ny, "esc"].includes(Ly()(FF)))
                  if ("esc" !== Ly()(FF)) {
                    if (!MF.current || "/" !== Ly()(FF)) {
                      if ("t" === Ly()(FF)) {
                        if (MF.current) return void FF.stopPropagation();
                        FF.preventDefault()
                      }
                      MF.current && "" !== OF.current.value && YF.current(), FF.repeat || (MF.current || "/" === Ly()(FF) && (OF.current.value = "/", FF.preventDefault()), RF(!MF.current))
                    }
                  } else MF.current && (RF(!1), FF.stopPropagation());
                else MF.current && FF.stopPropagation()
              } else ny.includes(Ly()(FF)) && !(0, Uy.C)() && (FF.preventDefault(), FF.stopPropagation(), (0, Uy.d)(FF))
          };
          document.addEventListener("keydown", pF, {
            capture: !0
          });
          const uF = IF.current;
          let HF = !1;
          const NF = new ResizeObserver((() => {
              HF && (HF = !1, VL(!0))
            })),
            rF = () => {
              HF = !0, NF.unobserve(uF), NF.observe(uF)
            };
          lF.current = rF;
          const AF = new MutationObserver(rF);
          return AF.observe(uF, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", pF, {
              capture: !0
            }), document.removeEventListener("touchstart", FF, {
              capture: !0
            }), document.removeEventListener("mousedown", LF, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", UF), document.removeEventListener("wheel", VF, {
              capture: !0
            }), lF.current = null, ZF.dispose(), SF.current = null, AF.disconnect(), NF.disconnect(), clearTimeout(BF.current)
          }
        }), []), (0, Zy.s)(OF, {
          open: () => {
            RF(!0)
          },
          close: () => {
            dF()
          },
          submit: () => {
            "" !== OF.current.value && LL(), dF()
          },
          stepHistory: () => {
            EL(1, !0)
          },
          sendLine: FF => {
            yL(FF), dF()
          },
          selectNextChannel: () => {
            Hy.d.selectNextChannel()
          }
        }), (0, UF.useEffect)((() => ((0, Ry.v)(iF), () => {
          (0, Ry.v)(null)
        })), []), (0, UF.useEffect)((() => {
          var FF;
          (MF.current = bF, OF.current) && (bF ? (PF.current = 0, OF.current.focus()) : (OF.current.blur(), null === (FF = lF.current) || void 0 === FF || FF.call(lF)))
        }), [bF]),
        function(FF, LF) {
          (0, UF.useLayoutEffect)((() => {
            if (!LF) return;
            Gy.c.hold(), vy.keyboardUp();
            const yF = FF.current.closest(".InGameHeaderAndChat"),
              EF = (0, ey.c)((FF => {
                let {
                  top: LF,
                  height: EF
                } = FF;
                yF.style.setProperty("--keyboard-top", `${LF+EF}px`)
              }));
            return () => {
              EF(), yF.style.removeProperty("--keyboard-top"), Gy.c.release(), vy.keyboardDown()
            }
          }), [FF, LF])
        }(qF, bF && LF), (0, rF.jsx)(rF.Fragment, {
          children: (0, rF.jsxs)("div", {
            ref: qF,
            className: pF()("Chat", {
              Chatting: bF,
              UnderTouchInventory: CF,
              LinesWait: CF && !bF,
              ClosedOverPostMatch: EF && !bF,
              MinTouchText: ZF && LF
            }),
            "data-camera-keeper": bF && (VF || gF) ? "" : void 0,
            children: [(0, rF.jsx)("div", {
              ref: IF,
              className: pF()("ChatMessages", {
                HideScrollbar: !KF && !bF,
                NoScrolling: !(0, Ey.isMobile)() && mF,
                LinesLimited: ZF && LF && !bF
              }),
              children: (0, rF.jsx)(Ny.c, {
                messages: fF,
                reportedPlayers: XF,
                linesLimited: ZF && LF
              })
            }), (LF || yF) && !uF && !bF && !CF && (0, rF.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, rF.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": FF("general:chat"),
                ...(0, Ay.f)(iF, "pointerup"),
                children: (0, rF.jsx)(WF.b, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), LF && !ZF && (0, rF.jsx)(ay, {})]
            }), (0, rF.jsxs)("div", {
              ref: jF,
              className: "ChatInputWrapper",
              style: {
                display: "" + (bF ? "flex" : "none")
              },
              children: [kF && (0, rF.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: kF.elementBgColor
                },
                onClick: FF => {
                  Hy.d.selectNextChannel(), OF.current.focus()
                },
                children: (0, rF.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, rF.jsx)(NF.b, {
                    text: kF.elementContent
                  })
                })
              }), kF && GF && (0, rF.jsx)(Iy, {}), (0, rF.jsx)("input", {
                className: "ChatInput",
                maxLength: sF.Fc,
                ref: OF,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": FF("general:chat"),
                placeholder: kF ? `${kF.channelName} Chat${"touchOnly"===(0,Vy.c)()||GF?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const Wy = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var Ky = yF(4195),
      cy = yF(4200),
      my = yF(42425),
      hy = yF(7639);
    const zy = "AtFloatingSpot",
      By = "--floating-stick-size";

    function oy(FF, LF, yF, EF) {
      FF.style.display = "";
      const VF = FF.offsetWidth,
        UF = FF.offsetHeight,
        ZF = Math.min(Math.max((LF.left + LF.right) / 2 - VF / 2, 8), window.innerWidth - 8 - VF);
      let pF = LF.top - yF - UF;
      const uF = [...EF].sort(((FF, LF) => LF.top - FF.top));
      for (const HF of uF) ZF < HF.right && ZF + VF > HF.left && pF < HF.bottom && pF + UF > HF.top && (pF = HF.top - 8 - UF);
      return pF < 8 ? (FF.style.display = "none", null) : (FF.style.transform = `translate(${ZF-LF.left}px, ${pF-LF.top}px)`, {
        left: ZF,
        top: pF,
        right: ZF + VF,
        bottom: pF + UF
      })
    }

    function sy(FF) {
      const LF = [];
      for (const yF of document.querySelectorAll(FF)) {
        const FF = yF.getBoundingClientRect();
        FF.width > 0 && "visible" === getComputedStyle(yF).visibility && LF.push(FF)
      }
      return LF
    }

    function Sy(FF, LF) {
      return FF.clientX >= LF.left - 8 && FF.clientX <= LF.right + 8 && FF.clientY >= LF.top - 8 && FF.clientY <= LF.bottom + 8
    }
    var ly = yF(12980);
    const Oy = 1e3;
    class jy {
      constructor(FF) {
        this.deps = FF, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(FF) {
        FF && "armed" === this.phase ? this.setPhase("ready") : FF || "ready" !== this.phase || this.setPhase("armed")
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
      hold(FF, LF) {
        this.suspended || (this.offered ? LF || this.setPhase("idle") : FF && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), Oy)) : FF || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(FF) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const LF = this.phase;
        this.phase = FF, this.deps.onPhase(FF, LF)
      }
    }
    const Yy = 25 * Math.PI / 180,
      xy = 45 * Math.PI / 180;
    class Ty extends jy {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(FF, LF, yF) {
        this.speed = yF;
        const EF = Math.hypot(FF, LF),
          VF = EF > 0 ? Math.acos(Math.min(1, -LF / EF)) : Math.PI;
        this.hold(EF >= .8 && VF <= Yy, EF >= .5 && VF <= xy)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var iy = yF(4299);

    function dy(FF) {
      return FF.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const FE = (0, UF.forwardRef)((function(FF, LF) {
      let {
        className: yF
      } = FF;
      const EF = "round" === (0, iy.Ab)().hudShape;
      return (0, rF.jsx)("svg", {
        className: yF,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, rF.jsx)("rect", {
          ref: LF,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: EF ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var LE = yF(1591);

    function yE(FF, LF) {
      const yF = (0, UF.useRef)(LF);
      yF.current = LF;
      const EF = (0, UF.useRef)(FF);
      EF.current = FF, (0, UF.useEffect)((() => {
        if (!FF) return;
        const LF = FF => {
            yF.current(FF)
          },
          EF = () => {
            "hidden" === document.visibilityState && LF({
              cause: "hidden"
            })
          },
          VF = () => {
            LF({
              cause: "blur"
            })
          };
        let UF = window.innerWidth;
        const ZF = () => {
            const FF = window.innerWidth !== UF;
            UF = window.innerWidth, LF({
              cause: "resize",
              widthChanged: FF
            })
          },
          pF = (0, LE.o)((FF => {
            let {
              keepsMovement: yF
            } = FF;
            LF({
              cause: "unlock",
              keepsMovement: yF
            })
          }));
        return document.addEventListener("visibilitychange", EF), window.addEventListener("blur", VF), window.addEventListener("resize", ZF), () => {
          pF(), document.removeEventListener("visibilitychange", EF), window.removeEventListener("blur", VF), window.removeEventListener("resize", ZF)
        }
      }), [FF]), (0, OF.c)("localPlayerAliveSet", (() => {
        EF.current && yF.current({
          cause: "aliveSet"
        })
      }))
    }

    function EE(FF, LF) {
      const yF = (0, UF.useRef)(null),
        EF = (0, UF.useRef)(LF);
      return EF.current = LF, (0, UF.useEffect)((() => {
        if (!FF) return;
        const {
          create: LF,
          elementRef: VF,
          ringRef: UF,
          classPrefix: ZF
        } = EF.current, pF = {
          charging: `${ZF}Charging`,
          armed: `${ZF}Armed`,
          ready: `${ZF}Ready`,
          locked: `${ZF}Locked`
        };
        let uF = null;
        const HF = LF({
          onPhase: (FF, LF) => {
            const yF = VF.current;
            if (null !== yF) {
              for (const [LF, EF] of Object.entries(pF)) yF.classList.toggle(EF, LF === FF);
              if ("charging" === FF) uF = dy(UF.current);
              else if ("idle" === FF) {
                var ZF;
                null === (ZF = uF) || void 0 === ZF || ZF.cancel(), uF = null
              }
              var HF, NF;
              if ("armed" === FF && "charging" === LF && EF.current.onArmed(), "ready" === FF && ly.g.play("lockReady"), "locked" === FF) ly.g.play("lockLocked"), null === (HF = (NF = EF.current).onLocked) || void 0 === HF || HF.call(NF);
              "locked" === LF && EF.current.onUnlocked()
            }
          }
        });
        return yF.current = HF, () => {
          HF.cancel(), yF.current = null
        }
      }), [FF]), yE(FF, (FF => {
        const LF = yF.current;
        if (null === LF) return;
        const {
          keptBehindMovementPanels: VF,
          resizeEnds: UF
        } = EF.current;
        "unlock" === FF.cause && FF.keepsMovement && VF || "resize" === FF.cause && !(UF && FF.widthChanged) ? LF.suspendArming() : LF.suspend()
      })), yF
    }
    const VE = "data-joystick-tap";

    function UE(FF) {
      var LF, yF;
      const EF = null === (LF = (yF = FF).closest) || void 0 === LF ? void 0 : LF.call(yF, `[${VE}]`);
      return EF instanceof HTMLElement ? EF : null
    }
    class ZE {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var FF, LF;
        return null !== (FF = null === (LF = this.tap) || void 0 === LF ? void 0 : LF.id) && void 0 !== FF ? FF : null
      }
      land(FF, LF) {
        null === this.tap && (this.tap = {
          key: FF,
          id: LF.identifier,
          x: LF.clientX,
          y: LF.clientY
        }, (0, RL.h)(FF, !0))
      }
      slidFrom(FF) {
        const LF = this.tap,
          yF = LF ? FF.find((FF => FF.identifier === LF.id)) : void 0;
        return !yF || Math.hypot(yF.clientX - LF.x, yF.clientY - LF.y) <= 12 ? null : (this.end(!1), {
          identifier: LF.id,
          clientX: LF.x,
          clientY: LF.y
        })
      }
      end(FF) {
        const LF = this.tap;
        LF && (this.tap = null, (0, RL.h)(LF.key, !1), FF && LF.key.click())
      }
    }
    var pE = yF(4376);

    function uE(FF, LF, yF) {
      const EF = function(FF, LF, yF) {
        const EF = yF.map((yF => ({
            left: Math.max(0, yF.left),
            top: Math.max(0, yF.top),
            right: Math.min(FF, yF.right),
            bottom: Math.min(LF, yF.bottom)
          }))).filter((FF => FF.right > FF.left && FF.bottom > FF.top)),
          VF = [...new Set([0, LF, ...EF.flatMap((FF => [FF.top, FF.bottom]))])].sort(((FF, LF) => FF - LF)),
          UF = [];
        for (let ZF = 0; ZF < VF.length - 1; ZF++) {
          const LF = VF[ZF],
            yF = VF[ZF + 1],
            pF = EF.filter((FF => FF.top <= LF && FF.bottom >= yF)).map((FF => [FF.left, FF.right])).sort(((FF, LF) => FF[0] - LF[0]));
          let uF = 0;
          for (const [FF, EF] of pF) FF > uF && UF.push({
            left: uF,
            top: LF,
            right: FF,
            bottom: yF
          }), uF = Math.max(uF, EF);
          uF < FF && UF.push({
            left: uF,
            top: LF,
            right: FF,
            bottom: yF
          })
        }
        return UF
      }(FF, LF, yF);
      if (0 === EF.length) return 'path("M0 0Z")';
      if (1 === EF.length && 0 === EF[0].left && 0 === EF[0].top && EF[0].right === FF && EF[0].bottom === LF) return "";
      const VF = FF => Math.round(10 * FF) / 10;
      return `path("${EF.map((FF=>`M${VF(FF.left)} ${VF(FF.top)}H${VF(FF.right)}V${VF(FF.bottom)}H${VF(FF.left)}Z`)).join("")}")`
    }

    function HE(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const VF = [],
        UF = 2 * yF / EF;
      for (let ZF = 0; ZF < EF; ZF++) {
        const EF = LF - yF + ZF * UF,
          pF = EF + UF,
          uF = Math.min(Math.max(LF, EF), pF) - LF,
          HF = Math.sqrt(Math.max(0, yF * yF - uF * uF));
        VF.push({
          left: FF - HF,
          top: EF,
          right: FF + HF,
          bottom: pF
        })
      }
      return VF
    }
    var NE = yF(13002);

    function rE(FF) {
      const LF = FF.getBoundingClientRect(),
        yF = {
          left: LF.left,
          top: LF.top,
          right: LF.right,
          bottom: LF.bottom
        },
        EF = (0, my.f)(FF);
      if (EF.whole) return [yF];
      const VF = function(FF) {
          const LF = FF.right - FF.left,
            yF = FF.bottom - FF.top,
            EF = Math.min(LF, yF) / 2,
            VF = (FF.left + FF.right) / 2,
            UF = (FF.top + FF.bottom) / 2;
          return LF >= yF ? [{
            left: FF.left + EF,
            top: FF.top,
            right: FF.right - EF,
            bottom: FF.bottom
          }, ...HE(FF.left + EF, UF, EF), ...HE(FF.right - EF, UF, EF)] : [{
            left: FF.left,
            top: FF.top + EF,
            right: FF.right,
            bottom: FF.bottom - EF
          }, ...HE(VF, FF.top + EF, EF), ...HE(VF, FF.bottom - EF, EF)]
        }(yF),
        UF = EF.keyBox;
      if (UF) {
        const FF = (yF.left + yF.right) / 2,
          LF = (yF.top + yF.bottom) / 2;
        VF.push({
          left: FF - UF.width / 2,
          top: LF - UF.height / 2,
          right: FF + UF.width / 2,
          bottom: LF + UF.height / 2
        })
      }
      return VF
    }

    function AE(FF) {
      const LF = FF.getBoundingClientRect();
      return 0 === LF.width && 0 === LF.height || "visible" !== getComputedStyle(FF).visibility ? [] : [(0, NE.r)(LF, 44)]
    }

    function CE(FF, LF) {
      (0, UF.useEffect)((() => {
        const yF = FF.current;
        if (!LF || !yF) return;
        const EF = () => {
          const FF = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            LF = FF.find((FF => FF.classList.contains("TouchInteractHit")));
          LF !== VF && (VF && UF.unobserve(VF), VF = LF, LF && UF.observe(LF));
          const EF = Array.from(document.querySelectorAll(GL.c)),
            ZF = [...FF.flatMap((FF => rE(FF))), ...EF.flatMap(AE)],
            pF = function(FF, LF) {
              const yF = LF.map((LF => ({
                left: LF.left - FF.left,
                top: LF.top - FF.top,
                right: LF.right - FF.left,
                bottom: LF.bottom - FF.top
              })));
              return uE(Math.ceil(FF.width), Math.ceil(FF.height), yF)
            }(yF.getBoundingClientRect(), ZF);
          yF.style.clipPath !== pF && (yF.style.clipPath = pF)
        };
        let VF;
        const UF = new ResizeObserver((() => {
          EF()
        }));
        EF(), UF.observe(yF);
        const ZF = yF.closest(".InGameUi"),
          pF = new MutationObserver(EF);
        ZF && pF.observe(ZF, {
          attributes: !0,
          attributeFilter: ["class", ry.i]
        });
        const uF = [(0, CF.l)(CL.c, EF), (0, CF.l)(GL.r, EF), (0, CF.l)(GL.f, EF)];
        return () => {
          UF.disconnect(), pF.disconnect();
          for (const FF of uF) FF();
          yF.style.clipPath = ""
        }
      }), [FF, LF])
    }
    var JE = yF(6860);

    function GE(FF) {
      let {
        onMove: LF,
        mode: yF,
        speedCurve: EF,
        autorun: VF = !1,
        keys: ZF
      } = FF;
      const pF = (0, UF.useRef)(null),
        uF = (0, UF.useRef)(null),
        HF = (0, UF.useRef)(null),
        NF = (0, UF.useRef)(null),
        AF = (0, UF.useRef)(null),
        GF = (0, UF.useRef)(null),
        eF = (0, UF.useRef)(new ZE).current,
        bF = (0, UF.useRef)(null),
        vF = (0, UF.useRef)(null),
        MF = (0, UF.useRef)(null),
        wF = (0, UF.useRef)(!1),
        RF = (0, UF.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: qF
        } = (0, aF.H)(),
        gF = (0, JE.n)(yF),
        fF = (0, QF.k)(["notchSize"]).notchSize,
        tF = fF.left,
        XF = (0, UF.useRef)(16),
        kF = (0, pE.c)(),
        [PF, nF, IF] = "pinned" === yF ? (0, iy.o)("joystick") : (0, iy.O)(kF.hudElements, "joystick"),
        DF = "pinned" === yF ? null : kF.hudSafe,
        KF = Math.max(JE.l, JE.m * IF);
      CE(uF, "pinned" !== yF);
      const cF = function(FF, LF, yF, EF, VF) {
        const ZF = (0, UF.useRef)(null),
          pF = () => {
            clearInterval(ZF.current), ZF.current = null
          },
          uF = EE(FF, {
            create: FF => new Ty(FF),
            elementRef: LF,
            ringRef: yF,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: VF,
            onLocked: () => {
              ZF.current = setInterval((() => {
                JF.gameBridge.lookup("dropAhead", null) && (ly.g.play("autorunLedgeStop"), uF.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              pF(), EF()
            }
          });
        return (0, UF.useEffect)((() => pF), []), uF
      }(VF, HF, bF, (() => {
        OF(), lF()
      }), (() => {
        mF(), null === MF.current && cF.current.suspend()
      }));

      function mF() {
        const FF = HF.current.getBoundingClientRect();
        MF.current = oy(vF.current, FF, 80, sy(`.TouchInventoryKey, .TouchSprintKey, ${GL.c}`)), wF.current = null !== MF.current && Sy(RF.current, MF.current)
      }

      function hF() {
        const {
          innerWidth: FF,
          innerHeight: LF
        } = window, yF = (0, GL.E)(DF, FF, LF, (0, GL.J)(fF, FF, LF), XF.current);
        return {
          left: yF[3],
          bottom: yF[2]
        }
      }

      function zF() {
        const {
          innerWidth: FF,
          innerHeight: LF
        } = window, yF = hF(), EF = tF * FF / 100 + yF.left, VF = pF.current.offsetHeight || LF, UF = ((0, ML.k)(FF, LF) ? JE.i : JE.g) + yF.bottom;
        return {
          x: Math.min(FF - KF, Math.max(KF, EF + JE.j + PF * FF)),
          y: Math.min(VF - KF, Math.max(KF, VF - UF + nF * VF))
        }
      }

      function BF(FF) {
        HF.current.style.transform = `translate(${FF.x-KF}px, ${FF.y-KF}px)`
      }

      function oF(FF) {
        const LF = HF.current;
        LF.classList.add("Resting"), LF.classList.remove("AutorunHome"), LF.classList.toggle("Returning", FF), LF.style.display = "fixed_hidden" === yF ? "none" : "block", BF(zF())
      }

      function sF() {
        var FF;
        if (null !== (FF = cF.current) && void 0 !== FF && FF.locked) {
          const FF = HF.current;
          FF.classList.remove("Resting", "Returning"), FF.classList.add("AutorunHome"), FF.style.display = "block", BF(zF())
        } else oF(!1)
      }
      const SF = (0, UF.useRef)({
        rehomeFixed: sF,
        release: jF
      });

      function lF() {
        gF ? oF("fixed_shown" === yF) : "floating" === yF && (HF.current.style.display = "none"), LF({
          x: 0,
          y: 0
        })
      }

      function OF() {
        GF.current = null, AF.current = null, HF.current.classList.remove("Held"), NF.current.style.transform = "translate(-50%, -50%)"
      }

      function jF(FF) {
        OF();
        const yF = cF.current;
        FF && null !== yF && void 0 !== yF && yF.lift() ? LF({
          x: 0,
          y: -yF.lockedSpeed
        }) : (null === yF || void 0 === yF || yF.cancel(), lF())
      }

      function YF(FF) {
        var LF;
        if (null === (LF = cF.current) || void 0 === LF || LF.startTouch(), HF.current.classList.add("Held"), HF.current.classList.remove(zy), "pinned" === yF) {
          const FF = HF.current.getBoundingClientRect();
          AF.current = {
            x: FF.left + FF.width / 2,
            y: FF.top + FF.height / 2
          }
        } else {
          AF.current = {
            x: FF.clientX,
            y: FF.clientY
          }, HF.current.classList.remove("Resting", "Returning", "AutorunHome"), HF.current.style.display = "block";
          const LF = pF.current.getBoundingClientRect();
          BF({
            x: FF.clientX - LF.left,
            y: FF.clientY - LF.top
          }), VF && (RF.current = {
            clientX: FF.clientX,
            clientY: FF.clientY
          }, mF())
        }
      }

      function xF(FF) {
        const yF = eF.slidFrom(Array.from(FF.touches));
        yF && null === GF.current && (GF.current = yF.identifier, YF(yF));
        const VF = Array.from(FF.touches).find((FF => FF.identifier === GF.current));
        if (null === AF.current || null === GF.current || (0, rL.J)(VF)) return;
        const UF = cF.current,
          ZF = VF.clientX - AF.current.x,
          pF = VF.clientY - AF.current.y,
          uF = Math.hypot(ZF, pF),
          HF = uF > 0 ? Math.min(1, KF / uF) : 0,
          rF = ZF * HF,
          CF = pF * HF,
          JF = Math.hypot(rF, CF) / KF,
          bF = EF && JF > 0 ? EF(JF) / JF : 1;
        NF.current.style.transform = `translate(calc(-50% + ${rF}px), calc(-50% + ${CF}px))`;
        const vF = rF / KF,
          QF = CF / KF;
        if (LF({
            x: vF * bF,
            y: QF * bF
          }), null !== UF && null !== MF.current) {
          UF.move(vF, QF, JF * bF), RF.current = {
            clientX: VF.clientX,
            clientY: VF.clientY
          };
          const FF = wF.current;
          wF.current = Sy(VF, MF.current), wF.current !== FF && UF.target(wF.current)
        }
      }
      return SF.current = {
          rehomeFixed: sF,
          release: jF
        }, (0, UF.useLayoutEffect)((() => {
          if (!gF) return;
          const FF = () => {
            XF.current = (0, GL.O)(document)
          };
          FF(), null === GF.current && SF.current.rehomeFixed();
          const LF = () => {
              FF(), null === GF.current && SF.current.rehomeFixed()
            },
            yF = new ResizeObserver(LF);
          yF.observe(pF.current);
          const EF = (0, CF.l)(GL.f, LF),
            VF = HF.current;
          return () => {
            yF.disconnect(), EF(), VF.classList.remove("Resting", "Returning", "AutorunHome"), null === GF.current && (VF.style.display = "", VF.style.transform = "")
          }
        }), [gF, yF, fF, PF, nF, KF, DF]),
        function(FF, LF, yF) {
          (0, UF.useLayoutEffect)((() => {
            const EF = FF.current;
            if (EF.classList.toggle(zy, "floating" === LF && "" === EF.style.display), "floating" !== LF) return;
            const VF = document.documentElement.style;
            return VF.setProperty(By, 2 * yF + "px"), () => {
              VF.removeProperty(By)
            }
          }), [FF, LF, yF])
        }(HF, yF, KF), (0, UF.useEffect)((() => {
          const FF = (FF, LF) => void 0 === LF || null === LF || Array.from(FF.touches).some((FF => FF.identifier === LF)) ? null : {
              lifted: "touchend" === FF.type && Array.from(FF.changedTouches).some((FF => FF.identifier === LF))
            },
            LF = LF => {
              const yF = FF(LF, GF.current);
              yF && SF.current.release(yF.lifted);
              const EF = FF(LF, eF.touchId);
              EF && eF.end(EF.lifted)
            },
            yF = () => {
              null !== GF.current && SF.current.release(!1), eF.end(!1)
            },
            EF = () => {
              "hidden" === document.visibilityState && yF()
            };
          document.addEventListener("touchstart", LF, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", LF, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", LF, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", LF, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", yF), document.addEventListener("visibilitychange", EF);
          const VF = (0, LE.o)((FF => {
            let {
              keepsMovement: LF
            } = FF;
            LF || yF()
          }));
          return () => {
            VF(), document.removeEventListener("touchstart", LF, {
              capture: !0
            }), document.removeEventListener("touchmove", LF, {
              capture: !0
            }), document.removeEventListener("touchend", LF, {
              capture: !0
            }), document.removeEventListener("touchcancel", LF, {
              capture: !0
            }), window.removeEventListener("blur", yF), document.removeEventListener("visibilitychange", EF)
          }
        }), []), (0, UF.useEffect)((() => {
          const FF = pF.current,
            LF = FF => {
              FF.preventDefault()
            };
          return FF.addEventListener("touchstart", LF, {
            passive: !1
          }), () => {
            FF.removeEventListener("touchstart", LF)
          }
        }), []), (0, rF.jsxs)("div", {
          ref: pF,
          className: "JoystickZone",
          style: gF && (PF > 0 || IF > 1 || hF().left > 0) ? {
            width: `max(35vw, calc(${tF+100*PF}vw + ${hF().left+JE.j+KF+24}px))`
          } : void 0,
          onTouchStart: function(FF) {
            const LF = Array.from(FF.changedTouches).filter((FF => {
              var LF;
              return null === (LF = pF.current) || void 0 === LF ? void 0 : LF.contains(FF.target)
            }));
            for (const EF of LF) {
              const FF = UE(EF.target);
              FF && eF.land(FF, EF)
            }
            const yF = LF.find((FF => null === UE(FF.target)));
            yF && null === GF.current && (GF.current = yF.identifier, YF(yF), xF(FF))
          },
          onTouchMove: xF,
          children: [(0, rF.jsx)("div", {
            ref: uF,
            className: "JoystickTouchLayer"
          }), (0, rF.jsxs)("div", {
            ref: HF,
            className: "Joystick",
            style: {
              width: 2 * KF + "px",
              height: 2 * KF + "px",
              transform: "pinned" === yF ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, rF.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * KF + "px",
                height: 2 * KF + "px"
              }
            }), VF && (0, rF.jsxs)(rF.Fragment, {
              children: [(0, rF.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, rF.jsx)("circle", {
                  ref: bF,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, rF.jsxs)("div", {
                ref: vF,
                className: "AutorunTarget",
                children: [(0, rF.jsx)(WF.b, {
                  name: "lock"
                }), qF("settingsMenu:autoRun")]
              })]
            }), (0, rF.jsx)("div", {
              ref: NF,
              className: "JoystickKnob",
              style: {
                width: `${KF}px`,
                height: `${KF}px`
              }
            })]
          }), ZF]
        })
    }
    const eE = .35,
      bE = .22;

    function vE(FF) {
      if (FF < .1) return 0;
      if (FF < eE) {
        const LF = (FF - .1) / (eE - .1);
        return .06 + .16 * LF * LF
      }
      return FF < .85 ? bE + .78 * (FF - eE) / .5 : 1
    }
    var QE = yF(42433);
    class ME extends jy {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(FF, LF) {
        this.start = {
          x: FF,
          y: LF
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(FF, LF, yF) {
        const EF = Math.hypot(FF - this.start.x, LF - this.start.y) <= 12;
        this.moved ||= !EF;
        const VF = null !== yF && LF < this.start.y - 12 && Sy({
          clientX: FF,
          clientY: LF
        }, yF);
        this.hold(!this.moved, EF || VF)
      }
    }
    var wE = yF(42435);

    function aE(FF, LF) {
      return null === LF ? null : Cy(FF.nativeEvent.changedTouches, LF.id)
    }

    function RE(FF) {
      let {
        lockable: LF
      } = FF;
      const {
        t: yF
      } = (0, aF.H)(), EF = (0, UF.useRef)(!1);
      (0, QE.n)(Ky.r.Jump, EF);
      const VF = (0, UF.useRef)(null),
        ZF = (0, UF.useRef)(null),
        pF = (0, UF.useRef)(null),
        uF = (0, UF.useRef)(null),
        HF = (0, UF.useRef)(null),
        NF = (0, UF.useRef)(null),
        AF = (0, UF.useRef)(!1),
        CF = (FF, LF) => {
          EF.current = FF, (0, cy.v)(Ky.r.Jump, FF, LF)
        },
        JF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          EF.current && (VF.current && (0, RL.h)(VF.current, !1), CF(!1, FF))
        },
        GF = EE(LF, {
          create: FF => new ME(FF),
          elementRef: VF,
          ringRef: ZF,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const FF = VF.current.getBoundingClientRect(),
              LF = pF.current.parentElement,
              yF = LF.getBoundingClientRect(),
              EF = {
                left: yF.left + LF.clientLeft,
                top: yF.top + LF.clientTop,
                right: yF.right - LF.clientLeft,
                bottom: yF.bottom - LF.clientTop
              };
            if (HF.current = oy(pF.current, EF, 16, sy(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${GL.c}`)), null === HF.current) return void GF.current.suspend();
            const UF = HF.current;
            NF.current = {
              left: Math.min(FF.left, UF.left),
              top: UF.top,
              right: Math.max(FF.right, UF.right),
              bottom: FF.bottom
            }, AF.current = null !== uF.current && Sy({
              clientX: uF.current.x,
              clientY: uF.current.y
            }, UF)
          },
          onUnlocked: () => {
            null === uF.current && JF()
          }
        }),
        eF = FF => {
          var LF;
          uF.current = null, null === (LF = GF.current) || void 0 === LF || LF.cancel(), JF(FF)
        },
        bF = (0, wE.b)((() => {
          eF()
        })),
        vF = FF => {
          const LF = uF.current;
          var yF;
          return null === LF ? null !== (yF = GF.current) && void 0 !== yF && yF.locked ? null : "lifted" : aE(FF, LF) ? "lifted" : Jy(FF.nativeEvent.touches, LF.id) ? null : "dropped"
        };
      return (0, rF.jsxs)(QE.b, {
        ref: VF,
        slot: QE.f.Jump,
        className: "JumpKey",
        onTouchStart: FF => {
          bF.onTouchStart(FF), (0, RL.h)(FF.currentTarget, !0), null === uF.current || Jy(FF.nativeEvent.touches, uF.current.id) || eF();
          const LF = FF.changedTouches[0];
          var yF;
          null === uF.current && LF && (uF.current = {
            id: LF.identifier,
            x: LF.clientX,
            y: LF.clientY
          }, null === (yF = GF.current) || void 0 === yF || yF.press(LF.clientX, LF.clientY));
          EF.current || CF(!0, FF.nativeEvent)
        },
        onTouchMove: FF => {
          const LF = uF.current,
            yF = aE(FF, LF);
          if (!yF) return;
          const EF = GF.current;
          if (null === EF || void 0 === EF || EF.move(yF.clientX, yF.clientY, NF.current), null !== EF && void 0 !== EF && EF.offered) {
            const FF = Sy(yF, HF.current);
            FF !== AF.current && (AF.current = FF, EF.target(FF))
          }
          LF.x = yF.clientX, LF.y = yF.clientY
        },
        onTouchEnd: FF => {
          var LF;
          bF.onTouchEnd(FF);
          const yF = vF(FF);
          null !== yF && ("dropped" !== yF ? (uF.current = null, null !== (LF = GF.current) && void 0 !== LF && LF.lift() ? (0, RL.h)(FF.currentTarget, !1) : JF(FF.nativeEvent)) : eF(FF.nativeEvent))
        },
        onTouchCancel: FF => {
          bF.onTouchCancel(FF), null !== vF(FF) && eF(FF.nativeEvent)
        },
        children: [(0, rF.jsx)(WF.b, {
          name: "arrow-up-from-line"
        }), LF && (0, rF.jsxs)(rF.Fragment, {
          children: [(0, rF.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, rF.jsx)(WF.b, {
              name: "lock"
            })
          }), (0, rF.jsx)(FE, {
            ref: ZF,
            className: "JumpLockRing"
          }), (0, rF.jsxs)("div", {
            ref: pF,
            className: "JumpLockTarget",
            children: [(0, rF.jsx)(WF.b, {
              name: "lock"
            }), yF("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var qE = yF(2275);

    function gE(FF) {
      let {
        hidden: LF
      } = FF;
      const {
        t: yF
      } = (0, aF.H)(), EF = (0, MF.j)("useInventory"), VF = (0, UF.useRef)(null), ZF = (0, UF.useRef)(null), pF = (0, UF.useRef)(null), uF = () => {
        var FF;
        const LF = pF.current;
        null !== LF && (pF.current = null, clearTimeout(LF.timer), LF.ring.cancel(), LF.stopWatching(), null === (FF = VF.current) || void 0 === FF || FF.classList.remove("DropKeyCharging"))
      }, HF = () => {
        uF(), VF.current && (0, RL.h)(VF.current, !1)
      }, NF = FF => {
        null !== pF.current && pF.current.pointerId !== FF.pointerId || HF()
      };
      (0, OF.c)("hotbarSlotRequested", uF), (0, OF.c)("hotbarScrolled", uF);
      const AF = !1 !== EF;
      yE(AF, HF), (0, UF.useEffect)((() => {
        !LF && AF || HF()
      }), [LF, AF]), (0, UF.useEffect)((() => uF), []);
      const CF = (0, wE.b)(HF, {
        pressesOnPointerDown: !0
      });
      return AF ? (0, rF.jsxs)(QE.b, {
        ref: VF,
        slot: QE.f.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": yF("touchKeys:drop"),
        ...CF,
        onPointerDown: FF => {
          (0, RL.h)(FF.currentTarget, !0), "touch" !== FF.pointerType && (0, qE.d)(FF.currentTarget, FF.pointerId), uF();
          const LF = FF.nativeEvent;
          if (!(0, cy.g)(Ky.r.Drop, LF)) return;
          FF.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: yF
          } = LF, EF = FF => {
            FF.pointerId !== yF && HF()
          };
          window.addEventListener("pointerdown", EF, {
            capture: !0
          });
          let VF = () => {};
          if (null === JF.gameBridge.untilState("hotbar")) {
            const FF = JF.gameBridge.latest("hotbar").selectedSlot;
            VF = JF.gameBridge.subscribe("hotbar", (LF => {
              LF.selectedSlot !== FF && HF()
            }))
          }
          const {
            isTrusted: UF
          } = LF;
          pF.current = {
            pointerId: yF,
            ring: dy(ZF.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", EF, {
                capture: !0
              }), VF()
            },
            timer: setTimeout((() => {
              uF(), (0, cy.g)(Ky.r.DropStack, {
                isTrusted: UF,
                timeStamp: performance.now()
              }) && ly.g.play("lockLocked")
            }), Oy)
          }
        },
        onPointerUp: NF,
        onPointerCancel: NF,
        onPointerMove: FF => {
          null !== pF.current && (pF.current.pointerId !== FF.pointerId || Sy(FF, FF.currentTarget.getBoundingClientRect()) || HF())
        },
        children: [(0, rF.jsx)(WF.b, {
          name: "hand-holding-box"
        }), (0, rF.jsx)(FE, {
          ref: ZF,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var fE = yF(12972);

    function tE(FF) {
      let {
        atHome: LF
      } = FF;
      const {
        t: yF
      } = (0, aF.H)(), EF = (0, fE.l)((0, MF.j)("runningSpeed"), (0, MF.j)("walkingSpeed")), VF = (0, iy.z)((0, pE.c)().hudElements, "sprint"), ZF = (0, HF.g)(fE.b, (0, fE.e)()), uF = (0, kL.e)();
      return (0, UF.useEffect)((() => {
        EF && !VF || (0, fE.h)(!0)
      }), [EF, VF]), (0, UF.useEffect)((() => () => {
        (0, fE.h)(!0)
      }), []), !EF || uF ? null : (0, rF.jsx)("div", {
        className: pF()("TouchSprintHit", {
          AtHome: LF
        }),
        role: "switch",
        "aria-checked": ZF,
        "aria-label": yF("touchKeys:sprint"),
        [VE]: "",
        onClick: () => {
          (0, fE.h)(!(0, fE.e)())
        },
        children: (0, rF.jsx)("div", {
          className: pF()("TouchKey TouchSprintKey", {
            Lit: ZF
          }),
          children: (0, rF.jsx)(WF.b, {
            name: ZF ? "person-running" : "person-walking"
          })
        })
      })
    }
    const XE = new WeakMap;
    class kE {
      constructor(FF) {
        this.zones = FF, this.followed = new Map, this.onStart = FF => {
          if (this.releaseMissing(FF.touches), FF.target instanceof HTMLCanvasElement)
            for (let yF = 0; yF < FF.changedTouches.length; yF++) {
              var LF;
              const {
                identifier: EF,
                clientX: VF,
                clientY: UF
              } = FF.changedTouches[yF];
              this.release(EF);
              const ZF = this.zones.hitZone(VF, UF);
              if (!ZF) continue;
              const {
                key: pF
              } = ZF;
              null === (LF = XE.get(pF)) || void 0 === LF || LF.cancel();
              const uF = {
                hit: ZF.element,
                key: pF,
                x: ZF.x,
                y: ZF.y,
                reach: .6 * ZF.radius
              };
              this.followed.set(EF, uF), (0, RL.h)(ZF.element, !0), PE(uF, VF, UF)
            }
        }, this.onMove = FF => {
          this.releaseMissing(FF.touches);
          for (let LF = 0; LF < FF.changedTouches.length; LF++) {
            const {
              identifier: yF,
              clientX: EF,
              clientY: VF
            } = FF.changedTouches[LF], UF = this.followed.get(yF);
            UF && PE(UF, EF, VF)
          }
        }, this.onEnd = FF => {
          for (let LF = 0; LF < FF.changedTouches.length; LF++) this.release(FF.changedTouches[LF].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const FF = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, FF), document.addEventListener("touchmove", this.onMove, FF), document.addEventListener("touchend", this.onEnd, FF), document.addEventListener("touchcancel", this.onEnd, FF), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(FF) {
        for (const LF of [...this.followed.keys()]) Jy(FF, LF) || this.release(LF)
      }
      releaseAll() {
        for (const FF of [...this.followed.keys()]) this.release(FF)
      }
      release(FF) {
        const LF = this.followed.get(FF);
        if (!LF) return;
        this.followed.delete(FF);
        for (const VF of this.followed.values())
          if (VF.key === LF.key) return;
        (0, RL.h)(LF.hit, !1);
        const {
          key: yF
        } = LF, EF = yF.style.translate;
        yF.style.translate = "", EF && XE.set(yF, yF.animate({
          translate: [EF, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function PE(FF, LF, yF) {
      let {
        key: EF,
        x: VF,
        y: UF,
        reach: ZF
      } = FF;
      const pF = LF - VF,
        uF = yF - UF,
        HF = Math.min(1, ZF / (Math.hypot(pF, uF) || 1));
      EF.style.translate = `${pF*HF}px ${uF*HF}px`
    }
    var nE = yF(1789);
    const IE = "threeFingerHintShown",
      DE = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let WE = 0,
      KE = !1;

    function cE() {
      const FF = new Set;
      let LF = -1 / 0,
        yF = -1 / 0,
        EF = null,
        UF = 0;
      const ZF = () => {
          FF.clear()
        },
        pF = ZF => {
          if (ZF.touches.length > 0) return;
          for (let LF = 0; LF < ZF.changedTouches.length; LF++) FF.add(ZF.changedTouches[LF].identifier);
          const pF = FF.size;
          if (pF < 3 || !(0, LE.B)()) return;
          if (UF = pF, null !== EF) return;
          const uF = performance.now(),
            HF = LF >= uF - 200;
          EF = setTimeout((() => {
            if (EF = null, !(0, LE.B)()) return;
            const FF = yF >= uF - 200 || document.hidden;
            ! function(FF, LF) {
              var yF;
              const EF = (0, Ey.getOperatingSystem)();
              WE < 5 && (WE++, (0, VF.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === LF ? `${EF}:${FF}` : `${EF}:${FF}:${LF}`
              })), null === LF && (KE || !0 === wF.g.getItem(IE) || (KE = !0, wF.g.setItem(IE, !0), nE.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (yF = DE[EF]) && void 0 !== yF ? yF : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(UF, FF ? "hide" : HF ? "blur" : null)
          }), 500)
        },
        uF = () => {
          yF = performance.now()
        },
        HF = () => {
          LF = performance.now()
        },
        NF = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", ZF, NF), document.addEventListener("touchcancel", pF, NF), document.addEventListener("visibilitychange", uF), window.addEventListener("blur", HF), window.addEventListener("resize", uF), window.addEventListener("orientationchange", uF), () => {
        document.removeEventListener("touchstart", ZF, NF), document.removeEventListener("touchcancel", pF, NF), document.removeEventListener("visibilitychange", uF), window.removeEventListener("blur", HF), window.removeEventListener("resize", uF), window.removeEventListener("orientationchange", uF), null !== EF && clearTimeout(EF)
      }
    }
    var mE = yF(42444);
    const hE = () => {
      const FF = (0, XL.j)(),
        LF = (0, xF.E)(),
        yF = (0, oF.g)();
      return FF || LF || yF
    };

    function zE(FF) {
      (0, my.k)(FF.x, FF.y), 0 === FF.x && 0 === FF.y || CF.j.Hr("stickMoved")
    }
    const BE = (0, UF.memo)((function() {
        const FF = hE(),
          LF = (0, kL.e)(),
          {
            joystickMode: yF,
            touchSpeedCurve: EF,
            autorun: VF
          } = (0, QF.k)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, UF.useEffect)((() => ((0, hy.e)(Ky.s.TouchControls, Ky.s.TouchControls), () => {
          (0, hy.e)(Ky.s.TouchControls, 0), (0, my.k)(0, 0)
        })), []), (0, UF.useEffect)(cE, []), (0, rF.jsx)("div", {
          className: pF()("TouchMovementWrapper", {
            Hidden: FF,
            UnderInventory: LF
          }),
          "data-camera-keeper": "",
          children: (0, rF.jsx)(GE, {
            onMove: zE,
            mode: yF,
            speedCurve: EF ? vE : void 0,
            autorun: VF,
            keys: (0, rF.jsx)(tE, {
              atHome: !(0, JE.n)(yF)
            })
          })
        })
      })),
      oE = (0, UF.memo)((function() {
        const FF = hE(),
          LF = (0, kL.e)(),
          yF = FF || LF,
          {
            clientEscMenuOptions: EF
          } = (0, QF.k)(["clientEscMenuOptions"]),
          VF = EF.touchActionButtons;
        (0, UF.useEffect)((() => new kE(my.g).start()), []), (0, UF.useEffect)((() => {
          CF.j.Hr(CL.c)
        }), [yF]);
        const ZF = (0, UF.useRef)(null),
          uF = (0, QL.i)(VF, ZF);
        return (0, rF.jsxs)("div", {
          ref: ZF,
          className: pF()("TouchComponentsButtons", {
            Hidden: yF
          }),
          "data-camera-keeper": "",
          children: [(0, rF.jsx)(RE, {
            lockable: EF.jumpLock && !yF
          }), (0, rF.jsx)(LV, {
            hidden: yF,
            actionButtons: VF,
            contextSlots: uF
          }), (0, rF.jsx)(sE, {}), (0, rF.jsx)(SE, {}), (0, rF.jsx)(gE, {
            hidden: yF
          })]
        })
      }));

    function sE() {
      const FF = (0, MF.j)("canCrouch"),
        LF = (0, OF.i)("crouching"),
        {
          keyRef: yF,
          handlers: EF
        } = (0, QE.l)(Ky.r.Crouch, !1 !== FF),
        VF = (0, mE.f)();
      return !1 === FF ? null : (0, rF.jsx)(QE.b, {
        ref: yF,
        slot: QE.f.Crouch,
        className: pF()("CrouchKey", {
          CrouchKeyHinted: VF
        }),
        lit: LF,
        ...EF,
        children: (0, rF.jsx)(WF.b, {
          name: "arrow-down-to-line"
        })
      })
    }

    function SE() {
      const {
        t: FF
      } = (0, aF.H)(), LF = (0, MF.j)("canUseZoomKey"), {
        keyRef: yF,
        handlers: EF
      } = (0, QE.l)(Ky.r.Zoom, !1 !== LF);
      return !1 === LF ? null : (0, rF.jsx)(QE.b, {
        ref: yF,
        slot: QE.f.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": FF("touchKeys:zoom"),
        ...EF,
        children: (0, rF.jsx)(WF.b, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const lE = [{
        icon: "arrows-rotate"
      }],
      OE = [{
        icon: "Arrow"
      }],
      jE = [{
        icon: "crosshairs"
      }],
      YE = [{
        icon: "swords"
      }],
      xE = [{
        icon: "hand-back-point-up"
      }],
      TE = [{
        icon: "Firecracker"
      }];

    function iE(FF, LF, yF, EF) {
      return {
        id: JSON.stringify(LF),
        render: VF => (0, rF.jsx)(yV, {
          code: FF,
          slot: VF,
          icon: LF,
          label: EF,
          hidden: yF
        })
      }
    }

    function dE(FF, LF) {
      return {
        id: "fly",
        render: yF => (0, rF.jsx)(FV, {
          slot: yF,
          flying: FF,
          label: LF
        })
      }
    }

    function FV(FF) {
      let {
        slot: LF,
        flying: yF,
        label: EF
      } = FF;
      return (0, rF.jsx)(QE.b, {
        slot: LF,
        className: "FlyKey",
        lit: yF,
        label: EF,
        ...(0, QE.j)(((FF, LF) => {
          (0, cy.v)(Ky.r.Fly, FF, LF)
        })),
        children: (0, rF.jsx)(WF.b, {
          name: "feather-pointed"
        })
      })
    }

    function LV(FF) {
      var LF, yF, EF, VF, UF, ZF;
      let {
        hidden: pF,
        actionButtons: uF,
        contextSlots: HF
      } = FF;
      const {
        t: NF
      } = (0, aF.H)(), {
        gun: AF,
        aimable: CF,
        chargeName: JF,
        dashName: GF
      } = (0, OF.i)("heldItemAim"), eF = (0, OF.i)("gliderBoostFuel"), {
        canFly: bF,
        flying: vF
      } = (0, OF.i)("flight"), QF = (0, MF.j)("touchscreenActionButton"), wF = (0, iy.z)((0, pE.c)().hudElements, "extra"), RF = AF ? lE : QF, qF = CF ? {
        icon: OE,
        label: NF("touchKeys:aim")
      } : null, gF = null !== JF ? {
        icon: [{
          icon: JF
        }]
      } : null, fF = null !== GF ? {
        icon: [{
          icon: GF
        }],
        label: NF("touchKeys:dash"),
        zone: my.c.Use
      } : null, tF = AF && qF ? {
        icon: YE,
        label: NF("touchKeys:fire")
      } : null, XF = null !== (LF = null !== (yF = null !== tF && void 0 !== tF ? tF : qF) && void 0 !== yF ? yF : gF) && void 0 !== LF ? LF : fF, kF = null !== (EF = null === (VF = null !== (UF = null !== gF && void 0 !== gF ? gF : qF) && void 0 !== UF ? UF : fF) || void 0 === VF ? void 0 : VF.icon) && void 0 !== EF ? EF : xE, PF = [!uF && XF ? iE(null !== (ZF = XF.zone) && void 0 !== ZF ? ZF : my.c.Action2, XF.icon, pF, XF.label) : null, AF ? iE(my.c.Action3, jE, pF, NF("touchKeys:scope")) : null, bF ? dE(vF, NF("touchKeys:fly")) : null];
      return (0, rF.jsxs)(rF.Fragment, {
        children: [RF && (0, rF.jsx)(yV, {
          code: my.c.Action1,
          slot: QE.f.Game,
          icon: RF,
          label: AF ? NF("touchKeys:reload") : void 0,
          hidden: pF
        }, JSON.stringify(RF)), uF && (0, rF.jsxs)(rF.Fragment, {
          children: [(0, rF.jsx)(yV, {
            code: my.c.Attack,
            slot: QE.f.Attack,
            icon: YE,
            name: NF("touchKeys:attack"),
            hidden: pF
          }), (!AF || wF) && (0, rF.jsx)(yV, {
            code: my.c.Use,
            slot: QE.f.Use,
            icon: kF,
            name: NF("touchKeys:use"),
            hidden: pF
          })]
        }), (0, QE.g)(PF, HF), eF > 0 && (0, rF.jsx)(yV, {
          code: my.c.Boost,
          slot: QE.f.Context,
          className: "BoostKey",
          icon: TE,
          label: NF("touchKeys:boost", {
            fuel: eF > 99 ? "99+" : eF
          }),
          hidden: pF
        })]
      })
    }

    function yV(FF) {
      let {
        code: LF,
        slot: yF,
        icon: EF,
        label: VF,
        name: UF,
        hidden: ZF,
        className: uF
      } = FF;
      const HF = (0, QE.o)(LF, ZF);
      return (0, rF.jsx)(QE.b, {
        ref: HF,
        slot: yF,
        className: pF()("TouchActionKey", uF),
        canvasZone: !0,
        label: VF,
        role: void 0 !== UF ? "img" : void 0,
        "aria-label": UF,
        children: (0, rF.jsx)(NF.b, {
          text: EF
        })
      })
    }
    var EV = yF(3918),
      VV = yF(1056),
      UV = yF(42261),
      ZV = yF(1385),
      pV = yF.n(ZV);

    function uV(FF) {
      return "string" === typeof FF ? FF : "str" in FF && "string" === typeof FF.str ? FF.str : null
    }

    function HV(FF) {
      let LF = null,
        yF = !1;
      for (let UF = 0; UF < FF.length; UF++) {
        const ZF = uV(FF[UF]);
        if (null === ZF) continue;
        const pF = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(ZF);
        if (null !== LF || null === pF && /\d/.test(ZF)) return null;
        if (null !== pF && (yF || pF[1].includes("+"))) {
          var EF, VF;
          const FF = null !== (EF = null === (VF = pF[3]) || void 0 === VF ? void 0 : VF.length) && void 0 !== EF ? EF : 0;
          LF = {
            part: UF,
            before: pF[1],
            amount: Number(0 === FF ? pF[2] : `${pF[2]}.${pF[3]}`),
            decimals: FF
          }
        }
        yF ||= ZF.includes("+")
      }
      return LF
    }

    function NV(FF) {
      return "string" === typeof FF ? "" : {
        ...FF,
        str: ""
      }
    }

    function rV(FF, LF) {
      const yF = HV(FF),
        EF = HV(LF);
      if (null === yF || null === EF || FF.length !== LF.length || yF.part !== EF.part || yF.before !== EF.before) return null;
      if (!FF.every(((FF, EF) => EF === yF.part ? pV()(NV(FF), NV(LF[EF])) : pV()(FF, LF[EF])))) return null;
      const VF = Math.max(yF.decimals, EF.decimals);
      if (VF > 20) return null;
      const UF = (yF.amount + EF.amount).toFixed(VF);
      if (Number(UF) > Number.MAX_SAFE_INTEGER) return null;
      const ZF = `${yF.before}${0===VF?UF:UF.replace(/\.?0+$/,"")} XP`;
      return FF.map(((FF, LF) => LF !== yF.part ? FF : "string" === typeof FF ? ZF : {
        ...FF,
        str: ZF
      }))
    }

    function AV(FF) {
      return null !== HV(FF)
    }
    const CV = (0, UF.memo)((function() {
      (0, fF.b)();
      const FF = (0, UF.useRef)([]),
        LF = (0, mF.e)(),
        yF = (0, UF.useRef)(0),
        EF = (0, UF.useRef)(0),
        VF = (0, UF.useRef)([]),
        ZF = (0, UF.useRef)(null);

      function pF(LF) {
        FF.current = FF.current.filter((FF => FF.id !== LF))
      }

      function uF(yF, EF, VF, UF, ZF) {
        if (ZF && AV(yF)) {
          const LF = FF.current.filter((FF => FF.isMessage && AV(FF.content)));
          LF.length >= 6 && (clearTimeout(LF[0].removeTimeout), pF(LF[0].id))
        }
        const uF = (0, VV.f)(),
          HF = setTimeout((() => {
            pF(uF), LF()
          }), UF);
        JF.gameBridge.send("recordFlyingMiddleText", {
          content: yF,
          GU: EF,
          angle: VF,
          eU: UF
        }), FF.current.push({
          id: uF,
          content: yF,
          GU: EF,
          eU: UF,
          removeTimeout: HF,
          angle: VF,
          isMessage: ZF
        }), LF()
      }
      return (0, OF.c)("shotDamageToShow", (FF => {
        let {
          damage: LF,
          wasCrit: yF,
          distance: EF
        } = FF;
        const VF = -Math.PI / 4 + Math.random() * Math.PI / 2;
        uF(yF ? [{
          str: LF.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [LF.toString()], EF, VF, 1e3, !1)
      })), (0, HF.f)("flyingMiddleMessage", (FF => {
        let {
          content: LF,
          GU: UF,
          eU: pF
        } = FF, HF = !1;
        for (let yF = VF.current.length - 1; yF >= 0 && !HF; yF--) {
          const FF = VF.current[yF],
            EF = FF.GU === UF && FF.eU === pF ? rV(FF.content, LF) : null;
          null !== EF && (FF.content = EF, HF = !0)
        }
        HF || VF.current.push({
          content: LF,
          GU: UF,
          eU: pF
        });
        const NF = () => {
          const {
            content: FF,
            GU: LF,
            eU: UF
          } = VF.current.shift(), ZF = function(FF) {
            const LF = -Math.PI / 4,
              yF = Math.PI / 4,
              EF = yF - LF,
              VF = (1 + Math.sqrt(5)) / 2,
              UF = 2 * Math.PI / (VF * VF);
            let ZF = FF + UF;
            for (; ZF > yF;) ZF -= EF;
            for (; ZF < LF;) ZF += EF;
            const pF = Math.PI / 6;
            if (Math.abs(ZF - FF) < pF) {
              ZF = FF + (Math.sign(ZF - FF) || 1) * pF, ZF > yF && (ZF = FF - pF), ZF < LF && (ZF = FF + pF)
            }
            return ZF
          }(EF.current);
          EF.current = ZF, yF.current = Date.now(), uF(FF, LF, ZF, UF, !0)
        };
        if (!ZF.current) {
          const FF = () => {
            VF.current.length > 0 && NF(), 0 === VF.current.length && (clearInterval(ZF.current), ZF.current = null)
          };
          ZF.current = setInterval(FF, 200), yF.current + 200 < Date.now() && FF()
        }
        for (; VF.current.length > 4;) NF()
      })), (0, HF.f)("forceFlyingMiddleMessage", (FF => {
        let {
          content: LF,
          GU: yF,
          angle: EF,
          eU: VF
        } = FF;
        uF(LF, yF, EF, VF, !0)
      })), (0, UF.useEffect)((() => () => {
        clearInterval(ZF.current), ZF.current = null;
        for (const LF of FF.current) clearTimeout(LF.removeTimeout)
      }), []), (0, UV.d)(FF.current.some((FF => FF.isMessage))), (0, rF.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: FF.current.map((FF => {
          const {
            id: LF,
            content: yF,
            GU: EF,
            eU: VF,
            angle: UF
          } = FF;
          return FF.pos || (FF.pos = function(FF, LF) {
            const yF = 50 / (FF ** .7 * .35);
            return {
              x: yF * Math.sin(LF),
              y: -yF * Math.cos(LF)
            }
          }(EF, UF)), (0, rF.jsx)(JV, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: VF,
            enterActiveStyle: {
              transform: `translate(${FF.pos.x}vw, ${FF.pos.y}vh)`,
              transition: `transform ${VF}ms ease-out`
            },
            children: (0, rF.jsx)("div", {
              children: (0, rF.jsx)(NF.b, {
                text: yF
              })
            })
          }, LF)
        }))
      })
    }));

    function JV(FF) {
      let {
        children: LF,
        className: yF,
        classNames: EF,
        timeout: VF,
        enterActiveStyle: ZF
      } = FF;
      const [pF, uF] = (0, UF.useState)(!1), [HF, NF] = (0, UF.useState)(!1), AF = (0, UF.useRef)(null);
      return (0, UF.useEffect)((() => {
        uF(!0)
      }), []), (0, rF.jsx)(EV.c, {
        className: yF,
        classNames: EF || yF,
        in: pF,
        timeout: VF,
        nodeRef: AF,
        onEntering: () => {
          NF(!0)
        },
        children: (0, UF.cloneElement)(LF, {
          ref: AF,
          style: HF && ZF || void 0
        })
      })
    }
    var GV = yF(42453);

    function eV() {
      var FF, LF;
      const yF = (0, OF.i)("health"),
        EF = null !== (FF = null === (LF = (0, MF.j)("_spectatorHud")) || void 0 === LF ? void 0 : LF.watchingId) && void 0 !== FF ? FF : null;
      return (0, rF.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, rF.jsx)(GV.c, {
          placement: "statBars"
        }), (0, rF.jsx)(bV, {
          actualValue: yF.shield,
          maxValue: yF.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, rF.jsx)(bV, {
          actualValue: yF.health,
          maxValue: yF.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (VF = yF.health, UF = yF.maxHealth, null !== VF && null !== UF && UF > 0 && VF > 0 && Math.ceil(VF) < .2 * UF && (0, rF.jsx)(vV, {
            health: yF.health
          }, null !== EF && void 0 !== EF ? EF : ""))
        })]
      });
      var VF, UF
    }

    function bV(FF) {
      let {
        actualValue: LF,
        maxValue: yF,
        hideAtValue: EF,
        icon: VF,
        className: UF,
        outline: ZF
      } = FF;
      return (0, fF.d)(), null === LF || null === yF || LF === EF || yF === EF ? null : (0, rF.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, rF.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, rF.jsx)("div", {
            className: `BottomScreenStatBar ${UF}`,
            style: {
              transform: `scaleX(${Math.max(LF/yF,0)})`,
              transformOrigin: "left center"
            }
          }), (0, rF.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, rF.jsx)(WF.b, {
              name: VF
            }), ` ${Math.ceil(LF)}/${yF}`]
          })]
        }), ZF]
      })
    }

    function vV(FF) {
      let {
        health: LF
      } = FF;
      const [yF, EF] = (0, UF.useState)({
        health: LF,
        hits: 0
      });
      return LF !== yF.health && EF({
        health: LF,
        hits: LF < yF.health ? yF.hits + 1 : yF.hits
      }), (0, rF.jsx)("div", {
        className: "LowHealthOutline"
      }, yF.hits)
    }
    var QV = yF(39270),
      MV = yF(6983),
      wV = yF(120),
      aV = yF(1546),
      RV = yF(5723),
      qV = yF(1936),
      gV = yF(1750),
      fV = yF(6395),
      tV = yF(3416),
      XV = yF(2669),
      kV = yF(3005),
      PV = yF(126),
      nV = yF(6469),
      IV = yF(784);

    function DV(FF, LF) {
      let {
        shownName: yF,
        lifeformType: EF
      } = FF;
      return null !== yF ? yF : null !== EF ? LF(`lifeform:${(0,sF.od)(EF)}`) : null
    }
    var WV = yF(5335),
      KV = yF(5356),
      cV = yF(6558),
      mV = yF(5153),
      hV = yF(5170),
      zV = yF(39470),
      BV = yF(1374),
      oV = yF(5120);

    function sV(FF) {
      let {
        config: LF,
        track: yF,
        xp: EF,
        tileState: VF
      } = FF;
      const {
        t: UF
      } = (0, aF.H)(), ZF = (0, BV.e)().userContext.getOwnedCosmeticPacks(), uF = (0, mV.k)(LF, EF), HF = (0, mV.n)(LF, EF), NF = uF < LF.tierCount ? uF + 1 : null, AF = Math.min(4, LF.tierCount), CF = Math.max(1, Math.min(uF - 1, LF.tierCount - AF + 1)), JF = null !== NF ? NF - CF : uF - CF, GF = null !== NF && NF > CF ? NF - CF : JF + 1, eF = HF.xpForNextTier - HF.xpIntoTier, bF = HF.xpForNextTier > 0 ? HF.xpIntoTier / HF.xpForNextTier : 1, vF = {
        "--road-cols": AF,
        "--road-fill": JF,
        "--road-chip": GF
      }, QF = [];
      for (let pF = 0; pF < AF; pF++) QF.push(CF + pF);
      return (0, rF.jsxs)("div", {
        className: "SeasonPassRoad",
        style: vF,
        children: [(0, rF.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, rF.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, rF.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), QF.map((FF => (0, rF.jsxs)("div", {
            className: pF()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: FF === NF,
              SeasonPassRoadColumnAhead: null !== NF && FF > NF
            }),
            children: [(0, rF.jsx)(hV.f, {
              reward: (0, mV.f)(LF, {
                tier: FF,
                track: yF
              }),
              tileState: VF(FF),
              track: yF,
              size: "small",
              ownedSuperGems: (0, oV.j)(LF, {
                tier: FF,
                track: yF
              }, ZF)
            }), (0, rF.jsx)(zV.e, {
              tier: FF,
              state: FF === NF ? "earning" : FF <= uF ? "reached" : "locked",
              progress: bF,
              size: "small"
            })]
          }, FF))), null !== NF && (0, rF.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: UF("seasonPass:xpToGo", {
              xp: eF
            })
          })]
        }), CF + AF - 1 < LF.tierCount && (0, rF.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", LF.tierCount]
        })]
      })
    }
    var SV = yF(5131);
    const lV = (0, UF.memo)((function() {
      const {
        t: FF
      } = (0, aF.H)(), LF = (0, cV.e)(), yF = (0, KV.f)("listen");
      if (null === LF || LF.seasonPassRoomXp <= 0) return null;
      const EF = "loaded" === yF.status ? yF.view : null,
        VF = EF ? EF.config : (0, SV.e)(),
        UF = KV.d.getProvisionalXp(LF),
        ZF = LF.seasonPassLifeXp > 0 ? FF("seasonPass:xpThisLife", {
          xp: LF.seasonPassLifeXp
        }) : FF("seasonPass:xpSinceJoined", {
          xp: LF.seasonPassRoomXp
        }),
        pF = EF ? (0, WV.d)(EF) : null;
      return (0, rF.jsxs)(aV.d, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, rF.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [ZF, pF && (0, rF.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, rF.jsx)(WF.b, {
              name: "angles-up"
            }), " ", FF("seasonPass:xpBoostMultiplier", {
              multiplier: pF.multiplier
            })]
          })]
        }), VF && null !== UF && (0, rF.jsx)(OV, {
          config: VF,
          view: EF,
          xp: UF
        })]
      })
    }));

    function OV(FF) {
      var LF;
      let {
        config: yF,
        view: EF,
        xp: VF
      } = FF;
      const UF = null !== EF && void 0 !== EF && EF.state.hasHyperRank ? "hyper" : "free",
        ZF = EF ? {
          ...EF.state,
          xp: Math.max(VF, EF.state.xp)
        } : null;
      return (0, rF.jsx)(sV, {
        config: yF,
        track: UF,
        xp: null !== (LF = null === ZF || void 0 === ZF ? void 0 : ZF.xp) && void 0 !== LF ? LF : VF,
        tileState: FF => ZF ? (0, WV.j)(yF, ZF, {
          tier: FF,
          track: UF
        }) : "locked"
      })
    }
    var jV = yF(6406),
      YV = yF(6412),
      xV = yF(5934),
      TV = yF(6599);

    function iV() {
      const {
        isUiHiddenByPostMatch: FF
      } = (0, QF.k)(["isUiHiddenByPostMatch"]), LF = !0 === (0, TV.j)();
      return FF && LF && (0, xV.n)()
    }

    function dV() {
      const [FF] = (0, fF.b)();
      return FF > 925
    }
    const FU = "postMatchPlayInLobby";

    function LU() {
      CF.j.Hr(FU, null)
    }
    var yU = yF(42458);
    const EU = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      VU = (0, UF.memo)((function() {
        var FF, LF;
        const yF = (0, fF.b)(),
          EF = (0, GF.useNavigatePreserveSearch)(),
          {
            t: VF
          } = (0, aF.H)(),
          {
            loadingOverlayVisible: ZF
          } = (0, QF.k)(["loadingOverlayVisible"]),
          uF = (0, xF.D)(),
          [NF, AF] = (0, UF.useState)(!1),
          [CF, eF] = (0, UF.useState)(!0),
          [bF, vF] = (0, UF.useState)(null),
          wF = (0, mF.e)();
        (0, HF.f)(fL.b, wF);
        const RF = (0, fL.w)(),
          qF = (0, fL.p)(),
          gF = (0, yU.e)(),
          tF = (0, MF.j)("respawnButtonText"),
          XF = (0, MF.j)("usePlayAgainButton"),
          kF = (0, MF.j)("useRespawnButton"),
          {
            gameNameWithVariation: PF
          } = (0, OF.i)("connectedGame"),
          nF = (0, UF.useRef)(XV.c.get("secsToRespawn")),
          IF = (0, UF.useRef)(JF.gameBridge.latest("localPlayerAlive")),
          DF = (0, UF.useRef)(XV.c.get("secsToRespawn")),
          KF = (0, UF.useRef)(XV.c.get("autoRespawn")),
          cF = (0, UF.useRef)(null);
        (0, UF.useEffect)((() => () => {
          clearInterval(cF.current)
        }), []);
        const hF = (0, UF.useRef)(0),
          zF = (0, UF.useRef)(0),
          [BF, oF] = (0, UF.useState)(!1),
          [sF, SF] = (0, UF.useState)(!1),
          lF = (0, UF.useRef)(!1),
          jF = (0, UF.useRef)(null),
          YF = FF => {
            lF.current = FF, SF(FF), FF || (clearTimeout(jF.current), jF.current = null)
          };
        (0, UF.useEffect)((() => () => {
          clearTimeout(jF.current)
        }), []);
        const TF = (0, UF.useRef)(null),
          iF = (0, UF.useRef)(null),
          dF = (0, UF.useRef)(null);
        (0, MF.g)("secsToRespawn", (FF => {
          console.log("Received new secsToRespawn with", FF, "and current canRespawn value of ", KF.current), DF.current = FF, EL()
        })), (0, MF.g)("autoRespawn", (FF => {
          console.log("Received autorespawn", FF, "current canRespawn value of ", nF.current), KF.current = FF, EL()
        }));
        const FL = FF => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", FF), FF || hF.current++, IF.current = FF, EL()
        };
        (0, OF.c)("localPlayerAliveSet", FL), (0, HF.f)(tV.G, (FF => {
          "connected" === FF && !IF.current && KF.current && nF.current <= 0 && (zF.current = 0, UL())
        })), (0, HF.f)(FU, (() => {
          IF.current || KF.current || !XV.c.get("useRespawnButton") || (YF(!0), VL(1e3 * Math.max(nF.current, 0)), nF.current <= 0 && UL())
        })), (0, UF.useEffect)((() => {
          const FF = JF.gameBridge.latest("localPlayerAlive");
          FF === IF.current ? (console.log("Updating respawn component from initial mount"), EL()) : FL(FF)
        }), []), (0, UF.useEffect)((() => {
          if (NF) return QF.b.set({
            deathScreenShown: !0
          }), () => {
            QF.b.set({
              deathScreenShown: !1
            })
          }
        }), [NF]), (0, UF.useEffect)((() => {
          if (NF) {
            oF(!1);
            const FF = setTimeout((() => {
              oF(!0)
            }), 600);
            return () => {
              clearTimeout(FF)
            }
          }
          return () => {}
        }), [NF]);
        (0, OF.c)("kill", (FF => {
          let {
            killer: LF,
            victim: yF,
            withItem: EF
          } = FF;
          if (!yF.local) return;
          const UF = ((FF, LF) => {
            if (FF.local) {
              const FF = EU[LF];
              return FF ? VF(FF) : null
            }
            const yF = DV(FF, VF);
            return yF ? VF("respawnPage:killedBy", {
              name: yF
            }) : null
          })(LF, EF);
          UF && vF({
            text: UF,
            deathCount: IF.current ? hF.current + 1 : hF.current
          })
        }));
        const LL = () => {
            NF && KF.current && IF.current && BF && AF(!1)
          },
          yL = NF && KF.current && IF.current && BF && !ZF;
        (0, HF.f)("usedKeyboard", (() => {
          LL()
        })), (0, YV.c)("respawn", yL, LL);
        const EL = () => {
            eF(DF.current >= 3 || !KF.current), IF.current ? (clearInterval(cF.current), cF.current = null, lF.current && YF(!1), KF.current && !(0, fL.f)() ? wF() : AF(!1)) : (AF(!0), nF.current = DF.current, wF(), console.log("Running respawn stats updated", KF.current, nF.current), KF.current && nF.current <= 0 && UL(), clearInterval(cF.current), nF.current > 0 && (cF.current = setInterval((() => {
              nF.current = Math.max(nF.current - 1, 0), wF(), nF.current <= 0 && (clearInterval(cF.current), cF.current = null, (XV.c.get("autoRespawn") || lF.current) && UL())
            }), 1e3)))
          },
          VL = function() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            lF.current && (clearTimeout(jF.current), jF.current = setTimeout((() => {
              lF.current && !IF.current && YF(!1)
            }), 5e3 + FF))
          },
          UL = () => {
            if (Date.now() - zF.current > 1e3) {
              const FF = () => {
                JF.gameBridge.send("respawn", null), zF.current = Date.now(), VL()
              };
              XV.c.get("autoRespawn") ? FF() : (clearTimeout(jF.current), jF.current = null, (0, gV.lb)((() => {
                FF()
              }), "video_respawn"))
            } else VL()
          },
          ZL = (0, UF.useMemo)((() => {
            var FF;
            return null === (FF = (0, PV.s)(PF)) || void 0 === FF ? void 0 : FF.otherGameLinksOnRespawnPage
          }), [PF]),
          pL = 0 === nF.current,
          uL = (null === bF || void 0 === bF ? void 0 : bF.deathCount) === hF.current ? bF.text : null,
          HL = iV(),
          NL = !1 === (0, TV.j)(),
          rL = null === (0, MF.j)("postMatchReport"),
          [AL, CL] = (0, UF.useState)(!1),
          [JL, GL] = (0, UF.useState)(HL);
        JL !== HL ? (GL(HL), CL(!HL && rL)) : AL && NF && CL(!1), (0, UF.useEffect)((() => {
          if (!AL) return;
          const FF = setTimeout((() => {
            CL(!1)
          }), 3e3);
          return () => {
            clearTimeout(FF)
          }
        }), [AL]);
        const eL = HL || AL && !NF && !IF.current || sF,
          bL = (NF && CF || eL) && !ZF,
          vL = function(FF, LF) {
            const {
              isUiHiddenByPostMatch: yF
            } = (0, QF.k)(["isUiHiddenByPostMatch"]), EF = iV(), [VF, ZF] = (0, UF.useState)(!1), [pF, uF] = (0, UF.useState)(!1);
            !VF && FF && EF && ZF(!0), !pF || VF && !yF ? VF && pF && !FF && ZF(!1) : uF(!1);
            const HF = VF && !yF && !pF && !LF;
            return (0, UF.useEffect)((() => {
              if (!HF) return;
              const FF = setTimeout((() => {
                uF(!0)
              }), 1e4);
              return () => {
                clearTimeout(FF)
              }
            }), [HF]), VF
          }(bL, ZF),
          QL = uF && yL && null !== (FF = null === (LF = (0, SL.d)()) || void 0 === LF ? void 0 : LF.getBoundButton("menuConfirm")) && void 0 !== FF ? FF : null,
          ML = (FF, LF) => VF("respawnPage:actionInSeconds", {
            action: FF,
            seconds: LF
          }),
          wL = FF => pL ? FF : ML(FF, nF.current),
          aL = FF => {
            const LF = DF.current;
            return (0, rF.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": LF > 0 ? ML(FF, LF) : FF,
              children: (0, rF.jsx)("span", {
                children: wL(FF)
              })
            })
          },
          RL = (0, rF.jsxs)(rF.Fragment, {
            children: [null === QL && (IF.current ? VF("respawnPage:pressAnywhereToContinue") : pL ? VF("respawnPage:respawning") : wL(VF("general:respawn"))), null !== QL && (0, rF.jsx)(jV.e, {
              text: VF("controller:screensPressToContinue", {
                button: jV.f
              }),
              glyph: QL,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, rF.jsx)(QV.b, {
          showing: NF && !sF,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, rF.jsx)(fV.c, {
            show: NF || eL,
            className: pF()({
              RespawnFramingPostMatch: eL,
              RespawnBannerTail: eL && !HL,
              RespawnOverGameResults: NL
            }),
            "data-holds-camera-keeper": "",
            children: (0, rF.jsxs)(MV.c, {
              close: () => {
                AF(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: KF.current || ZF || sF ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, IV.is99NightsCrazyGamesBundle)() && (0, rF.jsx)(qV.c, {
                onClick: kV.g,
                children: VF("homePage:backToGames")
              }), (0, rF.jsxs)("div", {
                className: "RespawnContainer",
                onClick: LL,
                children: [(0, rF.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, rF.jsx)("div", {
                    ref: iF,
                    className: "RespawnSideSquareBannerDiv",
                    children: yF[0] > 925 && (0, xV.n)() && (0, rF.jsx)(RV.c, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: iF
                      },
                      showing: bL,
                      keepsAd: vL,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, rF.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, rF.jsxs)(aV.d, {
                      level: 3,
                      surface: "page",
                      className: pF()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: uF
                      }),
                      children: [KF.current && (null === RF || void 0 === RF ? void 0 : RF({
                        secondsLeft: nF.current,
                        totalSeconds: DF.current,
                        alive: IF.current,
                        showing: NF,
                        status: RL
                      })), KF.current && !RF && (0, rF.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, rF.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, rF.jsx)(WF.b, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), VF("respawnPage:youDied")]
                        }), (0, rF.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: RL
                        }), uL && (0, rF.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: uL
                        })]
                      }), !KF.current && (qL = (0, rF.jsxs)(rF.Fragment, {
                        children: [(0, rF.jsxs)("div", {
                          className: pF()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !ZL
                          }),
                          children: [XF && (0, rF.jsx)(qV.i, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: gF,
                            disabled: !pL || !BF,
                            touchPressOn: "pointerup",
                            children: aL(VF("respawnPage:playAgain"))
                          }), kF && (0, rF.jsx)(qV.d, {
                            className: "RespawnPageButton",
                            onClick: UL,
                            padDefaultFocus: !XF,
                            padBack: "sessionBasedGame:stayInLobby" === tF,
                            disabled: !pL || !BF,
                            touchPressOn: "pointerup",
                            children: aL(VF(tF))
                          }), !(0, IV.is99NightsCrazyGamesBundle)() && (0, rF.jsx)(qV.I, {
                            className: "RespawnPageButton",
                            onClick: kV.g,
                            disabled: !pL || !BF,
                            touchPressOn: "pointerup",
                            children: aL(VF("respawnPage:exitGame"))
                          })]
                        }), ZL && (0, rF.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, rF.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: VF("respawnPage:orTry")
                          }), (0, rF.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: ZL.map((FF => (0, rF.jsx)(nV.g, {
                              source: {
                                type: "game",
                                gameNameWithVariation: FF
                              },
                              disabled: !pL || !BF,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, QF.h)("inGameReplay"), EF((0, wV.e)(FF))
                              }
                            }, FF)))
                          })]
                        })]
                      }), qF ? qF(qL, NF) : qL), NF && (0, rF.jsx)(lV, {})]
                    })
                  }), (0, rF.jsx)("div", {
                    ref: dF,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, rF.jsx)("div", {
                  ref: TF,
                  className: "RespawnBottom",
                  children: (0, xV.n)() && (0, rF.jsx)(RV.c, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: TF
                    },
                    showing: bL,
                    keepsAd: vL,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var qL
      }));

    function UU(FF) {
      let {
        children: LF
      } = FF;
      return (0, OF.f)("connectedGame", (FF => FF.replay)) ? null : (0, UF.createElement)(UF.Fragment, null, LF)
    }
    var ZU = yF(39519),
      pU = yF(4504),
      uU = yF(10098),
      HU = yF(10093),
      NU = yF(10088);

    function rU(FF) {
      let {
        children: LF
      } = FF;
      return (0, rF.jsx)("div", {
        className: "PostMatchTitleBand",
        children: LF
      })
    }

    function AU(FF) {
      let {
        view: LF
      } = FF;
      const {
        t: yF
      } = (0, aF.H)(), {
        br: EF,
        winningGroup: VF
      } = LF;
      if ("victory" === LF.result) return (0, rF.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: yF("postMatch:victory")
      });
      const UF = (0, uU.u)(LF),
        ZF = null !== UF && void 0 !== UF ? UF : LF.winners[0];
      var pF;
      if ("teamWin" === EF.outcome && void 0 !== VF && void 0 === UF) return (0, rF.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, rF.jsx)(HU.j, {
          br: EF,
          group: VF
        }), " ", yF(void 0 === (null === (pF = EF.teamLabels) || void 0 === pF ? void 0 : pF[VF.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === EF.outcome && void 0 !== ZF) {
        const FF = yF("postMatch:playerWins", {
          name: ZF.name
        });
        return (0, rF.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: CU(FF),
          children: FF
        })
      }
      return (0, rF.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: yF("draw" === EF.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function CU(FF) {
      return {
        "--nameChars": Math.max([...FF].length, 1)
      }
    }

    function JU(FF) {
      let {
        br: LF,
        skip: yF
      } = FF;
      const EF = (0, OF.i)("players"),
        VF = (0, UF.useMemo)((() => {
          var FF;
          return (0, uU.j)(LF, null !== (FF = EF.localId) && void 0 !== FF ? FF : null)
        }), [LF, EF.localId]),
        ZF = iV(),
        uF = dV();
      return (0, rF.jsx)(MV.c, {
        close: yF,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: pF()("PostMatchScreen", "PostMatchTitleScreen", `Result-${VF.result}`, {
          WithBanners: ZF,
          WithSideBanner: ZF && uF
        }),
        cameraKeeper: !0,
        children: (0, rF.jsx)(rU, {
          children: (0, rF.jsx)(AU, {
            view: VF
          })
        })
      })
    }
    var GU = yF(42466),
      eU = yF(39525),
      bU = yF(6608);
    const vU = (0, UF.lazy)((() => (0, pU.b)(Promise.all([yF.e(321), yF.e(320)]).then((() => yF(54577))), (FF => FF.PostMatchWinners)))),
      QU = (0, UF.memo)((function() {
        var FF;
        const LF = (0, MF.j)("postMatchReport"),
          yF = (0, TV.j)(),
          EF = (0, ZU.d)(),
          VF = !0 === yF && !EF,
          [ZF, pF] = (0, UF.useState)(null),
          {
            isUiHidden: uF
          } = (0, QF.k)(["isUiHidden"]),
          HF = null !== LF && VF && ZF !== LF.matchKey && !uF,
          NF = null !== (FF = null === LF || void 0 === LF ? void 0 : LF.matchKey) && void 0 !== FF ? FF : null,
          AF = (0, UF.useRef)({
            key: null,
            at: 0
          });
        null !== NF && AF.current.key !== NF && (AF.current = {
          key: NF,
          at: performance.now()
        });
        const CF = (0, MF.j)("postMatchLobby"),
          JF = (0, UF.useRef)({
            lobby: null,
            at: 0
          });
        JF.current.lobby !== CF && (JF.current = {
          lobby: CF,
          at: performance.now()
        }), (0, UF.useEffect)((() => {
          null === NF ? (0, TV.d)() : (0, TV.b)(NF)
        }), [NF]), (0, UF.useEffect)((() => {
          null !== NF && void 0 !== yF && (0, TV.f)(NF, yF)
        }), [NF, yF]), (0, eU.n)(HF), (0, eU.b)(HF);
        const {
          titleShowing: GF,
          skip: eF
        } = function(FF, LF) {
          var yF;
          const EF = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.matchKey) && void 0 !== yF ? yF : null,
            VF = (0, UF.useRef)({
              key: null,
              at: 0
            });
          LF && null !== EF && VF.current.key !== EF && (VF.current = {
            key: EF,
            at: performance.now()
          });
          const ZF = null !== FF && (0, uU.t)(FF) && VF.current.key === EF ? VF.current.at + uU.c : null,
            [pF, uF] = (0, UF.useState)(null),
            HF = null !== ZF && pF !== ZF && performance.now() < ZF;
          return (0, UF.useEffect)((() => {
            if (null === ZF || !HF) return;
            const FF = setTimeout((() => {
              uF(ZF)
            }), Math.max(ZF - performance.now(), 0));
            return () => {
              clearTimeout(FF)
            }
          }), [ZF, HF]), {
            titleShowing: HF,
            skip: () => {
              uF(ZF)
            }
          }
        }(LF, HF);
        return (0, rF.jsxs)(QV.b, {
          showing: HF,
          globallyUniqueKey: "PostMatchScreen",
          children: [HF && null !== LF && GF && (0, rF.jsx)(JU, {
            br: LF,
            skip: eF
          }), HF && null !== LF && !GF && (0, rF.jsx)(wU, {
            br: LF,
            arrivedAt: AF.current.at,
            lobbyStartsAt: MU(CF, JF.current.at),
            close: () => {
              pF(LF.matchKey)
            }
          }, LF.matchKey)]
        })
      }));

    function MU(FF, LF) {
      if (null !== FF) return FF.neverStarts ? "never" : null === FF.startsInMs ? null : LF + FF.startsInMs
    }

    function wU(FF) {
      let {
        br: LF,
        arrivedAt: yF,
        lobbyStartsAt: EF,
        close: VF
      } = FF;
      const ZF = (0, OF.i)("players"),
        uF = (0, UF.useMemo)((() => {
          var FF;
          return (0, uU.j)(LF, null !== (FF = ZF.localId) && void 0 !== FF ? FF : null)
        }), [LF, ZF.localId]),
        HF = (0, GU.e)("number" === typeof EF ? EF : yF + 1e3 * LF.secsUntilLobby),
        NF = "number" === typeof EF,
        [AF] = (0, UF.useState)((() => performance.now())),
        CF = (0, UF.useRef)({
          soon: NF,
          at: 0
        });
      CF.current.soon !== NF && (CF.current = {
        soon: NF,
        at: performance.now()
      });
      const JF = (0, eU.i)(AF),
        GF = (0, eU.l)(CF.current.at),
        [eF, bF] = (0, UF.useState)(!1),
        vF = uF.advanced.length > 0,
        MF = iV(),
        wF = dV(),
        {
          isTouchScreen: aF
        } = (0, QF.k)(["isTouchScreen"]),
        RF = uF.winners.length > 0 && !eF,
        qF = (0, UF.useRef)(null),
        gF = (0, UF.useRef)(null);
      return function(FF, LF) {
        (0, UF.useEffect)((() => {
          const yF = FF.current,
            EF = LF.current;
          if (!yF || !EF || "undefined" === typeof ResizeObserver) return;
          const VF = new ResizeObserver((() => {
            yF.style.setProperty("--postMatchHeaderSide", `${Math.floor(EF.getBoundingClientRect().height)}px`)
          }));
          return VF.observe(EF, {
            box: "border-box"
          }), () => {
            VF.disconnect()
          }
        }), [FF, LF])
      }(qF, gF), (0, rF.jsx)(MV.c, {
        close: VF,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: pF()("PostMatchScreen", `Result-${uF.result}`, {
          WithBanners: MF,
          WithSideBanner: MF && wF,
          TouchScreen: aF
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, rF.jsxs)("div", {
          className: "PostMatchLayout",
          ref: qF,
          children: [(0, rF.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, rF.jsx)(qU, {
              view: uF
            }), RF && (0, rF.jsx)(UF.Suspense, {
              fallback: null,
              children: (0, rF.jsx)(vU, {
                view: uF
              })
            }), (0, rF.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: gF,
              children: ["never" !== EF && (0, rF.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === EF ? (0, rF.jsx)(RU, {}) : (0, rF.jsx)(aU, {
                  seconds: HF
                })
              }), (0, rF.jsx)(fU, {
                enabled: JF,
                settled: GF,
                close: VF,
                inLobby: void 0 !== EF,
                startingSoon: NF,
                advancedToggle: vF ? {
                  open: eF,
                  toggle: () => {
                    bF(!eF)
                  }
                } : null
              }), (0, rF.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: bU.e
              })]
            })]
          }), (0, rF.jsx)(NU.f, {
            br: LF,
            view: uF,
            advancedOpen: eF
          })]
        })
      })
    }

    function aU(FF) {
      let {
        seconds: LF
      } = FF;
      const {
        t: yF
      } = (0, aF.H)();
      return (0, rF.jsx)(rF.Fragment, {
        children: yF("postMatch:nextGameIn", {
          seconds: String(LF)
        })
      })
    }

    function RU() {
      const {
        t: FF
      } = (0, aF.H)();
      return (0, rF.jsx)(rF.Fragment, {
        children: FF("clientGameLobby:waiting")
      })
    }

    function qU(FF) {
      var LF;
      let {
        view: yF
      } = FF;
      const {
        t: EF
      } = (0, aF.H)(), {
        br: VF,
        result: UF
      } = yF, ZF = yF.winningGroup;
      return (0, rF.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, rF.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: EF(NU.c[UF])
        }), (0, rF.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== VF.headline && (0, rF.jsx)(NF.b, {
            text: VF.headline
          }), null === VF.headline && void 0 !== ZF && (0, rF.jsxs)("span", {
            children: [(0, rF.jsx)(HU.j, {
              br: VF,
              group: ZF
            }), " ", EF(void 0 === (null === (LF = VF.teamLabels) || void 0 === LF ? void 0 : LF[ZF.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === VF.headline && void 0 === ZF && !VF.teams && (0, rF.jsx)(gU, {
            view: yF
          })]
        })]
      })
    }

    function gU(FF) {
      let {
        view: LF
      } = FF;
      const {
        t: yF
      } = (0, aF.H)(), {
        local: EF
      } = LF, VF = LF.rows.filter((FF => !0 !== FF.left)), UF = VF.find((FF => FF.won)), ZF = VF.filter((FF => !FF.isLocal));
      if (null !== EF && EF.won) {
        var pF, uF;
        if (2 === VF.length) return (0, rF.jsx)("span", {
          children: yF("postMatch:youBeat", {
            name: null !== (pF = null === (uF = ZF[0]) || void 0 === uF ? void 0 : uF.name) && void 0 !== pF ? pF : ""
          })
        });
        if (VF.length < 2) return null
      }
      return null !== EF && VF.length > 2 && (0, uU.l)(LF.br) ? (0, rF.jsxs)("span", {
        children: [yF("postMatch:yourPlace", {
          place: String((0, uU.o)(EF)),
          count: String(LF.rows.length)
        }), !EF.won && void 0 !== UF && ` \xb7 ${yF("postMatch:playerWins",{name:UF.name})}`]
      }) : void 0 !== UF ? (0, rF.jsx)("span", {
        children: yF("postMatch:playerWins", {
          name: UF.name
        })
      }) : null
    }

    function fU(FF) {
      let {
        enabled: LF,
        settled: yF,
        close: EF,
        inLobby: VF,
        startingSoon: UF,
        advancedToggle: ZF
      } = FF;
      const {
        t: pF
      } = (0, aF.H)(), uF = (0, yU.e)(), HF = (0, MF.j)("usePlayAgainButton");
      return (0, rF.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== ZF && (0, rF.jsxs)(qV.e, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: ZF.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: ZF.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, rF.jsx)(WF.b, {
            name: ZF.open ? "arrow-left" : "list"
          }), " ", pF(ZF.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), UF && (0, rF.jsx)(qV.i, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            yF && (LU(), EF())
          },
          analyticsClick: yF ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !LF,
          touchPressOn: "pointerup",
          children: pF("postMatch:playInLobby")
        }), !UF && (0, rF.jsx)(qV.d, {
          className: "PostMatchAction",
          onClick: () => {
            yF && (VF && LU(), EF())
          },
          analyticsClick: yF ? {
            id: "post_match.stay",
            value: VF ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !HF,
          padBack: !VF,
          disabled: !LF,
          touchPressOn: "pointerup",
          children: pF("sessionBasedGame:stayInLobby")
        }), !UF && HF && (0, rF.jsx)(qV.i, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: yF ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            yF && uF()
          },
          disabled: !LF,
          touchPressOn: "pointerup",
          children: pF("respawnPage:playAgain")
        }), (0, IV.is99NightsCrazyGamesBundle)() ? (0, rF.jsx)(qV.c, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            LF && yF && (0, kV.g)()
          },
          padDestructive: !0,
          children: pF("homePage:backToGames")
        }) : (0, rF.jsx)(qV.I, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: yF ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            yF && (0, kV.g)()
          },
          disabled: !LF,
          touchPressOn: "pointerup",
          children: pF("respawnPage:exitGame")
        })]
      })
    }
    yF(39238);
    var tU = yF(42474),
      XU = yF(42479),
      kU = yF(39218),
      PU = yF(39230);
    const nU = (0, UF.memo)((function() {
      var FF;
      const {
        isTouchScreen: LF,
        clientEscMenuOptions: yF,
        scriptedCameraFacing: EF,
        crosshairShownOverride: VF,
        crosshairGameView: ZF
      } = (0, QF.k)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), pF = (0, MF.j)("gunshotOrigin"), uF = (0, UF.useRef)(null), NF = (0, UF.useRef)(!1), [AF, CF] = (0, UF.useState)(IU);
      (0, HF.f)("cameraZoomSet", CF), (0, UF.useEffect)((() => {
        CF(IU())
      }), []);
      const JF = (0, OF.i)("heldItemAim"),
        GF = (0, iL.j)(),
        eF = (0, MF.j)("_spectatorHud"),
        bF = null !== (FF = null === eF || void 0 === eF ? void 0 : eF.watchingId) && void 0 !== FF ? FF : null,
        vF = !0 === (null === eF || void 0 === eF ? void 0 : eF.close),
        wF = null === eF || void 0 === eF ? void 0 : eF.viewedCrosshair,
        aF = null === eF || void 0 === eF ? void 0 : eF.holdsGun,
        RF = (0, UF.useMemo)((() => function(FF, LF) {
          if (null === FF || void 0 === FF || null === FF.watchingId || !FF.close) return null;
          const yF = void 0 === FF.viewedCrosshair ? null : (0, TL.d)(FF.viewedCrosshair);
          return {
            settings: null !== yF && void 0 !== yF ? yF : LF,
            gun: !0 === FF.holdsGun
          }
        }({
          watchingId: bF,
          close: vF,
          viewedCrosshair: wF,
          holdsGun: aF
        }, GF)), [bF, vF, wF, aF, GF]),
        qF = null === RF ? JF.gun : RF.gun,
        gF = null === RF ? GF : RF.settings,
        fF = (0, UF.useRef)(gF);
      fF.current = gF;
      const tF = (0, UF.useRef)(!0);
      tF.current = null === RF;
      const [XF, kF] = (0, UF.useState)(!1);
      (0, UF.useEffect)((() => (0, XU.f)("crosshairAccuracy", zU)), []), (0, HF.f)("mouseState", (FF => {
        var LF;
        let {
          isDown: yF
        } = FF;
        const EF = yF && tF.current;
        NF.current = EF, null === (LF = uF.current) || void 0 === LF || LF.call(uF, EF), "shapes" === fF.current.style && kF(EF)
      }));
      const PF = (0, kU.f)(LF, yF.touchActionButtons),
        nF = (0, tU.c)(ZF, VF);
      if (null !== RF) {
        if (!1 === nF) return null
      } else {
        if (!(null !== nF && void 0 !== nF ? nF : (0, tU.f)(JF, AF > 1, PF, pF))) return null;
        if ("movement" === EF || "cursor" === EF) return null
      }
      return (0, rF.jsxs)(rF.Fragment, {
        children: [qF && (0, rF.jsx)(SU, {
          custom: gF.forGuns && "shapes" === gF.style ? gF : null,
          touch: LF,
          watched: null !== RF
        }), !qF && (0, rF.jsx)(PU.e, {
          settings: gF,
          touch: LF,
          pressRef: uF,
          pressed: "shapes" === gF.style ? XF : NF.current
        })]
      })
    }));

    function IU() {
      return JF.gameBridge.lookup("cameraZoom", null)
    }
    const DU = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      WU = {
        current: null
      },
      KU = {
        current: null
      };
    let cU = 0,
      mU = 0,
      hU = !1;

    function zU(FF) {
      mU = FF, DU[0].current || WU.current || KU.current ? sU(BU()) : cU = FF
    }

    function BU() {
      return hU ? 0 : mU
    }

    function oU(FF) {
      return ((0, tU.e)(FF) - (0, tU.e)(0)) * window.innerHeight / 100
    }

    function sU(FF) {
      var LF;
      if (null === (LF = KU.current) || void 0 === LF || LF.call(KU, oU(FF)), DU[0].current) {
        const LF = `${(0,tU.e)(FF)}vh`;
        DU[0].current.style.transform = `translateX(calc(0px - ${LF}))`, DU[1].current.style.transform = `translateX(calc(0px + ${LF}))`, DU[2].current.style.transform = `translateY(calc(0px - ${LF}))`, DU[3].current.style.transform = `translateY(calc(0px + ${LF}))`
      }
      WU.current && (WU.current.style.filter = `blur(${Math.round(FF/10)}px)`)
    }

    function SU(FF) {
      let {
        custom: LF,
        touch: yF,
        watched: EF
      } = FF;
      const VF = (0, HF.g)("aimingOverlay", "none"),
        ZF = "1.2vh",
        pF = "0.3vh";
      (0, UF.useEffect)((() => {
        cU && !hU && sU(cU)
      }), []);
      const uF = (0, UF.useRef)(null !== LF),
        NF = (0, UF.useRef)(!1);
      return (0, UF.useLayoutEffect)((() => {
        var FF;
        (hU = EF, LF) ? null === (FF = KU.current) || void 0 === FF || FF.call(KU, oU(BU())): (uF.current || EF || NF.current) && sU(BU());
        uF.current = null !== LF, NF.current = EF
      }), [LF, EF]), (0, UF.useLayoutEffect)((() => () => {
        hU = !1
      }), []), (0, rF.jsxs)(rF.Fragment, {
        children: ["sniper" === VF && (0, rF.jsxs)("div", {
          ref: WU,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, rF.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, rF.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, rF.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, rF.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, rF.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === VF ? 0 : 1
          },
          children: [LF && (0, rF.jsx)(PU.e, {
            settings: LF,
            touch: yF,
            spreadRef: KU
          }), !LF && (0, rF.jsxs)(rF.Fragment, {
            children: [(0, rF.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ZF,
                height: pF,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: DU[0]
            }), (0, rF.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ZF,
                height: pF,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: DU[1]
            }), (0, rF.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: pF,
                height: ZF,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: DU[2]
            }), (0, rF.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: pF,
                height: ZF,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: DU[3]
            })]
          })]
        })]
      })
    }
    const lU = [{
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
      OU = [{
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
      jU = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      YU = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      xU = (0, UF.memo)((function() {
        const FF = (0, UF.useRef)(null),
          LF = (0, UF.useRef)(null);

        function yF(yF) {
          var EF;
          let {
            qL: VF,
            screenPos: UF
          } = yF;
          const ZF = FF.current;
          null === (EF = LF.current) || void 0 === EF || EF.cancel(), ZF.classList.remove("HitmarkerCrit"), UF ? (ZF.style.left = `${UF.x}%`, ZF.style.top = `${UF.y}%`) : (ZF.style.left = "50%", ZF.style.top = "50%"), ZF.style.rotate = 16 * (Math.random() - .5) + "deg", VF && ZF.classList.add("HitmarkerCrit");
          const pF = ZF.animate(VF ? OU : lU, VF ? YU : jU);
          LF.current = pF, pF.onfinish = () => {
            ZF.classList.remove("HitmarkerCrit")
          }
        }
        return (0, HF.f)("localGunHitmarker", (FF => {
          let {
            qL: LF
          } = FF;
          yF({
            qL: LF
          })
        })), (0, HF.f)("yourAttackHit", (FF => {
          let {
            qL: LF,
            screenPos: EF
          } = FF;
          yF({
            qL: LF,
            screenPos: QF.b.get("isTouchScreen") ? EF : void 0
          })
        })), (0, HF.f)("sendHitmarker", (FF => {
          let {
            qL: LF,
            screenPos: EF
          } = FF;
          yF({
            qL: LF,
            screenPos: EF
          })
        })), (0, rF.jsxs)("div", {
          ref: FF,
          className: "Hitmarker",
          children: [(0, rF.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, rF.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, rF.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, rF.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var TU = yF(12761);

    function iU() {
      const FF = (0, UF.useRef)(!0);
      return (0, HF.f)("localBlockMined", (() => {
        ly.g.play("blockMined")
      })), (0, HF.f)("yourAttackHit", (0, TU.i)((() => {
        ly.g.play("hitLanded")
      }))), (0, HF.f)("localGunHitmarker", (() => {
        ly.g.play("hitLanded")
      })), (0, HF.f)("damagedByOtherPlayer", (0, TU.i)((() => {
        ly.g.play("damageTaken")
      }))), (0, OF.c)("localPlayerAliveSet", (LF => {
        !LF && FF.current && ly.g.play("death"), FF.current = LF
      })), null
    }
    var dU = yF(4308),
      FZ = yF.n(dU),
      LZ = yF(2689),
      yZ = yF(2681),
      EZ = yF(6283),
      VZ = yF(39312),
      UZ = yF(13025);
    const ZZ = sF.gd ? 7e7 : 7e3,
      pZ = FZ()("#ffffff").alpha(.5).string();

    function uZ(FF) {
      const LF = (0, EZ.e)(FF);
      return void 0 !== LF && "Gun" === (0, VZ.itemTypeOf)(LF)
    }

    function HZ(FF) {
      if (!FF) return console.error(`Killfeed colour was ${FF}`), null;
      try {
        return FZ()(FF)
      } catch {
        return console.warn(`Killfeed colour ${FF} is not a colour`), null
      }
    }

    function NZ(FF) {
      return (0, TU.d)(FF.id, (() => FF.local))
    }
    const rZ = "MeasuringRows",
      AZ = "OverTouchKeys";
    const CZ = (0, UF.memo)((function() {
        const {
          t: FF
        } = (0, aF.H)(), LF = (0, UF.useRef)([]), yF = (0, mF.e)(), [EF, VF] = (0, UF.useState)(null), ZF = function(FF) {
          const [LF, yF] = (0, UF.useState)(0), EF = (0, UF.useCallback)((FF => {
            const LF = () => {
                var LF, EF, VF, UF;
                FF.classList.add(rZ);
                const ZF = [...FF.querySelectorAll(":scope > .IndividualKillWrapper")].map((FF => FF.getBoundingClientRect()));
                FF.classList.remove(rZ);
                const pF = null !== (LF = null === (EF = ZF[0]) || void 0 === EF ? void 0 : EF.top) && void 0 !== LF ? LF : 0,
                  uF = null !== (VF = null === (UF = ZF.at(-1)) || void 0 === UF ? void 0 : UF.bottom) && void 0 !== VF ? VF : 0,
                  HF = [];
                let NF = 1 / 0,
                  rF = -1 / 0;
                for (let FF = ZF.length - 1; FF >= 0; FF--) NF = Math.min(NF, ZF[FF].left), rF = Math.max(rF, ZF[FF].right), HF[FF] = {
                  left: NF,
                  right: rF
                };
                let AF = 0;
                for (; AF < ZF.length;) {
                  const FF = (0, CL.o)(HF[AF].left, HF[AF].right, pF);
                  if (null === FF || uF - (ZF[AF].top - pF) <= FF - CL.g) break;
                  AF++
                }
                yF(AF)
              },
              EF = document.querySelector(UZ.j),
              VF = new ResizeObserver(LF);
            return EF && VF.observe(EF), LF(), {
              layout: LF,
              clear: () => {
                VF.disconnect(), yF(0)
              }
            }
          }), []), VF = (0, CL.w)(FF, EF);
          return (0, UF.useLayoutEffect)((() => {
            VF()
          })), (0, HF.f)(UZ.g, VF), LF
        }(EF), {
          isTouchScreen: uF
        } = (0, QF.k)(["isTouchScreen"]), NF = (0, ky.b)("experimentalNewHud") && uF;
        (0, HF.f)(EL.c, yF), (0, OF.c)("kill", (function(EF) {
          var VF, UF, ZF, pF, uF, HF, NF, rF, AF, CF;
          const {
            killer: GF,
            victim: eF,
            withItem: bF,
            killstreak: vF
          } = EF, QF = LF.current;
          if (QF.length >= 3) {
            const FF = QF.shift();
            clearTimeout(FF.timeout)
          }
          const MF = JF.gameBridge.latest("hiddenPlayerNames"),
            wF = (0, EL.i)(),
            aF = HZ(GF.colour),
            RF = HZ(eF.colour),
            qF = {
              deadName: DV(eF, FF),
              killerName: DV(GF, FF),
              isFriend: {
                killer: (0, LZ.i)(GF.realName, MF),
                dead: (0, LZ.i)(eF.realName, MF)
              },
              withItem: bF,
              wasHeadshot: null !== GF.id && null !== eF.id && null !== (VF = null === wF || void 0 === wF || null === (UF = wF.headshot) || void 0 === UF ? void 0 : UF.call(wF, GF.id, eF.id)) && void 0 !== VF && VF,
              killstreakLabel: vF >= 2 && null !== (ZF = null === wF || void 0 === wF || null === (pF = wF.streakLabel) || void 0 === pF ? void 0 : pF.call(wF, vF)) && void 0 !== ZF ? ZF : null,
              killstreak: vF,
              isLocal: NZ(GF) || NZ(eF),
              timeout: setTimeout((() => {
                QF.shift(), yF()
              }), ZZ),
              reactId: `${null!==(uF=GF.id)&&void 0!==uF?uF:GF.shownName}|${null!==(HF=eF.id)&&void 0!==HF?HF:eF.shownName}|${Date.now()}`,
              kill: EF,
              arrivedAt: performance.now(),
              killerBackground: null !== (NF = null === aF || void 0 === aF ? void 0 : aF.alpha(.5).string()) && void 0 !== NF ? NF : pZ,
              deadBackground: null !== (rF = null === RF || void 0 === RF ? void 0 : RF.alpha(.5).string()) && void 0 !== rF ? rF : pZ,
              killerColour: null !== (AF = null === aF || void 0 === aF ? void 0 : aF.string()) && void 0 !== AF ? AF : null,
              deadColour: null !== (CF = null === RF || void 0 === RF ? void 0 : RF.string()) && void 0 !== CF ? CF : null
            };
          QF.push(qF), yF()
        })), (0, UF.useEffect)((() => {
          const FF = LF.current;
          return () => {
            for (; FF.length > 0;) {
              const {
                timeout: LF
              } = FF.pop();
              clearTimeout(LF)
            }
          }
        }), []);
        const AF = (0, EL.i)(),
          CF = new Set(LF.current.slice(0, ZF).map((FF => {
            let {
              reactId: LF
            } = FF;
            return LF
          })));
        return (0, rF.jsx)("div", {
          ref: VF,
          className: pF()("Killfeed", {
            TouchLarge: NF
          }),
          children: LF.current.map((FF => {
            var LF, yF, EF;
            let {
              kill: VF,
              arrivedAt: UF,
              deadName: ZF,
              killerName: uF,
              withItem: HF,
              wasHeadshot: NF,
              killstreak: JF,
              killstreakLabel: GF,
              isLocal: eF,
              killerBackground: bF,
              deadBackground: vF,
              killerColour: QF,
              deadColour: MF,
              reactId: wF,
              isFriend: aF
            } = FF;
            const RF = null !== (LF = null === AF || void 0 === AF || null === (yF = AF.mark) || void 0 === yF ? void 0 : yF.call(AF, VF, UF)) && void 0 !== LF ? LF : null;
            return (0, rF.jsxs)(aV.d, {
              level: 3,
              className: pF()("IndividualKillWrapper SmallTextLight", null === RF || void 0 === RF ? void 0 : RF.className, {
                Local: eF,
                [AZ]: CF.has(wF)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${bF} calc(100% - 10rem), ${vF} 100%)`,
                "--killfeedKillerColour": null !== QF && void 0 !== QF ? QF : void 0,
                "--killfeedDeadColour": null !== MF && void 0 !== MF ? MF : void 0
              },
              children: [JF >= 2 && null === GF && (0, rF.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, sF.B)(JF)
              }), (0, rF.jsx)("div", {
                className: "KillfeedKillerName",
                children: uF
              }), aF.killer && (0, rF.jsx)(yZ.d, {}), null !== GF && (0, rF.jsx)("div", {
                className: "KillfeedKillstreak",
                children: GF
              }), (0, rF.jsx)("div", {
                className: pF()("KillfeedItem", {
                  Gun: uZ(HF)
                }),
                children: (0, rF.jsx)(IF.d, {
                  itemName: HF,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), NF ? (0, rF.jsx)(WF.b, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === RF || void 0 === RF ? void 0 : RF.tag) && (0, rF.jsx)("div", {
                className: "KillfeedTag",
                children: RF.tag
              }), (0, rF.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (EF = null === RF || void 0 === RF ? void 0 : RF.victimName) && void 0 !== EF ? EF : ZF
              }), aF.dead && (0, rF.jsx)(yZ.d, {})]
            }, wF)
          }))
        })
      })),
      JZ = [GZ()];

    function GZ() {
      return {
        source: null,
        direction: null,
        TEF: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function eZ(FF) {
      return JZ.find((LF => null !== LF.source && LF.source === FF))
    }

    function bZ(FF) {
      clearTimeout(FF.timeout), FF.source = null, FF.direction = null, FF.writtenAngle = null, FF.TEF && (FF.TEF.style.rotate = "")
    }
    const vZ = (0, UF.memo)((function() {
      const [, FF] = (0, UF.useReducer)((FF => FF + 1), 0);
      return (0, HF.f)("damagedByOtherPlayer", (LF => {
        let {
          AU: yF,
          direction: EF
        } = LF;
        const VF = yF || "nonDirectional",
          UF = function(FF) {
            var LF;
            const yF = null !== (LF = eZ(FF)) && void 0 !== LF ? LF : JZ.find((FF => null === FF.source));
            if (yF) return yF;
            const EF = {
              source: null,
              direction: null,
              TEF: null,
              timeout: void 0,
              writtenAngle: null
            };
            return JZ.push(EF), EF
          }(VF);
        clearTimeout(UF.timeout), UF.source = VF, UF.direction = EF, UF.timeout = setTimeout((() => {
          bZ(UF), FF()
        }), 800), FF()
      })), (0, OF.c)("kill", (LF => {
        let {
          killer: yF,
          victim: EF
        } = LF;
        const VF = (0, TU.d)(yF.id, (() => yF.local)) && eZ(EF.id);
        VF && (bZ(VF), FF())
      })), (0, UF.useEffect)((() => {
        const FF = (0, XU.f)("turnDamageIndicators", QZ);
        return () => {
          FF(), JZ.forEach(bZ)
        }
      }), []), (0, rF.jsx)("div", {
        className: "DirectionalDamage",
        children: JZ.map(((FF, LF) => (0, rF.jsx)("div", {
          ref: LF => {
            FF.TEF = LF
          },
          className: pF()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, rL.J)(FF.direction),
            DamageIndicatorIdle: null === FF.source
          })
        }, LF)))
      })
    }));

    function QZ(FF) {
      for (const LF of JZ) {
        if (null === LF.source || (0, rL.J)(LF.direction)) continue;
        const yF = LF.direction - FF;
        yF !== LF.writtenAngle && (LF.writtenAngle = yF, LF.TEF.style.rotate = `${yF}rad`)
      }
    }
    var MZ = yF(42484),
      wZ = yF(42490);
    const aZ = 20 * Math.PI / 180,
      RZ = new Map,
      qZ = 25 * Math.PI / 180,
      gZ = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        TEF: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let fZ = null,
      tZ = null,
      XZ = [];

    function kZ(FF) {
      const LF = "combat" === FF.kind || "explosion" === FF.kind,
        yF = null !== tZ && null !== FF.writtenAngle && function(FF, LF, yF, EF) {
          const VF = LF.width / 3.8,
            UF = (EF ? .7 : .35) * VF + 1,
            ZF = (EF ? .175 : .1) * VF + 1,
            pF = LF.width / 2 - ZF,
            uF = Math.sin(FF),
            HF = Math.cos(FF),
            NF = LF.left + LF.width / 2 + uF * pF,
            rF = LF.top + LF.height / 2 - HF * pF,
            AF = Math.abs(HF) * UF + Math.abs(uF) * ZF,
            CF = Math.abs(uF) * UF + Math.abs(HF) * ZF;
          return yF.some((FF => NF + AF > FF.left - 2 && NF - AF < FF.right + 2 && rF + CF > FF.top - 2 && rF - CF < FF.bottom + 2))
        }(FF.writtenAngle, tZ, XZ, LF);
      yF !== FF.away && FF.TEF && (FF.away = yF, FF.TEF.classList.toggle("SoundCueAway", yF))
    }
    let PZ = 0;

    function nZ(FF) {
      var LF;
      clearTimeout(FF.timeout), null === (LF = FF.fade) || void 0 === LF || LF.cancel(), FF.fade = null, FF.kind = null, FF.writtenAngle = null, FF.away = !1, FF.TEF && (FF.TEF.className = "SoundCue SoundCueIdle", FF.TEF.style.rotate = "")
    }

    function IZ(FF, LF) {
      var yF, EF, VF;
      const UF = performance.now();
      if (Math.abs((0, MZ.t)(PZ, LF)) < aZ || UF - (null !== (yF = RZ.get(FF)) && void 0 !== yF ? yF : -1 / 0) < 250) return;
      RZ.set(FF, UF), null === (EF = fZ) || void 0 === EF || EF();
      const ZF = function(FF, LF) {
          const yF = gZ.find((yF => yF.kind === FF && Math.abs((0, MZ.t)(yF.direction, LF)) < qZ));
          if (yF) return yF;
          return gZ.find((FF => null === FF.kind)) || gZ.reduce(((FF, LF) => LF.shownAt < FF.shownAt ? LF : FF))
        }(FF, LF),
        pF = ZF.TEF;
      pF && (clearTimeout(ZF.timeout), null === (VF = ZF.fade) || void 0 === VF || VF.cancel(), ZF.kind = FF, ZF.direction = LF, ZF.shownAt = UF, pF.className = `SoundCue SoundCue-${FF}`, ZF.away = !1, DZ(ZF, PZ), kZ(ZF), ZF.fade = pF.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), ZF.timeout = setTimeout((() => {
        nZ(ZF)
      }), 1200))
    }

    function DZ(FF, LF) {
      const yF = FF.direction - LF;
      yF !== FF.writtenAngle && FF.TEF && (FF.writtenAngle = yF, FF.TEF.style.rotate = `${yF}rad`, kZ(FF))
    }

    function WZ(FF) {
      PZ = FF;
      for (const LF of gZ) null !== LF.kind && DZ(LF, FF)
    }
    const KZ = (0, UF.memo)((function() {
        const FF = (0, UF.useRef)(null);
        return (0, UF.useEffect)((() => {
          const LF = FF.current,
            yF = () => {
              const {
                anywhere: FF,
                boxes: yF
              } = (0, UV.b)();
              LF.classList.toggle("SoundDirectionsHidden", FF), tZ = LF.getBoundingClientRect(), XZ = yF;
              for (const LF of gZ) kZ(LF)
            };
          let EF = 0;
          const VF = () => {
            cancelAnimationFrame(EF), EF = requestAnimationFrame((() => {
              EF = requestAnimationFrame(yF)
            }))
          };
          yF(), fZ = yF, window.addEventListener("resize", VF);
          const UF = (0, UV.g)(yF),
            ZF = new ResizeObserver(yF);
          return ZF.observe(LF), () => {
            ZF.disconnect(), UF(), window.removeEventListener("resize", VF), cancelAnimationFrame(EF), fZ = null, tZ = null, XZ = []
          }
        }), []), (0, UF.useEffect)((() => {
          const FF = (0, XU.f)("turnSoundCues", WZ),
            LF = (0, wZ.b)(IZ);
          return () => {
            LF(), FF(), gZ.forEach(nZ), RZ.clear()
          }
        }), []), (0, rF.jsx)("div", {
          ref: FF,
          className: "SoundDirections",
          children: gZ.map(((FF, LF) => (0, rF.jsx)("div", {
            ref: LF => {
              FF.TEF = LF
            },
            className: "SoundCue SoundCueIdle"
          }, LF)))
        })
      })),
      cZ = (0, UF.memo)((function() {
        const {
          clientEscMenuOptions: FF
        } = (0, QF.k)(["clientEscMenuOptions"]);
        return FF.showSoundDirections ? (0, rF.jsxs)(rF.Fragment, {
          children: [(0, rF.jsx)(KZ, {}), (0, rF.jsx)(mZ, {})]
        }) : null
      })),
      mZ = (0, UF.memo)((function() {
        const [FF, LF] = (0, UF.useState)((() => {
          var FF;
          return null === (FF = JF.gameBridge.latest("localPlayerAlive")) || void 0 === FF || FF
        }));
        return (0, OF.c)("localPlayerAliveSet", LF), (0, UV.d)(!FF), null
      }));
    var hZ = yF(41661);
    const zZ = (0, UF.memo)((function() {
      const {
        clientEscMenuOptions: FF
      } = (0, QF.k)(["clientEscMenuOptions"]), LF = FF.showTeamSymbols;
      return (0, UF.useEffect)((() => {
        (0, hZ.d)(LF)
      }), [LF]), null
    }));
    var BZ = yF(42498),
      oZ = yF(1609);
    const sZ = {},
      SZ = (0, UF.memo)((function() {
        const FF = (0, UF.useRef)({}),
          [, LF] = (0, UF.useReducer)((FF => FF + 1), 0);
        (0, HF.f)("setDirectionArrow", (yF => {
          let {
            id: EF,
            position: VF,
            style: UF,
            text: ZF,
            qE: pF
          } = yF;
          const uF = FF.current,
            HF = UF || sZ,
            NF = ZF,
            rF = uF[EF];
          if (!rF) return uF[EF] = {
            position: VF,
            style: HF,
            text: NF,
            shouldShowDistance: pF,
            TEF: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void LF();
          const AF = !pV()(rF.style, HF) || !pV()(rF.text, NF) || rF.shouldShowDistance !== pF;
          rF.position = VF, rF.style = HF, rF.text = NF, rF.shouldShowDistance = pF, AF && LF()
        })), (0, HF.f)("clearDirectionArrow", (yF => {
          let {
            id: EF
          } = yF;
          const VF = FF.current;
          if (null === EF)
            for (const FF in VF) delete VF[FF];
          else delete VF[EF];
          LF()
        })), (0, UF.useEffect)((() => {
          const LF = FF.current,
            yF = (0, oZ.Y)((() => {
              ! function(FF) {
                const LF = JF.gameBridge.lookup("localPos", null),
                  yF = AL.d - lZ,
                  EF = (0, AL.h)() - lZ;
                for (const VF in FF) {
                  const UF = FF[VF];
                  if (!UF.TEF) continue;
                  const ZF = JF.gameBridge.lookup("screenPos", UF.position),
                    pF = ZF.x - 50,
                    uF = ZF.y - 50;
                  ZF.x === UF.lastScreenX && ZF.y === UF.lastScreenY || (UF.lastScreenX = ZF.x, UF.lastScreenY = ZF.y, UF.TEF.style.translate = `${ZF.x}vw ${ZF.y}vh`, UF.chevronElement && (UF.chevronElement.style.rotate = `${sF.b.fastATan2(uF,pF)}rad`));
                  const HF = Math.abs(pF) < yF && Math.abs(uF) < EF;
                  if (HF !== UF.onScreen && (UF.onScreen = HF, UF.TEF.classList.toggle("DirectionArrowOnScreen", HF)), UF.shouldShowDistance && UF.distanceElement) {
                    const FF = UF.position[0] - LF[0],
                      yF = UF.position[1] - LF[1],
                      EF = UF.position[2] - LF[2],
                      VF = Math.round(Math.sqrt(FF * FF + yF * yF + EF * EF));
                    (-1 === UF.lastRenderedDist || (0, BZ.c)(VF, UF.lastRenderedDist, UF.lastDistUpdateTime)) && (UF.distanceElement.textContent = `${VF}m`, UF.lastRenderedDist = VF, UF.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(LF)
            }));
          return () => {
            yF();
            for (const FF in LF) delete LF[FF]
          }
        }), []);
        const yF = FF.current;
        return (0, rF.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(yF).map((FF => {
            var LF;
            let [EF, VF] = FF;
            const UF = null !== (LF = (0, SF.uc)(VF.style)) && void 0 !== LF ? LF : "#ffffff";
            return (0, rF.jsxs)("div", {
              ref: FF => {
                yF[EF] && (yF[EF].TEF = FF)
              },
              className: "DirectionArrow",
              style: {
                fontSize: VF.style.fontSize,
                opacity: VF.style.opacity
              },
              children: [(0, rF.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: FF => {
                  yF[EF] && (yF[EF].chevronElement = FF)
                },
                children: [(0, rF.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, rF.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, rF.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, rF.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, rF.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: UF
                    }
                  }), (0, rF.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: UF
                    }
                  })]
                })]
              }), (0, rF.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: UF,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${UF}`
                }
              }), VF.text && (0, rF.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: UF,
                  fontWeight: VF.style.fontWeight,
                  fontStyle: VF.style.fontStyle
                },
                children: (0, rF.jsx)(NF.b, {
                  text: VF.text
                })
              }), VF.shouldShowDistance && (0, rF.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: FF => {
                  yF[EF] && (yF[EF].distanceElement = FF)
                },
                style: {
                  color: UF,
                  fontWeight: VF.style.fontWeight,
                  fontStyle: VF.style.fontStyle
                }
              })]
            }, EF)
          }))
        })
      })),
      lZ = .5;
    const OZ = (0, UF.memo)((function(FF) {
        let {
          isTouchScreen: LF
        } = FF;
        return (0, rF.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, rF.jsx)(TZ, {}), LF && (0, rF.jsx)(oE, {})]
        })
      })),
      jZ = {
        readyForNext: 0,
        running: 1
      },
      YZ = 50;

    function xZ(FF) {
      console.assert(FF.state.current === jZ.readyForNext);
      const LF = FF.queue.current,
        yF = FF.foreground.current;
      if (LF.length > 0 && yF) {
        const {
          toFraction: EF,
          toDuration: VF
        } = LF.shift();
        FF.state.current = jZ.running, yF.style.transition = `transform ${Math.max(VF-YZ,0)}ms linear`, yF.classList.remove("Complete"), FF.timeout.current = setTimeout((() => {
          yF.style.transform = `scaleX(${EF})`, FF.timeout.current = setTimeout((() => {
            1 === EF && yF.classList.add("Complete"), FF.state.current = jZ.readyForNext, xZ(FF)
          }), Math.max(VF - YZ, 0))
        }), YZ)
      }
    }

    function TZ() {
      const FF = (0, UF.useRef)([]),
        LF = (0, UF.useRef)(jZ.readyForNext),
        yF = (0, UF.useRef)(void 0),
        EF = (0, UF.useRef)(null),
        VF = (0, UF.useRef)({
          queue: FF,
          state: LF,
          timeout: yF,
          foreground: EF
        }),
        ZF = (0, MF.e)("showProgressBar");
      if ((0, UF.useLayoutEffect)((() => (ZF && LF.current === jZ.readyForNext && xZ(VF.current), () => {
          LF.current = jZ.readyForNext, clearTimeout(yF.current), ZF && (FF.current.length = 0)
        })), [ZF]), (0, UF.useEffect)((() => (0, TU.m)((() => {
          clearTimeout(yF.current), LF.current = jZ.readyForNext, FF.current.length = 0;
          const VF = EF.current;
          VF && (VF.style.transition = "none", VF.style.transform = "scaleX(0)", VF.classList.remove("Complete"))
        }))), []), (0, HF.f)("progressBarUpdate", (yF => {
          let {
            toFraction: EF,
            toDuration: UF
          } = yF;
          FF.current.push({
            toFraction: EF,
            toDuration: UF
          }), LF.current === jZ.readyForNext && xZ(VF.current)
        })), !ZF) return null;
      return (0, rF.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, rF.jsx)("div", {
          className: "ProgressBarForeground",
          ref: EF,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var iZ = yF(7046),
      dZ = yF(4367);
    const Fp = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function Lp() {
      const FF = document.documentElement;
      return iy.S.map(GL.y).filter((LF => FF.classList.contains(LF)))
    }

    function yp(FF) {
      const LF = document.documentElement;
      return LF.classList.remove(...FF), () => {
        LF.classList.add(...FF)
      }
    }

    function Ep(FF) {
      const {
        isTouchScreen: LF
      } = (0, QF.k)(["isTouchScreen"]);
      (0, UF.useLayoutEffect)((() => {
        if (!LF) return;
        const yF = FF.current,
          EF = document.querySelector(`.${UZ.A}`),
          VF = FF => {
            const LF = () => {
              const LF = FF.querySelector(dZ.g),
                EF = Lp();
              LF && (0, dZ.B)(LF, EF.length > 0, (() => yp(EF)));
              const VF = `${Math.floor(function(FF,LF,yF){const EF=document.documentElement,VF=EF.classList.contains((0,GL.B)("menu")),UF=EF.style.getPropertyValue((0,GL.I)("menu"));if(!VF&&""===UF)return FF.getBoundingClientRect().left;const ZF=LF?(0,dZ.i)(LF):()=>{},pF=yp(yF);EF.classList.remove((0,GL.B)("menu")),EF.style.removeProperty((0,GL.I)("menu"));const uF=FF.getBoundingClientRect().left;return pF(),ZF(),VF&&EF.classList.add((0,GL.B)("menu")),""!==UF&&EF.style.setProperty((0,GL.I)("menu"),UF),uF}(FF,LF,EF)-yF.getBoundingClientRect().left-4)}px`;
              yF.style.getPropertyValue("--InGameHeaderMaxWidth") !== VF && yF.style.setProperty("--InGameHeaderMaxWidth", VF)
            };
            LF();
            const VF = new ResizeObserver(LF);
            VF.observe(FF), VF.observe(EF), window.addEventListener("resize", LF);
            const UF = () => Fp.map((FF => document.documentElement.style.getPropertyValue(FF))).join();
            let ZF = UF();
            const pF = new MutationObserver((() => {
              const FF = UF();
              FF !== ZF && (ZF = FF, LF())
            }));
            pF.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const uF = (0, CF.l)(GL.f, LF),
              HF = new MutationObserver((() => {
                (function(FF) {
                  if (Lp().length > 0) return !0;
                  const LF = FF.querySelector(dZ.g);
                  return null !== LF && (0, dZ.q)(LF)
                })(FF) && LF()
              }));
            return HF.observe(FF, {
              childList: !0,
              subtree: !0
            }), () => {
              VF.disconnect(), pF.disconnect(), HF.disconnect(), uF(), window.removeEventListener("resize", LF);
              const yF = FF.querySelector(dZ.g);
              yF && (0, dZ.i)(yF)
            }
          },
          UF = () => EF.querySelector(".TopRightIconsContainer"),
          ZF = UF();
        let pF;
        if (ZF) pF = VF(ZF);
        else {
          const FF = new MutationObserver((() => {
            const LF = UF();
            LF && (FF.disconnect(), pF = VF(LF))
          }));
          FF.observe(EF, {
            childList: !0,
            subtree: !0
          }), pF = () => {
            FF.disconnect()
          }
        }
        return () => {
          pF(), yF.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [LF, FF])
    }
    var Vp = yF(3341),
      Up = yF(6569),
      Zp = yF(1984),
      pp = yF(2184),
      Hp = yF(2194),
      Np = yF(1379),
      rp = yF(3212),
      Ap = yF(1798);
    const Cp = 2e4,
      Jp = 6e5,
      Gp = new Set;

    function ep() {
      const {
        gameEntrySource: FF,
        loadingOverlayVisible: LF
      } = (0, QF.k)(["gameEntrySource", "loadingOverlayVisible"]), yF = (0, OF.f)("connectedGame", (FF => (0, rp.h)(FF) ? FF.lobbyName : null)), EF = (0, OF.i)("localPlayerAlive"), ZF = (0, OF.f)("players", (FF => null !== FF.localId && void 0 !== FF.byId[FF.localId])), [pF, uF] = (0, UF.useState)(null);
      return !LF && EF && ZF && null !== yF && pF !== yF && uF(yF), (0, UF.useEffect)((() => {
        if (!(0, rp.l)(FF) || null === pF || pF !== yF || Gp.has(pF)) return;
        const LF = setTimeout((() => {
          Gp.add(pF), async function(FF) {
            const LF = await Np.userContextManager.getCurrentUserContext();
            let yF;
            try {
              yF = (await Zp.b.getWorldOwnerFriendOffer(LF)).owner
            } catch (UF) {
              return void console.warn("Couldn't ask who owns this world", UF)
            }
            if (!yF || (0, rp.o)(yF.name, Date.now())) return;
            const EF = yF;
            ! function(FF, LF) {
              const yF = Date.now() + Jp;
              let EF = Date.now(),
                VF = 0;
              const UF = () => {
                const ZF = Date.now(),
                  pF = JF.gameBridge.latest("connectedGame");
                pF.lobbyName !== FF || ZF > yF || (null === pF.websocketUrl ? EF = 1 / 0 : EF === 1 / 0 && !QF.b.get("loadingOverlayVisible") && JF.gameBridge.latest("localPlayerAlive") && (EF = ZF + Cp), VF = ZF < EF || !JF.gameBridge.latest("localPlayerAlive") || QF.b.get("isUiHidden") || QF.b.get("isUiHiddenByCamera") || (0, tF.isTypingInInput)() || QF.b.get("loadingOverlayVisible") || (0, Uy.p)() || (0, Vp.f)() || (0, Ap.o)() ? 0 : VF + 1, VF >= 2 ? LF() : setTimeout(UF, 500))
              };
              UF()
            }(FF, (() => {
              (0, rp.f)(pp.e.getSocialState().friends, EF.name) || ((0, rp.n)(EF.name, Date.now()), Hp.g.showWorldOwnerOffer(EF), (0, VF.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(pF).catch((FF => {
            console.error("Failed to offer the world's owner as a friend", FF)
          }))
        }), Cp);
        return () => {
          clearTimeout(LF)
        }
      }), [FF, pF, yF]), null
    }
    yF(3951);
    var bp = yF(761),
      vp = yF(2924),
      Qp = yF(42502),
      Mp = yF(4562),
      wp = yF(3319),
      ap = yF(3948),
      Rp = yF(6633);
    const qp = "dailyDropInGameAnnounced";

    function gp(FF) {
      const LF = bp.e.save_prompt_where_v1;
      return FF.signIn && ("hud_chip" === LF || "exit_sheet" === LF) && (0, vp.e)("signIn")
    }

    function fp() {
      const {
        userContext: FF
      } = (0, BV.e)(), LF = (0, UF.useRef)(FF);
      LF.current = FF;
      const {
        health: yF,
        shield: EF
      } = (0, OF.i)("health");
      tp(yF), tp(EF), (0, Qp.c)((() => {
        (0, wp.M)(Date.now())
      })), (0, UF.useEffect)((() => {
        let FF = 0;
        const yF = setInterval((() => {
          const yF = Date.now();
          "inGame" === QF.b.get("gameState") && JF.gameBridge.latest("localPlayerAlive") && !QF.b.get("loadingOverlayVisible") && !document.hidden && (0, wp.d)(1e3);
          const EF = (0, wp.y)();
          EF >= 18e4 && (0, wp.m)() && async function(FF) {
              var LF;
              return {
                signIn: !FF.isLoggedIn() && (0, ap.e)().length > 0 && await (0, vp.f)(),
                appDownload: null !== (0, vp.l)(),
                dailyDrop: "ready" === (null === (LF = (0, Mp.l)(FF.dailyDrop, Date.now())) || void 0 === LF ? void 0 : LF.kind)
              }
            }(LF.current).then((FF => {
              (0, wp.U)(FF),
              function(FF) {
                gp(FF) || FF.dailyDrop && (0, wp.s)("daily_drop_ingame_v1")
              }(FF)
            }), (FF => {
              console.error("Couldn't read who the in-game prompts may ask", FF)
            })), FF = (0, wp.H)(yF) ? 0 : FF + 1,
            function(FF, LF, yF, EF) {
              var VF;
              const UF = (0, wp.u)();
              if (null === UF || (0, wp.C)()) return;
              const ZF = !FF.isLoggedIn(),
                pF = bp.e.save_prompt_where_v1;
              if (UF.signIn && ZF && "hud_chip" === pF && LF >= 3e5 && !(0, wp.g)() && (0, wp.i)("signIn", "hud")) return void(0, wp.Y)(!0);
              if (ZF && gp(UF)) return;
              if (!yF) return;
              const uF = FF.dailyDrop;
              if (null !== uF && UF.dailyDrop && "toast" === bp.e.daily_drop_ingame_v1 && LF >= 18e4 && "ready" === (null === (VF = (0, Mp.l)(uF, EF)) || void 0 === VF ? void 0 : VF.kind) && wF.g.getItem(qp) !== uF.collected.length && (0, wp.o)()) return wF.g.setItem(qp, uF.collected.length), (0, Mp.q)("daily_drop.shown", "toast"), void Hp.g.showInGamePrompt("dailyDrop");
              if (LF < 6e5) return;
              const HF = UF.signIn && ZF && (0, vp.e)("signIn");
              HF && (0, wp.s)("save_prompt_where_v1"), HF && "in_game" === pF && (0, wp.i)("signIn", "in_game") ? Hp.g.showInGamePrompt("signIn") : UF.appDownload && !HF && ((0, wp.s)("app_prompt_ingame_v1"), "in_game" === bp.e.app_prompt_ingame_v1 && (0, wp.i)("appDownload", "in_game") && Hp.g.showInGamePrompt("appDownload"))
            }(LF.current, EF, FF >= 2, yF)
        }), 1e3);
        return () => {
          clearInterval(yF)
        }
      }), []), (0, UF.useEffect)((() => (0, Rp.g)()), []);
      const [VF, ZF] = (0, UF.useState)(wp.L);
      return (0, UF.useEffect)((() => (ZF((0, wp.L)()), (0, wp.O)((() => {
        ZF((0, wp.L)())
      })))), []), !VF || FF.isLoggedIn() ? null : (0, rF.jsx)(Xp, {})
    }

    function tp(FF) {
      const LF = (0, UF.useRef)(null),
        yF = !(0, TU.h)();
      (0, UF.useEffect)((() => (0, TU.m)((() => {
        LF.current = null
      }))), []), (0, UF.useEffect)((() => {
        var EF;
        yF && null !== FF && !0 === (null === (EF = LF.current) || void 0 === EF ? void 0 : EF.own) && FF < LF.current.value && (0, wp.M)(Date.now()), LF.current = null === FF ? null : {
          value: FF,
          own: yF
        }
      }), [FF, yF])
    }

    function Xp() {
      const {
        t: FF
      } = (0, aF.H)(), {
        menuStack: LF,
        isTouchScreen: yF
      } = (0, QF.k)(["menuStack", "isTouchScreen"]), EF = LF.length > 0;
      if (EF && yF) return null;
      const VF = (0, rF.jsxs)("div", {
        className: EF ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, rF.jsxs)(qV.i, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, wp.r)() && (0, wp.R)("prompt.accept", "hud", "signIn"), (0, ap.j)("hud")
          },
          children: [(0, rF.jsx)(WF.b, {
            name: "shield"
          }), FF("savePrompt:chip")]
        }), (0, rF.jsx)(qV.R, {
          className: "SaveProgressChipClose",
          ariaLabel: FF("savePrompt:close"),
          onClick: () => {
            (0, wp.R)("prompt.dismiss", "hud", "signIn"), (0, wp.Y)(!1)
          },
          children: (0, rF.jsx)(WF.b, {
            name: "xmark"
          })
        })]
      });
      return EF ? (0, ty.createPortal)(VF, document.body) : VF
    }
    var kp = yF(2774);
    const Pp = (0, UF.memo)((function(FF) {
        let {
          durationMs: LF,
          endsAtMs: yF
        } = FF;
        const [, EF] = (0, UF.useReducer)((FF => FF + 1), 0), VF = null === yF ? LF : Math.max(yF - Date.now(), 0);
        return (0, UF.useEffect)((() => {
          if (null === yF || VF <= 0) return;
          const FF = setTimeout(EF, VF - 1e3 * (Math.ceil(VF / 1e3) - 1));
          return () => {
            clearTimeout(FF)
          }
        })), (0, rF.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, sF.X)(VF)
        })
      })),
      np = (0, UF.memo)((function() {
        const FF = (0, OF.i)("localEffects");
        return (0, rF.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(FF).map((FF => {
            let [LF, {
              icon: yF,
              displayName: EF,
              durationMs: VF,
              endsAtMs: UF,
              level: ZF
            }] = FF;
            return (0, rF.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, rF.jsx)(kp.d, {
                icon: yF,
                className: "EffectInfoIcon"
              }), (0, rF.jsxs)("div", {
                className: pF()("EffectInfoRightSide", {
                  Untimed: null === VF
                }),
                children: [(0, rF.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, rF.jsx)(NF.b, {
                    text: null !== EF && void 0 !== EF ? EF : LF,
                    className: "EffectInfoName SmallTextBold"
                  }), ZF > 1 && (0, rF.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, sF.B)(ZF)
                  })]
                }), null !== VF && (0, rF.jsx)(Pp, {
                  durationMs: VF,
                  endsAtMs: UF
                })]
              })]
            }, LF)
          })), (0, rF.jsx)(GV.c, {
            placement: "bottomLeft"
          })]
        })
      }));
    var Ip = yF(2878),
      Dp = yF(6991);

    function Wp(FF) {
      let {
        className: LF,
        style: yF,
        vw: EF,
        maxPx: VF,
        children: UF
      } = FF;
      console.assert("number" === typeof EF && "number" === typeof VF, "vw and maxPx passed to Text must be numbers");
      const ZF = window.innerWidth * (EF / 100) > VF ? `${VF}px` : `${EF}vw`;
      return (0, rF.jsx)("div", {
        className: LF,
        style: {
          ...yF,
          fontSize: ZF
        },
        children: UF
      })
    }
    var Kp = yF(42509);

    function cp(FF) {
      let {
        tasks: LF,
        lastDisplayedTasks: yF
      } = FF;
      return (0, rF.jsx)(rF.Fragment, {
        children: Object.keys(LF).map((FF => (0, rF.jsx)(mp, {
          task: LF[FF],
          lastDisplayedAs: yF[FF]
        }, LF[FF].text)))
      })
    }

    function mp(FF) {
      let {
        task: LF,
        lastDisplayedAs: yF
      } = FF;
      const [EF, VF] = (0, UF.useState)(null !== yF && void 0 !== yF && yF.progress ? yF.progress / LF.goal : 0), [ZF, pF] = (0, UF.useState)(!1), [uF, HF] = (0, UF.useState)(LF.claimed || !1);
      return (0, UF.useEffect)((() => {
        VF(LF.progress / LF.goal)
      }), [LF.progress, LF.goal]), uF ? null : (0, rF.jsxs)("div", {
        className: "Task",
        children: [(0, rF.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, rF.jsx)(Wp, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: LF.text
          })
        }), LF.progress < LF.goal ? (0, rF.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== EF ? (0, rF.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * EF + "%"
            }
          }) : null, (0, rF.jsx)("div", {
            className: "TaskProgressText",
            children: `${LF.progress}/${LF.goal}`
          })]
        }) : (0, rF.jsx)(qV.i, {
          className: "ClaimRewardButton",
          onClick: () => {
            pF(!0)
          },
          children: (0, rF.jsx)(Wp, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), ZF ? (0, rF.jsx)(hp, {
          task: LF,
          close: () => {
            LF.claimed = !0, HF(!0), pF(!1)
          }
        }) : null]
      })
    }

    function hp(FF) {
      let {
        task: LF,
        close: yF
      } = FF;
      const [EF, VF] = (0, UF.useState)({}), [ZF, pF] = (0, UF.useState)("closed");
      (0, UF.useEffect)((() => {
        let FF;
        return "animStart" === ZF && (FF = setTimeout((() => {
          pF("animEnd")
        }), 700)), () => {
          clearTimeout(FF)
        }
      }), [ZF]), (0, Kp.d)((() => {
        JF.gameBridge.send("completeTask", LF.text)
      }));
      const uF = (0, MF.j)("currencyAmounts");
      return (0, rF.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === ZF)
            if (0 === LF.rewards.length) yF(), JF.gameBridge.send("completeTask", LF.text);
            else {
              const FF = {
                ...XV.c.get("currencyAmounts")
              };
              for (const LF in EF) FF[LF] = {
                ...FF[LF],
                amount: FF[LF].amount + EF[LF]
              };
              XV.c.apply({
                currencyAmounts: FF
              }), pF("closed")
            }
          else "closed" === ZF && (VF(LF.rewards.pop()), pF("animStart"))
        },
        children: [(0, rF.jsx)("img", {
          className: "Chest",
          alt: "closed" !== ZF ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==ZF?"open":"closed"}.png`
        }), (0, rF.jsx)("div", {
          className: "Rewards",
          children: "closed" !== ZF ? Object.keys(EF).map((FF => {
            const LF = null === uF || void 0 === uF ? void 0 : uF[FF];
            return !LF || LF.hidden ? null : (0, rF.jsxs)("div", {
              className: "Reward",
              children: [(0, rF.jsx)(WF.b, {
                name: LF.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: LF.iconColour
                }
              }), (0, rF.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === ZF ? 0 : EF[FF]
              })]
            }, FF)
          })) : null
        }), "animStart" === ZF ? (0, rF.jsx)(zp, {}) : null, (0, rF.jsx)("div", {
          className: "ChestsLeft",
          children: LF.rewards.length
        })]
      })
    }

    function zp() {
      const [FF, LF] = (0, UF.useState)(0);
      (0, UF.useEffect)((() => {
        LF(1)
      }), []);
      return (0, rF.jsx)(rF.Fragment, {
        children: Array.from({
          length: 40
        }).map(((LF, yF) => (0, rF.jsx)(WF.b, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * FF * Math.cos(yF / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * FF * Math.sin(yF / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === FF ? 1 : 0
          }
        }, yF)))
      })
    }

    function Bp() {
      setTimeout((() => {
        const FF = new Image,
          LF = new Image;
        FF.src = "/textures/miscImages/Treasure Chest open.png", LF.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    QF.b.get("requiredLibrariesLoaded") ? Bp() : CF.j.subscribe("requiredLibrariesLoaded", Bp);
    var op = yF(5245),
      sp = yF(1945);

    function Sp(FF) {
      var LF, yF;
      let {
        byId: EF,
        localId: VF
      } = FF;
      return null === VF ? null : null !== (LF = null === (yF = EF[VF]) || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : null
    }

    function lp(FF) {
      let {
        lbStats: LF,
        storedState: yF = {}
      } = FF;
      const {
        userContext: EF
      } = (0, BV.e)(), VF = (0, OF.f)("players", Sp), [ZF, pF] = (0, UF.useState)(yF.selectedCat || (null === LF || void 0 === LF ? void 0 : LF[0]) || null), [uF, AF] = (0, UF.useState)(yF.selectedTimeframe || "Today"), [CF, GF] = (0, UF.useState)(null);
      (0, UF.useEffect)((() => {
        null === ZF && null !== LF && LF.length > 0 && pF(LF[0])
      }), [LF, ZF]);
      const [eF, bF] = (0, UF.useState)(yF.seeingTop || !1), [vF, QF] = (0, UF.useState)(!1), MF = (0, UF.useRef)(null), wF = (0, UF.useCallback)((() => {
        null !== ZF && null !== uF && (MF.current = {
          category: ZF.value,
          timeframe: uF,
          seeTop: eF
        }, JF.gameBridge.send("requestLeaderboard", {
          category: ZF.value,
          timeframe: uF,
          seeTop: eF
        }), RF(!0), tF && XF(null))
      }), [ZF, uF, yF, eF]);
      (0, UF.useEffect)((() => {
        wF(), yF.selectedCat = ZF, yF.selectedTimeframe = uF, yF.seeingTop = eF
      }), [ZF, uF, yF, eF, wF]), (0, UF.useEffect)((() => {
        if ((null === CF || void 0 === CF ? void 0 : CF.length) > 0)
          if (eF) eF && QF(null === qF(CF));
          else {
            for (const FF of CF)
              if (1 === FF.place) return void QF(!1);
            QF(!0)
          }
      }), [CF, eF]), (0, HF.f)("leaderboardResponse", (FF => {
        let {
          category: LF,
          timeframe: yF,
          seeTop: EF,
          data: VF
        } = FF;
        const UF = MF.current;
        LF === (null === UF || void 0 === UF ? void 0 : UF.category) && yF === UF.timeframe && EF === UF.seeTop && (GF(VF), RF(!1))
      }));
      const [aF, RF] = (0, UF.useState)(!0);

      function qF(FF) {
        const LF = Sp(JF.gameBridge.latest("players"));
        for (let yF = 0; yF < FF.length; yF++)
          if (FF[yF].name === LF) return FF[yF].place;
        return null
      }
      const [gF, fF] = (0, UF.useState)(!1), [tF, XF] = (0, UF.useState)(null);
      return (0, UF.useEffect)((() => {
        if (CF && !gF) {
          const FF = qF(CF);
          null !== FF && FF < (yF.lastSeenPlayerPlace || 0) && XF(yF.lastSeenPlayerPlace - FF), fF(!0)
        }
      }), [CF, yF, gF]), (0, UF.useEffect)((() => () => {
        (null === CF || void 0 === CF ? void 0 : CF.length) > 0 && (yF.lastSeenPlayerPlace = qF(CF))
      }), [CF, yF]), EF.isLoggedIn() ? (0, rF.jsxs)(rF.Fragment, {
        children: [(0, rF.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, rF.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, rF.jsx)(op.b, {
              options: LF,
              value: ZF,
              onChange: FF => {
                pF(FF)
              }
            })
          }), (0, rF.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, rF.jsx)(op.b, {
              options: sF.xc,
              value: uF,
              onChange: FF => {
                AF(FF.label)
              }
            })
          }), vF ? (0, rF.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              bF(!eF)
            },
            children: eF ? "See Yourself" : "See Top"
          }) : null]
        }), (0, rF.jsx)("div", {
          className: "LBTableWrapper",
          children: aF ? (0, rF.jsx)("div", {
            className: "LoaderContainer",
            children: (0, rF.jsx)(sp.c, {})
          }) : null === tF ? (0, rF.jsxs)("table", {
            className: "LBTable",
            children: [(0, rF.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, rF.jsxs)("tr", {
                children: [(0, rF.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, rF.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, rF.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: ZF.label.toUpperCase()
                })]
              })
            }), (0, rF.jsx)("tbody", {
              children: CF.map((FF => (0, rF.jsxs)("tr", {
                className: "LBTableTR " + (FF.name === VF ? "LBTableTRYou" : ""),
                children: [(0, rF.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${FF.place}`
                }), (0, rF.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, rF.jsx)(NF.b, {
                    text: [{
                      entityName: FF.name
                    }]
                  })
                }), (0, rF.jsx)("td", {
                  className: "LBTableTD",
                  children: FF.stat
                })]
              }, FF.place)))
            })]
          }) : (0, rF.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              XF(null)
            },
            children: (0, rF.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, rF.jsx)("div", {
                className: "TriangleUp"
              }), (0, rF.jsx)("div", {
                className: "LBIncreaseText",
                children: `${tF} Place${tF>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, rF.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, rF.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, rF.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var Op = yF(4409);
    const jp = (0, UF.memo)((function(FF) {
      let {
        show: LF,
        onClose: yF
      } = FF;
      (0, fF.b)();
      const EF = (0, MF.j)("_tasks"),
        VF = (0, MF.j)("_availableLeaderboards"),
        [ZF, pF] = (0, UF.useState)({});
      EF && Object.keys(EF).length > 0 && 0 === Object.keys(ZF).length && pF(EF);
      const [uF] = (0, UF.useState)({
        tasks: {},
        leaderboard: {}
      }), HF = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!EF && Object.keys(EF).length > 0,
          content: (0, rF.jsx)(cp, {
            tasks: EF,
            lastDisplayedTasks: ZF
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === VF || void 0 === VF ? void 0 : VF.length) > 0,
          content: (0, rF.jsx)(lp, {
            lbStats: VF,
            storedState: uF.leaderboard
          })
        }
      };

      function NF() {
        for (const FF in HF)
          if (HF[FF].getIsDefined()) return FF;
        return null
      }
      const [AF, CF] = (0, UF.useState)(NF());

      function JF() {
        pF({
          ...EF
        }), yF()
      }(0, UF.useEffect)((() => {
        AF || CF(NF())
      }), [NF()]), (0, Dp.e)(!0, AF && LF), (0, UF.useEffect)((() => {
        LF && !AF && (console.log("CLOSE"), JF())
      }), [LF, AF]);
      const [GF, eF] = (0, UF.useState)(!1);
      return (0, UF.useEffect)((() => {
        LF && AF && !GF && eF(!0)
      }), [LF, GF, AF]), (0, UF.useEffect)((() => {
        !GF && EF && "tasks" !== AF && CF("tasks")
      }), [GF, EF, AF]), (0, rF.jsx)(rF.Fragment, {
        children: AF ? (0, rF.jsx)(fV.c, {
          className: "RetentionFeaturesWrapper",
          show: LF,
          children: (0, rF.jsxs)(MV.c, {
            close: JF,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, rF.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, rF.jsx)(xp, {}), (0, rF.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, rF.jsx)(Yp, {
                  setCategory: CF,
                  menuCategories: HF,
                  selectedCat: AF
                }), (0, rF.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: HF[AF].content
                })]
              })]
            }), (0, rF.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: Ey.featureFlags.useDiscord && (0, rF.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, rF.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, rF.jsx)(Tp, {
                    tasks: EF
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function Yp(FF) {
      let {
        selectedCat: LF,
        setCategory: yF,
        menuCategories: EF
      } = FF;
      return (0, rF.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(EF).map((FF => EF[FF].getIsDefined() ? (0, rF.jsx)(aV.d, {
          level: 2,
          className: "MenuHeaderCategory " + (FF === LF ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            yF(FF)
          },
          children: EF[FF].Title
        }, FF) : null))
      })
    }

    function xp() {
      const FF = (0, MF.j)("currencyAmounts");
      return (0, rF.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== FF && void 0 !== FF ? FF : {}).map((LF => {
          const yF = FF[LF];
          return yF.hidden ? null : (0, rF.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, rF.jsx)(WF.b, {
              name: yF.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: yF.iconColour
              }
            }), (0, rF.jsx)("div", {
              className: "UiCurrencyAmount",
              children: yF.amount
            })]
          }, LF)
        }))
      })
    }

    function Tp(FF) {
      let {
        tasks: LF
      } = FF;
      return (0, rF.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          wF.g.setItem("DiscordPressed", !0), JF.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, Op.e)("discord_visit"), "joinDiscord" in LF && CF.j.Hr("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, rF.jsx)(WF.b, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, rF.jsx)(Ip.d, {})]
      })
    }
    var ip = yF(39152),
      dp = yF(7080),
      Fu = yF(683),
      Lu = yF(1496),
      yu = yF(1803),
      Eu = yF(5551),
      Vu = yF(3052),
      Uu = yF(3155),
      Zu = yF(2698),
      pu = yF(1527),
      uu = yF(42518),
      Hu = yF(42523),
      Nu = yF(42531);

    function ru() {
      return (0, rF.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((FF, LF) => (0, rF.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, rF.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, rF.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, rF.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, rF.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, rF.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, LF)))
      })
    }
    var Au = yF(42534),
      Cu = yF(42537),
      Ju = yF(5415);

    function Gu(FF) {
      let {
        playersHere: LF,
        exclude: yF,
        cD: EF
      } = FF;
      const {
        t: VF
      } = (0, aF.H)(), ZF = (0, Ju.h)(Ju.g), [pF, uF] = (0, UF.useState)([]), HF = [], NF = (FF, LF) => {
        const EF = [...yF, ...HF.map((FF => FF.player.name))];
        HF.length < 3 && !(0, Hu.i)(EF, FF.name) && HF.push({
          player: FF,
          status: LF
        })
      };
      for (const UF of LF) NF((0, Cu.h)(UF.name, UF.cosmetics, UF.ranks), VF("worldSocial:inThisWorld"));
      if ("loaded" === ZF.state.status)
        for (const UF of ZF.state.recentPlayers) UF.preview.name && !UF.preview.isError && NF({
          ...UF.preview,
          location: {
            status: "offline"
          }
        }, VF("worldSocial:playedWithYou"));
      const AF = FF => {
        uF((LF => [...LF, FF])), EF(FF).finally((() => {
          uF((LF => LF.filter((LF => LF !== FF))))
        }))
      };
      return (0, rF.jsx)(rF.Fragment, {
        children: HF.map(((FF, LF) => {
          let {
            player: yF,
            status: EF
          } = FF;
          return (0, rF.jsx)(Cu.g, {
            zIndex: HF.length - LF,
            player: yF,
            status: EF,
            onSendFriendRequest: () => {
              AF(yF.name)
            },
            actions: (0, rF.jsx)(yu.e, {
              tooltipInner: (0, rF.jsx)(rF.Fragment, {
                children: VF("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, rF.jsx)(qV.d, {
                className: "FriendRequestButton",
                disabled: pF.includes(yF.name),
                ariaLabel: `${VF("recentPlayers:addFriend")} ${yF.name}`,
                onClick: () => {
                  AF(yF.name)
                },
                children: (0, rF.jsx)(WF.b, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${yF.name}`)
        }))
      })
    }
    var eu = yF(42546),
      bu = yF(3067),
      vu = yF(419),
      Qu = yF(7069);
    const Mu = ["auto", "auto_existing"];

    function wu(FF) {
      return Mu.includes(FF)
    }

    function au(FF, LF) {
      const yF = (0, vu.X)(FF);
      return null !== LF && (0, vu.X)(LF) === yF || (0, Qu.e)().some((FF => (0, vu.X)(FF.name) === yF))
    }
    const Ru = new Set;

    function qu(FF) {
      return `worldSocialSeen:${FF}`
    }

    function gu(FF) {
      return !FF || Ru.has(FF) || !0 === wF.g.getItem(qu(FF))
    }

    function fu(FF) {
      FF && !Ru.has(FF) && (Ru.add(FF), wF.g.setItem(qu(FF), !0))
    }
    var tu = yF(4246),
      Xu = yF(4253);

    function ku(FF) {
      let {
        show: LF,
        onClose: yF,
        opener: EF
      } = FF;
      const {
        lobbyName: ZF,
        shownLobbyName: pF
      } = (0, OF.i)("connectedGame");
      return (0, UF.useEffect)((() => {
        LF && (0, VF.reportAnalyticsClick)({
          id: "world_social.open",
          value: EF
        })
      }), [LF]), (0, rF.jsx)(MV.c, {
        show: LF && null !== ZF,
        close: yF,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== EF,
        children: LF && null !== ZF && (0, rF.jsx)(Pu, {
          lobbyName: ZF,
          worldCode: null !== pF && void 0 !== pF ? pF : ZF,
          onClose: yF
        }, ZF)
      })
    }

    function Pu(FF) {
      var LF;
      let {
        lobbyName: yF,
        worldCode: EF,
        onClose: ZF
      } = FF;
      const {
        t: pF
      } = (0, aF.H)(), uF = (0, UF.useRef)(null), {
        settings: HF,
        unconfirmed: NF,
        loading: AF,
        change: CF,
        retry: JF
      } = (0, uu.j)(yF), GF = (0, pp.l)(), eF = (0, OF.i)("players"), bF = (0, OF.i)("hiddenPlayerNames"), [vF, QF] = (0, UF.useState)([]), [MF, wF] = (0, UF.useState)([]), [RF, qF] = (0, UF.useState)(!1), gF = (0, tu.b)(), fF = (0, UF.useMemo)((() => {
        var FF, LF;
        const yF = null === eF.localId ? null : null !== (FF = null === (LF = eF.byId[eF.localId]) || void 0 === LF ? void 0 : LF.name) && void 0 !== FF ? FF : null;
        return eF.ids.flatMap((FF => {
          const LF = eF.byId[FF];
          return null !== LF && void 0 !== LF && LF.name && LF.name !== yF ? [{
            name: LF.name,
            cosmetics: LF.cosmetics,
            ranks: LF.ranks
          }] : []
        }))
      }), [eF]), tF = (0, UF.useMemo)((() => (0, Hu.h)(GF.friends, yF, fF.map((FF => FF.name)))), [GF.friends, yF, fF]), XF = Ey.featureFlags.canSeeRealPlayerNames ? fF.filter((FF => null === (0, pu.c)(FF.name, bF))) : [], kF = null !== HF && void 0 !== HF && HF.canManage ? HF : null, PF = null !== kF, nF = null !== (LF = null === HF || void 0 === HF ? void 0 : HF.visibility) && void 0 !== LF ? LF : null, IF = "whitelist" === (null === kF || void 0 === kF ? void 0 : kF.visibility), DF = "private" === nF || "whitelist" === nF && !PF, {
        userContext: KF
      } = (0, BV.e)();
      (0, UF.useEffect)((() => {
        PF && au(yF, KF.getPersonalWorldLobbyName()) && fu(KF.whamm)
      }), [PF, yF, KF]);
      const cF = DF ? pF("whitelist" === nF ? "socialBar:inviteWorldManagersOnly" : PF ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        mF = null === cF;
      (0, UF.useEffect)((() => DF ? void 0 : Hp.g.quietFriendAdded()), [DF]), (0, UF.useEffect)((() => Hp.g.quietFriendRequests()), []);
      const hF = (0, UF.useRef)(!1);
      (0, UF.useEffect)((() => {
        const FF = uF.current,
          LF = !hF.current;
        hF.current = !0;
        const yF = null === document.activeElement || document.activeElement === document.body;
        null !== FF && void 0 !== FF && FF.contains(document.activeElement) || !LF && !yF || (0, Ry.g)() || null === FF || void 0 === FF || FF.focus({
          preventScroll: !0
        })
      }), [mF]), (0, UF.useEffect)((() => {
        const FF = FF => {
          "Escape" !== FF.key || null !== document.activeElement && document.activeElement !== document.body || ZF()
        };
        return document.addEventListener("keydown", FF), () => {
          document.removeEventListener("keydown", FF)
        }
      }), [ZF]);
      const zF = GF.loading && 0 === GF.friends.length,
        BF = GF.friends.flatMap((FF => FF.name ? [FF.name] : [])),
        oF = vF.filter((FF => !(0, Hu.i)(BF, FF))),
        sF = tF.length + 3,
        SF = oF.length + sF,
        lF = RF ? GF.requests : GF.requests.slice(0, 1),
        jF = async function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const yF of (0, Hu.j)(FF, dp.z)) {
            if (!await CF({
                whitelistAdd: yF
              }, (FF => (0, Hu.o)(FF, yF, !0)), {
                quiet: LF
              })) return !1
          }
          return !0
        }, YF = FF => {
          if (IF && kF) return {
            on: (0, Hu.i)(kF.whitelist, FF),
            onChange: LF => {
              (0, VF.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: LF ? "on" : "off"
              }), CF(LF ? {
                whitelistAdd: [FF]
              } : {
                whitelistRemove: FF
              }, (yF => (0, Hu.o)(yF, [FF], LF)))
            }
          }
        }, xF = async (FF, LF) => {
          (0, VF.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: LF
          });
          const yF = await (0, Uu.i)(FF, "world_social");
          return (0, Uu.d)(yF, FF, {
            announceSent: !1
          }), "failed" !== yF.kind && ("sent" === yF.kind && QF((LF => (0, Hu.i)(LF, FF) ? LF : [...LF, FF])), IF && await jF([FF]), !0)
        };
      return (0, rF.jsxs)(aV.d, {
        level: 3,
        surface: "panel",
        ref: uF,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: FF => {
          FF.target === FF.currentTarget && " " === FF.key && FF.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, rF.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, rF.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: pF("worldSocial:title")
          }), (0, rF.jsx)(qV.h, {
            className: "WorldSocialClose",
            onClick: ZF
          })]
        }), (0, rF.jsx)(Nu.e, {
          worldCode: EF,
          message: cF,
          discordInvite: (0, IV.isDiscordClient)(),
          pending: NF
        }), null === HF && !AF && (0, rF.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: JF,
          children: pF("worldSocial:loadFailed")
        }), PF && null !== nF && (0, rF.jsx)(Au.e, {
          visibility: nF,
          onPick: FF => {
            (async FF => {
              if (FF === nF) return;
              (0, VF.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: FF
              });
              const LF = [...bu.f.getRecentlyInvited(yF), ...MF],
                EF = "whitelist" === FF && HF ? (0, Hu.e)(tF, LF, HF.whitelist) : [];
              await CF({
                setVisibility: FF
              }, (LF => ({
                ...LF,
                visibility: FF
              }))) && await jF(EF)
            })(FF)
          }
        }), GF.requests.length > 0 && (0, rF.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, rF.jsx)(Eu.f, {
            label: (0, rF.jsxs)(rF.Fragment, {
              children: [(0, rF.jsx)(WF.b, {
                name: Zu.e
              }), " ", pF("socialBar:requests")]
            }),
            meta: (0, rF.jsxs)(rF.Fragment, {
              children: [GF.requests.length, GF.requests.length === Lu.o && (0, rF.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: pF("socialBar:limitReached")
              }), !RF && GF.requests.length > 1 && (0, rF.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  qF(!0)
                },
                children: pF("worldSocial:moreRequests", {
                  count: GF.requests.length - 1
                })
              })]
            })
          }), (0, rF.jsx)("div", {
            className: "PlayerRows",
            children: lF.map(((FF, LF) => (0, rF.jsx)(Cu.g, {
              zIndex: lF.length - LF,
              player: FF,
              actions: (0, rF.jsxs)(rF.Fragment, {
                children: [(0, rF.jsx)(yu.e, {
                  tooltipInner: (0, rF.jsx)(rF.Fragment, {
                    children: pF("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, rF.jsx)(qV.d, {
                    className: "FriendRequestButton",
                    ariaLabel: `${pF("general:accept")} ${FF.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Uu.f)(FF.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, rF.jsx)(WF.b, {
                      name: "check"
                    })
                  })
                }), (0, rF.jsx)(yu.e, {
                  tooltipInner: (0, rF.jsx)(rF.Fragment, {
                    children: pF("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, rF.jsx)(qV.e, {
                    className: "FriendRequestButton",
                    ariaLabel: `${pF("general:decline")} ${FF.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Uu.f)(FF.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, rF.jsx)(WF.b, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${FF.name}`)))
          })]
        }), (0, rF.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, rF.jsx)(Eu.f, {
            label: (0, rF.jsxs)(rF.Fragment, {
              children: [(0, rF.jsx)(WF.b, {
                name: Zu.c
              }), " ", pF("socialBar:friends")]
            }),
            meta: GF.loaded && !DF ? GF.friends.length : void 0
          }), (0, rF.jsx)(eu.b, {
            label: pF("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: pF("worldSocial:addFriendPlaceholder"),
            onSubmit: async FF => await xF(FF, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), zF && (0, rF.jsx)(ru, {}), !zF && (0, rF.jsxs)(rF.Fragment, {
            children: [(0, rF.jsxs)("div", {
              className: "PlayerRows",
              children: [oF.map(((FF, LF) => (0, rF.jsx)(Cu.g, {
                zIndex: SF - LF,
                player: (0, Cu.h)(FF, null),
                status: pF("worldSocial:requestSent"),
                Kr: YF(FF)
              }, `request:${FF}`))), !DF && tF.map(((FF, LF) => (0, rF.jsx)(Cu.e, {
                zIndex: sF - LF,
                row: FF,
                Kr: YF(FF.friend.name),
                canInvite: (0, Hu.c)(HF) && "here" !== FF.place,
                pending: NF,
                invited: MF.includes(FF.friend.name),
                onInvite: () => {
                  (async FF => {
                    (0, VF.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const LF = () => {
                      wF((LF => LF.filter((LF => LF !== FF))))
                    };
                    wF((LF => [...LF, FF]));
                    const EF = (0, Hu.n)(HF, FF);
                    if ("none" !== EF) {
                      const yF = jF([FF], "quiet" === EF);
                      if ("required" === EF && !await yF) return void LF()
                    }
                    await (0, Vu.j)(FF, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (bu.f.record(yF, FF), setTimeout(LF, Fu.z)) : LF()
                  })(FF.friend.name)
                }
              }, FF.friend.name))), GF.loaded && 0 === GF.friends.length && (0, rF.jsx)(Gu, {
                playersHere: XF,
                exclude: vF,
                cD: FF => xF(FF, "suggestion")
              })]
            }), IF && GF.loaded && 0 === GF.friends.length && 0 === oF.length && (0, rF.jsx)("div", {
              className: "WorldSocialEmpty",
              children: pF("worldSocial:whitelistNoFriends")
            })]
          })]
        }), gF && (0, rF.jsxs)(qV.R, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, Xu.e)({
              page: "players",
              source: "invite_popup"
            }), ZF()
          },
          children: [(0, rF.jsx)(WF.b, {
            name: "users-gear"
          }), " ", pF("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var nu = yF(4282);

    function Iu(FF) {
      let {
        show: LF,
        onClose: yF,
        option: EF
      } = FF;
      const VF = (0, OF.f)("connectedGame", (FF => (0, nu.d)(FF) ? FF.lobbyName : null));
      return function(FF) {
        const {
          gameEntrySource: LF,
          loadingOverlayVisible: yF
        } = (0, QF.k)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: EF
        } = (0, BV.e)(), VF = (0, OF.i)("localPlayerAlive"), ZF = (0, OF.f)("players", (FF => null !== FF.localId && void 0 !== FF.byId[FF.localId])), pF = (0, eF.l)(), uF = (0, UF.useRef)(null), HF = (0, UF.useRef)(null), NF = "worldCreation" === LF, rF = EF.whamm, AF = EF.getPersonalWorldLobbyName();
        (0, UF.useEffect)((() => {
          var LF;
          null !== FF && (null === (LF = HF.current) || void 0 === LF ? void 0 : LF.lobbyName) !== FF && null !== cu(FF, NF, rF, AF) && (HF.current = (0, uu.g)(FF))
        }), [NF, FF, rF, AF]), (0, UF.useEffect)((() => {
          if (null !== FF && (!yF && VF && ZF)) return pF.whenShown((() => {
            var LF;
            const yF = uF.current === FF ? null : cu(FF, NF, rF, AF);
            if (null === yF) return;
            const EF = (null === (LF = HF.current) || void 0 === LF ? void 0 : LF.lobbyName) === FF ? HF.current : (0, uu.g)(FF);
            HF.current = null, uF.current = FF,
              function(FF, LF, yF, EF) {
                const {
                  lobbyName: VF
                } = FF, UF = () => {
                  ! function(FF, LF) {
                    if (!ou()) return void LF(!0);
                    const yF = performance.now() + zu;
                    let EF = 0;
                    const VF = () => {
                      EF = ou() ? 0 : EF + 1, EF >= 2 ? LF(!0) : !Bu(FF) || performance.now() > yF ? LF(!1) : setTimeout(VF, hu)
                    };
                    setTimeout(VF, hu)
                  }(VF, (UF => {
                    var ZF;
                    EF();
                    const pF = "auto_existing" === LF && gu(yF);
                    UF && Bu(VF) && !Wu(VF) && !pF && (mu(FF) ? Ku(VF) : (Ku(VF), fu(yF), (0, uu.d)(FF), HL.e.toggleDialog("inviteLink", LF), "inviteLink" !== (null === (ZF = HL.e.topDialog()) || void 0 === ZF ? void 0 : ZF.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === LF && !mu(FF)) return void UF();
                FF.response.then((FF => {
                  if (!("error" in FF)) return FF.settings.canManage ? void UF() : (Ku(VF), void EF());
                  EF()
                }))
              }(EF, yF, rF, (() => {
                uF.current === FF && (uF.current = null)
              }))
          }))
        }), [pF, NF, yF, FF, VF, ZF, rF, AF])
      }(VF), (0, UF.useEffect)((() => {
        LF && null !== VF && Ku(VF)
      }), [LF, VF]), null !== VF ? (0, rF.jsx)(ku, {
        show: LF,
        onClose: yF,
        opener: wu(EF) ? EF : "icon"
      }) : (0, rF.jsx)(ip.e, {
        show: LF,
        onClose: yF
      })
    }
    const Du = new Set;

    function Wu(FF) {
      return Du.has(FF) || !!wF.j.getItem(`worldSocialShown:${FF}`)
    }

    function Ku(FF) {
      Du.add(FF), wF.j.setItem(`worldSocialShown:${FF}`, !0)
    }

    function cu(FF, LF, yF, EF) {
      return Wu(FF) ? null : function(FF) {
        let {
          justMade: LF,
          playerId: yF,
          lobbyName: EF,
          personalWorld: VF
        } = FF;
        return LF ? "auto" : !gu(yF) && au(EF, VF) ? "auto_existing" : null
      }({
        justMade: LF,
        playerId: yF,
        lobbyName: FF,
        personalWorld: EF
      })
    }

    function mu(FF) {
      let {
        answer: LF
      } = FF;
      return null !== LF && "settings" in LF && !LF.settings.canManage
    }
    const hu = 500,
      zu = 3e4;

    function Bu(FF) {
      return "inGame" === QF.b.get("gameState") && JF.gameBridge.latest("connectedGame").lobbyName === FF
    }

    function ou() {
      return (0, Ry.g)() || QF.b.get("loadingOverlayVisible") || (0, Uy.p)()
    }
    var su = yF(41697),
      Su = yF(6153),
      lu = yF(2611),
      Ou = yF(6148);

    function ju(FF, LF, yF) {
      return Ou.d.overridesTexture(FF) ? Ou.d.getTexture(FF, LF).url : yF
    }
    var Yu = yF(14084);
    const xu = (FF, LF) => {
        (0, UF.useEffect)((() => {
          setTimeout((() => {
            FF && FF.current && FF.current.focus()
          }), 1)
        }), [LF])
      },
      Tu = (0, UF.memo)((function(FF) {
        let {
          isInputActive: LF,
          onClose: yF,
          onChange: EF,
          textAreaRef: VF,
          fontSize: UF,
          lineHeight: ZF,
          currText: pF
        } = FF;
        return (0, rF.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, rF.jsx)("img", {
            src: ju("board_full", Su.h.BLOCK, Yu),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, rF.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: pF,
            ref: VF,
            style: {
              fontSize: `${UF}rem`,
              lineHeight: `${ZF}rem`
            },
            onKeyDown: FF => {
              "Escape" !== FF.key && (FF.stopPropagation(), "Tab" === FF.key && function(FF) {
                FF.preventDefault();
                const LF = FF.target,
                  {
                    value: yF
                  } = LF;
                let EF = LF.selectionStart,
                  VF = LF.selectionEnd,
                  UF = yF.slice(EF, VF);
                if (!UF.includes("\n") && !FF.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; EF > 0 && "\n" !== yF[EF - 1];) EF--;
                const ZF = "\n" === yF[VF - 1];
                ZF && VF--;
                UF = yF.slice(EF, VF);
                const pF = UF.split("\n").map((LF => FF.shiftKey ? LF.replace(/^\t/, "") : "\t" + LF)).join("\n");
                if (FF.shiftKey && yF.slice(EF, VF) === pF) return;
                let {
                  selectionStart: uF
                } = LF;
                LF.setSelectionRange(EF, VF), uF > EF && (!FF.shiftKey || "\t" === UF[0]) && (uF += FF.shiftKey ? -1 : 1);
                VF = EF + pF.length + (ZF ? 1 : 0), document.execCommand("insertText", !1, pF), LF.setSelectionRange(uF, VF)
              }(FF), (0, lu.u)(FF.code) && yF())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: EF
          })]
        })
      }));

    function iu(FF) {
      return 1.3 * FF
    }
    const du = (0, UF.memo)((function(FF) {
        let {
          show: LF,
          onOpen: yF,
          onClose: EF
        } = FF;
        const [VF, ZF] = (0, UF.useState)(null), [pF, uF] = (0, UF.useState)(""), [HF, NF] = (0, UF.useState)(0), [AF, CF] = (0, UF.useState)(null), [GF, eF] = (0, UF.useState)({
          text: "",
          textSize: 0
        }), bF = (FF, LF) => AF ? (0, su.q)(FF, LF, AF.width, AF.height) : (0, su.i)(FF, LF), vF = FF => {
          uF(bF(pF, FF)), NF(FF), wF.g.setItem("lastBoardTextSize", FF)
        }, QF = () => {
          EF(), AF && pF === GF.text && HF === GF.textSize || JF.gameBridge.send("writeOnBoard", {
            pos: VF,
            text: pF,
            bu: (0, su.v)(GF.text),
            textSize: HF
          })
        };
        (0, OF.c)("boardEditRequested", (FF => {
          var VF, UF;
          if (!Ey.featureFlags.canSeePlayerWrittenText) return;
          if (null === FF) return ZF(null), void(LF && EF());
          const {
            pos: pF,
            noticeboardSpan: HF,
            text: rF
          } = FF;
          ZF(pF), CF(HF), uF(rF);
          const AF = null !== (VF = null !== (UF = FF.textSize) && void 0 !== UF ? UF : wF.g.getItem("lastBoardTextSize")) && void 0 !== VF ? VF : 0;
          NF(AF), eF({
            text: rF,
            textSize: AF
          }), wF.g.setItem("lastBoardTextSize", AF), yF()
        }));
        const MF = (0, UF.useRef)(null);
        xu(MF, LF), (0, Zy.u)(MF, {
          kind: "sign",
          submit: QF
        });
        const aF = function(FF, LF) {
            const yF = su.c[FF];
            if (!LF) return yF.uiFontSize;
            const {
              numLines: EF,
              charsPerLine: VF
            } = (0, su.y)(LF.width, LF.height, FF);
            return yF.uiFontSize * Math.min(yF.charsPerLine / VF, yF.numLines / EF)
          }(HF, AF),
          RF = iu(aF);
        return (0, rF.jsxs)(MV.c, {
          className: "WriteOnBoardBg",
          close: QF,
          escDoesExit: !0,
          show: LF,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, rF.jsx)(Tu, {
            isInputActive: () => LF,
            onClose: QF,
            onChange: FF => {
              uF(bF(FF.target.value, HF))
            },
            textAreaRef: MF,
            fontSize: aF,
            lineHeight: RF,
            currText: pF
          }), (0, rF.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, rF.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, rF.jsx)(qV.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                vF(0)
              },
              disabled: 0 === HF,
              children: "Small"
            }), (0, rF.jsx)(qV.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                vF(1)
              },
              disabled: 1 === HF,
              children: "Medium"
            }), (0, rF.jsx)(qV.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                vF(2)
              },
              disabled: 2 === HF,
              children: "Large"
            })]
          })]
        })
      })),
      FH = (0, UF.memo)((function(FF) {
        let {
          show: LF,
          onOpen: yF,
          onClose: EF
        } = FF;
        const [VF, ZF] = (0, UF.useState)(""), pF = () => {
          EF(), JF.gameBridge.send("writeNameTag", VF)
        };
        (0, HF.f)("EditNameTag", (FF => {
          Ey.featureFlags.canSeePlayerWrittenText && null !== FF && (ZF(FF), yF())
        }));
        const uF = (0, UF.useRef)(null);
        xu(uF, LF), (0, Zy.u)(uF, {
          kind: "nameTag",
          submit: pF
        });
        const NF = su.I.nameTag.uiFontSize,
          AF = iu(NF);
        return (0, rF.jsxs)(MV.c, {
          className: "WriteOnBoardBg",
          close: pF,
          escDoesExit: !0,
          show: LF,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, rF.jsx)("div", {
            className: "NameTagTrim",
            children: (0, rF.jsx)(Tu, {
              isInputActive: () => LF,
              onClose: pF,
              onChange: FF => {
                const LF = FF.target.value.replaceAll("\n", "");
                ZF((0, su.r)(LF, "nameTag"))
              },
              textAreaRef: uF,
              fontSize: NF,
              lineHeight: AF,
              currText: VF
            })
          }), (0, rF.jsx)(qV.d, {
            onClick: pF,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var LH = yF(727),
      yH = yF(22067);

    function EH(FF, LF, yF, EF, VF) {
      const UF = (0, LH.U)(FF);
      return UF[LF] = yF, {
        pages: UF,
        title: EF,
        published: VF
      }
    }
    class VH {
      constructor(FF) {
        this.read = FF, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(FF) {
        this.clearTimer(), this.sentKey = JSON.stringify(FF), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(FF) {
        const LF = this.sentAt + 600 - Date.now();
        LF <= 0 ? this.sendIfChanged(FF) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), LF))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(FF) {
        this.clearTimer();
        const LF = JSON.stringify(FF);
        this.opening || LF === this.sentKey || (this.sentKey = LF, this.sentSinceOpen = !0, this.sentAt = Date.now(), JF.gameBridge.send("writeBook", FF))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const UH = (0, UF.memo)((function(FF) {
      let {
        show: LF,
        onOpen: yF,
        onClose: EF
      } = FF;
      const [VF, ZF] = (0, UF.useState)(""), [pF, uF] = (0, UF.useState)(0), [NF, AF] = (0, UF.useState)(!1), [CF, JF] = (0, UF.useState)((0, LH.U)([])), [GF, eF] = (0, UF.useState)("Title"), [bF, vF] = (0, UF.useState)(!0), QF = () => EH(CF, pF, VF, GF, !bF), MF = (0, UF.useRef)(QF), [wF] = (0, UF.useState)((() => new VH((() => MF.current()))));
      (0, UF.useLayoutEffect)((() => {
        MF.current = QF, wF.rendered()
      })), (0, UF.useEffect)((() => {
        if (!LF) return;
        const FF = () => {
            "hidden" === document.visibilityState && wF.saveNow()
          },
          yF = () => {
            wF.saveNow()
          };
        return document.addEventListener("visibilitychange", FF), window.addEventListener("pagehide", yF), () => {
          document.removeEventListener("visibilitychange", FF), window.removeEventListener("pagehide", yF), wF.saveNow()
        }
      }), [LF, wF]);
      (0, HF.f)("gameConnectionResumed", (() => {
        wF.resumed()
      })), (0, HF.f)("EditBook", (FF => {
        let {
          pages: LF,
          title: EF,
          isPublished: VF
        } = FF;
        var UF, pF;
        Ey.featureFlags.canSeePlayerWrittenText && (null !== LF ? (wF.opened(EH(LF, 0, null !== (UF = LF[0]) && void 0 !== UF ? UF : "", EF, VF)), JF(LF), ZF(null !== (pF = LF[0]) && void 0 !== pF ? pF : ""), eF(EF), uF(0), AF(!1), vF(!VF), yF()) : JF((0, LH.U)([])))
      }));
      const aF = (0, UF.useRef)(null),
        RF = (0, UF.useRef)(null);
      xu(aF, LF), (0, Zy.u)(aF, {
        kind: "book"
      }), (0, Zy.u)(RF, {
        kind: "ON"
      });
      const qF = su.I.book.uiFontSize,
        gF = iu(qF),
        fF = FF => {
          NF && (CF[pF] = VF, AF(!1)), ZF(CF[FF]), uF(FF)
        };
      return (0, rF.jsxs)(MV.c, {
        className: "WriteOnBoardBg",
        close: () => {
          wF.saveNow(), EF()
        },
        escDoesExit: !0,
        show: LF,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, rF.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, rF.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: GF,
            ref: RF,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${gF}rem`
            },
            onKeyDown: FF => {
              bF && FF.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: FF => {
              let LF = FF.target.value;
              LF = (0, su.r)(LF, "ON"), eF(LF)
            },
            readOnly: !bF
          }), (0, rF.jsx)("img", {
            src: ju("book_page", Su.h.ITEM, yH),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, rF.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, rF.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: VF,
              ref: aF,
              style: {
                fontSize: `${qF}rem`,
                lineHeight: `${gF}rem`
              },
              onKeyDown: FF => {
                bF && FF.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: FF => {
                const LF = FF.target.value;
                ZF((0, su.r)(LF, "book")), AF(!0)
              },
              readOnly: !bF
            })
          })]
        }), (0, rF.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, rF.jsx)(qV.d, {
            disabled: 0 === pF,
            onClick: () => {
              fF(pF - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, rF.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, rF.jsx)(qV.d, {
            disabled: 9 === pF,
            onClick: () => {
              fF(pF + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, rF.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, rF.jsx)(qV.d, {
            onClick: () => {
              vF(!bF), wF.save({
                ...QF(),
                published: bF
              })
            },
            className: "BookNavButton",
            children: bF ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var ZH = yF(4271),
      pH = yF(12717);

    function uH(FF) {
      let {
        show: LF,
        buttons: yF
      } = FF;
      const {
        t: EF
      } = (0, aF.H)(), VF = (0, UF.useRef)(null);
      return (0, UF.useEffect)((() => {
        var FF, yF;
        const EF = LF ? (0, ZH.t)() : null;
        if (!EF || !(0, xF.m)()) return;
        const UF = (0, ZH.i)().findIndex((FF => FF.id === EF));
        (0, pH.q)(null !== (FF = null === (yF = VF.current) || void 0 === yF ? void 0 : yF.children[UF]) && void 0 !== FF ? FF : null)
      }), [LF]), 0 === yF.length ? null : (0, rF.jsx)("div", {
        ref: VF,
        className: "ClientGameInventoryButtons",
        onPointerDown: FF => {
          FF.stopPropagation()
        },
        onPointerUp: FF => {
          FF.stopPropagation()
        },
        children: yF.map((FF => {
          const LF = EF(FF.labelKey);
          return (0, rF.jsxs)(qV.i, {
            className: FF.className,
            disabled: FF.disabled,
            onClick: () => {
              (0, ZH.m)(FF)
            },
            ariaLabel: FF.iconOnly ? LF : void 0,
            title: FF.iconOnly ? LF : void 0,
            children: [FF.icon && (0, rF.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === FF.icon.kind && (0, rF.jsx)(IF.d, {
                itemName: FF.icon.name,
                amount: 0
              }), "image" === FF.icon.kind && (0, rF.jsx)("img", {
                src: FF.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === FF.icon.kind && (0, rF.jsx)(WF.b, {
                name: FF.icon.name
              })]
            }), !FF.iconOnly && LF]
          }, FF.id)
        }))
      })
    }
    var HH = yF(39499),
      NH = yF(38972),
      rH = yF(1772);
    let AH = null;
    window.setShowInventoryAdsOverride = FF => {
      AH = FF
    };
    const CH = 24e4;

    function JH(FF) {
      var LF;
      let {
        draggedInfo: {
          name: yF,
          attributes: EF,
          amount: VF
        },
        toAddRef: UF
      } = FF;
      return (0, rF.jsx)("div", {
        className: "DraggedInvenItem",
        ref: UF,
        children: (0, rF.jsx)(IF.d, {
          itemName: yF,
          amount: VF,
          enchantmentTier: null === EF || void 0 === EF || null === (LF = EF.customAttributes) || void 0 === LF ? void 0 : LF.enchantmentTier,
          bar: (0, lF.k)(EF)
        })
      })
    }

    function GH(FF) {
      let {
        className: LF = "",
        displayInfo: yF,
        domRef: EF
      } = FF;
      return (0, rF.jsxs)(aV.d, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${LF}`,
        ref: EF,
        children: [(0, rF.jsx)(NF.b, {
          text: (0, sF.kb)(yF.name, {
            fontStyle: yF.fontStyle
          })
        }), (0, rF.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, rF.jsx)(NF.b, {
            text: yF.desc
          })
        })]
      })
    }

    function eH(FF) {
      let {
        info: LF,
        draggedInfo: yF
      } = FF;
      const EF = (0, UF.useRef)(null);
      return (0, UF.useLayoutEffect)((() => {
        const FF = EF.current,
          {
            left: yF,
            top: VF
          } = function(FF, LF, yF, EF) {
            const VF = EF.left * yF.width / 100 + 4,
              UF = yF.width - EF.right * yF.width / 100 - 4 - LF.width,
              ZF = EF.top * yF.height / 100 + 4,
              pF = yF.height - 4 - LF.height;
            return {
              left: Math.max(VF, Math.min(FF.x - LF.width / 2, UF)),
              top: Math.max(ZF, Math.min(FF.y - 48 - LF.height, pF))
            }
          }({
            x: LF.initTouchX,
            y: LF.initTouchY
          }, {
            width: FF.offsetWidth,
            height: FF.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, QF.b.get("notchSize"));
        FF.style.left = `${yF}px`, FF.style.top = `${VF}px`
      }), [LF]), (0, rF.jsxs)(aV.d, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: EF,
        children: [(0, rF.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: yF.amount / LF.maxAmount * 100 + "%"
          }
        }), (0, rF.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [yF.amount, "/", LF.maxAmount]
        })]
      })
    }
    var bH = yF(870);
    const vH = (0, UF.memo)((function(FF) {
      let {
        show: LF,
        onOpen: yF,
        onClose: EF
      } = FF;
      const VF = (0, UF.useRef)({
          pos: null
        }),
        [ZF, pF] = (0, UF.useState)([0, 0, 0, 0]),
        {
          userContext: uF
        } = (0, BV.e)();
      (0, OF.c)("ironChestOpenRequested", (FF => {
        let {
          pos: LF,
          ownerDbId: EF,
          cachedPasskey: UF
        } = FF;
        if (VF.current.pos = LF, EF !== uF.whamm) return null !== UF ? (pF(UF), void HF(UF)) : void yF();
        HF(ZF)
      })), (0, OF.c)("localEffectUpdated", (FF => {
        "Thief" === FF && EF()
      }));
      const HF = FF => {
        const {
          pos: LF
        } = VF.current;
        JF.gameBridge.send("openIronChest", {
          pos: LF,
          Zp: FF
        })
      };
      return (0, rF.jsx)(MV.c, {
        className: "IronChestPasskeyInputScreenOuter",
        close: EF,
        escDoesExit: !0,
        show: LF,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, rF.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, rF.jsx)(QH, {
            Zp: ZF,
            onPasskeyUpdated: pF,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              HF(ZF)
            }
          })
        })
      })
    }));

    function QH(FF) {
      let {
        className: LF = "",
        Zp: yF,
        onPasskeyUpdated: EF,
        confirmText: VF,
        onConfirm: UF
      } = FF;
      const {
        t: ZF
      } = (0, aF.H)();
      return (0, rF.jsxs)("div", {
        className: `${LF} IronChestPasskeyInput`,
        children: [(0, rF.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: ZF("ironChest:passkeyInputTitle")
        }), (0, rF.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(bH.g.ironChestPasskeyLength).fill(0).map(((FF, LF) => (0, rF.jsx)(MH, {
            digit: yF[LF],
            onPasskeyDigitUpdated: FF => {
              const VF = [...yF];
              VF[LF] = FF, EF(VF)
            }
          }, LF)))
        }), (0, rF.jsx)(qV.i, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: UF,
          children: ZF(VF)
        })]
      })
    }

    function MH(FF) {
      let {
        digit: LF,
        onPasskeyDigitUpdated: yF
      } = FF;
      return (0, rF.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, rF.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, rF.jsx)(qV.i, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              yF(sF.b.mod(LF + 1, 10))
            },
            children: (0, rF.jsx)(WF.b, {
              name: "angle-up"
            })
          }), (0, rF.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: LF
          }), (0, rF.jsx)(qV.i, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              yF(sF.b.mod(LF - 1, 10))
            },
            children: (0, rF.jsx)(WF.b, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function wH(FF, LF) {
      return function(FF) {
        return "number" === typeof FF && Number.isFinite(FF) && FF > 0
      }(LF) ? Math.floor((null !== FF && void 0 !== FF ? FF : 0) / LF) : null
    }

    function aH(FF, LF, yF) {
      const EF = wH(FF, LF);
      return null === EF ? 0 : EF === yF ? 100 : (null !== FF && void 0 !== FF ? FF : 0) % LF / LF * 100
    }
    var RH = yF(39278),
      qH = yF(42555);

    function gH(FF) {
      let {
        specialItemInfo: LF,
        setHovered: yF,
        pointerDown: EF,
        pointerUp: VF,
        enchantingTablePosition: ZF,
        enchantingTableBlockName: pF
      } = FF;
      const {
        t: uF
      } = (0, aF.H)(), [HF, NF] = (0, UF.useState)(null), [AF, CF] = (0, UF.useState)(null), GF = (0, MF.j)("auraPerLevel"), eF = wH((0, OF.i)("aura"), GF);
      (0, UF.useEffect)((() => {
        if (!LF) return void NF(null);
        let FF = !0;
        return JF.gameBridge.query("enchantingOffer", {
          slot: LF.idx,
          name: LF.name,
          blockName: pF
        }).then((yF => {
          var EF, VF;
          let {
            perks: UF,
            options: ZF
          } = yF;
          if (!FF) return;
          const pF = {
            isEnchantable: UF.length > 0,
            possibleEnchantments: UF,
            options: ZF.map((FF => {
              let {
                level: LF,
                odds: yF
              } = FF;
              return {
                level: LF,
                possibilities: Object.fromEntries(yF.map(((FF, LF) => [`Tier ${LF+1}`, FF])))
              }
            })),
            isAlreadyEnchanted: UF.length > 0 && void 0 !== (null === (EF = LF.attributes) || void 0 === EF || null === (VF = EF.customAttributes) || void 0 === VF ? void 0 : VF.enchantmentTier)
          };
          NF(pF), (FF => {
            const LF = FF.options.map((FF => Object.entries(FF.possibilities).map((FF => {
              let [LF, yF] = FF;
              return {
                str: `${LF}: ${yF>0?yF<.01?yF.toPrecision(1):yF.toFixed(2):0}%\n`,
                style: {
                  color: sF.fb[LF]
                }
              }
            }))));
            CF(LF)
          })(pF)
        })), () => {
          FF = !1
        }
      }), [LF, ZF, pF]);
      const bF = [];
      for (let UF = 0; UF < qH.e; UF++) {
        const FF = null === HF || void 0 === HF ? void 0 : HF.options[UF],
          EF = !FF || null === eF || FF.level > eF;
        bF.push((0, rF.jsx)(qV.d, {
          className: "EnchantmentButton",
          onPointerEnter: FF ? FF => null === yF || void 0 === yF ? void 0 : yF()(!0, {
            name: "",
            desc: AF[UF]
          }, FF) : void 0,
          onPointerLeave: FF ? () => null === yF || void 0 === yF ? void 0 : yF()(!1) : void 0,
          onClick: EF ? void 0 : () => {
            JF.gameBridge.send("enchantItem", {
              slot: LF.idx,
              level: FF.level,
              tablePos: ZF
            }), NF(null)
          },
          disabled: EF,
          children: FF ? (0, rF.jsxs)(rF.Fragment, {
            children: [(0, rF.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [uF("enchantments:cost"), ": ", uF("enchantments:levels", {
                level: FF.level
              })]
            }), (0, rF.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, rF.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, rF.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: uF("enchantments:tier")
                }), Object.entries(FF.possibilities).map((FF => {
                  let [LF, yF] = FF;
                  return 0 === yF ? null : (0, rF.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: sF.fb[LF]
                    },
                    children: LF
                  }, LF)
                }))]
              }), (0, rF.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, rF.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: uF("enchantments:odds")
                }), Object.entries(FF.possibilities).map((FF => {
                  let [LF, yF] = FF;
                  return 0 === yF ? null : (0, rF.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: sF.fb[LF]
                    },
                    children: [yF > 0 && yF < .1 ? "<0.1" : yF.toFixed(0 < yF && yF < .95 ? 1 : 0), "%"]
                  }, LF)
                }))]
              })]
            })]
          }) : !1 === (null === HF || void 0 === HF ? void 0 : HF.isEnchantable) ? (0, rF.jsx)("h1", {
            className: "EnchantmentLevels",
            children: uF("enchantments:notEnchantable")
          }) : (0, rF.jsx)("h1", {
            className: "EnchantmentLevels",
            children: uF("enchantments:enterItem")
          })
        }, UF))
      }
      return (0, rF.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, rF.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: pF
        }), (0, rF.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, rF.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, rF.jsx)(FL, {
              idx: jF,
              setHovered: FF => {
                null === yF || void 0 === yF || yF(jF)(FF)
              },
              pointerDown: EF,
              pointerUp: VF,
              draggedInfo: null,
              specialItemInfo: LF,
              variation: "Enchanting Table"
            }), HF && HF.possibleEnchantments.length > 0 && (0, rF.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, rF.jsx)("h2", {
                children: "Possible Perks:"
              }), HF.possibleEnchantments.map((FF => (0, rF.jsxs)(UF.Fragment, {
                children: [(0, rF.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, rF.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, rF.jsx)(IF.d, {
                      itemName: `${FF} Enchantment`,
                      amount: 1
                    })
                  }), (0, rF.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: FF
                  })]
                }), (0, rF.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: uF((0, RH.h)(FF).translationKey)
                })]
              }, FF)))]
            })]
          }), (0, rF.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [HF && HF.isAlreadyEnchanted && (0, rF.jsx)(aV.d, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: uF("enchantments:alreadyEnchanted")
            }), bF]
          })]
        })]
      })
    }
    var fH = yF(42561);

    function tH(FF) {
      var LF;
      let {
        specialItemInfo: yF,
        setSpecialItemInfo: EF,
        setHovered: VF,
        pointerDown: ZF,
        pointerUp: pF
      } = FF;
      const {
        t: uF
      } = (0, aF.H)(), HF = (0, OF.f)("inventory", (FF => FF.freeSlots)), [NF, AF] = (0, UF.useState)(null);
      (0, UF.useEffect)((() => {
        if (yF) {
          const FF = (0, fH.c)(yF.name, yF.amount);
          AF({
            salvageable: !!FF,
            produces: FF
          })
        } else AF(null)
      }), [yF, null === yF || void 0 === yF ? void 0 : yF.name, null === yF || void 0 === yF ? void 0 : yF.amount]);
      const CF = !!yF && !(null === NF || void 0 === NF || !NF.salvageable) && !(null !== (LF = NF.produces) && void 0 !== LF && LF.some((FF => {
        let {
          amt: LF
        } = FF;
        return LF < 1
      })));
      return (0, rF.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, rF.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: uF("item:salvagingTable")
        }), (0, rF.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, rF.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, rF.jsx)(FL, {
              idx: jF,
              setHovered: FF => {
                null === VF || void 0 === VF || VF(jF)(FF)
              },
              pointerDown: ZF,
              pointerUp: pF,
              draggedInfo: null,
              specialItemInfo: yF,
              variation: "Salvaging Table"
            })
          }), (0, rF.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, rF.jsx)(qV.d, {
              className: "SalvageButton",
              onClick: CF ? () => {
                const {
                  idx: FF,
                  name: LF,
                  amount: VF
                } = yF;
                JF.gameBridge.send("salvageItem", {
                  slot: FF,
                  name: LF,
                  amount: VF
                }) && (AF(null), EF(null))
              } : void 0,
              disabled: !CF,
              children: NF ? NF.salvageable ? NF.produces.some((FF => {
                let {
                  amt: LF
                } = FF;
                return LF < 1
              })) ? (0, rF.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, rF.jsx)("div", {
                  className: "SalvageText Error",
                  children: uF("salvagingTable:notEnoughResources")
                })
              }) : HF < NF.produces.length ? (0, rF.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, rF.jsx)("div", {
                  className: "SalvageText Error",
                  children: uF("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, rF.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, rF.jsx)("div", {
                  className: "SalvageText",
                  children: uF("salvagingTable:salvage")
                }), (0, rF.jsx)("div", {
                  className: "SalvageIcons",
                  children: NF.produces.map(((FF, LF) => {
                    let {
                      item: yF,
                      amt: EF
                    } = FF;
                    return (0, rF.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, rF.jsx)(IF.d, {
                        itemName: yF,
                        amount: Math.floor(EF)
                      })
                    }, LF)
                  }))
                })]
              }) : (0, rF.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, rF.jsx)("div", {
                  className: "SalvageText Error",
                  children: uF("salvagingTable:unsalvageable")
                })
              }) : (0, rF.jsx)(rF.Fragment, {})
            })
          })]
        })]
      })
    }
    var XH = yF(144),
      kH = yF(9693),
      PH = yF(5544),
      nH = yF(2289),
      IH = yF(12728),
      DH = yF(2269);

    function WH(FF, LF) {
      const yF = FF.map((FF => {
          let {
            items: LF
          } = FF;
          return function(FF) {
            return JSON.stringify([...new Set(FF)].sort())
          }(LF)
        })),
        EF = new Map;
      for (const ZF of yF) {
        var VF;
        EF.set(ZF, (null !== (VF = EF.get(ZF)) && void 0 !== VF ? VF : 0) + 1)
      }
      const UF = new Map;
      return FF.map(((FF, VF) => {
        let {
          items: ZF,
          amt: pF
        } = FF, uF = 0;
        const HF = [];
        for (const yF of new Set(ZF)) {
          const FF = LF(yF);
          uF += FF, FF > 0 && HF.push(yF)
        }
        0 === HF.length && HF.push(ZF[0]);
        const NF = yF[VF];
        let rF = uF;
        if (EF.get(NF) > 1) {
          var AF;
          const FF = null !== (AF = UF.get(NF)) && void 0 !== AF ? AF : uF;
          rF = Math.max(Math.min(pF, FF), 0), UF.set(NF, FF - rF)
        }
        return {
          shownItems: HF,
          need: pF,
          have: rF,
          missing: Math.max(pF - rF, 0)
        }
      }))
    }

    function KH(FF, LF, yF) {
      const EF = FF.trim().toLowerCase();
      if ("" === EF) return 0;
      let VF = null;
      for (const UF of LF) {
        const FF = UF.toLowerCase().indexOf(EF);
        if (0 === FF) return 0;
        FF > 0 && (VF = 1)
      }
      if (null !== VF) return VF;
      for (const UF of yF)
        if (UF.toLowerCase().includes(EF)) return 2;
      return null
    }

    function cH(FF) {
      return FF.map((FF => {
        var LF;
        return FF ? {
          name: FF.name,
          amount: null !== (LF = FF.amount) && void 0 !== LF ? LF : 1
        } : null
      }))
    }

    function mH(FF) {
      return FF < 1e3 ? `${FF}` : FF < 1e4 ? Math.floor(FF / 100) / 10 + "k" : `${Math.floor(FF/1e3)}k`
    }
    var hH = yF(42566),
      zH = yF(4492);
    const BH = qV.d,
      oH = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      sH = () => {
        const FF = (0, SL.d)();
        return FF ? FF.getPadRepeatTiming(oH) : oH
      };

    function SH(FF, LF, yF) {
      var EF, VF;
      const UF = (0, YF.u)(LF, FF);
      let ZF = null === (EF = LF[FF]) || void 0 === EF ? void 0 : EF.description;
      if (yF && (null === (VF = (0, hH.d)().get(FF)) || void 0 === VF || !VF.hideIngredients)) {
        ZF ? (ZF = (0, sF.kb)(ZF), ZF.push({
          str: "\n"
        })) : ZF = [], ZF.push({
          str: "\n"
        }), ZF.push({
          str: "Can be crafted from:\n"
        });
        for (const FF of yF) "string" === typeof FF && (ZF.push({
          icon: FF,
          style: {
            fontSize: "1.5em"
          }
        }), ZF.push({
          str: " "
        }), ZF.push(...(0, sF.kb)((0, YF.u)(LF, FF))), ZF.push({
          str: "\n"
        }))
      }
      return {
        name: UF,
        desc: ZF
      }
    }

    function lH(FF) {
      let {
        name: LF,
        YZ: yF
      } = FF;
      return `${LF}_${yF}`
    }

    function OH(FF) {
      var LF;
      let {
        onClick: yF,
        itemName: EF,
        recipeId: VF,
        isSelected: ZF,
        haveIngredients: uF,
        craftable: HF,
        setHovered: AF,
        padActions: CF,
        marked: JF,
        lock: GF,
        itemInfo: eF
      } = FF;
      const bF = (0, UF.useRef)(null);
      return (0, IH.f)(bF, {
        press: FF => !uF || "secondary" === FF && !HF ? (CF.refuse(), !1) : "primary" === FF ? (CF.choose(), !0) : CF.craft(),
        release: CF.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, rF.jsxs)("div", {
        ref: bF,
        className: pF()("InvenItem", {
          CraftableItemNotEnoughIngredients: !uF && !GF,
          CraftableItemMarked: JF,
          CraftableItemLocked: void 0 !== GF,
          CraftableItemLockedFar: (null !== (LF = null === GF || void 0 === GF ? void 0 : GF.stepsAway) && void 0 !== LF ? LF : 1) > 1
        }),
        "data-recipe-key": VF,
        "data-pad-inventory-default": ZF ? "" : void 0,
        onClick: yF,
        style: {
          cursor: ZF ? null : "pointer"
        },
        onPointerEnter: FF => {
          null === AF || void 0 === AF || AF(!0, SH(EF, eF)), !ZF && (0, DH.t)(FF.nativeEvent) && (0, yL.f)() && yF()
        },
        onPointerLeave: () => {
          null === AF || void 0 === AF || AF(!1)
        },
        children: [(0, rF.jsx)(IF.d, {
          itemName: EF,
          amount: 1
        }), JF && (0, rF.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), GF && (0, rF.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, rF.jsx)(WF.b, {
            name: "lock"
          }), (0, rF.jsx)(NF.b, {
            text: GF.tag
          })]
        })]
      })
    }

    function jH(FF) {
      let {
        idx: LF,
        status: yF,
        shownItem: EF,
        dim: VF,
        onHoverStart: ZF,
        onHoverEnd: uF,
        onPadBack: HF
      } = FF;
      const NF = (0, UF.useRef)(null);
      (0, IH.f)(NF, {
        press: () => !1,
        back: HF,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const AF = yF.need > 0 ? Math.min(yF.have / yF.need, 1) : 1;
      return (0, rF.jsxs)("div", {
        ref: NF,
        className: pF()("CupTile", {
          Short: yF.missing > 0
        }),
        style: {
          width: VF,
          height: VF
        },
        "data-craft-ingredient": LF,
        onPointerEnter: ZF,
        onPointerLeave: uF,
        children: [(0, rF.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${AF})`
          }
        }), (0, rF.jsx)(IF.d, {
          itemName: EF,
          amount: 0
        }), (0, rF.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [mH(yF.have), "/", mH(yF.need)]
        })]
      })
    }

    function YH(FF) {
      var LF, yF, EF, VF, ZF;
      let {
        show: uF,
        recipeItem: {
          name: HF,
          YZ: AF,
          requires: CF,
          produces: GF,
          haveIngredients: eF
        },
        detail: bF,
        onCraft: vF,
        setHovered: QF,
        craftButtonRef: MF,
        onPadBack: wF,
        showPadShortcut: RF,
        refusedCount: qF,
        lock: gF,
        itemInfo: fF
      } = FF;
      const {
        t: tF
      } = (0, aF.H)(), XF = null !== bF && !bF.roomForOne, kF = null !== (LF = null === bF || void 0 === bF ? void 0 : bF.craftAllTimes) && void 0 !== LF ? LF : 0, PF = WH(CF, (FF => {
        var LF;
        return null !== (LF = null === bF || void 0 === bF ? void 0 : bF.amounts[FF]) && void 0 !== LF ? LF : 0
      }));
      let nF = "4rem",
        DF = 4;
      3 === CF.length || 4 === CF.length ? nF = "3.75rem" : CF.length >= 5 && (nF = "3rem"), 4 === CF.length ? DF = 2 : CF.length <= 6 && (DF = 3);
      const WF = `calc(${DF} * ${nF} + ${DF-1} * 0.4rem + 1px)`,
        KF = (0, UF.useRef)(null),
        cF = (0, UF.useRef)(null);
      (0, UF.useLayoutEffect)((() => {
        KF.current.scrollTop = 0
      }), [HF, AF]);
      const mF = (0, UF.useRef)(qF);
      (0, UF.useEffect)((() => {
        if (qF === mF.current) return;
        mF.current = qF;
        const FF = (0, zH.b)() ? [{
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
        for (const EF of null !== (LF = null === (yF = KF.current) || void 0 === yF ? void 0 : yF.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== LF ? LF : []) {
          var LF, yF;
          EF.animate(FF, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [qF]);
      const hF = (FF, LF, yF) => {
          var EF;
          if ((0, hH.d)().has(HF)) return void(yF && clearInterval(zF.current));
          const VF = null !== (EF = null === bF || void 0 === bF ? void 0 : bF.resultStackable) && void 0 !== EF && EF,
            UF = cH(JF.gameBridge.latest("inventory").player),
            {
              xZ: ZF,
              ku: pF,
              amountAddedToSlot: uF
            } = JF.gameBridge.send("craftRecipe", {
              name: HF,
              YZ: AF,
              times: LF || FF && VF ? null : 1
            });
          if (ZF > 0) {
            const LF = [],
              EF = new Set(CF.flatMap((FF => {
                let {
                  items: LF
                } = FF;
                return LF
              }))),
              ZF = function(FF, LF, yF) {
                const EF = [];
                for (let VF = 0; VF < FF.length; VF++) {
                  const UF = FF[VF];
                  if (!UF || !yF.has(UF.name)) continue;
                  const ZF = LF[VF],
                    pF = (null === ZF || void 0 === ZF ? void 0 : ZF.name) === UF.name ? ZF.amount : 0;
                  pF < UF.amount && EF.push({
                    idx: VF,
                    itemName: UF.name,
                    amount: UF.amount - pF
                  })
                }
                return EF
              }(UF, cH(JF.gameBridge.latest("inventory").player), EF).slice(0, 12),
              rF = yF ? 0 : Math.min(50, 400 / ZF.length),
              AF = yF ? 220 : 320;
            for (const FF of ZF) {
              var NF;
              const yF = CF.findIndex((LF => {
                  let {
                    items: yF
                  } = LF;
                  return yF.includes(FF.itemName)
                })),
                EF = null === (NF = KF.current) || void 0 === NF ? void 0 : NF.querySelector(`[data-craft-ingredient="${yF}"]`),
                VF = (0, YF.e)(FF.idx);
              EF && VF && LF.push({
                kind: "ingredient",
                itemName: FF.itemName,
                amount: FF.amount,
                ku: FF.idx,
                from: VF,
                to: (0, YF.e)(EF),
                delayMs: Math.round(LF.length * rF),
                durationMs: AF
              })
            }
            let GF;
            if (null !== pF && uF > 0 && cF.current) {
              const FF = LF.length > 0 ? LF[LF.length - 1].delayMs + .6 * AF : 0;
              GF = {
                itemName: HF,
                amount: uF,
                ku: pF,
                from: (0, YF.e)(cF.current),
                delayMs: Math.round(FF)
              }
            }
            vF(GF, FF && !VF ? pF : null, LF), NH.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        zF = (0, UF.useRef)(null);
      (0, UF.useEffect)((() => () => {
        clearInterval(zF.current)
      }), []);
      const BF = (FF, LF) => {
          hF(FF, !1, !1), clearInterval(zF.current), LF && (zF.current = setTimeout((() => {
            zF.current = setInterval((() => {
              hF(FF, !1, !0)
            }), LF.intervalMs)
          }), LF.initialDelayMs))
        },
        oF = () => {
          clearInterval(zF.current)
        },
        sF = !eF || XF || Boolean(gF),
        SF = (0, UF.useRef)(null),
        lF = null !== (yF = null === (EF = (0, uy.c)()) || void 0 === EF ? void 0 : EF.hideButtonHints) && void 0 !== yF && yF,
        OF = null !== (VF = null === (ZF = (0, SL.d)()) || void 0 === ZF ? void 0 : ZF.getBoundButton("inventorySecondary")) && void 0 !== VF ? VF : null,
        jF = () => !sF && (hF(!1, !0, !1), !0);
      (0, IH.f)(MF, {
        press: FF => "secondary" === FF ? jF() : !sF && (BF(!1, sH()), !0),
        release: oF,
        back: wF,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, IH.f)(SF, {
        press: jF,
        back: wF,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [xF, TF] = (0, UF.useState)(0), [iF, dF] = (0, UF.useState)(null);
      (0, UF.useEffect)((() => {
        if (!0 === uF) {
          TF(0);
          const FF = setInterval((() => {
            TF((FF => FF + 1))
          }), 1e3);
          return () => {
            clearInterval(FF)
          }
        }
        return () => {}
      }), [uF]);
      const FL = null === bF || void 0 === bF ? void 0 : bF.ingredientsCraftedFrom,
        LL = (0, UF.useRef)(QF);
      (0, UF.useEffect)((() => {
        LL.current = QF
      }), [QF]);
      const yL = !(null === gF || void 0 === gF || !gF.hideIngredients);
      (0, UF.useEffect)((() => {
        var FF, LF;
        if (!iF) return;
        if (yL) return dF(null), void(null === (LF = LL.current) || void 0 === LF || LF.call(LL, !1));
        const yF = iF[xF % iF.length];
        null === (FF = LL.current) || void 0 === FF || FF.call(LL, !0, SH(yF, fF, null === FL || void 0 === FL ? void 0 : FL[yF]))
      }), [iF, xF, fF, FL, yL]);
      const EL = !!gF,
        VL = (0, UF.useRef)(!1);
      (0, UF.useEffect)((() => {
        var FF;
        EL && (clearInterval(zF.current), yL && VL.current && (VL.current = !1, null === (FF = LL.current) || void 0 === FF || FF.call(LL, !1)))
      }), [EL, yL]);
      const UL = (0, YF.u)(fF, HF);
      return (0, rF.jsxs)("div", {
        ref: KF,
        className: "CraftableInfo SmallTextBold",
        children: [(0, rF.jsx)("div", {
          className: "CraftableHeader",
          children: (0, rF.jsx)(NF.b, {
            text: UL
          })
        }), !yL && (0, rF.jsx)("div", {
          className: pF()("CraftableIngredients", {
            Compact: CF.length >= 5
          }),
          style: {
            maxWidth: WF
          },
          children: PF.map(((FF, LF) => {
            const yF = FF.shownItems[xF % FF.shownItems.length];
            return (0, rF.jsx)(jH, {
              idx: LF,
              status: FF,
              shownItem: yF,
              dim: nF,
              onHoverStart: () => {
                dF(FF.shownItems)
              },
              onHoverEnd: () => {
                dF(null), null === QF || void 0 === QF || QF(!1)
              },
              onPadBack: wF
            }, LF)
          }))
        }), gF && (0, rF.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, rF.jsx)(NF.b, {
            text: gF.reason
          })
        }), !gF && (!eF || XF) && (0, rF.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!eF && "Missing ingredients", (0, rF.jsx)("br", {}), XF && "Inventory is full"]
        }), !yL && (0, rF.jsxs)(rF.Fragment, {
          children: [(0, rF.jsxs)(BH, {
            ref: MF,
            className: "DoCraftButton",
            onPointerDown: FF => {
              BF((0, YF.y)(FF), (0, DH.t)(FF.nativeEvent) ? sH() : oH)
            },
            onPointerUp: oF,
            onPointerLeave: oF,
            disabled: sF,
            children: [RF && OF && !sF && !lF && (0, rF.jsx)(py.b, {
              className: "CraftShortcutGlyph",
              glyph: OF
            }), (0, rF.jsx)("div", {
              ref: cF,
              className: "DoCraftItem",
              onPointerEnter: () => {
                VL.current = !0, null === QF || void 0 === QF || QF(!0, SH(HF, fF))
              },
              onPointerLeave: () => {
                VL.current = !1, null === QF || void 0 === QF || QF(!1)
              },
              children: (0, rF.jsx)(IF.d, {
                itemName: HF,
                amount: GF
              })
            })]
          }), (0, rF.jsxs)(BH, {
            ref: SF,
            className: "DoCraftAllButton",
            onPointerDown: FF => {
              hF((0, YF.y)(FF), !0, !1)
            },
            disabled: sF,
            children: [(0, rF.jsx)("span", {
              className: "CraftAllLabel",
              children: tF("general:craftAll")
            }), kF > 0 && (0, rF.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", mH(kF)]
            })]
          })]
        })]
      })
    }

    function xH(FF) {
      let {
        selectedIdx: LF,
        hidden: yF
      } = FF;
      const EF = (0, xF.D)(),
        VF = (0, UF.useRef)(null);
      return (0, UF.useLayoutEffect)((() => {
        const FF = VF.current,
          EF = null === FF || void 0 === FF ? void 0 : FF.parentElement;
        if (!EF || !FF) return;
        const UF = EF.querySelector(".CraftableItems");
        yF && (FF.style.opacity = "0");
        const ZF = new ResizeObserver((() => {
            var VF, ZF;
            if (yF) return void(FF.style.opacity = "0");
            const pF = null === UF || void 0 === UF ? void 0 : UF.children[LF],
              uF = null === (VF = null !== (ZF = null === pF || void 0 === pF ? void 0 : pF.querySelector(".InvenItem")) && void 0 !== ZF ? ZF : pF) || void 0 === VF ? void 0 : VF.getBoundingClientRect();
            if (!uF || 0 === uF.width) return void(FF.style.opacity = "0");
            const HF = EF.getBoundingClientRect();
            FF.style.opacity = "1", FF.style.width = `${uF.width}px`, FF.style.height = `${uF.height}px`, FF.style.transform = `translate(${uF.left-HF.left+EF.scrollLeft}px, ${uF.top-HF.top+EF.scrollTop}px)`
          })),
          pF = new MutationObserver((() => {
            ZF.unobserve(EF), ZF.observe(EF)
          }));
        return ZF.observe(EF), UF && (pF.observe(UF, {
          childList: !0,
          subtree: !0
        }), ZF.observe(UF)), () => {
          pF.disconnect(), ZF.disconnect()
        }
      }), [LF, yF]), (0, rF.jsx)("div", {
        ref: VF,
        className: pF()("SelectionReticle", {
          Secondary: EF
        })
      })
    }

    function TH(FF, LF, yF) {
      return FF ? (0, XH.b)(kH.f, FF) ? iH(FF, LF, yF) : FF : yF("classicGame:handCrafting")
    }

    function iH(FF, LF, yF) {
      var EF;
      const VF = null === (EF = LF[FF]) || void 0 === EF ? void 0 : EF.displayName;
      if ("string" === typeof VF) return yF(VF);
      const UF = JF.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(VF) ? VF.map((FF => {
        if ("string" === typeof FF) return FF;
        if ("translationKey" in FF) return yF(FF.translationKey, (0, aF.r)(FF.params, UF));
        if ("str" in FF) {
          if ("string" === typeof FF.str) return FF.str;
          if ("translationKey" in FF.str) return yF(FF.str.translationKey, (0, aF.r)(FF.str.params, UF))
        }
        return ""
      })).join("") : VF && "translationKey" in VF ? yF(VF.translationKey, (0, aF.r)(VF.params, UF)) : FF
    }

    function dH(FF, LF) {
      return FF === LF || null !== FF && null !== LF && FF.name === LF.name && FF.YZ === LF.YZ
    }

    function FN(FF) {
      var LF, yF, EF;
      let {
        show: VF,
        onCraft: ZF,
        dispatchSelectedCraftable: pF,
        selectedCraftable: uF,
        craftingStation: HF,
        setHovered: NF
      } = FF;
      const {
        t: AF
      } = (0, aF.H)(), [CF, GF] = (0, UF.useState)(""), [eF, bF] = (0, UF.useState)(0);
      (0, UF.useEffect)((() => {
        VF || (GF(""), bF((FF => FF + 1)))
      }), [VF]);
      const [vF, QF] = (0, UF.useState)(HF);
      vF !== HF && (QF(HF), "" !== CF && (GF(""), bF((FF => FF + 1))));
      const MF = (0, UF.useRef)(null),
        wF = (0, UF.useRef)(null),
        RF = (0, yL.i)(),
        qF = RF.showing && "recipe" === RF.kind,
        [gF, fF] = (0, UF.useState)(0),
        tF = null !== HF && void 0 !== HF ? HF : null,
        XF = (0, UF.useRef)(null),
        kF = FF => {
          return !((LF = XF.current) === (yF = FF) || null !== LF && null !== yF && LF.station === yF.station && dH(LF.recipe, yF.recipe)) && (XF.current = FF, JF.gameBridge.send("focusCrafting", FF), !0);
          var LF, yF
        };
      kF(VF ? {
        station: tF,
        recipe: (null === (LF = XF.current) || void 0 === LF ? void 0 : LF.station) === tF ? XF.current.recipe : null
      } : null);
      let PF = JF.gameBridge.latest("crafting");
      const nF = (0, OF.i)("itemInfo"),
        IF = "" !== CF.trim(),
        DF = (0, hH.B)(),
        WF = (0, hH.A)(),
        KF = (0, hH.F)(),
        cF = function(FF, LF) {
          const [yF, EF] = (0, UF.useState)(!1);
          (0, UF.useEffect)((() => {
            if (!FF) return void EF(!1);
            const LF = setTimeout((() => {
              EF(!0)
            }), 0);
            return () => {
              clearTimeout(LF)
            }
          }), [FF]);
          const VF = FF && yF,
            ZF = (0, UF.useRef)({
              station: LF,
              at: new Map
            });
          return (ZF.current.station !== LF || !VF && ZF.current.at.size > 0) && (ZF.current = {
            station: LF,
            at: new Map
          }), VF ? ZF.current.at : null
        }(VF, HF);
      let mF = PF.recipes.filter((FF => {
        let {
          listed: LF
        } = FF;
        return LF
      }));
      if (IF) {
        const FF = [];
        for (const LF of PF.recipes) {
          var hF;
          const yF = null !== (hF = WF.get(LF.name)) && void 0 !== hF && hF.hideIngredients ? [] : LF.requires.flatMap((FF => {
              let {
                items: LF
              } = FF;
              return LF.flatMap((FF => [FF, iH(FF, nF, AF)]))
            })),
            EF = KH(CF, [LF.name, iH(LF.name, nF, AF)], yF);
          null !== EF && FF.push({
            item: LF,
            rank: EF
          })
        }
        FF.sort(((FF, LF) => FF.rank - LF.rank)), mF = FF.map((FF => {
          let {
            item: LF
          } = FF;
          return LF
        }))
      } else {
        if (cF && cF.size > 0) {
          const FF = PF.recipes.filter((FF => !FF.listed && cF.has(lH(FF))));
          mF = mF.concat(FF)
        }
        mF = (0, hH.j)(mF, DF, WF, KF), cF && (mF = (0, hH.h)(mF, cF, lH))
      }
      const zF = FF => mF.find((LF => lH(LF) === FF)),
        BF = `${HF}|${CF}`,
        [oF, sF] = (0, UF.useState)(null),
        SF = (null === oF || void 0 === oF ? void 0 : oF.context) === BF ? oF.key : null,
        lF = uF ? lH(uF) : null,
        jF = null !== (yF = null !== (EF = zF(lF)) && void 0 !== EF ? EF : zF(SF)) && void 0 !== yF ? yF : mF[0],
        YF = jF ? lH(jF) : null,
        xF = jF ? {
          name: jF.name,
          YZ: jF.YZ
        } : null;
      VF && kF({
        station: tF,
        recipe: xF
      }) && (PF = JF.gameBridge.latest("crafting")), YF !== lF && YF !== SF && sF(YF ? {
        context: BF,
        key: YF
      } : null), (0, UF.useEffect)((() => () => {
        XF.current = null, JF.gameBridge.send("focusCrafting", null)
      }), []);
      const TF = dH(PF.detail, xF) ? PF.detail : null,
        iF = null !== TF && !TF.roomForOne,
        dF = mF.findIndex((FF => lH(FF) === lH(jF))),
        FL = () => wF.current ? (0, IH.c)(wF.current) : null,
        LL = (0, UF.useRef)(null),
        EL = (0, UF.useRef)(0);
      EL.current++;
      const VL = EL.current;
      (0, UF.useEffect)((() => {
        const FF = LL.current;
        if (!FF || VL <= FF.afterRender) return;
        if (LL.current = null, FF.key !== YF) return;
        const LF = FL();
        var yF;
        null !== LF && void 0 !== LF && LF.press("primary") && !FF.held && (null === (yF = LF.release) || void 0 === yF || yF.call(LF))
      }));
      const UL = FF => {
          const LF = {
            name: FF.name,
            YZ: FF.YZ
          };
          return {
            choose: () => {
              pF(LF), (0, pH.q)(wF.current)
            },
            craft: () => {
              var FF, yF;
              return pF(LF), lH(LF) !== lH(jF) ? (LL.current = {
                key: lH(LF),
                held: !0,
                afterRender: EL.current
              }, !0) : null !== (FF = null === (yF = FL()) || void 0 === yF ? void 0 : yF.press("primary")) && void 0 !== FF && FF
            },
            stopCraft: () => {
              var FF, LF;
              LL.current ? LL.current.held = !1 : null === (FF = FL()) || void 0 === FF || null === (LF = FF.release) || void 0 === LF || LF.call(FF)
            },
            refuse: () => {
              lH(LF) !== lH(jF) && pF(LF), fF((FF => FF + 1))
            }
          }
        },
        ZL = () => {
          var FF, LF, yF;
          (0, pH.q)(null !== (FF = null === (LF = MF.current) || void 0 === LF || null === (yF = LF.querySelector(".CraftableItems")) || void 0 === yF ? void 0 : yF.children[dF]) && void 0 !== FF ? FF : null)
        },
        pL = mF.map(lH).join("|"),
        uL = (0, UF.useRef)(pL);
      return (0, UF.useEffect)((() => {
        uL.current !== pL && (uL.current = pL, qF && dF >= 0 && (0, yL.f)() && ZL())
      })), (0, rF.jsxs)("div", {
        className: "Craftables",
        children: [(0, rF.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: TH(HF, nF, AF)
        }), (0, rF.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, rF.jsx)(nH.e, {
            className: "CraftingSearch",
            placeholderText: AF("general:searchRecipes"),
            defaultValue: CF,
            maxLength: 100,
            onValueChange: FF => {
              GF(FF)
            },
            blurOnEnter: !0
          }, eF), 0 === mF.length && IF && (0, rF.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: AF("general:noRecipesMatchSearch")
          }), mF.length > 0 && (0, rF.jsxs)(rF.Fragment, {
            children: [(0, rF.jsxs)("div", {
              ref: MF,
              className: "CraftablesLeftSide",
              children: [(0, rF.jsx)(PH.c, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(mF.map((FF => {
                  let {
                    name: LF,
                    YZ: yF,
                    haveIngredients: EF
                  } = FF;
                  return {
                    name: LF,
                    YZ: yF,
                    haveIngredients: EF
                  }
                })))],
                observing: VF,
                children: mF.map((FF => {
                  const {
                    name: LF,
                    YZ: yF,
                    haveIngredients: EF
                  } = FF, VF = lH(FF);
                  return (0, rF.jsx)(OH, {
                    recipeId: VF,
                    itemName: LF,
                    onClick: () => {
                      pF({
                        name: LF,
                        YZ: yF
                      })
                    },
                    isSelected: lH(jF) === VF,
                    haveIngredients: EF,
                    craftable: EF && !WF.has(LF) && !(lH(jF) === VF && iF),
                    setHovered: NF,
                    padActions: UL(FF),
                    marked: DF.has(LF),
                    lock: WF.get(LF),
                    itemInfo: nF
                  }, VF)
                }))
              }), (0, rF.jsx)(xH, {
                selectedIdx: dF,
                hidden: qF && RF.steppingSlots
              })]
            }), (0, rF.jsx)(YH, {
              show: VF,
              recipeItem: jF,
              detail: TF,
              onCraft: ZF,
              setHovered: NF,
              craftButtonRef: wF,
              onPadBack: ZL,
              showPadShortcut: qF,
              refusedCount: gF,
              lock: WF.get(jF.name),
              itemInfo: nF
            })]
          })]
        })]
      })
    }
    const LN = "ScrollbarTouchStrip";

    function yN(FF) {
      let {
        scrollerRef: LF,
        panel: yF,
        stopAt: EF
      } = FF;
      const VF = (0, UF.useRef)(null);
      (0, UF.useEffect)((() => {
        const FF = LF.current,
          UF = VF.current;
        if (!FF || !UF) return;
        const ZF = () => {
          var LF, VF;
          const ZF = FF.scrollHeight - FF.clientHeight > 1;
          UF.style.display = ZF ? "" : "none";
          const pF = ZF && UF.offsetParent ? function(FF, LF) {
            let yF = 0,
              EF = 0,
              VF = FF;
            for (; VF !== LF;) {
              yF += VF.offsetLeft, EF += VF.offsetTop;
              const FF = VF.offsetParent;
              if (!FF) return null;
              FF !== LF && (yF += FF.clientLeft, EF += FF.clientTop), VF = FF
            }
            return {
              x: yF,
              y: EF
            }
          }(FF, UF.offsetParent) : null;
          if (!pF) return void(UF.style.display = "none");
          const uF = pF.x + FF.clientLeft + FF.clientWidth,
            HF = pF.y + FF.clientTop;
          let NF = 44;
          const rF = FF.getBoundingClientRect(),
            AF = FF.offsetWidth / Math.max(1, rF.width),
            CF = rF.left + (FF.clientLeft + FF.clientWidth) / AF,
            JF = null === EF || void 0 === EF || null === (LF = EF()) || void 0 === LF ? void 0 : LF.getBoundingClientRect(),
            GF = !!JF && JF.top < rF.bottom && JF.bottom > rF.top && JF.left >= CF && JF ? JF.left : null === yF || void 0 === yF || null === (VF = yF()) || void 0 === VF ? void 0 : VF.getBoundingClientRect().right;
          void 0 !== GF && (NF = Math.max(0, Math.min(NF, (GF - CF) * AF))), UF.style.left = `${uF}px`, UF.style.top = `${HF}px`, UF.style.width = `${NF}px`, UF.style.height = `${FF.clientHeight}px`
        };
        ZF(), window.addEventListener("resize", ZF);
        const pF = new ResizeObserver(ZF);
        pF.observe(FF);
        const uF = () => {
          for (const LF of FF.children) pF.observe(LF)
        };
        uF();
        const HF = new MutationObserver((() => {
          uF(), ZF()
        }));
        HF.observe(FF, {
          childList: !0
        });
        for (const LF of [UF.parentElement, UF.offsetParent, null === yF || void 0 === yF ? void 0 : yF(), null === EF || void 0 === EF ? void 0 : EF()]) LF && pF.observe(LF);
        return () => {
          window.removeEventListener("resize", ZF), pF.disconnect(), HF.disconnect()
        }
      }), [LF, yF, EF]);
      return (0, rF.jsx)("div", {
        ref: VF,
        className: LN,
        onPointerDown: FF => {
          const yF = LF.current,
            EF = VF.current;
          if (!yF || !EF) return;
          FF.preventDefault(), FF.stopPropagation();
          const UF = EF.getBoundingClientRect(),
            ZF = EF.offsetHeight / Math.max(1, UF.height),
            pF = function(FF) {
              let {
                y: LF,
                clientHeight: yF,
                scrollHeight: EF,
                scrollTop: VF
              } = FF;
              const UF = yF,
                ZF = Math.max(1, EF - yF),
                pF = Math.min(UF, UF * yF / Math.max(1, EF)),
                uF = (UF - pF) * Math.min(ZF, Math.max(0, VF)) / ZF,
                HF = Math.max(0, (44 - pF) / 2);
              return LF >= uF - HF && LF <= uF + pF + HF ? {
                kind: "drag",
                scrollPerPixel: ZF / Math.max(1, UF - pF)
              } : {
                kind: "page",
                by: (LF < uF ? -1 : 1) * yF * .875
              }
            }({
              y: (FF.clientY - UF.top) * ZF,
              clientHeight: yF.clientHeight,
              scrollHeight: yF.scrollHeight,
              scrollTop: yF.scrollTop
            });
          if ("page" === pF.kind) return void yF.scrollBy({
            top: pF.by,
            behavior: "smooth"
          });
          EF.setPointerCapture(FF.pointerId);
          const uF = FF.pointerId,
            HF = FF.clientY,
            NF = yF.scrollTop,
            rF = FF => {
              FF.pointerId === uF && (yF.scrollTop = NF + (FF.clientY - HF) * ZF * pF.scrollPerPixel)
            },
            AF = FF => {
              FF.pointerId === uF && (EF.removeEventListener("pointermove", rF), EF.removeEventListener("pointerup", AF), EF.removeEventListener("pointercancel", AF))
            };
          EF.addEventListener("pointermove", rF), EF.addEventListener("pointerup", AF), EF.addEventListener("pointercancel", AF)
        },
        onWheel: FF => {
          const yF = LF.current;
          if (yF) {
            const LF = FF.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : FF.deltaMode === WheelEvent.DOM_DELTA_PAGE ? yF.clientHeight : 1;
            yF.scrollTop += FF.deltaY * LF
          }
        },
        onPointerUp: FF => FF.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var EN = yF(2920),
      VN = yF(12707);
    class UN {
      constructor(FF, LF, yF) {
        this.commit = FF, this.delayMs = LF, this.defers = yF, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const FF = this.pending;
          null !== FF && (this.pending = null, this.commit(FF))
        }
      }
      type(FF) {
        this.pending = FF, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(FF) {
        var LF;
        return null !== (LF = this.pending) && void 0 !== LF ? LF : FF
      }
      isHeld() {
        return this.held
      }
      setHeld(FF) {
        this.held = FF, FF || this.flush()
      }
    }

    function ZN(FF, LF) {
      for (let yF = FF.indexOf(LF); - 1 !== yF; yF = FF.indexOf(LF, yF + 1))
        if (0 === yF || !/[\p{L}\p{N}]/u.test(FF[yF - 1])) return !0;
      return !1
    }
    const pN = () => document.querySelector(".Inventory .InvenBodyRight"),
      uN = () => document.querySelector(".Inventory .InvenLeftSide");

    function HN(FF) {
      return null === FF ? "creativeInventory:all" : `creativeInventory:${FF}`
    }

    function NN(FF) {
      let {
        category: LF
      } = FF;
      return null === LF ? (0, rF.jsx)(WF.b, {
        name: "layer-group"
      }) : (0, rF.jsx)(IF.d, {
        itemName: VZ.creativeItemCategoryIcons[LF],
        amount: 0
      })
    }

    function rN(FF) {
      let {
        labelKey: LF,
        isSelected: yF,
        onSelect: EF,
        setHovered: VF,
        children: UF
      } = FF;
      return (0, rF.jsx)("div", {
        className: pF()("CreativeCategoryTab", {
          Selected: yF
        }),
        onClick: EF,
        onPointerEnter: FF => {
          (0, YF.q)(FF) || VF(!0, {
            name: {
              translationKey: LF
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          VF(!1)
        },
        children: UF
      })
    }

    function AN(FF) {
      let {
        categories: LF,
        selectedCategory: yF,
        onSelect: EF
      } = FF;
      const {
        t: VF
      } = (0, aF.H)(), [ZF, uF] = (0, UF.useState)(!1), HF = (0, UF.useRef)(null), NF = (0, UF.useCallback)((() => {
        uF(!1)
      }), []);
      return (0, EN.e)(HF, NF), (0, rF.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: HF,
        children: [(0, rF.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            uF(!ZF)
          },
          children: [(0, rF.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, rF.jsx)(NN, {
              category: yF
            })
          }), (0, rF.jsx)("span", {
            children: VF(HN(yF))
          }), (0, rF.jsx)(WF.b, {
            name: ZF ? "caret-up" : "caret-down"
          })]
        }), ZF && (0, rF.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: LF.map((FF => (0, rF.jsxs)("div", {
            className: pF()("CreativeCategoryDropdownOption", {
              Selected: yF === FF
            }),
            onClick: () => {
              EF(FF), uF(!1)
            },
            children: [(0, rF.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, rF.jsx)(NN, {
                category: FF
              })
            }), (0, rF.jsx)("span", {
              children: VF(HN(FF))
            })]
          }, null !== FF && void 0 !== FF ? FF : "all")))
        })]
      })
    }
    const CN = (0, UF.memo)((function(FF) {
      let {
        creativeScrollDiv: LF,
        playerInvenNumSlots: yF,
        getSetHoveringForIdx: EF,
        getPointerDownForIdx: VF,
        getPointerUpForIdx: ZF,
        creativeSearchVal: uF,
        setCreativeSearchVal: NF,
        creativeCategory: AF,
        setCreativeCategory: CF,
        show: GF
      } = FF;
      const {
        t: eF
      } = (0, aF.H)(), bF = (0, OF.i)("creativeVisibility"), {
        userContext: vF
      } = (0, BV.e)(), wF = (0, MF.j)("canUseDevCreativeItems"), RF = vF.playerHasRank("developer") || !!wF, qF = (0, UF.useMemo)((() => GN("", bF, RF)), [bF, RF]);
      (0, UF.useEffect)((() => {
        const FF = (0, VZ.creativeItemIds)();
        JF.gameBridge.send("prewarmCreativeIcons", qF.filter((LF => !(0, VZ.showOnlyInCreativeCategory)(FF[LF]))).slice(0, 63).map((LF => String(FF[LF]))))
      }), [qF]);
      const gF = (0, UF.useMemo)((() => {
          const FF = (0, VZ.creativeItemIds)(),
            LF = new Set(qF.map((LF => (0, VZ.creativeCategoryOf)(FF[LF]))));
          return VZ.creativeItemCategories.filter((FF => LF.has(FF)))
        }), [qF]),
        fF = null !== AF && gF.includes(AF) ? AF : null,
        tF = (0, UF.useMemo)((() => "" === uF ? qF : GN(uF, bF, RF)), [qF, uF, bF, RF]),
        XF = (0, UF.useMemo)((() => {
          const FF = (0, VZ.creativeItemIds)();
          if (null !== fF) {
            const LF = tF.filter((LF => (0, VZ.creativeCategoryOf)(FF[LF]) === fF));
            return "" !== uF ? LF : (0, VZ.orderCreativeTabIdxs)(LF)
          }
          return "" === uF ? tF.filter((LF => !(0, VZ.showOnlyInCreativeCategory)(FF[LF]))) : tF
        }), [tF, fF, uF]),
        kF = EF();

      function PF(FF) {
        CF(FF), LF.current.scrollTop = 0
      }
      const nF = [null, ...gF],
        {
          isTouchScreen: IF
        } = (0, QF.k)(["isTouchScreen"]),
        DF = !IF,
        KF = (0, UF.useRef)(null),
        [cF, mF] = (0, UF.useState)(0);
      (0, UF.useEffect)((() => {
        const FF = KF.current;
        if (!FF) return;
        const LF = new ResizeObserver((FF => {
          mF(FF[0].contentRect.height)
        }));
        return LF.observe(FF), () => {
          LF.disconnect()
        }
      }), [DF]);
      const hF = (0, UF.useRef)(null),
        zF = (0, UF.useCallback)((function FF() {
          "up" === hF.current ? LF.current.scrollTop -= 10 : "down" === hF.current && (LF.current.scrollTop += 10), hF.current && requestAnimationFrame(FF)
        }), [LF]),
        BF = (0, UF.useCallback)((function(FF) {
          hF.current || (hF.current = FF, zF())
        }), [zF]);

      function oF() {
        hF.current = null
      }
      const sF = (0, UF.useRef)({
        creativeSearchVal: uF,
        setCreativeSearchVal: NF
      });
      sF.current = {
        creativeSearchVal: uF,
        setCreativeSearchVal: NF
      };
      const [SF] = (0, UF.useState)((() => new UN((FF => {
        sF.current.setCreativeSearchVal(FF)
      }), 250, xF.m))), lF = FF => {
        var yF;
        null === (yF = LF.current) || void 0 === yF || yF.classList.toggle("CreativeItemSlotsStale", FF)
      };
      (0, HF.f)(VN.d, (FF => {
        SF.setHeld(FF), FF || lF(!1)
      })), (0, UF.useEffect)((() => SF.flush), [SF]);
      const jF = (0, rF.jsx)(nH.e, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: uF,
          maxLength: 1e4,
          onValueChange: (FF, LF) => {
            "" === SF.getTyped(sF.current.creativeSearchVal) && "" !== FF && CF(null), SF.type(FF), lF(SF.isHeld())
          },
          onEnter: SF.flush,
          blurOnEnter: !0
        }),
        YF = (0, rF.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [IF && (0, rF.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, rF.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                BF("up")
              },
              onPointerLeave: oF,
              onPointerUp: oF,
              children: (0, rF.jsx)(WF.b, {
                name: "arrow-up"
              })
            }), (0, rF.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                BF("down")
              },
              onPointerLeave: oF,
              onPointerUp: oF,
              children: (0, rF.jsx)(WF.b, {
                name: "arrow-up"
              })
            })]
          }), (0, rF.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: LF,
            children: [0 === XF.length && "" !== uF && (0, rF.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: eF("general:noResults")
            }), (0, rF.jsx)(PH.c, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [uF, fF],
              observerRoot: "CreativeItemSlots",
              observing: GF,
              children: XF.map((FF => {
                const LF = yF + FF;
                return (0, rF.jsx)(FL, {
                  idx: LF,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: EF(LF),
                  pointerDown: VF(LF),
                  pointerUp: ZF(LF)
                }, LF)
              }))
            })]
          }), IF && (0, rF.jsx)(yN, {
            scrollerRef: LF,
            panel: uN,
            stopAt: pN
          })]
        });
      return (0, rF.jsxs)("div", {
        className: pF()("CreativeItemSlotsWrapper", DF ? "WithRail" : "WithDropdown"),
        children: [DF && (0, rF.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: KF,
          style: {
            "--rail-height": cF > 0 ? `${cF}px` : void 0,
            "--tab-rows": Math.ceil(nF.length / 2)
          },
          children: nF.map((FF => (0, rF.jsx)(rN, {
            labelKey: HN(FF),
            isSelected: fF === FF,
            onSelect: () => {
              PF(FF)
            },
            setHovered: kF,
            children: (0, rF.jsx)(NN, {
              category: FF
            })
          }, null !== FF && void 0 !== FF ? FF : "all")))
        }), (0, rF.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, rF.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [jF, !DF && (0, rF.jsx)(AN, {
              categories: nF,
              selectedCategory: fF,
              onSelect: PF
            })]
          }), YF]
        })]
      })
    }));

    function JN(FF) {
      var LF;
      return null !== (LF = (0, EZ.h)(FF)) && void 0 !== LF ? LF : ""
    }

    function GN(FF, LF, yF) {
      let {
        publicLobby: EF,
        shownInGame: VF
      } = LF;
      const UF = FF.toLowerCase(),
        ZF = (0, VZ.creativeItemIds)(),
        pF = FF => {
          var LF;
          const UF = ZF[FF];
          return !(0, VZ.itemIsDisabled)(UF, EF, null === (LF = VF[JN(UF)]) || void 0 === LF || LF, yF)
        };
      if ("" === UF) return ZF.map(((FF, LF) => LF)).filter((FF => !(0, VZ.showOnlyInCreativeSearch)(ZF[FF]))).filter(pF);
      const uF = function(FF, LF) {
        const yF = [],
          EF = [],
          VF = [];
        for (const [UF, ZF] of FF.entries()) ZF === LF ? yF.push(UF) : ZN(ZF, LF) ? EF.push(UF) : ZF.includes(LF) && VF.push(UF);
        return [...yF, ...EF, ...VF]
      }(ZF.map((FF => JN(FF).toLowerCase())), UF);
      for (const [HF, NF] of(0, VZ.creativeAltNames)())
        for (const FF of NF)
          if (FF.toLowerCase().includes(UF)) {
            const FF = ZF.indexOf(HF);
            uF.includes(FF) || uF.push(FF)
          } return uF.filter(pF)
    }
    var eN = yF(39290);

    function bN(FF) {
      return FF > rL.j
    }

    function vN(FF) {
      const LF = FF / 2,
        yF = [];
      for (let EF = 0; EF < LF / 6; EF++)
        for (let FF = 0; FF < 12; FF++) {
          const VF = FF < 6 ? 0 : LF;
          yF.push(VF + 6 * EF + FF % 6)
        }
      return yF
    }

    function QN(FF) {
      let {
        numSlots: LF,
        renderSlot: yF
      } = FF;
      const {
        t: EF
      } = (0, aF.H)(), VF = (0, UF.useRef)(null);
      var ZF;
      return ZF = VF, (0, UF.useLayoutEffect)((() => {
        var FF;
        const LF = null === (FF = ZF.current) || void 0 === FF ? void 0 : FF.closest(".InvenBody");
        if (!LF) return;
        const yF = () => {
          LF.style.zoom = "";
          const FF = parseFloat(getComputedStyle(document.documentElement).fontSize),
            yF = window.innerWidth - 2 * FF,
            EF = LF.getBoundingClientRect().width;
          EF > yF && (LF.style.zoom = "" + yF / EF)
        };
        return yF(), window.addEventListener("resize", yF), () => {
          window.removeEventListener("resize", yF), LF.style.zoom = ""
        }
      }), [ZF]), (0, rF.jsxs)("div", {
        ref: VF,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, rF.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: EF("doubleChest:title")
        }), (0, rF.jsx)("div", {
          className: "GridItemSlots",
          children: vN(LF).map((FF => yF(FF)))
        })]
      })
    }

    function MN(FF) {
      let {
        kL: LF,
        initialPasskey: yF
      } = FF;
      const {
        t: EF
      } = (0, aF.H)(), [VF, ZF] = (0, UF.useState)(yF), [pF, uF] = (0, UF.useState)(yF);
      (0, UF.useEffect)((() => {
        ZF(yF), uF(yF)
      }), [...LF]);
      return (0, rF.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, rF.jsx)("div", {
          className: "SmallTextBold",
          children: EF("ironChest:currentPasskey", {
            currentPasskey: VF.join("")
          })
        }), (0, rF.jsx)(QH, {
          className: "IronChestPasskeyEditor",
          Zp: pF,
          onPasskeyUpdated: uF,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            JF.gameBridge.send("changeIronChestPasskey", {
              pos: [...LF],
              Zp: [...pF]
            }), ZF([...pF])
          }
        })]
      })
    }

    function wN(FF, LF) {
      return "Iron" === FF.type && FF.ironChest.ownerDbId === LF
    }

    function aN(FF) {
      let {
        variation: LF,
        canCraft: yF,
        show: EF,
        creativeMounted: VF,
        specialItemRef: UF,
        draggedInfo: ZF,
        getSetHovering: uF,
        getPointerDownForIdx: HF,
        getPointerUpForIdx: NF,
        enchantingTablePosition: AF,
        enchantingTableBlockName: CF,
        selectedCraftable: JF,
        dispatchSelectedCraftable: GF,
        creativeScrollDiv: eF,
        creativeSearchVal: bF,
        setCreativeSearchVal: vF,
        creativeCategory: QF,
        setCreativeCategory: MF,
        onCraft: wF
      } = FF;
      const {
        userContext: RF
      } = (0, BV.e)(), {
        t: qF
      } = (0, aF.H)(), gF = (0, OF.f)("inventory", (FF => FF.chest)), fF = (0, OF.f)("inventory", (FF => FF.player.length)), tF = (0, OF.f)("inventory", (FF => FF.creative));
      if (0 === fF) return null;
      let XF, kF;
      const PF = FF => {
          const LF = fF + FF;
          return (0, rF.jsx)(FL, {
            idx: LF,
            draggedInfo: ZF,
            specialItemInfo: UF.current,
            setHovered: uF(LF),
            pointerDown: HF(LF),
            pointerUp: NF(LF)
          }, LF)
        },
        nF = gF ? (0, eN.d)(gF.type) : null;
      if (nF) XF = pF()("InvenLeftSideChestCustom", nF.className), kF = (0, rF.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: nF.render({
          kL: gF.pos,
          renderSlot: PF
        })
      });
      else if (gF) {
        const FF = gF.pos,
          LF = "Iron" === gF.type || "Moonstone" === gF.type ? gF.type : "Standard";
        XF = `InvenLeftSideChest${LF}`;
        const yF = bN(gF.numSlots);
        kF = (0, rF.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [wN(gF, RF.whamm) && (0, rF.jsx)(MN, {
            kL: FF,
            initialPasskey: gF.ironChest.Zp
          }), yF && (0, rF.jsx)(QN, {
            numSlots: gF.numSlots,
            renderSlot: PF
          }), !yF && (0, rF.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, rF.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: qF("Moonstone" === LF ? "item:moonstoneChest" : "Iron" === LF ? "item:ironChest" : "item:chest")
            }), (0, rF.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(gF.numSlots).fill(0).map(((FF, LF) => PF(LF)))
            })]
          })]
        })
      } else if (!tF || LF && yF)
        if (yF && "Enchanting Table" === LF) XF = `InvenLeftSide${(null!==CF&&void 0!==CF?CF:"").replace(/ /gi,"")}`, kF = (0, rF.jsx)(gH, {
          specialItemInfo: UF.current,
          setHovered: uF,
          pointerDown: HF(jF),
          pointerUp: NF(jF),
          enchantingTablePosition: AF,
          enchantingTableBlockName: CF
        });
        else if (yF && "Salvaging Table" === LF) XF = "InvenLeftSideSalvagingTable", kF = (0, rF.jsx)(tH, {
        specialItemInfo: UF.current,
        setSpecialItemInfo: FF => {
          UF.current = FF
        },
        setHovered: uF,
        pointerDown: HF(jF),
        pointerUp: NF(jF)
      });
      else {
        if (!yF) return null;
        XF = `InvenLeftSide${(null!==LF&&void 0!==LF?LF:"HandCrafting").replace(/ /gi,"")}`, kF = (0, rF.jsx)(FN, {
          show: EF,
          onCraft: wF,
          craftingStation: LF,
          selectedCraftable: JF,
          dispatchSelectedCraftable: GF,
          setHovered: uF()
        })
      } else XF = "InvenLeftSideCreative", kF = VF ? (0, rF.jsx)(CN, {
        creativeScrollDiv: eF,
        playerInvenNumSlots: fF,
        getSetHoveringForIdx: uF,
        getPointerDownForIdx: HF,
        getPointerUpForIdx: NF,
        creativeSearchVal: bF,
        setCreativeSearchVal: vF,
        creativeCategory: QF,
        setCreativeCategory: MF,
        show: EF
      }) : null;
      const IF = !!gF || yF && !!LF;
      return (0, rF.jsx)(aV.d, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${XF}`,
        "data-pad-inventory-start": IF ? "" : void 0,
        children: kF
      })
    }
    var RN = yF(691),
      qN = yF(24028),
      gN = yF(24036),
      fN = yF(24041);
    const tN = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: yF(24047)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: gN
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: fN
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: yF(24051)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: qN
      }
    };

    function XN(FF) {
      const {
        sprite: LF,
        image: yF
      } = tN[FF];
      return ju(LF, Su.h.ITEM, yF)
    }

    function kN(FF) {
      let {
        draggedInfo: LF,
        specialItemInfo: yF,
        craftFlyAnims: EF,
        getSetHovering: VF,
        getPointerDownForIdx: UF,
        getPointerUpForIdx: ZF,
        variation: pF,
        canCraft: uF,
        isNewSlot: HF
      } = FF;
      const NF = (0, OF.f)("inventory", (FF => FF.player.length));
      return 0 === NF ? null : (0, rF.jsxs)(aV.d, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, rF.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(RN.b.length).fill(0).map(((FF, AF) => {
            const CF = NF - RN.b.length + AF;
            return (0, rF.jsx)(FL, {
              idx: CF,
              draggedInfo: LF,
              specialItemInfo: yF,
              craftFlyHoldbackInfo: pL(EF, CF),
              setHovered: VF(CF),
              pointerDown: UF(CF),
              pointerUp: ZF(CF),
              defaultIconB64: XN(RN.b[AF]),
              variation: uF ? pF : void 0,
              showNewDot: HF(CF)
            }, CF)
          }))
        }), (0, rF.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(NF - 10 - RN.b.length).fill(0).map(((FF, AF) => {
            const CF = NF - RN.b.length - AF - 1;
            return (0, rF.jsx)(FL, {
              idx: CF,
              draggedInfo: LF,
              specialItemInfo: yF,
              craftFlyHoldbackInfo: pL(EF, CF),
              setHovered: VF(CF),
              pointerDown: UF(CF),
              pointerUp: ZF(CF),
              variation: uF ? pF : void 0,
              showNewDot: HF(CF)
            }, CF)
          }))
        })]
      })
    }
    var PN = yF(5763);
    const nN = {};

    function IN(FF, LF) {
      var yF, EF, VF, UF, ZF, pF, uF, HF;
      return FF.name === LF.name && ((null === (yF = FF.attributes) || void 0 === yF || null === (EF = yF.customAttributes) || void 0 === EF ? void 0 : EF.stackKey) === (null === (VF = LF.attributes) || void 0 === VF || null === (UF = VF.customAttributes) || void 0 === UF ? void 0 : UF.stackKey) && (!0 !== (null === (ZF = FF.attributes) || void 0 === ZF || null === (pF = ZF.customAttributes) || void 0 === pF ? void 0 : pF.unstackable) && !0 !== (null === (uF = LF.attributes) || void 0 === uF || null === (HF = uF.customAttributes) || void 0 === HF ? void 0 : HF.unstackable)))
    }

    function DN(FF) {
      const {
        e: LF,
        idx: yF
      } = FF, EF = (0, YF.j)(FF.readInventory(), yF), VF = (0, YF.n)(LF); - 1 === yF ? function(FF, LF) {
        const {
          draggedInfoRef: yF,
          removeItem: EF,
          removeDraggedInfoRef: VF,
          close: UF
        } = FF;
        if (yF.current) {
          const FF = LF && yF.current.amount || 1;
          EF(yF.current.idx, FF, !0) && (yF.current.amount -= FF, yF.current.amount <= 0 && VF())
        } else LF && UF()
      }(FF, VF) : yF === jF ? function(FF, LF) {
        const {
          e: yF,
          draggedInfoRef: EF,
          specialItemRef: VF,
          moveAmtIntoSlot: UF,
          removeDraggedInfoRef: ZF
        } = FF;
        if ((0, YF.y)(yF) && VF.current) VF.current = null;
        else if (EF.current && VF.current && (EF.current.idx === VF.current.idx || IN(EF.current, VF.current)) && EF.current.amount > 0 && VF.current.amount > 0 && VF.current.amount < bH.g.maxItemStackSize)
          if (EF.current.idx === VF.current.idx) {
            if (LF) {
              const FF = Math.min(EF.current.amount, bH.g.maxItemStackSize - VF.current.amount);
              VF.current.amount += FF, EF.current.amount -= FF
            } else EF.current.amount--, VF.current.amount++;
            EF.current.amount <= 0 && ZF()
          } else if (LF) {
          const FF = Math.min(EF.current.amount, bH.g.maxItemStackSize - VF.current.amount);
          UF(VF.current.idx, FF) && (VF.current.amount += FF)
        } else {
          UF(VF.current.idx, 1) && VF.current.amount++
        } else if (EF.current && !VF.current && !LF && EF.current.amount > 0) EF.current.amount--, VF.current = {
          idx: EF.current.idx,
          name: EF.current.name,
          attributes: EF.current.attributes,
          amount: 1
        }, EF.current.amount <= 0 && ZF();
        else {
          const FF = EF.current;
          EF.current = VF.current, VF.current = FF
        }
      }(FF, VF) : (0, YF.y)(LF) ? function(FF, LF) {
        var yF, EF;
        const {
          idx: VF,
          draggedInfoRef: UF,
          specialItemRef: ZF,
          canCraft: pF,
          variation: uF,
          swapSlots: HF,
          moveIntoSlots: NF
        } = FF;
        if (!LF) return;
        let rF = LF.amount;
        VF === (null === (yF = UF.current) || void 0 === yF ? void 0 : yF.idx) && (rF = UF.current.amount <= 0 ? 0 : LF.amount - UF.current.amount);
        VF === (null === (EF = ZF.current) || void 0 === EF ? void 0 : EF.idx) && (rF = ZF.current.amount <= 0 ? 0 : LF.amount - ZF.current.amount);
        if (0 === rF) return;
        const AF = FF.readInventory(),
          CF = AF.player.length,
          JF = AF.chest,
          GF = CF - RN.b.length,
          eF = () => {
            if (!(0, xF.m)()) return void NF(10, GF, VF, rF);
            const FF = FF => {
              const yF = (0, YF.j)(AF, FF);
              return yF ? {
                amount: yF.amount,
                stacksWithMoved: IN(yF, LF)
              } : null
            };
            for (const LF of ((FF, LF, yF, EF, VF) => {
                const UF = [];
                let ZF = EF;
                if (null !== EF) {
                  let pF = 0;
                  for (let EF = LF; EF < yF; EF++) {
                    const LF = FF(EF);
                    null !== LF && void 0 !== LF && LF.stacksWithMoved && null !== LF.amount && LF.amount > 0 && (pF += Math.max(0, VF - LF.amount))
                  }
                  const uF = Math.min(EF, pF);
                  if (uF > 0 && (UF.push({
                      start: LF,
                      end: yF,
                      amount: uF
                    }), ZF = EF - uF), ZF <= 0) return UF
                }
                for (let pF = yF - 1; pF >= LF; pF--)
                  if (null === FF(pF)) {
                    UF.push({
                      start: pF,
                      end: pF + 1,
                      amount: ZF
                    });
                    break
                  } return UF
              })(FF, 10, GF, rF, bH.g.maxItemStackSize)) NF(LF.start, LF.end, VF, LF.amount)
          };
        if (!pF || "Enchanting Table" !== uF && "Salvaging Table" !== uF) {
          const yF = (0, sF.qb)(LF.name),
            EF = yF ? (0, sF.ob)(yF) : null;
          if (!RN.b.includes(yF) || VF !== EF && (0, YF.k)(AF, FF.itemInfo, EF, VF))
            if (JF) {
              const [FF, LF] = (0, YF.v)(AF, VF);
              NF(FF, LF, VF, rF)
            } else AF.creative ? VF < 10 ? eF() : VF < CF ? NF(0, 10, VF, rF) : NF(0, CF - RN.b.length, VF, null !== LF.amount ? bH.g.maxItemStackSize : null) : VF < 10 ? eF() : NF(0, 10, VF, rF);
          else VF < CF - RN.b.length || VF >= CF ? HF(EF, VF) : (NF(0, CF - RN.b.length, EF, rF), NH.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else ZF.current = {
          idx: VF,
          name: LF.name,
          attributes: LF.attributes,
          amount: null !== LF.amount ? rF : 0
        }
      }(FF, EF) : FF.draggedInfoRef.current ? function(FF, LF, yF, EF) {
        const {
          draggedInfoRef: VF,
          specialItemRef: UF,
          moveAmtIntoSlot: ZF,
          swapSlots: pF,
          removeItem: uF,
          removeDraggedInfoRef: HF
        } = FF, NF = FF.readInventory(), rF = VF.current.idx;
        if (yF && (LF === rF || IN(VF.current, yF)) && VF.current.amount > 0 && (0, YF.c)(yF) > 0 && (yF.amount < bH.g.maxItemStackSize || LF === rF)) EF ? yF.amount + VF.current.amount <= bH.g.maxItemStackSize || LF === rF ? ZF(LF, VF.current.amount) : ZF(LF, bH.g.maxItemStackSize - yF.amount) : ZF(LF, 1);
        else if (VF.current.amount > 0 && !yF) ZF(LF, EF ? VF.current.amount : 1);
        else if (EF || yF || 0 === VF.current.amount)
          if (NF.creative && !NF.chest && LF >= NF.player.length) {
            const FF = 0 === VF.current.amount ? 1 : VF.current.amount;
            uF(VF.current.idx, FF, !1) && HF()
          } else {
            var AF;
            const yF = (null === (AF = UF.current) || void 0 === AF ? void 0 : AF.idx) === LF;
            if (pF(LF, VF.current.idx)) {
              const EF = FF.readInventory(),
                ZF = (0, YF.j)(EF, rF),
                pF = !EF.chest && EF.creative && VF.current.idx >= EF.player.length;
              if (ZF && VF.current.idx !== LF && !pF) {
                let FF = (0, YF.c)(ZF);
                yF && (FF -= UF.current.amount), VF.current = yF && 0 === FF ? null : {
                  idx: VF.current.idx,
                  name: ZF.name,
                  attributes: ZF.attributes,
                  amount: FF
                }
              } else HF()
            }
          }
        else ZF(LF, 1)
      }(FF, yF, EF, VF) : function(FF, LF, yF, EF) {
        var VF;
        const {
          draggedInfoRef: UF,
          specialItemRef: ZF
        } = FF;
        if (!yF) return;
        let pF = (0, YF.c)(yF);
        const uF = (null === (VF = ZF.current) || void 0 === VF ? void 0 : VF.idx) === LF;
        uF && (pF -= ZF.current.amount);
        EF || (pF = Math.ceil(pF / 2));
        UF.current = uF && 0 === pF ? null : {
          idx: LF,
          name: yF.name,
          attributes: yF.attributes,
          amount: pF
        }
      }(FF, yF, EF, VF)
    }

    function WN(FF, LF, yF) {
      return Math.round((LF + FF) * yF) / yF - LF
    }
    const KN = new WeakMap;

    function cN(FF) {
      const LF = window.devicePixelRatio || 1,
        yF = KN.get(FF);
      if (yF && yF.pixelRatio === LF && yF.width === window.innerWidth && yF.height === window.innerHeight) return yF;
      let EF = 0,
        VF = 0;
      const UF = FF.offsetParent;
      if (UF) {
        const FF = UF.getBoundingClientRect();
        EF = FF.left + UF.clientLeft, VF = FF.top + UF.clientTop
      }
      const ZF = {
        left: EF,
        top: VF,
        pixelRatio: LF,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, GL.O)(document)
      };
      return KN.set(FF, ZF), ZF
    }

    function mN(FF, LF, yF) {
      const {
        left: EF,
        top: VF,
        pixelRatio: UF
      } = cN(FF);
      return `translate(${WN(LF,EF,UF)}px, ${WN(yF,VF,UF)}px)`
    }

    function hN(FF) {
      const {
        halfRem: LF
      } = cN(FF);
      return mN(FF, LF, LF)
    }

    function zN(FF, LF) {
      return !!LF && LF.name === FF.name
    }

    function BN(FF) {
      return (0, UF.useMemo)((() => {
        const LF = new Map;
        return function() {
          let yF = LF.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === yF && (yF = FF(...arguments), LF.set(arguments.length <= 0 ? void 0 : arguments[0], yF)), yF
        }
      }), [FF])
    }
    var oN = yF(7739);

    function sN(FF, LF, yF) {
      let EF = 0,
        VF = null;
      const UF = () => {
        const yF = FF.slice(EF, EF + 12);
        return EF += yF.length, LF(yF) && EF < FF.length
      };
      if (!UF()) return null;
      const ZF = () => {
        VF = function(FF) {
          let LF = !1;
          const yF = (0, oN.G)((() => {
            yF(), queueMicrotask((() => {
              LF || FF()
            }))
          }));
          return () => {
            LF = !0, yF()
          }
        }((() => {
          VF = null;
          let FF = !1;
          try {
            FF = UF()
          } finally {
            FF ? ZF() : yF()
          }
        }))
      };
      return ZF(), {
        cancel: () => {
          var FF;
          null === (FF = VF) || void 0 === FF || FF(), VF = null
        }
      }
    }

    function SN(FF, LF) {
      return Math.hypot(FF.x - LF.x, FF.y - LF.y) <= 24
    }

    function lN(FF, LF) {
      const yF = FF.player.length;
      return !(LF < 0) && (LF < yF ? LF < yF - RN.b.length : !!FF.chest && LF < yF + FF.chest.numSlots)
    }

    function ON(FF, LF, yF) {
      var EF, VF;
      const UF = (0, YF.j)(FF, LF.idx);
      if (!UF || null === UF.amount || LF.amount <= 0 || !lN(FF, LF.idx)) return null;
      const ZF = FF.player.length,
        pF = !!(0, eN.d)(null !== (EF = null === (VF = FF.chest) || void 0 === VF ? void 0 : VF.type) && void 0 !== EF ? EF : null);
      if (LF.idx >= ZF && pF) return null;
      let uF = bH.g.maxItemStackSize - UF.amount;
      const HF = function(FF) {
          var LF, yF;
          const EF = [],
            VF = FF.player.length + (null !== (LF = null === (yF = FF.chest) || void 0 === yF ? void 0 : yF.numSlots) && void 0 !== LF ? LF : 0);
          for (let UF = 0; UF < VF; UF++) lN(FF, UF) && EF.push(UF);
          return EF
        }(FF).flatMap((EF => {
          const VF = (0, YF.j)(FF, EF),
            uF = EF >= ZF;
          return EF !== LF.idx && EF !== (null === yF || void 0 === yF ? void 0 : yF.idx) && !(pF && uF) && !!VF && null !== VF.amount && VF.amount > 0 && IN(VF, UF) ? [{
            idx: EF,
            amount: VF.amount
          }] : []
        })),
        NF = FF => FF >= bH.g.maxItemStackSize ? 1 : 0;
      HF.sort(((FF, LF) => NF(FF.amount) - NF(LF.amount)));
      const rF = [];
      for (const CF of HF) {
        if (uF <= 0) break;
        const FF = Math.min(CF.amount, uF);
        rF.push({
          from: CF.idx,
          amount: FF
        }), uF -= FF
      }
      if (0 === rF.length) return null;
      const AF = (null === yF || void 0 === yF ? void 0 : yF.idx) === LF.idx ? yF.amount : 0;
      return {
        moves: rF,
        heldBase: UF.amount - AF
      }
    }

    function jN(FF, LF, yF, EF) {
      if (LF.amount <= 0 || yF === (null === EF || void 0 === EF ? void 0 : EF.idx) || !lN(FF, yF) || function(FF, LF) {
          return FF.creative && !FF.chest && LF >= FF.player.length
        }(FF, LF.idx)) return null;
      const VF = (0, YF.j)(FF, yF);
      var UF;
      if (yF === LF.idx) return bH.g.maxItemStackSize - (VF ? (null !== (UF = VF.amount) && void 0 !== UF ? UF : 0) - LF.amount : 0);
      if (!VF) return bH.g.maxItemStackSize;
      if (null === VF.amount || !IN(VF, LF)) return null;
      const ZF = bH.g.maxItemStackSize - VF.amount;
      return ZF > 0 ? ZF : null
    }
    const YN = "data-spread-amount";

    function xN() {
      return JF.gameBridge.latest("inventory")
    }
    const TN = new WeakSet;

    function iN(FF, LF, yF) {
      if (!zN(FF, LF)) return null;
      const EF = LF.amount - ((null === yF || void 0 === yF ? void 0 : yF.idx) === FF.idx ? yF.amount : 0);
      return function(FF) {
        return TN.has(FF)
      }(FF) && EF < FF.amount ? EF > 0 ? EF : null : LF.amount < FF.amount ? null : FF.amount
    }

    function dN(FF) {
      return "mouse" === FF.pointerType && void 0 !== FF.pointerId && !(0, YF.y)(FF)
    }

    function Fr(FF) {
      return document.querySelectorAll(`[data-inven-idx="${FF}"]`)
    }

    function Lr(FF) {
      for (const LF of FF) Fr(LF).forEach((FF => {
        FF.removeAttribute(YN)
      }))
    }

    function yr(FF) {
      const {
        show: LF
      } = FF, yF = (0, UF.useRef)(FF);
      yF.current = FF;
      const EF = (0, UF.useRef)(null),
        VF = (0, UF.useRef)(null),
        ZF = (0, UF.useRef)(null),
        pF = (0, UF.useRef)(function() {
          let FF = null;
          return {
            tr: LF => {
              FF = {
                ...LF,
                lifted: !1
              }
            },
            lift: (LF, yF, EF, VF) => {
              var UF;
              (null === (UF = FF) || void 0 === UF ? void 0 : UF.pointerId) === LF && (VF === FF.idx && SN(FF, {
                x: yF,
                y: EF
              }) ? FF.lifted = !0 : FF = null)
            },
            take: LF => {
              const yF = FF;
              if (FF = null, null === yF || void 0 === yF || !yF.lifted || yF.idx !== LF.idx) return !1;
              const EF = LF.timeStamp - yF.timeStamp;
              return EF >= 0 && EF <= 400 && SN(yF, LF)
            },
            forget: () => {
              FF = null
            }
          }
        }()),
        uF = (0, UF.useRef)([]),
        HF = (0, UF.useRef)(null),
        NF = (0, UF.useRef)(null),
        rF = (FF, LF) => function(FF, LF, yF, EF, VF) {
          if (0 === yF.length) return [];
          const UF = "even" === EF ? Math.floor(LF.amount / yF.length) : 1;
          return yF.map((yF => {
            var EF;
            return {
              idx: yF,
              amount: Math.min(UF, null !== (EF = jN(FF, LF, yF, VF)) && void 0 !== EF ? EF : 0)
            }
          })).filter((FF => FF.amount > 0))
        }(xN(), LF, FF.slots, FF.mode, yF.current.specialItemRef.current),
        AF = (0, UF.useCallback)((() => {
          var FF;
          const LF = VF.current;
          return VF.current = null, null === (FF = ZF.current) || void 0 === FF || FF.remove(), ZF.current = null, Lr(uF.current), uF.current = [], LF
        }), []),
        CF = () => {
          NF.current = null
        },
        GF = (0, UF.useCallback)((() => {
          var FF;
          null === (FF = NF.current) || void 0 === FF || FF.cancel(), NF.current = null
        }), []),
        eF = FF => {
          const LF = AF();
          null !== LF && void 0 !== LF && LF.touch && (HF.current = LF.pointerId);
          const {
            draggedInfoRef: EF,
            click: VF,
            itemsMoveable: UF,
            moveAmtIntoSlot: ZF,
            rerender: pF
          } = yF.current, uF = EF.current;
          if (!LF || !uF || !UF) return;
          const JF = FF ? Math.hypot(FF.clientX - LF.press.clientX, FF.clientY - LF.press.clientY) : 1 / 0,
            GF = FF && FF.timeStamp - LF.press.timeStamp <= 300 && JF <= 8;
          if (LF.Xp && GF && vF(LF.slots[0])) return;
          if (1 === LF.slots.length) return void VF(LF.press, LF.slots[0]);
          const eF = rF(LF, uF).sort(((FF, LF) => Number(FF.idx === uF.idx) - Number(LF.idx === uF.idx)));
          NF.current = sN(eF, (FF => {
            if (EF.current !== uF || !yF.current.itemsMoveable) return !1;
            for (const LF of FF) EF.current && ZF(LF.idx, LF.amount);
            return pF(), EF.current === uF
          }), CF)
        },
        bF = FF => {
          VF.current = FF;
          const LF = FF => {
              var LF;
              const EF = VF.current;
              if (!EF || FF.pointerId !== EF.pointerId || (0, DH.t)(FF)) return;
              if (0 === (FF.buttons & (0 === EF.button ? 1 : 2))) return void eF(FF);
              const {
                draggedInfoRef: UF,
                specialItemRef: ZF
              } = yF.current, pF = UF.current, HF = null === (LF = document.elementFromPoint(FF.clientX, FF.clientY)) || void 0 === LF ? void 0 : LF.closest("[data-inven-idx]"), NF = HF ? parseInt(HF.getAttribute("data-inven-idx")) : NaN;
              pF && !Number.isNaN(NF) && function(FF, LF, yF, EF, VF) {
                return !yF.includes(EF) && yF.length < LF.amount && null !== jN(FF, LF, EF, VF)
              }(xN(), pF, EF.slots, NF, ZF.current) && (EF.slots.push(NF), (FF => {
                Lr(uF.current);
                const LF = yF.current.draggedInfoRef.current,
                  EF = LF && FF.slots.length >= 2 ? rF(FF, LF) : [];
                for (const yF of EF) Fr(yF.idx).forEach((FF => {
                  FF.setAttribute(YN, String(yF.amount))
                }));
                uF.current = EF.map((FF => FF.idx))
              })(EF))
            },
            EF = FF => {
              const LF = VF.current;
              FF.pointerId === (null === LF || void 0 === LF ? void 0 : LF.pointerId) && (LF.touch && "pointercancel" === FF.type ? AF() : eF(FF))
            },
            UF = () => {
              var FF;
              if (null !== (FF = VF.current) && void 0 !== FF && FF.touch) return HF.current = VF.current.pointerId, void AF();
              eF()
            },
            pF = FF => {
              FF.preventDefault()
            };
          document.addEventListener("pointermove", LF, !0), document.addEventListener("pointerup", EF, !0), document.addEventListener("pointercancel", EF, !0), document.addEventListener("dragstart", pF, !0), window.addEventListener("blur", UF), ZF.current = {
            remove: () => {
              document.removeEventListener("pointermove", LF, !0), document.removeEventListener("pointerup", EF, !0), document.removeEventListener("pointercancel", EF, !0), document.removeEventListener("dragstart", pF, !0), window.removeEventListener("blur", UF)
            }
          }
        },
        vF = FF => {
          var LF, EF;
          const {
            draggedInfoRef: VF,
            specialItemRef: UF,
            rerender: ZF
          } = yF.current, pF = VF.current;
          if (!pF || pF.idx !== FF) return !1;
          const uF = ON(xN(), pF, UF.current);
          if (!uF) return !1;
          let HF = 0;
          const rF = (null !== (LF = null === (EF = (0, YF.j)(xN(), FF)) || void 0 === EF ? void 0 : EF.amount) && void 0 !== LF ? LF : 0) - uF.heldBase;
          return NF.current = sN(uF.moves, (LF => {
            if (VF.current !== pF || !yF.current.itemsMoveable) return !1;
            const EF = HF;
            for (const yF of LF) UF = FF, NF = yF.from, AF = yF.amount, JF.gameBridge.send("moveInventoryItem", {
              from: NF,
              to: UF,
              amount: AF
            }) && (HF += yF.amount);
            var UF, NF, AF, CF, GF;
            HF > EF && (pF.amount = (null !== (CF = null === (GF = (0, YF.j)(xN(), FF)) || void 0 === GF ? void 0 : GF.amount) && void 0 !== CF ? CF : uF.heldBase + HF) - rF, TN.add(pF), ZF());
            return HF > EF
          }), CF), HF > 0
        },
        QF = (FF, LF) => !!vF(LF) && (HF.current = FF.pointerId, !0),
        MF = (FF, LF) => {
          var UF;
          const {
            draggedInfoRef: ZF,
            specialItemRef: uF,
            click: rF
          } = yF.current, AF = function(FF) {
            return (0, YF.q)(FF) && void 0 !== FF.pointerId && !(0, YF.y)(FF)
          }(FF);
          if (HF.current = null, NF.current && (dN(FF) || AF)) return void(AF && (HF.current = FF.pointerId));
          if (!dN(FF) && !AF || LF < 0 || VF.current) return EF.current = null, pF.current.forget(), void rF(FF, LF);
          const CF = EF.current;
          EF.current = null;
          const JF = AF && 0 === FF.button ? {
              pointerId: FF.pointerId,
              idx: LF,
              x: FF.clientX,
              y: FF.clientY,
              timeStamp: FF.timeStamp
            } : null,
            GF = null !== JF && pF.current.take(JF);
          JF || pF.current.forget();
          const eF = !AF && 0 === FF.button && (null === CF || void 0 === CF ? void 0 : CF.idx) === LF && FF.timeStamp - CF.timeStamp <= 300,
            MF = ZF.current;
          if (GF && (null === MF || void 0 === MF ? void 0 : MF.idx) === LF && QF(FF, LF)) return;
          if (MF && (AF ? 0 === FF.button : 0 === FF.button || 2 === FF.button) && null !== jN(xN(), MF, LF, uF.current)) return void bF({
            pointerId: FF.pointerId,
            button: FF.button,
            mode: 0 === FF.button ? "even" : "one",
            slots: [LF],
            press: FF,
            touch: AF,
            Xp: eF
          });
          if (eF && vF(LF)) return;
          rF(FF, LF);
          const wF = !MF && (null === (UF = ZF.current) || void 0 === UF ? void 0 : UF.idx) === LF;
          if (!AF && wF && 0 === FF.button && (EF.current = {
              idx: LF,
              timeStamp: FF.timeStamp
            }), JF && wF) {
            if (GF && QF(FF, LF)) return;
            pF.current.tr(JF)
          }
        },
        wF = (0, UF.useRef)(MF);
      wF.current = MF;
      const aF = (0, UF.useCallback)(((FF, LF) => {
        wF.current(FF, LF)
      }), []);
      (0, UF.useEffect)((() => {
        if (!LF) return;
        const FF = pF.current,
          yF = LF => {
            var yF;
            const EF = null === (yF = document.elementFromPoint(LF.clientX, LF.clientY)) || void 0 === yF ? void 0 : yF.closest("[data-inven-idx]");
            FF.lift(LF.pointerId, LF.clientX, LF.clientY, EF ? parseInt(EF.getAttribute("data-inven-idx")) : NaN)
          },
          EF = () => {
            FF.forget()
          };
        return document.addEventListener("pointerup", yF, !0), document.addEventListener("pointercancel", EF, !0), () => {
          document.removeEventListener("pointerup", yF, !0), document.removeEventListener("pointercancel", EF, !0)
        }
      }), [LF]), (0, UF.useEffect)((() => (LF || (AF(), GF(), EF.current = null, pF.current.forget()), () => {
        AF(), GF()
      })), [LF, AF, GF]);
      const RF = (0, UF.useCallback)((() => null !== VF.current || null !== NF.current), []),
        qF = (0, UF.useCallback)((FF => HF.current === FF), []);
      return {
        slotPress: aF,
        spreadPending: RF,
        consumeSpreadRelease: (0, UF.useCallback)((FF => {
          const LF = HF.current === FF;
          return LF && (HF.current = null), LF
        }), []),
        touchPressConsumed: qF
      }
    }

    function Er() {
      return JF.gameBridge.latest("inventory")
    }

    function Vr(FF, LF, yF) {
      return JF.gameBridge.send("removeInventoryItem", {
        slot: FF,
        amount: LF,
        drop: yF
      })
    }

    function Ur(FF) {
      return (0, YF.f)(FF, JF.gameBridge.latest("itemInfo"), JF.gameBridge.latest("stationItems").enchantable)
    }

    function Zr(FF) {
      let {
        show: LF,
        close: yF,
        canCraft: EF,
        variation: VF,
        inventoryItemsMoveable: ZF,
        setCraftFlyAnims: pF
      } = FF;
      (0, OF.i)("itemInfo");
      const [uF, HF] = (0, UF.useState)(null), [NF, rF] = (0, UF.useState)(null), [AF, CF] = (0, UF.useState)(!1), GF = (0, UF.useRef)(null), eF = (0, UF.useRef)(null), bF = (0, UF.useRef)(null), vF = (0, UF.useRef)(null), [QF, MF] = (0, UF.useReducer)((FF => FF + 1), 0), wF = (0, UF.useCallback)((() => {
        LF && MF()
      }), [LF, MF]), aF = (0, UF.useCallback)((() => {
        eF.current = null, hF.current = null, wF()
      }), [wF]), RF = (0, UF.useCallback)(((FF, LF) => {
        pF((yF => yF.map((yF => "ingredient" === yF.kind ? yF : yF.ku === FF ? {
          ...yF,
          ku: LF,
          to: (0, YF.e)(LF)
        } : yF.ku === LF ? {
          ...yF,
          ku: FF,
          to: (0, YF.e)(FF)
        } : yF))))
      }), [pF]), qF = (0, UF.useCallback)(((FF, LF) => {
        const yF = oF.current;
        if (yF.x = FF, yF.y = LF, GF.current) !SF.current.isTouch || SF.current.itemBeingDragged && !hF.current ? (GF.current.style.transform = mN(GF.current, yF.x, yF.y), CF(SF.current.isTouch && !hF.current)) : (GF.current.style.transform = hN(GF.current), CF(!0));
        else if (vF.current) {
          const yF = vF.current;
          let EF = FF + 10,
            VF = LF + 10;
          const UF = yF.offsetWidth,
            ZF = yF.offsetHeight;
          EF + UF > window.innerWidth && (EF = FF - UF - 10), VF + ZF > window.innerHeight && (VF = LF - ZF - 10), EF < 0 && (EF = 0), VF < 0 && (VF = 0), vF.current.style.transform = `translate(${EF}px, ${VF}px)`
        }
      }), []), gF = (0, UF.useCallback)((FF => (LF, yF, EF) => {
        if (HF(LF && void 0 !== FF ? FF : null), LF) {
          if (void 0 === FF && !yF) return void
          function(FF, LF) {
            const yF = new Date;
            console.error(`${yF.getUTCHours()}:${yF.getUTCMinutes()}:${yF.getUTCSeconds()}`, FF, LF, null === LF || void 0 === LF ? void 0 : LF.stack), (0, PN.logError)("warning", `${FF}\n ${LF} "\n" ${null===LF||void 0===LF?void 0:LF.stack}`);
            const EF = FF + LF + (null === LF || void 0 === LF ? void 0 : LF.stack);
            EF in nN || ((0, PN.logError)("error", `${FF}\n ${LF} "\n" ${null===LF||void 0===LF?void 0:LF.stack}`), nN[EF] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== FF) {
            var VF;
            const LF = Er();
            let yF;
            if (yF = FF === jF ? bF.current ? (0, YF.j)(LF, bF.current.idx) : null : (0, YF.j)(LF, FF), !yF) return void rF(null);
            if ((null === (VF = bF.current) || void 0 === VF ? void 0 : VF.idx) === FF) {
              if (0 === (0, YF.c)(yF) - bF.current.amount) return void rF(null)
            }
            rF(Ur(yF))
          } else rF({
            name: yF.name,
            desc: yF.desc,
            fontStyle: "normal"
          })
        } else rF(null);
        EF && setTimeout((() => {
          qF(EF.pageX, EF.pageY)
        }), 0)
      }), [qF]), fF = BN(gF), tF = (0, UF.useCallback)(((FF, LF) => {
        const yF = JF.gameBridge.send("moveInventoryItem", {
          from: eF.current.idx,
          to: FF,
          amount: LF
        });
        return yF ? (eF.current.amount -= LF, eF.current.amount <= 0 && aF()) : console.error("moveInventoryItem failed"), yF
      }), [aF]), XF = (0, UF.useCallback)(((FF, LF) => {
        const yF = bF.current,
          EF = null === yF || void 0 === yF ? void 0 : yF.idx;
        yF && (yF.idx = function(FF, LF, yF) {
          return FF === LF ? yF : FF === yF ? LF : FF
        }(EF, FF, LF));
        const VF = JF.gameBridge.send("swapInventorySlots", {
          a: FF,
          b: LF
        });
        return VF ? RF(FF, LF) : yF && (yF.idx = EF), VF
      }), [RF]), kF = (0, UF.useCallback)(((FF, LF, yF, EF) => {
        const VF = JF.gameBridge.send("quickMoveInventoryItem", {
          slot: yF,
          start: FF,
          end: LF,
          amount: EF
        });
        null !== VF && RF(yF, VF)
      }), [RF]), PF = (0, UF.useCallback)(((FF, LF) => {
        var UF;
        ((FF, LF, yF) => {
          const EF = FF - (yF - RN.b.length);
          return !(!LF || EF < 0 || EF >= RN.b.length) && (0, sF.qb)(LF) !== RN.b[EF]
        })(LF, null === (UF = eF.current) || void 0 === UF ? void 0 : UF.name, Er().player.length) || (DN({
          e: FF,
          idx: LF,
          readInventory: Er,
          itemInfo: JF.gameBridge.latest("itemInfo"),
          draggedInfoRef: eF,
          specialItemRef: bF,
          moveAmtIntoSlot: tF,
          swapSlots: XF,
          moveIntoSlots: kF,
          removeItem: Vr,
          removeDraggedInfoRef: aF,
          close: yF,
          canCraft: EF,
          variation: VF
        }), wF())
      }), [EF, yF, tF, kF, aF, XF, VF, wF]), nF = {
        show: LF,
        draggedInfoRef: eF,
        specialItemRef: bF,
        click: PF,
        itemsMoveable: ZF,
        moveAmtIntoSlot: tF
      }, {
        slotPress: IF,
        spreadPending: DF,
        consumeSpreadRelease: WF,
        touchPressConsumed: KF
      } = yr({
        ...nF,
        rerender: wF
      }), cF = (0, UF.useRef)(0), mF = (0, UF.useRef)(null), hF = (0, UF.useRef)(null), zF = (0, UF.useRef)(null), BF = (0, UF.useRef)(new Set), oF = (0, UF.useRef)({
        x: 0,
        y: 0
      }), SF = (0, UF.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), lF = (0, UF.useCallback)((() => (zF.current = null, SF.current.itemBeingDragged = !1, clearTimeout(mF.current), !!hF.current && (hF.current = null, wF(), !0))), [wF]);
      (0, UF.useEffect)((() => {
        lF(), BF.current.clear()
      }), [LF]);
      const xF = FF => void 0 !== FF && (BF.current.has(FF) || null !== zF.current && FF !== zF.current),
        TF = FF => {
          SF.current.isTouch = (0, YF.q)(FF)
        },
        iF = BN((0, UF.useCallback)((FF => LF => {
          const EF = (0, YF.q)(LF);
          if (EF || qF(LF.pageX, LF.pageY), ZF)
            if (xF(LF.pointerId)) void 0 !== LF.pointerId && BF.current.add(LF.pointerId);
            else {
              if (TF(LF), EF) {
                cF.current = LF.timeStamp, SF.current.itemBeingDragged = !0, zF.current = LF.pointerId;
                const yF = (0, YF.j)(Er(), FF);
                if (yF && yF.amount && yF.amount > 0) {
                  const yF = LF.pageX,
                    EF = LF.pageY,
                    VF = oF.current.x,
                    UF = oF.current.y;
                  clearTimeout(mF.current), mF.current = setTimeout((() => {
                    if (eF.current && eF.current.idx === FF && (Math.abs(yF - oF.current.x) < 20 && Math.abs(EF - oF.current.y) < 20 || VF === oF.current.x && UF === oF.current.y) && SF.current.itemBeingDragged && !DF() && !KF(LF.pointerId)) {
                      const FF = Er(),
                        yF = FF.creative && !FF.chest && eF.current.idx >= bH.g.numInvenSlots && null !== (0, YF.j)(FF, eF.current.idx).amount ? bH.g.maxItemStackSize : eF.current.amount;
                      hF.current = {
                        initTouchX: LF.pageX,
                        initTouchY: LF.pageY,
                        maxAmount: yF
                      }, eF.current.amount = Math.ceil(eF.current.amount / 2), GF.current.style.transform = hN(GF.current), CF(!0), wF()
                    }
                  }), 500)
                }
              }
              IF(LF, FF)
            }
          else - 1 === FF && (0, YF.n)(LF) && yF()
        }), [qF, PF, IF, DF, KF, ZF, yF, wF])),
        dF = BN((0, UF.useCallback)((FF => FF => {
          if (xF(FF.pointerId)) return;
          const LF = (0, YF.q)(FF);
          if (TF(FF), lF()) return;
          const yF = LF && WF(FF.pointerId);
          if (LF && !yF && ZF && eF.current && FF.timeStamp - cF.current > 150) {
            const LF = function(FF, LF, yF) {
              var EF;
              const VF = FF.elementFromPoint(LF, yF);
              return null !== VF && VF.classList.contains(LN) ? null !== (EF = FF.elementsFromPoint(LF, yF).find((FF => !FF.classList.contains(LN)))) && void 0 !== EF ? EF : null : VF
            }(document, FF.clientX, FF.clientY);
            if (null !== LF) {
              const yF = LF.getAttribute("data-inven-idx");
              null !== yF ? PF(FF, parseInt(yF)) : LF.classList.contains("InventoryBackgroundScreen") && PF(FF, -1)
            }
          }
          qF(FF.pageX, FF.pageY)
        }), [qF, PF, lF, WF, ZF]));
      (0, UF.useEffect)((() => {
        let FF;
        const yF = ["pointerup", "pointercancel"],
          EF = FF => {
            BF.current.has(FF.pointerId) ? setTimeout((() => {
              BF.current.delete(FF.pointerId)
            }), 0) : FF.pointerId === zF.current && setTimeout((() => {
              zF.current === FF.pointerId && lF()
            }), 0)
          };
        if (LF) {
          for (const FF of yF) document.addEventListener(FF, EF, !0);
          if (!SF.current.isTouch) {
            const FF = oF.current;
            qF(FF.x, FF.y)
          }
          FF = FF => {
            FF.preventDefault(), xF(FF.pointerId) || (TF(FF), qF(FF.pageX, FF.pageY), hF.current && FF.pointerId === zF.current && (FF => {
              if (!eF.current) return hF.current = null, void wF();
              const {
                initTouchX: LF,
                maxAmount: yF
              } = hF.current, EF = (FF.pageX - LF) * hF.current.maxAmount / 160, VF = Math.ceil(yF / 2) + Math.ceil(EF);
              eF.current.amount = Math.min(yF, Math.max(1, VF)), wF()
            })(FF))
          }, document.addEventListener("pointermove", FF, !0)
        }
        return () => {
          document.removeEventListener("pointermove", FF, !0);
          for (const FF of yF) document.removeEventListener(FF, EF, !0)
        }
      }));
      const FL = (0, UF.useCallback)((() => {
          const FF = eF.current;
          if (FF) {
            const LF = iN(FF, (0, YF.j)(Er(), FF.idx), bF.current);
            null === LF ? aF() : FF.amount = LF
          }
        }), [aF]),
        LL = (0, UF.useCallback)((() => {
          const FF = eF.current;
          if (FF) {
            const LF = (0, YF.j)(Er(), FF.idx);
            zN(FF, LF) && (FF.attributes = LF.attributes)
          }
        }), []);
      return {
        draggedDomRef: GF,
        draggedInfoRef: eF,
        specialItemRef: bF,
        hoverInfoDomRef: vF,
        longHoldSplitInfoRef: hF,
        currHoveredIdx: uF,
        currHoveredDisplayInfo: NF,
        displayDraggedItemName: AF,
        forceRerenderIfVisible: wF,
        removeDraggedInfoRef: aF,
        checkDraggedItemConsistencyWithInven: FL,
        refreshDraggedAttributes: LL,
        swapSlots: XF,
        getPointerDownForIdx: iF,
        getPointerUpForIdx: dF,
        getSetHovering: fF,
        setCurrHoveredDisplayInfo: rF,
        moveFollowerTo: qF
      }
    }
    class pr {
      constructor(FF) {
        this.snapshot = [], this.newSlots = new Set, this.update(FF, !1)
      }
      update(FF, LF) {
        const yF = FF.map((FF => {
          var LF;
          return FF ? {
            name: FF.name,
            amount: null !== (LF = FF.amount) && void 0 !== LF ? LF : 1
          } : null
        }));
        yF.forEach(((FF, yF) => {
          const EF = this.snapshot[yF],
            VF = (null === FF || void 0 === FF ? void 0 : FF.name) !== (null === EF || void 0 === EF ? void 0 : EF.name);
          (!FF || VF || FF.amount < EF.amount) && this.newSlots.delete(yF), LF && FF && (VF || FF.amount > EF.amount) && this.newSlots.add(yF)
        })), this.snapshot = yF
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(FF) {
        return this.newSlots.has(FF)
      }
    }
    const ur = (FF, LF, yF) => ({
        button: LF,
        shiftKey: yF,
        pageX: FF.clientX,
        pageY: FF.clientY,
        clientX: FF.clientX,
        clientY: FF.clientY,
        pointerType: "mouse"
      }),
      Hr = FF => {
        const LF = (0, UF.useRef)(FF);
        LF.current = FF, (0, UF.useEffect)((() => {
          if (!FF.show) return;
          const yF = (FF, yF, EF, VF) => {
              const {
                getPointerDownForIdx: UF,
                getPointerUpForIdx: ZF
              } = LF.current;
              UF(FF)(ur(yF, EF, VF)), ZF(FF)(ur(yF, EF, VF))
            },
            EF = {
              primary: (FF, LF) => {
                yF(FF, LF, 0, !1)
              },
              secondary: (FF, LF) => {
                yF(FF, LF, 2, !1)
              },
              quickMove: (FF, LF) => {
                yF(FF, LF, 0, !0)
              },
              dropHeld: (FF, yF) => {
                LF.current.getPointerDownForIdx(-1)(ur(yF, FF ? 0 : 2, !1))
              },
              dropSlot: (FF, yF) => {
                LF.current.dropFromIdx(FF, yF)
              },
              swapWithHotbar: (FF, yF) => {
                LF.current.swapWithHotbar(FF, yF)
              },
              cancel: () => {
                LF.current.removeDraggedInfoRef()
              },
              isHolding: () => !!LF.current.draggedInfoRef.current,
              hasItemAt: FF => {
                const {
                  draggedInfoRef: yF,
                  specialItemRef: EF
                } = LF.current;
                if (FF === jF) return !!EF.current;
                const VF = (0, YF.j)(JF.gameBridge.latest("inventory"), FF);
                return !!VF && ((FF, LF, yF) => iF(LF, yF.map((LF => TF(LF, FF)))))(FF, (0, YF.c)(VF), [yF.current, EF.current]).shown
              },
              hover: (FF, yF) => {
                const {
                  moveFollowerTo: EF,
                  getSetHovering: VF
                } = LF.current;
                EF(yF.clientX, yF.clientY), VF(null !== FF && void 0 !== FF ? FF : void 0)(null !== FF, void 0, {
                  pageX: yF.clientX,
                  pageY: yF.clientY
                })
              },
              moveTo: FF => {
                LF.current.moveFollowerTo(FF.clientX, FF.clientY)
              },
              close: () => {
                LF.current.close()
              }
            };
          return (0, pH.n)(EF)
        }), [FF.show])
      };

    function Nr(FF, LF) {
      return !!FF.chest && !!(0, YF.j)(FF, LF) && lN(FF, LF)
    }

    function rr(FF, LF, yF) {
      const EF = FF.chest,
        VF = (0, YF.j)(FF, LF);
      if (!EF || !VF || !Nr(FF, LF)) return null;
      if (yF) {
        const [yF, EF] = (0, YF.v)(FF, LF);
        return {
          kind: "push",
          slot: LF,
          start: yF,
          end: EF,
          amount: null === VF.amount ? null : 1
        }
      }
      if (null === VF.amount || VF.amount >= bH.g.maxItemStackSize || (0, eN.d)(EF.type)) return null;
      const UF = FF.player.length,
        ZF = LF < UF ? (pF = UF, (bN(uF = EF.numSlots) ? vN(uF) : Array.from({
          length: uF
        }, ((FF, LF) => LF))).reverse().map((FF => pF + FF))) : function(FF) {
          const LF = FF - RN.b.length,
            yF = [];
          for (let EF = 9; EF >= 0; EF--) yF.push(EF);
          for (let EF = 10; EF < LF; EF++) yF.push(EF);
          return yF
        }(UF);
      var pF, uF;
      const HF = ZF.find((LF => {
        const yF = (0, YF.j)(FF, LF);
        return null !== yF && null !== yF.amount && yF.amount > 0 && IN(yF, VF)
      }));
      return void 0 === HF ? null : {
        kind: "pull",
        from: HF,
        to: LF
      }
    }
    class Ar {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(FF, LF, yF, EF) {
        if (0 === FF) return 0;
        const VF = FF > 0 ? 1 : -1;
        let UF = null;
        const ZF = Math.abs(FF) >= 1;
        return 1 === LF && ZF ? (this.notchLines = Math.min(this.notchLines, Math.abs(FF)), UF = Math.abs(FF) / this.notchLines) : 0 !== LF && 1 !== LF && ZF ? UF = Math.abs(FF) : 0 === LF && yF && yF % 120 === 0 && yF !== -3 * FF && (UF = Math.abs(yF) / 120), null !== UF ? VF * Math.min(10, Math.max(1, Math.round(UF))) : EF - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = EF, VF)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function Cr(FF) {
      return "push" === FF.kind ? null !== JF.gameBridge.send("quickMoveInventoryItem", {
        slot: FF.slot,
        start: FF.start,
        end: FF.end,
        amount: FF.amount
      }) : JF.gameBridge.send("moveInventoryItem", {
        from: FF.from,
        to: FF.to,
        amount: 1
      })
    }

    function Jr(FF) {
      let {
        show: LF,
        itemsMoveable: yF,
        draggedInfoRef: EF,
        specialItemRef: VF
      } = FF;
      const ZF = (0, UF.useRef)(null);
      (0, UF.useEffect)((() => {
        if (!LF || !yF) return;
        ZF.current ??= new Ar;
        const FF = ZF.current,
          UF = LF => {
            if (LF.shiftKey || LF.ctrlKey || LF.altKey || LF.metaKey || (0, DH.t)(LF)) return;
            const yF = function(FF) {
              const LF = FF instanceof Element ? FF.closest("[data-inven-idx]") : null;
              return LF ? Number(LF.getAttribute("data-inven-idx")) : null
            }(LF.target);
            if (null === yF || !Nr(JF.gameBridge.latest("inventory"), yF) || EF.current || VF.current) return void FF.reset();
            const UF = LF.deltaMode;
            if (0 === LF.deltaY) return;
            LF.preventDefault();
            const ZF = LF.wheelDeltaY,
              pF = FF.take(LF.deltaY, UF, ZF, LF.timeStamp);
            for (let FF = 0; FF < Math.abs(pF); FF++) {
              const FF = rr(JF.gameBridge.latest("inventory"), yF, pF > 0);
              if (!FF || !Cr(FF)) break
            }
          };
        return window.addEventListener("wheel", UF, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", UF, {
            capture: !0
          })
        }
      }), [LF, yF, EF, VF])
    }
    var Gr = yF(39362),
      er = yF(4598),
      br = yF(39377),
      vr = yF(41591),
      Qr = yF(6440),
      Mr = yF(39350);
    new URLSearchParams(window.location.search);
    const wr = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var ar = yF(42573);
    var Rr = yF(1616),
      qr = yF(41740);
    let gr = 0;

    function fr(FF, LF) {
      (0, UF.useEffect)((() => FF ? function(FF) {
        const LF = performance.now(),
          yF = (0, vr.f)();
        let EF = !1;
        const VF = () => {
            var VF;
            if (EF) return;
            EF = !0, document.removeEventListener("visibilitychange", UF);
            const ZF = yF(),
              pF = performance.now() - LF;
            if (pF < 1e3 || gr >= 10) return;
            gr++;
            const uF = pF / 1e3;
            (0, Rr.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * uF) / 10,
              draws: ZF.draws,
              draws_per_s: Math.round(ZF.draws / uF * 10) / 10,
              draw_ms: 0 === ZF.draws ? 0 : Math.round(ZF.costMs / ZF.draws * 100) / 100,
              draw_max_ms: Math.round(100 * ZF.maxMs) / 100,
              main_ms_per_s: Math.round(ZF.costMs / uF * 10) / 10
            }, {
              mode: FF,
              backend: null !== (VF = (0, qr.N)()) && void 0 !== VF ? VF : "none",
              cost: "pass"
            })
          },
          UF = () => {
            "hidden" === document.visibilityState && VF()
          };
        return document.addEventListener("visibilitychange", UF), VF
      }(LF) : void 0), [FF, LF])
    }
    var tr = yF(4474);
    const Xr = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${GL.c}`,
      kr = ".EffectInfosWrapper, .ChatIcons",
      Pr = {
        height: 0,
        top: 0
      };

    function nr(FF) {
      let {
        show: LF
      } = FF;
      const yF = (0, UF.useRef)(null),
        {
          isTouchScreen: EF
        } = (0, QF.k)(["isTouchScreen"]),
        {
          height: VF,
          top: ZF
        } = function(FF, LF, yF) {
          const [EF, VF] = (0, UF.useState)(Pr), ZF = (0, UF.useCallback)((FF => {
            (0, ty.flushSync)((() => {
              VF((LF => LF.height === FF.height && LF.top === FF.top ? LF : FF))
            }))
          }), []);
          return (0, UF.useLayoutEffect)((() => {
            var EF;
            const VF = null === (EF = FF.current) || void 0 === EF ? void 0 : EF.parentElement,
              UF = null === VF || void 0 === VF ? void 0 : VF.querySelector(".InvenBody"),
              pF = null === VF || void 0 === VF ? void 0 : VF.closest(".EntireInventoryWrapper");
            if (!VF || !(UF instanceof HTMLElement) || !(pF instanceof HTMLElement)) return;
            const uF = () => {
                if ("column" === getComputedStyle(UF).flexDirection) return void ZF(Pr);
                const FF = VF.getBoundingClientRect().left,
                  LF = UF.getBoundingClientRect(),
                  EF = pF.getBoundingClientRect().left + (parseFloat(getComputedStyle(pF).paddingLeft) || 0),
                  uF = yF ? function() {
                    const FF = document.querySelector(".InGameHeaderAndChat");
                    if (!(FF instanceof HTMLElement) || null === FF.querySelector(".Chat")) return null;
                    const LF = FF.getBoundingClientRect();
                    if (0 === LF.width) return null;
                    const yF = parseFloat(getComputedStyle(FF).maxHeight),
                      EF = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      VF = Number.isFinite(yF) ? yF : Math.min(22 * EF, .4 * window.innerHeight);
                    return {
                      floor: LF.top + VF,
                      right: LF.right
                    }
                  }() : null,
                  HF = VF.getBoundingClientRect().top,
                  NF = yF => {
                    const EF = FF - Mr.i - yF * Qr.b,
                      VF = null !== uF && uF.right > EF ? uF.floor : -1 / 0,
                      UF = Math.ceil(Math.max(LF.top + (LF.height - yF * (1 - Mr.e)) / 2, VF) - HF);
                    return {
                      top: UF,
                      height: Math.min(yF, Math.floor((LF.bottom - HF - UF) / (1 - Mr.e)))
                    }
                  },
                  rF = (0, Mr.v)(FF - EF, LF.height);
                if (0 === rF) return void ZF(Pr);
                const AF = LF.top + (LF.height - rF * (1 - Mr.e)) / 2,
                  CF = null !== uF && uF.floor > AF ? LF.bottom : AF + rF * (1 - Mr.e);
                let JF = EF;
                for (const yF of document.querySelectorAll(Xr)) {
                  const LF = yF.getBoundingClientRect();
                  LF.width > 0 && LF.height > 0 && LF.left < FF && LF.top < CF && LF.bottom > AF && "visible" === getComputedStyle(yF).visibility && (JF = Math.max(JF, LF.right))
                }
                const GF = (0, Mr.v)(FF - JF, LF.height);
                let eF = NF(GF);
                if (null !== uF) {
                  const LF = NF(Math.min(GF, Math.floor((FF - Mr.i - uF.right) / Qr.b)));
                  eF = LF.height >= eF.height ? LF : eF
                }
                ZF(eF.height < Mr.l ? Pr : eF)
              },
              HF = new ResizeObserver(uF);
            HF.observe(VF), HF.observe(UF), HF.observe(pF);
            for (const FF of document.querySelectorAll(kr)) HF.observe(FF);
            const NF = document.querySelector(".TopLeftElements");
            LF && yF && null !== NF && HF.observe(NF);
            const rF = new MutationObserver(uF),
              AF = document.querySelector(".InGameUi");
            return null !== AF && rF.observe(AF, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              HF.disconnect(), rF.disconnect()
            }
          }), [FF, LF, yF, ZF]), EF
        }(yF, LF, !EF),
        uF = VF > 0,
        HF = LF && uF,
        [NF, AF] = (0, UF.useState)((() => (0, Mr.o)(Ir(JF.gameBridge.latest("inventory").player)))),
        {
          rig: CF,
          warmed: GF,
          wornNow: bF
        } = function(FF, LF, yF, EF) {
          var VF;
          const ZF = (0, UF.useRef)(null),
            [pF, uF] = (0, UF.useState)(!1),
            [HF, NF] = (0, UF.useState)(!1),
            rF = (0, eF.l)(),
            {
              userContext: AF
            } = (0, BV.e)(),
            CF = (0, OF.f)("players", (FF => {
              var LF, yF;
              const EF = null === FF.localId ? null : null !== (LF = null === (yF = FF.byId[FF.localId]) || void 0 === yF ? void 0 : yF.cosmetics) && void 0 !== LF ? LF : null;
              return null === EF ? null : JSON.stringify(EF)
            })),
            GF = (0, UF.useMemo)((() => ({
              ...null === CF ? AF.getPlayerCosmetics() : JSON.parse(CF),
              ...wr.wear
            })), [CF, AF]),
            bF = (0, UF.useRef)(GF),
            vF = (0, UF.useRef)(new Map),
            QF = (0, UF.useCallback)((() => {
              const FF = ZF.current;
              if (null !== FF)
                for (const yF of LH.r) {
                  var LF;
                  const EF = null !== (LF = bF.current[yF]) && void 0 !== LF ? LF : (0, er.c)(yF);
                  vF.current.get(yF) !== EF && (vF.current.set(yF, EF), FF.setCosmetic(yF, EF))
                }
            }), []);
          (0, UF.useEffect)((() => {
            if (!HF && yF) {
              if (!LF) return rF.whenShown((() => function(FF) {
                let LF, yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ar.d,
                  EF = 0,
                  VF = 0;
                const UF = () => {
                  const ZF = yF();
                  null !== ZF ? (VF ||= performance.now() + 9e4, EF = ZF ? EF + 1 : 0, EF >= 4 || performance.now() >= VF ? FF() : LF = setTimeout(UF, 500)) : 0 === VF && FF()
                };
                return LF = setTimeout(UF, 6e3), () => {
                  clearTimeout(LF)
                }
              }((() => {
                NF(!0)
              }))));
              NF(!0)
            }
          }), [HF, yF, LF, rF]), (0, UF.useEffect)((() => {
            const LF = FF.current;
            if (!HF || null === LF) return;
            const yF = br.g.openCharacter(LF, "player");
            ZF.current = yF, yF.setStill(!0), vF.current.clear(), QF(), yF.setArmour(Ir(JF.gameBridge.latest("inventory").player));
            const EF = (0, vr.k)();
            let VF = !1;
            const UF = yF.ready.then((() => {
              if (!VF) return Promise.all(LH.r.map((FF => yF.untilDrawn(FF))))
            }));
            let pF;
            const NF = new Promise((FF => {
              pF = setTimeout(FF, 1e4)
            }));
            return Promise.race([UF, NF]).catch((FF => {
              console.warn("[inventory-character] the character couldn't draw", FF)
            })).finally((() => {
              EF(), VF || uF(!0)
            })), () => {
              VF = !0, clearTimeout(pF), EF(), ZF.current = null, yF.close()
            }
          }), [HF, FF, QF]), (0, UF.useEffect)((() => {
            bF.current = GF;
            const FF = ZF.current;
            if (null === FF) return;
            if (QF(), !LF) return void FF.setParked(pF);
            let yF = requestAnimationFrame((() => {
              yF = requestAnimationFrame((() => {
                FF.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(yF)
            }
          }), [LF, pF, GF, QF]);
          const MF = null !== (VF = wr.fps) && void 0 !== VF ? VF : Mr.b,
            wF = "still" === MF ? null : MF,
            aF = (0, Mr.x)(EF, (0, Mr.B)(GF), null === wF),
            RF = "still" !== aF;
          return (0, UF.useEffect)((() => {
            const FF = ZF.current;
            if (!HF || null === FF || !RF || null === wF) return;
            FF.setStill(!1);
            const yF = LF && wF > 0 ? (0, vr.k)(wF, {
              costAware: wr.costAware
            }) : void 0;
            return () => {
              null === yF || void 0 === yF || yF(), FF.setStill(!0)
            }
          }), [HF, LF, RF, wF]), fr(HF && LF, aF), (0, UF.useEffect)((() => {
            const LF = FF.current;
            if (!HF || null === LF) return;
            const yF = new ResizeObserver((FF => {
              let [LF] = FF;
              const {
                width: yF,
                height: EF
              } = LF.contentRect;
              var VF;
              yF > 0 && EF > 0 && (null === (VF = ZF.current) || void 0 === VF || VF.resize(yF, EF))
            }));
            return yF.observe(LF), () => {
              yF.disconnect()
            }
          }), [HF, FF]), {
            rig: ZF,
            warmed: pF,
            wornNow: GF
          }
        }(yF, HF, uF, NF),
        vF = HF && !GF;
      (0, OF.c)("inventory", (FF => {
        var LF;
        let {
          player: yF
        } = FF;
        const EF = Ir(yF);
        null === (LF = CF.current) || void 0 === LF || LF.setArmour(EF), AF((0, Mr.o)(EF))
      }));
      const MF = Math.round(VF * Qr.b);
      return (0, rF.jsx)("div", {
        ref: yF,
        className: pF()("InventoryCharacter", {
          InventoryCharacterHidden: !HF,
          InventoryCharacterLoading: vF
        }),
        style: {
          height: VF,
          width: MF,
          right: `calc(100% + ${Mr.i}px)`,
          top: ZF
        },
        "aria-hidden": !0,
        children: vF && (0, rF.jsx)(tr.d, {
          outfit: bF
        })
      })
    }

    function Ir(FF) {
      var LF;
      return null !== (LF = function(FF) {
        const LF = wr.armour;
        return null === LF ? null : Uint32Array.from(RN.b, (yF => {
          const EF = FF(`${LF.material} ${yF}`);
          return void 0 === EF ? 0 : EF | LF.tier << 16
        }))
      }(EZ.e)) && void 0 !== LF ? LF : (0, Mr.r)(FF, EZ.e)
    }
    const Dr = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      Wr = Dr || "beside" === bp.e.inventory_character_v1;
    const Kr = (0, UF.memo)((function(FF) {
      var LF;
      let {
        show: yF,
        onOpen: EF,
        onClose: VF,
        variation: ZF
      } = FF;
      const uF = (0, UF.useRef)(null),
        NF = (0, UF.useRef)(null),
        AF = function(FF) {
          const [LF, yF] = (0, UF.useState)(!0), [EF, VF] = (0, UF.useState)(!1), ZF = (0, UF.useRef)(null), pF = (0, UF.useRef)(null), uF = (0, MF.j)("_shield"), HF = (0, UF.useRef)(null), NF = (0, MF.j)("_health"), rF = (0, UF.useRef)(null);

          function AF(FF) {
            const LF = Date.now() + FF;
            LF < pF.current || (yF(!1), clearTimeout(ZF.current), pF.current = LF, ZF.current = setTimeout((() => {
              yF(!0)
            }), FF))
          }
          return (0, UF.useEffect)((() => {
            AF(CH);
            const FF = rH.b.subscribe("requestingPlayVideoAd", (() => {
              AF(CH)
            }));
            return () => {
              clearTimeout(ZF.current), rH.b.unsubscribe(FF)
            }
          }), []), (0, UF.useEffect)((() => {
            (HF.current > uF || rF.current > NF) && AF(6e4), HF.current = uF, rF.current = NF
          }), [uF, NF]), (0, UF.useEffect)((() => {
            let LF = null;
            return FF ? LF = setTimeout((() => {
              VF(!0)
            }), 250) : VF(!1), () => {
              clearTimeout(LF)
            }
          }), [FF]), LF && EF
        }(yF);
      (0, HF.g)(ZH.d, null);
      const CF = (0, ZH.i)(),
        GF = CF.some((FF => FF.panel)),
        {
          userContext: bF
        } = (0, BV.e)(),
        vF = (0, OF.f)("inventory", (FF => {
          const LF = FF.chest;
          return null !== LF && (bN(LF.numSlots) || wN(LF, bF.whamm))
        })),
        wF = (0, Gr.e)(yF),
        aF = (0, HH.b)(yF && wF),
        RF = (0, Gr.e)(yF);
      (0, UF.useEffect)((() => {
        yF && (Dr || (0, bp.o)("inventory_character_v1"))
      }), [yF]);
      const [qF, gF] = (0, UF.useState)([]), fF = (0, UF.useCallback)((FF => {
        gF((LF => LF.filter((LF => LF.id !== FF))))
      }), []), tF = (0, UF.useRef)(null), XF = (0, UF.useRef)(0), kF = (0, UF.useCallback)((() => {
        tF.current && (XF.current = tF.current.scrollTop), VF()
      }), [VF]), PF = (0, oF.i)(), nF = (0, MF.j)("inventoryItemsMoveable") && !PF, IF = (0, MF.j)("canCraft"), {
        clientEscMenuOptions: DF
      } = (0, QF.k)(["clientEscMenuOptions"]), WF = (0, UF.useRef)(null);
      WF.current || (WF.current = new pr(JF.gameBridge.latest("inventory").player));
      const KF = WF.current,
        {
          draggedDomRef: cF,
          draggedInfoRef: mF,
          specialItemRef: hF,
          hoverInfoDomRef: zF,
          longHoldSplitInfoRef: BF,
          currHoveredIdx: SF,
          currHoveredDisplayInfo: lF,
          displayDraggedItemName: xF,
          forceRerenderIfVisible: TF,
          removeDraggedInfoRef: iF,
          checkDraggedItemConsistencyWithInven: dF,
          refreshDraggedAttributes: FL,
          swapSlots: LL,
          getPointerDownForIdx: yL,
          getPointerUpForIdx: EL,
          getSetHovering: VL,
          setCurrHoveredDisplayInfo: UL,
          moveFollowerTo: pL
        } = Zr({
          show: yF,
          close: kF,
          canCraft: IF,
          variation: ZF,
          inventoryItemsMoveable: nF,
          setCraftFlyAnims: gF
        });
      (0, UF.useEffect)((() => {
        const FF = !yF && null !== JF.gameBridge.latest("inventory").chest;
        if (FF && JF.gameBridge.send("closeChest", null), yF || (KF.clearMarks(), VL(null)(!1)), FF) {
          NH.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [yF]), (0, OF.c)("chestToggled", (FF => {
        if (FF ? EF() : yF && kF(), FF) {
          NH.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const HL = (0, eF.l)(),
        NL = (0, UF.useRef)(!1);
      (0, OF.c)("inventory", (FF => {
        let {
          player: LF
        } = FF;
        const EF = (0, oF.b)();
        var VF, UF, ZF;
        (EF && !NL.current && KF.clearMarks(), KF.update(LF, !yF && HL.shown && !EF && !NL.current), NL.current = EF, hF.current) && (hF.current = (UF = hF.current, ZF = null !== (VF = LF[hF.current.idx]) && void 0 !== VF ? VF : null, zN(UF, ZF) ? (UF.attributes = ZF.attributes, null !== ZF.amount && UF.amount > ZF.amount && (UF.amount = ZF.amount), UF) : null));
        FL(), null !== SF && VL(SF)(!0), TF()
      })), (0, UF.useEffect)((() => (JF.gameBridge.send("setInventoryOpen", yF), () => {
        JF.gameBridge.send("setInventoryOpen", !1)
      })), [yF]);
      const rL = (FF, LF) => {
        if (PF) return;
        if (FF === jF) return void(FF => {
          const LF = hF.current;
          if (!LF || null === (0, YF.j)(JF.gameBridge.latest("inventory"), LF.idx)) return;
          const yF = FF ? Math.max(LF.amount, 1) : 1,
            EF = LF.amount - yF;
          if (!JF.gameBridge.send("removeInventoryItem", {
              slot: LF.idx,
              amount: yF,
              drop: !0
            })) return;
          const VF = hF.current;
          VF && (VF.amount = Math.min(VF.amount, EF), VF.amount <= 0 && (hF.current = null)), TF()
        })(LF);
        const yF = null === FF ? null : (0, YF.j)(JF.gameBridge.latest("inventory"), FF);
        if (null !== yF) {
          var EF, VF, UF;
          const ZF = LF && null !== (EF = yF.amount) && void 0 !== EF ? EF : 1;
          JF.gameBridge.send("removeInventoryItem", {
            slot: FF,
            amount: ZF,
            drop: !0
          }), FF === (null === (VF = mF.current) || void 0 === VF ? void 0 : VF.idx) && (mF.current.amount -= ZF, mF.current.amount <= 0 && iF(), TF()), FF === (null === (UF = hF.current) || void 0 === UF ? void 0 : UF.idx) && (hF.current = null, TF())
        }
      };
      (0, OF.c)("inventoryDropRequested", (FF => {
        yF && SF !== jF && rL(SF, FF)
      }));
      const AL = (FF, LF) => {
        if (!nF) return;
        let yF = LF;
        if (LF === jF) {
          if (!hF.current) return;
          yF = hF.current.idx
        }
        const EF = LL(FF, yF);
        if (EF && mF.current && (mF.current.idx === yF ? mF.current.idx = FF : mF.current.idx === FF && (mF.current.idx = yF)), EF && LF === jF) {
          const FF = (0, YF.j)(JF.gameBridge.latest("inventory"), yF);
          hF.current = FF ? {
            idx: yF,
            name: FF.name,
            attributes: FF.attributes,
            amount: (0, YF.c)(FF)
          } : null
        }
        TF()
      };
      (0, OF.c)("numberKeyPressed", (FF => {
        null !== SF && yF && AL(FF - 1, SF)
      })), (0, UF.useEffect)((() => {
        yF || (hF.current = null, iF(), UL(null))
      }), [yF, iF, UL, hF]), (0, UF.useEffect)((() => {
        PF && (hF.current = null, iF())
      }), [PF, iF, hF]);
      const CL = hF.current;
      (0, UF.useEffect)((() => {
        SF === jF && VL(jF)(!0)
      }), [CL, SF, VL]);
      const JL = () => {
        dF(), FL(), TF()
      };
      (0, OF.c)("chestRefreshed", JL), (0, OF.c)("inventorySynced", JL);
      const [GL, eL] = (0, UF.useState)(new Map), bL = null !== (LF = GL.get(ZF)) && void 0 !== LF ? LF : null, vL = (FF, LF) => {
        eL((yF => {
          const EF = yF.get(FF);
          return EF && EF.name === LF.name && EF.YZ === LF.YZ ? yF : new Map(yF).set(FF, LF)
        }))
      };
      (0, HF.f)("craftingRecipesEdited", (() => {
        TF()
      })), (0, HF.f)(hH.c, (FF => {
        let {
          variation: LF,
          itemName: yF
        } = FF;
        vL(LF, {
          name: yF,
          YZ: 0
        })
      }));
      const [QL, ML] = (0, UF.useState)(null), [wL, aL] = (0, UF.useState)(null);
      (0, OF.c)("enchantingTableOpened", (FF => {
        let {
          position: LF,
          blockName: yF
        } = FF;
        ML(LF), aL(yF)
      }));
      const [RL, qL] = (0, UF.useState)(""), [gL, fL] = (0, UF.useState)(null);
      (0, UF.useEffect)((() => {
        yF && tF.current && (tF.current.scrollTop = XF.current)
      }), [yF]);
      return Jr({
        show: yF,
        itemsMoveable: nF,
        draggedInfoRef: mF,
        specialItemRef: hF
      }), Hr({
        show: yF,
        close: kF,
        draggedInfoRef: mF,
        specialItemRef: hF,
        getPointerDownForIdx: yL,
        getPointerUpForIdx: EL,
        getSetHovering: VL,
        moveFollowerTo: pL,
        removeDraggedInfoRef: iF,
        dropFromIdx: rL,
        swapWithHotbar: AL
      }), (0, UF.useEffect)((() => {
        WL({
          draggedInfo: mF.current,
          specialItemInfo: hF.current,
          setHovered: VL,
          pointerDown: yL,
          pointerUp: EL,
          variation: IF ? ZF : void 0,
          craftFlyAnims: qF
        })
      })), (0, UF.useEffect)((() => KL), []), (0, rF.jsxs)(fV.c, {
        show: yF,
        style: {
          touchAction: yF ? "none" : void 0
        },
        children: [mF.current && (0, rF.jsx)(JH, {
          draggedInfo: mF.current,
          toAddRef: cF
        }), mF.current && xF && (0, rF.jsx)(GH, {
          className: "DraggedInvenItemName",
          displayInfo: Ur(mF.current),
          domRef: null
        }), !mF.current && lF && (0, rF.jsx)(GH, {
          displayInfo: lF,
          domRef: zF
        }), BF.current && mF.current && (0, rF.jsx)(eH, {
          info: BF.current,
          draggedInfo: mF.current
        }), qF.map((FF => (0, rF.jsx)(uL, {
          anim: FF,
          onComplete: fF
        }, FF.id))), (0, rF.jsx)(MV.c, {
          show: yF,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: kF,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: yL(-1),
          pointerUp: EL(-1),
          doGameplayStartStopOnShow: !0
        }), wF && (0, rF.jsxs)("div", {
          ref: aF,
          className: "EntireInventoryWrapper",
          children: [(0, rF.jsx)("div", {
            ref: uF,
            className: "InventoryAdOuter",
            children: (0, xV.n)() && (0, rF.jsx)(RV.c, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: uF
              },
              verticalAlign: "start",
              showing: yF && AF,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, rF.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, rF.jsxs)("div", {
              className: pF()("Inventory", {
                WithGameButtons: CF.length > 0,
                WithPanelButtons: GF,
                WideChestOpen: vF
              }),
              children: [(0, rF.jsx)("div", {
                className: "InventoryFiller"
              }), (0, rF.jsx)(uH, {
                show: yF,
                buttons: CF
              }), (0, rF.jsxs)("div", {
                className: "InvenBody",
                children: [(0, rF.jsx)(aN, {
                  variation: ZF,
                  canCraft: IF,
                  show: yF,
                  creativeMounted: RF,
                  specialItemRef: hF,
                  draggedInfo: mF.current,
                  getSetHovering: VL,
                  getPointerDownForIdx: yL,
                  getPointerUpForIdx: EL,
                  enchantingTablePosition: QL,
                  enchantingTableBlockName: wL,
                  selectedCraftable: bL,
                  dispatchSelectedCraftable: FF => {
                    vL(ZF, FF)
                  },
                  creativeScrollDiv: tF,
                  creativeSearchVal: RL,
                  setCreativeSearchVal: qL,
                  creativeCategory: gL,
                  setCreativeCategory: fL,
                  onCraft: function(FF, LF) {
                    let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (dF(), (FF || yF.length > 0) && gF((LF => {
                        const EF = [...LF],
                          VF = LF.filter((FF => "ingredient" === FF.kind)).length;
                        for (const FF of yF.slice(0, Math.max(0, 24 - VF))) EF.push({
                          id: ZL(),
                          ...FF,
                          to: FF.to
                        });
                        return FF && EF.push({
                          id: ZL(),
                          ...FF,
                          to: (0, YF.e)(FF.ku)
                        }), EF
                      })), null !== LF && nF) {
                      var EF;
                      const FF = JF.gameBridge.latest("inventory");
                      (0, sF.qb)(null === (EF = (0, YF.j)(FF, LF)) || void 0 === EF ? void 0 : EF.name) ? yL(LF)({
                        button: 0,
                        shiftKey: !0
                      }): LL(LF, FF.selectedSlot)
                    }
                  }
                }), (0, rF.jsx)(kN, {
                  draggedInfo: mF.current,
                  specialItemInfo: hF.current,
                  craftFlyAnims: qF,
                  getSetHovering: VL,
                  getPointerDownForIdx: yL,
                  getPointerUpForIdx: EL,
                  variation: ZF,
                  canCraft: IF,
                  isNewSlot: FF => DF.showNewItemIndicator && KF.isNew(FF)
                })]
              }), Wr && (0, rF.jsx)(nr, {
                show: yF && !PF
              })]
            }), (0, rF.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, rF.jsx)("div", {
                ref: NF,
                className: "InventoryAd",
                children: (0, rF.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var cr = yF(1904);
    const mr = (0, UF.memo)((function(FF) {
      let {
        show: LF,
        onOpen: yF,
        onClose: EF
      } = FF;
      const VF = (0, UF.useRef)(0),
        ZF = () => (0, cr.h)() && !(0, cr.n)() && VF.current <= 2;
      LF = ZF() && LF;
      const pF = () => {
        VF.current++, EF()
      };
      (0, HF.f)("ctrlCrouchWithoutFullscreen", (() => {
        ZF() && yF()
      })), (0, HF.f)("displaymodeFullscreenChange", (FF => {
        LF && FF && pF()
      }));
      const uF = "crazygames" === IV.siteUsed;
      return (0, rF.jsx)(MV.c, {
        close: pF,
        escDoesExit: !0,
        show: LF,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, rF.jsxs)(aV.d, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, rF.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), uF && (0, rF.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, rF.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, rF.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!uF && (0, rF.jsx)(qV.i, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, cr.w)(), pF()
              },
              children: (0, rF.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, rF.jsx)(qV.I, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                pF()
              },
              children: (0, rF.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var hr = yF(5602),
      zr = yF(5618),
      Br = yF(5411),
      or = yF(5555),
      sr = yF(6547),
      Sr = yF(6549);

    function lr(FF, LF) {
      return (0, or.m)(!0, FF, LF) ? () => {
        !async function(FF) {
          await Br.d.refresh();
          const {
            data: LF,
            failed: yF
          } = Br.d.getState();
          if (null === LF || yF) return;
          const EF = Br.d.getExclusion(FF);
          if ("blocked" === EF) return;
          const VF = null === EF;
          nE.NotificationProvider.showCustomPopup({
            body: LF => {
              const yF = yF => ({
                text: sr.j[yF].text,
                onClick: () => {
                  LF(), (0, Sr.g)(yF, FF, null)
                }
              });
              return (0, rF.jsx)(Ap.l, {
                title: VF ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: FF
                  }
                },
                secondary: VF ? yF("ignore") : void 0,
                confirm: yF("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: LF
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(FF)
      } : null
    }
    yF(5610);
    const Or = (0, UF.memo)((function(FF) {
      let {
        show: LF,
        onOpen: yF,
        onClose: EF
      } = FF;
      const [VF, ZF] = (0, UF.useState)(""), [pF, uF] = (0, UF.useState)(""), [NF, AF] = (0, UF.useState)(null), [CF, GF] = (0, UF.useState)(null), eF = (0, OF.i)("hiddenPlayerNames"), bF = {
        kind: "worldCodeLine",
        onSubmit: (FF, LF) => {
          EF(), JF.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: CF,
            policy: FF,
            details: LF
          })
        }
      }, vF = {
        kind: "player",
        shownPlayerName: (0, pu.g)(VF, eF),
        onSubmit: (FF, LF) => {
          EF(), (0, zr.d)({
            playerId: pF,
            playerName: VF,
            chatMsgId: CF,
            policyId: FF,
            details: LF,
            onAccepted: lr(VF, eF)
          })
        }
      };
      return (0, HF.f)("OpenReportMenu", (FF => {
        let {
          playerEId: LF,
          playerName: EF,
          xN: VF,
          serverChatMsgId: UF
        } = FF;
        uF(LF), ZF(EF), AF(VF), GF(UF), yF()
      })), (0, rF.jsx)(MV.c, {
        show: LF,
        close: EF,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, rF.jsx)(aV.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: LF && (0, rF.jsx)(hr.e, {
            reported: null === pF ? bF : vF,
            chatMessage: NF,
            inGame: !0,
            onCancel: EF
          })
        })
      })
    }));
    var jr = yF(5635),
      Yr = yF(42002),
      xr = yF(5604);
    const Tr = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      ir = (0, UF.memo)((function(FF) {
        var LF, yF;
        let {
          show: EF,
          onOpen: VF,
          onClose: ZF
        } = FF;
        const {
          t: pF
        } = (0, aF.H)(), [uF, NF] = (0, UF.useState)(null), [AF, CF] = (0, UF.useState)(0), [GF, eF] = (0, UF.useState)(null);
        (0, HF.f)("OpenDiscordReportBox", (FF => {
          let {
            playerId: LF,
            policyId: yF
          } = FF;
          JF.gameBridge.send("requestDiscordReportKey", LF), eF((0, jr.e)(yF)), NF(null), CF(0), VF()
        })), (0, HF.f)("setDiscordReportKey", NF);
        const bF = EF && null === uF;
        (0, UF.useEffect)((() => {
          if (!bF) return;
          const FF = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), NF({
              zU: null,
              BU: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(FF)
          }
        }), [bF]);
        const vF = null !== (LF = null === uF || void 0 === uF ? void 0 : uF.zU) && void 0 !== LF ? LF : null,
          QF = null !== (yF = null === uF || void 0 === uF ? void 0 : uF.BU) && void 0 !== yF ? yF : null;
        return (0, rF.jsx)(MV.c, {
          show: EF,
          close: ZF,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, rF.jsx)(aV.d, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, rF.jsxs)(Ap.l, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === QF ? "report:discordReportDescription" : void 0,
              confirm: null === QF ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(Yr.b, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === QF ? "general:cancel" : "general:ok",
                onClick: ZF
              },
              padStartsOn: "cancel",
              children: [null !== QF && (0, rF.jsx)(xr.b, {
                children: pF(Tr[QF])
              }), null === QF && (0, rF.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, rF.jsx)(aV.d, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== vF && void 0 !== vF ? vF : pF("report:loadingReportKey")
                }), (0, rF.jsx)(qV.d, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(vF).catch((FF => {
                      console.error("Failed to copy report key:", FF)
                    })), CF(Date.now())
                  },
                  disabled: Date.now() - AF < 1e3 || !vF,
                  children: Date.now() - AF < 1e3 ? pF("general:copied") : pF("general:copy")
                })]
              }), null === QF && null !== GF && (0, rF.jsx)(xr.b, {
                children: pF(GF.translationKey, GF.params)
              })]
            })
          })
        })
      })),
      dr = {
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
      FA = (0, UF.memo)((function(FF) {
        let {
          show: LF,
          onOpen: yF,
          onClose: EF
        } = FF;
        const [VF, ZF] = (0, UF.useState)(null), pF = (0, UF.useRef)(0), uF = (0, UF.useRef)(null), {
          t: NF
        } = (0, aF.H)();
        (0, HF.f)("EditCustomLobbyBlock", (FF => {
          let {
            pos: LF
          } = FF;
          ZF(LF), null !== LF && yF(), uF.current.scrollTo(0, pF.current)
        }));
        const AF = FF => {
          JF.gameBridge.send("setCustomLobbyBlock", {
            pos: VF,
            blockName: FF
          }), EF()
        };
        return (0, rF.jsx)(MV.c, {
          className: "CustomLobbyBlockEditorOuter",
          close: EF,
          escDoesExit: !0,
          show: LF,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, rF.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: uF,
            onScroll: () => {
              pF.current = uF.current.scrollTop
            },
            children: (0, rF.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(dr).map((FF => {
                let [LF, yF] = FF;
                return (0, rF.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, rF.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: NF(LF)
                  }), (0, rF.jsx)(aV.d, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(yF).map((FF => {
                      let [LF, {
                        tooltip: yF,
                        blocks: EF
                      }] = FF;
                      return (0, rF.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, rF.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [NF(LF), (0, rF.jsx)(yu.c, {
                            hoverInfo: NF(yF),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, rF.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: EF.map((FF => (0, rF.jsx)(LA, {
                            blockName: FF,
                            selectBlock: AF
                          }, FF)))
                        })]
                      }, LF)
                    }))
                  })]
                }, LF)
              }))
            })
          })
        })
      })),
      LA = (0, UF.memo)((function(FF) {
        var LF;
        let {
          blockName: yF,
          selectBlock: EF
        } = FF;
        const VF = (0, EZ.e)(yF),
          UF = null !== (LF = void 0 === VF ? void 0 : (0, VZ.displayNameOf)(VF)) && void 0 !== LF ? LF : yF,
          ZF = void 0 === VF ? void 0 : (0, VZ.descriptionOf)(VF);
        return (0, rF.jsx)(yu.e, {
          tooltipInner: (0, rF.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, rF.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, rF.jsx)(NF.b, {
                text: UF
              })
            }), ZF && (0, rF.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, rF.jsx)(NF.b, {
                text: ZF
              })
            })]
          }),
          children: (0, rF.jsx)(aV.d, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => EF(yF),
            children: (0, rF.jsx)(IF.d, {
              itemName: yF,
              amount: 1
            })
          })
        }, yF)
      }));
    var yA = yF(3877);

    function EA() {
      const FF = (0, OF.i)("itemInfo");
      return (0, UF.useMemo)((() => function(FF) {
        return {
          getDefaultItemStat(LF, yF) {
            var EF;
            const VF = FF[LF];
            return "description" === yF ? null === VF || void 0 === VF ? void 0 : VF.description : null !== (EF = null === VF || void 0 === VF ? void 0 : VF.displayName) && void 0 !== EF ? EF : LF
          }
        }
      }(FF)), [FF])
    }
    const VA = (0, UF.memo)((function(FF) {
        var LF, yF, EF, VF, ZF, uF, NF, AF, CF, JF, GF, eF, bF, vF, QF, MF, wF, RF, qF, gF, fF, tF, XF;
        let {
          togglePointerLock: kF,
          show: PF,
          onOpen: nF,
          onClose: DF
        } = FF;
        const {
          t: KF
        } = (0, aF.H)(), cF = EA(), hF = (0, UF.useRef)(null), zF = (0, UF.useRef)(yA.b.MobHungerLevel.Hungry), BF = (0, UF.useRef)(null), oF = (0, mF.e)(), sF = (0, UF.useRef)(null), SF = (0, UF.useRef)(null), lF = hF.current;
        (0, UF.useEffect)((() => {
          if (!PF) return;
          const FF = br.g.openPet(sF.current);
          return SF.current = FF, () => {
            FF.close(), SF.current = null
          }
        }), [PF]), (0, UF.useEffect)((() => {
          PF && lF && SF.current.show(function(FF) {
            var LF;
            let {
              mobType: yF,
              mobSettings: EF
            } = FF;
            return {
              mobType: yF,
              variation: null !== (LF = EF.variation) && void 0 !== LF ? LF : "default",
              metaInfo: EF.metaInfo,
              tamed: !(0, rL.J)(EF.ownerDbId)
            }
          }(lF))
        }), [PF, lF]), (0, UF.useEffect)((() => {
          const FF = () => {
            var FF;
            const LF = yA.b.getMobHungerLevel(null === (FF = hF.current) || void 0 === FF ? void 0 : FF.mobSettings.petInfo.lastFedAt);
            if (LF !== zF.current && (zF.current = LF, oF()), BF.current) {
              var yF;
              const FF = Date.now(),
                LF = yA.b.getNextStateAt(null === (yF = hF.current) || void 0 === yF ? void 0 : yF.mobSettings.petInfo.lastFedAt);
              let EF = Math.floor((LF - FF) / 1e3),
                VF = "";
              if (EF > 3600) {
                VF += Math.floor(EF / 60 / 60).toString().padStart(2, "0"), VF += ":", EF %= 3600
              }
              const UF = EF % 60;
              VF += Math.floor(EF / 60).toString().padStart(2, "0"), VF += ":", VF += UF.toString().padStart(2, "0"), BF.current.textContent = VF
            }
          };
          FF();
          const LF = setInterval(FF, 250);
          return () => {
            clearInterval(LF)
          }
        }), [lF, oF]), (0, HF.f)("showPetUi", (FF => {
          let {
            mobType: LF,
            mobSettings: yF
          } = FF;
          hF.current = {
            mobType: LF,
            mobSettings: yF
          }, PF || nF()
        }));
        const OF = null === (LF = hF.current) || void 0 === LF ? void 0 : LF.mobSettings.health,
          jF = null === (yF = hF.current) || void 0 === yF ? void 0 : yF.mobSettings.maxHealth,
          YF = yA.b.getFriendshipLevelInfo(null !== (EF = null === (VF = hF.current) || void 0 === VF ? void 0 : VF.mobSettings.petInfo.friendshipPoints) && void 0 !== EF ? EF : 0);
        return (0, rF.jsx)(MV.c, {
          className: "PetUIOuter",
          close: DF,
          escDoesExit: !0,
          show: PF,
          togglePointerLock: kF,
          forcePointerUnlock: PF,
          globallyUniqueKey: "PetUI",
          children: (0, rF.jsx)("div", {
            className: "PetUI",
            children: (0, rF.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, rF.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, rF.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (ZF = null === (uF = hF.current) || void 0 === uF ? void 0 : uF.mobSettings.name) && void 0 !== ZF ? ZF : "Your Pet"
                }), (0, rF.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: sF
                })]
              }), (0, rF.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, rL.J)(null === (NF = hF.current) || void 0 === NF ? void 0 : NF.mobSettings.petInfo.friendshipPoints) && (0, rF.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, rF.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: KF("mobAiPlugin:friendshipTitle")
                  }), (0, rF.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: yA.b.getIconsFromFriendshipPoints(null !== (AF = hF.current.mobSettings.petInfo.friendshipPoints) && void 0 !== AF ? AF : 0).map(((FF, LF) => (0, rF.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, rF.jsx)(IF.d, {
                        itemName: FF,
                        amount: 1
                      })
                    }, LF)))
                  }), (0, rF.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, rF.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, rF.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${YF.totalPointsForNextLevel>0?Math.max(YF.pointsIntoCurrentLevel/YF.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, rF.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: yA.b.getFriendshipBarText(YF)
                      })]
                    })
                  })]
                }), (0, rF.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, rF.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: KF("mobAiPlugin:hungerTitle")
                  }), (0, rF.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: yA.b.hungerLevelIcons[zF.current].map(((FF, LF) => (0, rF.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, rF.jsx)(IF.d, {
                        itemName: FF,
                        amount: 1
                      })
                    }, LF)))
                  }), (0, rF.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [KF(yA.b.hungerLevelTranslations[zF.current].translationKey), zF.current !== yA.b.MobHungerLevel.Starving && !(0, rL.J)(null === (CF = hF.current) || void 0 === CF ? void 0 : CF.mobSettings.petInfo.lastFedAt) && (0, rF.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [KF("mobAiPlugin:nextFeedIn", {
                        state: KF(yA.b.hungerLevelTranslations[zF.current + 1].translationKey)
                      }), ":", " ", (0, rF.jsx)("span", {
                        ref: BF
                      })]
                    })]
                  })]
                }), (0, rF.jsx)(yu.e, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, rF.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: KF("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, rF.jsxs)("div", {
                    className: pF()("PetUIQuickStatsItem", {
                      Disabled: (0, rL.J)(OF) || (0, rL.J)(jF)
                    }),
                    children: [(0, rF.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, rF.jsx)(IF.d, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, rF.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, rL.J)(OF) || (0, rL.J)(jF) ? "" : (0, rF.jsxs)(rF.Fragment, {
                        children: [Math.ceil(OF), (0, rF.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(jF)]
                        })]
                      })
                    })]
                  })
                }), (0, rF.jsx)(yu.e, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, rF.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: KF("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, rF.jsxs)("div", {
                    className: pF()("PetUIQuickStatsItem", {
                      Disabled: (0, rL.J)(null === (JF = hF.current) || void 0 === JF ? void 0 : JF.mobSettings.attackDamage) || hF.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, rF.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, rF.jsx)(IF.d, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, rF.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (GF = hF.current) || void 0 === GF ? void 0 : GF.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, rF.jsx)(yu.e, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, rF.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: KF("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, rF.jsxs)("div", {
                    className: pF()("PetUIQuickStatsItem", {
                      Disabled: (0, rL.J)(null === (eF = hF.current) || void 0 === eF ? void 0 : eF.mobSettings.secondaryAttackDamage) || hF.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, rF.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, rF.jsx)(IF.d, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, rF.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (bF = hF.current) || void 0 === bF ? void 0 : bF.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, rF.jsx)(yu.e, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, rF.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: KF("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, rF.jsxs)("div", {
                    className: pF()("PetUIQuickStatsItem", {
                      Disabled: (0, rL.J)(null === (vF = hF.current) || void 0 === vF ? void 0 : vF.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, rF.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, rF.jsx)(IF.d, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, rF.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (QF = null === (MF = hF.current) || void 0 === MF || null === (wF = MF.mobSettings.baseRunningSpeed) || void 0 === wF ? void 0 : wF.toFixed(2)) && void 0 !== QF ? QF : ""
                    })]
                  })
                }), (0, rF.jsx)(yu.e, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, rF.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: KF("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, rF.jsxs)("div", {
                    className: pF()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (RF = hF.current) || void 0 === RF ? void 0 : RF.mobSettings.metaInfo)
                    }),
                    children: [(0, rF.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, rF.jsx)(IF.d, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, rF.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (qF = hF.current) || void 0 === qF ? void 0 : qF.mobSettings.metaInfo) ? (0, rF.jsx)(WF.b, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, rL.J)(null === (gF = hF.current) || void 0 === gF ? void 0 : gF.mobSettings.tameInfo) && (0, rF.jsxs)(rF.Fragment, {
                  children: [(0, rF.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, rF.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, rF.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, rF.jsx)(ZA, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: yA.b.feedTextColours[yA.b.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, rF.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, rF.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: hF.current.mobSettings.petInfo.superlikedFoodKnown ? (0, rF.jsx)(UA, {
                            food: hF.current.mobSettings.petInfo.superlikedFood
                          }) : (0, rF.jsx)(ZA, {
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
                    }), (0, rF.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, rF.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, rF.jsx)(ZA, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: yA.b.feedTextColours[yA.b.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, rF.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (fF = hF.current.mobSettings.tameInfo.likedFoods) || void 0 === fF ? void 0 : fF.filter((FF => !hF.current.mobSettings.petInfo.superlikedFoodKnown || FF !== hF.current.mobSettings.petInfo.superlikedFood)).map((FF => (0, rF.jsx)(UA, {
                          food: FF
                        }, FF)))
                      })]
                    }), (0, rF.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, rF.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, rF.jsx)(ZA, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: yA.b.feedTextColours[yA.b.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, rF.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (tF = hF.current.mobSettings.tameInfo.neutralFoods) || void 0 === tF ? void 0 : tF.map((FF => (0, rF.jsx)(UA, {
                          food: FF
                        }, FF)))
                      })]
                    }), (0, rF.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, rF.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, rF.jsx)(ZA, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: yA.b.feedTextColours[yA.b.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, rF.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (XF = hF.current.mobSettings.tameInfo.dislikedFoods) || void 0 === XF ? void 0 : XF.map((FF => (0, rF.jsx)(UA, {
                          food: FF
                        }, FF)))
                      })]
                    })]
                  }), hF.current.mobSettings.tameInfo.levelUpBonuses && (0, rF.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: yA.b.MAX_LEVEL + 1
                    }).map(((FF, LF) => {
                      const yF = LF;
                      if (0 === yF) return null;
                      const EF = hF.current.mobSettings.tameInfo.levelUpBonuses[yF],
                        VF = yA.b.getBonusDisplayInfo(cF, hF.current.mobSettings, hF.current.mobType, EF);
                      return (0, rF.jsxs)("div", {
                        className: pF()("PetUIFeedDropContainer", {
                          Selected: yF === yA.b.getFriendshipLevelInfo(hF.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, rF.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: yF
                          }).map(((FF, LF) => (0, rF.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, rF.jsx)(IF.d, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${yF}-${LF}`)))
                        }), (0, rF.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: VF && (0, rF.jsx)(ZA, {
                            icon: VF.icon,
                            displayName: VF.displayName,
                            description: VF.description
                          })
                        })]
                      }, yF)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      UA = (0, UF.memo)((function(FF) {
        let {
          food: LF,
          includeDescription: yF = !1
        } = FF;
        const EF = EA(),
          VF = EF.getDefaultItemStat(LF, "displayName"),
          UF = EF.getDefaultItemStat(LF, "description");
        return (0, rF.jsx)(ZA, {
          icon: LF,
          displayName: VF,
          description: yF ? UF : null
        })
      })),
      ZA = (0, UF.memo)((function(FF) {
        let {
          icon: LF,
          displayName: yF,
          description: EF,
          tintColor: VF,
          className: UF = "PetUIFoodItem"
        } = FF;
        return (0, rF.jsx)(yu.e, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, rF.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, rF.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, rF.jsx)(NF.b, {
                text: yF
              })
            }), EF && (0, rF.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, rF.jsx)(NF.b, {
                text: EF
              })
            })]
          }),
          children: (0, rF.jsx)("div", {
            className: UF,
            children: (0, rF.jsx)(IF.d, {
              itemName: LF,
              amount: 1,
              tintColor: VF
            })
          })
        })
      }));
    var pA = yF(42580);

    function uA(FF) {
      return "inventory" === FF
    }

    function HA(FF) {
      return () => {
        HL.e.toggleDialog(FF)
      }
    }

    function NA() {
      HL.e.closeDialog()
    }
    const rA = {
        cantCrouchIfNotFullscreen: HA("cantCrouchIfNotFullscreen"),
        makeReport: HA("makeReport"),
        makeDiscordReport: HA("makeDiscordReport"),
        editBook: HA("editBook"),
        editNameTag: HA("editNameTag"),
        inventory: () => {
          if (!JF.gameBridge.latest("localPlayerAlive")) return void JF.gameBridge.send("closeChest", null);
          const FF = HL.e.topDialog();
          "inventory" === (null === FF || void 0 === FF ? void 0 : FF.menu) && null === FF.opt || HL.e.toggleDialog("inventory")
        },
        writeOnBoard: HA("writeOnBoard"),
        codeEditor: HA("codeEditor"),
        customLobbyBlockEditor: HA("customLobbyBlockEditor"),
        ironChestPasskeyInput: HA("ironChestPasskeyInput"),
        petUi: HA("petUi")
      },
      AA = (0, UF.memo)((function() {
        var FF, LF;
        const yF = (0, HL.p)(),
          EF = null !== (FF = null === yF || void 0 === yF ? void 0 : yF.menu) && void 0 !== FF ? FF : null,
          VF = null !== (LF = null === yF || void 0 === yF ? void 0 : yF.opt) && void 0 !== LF ? LF : null,
          ZF = (0, OF.i)("fullInventory"),
          pF = (0, eF.l)();
        return (0, UF.useEffect)((() => pF.whenShown((() => HL.e.registerDialogGate((FF => ! function(FF, LF) {
          return FF && "ironChestPasskeyInput" === LF
        }(!JF.gameBridge.latest("localPlayerAlive"), FF)))))), [pF]), (0, HF.f)("appManagerUpdated|menuStack", (FF => {
          const LF = (0, NL.M)(FF);
          null !== LF && (0, LE.x)(LE.e, {
            keepsMovement: uA(LF.menu)
          })
        })), (0, UF.useEffect)((() => {
          null === EF && (0, LE.v)(LE.e)
        }), [EF]), (0, OF.c)("localPlayerAliveSet", (FF => {
          FF || function() {
            (0, fL.i)();
            const FF = HL.e.topDialog();
            null !== FF && tL.has(FF.menu) && HL.e.closeDialog()
          }()
        })), (0, rF.jsxs)(rF.Fragment, {
          children: [(0, rF.jsx)(GV.g, {
            show: "clientGame" === EF
          }), (0, rF.jsx)(mr, {
            show: "cantCrouchIfNotFullscreen" === EF,
            onOpen: rA.cantCrouchIfNotFullscreen,
            onClose: NA
          }), (0, rF.jsx)(Or, {
            show: "makeReport" === EF,
            onOpen: rA.makeReport,
            onClose: NA
          }), (0, rF.jsx)(ir, {
            show: "makeDiscordReport" === EF,
            onOpen: rA.makeDiscordReport,
            onClose: NA
          }), (0, rF.jsx)(UH, {
            show: "editBook" === EF,
            onOpen: rA.editBook,
            onClose: NA
          }), (0, rF.jsx)(FH, {
            show: "editNameTag" === EF,
            onOpen: rA.editNameTag,
            onClose: NA
          }), ZF && (0, rF.jsx)(Kr, {
            show: "inventory" === EF,
            onOpen: rA.inventory,
            onClose: NA,
            variation: "inventory" === EF ? VF : null
          }), (0, rF.jsx)(Iu, {
            show: "inviteLink" === EF,
            onClose: NA,
            option: "inviteLink" === EF ? VF : null
          }), (0, rF.jsx)(jp, {
            show: "retentionFeatures" === EF,
            onClose: NA
          }), (0, rF.jsx)(du, {
            show: "writeOnBoard" === EF,
            onOpen: rA.writeOnBoard,
            onClose: NA
          }), (0, rF.jsx)(pA.CodeEditor, {
            show: "codeEditor" === EF,
            onOpen: rA.codeEditor,
            onClose: NA,
            isLobbyCode: !1
          }), (0, rF.jsx)(FA, {
            show: "customLobbyBlockEditor" === EF,
            onOpen: rA.customLobbyBlockEditor,
            onClose: NA
          }), (0, rF.jsx)(vH, {
            show: "ironChestPasskeyInput" === EF,
            onOpen: rA.ironChestPasskeyInput,
            onClose: NA
          }), (0, rF.jsx)(VA, {
            togglePointerLock: !0,
            show: "petUi" === EF,
            onOpen: rA.petUi,
            onClose: NA
          })]
        })
      }));
    var CA = yF(39167),
      JA = yF(5757);
    var GA = yF(5792);

    function eA(FF, LF) {
      (0, UF.useLayoutEffect)((() => {
        let LF, yF;
        const EF = requestAnimationFrame((() => {
          yF = setTimeout((() => {
            yF = void 0;
            const EF = FF();
            LF = "function" === typeof EF ? EF : void 0
          }), 0)
        }));
        return () => {
          var FF;
          cancelAnimationFrame(EF), clearTimeout(yF), null === (FF = LF) || void 0 === FF || FF()
        }
      }), LF)
    }

    function bA(FF, LF) {
      const yF = Math.max(1, Math.round(FF));
      return {
        width: Math.max(1, Math.round(yF * LF)),
        height: yF,
        fontSizePx: yF
      }
    }
    const vA = [5, 5, 5],
      QA = [7, 4, 4, 4];

    function MA(FF) {
      return FF.reduce(((FF, LF) => FF + LF), 0)
    }

    function wA(FF, LF, yF, EF, VF) {
      const UF = FF.getContext("2d");
      if (!UF) return null;
      const ZF = LF.color,
        pF = LF.fontWeight,
        uF = LF.fontFamily;
      let HF = bA(parseFloat(LF.fontSize) * (window.devicePixelRatio || 1), yF);
      const NF = () => {
        FF.width = HF.width, FF.height = HF.height, UF.fillStyle = ZF, UF.textAlign = "center", UF.textBaseline = "middle", UF.font = `${pF} ${HF.fontSizePx}px ${uF}`, EF && (UF.strokeStyle = "black", UF.lineWidth = HF.fontSizePx / 6, UF.lineJoin = "round")
      };
      NF();
      const rF = function(FF, LF) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const yF = new ResizeObserver((FF => {
            var yF, EF;
            const VF = FF[FF.length - 1],
              UF = null === (yF = VF.devicePixelContentBoxSize) || void 0 === yF || null === (EF = yF[0]) || void 0 === EF ? void 0 : EF.blockSize,
              ZF = null !== UF && void 0 !== UF ? UF : VF.contentRect.height * (window.devicePixelRatio || 1);
            ZF > 0 && LF(ZF)
          })),
          EF = () => {
            try {
              yF.observe(FF, {
                box: "device-pixel-content-box"
              })
            } catch {
              yF.observe(FF)
            }
          };
        EF();
        let VF = null;
        const UF = () => {
            ZF(), yF.unobserve(FF), EF()
          },
          ZF = () => {
            var FF, LF;
            null === (FF = VF) || void 0 === FF || FF.removeEventListener("change", UF), VF = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (LF = VF) || void 0 === LF || LF.addEventListener("change", UF)
          };
        return ZF(), () => {
          var FF;
          yF.disconnect(), null === (FF = VF) || void 0 === FF || FF.removeEventListener("change", UF)
        }
      }(FF, (FF => {
        const LF = bA(FF, yF);
        LF.width === HF.width && LF.height === HF.height && LF.fontSizePx === HF.fontSizePx || (HF = LF, NF(), VF())
      }));
      return {
        ctx: UF,
        reset: NF,
        fontSizePx: () => HF.fontSizePx,
        stop: rF
      }
    }

    function aA(FF) {
      var LF;
      null === (LF = FF.current) || void 0 === LF || LF.call(FF), FF.current = null
    }
    const RA = (0, UF.memo)((function(FF) {
      let {
        show: LF,
        asText: yF,
        outlined: EF = !1
      } = FF;
      const VF = (0, UF.useRef)(null),
        ZF = (0, UF.useRef)(null),
        pF = (0, UF.useRef)(null),
        uF = (0, UF.useRef)(null),
        HF = (0, UF.useRef)(null);
      (0, UF.useEffect)((() => () => {
        aA(HF)
      }), []);
      const NF = (0, eF.l)();
      return (0, UF.useEffect)((() => NF.whenShown((() => {
        let FF = 0,
          LF = 0,
          yF = performance.now(),
          EF = 0;
        const VF = (0, oZ.Y)((() => {
          var VF, UF, ZF;
          FF++, LF++;
          const HF = performance.now();
          if (HF - yF < 1e3) return;
          const NF = Math.round(FF / (HF - yF) * 1e3);
          if (pF.current = NF, null === (VF = uF.current) || void 0 === VF || VF.call(uF, NF), FF = 0, yF = HF, NF >= 55) return void(EF = 0);
          if (EF += 1, EF < 15) return;
          const rF = null !== (UF = wF.g.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== UF ? UF : 0,
            [AF, GF] = XV.c.get("minChunkAddDist");
          if (function(FF, LF) {
              const yF = JF.gameBridge.lookup("bR", null);
              return null !== yF && (yF.horizontal > FF || yF.vertical > LF)
            }(AF, GF) && (null !== (ZF = wF.g.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== ZF ? ZF : 0) + 432e5 < Date.now() && rF < 3) {
            wF.g.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            nE.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((FF => {
              "notificationTornDown" !== FF && (FF ? (JF.gameBridge.send("setChunkAddDistance", {
                horizontal: AF,
                vertical: GF
              }), wF.g.setItem("chunkHorizAddDist", AF), wF.g.setItem("chunkVertAddDist", GF), CF.j.Hr("updatedChunkLoadDist"), wF.g.setItem("decreaseLoadDistPromptDeniedCount", 0)) : wF.g.setItem("decreaseLoadDistPromptDeniedCount", rF + 1))
            }))
          }
        }));
        let UF = performance.now();
        LF = 0;
        let ZF = !document.hidden,
          HF = !1;

        function NF() {
          const FF = performance.now() - UF,
            yF = 1e3 * LF / FF;
          ZF && !HF && JA.c.setFps(yF), LF = 0, UF = performance.now()
        }
        let rF = setInterval(NF, GA.d);

        function AF() {
          LF = 0, UF = performance.now(), clearInterval(rF), rF = setInterval(NF, GA.d)
        }

        function GF() {
          const FF = ZF;
          ZF = !document.hidden, !FF && ZF && AF()
        }
        document.addEventListener("visibilitychange", GF);
        const eF = (0, CF.l)(tV.G, (FF => {
          const LF = HF;
          HF = (0, tV.N)(FF), LF && !HF && AF()
        }));
        return () => {
          VF(), document.removeEventListener("visibilitychange", GF), eF(), clearInterval(rF)
        }
      }))), [NF]), eA((() => {
        if (yF) {
          aA(HF);
          const FF = document.createTextNode("");
          ZF.current.appendChild(FF);
          const LF = function(FF) {
            return LF => {
              const yF = LF.toString();
              FF.data !== yF && (FF.data = yF)
            }
          }(FF);
          return uF.current = LF, null !== pF.current && LF(pF.current), () => {
            FF.remove(), uF.current = null
          }
        }
        if (!LF || uF.current) return;
        const FF = VF.current,
          UF = window.getComputedStyle(FF.parentElement),
          NF = wA(FF, UF, 3, EF, (() => {
            var FF;
            null !== pF.current && (null === (FF = uF.current) || void 0 === FF || FF.call(uF, pF.current))
          }));
        if (!NF) return;
        aA(HF), HF.current = NF.stop;
        const {
          ctx: rF,
          reset: AF
        } = NF, CF = (0, Ey.isWebKit)(), JF = LF => {
          CF ? AF() : rF.clearRect(0, 0, FF.width, FF.height), EF && rF.strokeText(LF.toString(), FF.width / 2, FF.height / 2), rF.fillText(LF.toString(), FF.width / 2, FF.height / 2)
        };
        CF || FF.addEventListener("contextrestored", (() => {
          AF(), null !== pF.current && JF(pF.current)
        })), uF.current = JF, null !== pF.current && JF(pF.current)
      }), [LF, yF, EF]), (0, rF.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: LF ? "flex" : "none"
        },
        children: [(0, rF.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), yF && (0, rF.jsx)("span", {
          className: "FpsText",
          ref: ZF
        }), !yF && (0, rF.jsx)("canvas", {
          className: "FpsCanvas",
          ref: VF,
          width: 48,
          height: 16
        })]
      })
    }));

    function qA(FF) {
      return Math.sign(FF) * Math.round(100 * Math.abs(FF))
    }

    function gA(FF) {
      let {
        getCoordinates: LF,
        showChunkCoords: yF,
        columns: EF,
        outlined: VF
      } = FF;
      const ZF = (0, UF.useRef)(null);
      return eA((() => {
        const FF = ZF.current,
          UF = window.getComputedStyle(FF.parentElement);
        let pF = !0,
          uF = null;
        const HF = wA(FF, UF, MA(EF), VF, (() => {
          var FF;
          pF = !0, null === (FF = uF) || void 0 === FF || FF()
        }));
        if (!HF) return;
        const {
          ctx: NF,
          reset: rF
        } = HF;
        let AF = 0,
          CF = 0,
          GF = 0,
          eF = 0,
          bF = 0,
          vF = 0;
        const QF = () => {
          pF = !0
        };
        document.fonts.load(NF.font).then(QF, QF);
        const MF = () => {
          rF(), QF()
        };
        FF.addEventListener("contextrestored", MF);
        const wF = (0, Ey.isWebKit)();
        let aF = performance.now();
        const RF = () => {
          var UF, ZF, uF, MF, RF, qF;
          const gF = performance.now();
          wF && gF - aF >= 1e3 && (aF = gF, rF(), QF());
          const [fF, tF, XF] = LF(), kF = qA(fF), PF = qA(tF), nF = qA(XF);
          let IF = null;
          if (yF) {
            const FF = JF.gameBridge.lookup("localPos", null);
            IF = (0, rL.R)(FF[0], FF[1], FF[2])
          }
          const DF = null !== (UF = null === (ZF = IF) || void 0 === ZF ? void 0 : ZF[0]) && void 0 !== UF ? UF : 0,
            WF = null !== (uF = null === (MF = IF) || void 0 === MF ? void 0 : MF[1]) && void 0 !== uF ? uF : 0,
            KF = null !== (RF = null === (qF = IF) || void 0 === qF ? void 0 : qF[2]) && void 0 !== RF ? RF : 0;
          if (!pF && kF === AF && PF === CF && nF === GF && DF === eF && WF === bF && KF === vF) return;
          pF = !1, AF = kF, CF = PF, GF = nF, eF = DF, bF = WF, vF = KF;
          const cF = [(kF / 100).toFixed(2), (PF / 100).toFixed(2), (nF / 100).toFixed(2)];
          IF && cF.unshift(`${DF} ${WF} ${KF}`), NF.clearRect(0, 0, FF.width, FF.height);
          const mF = FF.height / 2;
          let hF = 0;
          const zF = HF.fontSizePx();
          for (let FF = 0; FF < cF.length; FF++) {
            const LF = zF * EF[FF];
            VF && NF.strokeText(cF[FF], hF + LF / 2, mF, LF), NF.fillText(cF[FF], hF + LF / 2, mF, LF), hF += LF
          }
        };
        uF = RF;
        const qF = (0, oZ.db)(RF);
        return () => {
          qF(), HF.stop(), FF.removeEventListener("contextrestored", MF)
        }
      }), [LF, yF, EF, VF]), (0, rF.jsx)("div", {
        className: "CoordinateUI",
        children: (0, rF.jsx)("canvas", {
          ref: ZF,
          className: "CoordinateCanvas",
          width: 16 * MA(EF),
          height: 16
        })
      })
    }
    const fA = (0, UF.memo)((function(FF) {
        let {
          outlined: LF = !1
        } = FF;
        const yF = (0, UF.useCallback)((() => {
          const FF = JF.gameBridge.lookup("localPos", null);
          return [FF[0], FF[1], FF[2]]
        }), []);
        return (0, rF.jsx)(gA, {
          getCoordinates: yF,
          showChunkCoords: !1,
          columns: vA,
          outlined: LF
        })
      })),
      tA = (0, UF.memo)((function(FF) {
        let {
          outlined: LF = !1
        } = FF;
        const yF = (0, UF.useCallback)((() => {
          const FF = JF.gameBridge.lookup("localPos", null),
            LF = bH.g.qr;
          let yF = FF[0] % LF,
            EF = FF[1] % LF,
            VF = FF[2] % LF;
          return yF < 0 && (yF += LF), EF < 0 && (EF += LF), VF < 0 && (VF += LF), [yF, EF, VF]
        }), []);
        return (0, rF.jsx)(gA, {
          getCoordinates: yF,
          showChunkCoords: !0,
          columns: QA,
          outlined: LF
        })
      }));
    var XA = yF(2860),
      kA = yF(1938);
    const PA = (0, UF.memo)((function() {
      const FF = (0, MF.e)("maxAuraLevel");
      return 0 === FF ? null : (0, rF.jsx)(nA, {
        maxLevel: FF
      })
    }));

    function nA(FF) {
      let {
        maxLevel: LF
      } = FF;
      const yF = (0, MF.e)("auraPerLevel"),
        EF = (0, UF.useRef)(yF);
      EF.current = yF;
      const [VF, ZF] = (0, UF.useState)((() => {
        var FF;
        return null !== (FF = JF.gameBridge.latest("aura")) && void 0 !== FF ? FF : void 0
      })), [pF, uF] = (0, UF.useState)((() => aH(VF, yF, LF))), [HF, NF] = (0, UF.useReducer)((FF => FF + 1), 0), AF = (0, UF.useRef)(null), CF = (0, UF.useRef)([]), GF = (0, UF.useRef)({
        width: 0,
        level: 0
      }), eF = (0, UF.useRef)(null), bF = (0, UF.useRef)(null), vF = (0, UF.useRef)(!1);

      function QF() {
        clearTimeout(bF.current), clearTimeout(eF.current), bF.current = null, eF.current = null, CF.current = [], GF.current = {
          width: 0,
          level: 0
        }, vF.current = !0, ZF(void 0), uF(0)
      }

      function wF(FF) {
        bF.current && clearTimeout(bF.current), bF.current = setTimeout((() => {
          const yF = vF.current ? void 0 : VF;
          vF.current = !1;
          const UF = EF.current,
            pF = wH(FF, UF);
          if (null === pF) return bF.current = null, void ZF(FF);
          const uF = Math.floor(yF / UF),
            HF = aH(FF, UF, LF);
          FF > yF && NH.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), pF > uF ? (pF % 5 === 0 && NH.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), NF(), CF.current.push({
            width: 100,
            level: uF
          })) : pF < uF && CF.current.push({
            width: 0,
            level: uF
          }), FF === yF && pF === uF || CF.current.push({
            width: HF,
            level: pF
          }), ZF(FF), RF()
        }), 50)
      }(0, UF.useEffect)((() => () => {
        qF(), clearTimeout(bF.current), bF.current = null
      }), []), (0, OF.c)("aura", (FF => {
        null !== FF ? wF(FF) : QF()
      }));
      const aF = (0, UF.useRef)(wF);

      function RF() {
        if (null !== eF.current) return;
        if (0 === CF.current.length) return;
        const {
          width: FF,
          level: LF
        } = CF.current.shift();
        let yF;
        if (LF !== GF.current.level && LF > GF.current.level !== FF > GF.current.width) {
          const EF = LF > GF.current.level;
          yF = EF ? FF : 100 - FF, AF.current.style.transition = "none", AF.current.style.width = EF ? "0%" : "100%", AF.current.offsetWidth
        } else yF = Math.abs(FF - GF.current.width);
        const EF = 100 * yF / 20;
        AF.current.style.transition = `width ${EF}ms linear`, uF(FF), GF.current = {
          width: FF,
          level: LF
        }, CF.current.length > 0 && (eF.current = setTimeout((() => {
          eF.current = null, RF()
        }), EF))
      }

      function qF() {
        clearTimeout(eF.current), eF.current = null, CF.current = []
      }
      aF.current = wF, (0, UF.useEffect)((() => (0, TU.m)((() => {
        QF();
        const FF = JF.gameBridge.latest("aura");
        null !== FF && aF.current(FF)
      }))), []);
      const gF = wH(VF, yF),
        tF = null !== gF;
      return (0, UF.useLayoutEffect)((() => {
        if (qF(), !tF) return;
        const FF = aH(VF, yF, LF);
        GF.current = {
          width: FF,
          level: gF
        }, uF(FF)
      }), [tF]), (0, fF.d)(), tF ? (0, rF.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, rF.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, rF.jsx)(kA.b, {
            showSignal: HF,
            particleElement: (0, rF.jsx)("img", {
              src: (0, Ou.e)("glint"),
              alt: ""
            })
          }), (0, rF.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, Ou.e)("glint"),
            alt: "aura"
          }), (0, rF.jsx)("div", {
            className: "AuraBarLabelText",
            children: gF
          })]
        }), (0, rF.jsx)(aV.d, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, rF.jsx)("div", {
            ref: AF,
            className: "AuraBarBackground",
            style: {
              width: `${pF}%`
            }
          })
        })]
      }) : null
    }
    var IA = yF(5365);

    function DA(FF) {
      FF.timed && (FF.endedAnimation = FF.timed.animation, FF.timed = null)
    }
    const WA = (0, UF.memo)((function() {
      const FF = (0, UF.useRef)(null),
        LF = (0, UF.useRef)(null),
        yF = (0, UF.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, HF.f)("middleScreenBarInitiate", (FF => {
        var EF;
        let {
          duration: VF,
          fE: UF,
          horizBarRemOffset: ZF
        } = FF;
        const pF = yF.current;
        DA(pF);
        const uF = LF.current;
        if (!(VF >= 0) || !uF) return;
        null === (EF = pF.endedAnimation) || void 0 === EF || EF.cancel(), pF.endedAnimation = null;
        const HF = uF.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: VF,
          fill: "forwards"
        });
        pF.timed = {
          fE: UF,
          horizBarRemOffset: ZF,
          animation: HF
        }
      })), (0, HF.f)("middleScreenBarRemove", (() => {
        DA(yF.current)
      })), (0, UF.useEffect)((() => {
        const EF = yF.current;
        let VF = Number.NaN,
          UF = Number.NaN,
          ZF = Number.NaN;
        return (0, oZ.U)((() => {
          var yF, pF, uF, HF;
          const NF = FF.current,
            rF = LF.current;
          if (!NF || !rF) return;
          null !== (yF = EF.timed) && void 0 !== yF && yF.fE && "finished" === EF.timed.animation.playState && DA(EF), null === (pF = EF.endedAnimation) || void 0 === pF || pF.cancel(), EF.endedAnimation = null;
          let AF = EF.timed ? 1 : 0;
          if (!EF.timed) {
            const FF = JF.gameBridge.lookup("momentumFrac", null);
            AF = FF > 0 ? 1 : 0, FF !== ZF && (ZF = FF, rF.style.transform = `scaleX(${FF})`)
          }
          const CF = null !== (uF = null === (HF = EF.timed) || void 0 === HF ? void 0 : HF.horizBarRemOffset) && void 0 !== uF ? uF : 0;
          CF === VF && AF === UF || (VF = CF, UF = AF, NF.style.transform = `translateX(calc(-50% + ${CF}rem)) scaleX(${AF})`)
        }))
      }), []), (0, rF.jsx)("div", {
        className: "MiddleScreenBar",
        ref: FF,
        children: (0, rF.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: LF
        })
      })
    }));
    var KA = yF(7286),
      cA = yF(5719);

    function mA() {
      const {
        t: FF
      } = (0, aF.H)(), LF = (0, HF.g)("serverUpdating", null), yF = (0, cA.b)(250, null !== LF);
      return null === LF || yF - LF > 3e4 ? null : (0, rF.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, rF.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: FF("updateWaiting:updatingIn", {
            countdown: (0, KA.j)(LF - yF)
          })
        }), (0, rF.jsx)("div", {
          children: FF("updateWaiting:bringYouBack")
        })]
      })
    }
    var hA = yF(42736),
      zA = yF(2625),
      BA = yF(2605);
    const oA = [{
        translationKey: "general:interact"
      }],
      sA = (0, UF.memo)((function() {
        var FF;
        const LF = (0, MF.e)("crosshairText"),
          {
            interactPrompt: yF,
            blockText: EF,
            neededTool: VF
          } = (0, OF.i)("crosshairTarget"),
          {
            isTouchScreen: ZF
          } = (0, QF.k)(["isTouchScreen"]),
          pF = (0, xF.D)(),
          uF = (0, zA.e)("alt-fire");
        (0, UF.useEffect)((() => {
          JF.gameBridge.send("setCrosshairInteractPrompt", !ZF || pF ? "key" : "touch")
        }), [ZF, pF]);
        const [AF, CF] = (0, UF.useReducer)((FF => FF + 1), 0);
        (0, HF.f)("customBindingsChanged", CF);
        const GF = null !== yF && (pF && null !== uF || !ZF && null !== (0, lu.p)("alt-fire"));
        let eF = null;
        null !== EF ? eF = EF : null !== LF && "" !== LF ? eF = LF : null !== VF && (eF = [{
          icon: VF,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const bF = (0, UF.useRef)(null),
          vF = JSON.stringify(GF ? null !== (FF = yF.label) && void 0 !== FF ? FF : oA : eF);
        var wF;
        return (0, UV.d)(GF || !!eF, bF, vF), GF ? (0, rF.jsxs)("div", {
          ref: bF,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, rF.jsx)(BA.c, {
            noaAction: "alt-fire"
          }), (0, rF.jsx)(NF.b, {
            text: null !== (wF = yF.label) && void 0 !== wF ? wF : oA
          })]
        }) : eF ? (0, rF.jsx)("div", {
          ref: bF,
          className: "CrosshairText SmallTextBold",
          children: (0, rF.jsx)(NF.b, {
            text: eF
          })
        }) : null
      }));
    var SA = yF(5369);
    const lA = (0, UF.memo)((function() {
      var FF;
      const {
        interactPrompt: LF
      } = (0, OF.i)("crosshairTarget"), {
        menuStack: yF
      } = (0, QF.k)(["menuStack"]), EF = (0, HF.g)("aimingOverlay", "none"), VF = (0, XL.j)(), UF = (0, SA.c)();
      return null === LF || yF.length > 0 || "sniper" === EF || VF || UF ? null : (0, rF.jsx)(OA, {
        label: null !== (FF = LF.label) && void 0 !== FF ? FF : oA
      })
    }));

    function OA(FF) {
      let {
        label: LF
      } = FF;
      const yF = (0, QE.o)(my.c.Interact, !1);
      return (0, UF.useEffect)((() => (CF.j.Hr(GL.r), () => {
        CF.j.Hr(GL.r)
      })), []), (0, rF.jsx)("div", {
        ref: yF,
        className: "TouchInteractHit",
        children: (0, rF.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, rF.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, rF.jsx)(WF.b, {
              name: "hand-back-point-up"
            })
          }), (0, rF.jsx)(NF.b, {
            text: LF
          })]
        })
      })
    }
    var jA = yF(39174),
      YA = yF(2389),
      xA = yF(39184);
    const TA = "ScreenshotMode";
    let iA = [];
    const dA = new Set;

    function FC(FF) {
      iA = FF;
      for (const LF of dA) LF(FF)
    }
    const LC = (0, UF.memo)((function() {
      const {
        screenshotMode: FF,
        isTouchScreen: LF,
        menuStack: yF
      } = (0, QF.k)(["screenshotMode", "isTouchScreen", "menuStack"]), EF = yF.length > 0, VF = (0, OF.i)("localPlayerAlive");
      return (0, UF.useEffect)((() => {
        !FF || !EF && LF && VF || (0, jA.j)()
      }), [FF, EF, LF, VF]), (0, UF.useEffect)((() => jA.j), []), (0, UF.useEffect)((() => {
        if (FF) return document.documentElement.classList.add(TA), (0, hy.e)(Ky.s.ScreenshotMode, Ky.s.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(TA), (0, hy.e)(Ky.s.ScreenshotMode, 0, "screenshotMode")
        }
      }), [FF]), FF ? (0, ty.createPortal)((0, rF.jsx)(yC, {}), document.body) : null
    }));

    function yC() {
      const {
        t: FF
      } = (0, aF.H)(), [LF, yF] = (0, UF.useState)(!1), [EF, VF] = (0, UF.useState)(0), [ZF, pF] = (0, UF.useState)(null), uF = function() {
        const [FF, LF] = (0, UF.useState)(iA);
        return (0, UF.useEffect)((() => (dA.add(LF), LF(iA), () => {
          dA.delete(LF)
        })), []), FF
      }(), HF = (0, UF.useRef)(), NF = (0, UF.useRef)(!1);
      (0, UF.useEffect)((() => () => {
        clearTimeout(HF.current)
      }), []);
      const AF = FF => {
          clearTimeout(HF.current), pF(FF), FF && (HF.current = setTimeout((() => {
            pF(null)
          }), 2e3))
        },
        CF = (LF, yF) => {
          switch (LF) {
            case "saved":
              AF(FF("screenshotMode:saved"));
              break;
            case "denied":
              AF(FF("screenshotMode:denied"));
              break;
            case "needsTap":
              iA.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), AF(FF("screenshotMode:saveWaitingFirst"))) : FC([...iA, yF])
          }
        },
        JF = LF => {
          console.error("Screenshot mode: the photo wasn't saved", LF), AF(FF(LF instanceof jA.d ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, rF.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, rF.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, rF.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), EF > 0 && (0, rF.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, EF), (0, rF.jsx)(aV.d, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": FF("screenshotMode:back"),
          onClick: jA.j,
          children: (0, rF.jsx)(WF.b, {
            name: "arrow-left"
          })
        }), (0, rF.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": FF("screenshotMode:takePhoto"),
          "aria-busy": LF,
          onClick: () => {
            (async () => {
              if (!LF) {
                yF(!0), AF(null);
                try {
                  const FF = await (0, jA.k)();
                  VF((FF => FF + 1)), CF(await (0, xA.h)(FF), FF)
                } catch (FF) {
                  JF(FF)
                } finally {
                  yF(!1)
                }
              }
            })()
          },
          children: (0, rF.jsx)(WF.b, {
            name: "camera-alt"
          })
        }), null !== ZF ? (0, rF.jsx)(aV.d, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: ZF
        }) : uF.length > 0 && (0, rF.jsxs)(aV.d, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (NF.current) return;
            NF.current = !0;
            const [FF] = iA;
            FC(iA.slice(1));
            const LF = LF => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", LF), (0, YA.b)(FF, FF.name), CF("saved", FF)
            };
            (0, xA.k)(FF).then((yF => {
              "needsTap" === yF ? LF(yF) : CF(yF, FF)
            }), LF).catch(JF).finally((() => {
              NF.current = !1
            }))
          },
          children: [(0, rF.jsx)(WF.b, {
            name: "image"
          }), FF("screenshotMode:savePhoto"), uF.length > 1 && ` (${uF.length})`]
        })]
      })
    }
    var EC = yF(7727),
      VC = yF(7802);
    const UC = (0, UF.forwardRef)((function(FF, LF) {
        let {
          text: yF,
          className: EF,
          children: VF
        } = FF;
        return yF.hasText ? (0, rF.jsx)("div", {
          ref: LF,
          className: pF()("HudTextPanel", EF, {
            NoBackground: !yF.showBackground
          }),
          children: null !== VF && void 0 !== VF ? VF : (0, rF.jsx)(NF.b, {
            text: yF.content
          })
        }) : null
      })),
      ZC = (0, UF.memo)((function() {
        const FF = (0, MF.m)("middleTextTop"),
          [LF, yF] = (0, UF.useState)(null),
          EF = (0, UZ.L)(LF);
        return FF.hasText ? (0, rF.jsx)("div", {
          className: pF()("MiddleTextTopContainer", {
            MiddleTextTopBelow: EF
          }),
          children: (0, rF.jsx)(UC, {
            ref: yF,
            className: "MiddleTextTop",
            text: FF
          })
        }) : null
      }));
    var pC = yF(713),
      uC = yF(7066);
    const HC = (0, UF.memo)((function() {
      const {
        t: FF
      } = (0, aF.H)(), [LF, yF] = (0, UF.useState)(!1), EF = (0, UF.useRef)(!1), VF = function(FF) {
        let {
          gameNameWithVariation: LF,
          lobbyName: yF
        } = FF;
        if ((0, pC.e)(LF)) return "customGame";
        if ((0, vu.q)(yF)) return "lobby";
        return null
      }((0, OF.i)("connectedGame"));
      if (!VF || LF) return null;
      const ZF = uC.d[VF];
      return (0, rF.jsx)(yu.e, {
        tooltipInner: (0, rF.jsx)("div", {
          children: FF(ZF.reportButtonTooltip)
        }),
        children: (0, rF.jsx)("div", {
          children: (0, rF.jsx)(qV.N, {
            onClick: () => {
              EF.current || (EF.current = !0, (0, uC.e)(ZF).then((FF => {
                null !== FF && void 0 !== FF && FF.selectedPolicyId && (JF.gameBridge.send("reportLobbyOrGame", {
                  target: VF,
                  policy: FF.selectedPolicyId,
                  details: FF.kp
                }), yF(!0))
              })).finally((() => {
                EF.current = !1
              })))
            }
          })
        })
      })
    }));
    var NC = yF(39355);
    const rC = (0, UF.memo)((function(FF) {
      let {
        logoFace: LF
      } = FF;
      const {
        t: yF
      } = (0, aF.H)(), {
        userContext: EF,
        isUserContextUpdating: VF
      } = (0, BV.e)(), {
        lobbyName: ZF,
        shownLobbyName: pF
      } = (0, OF.i)("connectedGame"), uF = (0, NC.d)(), [HF, NF] = (0, UF.useState)(null);
      return (0, UF.useEffect)((() => {
        VF || Zp.b.getFavouriteLobbies(EF).then((FF => {
          console.log("Got favourite lobbies", FF), NF(FF)
        }))
      }), [VF, EF]), (0, rF.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, rF.jsxs)("div", {
          className: "InGameHeaderLogo",
          onMouseDown: FF => {
            FF.stopPropagation(), FF.preventDefault()
          },
          onClick: () => {
            HL.e.toggleFromKey(NL.I)
          },
          children: [LF && (0, rF.jsx)(sp.c, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, rF.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, rF.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === uF && (0, rF.jsx)(sp.c, {}), uF]
        }), (0, rF.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, rF.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: pF
        }), (0, vu.q)(ZF) && (0, rF.jsx)(yu.e, {
          tooltipInner: (0, rF.jsx)("div", {
            children: yF(null !== HF && HF.includes(ZF) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, rF.jsx)("div", {
            children: (0, rF.jsx)(qV.q, {
              isLiked: null !== HF && HF.includes(ZF),
              onClick: () => {
                try {
                  if (!HF) return;
                  HF.includes(ZF) ? (Zp.b.unfavouriteLobby(EF, ZF).catch((FF => {
                    console.error("Failed to favourite lobby", FF)
                  })), NF(HF.filter((FF => FF !== ZF)))) : (Zp.b.favouriteLobby(EF, ZF).catch((FF => {
                    console.error("Failed to favourite lobby", FF)
                  })), NF([...HF, ZF]))
                } catch (FF) {
                  console.error("Failed to like lobby", FF)
                }
              },
              isLoading: null === HF
            })
          })
        }), (0, rF.jsx)(HC, {})]
      })
    }));
    var AC = yF(4542),
      CC = yF(4210);

    function JC(FF) {
      let {
        hudId: LF,
        glyph: yF,
        name: EF,
        noaAction: VF,
        analyticsClick: UF,
        onClick: ZF,
        touchPressOn: uF = "pointerup",
        cameraKeeper: HF = !1,
        children: NF
      } = FF;
      const {
        isTouchScreen: AF
      } = (0, QF.k)(["isTouchScreen"]);
      return (0, rF.jsxs)(qV.R, {
        className: pF()("LeftMenuButton", null !== LF && GL.n[LF]),
        title: EF,
        analyticsClick: UF,
        showPress: !0,
        touchPressOn: uF,
        cameraKeeper: HF && AF,
        focusOnClick: !1,
        onClick: ZF,
        children: [yF, (0, rF.jsx)("span", {
          className: "VisuallyHidden",
          children: EF
        }), NF && (0, rF.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: NF
        }), null !== VF && !AF && (0, rF.jsx)(BA.c, {
          className: "LeftMenuButtonKey",
          noaAction: VF,
          padHidesKey: !0
        })]
      })
    }
    const GC = (0, UF.memo)((function(FF) {
        let {
          showChat: LF
        } = FF;
        const {
          isTouchScreen: yF
        } = (0, QF.k)(["isTouchScreen"]), EF = (0, HL.l)(), VF = (0, kL.e)(), ZF = (0, CC.o)(), {
          t: uF
        } = (0, aF.H)(), HF = (0, dZ.r)((0, pE.c)().hudElements, !0).join(), NF = ((0, NL.q)(EF) || !(0, NL.f)(EF)) && !(yF && VF), AF = (0, UF.useRef)(!1);
        return (0, UF.useLayoutEffect)((() => {
          if (yF && "" !== HF) return CF.j.Hr(GL.r), () => {
            CF.j.Hr(GL.r)
          }
        }), [yF, HF, NF, LF]), NF ? (0, rF.jsxs)("div", {
          className: pF()("LeftMenuButtons", {
            Fill: !yF
          }),
          "data-holds-camera-keeper": yF ? "" : void 0,
          onPointerDownCapture: () => {
            AF.current = (0, Ry.c)()
          },
          children: [(0, rF.jsx)(JC, {
            hudId: "settings",
            glyph: (0, rF.jsx)(sp.c, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }),
            name: uF("general:menu"),
            noaAction: "OpenSettings",
            cameraKeeper: !0,
            onClick: () => {
              HL.e.toggleFromKey(NL.I)
            }
          }), yF && LF && (0, rF.jsx)(JC, {
            hudId: "menuChat",
            glyph: (0, rF.jsx)(WF.b, {
              name: "comment-dots"
            }),
            name: uF("general:chat"),
            noaAction: null,
            onClick: () => {
              AF.current || (0, Ry.q)()
            }
          }), Ey.featureFlags.useSocialFeatures && (0, rF.jsx)(JC, {
            hudId: "social",
            glyph: (0, rF.jsx)(WF.b, {
              name: "user-group"
            }),
            name: uF("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              HL.e.openPage(SF.m.SOCIAL)
            },
            children: (0, rF.jsx)(AC.c, {})
          }), (0, rF.jsx)(JC, {
            hudId: "perspective",
            glyph: (0, rF.jsx)(WF.b, {
              name: "video"
            }),
            name: uF("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            onClick: FF => {
              (0, cy.g)(Ky.r.Pov, FF.nativeEvent)
            }
          }), (0, rF.jsx)(JC, {
            hudId: "emotes",
            glyph: (0, rF.jsx)(WF.b, {
              name: CC.f.icon
            }),
            name: uF("general:emotes"),
            noaAction: CC.f.noaAction,
            onClick: CC.f.open
          }), !yF && ZF.map((FF => (0, rF.jsx)(JC, {
            hudId: null,
            glyph: (0, rF.jsx)(WF.b, {
              name: FF.icon
            }),
            name: uF("general:invite"),
            noaAction: FF.noaAction,
            onClick: FF.open
          }, FF.id)))]
        }) : null
      })),
      eC = (0, UF.memo)((function() {
        const FF = (0, MF.c)();
        return (0, rF.jsx)(rF.Fragment, {
          children: FF.map(((FF, LF) => (0, rF.jsx)(UC, {
            className: "HeaderChip",
            text: FF
          }, LF)))
        })
      }));
    var bC = yF(39191);
    const vC = (0, UF.memo)((function(FF) {
      let {
        position: LF
      } = FF;
      return (0, ky.b)("experimentalNewHud") ? (0, rF.jsx)(QC, {
        position: LF
      }) : null
    }));

    function QC(FF) {
      let {
        position: LF
      } = FF;
      const {
        clientEscMenuOptions: yF,
        sessionReplayRecording: EF,
        isTouchScreen: VF
      } = (0, QF.k)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), UF = (0, MF.j)("hideCoordinates"), {
        t: ZF
      } = (0, aF.H)();
      return (0, bC.d)(yF, VF) !== LF ? null : (0, rF.jsxs)("div", {
        className: pF()("HudInfo", {
          TopLeft: "topLeft" === LF,
          TopRight: "topRight" === LF,
          BottomLeft: "bottomLeft" === LF,
          Hotbar: "hotbar" === LF,
          Touch: VF
        }),
        children: [(0, rF.jsx)("div", {
          className: pF()("HudInfoSegment", {
            Hidden: !yF.showFPS
          }),
          children: (0, rF.jsx)(RA, {
            show: yF.showFPS,
            asText: EF,
            outlined: !0
          })
        }), !UF && yF.showCoordinates && (0, rF.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": ZF("hudInfo:worldPosition"),
          children: [(0, rF.jsx)(WF.b, {
            name: "globe"
          }), (0, rF.jsx)(fA, {
            outlined: !0
          })]
        }), !UF && yF.showChunkCoordinates && (0, rF.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": ZF("hudInfo:chunk"),
          children: [(0, rF.jsx)(WF.b, {
            name: "grid-2"
          }), (0, rF.jsx)(tA, {
            outlined: !0
          })]
        }), (0, rF.jsx)("div", {
          className: "HudInfoChips",
          children: (0, rF.jsx)(eC, {})
        })]
      })
    }
    const MC = (0, UF.memo)((function(FF) {
      let {
        showChat: LF
      } = FF;
      const {
        isTouchScreen: yF
      } = (0, QF.k)(["isTouchScreen"]), EF = (0, UF.useRef)(null), VF = (0, UF.useRef)(null), ZF = (0, UF.useRef)(null);
      return (0, UF.useLayoutEffect)((() => {
        const FF = (0, UZ.S)(EF.current, document.documentElement, UZ.h),
          LF = (0, UZ.S)(VF.current, ZF.current, "--chat-column-height");
        return () => {
          FF(), LF()
        }
      }), []), (0, rF.jsxs)(rF.Fragment, {
        children: [(0, rF.jsxs)("div", {
          className: UZ.o,
          ref: EF,
          "data-holds-camera-keeper": yF ? "" : void 0,
          children: [(0, rF.jsx)(rC, {
            logoFace: !1
          }), (0, rF.jsx)(GC, {
            showChat: LF
          })]
        }), (0, rF.jsx)("div", {
          className: "TopLeftElements",
          ref: VF,
          "data-holds-camera-keeper": "",
          children: (0, rF.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: LF && (0, rF.jsx)(Dy, {})
          })
        }), (0, rF.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: ZF,
          children: (0, rF.jsx)(vC, {
            position: "topLeft"
          })
        })]
      })
    }));
    var wC = yF(12839),
      aC = yF(42760),
      RC = yF(10144),
      qC = yF(42766),
      gC = yF(39257),
      fC = yF(3889),
      tC = yF(3400),
      XC = yF(3439),
      kC = yF.n(XC);
    const PC = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      nC = "EV_boolean",
      IC = "EV_double",
      DC = "EV_string",
      WC = "EV_doubleArr",
      KC = "EV_armour",
      cC = "EV_other",
      mC = "EV_cosmetics",
      hC = "OEV_boolean",
      zC = "OEV_int",
      BC = "OEV_double",
      oC = "OEV_string",
      sC = "OEV_stringArr",
      SC = "OEV_meshScaling",
      lC = "IV_int",
      OC = "IV_string",
      jC = "IV_doubleArr",
      YC = "IV_double",
      xC = "HV_int",
      TC = "HV_slots",
      iC = "EnvV_string",
      dC = "EnvV_double",
      FJ = "EnvV_doubleArr",
      LJ = "EnvV_boolean",
      yJ = {
        type: DC,
        name: DC,
        position: WC,
        rotation: WC,
        scale: IC,
        speed: IC,
        jumping: nC,
        crouching: nC,
        cameraPitch: IC,
        armSwinging: nC,
        heldItemName: DC,
        heldItemEnchantmentTier: DC,
        pose: DC,
        followingEId: DC,
        ridingVehicleEId: DC,
        leaderboardTop: DC,
        meshKind: DC,
        meshOpts: DC,
        followingOffset: WC,
        shouldMatchFollowingEntityRotation: nC,
        meshOffset: WC,
        baseRenderHeading: IC,
        armour: KC,
        GA: cC,
        playerCustomisations: mC,
        variation: DC,
        metaInfo: DC,
        soundName: DC,
        volume: IC,
        refDistance: IC,
        maxHearDist: IC,
        rate: IC,
        aiState: DC,
        meshAttachments: DC,
        meshParticleSystems: DC,
        breaking: DC
      },
      EJ = {
        opacity: BC,
        zIndex: zC,
        overlayColour: oC,
        canSee: hC,
        meshScaling: SC,
        nameTagInfo: oC,
        multilineTextBox: oC,
        hasPriorityNametag: hC,
        ranks: sC,
        nameColour: oC,
        _isAlive: hC,
        _invisibleEffect: hC,
        _invincible: hC,
        killfeedColour: oC,
        hideNameSeed: zC,
        _glowingEffect: hC,
        lockHeadToBody: hC
      },
      VJ = {
        itemName: OC,
        amount: lC,
        position: jC,
        size: YC,
        attributes: OC
      },
      UJ = {
        skyBox: iC,
        fogColourOverride: iC,
        fogChunkDistanceOverride: dC,
        cameraTint: FJ,
        fogOnSkybox: LJ,
        fogBlockDistanceOverride: dC
      },
      ZJ = {
        type: "array",
        items: "double"
      },
      pJ = {
        type: "array",
        items: "int"
      },
      uJ = {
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
      HJ = {
        type: "map",
        values: ZJ
      };

    function NJ(FF, LF) {
      return {
        type: "record",
        name: FF,
        fields: [{
          name: "x",
          type: LF
        }]
      }
    }
    const rJ = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", NJ(hC, "boolean"), NJ(zC, "int"), NJ(BC, "double"), NJ(oC, "string"), NJ(sC, {
              type: "array",
              items: "string"
            }), NJ(SC, HJ)]
          }]
        }
      },
      AJ = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", NJ(nC, "boolean"), NJ(IC, "double"), NJ(DC, "string"), NJ(WC, ZJ), NJ(KC, uJ), NJ(cC, rJ), NJ(mC, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      CJ = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", NJ(lC, "int"), NJ(OC, "string"), NJ(YC, "double"), NJ(jC, ZJ)]
          }]
        }
      },
      JJ = {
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
      GJ = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", NJ(xC, "int"), NJ(TC, JJ)]
        }]
      },
      eJ = {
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
      bJ = {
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
      vJ = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", NJ(iC, "string"), NJ(dC, "double"), NJ(FJ, ZJ), NJ(LJ, "boolean")]
          }]
        }
      },
      QJ = [{
        name: "eA",
        type: "record",
        fields: [{
          name: "pos",
          type: pJ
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
          type: pJ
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
      MJ = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "PF",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "DF",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "WF",
              type: ["null", "string", ZJ],
              default: null
            }, {
              name: "KF",
              type: ["null", "double"],
              default: null
            }, {
              name: "cF",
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
          name: "wU",
          type: "string"
        }, {
          name: "aU",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "RU",
          type: "double"
        }, {
          name: "qU",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "AU",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: ZJ
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "qF",
          type: "string"
        }, {
          name: "aF",
          type: ["null", "double"],
          default: null
        }, {
          name: "RF",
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
          name: "GU",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "eU",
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
      wJ = [{
        name: "position",
        type: ZJ
      }, {
        name: "direction",
        type: ZJ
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

    function aJ() {
      const FF = [{
        name: "entities",
        type: {
          type: "map",
          values: AJ
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: CJ
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: wJ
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
              items: GJ
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", eJ],
        default: null
      }];
      return FF.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "qF",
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
      }), FF.push({
        name: "uiElements",
        type: bJ
      }, {
        name: "environment",
        type: vJ
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: QJ
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: MJ
        }
      }), FF
    }
    const RJ = {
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
                name: "Kr",
                type: "int"
              }, {
                name: "position",
                type: ZJ
              }, {
                name: "direction",
                type: ZJ
              }, {
                name: "easing",
                type: ZJ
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
    let qJ;

    function gJ(FF) {
      if (9 === FF) return qJ ??= (LF = [{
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
            name: "bA",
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
              type: pJ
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
            fields: aJ()
          }
        }
      }, RJ], kC().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: LF
      }, {
        Qr: Object.create(null)
      })), qJ;
      var LF
    }
    var fJ = yF(42769);
    let tJ, XJ, kJ, PJ;
    const nJ = 12;
    var IJ, DJ;
    const WJ = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, 16, 512, 96, 4, 15, 2, 1023, 127, 31, 128, 18, 32, 5, 24, 10, 19, 64, 65535, 909522486, 1549556828, 256, 55296, 56319, 56320, 57343, 65536, 2047, 192, 224, 2097151, 240, 22, 11, 25, 17, 28, 34, 39, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 9, 126, !0, 123, 140, !1];

    function KJ(FF) {
      return typeof BG !== WJ[5] && BG ? (new BG).decode(new oG(FF)) : typeof sG !== WJ[5] && sG ? sG.from(FF).toString("utf-8") : OG(FF)
    }

    function cJ() {}

    function mJ() {
      mJ = function() {}
    }
    var hJ, zJ;
    mJ(IJ = {}, DJ = ["s;Wk&<kn:sbLlYM;?;6d=zltOGEv%7;bO1qR", 'DO4[f"x!o%r;hwcdvfpu~x5yi%b(PaGeU.L', '7Cw*"%TjP],4wkFdr^}8%7!pnD]s:?K1CpAN+!}cX?>(<i)n"?w*jq3', "[;+&9zo.cCS`2OcFDl)Na`Ob+blgHazF%LA", "ThvHfGJtsDWm]q9eGLn>UqdE{%M[{k=t8&YcUxPEe?YIa?N/8)jZS5uchbP8K", '"YGc77bjOP$BpqA;V=^>et8Joptv=6vbr*TN=C6[bP', "rIYcRqrGlm^{,vZ;#>{u?7ZW7SV_[OAn~h.Oq_>WeSNJJa|dT:Cdg", "U:<R<@?Jfgri(vn)uJ~@Z,Xn]P8dXL4I^,_HD(_PuXHv{ED", "?YqJrxAe.pERWAg)", "%:Fug!GW=SC`H0S.nCc@4.KTHYGjGYM6p>}&#&>GZ^J(A4UJV3", "EJ/cJ_IJ=?V{Oa^IKG/{|zri{7)(6;i", "Ls/OS`[qISI%G},E[K", "vh3Cs:L(DGpv)6rEV&8h", "?],1<V:yVi!G}2<.?Y6d(*;W1D", "2L}jqVbJQb%{!_m47ILr1&hqOD", 'Upw1+`YAg7MLW"^I$VP*S(iW)GRFM/v1bGL', "nXJ8eC}nhb(_{OrE6HpFh%5E5Dc?fk", "Yh8`?<_hqb*B%iIJY&?@qW8K.p", "G])J}QdnH%.pnw/15{~MWO[+YnxOaDiS!f/h", '|]aHTN,PTY1R4vrll&~M.,pK`mdcoF@/N><cD`U7OH"M!_&1^3', "xY~@5(Sy;b0GcF%E0L!&3X@i@mdvz?E)n=8ka`fbh75yN=&n3CK", "g.8`|6^!anq1C;mb", 'y&#{"Q?TxV{~7"`6p^(d^ymTgU*}K', "$MhcD*7E&S", "9d&Oe{encH.:_Ln.hk0@^v.[)GKA$Xa.z:NM", "nnf82c3", "OHevH:?IHpdj[OXq;*E[^>sy&UJ7H:|B7fSjg", '`]xC:04JephW>"Y={pNuxf$tN%zMVDLEvfw1W@KTn^+uY2B)8>;dJz3', 'f>wcUx%AKC/:"O{b;=oJsvON??_kK', 'E.zJK+u[Ygs@uaGE7L9M9f!ihRz~zW+.Y&PJn2;^bb"4SDl4vVg8BcJWj', "hG@QE&/N{]E>u&m6BJ:{(<NTXY#}VDI)|pL", "5Y1d&8giOD<s[;W=uyS@dc2^~^OV{X1e6]aZaq`7J%D8t=e=M*)v|Z8IAPn(K", "Q.P@^XrT0^s@$EsE04rj@*M7ymbNnQ,n.*pN{(1bDPdS!_{/H;>@#Z{K", "p&Fvr2giMS3h4q^I0:uCf@Vc;CpFNY0.knM[&*=qQC=", "I&w8gzv71nivxz{byh7>R+)AxXJjaW9q<3", 'JIaZI`ltbXydi:L;.C,r$&P+[nSvr0".GHZNXxMEa^3hCwFeqHTCV/}E=Y*kK', 'x}*@g`#)xn"</YyFy]]>d5q[??osA;[p:lah4WTifsYRK', ":>35w0y_5VlgF=SFX%SJj%R[X?uv_XNb;L5cZ{n__P$~v:4I(3", "sh6kjx!JB7<s@v9Tl,zM&XoEnCc{R=8tv:K[<NsP3P@mHv^J[HL", '<&Z>+c~T~C{y&6$t5V"<Z?3', "ZLEhj*}cep61.L%p~LK5nQucr", "]IU{4!3", "1CJji`!Is^KN@(klw)}kYQ4jvpS;^X/4vVkJZ_Ijv]ljkFO=*3", "i^Xjw>WWk", "LlH[6W$JrU3>:?2FAnyjT_3MrUwm(k", "2?^ux2qEnC~@%67emlt@tts72^O(mz}6C,1Hy_$ppPH]PFzF_3", "rt(R%v>iF]R[.LUpLJ`Qtteydp[vYYn/", "0:MhT,7A", 'vLfjL+*7GnpN$E}4h,Q<;VhMys]4}Ol4t*q@e}FT%?GywEr;_>D5>"NK', "8YKC]vQy_^]_}YOFnCzJOO2j{S+}$kuIdIp[t5qqlY{@w:T1$%W{;_1WOX>", "^>o*H`>KaDhhm=%[+LR>`*y7nG]sB;rEYXYZL+<TVi", "(S]Ch:nM5MFj+4pF8:l*acx>h", 'b=tuT,sPM]]dPzHb"LCci`IKGP;g?6t4tX!j|WlbtX[%/AAE{>;jP+eEh', "n.NM)?ncbPjiK", 'LtrQH`:7QXjNn"l68)EZP', '@4fjp^ti"CRvyis;?,EF"2Vyem.xR;a.{Sh1,*XA', "k^pF_zC_WGGdl6[EF)/Hk+jGh", "lP[8mQ)[QXm,^kL;_mt@?@WTw%2y<kOFZh~JdcL4j", '"h/dsyItPpFixY,65,AFt59PXM8jF6B)v%$Mz(r42CqR^kh', "8pRus0bK", "2>xk+`C7Bioswv^do)0Q8G]K", 'UL5cZ.uqTpc_R"Q.w?~<{XPqOG(g^a.nwYp>F', "h^E[),Pn.SNVP?Sd1HT[|z^!!bJcB2f/bG:Fq_Ot:X4Ffk`buJL", "C=MH`QN^Ds:{JwP/T]jC4`!j3H!QiauqkCfRd!}787:?yi0Th,5&7}TG+U4", "TI/kK8d*1gu8n;It", '+di8M)UELPAF)w<d#mZh!`~taXC4K0/1.CC`<"R7j', "~H#{v2bJ]X*@ov}n&%9@Z,3", "T&Jj@qC[n^u?54/1nJeF3vzK", "zdCkx%mb$Y*O2q`=_4_{5qoAepcj|=Y.u;ycP:X[%DRSnr", "?I~@g`!I=p", "CH}c)cVySb#XFA7q}C;1lwEqtPU?G}dt2hGH,)/jXMTE16[pmyh`R(<K", "+S0*gcacKP,sx=%Jm&K", '>>(=Ttzjsbnv[QfF1Duh^>ay(bl?);];Ohvho"YM"bQ`Gz!FRyI`rxGK', 'e;[k.{P}8i{OEW?eDX0*x2fWEiQV,L0F/hRv"^}y7p.', '/;4C52Pn@Y}B&YFdDuc*kq<N5M[1"OOFHG|hl"RnWDvdF"&;;:NQpc_7k', "4CvhcV?Wh8]sAru;R*dRKvL<q^)g52O/016k.NAMBU0ria)[M^1d&Q!pci8", "1P?<zfdqy<6jK", "#:SjJtGNoY3>/A", ",>}&kxk7)H|nz=]quy1[4?:7aD~s`DKl_}A", "uP|kD%~^z^1?&YBFE&p5|Q0*N?o", "|flJ=c<iY?cVAwv=$><Rfwe[IUogoWj6`3", "*])Fft(^jRVjg:[[FIcJ45{JXpcV6w.n&SAFB5+.nPpv1?_F(;A>a", "IHIZYQc_k", "kXX*@8ocbHRa`z];", ")Rm<)y2D", "x!^}WwzD", "HZJ,}", "FDzdHC{H", "?4J_^StH", "::D@+", "v*:kLi+u", "#cAV", "YJEUq7p/ef)27*r7ZkBV", '!IV^0!BaD|d",FOZZB&U', "VT]Ph30cU:CDdr=%!POV", "M1(UEPe!iVY+h{^Z!JlV", "w0{.AsvX", "7rN74SnX", "xGmLk", "7rN7#*EK", ">q{lb", "(tZI,XSV,+;%&X]A", "IJK&L+0^[jzybj|(", ">t4sod+{u>..qlJg", "vJHy<mF2.xY1l]tJ", "yXSdk6SMkN<m)mI", "XM_2x,.A", ",N:W", '"G<ci$4I)CyF$m[$od?W', "BYWl(B?J2e;1u^*oo?jc", "WXvwZ!(Ncrf2;[7tBw*W", 'LO0c<w)BkW"_ZEloBG+W', '"l@Si=<A', "_|u_*QfA", "YaZdO", "|t@Wrg[9", "pC0pD%GH", "TO@uE", '.aYI9c"s9hvyzcTi', "IB{zWhLSO<M5^<X.", "8am:}[h]68||#*BK", "kB+5ZDl>|4$P*TaB", '5c"[Ee"&EHZD/DI', "syALhSRE", 'CSF"Kw3E', "pLXr(", "`<jb", '{<F"k}#E', "eLCn", "~<82+?IE", '@A=$zU"p', "PmxE1gtY", "5y$Tw6[Y", 'A"Efmp?', "0f=SWTX72", '"PvIc}4}V', "~y!MJDRp2", "XsnPx~|}b@>Zk]O5hs)&]qC", 'p&h;drW=N9BiY(M"%L[R)WZoS8lT1n4', '}.q+"l@V4#Yxv`Bu9.P~`eA', "XsnPx~|}%`(H,hvzfV$[w|Kib@>Zk]m", 'XsnPx~|}%`N"P(3Kd5n[P6Q}~X`', "YFehZ<C", ']s)&;_"p', "Mw+[", ")wgl", "Tf%.", "cwx8,ifp"]), mJ(zG = function() {
      var FF, LF, yF, EF = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      mJ(FF = void 0, LF = []);
      try {
        mJ(FF = Object, LF[WJ[11]]("".__proto__.constructor.name))
      } catch (oG) {}
      FF: for (yF = WJ[0]; yF < EF[WJ[4]]; yF++) try {
        var VF;
        for (FF = EF[yF](), VF = WJ[0]; VF < LF[WJ[4]]; VF++)
          if (typeof FF[LF[VF]] === WJ[5]) continue FF;
        return FF
      } catch (oG) {}
      return FF || this
    }() || {}, BG = zG.TextDecoder, oG = zG.Uint8Array, sG = zG.Nr, SG = zG.String || String, lG = zG.Array || Array, OG = function() {
      var FF, LF, yF = new lG(WJ[27]);
      return mJ(FF = SG[WJ[8]] || SG.fromCharCode, LF = []),
        function(EF) {
          var VF, UF, ZF, pF;
          for (mJ(UF = void 0, ZF = EF[WJ[4]], LF[WJ[4]] = WJ[0]), pF = WJ[0]; pF < ZF;) mJ(UF = EF[pF++], UF <= WJ[25] ? VF = UF : UF <= 223 ? VF = (UF & WJ[26]) << WJ[7] | EF[pF++] & WJ[6] : UF <= 239 ? VF = (UF & WJ[22]) << WJ[10] | (EF[pF++] & WJ[6]) << WJ[7] | EF[pF++] & WJ[6] : SG[WJ[8]] ? VF = (UF & WJ[9]) << WJ[28] | (EF[pF++] & WJ[6]) << WJ[10] | (EF[pF++] & WJ[6]) << WJ[7] | EF[pF++] & WJ[6] : (VF = WJ[6], pF += WJ[17]), LF[WJ[11]](yF[VF] || (yF[VF] = FF(VF))));
          return LF.join("")
        }
    }()), (() => {
      function FF(FF) {
        return typeof IJ[FF] === WJ[5] ? IJ[FF] = function(FF) {
          var LF, yF, EF, VF, UF, ZF, pF;
          for (mJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = WJ[0], UF = WJ[0], ZF = -WJ[1]), pF = WJ[0]; pF < yF; pF++) {
            var uF = '?eDfWMdlst:A4cpZ/@2uQhvBV*}E(IYH<Jrm+b$C_]~3>;FqO`n{[!LS")g=zi15P&kXRw,j0xoNUy%G.|8^7T6a#9K'.indexOf(LF[pF]);
            if (uF !== -WJ[1])
              if (ZF < WJ[0]) ZF = uF;
              else {
                mJ(ZF += uF * WJ[12], VF |= ZF << UF, UF += (ZF & WJ[13]) > WJ[14] ? WJ[15] : WJ[16]);
                do {
                  mJ(EF.push(VF & WJ[3]), VF >>= WJ[2], UF -= WJ[2])
                } while (UF > WJ[9]);
                ZF = -WJ[1]
              }
          }
          return ZF > -WJ[1] && EF.push((VF | ZF << UF) & WJ[3]), KJ(EF)
        }(DJ[FF]) : IJ[FF]
      }
      const LF = WJ[18],
        yF = FF(84) + FF(85) + FF(86),
        EF = [WJ[0], WJ[1], WJ[23], WJ[17]].map((FF => {
          let LF = WJ[0];
          for (let EF = WJ[17]; EF >= WJ[0]; EF--) {
            function VF(FF) {
              var LF, yF, EF, VF, UF, ZF, pF;
              for (mJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = WJ[0], UF = WJ[0], ZF = -WJ[1]), pF = WJ[0]; pF < yF; pF++) {
                var uF = 'icHXU@sbfopG0ME:3n{"Y=P4q!#Nd+AhWl]6m&[^taeR(rKSQT18J_?I.g%$7LCjOB|uDVZ9*F/>52v<yx,}w`;z~)k'.indexOf(LF[pF]);
                if (uF !== -WJ[1])
                  if (ZF < WJ[0]) ZF = uF;
                  else {
                    mJ(ZF += uF * WJ[12], VF |= ZF << UF, UF += (ZF & WJ[13]) > WJ[14] ? WJ[15] : WJ[16]);
                    do {
                      mJ(EF.push(VF & WJ[3]), VF >>= WJ[2], UF -= WJ[2])
                    } while (UF > WJ[9]);
                    ZF = -WJ[1]
                  }
              }
              return ZF > -WJ[1] && EF.push((VF | ZF << UF) & WJ[3]), KJ(EF)
            }

            function UF(FF) {
              return typeof IJ[FF] === WJ[5] ? IJ[FF] = VF(DJ[FF]) : IJ[FF]
            }

            function ZF() {
              console.log((function(FF) {
                var LF, yF, EF, VF, UF = FF.length;
                for (mJ(LF = [], yF = WJ[0], EF = WJ[0], FF.sort(((FF, LF) => FF - LF))), VF = WJ[0]; VF < UF; VF++)
                  if (!(VF > WJ[0] && FF[VF] === FF[VF - WJ[1]]))
                    for (mJ(yF = VF + WJ[1], EF = UF - WJ[1]); yF < EF;)
                      if (FF[VF] + FF[yF] + FF[EF] < WJ[0]) yF++;
                      else if (FF[VF] + FF[yF] + FF[EF] > WJ[0]) EF--;
                else {
                  for (LF.push([FF[VF], FF[yF], FF[EF]]); yF < EF && FF[yF] === FF[yF + WJ[1]];) yF++;
                  for (; yF < EF && FF[EF] === FF[EF - WJ[1]];) EF--;
                  mJ(yF++, EF--)
                }
                return LF
              }))
            }
            UF(87) + "v" in cJ && ZF(), LF = LF << WJ[2] | yF[UF(WJ[14]) + UF(89)](FF * WJ[21] + EF)
          }
          return LF >>> WJ[0]
        })),
        VF = (FF, LF) => (function(FF) {
          return typeof IJ[FF] === WJ[5] ? IJ[FF] = function(FF) {
            var LF, yF, EF, VF, UF, ZF, pF;
            for (mJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = WJ[0], UF = WJ[0], ZF = -WJ[1]), pF = WJ[0]; pF < yF; pF++) {
              var uF = 'HuxEj}k{R/tp?bAYFv*"n$]Nw@1z^[OJZ`hr!ifVs5qL0el<m%XTdI),PW&DBa79S_;3g6U~>C4c#(G8=K.2yo|M:+Q'.indexOf(LF[pF]);
              if (uF !== -WJ[1])
                if (ZF < WJ[0]) ZF = uF;
                else {
                  mJ(ZF += uF * WJ[12], VF |= ZF << UF, UF += (ZF & WJ[13]) > WJ[14] ? WJ[15] : WJ[16]);
                  do {
                    mJ(EF.push(VF & WJ[3]), VF >>= WJ[2], UF -= WJ[2])
                  } while (UF > WJ[9]);
                  ZF = -WJ[1]
                }
            }
            return ZF > -WJ[1] && EF.push((VF | ZF << UF) & WJ[3]), KJ(EF)
          }(DJ[FF]) : IJ[FF]
        }(90) + "5" in cJ && function() {
          var FF = function() {
            var FF, LF, yF = WJ[0];

            function EF(FF) {
              return HF(pF(AF(FF)))
            }

            function VF(FF, LF) {
              return HF(uF(AF(FF), AF(LF)))
            }

            function UF(FF, LF) {
              return NF(uF(AF(FF), AF(LF)))
            }

            function ZF(FF, LF, yF) {
              return rF(uF(AF(FF), AF(LF)), yF)
            }

            function pF(FF) {
              return JF(RF(CF(FF), FF.length * WJ[2]))
            }

            function uF(FF, LF) {
              var yF, EF, VF = CF(FF);
              VF.length > WJ[18] && (VF = RF(VF, FF.length * WJ[2]));
              var UF = Array(WJ[18]),
                ZF = Array(WJ[18]);
              for (yF = WJ[0]; yF < WJ[18]; yF++) mJ(UF[yF] = VF[yF] ^ WJ[36], ZF[yF] = VF[yF] ^ WJ[37]);
              return EF = RF(UF.concat(CF(LF)), WJ[19] + LF.length * WJ[2]), JF(RF(ZF.concat(EF), WJ[19] + WJ[38]))
            }

            function HF(FF) {
              var LF, EF, VF, UF;

              function ZF(FF) {
                var LF, yF, EF, VF, UF, ZF, pF, uF = '1XKYOguZ"mPGq3Ev2kh&T=y+oba7iID>w;#js/:tNnM86SVC05`L?leU([!$H,@BAr|R*fW.d~}<c9Q4^pFJ{_%)z]x';
                for (mJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = WJ[0], UF = WJ[0], ZF = -WJ[1]), pF = WJ[0]; pF < yF; pF++) {
                  var HF = uF.indexOf(LF[pF]);
                  if (HF !== -WJ[1])
                    if (ZF < WJ[0]) ZF = HF;
                    else {
                      mJ(ZF += HF * WJ[12], VF |= ZF << UF, UF += (ZF & WJ[13]) > WJ[14] ? WJ[15] : WJ[16]);
                      do {
                        mJ(EF.push(VF & WJ[3]), VF >>= WJ[2], UF -= WJ[2])
                      } while (UF > WJ[9]);
                      ZF = -WJ[1]
                    }
                }
                return ZF > -WJ[1] && EF.push((VF | ZF << UF) & WJ[3]), KJ(EF)
              }

              function pF(FF) {
                return typeof IJ[FF] === WJ[5] ? IJ[FF] = ZF(DJ[FF]) : IJ[FF]
              }
              for (mJ(LF = yF ? pF(WJ[20]) + pF(97) + pF(98) : pF(WJ[20]) + pF(99) + pF(100), EF = "", VF = void 0), UF = WJ[0]; UF < FF.length; UF++) mJ(VF = FF.charCodeAt(UF), EF += LF.charAt(VF >>> WJ[21] & WJ[22]) + LF.charAt(VF & WJ[22]));
              return EF
            }

            function NF(LF) {
              var yF, EF, VF, UF;

              function ZF(FF) {
                var LF, yF, EF, VF, UF, ZF, pF, uF = '[YQFCItTsNDrbc%j]ew7xG!8^2?Ao&0(yuMH6vghV{;J<U9RXl3K5`~$O+B.)}i>k,q4a_|d@"=z#:1PmL*ZS/WEnfp';
                for (mJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = WJ[0], UF = WJ[0], ZF = -WJ[1]), pF = WJ[0]; pF < yF; pF++) {
                  var HF = uF.indexOf(LF[pF]);
                  if (HF !== -WJ[1])
                    if (ZF < WJ[0]) ZF = HF;
                    else {
                      mJ(ZF += HF * WJ[12], VF |= ZF << UF, UF += (ZF & WJ[13]) > WJ[14] ? WJ[15] : WJ[16]);
                      do {
                        mJ(EF.push(VF & WJ[3]), VF >>= WJ[2], UF -= WJ[2])
                      } while (UF > WJ[9]);
                      ZF = -WJ[1]
                    }
                }
                return ZF > -WJ[1] && EF.push((VF | ZF << UF) & WJ[3]), KJ(EF)
              }

              function pF(FF) {
                return typeof IJ[FF] === WJ[5] ? IJ[FF] = ZF(DJ[FF]) : IJ[FF]
              }
              for (mJ(yF = pF(101) + pF(102) + pF(103) + pF(104) + pF(105), EF = "", VF = LF.length), UF = WJ[0]; UF < VF; UF += WJ[17]) {
                var uF, HF = LF.charCodeAt(UF) << WJ[18] | (UF + WJ[1] < VF ? LF.charCodeAt(UF + WJ[1]) << WJ[2] : WJ[0]) | (UF + WJ[23] < VF ? LF.charCodeAt(UF + WJ[23]) : WJ[0]);
                for (uF = WJ[0]; uF < WJ[21]; uF++) UF * WJ[2] + uF * WJ[7] > LF.length * WJ[2] ? EF += FF : EF += yF.charAt(HF >>> WJ[7] * (WJ[17] - uF) & WJ[6])
              }
              return EF
            }

            function rF(FF, LF) {
              var yF, EF, VF, UF, ZF, pF, uF, HF, NF = LF.length;
              for (yF = Array(), EF = Array(Math.ceil(FF.length / WJ[23])), ZF = WJ[0]; ZF < EF.length; ZF++) EF[ZF] = FF.charCodeAt(ZF * WJ[23]) << WJ[2] | FF.charCodeAt(ZF * WJ[23] + WJ[1]);
              for (; EF.length > WJ[0];) {
                for (mJ(HF = Array(), uF = WJ[0]), ZF = WJ[0]; ZF < EF.length; ZF++) mJ(uF = (uF << WJ[18]) + EF[ZF], pF = Math.floor(uF / NF), uF -= pF * NF), (HF.length > WJ[0] || pF > WJ[0]) && (HF[HF.length] = pF);
                mJ(yF[yF.length] = uF, EF = HF)
              }
              for (VF = "", ZF = yF.length - WJ[1]; ZF >= WJ[0]; ZF--) VF += LF.charAt(yF[ZF]);
              for (UF = Math.ceil(FF.length * WJ[2] / (Math.log(LF.length) / Math.log(WJ[23]))), ZF = VF.length; ZF < UF; ZF++) VF = LF[WJ[0]] + VF;
              return VF
            }

            function AF(FF) {
              var LF, yF, EF, VF = "";
              for (LF = -WJ[1]; ++LF < FF.length;) mJ(yF = FF.charCodeAt(LF), EF = LF + WJ[1] < FF.length ? FF.charCodeAt(LF + WJ[1]) : WJ[0]), WJ[39] <= yF && yF <= WJ[40] && WJ[41] <= EF && EF <= WJ[42] && mJ(yF = WJ[43] + ((yF & WJ[24]) << WJ[32]) + (EF & WJ[24]), LF++), yF <= WJ[25] ? VF += String.fromCharCode(yF) : yF <= WJ[44] ? VF += String.fromCharCode(WJ[45] | yF >>> WJ[7] & WJ[26], WJ[27] | yF & WJ[6]) : yF <= WJ[35] ? VF += String.fromCharCode(WJ[46] | yF >>> WJ[10] & WJ[22], WJ[27] | yF >>> WJ[7] & WJ[6], WJ[27] | yF & WJ[6]) : yF <= WJ[47] && (VF += String.fromCharCode(WJ[48] | yF >>> WJ[28] & WJ[9], WJ[27] | yF >>> WJ[10] & WJ[6], WJ[27] | yF >>> WJ[7] & WJ[6], WJ[27] | yF & WJ[6]));
              return VF
            }

            function CF(FF) {
              var LF, yF = Array(FF.length >> WJ[23]);
              for (LF = WJ[0]; LF < yF.length; LF++) yF[LF] = WJ[0];
              for (LF = WJ[0]; LF < FF.length * WJ[2]; LF += WJ[2]) yF[LF >> WJ[30]] |= (FF.charCodeAt(LF / WJ[2]) & WJ[3]) << WJ[31] - LF % WJ[29];
              return yF
            }

            function JF(FF) {
              var LF, yF = "";
              for (LF = WJ[0]; LF < FF.length * WJ[29]; LF += WJ[2]) yF += String.fromCharCode(FF[LF >> WJ[30]] >>> WJ[31] - LF % WJ[29] & WJ[3]);
              return yF
            }

            function GF(FF, LF) {
              return FF >>> LF | FF << WJ[29] - LF
            }

            function eF(FF, LF) {
              return FF >>> LF
            }

            function bF(FF, LF, yF) {
              return FF & LF ^ ~FF & yF
            }

            function vF(FF, LF, yF) {
              return FF & LF ^ FF & yF ^ LF & yF
            }

            function QF(FF) {
              return GF(FF, WJ[23]) ^ GF(FF, WJ[15]) ^ GF(FF, WJ[49])
            }

            function MF(FF) {
              return GF(FF, WJ[7]) ^ GF(FF, WJ[50]) ^ GF(FF, WJ[51])
            }

            function wF(FF) {
              return GF(FF, WJ[9]) ^ GF(FF, WJ[28]) ^ eF(FF, WJ[17])
            }

            function aF(FF) {
              return GF(FF, WJ[52]) ^ GF(FF, WJ[33]) ^ eF(FF, WJ[32])
            }

            function RF(FF, yF) {
              var EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF, CF, JF, GF, eF = new Array(WJ[122], -WJ[123], WJ[124], -WJ[125], WJ[126], -WJ[127], WJ[128], WJ[129]);
              for (EF = new Array(WJ[34]), mJ(FF[yF >> WJ[30]] |= WJ[27] << WJ[31] - yF % WJ[29], FF[(yF + WJ[34] >> WJ[130] << WJ[21]) + WJ[22]] = yF), AF = WJ[0]; AF < FF.length; AF += WJ[18]) {
                for (mJ(VF = eF[WJ[0]], UF = eF[WJ[1]], ZF = eF[WJ[23]], pF = eF[WJ[17]], uF = eF[WJ[21]], HF = eF[WJ[30]], NF = eF[WJ[7]], rF = eF[WJ[9]]), CF = WJ[0]; CF < WJ[34]; CF++) mJ(CF < WJ[18] ? EF[CF] = FF[CF + AF] : EF[CF] = qF(qF(qF(aF(EF[CF - WJ[23]]), EF[CF - WJ[9]]), wF(EF[CF - WJ[22]])), EF[CF - WJ[18]]), JF = qF(qF(qF(qF(rF, MF(uF)), bF(uF, HF, NF)), LF[CF]), EF[CF]), GF = qF(QF(VF), vF(VF, UF, ZF)), rF = NF, NF = HF, HF = uF, uF = qF(pF, JF), pF = ZF, ZF = UF, UF = VF, VF = qF(JF, GF));
                mJ(eF[WJ[0]] = qF(VF, eF[WJ[0]]), eF[WJ[1]] = qF(UF, eF[WJ[1]]), eF[WJ[23]] = qF(ZF, eF[WJ[23]]), eF[WJ[17]] = qF(pF, eF[WJ[17]]), eF[WJ[21]] = qF(uF, eF[WJ[21]]), eF[WJ[30]] = qF(HF, eF[WJ[30]]), eF[WJ[7]] = qF(NF, eF[WJ[7]]), eF[WJ[9]] = qF(rF, eF[WJ[9]]))
              }
              return eF
            }

            function qF(FF, LF) {
              var yF = (FF & WJ[35]) + (LF & WJ[35]);
              return (FF >> WJ[18]) + (LF >> WJ[18]) + (yF >> WJ[18]) << WJ[18] | yF & WJ[35]
            }
            return FF = "", LF = new Array(WJ[58], WJ[59], -WJ[60], -WJ[61], WJ[62], WJ[63], -WJ[64], -WJ[65], -WJ[66], WJ[67], WJ[68], WJ[69], WJ[70], -WJ[71], -WJ[72], -WJ[73], -WJ[74], -WJ[75], WJ[76], WJ[77], WJ[78], WJ[79], WJ[80], WJ[81], -WJ[82], -WJ[83], -WJ[84], -WJ[85], -WJ[86], -WJ[87], WJ[88], WJ[89], WJ[90], WJ[91], WJ[92], WJ[93], WJ[94], WJ[95], -WJ[96], -WJ[97], -WJ[98], -WJ[99], -WJ[100], -WJ[101], -WJ[102], -WJ[103], -WJ[104], WJ[105], WJ[106], WJ[107], WJ[108], WJ[109], WJ[110], WJ[111], WJ[112], WJ[113], WJ[114], WJ[115], -WJ[116], -WJ[117], -WJ[118], -WJ[119], -WJ[120], -WJ[121]), {
              hex: EF,
              b64: UF,
              any: ZF,
              hex_hmac: VF,
              b64_hmac: UF,
              any_hmac: ZF
            }
          }();
          console.log(FF)
        }(), FF << LF | FF >>> WJ[29] - LF),
        UF = (FF, LF, yF, EF, UF) => {
          mJ(FF[LF] += FF[yF], FF[UF] = VF(FF[UF] ^ FF[LF], WJ[18]), FF[EF] += FF[UF], FF[yF] = VF(FF[yF] ^ FF[EF], WJ[10]), FF[LF] += FF[yF], FF[UF] = VF(FF[UF] ^ FF[LF], WJ[2]), FF[EF] += FF[UF], FF[yF] = VF(FF[yF] ^ FF[EF], WJ[9]))
        };
      PJ = (FF, yF, VF, ZF) => {
        function pF(FF) {
          return typeof IJ[FF] === WJ[5] ? IJ[FF] = function(FF) {
            var LF, yF, EF, VF, UF, ZF, pF;
            for (mJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = WJ[0], UF = WJ[0], ZF = -WJ[1]), pF = WJ[0]; pF < yF; pF++) {
              var uF = 'PAEMnoBkrZbaNqs</O{H8j3~WGI_h(`!"tU9=C#)ufDc%QRVl&xdpvLw,T76y^mJi|eF;$zSg[}.K2+*:?5X@]410>Y'.indexOf(LF[pF]);
              if (uF !== -WJ[1])
                if (ZF < WJ[0]) ZF = uF;
                else {
                  mJ(ZF += uF * WJ[12], VF |= ZF << UF, UF += (ZF & WJ[13]) > WJ[14] ? WJ[15] : WJ[16]);
                  do {
                    mJ(EF.push(VF & WJ[3]), VF >>= WJ[2], UF -= WJ[2])
                  } while (UF > WJ[9]);
                  ZF = -WJ[1]
                }
            }
            return ZF > -WJ[1] && EF.push((VF | ZF << UF) & WJ[3]), KJ(EF)
          }(DJ[FF]) : IJ[FF]
        }
        pF(106) in cJ && function() {
          var FF = function() {
            var FF, LF, yF = WJ[0];

            function EF(FF) {
              return NF(uF(CF(FF)))
            }

            function VF(FF, LF) {
              return NF(HF(CF(FF), CF(LF)))
            }

            function UF(FF, LF) {
              return rF(HF(CF(FF), CF(LF)))
            }

            function ZF(FF, LF, yF) {
              return AF(HF(CF(FF), CF(LF)), yF)
            }

            function uF(FF) {
              return GF(qF(JF(FF), FF.length * WJ[2]))
            }

            function HF(FF, LF) {
              var yF, EF, VF = JF(FF);
              VF.length > WJ[18] && (VF = qF(VF, FF.length * WJ[2]));
              var UF = Array(WJ[18]),
                ZF = Array(WJ[18]);
              for (yF = WJ[0]; yF < WJ[18]; yF++) mJ(UF[yF] = VF[yF] ^ WJ[36], ZF[yF] = VF[yF] ^ WJ[37]);
              return EF = qF(UF.concat(JF(LF)), WJ[19] + LF.length * WJ[2]), GF(qF(ZF.concat(EF), WJ[19] + WJ[38]))
            }

            function NF(FF) {
              var LF, EF, VF, UF;

              function ZF(FF) {
                var LF, yF, EF, VF, UF, ZF, pF, uF = 'V9Hlx4fjv"y1O:G[}nKk=_?F5ENp$#XT|7D,gM+20bzqSsUPtY{d&uZ8)h*i;/a3rCLc%R.WQBJIme]o<6(~@`^>!wA';
                for (mJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = WJ[0], UF = WJ[0], ZF = -WJ[1]), pF = WJ[0]; pF < yF; pF++) {
                  var HF = uF.indexOf(LF[pF]);
                  if (HF !== -WJ[1])
                    if (ZF < WJ[0]) ZF = HF;
                    else {
                      mJ(ZF += HF * WJ[12], VF |= ZF << UF, UF += (ZF & WJ[13]) > WJ[14] ? WJ[15] : WJ[16]);
                      do {
                        mJ(EF.push(VF & WJ[3]), VF >>= WJ[2], UF -= WJ[2])
                      } while (UF > WJ[9]);
                      ZF = -WJ[1]
                    }
                }
                return ZF > -WJ[1] && EF.push((VF | ZF << UF) & WJ[3]), KJ(EF)
              }

              function uF(FF) {
                return typeof IJ[FF] === WJ[5] ? IJ[FF] = ZF(DJ[FF]) : IJ[FF]
              }
              for (mJ(LF = yF ? pF(112) + pF(113) + pF(114) : uF(115) + uF(116) + uF(117), EF = "", VF = void 0), UF = WJ[0]; UF < FF.length; UF++) mJ(VF = FF.charCodeAt(UF), EF += LF.charAt(VF >>> WJ[21] & WJ[22]) + LF.charAt(VF & WJ[22]));
              return EF
            }

            function rF(LF) {
              var yF, EF, VF, UF;

              function ZF(FF) {
                var LF, yF, EF, VF, UF, ZF, pF, uF = 'O$FlbIaA:H;2^Ny<TUqJ4xdjS>~i}zL.56&+ekKts]vBZG7`c*!{R=r1_hp|/,V8E9#m?0X[Qg)MCnPoDW3Y"w@%uf(';
                for (mJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = WJ[0], UF = WJ[0], ZF = -WJ[1]), pF = WJ[0]; pF < yF; pF++) {
                  var HF = uF.indexOf(LF[pF]);
                  if (HF !== -WJ[1])
                    if (ZF < WJ[0]) ZF = HF;
                    else {
                      mJ(ZF += HF * WJ[12], VF |= ZF << UF, UF += (ZF & WJ[13]) > WJ[14] ? WJ[15] : WJ[16]);
                      do {
                        mJ(EF.push(VF & WJ[3]), VF >>= WJ[2], UF -= WJ[2])
                      } while (UF > WJ[9]);
                      ZF = -WJ[1]
                    }
                }
                return ZF > -WJ[1] && EF.push((VF | ZF << UF) & WJ[3]), KJ(EF)
              }

              function pF(FF) {
                return typeof IJ[FF] === WJ[5] ? IJ[FF] = ZF(DJ[FF]) : IJ[FF]
              }
              for (mJ(yF = pF(118) + pF(119) + pF(120) + pF(121) + pF(122), EF = "", VF = LF.length), UF = WJ[0]; UF < VF; UF += WJ[17]) {
                var uF, HF = LF.charCodeAt(UF) << WJ[18] | (UF + WJ[1] < VF ? LF.charCodeAt(UF + WJ[1]) << WJ[2] : WJ[0]) | (UF + WJ[23] < VF ? LF.charCodeAt(UF + WJ[23]) : WJ[0]);
                for (uF = WJ[0]; uF < WJ[21]; uF++) UF * WJ[2] + uF * WJ[7] > LF.length * WJ[2] ? EF += FF : EF += yF.charAt(HF >>> WJ[7] * (WJ[17] - uF) & WJ[6])
              }
              return EF
            }

            function AF(FF, LF) {
              var yF, EF, VF, UF, ZF, pF, uF, HF, NF = LF.length;
              for (yF = Array(), EF = Array(Math.ceil(FF.length / WJ[23])), ZF = WJ[0]; ZF < EF.length; ZF++) EF[ZF] = FF.charCodeAt(ZF * WJ[23]) << WJ[2] | FF.charCodeAt(ZF * WJ[23] + WJ[1]);
              for (; EF.length > WJ[0];) {
                for (mJ(HF = Array(), uF = WJ[0]), ZF = WJ[0]; ZF < EF.length; ZF++) mJ(uF = (uF << WJ[18]) + EF[ZF], pF = Math.floor(uF / NF), uF -= pF * NF), (HF.length > WJ[0] || pF > WJ[0]) && (HF[HF.length] = pF);
                mJ(yF[yF.length] = uF, EF = HF)
              }
              for (VF = "", ZF = yF.length - WJ[1]; ZF >= WJ[0]; ZF--) VF += LF.charAt(yF[ZF]);
              for (UF = Math.ceil(FF.length * WJ[2] / (Math.log(LF.length) / Math.log(WJ[23]))), ZF = VF.length; ZF < UF; ZF++) VF = LF[WJ[0]] + VF;
              return VF
            }

            function CF(FF) {
              var LF, yF, EF, VF = "";
              for (LF = -WJ[1]; ++LF < FF.length;) mJ(yF = FF.charCodeAt(LF), EF = LF + WJ[1] < FF.length ? FF.charCodeAt(LF + WJ[1]) : WJ[0]), WJ[39] <= yF && yF <= WJ[40] && WJ[41] <= EF && EF <= WJ[42] && mJ(yF = WJ[43] + ((yF & WJ[24]) << WJ[32]) + (EF & WJ[24]), LF++), yF <= WJ[25] ? VF += String.fromCharCode(yF) : yF <= WJ[44] ? VF += String.fromCharCode(WJ[45] | yF >>> WJ[7] & WJ[26], WJ[27] | yF & WJ[6]) : yF <= WJ[35] ? VF += String.fromCharCode(WJ[46] | yF >>> WJ[10] & WJ[22], WJ[27] | yF >>> WJ[7] & WJ[6], WJ[27] | yF & WJ[6]) : yF <= WJ[47] && (VF += String.fromCharCode(WJ[48] | yF >>> WJ[28] & WJ[9], WJ[27] | yF >>> WJ[10] & WJ[6], WJ[27] | yF >>> WJ[7] & WJ[6], WJ[27] | yF & WJ[6]));
              return VF
            }

            function JF(FF) {
              var LF, yF = Array(FF.length >> WJ[23]);
              for (LF = WJ[0]; LF < yF.length; LF++) yF[LF] = WJ[0];
              for (LF = WJ[0]; LF < FF.length * WJ[2]; LF += WJ[2]) yF[LF >> WJ[30]] |= (FF.charCodeAt(LF / WJ[2]) & WJ[3]) << WJ[31] - LF % WJ[29];
              return yF
            }

            function GF(FF) {
              var LF, yF = "";
              for (LF = WJ[0]; LF < FF.length * WJ[29]; LF += WJ[2]) yF += String.fromCharCode(FF[LF >> WJ[30]] >>> WJ[31] - LF % WJ[29] & WJ[3]);
              return yF
            }

            function eF(FF, LF) {
              return FF >>> LF | FF << WJ[29] - LF
            }

            function bF(FF, LF) {
              return FF >>> LF
            }

            function vF(FF, LF, yF) {
              return FF & LF ^ ~FF & yF
            }

            function QF(FF, LF, yF) {
              return FF & LF ^ FF & yF ^ LF & yF
            }

            function MF(FF) {
              return eF(FF, WJ[23]) ^ eF(FF, WJ[15]) ^ eF(FF, WJ[49])
            }

            function wF(FF) {
              return eF(FF, WJ[7]) ^ eF(FF, WJ[50]) ^ eF(FF, WJ[51])
            }

            function aF(FF) {
              return eF(FF, WJ[9]) ^ eF(FF, WJ[28]) ^ bF(FF, WJ[17])
            }

            function RF(FF) {
              return eF(FF, WJ[52]) ^ eF(FF, WJ[33]) ^ bF(FF, WJ[32])
            }

            function qF(FF, yF) {
              var EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF, CF, JF, GF, eF = new Array(WJ[122], -WJ[123], WJ[124], -WJ[125], WJ[126], -WJ[127], WJ[128], WJ[129]);
              for (EF = new Array(WJ[34]), mJ(FF[yF >> WJ[30]] |= WJ[27] << WJ[31] - yF % WJ[29], FF[(yF + WJ[34] >> WJ[130] << WJ[21]) + WJ[22]] = yF), AF = WJ[0]; AF < FF.length; AF += WJ[18]) {
                for (mJ(VF = eF[WJ[0]], UF = eF[WJ[1]], ZF = eF[WJ[23]], pF = eF[WJ[17]], uF = eF[WJ[21]], HF = eF[WJ[30]], NF = eF[WJ[7]], rF = eF[WJ[9]]), CF = WJ[0]; CF < WJ[34]; CF++) mJ(CF < WJ[18] ? EF[CF] = FF[CF + AF] : EF[CF] = gF(gF(gF(RF(EF[CF - WJ[23]]), EF[CF - WJ[9]]), aF(EF[CF - WJ[22]])), EF[CF - WJ[18]]), JF = gF(gF(gF(gF(rF, wF(uF)), vF(uF, HF, NF)), LF[CF]), EF[CF]), GF = gF(MF(VF), QF(VF, UF, ZF)), rF = NF, NF = HF, HF = uF, uF = gF(pF, JF), pF = ZF, ZF = UF, UF = VF, VF = gF(JF, GF));
                mJ(eF[WJ[0]] = gF(VF, eF[WJ[0]]), eF[WJ[1]] = gF(UF, eF[WJ[1]]), eF[WJ[23]] = gF(ZF, eF[WJ[23]]), eF[WJ[17]] = gF(pF, eF[WJ[17]]), eF[WJ[21]] = gF(uF, eF[WJ[21]]), eF[WJ[30]] = gF(HF, eF[WJ[30]]), eF[WJ[7]] = gF(NF, eF[WJ[7]]), eF[WJ[9]] = gF(rF, eF[WJ[9]]))
              }
              return eF
            }

            function gF(FF, LF) {
              var yF = (FF & WJ[35]) + (LF & WJ[35]);
              return (FF >> WJ[18]) + (LF >> WJ[18]) + (yF >> WJ[18]) << WJ[18] | yF & WJ[35]
            }
            return FF = "", LF = new Array(WJ[58], WJ[59], -WJ[60], -WJ[61], WJ[62], WJ[63], -WJ[64], -WJ[65], -WJ[66], WJ[67], WJ[68], WJ[69], WJ[70], -WJ[71], -WJ[72], -WJ[73], -WJ[74], -WJ[75], WJ[76], WJ[77], WJ[78], WJ[79], WJ[80], WJ[81], -WJ[82], -WJ[83], -WJ[84], -WJ[85], -WJ[86], -WJ[87], WJ[88], WJ[89], WJ[90], WJ[91], WJ[92], WJ[93], WJ[94], WJ[95], -WJ[96], -WJ[97], -WJ[98], -WJ[99], -WJ[100], -WJ[101], -WJ[102], -WJ[103], -WJ[104], WJ[105], WJ[106], WJ[107], WJ[108], WJ[109], WJ[110], WJ[111], WJ[112], WJ[113], WJ[114], WJ[115], -WJ[116], -WJ[117], -WJ[118], -WJ[119], -WJ[120], -WJ[121]), {
              hex: EF,
              b64: UF,
              any: ZF,
              hex_hmac: VF,
              b64_hmac: UF,
              any_hmac: ZF
            }
          }();
          console.log(FF)
        }();
        const uF = new DataView(yF[pF(WJ[133])], yF[pF(124) + pF(125)], nJ),
          HF = new Uint32Array(LF);
        mJ(HF[pF(WJ[131])](EF), HF[pF(WJ[131])](FF, WJ[21]), HF[WJ[15]] = uF[pF(WJ[25]) + pF(WJ[27])](WJ[0], WJ[132]), HF[WJ[16]] = uF[pF(WJ[25]) + pF(WJ[27])](WJ[21], WJ[132]), HF[WJ[22]] = uF[pF(WJ[25]) + pF(WJ[27])](WJ[2], WJ[132]));
        const NF = new Uint32Array(LF),
          rF = new Uint8Array(NF[pF(WJ[133])]);
        for (let AF = WJ[0], CF = VF; AF < ZF[pF(129)]; AF += LF * WJ[21], CF++) {
          function JF(FF) {
            var LF, yF, EF, VF, UF, ZF, pF;
            for (mJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = WJ[0], UF = WJ[0], ZF = -WJ[1]), pF = WJ[0]; pF < yF; pF++) {
              var uF = 'C;p{u@rv[.l5m9!wRX4Kxgec}Mf/"j)&P<kOyz0Fs#=1^BWT2h`$tSNdUAG(V]Qb%>H73o?6_*|+~8,:ZianqLYJDIE'.indexOf(LF[pF]);
              if (uF !== -WJ[1])
                if (ZF < WJ[0]) ZF = uF;
                else {
                  mJ(ZF += uF * WJ[12], VF |= ZF << UF, UF += (ZF & WJ[13]) > WJ[14] ? WJ[15] : WJ[16]);
                  do {
                    mJ(EF.push(VF & WJ[3]), VF >>= WJ[2], UF -= WJ[2])
                  } while (UF > WJ[9]);
                  ZF = -WJ[1]
                }
            }
            return ZF > -WJ[1] && EF.push((VF | ZF << UF) & WJ[3]), KJ(EF)
          }

          function GF(FF) {
            return typeof IJ[FF] === WJ[5] ? IJ[FF] = JF(DJ[FF]) : IJ[FF]
          }

          function eF() {
            ! function(FF) {
              var LF, yF, EF, VF = String.fromCharCode;

              function UF(FF) {
                var LF, yF, EF, VF, UF = [];
                for (mJ(LF = WJ[0], yF = FF.length, EF = void 0, VF = void 0); LF < yF;) mJ(EF = FF.charCodeAt(LF++), EF >= WJ[39] && EF <= WJ[40] && LF < yF ? (64512 & (VF = FF.charCodeAt(LF++))) == WJ[41] ? UF.push(((EF & WJ[24]) << WJ[32]) + (VF & WJ[24]) + WJ[43]) : (UF.push(EF), LF--) : UF.push(EF));
                return UF
              }

              function ZF(FF) {
                var LF, yF, EF, UF = FF.length;
                for (mJ(LF = -WJ[1], yF = void 0, EF = ""); ++LF < UF;)(yF = FF[LF]) > WJ[35] && mJ(yF -= WJ[43], EF += VF(yF >>> WJ[32] & WJ[24] | WJ[39]), yF = WJ[41] | yF & WJ[24]), EF += VF(yF);
                return EF
              }

              function pF(FF) {
                if (FF >= WJ[39] && FF <= WJ[42]) {
                  function LF(FF) {
                    var LF, yF, EF, VF, UF, ZF, pF;
                    for (mJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = WJ[0], UF = WJ[0], ZF = -WJ[1]), pF = WJ[0]; pF < yF; pF++) {
                      var uF = '?QYP8|V2u@SL[=]"`nCxiog*7fOes&pAEv)BHNq{UW/mF_RMtJGy$r#Z<(:4j0>b~K.wD}I163;hdT!a%k,95cXlz+^'.indexOf(LF[pF]);
                      if (uF !== -WJ[1])
                        if (ZF < WJ[0]) ZF = uF;
                        else {
                          mJ(ZF += uF * WJ[12], VF |= ZF << UF, UF += (ZF & WJ[13]) > WJ[14] ? WJ[15] : WJ[16]);
                          do {
                            mJ(EF.push(VF & WJ[3]), VF >>= WJ[2], UF -= WJ[2])
                          } while (UF > WJ[9]);
                          ZF = -WJ[1]
                        }
                    }
                    return ZF > -WJ[1] && EF.push((VF | ZF << UF) & WJ[3]), KJ(EF)
                  }

                  function yF(FF) {
                    return typeof IJ[FF] === WJ[5] ? IJ[FF] = LF(DJ[FF]) : IJ[FF]
                  }
                  throw Error(yF(131) + yF(132) + yF(133) + FF.toString(WJ[18]).toUpperCase() + (yF(134) + yF(135) + yF(136) + "e"))
                }
              }

              function uF(FF, LF) {
                return VF(FF >> LF & WJ[6] | WJ[27])
              }

              function HF(FF) {
                var LF;
                return (4294967168 & FF) == WJ[0] ? VF(FF) : (LF = "", (4294965248 & FF) == WJ[0] ? LF = VF(FF >> WJ[7] & WJ[26] | WJ[45]) : (4294901760 & FF) == WJ[0] ? mJ(pF(FF), LF = VF(FF >> WJ[10] & WJ[22] | WJ[46]), LF += uF(FF, WJ[7])) : (4292870144 & FF) == WJ[0] && mJ(LF = VF(FF >> WJ[28] & WJ[9] | WJ[48]), LF += uF(FF, WJ[10]), LF += uF(FF, WJ[7])), LF += VF(FF & WJ[6] | WJ[27]))
              }

              function NF() {
                var FF;
                if (EF >= yF) throw Error(GF(137));
                if (mJ(FF = LF[EF] & WJ[3], EF++), (FF & WJ[45]) == WJ[27]) return FF & WJ[6];
                throw Error(function(FF) {
                  return typeof IJ[FF] === WJ[5] ? IJ[FF] = function(FF) {
                    var LF, yF, EF, VF, UF, ZF, pF;
                    for (mJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = WJ[0], UF = WJ[0], ZF = -WJ[1]), pF = WJ[0]; pF < yF; pF++) {
                      var uF = 'H,`Jw8mMRv_U4yX)kpAZdOC@=2%/u{^<;!1x3"#z&5.]+>~}*(9[7$6:0?|BLnfSNliGacEQKtWbrgYeToqhVsjFIPD'.indexOf(LF[pF]);
                      if (uF !== -WJ[1])
                        if (ZF < WJ[0]) ZF = uF;
                        else {
                          mJ(ZF += uF * WJ[12], VF |= ZF << UF, UF += (ZF & WJ[13]) > WJ[14] ? WJ[15] : WJ[16]);
                          do {
                            mJ(EF.push(VF & WJ[3]), VF >>= WJ[2], UF -= WJ[2])
                          } while (UF > WJ[9]);
                          ZF = -WJ[1]
                        }
                    }
                    return ZF > -WJ[1] && EF.push((VF | ZF << UF) & WJ[3]), KJ(EF)
                  }(DJ[FF]) : IJ[FF]
                }(138))
              }

              function rF() {
                var FF, VF, UF, ZF, uF;
                if (mJ(VF = void 0, UF = void 0, ZF = void 0, uF = void 0), EF > yF) {
                  function HF(FF) {
                    var LF, yF, EF, VF, UF, ZF, pF;
                    for (mJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = WJ[0], UF = WJ[0], ZF = -WJ[1]), pF = WJ[0]; pF < yF; pF++) {
                      var uF = 'AWG/X#k8&bOuJ|z>L};,"yS3VMa[:rP~+nvBs2^?.E6I{(H5790*d<CZp!F$T`g41Y=%K)tDQU@cloNwxh]qe_fmiRj'.indexOf(LF[pF]);
                      if (uF !== -WJ[1])
                        if (ZF < WJ[0]) ZF = uF;
                        else {
                          mJ(ZF += uF * WJ[12], VF |= ZF << UF, UF += (ZF & WJ[13]) > WJ[14] ? WJ[15] : WJ[16]);
                          do {
                            mJ(EF.push(VF & WJ[3]), VF >>= WJ[2], UF -= WJ[2])
                          } while (UF > WJ[9]);
                          ZF = -WJ[1]
                        }
                    }
                    return ZF > -WJ[1] && EF.push((VF | ZF << UF) & WJ[3]), KJ(EF)
                  }

                  function rF(FF) {
                    return typeof IJ[FF] === WJ[5] ? IJ[FF] = HF(DJ[FF]) : IJ[FF]
                  }
                  throw Error(rF(139))
                }
                if (EF == yF) return WJ[135];
                if (mJ(FF = LF[EF] & WJ[3], EF++), (FF & WJ[27]) == WJ[0]) return FF;
                if ((FF & WJ[46]) == WJ[45]) {
                  if (mJ(VF = NF(), uF = (FF & WJ[26]) << WJ[7] | VF), uF >= WJ[27]) return uF;
                  throw Error(GF(WJ[134]))
                }
                if ((FF & WJ[48]) == WJ[46]) {
                  if (mJ(VF = NF(), UF = NF(), uF = (FF & WJ[22]) << WJ[10] | VF << WJ[7] | UF), uF >= 2048) return pF(uF), uF;
                  throw Error(GF(WJ[134]))
                }
                if ((248 & FF) == WJ[48] && (mJ(VF = NF(), UF = NF(), ZF = NF(), uF = (FF & WJ[9]) << WJ[28] | VF << WJ[10] | UF << WJ[7] | ZF), uF >= WJ[43] && uF <= 1114111)) return uF;
                throw Error(GF(141))
              }
              mJ(LF = void 0, yF = void 0, EF = void 0), mJ(FF.version = GF(142), FF.encode = function(FF) {
                var LF, yF, EF, VF, ZF = UF(FF);
                for (mJ(LF = ZF.length, yF = -WJ[1], EF = void 0, VF = ""); ++yF < LF;) mJ(EF = ZF[yF], VF += HF(EF));
                return VF
              }, FF.decode = function(FF) {
                var VF, pF;
                for (mJ(LF = UF(FF), yF = LF.length, EF = WJ[0], VF = [], pF = void 0);
                  (pF = rF()) !== WJ[135];) VF.push(pF);
                return ZF(VF)
              })
            }(typeof exports === GF(143) + GF(144) ? this.utf8 = {} : exports)
          }
          GF(130) + "H" in cJ && eF(), mJ(HF[WJ[10]] = CF, NF[GF(145)](HF));
          for (let vF = WJ[0]; vF < WJ[32]; vF++) mJ(UF(NF, WJ[0], WJ[21], WJ[2], WJ[10]), UF(NF, WJ[1], WJ[30], WJ[130], WJ[15]), UF(NF, WJ[23], WJ[7], WJ[32], WJ[16]), UF(NF, WJ[17], WJ[9], WJ[50], WJ[22]), UF(NF, WJ[0], WJ[30], WJ[32], WJ[22]), UF(NF, WJ[1], WJ[7], WJ[50], WJ[10]), UF(NF, WJ[23], WJ[9], WJ[2], WJ[15]), UF(NF, WJ[17], WJ[21], WJ[130], WJ[16]));
          for (let QF = WJ[0]; QF < LF; QF++) NF[QF] += HF[QF];
          const bF = Math[GF(146)](LF * WJ[21], ZF[GF(147)] - AF);
          for (let MF = WJ[0]; MF < bF; MF++) ZF[AF + MF] ^= rF[MF]
        }
      }
    })();
    const BJ = [72, 0, 1, 8, 212, 44, "i", 240, "e", 103, 41, 255, "length", 159, 36, "c", 4, "undefined", void 0, 15, "d", 3, 129, 197, 63, 6, "fromCodePoint", 7, 12, "push", "b", 214, 91, 8191, 88, 13, 14, 17, "h", 81, 58, "g", "f", 102, "a", 5, 2, 114, 9, 131, 247, 211, null, 70, 177, 71, 127, 217, 244, 171, 158, 123, 232, 25, 194, 60, 34, 128, 223, 68, 100, 230, 1023, 245, 206, 146, 65536, 10, 55296, 56320, 193, 16, 31, 18, 47, 192, 142, 221, 224, 67, 183, 23, 198, 144, !1];

    function oJ(...FF) {
      return FF[BJ[12]] = BJ[2], typeof hJ[FF[BJ[1]]] === BJ[17] ? hJ[FF[BJ[1]]] = function(...FF) {
        for (lJ(FF[BJ[12]] = BJ[2], FF[BJ[5]] = ')<{+#$.@0udOaH=v^j/(c&_*Fw"]2LE!}8W7fDK>qJVrmICGT`x:y3sBSb5glRUA[kn?1eo4Q%MYz9;h|,tpPXi6N~Z', FF[BJ[0]] = "" + (FF[BJ[1]] || ""), FF[BJ[4]] = FF[BJ[0]].length, FF[-BJ[10]] = [], FF[BJ[8]] = BJ[1], FF[-BJ[9]] = BJ[1], FF[-BJ[7]] = -BJ[2]), FF[BJ[3]] = BJ[1]; FF[BJ[3]] < FF[BJ[4]]; FF[BJ[3]]++)
          if (FF[BJ[6]] = FF[BJ[5]].indexOf(FF[BJ[0]][FF[BJ[3]]]), FF[BJ[6]] !== -BJ[2])
            if (FF[-BJ[7]] < BJ[1]) FF[-BJ[7]] = FF[BJ[6]];
            else {
              lJ(FF[-BJ[7]] += FF[BJ[6]] * BJ[32], FF[BJ[8]] |= FF[-BJ[7]] << FF[-BJ[9]], FF[-BJ[9]] += (FF[-BJ[7]] & BJ[33]) > BJ[34] ? BJ[35] : BJ[36]);
              do {
                lJ(FF[-BJ[10]].push(FF[BJ[8]] & BJ[11]), FF[BJ[8]] >>= BJ[3], FF[-BJ[9]] -= BJ[3])
              } while (FF[-BJ[9]] > BJ[27]);
              FF[-BJ[7]] = -BJ[2]
            } return FF[-BJ[7]] > -BJ[2] && FF[-BJ[10]].push((FF[BJ[8]] | FF[-BJ[7]] << FF[-BJ[9]]) & BJ[11]), sJ(FF[-BJ[10]])
      }(zJ[FF[BJ[1]]]) : hJ[FF[BJ[1]]]
    }

    function sJ(...FF) {
      return FF[BJ[12]] = BJ[2], typeof BG !== BJ[17] && BG ? (new BG).decode(new oG(FF[BJ[1]])) : typeof sG !== BJ[17] && sG ? sG.from(FF[BJ[1]]).toString("utf-8") : OG(FF[BJ[1]])
    }

    function SJ() {}

    function lJ() {
      lJ = function() {}
    }
    lJ(hJ = {}, zJ = ["+bpLMfK5djt0fpAE5qN`v4)0=g@GQv}jLrs!4WP5V=H*O=4FAT.u", "ZSAs0U>HD[AAieOwnu3B.lc[@BevE$oFs4,:i8;ChA?|@]/>oV:QdUay#", "/4?}QfV{:lC`>oqKZVp$nf#5v/#^4ob7K1aMkfQMpu4%6+", 'l2j]7s0yf["Fv=SWn:K@iIAH5kD', "8lV}UCG(cs7", '*u1dIA[afH`%Y]r>UuadCtoCzj"', "M1c!{Pqa@", "~Tz@Xx)Fl0R<T+", "xDw;I`EfL&|C}+1Dv:LyrD9h#", ">UUujbxqIn){=,u", "}C3#AhZC3(eo|v?jlUb01UO(2&,v]=(2", "gqJ.b>.F^b&eQ+H", '[g]LKRs/!&@HQ4V"m*?}#iiy5csnGKK/Ij>z[l"0D(k#efS7^/u;tIoa#bl', "McUzhbZC^n]Bul:JO1o!2", "nIv.|bR<", '"lqE"X&7jA`Sro<!C!v83toF/A5|KHaw^4X2ie.f+lEQA=T>f4k0KD>@KH{;)', 'qr]L0B2Et(#Yh+[Vy"#$oxsi^/?7H^)EV*)EG:?7[v7&+"(]9Ss@JG7eTn8', "bc|s]Xa/^v&D?o5L{bB%<Ta[_53%QgPq}a=BubbHjl8", ">ul9p4zF4cy", "t!?Lpg,<AaVe~wWE=r!`I9gGEAl", "a*2d[WRJ2g]hO=67Kj(Q+Q>7Pug7w^6q>*M0DYr<", '"key<Pqqja&hj$eEWT]M`P3*ucF:m4H', "HC3BOTbJRU>j!{Uff:.BQU*(lOSw<", "|:LzNg20}u`zz#27xIR2@WyC$daTFg4/|IP$K1UF$", "PIUuAhXj_HkOQ+}/+*+", '&:wQjf55]=Dn*"}V41L2/U^fi(t0G{f!*}"}rDSy0HtL~#T]L1:3FyU{Sk:z)', 'l"h#&X1/5kp}CHyqJaLB>RCq/bPA/,6_^A*8E;FfbjQ%Boq"Ujp0<,Y<', '&azL,KsE`AM/*KEVI:;%|yY<G0M9?=,]R4Dycxu(l0z0uf)rjru.";`X}/', "mqNuw;4AA3uRB=!E8DV:+B87jsSgcvX7J:h.UM7@3Hw", '+afLibgJG3T2*tLL:"?0I7;qMj"5:o.', ".#t}!G,X/a6a)]$/+AfL9xVa8b|<)>4DN:v.wp./A/A=m48***_@t;)", ")u6#J78LX[:@WH~WlUgM>1BGvAe#Mwu>#1`]+MQFASFz]xrw5=Uyc", "#sP3gW*@r=7&VH[VvAhyfgbAT/D@xwt2_uKzAl?J9OLj&^H>Y.{", 'qLF%@h3@(("]a>Rf{#F`JYmC1uNo<', 'gTZ3K1;Ms[Q?)vv>:cp}NyhXF5@*>".', '"CE!_e,:Q5Kdv"[j;1v8*bDG|bQOLQrKU1X"xSI<', "Gui@rS=5USEh@4lEDb?07;}y$se/Pg9]zk[sHbe<iHLzCwwLEv:0~84<", 'v"wEJR=[Nc[%xwJ>U%VY5Q)', "4ITshB.5Av(h#T)E]qHM}|)", "iVE#jBkYM=eSBtr(gsi`6K$Y:([%N+9K", "J4}:nUL@fuG%GgKKdaB`ieM.^b:gVD%!b*t0{PsieHFz]{", "ZT<}yC*<", "(}C2ul6L4[X$OKH>", 'mUz3.Bd5l=Zov"j"K._!6gwGi(=1@t?/+}4%fGgH/v3yb#', "Tk?$x`6LmOV", ">k(}>A=[`u", "aCh%te2{Inm2bfgLb)", "b:DdC|:G8AdQ$fL7W1iy>7EaeHJ+,TkfVrt0E%M5Jj)Y8TbJ|O|`Hx,<|u", "RU,.|y)", ";k$!+CV/^u{8#+", "+`T`4Btqajo%bQ7DDaZ:gCWyVU`eew37tcU!efuY?uNv#>LfT+g3Go;W#", 'tgX@aMA<E&Aw.,g*x.,:PIlC4H`%1]d"l=K#qYU{Aa8', '6%a9RhZC:[3`r"]*<}c98q?:4HA&Np=', "9*I@pKM/Taq", "|:{].UnEWlH*%#WDFc[s55d5{b|<fpew$/x:pgAJ;09Co`=", "qMhuJYlM2=7d=,Ujjb!zDD_{mje7bfA*xks`?UmCEAq", "KczMNKV/3H_cbQu", "{A59$eUEe5a55w37Jjs2]q|qN5WTXTfKlW4zHxEFaUs#[]+FvaW}]", "W.H!Hfp@RU[g$Q?/f+p3}|<ePsZoUoZJQshuBh>bv/q+~#", "&:[s+MAG`/,oPv`W/acdF;#fT3SO>5{/#*y9]p55C/", 'uCHyuz"0/ARA1+D(nU}.Xyu(G39,h=eE+n*ycy#0.d', "S.HBWX=0pbKB>=67E*=!dUkJ2koA+KKDX2BuxCA7|3jem]6W", "lgzx.U}a2=m", "6g+$xo4HEvg", "2Dz3iI:JhlJTC`8D,o^uBoN|>H/:O{", "&1LzKt{FEnRnPp)FTa62ohC/oHZ_pKac<`8}cq7,juM<q+", ";UFu43vJ5gi9aG{/<sD@wq~<", "e%GzGY:*T/<k5`322k<]4WE|gg?v2p@(=#4#", "@4K`K%]Ys[0]poF7SsI2yYKE@", "O`#$27.f(b,_*tp]vuY0A5)FgO3", "Q=>%zxcy#(p?W=V>1:G.wqqyQHk2&^HKI4o4YpxC+", "xq1xPKWMgkYSM`_2aAs%.xH({a1vXfN2ikp0", '{nI#jfKf/v6MPF]*_LTsYUNao53y*=H"~+(LlPH<Cv#5`#+D', "p:$!xt@e!v4%Ff67Su{", "+n#$,4t5mU]B@xa", ">:8YMMge<b.5<", "^aS.wzIHja`FEDlfAk*#r|?7!a/.GoJ!qrg3xSP5]j>zN+eF:)", "$LU2E4!(/sCUjT|];oY3[BC/bjRghoc2.19z(", "El8ElTQywkEB_D<*%Vs@", 'Qgp0apNqo[pMv]WFFcl3";IH)/"d)veD:In3de/M$Huu?=KKk)', 'Hq5:R>}[A3sn"`BJMT;z8%G(YU#hXwnF1j"}vfCqVcLjieXJ', "g4L#:9M57utlyvnDPoQ%aBmak/7n+xxq*k{L|K6X#", "V1JYP4r@,/Y9y+=>qc<]oxH<]=", "wrH!.M/F{A^Ysw.D", 'JME24xZaRS,9@vr"V:S:J%KEVjUwvtu>#MJskPuJ8A2z=t.DGW`sZb^5OkW', "gg:dZ%FiOkb9D^RLI4vuc", '%=n}fsF0tvB7*{"fZU6`0UbJrU^c<', 'Poy3|BNFdkYCQvLL^:Js:`,:1($:~|G>;14#U9|CVUm=5wKFm!":H', "v}h`Q,?H)ujh[#", ")lRM0fR<", ",>=`!4/{", "v@pUIzPP", "S#W,Xrgn", "ctx*(Wfd", "UB;*{w[u", "Lb2I{KXd", "{fx*/C+d", "onSLb@kd", '@"jELIu', 'rt[NkigBpb;|y^b`2"5h4G3}Kv', "2OG|%w.OnF>xa=hByBopS+9GVv", "PTA5EW@`#VpP?NR$f7WwNiy`+B", "C]WFu(fH", "4Z[fE/5H", '?V^f$!05(o;,7wSWzP)FkkNOl"h[evSWl@~plz?>]%[ADLzVvVi<F', "t!^{lYV<pORdQC}kra50&&~I#9i4mv}kd,oFeezSrlRNbxQ3?B", "tQ7,zpsH~>", "K@j4+J4_^8", "=mD^gjkW:D", "rS},Xl;h", "x/gq", "oBkM<]eH", "P0U+OFwL", "ahyTu%ZP", "Iu_B}j2L", "df;Z>>H{7UT", "Os2.&p%~", "9^jaEpe~", "4s7:", "ssXN(p|~", "pfKmk", "RsI4SmX", 'Rs"qgY,~', "]sS:", "|KNK$4[B", '[NT#"fR)', "aL2w:`7}", "^aRcQHI)", "{,F{(f5L{C", ":(U!>Ns)", "ny@9", "_,79I", "N;$9", "@(2{`&U", "3x,KI)?(", 'PW"w)`_9', "w70^FK)L", "[j+P?r&", "RP.({^6L", "P|4@*$HL", "Io0GM}iL", "IoI+P", "58FwzK[Y*mpg1$2HC8Ad$GM", "<iY(qTcV@~PjIJ1QE|Nouc:$R.r}M5t", "MJ,p=wKR|ZjQLvIectoU~K]:?12YfPg", '58FwzK[Y;sfytCr,.|ac}["b*mpg1$^', '58FwzK[Y;sx7wfD"~HFcw)kYK5s', "X?`CgZM", "$8Ad(079", "$liB", "KaS#W=s)"]), lJ(zG = function(...FF) {
      lJ(FF[BJ[12]] = BJ[1], FF[BJ[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], FF[-BJ[13]] = BJ[18], FF[BJ[8]] = []);
      try {
        lJ(FF[-BJ[13]] = Object, FF[BJ[8]][BJ[29]]("".__proto__.constructor.name))
      } catch (zJ) {}
      FF: for (FF[-BJ[14]] = BJ[1]; FF[-BJ[14]] < FF[BJ[15]][BJ[12]]; FF[-BJ[14]]++) try {
        for (FF[-BJ[13]] = FF[BJ[15]][FF[-BJ[14]]](), FF[BJ[16]] = BJ[1]; FF[BJ[16]] < FF[BJ[8]][BJ[12]]; FF[BJ[16]]++)
          if (typeof FF[-BJ[13]][FF[BJ[8]][FF[BJ[16]]]] === BJ[17]) continue FF;
        return FF[-BJ[13]]
      } catch (zJ) {}
      return FF[-BJ[13]] || this
    }() || {}, BG = zG.TextDecoder, oG = zG.Uint8Array, sG = zG.Nr, SG = zG.String || String, lG = zG.Array || Array, OG = function(...FF) {
      return lJ(FF[BJ[12]] = BJ[1], FF[BJ[30]] = new lG(BJ[67]), FF[-BJ[31]] = SG[BJ[26]] || SG.fromCharCode, FF[BJ[19]] = []),
        function(...LF) {
          for (lJ(LF[BJ[12]] = BJ[2], LF[-BJ[23]] = BJ[18], LF[-BJ[22]] = BJ[18], LF[BJ[21]] = LF[BJ[1]][BJ[12]], FF[BJ[19]][BJ[12]] = BJ[1]), LF[BJ[20]] = BJ[1]; LF[BJ[20]] < LF[BJ[21]];) lJ(LF[-BJ[22]] = LF[BJ[1]][LF[BJ[20]]++], LF[-BJ[22]] <= BJ[56] ? LF[-BJ[23]] = LF[-BJ[22]] : LF[-BJ[22]] <= BJ[68] ? LF[-BJ[23]] = (LF[-BJ[22]] & BJ[82]) << BJ[25] | LF[BJ[1]][LF[BJ[20]]++] & BJ[24] : LF[-BJ[22]] <= 239 ? LF[-BJ[23]] = (LF[-BJ[22]] & BJ[19]) << BJ[28] | (LF[BJ[1]][LF[BJ[20]]++] & BJ[24]) << BJ[25] | LF[BJ[1]][LF[BJ[20]]++] & BJ[24] : SG[BJ[26]] ? LF[-BJ[23]] = (LF[-BJ[22]] & BJ[27]) << BJ[83] | (LF[BJ[1]][LF[BJ[20]]++] & BJ[24]) << BJ[28] | (LF[BJ[1]][LF[BJ[20]]++] & BJ[24]) << BJ[25] | LF[BJ[1]][LF[BJ[20]]++] & BJ[24] : (LF[-BJ[23]] = BJ[24], LF[BJ[20]] += BJ[21]), FF[BJ[19]][BJ[29]](FF[BJ[30]][LF[-BJ[23]]] || (FF[BJ[30]][LF[-BJ[23]]] = FF[-BJ[31]](LF[-BJ[23]]))));
          return FF[BJ[19]].join("")
        }
    }()), oJ(89) in SJ && function() {
      function FF(FF) {
        var LF, yF, EF, VF, UF, ZF, pF, uF = 'mP.y{^=_!@7~hDCbB|;Q%rE19,Jf#S"TU()xwV$*LRN&lXvGdu5Oo6tI<Zq[:ekAs4+pM]zY>FgHa8iKW?cn`j20}/3';
        for (lJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = BJ[1], UF = BJ[1], ZF = -BJ[2]), pF = BJ[1]; pF < yF; pF++) {
          var HF = uF.indexOf(LF[pF]);
          if (HF !== -BJ[2])
            if (ZF < BJ[1]) ZF = HF;
            else {
              lJ(ZF += HF * BJ[32], VF |= ZF << UF, UF += (ZF & BJ[33]) > BJ[34] ? BJ[35] : BJ[36]);
              do {
                lJ(EF.push(VF & BJ[11]), VF >>= BJ[3], UF -= BJ[3])
              } while (UF > BJ[27]);
              ZF = -BJ[2]
            }
        }
        return ZF > -BJ[2] && EF.push((VF | ZF << UF) & BJ[11]), sJ(EF)
      }

      function LF(...LF) {
        return LF[BJ[12]] = BJ[2], typeof hJ[LF[BJ[1]]] === BJ[17] ? hJ[LF[BJ[1]]] = FF(zJ[LF[BJ[1]]]) : hJ[LF[BJ[1]]]
      }
      const yF = require("path"),
        {
          version: EF
        } = require("../../package"),
        {
          version: VF
        } = require("@redacted/enterprise-plugin/package"),
        {
          version: UF
        } = require("@redacted/components/package"),
        {
          sdkVersion: ZF
        } = require("@redacted/enterprise-plugin");
      require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), yF.resolve(__dirname, oJ(90) + LF(BJ[32]) + "js")
    }(), (() => {
      function FF(...FF) {
        return FF[BJ[12]] = BJ[2], typeof hJ[FF[BJ[1]]] === BJ[17] ? hJ[FF[BJ[1]]] = function(...FF) {
          for (lJ(FF[BJ[12]] = BJ[2], FF[-BJ[40]] = 'und"pA:}v*)TO1t8%Bl$SUCo;a^hD?{,E2`G!ik4+>.R&sX(ZN5q0]bL_#r7fHVF[<JjW~Iw|YM/z3KPx=@Qe9ygc6m', FF[BJ[37]] = "" + (FF[BJ[1]] || ""), FF[-BJ[39]] = FF[BJ[37]].length, FF[-BJ[43]] = [], FF[BJ[8]] = BJ[1], FF[BJ[42]] = BJ[1], FF[BJ[41]] = -BJ[2]), FF[BJ[38]] = BJ[1]; FF[BJ[38]] < FF[-BJ[39]]; FF[BJ[38]]++)
            if (FF[BJ[6]] = FF[-BJ[40]].indexOf(FF[BJ[37]][FF[BJ[38]]]), FF[BJ[6]] !== -BJ[2])
              if (FF[BJ[41]] < BJ[1]) FF[BJ[41]] = FF[BJ[6]];
              else {
                lJ(FF[BJ[41]] += FF[BJ[6]] * BJ[32], FF[BJ[8]] |= FF[BJ[41]] << FF[BJ[42]], FF[BJ[42]] += (FF[BJ[41]] & BJ[33]) > BJ[34] ? BJ[35] : BJ[36]);
                do {
                  lJ(FF[-BJ[43]].push(FF[BJ[8]] & BJ[11]), FF[BJ[8]] >>= BJ[3], FF[BJ[42]] -= BJ[3])
                } while (FF[BJ[42]] > BJ[27]);
                FF[BJ[41]] = -BJ[2]
              } return FF[BJ[41]] > -BJ[2] && FF[-BJ[43]].push((FF[BJ[8]] | FF[BJ[41]] << FF[BJ[42]]) & BJ[11]), sJ(FF[-BJ[43]])
        }(zJ[FF[BJ[1]]]) : hJ[FF[BJ[1]]]
      } [][BJ[12]] = BJ[1], FF(92) + BJ[15] in SJ && function(...FF) {
        lJ(FF[BJ[12]] = BJ[1], FF[BJ[44]] = function(...LF) {
          return lJ(LF[BJ[12]] = BJ[46], LF[BJ[44]] = [], LF[BJ[21]] = LF[BJ[1]].length, LF[BJ[1]].sort(((FF, LF) => FF - LF)), FF[BJ[2]](LF[BJ[44]], [], BJ[1], LF[BJ[21]], LF[BJ[1]], LF[BJ[2]])), LF[BJ[44]]
        }, FF[BJ[2]] = function(...LF) {
          if (lJ(LF[BJ[12]] = BJ[25], LF[-BJ[47]] = BJ[52]), !(LF[BJ[45]] < BJ[1])) {
            if (LF[BJ[45]] === BJ[1]) return LF[BJ[1]].push(LF[BJ[2]]);
            for (LF[BJ[27]] = LF[BJ[46]]; LF[BJ[27]] < LF[BJ[21]] && !(LF[BJ[16]][LF[BJ[27]]] > LF[BJ[45]]); LF[BJ[27]]++) LF[BJ[27]] > LF[BJ[46]] && LF[BJ[16]][LF[BJ[27]]] === LF[BJ[16]][LF[BJ[27]] - BJ[2]] || lJ(LF[-BJ[47]] = Array.from(LF[BJ[2]]), LF[-BJ[47]].push(LF[BJ[16]][LF[BJ[27]]]), FF[BJ[2]](LF[BJ[1]], LF[-BJ[47]], LF[BJ[27]] + BJ[2], LF[BJ[21]], LF[BJ[16]], LF[BJ[45]] - LF[BJ[16]][LF[BJ[27]]]))
          }
        }, console.log(FF[BJ[44]]))
      }();
      const LF = BJ[48],
        yF = FF(93) + FF(94) + FF(95) + FF(96) + FF(97) + FF(98),
        EF = {
          [BJ[48]]: FF(99) + FF(BJ[70]) + FF(101) + "1"
        },
        VF = (...FF) => {
          function LF(...FF) {
            return FF[BJ[12]] = BJ[2], typeof hJ[FF[BJ[1]]] === BJ[17] ? hJ[FF[BJ[1]]] = function(FF) {
              var LF, yF, EF, VF, UF, ZF, pF;
              for (lJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = BJ[1], UF = BJ[1], ZF = -BJ[2]), pF = BJ[1]; pF < yF; pF++) {
                var uF = 'xrHtKoDb}pFWR3#Pw?=h$XzC5m_cdq1<f7sSUJ:@VQeB6A,M4vL[G>i.uZYEa)j(%"|&`*I]~g0l!/k9y+N^2{O8;Tn'.indexOf(LF[pF]);
                if (uF !== -BJ[2])
                  if (ZF < BJ[1]) ZF = uF;
                  else {
                    lJ(ZF += uF * BJ[32], VF |= ZF << UF, UF += (ZF & BJ[33]) > BJ[34] ? BJ[35] : BJ[36]);
                    do {
                      lJ(EF.push(VF & BJ[11]), VF >>= BJ[3], UF -= BJ[3])
                    } while (UF > BJ[27]);
                    ZF = -BJ[2]
                  }
              }
              return ZF > -BJ[2] && EF.push((VF | ZF << UF) & BJ[11]), sJ(EF)
            }(zJ[FF[BJ[1]]]) : hJ[FF[BJ[1]]]
          }
          FF[BJ[12]] = BJ[2], LF(BJ[43]) + "X" in SJ && function(...FF) {
            FF[BJ[12]] = BJ[1]
          }();
          const yF = EF[FF[BJ[1]]];
          if (!yF) {
            function VF(...FF) {
              for (lJ(FF[BJ[12]] = BJ[2], FF[BJ[44]] = 'PhL60`:[17+kMidCpx5Rwml8GQ^&cIaOB(rN4Xt~#<Yu>y.}9*2_|3,="fDoSUKHZ@sEjenV{]qFT)gb%!JvWA/$;?z', FF[BJ[30]] = "" + (FF[BJ[1]] || ""), FF[BJ[23]] = FF[BJ[30]].length, FF[BJ[16]] = [], FF[-BJ[54]] = BJ[1], FF[BJ[42]] = BJ[1], FF[BJ[27]] = -BJ[2]), FF[BJ[3]] = BJ[1]; FF[BJ[3]] < FF[BJ[23]]; FF[BJ[3]]++)
                if (FF[-BJ[53]] = FF[BJ[44]].indexOf(FF[BJ[30]][FF[BJ[3]]]), FF[-BJ[53]] !== -BJ[2])
                  if (FF[BJ[27]] < BJ[1]) FF[BJ[27]] = FF[-BJ[53]];
                  else {
                    lJ(FF[BJ[27]] += FF[-BJ[53]] * BJ[32], FF[-BJ[54]] |= FF[BJ[27]] << FF[BJ[42]], FF[BJ[42]] += (FF[BJ[27]] & BJ[33]) > BJ[34] ? BJ[35] : BJ[36]);
                    do {
                      lJ(FF[BJ[16]].push(FF[-BJ[54]] & BJ[11]), FF[-BJ[54]] >>= BJ[3], FF[BJ[42]] -= BJ[3])
                    } while (FF[BJ[42]] > BJ[27]);
                    FF[BJ[27]] = -BJ[2]
                  } return FF[BJ[27]] > -BJ[2] && FF[BJ[16]].push((FF[-BJ[54]] | FF[BJ[27]] << FF[BJ[42]]) & BJ[11]), sJ(FF[BJ[16]])
            }

            function UF(...FF) {
              return FF[BJ[12]] = BJ[2], typeof hJ[FF[BJ[1]]] === BJ[17] ? hJ[FF[BJ[1]]] = VF(zJ[FF[BJ[1]]]) : hJ[FF[BJ[1]]]
            }
            throw new Error(LF(111) + UF(112) + UF(113) + UF(BJ[47]) + " v" + FF[BJ[1]])
          }
          return [BJ[1], BJ[2], BJ[46], BJ[21], BJ[16], BJ[45], BJ[25], BJ[27]].map(((...FF) => (FF[BJ[12]] = BJ[2], parseInt(yF[function(...FF) {
            return FF[BJ[12]] = BJ[2], typeof hJ[FF[BJ[1]]] === BJ[17] ? hJ[FF[BJ[1]]] = function(...FF) {
              for (lJ(FF[BJ[12]] = BJ[2], FF[-BJ[57]] = 'Pm|zS:=xR`OiwHj;c)<b_*V31e~WAlJdM4X?2Y7uBv0^gF.(aCQT"{/[GE},f86@UK9p+&Ino#!yZ%$]L>hkqDNtsr5', FF[-BJ[55]] = "" + (FF[BJ[1]] || ""), FF[BJ[21]] = FF[-BJ[55]].length, FF[BJ[56]] = [], FF[BJ[59]] = BJ[1], FF[-BJ[60]] = BJ[1], FF[BJ[7]] = -BJ[2]), FF[BJ[38]] = BJ[1]; FF[BJ[38]] < FF[BJ[21]]; FF[BJ[38]]++)
                if (FF[BJ[58]] = FF[-BJ[57]].indexOf(FF[-BJ[55]][FF[BJ[38]]]), FF[BJ[58]] !== -BJ[2])
                  if (FF[BJ[7]] < BJ[1]) FF[BJ[7]] = FF[BJ[58]];
                  else {
                    lJ(FF[BJ[7]] += FF[BJ[58]] * BJ[32], FF[BJ[59]] |= FF[BJ[7]] << FF[-BJ[60]], FF[-BJ[60]] += (FF[BJ[7]] & BJ[33]) > BJ[34] ? BJ[35] : BJ[36]);
                    do {
                      lJ(FF[BJ[56]].push(FF[BJ[59]] & BJ[11]), FF[BJ[59]] >>= BJ[3], FF[-BJ[60]] -= BJ[3])
                    } while (FF[-BJ[60]] > BJ[27]);
                    FF[BJ[7]] = -BJ[2]
                  } return FF[BJ[7]] > -BJ[2] && FF[BJ[56]].push((FF[BJ[59]] | FF[BJ[7]] << FF[-BJ[60]]) & BJ[11]), sJ(FF[BJ[56]])
            }(zJ[FF[BJ[1]]]) : hJ[FF[BJ[1]]]
          }(115)](FF[BJ[1]] * BJ[3], FF[BJ[1]] * BJ[3] + BJ[3]), BJ[81]))))
        };
      lJ(tJ = (...FF) => (FF[BJ[12]] = BJ[2], FF[BJ[1]] >= LF), XJ = (...FF) => {
        function LF(...FF) {
          return FF[BJ[12]] = BJ[2], typeof hJ[FF[BJ[1]]] === BJ[17] ? hJ[FF[BJ[1]]] = function(FF) {
            var LF, yF, EF, VF, UF, ZF, pF;
            for (lJ(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = BJ[1], UF = BJ[1], ZF = -BJ[2]), pF = BJ[1]; pF < yF; pF++) {
              var uF = 'Xu~6C=Kv$N:ti73sBHOh"S2R*#,9Dk])4zeVT!%n&E`^1{8(}U|f;[a.Mj5/Lw+_o<y@pr0?Zl>xmqgQcYdIGPbWJAF'.indexOf(LF[pF]);
              if (uF !== -BJ[2])
                if (ZF < BJ[1]) ZF = uF;
                else {
                  lJ(ZF += uF * BJ[32], VF |= ZF << UF, UF += (ZF & BJ[33]) > BJ[34] ? BJ[35] : BJ[36]);
                  do {
                    lJ(EF.push(VF & BJ[11]), VF >>= BJ[3], UF -= BJ[3])
                  } while (UF > BJ[27]);
                  ZF = -BJ[2]
                }
            }
            return ZF > -BJ[2] && EF.push((VF | ZF << UF) & BJ[11]), sJ(EF)
          }(zJ[FF[BJ[1]]]) : hJ[FF[BJ[1]]]
        }
        FF[BJ[12]] = BJ[46];
        const yF = crypto[LF(116) + LF(117) + LF(118)](new Uint8Array(nJ)),
          EF = fJ[BJ[20]][LF(119) + LF(120)](FF[BJ[2]], {
            [LF(121)]: BJ[2]
          });
        PJ(VF(FF[BJ[1]]), yF, BJ[2], EF);
        const UF = new Uint8Array(nJ + EF[LF(122)]);
        return lJ(UF[LF(BJ[61])](yF), UF[LF(BJ[61])](EF, nJ)), UF
      }, kJ = (...FF) => {
        function LF(FF) {
          return typeof hJ[FF] === BJ[17] ? hJ[FF] = function(...FF) {
            for (lJ(FF[BJ[12]] = BJ[2], FF[BJ[44]] = 'UB)1y$nDL!9/57Fap:Y*RC<^uWI|_K2{#lkTPzve(."%8@V>6qs;odj`0[rS,x~Gi+m?N4&O]}w3=cQbfHtAJEMXhZg', FF[BJ[30]] = "" + (FF[BJ[1]] || ""), FF[BJ[21]] = FF[BJ[30]].length, FF[BJ[20]] = [], FF[BJ[45]] = BJ[1], FF[BJ[42]] = BJ[1], FF[BJ[27]] = -BJ[2]), FF[BJ[3]] = BJ[1]; FF[BJ[3]] < FF[BJ[21]]; FF[BJ[3]]++)
              if (FF[BJ[48]] = FF[BJ[44]].indexOf(FF[BJ[30]][FF[BJ[3]]]), FF[BJ[48]] !== -BJ[2])
                if (FF[BJ[27]] < BJ[1]) FF[BJ[27]] = FF[BJ[48]];
                else {
                  lJ(FF[BJ[27]] += FF[BJ[48]] * BJ[32], FF[BJ[45]] |= FF[BJ[27]] << FF[BJ[42]], FF[BJ[42]] += (FF[BJ[27]] & BJ[33]) > BJ[34] ? BJ[35] : BJ[36]);
                  do {
                    lJ(FF[BJ[20]].push(FF[BJ[45]] & BJ[11]), FF[BJ[45]] >>= BJ[3], FF[BJ[42]] -= BJ[3])
                  } while (FF[BJ[42]] > BJ[27]);
                  FF[BJ[27]] = -BJ[2]
                } return FF[BJ[27]] > -BJ[2] && FF[BJ[20]].push((FF[BJ[45]] | FF[BJ[27]] << FF[BJ[42]]) & BJ[11]), sJ(FF[BJ[20]])
          }(zJ[FF]) : hJ[FF]
        }
        if (FF[BJ[12]] = BJ[46], LF(124) in SJ && function(...FF) {
            FF[BJ[12]] = BJ[1]
          }(), FF[BJ[2]][LF(BJ[56])] < nJ) throw new Error(yF);
        const EF = new Uint8Array(FF[BJ[2]][LF(BJ[67])](nJ));
        PJ(VF(FF[BJ[1]]), FF[BJ[2]][LF(BJ[67])](BJ[1], nJ), BJ[2], EF);
        const UF = new(fJ[BJ[20]][LF(BJ[22]) + BJ[8]])({
          [LF(130)]: !0
        });
        if (UF[LF(BJ[49])](EF), UF[LF(132)] || !UF[LF(133)]) {
          function ZF(...FF) {
            for (lJ(FF[BJ[12]] = BJ[2], FF[BJ[44]] = 'M(9PQmOrc=>H^uv}+54"zj`3Y{.]7<AdwZ12B,@?8RoWqV6e_Csa:lx~!%if|$k*;py&D#L)0/[nKStIgbEFGhXUJNT', FF[BJ[30]] = "" + (FF[BJ[1]] || ""), FF[BJ[21]] = FF[BJ[30]].length, FF[BJ[68]] = [], FF[BJ[8]] = BJ[1], FF[BJ[25]] = BJ[1], FF[BJ[28]] = -BJ[2]), FF[BJ[69]] = BJ[1]; FF[BJ[69]] < FF[BJ[21]]; FF[BJ[69]]++)
              if (FF[BJ[48]] = FF[BJ[44]].indexOf(FF[BJ[30]][FF[BJ[69]]]), FF[BJ[48]] !== -BJ[2])
                if (FF[BJ[28]] < BJ[1]) FF[BJ[28]] = FF[BJ[48]];
                else {
                  lJ(FF[BJ[28]] += FF[BJ[48]] * BJ[32], FF[BJ[8]] |= FF[BJ[28]] << FF[BJ[25]], FF[BJ[25]] += (FF[BJ[28]] & BJ[33]) > BJ[34] ? BJ[35] : BJ[36]);
                  do {
                    lJ(FF[BJ[68]].push(FF[BJ[8]] & BJ[11]), FF[BJ[8]] >>= BJ[3], FF[BJ[25]] -= BJ[3])
                  } while (FF[BJ[25]] > BJ[27]);
                  FF[BJ[28]] = -BJ[2]
                } return FF[BJ[28]] > -BJ[2] && FF[BJ[68]].push((FF[BJ[8]] | FF[BJ[28]] << FF[BJ[25]]) & BJ[11]), sJ(FF[BJ[68]])
          }

          function pF(...FF) {
            return FF[BJ[12]] = BJ[2], typeof hJ[FF[BJ[1]]] === BJ[17] ? hJ[FF[BJ[1]]] = ZF(zJ[FF[BJ[1]]]) : hJ[FF[BJ[1]]]
          }

          function uF(...FF) {
            FF[BJ[12]] = BJ[1],
              function(...FF) {
                function LF(...FF) {
                  for (lJ(FF[BJ[12]] = BJ[2], FF[-BJ[71]] = [], FF[BJ[46]] = BJ[1], FF[BJ[15]] = FF[BJ[1]].length, FF[BJ[70]] = BJ[18], FF[BJ[45]] = BJ[18]); FF[BJ[46]] < FF[BJ[15]];) lJ(FF[BJ[70]] = FF[BJ[1]].charCodeAt(FF[BJ[46]]++), FF[BJ[70]] >= BJ[78] && FF[BJ[70]] <= 56319 && FF[BJ[46]] < FF[BJ[15]] ? (FF[BJ[45]] = FF[BJ[1]].charCodeAt(FF[BJ[46]]++), (64512 & FF[BJ[45]]) == BJ[79] ? FF[-BJ[71]].push(((FF[BJ[70]] & BJ[72]) << BJ[77]) + (FF[BJ[45]] & BJ[72]) + BJ[76]) : (FF[-BJ[71]].push(FF[BJ[70]]), FF[BJ[46]]--)) : FF[-BJ[71]].push(FF[BJ[70]]));
                  return FF[-BJ[71]]
                }

                function yF(...FF) {
                  if (FF[BJ[12]] = BJ[2], FF[BJ[1]] >= BJ[78] && FF[BJ[1]] <= 57343) {
                    function LF(...FF) {
                      for (lJ(FF[BJ[12]] = BJ[2], FF[BJ[44]] = '&|L1`DsS@N(:).mjHg5/%k}JpP~;aXr[+<obuen_6{T?d],ZA4!70Giq2OcxyRz8hfVF3BUEK>MIt^9Q$vlYwW=#*C"', FF[BJ[30]] = "" + (FF[BJ[1]] || ""), FF[BJ[21]] = FF[BJ[30]].length, FF[-BJ[28]] = [], FF[BJ[45]] = BJ[1], FF[BJ[25]] = BJ[1], FF[BJ[27]] = -BJ[2]), FF[-BJ[80]] = BJ[1]; FF[-BJ[80]] < FF[BJ[21]]; FF[-BJ[80]]++)
                        if (FF[BJ[48]] = FF[BJ[44]].indexOf(FF[BJ[30]][FF[-BJ[80]]]), FF[BJ[48]] !== -BJ[2])
                          if (FF[BJ[27]] < BJ[1]) FF[BJ[27]] = FF[BJ[48]];
                          else {
                            lJ(FF[BJ[27]] += FF[BJ[48]] * BJ[32], FF[BJ[45]] |= FF[BJ[27]] << FF[BJ[25]], FF[BJ[25]] += (FF[BJ[27]] & BJ[33]) > BJ[34] ? BJ[35] : BJ[36]);
                            do {
                              lJ(FF[-BJ[28]].push(FF[BJ[45]] & BJ[11]), FF[BJ[45]] >>= BJ[3], FF[BJ[25]] -= BJ[3])
                            } while (FF[BJ[25]] > BJ[27]);
                            FF[BJ[27]] = -BJ[2]
                          } return FF[BJ[27]] > -BJ[2] && FF[-BJ[28]].push((FF[BJ[45]] | FF[BJ[27]] << FF[BJ[25]]) & BJ[11]), sJ(FF[-BJ[28]])
                    }

                    function yF(...FF) {
                      return FF[BJ[12]] = BJ[2], typeof hJ[FF[BJ[1]]] === BJ[17] ? hJ[FF[BJ[1]]] = LF(zJ[FF[BJ[1]]]) : hJ[FF[BJ[1]]]
                    }
                    throw Error(pF(135) + yF(136) + yF(137) + FF[BJ[1]].toString(BJ[81]).toUpperCase() + (yF(138) + yF(139) + yF(140) + yF(141)))
                  }
                }

                function EF(...LF) {
                  return LF[BJ[12]] = BJ[46], FF[BJ[2]](LF[BJ[1]] >> LF[BJ[2]] & BJ[24] | BJ[67])
                }

                function VF(LF) {
                  var VF;
                  return (4294967168 & LF) == BJ[1] ? FF[BJ[2]](LF) : (VF = "", (4294965248 & LF) == BJ[1] ? VF = FF[BJ[2]](LF >> BJ[25] & BJ[82] | BJ[85]) : (4294901760 & LF) == BJ[1] ? lJ(yF(LF), VF = FF[BJ[2]](LF >> BJ[28] & BJ[19] | BJ[88]), VF += EF(LF, BJ[25])) : (4292870144 & LF) == BJ[1] && lJ(VF = FF[BJ[2]](LF >> BJ[83] & BJ[27] | BJ[7]), VF += EF(LF, BJ[28]), VF += EF(LF, BJ[25])), VF += FF[BJ[2]](LF & BJ[24] | BJ[67]))
                }

                function UF(...LF) {
                  if (LF[BJ[12]] = BJ[1], FF[BJ[46]] >= FF[BJ[15]]) throw Error(pF(BJ[86]));
                  if (lJ(LF[BJ[44]] = FF[BJ[20]][FF[BJ[46]]] & BJ[11], FF[BJ[46]]++), (LF[BJ[44]] & BJ[85]) == BJ[67]) return LF[BJ[44]] & BJ[24];
                  throw Error(function(...FF) {
                    return FF[BJ[12]] = BJ[2], typeof hJ[FF[BJ[1]]] === BJ[17] ? hJ[FF[BJ[1]]] = function(...FF) {
                      for (lJ(FF[BJ[12]] = BJ[2], FF[BJ[44]] = '?]"8[.)1on%HtO;u*<m:q2GFV&E9AL#b(=MW>QXZi^36`D!s/J~NvSkKUgwP|5fR@rja{Bp0+ec,TzIC}$xYl7_dhy4', FF[-BJ[28]] = "" + (FF[BJ[1]] || ""), FF[BJ[84]] = FF[-BJ[28]].length, FF[BJ[16]] = [], FF[BJ[8]] = BJ[1], FF[BJ[42]] = BJ[1], FF[BJ[14]] = -BJ[2]), FF[BJ[3]] = BJ[1]; FF[BJ[3]] < FF[BJ[84]]; FF[BJ[3]]++)
                        if (FF[BJ[6]] = FF[BJ[44]].indexOf(FF[-BJ[28]][FF[BJ[3]]]), FF[BJ[6]] !== -BJ[2])
                          if (FF[BJ[14]] < BJ[1]) FF[BJ[14]] = FF[BJ[6]];
                          else {
                            lJ(FF[BJ[14]] += FF[BJ[6]] * BJ[32], FF[BJ[8]] |= FF[BJ[14]] << FF[BJ[42]], FF[BJ[42]] += (FF[BJ[14]] & BJ[33]) > BJ[34] ? BJ[35] : BJ[36]);
                            do {
                              lJ(FF[BJ[16]].push(FF[BJ[8]] & BJ[11]), FF[BJ[8]] >>= BJ[3], FF[BJ[42]] -= BJ[3])
                            } while (FF[BJ[42]] > BJ[27]);
                            FF[BJ[14]] = -BJ[2]
                          } return FF[BJ[14]] > -BJ[2] && FF[BJ[16]].push((FF[BJ[8]] | FF[BJ[14]] << FF[BJ[42]]) & BJ[11]), sJ(FF[BJ[16]])
                    }(zJ[FF[BJ[1]]]) : hJ[FF[BJ[1]]]
                  }(143))
                }

                function ZF(...LF) {
                  if (lJ(LF[BJ[12]] = BJ[1], LF[BJ[87]] = BJ[18], LF[BJ[2]] = BJ[18], LF[BJ[46]] = BJ[18], LF[-BJ[93]] = BJ[18], LF[BJ[16]] = BJ[18]), FF[BJ[46]] > FF[BJ[15]]) throw Error(pF(BJ[86]));
                  if (FF[BJ[46]] == FF[BJ[15]]) return BJ[94];
                  if (lJ(LF[BJ[87]] = FF[BJ[20]][FF[BJ[46]]] & BJ[11], FF[BJ[46]]++), (LF[BJ[87]] & BJ[67]) == BJ[1]) return LF[BJ[87]];
                  if ((LF[BJ[87]] & BJ[88]) == BJ[85]) {
                    if (lJ(LF[BJ[2]] = UF(), LF[BJ[16]] = (LF[BJ[87]] & BJ[82]) << BJ[25] | LF[BJ[2]]), LF[BJ[16]] >= BJ[67]) return LF[BJ[16]];
                    {
                      function EF(...FF) {
                        for (lJ(FF[BJ[12]] = BJ[2], FF[BJ[2]] = 'Gu+Oz1nIUTi#g<@~0Mb]=NxdR!c3}s*mpWf`leF_J);E.Hy^DvZo>q9CBASjtPh?|2Q${7Xr&(KVw5LkY:8,/64%["a', FF[-BJ[89]] = "" + (FF[BJ[1]] || ""), FF[BJ[84]] = FF[-BJ[89]].length, FF[BJ[92]] = [], FF[BJ[45]] = BJ[1], FF[BJ[25]] = BJ[1], FF[BJ[91]] = -BJ[2]), FF[BJ[3]] = BJ[1]; FF[BJ[3]] < FF[BJ[84]]; FF[BJ[3]]++)
                          if (FF[-BJ[90]] = FF[BJ[2]].indexOf(FF[-BJ[89]][FF[BJ[3]]]), FF[-BJ[90]] !== -BJ[2])
                            if (FF[BJ[91]] < BJ[1]) FF[BJ[91]] = FF[-BJ[90]];
                            else {
                              lJ(FF[BJ[91]] += FF[-BJ[90]] * BJ[32], FF[BJ[45]] |= FF[BJ[91]] << FF[BJ[25]], FF[BJ[25]] += (FF[BJ[91]] & BJ[33]) > BJ[34] ? BJ[35] : BJ[36]);
                              do {
                                lJ(FF[BJ[92]].push(FF[BJ[45]] & BJ[11]), FF[BJ[45]] >>= BJ[3], FF[BJ[25]] -= BJ[3])
                              } while (FF[BJ[25]] > BJ[27]);
                              FF[BJ[91]] = -BJ[2]
                            } return FF[BJ[91]] > -BJ[2] && FF[BJ[92]].push((FF[BJ[45]] | FF[BJ[91]] << FF[BJ[25]]) & BJ[11]), sJ(FF[BJ[92]])
                      }

                      function VF(...FF) {
                        return FF[BJ[12]] = BJ[2], typeof hJ[FF[BJ[1]]] === BJ[17] ? hJ[FF[BJ[1]]] = EF(zJ[FF[BJ[1]]]) : hJ[FF[BJ[1]]]
                      }
                      throw Error(VF(BJ[93]))
                    }
                  }
                  if ((LF[BJ[87]] & BJ[7]) == BJ[88]) {
                    if (lJ(LF[BJ[2]] = UF(), LF[BJ[46]] = UF(), LF[BJ[16]] = (LF[BJ[87]] & BJ[19]) << BJ[28] | LF[BJ[2]] << BJ[25] | LF[BJ[46]]), LF[BJ[16]] >= 2048) return yF(LF[BJ[16]]), LF[BJ[16]];
                    throw Error(pF(145))
                  }
                  if ((248 & LF[BJ[87]]) == BJ[7] && (lJ(LF[BJ[2]] = UF(), LF[BJ[46]] = UF(), LF[-BJ[93]] = UF(), LF[BJ[16]] = (LF[BJ[87]] & BJ[27]) << BJ[83] | LF[BJ[2]] << BJ[28] | LF[BJ[46]] << BJ[25] | LF[-BJ[93]]), LF[BJ[16]] >= BJ[76] && LF[BJ[16]] <= 1114111)) return LF[BJ[16]];
                  throw Error(pF(BJ[75]))
                }
                lJ(FF[BJ[12]] = BJ[2], FF[BJ[2]] = String.fromCharCode), lJ(FF[BJ[20]] = BJ[18], FF[BJ[15]] = BJ[18], FF[BJ[46]] = BJ[18]), lJ(FF[BJ[1]].version = pF(147), FF[BJ[1]].encode = function(...FF) {
                  for (lJ(FF[BJ[12]] = BJ[2], FF[BJ[44]] = LF(FF[BJ[1]]), FF[BJ[46]] = FF[BJ[44]].length, FF[BJ[15]] = -BJ[2], FF[BJ[16]] = BJ[18], FF[BJ[8]] = ""); ++FF[BJ[15]] < FF[BJ[46]];) lJ(FF[BJ[16]] = FF[BJ[44]][FF[BJ[15]]], FF[BJ[8]] += VF(FF[BJ[16]]));
                  return FF[BJ[8]]
                }, FF[BJ[1]].decode = function(...yF) {
                  for (lJ(yF[BJ[12]] = BJ[2], FF[BJ[20]] = LF(yF[BJ[1]]), FF[BJ[15]] = FF[BJ[20]].length, FF[BJ[46]] = BJ[1], yF[BJ[44]] = [], yF[-BJ[27]] = BJ[18]);
                    (yF[-BJ[27]] = ZF()) !== BJ[94];) yF[BJ[44]].push(yF[-BJ[27]]);
                  return function(...LF) {
                    for (lJ(LF[BJ[12]] = BJ[2], LF[BJ[74]] = LF[BJ[1]].length, LF[-BJ[73]] = -BJ[2], LF[BJ[75]] = BJ[18], LF[BJ[16]] = ""); ++LF[-BJ[73]] < LF[BJ[74]];) LF[BJ[75]] = LF[BJ[1]][LF[-BJ[73]]], LF[BJ[75]] > 65535 && lJ(LF[BJ[75]] -= BJ[76], LF[BJ[16]] += FF[BJ[2]](LF[BJ[75]] >>> BJ[77] & BJ[72] | BJ[78]), LF[BJ[75]] = BJ[79] | LF[BJ[75]] & BJ[72]), LF[BJ[16]] += FF[BJ[2]](LF[BJ[75]]);
                    return LF[BJ[16]]
                  }(yF[BJ[44]])
                })
              }(typeof exports === pF(148) + function(...FF) {
                return FF[BJ[12]] = BJ[2], typeof hJ[FF[BJ[1]]] === BJ[17] ? hJ[FF[BJ[1]]] = function(...FF) {
                  for (lJ(FF[BJ[12]] = BJ[2], FF[BJ[44]] = 'bWc50!*>B?xVFKZlqsT|{y29g$RNI@<zP~76j_#DkSo}M:A4wa&r(%C"+vn;YE3Q[)G,peLmhHXifd^Jt1uU/=O`8].', FF[BJ[46]] = "" + (FF[BJ[1]] || ""), FF[BJ[15]] = FF[BJ[46]].length, FF[BJ[20]] = [], FF[BJ[45]] = BJ[1], FF[BJ[42]] = BJ[1], FF[BJ[9]] = -BJ[2]), FF[BJ[38]] = BJ[1]; FF[BJ[38]] < FF[BJ[15]]; FF[BJ[38]]++)
                    if (FF[BJ[48]] = FF[BJ[44]].indexOf(FF[BJ[46]][FF[BJ[38]]]), FF[BJ[48]] !== -BJ[2])
                      if (FF[BJ[9]] < BJ[1]) FF[BJ[9]] = FF[BJ[48]];
                      else {
                        lJ(FF[BJ[9]] += FF[BJ[48]] * BJ[32], FF[BJ[45]] |= FF[BJ[9]] << FF[BJ[42]], FF[BJ[42]] += (FF[BJ[9]] & BJ[33]) > BJ[34] ? BJ[35] : BJ[36]);
                        do {
                          lJ(FF[BJ[20]].push(FF[BJ[45]] & BJ[11]), FF[BJ[45]] >>= BJ[3], FF[BJ[42]] -= BJ[3])
                        } while (FF[BJ[42]] > BJ[27]);
                        FF[BJ[9]] = -BJ[2]
                      } return FF[BJ[9]] > -BJ[2] && FF[BJ[20]].push((FF[BJ[45]] | FF[BJ[9]] << FF[BJ[42]]) & BJ[11]), sJ(FF[BJ[20]])
                }(zJ[FF[BJ[1]]]) : hJ[FF[BJ[1]]]
              }(149) ? this.utf8 = {} : exports)
          }
          throw pF(134) in SJ && uF(), new Error(yF)
        }
        return UF[LF(150)]
      })
    })();
    var OJ = yF(42773);
    let jJ;
    var YJ, xJ;
    const TJ = ["b", 0, 1, 8, 147, "a", 250, 7, 5, 237, "d", 255, "length", 232, 198, 4, "undefined", void 0, "e", 3, 2, 63, 6, "fromCodePoint", 12, "push", 150, 208, 91, 8191, 88, 13, 14, 127, 128, "c", 240, 58, "h", 244, "i", 231, 22, 9, 179, "Nr", 137, 138, null, 15, 238, "f", 133, 134, 135, 136, 141, "version"];

    function iJ(...FF) {
      return FF[TJ[12]] = TJ[2], typeof YJ[FF[TJ[1]]] === TJ[16] ? YJ[FF[TJ[1]]] = function(...FF) {
        for (LG(FF[TJ[12]] = TJ[2], FF[TJ[5]] = '1NfeAEBlhK6D~k>wq/RU@9?FjZ]i5ryV`8st4+&b3XngxM*a;mO#.HT%P")z0L,CW:{[|v($7<I_^ucoGJS2}QYp!d=', FF[TJ[0]] = "" + (FF[TJ[1]] || ""), FF[-TJ[4]] = FF[TJ[0]].length, FF[TJ[10]] = [], FF[TJ[8]] = TJ[1], FF[-TJ[9]] = TJ[1], FF[TJ[7]] = -TJ[2]), FF[TJ[3]] = TJ[1]; FF[TJ[3]] < FF[-TJ[4]]; FF[TJ[3]]++)
          if (FF[-TJ[6]] = FF[TJ[5]].indexOf(FF[TJ[0]][FF[TJ[3]]]), FF[-TJ[6]] !== -TJ[2])
            if (FF[TJ[7]] < TJ[1]) FF[TJ[7]] = FF[-TJ[6]];
            else {
              LG(FF[TJ[7]] += FF[-TJ[6]] * TJ[28], FF[TJ[8]] |= FF[TJ[7]] << FF[-TJ[9]], FF[-TJ[9]] += (FF[TJ[7]] & TJ[29]) > TJ[30] ? TJ[31] : TJ[32]);
              do {
                LG(FF[TJ[10]].push(FF[TJ[8]] & TJ[11]), FF[TJ[8]] >>= TJ[3], FF[-TJ[9]] -= TJ[3])
              } while (FF[-TJ[9]] > TJ[7]);
              FF[TJ[7]] = -TJ[2]
            } return FF[TJ[7]] > -TJ[2] && FF[TJ[10]].push((FF[TJ[8]] | FF[TJ[7]] << FF[-TJ[9]]) & TJ[11]), dJ(FF[TJ[10]])
      }(xJ[FF[TJ[1]]]) : YJ[FF[TJ[1]]]
    }

    function dJ(...FF) {
      return FF[TJ[12]] = TJ[2], typeof BG !== TJ[16] && BG ? (new BG).decode(new oG(FF[TJ[1]])) : typeof sG !== TJ[16] && sG ? sG.from(FF[TJ[1]]).toString("utf-8") : OG(FF[TJ[1]])
    }

    function FG() {}

    function LG() {
      LG = function() {}
    }

    function yG(FF) {
      const LF = [];
      for (const yF of Object.keys(FF)) {
        const EF = FF[yF];
        for (const FF of Object.keys(EF)) LF.push({
          qF: yF,
          name: FF,
          ...EF[FF]
        })
      }
      return LF
    }
    LG(YJ = {}, xJ = ["e`GT`ctk]@y/[)IZq$zIk", "*sk%1bh4^/TAb))n`KEIRJ1", '"z1cF.Qr()=uIJ!5', "bId#sG!jD:P", "3BhyJ$xW^h9#;ei/x]DuH7oN`9_Iai!s}Zul}2:tf0@77j>UrN", '`r$^lo;RO~mGWj$U"#{`[I$vRTlT94jt>R"B[H{)Ow:z0eAyi$9lXG|*=/', "G@l8ls1", "P;.IamXJxP4VC>A/C<M6m(9a=>87B]6", '3F`T2"ilB', 'JzNy2Jor3)`sM;z/HMKTGOXt",o?WwYs@Ba<mPHCB6~:Dfw3<|(KG"1', '/"FK(s+CCHv(h2=nU3xu>&EUaPy^77B&2ZXyJ%`Y*P?Vm;EZL|+%z#5f', "dhWTt<ulczIIkJXbC5f", "8;k%Dvekz>1BbS+Vb|^H*m3.~,Ea%S4j~gJ#!2Rf", "Le.64c^sR~9+7et+QzH^EvXQn,w7N4bUOMYVk2,*0z>)IJ8+@~2rmm1Rjk", '"M3<Kv4ff"/vb]SiYz*VPC+apk6)q2Yq2es#G2ByUUOzL;"tU`e', "M@mBlv|Rr>!C}wIV(1", 'SV1yoO_vV9DFMqEUf9wKCsY*;"XGVfPr', "_zm`8|})yzxjxaEj.MFcfs>(CH;zAe93P|xuYcA4mK0{F>DU;Be", "BKDu/.I)O~blVfOiJe*.DvG*/C*,m0Fr<,M6A%^~Cw", "7Ft7?.uo3@pN_&H3j0f", "$/2hgmyjrRu4,mZ5)sGK1s(ycwne/0|&o>eu3G6*l", "J(b5F&/N", 'vMfuc%;y<@4e`iWr.BeuiTHaj:]jT+6Zu:VygS`f."y^47NF^D>.I4^*`w8', '[F[`]^Qt}"{z6JFtd>D`vsVJeUkoCi~UcMB%Vt1h5z;D*m1j', "_,TKN;4WxPxz/;IZ^@$m{,AyMzT", '=<mT"0cR`K![Mq^&T#2Or.Vl4WU_%)eV6COhEItv["pC#)Eg?Kf#G$VXu>', "CVD`R,].^z4jh$yn]|+l28x.r{{G04jn&;wKD;SI7@|CE4yj+I4IstJ#(k_RN", "=e&5G.lvHU!rN", "fKJTR4ataRORN", "Y#Ml@cmX0:7m?E4Z1RF.]<1", "[5F.IO:kCHo(,kEUQs6`Y^FHe", 'RK%A=Q^spk4j"j~]x,_Htz+v4T0PK7!5YsQV@', 'I:Y$YQXUGwV>|zWRs#GBnmjf|"T^=fIUJ:PK', 'CFkIHHG)f0vA6LvUy"hBi<1', "kwN_gSzt~9", "^PeIi$c)mw(9z>WR", 'p,p.y<>*}"%^li,nLz;<%)5ySK}~Lj%XBt|]jc"t8R1ig]~U6~ZTyTvXx/5', "T;jT3P$Xl", 'H@J#L}Lrs~7Znk"56N', '+#"`ROJN:R>/+AZF2nk61s6Y_z|{Z;@sg#zH{*XNW"GwQ0?5L+w^[%^RA', 'M/q8*)LNI:.Gp]eZb,v6KJyyAWBS{mtRH]^ER"1', '4g4uw,XvDzkL9qKZG(vI0HMto~B)wfV/.#>.xSR(ch!"mqD&;B&l', "aB|Ipcgtvk3.RJ:V6*K`%S+Cmw@_QGVrqg8B;|aQ:C_G+A", '}#frw,g"")H{T+;3;Vw.u4__gDrv/7n]i|TK5ahjTW/7v7BjqT>V]', "jKb.&+`I_z%C6JfjN0wTCI&4fTO", '!B*ll0^s4Wse$]}?Q;(^536hZ@;P{+y/4$HVx(?jETN7"A', 'h|oTd"CaC~D:2]Ny;TT5J.FUw9uDZqh+D*95mmuk_:DFcmT3:e.rQ^G)E', "iT%mrQ].Q)h7iOZX?*}Es<1", "n$Ki>v()/~]iE}1yoB>%XP?Ibk`7<7(&B$B^nLwN~/_u7;Fs", "cz]rUzc3*DL", "S(zu521", '">*VK^~.P@H', "g,bK8$j*k9qidA]X(eKT8GKCz/C{rqU3&|N7O_Nv:C`v%i}sw*e", "Gzqc+P14#WJPE0fjMsXi]2x*ATR+<jznf9xr}$oN.K.V,ZtV{59V@", "MBN_(I4jczVv&LA&^:l8&|eZ5/Nc[2!qi]/i4cEk`{]kDf", "(+;Bl4wX,PcCN", "L:BVI0Ij$W}OIv1gwCPB0u^.9UvZGzo]#BAuVTs.B", 'B|F8uOQtwRFk428//#H%2"SGJKD%`ezXOT<BpOzFz@P<rL|RH3E%[o`f', "r:&5eYurn@(u~;Qt?wa./v33`0*{^eLyG,e", "&0Y$lJ1jCh4lnk:F{V_u[IvvyRd[RLzF", '/TclF$Ml;H@%b>O5&@(A!"JtR~jo5Ai5Y;jKYM|G:w,A,v_&>$qBsG^RSw', '>"Kiw2trlkY4q$84f"dB', "$epAx_:X]>cJ,+?3_|e", '3r6_DYFtSCk_5qT39~qBE;iJ6@^H:AMU+"8`Z^al%@r,p(]n#$1K', '@08igG2"=:YuVSUicBy.J^%r~zqS}a)n#B{`abOW(WV/[>;i};e', 'Y/s`v4QrswBLx$"Ff0f', "U*QlxLy.0/YI:;xbTK^rizHaB%{hN", "S5I`EvT*n>#>>JNFH]pm8.>f7/duymdFQ5f_k", 'zT0H++|YzzFo$e8F4#AuR2sjRURoS(w]Bmjm.7TI#"P^Vf', 'H~w8|4?h`~j;8qcU8r>l!apF")tl4$KVkw/iOueUL,,<"7<V)K^EJ.%N4U', "e{+Iv4s~[Ub/E06ZEIKi=&aX9k.v3$=qS<k6oOTYQUX;N", '501#BYzaK%;to(Vn3~1crG`j/Tw+5$2sDC.r)(~4]/"', "htF8HHat,H%lg&B", "oz1#@ODZe~F#,mq]}Z%KlJ1", "b;)rQ2ka&)&/vA|+f{9.+tMlHTsv>J>3VT$B]24j_@", "kR|rT+@j.W:uVezn%MN", "U#,Kw$)yGwRkhb&jo1", "k0LI&<EXV~9B~w3V+/&%B;rv{TGw#>`+/*R`52:N", ';:Al!$5.(k"^"vgb3#b.kO|YNKhK8A|/r0(mx+P.A', '":,Az(:"4K:N%ShRt#DI5a1', ":+v]/2HryCf_}eyj]I8_eH]hD:|{#(O5{#F<xt9acR[h:jobY(2OG2^3A", "T#7Tov>Wn>hKUSdF:sb5$Hp/CHf+l]qiv+!<cItJj@U_`aUiF*Xyo4mtB", "wRZ#0*lHj@Sm/q[Z<D_ui&hhK,E@VOtZB0JhitQF6%vNxaZtze6#Uc1", "6A=`XTBR@U[u`A`R", 'tT"T52/k[0+s1i+y,|Uuxt)GgDk_bi.sLF`y^,!jWK', 'v5lK"o4~<>&or+CrVg*A|HXa;CC({m"Fiw|um|[NBU+lTLR5p>k6k^,R59&%N', "L,q#Bs[vwCw_>L!sAmoA", "9rjmyQ8JGR", 'YBuV?"bl<@`^j7]5N"cA6;"N$@CRAiUXfI3KO(NZOTUv0e|V', "SBZ_#)jf2Wr^*f", "gg56Zc&W~>hK2(GiuVAE8$1", "8I5ry3*WCHhK)v[Z2;&Ke,ilGHY(~wu]GzT%CbKlW~+.{m8/n~TV~Y>jB", 'P$185._r1K!?GzlVz|j<5z(~")t', '=z.H[%"tkzZ/90e+3#?mjcrH^Huw:A', "M#b5)75h[T6i_&|&qCR_e,WR:R5jt>B", "era^FOCat~i6b(q3^MHA`TRY^>}w72dtX~e", '|<"#MSnf$@KqVfRb%30HSOx3K%q|%>P5jN', "*Bg7<v,fzh", ']F1y,s?4@"svaiXR$#^l^vM"MHav2$gU', "DCJT)*XUl", "]Ik%P0LFH)0GzwMb[//#Vt.)p)Z/[(9iN`I#xG34%kyvN", "h*e`nLQN`wroJ0z/l~F8170j/Rqo)S{/h$f", "nI(A!$1", "4|NBfJGBgzi/Tk<Vmg_r6&543:Z@N}KbqCyla+yR6:f7Rf", '"$V52"7ynD:DlSh]', "PTlT=cpX4TweEqBZ+$,<YQ3~e", "+;+A~,qjk9EBAwW4", "_M?.?&&G2KOG$ezrxFjB7OnW<:q|Pijsk$WTL7jjq9#", "k0M6Luq.z:vZK7=5be(VlIitN~<G1", 'X,<TQ2/a]/@%Ge"F7|Cm/^vrMz%.(k&jb@a5<oRhD/1$6LS5Uw}Hi', "/0H5p^}3_z!rrA7Z2>^Iv%:XB", "5K7K1YCt6@>o4z*3KN", "&]wKWI2lVC1q/4B+$/(Vi3NX>w}E9;#ssK;<8GukEkmPFf", "A04l~21", ')z9%E0A4/R20je/@D|8_:H<kaR<*;e=qOThcCbrX"@lT*Z3Z>mWK/&1', "@R2E#*f(?W.93$Y3$:.rY^@4xDuuvAf4WeTA(H8U$)NiN", "!,uATs})ET]v2f9tiKI#4TjI+UijMA", "};5I2z2N", "GhSia_4|/?f#1", "f0pZJ$Lod6$H1", "Vi+MCS++oNrP1", "^R;ZW3q0mX", "R+tBbjbv)VG#7OGK?^$?G:B6&", '<"H)9%E|ubF4%O](&o$y>iv"*', 'E_#T}@S0{o8EMuLm<"$ylR%P7', '<>[TIaY7ki!z4H"T,_Ky(C/PRg|L~v|', ',ixyu#r4XucEp^.JvL4zkG^+C,fEAg"', "SSM3lN|NKb!z7zod<LLlnG`V,5.Vea|", "/~VA_G|Ny5O%HOId8H^3vNX.0FCa%O$", "8HAz1wzPRgiEp^.JvL8zkG^+9*`U0=*", "M_Az6Yl`S5.VcR0s8]h&HGS|s}fU{", "{`]fyW_X", "$#dH.IjX", "hOp@p", "I}zS,keD", "Mk/@.*lD", 'ZS"Fs', "Mk/@HwfD", "EfuV$", "stOFG}*z", "1+#{wwyz", "[}CN^QeD", "1fP*", "[}I[UCTF[u", "[tKF", "(&Z4ce}D", "[tWV"]), LG(zG = function(...FF) {
      LG(FF[TJ[12]] = TJ[1], FF[TJ[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], FF[TJ[0]] = TJ[17], FF[TJ[13]] = []);
      try {
        LG(FF[TJ[0]] = Object, FF[TJ[13]][TJ[25]]("".__proto__.constructor.name))
      } catch (xJ) {}
      FF: for (FF[TJ[10]] = TJ[1]; FF[TJ[10]] < FF[TJ[14]][TJ[12]]; FF[TJ[10]]++) try {
        for (FF[TJ[0]] = FF[TJ[14]][FF[TJ[10]]](), FF[TJ[15]] = TJ[1]; FF[TJ[15]] < FF[TJ[13]][TJ[12]]; FF[TJ[15]]++)
          if (typeof FF[TJ[0]][FF[TJ[13]][FF[TJ[15]]]] === TJ[16]) continue FF;
        return FF[TJ[0]]
      } catch (xJ) {}
      return FF[TJ[0]] || this
    }() || {}, BG = zG.TextDecoder, oG = zG.Uint8Array, sG = zG[TJ[45]], SG = zG.String || String, lG = zG.Array || Array, OG = function(...FF) {
      return LG(FF[TJ[12]] = TJ[1], FF[TJ[26]] = new lG(TJ[34]), FF[TJ[27]] = SG[TJ[23]] || SG.fromCharCode, FF[TJ[18]] = []),
        function(...LF) {
          for (LG(LF[TJ[12]] = TJ[2], LF[TJ[5]] = TJ[17], LF[TJ[20]] = TJ[17], LF[TJ[19]] = LF[TJ[1]][TJ[12]], FF[TJ[18]][TJ[12]] = TJ[1]), LF[TJ[15]] = TJ[1]; LF[TJ[15]] < LF[TJ[19]];) LG(LF[TJ[20]] = LF[TJ[1]][LF[TJ[15]]++], LF[TJ[20]] <= TJ[33] ? LF[TJ[5]] = LF[TJ[20]] : LF[TJ[20]] <= 223 ? LF[TJ[5]] = (31 & LF[TJ[20]]) << TJ[22] | LF[TJ[1]][LF[TJ[15]]++] & TJ[21] : LF[TJ[20]] <= 239 ? LF[TJ[5]] = (LF[TJ[20]] & TJ[49]) << TJ[24] | (LF[TJ[1]][LF[TJ[15]]++] & TJ[21]) << TJ[22] | LF[TJ[1]][LF[TJ[15]]++] & TJ[21] : SG[TJ[23]] ? LF[TJ[5]] = (LF[TJ[20]] & TJ[7]) << 18 | (LF[TJ[1]][LF[TJ[15]]++] & TJ[21]) << TJ[24] | (LF[TJ[1]][LF[TJ[15]]++] & TJ[21]) << TJ[22] | LF[TJ[1]][LF[TJ[15]]++] & TJ[21] : (LF[TJ[5]] = TJ[21], LF[TJ[15]] += TJ[19]), FF[TJ[18]][TJ[25]](FF[TJ[26]][LF[TJ[5]]] || (FF[TJ[26]][LF[TJ[5]]] = FF[TJ[27]](LF[TJ[5]]))));
          return FF[TJ[18]].join("")
        }
    }()), iJ(117) + "s" in FG && function(...FF) {
      function LF(FF) {
        var LF, yF, EF, VF, UF, ZF, pF, uF = '{17&^$|*9}?x"Od>s5oX(mr_v~ylG<ABT2JRwHY;CpDKtIE.Lz)PFM8,SU=iugbVN#![:%43Q]+6ZjW@a/qce`0fhkn';
        for (LG(LF = "" + (FF || ""), yF = LF.length, EF = [], VF = TJ[1], UF = TJ[1], ZF = -TJ[2]), pF = TJ[1]; pF < yF; pF++) {
          var HF = uF.indexOf(LF[pF]);
          if (HF !== -TJ[2])
            if (ZF < TJ[1]) ZF = HF;
            else {
              LG(ZF += HF * TJ[28], VF |= ZF << UF, UF += (ZF & TJ[29]) > TJ[30] ? TJ[31] : TJ[32]);
              do {
                LG(EF.push(VF & TJ[11]), VF >>= TJ[3], UF -= TJ[3])
              } while (UF > TJ[7]);
              ZF = -TJ[2]
            }
        }
        return ZF > -TJ[2] && EF.push((VF | ZF << UF) & TJ[11]), dJ(EF)
      }

      function yF(...FF) {
        return FF[TJ[12]] = TJ[2], typeof YJ[FF[TJ[1]]] === TJ[16] ? YJ[FF[TJ[1]]] = LF(xJ[FF[TJ[1]]]) : YJ[FF[TJ[1]]]
      }
      FF[TJ[12]] = TJ[1], LG(FF[TJ[35]] = iJ(118) + iJ(119) + yF(120) + yF(121), FF[TJ[36]] = yF(122) + yF(123) + yF(124) + "?", FF[-TJ[37]] = yF(125) + yF(126) + yF(TJ[33]) + yF(TJ[34]) + yF(129) + yF(130), FF[TJ[35]].match(FF[TJ[36]] + FF[-TJ[37]]))
    }(), (() => {
      function FF(FF) {
        return typeof YJ[FF] === TJ[16] ? YJ[FF] = function(...FF) {
          for (LG(FF[TJ[12]] = TJ[2], FF[-TJ[39]] = '+UX~/utxDklheSo?1ps*GCc.7$H({6vaN4_"LZ9T#g&|O]jFP3w2[yBf}nJI8:@!QRVrEK=Mz<%iY5A>bqW0d;)^`,m', FF[TJ[20]] = "" + (FF[TJ[1]] || ""), FF[TJ[35]] = FF[TJ[20]].length, FF[TJ[10]] = [], FF[TJ[18]] = TJ[1], FF[-TJ[41]] = TJ[1], FF[TJ[7]] = -TJ[2]), FF[TJ[38]] = TJ[1]; FF[TJ[38]] < FF[TJ[35]]; FF[TJ[38]]++)
            if (FF[TJ[40]] = FF[-TJ[39]].indexOf(FF[TJ[20]][FF[TJ[38]]]), FF[TJ[40]] !== -TJ[2])
              if (FF[TJ[7]] < TJ[1]) FF[TJ[7]] = FF[TJ[40]];
              else {
                LG(FF[TJ[7]] += FF[TJ[40]] * TJ[28], FF[TJ[18]] |= FF[TJ[7]] << FF[-TJ[41]], FF[-TJ[41]] += (FF[TJ[7]] & TJ[29]) > TJ[30] ? TJ[31] : TJ[32]);
                do {
                  LG(FF[TJ[10]].push(FF[TJ[18]] & TJ[11]), FF[TJ[18]] >>= TJ[3], FF[-TJ[41]] -= TJ[3])
                } while (FF[-TJ[41]] > TJ[7]);
                FF[TJ[7]] = -TJ[2]
              } return FF[TJ[7]] > -TJ[2] && FF[TJ[10]].push((FF[TJ[18]] | FF[TJ[7]] << FF[-TJ[41]]) & TJ[11]), dJ(FF[TJ[10]])
        }(xJ[FF]) : YJ[FF]
      }
      FF(131) + "m" in FG && function(...FF) {
        LG(FF[TJ[12]] = TJ[1], FF[TJ[35]] = function(...FF) {
          for (LG(FF[TJ[12]] = TJ[2], FF[TJ[5]] = FF[TJ[1]].length, FF[TJ[20]] = [], FF[TJ[35]] = TJ[1]), FF[TJ[42]] = TJ[1]; FF[TJ[42]] < FF[TJ[5]]; FF[TJ[42]]++) FF[TJ[20]].push(FF[TJ[42]] !== TJ[1] && FF[TJ[1]][FF[TJ[42]]] > FF[TJ[1]][FF[TJ[42]] - TJ[2]] ? FF[TJ[20]][FF[TJ[42]] - TJ[2]] + TJ[2] : TJ[2]);
          for (FF[TJ[8]] = FF[TJ[5]] - TJ[2]; FF[TJ[8]] >= TJ[1]; FF[TJ[8]]--) FF[TJ[8]] !== FF[TJ[5]] - TJ[2] && FF[TJ[1]][FF[TJ[8]]] > FF[TJ[1]][FF[TJ[8]] + TJ[2]] && (FF[TJ[20]][FF[TJ[8]]] = Math.max(FF[TJ[20]][FF[TJ[8]]], FF[TJ[20]][FF[TJ[8]] + TJ[2]] + TJ[2])), FF[TJ[35]] += FF[TJ[20]][FF[TJ[8]]];
          return FF[TJ[35]]
        }, console.log(FF[TJ[35]]))
      }(), jJ = LF => {
        function yF(...FF) {
          return FF[TJ[12]] = TJ[2], typeof YJ[FF[TJ[1]]] === TJ[16] ? YJ[FF[TJ[1]]] = function(...FF) {
            for (LG(FF[TJ[12]] = TJ[2], FF[TJ[2]] = 'AzDogGbPFNVRTWItL8r;ful>|d$p,s~[@B^<mM9JUqi1Xvey#{aOZwS*7+x3}]&n)cH/!h5k?Y0K.4QjC=E"2`_(6%:', FF[TJ[0]] = "" + (FF[TJ[1]] || ""), FF[TJ[19]] = FF[TJ[0]].length, FF[TJ[15]] = [], FF[TJ[8]] = TJ[1], FF[TJ[22]] = TJ[1], FF[TJ[44]] = -TJ[2]), FF[TJ[3]] = TJ[1]; FF[TJ[3]] < FF[TJ[19]]; FF[TJ[3]]++)
              if (FF[TJ[43]] = FF[TJ[2]].indexOf(FF[TJ[0]][FF[TJ[3]]]), FF[TJ[43]] !== -TJ[2])
                if (FF[TJ[44]] < TJ[1]) FF[TJ[44]] = FF[TJ[43]];
                else {
                  LG(FF[TJ[44]] += FF[TJ[43]] * TJ[28], FF[TJ[8]] |= FF[TJ[44]] << FF[TJ[22]], FF[TJ[22]] += (FF[TJ[44]] & TJ[29]) > TJ[30] ? TJ[31] : TJ[32]);
                  do {
                    LG(FF[TJ[15]].push(FF[TJ[8]] & TJ[11]), FF[TJ[8]] >>= TJ[3], FF[TJ[22]] -= TJ[3])
                  } while (FF[TJ[22]] > TJ[7]);
                  FF[TJ[44]] = -TJ[2]
                } return FF[TJ[44]] > -TJ[2] && FF[TJ[15]].push((FF[TJ[8]] | FF[TJ[44]] << FF[TJ[22]]) & TJ[11]), dJ(FF[TJ[15]])
          }(xJ[FF[TJ[1]]]) : YJ[FF[TJ[1]]]
        }
        FF(132);
        const EF = tC[TJ[45]][yF(TJ[52])](LF[yF(TJ[53])], LF[yF(TJ[54]) + yF(TJ[55])], LF[yF(TJ[46]) + yF(TJ[47])]),
          VF = EF[yF(TJ[46]) + yF(TJ[47])] >= TJ[15] ? EF[yF(139) + yF(140)](TJ[1]) : TJ[48];
        if (VF === TJ[48] || !(0, OJ.j)(VF)) {
          function uF(...FF) {
            for (LG(FF[TJ[12]] = TJ[2], FF[TJ[49]] = 'Lp7muQYC*l,_]($fHoX~vsck"Z+9ndT1GBa0`J^w}2xAIU!i/=W;>jtMDR.y3#%eK6EN<b|rqF8PO{5g&zSh)4?[:@V', FF[TJ[0]] = "" + (FF[TJ[1]] || ""), FF[TJ[19]] = FF[TJ[0]].length, FF[TJ[10]] = [], FF[TJ[8]] = TJ[1], FF[TJ[51]] = TJ[1], FF[TJ[7]] = -TJ[2]), FF[-TJ[50]] = TJ[1]; FF[-TJ[50]] < FF[TJ[19]]; FF[-TJ[50]]++)
              if (FF[TJ[40]] = FF[TJ[49]].indexOf(FF[TJ[0]][FF[-TJ[50]]]), FF[TJ[40]] !== -TJ[2])
                if (FF[TJ[7]] < TJ[1]) FF[TJ[7]] = FF[TJ[40]];
                else {
                  LG(FF[TJ[7]] += FF[TJ[40]] * TJ[28], FF[TJ[8]] |= FF[TJ[7]] << FF[TJ[51]], FF[TJ[51]] += (FF[TJ[7]] & TJ[29]) > TJ[30] ? TJ[31] : TJ[32]);
                  do {
                    LG(FF[TJ[10]].push(FF[TJ[8]] & TJ[11]), FF[TJ[8]] >>= TJ[3], FF[TJ[51]] -= TJ[3])
                  } while (FF[TJ[51]] > TJ[7]);
                  FF[TJ[7]] = -TJ[2]
                } return FF[TJ[7]] > -TJ[2] && FF[TJ[10]].push((FF[TJ[8]] | FF[TJ[7]] << FF[TJ[51]]) & TJ[11]), dJ(FF[TJ[10]])
          }

          function HF(FF) {
            return typeof YJ[FF] === TJ[16] ? YJ[FF] = uF(xJ[FF]) : YJ[FF]
          }
          return {
            [yF(TJ[56]) + HF(142)]: !1,
            [TJ[57]]: VF
          }
        }
        const UF = EF[yF(143)](TJ[15]),
          ZF = tJ(VF) ? kJ(VF, UF) : UF,
          pF = tC[TJ[45]][yF(TJ[52])](ZF[yF(TJ[53])], ZF[yF(TJ[54]) + yF(TJ[55])], ZF[yF(TJ[46]) + yF(TJ[47])]);
        return {
          [yF(TJ[56]) + yF(144)]: !0,
          [TJ[57]]: VF,
          [yF(145) + yF(146)]: pF
        }
      }
    })();
    class EG extends Error {
      constructor(FF) {
        super(`Unsupported recording format: header ${null!==FF&&void 0!==FF?FF:"missing"}, reading v${OJ.c.join(", v")}`), this.older = void 0, this.older = (0, OJ.f)(FF)
      }
    }
    const VG = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      UG = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      ZG = ["itemName", "amount", "position", "size", "attributes"],
      pG = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      uG = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "GA", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      HG = ["selectedSlotIndex", "slots"],
      NG = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function rG(FF) {
      return tC.Nr.from(Uint8Array.from(FF))
    }

    function AG(FF) {
      return Array.from(FF)
    }

    function CG(FF, LF) {
      return {
        [FF]: {
          x: LF
        }
      }
    }

    function JG(FF) {
      if (null === FF || "object" !== typeof FF || Array.isArray(FF)) return FF;
      const LF = Object.keys(FF);
      if (1 !== LF.length) return FF;
      const yF = FF[LF[0]];
      return null !== yF && "object" === typeof yF && !Array.isArray(yF) && "x" in yF ? yF.x : FF
    }

    function GG(FF, LF) {
      return void 0 === LF ? null : PC.has(FF) ? null === LF ? null : JSON.stringify(LF) : LF
    }

    function eG(FF, LF) {
      return null === LF && PC.has(FF) ? null : "string" === typeof LF && PC.has(FF) ? JSON.parse(LF) : LF
    }

    function bG(FF, LF, yF) {
      return (0, rL.J)(yF) ? null : CG(FF, GG(LF, yF))
    }

    function vG(FF, LF) {
      return (0, rL.J)(LF) ? null : eG(FF, JG(LF))
    }

    function QG(FF) {
      const LF = {};
      for (const yF in FF) {
        const EF = FF[yF];
        LF[yF] = void 0 === EF ? null : EF
      }
      return LF
    }

    function MG(FF) {
      const LF = {};
      for (const yF in FF) {
        const EF = FF[yF];
        null !== EF && void 0 !== EF && (LF[yF] = EF)
      }
      return LF
    }

    function wG(FF, LF) {
      return Object.prototype.hasOwnProperty.call(FF, LF)
    }

    function aG(FF, LF) {
      const yF = {};
      for (const EF in FF) {
        const VF = FF[EF];
        yF[EF] = LF(VF)
      }
      return yF
    }

    function RG(FF, LF, yF) {
      const EF = [];
      for (let VF = 0; VF < LF.length; VF++) {
        const UF = LF[VF];
        wG(FF, UF) && EF.push({
          i: VF,
          v: yF(UF, FF[UF])
        })
      }
      return EF
    }

    function qG(FF, LF, yF) {
      const EF = {};
      for (const VF of FF) {
        const FF = LF[VF.i];
        void 0 !== FF ? EF[FF] = yF(FF, VF.v) : console.error(`Unknown Partial field index ${VF.i}`)
      }
      return EF
    }

    function gG(FF, LF) {
      return (0, rL.J)(LF) ? null : "GA" === FF ? function(FF) {
        return CG(cC, RG(FF, pG, ((FF, LF) => bG(EJ[FF], FF, LF))))
      }(LF) : bG(yJ[FF], FF, LF)
    }

    function fG(FF, LF) {
      return (0, rL.J)(LF) ? null : "GA" === FF ? function(FF) {
        return (0, rL.J)(FF) ? null : qG(FF, pG, vG)
      }(JG(LF)) : vG(FF, LF)
    }

    function tG(FF) {
      const {
        type: LF,
        ...yF
      } = FF, EF = {};
      for (const ZF in yF) {
        const FF = yF[ZF];
        EF[ZF] = GG(ZF, FF)
      }
      if ("chunkAdded" === LF || "chunkRemoved" === LF) EF.rle = rG(EF.rle);
      else if ("playSound" === LF) {
        const FF = EF.DF;
        EF.DF = (0, rL.J)(FF) ? null : QG(FF)
      } else if ("customKillfeed" === LF) {
        var VF, UF;
        EF.killer = QG(null !== (VF = EF.killer) && void 0 !== VF ? VF : {}), EF.victim = QG(null !== (UF = EF.victim) && void 0 !== UF ? UF : {})
      }
      return {
        [LF]: EF
      }
    }

    function XG(FF) {
      const LF = Object.keys(FF)[0],
        yF = FF[LF],
        EF = {};
      for (const ZF in yF) {
        const FF = yF[ZF];
        EF[ZF] = eG(ZF, FF)
      }
      if ("chunkAdded" === LF || "chunkRemoved" === LF) EF.rle = AG(EF.rle);
      else if ("playSound" === LF) {
        const FF = EF.DF;
        EF.DF = (0, rL.J)(FF) ? null : MG(FF)
      } else if ("customKillfeed" === LF) {
        var VF, UF;
        EF.killer = MG(null !== (VF = EF.killer) && void 0 !== VF ? VF : {}), EF.victim = MG(null !== (UF = EF.victim) && void 0 !== UF ? UF : {})
      } else "animateEntity" === LF && function(FF) {
        const LF = null === FF || void 0 === FF ? void 0 : FF.PU;
        if ((0, rL.J)(LF)) return;
        for (const yF in LF) LF[yF].scale ??= []
      }(EF.animationScript);
      return {
        type: LF,
        ...EF
      }
    }

    function kG(FF) {
      var LF, yF;
      return (0, rL.J)(FF) ? null : {
        name: FF.name,
        amount: null !== (LF = FF.amount) && void 0 !== LF ? LF : null,
        attributes: JSON.stringify(null !== (yF = FF.attributes) && void 0 !== yF ? yF : {})
      }
    }

    function PG(FF) {
      if ((0, rL.J)(FF)) return null;
      const LF = FF;
      return {
        name: LF.name,
        amount: LF.amount,
        attributes: JSON.parse(LF.attributes)
      }
    }

    function nG(FF) {
      if ((0, rL.J)(FF)) return null;
      const LF = Array.isArray(FF.slots),
        yF = RG(FF, HG, ((FF, LF) => {
          if ((0, rL.J)(LF)) return null;
          if ("slots" === FF) {
            const FF = Array.isArray(LF) ? function(FF) {
              const LF = {};
              for (let yF = 0; yF < FF.length; yF++) LF[yF] = FF[yF];
              return LF
            }(LF) : LF;
            return CG(TC, function(FF) {
              const LF = {};
              for (const yF in FF) {
                const EF = FF[yF];
                LF[yF] = kG(EF)
              }
              return LF
            }(FF))
          }
          return CG(xC, LF)
        }));
      return {
        fullSlotsArray: LF,
        entries: yF
      }
    }

    function IG(FF) {
      if ((0, rL.J)(FF)) return;
      const LF = FF.fullSlotsArray;
      return qG(FF.entries, HG, ((FF, yF) => {
        if ((0, rL.J)(yF)) return null;
        if ("slots" === FF) {
          const FF = function(FF) {
            const LF = {};
            for (const yF in FF) {
              const EF = FF[yF];
              LF[Number(yF)] = PG(EF)
            }
            return LF
          }(JG(yF));
          return LF ? function(FF) {
            const LF = [];
            for (let yF = 0; yF < rL.n; yF++) LF.push(yF in FF ? FF[yF] : null);
            return LF
          }(FF) : FF
        }
        return JG(yF)
      }))
    }

    function DG(FF) {
      return {
        entities: aG(FF.entities, (FF => RG(FF, uG, gG))),
        items: aG(FF.items, (FF => RG(FF, ZG, ((FF, LF) => bG(VJ[FF], FF, LF))))),
        camera: FF.camera,
        hotbar: nG(FF.hotbar),
        playerHud: (0, rL.J)(FF.playerHud) ? null : RG(FF.playerHud, NG, ((FF, LF) => (0, rL.J)(LF) ? null : function(FF, LF) {
          return {
            [FF]: LF
          }
        }("double", LF))),
        effects: (0, rL.J)(FF.effects) ? null : yG(FF.effects),
        uiElements: RG(FF.uiElements, VG, ((FF, LF) => (0, rL.J)(LF) ? null : JSON.stringify(LF))),
        environment: RG(FF.environment, UG, ((FF, LF) => bG(UJ[FF], FF, LF))),
        structuralEvents: FF.structuralEvents.map(tG),
        ephemeralEvents: FF.ephemeralEvents.map(tG)
      }
    }

    function WG(FF) {
      var LF;
      const yF = {
          entities: aG(FF.entities, (FF => {
            const LF = qG(FF, uG, fG),
              yF = LF.type ? (0, fC.l)(LF.type) : null;
            return yF && (LF.type = "Mesh", LF.meshKind = yF.meshKind, LF.meshOpts = yF.meshOpts), LF
          })),
          items: aG(FF.items, (FF => qG(FF, ZG, vG))),
          camera: {
            ...FF.camera,
            charging: null !== (LF = FF.camera.charging) && void 0 !== LF && LF
          },
          uiElements: qG(FF.uiElements, VG, ((FF, LF) => "string" === typeof LF ? JSON.parse(LF) : LF)),
          environment: qG(FF.environment, UG, vG),
          structuralEvents: FF.structuralEvents.map((FF => {
            const LF = XG(FF);
            return "eA" === LF.type ? (LF.fromBlockData ??= null, LF.toBlockData ??= null) : "chunkAdded" !== LF.type && "chunkRemoved" !== LF.type || (LF.sharedBlockData ??= []), LF
          })),
          ephemeralEvents: FF.ephemeralEvents.map((FF => XG(FF)))
        },
        EF = IG(FF.hotbar);
      return void 0 !== EF && (yF.hotbar = EF), (0, rL.J)(FF.playerHud) || (yF.playerHud = qG(FF.playerHud, NG, ((FF, LF) => (0, rL.J)(LF) ? null : function(FF) {
        if (null === FF || "object" !== typeof FF || Array.isArray(FF)) return FF;
        const LF = Object.keys(FF);
        return 1 !== LF.length || "int" !== LF[0] && "double" !== LF[0] ? FF : FF[LF[0]]
      }(LF)))), (0, rL.J)(FF.effects) || (yF.effects = function(FF) {
        const LF = {};
        for (const UF of FF) {
          var yF, EF, VF;
          LF[UF.qF] || (LF[UF.qF] = {}), LF[UF.qF][UF.name] = {
            icon: UF.icon,
            level: UF.level,
            displayName: null !== (yF = UF.displayName) && void 0 !== yF ? yF : null,
            endTick: null !== (EF = UF.endTick) && void 0 !== EF ? EF : null,
            showInNametag: null === (VF = UF.showInNametag) || void 0 === VF || VF
          }
        }
        return LF
      }(FF.effects)), yF
    }
    let KG, cG;
    var mG, hG, zG, BG, oG, sG, SG, lG, OG;
    const jG = [13, 0, 1, 8, 227, 238, 9, 137, 5, 6, 4, 255, "length", 120, "h", 245, "undefined", "a", void 0, 32, 21, 63, "fromCodePoint", 7, 12, "push", 156, 3, 2, "i", "g", 91, 16, 8191, 88, 14, "d", 1023, 65536, 185, 10, 55296, 56320, 15, 153, "c", 68, 151, 133, 127, 128, 31, 18, 249, 221, "f", 155, 24, 210, 42, 192, 123, 219, 174, "e", 70, "b", 224, 240, 20, !1, 162, 201, 242, 119, 235, 72, 135, 206, 217, 124, 170, 142, 61, 75, 55, "Nr", 247, 145, 179, 19, 77, 173, 132, 56319, 64512, 223, 65535, 104, 57343, 169, 4294967168, 4294965248, 4294901760, 4292870144, 78, 175, 218, 220, 237, 122, 51, 225, 83, 2048, 193, 229, 248, 1114111, "version"];

    function YG(...FF) {
      return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = function(...FF) {
        for (iG(FF[jG[12]] = jG[2], FF[-jG[5]] = '6;?w)u8j]RdrUxXS`J,c*i"_ha(0C~@os=E57$2t!>QpBV|fPq[yT^+NG:}OmL#%9evz1DnA.4lF&<g3bZkKIY/{WHM', FF[-jG[0]] = "" + (FF[jG[1]] || ""), FF[jG[4]] = FF[-jG[0]].length, FF[jG[10]] = [], FF[jG[8]] = jG[1], FF[jG[9]] = jG[1], FF[jG[7]] = -jG[2]), FF[jG[3]] = jG[1]; FF[jG[3]] < FF[jG[4]]; FF[jG[3]]++)
          if (FF[jG[6]] = FF[-jG[5]].indexOf(FF[-jG[0]][FF[jG[3]]]), FF[jG[6]] !== -jG[2])
            if (FF[jG[7]] < jG[1]) FF[jG[7]] = FF[jG[6]];
            else {
              iG(FF[jG[7]] += FF[jG[6]] * jG[31], FF[jG[8]] |= FF[jG[7]] << FF[jG[9]], FF[jG[9]] += (FF[jG[7]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
              do {
                iG(FF[jG[10]].push(FF[jG[8]] & jG[11]), FF[jG[8]] >>= jG[3], FF[jG[9]] -= jG[3])
              } while (FF[jG[9]] > jG[23]);
              FF[jG[7]] = -jG[2]
            } return FF[jG[7]] > -jG[2] && FF[jG[10]].push((FF[jG[8]] | FF[jG[7]] << FF[jG[9]]) & jG[11]), xG(FF[jG[10]])
      }(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
    }

    function xG(...FF) {
      return FF[jG[12]] = jG[2], typeof BG !== jG[16] && BG ? (new BG).decode(new oG(FF[jG[1]])) : typeof sG !== jG[16] && sG ? sG.from(FF[jG[1]]).toString("utf-8") : OG(FF[jG[1]])
    }

    function TG() {}

    function iG() {
      iG = function() {}
    }
    iG(mG = {}, hG = ["z1O<On=csUH9Xu", 'lPZ8`#BT0O%C5n!o{n|qA^4j`,n)Hm/";s1dCfi~J+1nbKFa2(Jg;^vh<r', ";+<&|<A:kSFG6t8$7(2)Pn6", "sl=@>4C7CO[D>$WEJ:rl@gware[ru7C_2:[0,&f;", ",(hR@LQ@b%/zU0@JfAds`TifZSR`@qB(vyi&9t6", "s1T^~KpfW*As4.x", 'O+E0tL"?Jmw8Z).c0p&(IOU?V,7dimi!9y&AS7),hJ246', '3XT<"2ghudy4=qzJq(UdulY5%Sj3+2oJ48h+(', "x(m<6|^fyUP&?u", "<*R@CA<x.*$DK(X", 'uAp~SA"bZ%]Fea7$Ow@o6/*}W*!3.)', "6q6+{Ti~leBbdLc>", "%+:sd/.,T++q5[hCa*DA#}hhkm,F1)8", "5Ecs2Gqxw", "q(oT7+}!rXgS`0X!e1PRbl#U5mcyx.MQ2#3Rz^6", "),a8^%6}8dv5I5xcL!~j", "Do]g6|>:Ici.Tm5on+&oVG+lI9ZqZhoJ4osqnEkUov>", "IO<jX&9/8dO", "loFu~b9UFGI]i7/EC~n)S7&Eq:r`jkj2E!fC)P6", "l#q8R7xjleS.knN5T6", "HwGq*DW|W*WzO}[Eo_vsFN*?", "}(&[q<b8MO$DFw.aI*SR|<Q@]xPr,L67kwijoLc^OJWzkXW~8s?", "?p>@gPWU7c[Dq$ICyUudJ:1}Dc>4%Orc~$mlo4{~nxZ)Z7Ztn6", "]5T^t5i>~,_eWw", "5yIA{ORaL,", "*A_4:n{>a*Wska9@3EBd0Yg|8d$.]`w,5l)dLmR^PRnab0kE", "@:VddD7}|]g^,$B2AyG8!f<%G}F<:xuc1Pn4TF2}_}5hxPR", "&_+C.&g}&#UL5}W`", 'pEv]b:+Tkmk""$q0.*<o:3O>qRToHbVc48idvZ=fmJ', ":+.8mP6h]xYSY)", "8mTjK2.}=:nn>xpa:AU~[}Vjw", "LR5.`26", "JR[yvmO;u", "V12R@49ly:C.^`rc940si:6", "[UgC&&z>)9h00[pa@~Td", "2wp<s1E7pXrPWSg0N:y<tqD:3S~*bw", "3Cs8YTT!UXqX|x;JT8fCr[R;VX`Fx.}CF*,slm>;", 'ds|NMT*|;,l]Dm)pE:Xos46QKR(x[qI"', "~~Fu(&5cwmM(1w~Q|#M<Y&sh29|XBOZtt~h==A(@w", "@Uz^g72b:J#vH)/0", "Xm!+j7Hj~#h", "{Ch+2Lq;u", "<GmjcO@@^9qJxma~+(+oC5_5MXLX6w5$[P]R6mZ:GxO", "#+IoL^_fm^$P<Pr(O1F~2kS;bSyiy}R", "rqQ~DP,]:*3qCw", "]%n&05bUkRyDfXM7|(t4YYRx[%}j(uV0", "mXU~:%~fZ%5h70i5p$1~=O)]]N|dDP5au:a@n[T@&^}<Kwo@WQXj", "hyqy&P3;", "|$6=Hf#bk+XF$.^5*~!4JD7?HXWl=`;J36", 'EwI^63=:z+A<MZWCU)3&Ebd,O#PD@$PEn*z^B$"|Oryrbw&aR:d~9m<x;v=', "qoK<=O$xsiM;hfua))lsW:o~WJ", '.#d.=TDy29*xd$*!j)C<LPh|=R9nr2/Cx%]0Bb8]Dxyb)P{""8F]2Gtcj', "}V7o`:B|5Ri&6", "q:/j+%`h#]ph|xWCB1`=~52?3m&)?$NEOe_RhA91OJ{zS0R,leK~a", "o!h@aY$crXQXi.?@J%bRr#]nM*>", "+XVd0K*|F*2dp}MCey3+wP9@SU", ',%_TbZ%_i}fO"L82,ygq!bMhr#*o%XYE?S&^:|^5E%~.Swj$', "S+1dNtj>BXqC)tB2x1)o67GTQeSF[kH`{PM]i", "qV2j|%zy6S)L<.Bt5lxjagL_z+pjiPo_0ptCS2(TmrF<0w%h?U|oc", "(1Q.0+*ly:o0~`!(gV,s(Yv83G<S($_>|RY(}.>;&rV", "Y*h4{=^5Qr0D4hH>I*;8(O1h@vw}nq=hO!]=&D6hm#Bb/D}Q9RJFgV2}^c", "fA#T.&+lkmW7]A!cFG^&X:1@eRGnoX+!!w)l;m$F8", ")v{TN$xD19Nor?J!lrsqyGN5Jv@3zX5,mXN4Lt`}Jviy;", "/Jy^?E&T*cX.+X[E01l^qqS^?Rt5u`U", "NA$Nofl,f]", 'P$ujG3/T|GZ,bSuhtPq0ePs7.*Lr0[V0LAXo!fI}ERz]znpc"s94v|gTlJ', "leQ.;I9}G}<<2}wJq!O<q<[T[Ut#DhLJe#*jq%^f=m}v;", "0_oTy}pxPmr12}Dhu1$oa:[}`,1mZP1hh~XoblU?a#6g7frt", "1R7<c25~[mmr5(r", '0+2qg:*T"}[Cr2/CIVA+/Dwx*+oXHm4ap$]@b[Jjuc`$U0m>c!P+pkj;', "5P[]`7(]oi)x4PDa3eE0c[7T)xTi.Sl(vo1~DPtxVG24BwwJOwbR,", '8R<jL}/}q%aDEa$o"~w', ":#zu+G>F[UFr90u,bGo497M1E+mG3X<c4Vw", "vJ@jCKDy1RJ*WK],W]_4d2c>defNnq#~Vp&<fFe>Emt3Uf7h21wlEq|U[:=", 'K*Loh["][+4qWOM~V#fqEq0f`R,0x`?@!*"&>+77rJAa4h5h5wZyx76', '"lI~b&i^3]c$Eak!s!wuJ#m/6U#rr(x', 'LAJ@05"9h*A;[xr(C;', "?qToX&F:kS9vF(@J`yq+`", ':#A8x7L5aJ7.KXkts$goC2P,KcG&"XmJ:*w', "@m|R@4nT?SHz4h!o{8|Tt1XheUV)SXja*|Y(dl!?", "N+&~7g5cRe2", "6vd.ftE,/9yCim#7?qK^J&!@S%2", "6:}<Xld][+wy:m:C~1_8", "Cm|R]N:5]xpJ^.~J_SH8W2(]=SC00[6,&eilUDR;", "{O`R}I#by:Habw", "MCn&g[%>1cnqCAGCN:DNJ2D_V^*.&KM7bnw", "F*>@h[0>v+/s&A@h{e<)z#$c|,@0$.;JxUSR{g05<r(w0?^!7yRy<[%yqRcE;", "e#*~?7d})", "He_)7G4DW}eqL.:CvVY[V5qf4X", "yAo)cD+@@,Hm_k5$#e{++IMh)", "<OY(ID#8zc+C3Xwp_~)~s1B!cmR@imQ(d(!4z|z;F#(0~)Vt{y]RftI|>}X*;", "NPmo3NtDQ#,3]mI!(1Bji", "7:}^n7^f0JUyHhD,6p|ocZ!,Kc?+c?", ',sNqIDj%9,yr)A}~@_D(BG{_?:4~cX97"e%&2$7TJ,g<A0ptAVay>bD;', "Bo_4ZZ2@L^23YPGC41sF+^.TmJ<l0XM~We&~:m!UIRO)ZhA,r1xj{Dt;p*", "[EK^z|:~2x|oUt5oV({TW=s@kUYnBw", "A+YT`7cj7x7h0kzJ|#(.Wf8,2c94W)w$TAKue.B9/}vrvqb0C(;0YK6", "q!R88PrjR*23cX8", "#R+&[GGb29_P:)Qte!?", "0m8T322T?Sd_}x$$s+;", "R)ud:nK~kmA;hf8hOPmN=ASj1+Z<TPO5gC)d0:M|]*", "+1xoi!h|6R", "R5u[$b|Uc92vf2a~gn?", "Q1DoTkkU@OEiEuvoHy$j", "NP/jUDVf`REJ.0J0", "U$4+VkJ^Zmkz~`.c^VudP1.|q,dLFntovPLj!4!!>JS.j[5$GyR+i", "iSVd+kE/EUba&0@h<CWqZZ6", "aAud&2SawR", '8:K]ynF3#]/<RP82^V~l17Njreu?hO[CsP]gof!,ESQD([/`"RVo2L&Tj', "_~@Tvmc~U#@&@?1$}*#)W[6", "=EA)tk%~`U6R1w(>+AF]}|6", 'Xmpsr#Ih;:K^T0O~yVLT<:WTprUF_fC5S:udLE"7Fr', '!+j8"!yY~i$P0?', "o!io9N77`m[47w_~o|N+kK7}_9h", "v8P4cD;FtxFbK(,t/tJ024cfqm,k%kDcU%1<_g(@`:FGK?", ')l+C@!5xx#iD?Z;7}OLlXN||si>4PSzoIPmj"AC/0J', "t8}s[yT/,U", "rlS&l[>DX,Q", "He{TIV&UvRACRIe$dq~ogZt;&Of&!0V0D4DN&&H>kmlq%XncWC_CjE2b8", ":!Vjem+!reGT[L}7tA+RzEF:l*z<XZ}>6+B<D7@Tz9?@q);hc8Z+etLDVr", "w:,~_[EUdN7d;", "L+!q3A9@}#C}7w/56mL&b76", "g1a+}y^;", 'wpcsA"P?', ";Or4cSp:", "E)U7]?u", ",7W}C4~:", "7xZG&5D:", "@|r^aJ2:", "@|@U7", ":LO#`KPanM8URQifrL@bQ>y", "tdOp#SIDanNj2)}e*]G_[I`3i;&%hl5", "J!Ks*&lh%uebEL5rq!@oLI6", "J!Ks*&lh9[Ovgqj$(my]SlcZ%uebELU", '_"(%,ykn>^!u%=c03L(m%*~ny_^', "?M7i4By", "L!@o;.C?", "aSF]", "PeJ[Jk?^", "_$/;>TF|", "OO#]PVtvuD", "Tx&$)rC", "yRtcW+}sp", "Tx&$)r4u", "Y)(t", "`CMR>ke", "w>rIJ", "i]P6QX^7", "($svW~e", "}WD(d}d0", "Y]Js)P(e", "RkvZf${", "i*;/XeOu", "NWAZMo<u", 'r/_3j}S"', "m=CO", ";cw^x|rg", "IQl/{0Ao", "qtWVH9Go", "5,/YQ!F", "rYv[^Vso", "Y&b<4O)o", "UCWj}0mo", "UCU/Y", "dI{At_?MOH%+s,0i3IaG,y$", "hF$uH+6L{aVw,ON`j&scR6E*^X5:I4g", "Z1JDn3^,p.{L`wkiW1#mwhM", 'Z1JDn3^,"NYjQW;9x%KO=^asp.{L`wy', ';9r/D+5T0W~E_J%q3gez"5bjt`RUPH@', "YNPOHAe5ZVljOQTEi~P#OgJ5AYV", "*%g#|dD", "w1#ml6[g", "v=CO", "4KBD{o#rlpL>l", "d(~<{o%g", "oB*:"]), iG(zG = function(...FF) {
      iG(FF[jG[12]] = jG[1], FF[jG[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], FF[jG[2]] = jG[18], FF[-jG[13]] = []);
      try {
        iG(FF[jG[2]] = Object, FF[-jG[13]][jG[25]]("".__proto__.constructor.name))
      } catch (hG) {}
      FF: for (FF[jG[14]] = jG[1]; FF[jG[14]] < FF[jG[15]][jG[12]]; FF[jG[14]]++) try {
        for (FF[jG[2]] = FF[jG[15]][FF[jG[14]]](), FF[-jG[10]] = jG[1]; FF[-jG[10]] < FF[-jG[13]][jG[12]]; FF[-jG[10]]++)
          if (typeof FF[jG[2]][FF[-jG[13]][FF[-jG[10]]]] === jG[16]) continue FF;
        return FF[jG[2]]
      } catch (hG) {}
      return FF[jG[2]] || this
    }() || {}, BG = zG.TextDecoder, oG = zG.Uint8Array, sG = zG[jG[86]], SG = zG.String || String, lG = zG.Array || Array, OG = function(...FF) {
      return iG(FF[jG[12]] = jG[1], FF[jG[17]] = new lG(jG[50]), FF[-jG[26]] = SG[jG[22]] || SG.fromCharCode, FF[-jG[19]] = []),
        function(...LF) {
          for (iG(LF[jG[12]] = jG[2], LF[jG[17]] = jG[18], LF[jG[15]] = jG[18], LF[jG[7]] = LF[jG[1]][jG[12]], FF[-jG[19]][jG[12]] = jG[1]), LF[jG[20]] = jG[1]; LF[jG[20]] < LF[jG[7]];) iG(LF[jG[15]] = LF[jG[1]][LF[jG[20]]++], LF[jG[15]] <= jG[49] ? LF[jG[17]] = LF[jG[15]] : LF[jG[15]] <= jG[96] ? LF[jG[17]] = (LF[jG[15]] & jG[51]) << jG[9] | LF[jG[1]][LF[jG[20]]++] & jG[21] : LF[jG[15]] <= 239 ? LF[jG[17]] = (LF[jG[15]] & jG[43]) << jG[24] | (LF[jG[1]][LF[jG[20]]++] & jG[21]) << jG[9] | LF[jG[1]][LF[jG[20]]++] & jG[21] : SG[jG[22]] ? LF[jG[17]] = (LF[jG[15]] & jG[23]) << jG[52] | (LF[jG[1]][LF[jG[20]]++] & jG[21]) << jG[24] | (LF[jG[1]][LF[jG[20]]++] & jG[21]) << jG[9] | LF[jG[1]][LF[jG[20]]++] & jG[21] : (LF[jG[17]] = jG[21], LF[jG[20]] += jG[27]), FF[-jG[19]][jG[25]](FF[jG[17]][LF[jG[17]]] || (FF[jG[17]][LF[jG[17]]] = FF[-jG[26]](LF[jG[17]]))));
          return FF[-jG[19]].join("")
        }
    }()), YG(jG[110]) in TG && function() {
      ! function(...FF) {
        function LF(...FF) {
          for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = 'yhUn,Wj|L1]xd&(5KIP9kZ7b2CV$TR3m:B^;ta@MrF_HQY8`"i06D+{A=Ggzo[s/*}f>w!v.SeE#<qJN4O)~Xc?up%l', FF[jG[28]] = "" + (FF[jG[1]] || ""), FF[jG[27]] = FF[jG[28]].length, FF[jG[36]] = [], FF[jG[32]] = jG[1], FF[jG[23]] = jG[1], FF[jG[30]] = -jG[2]), FF[jG[3]] = jG[1]; FF[jG[3]] < FF[jG[27]]; FF[jG[3]]++)
            if (FF[jG[29]] = FF[jG[17]].indexOf(FF[jG[28]][FF[jG[3]]]), FF[jG[29]] !== -jG[2])
              if (FF[jG[30]] < jG[1]) FF[jG[30]] = FF[jG[29]];
              else {
                iG(FF[jG[30]] += FF[jG[29]] * jG[31], FF[jG[32]] |= FF[jG[30]] << FF[jG[23]], FF[jG[23]] += (FF[jG[30]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                do {
                  iG(FF[jG[36]].push(FF[jG[32]] & jG[11]), FF[jG[32]] >>= jG[3], FF[jG[23]] -= jG[3])
                } while (FF[jG[23]] > jG[23]);
                FF[jG[30]] = -jG[2]
              } return FF[jG[30]] > -jG[2] && FF[jG[36]].push((FF[jG[32]] | FF[jG[30]] << FF[jG[23]]) & jG[11]), xG(FF[jG[36]])
        }

        function yF(...FF) {
          return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = LF(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
        }

        function EF(...FF) {
          for (iG(FF[jG[12]] = jG[2], FF[jG[2]] = [], FF[jG[28]] = jG[1], FF[-jG[4]] = FF[jG[1]].length, FF[jG[36]] = jG[18], FF[jG[8]] = jG[18]); FF[jG[28]] < FF[-jG[4]];) iG(FF[jG[36]] = FF[jG[1]].charCodeAt(FF[jG[28]]++), FF[jG[36]] >= jG[41] && FF[jG[36]] <= jG[94] && FF[jG[28]] < FF[-jG[4]] ? (FF[jG[8]] = FF[jG[1]].charCodeAt(FF[jG[28]]++), (FF[jG[8]] & jG[95]) == jG[42] ? FF[jG[2]].push(((FF[jG[36]] & jG[37]) << jG[40]) + (FF[jG[8]] & jG[37]) + jG[38]) : (FF[jG[2]].push(FF[jG[36]]), FF[jG[28]]--)) : FF[jG[2]].push(FF[jG[36]]));
          return FF[jG[2]]
        }

        function VF(LF) {
          var yF, EF, VF, UF = LF.length;
          for (iG(yF = -jG[2], EF = void 0, VF = ""); ++yF < UF;)(EF = LF[yF]) > jG[97] && iG(EF -= jG[38], VF += FF[jG[39]](EF >>> jG[40] & jG[37] | jG[41]), EF = jG[42] | EF & jG[37]), VF += FF[jG[39]](EF);
          return VF
        }

        function UF(...FF) {
          if (FF[jG[12]] = jG[2], FF[jG[1]] >= jG[41] && FF[jG[1]] <= jG[99]) {
            function LF(...FF) {
              for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = 'ux:<vs.QGw}zpW_)DkhnyjJ!A7Yd%B?EUf|3l1MT~C`]>I6gXZ(Or^2N["$Vo,0eFPLc#=R+S{a@H4Kb5t8q;/*9&mi', FF[jG[28]] = "" + (FF[jG[1]] || ""), FF[jG[45]] = FF[jG[28]].length, FF[jG[43]] = [], FF[-jG[47]] = jG[1], FF[-jG[48]] = jG[1], FF[-jG[46]] = -jG[2]), FF[-jG[44]] = jG[1]; FF[-jG[44]] < FF[jG[45]]; FF[-jG[44]]++)
                if (FF[jG[6]] = FF[jG[17]].indexOf(FF[jG[28]][FF[-jG[44]]]), FF[jG[6]] !== -jG[2])
                  if (FF[-jG[46]] < jG[1]) FF[-jG[46]] = FF[jG[6]];
                  else {
                    iG(FF[-jG[46]] += FF[jG[6]] * jG[31], FF[-jG[47]] |= FF[-jG[46]] << FF[-jG[48]], FF[-jG[48]] += (FF[-jG[46]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                    do {
                      iG(FF[jG[43]].push(FF[-jG[47]] & jG[11]), FF[-jG[47]] >>= jG[3], FF[-jG[48]] -= jG[3])
                    } while (FF[-jG[48]] > jG[23]);
                    FF[-jG[46]] = -jG[2]
                  } return FF[-jG[46]] > -jG[2] && FF[jG[43]].push((FF[-jG[47]] | FF[-jG[46]] << FF[-jG[48]]) & jG[11]), xG(FF[jG[43]])
            }

            function yF(...FF) {
              return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = LF(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
            }
            throw Error(YG(jG[61]) + yF(jG[80]) + yF(125) + FF[jG[1]].toString(jG[32]).toUpperCase() + (yF(126) + yF(jG[49]) + yF(jG[50]) + yF(129)))
          }
        }

        function ZF(...LF) {
          return LF[jG[12]] = jG[28], FF[jG[39]](LF[jG[1]] >> LF[jG[2]] & jG[21] | jG[50])
        }

        function pF(...LF) {
          return LF[jG[12]] = jG[2], (LF[jG[1]] & jG[101]) == jG[1] ? FF[jG[39]](LF[jG[1]]) : (LF[jG[2]] = "", (LF[jG[1]] & jG[102]) == jG[1] ? LF[jG[2]] = FF[jG[39]](LF[jG[1]] >> jG[9] & jG[51] | jG[60]) : (LF[jG[1]] & jG[103]) == jG[1] ? iG(UF(LF[jG[1]]), LF[jG[2]] = FF[jG[39]](LF[jG[1]] >> jG[24] & jG[43] | jG[67]), LF[jG[2]] += ZF(LF[jG[1]], jG[9])) : (LF[jG[1]] & jG[104]) == jG[1] && iG(LF[jG[2]] = FF[jG[39]](LF[jG[1]] >> jG[52] & jG[23] | jG[68]), LF[jG[2]] += ZF(LF[jG[1]], jG[24]), LF[jG[2]] += ZF(LF[jG[1]], jG[9])), LF[jG[2]] += FF[jG[39]](LF[jG[1]] & jG[21] | jG[50]), LF[jG[2]])
        }

        function uF(...FF) {
          for (iG(FF[jG[12]] = jG[2], FF[jG[2]] = EF(FF[jG[1]]), FF[jG[53]] = FF[jG[2]].length, FF[jG[45]] = -jG[2], FF[jG[36]] = jG[18], FF[jG[8]] = ""); ++FF[jG[45]] < FF[jG[53]];) iG(FF[jG[36]] = FF[jG[2]][FF[jG[45]]], FF[jG[8]] += pF(FF[jG[36]]));
          return FF[jG[8]]
        }

        function HF(...LF) {
          function yF(...FF) {
            for (iG(FF[jG[12]] = jG[2], FF[jG[54]] = '<7+,?;/}_1.>5Eo[AtQ`#wkKDL*M40:^p6hcxe|8dUWHF9BqR)nGzJsfv~XN]lyia&j(mu@bgCI!SP2{%3=O$ZTrYV"', FF[jG[28]] = "" + (FF[jG[1]] || ""), FF[jG[27]] = FF[jG[28]].length, FF[jG[56]] = [], FF[jG[8]] = jG[1], FF[jG[55]] = jG[1], FF[jG[30]] = -jG[2]), FF[jG[14]] = jG[1]; FF[jG[14]] < FF[jG[27]]; FF[jG[14]]++)
              if (FF[jG[29]] = FF[jG[54]].indexOf(FF[jG[28]][FF[jG[14]]]), FF[jG[29]] !== -jG[2])
                if (FF[jG[30]] < jG[1]) FF[jG[30]] = FF[jG[29]];
                else {
                  iG(FF[jG[30]] += FF[jG[29]] * jG[31], FF[jG[8]] |= FF[jG[30]] << FF[jG[55]], FF[jG[55]] += (FF[jG[30]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                  do {
                    iG(FF[jG[56]].push(FF[jG[8]] & jG[11]), FF[jG[8]] >>= jG[3], FF[jG[55]] -= jG[3])
                  } while (FF[jG[55]] > jG[23]);
                  FF[jG[30]] = -jG[2]
                } return FF[jG[30]] > -jG[2] && FF[jG[56]].push((FF[jG[8]] | FF[jG[30]] << FF[jG[55]]) & jG[11]), xG(FF[jG[56]])
          }

          function EF(...FF) {
            return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = yF(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
          }
          if (LF[jG[12]] = jG[1], FF[jG[28]] >= FF[jG[45]]) {
            function VF(...FF) {
              for (iG(FF[jG[12]] = jG[2], FF[jG[2]] = 'yjEldMTFcuAf$p.D9:gY`5_"a*^Bq;@b#XRi10[7Lvz<Cxt4Vr%N?I6mZ{]},Q|n&8okWwH~)(PeKJh3U=GO>s/2+!S', FF[-jG[57]] = "" + (FF[jG[1]] || ""), FF[-jG[58]] = FF[-jG[57]].length, FF[jG[10]] = [], FF[jG[8]] = jG[1], FF[jG[55]] = jG[1], FF[-jG[59]] = -jG[2]), FF[jG[3]] = jG[1]; FF[jG[3]] < FF[-jG[58]]; FF[jG[3]]++)
                if (FF[-jG[27]] = FF[jG[2]].indexOf(FF[-jG[57]][FF[jG[3]]]), FF[-jG[27]] !== -jG[2])
                  if (FF[-jG[59]] < jG[1]) FF[-jG[59]] = FF[-jG[27]];
                  else {
                    iG(FF[-jG[59]] += FF[-jG[27]] * jG[31], FF[jG[8]] |= FF[-jG[59]] << FF[jG[55]], FF[jG[55]] += (FF[-jG[59]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                    do {
                      iG(FF[jG[10]].push(FF[jG[8]] & jG[11]), FF[jG[8]] >>= jG[3], FF[jG[55]] -= jG[3])
                    } while (FF[jG[55]] > jG[23]);
                    FF[-jG[59]] = -jG[2]
                  } return FF[-jG[59]] > -jG[2] && FF[jG[10]].push((FF[jG[8]] | FF[-jG[59]] << FF[jG[55]]) & jG[11]), xG(FF[jG[10]])
            }

            function UF(...FF) {
              return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = VF(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
            }
            throw Error(UF(130))
          }
          if (iG(LF[jG[17]] = FF[jG[36]][FF[jG[28]]] & jG[11], FF[jG[28]]++), (LF[jG[17]] & jG[60]) == jG[50]) return LF[jG[17]] & jG[21];
          throw Error(EF(131))
        }

        function NF(...LF) {
          function yF(...FF) {
            for (iG(FF[jG[12]] = jG[2], FF[-jG[63]] = 'AiBCEH].m4jLa:69P_D0,SI{nlf$u72h%JFKbrQs");pv&xYT|^de}!3GXN=M[~t>wg#cU@*8<k+yVoZW1R(zO`5/?q', FF[jG[61]] = "" + (FF[jG[1]] || ""), FF[jG[27]] = FF[jG[61]].length, FF[-jG[65]] = [], FF[jG[64]] = jG[1], FF[-jG[20]] = jG[1], FF[jG[30]] = -jG[2]), FF[-jG[62]] = jG[1]; FF[-jG[62]] < FF[jG[27]]; FF[-jG[62]]++)
              if (FF[jG[6]] = FF[-jG[63]].indexOf(FF[jG[61]][FF[-jG[62]]]), FF[jG[6]] !== -jG[2])
                if (FF[jG[30]] < jG[1]) FF[jG[30]] = FF[jG[6]];
                else {
                  iG(FF[jG[30]] += FF[jG[6]] * jG[31], FF[jG[64]] |= FF[jG[30]] << FF[-jG[20]], FF[-jG[20]] += (FF[jG[30]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                  do {
                    iG(FF[-jG[65]].push(FF[jG[64]] & jG[11]), FF[jG[64]] >>= jG[3], FF[-jG[20]] -= jG[3])
                  } while (FF[-jG[20]] > jG[23]);
                  FF[jG[30]] = -jG[2]
                } return FF[jG[30]] > -jG[2] && FF[-jG[65]].push((FF[jG[64]] | FF[jG[30]] << FF[-jG[20]]) & jG[11]), xG(FF[-jG[65]])
          }

          function EF(...FF) {
            return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = yF(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
          }
          if (LF[jG[12]] = jG[1], iG(LF[jG[66]] = jG[18], LF[-jG[27]] = jG[18], LF[jG[69]] = jG[18], LF[jG[31]] = jG[18], LF[jG[55]] = jG[18]), FF[jG[28]] > FF[jG[45]]) throw Error(YG(jG[93]));
          if (FF[jG[28]] == FF[jG[45]]) return jG[70];
          if (iG(LF[jG[66]] = FF[jG[36]][FF[jG[28]]] & jG[11], FF[jG[28]]++), (LF[jG[66]] & jG[50]) == jG[1]) return LF[jG[66]];
          if ((LF[jG[66]] & jG[67]) == jG[60]) {
            if (iG(LF[-jG[27]] = HF(), LF[jG[55]] = (LF[jG[66]] & jG[51]) << jG[9] | LF[-jG[27]]), LF[jG[55]] >= jG[50]) return LF[jG[55]];
            throw Error(YG(jG[48]))
          }
          if ((LF[jG[66]] & jG[68]) == jG[67]) {
            if (iG(LF[-jG[27]] = HF(), LF[jG[69]] = HF(), LF[jG[55]] = (LF[jG[66]] & jG[43]) << jG[24] | LF[-jG[27]] << jG[9] | LF[jG[69]]), LF[jG[55]] >= jG[114]) return UF(LF[jG[55]]), LF[jG[55]];
            throw Error(YG(jG[48]))
          }
          if ((LF[jG[66]] & jG[117]) == jG[68] && (iG(LF[-jG[27]] = HF(), LF[jG[69]] = HF(), LF[jG[31]] = HF(), LF[jG[55]] = (LF[jG[66]] & jG[23]) << jG[52] | LF[-jG[27]] << jG[24] | LF[jG[69]] << jG[9] | LF[jG[31]]), LF[jG[55]] >= jG[38] && LF[jG[55]] <= jG[118])) return LF[jG[55]];
          throw Error(EF(134))
        }

        function rF(...LF) {
          for (iG(LF[jG[12]] = jG[2], FF[jG[36]] = EF(LF[jG[1]]), FF[jG[45]] = FF[jG[36]].length, FF[jG[28]] = jG[1], LF[jG[17]] = [], LF[jG[66]] = jG[18]);
            (LF[jG[66]] = NF()) !== jG[70];) LF[jG[17]].push(LF[jG[66]]);
          return VF(LF[jG[17]])
        }
        FF[jG[12]] = jG[2], FF[jG[39]] = String.fromCharCode, iG(FF[jG[36]] = jG[18], FF[jG[45]] = jG[18], FF[jG[28]] = jG[18]), iG(FF[jG[1]].version = yF(jG[77]), FF[jG[1]].encode = uF, FF[jG[1]].decode = rF)
      }(typeof exports === YG(136) + YG(jG[7]) ? this.utf8 = {} : exports)
    }(), (() => {
      function FF(...FF) {
        return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = function(...FF) {
          for (iG(FF[jG[12]] = jG[2], FF[jG[2]] = 'w|"46?$y.31DXdEWO8(FP[nG%!H<p;lr#ZjLN7U:k&*qgaSQ09@>v~tIT+A,/`J{M=B]m5sKubCho^}V_eziRYfcx)2', FF[jG[66]] = "" + (FF[jG[1]] || ""), FF[jG[27]] = FF[jG[66]].length, FF[jG[13]] = [], FF[jG[8]] = jG[1], FF[-jG[73]] = jG[1], FF[jG[23]] = -jG[2]), FF[jG[3]] = jG[1]; FF[jG[3]] < FF[jG[27]]; FF[jG[3]]++)
            if (FF[jG[6]] = FF[jG[2]].indexOf(FF[jG[66]][FF[jG[3]]]), FF[jG[6]] !== -jG[2])
              if (FF[jG[23]] < jG[1]) FF[jG[23]] = FF[jG[6]];
              else {
                iG(FF[jG[23]] += FF[jG[6]] * jG[31], FF[jG[8]] |= FF[jG[23]] << FF[-jG[73]], FF[-jG[73]] += (FF[jG[23]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                do {
                  iG(FF[jG[13]].push(FF[jG[8]] & jG[11]), FF[jG[8]] >>= jG[3], FF[-jG[73]] -= jG[3])
                } while (FF[-jG[73]] > jG[23]);
                FF[jG[23]] = -jG[2]
              } return FF[jG[23]] > -jG[2] && FF[jG[13]].push((FF[jG[8]] | FF[jG[23]] << FF[-jG[73]]) & jG[11]), xG(FF[jG[13]])
        }(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
      }
      FF(139) in TG && function(...FF) {
        iG(FF[jG[12]] = jG[1], FF[jG[76]] = function(...FF) {
          for (iG(FF[jG[12]] = jG[2], FF[-jG[75]] = jG[1], FF[jG[66]] = {}, FF[jG[45]] = jG[1], FF[-jG[74]] = jG[1], FF[jG[8]] = jG[1], FF[jG[55]] = FF[jG[1]].length), FF[-jG[26]] = jG[1]; FF[-jG[26]] < FF[jG[55]]; FF[-jG[26]]++) {
            for (iG(FF[jG[66]] = {}, FF[jG[45]] = jG[1], FF[-jG[74]] = jG[2]), FF[jG[14]] = FF[-jG[26]] + jG[2]; FF[jG[14]] < FF[jG[55]]; FF[jG[14]]++) FF[jG[1]][FF[-jG[26]]].x !== FF[jG[1]][FF[jG[14]]].x || FF[jG[1]][FF[-jG[26]]].y !== FF[jG[1]][FF[jG[14]]].y ? (FF[jG[1]][FF[-jG[26]]].y === FF[jG[1]][FF[jG[14]]].y ? FF[jG[8]] = Number.MAX_SAFE_INTEGER : FF[jG[8]] = (FF[jG[1]][FF[-jG[26]]].x - FF[jG[1]][FF[jG[14]]].x) / (FF[jG[1]][FF[-jG[26]]].y - FF[jG[1]][FF[jG[14]]].y), FF[jG[66]][FF[jG[8]]] || (FF[jG[66]][FF[jG[8]]] = jG[1]), iG(FF[jG[66]][FF[jG[8]]]++, FF[jG[45]] = Math.max(FF[jG[45]], FF[jG[66]][FF[jG[8]]]))) : FF[-jG[74]]++;
            iG(FF[jG[45]] += FF[-jG[74]], FF[-jG[75]] = Math.max(FF[-jG[75]], FF[jG[45]]))
          }
          return FF[-jG[75]]
        }, console.log(FF[jG[76]]))
      }(), iG(KG = FF => {
        function LF(FF) {
          return typeof mG[FF] === jG[16] ? mG[FF] = function(...FF) {
            for (iG(FF[jG[12]] = jG[2], FF[-jG[61]] = '{ux(v[mdD/]zB27jPNyKFg8U;|HMn`Y^XLkoIlbrWc)3:wtJ"4=*!a?pEGQ%6<#~C9@1A$Se.,>RsZ&O05qTf_i+Vh}', FF[jG[66]] = "" + (FF[jG[1]] || ""), FF[jG[78]] = FF[jG[66]].length, FF[jG[79]] = [], FF[jG[64]] = jG[1], FF[jG[9]] = jG[1], FF[jG[30]] = -jG[2]), FF[-jG[77]] = jG[1]; FF[-jG[77]] < FF[jG[78]]; FF[-jG[77]]++)
              if (FF[jG[29]] = FF[-jG[61]].indexOf(FF[jG[66]][FF[-jG[77]]]), FF[jG[29]] !== -jG[2])
                if (FF[jG[30]] < jG[1]) FF[jG[30]] = FF[jG[29]];
                else {
                  iG(FF[jG[30]] += FF[jG[29]] * jG[31], FF[jG[64]] |= FF[jG[30]] << FF[jG[9]], FF[jG[9]] += (FF[jG[30]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                  do {
                    iG(FF[jG[79]].push(FF[jG[64]] & jG[11]), FF[jG[64]] >>= jG[3], FF[jG[9]] -= jG[3])
                  } while (FF[jG[9]] > jG[23]);
                  FF[jG[30]] = -jG[2]
                } return FF[jG[30]] > -jG[2] && FF[jG[79]].push((FF[jG[64]] | FF[jG[30]] << FF[jG[9]]) & jG[11]), xG(FF[jG[79]])
          }(hG[FF]) : mG[FF]
        }
        const yF = function(FF) {
            var LF;
            return {
              meta: {
                ...FF.meta,
                formatVersion: 9,
                variation: null !== (LF = FF.meta.variation) && void 0 !== LF ? LF : null
              },
              initialChunks: FF.initialChunks.map((FF => ({
                chunkPos: FF.chunkPos,
                rle: rG(FF.rle),
                sharedBlockData: GG("sharedBlockData", FF.sharedBlockData)
              }))),
              ticks: FF.ticks.map(DG),
              editState: FF.editState
            }
          }(FF),
          EF = gJ(9);
        let VF;
        try {
          function pF(...FF) {
            for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = '9eXMNPSc;du_.nLbU[0!DAkryiHj]fv#^(t%T}o&agzOsqJZW4?x/+6*BI,{72ph)$13G>FlV5"~8mR<@wE=`YKQC:|', FF[jG[28]] = "" + (FF[jG[1]] || ""), FF[jG[45]] = FF[jG[28]].length, FF[jG[10]] = [], FF[jG[8]] = jG[1], FF[jG[9]] = jG[1], FF[jG[30]] = -jG[2]), FF[jG[14]] = jG[1]; FF[jG[14]] < FF[jG[45]]; FF[jG[14]]++)
              if (FF[-jG[9]] = FF[jG[17]].indexOf(FF[jG[28]][FF[jG[14]]]), FF[-jG[9]] !== -jG[2])
                if (FF[jG[30]] < jG[1]) FF[jG[30]] = FF[-jG[9]];
                else {
                  iG(FF[jG[30]] += FF[-jG[9]] * jG[31], FF[jG[8]] |= FF[jG[30]] << FF[jG[9]], FF[jG[9]] += (FF[jG[30]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                  do {
                    iG(FF[jG[10]].push(FF[jG[8]] & jG[11]), FF[jG[8]] >>= jG[3], FF[jG[9]] -= jG[3])
                  } while (FF[jG[9]] > jG[23]);
                  FF[jG[30]] = -jG[2]
                } return FF[jG[30]] > -jG[2] && FF[jG[10]].push((FF[jG[8]] | FF[jG[30]] << FF[jG[9]]) & jG[11]), xG(FF[jG[10]])
          }

          function uF(...FF) {
            return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = pF(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
          }
          VF = EF[uF(140)](yF)
        } catch (YG) {
          function NF(...FF) {
            for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = 'CuOVXNpaFtgSbljBDwfZWd1nsG]M*8c{`hv^mKY_(Q6),I/7!e~x&4Ry#o>:A[LHPJz3Tk@i?<}0+$2Erq;5U9%".|=', FF[jG[66]] = "" + (FF[jG[1]] || ""), FF[jG[27]] = FF[jG[66]].length, FF[jG[36]] = [], FF[jG[81]] = jG[1], FF[jG[55]] = jG[1], FF[jG[23]] = -jG[2]), FF[-jG[80]] = jG[1]; FF[-jG[80]] < FF[jG[27]]; FF[-jG[80]]++)
              if (FF[jG[29]] = FF[jG[17]].indexOf(FF[jG[66]][FF[-jG[80]]]), FF[jG[29]] !== -jG[2])
                if (FF[jG[23]] < jG[1]) FF[jG[23]] = FF[jG[29]];
                else {
                  iG(FF[jG[23]] += FF[jG[29]] * jG[31], FF[jG[81]] |= FF[jG[23]] << FF[jG[55]], FF[jG[55]] += (FF[jG[23]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                  do {
                    iG(FF[jG[36]].push(FF[jG[81]] & jG[11]), FF[jG[81]] >>= jG[3], FF[jG[55]] -= jG[3])
                  } while (FF[jG[55]] > jG[23]);
                  FF[jG[23]] = -jG[2]
                } return FF[jG[23]] > -jG[2] && FF[jG[36]].push((FF[jG[81]] | FF[jG[23]] << FF[jG[55]]) & jG[11]), xG(FF[jG[36]])
          }

          function rF(...FF) {
            return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = NF(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
          }
          throw iG(console[rF(141)](yF), EF[rF(jG[82])](yF, {
            [rF(143) + rF(144)](...FF) {
              function LF(FF) {
                return typeof mG[FF] === jG[16] ? mG[FF] = function(...FF) {
                  for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = 'e70|6,x%v!^zdpyGaNn?5F~.Sr{J_mj+(wADhLuXPHT>1:YB"bQCMUI}9$&Ei;@<qKc4`f2W3#=ZgR[lkV8st)*O/o]', FF[jG[66]] = "" + (FF[jG[1]] || ""), FF[jG[45]] = FF[jG[66]].length, FF[-jG[85]] = [], FF[jG[82]] = jG[1], FF[jG[9]] = jG[1], FF[-jG[84]] = -jG[2]), FF[jG[3]] = jG[1]; FF[jG[3]] < FF[jG[45]]; FF[jG[3]]++)
                    if (FF[jG[83]] = FF[jG[17]].indexOf(FF[jG[66]][FF[jG[3]]]), FF[jG[83]] !== -jG[2])
                      if (FF[-jG[84]] < jG[1]) FF[-jG[84]] = FF[jG[83]];
                      else {
                        iG(FF[-jG[84]] += FF[jG[83]] * jG[31], FF[jG[82]] |= FF[-jG[84]] << FF[jG[9]], FF[jG[9]] += (FF[-jG[84]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                        do {
                          iG(FF[-jG[85]].push(FF[jG[82]] & jG[11]), FF[jG[82]] >>= jG[3], FF[jG[9]] -= jG[3])
                        } while (FF[jG[9]] > jG[23]);
                        FF[-jG[84]] = -jG[2]
                      } return FF[-jG[84]] > -jG[2] && FF[-jG[85]].push((FF[jG[82]] | FF[-jG[84]] << FF[jG[9]]) & jG[11]), xG(FF[-jG[85]])
                }(hG[FF]) : mG[FF]
              }
              FF[jG[12]] = jG[27], console[LF(jG[88])]("" + FF[jG[1]][LF(146)](".") + (LF(147) + LF(148)) + FF[jG[28]][LF(149) + "me"] + LF(150) + FF[jG[2]])
            }
          })), YG
        }
        const UF = XJ(9, VF),
          ZF = tC[jG[86]][LF(jG[47])](jG[10]);
        return ZF[LF(152) + LF(jG[44]) + "E"](9), tC[jG[86]].concat([ZF, UF])
      }, cG = (...LF) => {
        function yF(...FF) {
          return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = function(...FF) {
            for (iG(FF[jG[12]] = jG[2], FF[jG[2]] = 'Mlg+U._;OV/iyAq=2Z7anI?!,vxB[0#mD:`kr9$P1R*cb@oezWNK~u|G&XfY%w(p"{jE54>]6)^C3<Q8Ls}JhHFdtST', FF[-jG[87]] = "" + (FF[jG[1]] || ""), FF[jG[27]] = FF[-jG[87]].length, FF[-jG[90]] = [], FF[jG[89]] = jG[1], FF[jG[9]] = jG[1], FF[jG[23]] = -jG[2]), FF[jG[3]] = jG[1]; FF[jG[3]] < FF[jG[27]]; FF[jG[3]]++)
              if (FF[-jG[88]] = FF[jG[2]].indexOf(FF[-jG[87]][FF[jG[3]]]), FF[-jG[88]] !== -jG[2])
                if (FF[jG[23]] < jG[1]) FF[jG[23]] = FF[-jG[88]];
                else {
                  iG(FF[jG[23]] += FF[-jG[88]] * jG[31], FF[jG[89]] |= FF[jG[23]] << FF[jG[9]], FF[jG[9]] += (FF[jG[23]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                  do {
                    iG(FF[-jG[90]].push(FF[jG[89]] & jG[11]), FF[jG[89]] >>= jG[3], FF[jG[9]] -= jG[3])
                  } while (FF[jG[9]] > jG[23]);
                  FF[jG[23]] = -jG[2]
                } return FF[jG[23]] > -jG[2] && FF[-jG[90]].push((FF[jG[89]] | FF[jG[23]] << FF[jG[9]]) & jG[11]), xG(FF[-jG[90]])
          }(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
        }
        LF[jG[12]] = jG[2];
        const EF = jJ(LF[jG[1]]);
        if (EF[FF(154) + yF(jG[56])]) {
          function VF(...FF) {
            for (iG(FF[jG[12]] = jG[2], FF[jG[2]] = '<mALvt_g&k:}W*yBzuMVQR;{w`0$/,2of4)OCeS!"TiJlpP>qI|Eb18G+@.Z5jH%=nD^hs~KxaY93X[7?UFN](6#crd', FF[-jG[91]] = "" + (FF[jG[1]] || ""), FF[jG[27]] = FF[-jG[91]].length, FF[-jG[92]] = [], FF[jG[8]] = jG[1], FF[jG[55]] = jG[1], FF[jG[23]] = -jG[2]), FF[jG[14]] = jG[1]; FF[jG[14]] < FF[jG[27]]; FF[jG[14]]++)
              if (FF[jG[29]] = FF[jG[2]].indexOf(FF[-jG[91]][FF[jG[14]]]), FF[jG[29]] !== -jG[2])
                if (FF[jG[23]] < jG[1]) FF[jG[23]] = FF[jG[29]];
                else {
                  iG(FF[jG[23]] += FF[jG[29]] * jG[31], FF[jG[8]] |= FF[jG[23]] << FF[jG[55]], FF[jG[55]] += (FF[jG[23]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                  do {
                    iG(FF[-jG[92]].push(FF[jG[8]] & jG[11]), FF[jG[8]] >>= jG[3], FF[jG[55]] -= jG[3])
                  } while (FF[jG[55]] > jG[23]);
                  FF[jG[23]] = -jG[2]
                } return FF[jG[23]] > -jG[2] && FF[-jG[92]].push((FF[jG[8]] | FF[jG[23]] << FF[jG[55]]) & jG[11]), xG(FF[-jG[92]])
          }

          function UF(FF) {
            return typeof mG[FF] === jG[16] ? mG[FF] = VF(hG[FF]) : mG[FF]
          }

          function ZF() {
            ! function(...FF) {
              function LF(...FF) {
                for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = [], FF[jG[28]] = jG[1], FF[jG[45]] = FF[jG[1]].length, FF[jG[10]] = jG[18], FF[jG[93]] = jG[18]); FF[jG[28]] < FF[jG[45]];) iG(FF[jG[10]] = FF[jG[1]].charCodeAt(FF[jG[28]]++), FF[jG[10]] >= jG[41] && FF[jG[10]] <= jG[94] && FF[jG[28]] < FF[jG[45]] ? (FF[jG[93]] = FF[jG[1]].charCodeAt(FF[jG[28]]++), (FF[jG[93]] & jG[95]) == jG[42] ? FF[jG[17]].push(((FF[jG[10]] & jG[37]) << jG[40]) + (FF[jG[93]] & jG[37]) + jG[38]) : (FF[jG[17]].push(FF[jG[10]]), FF[jG[28]]--)) : FF[jG[17]].push(FF[jG[10]]));
                return FF[jG[17]]
              }

              function EF(...FF) {
                if (FF[jG[12]] = jG[2], FF[jG[1]] >= jG[41] && FF[jG[1]] <= jG[99]) {
                  function LF(...FF) {
                    for (iG(FF[jG[12]] = jG[2], FF[-jG[100]] = 'F&oILNMx<D[TGv;,)h#lky0d_Y=38+!5/6CeP:K"s^7QuB?]Ab*tWjm@(S`.>rzRJpaHgEf{92}U1VXnOic$qwZ~4%|', FF[jG[66]] = "" + (FF[jG[1]] || ""), FF[jG[10]] = FF[jG[66]].length, FF[jG[36]] = [], FF[-jG[93]] = jG[1], FF[jG[55]] = jG[1], FF[jG[23]] = -jG[2]), FF[jG[14]] = jG[1]; FF[jG[14]] < FF[jG[10]]; FF[jG[14]]++)
                      if (FF[jG[6]] = FF[-jG[100]].indexOf(FF[jG[66]][FF[jG[14]]]), FF[jG[6]] !== -jG[2])
                        if (FF[jG[23]] < jG[1]) FF[jG[23]] = FF[jG[6]];
                        else {
                          iG(FF[jG[23]] += FF[jG[6]] * jG[31], FF[-jG[93]] |= FF[jG[23]] << FF[jG[55]], FF[jG[55]] += (FF[jG[23]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                          do {
                            iG(FF[jG[36]].push(FF[-jG[93]] & jG[11]), FF[-jG[93]] >>= jG[3], FF[jG[55]] -= jG[3])
                          } while (FF[jG[55]] > jG[23]);
                          FF[jG[23]] = -jG[2]
                        } return FF[jG[23]] > -jG[2] && FF[jG[36]].push((FF[-jG[93]] | FF[jG[23]] << FF[jG[55]]) & jG[11]), xG(FF[jG[36]])
                  }

                  function yF(...FF) {
                    return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = LF(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
                  }
                  throw Error(yF(157) + yF(158) + yF(159) + FF[jG[1]].toString(jG[32]).toUpperCase() + (yF(160) + yF(161) + yF(jG[71]) + yF(163)))
                }
              }

              function VF(...LF) {
                return LF[jG[12]] = jG[28], FF[-jG[98]](LF[jG[1]] >> LF[jG[2]] & jG[21] | jG[50])
              }

              function UF(...LF) {
                return LF[jG[12]] = jG[2], (LF[jG[1]] & jG[101]) == jG[1] ? FF[-jG[98]](LF[jG[1]]) : (LF[jG[17]] = "", (LF[jG[1]] & jG[102]) == jG[1] ? LF[jG[17]] = FF[-jG[98]](LF[jG[1]] >> jG[9] & jG[51] | jG[60]) : (LF[jG[1]] & jG[103]) == jG[1] ? iG(EF(LF[jG[1]]), LF[jG[17]] = FF[-jG[98]](LF[jG[1]] >> jG[24] & jG[43] | jG[67]), LF[jG[17]] += VF(LF[jG[1]], jG[9])) : (LF[jG[1]] & jG[104]) == jG[1] && iG(LF[jG[17]] = FF[-jG[98]](LF[jG[1]] >> jG[52] & jG[23] | jG[68]), LF[jG[17]] += VF(LF[jG[1]], jG[24]), LF[jG[17]] += VF(LF[jG[1]], jG[9])), LF[jG[17]] += FF[-jG[98]](LF[jG[1]] & jG[21] | jG[50]), LF[jG[17]])
              }

              function ZF(...LF) {
                if (LF[jG[12]] = jG[1], FF[jG[66]] >= FF[jG[48]]) {
                  function yF(...FF) {
                    for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = '$YCZbHSpXqTiFcrBKdontjlLMD1.=8aGAfs0mgkEIU#J/WP723[*h|VN5uv;R,`O}%wQe@9><x?&_^6"+)4{y:!(~z]', FF[jG[28]] = "" + (FF[jG[1]] || ""), FF[jG[45]] = FF[jG[28]].length, FF[jG[10]] = [], FF[-jG[52]] = jG[1], FF[jG[87]] = jG[1], FF[-jG[51]] = -jG[2]), FF[-jG[108]] = jG[1]; FF[-jG[108]] < FF[jG[45]]; FF[-jG[108]]++)
                      if (FF[jG[6]] = FF[jG[17]].indexOf(FF[jG[28]][FF[-jG[108]]]), FF[jG[6]] !== -jG[2])
                        if (FF[-jG[51]] < jG[1]) FF[-jG[51]] = FF[jG[6]];
                        else {
                          iG(FF[-jG[51]] += FF[jG[6]] * jG[31], FF[-jG[52]] |= FF[-jG[51]] << FF[jG[87]], FF[jG[87]] += (FF[-jG[51]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                          do {
                            iG(FF[jG[10]].push(FF[-jG[52]] & jG[11]), FF[-jG[52]] >>= jG[3], FF[jG[87]] -= jG[3])
                          } while (FF[jG[87]] > jG[23]);
                          FF[-jG[51]] = -jG[2]
                        } return FF[-jG[51]] > -jG[2] && FF[jG[10]].push((FF[-jG[52]] | FF[-jG[51]] << FF[jG[87]]) & jG[11]), xG(FF[jG[10]])
                  }

                  function EF(...FF) {
                    return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = yF(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
                  }
                  throw Error(EF(164))
                }
                if (iG(LF[jG[109]] = FF[jG[10]][FF[jG[66]]] & jG[11], FF[jG[66]]++), (LF[jG[109]] & jG[60]) == jG[50]) return LF[jG[109]] & jG[21];
                throw Error(function(...FF) {
                  return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = function(...FF) {
                    for (iG(FF[jG[12]] = jG[2], FF[-jG[61]] = 'olZdAXmNcWBTgpJRehQEHfCULGjSrknDu1I09`#@Fvi<|3>Y=Oas!bt7_MPV&4K^{5w.%z("y]6[+},8:*;$x~/2)?q', FF[-jG[106]] = "" + (FF[jG[1]] || ""), FF[jG[45]] = FF[-jG[106]].length, FF[jG[36]] = [], FF[jG[8]] = jG[1], FF[jG[9]] = jG[1], FF[jG[107]] = -jG[2]), FF[jG[83]] = jG[1]; FF[jG[83]] < FF[jG[45]]; FF[jG[83]]++)
                      if (FF[jG[29]] = FF[-jG[61]].indexOf(FF[-jG[106]][FF[jG[83]]]), FF[jG[29]] !== -jG[2])
                        if (FF[jG[107]] < jG[1]) FF[jG[107]] = FF[jG[29]];
                        else {
                          iG(FF[jG[107]] += FF[jG[29]] * jG[31], FF[jG[8]] |= FF[jG[107]] << FF[jG[9]], FF[jG[9]] += (FF[jG[107]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                          do {
                            iG(FF[jG[36]].push(FF[jG[8]] & jG[11]), FF[jG[8]] >>= jG[3], FF[jG[9]] -= jG[3])
                          } while (FF[jG[9]] > jG[23]);
                          FF[jG[107]] = -jG[2]
                        } return FF[jG[107]] > -jG[2] && FF[jG[36]].push((FF[jG[8]] | FF[jG[107]] << FF[jG[9]]) & jG[11]), xG(FF[jG[36]])
                  }(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
                }(165))
              }

              function pF(...LF) {
                if (LF[jG[12]] = jG[1], iG(LF[jG[17]] = jG[18], LF[jG[66]] = jG[18], LF[jG[113]] = jG[18], LF[jG[36]] = jG[18], LF[jG[64]] = jG[18]), FF[jG[66]] > FF[jG[48]]) throw Error(yF(166));
                if (FF[jG[66]] == FF[jG[48]]) return jG[70];
                if (iG(LF[jG[17]] = FF[jG[10]][FF[jG[66]]] & jG[11], FF[jG[66]]++), (LF[jG[17]] & jG[50]) == jG[1]) return LF[jG[17]];
                if ((LF[jG[17]] & jG[67]) == jG[60]) {
                  if (iG(LF[jG[66]] = ZF(), LF[jG[64]] = (LF[jG[17]] & jG[51]) << jG[9] | LF[jG[66]]), LF[jG[64]] >= jG[50]) return LF[jG[64]];
                  throw Error(yF(167))
                }
                if ((LF[jG[17]] & jG[68]) == jG[67]) {
                  if (iG(LF[jG[66]] = ZF(), LF[jG[113]] = ZF(), LF[jG[64]] = (LF[jG[17]] & jG[43]) << jG[24] | LF[jG[66]] << jG[9] | LF[jG[113]]), LF[jG[64]] >= jG[114]) return EF(LF[jG[64]]), LF[jG[64]];
                  {
                    function VF(...FF) {
                      for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = 'sv><!`}%z4x:@?="*;QbDu#AT73B|o^Y/CPFXqZL9[y,cKk{aJWef8iI6]$~gHSt0REGdV1.2O5N+&_)Ujprnm(lhMw', FF[jG[28]] = "" + (FF[jG[1]] || ""), FF[jG[115]] = FF[jG[28]].length, FF[-jG[116]] = [], FF[jG[8]] = jG[1], FF[jG[55]] = jG[1], FF[jG[23]] = -jG[2]), FF[jG[89]] = jG[1]; FF[jG[89]] < FF[jG[115]]; FF[jG[89]]++)
                        if (FF[jG[29]] = FF[jG[17]].indexOf(FF[jG[28]][FF[jG[89]]]), FF[jG[29]] !== -jG[2])
                          if (FF[jG[23]] < jG[1]) FF[jG[23]] = FF[jG[29]];
                          else {
                            iG(FF[jG[23]] += FF[jG[29]] * jG[31], FF[jG[8]] |= FF[jG[23]] << FF[jG[55]], FF[jG[55]] += (FF[jG[23]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                            do {
                              iG(FF[-jG[116]].push(FF[jG[8]] & jG[11]), FF[jG[8]] >>= jG[3], FF[jG[55]] -= jG[3])
                            } while (FF[jG[55]] > jG[23]);
                            FF[jG[23]] = -jG[2]
                          } return FF[jG[23]] > -jG[2] && FF[-jG[116]].push((FF[jG[8]] | FF[jG[23]] << FF[jG[55]]) & jG[11]), xG(FF[-jG[116]])
                    }

                    function UF(...FF) {
                      return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = VF(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
                    }
                    throw Error(UF(168))
                  }
                }
                if ((LF[jG[17]] & jG[117]) == jG[68] && (iG(LF[jG[66]] = ZF(), LF[jG[113]] = ZF(), LF[jG[36]] = ZF(), LF[jG[64]] = (LF[jG[17]] & jG[23]) << jG[52] | LF[jG[66]] << jG[24] | LF[jG[113]] << jG[9] | LF[jG[36]]), LF[jG[64]] >= jG[38] && LF[jG[64]] <= jG[118])) return LF[jG[64]];
                throw Error(function(...FF) {
                  return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = function(...FF) {
                    for (iG(FF[jG[12]] = jG[2], FF[-jG[110]] = '|}`=u_?z#>S~C&8r$YhEHp+;56^tj.<KO2%f]"s9NBv4{nLo,DVq!yliwdbQa:JGZMU*T@1gI(e/A)X3m[kPcFx0WR7', FF[jG[71]] = "" + (FF[jG[1]] || ""), FF[-jG[111]] = FF[jG[71]].length, FF[jG[36]] = [], FF[jG[8]] = jG[1], FF[jG[9]] = jG[1], FF[-jG[112]] = -jG[2]), FF[jG[3]] = jG[1]; FF[jG[3]] < FF[-jG[111]]; FF[jG[3]]++)
                      if (FF[jG[19]] = FF[-jG[110]].indexOf(FF[jG[71]][FF[jG[3]]]), FF[jG[19]] !== -jG[2])
                        if (FF[-jG[112]] < jG[1]) FF[-jG[112]] = FF[jG[19]];
                        else {
                          iG(FF[-jG[112]] += FF[jG[19]] * jG[31], FF[jG[8]] |= FF[-jG[112]] << FF[jG[9]], FF[jG[9]] += (FF[-jG[112]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                          do {
                            iG(FF[jG[36]].push(FF[jG[8]] & jG[11]), FF[jG[8]] >>= jG[3], FF[jG[9]] -= jG[3])
                          } while (FF[jG[9]] > jG[23]);
                          FF[-jG[112]] = -jG[2]
                        } return FF[-jG[112]] > -jG[2] && FF[jG[36]].push((FF[jG[8]] | FF[-jG[112]] << FF[jG[9]]) & jG[11]), xG(FF[jG[36]])
                  }(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
                }(jG[100]))
              }
              FF[jG[12]] = jG[2], FF[-jG[98]] = String.fromCharCode, iG(FF[jG[10]] = jG[18], FF[jG[48]] = jG[18], FF[jG[66]] = jG[18]), iG(FF[jG[1]].version = function(...FF) {
                return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = function(...FF) {
                  for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = 'DLOJAvr.X;tfkU&5IYRmFpgBslWVSGjNqd!e=,1%$`+(x~z2:#7>cEn?h}QMZHP@[CbioTa4y_3]^6</|u90)"*{wK8', FF[jG[66]] = "" + (FF[jG[1]] || ""), FF[jG[27]] = FF[jG[66]].length, FF[jG[10]] = [], FF[jG[58]] = jG[1], FF[jG[55]] = jG[1], FF[jG[30]] = -jG[2]), FF[jG[3]] = jG[1]; FF[jG[3]] < FF[jG[27]]; FF[jG[3]]++)
                    if (FF[jG[6]] = FF[jG[17]].indexOf(FF[jG[66]][FF[jG[3]]]), FF[jG[6]] !== -jG[2])
                      if (FF[jG[30]] < jG[1]) FF[jG[30]] = FF[jG[6]];
                      else {
                        iG(FF[jG[30]] += FF[jG[6]] * jG[31], FF[jG[58]] |= FF[jG[30]] << FF[jG[55]], FF[jG[55]] += (FF[jG[30]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
                        do {
                          iG(FF[jG[10]].push(FF[jG[58]] & jG[11]), FF[jG[58]] >>= jG[3], FF[jG[55]] -= jG[3])
                        } while (FF[jG[55]] > jG[23]);
                        FF[jG[30]] = -jG[2]
                      } return FF[jG[30]] > -jG[2] && FF[jG[10]].push((FF[jG[58]] | FF[jG[30]] << FF[jG[55]]) & jG[11]), xG(FF[jG[10]])
                }(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
              }(jG[81]), FF[jG[1]].encode = function(...FF) {
                for (iG(FF[jG[12]] = jG[2], FF[jG[2]] = LF(FF[jG[1]]), FF[jG[66]] = FF[jG[2]].length, FF[jG[27]] = -jG[2], FF[-jG[105]] = jG[18], FF[jG[8]] = ""); ++FF[jG[27]] < FF[jG[66]];) iG(FF[-jG[105]] = FF[jG[2]][FF[jG[27]]], FF[jG[8]] += UF(FF[-jG[105]]));
                return FF[jG[8]]
              }, FF[jG[1]].decode = function(...yF) {
                for (iG(yF[jG[12]] = jG[2], FF[jG[10]] = LF(yF[jG[1]]), FF[jG[48]] = FF[jG[10]].length, FF[jG[66]] = jG[1], yF[jG[17]] = [], yF[jG[28]] = jG[18]);
                  (yF[jG[28]] = pF()) !== jG[70];) yF[jG[17]].push(yF[jG[28]]);
                return function(...LF) {
                  for (iG(LF[jG[12]] = jG[2], LF[jG[2]] = LF[jG[1]].length, LF[jG[66]] = -jG[2], LF[-jG[96]] = jG[18], LF[jG[36]] = ""); ++LF[jG[66]] < LF[jG[2]];) LF[-jG[96]] = LF[jG[1]][LF[jG[66]]], LF[-jG[96]] > jG[97] && iG(LF[-jG[96]] -= jG[38], LF[jG[36]] += FF[-jG[98]](LF[-jG[96]] >>> jG[40] & jG[37] | jG[41]), LF[-jG[96]] = jG[42] | LF[-jG[96]] & jG[37]), LF[jG[36]] += FF[-jG[98]](LF[-jG[96]]);
                  return LF[jG[36]]
                }(yF[jG[17]])
              })
            }(typeof exports === yF(171) + yF(172) ? this.utf8 = {} : exports)
          }
          return yF(jG[26]) + "6" in TG && ZF(),
            function(FF) {
              var LF, yF, EF, VF, UF;
              const ZF = null === (LF = FF.meta) || void 0 === LF ? void 0 : LF.formatVersion;
              if (!(0, OJ.j)(ZF)) throw new Error(`Unsupported recording format version: ${ZF}`);
              if (!Array.isArray(FF.initialChunks) || !Array.isArray(FF.ticks)) throw new Error("Recording is missing initialChunks or ticks");
              for (const uF of FF.ticks)
                if (!Array.isArray(uF.structuralEvents) || !Array.isArray(uF.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
              const pF = {
                ...FF.meta
              };
              return pF.formatVersion = 9, (0, rL.J)(pF.variation) && delete pF.variation, {
                meta: pF,
                initialChunks: FF.initialChunks.map((FF => {
                  var LF;
                  return {
                    chunkPos: FF.chunkPos,
                    rle: AG(FF.rle),
                    sharedBlockData: null !== (LF = eG("sharedBlockData", FF.sharedBlockData)) && void 0 !== LF ? LF : []
                  }
                })),
                ticks: FF.ticks.map(WG),
                editState: {
                  cameraKeyframes: null !== (yF = null === (EF = FF.editState) || void 0 === EF ? void 0 : EF.cameraKeyframes) && void 0 !== yF ? yF : [],
                  playbackMark: null !== (VF = null === (UF = FF.editState) || void 0 === UF ? void 0 : UF.playbackMark) && void 0 !== VF ? VF : null
                }
              }
            }(gJ(EF[jG[119]])[yF(jG[92])](EF[yF(jG[63]) + UF(jG[106])]))
        }
        throw new EG(EF[jG[119]])
      })
    })();
    var dG = yF(815);
    const Fe = {
      description: "Bloxd Replay",
      accept: {
        [gC.f]: gC.d
      }
    };

    function Le() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, dG.d)()
    }

    function ye(FF) {
      return FF instanceof DOMException && "AbortError" === FF.name
    }
    async function Ee(FF) {
      if (FF && await async function(FF) {
          const LF = {
            mode: "readwrite"
          };
          return "granted" === await FF.queryPermission(LF) || "granted" === await FF.requestPermission(LF)
        }(FF)) return FF;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, gC.m)(),
          types: [Fe]
        })
      } catch (LF) {
        if (ye(LF)) return null;
        throw LF
      }
    }
    async function Ve(FF, LF) {
      const yF = await FF.createWritable();
      await yF.write(new Blob([LF], {
        type: gC.f
      })), await yF.close()
    }
    var Ue = yF(10131);
    let Ze = !1;
    async function pe(FF, LF) {
      var yF, EF;
      const {
        files: VF
      } = LF, UF = VF.replayKey();
      if (null === UF) return "none";
      if (Ze) throw new Error(Ue.b.saveBusy.text);
      const ZF = null !== (yF = null === (EF = VF.saveRefusal) || void 0 === EF ? void 0 : EF.call(VF)) && void 0 !== yF ? yF : null;
      if (null !== ZF) throw new Error(ZF);
      if (!LF.pickerSupported() && !LF.downloadSupported()) throw new Error(Ue.b.appCantSave.text);
      Ze = !0;
      try {
        return await async function(FF, LF, yF) {
          const {
            files: EF
          } = LF, VF = () => EF.replayKey() === yF, UF = (FF, LF) => {
            VF() && EF.markSaved(FF, LF)
          };
          let ZF = null;
          if (LF.pickerSupported()) {
            try {
              if (ZF = await LF.chooseFile(FF ? null : EF.fileHandle()), null === ZF) return "hL"
            } catch (uF) {
              LF.onFallback(uF)
            }
            if (!VF()) throw new Error(Ue.b.saveClosed.text)
          }
          const pF = await EF.encode();
          if (null === pF) {
            if (null !== ZF) throw new Error(Ue.b.saveClosed.text);
            return "none"
          }
          if (null !== ZF) try {
            return await LF.write(ZF, pF), UF(ZF), "written"
          } catch (uF) {
            LF.onFallback(uF)
          }
          return UF(null, LF.download(pF)), "downloaded"
        }(FF, LF, UF)
      } finally {
        Ze = !1
      }
    }
    var ue = yF(42780),
      He = yF(10128);
    const Ne = [1, 2, 4, 8, 16, 32, 64];

    function re(FF, LF) {
      return Math.max(0, Math.min(FF, LF))
    }

    function Ae(FF, LF, yF) {
      return yF <= LF ? 0 : (FF - LF) / (yF - LF) * 100
    }

    function Ce(FF, LF, yF) {
      const EF = yF - LF;
      return Math.round(LF + FF / 100 * EF)
    }

    function Je(FF, LF) {
      const yF = Math.floor(FF / LF / 60),
        EF = Math.floor(FF / LF % 60),
        VF = FF % LF;
      return `${yF.toString().padStart(2,"0")}:${EF.toString().padStart(2,"0")}:${VF.toString().padStart(2,"0")}`
    }

    function Ge(FF) {
      return Number.isInteger(FF) || Ne.includes(FF) ? `${Math.round(FF)}\xd7` : `${FF.toFixed(1)}\xd7`
    }

    function ee(FF, LF) {
      const yF = Ne.indexOf(FF);
      if (-1 !== yF) return "in" === LF ? Ne[Math.min(yF + 1, Ne.length - 1)] : Ne[Math.max(yF - 1, 0)];
      if ("in" === LF) {
        for (const LF of Ne)
          if (LF >= FF) return LF;
        return FF
      }
      for (let EF = Ne.length - 1; EF >= 0; EF--)
        if (Ne[EF] <= FF) return Ne[EF];
      return Ne[0]
    }

    function be(FF, LF) {
      const yF = LF.getBoundingClientRect();
      if (yF.width <= 0) return 0;
      const EF = (FF - yF.left) / yF.width * 100;
      return Math.max(0, Math.min(100, EF))
    }

    function ve(FF, LF) {
      return LF <= 0 ? 0 : FF / LF * 100
    }

    function Qe(FF, LF, yF) {
      const EF = [];
      let VF = Math.ceil(FF / yF) * yF;
      for (; VF <= LF;) EF.push(VF), VF += yF;
      return EF
    }

    function Me(FF, LF) {
      return null !== FF && null !== LF && FF.inTick === LF.inTick && FF.outTick === LF.outTick
    }
    var we = yF(42789);
    const ae = [{
        label: "Linear",
        easing: we.j
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: we.e
      }, {
        label: "Ease Out",
        easing: we.i
      }, {
        label: "Ease In Out",
        easing: we.b
      }],
      Re = 200,
      qe = 150;

    function ge(FF) {
      const LF = FF => Number(FF.toFixed(3)).toString();
      return `cubic-bezier(${LF(FF[0])}, ${LF(FF[1])}, ${LF(FF[2])}, ${LF(FF[3])})`
    }

    function fe(FF, LF) {
      return {
        cx: 25 + FF * qe,
        cy: 25 + (1 - LF) * qe
      }
    }

    function te(FF, LF, yF) {
      const EF = FF - yF.left,
        VF = LF - yF.top;
      return {
        x: sF.b.clamp((EF - 25) / qe, 0, 1),
        y: sF.b.clamp(1 - (VF - 25) / qe, -1, 2)
      }
    }

    function Xe(FF, LF, yF, EF, VF) {
      return {
        x: (0, we.v)(FF, yF, VF),
        y: (0, we.v)(LF, EF, VF)
      }
    }
    const ke = (0, UF.memo)((function(FF) {
        let {
          value: LF,
          onChange: yF
        } = FF;
        const EF = (0, UF.useRef)(null),
          VF = (0, UF.useRef)(null),
          [ZF, pF] = (0, UF.useState)(null),
          uF = (0, UF.useCallback)((() => {
            const FF = EF.current;
            if (!FF) return;
            const yF = FF.getContext("2d");
            if (!yF) return;
            const VF = window.devicePixelRatio || 1;
            FF.width = Re * VF, FF.height = Re * VF, yF.setTransform(VF, 0, 0, VF, 0, 0), yF.clearRect(0, 0, Re, Re), yF.fillStyle = "rgba(38, 52, 93, 0.85)", yF.fillRect(0, 0, Re, Re), yF.beginPath();
            const UF = fe(0, 0),
              pF = fe(1, 1);
            yF.moveTo(UF.cx, UF.cy), yF.lineTo(pF.cx, pF.cy), yF.strokeStyle = "rgba(164, 164, 164, 0.35)", yF.setLineDash([3, 3]), yF.stroke(), yF.setLineDash([]);
            const [uF, HF, NF, rF] = LF, AF = fe(uF, HF), CF = fe(NF, rF);
            yF.strokeStyle = "rgba(252, 211, 115, 0.55)", yF.lineWidth = 1.5, yF.beginPath(), yF.moveTo(UF.cx, UF.cy), yF.lineTo(AF.cx, AF.cy), yF.moveTo(pF.cx, pF.cy), yF.lineTo(CF.cx, CF.cy), yF.stroke(), yF.strokeStyle = "#fcd373", yF.lineWidth = 2, yF.beginPath();
            for (let LF = 0; LF <= 50; LF++) {
              const FF = Xe(uF, HF, NF, rF, LF / 50),
                EF = fe(FF.x, FF.y);
              0 === LF ? yF.moveTo(EF.cx, EF.cy) : yF.lineTo(EF.cx, EF.cy)
            }
            yF.stroke();
            const JF = (FF, LF, EF) => {
              yF.beginPath(), yF.arc(FF, LF, EF ? 6 : 5, 0, 2 * Math.PI), yF.fillStyle = EF ? "#ffb914" : "#fcd373", yF.fill(), yF.strokeStyle = "#1a1f2e", yF.lineWidth = 1.5, yF.stroke()
            };
            JF(AF.cx, AF.cy, "p1" === ZF), JF(CF.cx, CF.cy, "p2" === ZF)
          }), [ZF, LF]);
        (0, UF.useEffect)((() => {
          uF()
        }), [uF]);
        const HF = (0, UF.useCallback)(((FF, UF) => {
            const ZF = EF.current,
              pF = VF.current;
            if (!ZF || !pF) return;
            const uF = ZF.getBoundingClientRect(),
              {
                x: HF,
                y: NF
              } = te(FF, UF, uF);
            yF("p1" === pF ? [HF, NF, LF[2], LF[3]] : [LF[0], LF[1], HF, NF])
          }), [yF, LF]),
          NF = (0, UF.useCallback)((FF => {
            const yF = EF.current;
            if (!yF) return;
            const UF = yF.getBoundingClientRect();
            let {
              x: ZF,
              y: uF
            } = te(FF.clientX, FF.clientY, UF);
            ZF = sF.b.clamp(ZF, 0, 1), uF = sF.b.clamp(uF, 0, 1);
            const [NF, rF, AF, CF] = LF.map((FF => sF.b.clamp(FF, 0, 1))), JF = Math.hypot(ZF - NF, uF - rF), GF = Math.hypot(ZF - AF, uF - CF), eF = JF <= GF ? "p1" : "p2";
            ("p1" === eF ? JF : GF) > .12 || (VF.current = eF, pF(eF), yF.setPointerCapture(FF.pointerId), HF(FF.clientX, FF.clientY))
          }), [HF, LF]),
          AF = (0, UF.useCallback)((FF => {
            VF.current && HF(FF.clientX, FF.clientY)
          }), [HF]),
          CF = (0, UF.useCallback)((FF => {
            VF.current = null, pF(null), FF.currentTarget.hasPointerCapture(FF.pointerId) && FF.currentTarget.releasePointerCapture(FF.pointerId)
          }), []);
        return (0, rF.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, rF.jsx)("canvas", {
            ref: EF,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: Re,
              height: Re
            },
            onPointerDown: NF,
            onPointerMove: AF,
            onPointerUp: CF,
            onPointerCancel: CF
          }), (0, rF.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: ge(LF)
          })]
        })
      })),
      Pe = 12;

    function ne(FF) {
      return {
        left: FF.left + FF.width / 2,
        top: FF.top - 8
      }
    }

    function Ie(FF, LF) {
      const [yF, EF] = (0, UF.useState)(null);
      return (0, UF.useLayoutEffect)((() => {
        const yF = FF.current;
        if (!yF) return;
        const {
          width: VF,
          height: UF
        } = yF.getBoundingClientRect();
        EF(function(FF, LF, yF) {
          const EF = window.innerWidth,
            VF = window.innerHeight,
            UF = LF / 2;
          let ZF = FF.left + FF.width / 2;
          ZF = Math.max(Pe + UF, Math.min(ZF, EF - Pe - UF));
          const pF = FF.top - 8 - Pe,
            uF = VF - FF.bottom - 8 - Pe,
            HF = pF < yF && uF >= pF;
          let NF;
          HF ? (NF = FF.bottom + 8, NF + yF > VF - Pe && (NF = VF - Pe - yF), NF = Math.max(Pe, NF)) : (NF = FF.top - 8, NF - yF < Pe && (NF = Pe + yF));
          return {
            left: ZF,
            top: NF,
            placeBelow: HF
          }
        }(LF, VF, UF))
      }), [LF, FF]), yF
    }

    function De(FF, LF, yF) {
      (0, UF.useEffect)((() => (0, DH.d)("pointerdown", (EF => {
        var VF, UF;
        const ZF = EF.target;
        ZF instanceof Node && (null !== (VF = FF.current) && void 0 !== VF && VF.contains(ZF) || null !== yF && void 0 !== yF && null !== (UF = yF.current) && void 0 !== UF && UF.contains(ZF) || (0, Zy.p)(ZF) || LF())
      }))), [yF, LF, FF])
    }

    function We(FF) {
      let {
        label: LF,
        value: yF,
        onChange: EF
      } = FF;
      return (0, rF.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, rF.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: LF
        }), (0, rF.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((FF, LF) => (0, rF.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, rF.jsx)("span", {
              children: FF
            }), (0, rF.jsx)("input", {
              type: "number",
              step: "any",
              value: yF[LF],
              onChange: FF => {
                const VF = Number.parseFloat(FF.target.value);
                if (Number.isNaN(VF)) return;
                const UF = [yF[0], yF[1], yF[2]];
                UF[LF] = VF, EF(UF)
              }
            })]
          }, FF)))
        })]
      })
    }
    const Ke = (0, UF.memo)((function(FF) {
        var LF, yF, EF;
        let {
          keyframe: VF,
          anchor: ZF,
          hasOutgoingSegment: uF,
          onClose: HF,
          onApply: NF,
          onDelete: AF,
          onUseCurrentCamera: CF
        } = FF;
        const JF = (0, UF.useRef)(null),
          GF = Ie(JF, ZF.rect),
          [eF, bF] = (0, UF.useState)((() => [VF.position[0], VF.position[1], VF.position[2]])),
          [vF, QF] = (0, UF.useState)((() => [VF.direction[0], VF.direction[1], VF.direction[2]])),
          [MF, wF] = (0, UF.useState)((() => VF.easing));
        (0, UF.useEffect)((() => {
          bF([VF.position[0], VF.position[1], VF.position[2]]), QF([VF.direction[0], VF.direction[1], VF.direction[2]]), wF(VF.easing)
        }), [VF]), De(JF, HF);
        const aF = (0, UF.useCallback)((() => {
            NF({
              Kr: VF.Kr,
              position: eF,
              direction: vF,
              easing: MF
            }), HF()
          }), [vF, MF, VF.Kr, NF, HF, eF]),
          RF = (0, UF.useCallback)((() => {
            AF(VF.Kr), HF()
          }), [VF.Kr, AF, HF]),
          qF = (0, UF.useCallback)((() => {
            const FF = CF();
            FF && (bF([FF.position[0], FF.position[1], FF.position[2]]), QF([FF.direction[0], FF.direction[1], FF.direction[2]]))
          }), [CF]),
          gF = ne(ZF.rect);
        return (0, rF.jsxs)(aV.d, {
          level: 3,
          ref: JF,
          className: pF()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (LF = null === GF || void 0 === GF ? void 0 : GF.placeBelow) && void 0 !== LF && LF,
            Positioned: null !== GF
          }),
          style: {
            left: `${null!==(yF=null===GF||void 0===GF?void 0:GF.left)&&void 0!==yF?yF:gF.left}px`,
            top: `${null!==(EF=null===GF||void 0===GF?void 0:GF.top)&&void 0!==EF?EF:gF.top}px`
          },
          onPointerDown: FF => {
            FF.stopPropagation()
          },
          children: [(0, rF.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, rF.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, rF.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", ZF.Kr]
            })]
          }), (0, rF.jsx)(We, {
            label: "Position",
            value: eF,
            onChange: bF
          }), (0, rF.jsx)(We, {
            label: "Direction",
            value: vF,
            onChange: QF
          }), uF && (0, rF.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, rF.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, rF.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: ae.map((FF => {
                const LF = (yF = MF, EF = FF.easing, yF[0] === EF[0] && yF[1] === EF[1] && yF[2] === EF[2] && yF[3] === EF[3]);
                var yF, EF;
                return (0, rF.jsx)(qV.R, {
                  className: pF()("ReplayKeyframePopoverPreset", {
                    Active: LF
                  }),
                  onClick: () => {
                    wF(FF.easing)
                  },
                  children: FF.label
                }, FF.label)
              }))
            }), (0, rF.jsx)(ke, {
              value: MF,
              onChange: wF
            })]
          }), (0, rF.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, rF.jsx)(qV.d, {
              className: "ReplayViewerCompactButton",
              onClick: qF,
              children: "Use current view"
            }), (0, rF.jsx)(qV.i, {
              className: "ReplayViewerCompactButton",
              onClick: aF,
              children: "Apply"
            }), (0, rF.jsx)(qV.I, {
              className: "ReplayViewerCompactButton",
              onClick: RF,
              children: "Delete"
            })]
          })]
        })
      })),
      ce = (0, UF.memo)((function(FF) {
        var LF, yF, EF;
        let {
          anchor: VF,
          hasPlaybackMark: ZF,
          onClose: uF,
          onMark: HF,
          onZoom: NF,
          onCrop: AF,
          onDeleteKeyframes: CF,
          onClearMark: JF
        } = FF;
        const GF = (0, UF.useRef)(null),
          eF = Ie(GF, VF.rect),
          bF = ne(VF.rect),
          vF = {
            startTick: VF.startTick,
            endTick: VF.endTick
          },
          QF = VF.endTick > VF.startTick;
        return De(GF, uF), (0, rF.jsx)(aV.d, {
          level: 3,
          ref: GF,
          className: pF()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (LF = null === eF || void 0 === eF ? void 0 : eF.placeBelow) && void 0 !== LF && LF,
            Positioned: null !== eF
          }),
          style: {
            left: `${null!==(yF=null===eF||void 0===eF?void 0:eF.left)&&void 0!==yF?yF:bF.left}px`,
            top: `${null!==(EF=null===eF||void 0===eF?void 0:eF.top)&&void 0!==EF?EF:bF.top}px`
          },
          onPointerDown: FF => {
            FF.stopPropagation()
          },
          children: (0, rF.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, rF.jsx)(qV.i, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                HF(vF)
              },
              disabled: !QF,
              children: (0, rF.jsx)("span", {
                children: " Play range "
              })
            }), (0, rF.jsx)(qV.d, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                NF(vF)
              },
              children: (0, rF.jsx)("span", {
                children: " Zoom "
              })
            }), (0, rF.jsx)(qV.R, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                AF(vF)
              },
              disabled: !QF,
              children: (0, rF.jsx)("span", {
                children: " Crop "
              })
            }), (0, rF.jsx)(qV.R, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                CF(vF)
              },
              children: (0, rF.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), ZF && (0, rF.jsx)(qV.R, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                JF()
              },
              children: (0, rF.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var me = yF(5022);

    function he(FF) {
      FF.stopPropagation()
    }

    function ze(FF) {
      let {
        cluster: LF,
        bA: yF,
        onSeek: EF
      } = FF;
      const [VF] = LF.markers, UF = LF.markers.length, ZF = LF.markers.every((FF => FF.tone === VF.tone));
      return (0, rF.jsx)(yu.e, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, rF.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: LF.markers.map(((FF, LF) => (0, rF.jsxs)("div", {
            children: [(0, rF.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: Je(FF.Kr, yF)
            }), " ", FF.label]
          }, LF)))
        }),
        children: (0, rF.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": ZF ? VF.tone : "neutral",
          style: {
            left: `${LF.left}%`
          },
          onPointerDown: he,
          onClick: () => {
            EF(VF.Kr)
          },
          "aria-label": 1 === UF ? VF.label : `${UF} moments, the first: ${VF.label}`,
          children: 1 === UF ? (0, rF.jsx)(WF.b, {
            name: VF.icon
          }) : UF
        })
      })
    }
    const Be = (0, UF.memo)((function(FF) {
        let {
          moments: LF,
          viewStart: yF,
          viewEnd: EF,
          bA: VF,
          onSeekMoment: ZF
        } = FF;
        const pF = (0, UF.useRef)(null),
          [uF, HF] = (0, UF.useState)({
            track: 0,
            marker: 0
          });
        (0, UF.useEffect)((() => {
          const FF = pF.current,
            LF = () => {
              HF({
                track: FF.clientWidth,
                marker: parseFloat(getComputedStyle(FF).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            yF = new ResizeObserver(LF);
          yF.observe(FF), window.addEventListener("resize", LF);
          const EF = window.matchMedia("(pointer: coarse)");
          return EF.addEventListener("change", LF), () => {
            yF.disconnect(), window.removeEventListener("resize", LF), EF.removeEventListener("change", LF)
          }
        }), []);
        const NF = (0, UF.useMemo)((() => uF.track > 0 ? function(FF, LF, yF, EF, VF) {
          const UF = [];
          for (const ZF of FF) {
            const FF = Ae(ZF.Kr, LF, yF),
              pF = UF[UF.length - 1];
            void 0 !== pF && (FF - pF.left) / 100 * EF < VF ? pF.markers.push(ZF) : UF.push({
              left: FF,
              markers: [ZF]
            })
          }
          return UF.flatMap((FF => {
            const EF = FF.markers.filter((FF => FF.Kr >= LF)),
              VF = 0 === EF.length ? -1 : Ae(EF[0].Kr, LF, yF);
            return VF >= 0 && VF <= 100 ? [{
              left: VF,
              markers: EF
            }] : []
          }))
        }(LF.markers, yF, EF, uF.track, uF.marker) : []), [LF.markers, EF, yF, uF]);
        return (0, rF.jsx)("div", {
          ref: pF,
          className: "ReplayTimelineMoments",
          children: NF.map((FF => (0, rF.jsx)(ze, {
            cluster: FF,
            bA: VF,
            onSeek: ZF
          }, FF.markers[0].Kr)))
        })
      })),
      oe = (0, UF.memo)((function(FF) {
        let {
          moments: LF
        } = FF;
        return null === LF.followed ? null : (0, rF.jsx)(me.b, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, rF.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: LF.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: LF.scope,
          onChange: LF.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      se = (0, UF.memo)((function(FF) {
        var LF, yF;
        let {
          maxTick: EF,
          displayTick: VF,
          bA: ZF,
          cameraKeyframes: uF,
          playbackMark: HF,
          moments: NF,
          onSeek: AF,
          onPause: CF,
          onScrubTickChange: JF,
          onMoveCameraKeyframe: GF,
          onUpdateCameraKeyframe: eF,
          onDeleteCameraKeyframe: bF,
          onUseCurrentCamera: vF,
          onMarkRange: QF,
          onCropRange: MF,
          onDeleteKeyframesInRange: wF,
          onClearMark: aF,
          zoomLevel: RF,
          onZoomLevelChange: qF
        } = FF;
        const gF = (0, UF.useRef)(null),
          fF = (0, UF.useRef)(null),
          tF = (0, UF.useRef)(!1),
          XF = (0, UF.useRef)(!1),
          kF = (0, UF.useRef)(RF),
          PF = (0, UF.useRef)(null),
          nF = (0, UF.useRef)(null),
          IF = (0, UF.useRef)(null),
          DF = (0, UF.useRef)(null),
          [WF, KF] = (0, UF.useState)(null),
          [cF, mF] = (0, UF.useState)(VF),
          [hF, zF] = (0, UF.useState)(null),
          [BF, oF] = (0, UF.useState)(null),
          [sF, SF] = (0, UF.useState)(null),
          [lF, OF] = (0, UF.useState)(null),
          jF = (0, UF.useMemo)((() => uF.map((FF => FF.Kr))), [uF]),
          YF = null !== WF && void 0 !== WF ? WF : VF,
          {
            viewStart: xF,
            viewEnd: TF
          } = (0, UF.useMemo)((() => function(FF) {
            const LF = FF.maxTick + 1,
              yF = Math.max(1, Math.ceil(LF / FF.zoomLevel)),
              EF = Math.floor(yF / 2);
            let VF = FF.centerTick - EF;
            return VF = Math.max(0, Math.min(VF, FF.maxTick - yF + 1)), {
              viewStart: VF,
              viewEnd: Math.min(FF.maxTick, VF + yF - 1)
            }
          }({
            maxTick: EF,
            zoomLevel: RF,
            centerTick: cF
          })), [EF, RF, cF]);
        (0, UF.useEffect)((() => {
          if (null !== WF || null !== nF.current || null !== IF.current || null !== DF.current) return;
          if (tF.current) return void(tF.current = !1);
          if (XF.current) return void(XF.current = !1);
          const FF = kF.current !== RF;
          kF.current = RF, FF && mF(VF)
        }), [RF, VF, WF]);
        const iF = (0, UF.useCallback)((FF => {
            let LF = re(FF, EF);
            return HF && (LF = Math.max(HF.inTick, Math.min(LF, HF.outTick))), LF
          }), [EF, HF]),
          dF = (0, UF.useCallback)((FF => {
            var LF;
            const yF = function(FF, LF, yF, EF) {
              const VF = null !== yF && (FF < yF.inTick || FF > yF.outTick),
                UF = Me(yF, EF);
              return {
                Kr: Math.max(0, FF - 3 * LF),
                clearMark: VF && UF,
                pastMark: VF && !UF
              }
            }(FF, ZF, HF, null !== (LF = null === NF || void 0 === NF ? void 0 : NF.gameMark) && void 0 !== LF ? LF : null);
            yF.clearMark && aF(), yF.pastMark ? (CF(), AF(yF.Kr, {
              ignorePlaybackMark: !0
            })) : AF(yF.Kr)
          }), [null === NF || void 0 === NF ? void 0 : NF.gameMark, aF, CF, AF, HF, ZF]),
          FL = (0, UF.useCallback)(((FF, LF) => {
            const yF = iF(FF);
            AF(yF), LF && mF(yF)
          }), [iF, AF]),
          LL = (0, UF.useCallback)(((FF, LF) => {
            const yF = iF(FF);
            KF(yF), JF(yF), FL(yF, LF)
          }), [iF, FL, JF]),
          yL = (0, UF.useCallback)((() => {
            KF((FF => (null !== FF && mF(FF), null))), JF(null)
          }), [JF]),
          EL = (0, UF.useCallback)((() => {
            SF(null), OF(null)
          }), []),
          VL = (0, UF.useCallback)((FF => {
            const LF = gF.current;
            if (!LF) return 0;
            return re(Ce(be(FF, LF), xF, TF), EF)
          }), [EF, TF, xF]),
          UL = (0, UF.useCallback)((FF => {
            const LF = fF.current;
            if (!LF) return 0;
            return re(Ce(be(FF, LF), 0, EF), EF)
          }), [EF]),
          ZL = (0, UF.useMemo)((() => {
            if (!hF) return [...jF];
            const FF = jF.filter((FF => FF !== hF.fromTick));
            return FF.push(hF.previewTick), FF.sort(((FF, LF) => FF - LF)), FF
          }), [jF, hF]),
          pL = (0, UF.useMemo)((() => {
            var FF;
            return BF && null !== (FF = uF.find((FF => FF.Kr === BF.Kr))) && void 0 !== FF ? FF : null
          }), [uF, BF]),
          uL = (0, UF.useMemo)((() => !!pL && uF.some((FF => FF.Kr > pL.Kr))), [uF, pL]);
        (0, UF.useEffect)((() => {
          BF && !pL && oF(null)
        }), [BF, pL]), (0, UF.useEffect)((() => {
          if (!lF) return () => {};
          const FF = FF => {
            "Escape" === FF.key && EL()
          };
          return window.addEventListener("keydown", FF), () => {
            window.removeEventListener("keydown", FF)
          }
        }), [EL, lF]);
        const HL = (0, UF.useCallback)(((FF, LF) => {
            EL(), CF(), AF(FF, {
              ignorePlaybackMark: !0
            }), oF({
              Kr: FF,
              rect: LF.getBoundingClientRect()
            })
          }), [EL, CF, AF]),
          NL = (0, UF.useCallback)(((FF, LF) => yF => {
            0 === yF.button && (yF.stopPropagation(), oF(null), EL(), CF(), PF.current = {
              fromTick: FF,
              startX: yF.clientX,
              startY: yF.clientY,
              didDrag: !1,
              track: LF
            }, zF({
              fromTick: FF,
              previewTick: FF,
              track: LF
            }), yF.currentTarget.setPointerCapture(yF.pointerId))
          }), [EL, CF]),
          rL = (0, UF.useCallback)((FF => {
            if (!hF) return;
            FF.stopPropagation();
            const LF = PF.current;
            if (LF && !LF.didDrag) {
              const yF = FF.clientX - LF.startX,
                EF = FF.clientY - LF.startY;
              Math.hypot(yF, EF) > 5 && (LF.didDrag = !0)
            }
            const yF = "detail" === hF.track ? VL(FF.clientX) : UL(FF.clientX);
            yF !== hF.previewTick && zF({
              ...hF,
              previewTick: yF
            })
          }), [hF, VL, UL]),
          AL = (0, UF.useCallback)((FF => {
            if (!hF) return;
            FF.stopPropagation();
            const LF = PF.current,
              yF = "detail" === hF.track ? VL(FF.clientX) : UL(FF.clientX);
            LF && !LF.didDrag ? HL(LF.fromTick, FF.currentTarget) : yF !== hF.fromTick && GF(hF.fromTick, yF), zF(null), PF.current = null, FF.currentTarget.releasePointerCapture(FF.pointerId)
          }), [hF, GF, HL, VL, UL]),
          CL = (0, UF.useCallback)((FF => {
            if (0 !== FF.button) return;
            oF(null), CF();
            const LF = VL(FF.clientX);
            nF.current = {
              pointerId: FF.pointerId,
              startX: FF.clientX,
              startY: FF.clientY,
              startTick: LF,
              currentTick: LF,
              didSelect: !1
            }, SF(null), OF(null), FF.currentTarget.setPointerCapture(FF.pointerId)
          }), [CF, VL]),
          JL = (0, UF.useCallback)((FF => {
            const LF = nF.current;
            if (!LF || LF.pointerId !== FF.pointerId) return;
            const yF = VL(FF.clientX);
            if (LF.currentTick = yF, !LF.didSelect) {
              const yF = FF.clientX - LF.startX,
                EF = FF.clientY - LF.startY;
              if (Math.hypot(yF, EF) <= 5) return;
              LF.didSelect = !0
            }
            const EF = Math.min(LF.startTick, yF),
              VF = Math.max(LF.startTick, yF);
            SF({
              startTick: EF,
              endTick: VF
            })
          }), [VL]),
          GL = (0, UF.useCallback)((FF => {
            const LF = nF.current;
            if (!LF || LF.pointerId !== FF.pointerId) return;
            if (nF.current = null, FF.currentTarget.releasePointerCapture(FF.pointerId), !LF.didSelect) return EL(), void FL(LF.startTick, !0);
            const yF = VL(FF.clientX),
              EF = Math.min(LF.startTick, yF),
              VF = Math.max(LF.startTick, yF),
              UF = {
                startTick: EF,
                endTick: VF
              };
            SF(UF);
            const ZF = gF.current;
            if (!ZF) return;
            const pF = ZF.getBoundingClientRect(),
              uF = Ae(EF, xF, TF) / 100,
              HF = Ae(VF, xF, TF) / 100,
              NF = pF.left + uF * pF.width,
              rF = pF.left + HF * pF.width;
            OF({
              ...UF,
              rect: new DOMRect(NF, pF.top, Math.max(rF - NF, 1), pF.height)
            })
          }), [EL, FL, VL, TF, xF]),
          eL = (0, UF.useCallback)((FF => LF => {
            if (0 !== LF.button) return;
            LF.stopPropagation(), oF(null), EL(), CF(), IF.current = {
              pointerId: LF.pointerId,
              track: FF
            }, LF.currentTarget.setPointerCapture(LF.pointerId);
            const yF = "detail" === FF ? VL(LF.clientX) : UL(LF.clientX);
            LL(yF, !1)
          }), [EL, CF, LL, VL, UL]),
          bL = (0, UF.useCallback)((FF => {
            const LF = IF.current;
            if (!LF || LF.pointerId !== FF.pointerId) return;
            FF.stopPropagation();
            const yF = "detail" === LF.track ? VL(FF.clientX) : UL(FF.clientX);
            LL(yF, !1)
          }), [LL, VL, UL]),
          vL = (0, UF.useCallback)((FF => {
            const LF = IF.current;
            LF && LF.pointerId === FF.pointerId && (FF.stopPropagation(), IF.current = null, FF.currentTarget.releasePointerCapture(FF.pointerId), yL())
          }), [yL]),
          QL = (0, UF.useCallback)((FF => {
            0 === FF.button && (EL(), CF(), DF.current = {
              pointerId: FF.pointerId
            }, FF.currentTarget.setPointerCapture(FF.pointerId), LL(UL(FF.clientX), !0))
          }), [EL, CF, LL, UL]),
          ML = (0, UF.useCallback)((FF => {
            const LF = DF.current;
            LF && LF.pointerId === FF.pointerId && LL(UL(FF.clientX), !0)
          }), [LL, UL]),
          wL = (0, UF.useCallback)((FF => {
            const LF = DF.current;
            LF && LF.pointerId === FF.pointerId && (DF.current = null, FF.currentTarget.releasePointerCapture(FF.pointerId), yL())
          }), [yL]),
          aL = (0, UF.useCallback)((FF => {
            const LF = Math.max(1, FF.endTick - FF.startTick + 1),
              yF = EF + 1,
              VF = yF / LF,
              UF = Math.max(1, Math.ceil(yF / VF)),
              ZF = FF.startTick + Math.floor((UF - 1) / 2);
            XF.current = !0, kF.current = VF, mF(re(ZF, EF)), qF(VF), EL()
          }), [EL, EF, qF]),
          RL = (0, UF.useCallback)((FF => {
            QF(FF), EL()
          }), [EL, QF]),
          qL = (0, UF.useCallback)((FF => {
            MF(FF), EL()
          }), [EL, MF]),
          gL = (0, UF.useCallback)((FF => {
            wF(FF), EL()
          }), [EL, wF]),
          fL = (0, UF.useCallback)((() => {
            aF(), EL()
          }), [EL, aF]);
        (0, UF.useEffect)((() => {
          const FF = gF.current;
          if (!FF) return () => {};
          const LF = LF => {
            LF.preventDefault();
            const yF = re(Ce(be(LF.clientX, FF), xF, TF), EF),
              VF = LF.deltaY < 0 ? "in" : "out",
              UF = ee(RF, VF);
            UF !== RF && (tF.current = !0, mF(yF), qF(UF))
          };
          return FF.addEventListener("wheel", LF, {
            passive: !1
          }), () => {
            FF.removeEventListener("wheel", LF)
          }
        }), [EF, qF, TF, xF, RF]);
        const tL = Ae(YF, xF, TF),
          XL = ve(YF, EF),
          kL = ve(xF, EF),
          PL = EF > 0 ? ve(TF, EF) : 100,
          nL = null !== HF,
          IL = null !== (LF = null === HF || void 0 === HF ? void 0 : HF.inTick) && void 0 !== LF ? LF : 0,
          DL = null !== (yF = null === HF || void 0 === HF ? void 0 : HF.outTick) && void 0 !== yF ? yF : EF,
          WL = ve(IL, EF),
          KL = Math.max(ve(DL, EF) - WL, 0),
          cL = Ae(Math.max(IL, xF), xF, TF),
          mL = Ae(Math.min(DL, TF), xF, TF),
          hL = Math.max(mL - cL, 0),
          zL = nL && DL >= xF && IL <= TF,
          BL = Ae(IL, xF, TF),
          oL = Ae(DL, xF, TF),
          sL = nL && IL >= xF && IL <= TF,
          SL = nL && DL >= xF && DL <= TF,
          lL = ve(IL, EF),
          OL = ve(DL, EF),
          jL = null !== sF && void 0 !== sF ? sF : lF ? {
            startTick: lF.startTick,
            endTick: lF.endTick
          } : null,
          YL = jL ? Ae(Math.max(jL.startTick, xF), xF, TF) : 0,
          xL = jL ? Ae(Math.min(jL.endTick, TF), xF, TF) : 0,
          TL = Math.max(xL - YL, 0),
          iL = null !== jL && jL.endTick >= xF && jL.startTick <= TF,
          dL = (0, UF.useMemo)((() => Qe(0, EF, ZF)), [EF, ZF]),
          Fy = (0, UF.useMemo)((() => Qe(xF, TF, ZF)), [xF, TF, ZF]),
          Ly = (0, UF.useMemo)((() => ZL.filter((FF => FF >= xF && FF <= TF))), [ZL, TF, xF]),
          yy = (0, UF.useCallback)(((FF, LF, yF) => {
            const VF = "detail" === LF ? Ae(FF, xF, TF) : ve(FF, EF),
              UF = null !== hF && yF === hF.fromTick,
              ZF = null !== BF && BF.Kr === yF;
            return (0, rF.jsx)("button", {
              type: "button",
              className: pF()("ReplayTimelineCameraKeyframeMarker", "detail" === LF ? "Detail" : "Overview", {
                Dragging: UF,
                Selected: ZF
              }),
              style: {
                left: `${VF}%`
              },
              onPointerDown: NL(yF, LF),
              onPointerMove: rL,
              onPointerUp: AL,
              onPointerCancel: AL,
              "aria-label": `Camera keyframe at tick ${yF}`
            }, `cam-${LF}-${yF}`)
          }), [NL, BF, AL, hF, EF, rL, TF, xF]),
          Ey = (0, UF.useCallback)((FF => hF && FF === hF.previewTick ? hF.fromTick : FF), [hF]);
        return EF <= 0 ? null : (0, rF.jsxs)("div", {
          className: "ReplayTimeline",
          children: [BF && pL && (0, ty.createPortal)((0, rF.jsx)(Ke, {
            keyframe: pL,
            anchor: BF,
            hasOutgoingSegment: uL,
            onClose: () => {
              oF(null)
            },
            onApply: eF,
            onDelete: bF,
            onUseCurrentCamera: vF
          }), document.body), lF && (0, ty.createPortal)((0, rF.jsx)(ce, {
            anchor: lF,
            hasPlaybackMark: nL,
            onClose: EL,
            onMark: RL,
            onZoom: aL,
            onCrop: qL,
            onDeleteKeyframes: gL,
            onClearMark: fL
          }), document.body), (0, rF.jsxs)("div", {
            className: pF()("ReplayTimelineOverviewSection", {
              Hidden: RF <= 1
            }),
            children: [(0, rF.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, rF.jsxs)("div", {
              ref: fF,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: QL,
              onPointerMove: ML,
              onPointerUp: wL,
              onPointerCancel: wL,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": EF,
              "aria-valuenow": YF,
              tabIndex: 0,
              children: [dL.map((FF => {
                const LF = ve(FF, EF);
                return (0, rF.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${LF}%`
                  }
                }, FF)
              })), nL && (0, rF.jsxs)(rF.Fragment, {
                children: [(0, rF.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${WL}%`,
                    width: `${KL}%`
                  }
                }), (0, rF.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${lL}%`
                  },
                  "aria-hidden": !0
                }), (0, rF.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${OL}%`
                  },
                  "aria-hidden": !0
                })]
              }), ZL.map((FF => yy(FF, "overview", Ey(FF)))), (0, rF.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${kL}%`,
                  width: `${Math.max(PL-kL,.5)}%`
                }
              }), (0, rF.jsx)("button", {
                type: "button",
                className: pF()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== WF
                }),
                style: {
                  left: `${XL}%`
                },
                onPointerDown: eL("overview"),
                onPointerMove: bL,
                onPointerUp: vL,
                onPointerCancel: vL,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, rF.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, rF.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, rF.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), NF && (0, rF.jsx)(oe, {
                moments: NF
              }), (0, rF.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [Je(xF, ZF), " \u2013 ", Je(TF, ZF), RF > 1 && (0, rF.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: Ge(RF)
                })]
              })]
            }), (0, rF.jsxs)("div", {
              ref: gF,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: CL,
              onPointerMove: JL,
              onPointerUp: GL,
              onPointerCancel: GL,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": xF,
              "aria-valuemax": TF,
              "aria-valuenow": YF,
              tabIndex: 0,
              children: [Fy.map((FF => {
                const LF = Ae(FF, xF, TF);
                return (0, rF.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${LF}%`
                  }
                }, FF)
              })), zL && (0, rF.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${cL}%`,
                  width: `${hL}%`
                }
              }), sL && (0, rF.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${BL}%`
                },
                "aria-label": `Play range start at tick ${IL}`
              }), SL && (0, rF.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${oL}%`
                },
                "aria-label": `Play range end at tick ${DL}`
              }), iL && jL && (0, rF.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${YL}%`,
                  width: `${TL}%`
                }
              }), NF && (0, rF.jsx)(Be, {
                moments: NF,
                viewStart: xF,
                viewEnd: TF,
                bA: ZF,
                onSeekMoment: dF
              }), Ly.map((FF => yy(FF, "detail", Ey(FF)))), (0, rF.jsx)("button", {
                type: "button",
                className: pF()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== WF
                }),
                style: {
                  left: `${tL}%`
                },
                onPointerDown: eL("detail"),
                onPointerMove: bL,
                onPointerUp: vL,
                onPointerCancel: vL,
                "aria-label": "Scrub playhead"
              })]
            }), (0, rF.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, rF.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var Se = yF(10140);
    const le = (0, UF.memo)((function(FF) {
      let {
        enabled: LF
      } = FF;
      const yF = (0, UF.useRef)(!1),
        EF = (0, UF.useRef)(null),
        [VF, ZF] = (0, UF.useState)(!1),
        uF = (0, UF.useCallback)((FF => {
          LF && 0 === FF.button && (yF.current = !0, ZF(!0), EF.current = {
            x: FF.clientX,
            y: FF.clientY
          }, FF.currentTarget.setPointerCapture(FF.pointerId))
        }), [LF]),
        HF = (0, UF.useCallback)((FF => {
          if (!LF || !yF.current || !EF.current) return;
          const VF = FF.clientX - EF.current.x,
            UF = FF.clientY - EF.current.y;
          EF.current = {
            x: FF.clientX,
            y: FF.clientY
          }, JF.gameBridge.send("dragReplayCamera", {
            dx: VF,
            dy: UF
          })
        }), [LF]),
        NF = (0, UF.useCallback)((FF => {
          yF.current && (yF.current = !1, ZF(!1), EF.current = null, FF.currentTarget.releasePointerCapture(FF.pointerId))
        }), []);
      return LF ? (0, rF.jsx)("div", {
        className: pF()("ReplayViewerCameraDragSurface", {
          Dragging: VF
        }),
        onPointerDown: uF,
        onPointerMove: HF,
        onPointerUp: NF,
        onPointerCancel: NF,
        "aria-hidden": !0
      }) : null
    }));
    var Oe = yF(7205),
      je = yF(7196),
      Ye = yF(6751);
    const xe = (0, UF.memo)((function(FF) {
        var LF, yF, EF;
        let {
          anchorRect: VF,
          anchorRef: ZF,
          onClose: uF
        } = FF;
        const NF = (0, UF.useRef)(null),
          AF = Ie(NF, VF),
          [CF, JF] = (0, UF.useState)(je.e),
          GF = (0, UF.useMemo)((() => Object.values(CF).every((FF => FF))), [CF]);
        (0, HF.f)("replayViewer|uiVisibilityChanged", (() => {
          JF((0, je.e)())
        })), De(NF, uF, ZF);
        const eF = (0, UF.useCallback)(((FF, LF) => {
            (0, je.k)(FF, LF), JF((0, je.e)())
          }), []),
          bF = (0, UF.useCallback)((FF => {
            for (const {
                group: LF
              }
              of Oe.f)(0, je.k)(LF, FF);
            JF((0, je.e)())
          }), []),
          vF = ne(VF);
        return (0, ty.createPortal)((0, rF.jsxs)(aV.d, {
          level: 3,
          ref: NF,
          className: pF()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (LF = null === AF || void 0 === AF ? void 0 : AF.placeBelow) && void 0 !== LF && LF,
            Positioned: null !== AF
          }),
          style: {
            left: `${null!==(yF=null===AF||void 0===AF?void 0:AF.left)&&void 0!==yF?yF:vF.left}px`,
            top: `${null!==(EF=null===AF||void 0===AF?void 0:AF.top)&&void 0!==EF?EF:vF.top}px`
          },
          onPointerDown: FF => {
            FF.stopPropagation()
          },
          children: [(0, rF.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, rF.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, rF.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, rF.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, rF.jsx)(Ye.e, {
                checked: GF,
                onChange: FF => {
                  bF(FF.target.checked)
                }
              }), (0, rF.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), Oe.f.map((FF => {
              let {
                group: LF,
                label: yF
              } = FF;
              return (0, rF.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, rF.jsx)(Ye.e, {
                  checked: CF[LF],
                  onChange: FF => {
                    eF(LF, FF.target.checked)
                  }
                }), (0, rF.jsx)("span", {
                  children: yF
                })]
              }, LF)
            }))]
          })]
        }), document.body)
      })),
      Te = (0, UF.memo)((function(FF) {
        let {
          disabled: LF
        } = FF;
        const yF = (0, UF.useRef)(null),
          [EF, VF] = (0, UF.useState)(!1),
          [ZF, pF] = (0, UF.useState)(null),
          uF = (0, UF.useCallback)((() => {
            yF.current && (pF(yF.current.getBoundingClientRect()), VF((FF => !FF)))
          }), []),
          HF = (0, UF.useCallback)((() => {
            VF(!1)
          }), []);
        return (0, rF.jsxs)(rF.Fragment, {
          children: [(0, rF.jsx)("div", {
            ref: yF,
            children: (0, rF.jsx)(qV.d, {
              className: "ReplayViewerActionButton",
              onClick: uF,
              disabled: LF,
              children: (0, rF.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), EF && ZF && (0, rF.jsx)(xe, {
            anchorRect: ZF,
            anchorRef: yF,
            onClose: HF
          })]
        })
      })),
      ie = ["freeCamUp", "freeCamDown"];

    function de(FF, LF) {
      JF.gameBridge.send("holdReplayFreecamVertical", {
        action: FF,
        held: LF
      })
    }
    const Fb = (0, UF.memo)((function() {
      (0, UF.useEffect)((() => () => {
        ! function() {
          JF.gameBridge.send("moveReplayFreecam", null);
          for (const FF of ie) de(FF, !1)
        }()
      }), []);
      const FF = (0, UF.useCallback)((FF => {
          JF.gameBridge.send("moveReplayFreecam", FF)
        }), []),
        LF = (0, UF.useCallback)((FF => ({
          onTouchStart: LF => {
            LF.preventDefault(), LF.stopPropagation(), de(FF, !0)
          },
          onTouchEnd: LF => {
            LF.preventDefault(), LF.stopPropagation(), de(FF, !1)
          },
          onTouchCancel: LF => {
            LF.preventDefault(), LF.stopPropagation(), de(FF, !1)
          }
        })), []);
      return (0, rF.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, rF.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, rF.jsx)(GE, {
            onMove: FF,
            mode: "pinned"
          })
        }), (0, rF.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, rF.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...LF("freeCamUp"),
            children: (0, rF.jsx)(WF.b, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, rF.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...LF("freeCamDown"),
            children: (0, rF.jsx)(WF.b, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var Lb = yF(6084),
      yb = yF(39521),
      Eb = yF(10120),
      Vb = yF(10149),
      Ub = yF(10157);
    const Zb = [],
      pb = (0, UF.memo)((function() {
        const FF = (0, XL.j)(),
          {
            gameState: LF
          } = (0, QF.k)(["gameState"]),
          yF = "inGame" === LF;
        return (0, OF.c)("replayViewerRequested", (FF => {
          (0, XL.h)("toggle" === FF ? !(0, XL.f)() : "open" === FF)
        })), (0, UF.useEffect)((() => {
          if (!yF) return;
          const FF = (0, He.o)();
          (0, ue.g)().then((LF => null !== LF ? (0, Eb.b)(LF) : null === FF ? void 0 : (0, Eb.d)(FF.key, FF.start))).catch((FF => {
            (0, XL.h)(!0), (0, yb.e)(FF)
          }))
        }), [yF]), FF ? (0, rF.jsx)(ub, {}) : null
      })),
      ub = (0, UF.memo)((function() {
        var FF, LF, yF, EF, VF, ZF, uF, HF, NF, AF, CF, GF, eF, bF;
        const vF = UF.useRef(null),
          [MF, wF] = (0, UF.useState)(1),
          [RF, qF] = (0, UF.useState)(null),
          [gF, fF] = (0, UF.useState)(!1),
          {
            isTouchScreen: tF
          } = (0, QF.k)(["isTouchScreen"]),
          XF = (0, OF.i)("replay"),
          kF = (0, OF.i)("replayEdits"),
          PF = null !== XF,
          nF = null !== (FF = null === XF || void 0 === XF ? void 0 : XF.Kr) && void 0 !== FF ? FF : 0,
          IF = null !== (LF = null === XF || void 0 === XF ? void 0 : XF.totalTicks) && void 0 !== LF ? LF : 0,
          DF = Math.max(0, IF - 1),
          KF = null !== (yF = null === XF || void 0 === XF ? void 0 : XF.playing) && void 0 !== yF && yF,
          cF = null !== (EF = null === XF || void 0 === XF ? void 0 : XF.speed) && void 0 !== EF ? EF : 1,
          mF = null !== (VF = null === XF || void 0 === XF ? void 0 : XF.bA) && void 0 !== VF ? VF : 20,
          hF = null !== RF && void 0 !== RF ? RF : nF,
          zF = null !== (ZF = null === XF || void 0 === XF ? void 0 : XF.freecam) && void 0 !== ZF && ZF,
          BF = null !== (uF = null === XF || void 0 === XF ? void 0 : XF.cameraMode) && void 0 !== uF ? uF : "recording",
          oF = null !== (HF = null === kF || void 0 === kF ? void 0 : kF.cameraKeyframes) && void 0 !== HF ? HF : Zb,
          sF = null !== (NF = null === kF || void 0 === kF ? void 0 : kF.playbackMark) && void 0 !== NF ? NF : null,
          SF = (0, Se.n)(null !== (AF = null === XF || void 0 === XF ? void 0 : XF.id) && void 0 !== AF ? AF : null),
          lF = PF && (0, Se.e)() && Me(sF, null !== (CF = null === SF || void 0 === SF ? void 0 : SF.gameMark) && void 0 !== CF ? CF : null),
          {
            t: jF
          } = (0, aF.H)(),
          YF = null !== (GF = null === kF || void 0 === kF ? void 0 : kF.fileName) && void 0 !== GF ? GF : null,
          xF = null !== (eF = null === kF || void 0 === kF ? void 0 : kF.unsavedChanges) && void 0 !== eF && eF,
          TF = null !== (bF = null === kF || void 0 === kF ? void 0 : kF.suggestSaveAs) && void 0 !== bF && bF,
          iF = (0, OF.i)("replayVideoExporting"),
          dF = !iF && PF && ("freecam" === BF || ("recording" === BF || "keyframe" === BF) && !KF),
          FL = tF && PF && "freecam" === BF && !iF && !gF;
        (0, yy.c)(!0, !0, "ReplayViewerOverlay"), (0, UF.useEffect)((() => {
          JF.gameBridge.send("syncReplayCameraMode", null)
        }), [zF]);
        const LL = (0, UF.useCallback)(((FF, LF) => {
            JF.gameBridge.send("seekReplay", {
              Kr: FF,
              ignorePlaybackMark: null === LF || void 0 === LF ? void 0 : LF.ignorePlaybackMark
            })
          }), []),
          yL = (0, UF.useCallback)((() => {
            JF.gameBridge.send("setReplayPlaying", !1)
          }), []),
          EL = (0, UF.useCallback)(((FF, LF) => {
            JF.gameBridge.send("moveReplayCameraKeyframe", {
              from: FF,
              to: LF
            })
          }), []),
          VL = (0, UF.useCallback)((FF => {
            JF.gameBridge.send("setReplayCameraKeyframe", FF)
          }), []),
          UL = (0, UF.useCallback)((FF => {
            JF.gameBridge.send("deleteReplayCameraKeyframes", {
              start: FF,
              end: FF
            })
          }), []),
          ZL = (0, UF.useCallback)((FF => {
            JF.gameBridge.send("deleteReplayCameraKeyframes", {
              start: FF.startTick,
              end: FF.endTick
            })
          }), []),
          pL = (0, UF.useCallback)((() => JF.gameBridge.lookup("replayCamera", null)), []),
          uL = (0, UF.useCallback)((FF => {
            qF(FF)
          }), []),
          HL = (0, UF.useCallback)((FF => {
            JF.gameBridge.send("setReplayPlaybackMark", {
              inTick: FF.startTick,
              outTick: FF.endTick
            })
          }), []),
          NL = (0, UF.useCallback)((() => {
            JF.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          rL = (0, UF.useCallback)((FF => {
            const LF = JF.gameBridge.latest("replay");
            if (null === LF || FF.endTick <= FF.startTick) return;
            const yF = FF.startTick,
              EF = FF.endTick;
            nE.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((FF => {
              var VF;
              if (!0 !== FF) return;
              if ((null === (VF = JF.gameBridge.latest("replay")) || void 0 === VF ? void 0 : VF.id) !== LF.id) return;
              JF.gameBridge.send("cropReplay", {
                start: yF,
                end: EF
              }) && ((0, Se.h)(LF.id, yF, EF), qF(null), wF(1))
            }))
          }), []),
          AL = (0, UF.useCallback)(((FF, LF) => {
            wF(1), qF(null), (0, Se.l)(FF, LF).catch(yb.e)
          }), []),
          CL = (0, UF.useCallback)(((FF, LF) => {
            (0, Vb.e)().then((yF => {
              yF && AL(FF, LF)
            }))
          }), [AL]),
          JL = (0, UF.useCallback)((FF => {
            var LF;
            const yF = null === (LF = FF.target.files) || void 0 === LF ? void 0 : LF[0];
            if (FF.target.value = "", !yF) return;
            const EF = new FileReader;
            EF.onload = () => {
              CL(new Uint8Array(EF.result), {
                fileName: yF.name
              })
            }, EF.onerror = () => {
              (0, yb.e)(EF.error)
            }, EF.readAsArrayBuffer(yF)
          }), [CL]),
          GL = (0, UF.useCallback)((() => {
            const FF = () => {
              null !== vF.current && (0, Lb.h)(vF.current)
            };
            Le() ? async function() {
              try {
                const [FF] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [Fe]
                }), LF = await FF.getFile();
                return {
                  handle: FF,
                  bytes: new Uint8Array(await LF.arrayBuffer())
                }
              } catch (FF) {
                if (ye(FF)) return null;
                throw FF
              }
            }().then((FF => {
              FF && CL(FF.bytes, {
                fileHandle: FF.handle
              })
            })).catch((LF => {
              console.error(LF), nE.NotificationProvider.showPromptPopup({
                title: yb.c,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((LF => {
                !0 === LF && FF()
              }))
            })): FF()
          }), [CL]),
          eL = (0, UF.useCallback)((async function() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let LF;
            try {
              LF = await pe(FF, {
                files: (0, RC.b)(),
                pickerSupported: Le,
                chooseFile: Ee,
                write: Ve,
                downloadSupported: gC.g,
                download: gC.k,
                onFallback: console.error
              })
            } catch (yF) {
              return void(0, yb.h)("Failed to save recording", yF)
            }
            "written" !== LF && "downloaded" !== LF || (() => {
              const FF = nE.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                FF.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          bL = (0, UF.useCallback)((FF => {
            JF.gameBridge.send("replayAction", FF)
          }), []),
          vL = (0, UF.useCallback)((FF => {
            wF((LF => ee(LF, FF)))
          }), []),
          QL = (0, UF.useCallback)((FF => {
            if (!JF.gameBridge.latest("replayVideoExporting")) switch (FF) {
              case "replayLoad":
                GL();
                break;
              case "replaySave":
                eL(!1);
                break;
              case "replaySaveAs":
                eL(!0);
                break;
              case "replayTimelineZoomIn":
                vL("in");
                break;
              case "replayTimelineZoomOut":
                vL("out")
            }
          }), [GL, eL, vL]);
        (0, OF.c)("replayUiActionRequested", QL);
        const ML = (0, UF.useCallback)((FF => {
            JF.gameBridge.send("setReplayCameraMode", FF)
          }), []),
          wL = PF ? qV.d : qV.i,
          aL = xF && !TF ? qV.i : qV.d,
          RL = xF && TF ? qV.i : qV.d;
        return (0, rF.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, rF.jsx)(le, {
            enabled: dF
          }), FL && (0, rF.jsx)(Fb, {}), (0, rF.jsx)("input", {
            ref: vF,
            type: "file",
            accept: gC.d,
            className: "ReplayViewerFileInput",
            onChange: JL
          }), (0, rF.jsxs)("div", {
            className: pF()("ReplayViewerBar", {
              Collapsed: gF
            }),
            children: [lF && (0, rF.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, rF.jsx)(WF.b, {
                name: "trophy"
              }), " ", jF("matchHistory:potgWatching")]
            }), (0, rF.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                gF ? fF(!1) : PF ? fF(!0) : (0, XL.b)()
              },
              "aria-expanded": !gF,
              "aria-label": gF ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, rF.jsx)(WF.b, {
                name: gF ? "angle-up" : "angle-down"
              })
            }), !gF && (0, rF.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [PF && IF > 0 && (0, rF.jsx)(se, {
                maxTick: DF,
                displayTick: hF,
                bA: mF,
                cameraKeyframes: oF,
                playbackMark: sF,
                moments: SF,
                onSeek: LL,
                onPause: yL,
                onScrubTickChange: uL,
                onMoveCameraKeyframe: EL,
                onUpdateCameraKeyframe: VL,
                onDeleteCameraKeyframe: UL,
                onUseCurrentCamera: pL,
                onMarkRange: HL,
                onCropRange: rL,
                onDeleteKeyframesInRange: ZL,
                onClearMark: NL,
                zoomLevel: MF,
                onZoomLevelChange: wF
              }, DF), (0, rF.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, rF.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, rF.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [PF && (0, rF.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== YF && void 0 !== YF ? YF : "Unsaved recording", xF ? " *" : ""]
                    }), (0, rF.jsxs)(wL, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        QL("replayLoad")
                      },
                      children: [(0, rF.jsx)(BA.c, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, rF.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, rF.jsxs)(qV.d, {
                      className: "ReplayViewerActionButton",
                      onClick: XL.b,
                      children: [(0, rF.jsx)(BA.c, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, rF.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, rF.jsxs)(aL, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        QL("replaySave")
                      },
                      disabled: !PF,
                      children: [(0, rF.jsx)(BA.c, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, rF.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, rF.jsxs)(qV.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        JF.gameBridge.send("leaveGame", {
                          reloadPath: (0, Ub.f)()
                        })
                      },
                      disabled: !PF,
                      children: [(0, rF.jsx)(BA.c, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, rF.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, rF.jsxs)(RL, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        QL("replaySaveAs")
                      },
                      disabled: !PF,
                      children: [(0, rF.jsx)(BA.c, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, rF.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, rF.jsxs)(qV.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        JF.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !PF || 0 === IF || iF,
                      children: [(0, rF.jsx)(BA.c, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, rF.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, rF.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, rF.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, rF.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, rF.jsx)(BA.c, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, rF.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, rF.jsx)(yu.e, {
                        tooltipInner: (0, rF.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, rF.jsxs)(qV.R, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === BF,
                          onClick: () => {
                            ML("recording")
                          },
                          disabled: !PF,
                          children: ["Recorded ", (0, rF.jsx)(WF.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, rF.jsx)(yu.e, {
                        tooltipInner: (0, rF.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, rF.jsxs)(qV.R, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === BF,
                          onClick: () => {
                            ML("freecam")
                          },
                          disabled: !PF,
                          children: ["Free ", (0, rF.jsx)(WF.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, rF.jsx)(yu.e, {
                        tooltipInner: (0, rF.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, rF.jsxs)(qV.R, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === BF,
                          onClick: () => {
                            ML("keyframe")
                          },
                          disabled: !PF,
                          children: ["Preview ", (0, rF.jsx)(WF.b, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, rF.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, rF.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, rF.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, rF.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: Je(hF, mF)
                      }), (0, rF.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, rF.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: Je(DF, mF)
                      })]
                    }), (0, rF.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", hF, " / ", DF]
                    })]
                  }), (0, rF.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, rF.jsxs)(qV.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        bL("replaySkipBack")
                      },
                      disabled: !PF,
                      children: [(0, rF.jsxs)("span", {
                        children: [" ", (0, rF.jsx)(WF.b, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, rF.jsx)(BA.c, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, rF.jsxs)(qV.i, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        JF.gameBridge.send("setReplayPlaying", !KF)
                      },
                      disabled: !PF,
                      children: [(0, rF.jsxs)("span", {
                        children: [" ", KF ? (0, rF.jsx)(WF.b, {
                          name: "pause"
                        }) : (0, rF.jsx)(WF.b, {
                          name: "play"
                        }), " "]
                      }), (0, rF.jsx)(BA.c, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, rF.jsxs)(qV.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        bL("replaySkipForward")
                      },
                      disabled: !PF,
                      children: [(0, rF.jsxs)("span", {
                        children: [" ", (0, rF.jsx)(WF.b, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, rF.jsx)(BA.c, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, rF.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, rF.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, rF.jsxs)(qV.i, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        bL("replayRecordKeyframe")
                      },
                      disabled: !PF,
                      children: [(0, rF.jsx)(BA.c, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, rF.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, rF.jsx)(Te, {
                      disabled: !PF
                    }), sF && (0, rF.jsx)(qV.R, {
                      className: "ReplayViewerActionButton",
                      onClick: NL,
                      disabled: !PF,
                      children: (0, rF.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, rF.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, rF.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, rF.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, rF.jsx)(qV.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          bL("replaySpeedDown")
                        },
                        disabled: !PF || (0, qC.d)(cF),
                        children: (0, rF.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, rF.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [cF, "\xd7"]
                      }), (0, rF.jsx)(qV.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          bL("replaySpeedUp")
                        },
                        disabled: !PF || (0, qC.c)(cF),
                        children: (0, rF.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, rF.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, rF.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, rF.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, rF.jsxs)(qV.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          QL("replayTimelineZoomOut")
                        },
                        disabled: !PF || MF <= Ne[0],
                        children: [(0, rF.jsx)("span", {
                          children: " \u2212 "
                        }), (0, rF.jsx)(BA.c, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, rF.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: Ge(MF)
                      }), (0, rF.jsxs)(qV.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          QL("replayTimelineZoomIn")
                        },
                        disabled: !PF || MF >= Ne[Ne.length - 1],
                        children: [(0, rF.jsx)("span", {
                          children: " + "
                        }), (0, rF.jsx)(BA.c, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, rF.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !PF && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var Hb = yF(1765);

    function Nb() {
      const [, FF] = (0, UF.useState)(0);
      return (0, HF.f)("replayViewer|uiVisibilityChanged", (() => {
          FF((FF => FF + 1))
        })), (0, HF.f)("replayViewer|replayLoaded", (() => {
          FF((FF => FF + 1))
        })),
        function() {
          if (!(0, Hb.f)()) return {};
          const FF = {
              [Oe.c]: "true"
            },
            LF = (0, je.e)();
          for (const {
              group: yF,
              dataAttr: EF
            }
            of Oe.f) EF && !LF[yF] && (FF[EF] = "true");
          return FF
        }()
    }
    var rb = yF(39249),
      Ab = yF(12789);
    const Cb = new Set(Object.values(SF.q));

    function Jb(FF) {
      JF.gameBridge.send("pressCustomButton", {
        id: FF,
        down: !0
      }), JF.gameBridge.send("pressCustomButton", {
        id: FF,
        down: !1
      })
    }
    var Gb = yF(12772);
    const eb = (0, UF.memo)((function() {
      var FF, LF, yF;
      const EF = (0, MF.j)("customButtons");
      (0, UF.useEffect)((() => EF ? (JF.gameBridge.send("bindCustomButtonKeys", EF.filter(Ab.f).map((FF => {
        let {
          id: LF,
          keycode: yF
        } = FF;
        return {
          id: LF,
          keycode: yF
        }
      }))), () => {
        JF.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [EF]);
      const VF = (0, oF.e)(),
        ZF = null !== (FF = null === EF || void 0 === EF ? void 0 : EF.filter((FF => {
          return (0, Ab.f)(FF) && !(VF && (LF = FF.id, Cb.has(LF)));
          var LF
        }))) && void 0 !== FF ? FF : [],
        pF = (0, Gb.f)(),
        uF = null !== (LF = null === (yF = (0, uy.c)()) || void 0 === yF ? void 0 : yF.hideButtonHints) && void 0 !== LF && LF,
        HF = "customButton" !== (null === pF || void 0 === pF ? void 0 : pF.kind) || uF ? null : pF.id,
        NF = ZF.length > 0,
        AF = (0, UF.useRef)(null);
      return (0, UF.useLayoutEffect)((() => {
        if (!NF) return () => {};
        const FF = AF.current,
          LF = FF.closest(".InGameUi"),
          yF = () => {
            LF.style.setProperty("--custom-buttons-top", `${FF.offsetTop}px`)
          };
        yF();
        const EF = new ResizeObserver(yF);
        return EF.observe(FF), EF.observe(FF.parentElement), () => {
          EF.disconnect(), LF.style.removeProperty("--custom-buttons-top")
        }
      }), [NF]), (0, rF.jsx)("div", {
        ref: AF,
        className: "" + ((0, Ey.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: ZF.map((FF => {
          var LF, yF;
          return (0, rF.jsx)(bb, {
            button: FF,
            padGlyph: FF.id === HF && null !== (LF = null === (yF = (0, SL.d)()) || void 0 === yF ? void 0 : yF.getBoundButton("actionButton")) && void 0 !== LF ? LF : null
          }, FF.id)
        }))
      })
    }));

    function bb(FF) {
      let {
        button: LF,
        padGlyph: yF
      } = FF;
      const EF = (0, UF.useRef)(null),
        VF = () => {
          null !== EF.current && (EF.current = null, JF.gameBridge.send("pressCustomButton", {
            id: LF.id,
            down: !1
          }))
        };
      (0, UF.useEffect)((() => VF), []);
      const ZF = (0, wE.b)(VF, {
          pressesOnPointerDown: !0
        }),
        pF = FF => {
          EF.current === FF.pointerId && VF()
        };
      return (0, rF.jsxs)("div", {
        className: "CustomIcon",
        ...ZF,
        onLostPointerCapture: pF,
        children: [(0, rF.jsx)(zF.c, {
          icon: LF.icon,
          keyboardHint: (0, Ab.d)(LF.keycode),
          padGlyph: yF,
          onPointerDown: FF => {
            try {
              FF.currentTarget.setPointerCapture(FF.pointerId)
            } catch {
              return
            }
            null === EF.current && JF.gameBridge.send("pressCustomButton", {
              id: LF.id,
              down: !0
            }), EF.current = FF.pointerId
          },
          onPointerUp: pF,
          onPointerCancel: pF,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), LF.description && (0, rF.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: LF.description
        })]
      })
    }
    const vb = {
        [SF.q.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [SF.q.next]: "sessionBasedGame:spectatorNextPlayer",
        [SF.q.swapView]: "sessionBasedGame:spectatorSwapView",
        [SF.q.flyFree]: "sessionBasedGame:spectatorFreecam",
        [SF.q.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [SF.q.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      Qb = new Set([SF.q.previous, SF.q.next, SF.q.swapView]);

    function Mb(FF, LF) {
      return [...document.querySelectorAll(FF)].flatMap((FF => {
        const yF = FF.getBoundingClientRect();
        return yF.width > 0 && LF(yF) && "hidden" !== getComputedStyle(FF).visibility ? [yF] : []
      }))
    }

    function wb(FF) {
      return null === FF.watching ? "flying" : FF.close ? "close" : "chase"
    }
    const ab = (0, UF.memo)((function() {
        const FF = (0, MF.j)("_spectatorHud"),
          {
            t: LF
          } = (0, aF.H)();
        return FF ? (0, rF.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": wb(FF),
          children: (0, rF.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, rF.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, rF.jsx)(WF.b, {
                name: "eye"
              }), LF("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      Rb = (0, UF.memo)((function() {
        const FF = (0, MF.j)("_spectatorHud"),
          LF = (0, MF.j)("customButtons"),
          {
            t: yF
          } = (0, aF.H)();
        if (!FF) return null;
        const EF = (null !== LF && void 0 !== LF ? LF : []).filter((FF => void 0 !== vb[FF.id]));
        return 0 === EF.length ? null : (0, rF.jsx)(qb, {
          children: EF.map((FF => (0, rF.jsx)(gb, {
            button: FF,
            label: yF(vb[FF.id])
          }, FF.id)))
        })
      }));

    function qb(FF) {
      let {
        children: LF
      } = FF;
      const yF = (0, UF.useRef)(null),
        {
          isTouchScreen: EF
        } = (0, QF.k)(["isTouchScreen"]),
        VF = (0, UF.useRef)(null);
      return (0, HF.f)(CL.c, (() => {
        var FF;
        null === (FF = VF.current) || void 0 === FF || FF.call(VF)
      })), (0, UF.useLayoutEffect)((() => {
        const FF = yF.current;
        if (!EF || !FF) return;
        const LF = () => {
          FF.style.removeProperty("translate");
          const LF = FF.getBoundingClientRect(),
            yF = Mb(".JoystickBase, .TouchSprintHit", (FF => FF.left < LF.right && FF.right > LF.left && FF.bottom > LF.top)).map((FF => FF.top)),
            EF = (0, CL.q)(LF.left, LF.right, -1 / 0);
          null !== EF && yF.push(EF);
          let VF = 0 === yF.length ? 0 : LF.bottom + 6 - Math.min(...yF);
          for (let FF = 0; VF > 0 && FF < 3; FF++) {
            const FF = LF.top - VF,
              yF = LF.bottom - VF,
              EF = Mb(".Joystick.Resting .JoystickBase, .TouchSprintHit", (EF => EF.left < LF.right && EF.right > LF.left && EF.top < yF + 6 && EF.bottom > FF)).map((FF => FF.top));
            if (0 === EF.length) break;
            VF = LF.bottom + 6 - Math.min(...EF)
          }
          VF > 0 && FF.style.setProperty("translate", `0 ${-Math.ceil(VF)}px`)
        };
        VF.current = LF, LF();
        const UF = new ResizeObserver(LF);
        return UF.observe(FF), UF.observe(FF.parentElement), window.addEventListener("resize", LF), () => {
          VF.current = null, UF.disconnect(), window.removeEventListener("resize", LF), FF.style.removeProperty("translate")
        }
      }), [EF]), (0, rF.jsx)("div", {
        ref: yF,
        className: "SpectatorControlsBar",
        children: LF
      })
    }

    function gb(FF) {
      let {
        button: LF,
        label: yF
      } = FF;
      const EF = LF.id === SF.q.playAgain,
        VF = Qb.has(LF.id),
        UF = EF ? qV.i : qV.d,
        ZF = (0, Ab.d)(LF.keycode);
      return (0, rF.jsx)(UF, {
        className: pF()("SpectatorButton", {
          SpectatorIconButton: VF,
          SpectatorPlayAgain: EF
        }),
        onClick: () => {
          Jb(LF.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: VF ? yF : void 0,
        title: VF ? void 0 === ZF ? yF : `${yF} (${ZF})` : void 0,
        children: (0, rF.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, rF.jsx)(WF.b, {
            name: LF.icon
          }), !VF && (0, rF.jsxs)(rF.Fragment, {
            children: [(0, rF.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: yF
            }), (0, rF.jsx)(BA.c, {
              className: "SpectatorButtonKey",
              keyCode: LF.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var fb = yF(42796),
      tb = yF(1070);

    function Xb(FF) {
      const LF = QF.b.get("clientEscMenuOptions");
      return "mouse" === FF ? LF.mouseSensitivity : (0, tb.w)(LF)
    }
    const kb = (0, UF.memo)((function() {
      const FF = (0, MF.j)("_spectatorHud");
      return FF && null !== FF.watching ? (0, rF.jsx)(Pb, {}) : null
    }));

    function Pb() {
      const FF = (0, UF.useRef)(null);
      return (0, UF.useEffect)((() => {
        const LF = FF.current,
          yF = (0, ry.q)(LF);
        let EF = null;
        const VF = FF => {
            if (null !== EF && EF.pointerId !== FF.pointerId) return;
            const yF = 0 === FF.button || 2 === FF.button && "mouse" === FF.pointerType;
            if (EF = yF ? {
                pointerId: FF.pointerId,
                button: FF.button,
                x: FF.clientX,
                y: FF.clientY,
                dragging: !1,
                lastX: FF.clientX,
                lastY: FF.clientY,
                sensitivity: Xb(FF.pointerType)
              } : null, null !== EF) try {
              LF.setPointerCapture(FF.pointerId)
            } catch {}
          },
          UF = (FF, LF) => {
            if (FF.dragging)(0, fb.h)(LF.clientX - FF.lastX, LF.clientY - FF.lastY, FF.sensitivity);
            else {
              if (Math.hypot(LF.clientX - FF.x, LF.clientY - FF.y) <= 12) return;
              FF.dragging = !0
            }
            FF.lastX = LF.clientX, FF.lastY = LF.clientY
          },
          ZF = FF => {
            var LF;
            (null === (LF = EF) || void 0 === LF ? void 0 : LF.pointerId) === FF.pointerId && UF(EF, FF)
          },
          pF = FF => {
            var LF;
            if ((null === (LF = EF) || void 0 === LF ? void 0 : LF.pointerId) !== FF.pointerId) return;
            const yF = EF;
            EF = null, yF.dragging ? UF(yF, FF) : yF.button === FF.button && Math.hypot(FF.clientX - yF.x, FF.clientY - yF.y) <= 12 && Jb(2 === yF.button ? SF.q.previous : SF.q.view)
          },
          uF = FF => {
            var LF;
            (null === (LF = EF) || void 0 === LF ? void 0 : LF.pointerId) === FF.pointerId && (EF = null)
          };
        return LF.addEventListener("pointerdown", VF), LF.addEventListener("pointermove", ZF), LF.addEventListener("pointerup", pF), LF.addEventListener("pointercancel", uF), LF.addEventListener("lostpointercapture", uF), () => {
          yF(), LF.removeEventListener("pointerdown", VF), LF.removeEventListener("pointermove", ZF), LF.removeEventListener("pointerup", pF), LF.removeEventListener("pointercancel", uF), LF.removeEventListener("lostpointercapture", uF), (0, fb.l)()
        }
      }), []), (0, rF.jsx)("div", {
        ref: FF,
        className: "SpectatorViewCatcher"
      })
    }
    const nb = function(FF) {
      const LF = new URLSearchParams(FF).get("prepaint");
      return "zero" === LF || "near" === LF ? LF : null
    }("undefined" === typeof window ? "" : window.location.search);

    function Ib(FF) {
      null !== nb && console.log(`[prepaint] ${FF} at ${Math.round(performance.now())} ms`)
    }
    var Db = yF(42799),
      Wb = yF(12881);

    function Kb(FF) {
      return function(FF) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return FF("hidden"), () => {};
        let LF, yF = !1;
        const EF = EF => {
            yF || (yF = !0, cancelAnimationFrame(VF), clearTimeout(LF), clearTimeout(UF), FF(EF))
          },
          VF = requestAnimationFrame((() => {
            LF = setTimeout((() => {
              EF("frame")
            }), 0)
          })),
          UF = setTimeout((() => {
            EF("backstop")
          }), 1e3);
        return () => {
          yF = !0, cancelAnimationFrame(VF), clearTimeout(LF), clearTimeout(UF)
        }
      }((LF => {
        Ib(`starting what waited for the show (${LF})`), (0, ty.unstable_batchedUpdates)(FF)
      }))
    }
    const cb = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var mb = yF(4430),
      hb = yF(6874);
    const zb = (0, mb.b)() ? (0, UF.lazy)((() => Promise.all([yF.e(314), yF.e(308), yF.e(312), yF.e(296)]).then((() => yF(54575))))) : null,
      Bb = (0, UF.memo)((function(FF) {
        let {
          shown: LF
        } = FF;
        const yF = function(FF) {
            const [LF] = (0, UF.useState)((() => new eF.f(FF, null === nb || FF ? null : Kb)));
            return (0, UF.useEffect)((() => () => {
              LF.dispose()
            }), [LF]), LF
          }(LF),
          [VF] = (0, UF.useState)((() => LF ? null : new Db.e(void 0, void 0, (FF => {
            EF.e.noteWorkDuringAdmissionWait(FF)
          }))));
        return (0, UF.useEffect)((() => null === VF ? void 0 : (0, Db.n)(VF)), [VF]), (0, UF.useLayoutEffect)((() => {
          LF && (null === VF || void 0 === VF || VF.show(), yF.show())
        }), [LF, yF, VF]), (0, rF.jsx)(eF.d.Provider, {
          value: yF,
          children: (0, rF.jsx)(Db.b.Provider, {
            value: VF,
            children: (0, rF.jsx)(ob, {})
          })
        })
      })),
      ob = (0, UF.memo)((function() {
        const {
          isUiHidden: FF,
          isUiHiddenByCamera: LF,
          isUiHiddenByPostMatch: yF,
          isChatFoldedByPostMatch: EF,
          worldPanelHud: ZF,
          isTouchScreen: uF
        } = (0, QF.k)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), HF = (0, CA.h)(), NF = (0, ky.b)("experimentalNewHud"), AF = Nb(), CF = (0, eF.l)(), JF = (0, UF.useRef)(null), GF = (0, MF.j)("showKillfeed");
        return function() {
            const FF = (0, eF.l)();
            (0, UF.useEffect)((() => FF.whenShown(bF)), [FF])
          }(),
          function() {
            const FF = (0, MF.j)("inventoryColourOverride");
            (0, UF.useEffect)((() => {
              if (!FF) return;
              const {
                panel: LF,
                slot: yF,
                slotSelected: EF,
                slotUnavailable: VF
              } = OL(FF), UF = document.documentElement.style;
              return UF.setProperty("--InventoryPanelColour", LF), UF.setProperty("--InventorySlotColour", yF), UF.setProperty("--InventorySlotSelectedColour", EF), UF.setProperty("--InventorySlotUnavailableColour", VF), () => {
                UF.removeProperty("--InventoryPanelColour"), UF.removeProperty("--InventorySlotColour"), UF.removeProperty("--InventorySlotSelectedColour"), UF.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [FF])
          }(), dL(), (0, CA.o)(), (0, UF.useLayoutEffect)((() => CF.atShow((() => {
            var FF;
            null === (FF = JF.current) || void 0 === FF || FF.classList.remove("PreMounted")
          }))), [CF]),
          function(FF, LF) {
            const yF = (0, UF.useContext)(Db.b);
            (0, UF.useEffect)((() => {
              const EF = nb;
              if (null === EF || null === yF || LF.shown) return;
              let VF = !1,
                UF = null;
              const ZF = () => {
                  var LF, yF, VF;
                  null === (LF = UF) || void 0 === LF || LF(), UF = null, null === (yF = FF.current) || void 0 === yF || yF.classList.remove(cb[EF]), null === (VF = FF.current) || void 0 === VF || VF.removeAttribute("inert")
                },
                pF = yF.whenAllMounted((() => {
                  const LF = FF.current;
                  null === LF || QF.b.get("isAppSkipped") ? Ib(null === LF ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (VF = !0, LF.setAttribute("inert", ""), LF.classList.add(cb[EF]), Ib(`drawing ${EF}`), UF = (0, Wb.e)((() => {
                    UF = null, ZF(), Ib("drawn")
                  })))
                })),
                uF = LF.atShow((() => {
                  null !== UF ? (ZF(), Ib("cut short as the UI showed")) : VF || Ib("not drawn before the UI showed")
                }));
              return () => {
                pF(), uF(), ZF()
              }
            }), [FF, LF, yF])
          }(JF, CF), (0, UF.useEffect)((() => NF ? CF.whenShown((() => {
            (0, VF.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [NF, CF]), (0, rF.jsxs)(rF.Fragment, {
            children: [(0, rF.jsxs)("div", {
              ref: JF,
              className: pF()("InGameUi", {
                PreMounted: !CF.shown,
                Hidden: FF,
                HiddenByCamera: LF,
                HiddenByPostMatch: yF,
                ChatFoldedByPostMatch: EF,
                HiddenByWorldPanel: null !== ZF,
                WorldPanelTouchControl: "touchControls" === ZF,
                [hb.e]: NF
              }),
              ...AF,
              children: [(0, rF.jsxs)(Db.g, {
                children: [(0, rF.jsx)(kb, {}), (0, rF.jsx)(nU, {}), (0, rF.jsx)(xU, {})]
              }), (0, rF.jsx)(eF.i, {
                children: (0, rF.jsx)(iU, {})
              }), (0, rF.jsxs)(Db.g, {
                children: [(0, rF.jsx)(WA, {}), (0, rF.jsx)(sA, {}), uF && (0, rF.jsx)(lA, {})]
              }), (0, rF.jsxs)(Db.g, {
                children: [(0, rF.jsx)(CV, {}), (0, rF.jsx)(vZ, {}), (0, rF.jsx)(cZ, {}), (0, rF.jsx)(zZ, {}), (0, rF.jsx)(SZ, {})]
              }), (0, rF.jsx)(eF.i, {
                children: (0, rF.jsx)(UU, {
                  children: (0, rF.jsx)(VU, {})
                })
              }), (0, rF.jsx)(eF.i, {
                children: (0, rF.jsx)(QU, {})
              }), (0, rF.jsxs)(Db.g, {
                children: [(0, rF.jsx)(hA.d, {}), (0, rF.jsx)(pb, {})]
              }), null, (0, rF.jsxs)(Db.g, {
                children: [(0, rF.jsx)(EC.g, {}), (0, rF.jsx)(VC.g, {})]
              }), (0, rF.jsx)(Db.g, {
                children: (0, rF.jsx)(GV.n, {})
              }), (0, rF.jsxs)(Db.g, {
                children: [NF && (0, rF.jsx)(MC, {
                  showChat: HF
                }), !NF && (0, rF.jsx)(xb, {
                  showChat: HF
                })]
              }), (0, rF.jsxs)(Db.g, {
                children: [(0, rF.jsx)(ZC, {}), (0, rF.jsx)(mA, {}), (0, rF.jsx)(ab, {}), (0, rF.jsx)(GV.j, {})]
              }), (0, rF.jsx)(vC, {
                position: "topRight"
              }), (0, rF.jsxs)("div", {
                className: pF()("RightElements", {
                  RightElementsTouchscreen: uF
                }),
                "data-camera-keeper-host": "",
                children: [(0, rF.jsxs)("div", {
                  className: UZ.A,
                  "data-holds-camera-keeper": "",
                  children: [(0, rF.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, rF.jsx)(Db.g, {
                      children: !NF && (0, rF.jsx)(XA.d, {})
                    }), (0, rF.jsx)(Db.g, {
                      children: (0, rF.jsx)(KF, {})
                    }), (0, rF.jsxs)("div", {
                      className: UZ.C,
                      "data-holds-camera-keeper": "",
                      children: [(0, rF.jsx)(Db.g, {
                        children: (0, rF.jsx)(Vp.c, {})
                      }), Ey.featureFlags.useSocialFeatures && (0, rF.jsx)(eF.i, {
                        children: (0, rF.jsx)(Up.d, {
                          placement: "inGame"
                        })
                      })]
                    }), Ey.featureFlags.useSocialFeatures && (0, rF.jsx)(eF.i, {
                      children: (0, rF.jsx)(ep, {})
                    }), Ey.featureFlags.useSocialFeatures && (0, rF.jsx)(eF.i, {
                      children: (0, rF.jsx)(fp, {})
                    }), GF && (0, rF.jsx)(eF.i, {
                      children: (0, rF.jsx)(CZ, {})
                    }), (0, rF.jsx)(Db.g, {
                      children: (0, rF.jsx)(rb.e, {})
                    })]
                  }), Ey.featureFlags.useSocialFeatures && !NF && (0, rF.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, rF.jsx)(Db.g, {
                      children: (0, rF.jsx)(IA.c, {})
                    })
                  })]
                }), (0, rF.jsxs)(Db.g, {
                  children: [(0, rF.jsx)(GV.c, {
                    placement: "topRight"
                  }), (0, rF.jsx)(Tb, {})]
                })]
              }), zb && (0, rF.jsx)(UF.Suspense, {
                fallback: null,
                children: (0, rF.jsx)(zb, {})
              }), (0, rF.jsx)("div", {
                className: "LeftCentre",
                children: (0, rF.jsx)(Db.g, {
                  children: (0, rF.jsx)(eb, {})
                })
              }), (0, rF.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": uF ? "" : void 0,
                children: [(0, rF.jsxs)(eF.i, {
                  children: [(0, rF.jsx)(vF.g, {}), (0, rF.jsx)(nF, {})]
                }), (0, rF.jsx)(Db.g, {
                  children: (0, rF.jsx)(Sb, {})
                }), (0, rF.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": uF ? "" : void 0,
                  children: [(0, rF.jsx)("div", {
                    className: pF()("BottomLeftElements", {
                      Touch: uF
                    }),
                    children: (0, rF.jsxs)(Db.g, {
                      children: [(0, rF.jsx)(np, {}), !uF && !NF && (0, rF.jsx)(CC.b, {}), (0, rF.jsx)(vC, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, rF.jsx)(Db.g, {
                    children: (0, rF.jsx)(Yb, {
                      isTouchScreen: uF
                    })
                  }), (0, rF.jsx)(Db.g, {
                    children: (0, rF.jsx)(OZ, {
                      isTouchScreen: uF
                    })
                  })]
                })]
              }), (0, rF.jsx)("div", {
                className: "MiddleLeft"
              }), uF && (0, rF.jsx)(Db.g, {
                children: (0, rF.jsx)(BE, {})
              }), (0, rF.jsx)("div", {
                className: "CameraFadeHost",
                ref: ry.n
              })]
            }), (0, rF.jsx)(eF.i, {
              children: (0, rF.jsx)(wC.e, {})
            }), (0, rF.jsx)(eF.i, {
              children: (0, rF.jsx)(LC, {})
            }), (0, rF.jsx)(Db.g, {
              first: !0,
              children: (0, rF.jsx)(AA, {})
            }), (0, rF.jsx)(Db.g, {
              first: !0,
              children: (0, rF.jsx)(aC.h, {})
            }), (0, rF.jsx)(eF.i, {
              children: (0, rF.jsx)(sb, {})
            })]
          })
      }));

    function sb() {
      return (0, UF.useEffect)((() => {
        const FF = setTimeout((() => {
          (0, CF.f)()
        }), 0);
        return () => {
          clearTimeout(FF), CF.j.gJ(!1)
        }
      }), []), null
    }
    const Sb = (0, UF.memo)((function() {
        const FF = (0, HF.g)("aimingOverlay", "none");
        (0, fF.b)();
        const LF = (0, MF.m)("middleTextUpper"),
          yF = (0, MF.m)("middleTextLower"),
          EF = "sniper" === FF;
        return (0, rF.jsxs)("div", {
          className: "MiddleTextBottom",
          style: EF ? {
            visibility: "hidden"
          } : {},
          children: [(0, rF.jsx)(jb, {
            text: LF,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: lb,
            shown: !EF
          }), (0, rF.jsx)(jb, {
            text: yF,
            className: "MiddleText",
            maxHeightFraction: Ob,
            shown: !EF
          })]
        })
      })),
      lb = .3,
      Ob = .2;

    function jb(FF) {
      let {
        text: LF,
        className: yF,
        maxHeightFraction: EF,
        shown: VF
      } = FF;
      const ZF = (0, UF.useRef)(null),
        pF = (0, UF.useRef)(null);
      return function(FF, LF, yF, EF) {
        (0, UF.useLayoutEffect)((() => {
          const EF = FF.current,
            VF = LF.current;
          if (!EF || !VF) return;
          let UF = -1,
            ZF = -1;
          const pF = FF => (VF.style.setProperty("zoom", String(FF)), EF.getBoundingClientRect().height),
            uF = () => {
              const FF = document.documentElement.clientHeight * yF;
              let LF = 1;
              if (pF(1) > FF) {
                let yF = .5,
                  EF = 1;
                for (let LF = 0; LF < 6; LF++) {
                  const LF = (yF + EF) / 2;
                  pF(LF) <= FF ? yF = LF : EF = LF
                }
                LF = yF
              }
              ZF = pF(LF), UF = EF.getBoundingClientRect().width
            };
          uF();
          let HF = 0;
          const NF = () => {
              cancelAnimationFrame(HF), HF = requestAnimationFrame(uF)
            },
            rF = new ResizeObserver((() => {
              const {
                width: FF,
                height: LF
              } = EF.getBoundingClientRect();
              FF === UF && LF === ZF || NF()
            }));
          return rF.observe(EF), window.addEventListener("resize", NF), () => {
            rF.disconnect(), window.removeEventListener("resize", NF), cancelAnimationFrame(HF), VF.style.removeProperty("zoom")
          }
        }), [FF, LF, yF, EF])
      }(ZF, pF, EF, LF.content), (0, UV.d)(VF && LF.hasText, pF, LF.content), (0, rF.jsx)("div", {
        ref: ZF,
        className: "MiddleTextFit",
        children: (0, rF.jsx)(UC, {
          ref: pF,
          text: LF,
          className: yF
        })
      })
    }
    const Yb = (0, UF.memo)((function(FF) {
        let {
          isTouchScreen: LF
        } = FF;
        const yF = (0, HF.g)("aimingOverlay", "none");
        (0, fF.b)();
        const EF = (0, MF.j)("useInventory"),
          VF = LF ? 1 : sL.c.scale();
        return (0, rF.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === yF ? "hidden" : void 0,
            zoom: 1 === VF ? void 0 : VF
          },
          children: [(0, rF.jsx)(AF, {}), (0, rF.jsx)(GV.c, {}), (0, rF.jsx)(Rb, {}), (0, rF.jsx)(eV, {}), (0, rF.jsx)(eF.i, {
            children: (0, rF.jsx)(PA, {})
          }), (0, rF.jsxs)("div", {
            className: "HotBarRow",
            children: [EF ? (0, rF.jsx)(cL, {}) : (0, rF.jsx)(hL, {}), (0, rF.jsx)(lL, {}), (0, rF.jsx)(vC, {
              position: "hotbar"
            })]
          })]
        })
      })),
      xb = (0, UF.memo)((function(FF) {
        let {
          showChat: LF
        } = FF;
        const {
          clientEscMenuOptions: yF,
          sessionReplayRecording: EF,
          isTouchScreen: VF
        } = (0, QF.k)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, fF.b)();
        const ZF = (0, MF.j)("hideCoordinates"),
          uF = (0, UF.useRef)(null);
        return (0, UF.useLayoutEffect)((() => (0, UZ.S)(uF.current, document.documentElement, UZ.h)), []), Ep(uF), (0, rF.jsxs)(rF.Fragment, {
          children: [(0, rF.jsxs)("div", {
            className: pF()(UZ.u, {
              Touchscreen: VF
            }),
            ref: uF,
            children: [(0, rF.jsx)(rC, {
              logoFace: !0
            }), (0, rF.jsx)(RA, {
              show: yF.showFPS,
              asText: EF
            }), !ZF && yF.showCoordinates && (0, rF.jsx)(fA, {}), !ZF && yF.showChunkCoordinates && (0, rF.jsx)(tA, {}), (0, rF.jsx)(eC, {})]
          }), (0, rF.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, rF.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: LF && (0, rF.jsx)(Dy, {})
            })
          })]
        })
      })),
      Tb = (0, UF.memo)((function() {
        var FF, LF;
        (0, fF.b)();
        const yF = (0, MF.m)("RightInfoText"),
          EF = null !== (FF = null === (LF = (0, MF.j)("survivalOnboarding")) || void 0 === LF ? void 0 : LF.goals) && void 0 !== FF ? FF : null,
          [VF, ZF] = (0, UF.useState)(null);
        (0, CL.v)(VF, ".RightElements");
        const uF = (0, UF.useRef)(null),
          HF = (0, iZ.d)(uF, "y", String(yF.hasText)),
          {
            isTouchScreen: AF
          } = (0, QF.k)(["isTouchScreen"]);
        return yF.hasText || EF ? (0, rF.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, rF.jsxs)("div", {
            ref: ZF,
            className: "RightInfoStack",
            children: [EF && (0, rF.jsx)(DF, {
              goals: EF
            }), (0, rF.jsx)(UC, {
              ref: uF,
              text: yF,
              className: pF()("RightInfoDiv", {
                Scrollable: AF && (HF.before || HF.after)
              }),
              children: (0, rF.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, rF.jsx)(NF.b, {
                  text: yF.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  42819: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => qF
    });
    var EF = yF(70),
      VF = yF(87),
      UF = yF(1302),
      ZF = yF.n(UF),
      pF = yF(15),
      uF = yF(6148),
      HF = yF(22),
      NF = yF(1469),
      rF = yF(42215),
      AF = yF(12889),
      CF = yF(1374),
      JF = yF(4570),
      GF = yF(12847),
      eF = yF(12870),
      bF = yF(42760),
      vF = yF(42320),
      QF = yF(12881),
      MF = yF(4932),
      wF = yF(1669),
      aF = yF(761);
    yF(12910);
    var RF = yF(1343);

    function qF() {
      const {
        t: FF
      } = (0, NF.H)(), {
        userContext: LF
      } = (0, CF.e)(), yF = (0, EF.useMemo)((() => (0, GF.t)((0, JF.y)(LF))), [LF, LF.getOwnedCosmeticPacks(), LF.dailyDrop]), UF = (0, EF.useRef)(yF);
      UF.current = yF;
      const [ZF, qF] = (0, EF.useState)(null), [fF, tF] = (0, EF.useState)(null);
      return (0, EF.useEffect)((() => {
        (0, MF.l)();
        const FF = function() {
          return FF = (0, wF.k)("joinWarm"), LF = aF.e.join_wait_prewarm_v1, "on" === FF ? null : "off" === FF ? "joinWarm=off" : "join_waits" === LF ? null : "control arm";
          var FF, LF
        }();
        if (null !== FF) return void(0, AF.z)(FF);
        const LF = "nearZero" === (0, eF.e)();
        let yF, EF = !1,
          VF = !1,
          ZF = () => {},
          NF = null,
          CF = !1,
          JF = "pending",
          RF = null;
        const gF = () => !EF && (0, rF.g)() && !pF.b.get("isAppSkipped"),
          fF = () => {
            const FF = (0, GF.h)(UF.current),
              LF = FF.join(" ");
            if (null === RF || RF.urls !== LF) {
              const yF = {
                urls: LF,
                decoded: "pending"
              };
              RF = yF, (0, QF.h)(FF, QF.c, {
                lowPriority: !0
              }).then((FF => {
                yF.decoded = FF, PF()
              }))
            }
            return "decoded" === RF.decoded
          },
          XF = () => {
            let FF = !1;
            if (LF) {
              const LF = (0, GF.p)(UF.current),
                EF = LF >= 0 && !(0, MF.p)("emote wheel highlight");
              if (!(0, MF.p)("emote wheel closed") || EF && !CF) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (EF) {
                var yF;
                if (fF()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: LF
                };
                FF = "pending" === (null === (yF = RF) || void 0 === yF ? void 0 : yF.decoded)
              }
            }
            const EF = (0, bF.o)("all");
            if (void 0 !== EF) {
              if ("decoded" === JF) return {
                kind: "line",
                look: (0, MF.c)(bF.l[EF][0]),
                line: EF
              };
              FF = FF || "pending" === JF
            }
            return FF ? "wait" : null
          },
          kF = (FF, LF) => {
            const yF = performance.now(),
              UF = (0, MF.r)(FF.look),
              pF = ZF => {
                NF = null, EF || ("line" === FF.kind ? tF(null) : qF({
                  kr: !1,
                  highlightSlotIdx: null
                })), ZF && UF(), (0, AF.v)(FF.look, ZF ? "drawn" : "cut short as the join's waits closed", performance.now() - yF), LF(), VF = !1
              };
            NF = () => {
              ZF(), pF(!1)
            }, "line" === FF.kind ? tF(FF.line) : (CF = !0, qF({
              kr: !0,
              highlightSlotIdx: FF.highlightSlotIdx
            })), ZF = (0, QF.e)((() => {
              if ("emote wheel highlight" !== FF.look) return pF(!0), void PF();
              const LF = setTimeout((() => {
                pF(!0), PF()
              }), eF.c);
              ZF = () => {
                clearTimeout(LF)
              }
            }))
          };

        function PF() {
          if (VF || !gF()) return;
          const FF = XF();
          if ("wait" !== FF) {
            if (null === FF) return CF = !1, void qF(null);
            VF = !0, ZF = (0, QF.m)(QF.j, (FF => {
              const LF = gF() ? XF() : null;
              if ("wait" === LF || null === LF) return FF(), VF = !1, void PF();
              kF(LF, FF)
            }))
          }
        }
        const nF = () => {
            null !== NF ? NF() : (ZF(), VF = !1)
          },
          IF = () => {
            nF(), CF = !1, qF(null)
          };
        (0, QF.h)(Object.values(vF.d), bF.e, {
          lowPriority: !0
        }).then((FF => {
          JF = FF, PF()
        })), fF();
        const DF = (0, rF.h)((() => {
            clearTimeout(yF), (0, rF.g)() ? PF() : yF = setTimeout((() => {
              (0, rF.g)() || IF()
            }), 0)
          })),
          WF = uF.d.onShownPackChange(MF.l),
          KF = HF.j.subscribe("appManagerUpdated|isAppSkipped", (FF => {
            FF ? IF() : PF()
          }));
        return PF(), () => {
          EF = !0, clearTimeout(yF), DF(), WF(), HF.j.unsubscribe(KF), nF()
        }
      }), []), (0, RF.jsxs)(RF.Fragment, {
        children: [null !== ZF && (0, VF.createPortal)((0, RF.jsx)(gF, {
          slots: yF,
          look: ZF,
          centreLabel: (0, GF.j)(yF, ZF.highlightSlotIdx, FF)
        }), document.body), null !== fF && (0, RF.jsx)(bF.f, {
          index: fF
        })]
      })
    }

    function gF(FF) {
      let {
        slots: LF,
        look: yF,
        centreLabel: VF
      } = FF;
      const UF = (0, EF.useRef)(null);
      return (0, EF.useLayoutEffect)((() => {
        var FF;
        null === (FF = UF.current) || void 0 === FF || FF.toggleAttribute("inert", !0)
      }), []), (0, RF.jsx)("div", {
        ref: UF,
        className: ZF()((0, GF.m)({
          closed: !0,
          closedDrawing: yF.kr,
          closedHighlight: null !== yF.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, RF.jsx)(GF.e, {
          slots: LF,
          highlightedSlotIdx: yF.highlightSlotIdx,
          centreLabel: VF
        })
      })
    }
  },
  42806: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => hF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(727),
      pF = yF(9487),
      uF = yF(2687),
      HF = yF(2689),
      NF = yF(1469),
      rF = yF(4380),
      AF = yF(42808),
      CF = yF(2823),
      JF = yF(104),
      GF = yF(22),
      eF = yF(42280),
      bF = yF(681),
      vF = yF(419),
      QF = yF(430),
      MF = yF(1533),
      wF = yF(2819);

    function aF(FF, LF) {
      var yF;
      let {
        name: EF,
        ranks: VF,
        cosmetics: UF
      } = FF;
      const ZF = (null !== (yF = null === LF || void 0 === LF ? void 0 : LF.tags) && void 0 !== yF ? yF : []).flatMap((FF => 0 === FF.length ? FF : [...FF, String.fromCharCode(8198)])),
        pF = (null === UF || void 0 === UF ? void 0 : UF.nameColour) === bF.b || null === UF || void 0 === UF ? void 0 : UF.nameColour;
      return [...ZF, ...(0, vF.l)(VF, EF, pF)]
    }
    var RF = yF(42282),
      qF = yF(5555),
      gF = yF(4897),
      fF = yF(4892),
      tF = yF(4918),
      XF = yF(4166),
      kF = yF(6549),
      PF = yF(2597),
      nF = yF(1343);
    const IF = (0, EF.memo)((function(FF) {
      let {
        playerId: LF,
        player: yF,
        row: VF,
        columnKeys: ZF,
        inTeamTable: pF,
        isOtherPlayer: uF,
        isFriend: HF,
        hiddenNames: NF
      } = FF;
      const rF = (0, EF.useRef)(null),
        {
          name: AF,
          cosmetics: bF
        } = yF,
        vF = (0, qF.m)(uF, AF, NF),
        QF = pF ? null : null === VF || void 0 === VF ? void 0 : VF.colour,
        MF = (0, EF.useMemo)((() => (0, CF.e)(QF, (FF => CSS.supports("color", FF)))), [QF]);
      ! function(FF, LF, yF) {
        (0, EF.useLayoutEffect)((() => {
          const yF = FF.current;
          if (!LF || !yF) return;
          const EF = [...yF.querySelectorAll(".LobbyLeaderboardValueBg")],
            VF = EF.map((FF => FF.parentElement)),
            UF = () => {
              const FF = yF.offsetWidth,
                LF = VF.map((FF => FF.offsetLeft + FF.clientLeft));
              EF.forEach(((yF, EF) => {
                yF.style.backgroundSize = `${FF}px 100%`, yF.style.backgroundPosition = LF[0] - LF[EF] + "px 0"
              }))
            };
          UF();
          const ZF = new ResizeObserver(UF);
          for (const FF of VF) ZF.observe(FF);
          return () => {
            ZF.disconnect();
            for (const FF of EF) FF.style.backgroundSize = "", FF.style.backgroundPosition = ""
          }
        }), [FF, LF, yF])
      }(rF, MF.backgroundImage, ZF);
      const wF = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            GF.j.Hr("OpenReportMenu", {
              playerEId: LF,
              playerName: AF,
              xN: null,
              serverChatMsgId: null
            })
          }
        },
        IF = (0, tF.c)(rF, (() => {
          var FF;
          return {
            ...(0, qF.i)(LF, AF),
            showLocation: !1,
            status: null,
            extraActions: [wF],
            moderationActions: null === AF ? [] : (0, RF.b)(AF),
            friendRequestSource: "leaderboard",
            anchor: null !== (FF = rF.current.querySelector(".PlayerPfpAndName")) && void 0 !== FF ? FF : rF.current
          }
        }), [LF, AF], vF);
      return (0, nF.jsxs)("tr", {
        ref: rF,
        className: UF()({
          LobbyLeaderboardOwnRow: !uF
        }),
        "data-pad-focusable": vF || void 0,
        "data-pad-key": `player:${LF}`,
        [fF.f]: vF || void 0,
        onClick: vF ? IF.toggle : void 0,
        onContextMenu: vF ? FF => {
          IF.openOnContextMenu(FF, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: vF ? FF => {
          (0, gF.b)(FF, (() => (0, qF.i)(LF, AF).playerSocialPreview))
        } : void 0,
        children: [ZF.map((FF => {
          var LF, EF;
          return (0, nF.jsxs)("td", {
            className: UF()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === FF,
              LobbyLeaderboardValueHighlighted: !uF && ("name" === FF || !!QF)
            }),
            children: [(0, nF.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === FF && (0, nF.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [bF && (0, nF.jsx)(XF.b, {
                  cosmetics: bF
                }), (0, nF.jsx)(PF.b, {
                  text: aF(yF, VF),
                  friendBadgeFor: HF ? AF : void 0
                })]
              }), "name" !== FF && (0, nF.jsx)(PF.b, {
                text: null !== (LF = null === VF || void 0 === VF || null === (EF = VF.values) || void 0 === EF ? void 0 : EF[FF]) && void 0 !== LF ? LF : ""
              })]
            }), (0, nF.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: MF
            })]
          }, FF)
        })), uF && !vF && (0, nF.jsx)(eF.c, {
          triggerElementRef: rF,
          options: [{
            icon: wF.icon,
            text: wF.text,
            onPointerDown: wF.onClick
          }, ...null === AF || JF.featureFlags.useSocialFeatures ? [] : (0, kF.e)(null, AF)]
        })]
      })
    }));
    var DF = yF(42816),
      WF = yF(7897),
      KF = yF(1368),
      cF = yF(1078);

    function mF(FF) {
      return function(FF, LF) {
        return Math.round(FF / Math.max(1.35 * LF, 11))
      }(FF, (0, rF.O)(document))
    }
    const hF = (0, EF.memo)((function(FF) {
      let {
        fillsPage: LF = !1,
        teamColumns: yF = null
      } = FF;
      const {
        t: VF
      } = (0, NF.H)(), rF = (0, DF.b)(), CF = (0, uF.i)("players"), JF = (0, uF.i)("lobbyLeaderboardRows"), GF = (0, uF.i)("hiddenPlayerNames"), eF = (0, cF.l)(mF), vF = (0, KF.w)() && null !== yF, RF = (0, EF.useRef)(new Map), qF = (0, EF.useRef)(1), [, gF] = (0, EF.useReducer)((FF => FF + 1), 0);
      (0, EF.useEffect)((() => (0, HF.e)(gF)), []);
      const fF = (0, EF.useMemo)((() => yF ? ["name", ...yF] : Object.keys(null !== rF && void 0 !== rF ? rF : {}).filter((FF => !0 !== rF[FF].hidden))), [rF, yF]);
      if (!rF) return null;
      const tF = Object.keys(rF);
      tF.sort(((FF, LF) => rF[FF].sortPriority - rF[LF].sortPriority));
      const XF = [...CF.ids];
      XF.sort(((FF, LF) => {
        var yF, EF;
        const VF = null === (yF = JF[FF]) || void 0 === yF ? void 0 : yF.values,
          UF = null === (EF = JF[LF]) || void 0 === EF ? void 0 : EF.values;
        if (!VF || !UF) return 0;
        for (const ZF of tF) {
          const FF = VF[ZF],
            LF = UF[ZF];
          let yF = 0;
          if ("string" == typeof FF && "string" == typeof LF ? yF = FF.localeCompare(LF) : "number" == typeof FF && "number" == typeof LF ? yF = FF - LF : "number" == typeof FF && "string" == typeof LF ? yF = 1 : "string" == typeof FF && "number" == typeof LF && (yF = -1), yF) return yF * ("ascending" === rF[ZF].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const kF = FF => {
        var LF, yF;
        return null === (LF = JF[FF]) || void 0 === LF || null === (yF = LF.values) || void 0 === yF ? void 0 : yF[ZF.G.team]
      };
      let hF, zF = [XF];
      if (LF) {
        const FF = FF => {
            const LF = "object" === typeof FF ? [FF].flat() : [String(FF)];
            return function(FF, LF) {
              let yF = .65 * Math.max(...FF.split("\n").map((FF => FF.length)));
              for (const VF of LF)
                if ("object" === typeof VF && "icon" in VF) yF += 1.8;
                else if ("object" === typeof VF && "entityName" in VF) {
                var EF;
                yF += 1.35 * (null !== (EF = VF.ranks) && void 0 !== EF ? EF : []).filter((FF => bF.g[FF].visible)).length
              } else(0, QF.Jb)(VF) && (yF += (0, wF.v)(VF, 16).width / 16 + .7);
              return yF
            }((0, AF.c)(VF, LF, GF), LF)
          },
          LF = fF.reduce(((LF, yF) => {
            var EF, VF;
            const UF = XF.map((LF => {
                var EF, VF, UF;
                return FF("name" === yF ? aF(CF.byId[LF], JF[LF]) : null !== (EF = null === (VF = JF[LF]) || void 0 === VF || null === (UF = VF.values) || void 0 === UF ? void 0 : UF[yF]) && void 0 !== EF ? EF : "")
              })),
              ZF = Math.max(null !== (EF = RF.current.get(yF)) && void 0 !== EF ? EF : 0, FF(null !== (VF = rF[yF].displayName) && void 0 !== VF ? VF : ""), ...UF);
            return RF.current.set(yF, ZF), LF + function(FF, LF) {
              return ("name" === FF ? Math.min(2 + Math.max(LF, .65 * MF.j), 32) : Math.min(LF, 24)) + 1
            }(yF, ZF)
          }), 0);
        yF ? zF = function(FF, LF, yF) {
          const EF = new Map;
          for (const UF of FF) {
            var VF;
            const FF = LF(UF);
            EF.set(FF, [...null !== (VF = EF.get(FF)) && void 0 !== VF ? VF : [], UF])
          }
          return [...EF.values()].sort(((FF, LF) => Number(LF.includes(yF)) - Number(FF.includes(yF))))
        }(XF, kF, CF.localId) : (zF = function(FF, LF, yF, EF) {
          const VF = Math.min(EF, Math.round(FF.length / 5)),
            UF = Math.max(VF, Math.round(FF.length / 7)),
            ZF = Math.max(1, Math.min(UF, Math.floor(yF / LF)));
          return Array.from({
            length: ZF
          }, ((LF, yF) => FF.slice(Math.ceil(yF * FF.length / ZF), Math.ceil((yF + 1) * FF.length / ZF))))
        }(XF, LF, eF, qF.current), qF.current = zF.length);
        const EF = zF.map((FF => FF.length));
        hF = {
          "--rows": Math.max(1, vF ? XF.length : Math.max(...EF)),
          "--headings": vF ? zF.length : 1,
          "--tablesEms": (vF ? 1 : zF.length) * LF
        }
      }
      const BF = FF => {
          var LF;
          const yF = FF.includes(CF.localId),
            EF = FF.length,
            UF = 1 === EF ? VF("lobbyManage:playerCountOne") : VF("lobbyManage:playerCount", {
              count: String(EF)
            });
          return (0, nF.jsxs)(nF.Fragment, {
            children: [(0, nF.jsx)("b", {
              children: (0, nF.jsx)(PF.b, {
                text: null !== (LF = kF(FF[0])) && void 0 !== LF ? LF : ""
              })
            }), yF && VF("lobbyManage:yourTeam"), yF && !vF && " \u2022 ", !(yF && vF) && UF]
          })
        },
        oF = FF => fF.map((LF => {
          var EF;
          const VF = null !== yF && "name" === LF;
          return {
            key: LF,
            header: (0, nF.jsxs)("div", {
              className: UF()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === LF
              }),
              children: [VF && BF(FF), !VF && (0, nF.jsx)(PF.b, {
                text: null !== (EF = rF[LF].displayName) && void 0 !== EF ? EF : ""
              })]
            })
          }
        })),
        sF = pF.b.lobbyLeaderboardInfo.name.displayName,
        SF = !yF && 1 === fF.length && rF[fF[0]].displayName === sF;
      return (0, nF.jsx)("div", {
        className: UF()("LobbyLeaderboard", {
          FillsPage: LF,
          NoHeadings: SF,
          ByTeam: yF,
          Stacked: vF
        }),
        children: (0, nF.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: hF,
          children: zF.map(((FF, LF) => {
            var EF;
            return (0, nF.jsx)(WF.d, {
              columns: oF(FF),
              style: yF ? {
                "--team": null === (EF = JF[FF[0]]) || void 0 === EF ? void 0 : EF.colour
              } : void 0,
              rows: FF,
              getRowKey: FF => FF,
              renderRow: FF => {
                const LF = CF.byId[FF];
                return (0, nF.jsx)(IF, {
                  playerId: FF,
                  player: LF,
                  row: JF[FF],
                  columnKeys: fF,
                  inTeamTable: null !== yF,
                  isOtherPlayer: FF !== CF.localId,
                  isFriend: (0, HF.i)(LF.name, GF),
                  hiddenNames: GF
                })
              }
            }, LF)
          }))
        })
      })
    }))
  },
  42808: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      g: () => ZF
    });
    var EF = yF(439),
      VF = yF(1469);

    function UF(FF, LF, yF) {
      return LF.map((LF => {
        if ("string" === typeof LF) return LF;
        const EF = "str" in LF ? LF.str : LF;
        return "string" === typeof EF ? EF : "entityName" in EF ? EF.entityName : "translationKey" in EF ? FF(EF.translationKey, (0, VF.r)(EF.params, yF)) : ""
      })).join("")
    }

    function ZF(FF, LF, yF, UF, ZF) {
      return ZF - UF < 6e4 ? FF(`${yF}JustNow`) : FF(yF, {
        time: (0, EF.T)((0, VF.q)(LF, yF), UF, ZF)
      })
    }
  },
  42736: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => wF,
      g: () => MF
    });
    var EF = yF(3918),
      VF = yF(1920),
      UF = yF(70),
      ZF = yF(42738),
      pF = yF(3891),
      uF = yF(1591),
      HF = yF(2639),
      NF = yF(2597),
      rF = yF(1936),
      AF = yF(1469),
      CF = yF(42747),
      JF = yF(1302),
      GF = yF.n(JF),
      eF = yF(1750),
      bF = yF(1824),
      vF = yF(1563),
      QF = yF(1343);
    const MF = "SleepingOverlay";

    function wF() {
      const {
        t: FF
      } = (0, AF.H)(), [LF, yF] = (0, UF.useState)(!1), [JF, wF] = (0, UF.useState)(null), [RF, qF] = (0, UF.useState)(1), [gF, fF] = (0, UF.useState)(!1), [tF, XF] = (0, UF.useState)(!1), kF = (0, UF.useRef)(0), PF = (0, UF.useRef)(!1), nF = (0, UF.useRef)(!1), IF = (0, UF.useRef)(), DF = (0, UF.useRef)(null);

      function WF() {
        const FF = null !== JF && void 0 !== JF ? JF : "Rested Speed";
        HF.gameBridge.send("wakeUp", tF ? FF : null), DF.current = null, yF(!1), wF(null), qF(1), fF(!1), XF(!1)
      }

      function KF() {
        return !gF && (WF(), !0)
      }
      return (0, VF.f)("PlayerPhysicsTypeUpdate", (FF => {
        FF !== DF.current && (DF.current = FF, FF === ZF.n.SLEEPING ? (nF.current || (kF.current = HF.gameBridge.lookup("cameraZoom", null), nF.current = !0), PF.current = !0, HF.gameBridge.send("setCameraZoom", 3), yF(!0), qF(function() {
          for (const FF of HF.gameBridge.lookup("blocksStandingOn", null)) {
            if (CF.e.leafBeds.includes(FF)) return console.log(`Found leaf bed: ${FF}`), 1;
            if (CF.e.woolBeds.includes(FF)) return console.log(`Found woold bed: ${FF}`), 2;
            if (CF.e.strongBeds.includes(FF)) return console.log(`Found strong bed ${FF}`), 3
          }
          return 1
        }())) : (nF.current = !1, yF(!1), wF(null), qF(1)))
      })), (0, UF.useEffect)((() => () => {
        (0, uF.v)(MF)
      }), []), (0, UF.useEffect)((() => {
        LF ? (0, uF.x)(MF) : ((0, uF.v)(MF), PF.current && (HF.gameBridge.send("setCameraZoom", kF.current), PF.current = !1))
      }), [LF]), (0, vF.p)("overlay", IF, KF, LF), (0, QF.jsx)(EF.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: LF,
        timeout: 300,
        nodeRef: IF,
        unmountOnExit: !0,
        children: (0, QF.jsx)("div", {
          ref: IF,
          onClick: FF => {
            KF() && FF.stopPropagation()
          },
          children: (0, QF.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, QF.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: pF.g.map((LF => (0, QF.jsxs)(aF, {
                restedEffect: LF,
                jp: JF,
                setChosenRestedEffect: wF,
                children: [(0, QF.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, QF.jsx)(NF.b, {
                    text: [{
                      icon: LF
                    }]
                  }), pF.d[LF].shortName]
                }), (0, QF.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: FF(pF.d[LF].description, {
                    time: pF.d[LF].effectLevelDurations[RF] / 6e4
                  })
                })]
              }, LF)))
            }), (0, QF.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, QF.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, QF.jsxs)(rF.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: FF => {
                  tF ? WF() : (fF(!0), (0, eF.kb)((() => {
                    fF(!1), XF(!0)
                  }), !0)), FF.stopPropagation()
                },
                loading: gF,
                children: [!tF && (0, QF.jsxs)(QF.Fragment, {
                  children: [(0, QF.jsx)(bF.b, {
                    name: "film"
                  }), " ", FF("classicGame:watchAdToGetRestedPerk")]
                }), tF && FF("classicGame:wakeUp")]
              }), (0, QF.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, QF.jsx)("div", {
                  className: GF()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === RF
                  }),
                  children: (0, QF.jsx)(NF.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, QF.jsx)("div", {
                  className: GF()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === RF
                  }),
                  children: (0, QF.jsx)(NF.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, QF.jsx)("div", {
                  className: GF()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === RF
                  }),
                  children: (0, QF.jsx)(NF.b, {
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
    const aF = (0, UF.memo)((function(FF) {
      let {
        children: LF,
        restedEffect: yF,
        jp: EF,
        setChosenRestedEffect: VF
      } = FF;
      return yF === EF ? (0, QF.jsx)(rF.i, {
        onClick: FF => {
          FF.stopPropagation()
        },
        children: LF
      }) : (0, QF.jsx)(rF.e, {
        onClick: FF => {
          VF(yF), FF.stopPropagation()
        },
        children: LF
      })
    }))
  },
  42433: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => GF,
      f: () => JF,
      g: () => QF,
      j: () => bF,
      l: () => vF,
      n: () => eF,
      o: () => CF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(42425),
      pF = yF(22),
      uF = yF(4200),
      HF = yF(1555),
      NF = yF(6391),
      rF = yF(42435),
      AF = yF(1343);

    function CF(FF, LF) {
      const yF = (0, EF.useRef)(null);
      return (0, EF.useLayoutEffect)((() => (ZF.g.set(FF, yF.current, LF), () => {
        ZF.g.set(FF, null)
      })), [FF, LF]), yF
    }
    const JF = {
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
      GF = (0, EF.forwardRef)((function(FF, LF) {
        let {
          slot: yF,
          canvasZone: VF = !1,
          lit: ZF = !1,
          label: uF,
          className: HF,
          children: rF,
          ...CF
        } = FF;
        return (0, EF.useEffect)((() => (pF.j.Hr(NF.c), NF.s)), []), (0, AF.jsx)("div", {
          ref: LF,
          className: UF()("TouchKeyHit", `TouchSlot${yF}`, HF, {
            CanvasZone: VF
          }),
          ...CF,
          children: (0, AF.jsxs)("div", {
            className: UF()("TouchKey", {
              Lit: ZF,
              Labelled: void 0 !== uF
            }),
            children: [rF, void 0 !== uF && (0, AF.jsx)("span", {
              className: "TouchKeyLabel",
              children: uF
            })]
          })
        })
      }));

    function eF(FF, LF) {
      (0, EF.useEffect)((() => () => {
        LF.current && (LF.current = !1, (0, uF.v)(FF, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function bF(FF) {
      const LF = LF => yF => {
        (0, HF.h)(yF.currentTarget, LF), FF(LF, yF.nativeEvent)
      };
      return {
        onPointerDown: LF(!0),
        onPointerUp: LF(!1),
        onPointerCancel: LF(!1)
      }
    }

    function vF(FF, LF) {
      const yF = (0, EF.useRef)(!1);
      eF(FF, yF);
      const VF = (0, EF.useRef)(null),
        UF = (LF, EF) => {
          LF && yF.current && (0, uF.v)(FF, !1, EF), yF.current = LF, (0, uF.v)(FF, LF, EF)
        },
        ZF = () => {
          yF.current && (VF.current && (0, HF.h)(VF.current, !1), UF(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, EF.useEffect)((() => {
        LF || ZF()
      }), [LF]);
      const pF = (0, rF.b)(ZF, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: VF,
        handlers: {
          ...pF,
          ...bF(UF)
        }
      }
    }

    function QF(FF, LF) {
      return FF.filter((FF => null !== FF)).slice(0, LF.length).map(((FF, yF) => {
        const VF = LF[yF];
        return (0, AF.jsx)(EF.Fragment, {
          children: FF.render(VF)
        }, `${FF.id}:${VF}`)
      }))
    }
  },
  42261: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      d: () => pF,
      g: () => HF
    });
    var EF = yF(70);
    const VF = new Set,
      UF = new Set;

    function ZF() {
      for (const FF of UF) FF()
    }

    function pF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, EF.useEffect)((() => FF ? function() {
        const FF = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return VF.add(FF), ZF(), () => {
          VF.delete(FF) && ZF()
        }
      }(LF) : void 0), [FF, LF]), (0, EF.useEffect)((() => {
        FF && ZF()
      }), [FF, yF])
    }

    function uF() {
      const FF = [];
      for (const {
          element: yF
        }
        of VF) {
        var LF;
        if (null === yF) return {
          anywhere: !0,
          boxes: []
        };
        const EF = null === (LF = yF.current) || void 0 === LF ? void 0 : LF.getBoundingClientRect();
        EF && EF.width > 0 && FF.push(EF)
      }
      return {
        anywhere: !1,
        boxes: FF
      }
    }

    function HF(FF) {
      return UF.add(FF), () => {
        UF.delete(FF)
      }
    }
  },
  42502: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    var EF = yF(12761),
      VF = yF(2687),
      UF = yF(1920);

    function ZF(FF) {
      (0, VF.c)("shotDamageToShow", FF);
      const LF = (0, EF.i)(FF);
      (0, UF.f)("yourAttackHit", LF), (0, UF.f)("localGunHitmarker", FF), (0, UF.f)("damagedByOtherPlayer", LF)
    }
  },
  42435: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF
    });
    var EF = yF(70);
    const VF = new Set;

    function UF(FF) {
      const LF = new Set(Array.from(FF.touches, (FF => FF.identifier)));
      for (const yF of VF) {
        for (const FF of yF.ids) LF.has(FF) || yF.ids.delete(FF);
        if (0 === yF.ids.size) {
          VF.delete(yF);
          yF.pressesOnPointerDown && "touchstart" === FF.type && Array.from(FF.changedTouches).some((FF => FF.target instanceof Node && yF.element.contains(FF.target))) || yF.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const pF of ["touchstart", "touchmove"]) window.addEventListener(pF, UF, {
        capture: !0,
        passive: !0
      });

    function ZF(FF) {
      let {
        pressesOnPointerDown: LF = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const yF = (0, EF.useRef)(FF);
      yF.current = FF;
      const UF = (0, EF.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: LF,
        release: () => {
          yF.current()
        }
      });
      (0, EF.useEffect)((() => {
        const FF = UF.current;
        return () => {
          VF.delete(FF), FF.ids.clear()
        }
      }), []);
      const ZF = FF => {
        const LF = UF.current;
        for (const yF of Array.from(FF.changedTouches)) LF.ids.delete(yF.identifier);
        0 === LF.ids.size && VF.delete(LF)
      };
      return {
        onTouchStart: FF => {
          const LF = UF.current;
          LF.element = FF.currentTarget;
          for (const yF of Array.from(FF.changedTouches)) yF.target instanceof Node && FF.currentTarget.contains(yF.target) && LF.ids.add(yF.identifier);
          LF.ids.size > 0 && VF.add(LF)
        },
        onTouchEnd: ZF,
        onTouchCancel: ZF
      }
    }
  },
  42546: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(2289),
      pF = yF(1936),
      uF = yF(1945),
      HF = yF(1824),
      NF = yF(1343);

    function rF(FF) {
      let {
        label: LF,
        icon: yF,
        placeholder: VF,
        onSubmit: rF
      } = FF;
      const AF = (0, EF.useRef)(null),
        [CF, JF] = (0, EF.useState)(""),
        [GF, eF] = (0, EF.useState)("Enter"),
        [bF, vF] = (0, EF.useState)(null);
      (0, EF.useEffect)((() => {
        if ("Success" !== GF && "Error" !== GF) return;
        const FF = setTimeout((() => {
          "Success" === GF && AF.current && (AF.current.value = "", JF("")), eF("Enter")
        }), "Success" === GF ? 1e3 : 4e3);
        return () => {
          clearTimeout(FF)
        }
      }), [GF]);
      const QF = () => {
        const FF = CF.trim();
        "" !== FF && "Enter" === GF && (eF("Loading"), rF(FF).then((FF => {
          AF.current && ("error" in FF ? null === FF.error ? eF("Enter") : (vF(FF.error), eF("Error")) : eF("Success"))
        })))
      };
      return (0, NF.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: FF => {
          FF.target === AF.current && "Escape" !== FF.key && FF.stopPropagation()
        },
        children: [(0, NF.jsxs)("div", {
          className: UF()("AddFriendBodyOverlay", `AddFriendBodyOverlay${GF}`),
          children: ["Loading" === GF && (0, NF.jsx)(uF.c, {}), "Success" === GF && (0, NF.jsx)(HF.b, {
            name: "check"
          }), "Error" === GF && bF]
        }), (0, NF.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, NF.jsx)(ZF.e, {
            className: "PlayerSearchInput",
            domRef: AF,
            maxLength: 32,
            placeholderText: VF,
            ariaLabel: VF,
            stopPropagation: !1,
            onValueChange: FF => {
              JF(FF)
            },
            onEnter: QF
          }), (0, NF.jsxs)(pF.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== GF || "" === CF.trim(),
            onClick: QF,
            children: [(0, NF.jsx)(HF.b, {
              name: yF
            }), " ", LF]
          })]
        })]
      })
    }
  },
  42534: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => rF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1469),
      pF = yF(1824),
      uF = yF(1343);
    const HF = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      NF = ["unlisted", "public", "whitelist", "private"];

    function rF(FF) {
      let {
        visibility: LF,
        onPick: yF
      } = FF;
      const {
        t: VF
      } = (0, ZF.H)(), rF = (0, EF.useRef)([]);
      return (0, uF.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": VF("worldSocial:whoCanJoin"),
        children: NF.map(((FF, EF) => {
          const ZF = FF === LF;
          return (0, uF.jsxs)("button", {
            ref: FF => {
              rF.current[EF] = FF
            },
            type: "button",
            className: UF()("WorldSocialTile", {
              WorldSocialTileSelected: ZF
            }),
            "aria-pressed": ZF,
            tabIndex: ZF ? 0 : -1,
            onKeyDown: FF => {
              ((FF, LF) => {
                const yF = "ArrowRight" === FF.key || "ArrowDown" === FF.key ? 1 : "ArrowLeft" === FF.key || "ArrowUp" === FF.key ? -1 : 0;
                var EF;
                0 !== yF && (FF.preventDefault(), null === (EF = rF.current[(LF + yF + NF.length) % NF.length]) || void 0 === EF || EF.focus())
              })(FF, EF)
            },
            onClick: () => {
              yF(FF)
            },
            children: [(0, uF.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, uF.jsx)(pF.b, {
                name: HF[FF]
              })
            }), (0, uF.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, uF.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: VF(`worldSocial:${FF}`)
              }), (0, uF.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: VF(`worldSocial:${FF}Description`)
              })]
            })]
          }, FF)
        }))
      })
    }
  },
  42541: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF
    });
    var EF = yF(1469),
      VF = yF(5392),
      UF = yF(6751),
      ZF = yF(1343);

    function pF(FF) {
      let {
        Kr: LF,
        children: yF,
        ...pF
      } = FF;
      const {
        t: uF
      } = (0, EF.H)();
      return (0, ZF.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          LF.onChange(!LF.on)
        },
        children: (0, ZF.jsx)(VF.g, {
          ...pF,
          opensProfileCard: !1,
          children: (0, ZF.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: FF => {
              FF.stopPropagation()
            },
            children: [yF, (0, ZF.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, ZF.jsx)(UF.e, {
                checked: LF.on,
                disabled: !1,
                ariaLabel: uF("worldSocial:letJoin", {
                  playerName: pF.playerSocialPreview.name
                }),
                onChange: FF => {
                  LF.onChange(FF.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42531: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => vF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1469),
      pF = yF(2194),
      uF = yF(104),
      HF = yF(15),
      NF = yF(1965),
      rF = yF(5446),
      AF = yF(6666),
      CF = yF(39152),
      JF = yF(1936),
      GF = yF(1824),
      eF = yF(1546),
      bF = yF(1343);

    function vF(FF) {
      let {
        worldCode: LF,
        message: yF,
        discordInvite: VF,
        pending: vF
      } = FF;
      const {
        t: QF
      } = (0, ZF.H)(), {
        isTouchScreen: MF
      } = (0, HF.k)(["isTouchScreen"]), [wF] = (0, EF.useState)(MF), aF = uF.featureFlags.canUseInviteLinks || (0, rF.b)(), RF = (0, CF.g)(aF && null === yF), [qF, gF] = (0, rF.n)(), fF = (0, EF.useRef)(null);
      if (null !== yF) return (0, bF.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, bF.jsx)(GF.b, {
          name: "lock"
        }), (0, bF.jsx)("span", {
          children: yF
        })]
      });
      const tF = aF ? RF : LF,
        XF = wF && aF && (0, rF.f)(),
        kF = FF => {
          null !== tF && (0, rF.j)(tF, {
            useShareSheet: FF,
            shareText: QF("socialBar:worldLinkShareText"),
            onOutcome: FF => {
              if ((0, NF.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== FF || aF ? FF : "code"
                }), "copied" === FF) gF();
              else if ("failed" === FF) {
                var LF;
                null === (LF = fF.current) || void 0 === LF || LF.focus(), pF.g.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, bF.jsxs)("div", {
        className: UF()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: XF
        }),
        children: [!aF && (0, bF.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: QF("worldSocial:worldCode")
        }), (0, bF.jsx)(eF.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: fF,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== tF && void 0 !== tF ? tF : "",
          "aria-label": QF(aF ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: FF => {
            FF.currentTarget.select()
          }
        }), (0, bF.jsxs)(JF.d, {
          className: "WorldSocialCopy",
          disabled: vF || null === tF,
          onClick: () => {
            kF(!1)
          },
          children: [(0, bF.jsx)(GF.b, {
            name: qF ? "check" : "copy"
          }), " ", QF(qF ? "general:copied" : "general:copy")]
        }), VF && (0, bF.jsxs)(JF.d, {
          className: "WorldSocialCopy",
          disabled: vF,
          onClick: AF.openDiscordInvite,
          children: [(0, bF.jsx)(GF.b, {
            name: "user-plus"
          }), " ", QF("general:invite")]
        }), XF && (0, bF.jsxs)(JF.d, {
          className: "WorldSocialShare",
          disabled: vF || null === tF,
          onClick: () => {
            kF(!0)
          },
          children: [(0, bF.jsx)(GF.b, {
            name: "up-from-bracket"
          }), " ", QF("worldSocial:share")]
        })]
      })
    }
  },
  42537: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => CF,
      g: () => AF,
      h: () => rF
    });
    var EF = yF(681),
      VF = yF(1469),
      UF = yF(2184),
      ZF = yF(5392),
      pF = yF(4887),
      uF = yF(1936),
      HF = yF(42541),
      NF = yF(1343);

    function rF(FF, LF) {
      var yF;
      return {
        isError: !1,
        name: FF,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== LF && void 0 !== LF ? LF : {},
        nameColour: null !== (yF = null === LF || void 0 === LF ? void 0 : LF.nameColour) && void 0 !== yF ? yF : EF.b,
        location: {
          status: "offline"
        }
      }
    }

    function AF(FF) {
      let {
        player: LF,
        isFriend: yF = !1,
        status: EF,
        showLocation: uF = void 0 === EF,
        Kr: rF,
        onSendFriendRequest: AF,
        actions: CF,
        zIndex: JF
      } = FF;
      const {
        t: GF
      } = (0, VF.H)();
      let eF = EF;
      null !== rF && void 0 !== rF && rF.on && (eF = (0, NF.jsxs)(NF.Fragment, {
        children: [null !== EF && void 0 !== EF ? EF : (0, NF.jsx)(pF.e, {
          socialPreview: LF
        }), (0, NF.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", GF("worldSocial:canJoin")]
        })]
      }));
      const bF = {
        playerSocialPreview: LF,
        isFriend: yF,
        hideFriendBadge: !0,
        onFriendRemoved: yF ? FF => {
          UF.e.removeFriendFromState(FF)
        } : void 0,
        status: eF,
        showLocation: uF,
        onSendFriendRequest: AF,
        zIndex: JF
      };
      return rF ? (0, NF.jsx)(HF.d, {
        ...bF,
        Kr: rF,
        children: CF
      }) : (0, NF.jsx)(ZF.g, {
        ...bF,
        opensProfileCard: !1,
        children: CF || void 0
      })
    }

    function CF(FF) {
      let {
        row: LF,
        Kr: yF,
        canInvite: EF,
        pending: UF,
        invited: ZF,
        onInvite: pF,
        zIndex: HF
      } = FF;
      const {
        t: rF
      } = (0, VF.H)(), CF = "online" === LF.place ? uF.d : uF.e;
      return (0, NF.jsx)(AF, {
        player: LF.friend,
        isFriend: !0,
        status: "here" === LF.place ? rF("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Kr: yF,
        zIndex: HF,
        actions: EF && (0, NF.jsx)(CF, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: UF || ZF,
          onClick: pF,
          ariaLabel: `${rF("worldSocial:invite")} ${LF.friend.name}`,
          children: rF(ZF ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42518: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => NF,
      g: () => uF,
      j: () => CF
    });
    var EF = yF(70),
      VF = yF(3086),
      UF = yF(2669),
      ZF = yF(1379),
      pF = yF(2194);

    function uF(FF) {
      const LF = {
        lobbyName: FF,
        answer: null,
        response: VF.e.getSocialSettings(FF)
      };
      return LF.response.then((FF => {
        LF.answer = FF
      })), LF
    }
    const HF = new Map;

    function NF(FF) {
      HF.set(FF.lobbyName, FF)
    }
    const rF = new Map;

    function AF() {
      var FF, LF;
      return null !== (FF = null === (LF = ZF.userContextManager.peekCurrentUserContextOwner()) || void 0 === LF ? void 0 : LF.whamm) && void 0 !== FF ? FF : null
    }

    function CF(FF) {
      const [LF] = (0, EF.useState)((() => function(FF) {
        var LF;
        const yF = null !== (LF = HF.get(FF)) && void 0 !== LF ? LF : null;
        return null !== yF && void 0 !== yF && yF.answer && "error" in yF.answer ? null : yF
      }(FF))), [yF] = (0, EF.useState)((() => function(FF, LF) {
        if (null !== LF && void 0 !== LF && LF.answer && "settings" in LF.answer) return {
          settings: LF.answer.settings,
          cached: !1
        };
        const yF = function(FF) {
          var LF;
          if (!FF) return null;
          const yF = "owner" === FF.you.role || "coOwner" === FF.you.role;
          return {
            visibility: FF.visibility,
            canManage: yF,
            whitelist: yF ? [...null !== (LF = FF.whitelist) && void 0 !== LF ? LF : []] : []
          }
        }(UF.c.get("lobbyManage"));
        if (yF) return {
          settings: yF,
          cached: !1
        };
        const EF = rF.get(FF),
          VF = AF(),
          ZF = EF && null !== VF && EF.account === VF && !EF.settings.canManage ? EF.settings : null;
        return {
          settings: ZF,
          cached: null !== ZF
        }
      }(FF, LF))), [ZF, uF] = (0, EF.useState)(yF.settings), [NF, CF] = (0, EF.useState)(null === yF.settings || yF.cached), [JF, GF] = (0, EF.useState)(!0), eF = (0, EF.useRef)(ZF);
      eF.current = ZF;
      const bF = (0, EF.useRef)(yF.cached),
        vF = (0, EF.useRef)(0),
        QF = (0, EF.useRef)(0),
        MF = (0, EF.useRef)(!1),
        wF = (0, EF.useRef)(!0),
        aF = (0, EF.useCallback)(((LF, yF) => {
          bF.current = !1, null !== yF && yF === AF() && rF.set(FF, {
            account: yF,
            settings: LF
          })
        }), [FF]),
        RF = (0, EF.useCallback)((async LF => {
          const yF = ++vF.current,
            EF = AF(),
            UF = await (null !== LF && void 0 !== LF ? LF : VF.e.getSocialSettings(FF));
          wF.current && yF === vF.current && (GF(!1), CF(!1), "error" in UF ? bF.current && (bF.current = !1, rF.delete(FF), eF.current = null, uF(null)) : (aF(UF.settings, EF), uF(UF.settings)))
        }), [FF, aF]),
        qF = (0, EF.useCallback)((() => {
          GF(!0), RF()
        }), [RF]),
        gF = (0, EF.useCallback)((() => {
          QF.current > 0 ? MF.current = !0 : RF()
        }), [RF]);
      (0, EF.useEffect)((() => (wF.current = !0, HF.delete(FF), GF(!0), RF(null === LF || void 0 === LF ? void 0 : LF.response), () => {
        wF.current = !1
      })), [RF, FF, LF]);
      const fF = FF => {
        vF.current++, bF.current = !1, GF(!1), CF(!1), eF.current = FF, uF(FF)
      };
      return {
        settings: ZF,
        unconfirmed: NF,
        loading: JF,
        retry: qF,
        refresh: gF,
        change: async function(LF, yF) {
          let {
            quiet: EF = !1,
            onAnswer: UF
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const ZF = eF.current;
          if (null === ZF) return !1;
          const uF = AF();
          fF(yF(ZF)), QF.current > 0 && (MF.current = !0), QF.current++;
          const HF = await VF.e.setSocialSettings(FF, LF);
          QF.current--;
          const NF = !("error" in HF);
          if (!wF.current) return NF;
          if (null === UF || void 0 === UF || UF(HF), EF);
          else if ("error" in HF) pF.g.showMessage({
            translationKey: HF.error
          });
          else
            for (const FF of HF.notFound) pF.g.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: FF
              }
            });
          if (QF.current > 0) return NF;
          const rF = MF.current;
          return MF.current = !1, !rF && "settings" in HF ? (aF(HF.settings, uF), fF(HF.settings)) : (rF || fF(ZF), RF()), NF
        }
      }
    }
  },
  42523: (FF, LF, yF) => {
    function EF(FF, LF) {
      const yF = LF.toLowerCase();
      for (const EF of FF)
        if (EF.toLowerCase() === yF) return !0;
      return !1
    }

    function VF(FF, LF, yF) {
      const VF = [],
        UF = [],
        ZF = [];
      for (const pF of FF) !pF.isError && pF.name && ("inGame" === pF.location.status && pF.location.inLobbyName === LF || EF(yF, pF.name) ? UF.push({
        friend: pF,
        place: "here"
      }) : "offline" === pF.location.status ? ZF.push({
        friend: pF,
        place: "offline"
      }) : VF.push({
        friend: pF,
        place: "online"
      }));
      return [...VF, ...UF, ...ZF]
    }

    function UF(FF, LF, yF) {
      const VF = [],
        UF = FF.flatMap((FF => "here" === FF.place ? [FF.friend.name] : []));
      for (const ZF of [...UF, ...LF]) EF(VF, ZF) || EF(yF, ZF) || VF.push(ZF);
      return VF
    }

    function ZF(FF, LF) {
      return null === FF || void 0 === FF || !FF.canManage || EF(FF.whitelist, LF) ? "none" : "whitelist" === FF.visibility ? "required" : "quiet"
    }

    function pF(FF) {
      if (null === FF) return !0;
      const {
        visibility: LF
      } = FF;
      return "public" === LF || "unlisted" === LF || "whitelist" === LF && FF.canManage
    }

    function uF(FF, LF, yF) {
      if (yF) {
        const yF = LF.filter((LF => !EF(FF.whitelist, LF)));
        return {
          ...FF,
          whitelist: [...FF.whitelist, ...yF]
        }
      }
      return {
        ...FF,
        whitelist: FF.whitelist.filter((FF => !EF(LF, FF)))
      }
    }

    function HF(FF, LF) {
      const yF = [];
      for (let EF = 0; EF < FF.length; EF += LF) yF.push(FF.slice(EF, EF + LF));
      return yF
    }
    yF.d(LF, {
      c: () => pF,
      e: () => UF,
      h: () => VF,
      i: () => EF,
      j: () => HF,
      n: () => ZF,
      o: () => uF
    })
  },
  42444: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      f: () => uF
    });
    var EF = yF(70),
      VF = yF(22),
      UF = yF(1920);
    const ZF = "crouchKeyHint";

    function pF(FF) {
      VF.j.Hr(ZF, FF)
    }

    function uF() {
      const [FF, LF] = (0, EF.useState)(!1), yF = (0, EF.useRef)(null);
      return (0, UF.f)("crouchKeyHint", (FF => {
        null !== yF.current && clearTimeout(yF.current), LF(FF > 0), yF.current = FF > 0 ? setTimeout((() => {
          LF(!1)
        }), FF) : null
      })), (0, EF.useEffect)((() => () => {
        null !== yF.current && clearTimeout(yF.current)
      }), []), FF
    }
  },
  42799: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF,
      e: () => ZF,
      g: () => AF,
      i: () => NF,
      m: () => HF,
      n: () => uF
    });
    var EF = yF(70),
      VF = yF(894);
    const UF = {
      frame: FF => {
        const LF = requestAnimationFrame((() => {
          FF()
        }));
        return () => {
          cancelAnimationFrame(LF)
        }
      },
      afterFrame: FF => {
        const LF = setTimeout(FF, 0);
        return () => {
          clearTimeout(LF)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class ZF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VF.i,
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UF,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = FF, this.page = LF, this.onHiddenMount = yF, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (FF(), () => {}) : (LF ? this.waiting.unshift(FF) : this.waiting.push(FF), this.schedule(), () => {
          const LF = this.waiting.indexOf(FF);
          LF >= 0 && (this.waiting.splice(LF, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(FF) {
        this.finishing = !0, this.allMounted.length = 0;
        const LF = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? FF() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(LF))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? LF() : this.page.afterFrame(LF)
      }
      whenAllMounted(FF) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (FF(), () => {}) : (this.allMounted.push(FF), () => {
          const LF = this.allMounted.indexOf(FF);
          LF >= 0 && this.allMounted.splice(LF, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const LF = performance.now();
        for (; this.waiting.length > 0 && FF() && (this.mountNext(), !(performance.now() - LF >= 30)););
      }
      mountWhile(FF) {
        for (; this.waiting.length > 0 && FF();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((FF => {
          this.cancelIdle = null, this.mountForTask((() => FF.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const FF = this.waiting.shift(),
          LF = !this.shown,
          yF = performance.now();
        try {
          FF()
        } finally {
          LF && this.onHiddenMount(performance.now() - yF), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const FF of this.allMounted.splice(0)) FF()
        }
      }
      stop() {
        var FF, LF, yF;
        null === (FF = this.cancelIdle) || void 0 === FF || FF.call(this), this.cancelIdle = null, null === (LF = this.cancelFrame) || void 0 === LF || LF.call(this), this.cancelFrame = null, null === (yF = this.cancelAfterFrame) || void 0 === yF || yF.call(this), this.cancelAfterFrame = null
      }
    }
    let pF = null;

    function uF(FF) {
      return pF = FF, () => {
        pF === FF && (pF = null)
      }
    }

    function HF() {
      var FF;
      null === (FF = pF) || void 0 === FF || FF.hurry()
    }

    function NF(FF) {
      null !== pF ? pF.finish(FF) : FF()
    }
    const rF = (0, EF.createContext)(null);

    function AF(FF) {
      let {
        children: LF,
        first: yF = !1
      } = FF;
      const VF = (0, EF.useContext)(rF),
        [UF, ZF] = (0, EF.useState)(null === VF);
      return (0, EF.useEffect)((() => {
        if (!UF && null !== VF) return VF.request((() => {
          ZF(!0)
        }), yF)
      }), [yF, UF, VF]), UF ? (0, EF.createElement)(EF.Fragment, null, LF) : null
    }
  },
  42816: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF
    });
    var EF = yF(70),
      VF = yF(4224);

    function UF() {
      const FF = (0, VF.j)("lobbyLeaderboardInfo");
      return (0, EF.useMemo)((() => function(FF) {
        if (null === FF) return null;
        const LF = Object.entries(FF),
          yF = LF.filter((FF => {
            let [, LF] = FF;
            return void 0 !== LF
          }));
        if (yF.length === LF.length) return FF;
        const EF = Object.fromEntries(yF),
          VF = Object.keys(FF).filter((FF => !Object.hasOwn(EF, FF)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${VF.join(", ")}`), EF
      }(FF)), [FF])
    }
  },
  42458: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uF
    });
    var EF = yF(120),
      VF = yF(15),
      UF = yF(2687),
      ZF = yF(1750),
      pF = yF(2001);

    function uF() {
      const FF = (0, pF.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: LF,
          review: yF
        } = (0, UF.i)("connectedGame");
      return () => {
        yF ? (0, pF.navigateToHomePage)() : (0, ZF.lb)((() => {
          (0, VF.h)("inGameReplay"), FF((0, EF.e)(LF))
        }), "video_start")
      }
    }
  },
  42498: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF
    });
    const EF = [{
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

    function VF(FF, LF, yF) {
      const VF = Math.abs(FF - LF),
        UF = Date.now() - yF;
      for (const ZF of EF)
        if (FF < ZF.maxDist) return VF >= ZF.hardUpdateDist || UF > ZF.timeBetweenSoftChecks && VF >= ZF.softUpdateDist;
      return !1
    }
  },
  42780: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => rF,
      g: () => AF
    });
    var EF = yF(698),
      VF = yF(36),
      UF = yF(10131);
    const ZF = "replayFileKeptForReload",
      pF = "replayFileKeptForReloadAt",
      uF = "replayFileKeptForReloadTab",
      HF = 3e5,
      NF = 5e3;
    async function rF(FF, LF) {
      const yF = Date.now(),
        UF = {
          at: yF,
          bytes: FF,
          source: LF
        },
        HF = await Promise.race([(async () => await VF.f.setItem(pF, yF) && VF.f.setItem(ZF, UF))(), (0, EF.M)(NF).then((() => !1))]);
      HF || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const rF = {
        at: yF,
        Ar: HF
      };
      VF.j.setItem(uF, rF)
    }
    async function AF() {
      var FF;
      const LF = VF.j.getItem(uF);
      null !== LF && VF.j.removeItem(uF);
      const yF = Date.now(),
        EF = await VF.f.getItem(pF),
        NF = null !== LF && yF - LF.at <= HF,
        rF = null !== LF && EF === LF.at;
      let AF = null;
      if (null !== EF && (rF || ("number" !== typeof EF || yF - EF > HF)) && (AF = NF && rF && LF.Ar ? await VF.f.getItem(ZF) : null, await Promise.all([VF.f.removeItem(pF), VF.f.removeItem(ZF)])), !NF) return null;
      if ((null === (FF = AF) || void 0 === FF ? void 0 : FF.at) !== LF.at) throw new Error(UF.b.replayNotKept.text);
      return {
        bytes: AF.bytes,
        source: AF.source
      }
    }
  },
  42773: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF,
      f: () => UF,
      j: () => VF
    });
    const EF = [9];

    function VF(FF) {
      return EF.includes(FF)
    }

    function UF(FF) {
      return null !== FF && FF >= 3 && FF < EF[0]
    }
  },
  42766: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      d: () => UF,
      e: () => VF
    });
    const EF = [.25, .5, 1, 2, 4, 8, 16];

    function VF(FF, LF) {
      const yF = EF;
      let VF = yF.indexOf(FF);
      return -1 === VF && (VF = yF.findIndex((LF => LF >= FF)), -1 === VF && (VF = yF.length - 1)), "up" === LF ? yF[Math.min(VF + 1, yF.length - 1)] : yF[Math.max(VF - 1, 0)]
    }

    function UF(FF) {
      return FF <= EF[0]
    }

    function ZF(FF) {
      return FF >= EF[EF.length - 1]
    }
  },
  42215: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      d: () => ZF,
      g: () => uF,
      h: () => HF
    });
    let EF = 0;
    const VF = new Set;

    function UF() {
      for (const FF of [...VF]) FF()
    }

    function ZF(FF) {
      let LF = !0;
      EF++, 1 === EF && UF();
      const yF = () => {
        LF && (LF = !1, null === FF || void 0 === FF || FF.removeEventListener("abort", yF), EF--, 0 === EF && UF())
      };
      return null !== FF && void 0 !== FF && FF.aborted ? yF() : null === FF || void 0 === FF || FF.addEventListener("abort", yF, {
        once: !0
      }), yF
    }

    function pF(FF, LF) {
      const yF = ZF(LF);
      return FF.then(yF, yF), FF
    }

    function uF() {
      return EF > 0
    }

    function HF(FF) {
      return VF.add(FF), () => {
        VF.delete(FF)
      }
    }
  },
  38972: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      soundManager: () => bF,
      soundVolumes: () => GF
    });
    var EF = yF(13462),
      VF = yF(7838),
      UF = yF(13456),
      ZF = yF(38974),
      pF = yF(39019),
      uF = yF(22),
      HF = yF(15),
      NF = yF(38979),
      rF = yF(38987),
      AF = yF(38995),
      CF = yF(39002),
      JF = yF(39011);
    const GF = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class eF {
      constructor(FF, LF) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new pF.e, this._volumeMultiplier.setMultiplierType("globalVolume", LF), this._howl = (0, ZF.countDecodesAs)(new VF.Howl({
          src: [...(0, EF.q)(FF).src],
          pool: 15
        }), "sound")
      }
      play() {
        const FF = this._howl.play(UF.c);
        (0, UF.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), FF);
        const LF = {
          stop: () => {
            var yF;
            return null === (yF = this.liveHowl()) || void 0 === yF || yF.stop(FF), LF
          },
          fade: (yF, EF, VF) => {
            var UF;
            return null === (UF = this.liveHowl()) || void 0 === UF || UF.fade(yF, EF, VF, FF), LF
          },
          rate: yF => {
            var EF;
            return null === (EF = this.liveHowl()) || void 0 === EF || EF.rate(yF, FF), LF
          },
          setRelativeVolume: yF => {
            if (yF > 1) throw new Error("Volume should be <= 1");
            const EF = HF.b.get("soundOnFromAd") ? yF : 0,
              VF = this.liveHowl();
            return VF && (0, UF.d)(VF, Math.min(1, EF * this._volumeMultiplier.getTotalMultipliedVal()), FF), LF
          }
        };
        return LF
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, UF.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(FF) {
        this._volumeMultiplier.setMultiplierType("globalVolume", FF), this._howl.volume(FF)
      }
    }
    const bF = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, uF.j.subscribe("appManagerUpdated|soundVolume", (FF => {
          for (const LF of Object.values(this.stereoSounds)) LF.setGlobalVolume(FF)
        }))
      }
      play(FF, LF) {
        const yF = this.loadSound(this.stereoSounds, FF).play();
        return yF.setRelativeVolume(LF), yF
      }
      preload(FF) {
        const LF = (0, EF.j)(FF) ? [FF] : (0, EF.u)(FF);
        if (0 === LF.length) throw new Error(`Invalid sound name ${FF} (no sound has it or starts with it)`);
        for (const yF of LF) this.loadSound(this.stereoSounds, yF)
      }
      preloadAtIdle(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF.g;
        const yF = FF.filter((FF => !this.idlePreloads.has(FF)));
        for (const VF of yF) this.idlePreloads.add(VF);
        const EF = this.idlePreloadGeneration;
        (0, rF.d)(yF, {
          ...LF,
          hL: () => EF !== this.idlePreloadGeneration,
          fetchFile: FF => {
            this.idlePreloads.delete(FF);
            try {
              return this.preload(FF), Promise.resolve()
            } catch (LF) {
              return Promise.reject(LF)
            }
          }
        })
      }
      loadSound(FF, LF) {
        const yF = FF[LF];
        if (yF) return yF;
        const VF = this.makeSound(FF, LF);
        for (const ZF of null !== (UF = (0, EF.m)(LF)) && void 0 !== UF ? UF : []) {
          var UF;
          FF[ZF] || this.makeSound(FF, ZF)
        }
        return VF
      }
      makeSound(FF, LF) {
        (0, CF.e)(LF);
        const yF = new eF(LF, HF.b.get("soundVolume"));
        return FF[LF] = yF, yF
      }
      freeSoundsAfterGame() {
        (0, JF.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [FF, LF] of Object.entries(this.stereoSounds)) !NF.d.has((0, EF.g)(FF)) && LF.loaded() && (LF.unloadOnceIdle(), delete this.stereoSounds[FF])
      }
    }
  },
  41661: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => aF,
      d: () => tF,
      g: () => XF,
      i: () => kF
    });
    var EF = yF(41664),
      VF = yF(10650),
      UF = yF(10730),
      ZF = yF(41667),
      pF = yF(41673),
      uF = yF(41675),
      HF = yF(11074),
      NF = yF(11222),
      rF = yF(41677),
      AF = yF(11447),
      CF = yF(10508),
      JF = yF(11722),
      GF = yF(41679),
      eF = yF(41688),
      bF = yF(11748),
      vF = yF(41691),
      QF = yF(41694),
      MF = yF(439);
    const wF = {
        redTeam: UF.d,
        blueTeam: eF.d,
        greenTeam: QF.d,
        yellowTeam: bF.d,
        cyanTeam: uF.f,
        whiteTeam: CF.faPlus,
        pinkTeam: NF.f,
        grayTeam: rF.h,
        blackTeam: GF.e,
        orangeTeam: vF.g,
        lilacTeam: ZF.e,
        purpleTeam: AF.h,
        magentaTeam: pF.f,
        brownTeam: EF.f,
        limeTeam: VF.faBolt,
        lightGrayTeam: HF.g,
        lightBlueTeam: JF.g
      },
      aF = Object.fromEntries(Object.values(wF).map((FF => [RF(FF), FF])));

    function RF(FF) {
      return `team-${FF.iconName}`
    }
    const qF = new Map;
    for (const [PF, nF] of Object.entries(wF)) {
      const FF = RF(nF),
        LF = MF.u[PF];
      LF && qF.set(LF.toLowerCase(), {
        icon: FF,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let gF = !1;
    const fF = new Set;

    function tF(FF) {
      if (FF !== gF) {
        gF = FF;
        for (const FF of fF) FF()
      }
    }

    function XF(FF) {
      var LF;
      return "string" === typeof FF && gF && null !== (LF = qF.get(FF.toLowerCase())) && void 0 !== LF ? LF : null
    }

    function kF(FF) {
      return fF.add(FF), () => {
        fF.delete(FF)
      }
    }
  },
  42573: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      h: () => UF
    });
    var EF = yF(41762);
    let VF = null;

    function UF(FF) {
      VF = FF
    }

    function ZF() {
      const FF = VF;
      if (void 0 === (null === FF || void 0 === FF ? void 0 : FF.Rx)) return null;
      if ((0, EF.k)(FF)) return !1;
      try {
        return FF.Rx()
      } catch (LF) {
        return (0, EF.o)(FF, LF), !1
      }
    }
  },
  41591: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => nF,
      e: () => QF,
      f: () => PF,
      g: () => gF,
      i: () => wF,
      j: () => RF,
      k: () => MF,
      n: () => IF,
      r: () => fF,
      u: () => tF,
      x: () => aF,
      z: () => qF
    });
    var EF = yF(7153);
    const VF = 30,
      UF = 4,
      ZF = 10,
      pF = 5,
      uF = 3;
    let HF = 0,
      NF = [],
      rF = !1,
      AF = !1,
      CF = null,
      JF = !1,
      GF = Number.NEGATIVE_INFINITY,
      eF = [],
      bF = [],
      vF = [];

    function QF() {
      0 === HF && (rF = !1, AF = !1, CF = null, JF = !1), HF++;
      let FF = !1;
      return () => {
        FF || (FF = !0, HF--)
      }
    }

    function MF() {
      var FF;
      let LF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VF,
        yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      HF + NF.length === 0 && (rF = !1);
      const EF = {
        fps: LF,
        costAware: null !== (FF = yF.costAware) && void 0 !== FF && FF
      };
      return EF.costAware && !NF.some(XF) && (bF = []), NF.push(EF), () => {
        const FF = NF.indexOf(EF);
        FF >= 0 && NF.splice(FF, 1)
      }
    }

    function wF(FF) {
      FF && !AF && (AF = !0, CF = performance.now())
    }

    function aF() {
      return CF
    }

    function RF(FF) {
      JF = FF
    }

    function qF() {
      return JF
    }

    function gF(FF) {
      rF = FF
    }

    function fF() {
      return HF > 0
    }

    function tF(FF) {
      if ((0, EF.c)(FF), HF + NF.length > 0) {
        const LF = kF() ? bF.length < uF ? 0 : Math.min(...bF) : 0;
        if (rF || FF - GF < function(FF, LF) {
            return Math.max(1e3 / FF, ZF * LF)
          }(Math.min(HF > 0 ? VF : 1 / 0, ...NF.map((FF => FF.fps))), LF) - UF) return !1
      }
      return GF = FF, !0
    }

    function XF(FF) {
      return FF.costAware
    }

    function kF() {
      return 0 === HF && NF.length > 0 && NF.every(XF)
    }

    function PF() {
      const FF = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return vF.push(FF), () => (vF = vF.filter((LF => LF !== FF)), FF)
    }

    function nF(FF) {
      return eF.push(FF), () => {
        eF = eF.filter((LF => LF !== FF))
      }
    }

    function IF(FF) {
      kF() && (bF.push(FF), bF.length > pF && bF.shift());
      for (const EF of vF) EF.draws++, EF.costMs += FF, EF.maxMs = Math.max(EF.maxMs, FF);
      if (0 === eF.length) return;
      const LF = eF;
      eF = [];
      for (const EF of LF) try {
        EF()
      } catch (yF) {
        console.warn("[bloxd-previews] an after-draw callback threw", yF)
      }
    }
  },
  42751: (FF, LF, yF) => {
    function EF(FF) {
      return FF.includes("Leaf Bed")
    }

    function VF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !EF(FF)
    }

    function UF(FF) {
      return FF.includes(" Strongbed")
    }

    function ZF(FF) {
      return EF(FF) || VF(FF) || UF(FF)
    }
    yF.d(LF, {
      d: () => ZF,
      e: () => EF,
      h: () => UF,
      l: () => VF
    })
  },
  42747: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF
    });
    var EF = yF(42751),
      VF = yF(9693);
    let UF = null;

    function ZF() {
      if (null !== UF) return UF;
      const FF = [],
        LF = [],
        yF = [],
        ZF = [];
      for (const UF of Object.keys(VF.m))(0, EF.e)(UF) ? FF.push(UF) : (0, EF.l)(UF) && LF.push(UF), (0, EF.h)(UF) && yF.push(UF), (UF.includes(" Bed Head") || UF.includes(" Strongbed Head")) && ZF.push(UF);
      return UF = {
        leafBeds: FF,
        woolBeds: LF,
        strongBeds: yF,
        beds: [...FF, ...LF, ...yF],
        bedHeads: ZF
      }, UF
    }
    const pF = {
      get leafBeds() {
        return ZF().leafBeds
      },
      get woolBeds() {
        return ZF().woolBeds
      },
      get strongBeds() {
        return ZF().strongBeds
      },
      get beds() {
        return ZF().beds
      },
      get bedHeads() {
        return ZF().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  14084: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22067: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  24028: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24036: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  24041: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  24047: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  24051: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);