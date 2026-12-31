export const id = 184;
export const ids = [184];
export const modules = {
  40085: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      MetaInventoryTutorial: () => YU
    });
    aU(10845);
    var EU = aU(76),
      cU = aU(89),
      XU = aU(2082),
      dU = aU(28),
      HU = aU(13796),
      sU = aU(1609),
      hU = aU(2018),
      DU = aU(1906),
      vU = aU(40092),
      AU = aU(1482),
      nU = aU(7481),
      MU = aU(467),
      KU = aU(1428),
      VU = aU(1436),
      bU = aU(1897),
      CU = aU(5467);

    function rU() {
      const [UU, pU] = (0, EU.useState)((() => bU.NotificationProvider.hasPopup()));
      return (0, EU.useEffect)((() => {
        const UU = () => {
          pU(bU.NotificationProvider.hasPopup())
        };
        return UU(), bU.NotificationProvider.subscribePopupChanges(UU)
      }), []), UU
    }

    function TU() {
      const UU = (0, KU.n)();
      if (rU()) return "other";
      if (0 === UU.length) return null;
      if ((0, VU.r)(UU)) return "hub";
      const pU = (0, VU.B)(UU);
      return pU === MU.t.SETTINGS ? "settings" : pU === MU.t.SEASON_PASS && (0, CU.B)() ? "blockPass" : "other"
    }
    var fU = aU(8400),
      WU = aU(1455);
    const qU = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      lU = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      RU = ".PauseMenuHub .PauseMenuSettings",
      FU = ".EverythingMenuCloseButton",
      PU = ".AccountSettingsViewProfile",
      IU = '[data-menu-tab="account"]',
      ZU = ".MenuBarTabsDropdown",
      xU = "[data-meta-inventory-row]";
    let zU = !1;

    function BU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const aU of document.querySelectorAll(UU)) {
        const UU = aU.getBoundingClientRect(),
          EU = UU.width > 0 && UU.height > 0 && (pU || UU.bottom > 0 && UU.right > 0 && UU.top < window.innerHeight && UU.left < window.innerWidth),
          cU = "function" !== typeof aU.checkVisibility || aU.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (EU && cU) return aU
      }
      return null
    }

    function uU(UU) {
      var pU;
      if ("blockPass" === UU) {
        const UU = BU(FU, !0);
        return UU && {
          element: UU,
          step: "blockPassExit"
        }
      }
      if ("hub" === UU) {
        const UU = BU(RU, !0);
        return UU && {
          element: UU,
          step: "hubSettings"
        }
      }
      if ("settings" === UU) {
        var aU;
        const UU = BU(PU, !0);
        if (UU) return {
          element: UU,
          step: "viewProfile"
        };
        const pU = null !== (aU = BU(IU, !0)) && void 0 !== aU ? aU : BU(ZU, !0);
        return pU && {
          element: pU,
          step: "accountTab"
        }
      }
      const EU = BU(xU, !0);
      if (EU) return {
        element: EU,
        step: "row"
      };
      const cU = BU(lU);
      return cU && {
        element: null !== (pU = cU.closest("[data-pad-reticle-box]")) && void 0 !== pU ? pU : cU,
        step: "opener"
      }
    }

    function YU() {
      var UU;
      const {
        t: pU
      } = (0, sU.J)(), {
        userContext: aU
      } = (0, AU.d)(), MU = (0, CU.z)(aU), {
        pathname: KU
      } = (0, XU.u)(), {
        gameState: VU
      } = (0, dU.o)(["gameState"]), bU = TU(), [rU, lU] = (0, EU.useState)(null), [RU, FU] = (0, EU.useState)(!1), PU = (0, EU.useRef)(null), [IU, ZU] = (0, EU.useState)(zU), xU = null !== (UU = null === MU || void 0 === MU ? void 0 : MU.items[MU.items.length - 1]) && void 0 !== UU ? UU : null, BU = !IU && null !== MU && !MU.tutorialSeen && null !== xU && "landingPage" === VU && KU !== fU.b && "other" !== bU;
      (0, EU.useEffect)((() => {
        if (lU(null), FU(!1), !BU) return;
        let UU = 0;
        const pU = () => {
          const pU = uU(bU);
          lU((UU => null !== UU && null !== pU && UU.element === pU.element && UU.step === pU.step ? UU : pU)), UU++, null === pU && UU >= 6 && FU(!0)
        };
        pU();
        const aU = setInterval(pU, 500);
        return () => {
          clearInterval(aU)
        }
      }), [BU, bU, KU]);
      const YU = BU && null !== xU && (null !== rU || null === rU && RU && null === bU),
        NU = null === rU || "row" === rU.step,
        LU = NU ? () => {
          (0, CU.k)(aU, !0)
        } : () => {
          zU = !0, ZU(!0)
        },
        GU = null !== rU && "blockPassExit" === rU.step;
      if ((0, HU.n)("popup", PU, LU, YU && !GU), !YU) return null;
      let SU;
      SU = null === rU ? `${pU(qU[xU.kind])} ${pU("metaInventory:tutorialWhere")}` : "opener" === rU.step ? `${pU(qU[xU.kind])} ${pU("metaInventory:tutorialOpener")}` : "blockPassExit" === rU.step ? `${pU(qU.xpBoost)} ${pU("metaInventory:tutorialOpener")}` : "hubSettings" === rU.step ? pU("metaInventory:tutorialOpener") : "accountTab" === rU.step ? pU("metaInventory:tutorialAccount") : "viewProfile" === rU.step ? pU("metaInventory:tutorialViewProfile") : pU("metaInventory:tutorialRow");
      const iU = (0, WU.jsxs)(WU.Fragment, {
        children: [(0, WU.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== rU && (0, WU.jsx)(nU.e, {}), (0, WU.jsx)("span", {
            children: SU
          })]
        }), (0, WU.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, WU.jsx)(hU.e, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: LU,
            children: pU(NU ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === rU ? (0, cU.createPortal)((0, WU.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, WU.jsxs)("div", {
          ref: PU,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, WU.jsx)(nU.e, {
            className: "MetaInventoryTutorialIcon"
          }), iU]
        })
      }), (0, DU.j)()) : (0, WU.jsx)(vU.f, {
        target: rU.element,
        placement: "row" === rU.step ? "top" : "accountTab" === rU.step ? "bottom-start" : "bottom",
        boxRef: PU,
        spotlight: !GU,
        children: iU
      })
    }
  },
  40092: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => RU,
      f: () => qU,
      g: () => lU,
      j: () => MU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(89),
      HU = aU(1910),
      sU = aU(2018),
      hU = aU(1906),
      DU = aU(1673),
      vU = aU(1609),
      AU = aU(40095),
      nU = aU(1455);

    function MU(UU) {
      const [pU, aU] = (0, XU.useState)((() => (0, AU.m)(UU)));
      return (0, XU.useEffect)((() => (aU((0, AU.m)(UU)), (0, AU.O)((() => {
        aU((0, AU.m)(UU))
      })))), [UU]), pU
    }

    function KU(UU, pU) {
      "function" === typeof UU ? UU(pU) : UU && (UU.current = pU)
    }

    function VU(UU) {
      let {
        tutorial: pU,
        step: aU,
        enabled: EU = !0
      } = UU;
      const cU = MU(pU);
      return EU && cU === aU
    }

    function bU(UU, pU) {
      const aU = (0, AU.o)(UU),
        EU = aU.indexOf(pU);
      return !aU.slice(EU + 1).some((pU => (0, AU.y)(UU, pU)))
    }

    function CU(UU, pU, aU, EU) {
      let {
        tutorial: cU,
        step: XU,
        waitForClick: dU = !1,
        onPrevious: HU
      } = UU;
      const sU = pU && (0, AU.u)(cU, XU),
        hU = pU && !bU(cU, XU),
        vU = dU ? EU : aU;
      let nU = null;
      sU ? nU = () => {
        null === HU || void 0 === HU || HU(), (0, AU.s)(cU, XU)
      } : hU && (nU = () => {
        (0, AU.l)(cU)
      }), (0, DU.x)("popup", null !== vU && void 0 !== vU ? vU : aU, nU, pU && null !== vU, null, sU ? void 0 : "controller:menusSkipTutorial")
    }

    function rU(UU) {
      let {
        tutorial: pU,
        step: aU,
        text: EU,
        waitForClick: cU = !1,
        onPrevious: XU
      } = UU;
      const {
        t: dU
      } = (0, vU.J)(), HU = bU(pU, aU);
      return (0, nU.jsxs)(nU.Fragment, {
        children: [(0, nU.jsx)("div", {
          className: "TutorialStepText",
          children: EU
        }), (0, nU.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, AU.u)(pU, aU) && (0, nU.jsx)(sU.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === XU || void 0 === XU || XU(), (0, AU.s)(pU, aU)
            },
            children: dU("tutorial:back")
          }), !cU && (0, nU.jsx)(sU.c, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.i)(aU)
            },
            padDefaultFocus: !0,
            children: dU(HU ? "tutorial:done" : "tutorial:next")
          }), !HU && (0, nU.jsx)(sU.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.l)(pU)
            },
            children: dU("tutorial:skip")
          })]
        })]
      })
    }
    const TU = 6;

    function fU(UU, pU) {
      const [aU, EU] = (0, XU.useState)(null);
      return (0, XU.useEffect)((() => {
        if (!pU || !UU) return void EU(null);
        let aU = 0,
          cU = null;
        const XU = () => {
          const pU = UU.getBoundingClientRect();
          cU && pU.left === cU.left && pU.top === cU.top && pU.width === cU.width && pU.height === cU.height || (cU = pU, EU(pU)), aU = requestAnimationFrame(XU)
        };
        return XU(), () => {
          cancelAnimationFrame(aU)
        }
      }), [UU, pU]), aU
    }

    function WU(UU) {
      let {
        rect: pU,
        margin: aU
      } = UU;
      const EU = Math.max(0, pU.top - aU),
        cU = pU.bottom + aU,
        XU = Math.max(0, pU.left - aU),
        dU = pU.right + aU;
      return (0, nU.jsxs)(nU.Fragment, {
        children: [(0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: EU
          }
        }), (0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: cU,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EU,
            left: 0,
            width: XU,
            height: cU - EU
          }
        }), (0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EU,
            left: dU,
            right: 0,
            height: cU - EU
          }
        })]
      })
    }

    function qU(UU) {
      let {
        target: pU,
        placement: aU,
        boxRef: EU,
        className: sU,
        spotlight: DU = !0,
        spotlightMargin: vU = TU,
        children: AU
      } = UU;
      const {
        getArrowProps: MU,
        getTooltipProps: KU,
        setTooltipRef: VU,
        setTriggerRef: bU,
        update: CU
      } = (0, HU.b)({
        placement: aU,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, vU]
      });
      (0, XU.useLayoutEffect)((() => {
        bU(pU)
      }), [pU, bU]);
      const rU = fU(pU, DU);
      (0, XU.useEffect)((() => {
        null === CU || void 0 === CU || CU()
      }), [rU, CU]), (0, XU.useEffect)((() => {
        if (DU || !pU || !CU) return;
        const UU = new ResizeObserver((() => {
          CU()
        }));
        return UU.observe(pU), pU.parentElement && UU.observe(pU.parentElement), () => {
          UU.disconnect()
        }
      }), [pU, DU, CU]), (0, XU.useEffect)((() => {
        DU && (null === pU || void 0 === pU || pU.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [pU, DU]);
      const qU = (0, XU.useCallback)((UU => {
        VU(UU), EU && (EU.current = UU)
      }), [VU, EU]);
      return (0, dU.createPortal)((0, nU.jsxs)(nU.Fragment, {
        children: [rU && (0, nU.jsx)(WU, {
          rect: rU,
          margin: vU
        }), (0, nU.jsxs)("div", {
          ref: qU,
          ...KU({
            className: cU()("tooltip-container SmallTextLight TutorialStep", sU)
          }),
          children: [AU, (0, nU.jsx)("div", {
            ...MU({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, hU.j)())
    }
    const lU = (0, XU.forwardRef)((function(UU, pU) {
      let {
        placement: aU = "right",
        children: EU,
        ...cU
      } = UU;
      const dU = VU(cU),
        HU = (0, XU.useRef)(null),
        sU = (0, XU.useRef)(null);
      CU(cU, dU, HU, sU);
      const [hU, DU] = (0, XU.useState)(null), vU = EU.ref, AU = (0, XU.useCallback)((UU => {
        sU.current = UU, DU(UU), KU(pU, UU), KU(vU, UU)
      }), [pU, vU]);
      return (0, nU.jsxs)(nU.Fragment, {
        children: [(0, XU.cloneElement)(EU, {
          ref: AU
        }), dU && (0, nU.jsx)(qU, {
          target: hU,
          placement: aU,
          boxRef: HU,
          children: (0, nU.jsx)(rU, {
            ...cU
          })
        })]
      })
    }));

    function RU(UU) {
      const pU = VU(UU),
        aU = (0, XU.useRef)(null);
      return CU(UU, pU, aU, null), pU ? (0, dU.createPortal)((0, nU.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, nU.jsx)("div", {
          ref: aU,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, nU.jsx)(rU, {
            ...UU
          })
        })
      }), (0, hU.j)()) : null
    }
  },
  13796: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => MU,
      f: () => nU,
      g: () => cU.n,
      j: () => cU.r,
      k: () => cU.u,
      n: () => cU.x
    });
    var EU = aU(3384),
      cU = aU(1673);
    const XU = UU => {
        const pU = [];
        let aU = UU;
        for (; aU && aU !== document.body;) {
          const UU = getComputedStyle(aU).zIndex;
          "auto" !== UU && pU.push(Number(UU) || 0), aU = aU.parentElement
        }
        return pU.reverse()
      },
      dU = (UU, pU) => {
        const aU = Math.max(UU.length, pU.length);
        for (let XU = 0; XU < aU; XU++) {
          var EU, cU;
          const aU = (null !== (EU = UU[XU]) && void 0 !== EU ? EU : 0) - (null !== (cU = pU[XU]) && void 0 !== cU ? cU : 0);
          if (0 !== aU) return aU
        }
        return 0
      },
      HU = (UU, pU) => {
        const aU = dU(XU(UU), XU(pU));
        if (0 !== aU) return aU > 0;
        if (UU.contains(pU)) return !1;
        if (pU.contains(UU)) return !0;
        const EU = UU.compareDocumentPosition(pU);
        return !!(EU & Node.DOCUMENT_POSITION_PRECEDING) || !(EU & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      sU = (UU, pU) => {
        var aU;
        return null !== (aU = HU(UU.root, pU.root)) && void 0 !== aU ? aU : UU.order > pU.order
      },
      hU = (UU, pU) => pU.some((pU => !pU.contains(UU) && !UU.contains(pU) && !0 === HU(pU, UU)));
    let DU = null,
      vU = null,
      AU = -1;
    const nU = () => {
        var UU;
        const pU = null === (UU = document.timeline) || void 0 === UU ? void 0 : UU.currentTime,
          aU = "number" === typeof pU ? pU : null;
        if (null !== aU && aU === vU && AU === (0, cU.c)()) return DU;
        let XU = null;
        const dU = [],
          HU = [...document.querySelectorAll("[data-pad-covers]")].filter(EU.p);
        for (const DU of (0, cU.f)()) {
          const UU = DU.getRoot(),
            pU = !!UU && (0, EU.p)(UU) && !hU(UU, HU);
          if (DU.shown && !pU && dU.push(DU), DU.shown = pU, !UU || !pU) continue;
          const aU = {
            layer: DU,
            root: UU,
            order: DU.order
          };
          XU && !sU(aU, XU) || (XU = aU)
        }
        DU = XU, vU = aU, AU = (0, cU.c)();
        for (const EU of dU)(0, cU.j)(EU);
        return DU
      },
      MU = () => {
        const UU = nU();
        return !(null === UU || void 0 === UU || !UU.layer.close) && (UU.layer.close(), vU = null, !0)
      }
  },
  40095: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => NU,
      D: () => LU,
      G: () => GU,
      K: () => YU,
      O: () => SU,
      e: () => sU,
      i: () => ZU,
      j: () => HU,
      l: () => uU,
      m: () => PU,
      o: () => WU,
      s: () => BU,
      u: () => zU,
      y: () => FU
    });
    var EU = aU(43);
    const cU = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      XU = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      dU = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      HU = XU.filter((UU => "docsButton" !== UU)),
      sU = dU.filter((UU => "aiHelperButton" !== UU)),
      hU = "codeEditorTutorials",
      DU = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      vU = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let AU = null,
      nU = null;
    const MU = new Set,
      KU = new Set;
    let VU = null;
    const bU = new Set,
      CU = new Set;

    function rU() {
      CU.forEach((UU => {
        UU()
      }))
    }

    function TU() {
      if (!AU) {
        const UU = EU.g.getItem(hU);
        AU = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof UU && null !== UU ? UU : {}
        }
      }
      return AU
    }

    function fU(UU) {
      const pU = TU();
      pU[UU] || (AU = {
        ...pU,
        [UU]: !0
      }, EU.g.setItem(hU, AU))
    }

    function WU(UU) {
      return "docsOverview" === UU ? XU : "aiHelperOverview" === UU ? dU : nU ? cU[nU] : []
    }

    function qU(UU) {
      return ("worldCodeButton" !== UU || !TU().worldCodeIntroShown) && !bU.has(UU)
    }

    function lU(UU) {
      return VU ? VU.name === UU : "welcome" === UU
    }

    function RU(UU) {
      var pU;
      return (null === (pU = VU) || void 0 === pU ? void 0 : pU.name) === UU ? VU.stepsDone : MU
    }

    function FU(UU, pU) {
      if (!lU(UU) || !qU(pU) || RU(UU).has(pU)) return !1;
      if (VU) return !0;
      const aU = DU[pU];
      return aU ? !TU()[aU] || KU.has(pU) : !TU()[vU[UU]]
    }

    function PU(UU) {
      var pU;
      return null !== (pU = WU(UU).find((pU => FU(UU, pU)))) && void 0 !== pU ? pU : null
    }

    function IU(UU) {
      var pU;
      fU(vU[UU]), (null === (pU = VU) || void 0 === pU ? void 0 : pU.name) === UU && (VU = null)
    }

    function ZU(UU) {
      const pU = (VU ? [VU.name] : ["welcome", "docsOverview"]).find((pU => PU(pU) === UU));
      if (!pU) return;
      RU(pU).add(UU);
      const aU = DU[UU];
      aU && (fU(aU), VU || KU.add(UU)), null === PU(pU) && IU(pU), rU()
    }

    function xU(UU, pU) {
      const aU = WU(UU),
        EU = RU(UU);
      for (let cU = aU.indexOf(pU) - 1; cU >= 0; cU--)
        if (EU.has(aU[cU]) && qU(aU[cU])) return aU[cU];
      return null
    }

    function zU(UU, pU) {
      return null !== xU(UU, pU)
    }

    function BU(UU, pU) {
      const aU = xU(UU, pU);
      aU && (RU(UU).delete(aU), rU())
    }

    function uU(UU) {
      IU(UU), "welcome" === UU && WU("welcome").forEach((UU => {
        const pU = DU[UU];
        pU && fU(pU)
      })), rU()
    }

    function YU(UU) {
      VU = {
        name: UU,
        stepsDone: new Set
      }, rU()
    }

    function NU() {
      (VU || 0 !== MU.size || 0 !== KU.size) && (VU = null, MU.clear(), KU.clear(), rU())
    }

    function LU(UU, pU) {
      const aU = pU ? UU : nU === UU ? null : nU;
      aU !== nU && (nU = aU, rU())
    }

    function GU(UU, pU) {
      bU.has(UU) === pU && (pU ? bU.delete(UU) : bU.add(UU), rU())
    }

    function SU(UU) {
      return CU.add(UU), () => {
        CU.delete(UU)
      }
    }
  },
  10845: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);