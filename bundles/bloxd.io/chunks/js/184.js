export const id = 184;
export const ids = [184];
export const modules = {
  39773: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      MetaInventoryTutorial: () => uC
    });
    zC(10936);
    var IC = zC(81),
      wC = zC(98),
      cC = zC(2081),
      gC = zC(29),
      yC = zC(13797),
      kC = zC(1598),
      GC = zC(1992),
      vC = zC(1889),
      pC = zC(39776),
      nC = zC(1473),
      MC = zC(7492),
      NC = zC(481),
      iC = zC(1426),
      tC = zC(1435),
      JC = zC(1874),
      fC = zC(5459);

    function UC() {
      const [CC, FC] = (0, IC.useState)((() => JC.NotificationProvider.hasPopup()));
      return (0, IC.useEffect)((() => {
        const CC = () => {
          FC(JC.NotificationProvider.hasPopup())
        };
        return CC(), JC.NotificationProvider.subscribePopupChanges(CC)
      }), []), CC
    }

    function SC() {
      const CC = (0, iC.l)();
      if (UC()) return "other";
      if (0 === CC.length) return null;
      if ((0, tC.p)(CC)) return "hub";
      const FC = (0, tC.x)(CC);
      return FC === NC.v.SETTINGS ? "settings" : FC === NC.v.SEASON_PASS && (0, fC.F)() ? "blockPass" : "other"
    }
    var PC = zC(8421),
      WC = zC(1449);
    const VC = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      aC = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      HC = ".PauseMenuHub .PauseMenuSettings",
      RC = ".EverythingMenuCloseButton",
      OC = ".AccountSettingsViewProfile",
      bC = '[data-menu-tab="account"]',
      xC = ".MenuBarTabsDropdown",
      ZC = "[data-meta-inventory-row]";
    let EC = !1;

    function QC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const zC of document.querySelectorAll(CC)) {
        const CC = zC.getBoundingClientRect(),
          IC = CC.width > 0 && CC.height > 0 && (FC || CC.bottom > 0 && CC.right > 0 && CC.top < window.innerHeight && CC.left < window.innerWidth),
          wC = "function" !== typeof zC.checkVisibility || zC.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (IC && wC) return zC
      }
      return null
    }

    function DC(CC) {
      var FC;
      if ("blockPass" === CC) {
        const CC = QC(RC, !0);
        return CC && {
          element: CC,
          step: "blockPassExit"
        }
      }
      if ("hub" === CC) {
        const CC = QC(HC, !0);
        return CC && {
          element: CC,
          step: "hubSettings"
        }
      }
      if ("settings" === CC) {
        var zC;
        const CC = QC(OC, !0);
        if (CC) return {
          element: CC,
          step: "viewProfile"
        };
        const FC = null !== (zC = QC(bC, !0)) && void 0 !== zC ? zC : QC(xC, !0);
        return FC && {
          element: FC,
          step: "accountTab"
        }
      }
      const IC = QC(ZC, !0);
      if (IC) return {
        element: IC,
        step: "row"
      };
      const wC = QC(aC);
      return wC && {
        element: null !== (FC = wC.closest("[data-pad-reticle-box]")) && void 0 !== FC ? FC : wC,
        step: "opener"
      }
    }

    function uC() {
      var CC;
      const {
        t: FC
      } = (0, kC.D)(), {
        userContext: zC
      } = (0, nC.d)(), NC = (0, fC.B)(zC), {
        pathname: iC
      } = (0, cC.t)(), {
        gameState: tC
      } = (0, gC.q)(["gameState"]), JC = SC(), [UC, aC] = (0, IC.useState)(null), [HC, RC] = (0, IC.useState)(!1), OC = (0, IC.useRef)(null), [bC, xC] = (0, IC.useState)(EC), ZC = null !== (CC = null === NC || void 0 === NC ? void 0 : NC.items[NC.items.length - 1]) && void 0 !== CC ? CC : null, QC = !bC && null !== NC && !NC.tutorialSeen && null !== ZC && "landingPage" === tC && iC !== PC.b && "other" !== JC;
      (0, IC.useEffect)((() => {
        if (aC(null), RC(!1), !QC) return;
        let CC = 0;
        const FC = () => {
          const FC = DC(JC);
          aC((CC => null !== CC && null !== FC && CC.element === FC.element && CC.step === FC.step ? CC : FC)), CC++, null === FC && CC >= 6 && RC(!0)
        };
        FC();
        const zC = setInterval(FC, 500);
        return () => {
          clearInterval(zC)
        }
      }), [QC, JC, iC]);
      const uC = QC && null !== ZC && (null !== UC || null === UC && HC && null === JC),
        qC = null === UC || "row" === UC.step,
        dC = qC ? () => {
          (0, fC.g)(zC, !0)
        } : () => {
          EC = !0, xC(!0)
        },
        hC = null !== UC && "blockPassExit" === UC.step;
      if ((0, yC.l)("popup", OC, dC, uC && !hC), !uC) return null;
      let TC;
      TC = null === UC ? `${FC(VC[ZC.kind])} ${FC("metaInventory:tutorialWhere")}` : "opener" === UC.step ? `${FC(VC[ZC.kind])} ${FC("metaInventory:tutorialOpener")}` : "blockPassExit" === UC.step ? `${FC(VC.xpBoost)} ${FC("metaInventory:tutorialOpener")}` : "hubSettings" === UC.step ? FC("metaInventory:tutorialOpener") : "accountTab" === UC.step ? FC("metaInventory:tutorialAccount") : "viewProfile" === UC.step ? FC("metaInventory:tutorialViewProfile") : FC("metaInventory:tutorialRow");
      const BC = (0, WC.jsxs)(WC.Fragment, {
        children: [(0, WC.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== UC && (0, WC.jsx)(MC.c, {}), (0, WC.jsx)("span", {
            children: TC
          })]
        }), (0, WC.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, WC.jsx)(GC.k, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: dC,
            children: FC(qC ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === UC ? (0, wC.createPortal)((0, WC.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, WC.jsxs)("div", {
          ref: OC,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, WC.jsx)(MC.c, {
            className: "MetaInventoryTutorialIcon"
          }), BC]
        })
      }), (0, vC.j)()) : (0, WC.jsx)(pC.f, {
        target: UC.element,
        placement: "row" === UC.step ? "top" : "accountTab" === UC.step ? "bottom-start" : "bottom",
        boxRef: OC,
        spotlight: !hC,
        children: BC
      })
    }
  },
  39776: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => HC,
      f: () => VC,
      h: () => aC,
      l: () => NC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(98),
      yC = zC(1895),
      kC = zC(1992),
      GC = zC(1889),
      vC = zC(1654),
      pC = zC(1598),
      nC = zC(39784),
      MC = zC(1449);

    function NC(CC) {
      const [FC, zC] = (0, cC.useState)((() => (0, nC.o)(CC)));
      return (0, cC.useEffect)((() => (zC((0, nC.o)(CC)), (0, nC.P)((() => {
        zC((0, nC.o)(CC))
      })))), [CC]), FC
    }

    function iC(CC, FC) {
      "function" === typeof CC ? CC(FC) : CC && (CC.current = FC)
    }

    function tC(CC) {
      let {
        tutorial: FC,
        step: zC,
        enabled: IC = !0
      } = CC;
      const wC = NC(FC);
      return IC && wC === zC
    }

    function JC(CC, FC) {
      const zC = (0, nC.q)(CC),
        IC = zC.indexOf(FC);
      return !zC.slice(IC + 1).some((FC => (0, nC.B)(CC, FC)))
    }

    function fC(CC, FC, zC, IC) {
      let {
        tutorial: wC,
        step: cC,
        waitForClick: gC = !1,
        onPrevious: yC
      } = CC;
      const kC = FC && (0, nC.x)(wC, cC),
        GC = FC && !JC(wC, cC),
        pC = gC ? IC : zC;
      let MC = null;
      kC ? MC = () => {
        null === yC || void 0 === yC || yC(), (0, nC.t)(wC, cC)
      } : GC && (MC = () => {
        (0, nC.k)(wC)
      }), (0, vC.j)("popup", null !== pC && void 0 !== pC ? pC : zC, MC, FC && null !== pC, null, kC ? void 0 : "controller:menusSkipTutorial")
    }

    function UC(CC) {
      let {
        tutorial: FC,
        step: zC,
        text: IC,
        waitForClick: wC = !1,
        onPrevious: cC
      } = CC;
      const {
        t: gC
      } = (0, pC.D)(), yC = JC(FC, zC);
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, MC.jsx)("div", {
          className: "TutorialStepText",
          children: IC
        }), (0, MC.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, nC.x)(FC, zC) && (0, MC.jsx)(kC.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === cC || void 0 === cC || cC(), (0, nC.t)(FC, zC)
            },
            children: gC("tutorial:back")
          }), !wC && (0, MC.jsx)(kC.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nC.d)(zC)
            },
            padDefaultFocus: !0,
            children: gC(yC ? "tutorial:done" : "tutorial:next")
          }), !yC && (0, MC.jsx)(kC.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nC.k)(FC)
            },
            children: gC("tutorial:skip")
          })]
        })]
      })
    }
    const SC = 6;

    function PC(CC, FC) {
      const [zC, IC] = (0, cC.useState)(null);
      return (0, cC.useEffect)((() => {
        if (!FC || !CC) return void IC(null);
        let zC = 0,
          wC = null;
        const cC = () => {
          const FC = CC.getBoundingClientRect();
          wC && FC.left === wC.left && FC.top === wC.top && FC.width === wC.width && FC.height === wC.height || (wC = FC, IC(FC)), zC = requestAnimationFrame(cC)
        };
        return cC(), () => {
          cancelAnimationFrame(zC)
        }
      }), [CC, FC]), zC
    }

    function WC(CC) {
      let {
        rect: FC,
        margin: zC
      } = CC;
      const IC = Math.max(0, FC.top - zC),
        wC = FC.bottom + zC,
        cC = Math.max(0, FC.left - zC),
        gC = FC.right + zC;
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: IC
          }
        }), (0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: wC,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: IC,
            left: 0,
            width: cC,
            height: wC - IC
          }
        }), (0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: IC,
            left: gC,
            right: 0,
            height: wC - IC
          }
        })]
      })
    }

    function VC(CC) {
      let {
        target: FC,
        placement: zC,
        boxRef: IC,
        className: kC,
        spotlight: vC = !0,
        spotlightMargin: pC = SC,
        children: nC
      } = CC;
      const {
        getArrowProps: NC,
        getTooltipProps: iC,
        setTooltipRef: tC,
        setTriggerRef: JC,
        update: fC
      } = (0, yC.b)({
        placement: zC,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, pC]
      });
      (0, cC.useLayoutEffect)((() => {
        JC(FC)
      }), [FC, JC]);
      const UC = PC(FC, vC);
      (0, cC.useEffect)((() => {
        null === fC || void 0 === fC || fC()
      }), [UC, fC]), (0, cC.useEffect)((() => {
        if (vC || !FC || !fC) return;
        const CC = new ResizeObserver((() => {
          fC()
        }));
        return CC.observe(FC), FC.parentElement && CC.observe(FC.parentElement), () => {
          CC.disconnect()
        }
      }), [FC, vC, fC]), (0, cC.useEffect)((() => {
        vC && (null === FC || void 0 === FC || FC.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [FC, vC]);
      const VC = (0, cC.useCallback)((CC => {
        tC(CC), IC && (IC.current = CC)
      }), [tC, IC]);
      return (0, gC.createPortal)((0, MC.jsxs)(MC.Fragment, {
        children: [UC && (0, MC.jsx)(WC, {
          rect: UC,
          margin: pC
        }), (0, MC.jsxs)("div", {
          ref: VC,
          ...iC({
            className: wC()("tooltip-container SmallTextLight TutorialStep", kC)
          }),
          children: [nC, (0, MC.jsx)("div", {
            ...NC({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, GC.j)())
    }
    const aC = (0, cC.forwardRef)((function(CC, FC) {
      let {
        placement: zC = "right",
        children: IC,
        ...wC
      } = CC;
      const gC = tC(wC),
        yC = (0, cC.useRef)(null),
        kC = (0, cC.useRef)(null);
      fC(wC, gC, yC, kC);
      const [GC, vC] = (0, cC.useState)(null), pC = IC.ref, nC = (0, cC.useCallback)((CC => {
        kC.current = CC, vC(CC), iC(FC, CC), iC(pC, CC)
      }), [FC, pC]);
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, cC.cloneElement)(IC, {
          ref: nC
        }), gC && (0, MC.jsx)(VC, {
          target: GC,
          placement: zC,
          boxRef: yC,
          children: (0, MC.jsx)(UC, {
            ...wC
          })
        })]
      })
    }));

    function HC(CC) {
      const FC = tC(CC),
        zC = (0, cC.useRef)(null);
      return fC(CC, FC, zC, null), FC ? (0, gC.createPortal)((0, MC.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, MC.jsx)("div", {
          ref: zC,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, MC.jsx)(UC, {
            ...CC
          })
        })
      }), (0, GC.j)()) : null
    }
  },
  13797: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => NC,
      d: () => MC,
      e: () => wC.e,
      i: () => wC.f,
      j: () => wC.g,
      l: () => wC.j
    });
    var IC = zC(3391),
      wC = zC(1654);
    const cC = CC => {
        const FC = [];
        let zC = CC;
        for (; zC && zC !== document.body;) {
          const CC = getComputedStyle(zC).zIndex;
          "auto" !== CC && FC.push(Number(CC) || 0), zC = zC.parentElement
        }
        return FC.reverse()
      },
      gC = (CC, FC) => {
        const zC = Math.max(CC.length, FC.length);
        for (let cC = 0; cC < zC; cC++) {
          var IC, wC;
          const zC = (null !== (IC = CC[cC]) && void 0 !== IC ? IC : 0) - (null !== (wC = FC[cC]) && void 0 !== wC ? wC : 0);
          if (0 !== zC) return zC
        }
        return 0
      },
      yC = (CC, FC) => {
        const zC = gC(cC(CC), cC(FC));
        if (0 !== zC) return zC > 0;
        if (CC.contains(FC)) return !1;
        if (FC.contains(CC)) return !0;
        const IC = CC.compareDocumentPosition(FC);
        return !!(IC & Node.DOCUMENT_POSITION_PRECEDING) || !(IC & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      kC = (CC, FC) => {
        var zC;
        return null !== (zC = yC(CC.root, FC.root)) && void 0 !== zC ? zC : CC.order > FC.order
      },
      GC = (CC, FC) => FC.some((FC => !FC.contains(CC) && !CC.contains(FC) && !0 === yC(FC, CC)));
    let vC = null,
      pC = null,
      nC = -1;
    const MC = () => {
        var CC;
        const FC = null === (CC = document.timeline) || void 0 === CC ? void 0 : CC.currentTime,
          zC = "number" === typeof FC ? FC : null;
        if (null !== zC && zC === pC && nC === (0, wC.b)()) return vC;
        let cC = null;
        const gC = [],
          yC = [...document.querySelectorAll("[data-pad-covers]")].filter(IC.p);
        for (const vC of (0, wC.c)()) {
          const CC = vC.getRoot(),
            FC = !!CC && (0, IC.p)(CC) && !GC(CC, yC);
          if (vC.shown && !FC && gC.push(vC), vC.shown = FC, !CC || !FC) continue;
          const zC = {
            layer: vC,
            root: CC,
            order: vC.order
          };
          cC && !kC(zC, cC) || (cC = zC)
        }
        vC = cC, pC = zC, nC = (0, wC.b)();
        for (const IC of gC)(0, wC.d)(IC);
        return vC
      },
      NC = () => {
        const CC = MC();
        return !(null === CC || void 0 === CC || !CC.layer.close) && (CC.layer.close(), pC = null, !0)
      }
  },
  39784: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => RC,
      D: () => qC,
      G: () => dC,
      K: () => hC,
      O: () => uC,
      P: () => TC,
      c: () => kC,
      d: () => xC,
      g: () => yC,
      k: () => DC,
      o: () => OC,
      q: () => WC,
      t: () => QC,
      x: () => EC
    });
    var IC = zC(53);
    const wC = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      cC = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      gC = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      yC = cC.filter((CC => "docsButton" !== CC)),
      kC = gC.filter((CC => "aiHelperButton" !== CC)),
      GC = "codeEditorTutorials",
      vC = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      pC = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let nC = null,
      MC = null;
    const NC = new Set,
      iC = new Set;
    let tC = null;
    const JC = new Set,
      fC = new Set;

    function UC() {
      fC.forEach((CC => {
        CC()
      }))
    }

    function SC() {
      if (!nC) {
        const CC = IC.k.getItem(GC);
        nC = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof CC && null !== CC ? CC : {}
        }
      }
      return nC
    }

    function PC(CC) {
      const FC = SC();
      FC[CC] || (nC = {
        ...FC,
        [CC]: !0
      }, IC.k.setItem(GC, nC))
    }

    function WC(CC) {
      return "docsOverview" === CC ? cC : "aiHelperOverview" === CC ? gC : MC ? wC[MC] : []
    }

    function VC(CC) {
      return ("worldCodeButton" !== CC || !SC().worldCodeIntroShown) && !JC.has(CC)
    }

    function aC(CC) {
      return tC ? tC.name === CC : "welcome" === CC
    }

    function HC(CC) {
      var FC;
      return (null === (FC = tC) || void 0 === FC ? void 0 : FC.name) === CC ? tC.stepsDone : NC
    }

    function RC(CC, FC) {
      if (!aC(CC) || !VC(FC) || HC(CC).has(FC)) return !1;
      if (tC) return !0;
      const zC = vC[FC];
      return zC ? !SC()[zC] || iC.has(FC) : !SC()[pC[CC]]
    }

    function OC(CC) {
      var FC;
      return null !== (FC = WC(CC).find((FC => RC(CC, FC)))) && void 0 !== FC ? FC : null
    }

    function bC(CC) {
      var FC;
      PC(pC[CC]), (null === (FC = tC) || void 0 === FC ? void 0 : FC.name) === CC && (tC = null)
    }

    function xC(CC) {
      const FC = (tC ? [tC.name] : ["welcome", "docsOverview"]).find((FC => OC(FC) === CC));
      if (!FC) return;
      HC(FC).add(CC);
      const zC = vC[CC];
      zC && (PC(zC), tC || iC.add(CC)), null === OC(FC) && bC(FC), UC()
    }

    function ZC(CC, FC) {
      const zC = WC(CC),
        IC = HC(CC);
      for (let wC = zC.indexOf(FC) - 1; wC >= 0; wC--)
        if (IC.has(zC[wC]) && VC(zC[wC])) return zC[wC];
      return null
    }

    function EC(CC, FC) {
      return null !== ZC(CC, FC)
    }

    function QC(CC, FC) {
      const zC = ZC(CC, FC);
      zC && (HC(CC).delete(zC), UC())
    }

    function DC(CC) {
      bC(CC), "welcome" === CC && WC("welcome").forEach((CC => {
        const FC = vC[CC];
        FC && PC(FC)
      })), UC()
    }

    function uC(CC) {
      tC = {
        name: CC,
        stepsDone: new Set
      }, UC()
    }

    function qC() {
      (tC || 0 !== NC.size || 0 !== iC.size) && (tC = null, NC.clear(), iC.clear(), UC())
    }

    function dC(CC, FC) {
      const zC = FC ? CC : MC === CC ? null : MC;
      zC !== MC && (MC = zC, UC())
    }

    function hC(CC, FC) {
      JC.has(CC) === FC && (FC ? JC.delete(CC) : JC.add(CC), UC())
    }

    function TC(CC) {
      return fC.add(CC), () => {
        fC.delete(CC)
      }
    }
  },
  10936: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);