export const id = 183;
export const ids = [183];
export const modules = {
  39557: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      MetaInventoryTutorial: () => MK
    });
    iK(10836);
    var pK = iK(59),
      aK = iK(78),
      AK = iK(2037),
      XK = iK(26),
      VK = iK(13724),
      rK = iK(1496),
      QK = iK(1974),
      WK = iK(1862),
      UK = iK(39565),
      vK = iK(1397),
      sK = iK(7349),
      jK = iK(438),
      tK = iK(1342),
      RK = iK(1353),
      cK = iK(1854),
      PK = iK(5360);

    function uK() {
      const KK = (0, tK.o)();
      if (function() {
          const [KK, wK] = (0, pK.useState)((() => cK.NotificationProvider.hasPopup()));
          return (0, pK.useEffect)((() => {
            const KK = () => {
              wK(cK.NotificationProvider.hasPopup())
            };
            return KK(), cK.NotificationProvider.subscribePopupChanges(KK)
          }), []), KK
        }()) return "other";
      if (0 === KK.length) return null;
      if ((0, RK.n)(KK)) return "hub";
      const wK = (0, RK.B)(KK);
      return wK === jK.q.SETTINGS ? "settings" : wK === jK.q.SEASON_PASS && (0, PK.D)() ? "blockPass" : "other"
    }
    var YK = iK(8301),
      qK = iK(1368);
    const gK = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      IK = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      LK = ".PauseMenuHub .PauseMenuSettings",
      HK = ".EverythingMenuCloseButton",
      hK = ".AccountSettingsViewProfile",
      NK = '[data-menu-tab="account"]',
      bK = ".MenuBarTabsDropdown",
      CK = "[data-meta-inventory-row]";
    let DK = !1;

    function JK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const iK of document.querySelectorAll(KK)) {
        const KK = iK.getBoundingClientRect(),
          pK = KK.width > 0 && KK.height > 0 && (wK || KK.bottom > 0 && KK.right > 0 && KK.top < window.innerHeight && KK.left < window.innerWidth),
          aK = "function" !== typeof iK.checkVisibility || iK.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (pK && aK) return iK
      }
      return null
    }

    function MK() {
      var KK;
      const {
        t: wK
      } = (0, rK.C)(), {
        userContext: iK
      } = (0, vK.c)(), jK = (0, PK.A)(iK), {
        pathname: tK
      } = (0, AK.r)(), {
        gameState: RK
      } = (0, XK.t)(["gameState"]), cK = uK(), [MK, OK] = (0, pK.useState)(null), [dK, fK] = (0, pK.useState)(!1), eK = (0, pK.useRef)(null), [oK, FK] = (0, pK.useState)(DK), ZK = null !== (KK = null === jK || void 0 === jK ? void 0 : jK.items[jK.items.length - 1]) && void 0 !== KK ? KK : null, xK = !oK && null !== jK && !jK.tutorialSeen && null !== ZK && "landingPage" === RK && tK !== YK.d && "other" !== cK;
      (0, pK.useEffect)((() => {
        if (OK(null), fK(!1), !xK) return;
        let KK = 0;
        const wK = () => {
          const wK = function(KK) {
            var wK;
            if ("blockPass" === KK) {
              const KK = JK(HK, !0);
              return KK && {
                element: KK,
                step: "blockPassExit"
              }
            }
            if ("hub" === KK) {
              const KK = JK(LK, !0);
              return KK && {
                element: KK,
                step: "hubSettings"
              }
            }
            if ("settings" === KK) {
              var iK;
              const KK = JK(hK, !0);
              if (KK) return {
                element: KK,
                step: "viewProfile"
              };
              const wK = null !== (iK = JK(NK, !0)) && void 0 !== iK ? iK : JK(bK, !0);
              return wK && {
                element: wK,
                step: "accountTab"
              }
            }
            const pK = JK(CK, !0);
            if (pK) return {
              element: pK,
              step: "row"
            };
            const aK = JK(IK);
            return aK && {
              element: null !== (wK = aK.closest("[data-pad-reticle-box]")) && void 0 !== wK ? wK : aK,
              step: "opener"
            }
          }(cK);
          OK((KK => null !== KK && null !== wK && KK.element === wK.element && KK.step === wK.step ? KK : wK)), KK++, null === wK && KK >= 6 && fK(!0)
        };
        wK();
        const iK = setInterval(wK, 500);
        return () => {
          clearInterval(iK)
        }
      }), [xK, cK, tK]);
      const yK = xK && null !== ZK && (null !== MK || null === MK && dK && null === cK),
        zK = null === MK || "row" === MK.step,
        SK = zK ? () => {
          (0, PK.k)(iK, !0)
        } : () => {
          DK = !0, FK(!0)
        },
        mK = null !== MK && "blockPassExit" === MK.step;
      if ((0, VK.r)("popup", eK, SK, yK && !mK), !yK) return null;
      let TK;
      TK = null === MK ? `${wK(gK[ZK.kind])} ${wK("metaInventory:tutorialWhere")}` : "opener" === MK.step ? `${wK(gK[ZK.kind])} ${wK("metaInventory:tutorialOpener")}` : "blockPassExit" === MK.step ? `${wK(gK.xpBoost)} ${wK("metaInventory:tutorialOpener")}` : "hubSettings" === MK.step ? wK("metaInventory:tutorialOpener") : "accountTab" === MK.step ? wK("metaInventory:tutorialAccount") : "viewProfile" === MK.step ? wK("metaInventory:tutorialViewProfile") : wK("metaInventory:tutorialRow");
      const GK = (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== MK && (0, qK.jsx)(sK.d, {}), (0, qK.jsx)("span", {
            children: TK
          })]
        }), (0, qK.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, qK.jsx)(QK.h, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: SK,
            children: wK(zK ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === MK ? (0, aK.createPortal)((0, qK.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, qK.jsxs)("div", {
          ref: eK,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, qK.jsx)(sK.d, {
            className: "MetaInventoryTutorialIcon"
          }), GK]
        })
      }), (0, WK.i)()) : (0, qK.jsx)(UK.h, {
        target: MK.element,
        placement: "row" === MK.step ? "top" : "accountTab" === MK.step ? "bottom-start" : "bottom",
        boxRef: eK,
        spotlight: !mK,
        children: GK
      })
    }
  },
  39565: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => LK,
      h: () => gK,
      l: () => IK,
      p: () => jK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(78),
      VK = iK(1865),
      rK = iK(1974),
      QK = iK(1862),
      WK = iK(1591),
      UK = iK(1496),
      vK = iK(39573),
      sK = iK(1368);

    function jK(KK) {
      const [wK, iK] = (0, AK.useState)((() => (0, vK.r)(KK)));
      return (0, AK.useEffect)((() => (iK((0, vK.r)(KK)), (0, vK.Q)((() => {
        iK((0, vK.r)(KK))
      })))), [KK]), wK
    }

    function tK(KK, wK) {
      "function" === typeof KK ? KK(wK) : KK && (KK.current = wK)
    }

    function RK(KK) {
      let {
        tutorial: wK,
        step: iK,
        enabled: pK = !0
      } = KK;
      const aK = jK(wK);
      return pK && aK === iK
    }

    function cK(KK, wK) {
      const iK = (0, vK.v)(KK),
        pK = iK.indexOf(wK);
      return !iK.slice(pK + 1).some((wK => (0, vK.F)(KK, wK)))
    }

    function PK(KK, wK, iK, pK) {
      let {
        tutorial: aK,
        step: AK,
        waitForClick: XK = !1,
        onPrevious: VK
      } = KK;
      const rK = wK && (0, vK.C)(aK, AK),
        QK = wK && !cK(aK, AK),
        UK = XK ? pK : iK;
      let sK = null;
      rK ? sK = () => {
        null === VK || void 0 === VK || VK(), (0, vK.y)(aK, AK)
      } : QK && (sK = () => {
        (0, vK.n)(aK)
      }), (0, WK.m)("popup", null !== UK && void 0 !== UK ? UK : iK, sK, wK && null !== UK, null, rK ? void 0 : "controller:menusSkipTutorial")
    }

    function uK(KK) {
      let {
        tutorial: wK,
        step: iK,
        text: pK,
        waitForClick: aK = !1,
        onPrevious: AK
      } = KK;
      const {
        t: XK
      } = (0, UK.C)(), VK = cK(wK, iK);
      return (0, sK.jsxs)(sK.Fragment, {
        children: [(0, sK.jsx)("div", {
          className: "TutorialStepText",
          children: pK
        }), (0, sK.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, vK.C)(wK, iK) && (0, sK.jsx)(rK.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === AK || void 0 === AK || AK(), (0, vK.y)(wK, iK)
            },
            children: XK("tutorial:back")
          }), !aK && (0, sK.jsx)(rK.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, vK.h)(iK)
            },
            padDefaultFocus: !0,
            children: XK(VK ? "tutorial:done" : "tutorial:next")
          }), !VK && (0, sK.jsx)(rK.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, vK.n)(wK)
            },
            children: XK("tutorial:skip")
          })]
        })]
      })
    }
    const YK = 6;

    function qK(KK) {
      let {
        rect: wK,
        margin: iK
      } = KK;
      const pK = Math.max(0, wK.top - iK),
        aK = wK.bottom + iK,
        AK = Math.max(0, wK.left - iK),
        XK = wK.right + iK;
      return (0, sK.jsxs)(sK.Fragment, {
        children: [(0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: pK
          }
        }), (0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aK,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pK,
            left: 0,
            width: AK,
            height: aK - pK
          }
        }), (0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pK,
            left: XK,
            right: 0,
            height: aK - pK
          }
        })]
      })
    }

    function gK(KK) {
      let {
        target: wK,
        placement: iK,
        boxRef: pK,
        className: rK,
        spotlight: WK = !0,
        spotlightMargin: UK = YK,
        children: vK
      } = KK;
      const {
        getArrowProps: jK,
        getTooltipProps: tK,
        setTooltipRef: RK,
        setTriggerRef: cK,
        update: PK
      } = (0, VK.e)({
        placement: iK,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, UK]
      });
      (0, AK.useLayoutEffect)((() => {
        cK(wK)
      }), [wK, cK]);
      const uK = function(KK, wK) {
        const [iK, pK] = (0, AK.useState)(null);
        return (0, AK.useEffect)((() => {
          if (!wK || !KK) return void pK(null);
          let iK = 0,
            aK = null;
          const AK = () => {
            const wK = KK.getBoundingClientRect();
            aK && wK.left === aK.left && wK.top === aK.top && wK.width === aK.width && wK.height === aK.height || (aK = wK, pK(wK)), iK = requestAnimationFrame(AK)
          };
          return AK(), () => {
            cancelAnimationFrame(iK)
          }
        }), [KK, wK]), iK
      }(wK, WK);
      (0, AK.useEffect)((() => {
        null === PK || void 0 === PK || PK()
      }), [uK, PK]), (0, AK.useEffect)((() => {
        if (WK || !wK || !PK) return;
        const KK = new ResizeObserver((() => {
          PK()
        }));
        return KK.observe(wK), wK.parentElement && KK.observe(wK.parentElement), () => {
          KK.disconnect()
        }
      }), [wK, WK, PK]), (0, AK.useEffect)((() => {
        WK && (null === wK || void 0 === wK || wK.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [wK, WK]);
      const gK = (0, AK.useCallback)((KK => {
        RK(KK), pK && (pK.current = KK)
      }), [RK, pK]);
      return (0, XK.createPortal)((0, sK.jsxs)(sK.Fragment, {
        children: [uK && (0, sK.jsx)(qK, {
          rect: uK,
          margin: UK
        }), (0, sK.jsxs)("div", {
          ref: gK,
          ...tK({
            className: aK()("tooltip-container SmallTextLight TutorialStep", rK)
          }),
          children: [vK, (0, sK.jsx)("div", {
            ...jK({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, QK.i)())
    }
    const IK = (0, AK.forwardRef)((function(KK, wK) {
      let {
        placement: iK = "right",
        children: pK,
        ...aK
      } = KK;
      const XK = RK(aK),
        VK = (0, AK.useRef)(null),
        rK = (0, AK.useRef)(null);
      PK(aK, XK, VK, rK);
      const [QK, WK] = (0, AK.useState)(null), UK = pK.ref, vK = (0, AK.useCallback)((KK => {
        rK.current = KK, WK(KK), tK(wK, KK), tK(UK, KK)
      }), [wK, UK]);
      return (0, sK.jsxs)(sK.Fragment, {
        children: [(0, AK.cloneElement)(pK, {
          ref: vK
        }), XK && (0, sK.jsx)(gK, {
          target: QK,
          placement: iK,
          boxRef: VK,
          children: (0, sK.jsx)(uK, {
            ...aK
          })
        })]
      })
    }));

    function LK(KK) {
      const wK = RK(KK),
        iK = (0, AK.useRef)(null);
      return PK(KK, wK, iK, null), wK ? (0, XK.createPortal)((0, sK.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, sK.jsx)("div", {
          ref: iK,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, sK.jsx)(uK, {
            ...KK
          })
        })
      }), (0, QK.i)()) : null
    }
  },
  13724: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => sK,
      e: () => vK,
      h: () => aK.h,
      l: () => aK.i,
      o: () => aK.j,
      r: () => aK.m
    });
    var pK = iK(3336),
      aK = iK(1591);
    const AK = KK => {
        const wK = [];
        let iK = KK;
        for (; iK && iK !== document.body;) {
          const KK = getComputedStyle(iK).zIndex;
          "auto" !== KK && wK.push(Number(KK) || 0), iK = iK.parentElement
        }
        return wK.reverse()
      },
      XK = (KK, wK) => {
        const iK = ((KK, wK) => {
          const iK = Math.max(KK.length, wK.length);
          for (let AK = 0; AK < iK; AK++) {
            var pK, aK;
            const iK = (null !== (pK = KK[AK]) && void 0 !== pK ? pK : 0) - (null !== (aK = wK[AK]) && void 0 !== aK ? aK : 0);
            if (0 !== iK) return iK
          }
          return 0
        })(AK(KK), AK(wK));
        if (0 !== iK) return iK > 0;
        if (KK.contains(wK)) return !1;
        if (wK.contains(KK)) return !0;
        const pK = KK.compareDocumentPosition(wK);
        return !!(pK & Node.DOCUMENT_POSITION_PRECEDING) || !(pK & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      VK = (KK, wK) => {
        var iK;
        return null !== (iK = XK(KK.root, wK.root)) && void 0 !== iK ? iK : KK.order > wK.order
      },
      rK = (KK, wK) => wK.some((wK => !wK.contains(KK) && !KK.contains(wK) && !0 === XK(wK, KK)));
    let QK = null,
      WK = null,
      UK = -1;
    const vK = () => {
        var KK;
        const wK = null === (KK = document.timeline) || void 0 === KK ? void 0 : KK.currentTime,
          iK = "number" === typeof wK ? wK : null;
        if (null !== iK && iK === WK && UK === (0, aK.d)()) return QK;
        let AK = null;
        const XK = [],
          vK = [...document.querySelectorAll("[data-pad-covers]")].filter(pK.m);
        for (const QK of (0, aK.f)()) {
          const KK = QK.getRoot(),
            wK = !!KK && (0, pK.m)(KK) && !rK(KK, vK);
          if (QK.shown && !wK && XK.push(QK), QK.shown = wK, !KK || !wK) continue;
          const iK = {
            layer: QK,
            root: KK,
            order: QK.order
          };
          AK && !VK(iK, AK) || (AK = iK)
        }
        QK = AK, WK = iK, UK = (0, aK.d)();
        for (const pK of XK)(0, aK.g)(pK);
        return QK
      },
      sK = () => {
        const KK = vK();
        return !(null === KK || void 0 === KK || !KK.layer.close) && (KK.layer.close(), WK = null, !0)
      }
  },
  39573: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => DK,
      F: () => HK,
      J: () => dK,
      M: () => fK,
      N: () => eK,
      P: () => OK,
      Q: () => oK,
      e: () => rK,
      h: () => bK,
      j: () => VK,
      n: () => MK,
      r: () => hK,
      v: () => gK,
      y: () => JK
    });
    var pK = iK(36);
    const aK = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      AK = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      XK = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      VK = AK.filter((KK => "docsButton" !== KK)),
      rK = XK.filter((KK => "aiHelperButton" !== KK)),
      QK = "codeEditorTutorials",
      WK = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      UK = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let vK = null,
      sK = null;
    const jK = new Set,
      tK = new Set;
    let RK = null;
    const cK = new Set,
      PK = new Set;

    function uK() {
      PK.forEach((KK => {
        KK()
      }))
    }

    function YK() {
      if (!vK) {
        const KK = pK.f.getItem(QK);
        vK = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof KK && null !== KK ? KK : {}
        }
      }
      return vK
    }

    function qK(KK) {
      const wK = YK();
      wK[KK] || (vK = {
        ...wK,
        [KK]: !0
      }, pK.f.setItem(QK, vK))
    }

    function gK(KK) {
      return "docsOverview" === KK ? AK : "aiHelperOverview" === KK ? XK : sK ? aK[sK] : []
    }

    function IK(KK) {
      return ("worldCodeButton" !== KK || !YK().worldCodeIntroShown) && !cK.has(KK)
    }

    function LK(KK) {
      var wK;
      return (null === (wK = RK) || void 0 === wK ? void 0 : wK.name) === KK ? RK.stepsDone : jK
    }

    function HK(KK, wK) {
      if (! function(KK) {
          return RK ? RK.name === KK : "welcome" === KK
        }(KK) || !IK(wK) || LK(KK).has(wK)) return !1;
      if (RK) return !0;
      const iK = WK[wK];
      return iK ? !YK()[iK] || tK.has(wK) : !YK()[UK[KK]]
    }

    function hK(KK) {
      var wK;
      return null !== (wK = gK(KK).find((wK => HK(KK, wK)))) && void 0 !== wK ? wK : null
    }

    function NK(KK) {
      var wK;
      qK(UK[KK]), (null === (wK = RK) || void 0 === wK ? void 0 : wK.name) === KK && (RK = null)
    }

    function bK(KK) {
      const wK = (RK ? [RK.name] : ["welcome", "docsOverview"]).find((wK => hK(wK) === KK));
      if (!wK) return;
      LK(wK).add(KK);
      const iK = WK[KK];
      iK && (qK(iK), RK || tK.add(KK)), null === hK(wK) && NK(wK), uK()
    }

    function CK(KK, wK) {
      const iK = gK(KK),
        pK = LK(KK);
      for (let aK = iK.indexOf(wK) - 1; aK >= 0; aK--)
        if (pK.has(iK[aK]) && IK(iK[aK])) return iK[aK];
      return null
    }

    function DK(KK, wK) {
      return null !== CK(KK, wK)
    }

    function JK(KK, wK) {
      const iK = CK(KK, wK);
      iK && (LK(KK).delete(iK), uK())
    }

    function MK(KK) {
      NK(KK), "welcome" === KK && gK("welcome").forEach((KK => {
        const wK = WK[KK];
        wK && qK(wK)
      })), uK()
    }

    function OK(KK) {
      RK = {
        name: KK,
        stepsDone: new Set
      }, uK()
    }

    function dK() {
      (RK || 0 !== jK.size || 0 !== tK.size) && (RK = null, jK.clear(), tK.clear(), uK())
    }

    function fK(KK, wK) {
      const iK = wK ? KK : sK === KK ? null : sK;
      iK !== sK && (sK = iK, uK())
    }

    function eK(KK, wK) {
      cK.has(KK) === wK && (wK ? cK.delete(KK) : cK.add(KK), uK())
    }

    function oK(KK) {
      return PK.add(KK), () => {
        PK.delete(KK)
      }
    }
  },
  10836: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);