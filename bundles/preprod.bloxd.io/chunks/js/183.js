export const id = 183;
export const ids = [183];
export const modules = {
  39531: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      MetaInventoryTutorial: () => ah
    });
    Bh(10514);
    var xh = Bh(52),
      Vh = Bh(66),
      kh = Bh(1986),
      Oh = Bh(19),
      vh = Bh(13460),
      Zh = Bh(1467),
      Rh = Bh(1924),
      nh = Bh(1815),
      oh = Bh(39538),
      Wh = Bh(1388),
      Th = Bh(7174),
      Hh = Bh(429),
      th = Bh(1334),
      fh = Bh(1342),
      Xh = Bh(1804),
      Kh = Bh(5208);

    function mh() {
      const hh = (0, th.n)();
      if (function() {
          const [hh, bh] = (0, xh.useState)((() => Xh.NotificationProvider.hasPopup()));
          return (0, xh.useEffect)((() => {
            const hh = () => {
              bh(Xh.NotificationProvider.hasPopup())
            };
            return hh(), Xh.NotificationProvider.subscribePopupChanges(hh)
          }), []), hh
        }()) return "other";
      if (0 === hh.length) return null;
      if ((0, fh.o)(hh)) return "hub";
      const bh = (0, fh.y)(hh);
      return bh === Hh.o.SETTINGS ? "settings" : bh === Hh.o.SEASON_PASS && (0, Kh.v)() ? "blockPass" : "other"
    }
    var wh = Bh(8090),
      lh = Bh(1364);
    const Ch = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      ih = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      Yh = ".PauseMenuHub .PauseMenuSettings",
      Qh = ".EverythingMenuCloseButton",
      Lh = ".AccountSettingsViewProfile",
      ph = '[data-menu-tab="account"]',
      dh = ".MenuBarTabsDropdown",
      Ih = "[data-meta-inventory-row]";
    let Jh = !1;

    function Sh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const Bh of document.querySelectorAll(hh)) {
        const hh = Bh.getBoundingClientRect(),
          xh = hh.width > 0 && hh.height > 0 && (bh || hh.bottom > 0 && hh.right > 0 && hh.top < window.innerHeight && hh.left < window.innerWidth),
          Vh = "function" !== typeof Bh.checkVisibility || Bh.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (xh && Vh) return Bh
      }
      return null
    }

    function ah() {
      var hh;
      const {
        t: bh
      } = (0, Zh.D)(), {
        userContext: Bh
      } = (0, Wh.e)(), Hh = (0, Kh.u)(Bh), {
        pathname: th
      } = (0, kh.q)(), {
        gameState: fh
      } = (0, Oh.m)(["gameState"]), Xh = mh(), [ah, Nh] = (0, xh.useState)(null), [gh, Fh] = (0, xh.useState)(!1), sh = (0, xh.useRef)(null), [qh, zh] = (0, xh.useState)(Jh), ch = null !== (hh = null === Hh || void 0 === Hh ? void 0 : Hh.items[Hh.items.length - 1]) && void 0 !== hh ? hh : null, Dh = !qh && null !== Hh && !Hh.tutorialSeen && null !== ch && "landingPage" === fh && th !== wh.b && "other" !== Xh;
      (0, xh.useEffect)((() => {
        if (Nh(null), Fh(!1), !Dh) return;
        let hh = 0;
        const bh = () => {
          const bh = function(hh) {
            var bh;
            if ("blockPass" === hh) {
              const hh = Sh(Qh, !0);
              return hh && {
                element: hh,
                step: "blockPassExit"
              }
            }
            if ("hub" === hh) {
              const hh = Sh(Yh, !0);
              return hh && {
                element: hh,
                step: "hubSettings"
              }
            }
            if ("settings" === hh) {
              var Bh;
              const hh = Sh(Lh, !0);
              if (hh) return {
                element: hh,
                step: "viewProfile"
              };
              const bh = null !== (Bh = Sh(ph, !0)) && void 0 !== Bh ? Bh : Sh(dh, !0);
              return bh && {
                element: bh,
                step: "accountTab"
              }
            }
            const xh = Sh(Ih, !0);
            if (xh) return {
              element: xh,
              step: "row"
            };
            const Vh = Sh(ih);
            return Vh && {
              element: null !== (bh = Vh.closest("[data-pad-reticle-box]")) && void 0 !== bh ? bh : Vh,
              step: "opener"
            }
          }(Xh);
          Nh((hh => null !== hh && null !== bh && hh.element === bh.element && hh.step === bh.step ? hh : bh)), hh++, null === bh && hh >= 6 && Fh(!0)
        };
        bh();
        const Bh = setInterval(bh, 500);
        return () => {
          clearInterval(Bh)
        }
      }), [Dh, Xh, th]);
      const jh = Dh && null !== ch && (null !== ah || null === ah && gh && null === Xh),
        eh = null === ah || "row" === ah.step,
        Gh = eh ? () => {
          (0, Kh.j)(Bh, !0)
        } : () => {
          Jh = !0, zh(!0)
        },
        yh = null !== ah && "blockPassExit" === ah.step;
      if ((0, vh.l)("popup", sh, Gh, jh && !yh), !jh) return null;
      let Ph;
      Ph = null === ah ? `${bh(Ch[ch.kind])} ${bh("metaInventory:tutorialWhere")}` : "opener" === ah.step ? `${bh(Ch[ch.kind])} ${bh("metaInventory:tutorialOpener")}` : "blockPassExit" === ah.step ? `${bh(Ch.xpBoost)} ${bh("metaInventory:tutorialOpener")}` : "hubSettings" === ah.step ? bh("metaInventory:tutorialOpener") : "accountTab" === ah.step ? bh("metaInventory:tutorialAccount") : "viewProfile" === ah.step ? bh("metaInventory:tutorialViewProfile") : bh("metaInventory:tutorialRow");
      const rh = (0, lh.jsxs)(lh.Fragment, {
        children: [(0, lh.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== ah && (0, lh.jsx)(Th.e, {}), (0, lh.jsx)("span", {
            children: Ph
          })]
        }), (0, lh.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, lh.jsx)(Rh.f, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: Gh,
            children: bh(eh ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === ah ? (0, Vh.createPortal)((0, lh.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, lh.jsxs)("div", {
          ref: sh,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, lh.jsx)(Th.e, {
            className: "MetaInventoryTutorialIcon"
          }), rh]
        })
      }), (0, nh.j)()) : (0, lh.jsx)(oh.e, {
        target: ah.element,
        placement: "row" === ah.step ? "top" : "accountTab" === ah.step ? "bottom-start" : "bottom",
        boxRef: sh,
        spotlight: !yh,
        children: rh
      })
    }
  },
  39538: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Yh,
      e: () => Ch,
      h: () => ih,
      k: () => Hh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(66),
      vh = Bh(1824),
      Zh = Bh(1924),
      Rh = Bh(1815),
      nh = Bh(1559),
      oh = Bh(1467),
      Wh = Bh(39541),
      Th = Bh(1364);

    function Hh(hh) {
      const [bh, Bh] = (0, kh.useState)((() => (0, Wh.p)(hh)));
      return (0, kh.useEffect)((() => (Bh((0, Wh.p)(hh)), (0, Wh.R)((() => {
        Bh((0, Wh.p)(hh))
      })))), [hh]), bh
    }

    function th(hh, bh) {
      "function" === typeof hh ? hh(bh) : hh && (hh.current = bh)
    }

    function fh(hh) {
      let {
        tutorial: bh,
        step: Bh,
        enabled: xh = !0
      } = hh;
      const Vh = Hh(bh);
      return xh && Vh === Bh
    }

    function Xh(hh, bh) {
      const Bh = (0, Wh.r)(hh),
        xh = Bh.indexOf(bh);
      return !Bh.slice(xh + 1).some((bh => (0, Wh.A)(hh, bh)))
    }

    function Kh(hh, bh, Bh, xh) {
      let {
        tutorial: Vh,
        step: kh,
        waitForClick: Oh = !1,
        onPrevious: vh
      } = hh;
      const Zh = bh && (0, Wh.y)(Vh, kh),
        Rh = bh && !Xh(Vh, kh),
        oh = Oh ? xh : Bh;
      let Th = null;
      Zh ? Th = () => {
        null === vh || void 0 === vh || vh(), (0, Wh.v)(Vh, kh)
      } : Rh && (Th = () => {
        (0, Wh.m)(Vh)
      }), (0, nh.t)("popup", null !== oh && void 0 !== oh ? oh : Bh, Th, bh && null !== oh, null, Zh ? void 0 : "controller:menusSkipTutorial")
    }

    function mh(hh) {
      let {
        tutorial: bh,
        step: Bh,
        text: xh,
        waitForClick: Vh = !1,
        onPrevious: kh
      } = hh;
      const {
        t: Oh
      } = (0, oh.D)(), vh = Xh(bh, Bh);
      return (0, Th.jsxs)(Th.Fragment, {
        children: [(0, Th.jsx)("div", {
          className: "TutorialStepText",
          children: xh
        }), (0, Th.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Wh.y)(bh, Bh) && (0, Th.jsx)(Zh.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === kh || void 0 === kh || kh(), (0, Wh.v)(bh, Bh)
            },
            children: Oh("tutorial:back")
          }), !Vh && (0, Th.jsx)(Zh.c, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Wh.h)(Bh)
            },
            padDefaultFocus: !0,
            children: Oh(vh ? "tutorial:done" : "tutorial:next")
          }), !vh && (0, Th.jsx)(Zh.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Wh.m)(bh)
            },
            children: Oh("tutorial:skip")
          })]
        })]
      })
    }
    const wh = 6;

    function lh(hh) {
      let {
        rect: bh,
        margin: Bh
      } = hh;
      const xh = Math.max(0, bh.top - Bh),
        Vh = bh.bottom + Bh,
        kh = Math.max(0, bh.left - Bh),
        Oh = bh.right + Bh;
      return (0, Th.jsxs)(Th.Fragment, {
        children: [(0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: xh
          }
        }), (0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Vh,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: xh,
            left: 0,
            width: kh,
            height: Vh - xh
          }
        }), (0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: xh,
            left: Oh,
            right: 0,
            height: Vh - xh
          }
        })]
      })
    }

    function Ch(hh) {
      let {
        target: bh,
        placement: Bh,
        boxRef: xh,
        className: Zh,
        spotlight: nh = !0,
        spotlightMargin: oh = wh,
        children: Wh
      } = hh;
      const {
        getArrowProps: Hh,
        getTooltipProps: th,
        setTooltipRef: fh,
        setTriggerRef: Xh,
        update: Kh
      } = (0, vh.d)({
        placement: Bh,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, oh]
      });
      (0, kh.useLayoutEffect)((() => {
        Xh(bh)
      }), [bh, Xh]);
      const mh = function(hh, bh) {
        const [Bh, xh] = (0, kh.useState)(null);
        return (0, kh.useEffect)((() => {
          if (!bh || !hh) return void xh(null);
          let Bh = 0,
            Vh = null;
          const kh = () => {
            const bh = hh.getBoundingClientRect();
            Vh && bh.left === Vh.left && bh.top === Vh.top && bh.width === Vh.width && bh.height === Vh.height || (Vh = bh, xh(bh)), Bh = requestAnimationFrame(kh)
          };
          return kh(), () => {
            cancelAnimationFrame(Bh)
          }
        }), [hh, bh]), Bh
      }(bh, nh);
      (0, kh.useEffect)((() => {
        null === Kh || void 0 === Kh || Kh()
      }), [mh, Kh]), (0, kh.useEffect)((() => {
        if (nh || !bh || !Kh) return;
        const hh = new ResizeObserver((() => {
          Kh()
        }));
        return hh.observe(bh), bh.parentElement && hh.observe(bh.parentElement), () => {
          hh.disconnect()
        }
      }), [bh, nh, Kh]), (0, kh.useEffect)((() => {
        nh && (null === bh || void 0 === bh || bh.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [bh, nh]);
      const Ch = (0, kh.useCallback)((hh => {
        fh(hh), xh && (xh.current = hh)
      }), [fh, xh]);
      return (0, Oh.createPortal)((0, Th.jsxs)(Th.Fragment, {
        children: [mh && (0, Th.jsx)(lh, {
          rect: mh,
          margin: oh
        }), (0, Th.jsxs)("div", {
          ref: Ch,
          ...th({
            className: Vh()("tooltip-container SmallTextLight TutorialStep", Zh)
          }),
          children: [Wh, (0, Th.jsx)("div", {
            ...Hh({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Rh.j)())
    }
    const ih = (0, kh.forwardRef)((function(hh, bh) {
      let {
        placement: Bh = "right",
        children: xh,
        ...Vh
      } = hh;
      const Oh = fh(Vh),
        vh = (0, kh.useRef)(null),
        Zh = (0, kh.useRef)(null);
      Kh(Vh, Oh, vh, Zh);
      const [Rh, nh] = (0, kh.useState)(null), oh = xh.ref, Wh = (0, kh.useCallback)((hh => {
        Zh.current = hh, nh(hh), th(bh, hh), th(oh, hh)
      }), [bh, oh]);
      return (0, Th.jsxs)(Th.Fragment, {
        children: [(0, kh.cloneElement)(xh, {
          ref: Wh
        }), Oh && (0, Th.jsx)(Ch, {
          target: Rh,
          placement: Bh,
          boxRef: vh,
          children: (0, Th.jsx)(mh, {
            ...Vh
          })
        })]
      })
    }));

    function Yh(hh) {
      const bh = fh(hh),
        Bh = (0, kh.useRef)(null);
      return Kh(hh, bh, Bh, null), bh ? (0, Oh.createPortal)((0, Th.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Th.jsx)("div", {
          ref: Bh,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Th.jsx)(mh, {
            ...hh
          })
        })
      }), (0, Rh.j)()) : null
    }
  },
  13460: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Th,
      f: () => Wh,
      g: () => Vh.m,
      h: () => Vh.n,
      j: () => Vh.r,
      l: () => Vh.t
    });
    var xh = Bh(3212),
      Vh = Bh(1559);
    const kh = hh => {
        const bh = [];
        let Bh = hh;
        for (; Bh && Bh !== document.body;) {
          const hh = getComputedStyle(Bh).zIndex;
          "auto" !== hh && bh.push(Number(hh) || 0), Bh = Bh.parentElement
        }
        return bh.reverse()
      },
      Oh = (hh, bh) => {
        const Bh = ((hh, bh) => {
          const Bh = Math.max(hh.length, bh.length);
          for (let kh = 0; kh < Bh; kh++) {
            var xh, Vh;
            const Bh = (null !== (xh = hh[kh]) && void 0 !== xh ? xh : 0) - (null !== (Vh = bh[kh]) && void 0 !== Vh ? Vh : 0);
            if (0 !== Bh) return Bh
          }
          return 0
        })(kh(hh), kh(bh));
        if (0 !== Bh) return Bh > 0;
        if (hh.contains(bh)) return !1;
        if (bh.contains(hh)) return !0;
        const xh = hh.compareDocumentPosition(bh);
        return !!(xh & Node.DOCUMENT_POSITION_PRECEDING) || !(xh & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      vh = (hh, bh) => {
        var Bh;
        return null !== (Bh = Oh(hh.root, bh.root)) && void 0 !== Bh ? Bh : hh.order > bh.order
      },
      Zh = (hh, bh) => bh.some((bh => !bh.contains(hh) && !hh.contains(bh) && !0 === Oh(bh, hh)));
    let Rh = null,
      nh = null,
      oh = -1;
    const Wh = () => {
        var hh;
        const bh = null === (hh = document.timeline) || void 0 === hh ? void 0 : hh.currentTime,
          Bh = "number" === typeof bh ? bh : null;
        if (null !== Bh && Bh === nh && oh === (0, Vh.b)()) return Rh;
        let kh = null;
        const Oh = [],
          Wh = [...document.querySelectorAll("[data-pad-covers]")].filter(xh.p);
        for (const Rh of (0, Vh.f)()) {
          const hh = Rh.getRoot(),
            bh = !!hh && (0, xh.p)(hh) && !Zh(hh, Wh);
          if (Rh.shown && !bh && Oh.push(Rh), Rh.shown = bh, !hh || !bh) continue;
          const Bh = {
            layer: Rh,
            root: hh,
            order: Rh.order
          };
          kh && !vh(Bh, kh) || (kh = Bh)
        }
        Rh = kh, nh = Bh, oh = (0, Vh.b)();
        for (const xh of Oh)(0, Vh.i)(xh);
        return Rh
      },
      Th = () => {
        const hh = Wh();
        return !(null === hh || void 0 === hh || !hh.layer.close) && (hh.layer.close(), nh = null, !0)
      }
  },
  39541: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Qh,
      D: () => gh,
      H: () => Fh,
      L: () => sh,
      N: () => Nh,
      R: () => qh,
      e: () => Zh,
      h: () => dh,
      l: () => vh,
      m: () => ah,
      p: () => Lh,
      r: () => Ch,
      v: () => Sh,
      y: () => Jh
    });
    var xh = Bh(34);
    const Vh = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      kh = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Oh = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      vh = kh.filter((hh => "docsButton" !== hh)),
      Zh = Oh.filter((hh => "aiHelperButton" !== hh)),
      Rh = "codeEditorTutorials",
      nh = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      oh = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Wh = null,
      Th = null;
    const Hh = new Set,
      th = new Set;
    let fh = null;
    const Xh = new Set,
      Kh = new Set;

    function mh() {
      Kh.forEach((hh => {
        hh()
      }))
    }

    function wh() {
      if (!Wh) {
        const hh = xh.e.getItem(Rh);
        Wh = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof hh && null !== hh ? hh : {}
        }
      }
      return Wh
    }

    function lh(hh) {
      const bh = wh();
      bh[hh] || (Wh = {
        ...bh,
        [hh]: !0
      }, xh.e.setItem(Rh, Wh))
    }

    function Ch(hh) {
      return "docsOverview" === hh ? kh : "aiHelperOverview" === hh ? Oh : Th ? Vh[Th] : []
    }

    function ih(hh) {
      return ("worldCodeButton" !== hh || !wh().worldCodeIntroShown) && !Xh.has(hh)
    }

    function Yh(hh) {
      var bh;
      return (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh ? fh.stepsDone : Hh
    }

    function Qh(hh, bh) {
      if (! function(hh) {
          return fh ? fh.name === hh : "welcome" === hh
        }(hh) || !ih(bh) || Yh(hh).has(bh)) return !1;
      if (fh) return !0;
      const Bh = nh[bh];
      return Bh ? !wh()[Bh] || th.has(bh) : !wh()[oh[hh]]
    }

    function Lh(hh) {
      var bh;
      return null !== (bh = Ch(hh).find((bh => Qh(hh, bh)))) && void 0 !== bh ? bh : null
    }

    function ph(hh) {
      var bh;
      lh(oh[hh]), (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh && (fh = null)
    }

    function dh(hh) {
      const bh = (fh ? [fh.name] : ["welcome", "docsOverview"]).find((bh => Lh(bh) === hh));
      if (!bh) return;
      Yh(bh).add(hh);
      const Bh = nh[hh];
      Bh && (lh(Bh), fh || th.add(hh)), null === Lh(bh) && ph(bh), mh()
    }

    function Ih(hh, bh) {
      const Bh = Ch(hh),
        xh = Yh(hh);
      for (let Vh = Bh.indexOf(bh) - 1; Vh >= 0; Vh--)
        if (xh.has(Bh[Vh]) && ih(Bh[Vh])) return Bh[Vh];
      return null
    }

    function Jh(hh, bh) {
      return null !== Ih(hh, bh)
    }

    function Sh(hh, bh) {
      const Bh = Ih(hh, bh);
      Bh && (Yh(hh).delete(Bh), mh())
    }

    function ah(hh) {
      ph(hh), "welcome" === hh && Ch("welcome").forEach((hh => {
        const bh = nh[hh];
        bh && lh(bh)
      })), mh()
    }

    function Nh(hh) {
      fh = {
        name: hh,
        stepsDone: new Set
      }, mh()
    }

    function gh() {
      (fh || 0 !== Hh.size || 0 !== th.size) && (fh = null, Hh.clear(), th.clear(), mh())
    }

    function Fh(hh, bh) {
      const Bh = bh ? hh : Th === hh ? null : Th;
      Bh !== Th && (Th = Bh, mh())
    }

    function sh(hh, bh) {
      Xh.has(hh) === bh && (bh ? Xh.delete(hh) : Xh.add(hh), mh())
    }

    function qh(hh) {
      return Kh.add(hh), () => {
        Kh.delete(hh)
      }
    }
  },
  10514: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);