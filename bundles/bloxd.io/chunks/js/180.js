export const id = 180;
export const ids = [180];
export const modules = {
  38954: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      MetaInventoryTutorial: () => OI
    });
    eI(9736);
    var AI = eI(73),
      XI = eI(97),
      aI = eI(1929),
      KI = eI(26),
      SI = eI(12596),
      fI = eI(1438),
      GI = eI(1853),
      uI = eI(1745),
      yI = eI(38957),
      TI = eI(1367),
      HI = eI(6493),
      vI = eI(435),
      cI = eI(1315),
      JI = eI(1326),
      BI = eI(1736),
      hI = eI(5231);

    function pI() {
      const II = (0, cI.l)();
      if (function() {
          const [II, LI] = (0, AI.useState)((() => BI.NotificationProvider.hasPopup()));
          return (0, AI.useEffect)((() => {
            const II = () => {
              LI(BI.NotificationProvider.hasPopup())
            };
            return II(), BI.NotificationProvider.subscribePopupChanges(II)
          }), []), II
        }()) return "other";
      if (0 === II.length) return null;
      if ((0, JI.m)(II)) return "hub";
      const LI = (0, JI.u)(II);
      return LI === vI.r.SETTINGS ? "settings" : LI === vI.r.SEASON_PASS && (0, hI.B)() ? "blockPass" : "other"
    }
    var zI = eI(7429),
      dI = eI(1336);
    const CI = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      wI = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      mI = ".PauseMenuHub .PauseMenuSettings",
      UI = ".EverythingMenuCloseButton",
      sI = ".AccountSettingsViewProfile",
      WI = '[data-menu-tab="account"]',
      FI = ".MenuBarTabsDropdown",
      lI = "[data-meta-inventory-row]";
    let nI = !1;

    function DI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const eI of document.querySelectorAll(II)) {
        const II = eI.getBoundingClientRect(),
          AI = II.width > 0 && II.height > 0 && (LI || II.bottom > 0 && II.right > 0 && II.top < window.innerHeight && II.left < window.innerWidth),
          XI = "function" !== typeof eI.checkVisibility || eI.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (AI && XI) return eI
      }
      return null
    }

    function OI() {
      var II;
      const {
        t: LI
      } = (0, fI.C)(), {
        userContext: eI
      } = (0, TI.d)(), vI = (0, hI.y)(eI), {
        pathname: cI
      } = (0, aI.r)(), {
        gameState: JI
      } = (0, KI.n)(["gameState"]), BI = pI(), [OI, MI] = (0, AI.useState)(null), [NI, ZI] = (0, AI.useState)(!1), jI = (0, AI.useRef)(null), [QI, iI] = (0, AI.useState)(nI), VI = null !== (II = null === vI || void 0 === vI ? void 0 : vI.items[vI.items.length - 1]) && void 0 !== II ? II : null, EI = !QI && null !== vI && !vI.tutorialSeen && null !== VI && "landingPage" === JI && cI !== zI.c && "other" !== BI;
      (0, AI.useEffect)((() => {
        if (MI(null), ZI(!1), !EI) return;
        let II = 0;
        const LI = () => {
          const LI = function(II) {
            if ("blockPass" === II) {
              const II = DI(UI, !0);
              return II && {
                element: II,
                step: "blockPassExit"
              }
            }
            if ("hub" === II) {
              const II = DI(mI, !0);
              return II && {
                element: II,
                step: "hubSettings"
              }
            }
            if ("settings" === II) {
              var LI;
              const II = DI(sI, !0);
              if (II) return {
                element: II,
                step: "viewProfile"
              };
              const eI = null !== (LI = DI(WI, !0)) && void 0 !== LI ? LI : DI(FI, !0);
              return eI && {
                element: eI,
                step: "accountTab"
              }
            }
            const eI = DI(lI, !0);
            if (eI) return {
              element: eI,
              step: "row"
            };
            const AI = DI(wI);
            return AI && {
              element: AI,
              step: "opener"
            }
          }(BI);
          MI((II => null !== II && null !== LI && II.element === LI.element && II.step === LI.step ? II : LI)), II++, null === LI && II >= 6 && ZI(!0)
        };
        LI();
        const eI = setInterval(LI, 500);
        return () => {
          clearInterval(eI)
        }
      }), [EI, BI, cI]);
      const xI = EI && null !== VI && (null !== OI || null === OI && NI && null === BI),
        YI = null === OI || "row" === OI.step,
        rI = YI ? () => {
          (0, hI.j)(eI, !0)
        } : () => {
          nI = !0, iI(!0)
        },
        RI = null !== OI && "blockPassExit" === OI.step;
      if ((0, SI.r)("popup", jI, rI, xI && !RI), !xI) return null;
      let qI;
      qI = null === OI ? `${LI(CI[VI.kind])} ${LI("metaInventory:tutorialWhere")}` : "opener" === OI.step ? `${LI(CI[VI.kind])} ${LI("metaInventory:tutorialOpener")}` : "blockPassExit" === OI.step ? `${LI(CI.xpBoost)} ${LI("metaInventory:tutorialOpener")}` : "hubSettings" === OI.step ? LI("metaInventory:tutorialOpener") : "accountTab" === OI.step ? LI("metaInventory:tutorialAccount") : "viewProfile" === OI.step ? LI("metaInventory:tutorialViewProfile") : LI("metaInventory:tutorialRow");
      const tI = (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== OI && (0, dI.jsx)(HI.d, {}), (0, dI.jsx)("span", {
            children: qI
          })]
        }), (0, dI.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, dI.jsx)(GI.g, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: rI,
            children: LI(YI ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === OI ? (0, XI.createPortal)((0, dI.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, dI.jsxs)("div", {
          ref: jI,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, dI.jsx)(HI.d, {
            className: "MetaInventoryTutorialIcon"
          }), tI]
        })
      }), (0, uI.h)()) : (0, dI.jsx)(yI.i, {
        target: OI.element,
        placement: "row" === OI.step ? "top" : "accountTab" === OI.step ? "bottom-start" : "bottom",
        boxRef: jI,
        spotlight: !RI,
        children: tI
      })
    }
  },
  38957: (II, LI, eI) => {
    eI.d(LI, {
      e: () => mI,
      i: () => CI,
      m: () => wI,
      o: () => vI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(97),
      SI = eI(1750),
      fI = eI(1853),
      GI = eI(1745),
      uI = eI(1543),
      yI = eI(1438),
      TI = eI(38961),
      HI = eI(1336);

    function vI(II) {
      const [LI, eI] = (0, aI.useState)((() => (0, TI.m)(II)));
      return (0, aI.useEffect)((() => (eI((0, TI.m)(II)), (0, TI.F)((() => {
        eI((0, TI.m)(II))
      })))), [II]), LI
    }

    function cI(II, LI) {
      "function" === typeof II ? II(LI) : II && (II.current = LI)
    }

    function JI(II) {
      let {
        tutorial: LI,
        step: eI,
        enabled: AI = !0
      } = II;
      const XI = vI(LI);
      return AI && XI === eI
    }

    function BI(II, LI) {
      const eI = (0, TI.o)(II),
        AI = eI.indexOf(LI);
      return !eI.slice(AI + 1).some((LI => (0, TI.t)(II, LI)))
    }

    function hI(II, LI, eI, AI) {
      let {
        tutorial: XI,
        step: aI,
        waitForClick: KI = !1,
        onPrevious: SI
      } = II;
      const fI = LI && (0, TI.r)(XI, aI),
        GI = LI && !BI(XI, aI),
        yI = KI ? AI : eI;
      let HI = null;
      fI ? HI = () => {
        null === SI || void 0 === SI || SI(), (0, TI.p)(XI, aI)
      } : GI && (HI = () => {
        (0, TI.l)(XI)
      }), (0, uI.p)("popup", null !== yI && void 0 !== yI ? yI : eI, HI, LI && null !== yI, null, fI ? void 0 : "controller:menusSkipTutorial")
    }

    function pI(II) {
      let {
        tutorial: LI,
        step: eI,
        text: AI,
        waitForClick: XI = !1,
        onPrevious: aI
      } = II;
      const {
        t: KI
      } = (0, yI.C)(), SI = BI(LI, eI);
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, HI.jsx)("div", {
          className: "TutorialStepText",
          children: AI
        }), (0, HI.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, TI.r)(LI, eI) && (0, HI.jsx)(fI.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === aI || void 0 === aI || aI(), (0, TI.p)(LI, eI)
            },
            children: KI("tutorial:back")
          }), !XI && (0, HI.jsx)(fI.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, TI.f)(eI)
            },
            padDefaultFocus: !0,
            children: KI(SI ? "tutorial:done" : "tutorial:next")
          }), !SI && (0, HI.jsx)(fI.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, TI.l)(LI)
            },
            children: KI("tutorial:skip")
          })]
        })]
      })
    }
    const zI = 6;

    function dI(II) {
      let {
        rect: LI,
        margin: eI
      } = II;
      const AI = Math.max(0, LI.top - eI),
        XI = LI.bottom + eI,
        aI = Math.max(0, LI.left - eI),
        KI = LI.right + eI;
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: AI
          }
        }), (0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: XI,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: AI,
            left: 0,
            width: aI,
            height: XI - AI
          }
        }), (0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: AI,
            left: KI,
            right: 0,
            height: XI - AI
          }
        })]
      })
    }

    function CI(II) {
      let {
        target: LI,
        placement: eI,
        boxRef: AI,
        className: fI,
        spotlight: uI = !0,
        spotlightMargin: yI = zI,
        children: TI
      } = II;
      const {
        getArrowProps: vI,
        getTooltipProps: cI,
        setTooltipRef: JI,
        setTriggerRef: BI,
        update: hI
      } = (0, SI.e)({
        placement: eI,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, yI]
      });
      (0, aI.useLayoutEffect)((() => {
        BI(LI)
      }), [LI, BI]);
      const pI = function(II, LI) {
        const [eI, AI] = (0, aI.useState)(null);
        return (0, aI.useEffect)((() => {
          if (!LI || !II) return void AI(null);
          let eI = 0,
            XI = null;
          const aI = () => {
            const LI = II.getBoundingClientRect();
            XI && LI.left === XI.left && LI.top === XI.top && LI.width === XI.width && LI.height === XI.height || (XI = LI, AI(LI)), eI = requestAnimationFrame(aI)
          };
          return aI(), () => {
            cancelAnimationFrame(eI)
          }
        }), [II, LI]), eI
      }(LI, uI);
      (0, aI.useEffect)((() => {
        null === hI || void 0 === hI || hI()
      }), [pI, hI]), (0, aI.useEffect)((() => {
        if (uI || !LI || !hI) return;
        const II = new ResizeObserver((() => {
          hI()
        }));
        return II.observe(LI), LI.parentElement && II.observe(LI.parentElement), () => {
          II.disconnect()
        }
      }), [LI, uI, hI]), (0, aI.useEffect)((() => {
        uI && (null === LI || void 0 === LI || LI.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [LI, uI]);
      const CI = (0, aI.useCallback)((II => {
        JI(II), AI && (AI.current = II)
      }), [JI, AI]);
      return (0, KI.createPortal)((0, HI.jsxs)(HI.Fragment, {
        children: [pI && (0, HI.jsx)(dI, {
          rect: pI,
          margin: yI
        }), (0, HI.jsxs)("div", {
          ref: CI,
          ...cI({
            className: XI()("tooltip-container SmallTextLight TutorialStep", fI)
          }),
          children: [TI, (0, HI.jsx)("div", {
            ...vI({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, GI.h)())
    }
    const wI = (0, aI.forwardRef)((function(II, LI) {
      let {
        placement: eI = "right",
        children: AI,
        ...XI
      } = II;
      const KI = JI(XI),
        SI = (0, aI.useRef)(null),
        fI = (0, aI.useRef)(null);
      hI(XI, KI, SI, fI);
      const [GI, uI] = (0, aI.useState)(null), yI = AI.ref, TI = (0, aI.useCallback)((II => {
        fI.current = II, uI(II), cI(LI, II), cI(yI, II)
      }), [LI, yI]);
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, aI.cloneElement)(AI, {
          ref: TI
        }), KI && (0, HI.jsx)(CI, {
          target: GI,
          placement: eI,
          boxRef: SI,
          children: (0, HI.jsx)(pI, {
            ...XI
          })
        })]
      })
    }));

    function mI(II) {
      const LI = JI(II),
        eI = (0, aI.useRef)(null);
      return hI(II, LI, eI, null), LI ? (0, KI.createPortal)((0, HI.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, HI.jsx)("div", {
          ref: eI,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, HI.jsx)(pI, {
            ...II
          })
        })
      }), (0, GI.h)()) : null
    }
  },
  12596: (II, LI, eI) => {
    eI.d(LI, {
      d: () => HI,
      h: () => TI,
      k: () => XI.k,
      n: () => XI.l,
      p: () => XI.o,
      r: () => XI.p
    });
    var AI = eI(3084),
      XI = eI(1543);
    const aI = II => {
        const LI = [];
        let eI = II;
        for (; eI && eI !== document.body;) {
          const II = getComputedStyle(eI).zIndex;
          "auto" !== II && LI.push(Number(II) || 0), eI = eI.parentElement
        }
        return LI.reverse()
      },
      KI = (II, LI) => {
        const eI = ((II, LI) => {
          const eI = Math.max(II.length, LI.length);
          for (let aI = 0; aI < eI; aI++) {
            var AI, XI;
            const eI = (null !== (AI = II[aI]) && void 0 !== AI ? AI : 0) - (null !== (XI = LI[aI]) && void 0 !== XI ? XI : 0);
            if (0 !== eI) return eI
          }
          return 0
        })(aI(II), aI(LI));
        if (0 !== eI) return eI > 0;
        if (II.contains(LI)) return !1;
        if (LI.contains(II)) return !0;
        const AI = II.compareDocumentPosition(LI);
        return !!(AI & Node.DOCUMENT_POSITION_PRECEDING) || !(AI & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      SI = (II, LI) => {
        var eI;
        return null !== (eI = KI(II.root, LI.root)) && void 0 !== eI ? eI : II.order > LI.order
      },
      fI = (II, LI) => LI.some((LI => !LI.contains(II) && !II.contains(LI) && !0 === KI(LI, II)));
    let GI = null,
      uI = null,
      yI = -1;
    const TI = () => {
        var II;
        const LI = null === (II = document.timeline) || void 0 === II ? void 0 : II.currentTime,
          eI = "number" === typeof LI ? LI : null;
        if (null !== eI && eI === uI && yI === (0, XI.b)()) return GI;
        let aI = null;
        const KI = [],
          TI = [...document.querySelectorAll("[data-pad-covers]")].filter(AI.j);
        for (const GI of (0, XI.e)()) {
          const II = GI.getRoot(),
            LI = !!II && (0, AI.j)(II) && !fI(II, TI);
          if (GI.shown && !LI && KI.push(GI), GI.shown = LI, !II || !LI) continue;
          const eI = {
            layer: GI,
            root: II,
            order: GI.order
          };
          aI && !SI(eI, aI) || (aI = eI)
        }
        GI = aI, uI = eI, yI = (0, XI.b)();
        for (const AI of KI)(0, XI.g)(AI);
        return GI
      },
      HI = () => {
        const II = TI();
        return !(null === II || void 0 === II || !II.layer.close) && (II.layer.close(), uI = null, !0)
      }
  },
  38961: (II, LI, eI) => {
    eI.d(LI, {
      A: () => ZI,
      B: () => jI,
      E: () => MI,
      F: () => QI,
      b: () => fI,
      f: () => FI,
      h: () => SI,
      l: () => OI,
      m: () => sI,
      o: () => CI,
      p: () => DI,
      r: () => nI,
      t: () => UI,
      w: () => NI
    });
    var AI = eI(42);
    const XI = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      aI = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      KI = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      SI = aI.filter((II => "docsButton" !== II)),
      fI = KI.filter((II => "aiHelperButton" !== II)),
      GI = "codeEditorTutorials",
      uI = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      yI = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let TI = null,
      HI = null;
    const vI = new Set,
      cI = new Set;
    let JI = null;
    const BI = new Set,
      hI = new Set;

    function pI() {
      hI.forEach((II => {
        II()
      }))
    }

    function zI() {
      if (!TI) {
        const II = AI.g.getItem(GI);
        TI = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof II && null !== II ? II : {}
        }
      }
      return TI
    }

    function dI(II) {
      const LI = zI();
      LI[II] || (TI = {
        ...LI,
        [II]: !0
      }, AI.g.setItem(GI, TI))
    }

    function CI(II) {
      return "docsOverview" === II ? aI : "aiHelperOverview" === II ? KI : HI ? XI[HI] : []
    }

    function wI(II) {
      return ("worldCodeButton" !== II || !zI().worldCodeIntroShown) && !BI.has(II)
    }

    function mI(II) {
      var LI;
      return (null === (LI = JI) || void 0 === LI ? void 0 : LI.name) === II ? JI.stepsDone : vI
    }

    function UI(II, LI) {
      if (! function(II) {
          return JI ? JI.name === II : "welcome" === II
        }(II) || !wI(LI) || mI(II).has(LI)) return !1;
      if (JI) return !0;
      const eI = uI[LI];
      return eI ? !zI()[eI] || cI.has(LI) : !zI()[yI[II]]
    }

    function sI(II) {
      var LI;
      return null !== (LI = CI(II).find((LI => UI(II, LI)))) && void 0 !== LI ? LI : null
    }

    function WI(II) {
      var LI;
      dI(yI[II]), (null === (LI = JI) || void 0 === LI ? void 0 : LI.name) === II && (JI = null)
    }

    function FI(II) {
      const LI = (JI ? [JI.name] : ["welcome", "docsOverview"]).find((LI => sI(LI) === II));
      if (!LI) return;
      mI(LI).add(II);
      const eI = uI[II];
      eI && (dI(eI), JI || cI.add(II)), null === sI(LI) && WI(LI), pI()
    }

    function lI(II, LI) {
      const eI = CI(II),
        AI = mI(II);
      for (let XI = eI.indexOf(LI) - 1; XI >= 0; XI--)
        if (AI.has(eI[XI]) && wI(eI[XI])) return eI[XI];
      return null
    }

    function nI(II, LI) {
      return null !== lI(II, LI)
    }

    function DI(II, LI) {
      const eI = lI(II, LI);
      eI && (mI(II).delete(eI), pI())
    }

    function OI(II) {
      WI(II), "welcome" === II && CI("welcome").forEach((II => {
        const LI = uI[II];
        LI && dI(LI)
      })), pI()
    }

    function MI(II) {
      JI = {
        name: II,
        stepsDone: new Set
      }, pI()
    }

    function NI() {
      (JI || 0 !== vI.size || 0 !== cI.size) && (JI = null, vI.clear(), cI.clear(), pI())
    }

    function ZI(II, LI) {
      const eI = LI ? II : HI === II ? null : HI;
      eI !== HI && (HI = eI, pI())
    }

    function jI(II, LI) {
      BI.has(II) === LI && (LI ? BI.delete(II) : BI.add(II), pI())
    }

    function QI(II) {
      return hI.add(II), () => {
        hI.delete(II)
      }
    }
  },
  9736: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);