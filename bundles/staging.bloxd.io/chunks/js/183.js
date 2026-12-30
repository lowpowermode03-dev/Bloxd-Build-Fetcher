export const id = 183;
export const ids = [183];
export const modules = {
  39631: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      MetaInventoryTutorial: () => Aw
    });
    xw(10616);
    var sw = xw(66),
      Kw = xw(77),
      ow = xw(2138),
      vw = xw(14),
      Ow = xw(13475),
      Ww = xw(1567),
      Sw = xw(2053),
      Cw = xw(1912),
      Hw = xw(39637),
      bw = xw(1473),
      mw = xw(7288),
      Dw = xw(486),
      Yw = xw(1417),
      tw = xw(1428),
      Mw = xw(1897),
      nw = xw(5318);

    function Vw() {
      const ww = (0, Yw.o)();
      if (function() {
          const [ww, dw] = (0, sw.useState)((() => Mw.NotificationProvider.hasPopup()));
          return (0, sw.useEffect)((() => {
            const ww = () => {
              dw(Mw.NotificationProvider.hasPopup())
            };
            return ww(), Mw.NotificationProvider.subscribePopupChanges(ww)
          }), []), ww
        }()) return "other";
      if (0 === ww.length) return null;
      if ((0, tw.u)(ww)) return "hub";
      const dw = (0, tw.G)(ww);
      return dw === Dw.r.SETTINGS ? "settings" : dw === Dw.r.SEASON_PASS && (0, nw.J)() ? "blockPass" : "other"
    }
    var Iw = xw(8217),
      Nw = xw(1446);
    const Pw = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      yw = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      Ew = ".PauseMenuHub .PauseMenuSettings",
      fw = ".EverythingMenuCloseButton",
      Jw = ".AccountSettingsViewProfile",
      pw = '[data-menu-tab="account"]',
      Tw = ".MenuBarTabsDropdown",
      Uw = "[data-meta-inventory-row]";
    let iw = !1;

    function aw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const xw of document.querySelectorAll(ww)) {
        const ww = xw.getBoundingClientRect(),
          sw = ww.width > 0 && ww.height > 0 && (dw || ww.bottom > 0 && ww.right > 0 && ww.top < window.innerHeight && ww.left < window.innerWidth),
          Kw = "function" !== typeof xw.checkVisibility || xw.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (sw && Kw) return xw
      }
      return null
    }

    function Aw() {
      var ww;
      const {
        t: dw
      } = (0, Ww.I)(), {
        userContext: xw
      } = (0, bw.b)(), Dw = (0, nw.G)(xw), {
        pathname: Yw
      } = (0, ow.s)(), {
        gameState: tw
      } = (0, vw.o)(["gameState"]), Mw = Vw(), [Aw, jw] = (0, sw.useState)(null), [hw, qw] = (0, sw.useState)(!1), uw = (0, sw.useRef)(null), [rw, lw] = (0, sw.useState)(iw), kw = null !== (ww = null === Dw || void 0 === Dw ? void 0 : Dw.items[Dw.items.length - 1]) && void 0 !== ww ? ww : null, Qw = !rw && null !== Dw && !Dw.tutorialSeen && null !== kw && "landingPage" === tw && Yw !== Iw.e && "other" !== Mw;
      (0, sw.useEffect)((() => {
        if (jw(null), qw(!1), !Qw) return;
        let ww = 0;
        const dw = () => {
          const dw = function(ww) {
            var dw;
            if ("blockPass" === ww) {
              const ww = aw(fw, !0);
              return ww && {
                element: ww,
                step: "blockPassExit"
              }
            }
            if ("hub" === ww) {
              const ww = aw(Ew, !0);
              return ww && {
                element: ww,
                step: "hubSettings"
              }
            }
            if ("settings" === ww) {
              var xw;
              const ww = aw(Jw, !0);
              if (ww) return {
                element: ww,
                step: "viewProfile"
              };
              const dw = null !== (xw = aw(pw, !0)) && void 0 !== xw ? xw : aw(Tw, !0);
              return dw && {
                element: dw,
                step: "accountTab"
              }
            }
            const sw = aw(Uw, !0);
            if (sw) return {
              element: sw,
              step: "row"
            };
            const Kw = aw(yw);
            return Kw && {
              element: null !== (dw = Kw.closest("[data-pad-reticle-box]")) && void 0 !== dw ? dw : Kw,
              step: "opener"
            }
          }(Mw);
          jw((ww => null !== ww && null !== dw && ww.element === dw.element && ww.step === dw.step ? ww : dw)), ww++, null === dw && ww >= 6 && qw(!0)
        };
        dw();
        const xw = setInterval(dw, 500);
        return () => {
          clearInterval(xw)
        }
      }), [Qw, Mw, Yw]);
      const Rw = Qw && null !== kw && (null !== Aw || null === Aw && hw && null === Mw),
        zw = null === Aw || "row" === Aw.step,
        ew = zw ? () => {
          (0, nw.o)(xw, !0)
        } : () => {
          iw = !0, lw(!0)
        },
        Gw = null !== Aw && "blockPassExit" === Aw.step;
      if ((0, Ow.n)("popup", uw, ew, Rw && !Gw), !Rw) return null;
      let Fw;
      Fw = null === Aw ? `${dw(Pw[kw.kind])} ${dw("metaInventory:tutorialWhere")}` : "opener" === Aw.step ? `${dw(Pw[kw.kind])} ${dw("metaInventory:tutorialOpener")}` : "blockPassExit" === Aw.step ? `${dw(Pw.xpBoost)} ${dw("metaInventory:tutorialOpener")}` : "hubSettings" === Aw.step ? dw("metaInventory:tutorialOpener") : "accountTab" === Aw.step ? dw("metaInventory:tutorialAccount") : "viewProfile" === Aw.step ? dw("metaInventory:tutorialViewProfile") : dw("metaInventory:tutorialRow");
      const Zw = (0, Nw.jsxs)(Nw.Fragment, {
        children: [(0, Nw.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== Aw && (0, Nw.jsx)(mw.e, {}), (0, Nw.jsx)("span", {
            children: Fw
          })]
        }), (0, Nw.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, Nw.jsx)(Sw.h, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: ew,
            children: dw(zw ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === Aw ? (0, Kw.createPortal)((0, Nw.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Nw.jsxs)("div", {
          ref: uw,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, Nw.jsx)(mw.e, {
            className: "MetaInventoryTutorialIcon"
          }), Zw]
        })
      }), (0, Cw.o)()) : (0, Nw.jsx)(Hw.h, {
        target: Aw.element,
        placement: "row" === Aw.step ? "top" : "accountTab" === Aw.step ? "bottom-start" : "bottom",
        boxRef: uw,
        spotlight: !Gw,
        children: Zw
      })
    }
  },
  39637: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ew,
      h: () => Pw,
      k: () => yw,
      o: () => Dw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(77),
      Ow = xw(1921),
      Ww = xw(2053),
      Sw = xw(1912),
      Cw = xw(1664),
      Hw = xw(1567),
      bw = xw(39644),
      mw = xw(1446);

    function Dw(ww) {
      const [dw, xw] = (0, ow.useState)((() => (0, bw.n)(ww)));
      return (0, ow.useEffect)((() => (xw((0, bw.n)(ww)), (0, bw.F)((() => {
        xw((0, bw.n)(ww))
      })))), [ww]), dw
    }

    function Yw(ww, dw) {
      "function" === typeof ww ? ww(dw) : ww && (ww.current = dw)
    }

    function tw(ww) {
      let {
        tutorial: dw,
        step: xw,
        enabled: sw = !0
      } = ww;
      const Kw = Dw(dw);
      return sw && Kw === xw
    }

    function Mw(ww, dw) {
      const xw = (0, bw.p)(ww),
        sw = xw.indexOf(dw);
      return !xw.slice(sw + 1).some((dw => (0, bw.u)(ww, dw)))
    }

    function nw(ww, dw, xw, sw) {
      let {
        tutorial: Kw,
        step: ow,
        waitForClick: vw = !1,
        onPrevious: Ow
      } = ww;
      const Ww = dw && (0, bw.t)(Kw, ow),
        Sw = dw && !Mw(Kw, ow),
        Hw = vw ? sw : xw;
      let mw = null;
      Ww ? mw = () => {
        null === Ow || void 0 === Ow || Ow(), (0, bw.q)(Kw, ow)
      } : Sw && (mw = () => {
        (0, bw.k)(Kw)
      }), (0, Cw.s)("popup", null !== Hw && void 0 !== Hw ? Hw : xw, mw, dw && null !== Hw, null, Ww ? void 0 : "controller:menusSkipTutorial")
    }

    function Vw(ww) {
      let {
        tutorial: dw,
        step: xw,
        text: sw,
        waitForClick: Kw = !1,
        onPrevious: ow
      } = ww;
      const {
        t: vw
      } = (0, Hw.I)(), Ow = Mw(dw, xw);
      return (0, mw.jsxs)(mw.Fragment, {
        children: [(0, mw.jsx)("div", {
          className: "TutorialStepText",
          children: sw
        }), (0, mw.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, bw.t)(dw, xw) && (0, mw.jsx)(Ww.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === ow || void 0 === ow || ow(), (0, bw.q)(dw, xw)
            },
            children: vw("tutorial:back")
          }), !Kw && (0, mw.jsx)(Ww.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bw.g)(xw)
            },
            padDefaultFocus: !0,
            children: vw(Ow ? "tutorial:done" : "tutorial:next")
          }), !Ow && (0, mw.jsx)(Ww.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bw.k)(dw)
            },
            children: vw("tutorial:skip")
          })]
        })]
      })
    }
    const Iw = 6;

    function Nw(ww) {
      let {
        rect: dw,
        margin: xw
      } = ww;
      const sw = Math.max(0, dw.top - xw),
        Kw = dw.bottom + xw,
        ow = Math.max(0, dw.left - xw),
        vw = dw.right + xw;
      return (0, mw.jsxs)(mw.Fragment, {
        children: [(0, mw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: sw
          }
        }), (0, mw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Kw,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, mw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sw,
            left: 0,
            width: ow,
            height: Kw - sw
          }
        }), (0, mw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sw,
            left: vw,
            right: 0,
            height: Kw - sw
          }
        })]
      })
    }

    function Pw(ww) {
      let {
        target: dw,
        placement: xw,
        boxRef: sw,
        className: Ww,
        spotlight: Cw = !0,
        spotlightMargin: Hw = Iw,
        children: bw
      } = ww;
      const {
        getArrowProps: Dw,
        getTooltipProps: Yw,
        setTooltipRef: tw,
        setTriggerRef: Mw,
        update: nw
      } = (0, Ow.e)({
        placement: xw,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Hw]
      });
      (0, ow.useLayoutEffect)((() => {
        Mw(dw)
      }), [dw, Mw]);
      const Vw = function(ww, dw) {
        const [xw, sw] = (0, ow.useState)(null);
        return (0, ow.useEffect)((() => {
          if (!dw || !ww) return void sw(null);
          let xw = 0,
            Kw = null;
          const ow = () => {
            const dw = ww.getBoundingClientRect();
            Kw && dw.left === Kw.left && dw.top === Kw.top && dw.width === Kw.width && dw.height === Kw.height || (Kw = dw, sw(dw)), xw = requestAnimationFrame(ow)
          };
          return ow(), () => {
            cancelAnimationFrame(xw)
          }
        }), [ww, dw]), xw
      }(dw, Cw);
      (0, ow.useEffect)((() => {
        null === nw || void 0 === nw || nw()
      }), [Vw, nw]), (0, ow.useEffect)((() => {
        if (Cw || !dw || !nw) return;
        const ww = new ResizeObserver((() => {
          nw()
        }));
        return ww.observe(dw), dw.parentElement && ww.observe(dw.parentElement), () => {
          ww.disconnect()
        }
      }), [dw, Cw, nw]), (0, ow.useEffect)((() => {
        Cw && (null === dw || void 0 === dw || dw.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [dw, Cw]);
      const Pw = (0, ow.useCallback)((ww => {
        tw(ww), sw && (sw.current = ww)
      }), [tw, sw]);
      return (0, vw.createPortal)((0, mw.jsxs)(mw.Fragment, {
        children: [Vw && (0, mw.jsx)(Nw, {
          rect: Vw,
          margin: Hw
        }), (0, mw.jsxs)("div", {
          ref: Pw,
          ...Yw({
            className: Kw()("tooltip-container SmallTextLight TutorialStep", Ww)
          }),
          children: [bw, (0, mw.jsx)("div", {
            ...Dw({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Sw.o)())
    }
    const yw = (0, ow.forwardRef)((function(ww, dw) {
      let {
        placement: xw = "right",
        children: sw,
        ...Kw
      } = ww;
      const vw = tw(Kw),
        Ow = (0, ow.useRef)(null),
        Ww = (0, ow.useRef)(null);
      nw(Kw, vw, Ow, Ww);
      const [Sw, Cw] = (0, ow.useState)(null), Hw = sw.ref, bw = (0, ow.useCallback)((ww => {
        Ww.current = ww, Cw(ww), Yw(dw, ww), Yw(Hw, ww)
      }), [dw, Hw]);
      return (0, mw.jsxs)(mw.Fragment, {
        children: [(0, ow.cloneElement)(sw, {
          ref: bw
        }), vw && (0, mw.jsx)(Pw, {
          target: Sw,
          placement: xw,
          boxRef: Ow,
          children: (0, mw.jsx)(Vw, {
            ...Kw
          })
        })]
      })
    }));

    function Ew(ww) {
      const dw = tw(ww),
        xw = (0, ow.useRef)(null);
      return nw(ww, dw, xw, null), dw ? (0, vw.createPortal)((0, mw.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, mw.jsx)("div", {
          ref: xw,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, mw.jsx)(Vw, {
            ...ww
          })
        })
      }), (0, Sw.o)()) : null
    }
  },
  13475: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => mw,
      f: () => bw,
      g: () => Kw.l,
      h: () => Kw.p,
      l: () => Kw.q,
      n: () => Kw.s
    });
    var sw = xw(3358),
      Kw = xw(1664);
    const ow = ww => {
        const dw = [];
        let xw = ww;
        for (; xw && xw !== document.body;) {
          const ww = getComputedStyle(xw).zIndex;
          "auto" !== ww && dw.push(Number(ww) || 0), xw = xw.parentElement
        }
        return dw.reverse()
      },
      vw = (ww, dw) => {
        const xw = ((ww, dw) => {
          const xw = Math.max(ww.length, dw.length);
          for (let ow = 0; ow < xw; ow++) {
            var sw, Kw;
            const xw = (null !== (sw = ww[ow]) && void 0 !== sw ? sw : 0) - (null !== (Kw = dw[ow]) && void 0 !== Kw ? Kw : 0);
            if (0 !== xw) return xw
          }
          return 0
        })(ow(ww), ow(dw));
        if (0 !== xw) return xw > 0;
        if (ww.contains(dw)) return !1;
        if (dw.contains(ww)) return !0;
        const sw = ww.compareDocumentPosition(dw);
        return !!(sw & Node.DOCUMENT_POSITION_PRECEDING) || !(sw & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Ow = (ww, dw) => {
        var xw;
        return null !== (xw = vw(ww.root, dw.root)) && void 0 !== xw ? xw : ww.order > dw.order
      },
      Ww = (ww, dw) => dw.some((dw => !dw.contains(ww) && !ww.contains(dw) && !0 === vw(dw, ww)));
    let Sw = null,
      Cw = null,
      Hw = -1;
    const bw = () => {
        var ww;
        const dw = null === (ww = document.timeline) || void 0 === ww ? void 0 : ww.currentTime,
          xw = "number" === typeof dw ? dw : null;
        if (null !== xw && xw === Cw && Hw === (0, Kw.d)()) return Sw;
        let ow = null;
        const vw = [],
          bw = [...document.querySelectorAll("[data-pad-covers]")].filter(sw.l);
        for (const Sw of (0, Kw.e)()) {
          const ww = Sw.getRoot(),
            dw = !!ww && (0, sw.l)(ww) && !Ww(ww, bw);
          if (Sw.shown && !dw && vw.push(Sw), Sw.shown = dw, !ww || !dw) continue;
          const xw = {
            layer: Sw,
            root: ww,
            order: Sw.order
          };
          ow && !Ow(xw, ow) || (ow = xw)
        }
        Sw = ow, Cw = xw, Hw = (0, Kw.d)();
        for (const sw of vw)(0, Kw.i)(sw);
        return Sw
      },
      mw = () => {
        const ww = bw();
        return !(null === ww || void 0 === ww || !ww.layer.close) && (ww.layer.close(), Cw = null, !0)
      }
  },
  39644: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => jw,
      F: () => rw,
      e: () => Ww,
      g: () => Tw,
      h: () => Ow,
      k: () => Aw,
      n: () => Jw,
      p: () => Pw,
      q: () => aw,
      t: () => iw,
      u: () => fw,
      v: () => hw,
      y: () => qw,
      z: () => uw
    });
    var sw = xw(30);
    const Kw = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      ow = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      vw = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Ow = ow.filter((ww => "docsButton" !== ww)),
      Ww = vw.filter((ww => "aiHelperButton" !== ww)),
      Sw = "codeEditorTutorials",
      Cw = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Hw = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let bw = null,
      mw = null;
    const Dw = new Set,
      Yw = new Set;
    let tw = null;
    const Mw = new Set,
      nw = new Set;

    function Vw() {
      nw.forEach((ww => {
        ww()
      }))
    }

    function Iw() {
      if (!bw) {
        const ww = sw.k.getItem(Sw);
        bw = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ww && null !== ww ? ww : {}
        }
      }
      return bw
    }

    function Nw(ww) {
      const dw = Iw();
      dw[ww] || (bw = {
        ...dw,
        [ww]: !0
      }, sw.k.setItem(Sw, bw))
    }

    function Pw(ww) {
      return "docsOverview" === ww ? ow : "aiHelperOverview" === ww ? vw : mw ? Kw[mw] : []
    }

    function yw(ww) {
      return ("worldCodeButton" !== ww || !Iw().worldCodeIntroShown) && !Mw.has(ww)
    }

    function Ew(ww) {
      var dw;
      return (null === (dw = tw) || void 0 === dw ? void 0 : dw.name) === ww ? tw.stepsDone : Dw
    }

    function fw(ww, dw) {
      if (! function(ww) {
          return tw ? tw.name === ww : "welcome" === ww
        }(ww) || !yw(dw) || Ew(ww).has(dw)) return !1;
      if (tw) return !0;
      const xw = Cw[dw];
      return xw ? !Iw()[xw] || Yw.has(dw) : !Iw()[Hw[ww]]
    }

    function Jw(ww) {
      var dw;
      return null !== (dw = Pw(ww).find((dw => fw(ww, dw)))) && void 0 !== dw ? dw : null
    }

    function pw(ww) {
      var dw;
      Nw(Hw[ww]), (null === (dw = tw) || void 0 === dw ? void 0 : dw.name) === ww && (tw = null)
    }

    function Tw(ww) {
      const dw = (tw ? [tw.name] : ["welcome", "docsOverview"]).find((dw => Jw(dw) === ww));
      if (!dw) return;
      Ew(dw).add(ww);
      const xw = Cw[ww];
      xw && (Nw(xw), tw || Yw.add(ww)), null === Jw(dw) && pw(dw), Vw()
    }

    function Uw(ww, dw) {
      const xw = Pw(ww),
        sw = Ew(ww);
      for (let Kw = xw.indexOf(dw) - 1; Kw >= 0; Kw--)
        if (sw.has(xw[Kw]) && yw(xw[Kw])) return xw[Kw];
      return null
    }

    function iw(ww, dw) {
      return null !== Uw(ww, dw)
    }

    function aw(ww, dw) {
      const xw = Uw(ww, dw);
      xw && (Ew(ww).delete(xw), Vw())
    }

    function Aw(ww) {
      pw(ww), "welcome" === ww && Pw("welcome").forEach((ww => {
        const dw = Cw[ww];
        dw && Nw(dw)
      })), Vw()
    }

    function jw(ww) {
      tw = {
        name: ww,
        stepsDone: new Set
      }, Vw()
    }

    function hw() {
      (tw || 0 !== Dw.size || 0 !== Yw.size) && (tw = null, Dw.clear(), Yw.clear(), Vw())
    }

    function qw(ww, dw) {
      const xw = dw ? ww : mw === ww ? null : mw;
      xw !== mw && (mw = xw, Vw())
    }

    function uw(ww, dw) {
      Mw.has(ww) === dw && (dw ? Mw.delete(ww) : Mw.add(ww), Vw())
    }

    function rw(ww) {
      return nw.add(ww), () => {
        nw.delete(ww)
      }
    }
  },
  10616: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);