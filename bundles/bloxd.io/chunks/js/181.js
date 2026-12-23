export const id = 181;
export const ids = [181];
export const modules = {
  39018: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      MetaInventoryTutorial: () => CV
    });
    FV(10029);
    var kV = FV(76),
      iV = FV(89),
      lV = FV(2054),
      fV = FV(21),
      KV = FV(12823),
      yV = FV(1565),
      IV = FV(1979),
      dV = FV(1878),
      XV = FV(39026),
      MV = FV(1472),
      LV = FV(6681),
      jV = FV(481),
      RV = FV(1422),
      eV = FV(1428),
      gV = FV(1863),
      YV = FV(5385);

    function wV() {
      const VV = (0, RV.k)();
      if (function() {
          const [VV, GV] = (0, kV.useState)((() => gV.NotificationProvider.hasPopup()));
          return (0, kV.useEffect)((() => {
            const VV = () => {
              GV(gV.NotificationProvider.hasPopup())
            };
            return VV(), gV.NotificationProvider.subscribePopupChanges(VV)
          }), []), VV
        }()) return "other";
      if (0 === VV.length) return null;
      if ((0, eV.o)(VV)) return "hub";
      const GV = (0, eV.B)(VV);
      return GV === jV.j.SETTINGS ? "settings" : GV === jV.j.SEASON_PASS && (0, YV.H)() ? "blockPass" : "other"
    }
    var oV = FV(7628),
      OV = FV(1444);
    const tV = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      qV = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      AV = ".PauseMenuHub .PauseMenuSettings",
      TV = ".EverythingMenuCloseButton",
      cV = ".AccountSettingsViewProfile",
      pV = '[data-menu-tab="account"]',
      aV = ".MenuBarTabsDropdown",
      BV = "[data-meta-inventory-row]";
    let mV = !1;

    function DV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const FV of document.querySelectorAll(VV)) {
        const VV = FV.getBoundingClientRect(),
          kV = VV.width > 0 && VV.height > 0 && (GV || VV.bottom > 0 && VV.right > 0 && VV.top < window.innerHeight && VV.left < window.innerWidth),
          iV = "function" !== typeof FV.checkVisibility || FV.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (kV && iV) return FV
      }
      return null
    }

    function CV() {
      var VV;
      const {
        t: GV
      } = (0, yV.D)(), {
        userContext: FV
      } = (0, MV.e)(), jV = (0, YV.E)(FV), {
        pathname: RV
      } = (0, lV.o)(), {
        gameState: eV
      } = (0, fV.l)(["gameState"]), gV = wV(), [CV, UV] = (0, kV.useState)(null), [JV, EV] = (0, kV.useState)(!1), uV = (0, kV.useRef)(null), [rV, ZV] = (0, kV.useState)(mV), WV = null !== (VV = null === jV || void 0 === jV ? void 0 : jV.items[jV.items.length - 1]) && void 0 !== VV ? VV : null, vV = !rV && null !== jV && !jV.tutorialSeen && null !== WV && "landingPage" === eV && RV !== oV.c && "other" !== gV;
      (0, kV.useEffect)((() => {
        if (UV(null), EV(!1), !vV) return;
        let VV = 0;
        const GV = () => {
          const GV = function(VV) {
            if ("blockPass" === VV) {
              const VV = DV(TV, !0);
              return VV && {
                element: VV,
                step: "blockPassExit"
              }
            }
            if ("hub" === VV) {
              const VV = DV(AV, !0);
              return VV && {
                element: VV,
                step: "hubSettings"
              }
            }
            if ("settings" === VV) {
              var GV;
              const VV = DV(cV, !0);
              if (VV) return {
                element: VV,
                step: "viewProfile"
              };
              const FV = null !== (GV = DV(pV, !0)) && void 0 !== GV ? GV : DV(aV, !0);
              return FV && {
                element: FV,
                step: "accountTab"
              }
            }
            const FV = DV(BV, !0);
            if (FV) return {
              element: FV,
              step: "row"
            };
            const kV = DV(qV);
            return kV && {
              element: kV,
              step: "opener"
            }
          }(gV);
          UV((VV => null !== VV && null !== GV && VV.element === GV.element && VV.step === GV.step ? VV : GV)), VV++, null === GV && VV >= 6 && EV(!0)
        };
        GV();
        const FV = setInterval(GV, 500);
        return () => {
          clearInterval(FV)
        }
      }), [vV, gV, RV]);
      const SV = vV && null !== WV && (null !== CV || null === CV && JV && null === gV),
        PV = null === CV || "row" === CV.step,
        HV = PV ? () => {
          (0, YV.l)(FV, !0)
        } : () => {
          mV = !0, ZV(!0)
        },
        nV = null !== CV && "blockPassExit" === CV.step;
      if ((0, KV.r)("popup", uV, HV, SV && !nV), !SV) return null;
      let xV;
      xV = null === CV ? `${GV(tV[WV.kind])} ${GV("metaInventory:tutorialWhere")}` : "opener" === CV.step ? `${GV(tV[WV.kind])} ${GV("metaInventory:tutorialOpener")}` : "blockPassExit" === CV.step ? `${GV(tV.xpBoost)} ${GV("metaInventory:tutorialOpener")}` : "hubSettings" === CV.step ? GV("metaInventory:tutorialOpener") : "accountTab" === CV.step ? GV("metaInventory:tutorialAccount") : "viewProfile" === CV.step ? GV("metaInventory:tutorialViewProfile") : GV("metaInventory:tutorialRow");
      const sV = (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== CV && (0, OV.jsx)(LV.c, {}), (0, OV.jsx)("span", {
            children: xV
          })]
        }), (0, OV.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, OV.jsx)(IV.e, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: HV,
            children: GV(PV ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === CV ? (0, iV.createPortal)((0, OV.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, OV.jsxs)("div", {
          ref: uV,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, OV.jsx)(LV.c, {
            className: "MetaInventoryTutorialIcon"
          }), sV]
        })
      }), (0, dV.n)()) : (0, OV.jsx)(XV.h, {
        target: CV.element,
        placement: "row" === CV.step ? "top" : "accountTab" === CV.step ? "bottom-start" : "bottom",
        boxRef: uV,
        spotlight: !nV,
        children: sV
      })
    }
  },
  39026: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => AV,
      h: () => tV,
      i: () => qV,
      k: () => jV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(89),
      KV = FV(1880),
      yV = FV(1979),
      IV = FV(1878),
      dV = FV(1664),
      XV = FV(1565),
      MV = FV(39031),
      LV = FV(1444);

    function jV(VV) {
      const [GV, FV] = (0, lV.useState)((() => (0, MV.r)(VV)));
      return (0, lV.useEffect)((() => (FV((0, MV.r)(VV)), (0, MV.Q)((() => {
        FV((0, MV.r)(VV))
      })))), [VV]), GV
    }

    function RV(VV, GV) {
      "function" === typeof VV ? VV(GV) : VV && (VV.current = GV)
    }

    function eV(VV) {
      let {
        tutorial: GV,
        step: FV,
        enabled: kV = !0
      } = VV;
      const iV = jV(GV);
      return kV && iV === FV
    }

    function gV(VV, GV) {
      const FV = (0, MV.u)(VV),
        kV = FV.indexOf(GV);
      return !FV.slice(kV + 1).some((GV => (0, MV.D)(VV, GV)))
    }

    function YV(VV, GV, FV, kV) {
      let {
        tutorial: iV,
        step: lV,
        waitForClick: fV = !1,
        onPrevious: KV
      } = VV;
      const yV = GV && (0, MV.z)(iV, lV),
        IV = GV && !gV(iV, lV),
        XV = fV ? kV : FV;
      let LV = null;
      yV ? LV = () => {
        null === KV || void 0 === KV || KV(), (0, MV.w)(iV, lV)
      } : IV && (LV = () => {
        (0, MV.n)(iV)
      }), (0, dV.v)("popup", null !== XV && void 0 !== XV ? XV : FV, LV, GV && null !== XV, null, yV ? void 0 : "controller:menusSkipTutorial")
    }

    function wV(VV) {
      let {
        tutorial: GV,
        step: FV,
        text: kV,
        waitForClick: iV = !1,
        onPrevious: lV
      } = VV;
      const {
        t: fV
      } = (0, XV.D)(), KV = gV(GV, FV);
      return (0, LV.jsxs)(LV.Fragment, {
        children: [(0, LV.jsx)("div", {
          className: "TutorialStepText",
          children: kV
        }), (0, LV.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, MV.z)(GV, FV) && (0, LV.jsx)(yV.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === lV || void 0 === lV || lV(), (0, MV.w)(GV, FV)
            },
            children: fV("tutorial:back")
          }), !iV && (0, LV.jsx)(yV.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, MV.i)(FV)
            },
            padDefaultFocus: !0,
            children: fV(KV ? "tutorial:done" : "tutorial:next")
          }), !KV && (0, LV.jsx)(yV.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, MV.n)(GV)
            },
            children: fV("tutorial:skip")
          })]
        })]
      })
    }
    const oV = 6;

    function OV(VV) {
      let {
        rect: GV,
        margin: FV
      } = VV;
      const kV = Math.max(0, GV.top - FV),
        iV = GV.bottom + FV,
        lV = Math.max(0, GV.left - FV),
        fV = GV.right + FV;
      return (0, LV.jsxs)(LV.Fragment, {
        children: [(0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kV
          }
        }), (0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: iV,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kV,
            left: 0,
            width: lV,
            height: iV - kV
          }
        }), (0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kV,
            left: fV,
            right: 0,
            height: iV - kV
          }
        })]
      })
    }

    function tV(VV) {
      let {
        target: GV,
        placement: FV,
        boxRef: kV,
        className: yV,
        spotlight: dV = !0,
        spotlightMargin: XV = oV,
        children: MV
      } = VV;
      const {
        getArrowProps: jV,
        getTooltipProps: RV,
        setTooltipRef: eV,
        setTriggerRef: gV,
        update: YV
      } = (0, KV.c)({
        placement: FV,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, XV]
      });
      (0, lV.useLayoutEffect)((() => {
        gV(GV)
      }), [GV, gV]);
      const wV = function(VV, GV) {
        const [FV, kV] = (0, lV.useState)(null);
        return (0, lV.useEffect)((() => {
          if (!GV || !VV) return void kV(null);
          let FV = 0,
            iV = null;
          const lV = () => {
            const GV = VV.getBoundingClientRect();
            iV && GV.left === iV.left && GV.top === iV.top && GV.width === iV.width && GV.height === iV.height || (iV = GV, kV(GV)), FV = requestAnimationFrame(lV)
          };
          return lV(), () => {
            cancelAnimationFrame(FV)
          }
        }), [VV, GV]), FV
      }(GV, dV);
      (0, lV.useEffect)((() => {
        null === YV || void 0 === YV || YV()
      }), [wV, YV]), (0, lV.useEffect)((() => {
        if (dV || !GV || !YV) return;
        const VV = new ResizeObserver((() => {
          YV()
        }));
        return VV.observe(GV), GV.parentElement && VV.observe(GV.parentElement), () => {
          VV.disconnect()
        }
      }), [GV, dV, YV]), (0, lV.useEffect)((() => {
        dV && (null === GV || void 0 === GV || GV.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [GV, dV]);
      const tV = (0, lV.useCallback)((VV => {
        eV(VV), kV && (kV.current = VV)
      }), [eV, kV]);
      return (0, fV.createPortal)((0, LV.jsxs)(LV.Fragment, {
        children: [wV && (0, LV.jsx)(OV, {
          rect: wV,
          margin: XV
        }), (0, LV.jsxs)("div", {
          ref: tV,
          ...RV({
            className: iV()("tooltip-container SmallTextLight TutorialStep", yV)
          }),
          children: [MV, (0, LV.jsx)("div", {
            ...jV({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, IV.n)())
    }
    const qV = (0, lV.forwardRef)((function(VV, GV) {
      let {
        placement: FV = "right",
        children: kV,
        ...iV
      } = VV;
      const fV = eV(iV),
        KV = (0, lV.useRef)(null),
        yV = (0, lV.useRef)(null);
      YV(iV, fV, KV, yV);
      const [IV, dV] = (0, lV.useState)(null), XV = kV.ref, MV = (0, lV.useCallback)((VV => {
        yV.current = VV, dV(VV), RV(GV, VV), RV(XV, VV)
      }), [GV, XV]);
      return (0, LV.jsxs)(LV.Fragment, {
        children: [(0, lV.cloneElement)(kV, {
          ref: MV
        }), fV && (0, LV.jsx)(tV, {
          target: IV,
          placement: FV,
          boxRef: KV,
          children: (0, LV.jsx)(wV, {
            ...iV
          })
        })]
      })
    }));

    function AV(VV) {
      const GV = eV(VV),
        FV = (0, lV.useRef)(null);
      return YV(VV, GV, FV, null), GV ? (0, fV.createPortal)((0, LV.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, LV.jsx)("div", {
          ref: FV,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, LV.jsx)(wV, {
            ...VV
          })
        })
      }), (0, IV.n)()) : null
    }
  },
  12823: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => LV,
      h: () => MV,
      i: () => iV.l,
      k: () => iV.o,
      n: () => iV.r,
      r: () => iV.v
    });
    var kV = FV(3180),
      iV = FV(1664);
    const lV = VV => {
        const GV = [];
        let FV = VV;
        for (; FV && FV !== document.body;) {
          const VV = getComputedStyle(FV).zIndex;
          "auto" !== VV && GV.push(Number(VV) || 0), FV = FV.parentElement
        }
        return GV.reverse()
      },
      fV = (VV, GV) => {
        const FV = ((VV, GV) => {
          const FV = Math.max(VV.length, GV.length);
          for (let lV = 0; lV < FV; lV++) {
            var kV, iV;
            const FV = (null !== (kV = VV[lV]) && void 0 !== kV ? kV : 0) - (null !== (iV = GV[lV]) && void 0 !== iV ? iV : 0);
            if (0 !== FV) return FV
          }
          return 0
        })(lV(VV), lV(GV));
        if (0 !== FV) return FV > 0;
        if (VV.contains(GV)) return !1;
        if (GV.contains(VV)) return !0;
        const kV = VV.compareDocumentPosition(GV);
        return !!(kV & Node.DOCUMENT_POSITION_PRECEDING) || !(kV & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      KV = (VV, GV) => {
        var FV;
        return null !== (FV = fV(VV.root, GV.root)) && void 0 !== FV ? FV : VV.order > GV.order
      },
      yV = (VV, GV) => GV.some((GV => !GV.contains(VV) && !VV.contains(GV) && !0 === fV(GV, VV)));
    let IV = null,
      dV = null,
      XV = -1;
    const MV = () => {
        var VV;
        const GV = null === (VV = document.timeline) || void 0 === VV ? void 0 : VV.currentTime,
          FV = "number" === typeof GV ? GV : null;
        if (null !== FV && FV === dV && XV === (0, iV.d)()) return IV;
        let lV = null;
        const fV = [],
          MV = [...document.querySelectorAll("[data-pad-covers]")].filter(kV.p);
        for (const IV of (0, iV.h)()) {
          const VV = IV.getRoot(),
            GV = !!VV && (0, kV.p)(VV) && !yV(VV, MV);
          if (IV.shown && !GV && fV.push(IV), IV.shown = GV, !VV || !GV) continue;
          const FV = {
            layer: IV,
            root: VV,
            order: IV.order
          };
          lV && !KV(FV, lV) || (lV = FV)
        }
        IV = lV, dV = FV, XV = (0, iV.d)();
        for (const kV of fV)(0, iV.j)(kV);
        return IV
      },
      LV = () => {
        const VV = MV();
        return !(null === VV || void 0 === VV || !VV.layer.close) && (VV.layer.close(), dV = null, !0)
      }
  },
  39031: (VV, GV, FV) => {
    FV.d(GV, {
      D: () => TV,
      F: () => JV,
      I: () => EV,
      L: () => uV,
      O: () => UV,
      Q: () => rV,
      e: () => yV,
      i: () => aV,
      m: () => KV,
      n: () => CV,
      r: () => cV,
      u: () => tV,
      w: () => DV,
      z: () => mV
    });
    var kV = FV(36);
    const iV = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      lV = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      fV = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      KV = lV.filter((VV => "docsButton" !== VV)),
      yV = fV.filter((VV => "aiHelperButton" !== VV)),
      IV = "codeEditorTutorials",
      dV = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      XV = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let MV = null,
      LV = null;
    const jV = new Set,
      RV = new Set;
    let eV = null;
    const gV = new Set,
      YV = new Set;

    function wV() {
      YV.forEach((VV => {
        VV()
      }))
    }

    function oV() {
      if (!MV) {
        const VV = kV.j.getItem(IV);
        MV = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof VV && null !== VV ? VV : {}
        }
      }
      return MV
    }

    function OV(VV) {
      const GV = oV();
      GV[VV] || (MV = {
        ...GV,
        [VV]: !0
      }, kV.j.setItem(IV, MV))
    }

    function tV(VV) {
      return "docsOverview" === VV ? lV : "aiHelperOverview" === VV ? fV : LV ? iV[LV] : []
    }

    function qV(VV) {
      return ("worldCodeButton" !== VV || !oV().worldCodeIntroShown) && !gV.has(VV)
    }

    function AV(VV) {
      var GV;
      return (null === (GV = eV) || void 0 === GV ? void 0 : GV.name) === VV ? eV.stepsDone : jV
    }

    function TV(VV, GV) {
      if (! function(VV) {
          return eV ? eV.name === VV : "welcome" === VV
        }(VV) || !qV(GV) || AV(VV).has(GV)) return !1;
      if (eV) return !0;
      const FV = dV[GV];
      return FV ? !oV()[FV] || RV.has(GV) : !oV()[XV[VV]]
    }

    function cV(VV) {
      var GV;
      return null !== (GV = tV(VV).find((GV => TV(VV, GV)))) && void 0 !== GV ? GV : null
    }

    function pV(VV) {
      var GV;
      OV(XV[VV]), (null === (GV = eV) || void 0 === GV ? void 0 : GV.name) === VV && (eV = null)
    }

    function aV(VV) {
      const GV = (eV ? [eV.name] : ["welcome", "docsOverview"]).find((GV => cV(GV) === VV));
      if (!GV) return;
      AV(GV).add(VV);
      const FV = dV[VV];
      FV && (OV(FV), eV || RV.add(VV)), null === cV(GV) && pV(GV), wV()
    }

    function BV(VV, GV) {
      const FV = tV(VV),
        kV = AV(VV);
      for (let iV = FV.indexOf(GV) - 1; iV >= 0; iV--)
        if (kV.has(FV[iV]) && qV(FV[iV])) return FV[iV];
      return null
    }

    function mV(VV, GV) {
      return null !== BV(VV, GV)
    }

    function DV(VV, GV) {
      const FV = BV(VV, GV);
      FV && (AV(VV).delete(FV), wV())
    }

    function CV(VV) {
      pV(VV), "welcome" === VV && tV("welcome").forEach((VV => {
        const GV = dV[VV];
        GV && OV(GV)
      })), wV()
    }

    function UV(VV) {
      eV = {
        name: VV,
        stepsDone: new Set
      }, wV()
    }

    function JV() {
      (eV || 0 !== jV.size || 0 !== RV.size) && (eV = null, jV.clear(), RV.clear(), wV())
    }

    function EV(VV, GV) {
      const FV = GV ? VV : LV === VV ? null : LV;
      FV !== LV && (LV = FV, wV())
    }

    function uV(VV, GV) {
      gV.has(VV) === GV && (GV ? gV.delete(VV) : gV.add(VV), wV())
    }

    function rV(VV) {
      return YV.add(VV), () => {
        YV.delete(VV)
      }
    }
  },
  10029: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);