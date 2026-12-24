export const id = 183;
export const ids = [183];
export const modules = {
  39052: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      MetaInventoryTutorial: () => Ei
    });
    Ui(10240);
    var ei = Ui(80),
      Ri = Ui(96),
      Wi = Ui(2020),
      mi = Ui(22),
      li = Ui(13188),
      Gi = Ui(1470),
      Ii = Ui(1939),
      vi = Ui(1815),
      Si = Ui(39059),
      Pi = Ui(1397),
      Di = Ui(6956),
      Zi = Ui(476),
      Xi = Ui(1329),
      Qi = Ui(1347),
      zi = Ui(1803),
      Yi = Ui(5508);

    function di() {
      const ii = (0, Xi.l)();
      if (function() {
          const [ii, ui] = (0, ei.useState)((() => zi.NotificationProvider.hasPopup()));
          return (0, ei.useEffect)((() => {
            const ii = () => {
              ui(zi.NotificationProvider.hasPopup())
            };
            return ii(), zi.NotificationProvider.subscribePopupChanges(ii)
          }), []), ii
        }()) return "other";
      if (0 === ii.length) return null;
      if ((0, Qi.o)(ii)) return "hub";
      const ui = (0, Qi.x)(ii);
      return ui === Zi.r.SETTINGS ? "settings" : ui === Zi.r.SEASON_PASS && (0, Yi.C)() ? "blockPass" : "other"
    }
    var si = Ui(7824),
      Oi = Ui(1366);
    const ti = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      Ti = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      qi = ".PauseMenuHub .PauseMenuSettings",
      gi = ".EverythingMenuCloseButton",
      ri = ".AccountSettingsViewProfile",
      ki = '[data-menu-tab="account"]',
      ji = ".MenuBarTabsDropdown",
      ni = "[data-meta-inventory-row]";
    let Vi = !1;

    function Hi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const Ui of document.querySelectorAll(ii)) {
        const ii = Ui.getBoundingClientRect(),
          ei = ii.width > 0 && ii.height > 0 && (ui || ii.bottom > 0 && ii.right > 0 && ii.top < window.innerHeight && ii.left < window.innerWidth),
          Ri = "function" !== typeof Ui.checkVisibility || Ui.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (ei && Ri) return Ui
      }
      return null
    }

    function Ei() {
      var ii;
      const {
        t: ui
      } = (0, Gi.H)(), {
        userContext: Ui
      } = (0, Pi.d)(), Zi = (0, Yi.B)(Ui), {
        pathname: Xi
      } = (0, Wi.x)(), {
        gameState: Qi
      } = (0, mi.j)(["gameState"]), zi = di(), [Ei, fi] = (0, ei.useState)(null), [Ni, yi] = (0, ei.useState)(!1), Ki = (0, ei.useRef)(null), [ci, oi] = (0, ei.useState)(Vi), Fi = null !== (ii = null === Zi || void 0 === Zi ? void 0 : Zi.items[Zi.items.length - 1]) && void 0 !== ii ? ii : null, xi = !ci && null !== Zi && !Zi.tutorialSeen && null !== Fi && "landingPage" === Qi && Xi !== si.d && "other" !== zi;
      (0, ei.useEffect)((() => {
        if (fi(null), yi(!1), !xi) return;
        let ii = 0;
        const ui = () => {
          const ui = function(ii) {
            if ("blockPass" === ii) {
              const ii = Hi(gi, !0);
              return ii && {
                element: ii,
                step: "blockPassExit"
              }
            }
            if ("hub" === ii) {
              const ii = Hi(qi, !0);
              return ii && {
                element: ii,
                step: "hubSettings"
              }
            }
            if ("settings" === ii) {
              var ui;
              const ii = Hi(ri, !0);
              if (ii) return {
                element: ii,
                step: "viewProfile"
              };
              const Ui = null !== (ui = Hi(ki, !0)) && void 0 !== ui ? ui : Hi(ji, !0);
              return Ui && {
                element: Ui,
                step: "accountTab"
              }
            }
            const Ui = Hi(ni, !0);
            if (Ui) return {
              element: Ui,
              step: "row"
            };
            const ei = Hi(Ti);
            return ei && {
              element: ei,
              step: "opener"
            }
          }(zi);
          fi((ii => null !== ii && null !== ui && ii.element === ui.element && ii.step === ui.step ? ii : ui)), ii++, null === ui && ii >= 6 && yi(!0)
        };
        ui();
        const Ui = setInterval(ui, 500);
        return () => {
          clearInterval(Ui)
        }
      }), [xi, zi, Xi]);
      const ai = xi && null !== Fi && (null !== Ei || null === Ei && Ni && null === zi),
        Ai = null === Ei || "row" === Ei.step,
        Mi = Ai ? () => {
          (0, Yi.k)(Ui, !0)
        } : () => {
          Vi = !0, oi(!0)
        },
        bi = null !== Ei && "blockPassExit" === Ei.step;
      if ((0, li.p)("popup", Ki, Mi, ai && !bi), !ai) return null;
      let Ji;
      Ji = null === Ei ? `${ui(ti[Fi.kind])} ${ui("metaInventory:tutorialWhere")}` : "opener" === Ei.step ? `${ui(ti[Fi.kind])} ${ui("metaInventory:tutorialOpener")}` : "blockPassExit" === Ei.step ? `${ui(ti.xpBoost)} ${ui("metaInventory:tutorialOpener")}` : "hubSettings" === Ei.step ? ui("metaInventory:tutorialOpener") : "accountTab" === Ei.step ? ui("metaInventory:tutorialAccount") : "viewProfile" === Ei.step ? ui("metaInventory:tutorialViewProfile") : ui("metaInventory:tutorialRow");
      const wi = (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== Ei && (0, Oi.jsx)(Di.b, {}), (0, Oi.jsx)("span", {
            children: Ji
          })]
        }), (0, Oi.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, Oi.jsx)(Ii.f, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: Mi,
            children: ui(Ai ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === Ei ? (0, Ri.createPortal)((0, Oi.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Oi.jsxs)("div", {
          ref: Ki,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, Oi.jsx)(Di.b, {
            className: "MetaInventoryTutorialIcon"
          }), wi]
        })
      }), (0, vi.k)()) : (0, Oi.jsx)(Si.e, {
        target: Ei.element,
        placement: "row" === Ei.step ? "top" : "accountTab" === Ei.step ? "bottom-start" : "bottom",
        boxRef: Ki,
        spotlight: !bi,
        children: wi
      })
    }
  },
  39059: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => qi,
      e: () => ti,
      h: () => Ti,
      j: () => Zi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(96),
      li = Ui(1818),
      Gi = Ui(1939),
      Ii = Ui(1815),
      vi = Ui(1569),
      Si = Ui(1470),
      Pi = Ui(39066),
      Di = Ui(1366);

    function Zi(ii) {
      const [ui, Ui] = (0, Wi.useState)((() => (0, Pi.l)(ii)));
      return (0, Wi.useEffect)((() => (Ui((0, Pi.l)(ii)), (0, Pi.K)((() => {
        Ui((0, Pi.l)(ii))
      })))), [ii]), ui
    }

    function Xi(ii, ui) {
      "function" === typeof ii ? ii(ui) : ii && (ii.current = ui)
    }

    function Qi(ii) {
      let {
        tutorial: ui,
        step: Ui,
        enabled: ei = !0
      } = ii;
      const Ri = Zi(ui);
      return ei && Ri === Ui
    }

    function zi(ii, ui) {
      const Ui = (0, Pi.o)(ii),
        ei = Ui.indexOf(ui);
      return !Ui.slice(ei + 1).some((ui => (0, Pi.w)(ii, ui)))
    }

    function Yi(ii, ui, Ui, ei) {
      let {
        tutorial: Ri,
        step: Wi,
        waitForClick: mi = !1,
        onPrevious: li
      } = ii;
      const Gi = ui && (0, Pi.u)(Ri, Wi),
        Ii = ui && !zi(Ri, Wi),
        Si = mi ? ei : Ui;
      let Di = null;
      Gi ? Di = () => {
        null === li || void 0 === li || li(), (0, Pi.s)(Ri, Wi)
      } : Ii && (Di = () => {
        (0, Pi.i)(Ri)
      }), (0, vi.q)("popup", null !== Si && void 0 !== Si ? Si : Ui, Di, ui && null !== Si, null, Gi ? void 0 : "controller:menusSkipTutorial")
    }

    function di(ii) {
      let {
        tutorial: ui,
        step: Ui,
        text: ei,
        waitForClick: Ri = !1,
        onPrevious: Wi
      } = ii;
      const {
        t: mi
      } = (0, Si.H)(), li = zi(ui, Ui);
      return (0, Di.jsxs)(Di.Fragment, {
        children: [(0, Di.jsx)("div", {
          className: "TutorialStepText",
          children: ei
        }), (0, Di.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Pi.u)(ui, Ui) && (0, Di.jsx)(Gi.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Wi || void 0 === Wi || Wi(), (0, Pi.s)(ui, Ui)
            },
            children: mi("tutorial:back")
          }), !Ri && (0, Di.jsx)(Gi.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Pi.e)(Ui)
            },
            padDefaultFocus: !0,
            children: mi(li ? "tutorial:done" : "tutorial:next")
          }), !li && (0, Di.jsx)(Gi.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Pi.i)(ui)
            },
            children: mi("tutorial:skip")
          })]
        })]
      })
    }
    const si = 6;

    function Oi(ii) {
      let {
        rect: ui,
        margin: Ui
      } = ii;
      const ei = Math.max(0, ui.top - Ui),
        Ri = ui.bottom + Ui,
        Wi = Math.max(0, ui.left - Ui),
        mi = ui.right + Ui;
      return (0, Di.jsxs)(Di.Fragment, {
        children: [(0, Di.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: ei
          }
        }), (0, Di.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Ri,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Di.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ei,
            left: 0,
            width: Wi,
            height: Ri - ei
          }
        }), (0, Di.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ei,
            left: mi,
            right: 0,
            height: Ri - ei
          }
        })]
      })
    }

    function ti(ii) {
      let {
        target: ui,
        placement: Ui,
        boxRef: ei,
        className: Gi,
        spotlight: vi = !0,
        spotlightMargin: Si = si,
        children: Pi
      } = ii;
      const {
        getArrowProps: Zi,
        getTooltipProps: Xi,
        setTooltipRef: Qi,
        setTriggerRef: zi,
        update: Yi
      } = (0, li.d)({
        placement: Ui,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Si]
      });
      (0, Wi.useLayoutEffect)((() => {
        zi(ui)
      }), [ui, zi]);
      const di = function(ii, ui) {
        const [Ui, ei] = (0, Wi.useState)(null);
        return (0, Wi.useEffect)((() => {
          if (!ui || !ii) return void ei(null);
          let Ui = 0,
            Ri = null;
          const Wi = () => {
            const ui = ii.getBoundingClientRect();
            Ri && ui.left === Ri.left && ui.top === Ri.top && ui.width === Ri.width && ui.height === Ri.height || (Ri = ui, ei(ui)), Ui = requestAnimationFrame(Wi)
          };
          return Wi(), () => {
            cancelAnimationFrame(Ui)
          }
        }), [ii, ui]), Ui
      }(ui, vi);
      (0, Wi.useEffect)((() => {
        null === Yi || void 0 === Yi || Yi()
      }), [di, Yi]), (0, Wi.useEffect)((() => {
        if (vi || !ui || !Yi) return;
        const ii = new ResizeObserver((() => {
          Yi()
        }));
        return ii.observe(ui), ui.parentElement && ii.observe(ui.parentElement), () => {
          ii.disconnect()
        }
      }), [ui, vi, Yi]), (0, Wi.useEffect)((() => {
        vi && (null === ui || void 0 === ui || ui.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ui, vi]);
      const ti = (0, Wi.useCallback)((ii => {
        Qi(ii), ei && (ei.current = ii)
      }), [Qi, ei]);
      return (0, mi.createPortal)((0, Di.jsxs)(Di.Fragment, {
        children: [di && (0, Di.jsx)(Oi, {
          rect: di,
          margin: Si
        }), (0, Di.jsxs)("div", {
          ref: ti,
          ...Xi({
            className: Ri()("tooltip-container SmallTextLight TutorialStep", Gi)
          }),
          children: [Pi, (0, Di.jsx)("div", {
            ...Zi({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Ii.k)())
    }
    const Ti = (0, Wi.forwardRef)((function(ii, ui) {
      let {
        placement: Ui = "right",
        children: ei,
        ...Ri
      } = ii;
      const mi = Qi(Ri),
        li = (0, Wi.useRef)(null),
        Gi = (0, Wi.useRef)(null);
      Yi(Ri, mi, li, Gi);
      const [Ii, vi] = (0, Wi.useState)(null), Si = ei.ref, Pi = (0, Wi.useCallback)((ii => {
        Gi.current = ii, vi(ii), Xi(ui, ii), Xi(Si, ii)
      }), [ui, Si]);
      return (0, Di.jsxs)(Di.Fragment, {
        children: [(0, Wi.cloneElement)(ei, {
          ref: Pi
        }), mi && (0, Di.jsx)(ti, {
          target: Ii,
          placement: Ui,
          boxRef: li,
          children: (0, Di.jsx)(di, {
            ...Ri
          })
        })]
      })
    }));

    function qi(ii) {
      const ui = Qi(ii),
        Ui = (0, Wi.useRef)(null);
      return Yi(ii, ui, Ui, null), ui ? (0, mi.createPortal)((0, Di.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Di.jsx)("div", {
          ref: Ui,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Di.jsx)(di, {
            ...ii
          })
        })
      }), (0, Ii.k)()) : null
    }
  },
  13188: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Di,
      d: () => Pi,
      g: () => Ri.i,
      k: () => Ri.j,
      n: () => Ri.n,
      p: () => Ri.q
    });
    var ei = Ui(3182),
      Ri = Ui(1569);
    const Wi = ii => {
        const ui = [];
        let Ui = ii;
        for (; Ui && Ui !== document.body;) {
          const ii = getComputedStyle(Ui).zIndex;
          "auto" !== ii && ui.push(Number(ii) || 0), Ui = Ui.parentElement
        }
        return ui.reverse()
      },
      mi = (ii, ui) => {
        const Ui = ((ii, ui) => {
          const Ui = Math.max(ii.length, ui.length);
          for (let Wi = 0; Wi < Ui; Wi++) {
            var ei, Ri;
            const Ui = (null !== (ei = ii[Wi]) && void 0 !== ei ? ei : 0) - (null !== (Ri = ui[Wi]) && void 0 !== Ri ? Ri : 0);
            if (0 !== Ui) return Ui
          }
          return 0
        })(Wi(ii), Wi(ui));
        if (0 !== Ui) return Ui > 0;
        if (ii.contains(ui)) return !1;
        if (ui.contains(ii)) return !0;
        const ei = ii.compareDocumentPosition(ui);
        return !!(ei & Node.DOCUMENT_POSITION_PRECEDING) || !(ei & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      li = (ii, ui) => {
        var Ui;
        return null !== (Ui = mi(ii.root, ui.root)) && void 0 !== Ui ? Ui : ii.order > ui.order
      },
      Gi = (ii, ui) => ui.some((ui => !ui.contains(ii) && !ii.contains(ui) && !0 === mi(ui, ii)));
    let Ii = null,
      vi = null,
      Si = -1;
    const Pi = () => {
        var ii;
        const ui = null === (ii = document.timeline) || void 0 === ii ? void 0 : ii.currentTime,
          Ui = "number" === typeof ui ? ui : null;
        if (null !== Ui && Ui === vi && Si === (0, Ri.b)()) return Ii;
        let Wi = null;
        const mi = [],
          Pi = [...document.querySelectorAll("[data-pad-covers]")].filter(ei.m);
        for (const Ii of (0, Ri.f)()) {
          const ii = Ii.getRoot(),
            ui = !!ii && (0, ei.m)(ii) && !Gi(ii, Pi);
          if (Ii.shown && !ui && mi.push(Ii), Ii.shown = ui, !ii || !ui) continue;
          const Ui = {
            layer: Ii,
            root: ii,
            order: Ii.order
          };
          Wi && !li(Ui, Wi) || (Wi = Ui)
        }
        Ii = Wi, vi = Ui, Si = (0, Ri.b)();
        for (const ei of mi)(0, Ri.h)(ei);
        return Ii
      },
      Di = () => {
        const ii = Pi();
        return !(null === ii || void 0 === ii || !ii.layer.close) && (ii.layer.close(), vi = null, !0)
      }
  },
  39066: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => yi,
      G: () => Ki,
      I: () => fi,
      K: () => ci,
      c: () => Gi,
      e: () => ji,
      h: () => li,
      i: () => Ei,
      l: () => ri,
      o: () => ti,
      s: () => Hi,
      u: () => Vi,
      w: () => gi,
      z: () => Ni
    });
    var ei = Ui(45);
    const Ri = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Wi = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      mi = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      li = Wi.filter((ii => "docsButton" !== ii)),
      Gi = mi.filter((ii => "aiHelperButton" !== ii)),
      Ii = "codeEditorTutorials",
      vi = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Si = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Pi = null,
      Di = null;
    const Zi = new Set,
      Xi = new Set;
    let Qi = null;
    const zi = new Set,
      Yi = new Set;

    function di() {
      Yi.forEach((ii => {
        ii()
      }))
    }

    function si() {
      if (!Pi) {
        const ii = ei.i.getItem(Ii);
        Pi = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ii && null !== ii ? ii : {}
        }
      }
      return Pi
    }

    function Oi(ii) {
      const ui = si();
      ui[ii] || (Pi = {
        ...ui,
        [ii]: !0
      }, ei.i.setItem(Ii, Pi))
    }

    function ti(ii) {
      return "docsOverview" === ii ? Wi : "aiHelperOverview" === ii ? mi : Di ? Ri[Di] : []
    }

    function Ti(ii) {
      return ("worldCodeButton" !== ii || !si().worldCodeIntroShown) && !zi.has(ii)
    }

    function qi(ii) {
      var ui;
      return (null === (ui = Qi) || void 0 === ui ? void 0 : ui.name) === ii ? Qi.stepsDone : Zi
    }

    function gi(ii, ui) {
      if (! function(ii) {
          return Qi ? Qi.name === ii : "welcome" === ii
        }(ii) || !Ti(ui) || qi(ii).has(ui)) return !1;
      if (Qi) return !0;
      const Ui = vi[ui];
      return Ui ? !si()[Ui] || Xi.has(ui) : !si()[Si[ii]]
    }

    function ri(ii) {
      var ui;
      return null !== (ui = ti(ii).find((ui => gi(ii, ui)))) && void 0 !== ui ? ui : null
    }

    function ki(ii) {
      var ui;
      Oi(Si[ii]), (null === (ui = Qi) || void 0 === ui ? void 0 : ui.name) === ii && (Qi = null)
    }

    function ji(ii) {
      const ui = (Qi ? [Qi.name] : ["welcome", "docsOverview"]).find((ui => ri(ui) === ii));
      if (!ui) return;
      qi(ui).add(ii);
      const Ui = vi[ii];
      Ui && (Oi(Ui), Qi || Xi.add(ii)), null === ri(ui) && ki(ui), di()
    }

    function ni(ii, ui) {
      const Ui = ti(ii),
        ei = qi(ii);
      for (let Ri = Ui.indexOf(ui) - 1; Ri >= 0; Ri--)
        if (ei.has(Ui[Ri]) && Ti(Ui[Ri])) return Ui[Ri];
      return null
    }

    function Vi(ii, ui) {
      return null !== ni(ii, ui)
    }

    function Hi(ii, ui) {
      const Ui = ni(ii, ui);
      Ui && (qi(ii).delete(Ui), di())
    }

    function Ei(ii) {
      ki(ii), "welcome" === ii && ti("welcome").forEach((ii => {
        const ui = vi[ii];
        ui && Oi(ui)
      })), di()
    }

    function fi(ii) {
      Qi = {
        name: ii,
        stepsDone: new Set
      }, di()
    }

    function Ni() {
      (Qi || 0 !== Zi.size || 0 !== Xi.size) && (Qi = null, Zi.clear(), Xi.clear(), di())
    }

    function yi(ii, ui) {
      const Ui = ui ? ii : Di === ii ? null : Di;
      Ui !== Di && (Di = Ui, di())
    }

    function Ki(ii, ui) {
      zi.has(ii) === ui && (ui ? zi.delete(ii) : zi.add(ii), di())
    }

    function ci(ii) {
      return Yi.add(ii), () => {
        Yi.delete(ii)
      }
    }
  },
  10240: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);