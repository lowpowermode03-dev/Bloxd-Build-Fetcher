export const id = 183;
export const ids = [183];
export const modules = {
  39794: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      MetaInventoryTutorial: () => om
    });
    Um(10705);
    var dm = Um(50),
      xm = Um(65),
      Am = Um(2008),
      Dm = Um(14),
      Bm = Um(13595),
      Pm = Um(1471),
      Lm = Um(1946),
      Fm = Um(1822),
      hm = Um(39798),
      bm = Um(1376),
      am = Um(7291),
      km = Um(483),
      Rm = Um(1321),
      lm = Um(1336),
      Im = Um(1814),
      Nm = Um(5265);

    function sm() {
      const mm = (0, Rm.n)();
      if (function() {
          const [mm, Hm] = (0, dm.useState)((() => Im.NotificationProvider.hasPopup()));
          return (0, dm.useEffect)((() => {
            const mm = () => {
              Hm(Im.NotificationProvider.hasPopup())
            };
            return mm(), Im.NotificationProvider.subscribePopupChanges(mm)
          }), []), mm
        }()) return "other";
      if (0 === mm.length) return null;
      if ((0, lm.s)(mm)) return "hub";
      const Hm = (0, lm.F)(mm);
      return Hm === km.q.SETTINGS ? "settings" : Hm === km.q.SEASON_PASS && (0, Nm.F)() ? "blockPass" : "other"
    }
    var pm = Um(8245),
      Mm = Um(1361);
    const Km = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      Qm = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      qm = ".PauseMenuHub .PauseMenuSettings",
      cm = ".EverythingMenuCloseButton",
      Xm = ".AccountSettingsViewProfile",
      tm = '[data-menu-tab="account"]',
      jm = ".MenuBarTabsDropdown",
      Zm = "[data-meta-inventory-row]";
    let Cm = !1;

    function nm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const Um of document.querySelectorAll(mm)) {
        const mm = Um.getBoundingClientRect(),
          dm = mm.width > 0 && mm.height > 0 && (Hm || mm.bottom > 0 && mm.right > 0 && mm.top < window.innerHeight && mm.left < window.innerWidth),
          xm = "function" !== typeof Um.checkVisibility || Um.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (dm && xm) return Um
      }
      return null
    }

    function om() {
      var mm;
      const {
        t: Hm
      } = (0, Pm.I)(), {
        userContext: Um
      } = (0, bm.e)(), km = (0, Nm.B)(Um), {
        pathname: Rm
      } = (0, Am.q)(), {
        gameState: lm
      } = (0, Dm.l)(["gameState"]), Im = sm(), [om, zm] = (0, dm.useState)(null), [Jm, um] = (0, dm.useState)(!1), Tm = (0, dm.useRef)(null), [em, Sm] = (0, dm.useState)(Cm), rm = null !== (mm = null === km || void 0 === km ? void 0 : km.items[km.items.length - 1]) && void 0 !== mm ? mm : null, gm = !em && null !== km && !km.tutorialSeen && null !== rm && "landingPage" === lm && Rm !== pm.c && "other" !== Im;
      (0, dm.useEffect)((() => {
        if (zm(null), um(!1), !gm) return;
        let mm = 0;
        const Hm = () => {
          const Hm = function(mm) {
            var Hm;
            if ("blockPass" === mm) {
              const mm = nm(cm, !0);
              return mm && {
                element: mm,
                step: "blockPassExit"
              }
            }
            if ("hub" === mm) {
              const mm = nm(qm, !0);
              return mm && {
                element: mm,
                step: "hubSettings"
              }
            }
            if ("settings" === mm) {
              var Um;
              const mm = nm(Xm, !0);
              if (mm) return {
                element: mm,
                step: "viewProfile"
              };
              const Hm = null !== (Um = nm(tm, !0)) && void 0 !== Um ? Um : nm(jm, !0);
              return Hm && {
                element: Hm,
                step: "accountTab"
              }
            }
            const dm = nm(Zm, !0);
            if (dm) return {
              element: dm,
              step: "row"
            };
            const xm = nm(Qm);
            return xm && {
              element: null !== (Hm = xm.closest("[data-pad-reticle-box]")) && void 0 !== Hm ? Hm : xm,
              step: "opener"
            }
          }(Im);
          zm((mm => null !== mm && null !== Hm && mm.element === Hm.element && mm.step === Hm.step ? mm : Hm)), mm++, null === Hm && mm >= 6 && um(!0)
        };
        Hm();
        const Um = setInterval(Hm, 500);
        return () => {
          clearInterval(Um)
        }
      }), [gm, Im, Rm]);
      const ym = gm && null !== rm && (null !== om || null === om && Jm && null === Im),
        Em = null === om || "row" === om.step,
        Vm = Em ? () => {
          (0, Nm.j)(Um, !0)
        } : () => {
          Cm = !0, Sm(!0)
        },
        Wm = null !== om && "blockPassExit" === om.step;
      if ((0, Bm.n)("popup", Tm, Vm, ym && !Wm), !ym) return null;
      let Om;
      Om = null === om ? `${Hm(Km[rm.kind])} ${Hm("metaInventory:tutorialWhere")}` : "opener" === om.step ? `${Hm(Km[rm.kind])} ${Hm("metaInventory:tutorialOpener")}` : "blockPassExit" === om.step ? `${Hm(Km.xpBoost)} ${Hm("metaInventory:tutorialOpener")}` : "hubSettings" === om.step ? Hm("metaInventory:tutorialOpener") : "accountTab" === om.step ? Hm("metaInventory:tutorialAccount") : "viewProfile" === om.step ? Hm("metaInventory:tutorialViewProfile") : Hm("metaInventory:tutorialRow");
      const fm = (0, Mm.jsxs)(Mm.Fragment, {
        children: [(0, Mm.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== om && (0, Mm.jsx)(am.d, {}), (0, Mm.jsx)("span", {
            children: Om
          })]
        }), (0, Mm.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, Mm.jsx)(Lm.e, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: Vm,
            children: Hm(Em ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === om ? (0, xm.createPortal)((0, Mm.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Mm.jsxs)("div", {
          ref: Tm,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, Mm.jsx)(am.d, {
            className: "MetaInventoryTutorialIcon"
          }), fm]
        })
      }), (0, Fm.i)()) : (0, Mm.jsx)(hm.f, {
        target: om.element,
        placement: "row" === om.step ? "top" : "accountTab" === om.step ? "bottom-start" : "bottom",
        boxRef: Tm,
        spotlight: !Wm,
        children: fm
      })
    }
  },
  39798: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => qm,
      f: () => Km,
      g: () => Qm,
      i: () => km
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(65),
      Bm = Um(1824),
      Pm = Um(1946),
      Lm = Um(1822),
      Fm = Um(1559),
      hm = Um(1471),
      bm = Um(39801),
      am = Um(1361);

    function km(mm) {
      const [Hm, Um] = (0, Am.useState)((() => (0, bm.n)(mm)));
      return (0, Am.useEffect)((() => (Um((0, bm.n)(mm)), (0, bm.J)((() => {
        Um((0, bm.n)(mm))
      })))), [mm]), Hm
    }

    function Rm(mm, Hm) {
      "function" === typeof mm ? mm(Hm) : mm && (mm.current = Hm)
    }

    function lm(mm) {
      let {
        tutorial: Hm,
        step: Um,
        enabled: dm = !0
      } = mm;
      const xm = km(Hm);
      return dm && xm === Um
    }

    function Im(mm, Hm) {
      const Um = (0, bm.p)(mm),
        dm = Um.indexOf(Hm);
      return !Um.slice(dm + 1).some((Hm => (0, bm.w)(mm, Hm)))
    }

    function Nm(mm, Hm, Um, dm) {
      let {
        tutorial: xm,
        step: Am,
        waitForClick: Dm = !1,
        onPrevious: Bm
      } = mm;
      const Pm = Hm && (0, bm.s)(xm, Am),
        Lm = Hm && !Im(xm, Am),
        hm = Dm ? dm : Um;
      let am = null;
      Pm ? am = () => {
        null === Bm || void 0 === Bm || Bm(), (0, bm.r)(xm, Am)
      } : Lm && (am = () => {
        (0, bm.j)(xm)
      }), (0, Fm.v)("popup", null !== hm && void 0 !== hm ? hm : Um, am, Hm && null !== hm, null, Pm ? void 0 : "controller:menusSkipTutorial")
    }

    function sm(mm) {
      let {
        tutorial: Hm,
        step: Um,
        text: dm,
        waitForClick: xm = !1,
        onPrevious: Am
      } = mm;
      const {
        t: Dm
      } = (0, hm.I)(), Bm = Im(Hm, Um);
      return (0, am.jsxs)(am.Fragment, {
        children: [(0, am.jsx)("div", {
          className: "TutorialStepText",
          children: dm
        }), (0, am.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, bm.s)(Hm, Um) && (0, am.jsx)(Pm.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Am || void 0 === Am || Am(), (0, bm.r)(Hm, Um)
            },
            children: Dm("tutorial:back")
          }), !xm && (0, am.jsx)(Pm.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bm.e)(Um)
            },
            padDefaultFocus: !0,
            children: Dm(Bm ? "tutorial:done" : "tutorial:next")
          }), !Bm && (0, am.jsx)(Pm.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bm.j)(Hm)
            },
            children: Dm("tutorial:skip")
          })]
        })]
      })
    }
    const pm = 6;

    function Mm(mm) {
      let {
        rect: Hm,
        margin: Um
      } = mm;
      const dm = Math.max(0, Hm.top - Um),
        xm = Hm.bottom + Um,
        Am = Math.max(0, Hm.left - Um),
        Dm = Hm.right + Um;
      return (0, am.jsxs)(am.Fragment, {
        children: [(0, am.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: dm
          }
        }), (0, am.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: xm,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, am.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dm,
            left: 0,
            width: Am,
            height: xm - dm
          }
        }), (0, am.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dm,
            left: Dm,
            right: 0,
            height: xm - dm
          }
        })]
      })
    }

    function Km(mm) {
      let {
        target: Hm,
        placement: Um,
        boxRef: dm,
        className: Pm,
        spotlight: Fm = !0,
        spotlightMargin: hm = pm,
        children: bm
      } = mm;
      const {
        getArrowProps: km,
        getTooltipProps: Rm,
        setTooltipRef: lm,
        setTriggerRef: Im,
        update: Nm
      } = (0, Bm.d)({
        placement: Um,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, hm]
      });
      (0, Am.useLayoutEffect)((() => {
        Im(Hm)
      }), [Hm, Im]);
      const sm = function(mm, Hm) {
        const [Um, dm] = (0, Am.useState)(null);
        return (0, Am.useEffect)((() => {
          if (!Hm || !mm) return void dm(null);
          let Um = 0,
            xm = null;
          const Am = () => {
            const Hm = mm.getBoundingClientRect();
            xm && Hm.left === xm.left && Hm.top === xm.top && Hm.width === xm.width && Hm.height === xm.height || (xm = Hm, dm(Hm)), Um = requestAnimationFrame(Am)
          };
          return Am(), () => {
            cancelAnimationFrame(Um)
          }
        }), [mm, Hm]), Um
      }(Hm, Fm);
      (0, Am.useEffect)((() => {
        null === Nm || void 0 === Nm || Nm()
      }), [sm, Nm]), (0, Am.useEffect)((() => {
        if (Fm || !Hm || !Nm) return;
        const mm = new ResizeObserver((() => {
          Nm()
        }));
        return mm.observe(Hm), Hm.parentElement && mm.observe(Hm.parentElement), () => {
          mm.disconnect()
        }
      }), [Hm, Fm, Nm]), (0, Am.useEffect)((() => {
        Fm && (null === Hm || void 0 === Hm || Hm.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Hm, Fm]);
      const Km = (0, Am.useCallback)((mm => {
        lm(mm), dm && (dm.current = mm)
      }), [lm, dm]);
      return (0, Dm.createPortal)((0, am.jsxs)(am.Fragment, {
        children: [sm && (0, am.jsx)(Mm, {
          rect: sm,
          margin: hm
        }), (0, am.jsxs)("div", {
          ref: Km,
          ...Rm({
            className: xm()("tooltip-container SmallTextLight TutorialStep", Pm)
          }),
          children: [bm, (0, am.jsx)("div", {
            ...km({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Lm.i)())
    }
    const Qm = (0, Am.forwardRef)((function(mm, Hm) {
      let {
        placement: Um = "right",
        children: dm,
        ...xm
      } = mm;
      const Dm = lm(xm),
        Bm = (0, Am.useRef)(null),
        Pm = (0, Am.useRef)(null);
      Nm(xm, Dm, Bm, Pm);
      const [Lm, Fm] = (0, Am.useState)(null), hm = dm.ref, bm = (0, Am.useCallback)((mm => {
        Pm.current = mm, Fm(mm), Rm(Hm, mm), Rm(hm, mm)
      }), [Hm, hm]);
      return (0, am.jsxs)(am.Fragment, {
        children: [(0, Am.cloneElement)(dm, {
          ref: bm
        }), Dm && (0, am.jsx)(Km, {
          target: Lm,
          placement: Um,
          boxRef: Bm,
          children: (0, am.jsx)(sm, {
            ...xm
          })
        })]
      })
    }));

    function qm(mm) {
      const Hm = lm(mm),
        Um = (0, Am.useRef)(null);
      return Nm(mm, Hm, Um, null), Hm ? (0, Dm.createPortal)((0, am.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, am.jsx)("div", {
          ref: Um,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, am.jsx)(sm, {
            ...mm
          })
        })
      }), (0, Lm.i)()) : null
    }
  },
  13595: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => am,
      e: () => bm,
      g: () => xm.m,
      i: () => xm.o,
      m: () => xm.s,
      n: () => xm.v
    });
    var dm = Um(3326),
      xm = Um(1559);
    const Am = mm => {
        const Hm = [];
        let Um = mm;
        for (; Um && Um !== document.body;) {
          const mm = getComputedStyle(Um).zIndex;
          "auto" !== mm && Hm.push(Number(mm) || 0), Um = Um.parentElement
        }
        return Hm.reverse()
      },
      Dm = (mm, Hm) => {
        const Um = ((mm, Hm) => {
          const Um = Math.max(mm.length, Hm.length);
          for (let Am = 0; Am < Um; Am++) {
            var dm, xm;
            const Um = (null !== (dm = mm[Am]) && void 0 !== dm ? dm : 0) - (null !== (xm = Hm[Am]) && void 0 !== xm ? xm : 0);
            if (0 !== Um) return Um
          }
          return 0
        })(Am(mm), Am(Hm));
        if (0 !== Um) return Um > 0;
        if (mm.contains(Hm)) return !1;
        if (Hm.contains(mm)) return !0;
        const dm = mm.compareDocumentPosition(Hm);
        return !!(dm & Node.DOCUMENT_POSITION_PRECEDING) || !(dm & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Bm = (mm, Hm) => {
        var Um;
        return null !== (Um = Dm(mm.root, Hm.root)) && void 0 !== Um ? Um : mm.order > Hm.order
      },
      Pm = (mm, Hm) => Hm.some((Hm => !Hm.contains(mm) && !mm.contains(Hm) && !0 === Dm(Hm, mm)));
    let Lm = null,
      Fm = null,
      hm = -1;
    const bm = () => {
        var mm;
        const Hm = null === (mm = document.timeline) || void 0 === mm ? void 0 : mm.currentTime,
          Um = "number" === typeof Hm ? Hm : null;
        if (null !== Um && Um === Fm && hm === (0, xm.c)()) return Lm;
        let Am = null;
        const Dm = [],
          bm = [...document.querySelectorAll("[data-pad-covers]")].filter(dm.t);
        for (const Lm of (0, xm.g)()) {
          const mm = Lm.getRoot(),
            Hm = !!mm && (0, dm.t)(mm) && !Pm(mm, bm);
          if (Lm.shown && !Hm && Dm.push(Lm), Lm.shown = Hm, !mm || !Hm) continue;
          const Um = {
            layer: Lm,
            root: mm,
            order: Lm.order
          };
          Am && !Bm(Um, Am) || (Am = Um)
        }
        Lm = Am, Fm = Um, hm = (0, xm.c)();
        for (const dm of Dm)(0, xm.k)(dm);
        return Lm
      },
      am = () => {
        const mm = bm();
        return !(null === mm || void 0 === mm || !mm.layer.close) && (mm.layer.close(), Fm = null, !0)
      }
  },
  39801: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Jm,
      B: () => um,
      D: () => Tm,
      G: () => zm,
      J: () => em,
      d: () => Pm,
      e: () => jm,
      h: () => Bm,
      j: () => om,
      n: () => Xm,
      p: () => Km,
      r: () => nm,
      s: () => Cm,
      w: () => cm
    });
    var dm = Um(25);
    const xm = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Am = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Dm = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Bm = Am.filter((mm => "docsButton" !== mm)),
      Pm = Dm.filter((mm => "aiHelperButton" !== mm)),
      Lm = "codeEditorTutorials",
      Fm = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      hm = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let bm = null,
      am = null;
    const km = new Set,
      Rm = new Set;
    let lm = null;
    const Im = new Set,
      Nm = new Set;

    function sm() {
      Nm.forEach((mm => {
        mm()
      }))
    }

    function pm() {
      if (!bm) {
        const mm = dm.f.getItem(Lm);
        bm = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof mm && null !== mm ? mm : {}
        }
      }
      return bm
    }

    function Mm(mm) {
      const Hm = pm();
      Hm[mm] || (bm = {
        ...Hm,
        [mm]: !0
      }, dm.f.setItem(Lm, bm))
    }

    function Km(mm) {
      return "docsOverview" === mm ? Am : "aiHelperOverview" === mm ? Dm : am ? xm[am] : []
    }

    function Qm(mm) {
      return ("worldCodeButton" !== mm || !pm().worldCodeIntroShown) && !Im.has(mm)
    }

    function qm(mm) {
      var Hm;
      return (null === (Hm = lm) || void 0 === Hm ? void 0 : Hm.name) === mm ? lm.stepsDone : km
    }

    function cm(mm, Hm) {
      if (! function(mm) {
          return lm ? lm.name === mm : "welcome" === mm
        }(mm) || !Qm(Hm) || qm(mm).has(Hm)) return !1;
      if (lm) return !0;
      const Um = Fm[Hm];
      return Um ? !pm()[Um] || Rm.has(Hm) : !pm()[hm[mm]]
    }

    function Xm(mm) {
      var Hm;
      return null !== (Hm = Km(mm).find((Hm => cm(mm, Hm)))) && void 0 !== Hm ? Hm : null
    }

    function tm(mm) {
      var Hm;
      Mm(hm[mm]), (null === (Hm = lm) || void 0 === Hm ? void 0 : Hm.name) === mm && (lm = null)
    }

    function jm(mm) {
      const Hm = (lm ? [lm.name] : ["welcome", "docsOverview"]).find((Hm => Xm(Hm) === mm));
      if (!Hm) return;
      qm(Hm).add(mm);
      const Um = Fm[mm];
      Um && (Mm(Um), lm || Rm.add(mm)), null === Xm(Hm) && tm(Hm), sm()
    }

    function Zm(mm, Hm) {
      const Um = Km(mm),
        dm = qm(mm);
      for (let xm = Um.indexOf(Hm) - 1; xm >= 0; xm--)
        if (dm.has(Um[xm]) && Qm(Um[xm])) return Um[xm];
      return null
    }

    function Cm(mm, Hm) {
      return null !== Zm(mm, Hm)
    }

    function nm(mm, Hm) {
      const Um = Zm(mm, Hm);
      Um && (qm(mm).delete(Um), sm())
    }

    function om(mm) {
      tm(mm), "welcome" === mm && Km("welcome").forEach((mm => {
        const Hm = Fm[mm];
        Hm && Mm(Hm)
      })), sm()
    }

    function zm(mm) {
      lm = {
        name: mm,
        stepsDone: new Set
      }, sm()
    }

    function Jm() {
      (lm || 0 !== km.size || 0 !== Rm.size) && (lm = null, km.clear(), Rm.clear(), sm())
    }

    function um(mm, Hm) {
      const Um = Hm ? mm : am === mm ? null : am;
      Um !== am && (am = Um, sm())
    }

    function Tm(mm, Hm) {
      Im.has(mm) === Hm && (Hm ? Im.delete(mm) : Im.add(mm), sm())
    }

    function em(mm) {
      return Nm.add(mm), () => {
        Nm.delete(mm)
      }
    }
  },
  10705: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);