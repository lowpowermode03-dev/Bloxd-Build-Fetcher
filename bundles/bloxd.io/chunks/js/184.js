export const id = 184;
export const ids = [184];
export const modules = {
  39501: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      MetaInventoryTutorial: () => hm
    });
    Qm(10682);
    var am = Qm(54),
      Xm = Qm(63),
      Om = Qm(2014),
      nm = Qm(16),
      gm = Qm(13495),
      Ym = Qm(1469),
      cm = Qm(1934),
      Km = Qm(1809),
      ym = Qm(39508),
      em = Qm(1394),
      Fm = Qm(7333),
      bm = Qm(454),
      Vm = Qm(1351),
      Dm = Qm(1361),
      um = Qm(1805),
      Pm = Qm(5425);

    function tm() {
      const mm = (0, Vm.m)();
      if (function() {
          const [mm, xm] = (0, am.useState)((() => um.NotificationProvider.hasPopup()));
          return (0, am.useEffect)((() => {
            const mm = () => {
              xm(um.NotificationProvider.hasPopup())
            };
            return mm(), um.NotificationProvider.subscribePopupChanges(mm)
          }), []), mm
        }()) return "other";
      if (0 === mm.length) return null;
      if ((0, Dm.u)(mm)) return "hub";
      const xm = (0, Dm.C)(mm);
      return xm === bm.r.SETTINGS ? "settings" : xm === bm.r.SEASON_PASS && (0, Pm.y)() ? "blockPass" : "other"
    }
    var Jm = Qm(8233),
      Am = Qm(1375);
    const Zm = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      km = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      om = ".PauseMenuHub .PauseMenuSettings",
      Sm = ".EverythingMenuCloseButton",
      Tm = ".AccountSettingsViewProfile",
      rm = '[data-menu-tab="account"]',
      dm = ".MenuBarTabsDropdown",
      sm = "[data-meta-inventory-row]";
    let Gm = !1;

    function fm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const Qm of document.querySelectorAll(mm)) {
        const mm = Qm.getBoundingClientRect(),
          am = mm.width > 0 && mm.height > 0 && (xm || mm.bottom > 0 && mm.right > 0 && mm.top < window.innerHeight && mm.left < window.innerWidth),
          Xm = "function" !== typeof Qm.checkVisibility || Qm.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (am && Xm) return Qm
      }
      return null
    }

    function hm() {
      var mm;
      const {
        t: xm
      } = (0, Ym.A)(), {
        userContext: Qm
      } = (0, em.d)(), bm = (0, Pm.x)(Qm), {
        pathname: Vm
      } = (0, Om.s)(), {
        gameState: Dm
      } = (0, nm.s)(["gameState"]), um = tm(), [hm, Um] = (0, am.useState)(null), [Nm, wm] = (0, am.useState)(!1), Im = (0, am.useRef)(null), [Em, Bm] = (0, am.useState)(Gm), pm = null !== (mm = null === bm || void 0 === bm ? void 0 : bm.items[bm.items.length - 1]) && void 0 !== mm ? mm : null, lm = !Em && null !== bm && !bm.tutorialSeen && null !== pm && "landingPage" === Dm && Vm !== Jm.c && "other" !== um;
      (0, am.useEffect)((() => {
        if (Um(null), wm(!1), !lm) return;
        let mm = 0;
        const xm = () => {
          const xm = function(mm) {
            var xm;
            if ("blockPass" === mm) {
              const mm = fm(Sm, !0);
              return mm && {
                element: mm,
                step: "blockPassExit"
              }
            }
            if ("hub" === mm) {
              const mm = fm(om, !0);
              return mm && {
                element: mm,
                step: "hubSettings"
              }
            }
            if ("settings" === mm) {
              var Qm;
              const mm = fm(Tm, !0);
              if (mm) return {
                element: mm,
                step: "viewProfile"
              };
              const xm = null !== (Qm = fm(rm, !0)) && void 0 !== Qm ? Qm : fm(dm, !0);
              return xm && {
                element: xm,
                step: "accountTab"
              }
            }
            const am = fm(sm, !0);
            if (am) return {
              element: am,
              step: "row"
            };
            const Xm = fm(km);
            return Xm && {
              element: null !== (xm = Xm.closest("[data-pad-reticle-box]")) && void 0 !== xm ? xm : Xm,
              step: "opener"
            }
          }(um);
          Um((mm => null !== mm && null !== xm && mm.element === xm.element && mm.step === xm.step ? mm : xm)), mm++, null === xm && mm >= 6 && wm(!0)
        };
        xm();
        const Qm = setInterval(xm, 500);
        return () => {
          clearInterval(Qm)
        }
      }), [lm, um, Vm]);
      const Mm = lm && null !== pm && (null !== hm || null === hm && Nm && null === um),
        im = null === hm || "row" === hm.step,
        Wm = im ? () => {
          (0, Pm.j)(Qm, !0)
        } : () => {
          Gm = !0, Bm(!0)
        },
        jm = null !== hm && "blockPassExit" === hm.step;
      if ((0, gm.o)("popup", Im, Wm, Mm && !jm), !Mm) return null;
      let qm;
      qm = null === hm ? `${xm(Zm[pm.kind])} ${xm("metaInventory:tutorialWhere")}` : "opener" === hm.step ? `${xm(Zm[pm.kind])} ${xm("metaInventory:tutorialOpener")}` : "blockPassExit" === hm.step ? `${xm(Zm.xpBoost)} ${xm("metaInventory:tutorialOpener")}` : "hubSettings" === hm.step ? xm("metaInventory:tutorialOpener") : "accountTab" === hm.step ? xm("metaInventory:tutorialAccount") : "viewProfile" === hm.step ? xm("metaInventory:tutorialViewProfile") : xm("metaInventory:tutorialRow");
      const zm = (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== hm && (0, Am.jsx)(Fm.d, {}), (0, Am.jsx)("span", {
            children: qm
          })]
        }), (0, Am.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, Am.jsx)(cm.g, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: Wm,
            children: xm(im ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === hm ? (0, Xm.createPortal)((0, Am.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Am.jsxs)("div", {
          ref: Im,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, Am.jsx)(Fm.d, {
            className: "MetaInventoryTutorialIcon"
          }), zm]
        })
      }), (0, Km.o)()) : (0, Am.jsx)(ym.f, {
        target: hm.element,
        placement: "row" === hm.step ? "top" : "accountTab" === hm.step ? "bottom-start" : "bottom",
        boxRef: Im,
        spotlight: !jm,
        children: zm
      })
    }
  },
  39508: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => om,
      f: () => Zm,
      i: () => km,
      m: () => bm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(63),
      gm = Qm(1811),
      Ym = Qm(1934),
      cm = Qm(1809),
      Km = Qm(1541),
      ym = Qm(1469),
      em = Qm(39515),
      Fm = Qm(1375);

    function bm(mm) {
      const [xm, Qm] = (0, Om.useState)((() => (0, em.q)(mm)));
      return (0, Om.useEffect)((() => (Qm((0, em.q)(mm)), (0, em.H)((() => {
        Qm((0, em.q)(mm))
      })))), [mm]), xm
    }

    function Vm(mm, xm) {
      "function" === typeof mm ? mm(xm) : mm && (mm.current = xm)
    }

    function Dm(mm) {
      let {
        tutorial: xm,
        step: Qm,
        enabled: am = !0
      } = mm;
      const Xm = bm(xm);
      return am && Xm === Qm
    }

    function um(mm, xm) {
      const Qm = (0, em.s)(mm),
        am = Qm.indexOf(xm);
      return !Qm.slice(am + 1).some((xm => (0, em.z)(mm, xm)))
    }

    function Pm(mm, xm, Qm, am) {
      let {
        tutorial: Xm,
        step: Om,
        waitForClick: nm = !1,
        onPrevious: gm
      } = mm;
      const Ym = xm && (0, em.y)(Xm, Om),
        cm = xm && !um(Xm, Om),
        ym = nm ? am : Qm;
      let Fm = null;
      Ym ? Fm = () => {
        null === gm || void 0 === gm || gm(), (0, em.w)(Xm, Om)
      } : cm && (Fm = () => {
        (0, em.m)(Xm)
      }), (0, Km.w)("popup", null !== ym && void 0 !== ym ? ym : Qm, Fm, xm && null !== ym, null, Ym ? void 0 : "controller:menusSkipTutorial")
    }

    function tm(mm) {
      let {
        tutorial: xm,
        step: Qm,
        text: am,
        waitForClick: Xm = !1,
        onPrevious: Om
      } = mm;
      const {
        t: nm
      } = (0, ym.A)(), gm = um(xm, Qm);
      return (0, Fm.jsxs)(Fm.Fragment, {
        children: [(0, Fm.jsx)("div", {
          className: "TutorialStepText",
          children: am
        }), (0, Fm.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, em.y)(xm, Qm) && (0, Fm.jsx)(Ym.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Om || void 0 === Om || Om(), (0, em.w)(xm, Qm)
            },
            children: nm("tutorial:back")
          }), !Xm && (0, Fm.jsx)(Ym.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, em.f)(Qm)
            },
            padDefaultFocus: !0,
            children: nm(gm ? "tutorial:done" : "tutorial:next")
          }), !gm && (0, Fm.jsx)(Ym.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, em.m)(xm)
            },
            children: nm("tutorial:skip")
          })]
        })]
      })
    }
    const Jm = 6;

    function Am(mm) {
      let {
        rect: xm,
        margin: Qm
      } = mm;
      const am = Math.max(0, xm.top - Qm),
        Xm = xm.bottom + Qm,
        Om = Math.max(0, xm.left - Qm),
        nm = xm.right + Qm;
      return (0, Fm.jsxs)(Fm.Fragment, {
        children: [(0, Fm.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: am
          }
        }), (0, Fm.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Xm,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Fm.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: am,
            left: 0,
            width: Om,
            height: Xm - am
          }
        }), (0, Fm.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: am,
            left: nm,
            right: 0,
            height: Xm - am
          }
        })]
      })
    }

    function Zm(mm) {
      let {
        target: xm,
        placement: Qm,
        boxRef: am,
        className: Ym,
        spotlight: Km = !0,
        spotlightMargin: ym = Jm,
        children: em
      } = mm;
      const {
        getArrowProps: bm,
        getTooltipProps: Vm,
        setTooltipRef: Dm,
        setTriggerRef: um,
        update: Pm
      } = (0, gm.d)({
        placement: Qm,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, ym]
      });
      (0, Om.useLayoutEffect)((() => {
        um(xm)
      }), [xm, um]);
      const tm = function(mm, xm) {
        const [Qm, am] = (0, Om.useState)(null);
        return (0, Om.useEffect)((() => {
          if (!xm || !mm) return void am(null);
          let Qm = 0,
            Xm = null;
          const Om = () => {
            const xm = mm.getBoundingClientRect();
            Xm && xm.left === Xm.left && xm.top === Xm.top && xm.width === Xm.width && xm.height === Xm.height || (Xm = xm, am(xm)), Qm = requestAnimationFrame(Om)
          };
          return Om(), () => {
            cancelAnimationFrame(Qm)
          }
        }), [mm, xm]), Qm
      }(xm, Km);
      (0, Om.useEffect)((() => {
        null === Pm || void 0 === Pm || Pm()
      }), [tm, Pm]), (0, Om.useEffect)((() => {
        if (Km || !xm || !Pm) return;
        const mm = new ResizeObserver((() => {
          Pm()
        }));
        return mm.observe(xm), xm.parentElement && mm.observe(xm.parentElement), () => {
          mm.disconnect()
        }
      }), [xm, Km, Pm]), (0, Om.useEffect)((() => {
        Km && (null === xm || void 0 === xm || xm.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [xm, Km]);
      const Zm = (0, Om.useCallback)((mm => {
        Dm(mm), am && (am.current = mm)
      }), [Dm, am]);
      return (0, nm.createPortal)((0, Fm.jsxs)(Fm.Fragment, {
        children: [tm && (0, Fm.jsx)(Am, {
          rect: tm,
          margin: ym
        }), (0, Fm.jsxs)("div", {
          ref: Zm,
          ...Vm({
            className: Xm()("tooltip-container SmallTextLight TutorialStep", Ym)
          }),
          children: [em, (0, Fm.jsx)("div", {
            ...bm({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, cm.o)())
    }
    const km = (0, Om.forwardRef)((function(mm, xm) {
      let {
        placement: Qm = "right",
        children: am,
        ...Xm
      } = mm;
      const nm = Dm(Xm),
        gm = (0, Om.useRef)(null),
        Ym = (0, Om.useRef)(null);
      Pm(Xm, nm, gm, Ym);
      const [cm, Km] = (0, Om.useState)(null), ym = am.ref, em = (0, Om.useCallback)((mm => {
        Ym.current = mm, Km(mm), Vm(xm, mm), Vm(ym, mm)
      }), [xm, ym]);
      return (0, Fm.jsxs)(Fm.Fragment, {
        children: [(0, Om.cloneElement)(am, {
          ref: em
        }), nm && (0, Fm.jsx)(Zm, {
          target: cm,
          placement: Qm,
          boxRef: gm,
          children: (0, Fm.jsx)(tm, {
            ...Xm
          })
        })]
      })
    }));

    function om(mm) {
      const xm = Dm(mm),
        Qm = (0, Om.useRef)(null);
      return Pm(mm, xm, Qm, null), xm ? (0, nm.createPortal)((0, Fm.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Fm.jsx)("div", {
          ref: Qm,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Fm.jsx)(tm, {
            ...mm
          })
        })
      }), (0, cm.o)()) : null
    }
  },
  13495: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Fm,
      f: () => em,
      g: () => Xm.m,
      j: () => Xm.o,
      k: () => Xm.s,
      o: () => Xm.w
    });
    var am = Qm(3300),
      Xm = Qm(1541);
    const Om = mm => {
        const xm = [];
        let Qm = mm;
        for (; Qm && Qm !== document.body;) {
          const mm = getComputedStyle(Qm).zIndex;
          "auto" !== mm && xm.push(Number(mm) || 0), Qm = Qm.parentElement
        }
        return xm.reverse()
      },
      nm = (mm, xm) => {
        const Qm = ((mm, xm) => {
          const Qm = Math.max(mm.length, xm.length);
          for (let Om = 0; Om < Qm; Om++) {
            var am, Xm;
            const Qm = (null !== (am = mm[Om]) && void 0 !== am ? am : 0) - (null !== (Xm = xm[Om]) && void 0 !== Xm ? Xm : 0);
            if (0 !== Qm) return Qm
          }
          return 0
        })(Om(mm), Om(xm));
        if (0 !== Qm) return Qm > 0;
        if (mm.contains(xm)) return !1;
        if (xm.contains(mm)) return !0;
        const am = mm.compareDocumentPosition(xm);
        return !!(am & Node.DOCUMENT_POSITION_PRECEDING) || !(am & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      gm = (mm, xm) => {
        var Qm;
        return null !== (Qm = nm(mm.root, xm.root)) && void 0 !== Qm ? Qm : mm.order > xm.order
      },
      Ym = (mm, xm) => xm.some((xm => !xm.contains(mm) && !mm.contains(xm) && !0 === nm(xm, mm)));
    let cm = null,
      Km = null,
      ym = -1;
    const em = () => {
        var mm;
        const xm = null === (mm = document.timeline) || void 0 === mm ? void 0 : mm.currentTime,
          Qm = "number" === typeof xm ? xm : null;
        if (null !== Qm && Qm === Km && ym === (0, Xm.e)()) return cm;
        let Om = null;
        const nm = [],
          em = [...document.querySelectorAll("[data-pad-covers]")].filter(am.q);
        for (const cm of (0, Xm.h)()) {
          const mm = cm.getRoot(),
            xm = !!mm && (0, am.q)(mm) && !Ym(mm, em);
          if (cm.shown && !xm && nm.push(cm), cm.shown = xm, !mm || !xm) continue;
          const Qm = {
            layer: cm,
            root: mm,
            order: cm.order
          };
          Om && !gm(Qm, Om) || (Om = Qm)
        }
        cm = Om, Km = Qm, ym = (0, Xm.e)();
        for (const am of nm)(0, Xm.j)(am);
        return cm
      },
      Fm = () => {
        const mm = em();
        return !(null === mm || void 0 === mm || !mm.layer.close) && (mm.layer.close(), Km = null, !0)
      }
  },
  39515: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => Nm,
      D: () => wm,
      E: () => Im,
      G: () => Um,
      H: () => Em,
      e: () => Ym,
      f: () => dm,
      i: () => gm,
      m: () => hm,
      q: () => Tm,
      s: () => Zm,
      w: () => fm,
      y: () => Gm,
      z: () => Sm
    });
    var am = Qm(32);
    const Xm = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Om = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      nm = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      gm = Om.filter((mm => "docsButton" !== mm)),
      Ym = nm.filter((mm => "aiHelperButton" !== mm)),
      cm = "codeEditorTutorials",
      Km = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      ym = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let em = null,
      Fm = null;
    const bm = new Set,
      Vm = new Set;
    let Dm = null;
    const um = new Set,
      Pm = new Set;

    function tm() {
      Pm.forEach((mm => {
        mm()
      }))
    }

    function Jm() {
      if (!em) {
        const mm = am.f.getItem(cm);
        em = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof mm && null !== mm ? mm : {}
        }
      }
      return em
    }

    function Am(mm) {
      const xm = Jm();
      xm[mm] || (em = {
        ...xm,
        [mm]: !0
      }, am.f.setItem(cm, em))
    }

    function Zm(mm) {
      return "docsOverview" === mm ? Om : "aiHelperOverview" === mm ? nm : Fm ? Xm[Fm] : []
    }

    function km(mm) {
      return ("worldCodeButton" !== mm || !Jm().worldCodeIntroShown) && !um.has(mm)
    }

    function om(mm) {
      var xm;
      return (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm ? Dm.stepsDone : bm
    }

    function Sm(mm, xm) {
      if (! function(mm) {
          return Dm ? Dm.name === mm : "welcome" === mm
        }(mm) || !km(xm) || om(mm).has(xm)) return !1;
      if (Dm) return !0;
      const Qm = Km[xm];
      return Qm ? !Jm()[Qm] || Vm.has(xm) : !Jm()[ym[mm]]
    }

    function Tm(mm) {
      var xm;
      return null !== (xm = Zm(mm).find((xm => Sm(mm, xm)))) && void 0 !== xm ? xm : null
    }

    function rm(mm) {
      var xm;
      Am(ym[mm]), (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm && (Dm = null)
    }

    function dm(mm) {
      const xm = (Dm ? [Dm.name] : ["welcome", "docsOverview"]).find((xm => Tm(xm) === mm));
      if (!xm) return;
      om(xm).add(mm);
      const Qm = Km[mm];
      Qm && (Am(Qm), Dm || Vm.add(mm)), null === Tm(xm) && rm(xm), tm()
    }

    function sm(mm, xm) {
      const Qm = Zm(mm),
        am = om(mm);
      for (let Xm = Qm.indexOf(xm) - 1; Xm >= 0; Xm--)
        if (am.has(Qm[Xm]) && km(Qm[Xm])) return Qm[Xm];
      return null
    }

    function Gm(mm, xm) {
      return null !== sm(mm, xm)
    }

    function fm(mm, xm) {
      const Qm = sm(mm, xm);
      Qm && (om(mm).delete(Qm), tm())
    }

    function hm(mm) {
      rm(mm), "welcome" === mm && Zm("welcome").forEach((mm => {
        const xm = Km[mm];
        xm && Am(xm)
      })), tm()
    }

    function Um(mm) {
      Dm = {
        name: mm,
        stepsDone: new Set
      }, tm()
    }

    function Nm() {
      (Dm || 0 !== bm.size || 0 !== Vm.size) && (Dm = null, bm.clear(), Vm.clear(), tm())
    }

    function wm(mm, xm) {
      const Qm = xm ? mm : Fm === mm ? null : Fm;
      Qm !== Fm && (Fm = Qm, tm())
    }

    function Im(mm, xm) {
      um.has(mm) === xm && (xm ? um.delete(mm) : um.add(mm), tm())
    }

    function Em(mm) {
      return Pm.add(mm), () => {
        Pm.delete(mm)
      }
    }
  },
  10682: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);