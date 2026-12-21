export const id = 173;
export const ids = [173];
export const modules = {
  38557: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      MetaInventoryTutorial: () => BE
    });
    XE(9902);
    var uE = XE(86),
      OE = XE(105),
      pE = XE(2059),
      lE = XE(25),
      UE = XE(12544),
      DE = XE(1530),
      qE = XE(1991),
      CE = XE(1865),
      IE = XE(38560),
      cE = XE(1441),
      LE = XE(6682),
      ME = XE(452),
      eE = XE(1394),
      AE = XE(1401),
      PE = XE(1850),
      oE = XE(5339);

    function JE() {
      const EE = (0, eE.j)();
      if (function() {
          const [EE, mE] = (0, uE.useState)((() => PE.NotificationProvider.hasPopup()));
          return (0, uE.useEffect)((() => {
            const EE = () => {
              mE(PE.NotificationProvider.hasPopup())
            };
            return EE(), PE.NotificationProvider.subscribePopupChanges(EE)
          }), []), EE
        }()) return "other";
      if (0 === EE.length) return null;
      if ((0, AE.p)(EE)) return "hub";
      const mE = (0, AE.x)(EE);
      return mE === ME.o.SETTINGS ? "settings" : mE === ME.o.SEASON_PASS && (0, oE.L)() ? "blockPass" : "other"
    }
    var TE = XE(7598),
      yE = XE(1412);
    const bE = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      HE = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      hE = ".PauseMenuHub .PauseMenuSettings",
      jE = ".EverythingMenuCloseButton",
      zE = ".AccountSettingsViewProfile",
      QE = '[data-menu-tab="account"]',
      SE = ".MenuBarTabsDropdown",
      iE = "[data-meta-inventory-row]";
    let sE = !1;

    function RE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const XE of document.querySelectorAll(EE)) {
        const EE = XE.getBoundingClientRect(),
          uE = EE.width > 0 && EE.height > 0 && (mE || EE.bottom > 0 && EE.right > 0 && EE.top < window.innerHeight && EE.left < window.innerWidth),
          OE = "function" !== typeof XE.checkVisibility || XE.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (uE && OE) return XE
      }
      return null
    }

    function BE() {
      var EE;
      const {
        t: mE
      } = (0, DE.F)(), {
        userContext: XE
      } = (0, cE.d)(), ME = (0, oE.I)(XE), {
        pathname: eE
      } = (0, pE.w)(), {
        gameState: AE
      } = (0, lE.m)(["gameState"]), PE = JE(), [BE, fE] = (0, uE.useState)(null), [KE, gE] = (0, uE.useState)(!1), WE = (0, uE.useRef)(null), [xE, NE] = (0, uE.useState)(sE), FE = null !== (EE = null === ME || void 0 === ME ? void 0 : ME.items[ME.items.length - 1]) && void 0 !== EE ? EE : null, wE = !xE && null !== ME && !ME.tutorialSeen && null !== FE && "landingPage" === AE && eE !== TE.d && "other" !== PE;
      (0, uE.useEffect)((() => {
        if (fE(null), gE(!1), !wE) return;
        let EE = 0;
        const mE = () => {
          const mE = function(EE) {
            if ("blockPass" === EE) {
              const EE = RE(jE, !0);
              return EE && {
                element: EE,
                step: "blockPassExit"
              }
            }
            if ("hub" === EE) {
              const EE = RE(hE, !0);
              return EE && {
                element: EE,
                step: "hubSettings"
              }
            }
            if ("settings" === EE) {
              var mE;
              const EE = RE(zE, !0);
              if (EE) return {
                element: EE,
                step: "viewProfile"
              };
              const XE = null !== (mE = RE(QE, !0)) && void 0 !== mE ? mE : RE(SE, !0);
              return XE && {
                element: XE,
                step: "accountTab"
              }
            }
            const XE = RE(iE, !0);
            if (XE) return {
              element: XE,
              step: "row"
            };
            const uE = RE(HE);
            return uE && {
              element: uE,
              step: "opener"
            }
          }(PE);
          fE((EE => null !== EE && null !== mE && EE.element === mE.element && EE.step === mE.step ? EE : mE)), EE++, null === mE && EE >= 6 && gE(!0)
        };
        mE();
        const XE = setInterval(mE, 500);
        return () => {
          clearInterval(XE)
        }
      }), [wE, PE, eE]);
      const GE = wE && null !== FE && (null !== BE || null === BE && KE && null === PE),
        vE = null === BE || "row" === BE.step,
        nE = vE ? () => {
          (0, oE.o)(XE, !0)
        } : () => {
          sE = !0, NE(!0)
        },
        VE = null !== BE && "blockPassExit" === BE.step;
      if ((0, UE.m)("popup", WE, nE, GE && !VE), !GE) return null;
      let YE;
      YE = null === BE ? `${mE(bE[FE.kind])} ${mE("metaInventory:tutorialWhere")}` : "opener" === BE.step ? `${mE(bE[FE.kind])} ${mE("metaInventory:tutorialOpener")}` : "blockPassExit" === BE.step ? `${mE(bE.xpBoost)} ${mE("metaInventory:tutorialOpener")}` : "hubSettings" === BE.step ? mE("metaInventory:tutorialOpener") : "accountTab" === BE.step ? mE("metaInventory:tutorialAccount") : "viewProfile" === BE.step ? mE("metaInventory:tutorialViewProfile") : mE("metaInventory:tutorialRow");
      const kE = (0, yE.jsxs)(yE.Fragment, {
        children: [(0, yE.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== BE && (0, yE.jsx)(LE.d, {}), (0, yE.jsx)("span", {
            children: YE
          })]
        }), (0, yE.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, yE.jsx)(qE.j, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: nE,
            children: mE(vE ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === BE ? (0, OE.createPortal)((0, yE.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, yE.jsxs)("div", {
          ref: WE,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, yE.jsx)(LE.d, {
            className: "MetaInventoryTutorialIcon"
          }), kE]
        })
      }), (0, CE.k)()) : (0, yE.jsx)(IE.d, {
        target: BE.element,
        placement: "row" === BE.step ? "top" : "accountTab" === BE.step ? "bottom-start" : "bottom",
        boxRef: WE,
        spotlight: !VE,
        children: kE
      })
    }
  },
  38560: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => hE,
      d: () => bE,
      f: () => HE,
      j: () => ME
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(105),
      UE = XE(1870),
      DE = XE(1991),
      qE = XE(1865),
      CE = XE(1623),
      IE = XE(1530),
      cE = XE(38564),
      LE = XE(1412);

    function ME(EE) {
      const [mE, XE] = (0, pE.useState)((() => (0, cE.p)(EE)));
      return (0, pE.useEffect)((() => (XE((0, cE.p)(EE)), (0, cE.H)((() => {
        XE((0, cE.p)(EE))
      })))), [EE]), mE
    }

    function eE(EE, mE) {
      "function" === typeof EE ? EE(mE) : EE && (EE.current = mE)
    }

    function AE(EE) {
      let {
        tutorial: mE,
        step: XE,
        enabled: uE = !0
      } = EE;
      const OE = ME(mE);
      return uE && OE === XE
    }

    function PE(EE, mE) {
      const XE = (0, cE.s)(EE),
        uE = XE.indexOf(mE);
      return !XE.slice(uE + 1).some((mE => (0, cE.y)(EE, mE)))
    }

    function oE(EE, mE, XE, uE) {
      let {
        tutorial: OE,
        step: pE,
        waitForClick: lE = !1,
        onPrevious: UE
      } = EE;
      const DE = mE && (0, cE.v)(OE, pE),
        qE = mE && !PE(OE, pE),
        IE = lE ? uE : XE;
      let LE = null;
      DE ? LE = () => {
        null === UE || void 0 === UE || UE(), (0, cE.t)(OE, pE)
      } : qE && (LE = () => {
        (0, cE.l)(OE)
      }), (0, CE.q)("popup", null !== IE && void 0 !== IE ? IE : XE, LE, mE && null !== IE, null, DE ? void 0 : "controller:menusSkipTutorial")
    }

    function JE(EE) {
      let {
        tutorial: mE,
        step: XE,
        text: uE,
        waitForClick: OE = !1,
        onPrevious: pE
      } = EE;
      const {
        t: lE
      } = (0, IE.F)(), UE = PE(mE, XE);
      return (0, LE.jsxs)(LE.Fragment, {
        children: [(0, LE.jsx)("div", {
          className: "TutorialStepText",
          children: uE
        }), (0, LE.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, cE.v)(mE, XE) && (0, LE.jsx)(DE.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === pE || void 0 === pE || pE(), (0, cE.t)(mE, XE)
            },
            children: lE("tutorial:back")
          }), !OE && (0, LE.jsx)(DE.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, cE.f)(XE)
            },
            padDefaultFocus: !0,
            children: lE(UE ? "tutorial:done" : "tutorial:next")
          }), !UE && (0, LE.jsx)(DE.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, cE.l)(mE)
            },
            children: lE("tutorial:skip")
          })]
        })]
      })
    }
    const TE = 6;

    function yE(EE) {
      let {
        rect: mE,
        margin: XE
      } = EE;
      const uE = Math.max(0, mE.top - XE),
        OE = mE.bottom + XE,
        pE = Math.max(0, mE.left - XE),
        lE = mE.right + XE;
      return (0, LE.jsxs)(LE.Fragment, {
        children: [(0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: uE
          }
        }), (0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: OE,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: uE,
            left: 0,
            width: pE,
            height: OE - uE
          }
        }), (0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: uE,
            left: lE,
            right: 0,
            height: OE - uE
          }
        })]
      })
    }

    function bE(EE) {
      let {
        target: mE,
        placement: XE,
        boxRef: uE,
        className: DE,
        spotlight: CE = !0,
        spotlightMargin: IE = TE,
        children: cE
      } = EE;
      const {
        getArrowProps: ME,
        getTooltipProps: eE,
        setTooltipRef: AE,
        setTriggerRef: PE,
        update: oE
      } = (0, UE.c)({
        placement: XE,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, IE]
      });
      (0, pE.useLayoutEffect)((() => {
        PE(mE)
      }), [mE, PE]);
      const JE = function(EE, mE) {
        const [XE, uE] = (0, pE.useState)(null);
        return (0, pE.useEffect)((() => {
          if (!mE || !EE) return void uE(null);
          let XE = 0,
            OE = null;
          const pE = () => {
            const mE = EE.getBoundingClientRect();
            OE && mE.left === OE.left && mE.top === OE.top && mE.width === OE.width && mE.height === OE.height || (OE = mE, uE(mE)), XE = requestAnimationFrame(pE)
          };
          return pE(), () => {
            cancelAnimationFrame(XE)
          }
        }), [EE, mE]), XE
      }(mE, CE);
      (0, pE.useEffect)((() => {
        null === oE || void 0 === oE || oE()
      }), [JE, oE]), (0, pE.useEffect)((() => {
        if (CE || !mE || !oE) return;
        const EE = new ResizeObserver((() => {
          oE()
        }));
        return EE.observe(mE), mE.parentElement && EE.observe(mE.parentElement), () => {
          EE.disconnect()
        }
      }), [mE, CE, oE]), (0, pE.useEffect)((() => {
        CE && (null === mE || void 0 === mE || mE.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [mE, CE]);
      const bE = (0, pE.useCallback)((EE => {
        AE(EE), uE && (uE.current = EE)
      }), [AE, uE]);
      return (0, lE.createPortal)((0, LE.jsxs)(LE.Fragment, {
        children: [JE && (0, LE.jsx)(yE, {
          rect: JE,
          margin: IE
        }), (0, LE.jsxs)("div", {
          ref: bE,
          ...eE({
            className: OE()("tooltip-container SmallTextLight TutorialStep", DE)
          }),
          children: [cE, (0, LE.jsx)("div", {
            ...ME({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, qE.k)())
    }
    const HE = (0, pE.forwardRef)((function(EE, mE) {
      let {
        placement: XE = "right",
        children: uE,
        ...OE
      } = EE;
      const lE = AE(OE),
        UE = (0, pE.useRef)(null),
        DE = (0, pE.useRef)(null);
      oE(OE, lE, UE, DE);
      const [qE, CE] = (0, pE.useState)(null), IE = uE.ref, cE = (0, pE.useCallback)((EE => {
        DE.current = EE, CE(EE), eE(mE, EE), eE(IE, EE)
      }), [mE, IE]);
      return (0, LE.jsxs)(LE.Fragment, {
        children: [(0, pE.cloneElement)(uE, {
          ref: cE
        }), lE && (0, LE.jsx)(bE, {
          target: qE,
          placement: XE,
          boxRef: UE,
          children: (0, LE.jsx)(JE, {
            ...OE
          })
        })]
      })
    }));

    function hE(EE) {
      const mE = AE(EE),
        XE = (0, pE.useRef)(null);
      return oE(EE, mE, XE, null), mE ? (0, lE.createPortal)((0, LE.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, LE.jsx)("div", {
          ref: XE,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, LE.jsx)(JE, {
            ...EE
          })
        })
      }), (0, qE.k)()) : null
    }
  },
  12544: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => LE,
      d: () => cE,
      g: () => OE.k,
      i: () => OE.m,
      j: () => OE.n,
      m: () => OE.q
    });
    var uE = XE(3152),
      OE = XE(1623);
    const pE = EE => {
        const mE = [];
        let XE = EE;
        for (; XE && XE !== document.body;) {
          const EE = getComputedStyle(XE).zIndex;
          "auto" !== EE && mE.push(Number(EE) || 0), XE = XE.parentElement
        }
        return mE.reverse()
      },
      lE = (EE, mE) => {
        const XE = ((EE, mE) => {
          const XE = Math.max(EE.length, mE.length);
          for (let pE = 0; pE < XE; pE++) {
            var uE, OE;
            const XE = (null !== (uE = EE[pE]) && void 0 !== uE ? uE : 0) - (null !== (OE = mE[pE]) && void 0 !== OE ? OE : 0);
            if (0 !== XE) return XE
          }
          return 0
        })(pE(EE), pE(mE));
        if (0 !== XE) return XE > 0;
        if (EE.contains(mE)) return !1;
        if (mE.contains(EE)) return !0;
        const uE = EE.compareDocumentPosition(mE);
        return !!(uE & Node.DOCUMENT_POSITION_PRECEDING) || !(uE & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      UE = (EE, mE) => {
        var XE;
        return null !== (XE = lE(EE.root, mE.root)) && void 0 !== XE ? XE : EE.order > mE.order
      },
      DE = (EE, mE) => mE.some((mE => !mE.contains(EE) && !EE.contains(mE) && !0 === lE(mE, EE)));
    let qE = null,
      CE = null,
      IE = -1;
    const cE = () => {
        var EE;
        const mE = null === (EE = document.timeline) || void 0 === EE ? void 0 : EE.currentTime,
          XE = "number" === typeof mE ? mE : null;
        if (null !== XE && XE === CE && IE === (0, OE.e)()) return qE;
        let pE = null;
        const lE = [],
          cE = [...document.querySelectorAll("[data-pad-covers]")].filter(uE.p);
        for (const qE of (0, OE.i)()) {
          const EE = qE.getRoot(),
            mE = !!EE && (0, uE.p)(EE) && !DE(EE, cE);
          if (qE.shown && !mE && lE.push(qE), qE.shown = mE, !EE || !mE) continue;
          const XE = {
            layer: qE,
            root: EE,
            order: qE.order
          };
          pE && !UE(XE, pE) || (pE = XE)
        }
        qE = pE, CE = XE, IE = (0, OE.e)();
        for (const uE of lE)(0, OE.j)(uE);
        return qE
      },
      LE = () => {
        const EE = cE();
        return !(null === EE || void 0 === EE || !EE.layer.close) && (EE.layer.close(), CE = null, !0)
      }
  },
  38564: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => KE,
      D: () => gE,
      F: () => WE,
      G: () => fE,
      H: () => xE,
      b: () => DE,
      f: () => SE,
      i: () => UE,
      l: () => BE,
      p: () => zE,
      s: () => bE,
      t: () => RE,
      v: () => sE,
      y: () => jE
    });
    var uE = XE(51);
    const OE = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      pE = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      lE = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      UE = pE.filter((EE => "docsButton" !== EE)),
      DE = lE.filter((EE => "aiHelperButton" !== EE)),
      qE = "codeEditorTutorials",
      CE = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      IE = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let cE = null,
      LE = null;
    const ME = new Set,
      eE = new Set;
    let AE = null;
    const PE = new Set,
      oE = new Set;

    function JE() {
      oE.forEach((EE => {
        EE()
      }))
    }

    function TE() {
      if (!cE) {
        const EE = uE.f.getItem(qE);
        cE = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof EE && null !== EE ? EE : {}
        }
      }
      return cE
    }

    function yE(EE) {
      const mE = TE();
      mE[EE] || (cE = {
        ...mE,
        [EE]: !0
      }, uE.f.setItem(qE, cE))
    }

    function bE(EE) {
      return "docsOverview" === EE ? pE : "aiHelperOverview" === EE ? lE : LE ? OE[LE] : []
    }

    function HE(EE) {
      return ("worldCodeButton" !== EE || !TE().worldCodeIntroShown) && !PE.has(EE)
    }

    function hE(EE) {
      var mE;
      return (null === (mE = AE) || void 0 === mE ? void 0 : mE.name) === EE ? AE.stepsDone : ME
    }

    function jE(EE, mE) {
      if (! function(EE) {
          return AE ? AE.name === EE : "welcome" === EE
        }(EE) || !HE(mE) || hE(EE).has(mE)) return !1;
      if (AE) return !0;
      const XE = CE[mE];
      return XE ? !TE()[XE] || eE.has(mE) : !TE()[IE[EE]]
    }

    function zE(EE) {
      var mE;
      return null !== (mE = bE(EE).find((mE => jE(EE, mE)))) && void 0 !== mE ? mE : null
    }

    function QE(EE) {
      var mE;
      yE(IE[EE]), (null === (mE = AE) || void 0 === mE ? void 0 : mE.name) === EE && (AE = null)
    }

    function SE(EE) {
      const mE = (AE ? [AE.name] : ["welcome", "docsOverview"]).find((mE => zE(mE) === EE));
      if (!mE) return;
      hE(mE).add(EE);
      const XE = CE[EE];
      XE && (yE(XE), AE || eE.add(EE)), null === zE(mE) && QE(mE), JE()
    }

    function iE(EE, mE) {
      const XE = bE(EE),
        uE = hE(EE);
      for (let OE = XE.indexOf(mE) - 1; OE >= 0; OE--)
        if (uE.has(XE[OE]) && HE(XE[OE])) return XE[OE];
      return null
    }

    function sE(EE, mE) {
      return null !== iE(EE, mE)
    }

    function RE(EE, mE) {
      const XE = iE(EE, mE);
      XE && (hE(EE).delete(XE), JE())
    }

    function BE(EE) {
      QE(EE), "welcome" === EE && bE("welcome").forEach((EE => {
        const mE = CE[EE];
        mE && yE(mE)
      })), JE()
    }

    function fE(EE) {
      AE = {
        name: EE,
        stepsDone: new Set
      }, JE()
    }

    function KE() {
      (AE || 0 !== ME.size || 0 !== eE.size) && (AE = null, ME.clear(), eE.clear(), JE())
    }

    function gE(EE, mE) {
      const XE = mE ? EE : LE === EE ? null : LE;
      XE !== LE && (LE = XE, JE())
    }

    function WE(EE, mE) {
      PE.has(EE) === mE && (mE ? PE.delete(EE) : PE.add(EE), JE())
    }

    function xE(EE) {
      return oE.add(EE), () => {
        oE.delete(EE)
      }
    }
  },
  9902: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);