export const id = 182;
export const ids = [182];
export const modules = {
  39588: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      MetaInventoryTutorial: () => EZ
    });
    QZ(10455);
    var aZ = QZ(74),
      sZ = QZ(92),
      GZ = QZ(1979),
      pZ = QZ(20),
      yZ = QZ(13337),
      rZ = QZ(1509),
      NZ = QZ(1909),
      gZ = QZ(1794),
      IZ = QZ(39594),
      CZ = QZ(1422),
      KZ = QZ(7108),
      vZ = QZ(481),
      uZ = QZ(1364),
      qZ = QZ(1381),
      zZ = QZ(1782),
      hZ = QZ(5100);

    function oZ() {
      const ZZ = (0, uZ.p)();
      if (function() {
          const [ZZ, fZ] = (0, aZ.useState)((() => zZ.NotificationProvider.hasPopup()));
          return (0, aZ.useEffect)((() => {
            const ZZ = () => {
              fZ(zZ.NotificationProvider.hasPopup())
            };
            return ZZ(), zZ.NotificationProvider.subscribePopupChanges(ZZ)
          }), []), ZZ
        }()) return "other";
      if (0 === ZZ.length) return null;
      if ((0, qZ.p)(ZZ)) return "hub";
      const fZ = (0, qZ.y)(ZZ);
      return fZ === vZ.s.SETTINGS ? "settings" : fZ === vZ.s.SEASON_PASS && (0, hZ.D)() ? "blockPass" : "other"
    }
    var nZ = QZ(8057),
      JZ = QZ(1395);
    const cZ = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      bZ = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      AZ = ".PauseMenuHub .PauseMenuSettings",
      WZ = ".EverythingMenuCloseButton",
      SZ = ".AccountSettingsViewProfile",
      LZ = '[data-menu-tab="account"]',
      eZ = ".MenuBarTabsDropdown",
      MZ = "[data-meta-inventory-row]";
    let XZ = !1;

    function dZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const QZ of document.querySelectorAll(ZZ)) {
        const ZZ = QZ.getBoundingClientRect(),
          aZ = ZZ.width > 0 && ZZ.height > 0 && (fZ || ZZ.bottom > 0 && ZZ.right > 0 && ZZ.top < window.innerHeight && ZZ.left < window.innerWidth),
          sZ = "function" !== typeof QZ.checkVisibility || QZ.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (aZ && sZ) return QZ
      }
      return null
    }

    function EZ() {
      var ZZ;
      const {
        t: fZ
      } = (0, rZ.J)(), {
        userContext: QZ
      } = (0, CZ.d)(), vZ = (0, hZ.C)(QZ), {
        pathname: uZ
      } = (0, GZ.y)(), {
        gameState: qZ
      } = (0, pZ.p)(["gameState"]), zZ = oZ(), [EZ, tZ] = (0, aZ.useState)(null), [iZ, HZ] = (0, aZ.useState)(!1), PZ = (0, aZ.useRef)(null), [UZ, kZ] = (0, aZ.useState)(XZ), VZ = null !== (ZZ = null === vZ || void 0 === vZ ? void 0 : vZ.items[vZ.items.length - 1]) && void 0 !== ZZ ? ZZ : null, DZ = !UZ && null !== vZ && !vZ.tutorialSeen && null !== VZ && "landingPage" === qZ && uZ !== nZ.c && "other" !== zZ;
      (0, aZ.useEffect)((() => {
        if (tZ(null), HZ(!1), !DZ) return;
        let ZZ = 0;
        const fZ = () => {
          const fZ = function(ZZ) {
            if ("blockPass" === ZZ) {
              const ZZ = dZ(WZ, !0);
              return ZZ && {
                element: ZZ,
                step: "blockPassExit"
              }
            }
            if ("hub" === ZZ) {
              const ZZ = dZ(AZ, !0);
              return ZZ && {
                element: ZZ,
                step: "hubSettings"
              }
            }
            if ("settings" === ZZ) {
              var fZ;
              const ZZ = dZ(SZ, !0);
              if (ZZ) return {
                element: ZZ,
                step: "viewProfile"
              };
              const QZ = null !== (fZ = dZ(LZ, !0)) && void 0 !== fZ ? fZ : dZ(eZ, !0);
              return QZ && {
                element: QZ,
                step: "accountTab"
              }
            }
            const QZ = dZ(MZ, !0);
            if (QZ) return {
              element: QZ,
              step: "row"
            };
            const aZ = dZ(bZ);
            return aZ && {
              element: aZ,
              step: "opener"
            }
          }(zZ);
          tZ((ZZ => null !== ZZ && null !== fZ && ZZ.element === fZ.element && ZZ.step === fZ.step ? ZZ : fZ)), ZZ++, null === fZ && ZZ >= 6 && HZ(!0)
        };
        fZ();
        const QZ = setInterval(fZ, 500);
        return () => {
          clearInterval(QZ)
        }
      }), [DZ, zZ, uZ]);
      const YZ = DZ && null !== VZ && (null !== EZ || null === EZ && iZ && null === zZ),
        OZ = null === EZ || "row" === EZ.step,
        FZ = OZ ? () => {
          (0, hZ.j)(QZ, !0)
        } : () => {
          XZ = !0, kZ(!0)
        },
        TZ = null !== EZ && "blockPassExit" === EZ.step;
      if ((0, yZ.v)("popup", PZ, FZ, YZ && !TZ), !YZ) return null;
      let RZ;
      RZ = null === EZ ? `${fZ(cZ[VZ.kind])} ${fZ("metaInventory:tutorialWhere")}` : "opener" === EZ.step ? `${fZ(cZ[VZ.kind])} ${fZ("metaInventory:tutorialOpener")}` : "blockPassExit" === EZ.step ? `${fZ(cZ.xpBoost)} ${fZ("metaInventory:tutorialOpener")}` : "hubSettings" === EZ.step ? fZ("metaInventory:tutorialOpener") : "accountTab" === EZ.step ? fZ("metaInventory:tutorialAccount") : "viewProfile" === EZ.step ? fZ("metaInventory:tutorialViewProfile") : fZ("metaInventory:tutorialRow");
      const mZ = (0, JZ.jsxs)(JZ.Fragment, {
        children: [(0, JZ.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== EZ && (0, JZ.jsx)(KZ.d, {}), (0, JZ.jsx)("span", {
            children: RZ
          })]
        }), (0, JZ.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, JZ.jsx)(NZ.g, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: FZ,
            children: fZ(OZ ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === EZ ? (0, sZ.createPortal)((0, JZ.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, JZ.jsxs)("div", {
          ref: PZ,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, JZ.jsx)(KZ.d, {
            className: "MetaInventoryTutorialIcon"
          }), mZ]
        })
      }), (0, gZ.n)()) : (0, JZ.jsx)(IZ.d, {
        target: EZ.element,
        placement: "row" === EZ.step ? "top" : "accountTab" === EZ.step ? "bottom-start" : "bottom",
        boxRef: PZ,
        spotlight: !TZ,
        children: mZ
      })
    }
  },
  39594: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => AZ,
      d: () => cZ,
      f: () => bZ,
      g: () => vZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(92),
      yZ = QZ(1801),
      rZ = QZ(1909),
      NZ = QZ(1794),
      gZ = QZ(1590),
      IZ = QZ(1509),
      CZ = QZ(39598),
      KZ = QZ(1395);

    function vZ(ZZ) {
      const [fZ, QZ] = (0, GZ.useState)((() => (0, CZ.p)(ZZ)));
      return (0, GZ.useEffect)((() => (QZ((0, CZ.p)(ZZ)), (0, CZ.O)((() => {
        QZ((0, CZ.p)(ZZ))
      })))), [ZZ]), fZ
    }

    function uZ(ZZ, fZ) {
      "function" === typeof ZZ ? ZZ(fZ) : ZZ && (ZZ.current = fZ)
    }

    function qZ(ZZ) {
      let {
        tutorial: fZ,
        step: QZ,
        enabled: aZ = !0
      } = ZZ;
      const sZ = vZ(fZ);
      return aZ && sZ === QZ
    }

    function zZ(ZZ, fZ) {
      const QZ = (0, CZ.s)(ZZ),
        aZ = QZ.indexOf(fZ);
      return !QZ.slice(aZ + 1).some((fZ => (0, CZ.C)(ZZ, fZ)))
    }

    function hZ(ZZ, fZ, QZ, aZ) {
      let {
        tutorial: sZ,
        step: GZ,
        waitForClick: pZ = !1,
        onPrevious: yZ
      } = ZZ;
      const rZ = fZ && (0, CZ.z)(sZ, GZ),
        NZ = fZ && !zZ(sZ, GZ),
        IZ = pZ ? aZ : QZ;
      let KZ = null;
      rZ ? KZ = () => {
        null === yZ || void 0 === yZ || yZ(), (0, CZ.v)(sZ, GZ)
      } : NZ && (KZ = () => {
        (0, CZ.o)(sZ)
      }), (0, gZ.p)("popup", null !== IZ && void 0 !== IZ ? IZ : QZ, KZ, fZ && null !== IZ, null, rZ ? void 0 : "controller:menusSkipTutorial")
    }

    function oZ(ZZ) {
      let {
        tutorial: fZ,
        step: QZ,
        text: aZ,
        waitForClick: sZ = !1,
        onPrevious: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, IZ.J)(), yZ = zZ(fZ, QZ);
      return (0, KZ.jsxs)(KZ.Fragment, {
        children: [(0, KZ.jsx)("div", {
          className: "TutorialStepText",
          children: aZ
        }), (0, KZ.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, CZ.z)(fZ, QZ) && (0, KZ.jsx)(rZ.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === GZ || void 0 === GZ || GZ(), (0, CZ.v)(fZ, QZ)
            },
            children: pZ("tutorial:back")
          }), !sZ && (0, KZ.jsx)(rZ.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, CZ.g)(QZ)
            },
            padDefaultFocus: !0,
            children: pZ(yZ ? "tutorial:done" : "tutorial:next")
          }), !yZ && (0, KZ.jsx)(rZ.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, CZ.o)(fZ)
            },
            children: pZ("tutorial:skip")
          })]
        })]
      })
    }
    const nZ = 6;

    function JZ(ZZ) {
      let {
        rect: fZ,
        margin: QZ
      } = ZZ;
      const aZ = Math.max(0, fZ.top - QZ),
        sZ = fZ.bottom + QZ,
        GZ = Math.max(0, fZ.left - QZ),
        pZ = fZ.right + QZ;
      return (0, KZ.jsxs)(KZ.Fragment, {
        children: [(0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: aZ
          }
        }), (0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sZ,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aZ,
            left: 0,
            width: GZ,
            height: sZ - aZ
          }
        }), (0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aZ,
            left: pZ,
            right: 0,
            height: sZ - aZ
          }
        })]
      })
    }

    function cZ(ZZ) {
      let {
        target: fZ,
        placement: QZ,
        boxRef: aZ,
        className: rZ,
        spotlight: gZ = !0,
        spotlightMargin: IZ = nZ,
        children: CZ
      } = ZZ;
      const {
        getArrowProps: vZ,
        getTooltipProps: uZ,
        setTooltipRef: qZ,
        setTriggerRef: zZ,
        update: hZ
      } = (0, yZ.b)({
        placement: QZ,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, IZ]
      });
      (0, GZ.useLayoutEffect)((() => {
        zZ(fZ)
      }), [fZ, zZ]);
      const oZ = function(ZZ, fZ) {
        const [QZ, aZ] = (0, GZ.useState)(null);
        return (0, GZ.useEffect)((() => {
          if (!fZ || !ZZ) return void aZ(null);
          let QZ = 0,
            sZ = null;
          const GZ = () => {
            const fZ = ZZ.getBoundingClientRect();
            sZ && fZ.left === sZ.left && fZ.top === sZ.top && fZ.width === sZ.width && fZ.height === sZ.height || (sZ = fZ, aZ(fZ)), QZ = requestAnimationFrame(GZ)
          };
          return GZ(), () => {
            cancelAnimationFrame(QZ)
          }
        }), [ZZ, fZ]), QZ
      }(fZ, gZ);
      (0, GZ.useEffect)((() => {
        null === hZ || void 0 === hZ || hZ()
      }), [oZ, hZ]), (0, GZ.useEffect)((() => {
        if (gZ || !fZ || !hZ) return;
        const ZZ = new ResizeObserver((() => {
          hZ()
        }));
        return ZZ.observe(fZ), fZ.parentElement && ZZ.observe(fZ.parentElement), () => {
          ZZ.disconnect()
        }
      }), [fZ, gZ, hZ]), (0, GZ.useEffect)((() => {
        gZ && (null === fZ || void 0 === fZ || fZ.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [fZ, gZ]);
      const cZ = (0, GZ.useCallback)((ZZ => {
        qZ(ZZ), aZ && (aZ.current = ZZ)
      }), [qZ, aZ]);
      return (0, pZ.createPortal)((0, KZ.jsxs)(KZ.Fragment, {
        children: [oZ && (0, KZ.jsx)(JZ, {
          rect: oZ,
          margin: IZ
        }), (0, KZ.jsxs)("div", {
          ref: cZ,
          ...uZ({
            className: sZ()("tooltip-container SmallTextLight TutorialStep", rZ)
          }),
          children: [CZ, (0, KZ.jsx)("div", {
            ...vZ({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, NZ.n)())
    }
    const bZ = (0, GZ.forwardRef)((function(ZZ, fZ) {
      let {
        placement: QZ = "right",
        children: aZ,
        ...sZ
      } = ZZ;
      const pZ = qZ(sZ),
        yZ = (0, GZ.useRef)(null),
        rZ = (0, GZ.useRef)(null);
      hZ(sZ, pZ, yZ, rZ);
      const [NZ, gZ] = (0, GZ.useState)(null), IZ = aZ.ref, CZ = (0, GZ.useCallback)((ZZ => {
        rZ.current = ZZ, gZ(ZZ), uZ(fZ, ZZ), uZ(IZ, ZZ)
      }), [fZ, IZ]);
      return (0, KZ.jsxs)(KZ.Fragment, {
        children: [(0, GZ.cloneElement)(aZ, {
          ref: CZ
        }), pZ && (0, KZ.jsx)(cZ, {
          target: NZ,
          placement: QZ,
          boxRef: yZ,
          children: (0, KZ.jsx)(oZ, {
            ...sZ
          })
        })]
      })
    }));

    function AZ(ZZ) {
      const fZ = qZ(ZZ),
        QZ = (0, GZ.useRef)(null);
      return hZ(ZZ, fZ, QZ, null), fZ ? (0, pZ.createPortal)((0, KZ.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, KZ.jsx)("div", {
          ref: QZ,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, KZ.jsx)(oZ, {
            ...ZZ
          })
        })
      }), (0, NZ.n)()) : null
    }
  },
  13337: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => KZ,
      i: () => CZ,
      m: () => sZ.k,
      n: () => sZ.m,
      r: () => sZ.o,
      v: () => sZ.p
    });
    var aZ = QZ(3227),
      sZ = QZ(1590);
    const GZ = ZZ => {
        const fZ = [];
        let QZ = ZZ;
        for (; QZ && QZ !== document.body;) {
          const ZZ = getComputedStyle(QZ).zIndex;
          "auto" !== ZZ && fZ.push(Number(ZZ) || 0), QZ = QZ.parentElement
        }
        return fZ.reverse()
      },
      pZ = (ZZ, fZ) => {
        const QZ = ((ZZ, fZ) => {
          const QZ = Math.max(ZZ.length, fZ.length);
          for (let GZ = 0; GZ < QZ; GZ++) {
            var aZ, sZ;
            const QZ = (null !== (aZ = ZZ[GZ]) && void 0 !== aZ ? aZ : 0) - (null !== (sZ = fZ[GZ]) && void 0 !== sZ ? sZ : 0);
            if (0 !== QZ) return QZ
          }
          return 0
        })(GZ(ZZ), GZ(fZ));
        if (0 !== QZ) return QZ > 0;
        if (ZZ.contains(fZ)) return !1;
        if (fZ.contains(ZZ)) return !0;
        const aZ = ZZ.compareDocumentPosition(fZ);
        return !!(aZ & Node.DOCUMENT_POSITION_PRECEDING) || !(aZ & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      yZ = (ZZ, fZ) => {
        var QZ;
        return null !== (QZ = pZ(ZZ.root, fZ.root)) && void 0 !== QZ ? QZ : ZZ.order > fZ.order
      },
      rZ = (ZZ, fZ) => fZ.some((fZ => !fZ.contains(ZZ) && !ZZ.contains(fZ) && !0 === pZ(fZ, ZZ)));
    let NZ = null,
      gZ = null,
      IZ = -1;
    const CZ = () => {
        var ZZ;
        const fZ = null === (ZZ = document.timeline) || void 0 === ZZ ? void 0 : ZZ.currentTime,
          QZ = "number" === typeof fZ ? fZ : null;
        if (null !== QZ && QZ === gZ && IZ === (0, sZ.b)()) return NZ;
        let GZ = null;
        const pZ = [],
          CZ = [...document.querySelectorAll("[data-pad-covers]")].filter(aZ.q);
        for (const NZ of (0, sZ.f)()) {
          const ZZ = NZ.getRoot(),
            fZ = !!ZZ && (0, aZ.q)(ZZ) && !rZ(ZZ, CZ);
          if (NZ.shown && !fZ && pZ.push(NZ), NZ.shown = fZ, !ZZ || !fZ) continue;
          const QZ = {
            layer: NZ,
            root: ZZ,
            order: NZ.order
          };
          GZ && !yZ(QZ, GZ) || (GZ = QZ)
        }
        NZ = GZ, gZ = QZ, IZ = (0, sZ.b)();
        for (const aZ of pZ)(0, sZ.j)(aZ);
        return NZ
      },
      KZ = () => {
        const ZZ = CZ();
        return !(null === ZZ || void 0 === ZZ || !ZZ.layer.close) && (ZZ.layer.close(), gZ = null, !0)
      }
  },
  39598: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      C: () => WZ,
      D: () => iZ,
      G: () => HZ,
      J: () => PZ,
      L: () => tZ,
      O: () => UZ,
      c: () => rZ,
      g: () => eZ,
      k: () => yZ,
      o: () => EZ,
      p: () => SZ,
      s: () => cZ,
      v: () => dZ,
      z: () => XZ
    });
    var aZ = QZ(34);
    const sZ = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      GZ = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      pZ = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      yZ = GZ.filter((ZZ => "docsButton" !== ZZ)),
      rZ = pZ.filter((ZZ => "aiHelperButton" !== ZZ)),
      NZ = "codeEditorTutorials",
      gZ = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      IZ = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let CZ = null,
      KZ = null;
    const vZ = new Set,
      uZ = new Set;
    let qZ = null;
    const zZ = new Set,
      hZ = new Set;

    function oZ() {
      hZ.forEach((ZZ => {
        ZZ()
      }))
    }

    function nZ() {
      if (!CZ) {
        const ZZ = aZ.j.getItem(NZ);
        CZ = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ZZ && null !== ZZ ? ZZ : {}
        }
      }
      return CZ
    }

    function JZ(ZZ) {
      const fZ = nZ();
      fZ[ZZ] || (CZ = {
        ...fZ,
        [ZZ]: !0
      }, aZ.j.setItem(NZ, CZ))
    }

    function cZ(ZZ) {
      return "docsOverview" === ZZ ? GZ : "aiHelperOverview" === ZZ ? pZ : KZ ? sZ[KZ] : []
    }

    function bZ(ZZ) {
      return ("worldCodeButton" !== ZZ || !nZ().worldCodeIntroShown) && !zZ.has(ZZ)
    }

    function AZ(ZZ) {
      var fZ;
      return (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ ? qZ.stepsDone : vZ
    }

    function WZ(ZZ, fZ) {
      if (! function(ZZ) {
          return qZ ? qZ.name === ZZ : "welcome" === ZZ
        }(ZZ) || !bZ(fZ) || AZ(ZZ).has(fZ)) return !1;
      if (qZ) return !0;
      const QZ = gZ[fZ];
      return QZ ? !nZ()[QZ] || uZ.has(fZ) : !nZ()[IZ[ZZ]]
    }

    function SZ(ZZ) {
      var fZ;
      return null !== (fZ = cZ(ZZ).find((fZ => WZ(ZZ, fZ)))) && void 0 !== fZ ? fZ : null
    }

    function LZ(ZZ) {
      var fZ;
      JZ(IZ[ZZ]), (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ && (qZ = null)
    }

    function eZ(ZZ) {
      const fZ = (qZ ? [qZ.name] : ["welcome", "docsOverview"]).find((fZ => SZ(fZ) === ZZ));
      if (!fZ) return;
      AZ(fZ).add(ZZ);
      const QZ = gZ[ZZ];
      QZ && (JZ(QZ), qZ || uZ.add(ZZ)), null === SZ(fZ) && LZ(fZ), oZ()
    }

    function MZ(ZZ, fZ) {
      const QZ = cZ(ZZ),
        aZ = AZ(ZZ);
      for (let sZ = QZ.indexOf(fZ) - 1; sZ >= 0; sZ--)
        if (aZ.has(QZ[sZ]) && bZ(QZ[sZ])) return QZ[sZ];
      return null
    }

    function XZ(ZZ, fZ) {
      return null !== MZ(ZZ, fZ)
    }

    function dZ(ZZ, fZ) {
      const QZ = MZ(ZZ, fZ);
      QZ && (AZ(ZZ).delete(QZ), oZ())
    }

    function EZ(ZZ) {
      LZ(ZZ), "welcome" === ZZ && cZ("welcome").forEach((ZZ => {
        const fZ = gZ[ZZ];
        fZ && JZ(fZ)
      })), oZ()
    }

    function tZ(ZZ) {
      qZ = {
        name: ZZ,
        stepsDone: new Set
      }, oZ()
    }

    function iZ() {
      (qZ || 0 !== vZ.size || 0 !== uZ.size) && (qZ = null, vZ.clear(), uZ.clear(), oZ())
    }

    function HZ(ZZ, fZ) {
      const QZ = fZ ? ZZ : KZ === ZZ ? null : KZ;
      QZ !== KZ && (KZ = QZ, oZ())
    }

    function PZ(ZZ, fZ) {
      zZ.has(ZZ) === fZ && (fZ ? zZ.delete(ZZ) : zZ.add(ZZ), oZ())
    }

    function UZ(ZZ) {
      return hZ.add(ZZ), () => {
        hZ.delete(ZZ)
      }
    }
  },
  10455: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);