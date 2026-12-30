export const id = 184;
export const ids = [184];
export const modules = {
  39819: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      MetaInventoryTutorial: () => qD
    });
    aD(10734);
    var cD = aD(70),
      mD = aD(85),
      kD = aD(2092),
      TD = aD(25),
      vD = aD(13616),
      nD = aD(1522),
      sD = aD(2012),
      ID = aD(1883),
      uD = aD(39822),
      yD = aD(1454),
      SD = aD(7418),
      CD = aD(442),
      FD = aD(1407),
      jD = aD(1415),
      VD = aD(1870),
      eD = aD(5351);

    function bD() {
      const DD = (0, FD.p)();
      if (function() {
          const [DD, ED] = (0, cD.useState)((() => VD.NotificationProvider.hasPopup()));
          return (0, cD.useEffect)((() => {
            const DD = () => {
              ED(VD.NotificationProvider.hasPopup())
            };
            return DD(), VD.NotificationProvider.subscribePopupChanges(DD)
          }), []), DD
        }()) return "other";
      if (0 === DD.length) return null;
      if ((0, jD.m)(DD)) return "hub";
      const ED = (0, jD.y)(DD);
      return ED === CD.p.SETTINGS ? "settings" : ED === CD.p.SEASON_PASS && (0, eD.G)() ? "blockPass" : "other"
    }
    var WD = aD(8251),
      wD = aD(1435);
    const MD = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      AD = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      PD = ".PauseMenuHub .PauseMenuSettings",
      ND = ".EverythingMenuCloseButton",
      GD = ".AccountSettingsViewProfile",
      tD = '[data-menu-tab="account"]',
      KD = ".MenuBarTabsDropdown",
      HD = "[data-meta-inventory-row]";
    let QD = !1;

    function rD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const aD of document.querySelectorAll(DD)) {
        const DD = aD.getBoundingClientRect(),
          cD = DD.width > 0 && DD.height > 0 && (ED || DD.bottom > 0 && DD.right > 0 && DD.top < window.innerHeight && DD.left < window.innerWidth),
          mD = "function" !== typeof aD.checkVisibility || aD.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (cD && mD) return aD
      }
      return null
    }

    function qD() {
      var DD;
      const {
        t: ED
      } = (0, nD.H)(), {
        userContext: aD
      } = (0, yD.d)(), CD = (0, eD.E)(aD), {
        pathname: FD
      } = (0, kD.o)(), {
        gameState: jD
      } = (0, TD.n)(["gameState"]), VD = bD(), [qD, BD] = (0, cD.useState)(null), [JD, RD] = (0, cD.useState)(!1), XD = (0, cD.useRef)(null), [oD, LD] = (0, cD.useState)(QD), xD = null !== (DD = null === CD || void 0 === CD ? void 0 : CD.items[CD.items.length - 1]) && void 0 !== DD ? DD : null, iD = !oD && null !== CD && !CD.tutorialSeen && null !== xD && "landingPage" === jD && FD !== WD.b && "other" !== VD;
      (0, cD.useEffect)((() => {
        if (BD(null), RD(!1), !iD) return;
        let DD = 0;
        const ED = () => {
          const ED = function(DD) {
            var ED;
            if ("blockPass" === DD) {
              const DD = rD(ND, !0);
              return DD && {
                element: DD,
                step: "blockPassExit"
              }
            }
            if ("hub" === DD) {
              const DD = rD(PD, !0);
              return DD && {
                element: DD,
                step: "hubSettings"
              }
            }
            if ("settings" === DD) {
              var aD;
              const DD = rD(GD, !0);
              if (DD) return {
                element: DD,
                step: "viewProfile"
              };
              const ED = null !== (aD = rD(tD, !0)) && void 0 !== aD ? aD : rD(KD, !0);
              return ED && {
                element: ED,
                step: "accountTab"
              }
            }
            const cD = rD(HD, !0);
            if (cD) return {
              element: cD,
              step: "row"
            };
            const mD = rD(AD);
            return mD && {
              element: null !== (ED = mD.closest("[data-pad-reticle-box]")) && void 0 !== ED ? ED : mD,
              step: "opener"
            }
          }(VD);
          BD((DD => null !== DD && null !== ED && DD.element === ED.element && DD.step === ED.step ? DD : ED)), DD++, null === ED && DD >= 6 && RD(!0)
        };
        ED();
        const aD = setInterval(ED, 500);
        return () => {
          clearInterval(aD)
        }
      }), [iD, VD, FD]);
      const zD = iD && null !== xD && (null !== qD || null === qD && JD && null === VD),
        fD = null === qD || "row" === qD.step,
        lD = fD ? () => {
          (0, eD.j)(aD, !0)
        } : () => {
          QD = !0, LD(!0)
        },
        hD = null !== qD && "blockPassExit" === qD.step;
      if ((0, vD.u)("popup", XD, lD, zD && !hD), !zD) return null;
      let YD;
      YD = null === qD ? `${ED(MD[xD.kind])} ${ED("metaInventory:tutorialWhere")}` : "opener" === qD.step ? `${ED(MD[xD.kind])} ${ED("metaInventory:tutorialOpener")}` : "blockPassExit" === qD.step ? `${ED(MD.xpBoost)} ${ED("metaInventory:tutorialOpener")}` : "hubSettings" === qD.step ? ED("metaInventory:tutorialOpener") : "accountTab" === qD.step ? ED("metaInventory:tutorialAccount") : "viewProfile" === qD.step ? ED("metaInventory:tutorialViewProfile") : ED("metaInventory:tutorialRow");
      const UD = (0, wD.jsxs)(wD.Fragment, {
        children: [(0, wD.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== qD && (0, wD.jsx)(SD.b, {}), (0, wD.jsx)("span", {
            children: YD
          })]
        }), (0, wD.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, wD.jsx)(sD.i, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: lD,
            children: ED(fD ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === qD ? (0, mD.createPortal)((0, wD.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, wD.jsxs)("div", {
          ref: XD,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, wD.jsx)(SD.b, {
            className: "MetaInventoryTutorialIcon"
          }), UD]
        })
      }), (0, ID.k)()) : (0, wD.jsx)(uD.h, {
        target: qD.element,
        placement: "row" === qD.step ? "top" : "accountTab" === qD.step ? "bottom-start" : "bottom",
        boxRef: XD,
        spotlight: !hD,
        children: UD
      })
    }
  },
  39822: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => PD,
      h: () => MD,
      k: () => AD,
      m: () => CD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(85),
      vD = aD(1885),
      nD = aD(2012),
      sD = aD(1883),
      ID = aD(1606),
      uD = aD(1522),
      yD = aD(39829),
      SD = aD(1435);

    function CD(DD) {
      const [ED, aD] = (0, kD.useState)((() => (0, yD.o)(DD)));
      return (0, kD.useEffect)((() => (aD((0, yD.o)(DD)), (0, yD.N)((() => {
        aD((0, yD.o)(DD))
      })))), [DD]), ED
    }

    function FD(DD, ED) {
      "function" === typeof DD ? DD(ED) : DD && (DD.current = ED)
    }

    function jD(DD) {
      let {
        tutorial: ED,
        step: aD,
        enabled: cD = !0
      } = DD;
      const mD = CD(ED);
      return cD && mD === aD
    }

    function VD(DD, ED) {
      const aD = (0, yD.r)(DD),
        cD = aD.indexOf(ED);
      return !aD.slice(cD + 1).some((ED => (0, yD.x)(DD, ED)))
    }

    function eD(DD, ED, aD, cD) {
      let {
        tutorial: mD,
        step: kD,
        waitForClick: TD = !1,
        onPrevious: vD
      } = DD;
      const nD = ED && (0, yD.t)(mD, kD),
        sD = ED && !VD(mD, kD),
        uD = TD ? cD : aD;
      let SD = null;
      nD ? SD = () => {
        null === vD || void 0 === vD || vD(), (0, yD.s)(mD, kD)
      } : sD && (SD = () => {
        (0, yD.k)(mD)
      }), (0, ID.v)("popup", null !== uD && void 0 !== uD ? uD : aD, SD, ED && null !== uD, null, nD ? void 0 : "controller:menusSkipTutorial")
    }

    function bD(DD) {
      let {
        tutorial: ED,
        step: aD,
        text: cD,
        waitForClick: mD = !1,
        onPrevious: kD
      } = DD;
      const {
        t: TD
      } = (0, uD.H)(), vD = VD(ED, aD);
      return (0, SD.jsxs)(SD.Fragment, {
        children: [(0, SD.jsx)("div", {
          className: "TutorialStepText",
          children: cD
        }), (0, SD.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, yD.t)(ED, aD) && (0, SD.jsx)(nD.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === kD || void 0 === kD || kD(), (0, yD.s)(ED, aD)
            },
            children: TD("tutorial:back")
          }), !mD && (0, SD.jsx)(nD.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, yD.f)(aD)
            },
            padDefaultFocus: !0,
            children: TD(vD ? "tutorial:done" : "tutorial:next")
          }), !vD && (0, SD.jsx)(nD.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, yD.k)(ED)
            },
            children: TD("tutorial:skip")
          })]
        })]
      })
    }
    const WD = 6;

    function wD(DD) {
      let {
        rect: ED,
        margin: aD
      } = DD;
      const cD = Math.max(0, ED.top - aD),
        mD = ED.bottom + aD,
        kD = Math.max(0, ED.left - aD),
        TD = ED.right + aD;
      return (0, SD.jsxs)(SD.Fragment, {
        children: [(0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: cD
          }
        }), (0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: mD,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: cD,
            left: 0,
            width: kD,
            height: mD - cD
          }
        }), (0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: cD,
            left: TD,
            right: 0,
            height: mD - cD
          }
        })]
      })
    }

    function MD(DD) {
      let {
        target: ED,
        placement: aD,
        boxRef: cD,
        className: nD,
        spotlight: ID = !0,
        spotlightMargin: uD = WD,
        children: yD
      } = DD;
      const {
        getArrowProps: CD,
        getTooltipProps: FD,
        setTooltipRef: jD,
        setTriggerRef: VD,
        update: eD
      } = (0, vD.c)({
        placement: aD,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, uD]
      });
      (0, kD.useLayoutEffect)((() => {
        VD(ED)
      }), [ED, VD]);
      const bD = function(DD, ED) {
        const [aD, cD] = (0, kD.useState)(null);
        return (0, kD.useEffect)((() => {
          if (!ED || !DD) return void cD(null);
          let aD = 0,
            mD = null;
          const kD = () => {
            const ED = DD.getBoundingClientRect();
            mD && ED.left === mD.left && ED.top === mD.top && ED.width === mD.width && ED.height === mD.height || (mD = ED, cD(ED)), aD = requestAnimationFrame(kD)
          };
          return kD(), () => {
            cancelAnimationFrame(aD)
          }
        }), [DD, ED]), aD
      }(ED, ID);
      (0, kD.useEffect)((() => {
        null === eD || void 0 === eD || eD()
      }), [bD, eD]), (0, kD.useEffect)((() => {
        if (ID || !ED || !eD) return;
        const DD = new ResizeObserver((() => {
          eD()
        }));
        return DD.observe(ED), ED.parentElement && DD.observe(ED.parentElement), () => {
          DD.disconnect()
        }
      }), [ED, ID, eD]), (0, kD.useEffect)((() => {
        ID && (null === ED || void 0 === ED || ED.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ED, ID]);
      const MD = (0, kD.useCallback)((DD => {
        jD(DD), cD && (cD.current = DD)
      }), [jD, cD]);
      return (0, TD.createPortal)((0, SD.jsxs)(SD.Fragment, {
        children: [bD && (0, SD.jsx)(wD, {
          rect: bD,
          margin: uD
        }), (0, SD.jsxs)("div", {
          ref: MD,
          ...FD({
            className: mD()("tooltip-container SmallTextLight TutorialStep", nD)
          }),
          children: [yD, (0, SD.jsx)("div", {
            ...CD({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, sD.k)())
    }
    const AD = (0, kD.forwardRef)((function(DD, ED) {
      let {
        placement: aD = "right",
        children: cD,
        ...mD
      } = DD;
      const TD = jD(mD),
        vD = (0, kD.useRef)(null),
        nD = (0, kD.useRef)(null);
      eD(mD, TD, vD, nD);
      const [sD, ID] = (0, kD.useState)(null), uD = cD.ref, yD = (0, kD.useCallback)((DD => {
        nD.current = DD, ID(DD), FD(ED, DD), FD(uD, DD)
      }), [ED, uD]);
      return (0, SD.jsxs)(SD.Fragment, {
        children: [(0, kD.cloneElement)(cD, {
          ref: yD
        }), TD && (0, SD.jsx)(MD, {
          target: sD,
          placement: aD,
          boxRef: vD,
          children: (0, SD.jsx)(bD, {
            ...mD
          })
        })]
      })
    }));

    function PD(DD) {
      const ED = jD(DD),
        aD = (0, kD.useRef)(null);
      return eD(DD, ED, aD, null), ED ? (0, TD.createPortal)((0, SD.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, SD.jsx)("div", {
          ref: aD,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, SD.jsx)(bD, {
            ...DD
          })
        })
      }), (0, sD.k)()) : null
    }
  },
  13616: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => SD,
      i: () => yD,
      m: () => mD.q,
      o: () => mD.s,
      s: () => mD.u,
      u: () => mD.v
    });
    var cD = aD(3333),
      mD = aD(1606);
    const kD = DD => {
        const ED = [];
        let aD = DD;
        for (; aD && aD !== document.body;) {
          const DD = getComputedStyle(aD).zIndex;
          "auto" !== DD && ED.push(Number(DD) || 0), aD = aD.parentElement
        }
        return ED.reverse()
      },
      TD = (DD, ED) => {
        const aD = ((DD, ED) => {
          const aD = Math.max(DD.length, ED.length);
          for (let kD = 0; kD < aD; kD++) {
            var cD, mD;
            const aD = (null !== (cD = DD[kD]) && void 0 !== cD ? cD : 0) - (null !== (mD = ED[kD]) && void 0 !== mD ? mD : 0);
            if (0 !== aD) return aD
          }
          return 0
        })(kD(DD), kD(ED));
        if (0 !== aD) return aD > 0;
        if (DD.contains(ED)) return !1;
        if (ED.contains(DD)) return !0;
        const cD = DD.compareDocumentPosition(ED);
        return !!(cD & Node.DOCUMENT_POSITION_PRECEDING) || !(cD & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      vD = (DD, ED) => {
        var aD;
        return null !== (aD = TD(DD.root, ED.root)) && void 0 !== aD ? aD : DD.order > ED.order
      },
      nD = (DD, ED) => ED.some((ED => !ED.contains(DD) && !DD.contains(ED) && !0 === TD(ED, DD)));
    let sD = null,
      ID = null,
      uD = -1;
    const yD = () => {
        var DD;
        const ED = null === (DD = document.timeline) || void 0 === DD ? void 0 : DD.currentTime,
          aD = "number" === typeof ED ? ED : null;
        if (null !== aD && aD === ID && uD === (0, mD.e)()) return sD;
        let kD = null;
        const TD = [],
          yD = [...document.querySelectorAll("[data-pad-covers]")].filter(cD.q);
        for (const sD of (0, mD.i)()) {
          const DD = sD.getRoot(),
            ED = !!DD && (0, cD.q)(DD) && !nD(DD, yD);
          if (sD.shown && !ED && TD.push(sD), sD.shown = ED, !DD || !ED) continue;
          const aD = {
            layer: sD,
            root: DD,
            order: sD.order
          };
          kD && !vD(aD, kD) || (kD = aD)
        }
        sD = kD, ID = aD, uD = (0, mD.e)();
        for (const cD of TD)(0, mD.m)(cD);
        return sD
      },
      SD = () => {
        const DD = yD();
        return !(null === DD || void 0 === DD || !DD.layer.close) && (DD.layer.close(), ID = null, !0)
      }
  },
  39829: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => JD,
      E: () => RD,
      I: () => XD,
      K: () => BD,
      N: () => oD,
      d: () => nD,
      f: () => KD,
      i: () => vD,
      k: () => qD,
      o: () => GD,
      r: () => MD,
      s: () => rD,
      t: () => QD,
      x: () => ND
    });
    var cD = aD(44);
    const mD = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      kD = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      TD = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      vD = kD.filter((DD => "docsButton" !== DD)),
      nD = TD.filter((DD => "aiHelperButton" !== DD)),
      sD = "codeEditorTutorials",
      ID = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      uD = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let yD = null,
      SD = null;
    const CD = new Set,
      FD = new Set;
    let jD = null;
    const VD = new Set,
      eD = new Set;

    function bD() {
      eD.forEach((DD => {
        DD()
      }))
    }

    function WD() {
      if (!yD) {
        const DD = cD.h.getItem(sD);
        yD = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof DD && null !== DD ? DD : {}
        }
      }
      return yD
    }

    function wD(DD) {
      const ED = WD();
      ED[DD] || (yD = {
        ...ED,
        [DD]: !0
      }, cD.h.setItem(sD, yD))
    }

    function MD(DD) {
      return "docsOverview" === DD ? kD : "aiHelperOverview" === DD ? TD : SD ? mD[SD] : []
    }

    function AD(DD) {
      return ("worldCodeButton" !== DD || !WD().worldCodeIntroShown) && !VD.has(DD)
    }

    function PD(DD) {
      var ED;
      return (null === (ED = jD) || void 0 === ED ? void 0 : ED.name) === DD ? jD.stepsDone : CD
    }

    function ND(DD, ED) {
      if (! function(DD) {
          return jD ? jD.name === DD : "welcome" === DD
        }(DD) || !AD(ED) || PD(DD).has(ED)) return !1;
      if (jD) return !0;
      const aD = ID[ED];
      return aD ? !WD()[aD] || FD.has(ED) : !WD()[uD[DD]]
    }

    function GD(DD) {
      var ED;
      return null !== (ED = MD(DD).find((ED => ND(DD, ED)))) && void 0 !== ED ? ED : null
    }

    function tD(DD) {
      var ED;
      wD(uD[DD]), (null === (ED = jD) || void 0 === ED ? void 0 : ED.name) === DD && (jD = null)
    }

    function KD(DD) {
      const ED = (jD ? [jD.name] : ["welcome", "docsOverview"]).find((ED => GD(ED) === DD));
      if (!ED) return;
      PD(ED).add(DD);
      const aD = ID[DD];
      aD && (wD(aD), jD || FD.add(DD)), null === GD(ED) && tD(ED), bD()
    }

    function HD(DD, ED) {
      const aD = MD(DD),
        cD = PD(DD);
      for (let mD = aD.indexOf(ED) - 1; mD >= 0; mD--)
        if (cD.has(aD[mD]) && AD(aD[mD])) return aD[mD];
      return null
    }

    function QD(DD, ED) {
      return null !== HD(DD, ED)
    }

    function rD(DD, ED) {
      const aD = HD(DD, ED);
      aD && (PD(DD).delete(aD), bD())
    }

    function qD(DD) {
      tD(DD), "welcome" === DD && MD("welcome").forEach((DD => {
        const ED = ID[DD];
        ED && wD(ED)
      })), bD()
    }

    function BD(DD) {
      jD = {
        name: DD,
        stepsDone: new Set
      }, bD()
    }

    function JD() {
      (jD || 0 !== CD.size || 0 !== FD.size) && (jD = null, CD.clear(), FD.clear(), bD())
    }

    function RD(DD, ED) {
      const aD = ED ? DD : SD === DD ? null : SD;
      aD !== SD && (SD = aD, bD())
    }

    function XD(DD, ED) {
      VD.has(DD) === ED && (ED ? VD.delete(DD) : VD.add(DD), bD())
    }

    function oD(DD) {
      return eD.add(DD), () => {
        eD.delete(DD)
      }
    }
  },
  10734: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);