export const id = 180;
export const ids = [180];
export const modules = {
  39036: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      MetaInventoryTutorial: () => IF
    });
    yF(9915);
    var EF = yF(70),
      VF = yF(87),
      UF = yF(2014),
      ZF = yF(15),
      pF = yF(12757),
      uF = yF(1469),
      HF = yF(1936),
      NF = yF(1803),
      rF = yF(39043),
      AF = yF(1374),
      CF = yF(6622),
      JF = yF(430),
      GF = yF(1309),
      eF = yF(1325),
      bF = yF(1789),
      vF = yF(5350);

    function QF() {
      const FF = (0, GF.l)();
      if (function() {
          const [FF, LF] = (0, EF.useState)((() => bF.NotificationProvider.hasPopup()));
          return (0, EF.useEffect)((() => {
            const FF = () => {
              LF(bF.NotificationProvider.hasPopup())
            };
            return FF(), bF.NotificationProvider.subscribePopupChanges(FF)
          }), []), FF
        }()) return "other";
      if (0 === FF.length) return null;
      if ((0, eF.q)(FF)) return "hub";
      const LF = (0, eF.A)(FF);
      return LF === JF.m.SETTINGS ? "settings" : LF === JF.m.SEASON_PASS && (0, vF.G)() ? "blockPass" : "other"
    }
    var MF = yF(7545),
      wF = yF(1343);
    const aF = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      RF = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      qF = ".PauseMenuHub .PauseMenuSettings",
      gF = ".EverythingMenuCloseButton",
      fF = ".AccountSettingsViewProfile",
      tF = '[data-menu-tab="account"]',
      XF = ".MenuBarTabsDropdown",
      kF = "[data-meta-inventory-row]";
    let PF = !1;

    function nF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const yF of document.querySelectorAll(FF)) {
        const FF = yF.getBoundingClientRect(),
          EF = FF.width > 0 && FF.height > 0 && (LF || FF.bottom > 0 && FF.right > 0 && FF.top < window.innerHeight && FF.left < window.innerWidth),
          VF = "function" !== typeof yF.checkVisibility || yF.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (EF && VF) return yF
      }
      return null
    }

    function IF() {
      var FF;
      const {
        t: LF
      } = (0, uF.H)(), {
        userContext: yF
      } = (0, AF.e)(), JF = (0, vF.D)(yF), {
        pathname: GF
      } = (0, UF.l)(), {
        gameState: eF
      } = (0, ZF.k)(["gameState"]), bF = QF(), [IF, DF] = (0, EF.useState)(null), [WF, KF] = (0, EF.useState)(!1), cF = (0, EF.useRef)(null), [mF, hF] = (0, EF.useState)(PF), zF = null !== (FF = null === JF || void 0 === JF ? void 0 : JF.items[JF.items.length - 1]) && void 0 !== FF ? FF : null, BF = !mF && null !== JF && !JF.tutorialSeen && null !== zF && "landingPage" === eF && GF !== MF.e && "other" !== bF;
      (0, EF.useEffect)((() => {
        if (DF(null), KF(!1), !BF) return;
        let FF = 0;
        const LF = () => {
          const LF = function(FF) {
            if ("blockPass" === FF) {
              const FF = nF(gF, !0);
              return FF && {
                element: FF,
                step: "blockPassExit"
              }
            }
            if ("hub" === FF) {
              const FF = nF(qF, !0);
              return FF && {
                element: FF,
                step: "hubSettings"
              }
            }
            if ("settings" === FF) {
              var LF;
              const FF = nF(fF, !0);
              if (FF) return {
                element: FF,
                step: "viewProfile"
              };
              const yF = null !== (LF = nF(tF, !0)) && void 0 !== LF ? LF : nF(XF, !0);
              return yF && {
                element: yF,
                step: "accountTab"
              }
            }
            const yF = nF(kF, !0);
            if (yF) return {
              element: yF,
              step: "row"
            };
            const EF = nF(RF);
            return EF && {
              element: EF,
              step: "opener"
            }
          }(bF);
          DF((FF => null !== FF && null !== LF && FF.element === LF.element && FF.step === LF.step ? FF : LF)), FF++, null === LF && FF >= 6 && KF(!0)
        };
        LF();
        const yF = setInterval(LF, 500);
        return () => {
          clearInterval(yF)
        }
      }), [BF, bF, GF]);
      const oF = BF && null !== zF && (null !== IF || null === IF && WF && null === bF),
        sF = null === IF || "row" === IF.step,
        SF = sF ? () => {
          (0, vF.l)(yF, !0)
        } : () => {
          PF = !0, hF(!0)
        },
        lF = null !== IF && "blockPassExit" === IF.step;
      if ((0, pF.s)("popup", cF, SF, oF && !lF), !oF) return null;
      let OF;
      OF = null === IF ? `${LF(aF[zF.kind])} ${LF("metaInventory:tutorialWhere")}` : "opener" === IF.step ? `${LF(aF[zF.kind])} ${LF("metaInventory:tutorialOpener")}` : "blockPassExit" === IF.step ? `${LF(aF.xpBoost)} ${LF("metaInventory:tutorialOpener")}` : "hubSettings" === IF.step ? LF("metaInventory:tutorialOpener") : "accountTab" === IF.step ? LF("metaInventory:tutorialAccount") : "viewProfile" === IF.step ? LF("metaInventory:tutorialViewProfile") : LF("metaInventory:tutorialRow");
      const jF = (0, wF.jsxs)(wF.Fragment, {
        children: [(0, wF.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== IF && (0, wF.jsx)(CF.e, {}), (0, wF.jsx)("span", {
            children: OF
          })]
        }), (0, wF.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, wF.jsx)(HF.e, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: SF,
            children: LF(sF ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === IF ? (0, VF.createPortal)((0, wF.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, wF.jsxs)("div", {
          ref: cF,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, wF.jsx)(CF.e, {
            className: "MetaInventoryTutorialIcon"
          }), jF]
        })
      }), (0, NF.l)()) : (0, wF.jsx)(rF.g, {
        target: IF.element,
        placement: "row" === IF.step ? "top" : "accountTab" === IF.step ? "bottom-start" : "bottom",
        boxRef: cF,
        spotlight: !lF,
        children: jF
      })
    }
  },
  39043: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => qF,
      g: () => aF,
      i: () => RF,
      k: () => JF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(87),
      pF = yF(1808),
      uF = yF(1936),
      HF = yF(1803),
      NF = yF(1563),
      rF = yF(1469),
      AF = yF(39047),
      CF = yF(1343);

    function JF(FF) {
      const [LF, yF] = (0, UF.useState)((() => (0, AF.m)(FF)));
      return (0, UF.useEffect)((() => (yF((0, AF.m)(FF)), (0, AF.I)((() => {
        yF((0, AF.m)(FF))
      })))), [FF]), LF
    }

    function GF(FF, LF) {
      "function" === typeof FF ? FF(LF) : FF && (FF.current = LF)
    }

    function eF(FF) {
      let {
        tutorial: LF,
        step: yF,
        enabled: EF = !0
      } = FF;
      const VF = JF(LF);
      return EF && VF === yF
    }

    function bF(FF, LF) {
      const yF = (0, AF.o)(FF),
        EF = yF.indexOf(LF);
      return !yF.slice(EF + 1).some((LF => (0, AF.v)(FF, LF)))
    }

    function vF(FF, LF, yF, EF) {
      let {
        tutorial: VF,
        step: UF,
        waitForClick: ZF = !1,
        onPrevious: pF
      } = FF;
      const uF = LF && (0, AF.s)(VF, UF),
        HF = LF && !bF(VF, UF),
        rF = ZF ? EF : yF;
      let CF = null;
      uF ? CF = () => {
        null === pF || void 0 === pF || pF(), (0, AF.q)(VF, UF)
      } : HF && (CF = () => {
        (0, AF.k)(VF)
      }), (0, NF.p)("popup", null !== rF && void 0 !== rF ? rF : yF, CF, LF && null !== rF, null, uF ? void 0 : "controller:menusSkipTutorial")
    }

    function QF(FF) {
      let {
        tutorial: LF,
        step: yF,
        text: EF,
        waitForClick: VF = !1,
        onPrevious: UF
      } = FF;
      const {
        t: ZF
      } = (0, rF.H)(), pF = bF(LF, yF);
      return (0, CF.jsxs)(CF.Fragment, {
        children: [(0, CF.jsx)("div", {
          className: "TutorialStepText",
          children: EF
        }), (0, CF.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, AF.s)(LF, yF) && (0, CF.jsx)(uF.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === UF || void 0 === UF || UF(), (0, AF.q)(LF, yF)
            },
            children: ZF("tutorial:back")
          }), !VF && (0, CF.jsx)(uF.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AF.d)(yF)
            },
            padDefaultFocus: !0,
            children: ZF(pF ? "tutorial:done" : "tutorial:next")
          }), !pF && (0, CF.jsx)(uF.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AF.k)(LF)
            },
            children: ZF("tutorial:skip")
          })]
        })]
      })
    }
    const MF = 6;

    function wF(FF) {
      let {
        rect: LF,
        margin: yF
      } = FF;
      const EF = Math.max(0, LF.top - yF),
        VF = LF.bottom + yF,
        UF = Math.max(0, LF.left - yF),
        ZF = LF.right + yF;
      return (0, CF.jsxs)(CF.Fragment, {
        children: [(0, CF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: EF
          }
        }), (0, CF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: VF,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, CF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EF,
            left: 0,
            width: UF,
            height: VF - EF
          }
        }), (0, CF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EF,
            left: ZF,
            right: 0,
            height: VF - EF
          }
        })]
      })
    }

    function aF(FF) {
      let {
        target: LF,
        placement: yF,
        boxRef: EF,
        className: uF,
        spotlight: NF = !0,
        spotlightMargin: rF = MF,
        children: AF
      } = FF;
      const {
        getArrowProps: JF,
        getTooltipProps: GF,
        setTooltipRef: eF,
        setTriggerRef: bF,
        update: vF
      } = (0, pF.e)({
        placement: yF,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, rF]
      });
      (0, UF.useLayoutEffect)((() => {
        bF(LF)
      }), [LF, bF]);
      const QF = function(FF, LF) {
        const [yF, EF] = (0, UF.useState)(null);
        return (0, UF.useEffect)((() => {
          if (!LF || !FF) return void EF(null);
          let yF = 0,
            VF = null;
          const UF = () => {
            const LF = FF.getBoundingClientRect();
            VF && LF.left === VF.left && LF.top === VF.top && LF.width === VF.width && LF.height === VF.height || (VF = LF, EF(LF)), yF = requestAnimationFrame(UF)
          };
          return UF(), () => {
            cancelAnimationFrame(yF)
          }
        }), [FF, LF]), yF
      }(LF, NF);
      (0, UF.useEffect)((() => {
        null === vF || void 0 === vF || vF()
      }), [QF, vF]), (0, UF.useEffect)((() => {
        if (NF || !LF || !vF) return;
        const FF = new ResizeObserver((() => {
          vF()
        }));
        return FF.observe(LF), LF.parentElement && FF.observe(LF.parentElement), () => {
          FF.disconnect()
        }
      }), [LF, NF, vF]), (0, UF.useEffect)((() => {
        NF && (null === LF || void 0 === LF || LF.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [LF, NF]);
      const aF = (0, UF.useCallback)((FF => {
        eF(FF), EF && (EF.current = FF)
      }), [eF, EF]);
      return (0, ZF.createPortal)((0, CF.jsxs)(CF.Fragment, {
        children: [QF && (0, CF.jsx)(wF, {
          rect: QF,
          margin: rF
        }), (0, CF.jsxs)("div", {
          ref: aF,
          ...GF({
            className: VF()("tooltip-container SmallTextLight TutorialStep", uF)
          }),
          children: [AF, (0, CF.jsx)("div", {
            ...JF({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, HF.l)())
    }
    const RF = (0, UF.forwardRef)((function(FF, LF) {
      let {
        placement: yF = "right",
        children: EF,
        ...VF
      } = FF;
      const ZF = eF(VF),
        pF = (0, UF.useRef)(null),
        uF = (0, UF.useRef)(null);
      vF(VF, ZF, pF, uF);
      const [HF, NF] = (0, UF.useState)(null), rF = EF.ref, AF = (0, UF.useCallback)((FF => {
        uF.current = FF, NF(FF), GF(LF, FF), GF(rF, FF)
      }), [LF, rF]);
      return (0, CF.jsxs)(CF.Fragment, {
        children: [(0, UF.cloneElement)(EF, {
          ref: AF
        }), ZF && (0, CF.jsx)(aF, {
          target: HF,
          placement: yF,
          boxRef: pF,
          children: (0, CF.jsx)(QF, {
            ...VF
          })
        })]
      })
    }));

    function qF(FF) {
      const LF = eF(FF),
        yF = (0, UF.useRef)(null);
      return vF(FF, LF, yF, null), LF ? (0, ZF.createPortal)((0, CF.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, CF.jsx)("div", {
          ref: yF,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, CF.jsx)(QF, {
            ...FF
          })
        })
      }), (0, HF.l)()) : null
    }
  },
  12757: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => CF,
      f: () => AF,
      j: () => VF.l,
      l: () => VF.m,
      p: () => VF.n,
      s: () => VF.p
    });
    var EF = yF(3175),
      VF = yF(1563);
    const UF = FF => {
        const LF = [];
        let yF = FF;
        for (; yF && yF !== document.body;) {
          const FF = getComputedStyle(yF).zIndex;
          "auto" !== FF && LF.push(Number(FF) || 0), yF = yF.parentElement
        }
        return LF.reverse()
      },
      ZF = (FF, LF) => {
        const yF = ((FF, LF) => {
          const yF = Math.max(FF.length, LF.length);
          for (let UF = 0; UF < yF; UF++) {
            var EF, VF;
            const yF = (null !== (EF = FF[UF]) && void 0 !== EF ? EF : 0) - (null !== (VF = LF[UF]) && void 0 !== VF ? VF : 0);
            if (0 !== yF) return yF
          }
          return 0
        })(UF(FF), UF(LF));
        if (0 !== yF) return yF > 0;
        if (FF.contains(LF)) return !1;
        if (LF.contains(FF)) return !0;
        const EF = FF.compareDocumentPosition(LF);
        return !!(EF & Node.DOCUMENT_POSITION_PRECEDING) || !(EF & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      pF = (FF, LF) => {
        var yF;
        return null !== (yF = ZF(FF.root, LF.root)) && void 0 !== yF ? yF : FF.order > LF.order
      },
      uF = (FF, LF) => LF.some((LF => !LF.contains(FF) && !FF.contains(LF) && !0 === ZF(LF, FF)));
    let HF = null,
      NF = null,
      rF = -1;
    const AF = () => {
        var FF;
        const LF = null === (FF = document.timeline) || void 0 === FF ? void 0 : FF.currentTime,
          yF = "number" === typeof LF ? LF : null;
        if (null !== yF && yF === NF && rF === (0, VF.d)()) return HF;
        let UF = null;
        const ZF = [],
          AF = [...document.querySelectorAll("[data-pad-covers]")].filter(EF.m);
        for (const HF of (0, VF.f)()) {
          const FF = HF.getRoot(),
            LF = !!FF && (0, EF.m)(FF) && !uF(FF, AF);
          if (HF.shown && !LF && ZF.push(HF), HF.shown = LF, !FF || !LF) continue;
          const yF = {
            layer: HF,
            root: FF,
            order: HF.order
          };
          UF && !pF(yF, UF) || (UF = yF)
        }
        HF = UF, NF = yF, rF = (0, VF.d)();
        for (const EF of ZF)(0, VF.j)(EF);
        return HF
      },
      CF = () => {
        const FF = AF();
        return !(null === FF || void 0 === FF || !FF.layer.close) && (FF.layer.close(), NF = null, !0)
      }
  },
  39047: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => cF,
      E: () => DF,
      I: () => mF,
      c: () => uF,
      d: () => XF,
      h: () => pF,
      k: () => IF,
      m: () => fF,
      o: () => aF,
      q: () => nF,
      s: () => PF,
      v: () => gF,
      w: () => WF,
      z: () => KF
    });
    var EF = yF(36);
    const VF = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      UF = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      ZF = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      pF = UF.filter((FF => "docsButton" !== FF)),
      uF = ZF.filter((FF => "aiHelperButton" !== FF)),
      HF = "codeEditorTutorials",
      NF = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      rF = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let AF = null,
      CF = null;
    const JF = new Set,
      GF = new Set;
    let eF = null;
    const bF = new Set,
      vF = new Set;

    function QF() {
      vF.forEach((FF => {
        FF()
      }))
    }

    function MF() {
      if (!AF) {
        const FF = EF.g.getItem(HF);
        AF = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof FF && null !== FF ? FF : {}
        }
      }
      return AF
    }

    function wF(FF) {
      const LF = MF();
      LF[FF] || (AF = {
        ...LF,
        [FF]: !0
      }, EF.g.setItem(HF, AF))
    }

    function aF(FF) {
      return "docsOverview" === FF ? UF : "aiHelperOverview" === FF ? ZF : CF ? VF[CF] : []
    }

    function RF(FF) {
      return ("worldCodeButton" !== FF || !MF().worldCodeIntroShown) && !bF.has(FF)
    }

    function qF(FF) {
      var LF;
      return (null === (LF = eF) || void 0 === LF ? void 0 : LF.name) === FF ? eF.stepsDone : JF
    }

    function gF(FF, LF) {
      if (! function(FF) {
          return eF ? eF.name === FF : "welcome" === FF
        }(FF) || !RF(LF) || qF(FF).has(LF)) return !1;
      if (eF) return !0;
      const yF = NF[LF];
      return yF ? !MF()[yF] || GF.has(LF) : !MF()[rF[FF]]
    }

    function fF(FF) {
      var LF;
      return null !== (LF = aF(FF).find((LF => gF(FF, LF)))) && void 0 !== LF ? LF : null
    }

    function tF(FF) {
      var LF;
      wF(rF[FF]), (null === (LF = eF) || void 0 === LF ? void 0 : LF.name) === FF && (eF = null)
    }

    function XF(FF) {
      const LF = (eF ? [eF.name] : ["welcome", "docsOverview"]).find((LF => fF(LF) === FF));
      if (!LF) return;
      qF(LF).add(FF);
      const yF = NF[FF];
      yF && (wF(yF), eF || GF.add(FF)), null === fF(LF) && tF(LF), QF()
    }

    function kF(FF, LF) {
      const yF = aF(FF),
        EF = qF(FF);
      for (let VF = yF.indexOf(LF) - 1; VF >= 0; VF--)
        if (EF.has(yF[VF]) && RF(yF[VF])) return yF[VF];
      return null
    }

    function PF(FF, LF) {
      return null !== kF(FF, LF)
    }

    function nF(FF, LF) {
      const yF = kF(FF, LF);
      yF && (qF(FF).delete(yF), QF())
    }

    function IF(FF) {
      tF(FF), "welcome" === FF && aF("welcome").forEach((FF => {
        const LF = NF[FF];
        LF && wF(LF)
      })), QF()
    }

    function DF(FF) {
      eF = {
        name: FF,
        stepsDone: new Set
      }, QF()
    }

    function WF() {
      (eF || 0 !== JF.size || 0 !== GF.size) && (eF = null, JF.clear(), GF.clear(), QF())
    }

    function KF(FF, LF) {
      const yF = LF ? FF : CF === FF ? null : CF;
      yF !== CF && (CF = yF, QF())
    }

    function cF(FF, LF) {
      bF.has(FF) === LF && (LF ? bF.delete(FF) : bF.add(FF), QF())
    }

    function mF(FF) {
      return vF.add(FF), () => {
        vF.delete(FF)
      }
    }
  },
  9915: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);