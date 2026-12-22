export const id = 180;
export const ids = [180];
export const modules = {
  38888: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      MetaInventoryTutorial: () => ak
    });
    Gk(9968);
    var Qk = Gk(68),
      hk = Gk(87),
      ck = Gk(1991),
      xk = Gk(19),
      Hk = Gk(12776),
      Jk = Gk(1424),
      dk = Gk(1913),
      Zk = Gk(1770),
      jk = Gk(38892),
      Mk = Gk(1355),
      nk = Gk(6624),
      ek = Gk(439),
      Xk = Gk(1298),
      Uk = Gk(1307),
      gk = Gk(1757),
      lk = Gk(5395);

    function pk() {
      const kk = (0, Xk.j)();
      if (function() {
          const [kk, mk] = (0, Qk.useState)((() => gk.NotificationProvider.hasPopup()));
          return (0, Qk.useEffect)((() => {
            const kk = () => {
              mk(gk.NotificationProvider.hasPopup())
            };
            return kk(), gk.NotificationProvider.subscribePopupChanges(kk)
          }), []), kk
        }()) return "other";
      if (0 === kk.length) return null;
      if ((0, Uk.l)(kk)) return "hub";
      const mk = (0, Uk.t)(kk);
      return mk === ek.p.SETTINGS ? "settings" : mk === ek.p.SEASON_PASS && (0, lk.K)() ? "blockPass" : "other"
    }
    var qk = Gk(7542),
      Ck = Gk(1322);
    const Rk = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      Pk = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      Lk = ".PauseMenuHub .PauseMenuSettings",
      ik = ".EverythingMenuCloseButton",
      Ik = ".AccountSettingsViewProfile",
      Tk = '[data-menu-tab="account"]',
      vk = ".MenuBarTabsDropdown",
      Sk = "[data-meta-inventory-row]";
    let uk = !1;

    function Dk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const Gk of document.querySelectorAll(kk)) {
        const kk = Gk.getBoundingClientRect(),
          Qk = kk.width > 0 && kk.height > 0 && (mk || kk.bottom > 0 && kk.right > 0 && kk.top < window.innerHeight && kk.left < window.innerWidth),
          hk = "function" !== typeof Gk.checkVisibility || Gk.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (Qk && hk) return Gk
      }
      return null
    }

    function ak() {
      var kk;
      const {
        t: mk
      } = (0, Jk.F)(), {
        userContext: Gk
      } = (0, Mk.b)(), ek = (0, lk.G)(Gk), {
        pathname: Xk
      } = (0, ck.n)(), {
        gameState: Uk
      } = (0, xk.o)(["gameState"]), gk = pk(), [ak, wk] = (0, Qk.useState)(null), [Ek, Yk] = (0, Qk.useState)(!1), Ok = (0, Qk.useRef)(null), [Kk, bk] = (0, Qk.useState)(uk), tk = null !== (kk = null === ek || void 0 === ek ? void 0 : ek.items[ek.items.length - 1]) && void 0 !== kk ? kk : null, Bk = !Kk && null !== ek && !ek.tutorialSeen && null !== tk && "landingPage" === Uk && Xk !== qk.c && "other" !== gk;
      (0, Qk.useEffect)((() => {
        if (wk(null), Yk(!1), !Bk) return;
        let kk = 0;
        const mk = () => {
          const mk = function(kk) {
            if ("blockPass" === kk) {
              const kk = Dk(ik, !0);
              return kk && {
                element: kk,
                step: "blockPassExit"
              }
            }
            if ("hub" === kk) {
              const kk = Dk(Lk, !0);
              return kk && {
                element: kk,
                step: "hubSettings"
              }
            }
            if ("settings" === kk) {
              var mk;
              const kk = Dk(Ik, !0);
              if (kk) return {
                element: kk,
                step: "viewProfile"
              };
              const Gk = null !== (mk = Dk(Tk, !0)) && void 0 !== mk ? mk : Dk(vk, !0);
              return Gk && {
                element: Gk,
                step: "accountTab"
              }
            }
            const Gk = Dk(Sk, !0);
            if (Gk) return {
              element: Gk,
              step: "row"
            };
            const Qk = Dk(Pk);
            return Qk && {
              element: Qk,
              step: "opener"
            }
          }(gk);
          wk((kk => null !== kk && null !== mk && kk.element === mk.element && kk.step === mk.step ? kk : mk)), kk++, null === mk && kk >= 6 && Yk(!0)
        };
        mk();
        const Gk = setInterval(mk, 500);
        return () => {
          clearInterval(Gk)
        }
      }), [Bk, gk, Xk]);
      const Nk = Bk && null !== tk && (null !== ak || null === ak && Ek && null === gk),
        Wk = null === ak || "row" === ak.step,
        Vk = Wk ? () => {
          (0, lk.n)(Gk, !0)
        } : () => {
          uk = !0, bk(!0)
        },
        zk = null !== ak && "blockPassExit" === ak.step;
      if ((0, Hk.p)("popup", Ok, Vk, Nk && !zk), !Nk) return null;
      let Ak;
      Ak = null === ak ? `${mk(Rk[tk.kind])} ${mk("metaInventory:tutorialWhere")}` : "opener" === ak.step ? `${mk(Rk[tk.kind])} ${mk("metaInventory:tutorialOpener")}` : "blockPassExit" === ak.step ? `${mk(Rk.xpBoost)} ${mk("metaInventory:tutorialOpener")}` : "hubSettings" === ak.step ? mk("metaInventory:tutorialOpener") : "accountTab" === ak.step ? mk("metaInventory:tutorialAccount") : "viewProfile" === ak.step ? mk("metaInventory:tutorialViewProfile") : mk("metaInventory:tutorialRow");
      const yk = (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== ak && (0, Ck.jsx)(nk.e, {}), (0, Ck.jsx)("span", {
            children: Ak
          })]
        }), (0, Ck.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, Ck.jsx)(dk.f, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: Vk,
            children: mk(Wk ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === ak ? (0, hk.createPortal)((0, Ck.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ck.jsxs)("div", {
          ref: Ok,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, Ck.jsx)(nk.e, {
            className: "MetaInventoryTutorialIcon"
          }), yk]
        })
      }), (0, Zk.o)()) : (0, Ck.jsx)(jk.c, {
        target: ak.element,
        placement: "row" === ak.step ? "top" : "accountTab" === ak.step ? "bottom-start" : "bottom",
        boxRef: Ok,
        spotlight: !zk,
        children: yk
      })
    }
  },
  38892: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Lk,
      c: () => Rk,
      e: () => Pk,
      i: () => ek
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(87),
      Hk = Gk(1778),
      Jk = Gk(1913),
      dk = Gk(1770),
      Zk = Gk(1513),
      jk = Gk(1424),
      Mk = Gk(38899),
      nk = Gk(1322);

    function ek(kk) {
      const [mk, Gk] = (0, ck.useState)((() => (0, Mk.o)(kk)));
      return (0, ck.useEffect)((() => (Gk((0, Mk.o)(kk)), (0, Mk.K)((() => {
        Gk((0, Mk.o)(kk))
      })))), [kk]), mk
    }

    function Xk(kk, mk) {
      "function" === typeof kk ? kk(mk) : kk && (kk.current = mk)
    }

    function Uk(kk) {
      let {
        tutorial: mk,
        step: Gk,
        enabled: Qk = !0
      } = kk;
      const hk = ek(mk);
      return Qk && hk === Gk
    }

    function gk(kk, mk) {
      const Gk = (0, Mk.p)(kk),
        Qk = Gk.indexOf(mk);
      return !Gk.slice(Qk + 1).some((mk => (0, Mk.w)(kk, mk)))
    }

    function lk(kk, mk, Gk, Qk) {
      let {
        tutorial: hk,
        step: ck,
        waitForClick: xk = !1,
        onPrevious: Hk
      } = kk;
      const Jk = mk && (0, Mk.u)(hk, ck),
        dk = mk && !gk(hk, ck),
        jk = xk ? Qk : Gk;
      let nk = null;
      Jk ? nk = () => {
        null === Hk || void 0 === Hk || Hk(), (0, Mk.s)(hk, ck)
      } : dk && (nk = () => {
        (0, Mk.m)(hk)
      }), (0, Zk.w)("popup", null !== jk && void 0 !== jk ? jk : Gk, nk, mk && null !== jk, null, Jk ? void 0 : "controller:menusSkipTutorial")
    }

    function pk(kk) {
      let {
        tutorial: mk,
        step: Gk,
        text: Qk,
        waitForClick: hk = !1,
        onPrevious: ck
      } = kk;
      const {
        t: xk
      } = (0, jk.F)(), Hk = gk(mk, Gk);
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)("div", {
          className: "TutorialStepText",
          children: Qk
        }), (0, nk.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Mk.u)(mk, Gk) && (0, nk.jsx)(Jk.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === ck || void 0 === ck || ck(), (0, Mk.s)(mk, Gk)
            },
            children: xk("tutorial:back")
          }), !hk && (0, nk.jsx)(Jk.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Mk.e)(Gk)
            },
            padDefaultFocus: !0,
            children: xk(Hk ? "tutorial:done" : "tutorial:next")
          }), !Hk && (0, nk.jsx)(Jk.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Mk.m)(mk)
            },
            children: xk("tutorial:skip")
          })]
        })]
      })
    }
    const qk = 6;

    function Ck(kk) {
      let {
        rect: mk,
        margin: Gk
      } = kk;
      const Qk = Math.max(0, mk.top - Gk),
        hk = mk.bottom + Gk,
        ck = Math.max(0, mk.left - Gk),
        xk = mk.right + Gk;
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Qk
          }
        }), (0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: hk,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Qk,
            left: 0,
            width: ck,
            height: hk - Qk
          }
        }), (0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Qk,
            left: xk,
            right: 0,
            height: hk - Qk
          }
        })]
      })
    }

    function Rk(kk) {
      let {
        target: mk,
        placement: Gk,
        boxRef: Qk,
        className: Jk,
        spotlight: Zk = !0,
        spotlightMargin: jk = qk,
        children: Mk
      } = kk;
      const {
        getArrowProps: ek,
        getTooltipProps: Xk,
        setTooltipRef: Uk,
        setTriggerRef: gk,
        update: lk
      } = (0, Hk.e)({
        placement: Gk,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, jk]
      });
      (0, ck.useLayoutEffect)((() => {
        gk(mk)
      }), [mk, gk]);
      const pk = function(kk, mk) {
        const [Gk, Qk] = (0, ck.useState)(null);
        return (0, ck.useEffect)((() => {
          if (!mk || !kk) return void Qk(null);
          let Gk = 0,
            hk = null;
          const ck = () => {
            const mk = kk.getBoundingClientRect();
            hk && mk.left === hk.left && mk.top === hk.top && mk.width === hk.width && mk.height === hk.height || (hk = mk, Qk(mk)), Gk = requestAnimationFrame(ck)
          };
          return ck(), () => {
            cancelAnimationFrame(Gk)
          }
        }), [kk, mk]), Gk
      }(mk, Zk);
      (0, ck.useEffect)((() => {
        null === lk || void 0 === lk || lk()
      }), [pk, lk]), (0, ck.useEffect)((() => {
        if (Zk || !mk || !lk) return;
        const kk = new ResizeObserver((() => {
          lk()
        }));
        return kk.observe(mk), mk.parentElement && kk.observe(mk.parentElement), () => {
          kk.disconnect()
        }
      }), [mk, Zk, lk]), (0, ck.useEffect)((() => {
        Zk && (null === mk || void 0 === mk || mk.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [mk, Zk]);
      const Rk = (0, ck.useCallback)((kk => {
        Uk(kk), Qk && (Qk.current = kk)
      }), [Uk, Qk]);
      return (0, xk.createPortal)((0, nk.jsxs)(nk.Fragment, {
        children: [pk && (0, nk.jsx)(Ck, {
          rect: pk,
          margin: jk
        }), (0, nk.jsxs)("div", {
          ref: Rk,
          ...Xk({
            className: hk()("tooltip-container SmallTextLight TutorialStep", Jk)
          }),
          children: [Mk, (0, nk.jsx)("div", {
            ...ek({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, dk.o)())
    }
    const Pk = (0, ck.forwardRef)((function(kk, mk) {
      let {
        placement: Gk = "right",
        children: Qk,
        ...hk
      } = kk;
      const xk = Uk(hk),
        Hk = (0, ck.useRef)(null),
        Jk = (0, ck.useRef)(null);
      lk(hk, xk, Hk, Jk);
      const [dk, Zk] = (0, ck.useState)(null), jk = Qk.ref, Mk = (0, ck.useCallback)((kk => {
        Jk.current = kk, Zk(kk), Xk(mk, kk), Xk(jk, kk)
      }), [mk, jk]);
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, ck.cloneElement)(Qk, {
          ref: Mk
        }), xk && (0, nk.jsx)(Rk, {
          target: dk,
          placement: Gk,
          boxRef: Hk,
          children: (0, nk.jsx)(pk, {
            ...hk
          })
        })]
      })
    }));

    function Lk(kk) {
      const mk = Uk(kk),
        Gk = (0, ck.useRef)(null);
      return lk(kk, mk, Gk, null), mk ? (0, xk.createPortal)((0, nk.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, nk.jsx)("div", {
          ref: Gk,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, nk.jsx)(pk, {
            ...kk
          })
        })
      }), (0, dk.o)()) : null
    }
  },
  12776: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => nk,
      d: () => Mk,
      e: () => hk.n,
      i: () => hk.p,
      l: () => hk.t,
      p: () => hk.w
    });
    var Qk = Gk(3167),
      hk = Gk(1513);
    const ck = kk => {
        const mk = [];
        let Gk = kk;
        for (; Gk && Gk !== document.body;) {
          const kk = getComputedStyle(Gk).zIndex;
          "auto" !== kk && mk.push(Number(kk) || 0), Gk = Gk.parentElement
        }
        return mk.reverse()
      },
      xk = (kk, mk) => {
        const Gk = ((kk, mk) => {
          const Gk = Math.max(kk.length, mk.length);
          for (let ck = 0; ck < Gk; ck++) {
            var Qk, hk;
            const Gk = (null !== (Qk = kk[ck]) && void 0 !== Qk ? Qk : 0) - (null !== (hk = mk[ck]) && void 0 !== hk ? hk : 0);
            if (0 !== Gk) return Gk
          }
          return 0
        })(ck(kk), ck(mk));
        if (0 !== Gk) return Gk > 0;
        if (kk.contains(mk)) return !1;
        if (mk.contains(kk)) return !0;
        const Qk = kk.compareDocumentPosition(mk);
        return !!(Qk & Node.DOCUMENT_POSITION_PRECEDING) || !(Qk & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Hk = (kk, mk) => {
        var Gk;
        return null !== (Gk = xk(kk.root, mk.root)) && void 0 !== Gk ? Gk : kk.order > mk.order
      },
      Jk = (kk, mk) => mk.some((mk => !mk.contains(kk) && !kk.contains(mk) && !0 === xk(mk, kk)));
    let dk = null,
      Zk = null,
      jk = -1;
    const Mk = () => {
        var kk;
        const mk = null === (kk = document.timeline) || void 0 === kk ? void 0 : kk.currentTime,
          Gk = "number" === typeof mk ? mk : null;
        if (null !== Gk && Gk === Zk && jk === (0, hk.e)()) return dk;
        let ck = null;
        const xk = [],
          Mk = [...document.querySelectorAll("[data-pad-covers]")].filter(Qk.o);
        for (const dk of (0, hk.i)()) {
          const kk = dk.getRoot(),
            mk = !!kk && (0, Qk.o)(kk) && !Jk(kk, Mk);
          if (dk.shown && !mk && xk.push(dk), dk.shown = mk, !kk || !mk) continue;
          const Gk = {
            layer: dk,
            root: kk,
            order: dk.order
          };
          ck && !Hk(Gk, ck) || (ck = Gk)
        }
        dk = ck, Zk = Gk, jk = (0, hk.e)();
        for (const Qk of xk)(0, hk.l)(Qk);
        return dk
      },
      nk = () => {
        const kk = Mk();
        return !(null === kk || void 0 === kk || !kk.layer.close) && (kk.layer.close(), Zk = null, !0)
      }
  },
  38899: (kk, mk, Gk) => {
    Gk.d(mk, {
      B: () => Yk,
      E: () => Ok,
      G: () => wk,
      K: () => Kk,
      c: () => Jk,
      e: () => vk,
      i: () => Hk,
      m: () => ak,
      o: () => Ik,
      p: () => Rk,
      s: () => Dk,
      u: () => uk,
      w: () => ik,
      z: () => Ek
    });
    var Qk = Gk(39);
    const hk = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      ck = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      xk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Hk = ck.filter((kk => "docsButton" !== kk)),
      Jk = xk.filter((kk => "aiHelperButton" !== kk)),
      dk = "codeEditorTutorials",
      Zk = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      jk = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Mk = null,
      nk = null;
    const ek = new Set,
      Xk = new Set;
    let Uk = null;
    const gk = new Set,
      lk = new Set;

    function pk() {
      lk.forEach((kk => {
        kk()
      }))
    }

    function qk() {
      if (!Mk) {
        const kk = Qk.j.getItem(dk);
        Mk = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof kk && null !== kk ? kk : {}
        }
      }
      return Mk
    }

    function Ck(kk) {
      const mk = qk();
      mk[kk] || (Mk = {
        ...mk,
        [kk]: !0
      }, Qk.j.setItem(dk, Mk))
    }

    function Rk(kk) {
      return "docsOverview" === kk ? ck : "aiHelperOverview" === kk ? xk : nk ? hk[nk] : []
    }

    function Pk(kk) {
      return ("worldCodeButton" !== kk || !qk().worldCodeIntroShown) && !gk.has(kk)
    }

    function Lk(kk) {
      var mk;
      return (null === (mk = Uk) || void 0 === mk ? void 0 : mk.name) === kk ? Uk.stepsDone : ek
    }

    function ik(kk, mk) {
      if (! function(kk) {
          return Uk ? Uk.name === kk : "welcome" === kk
        }(kk) || !Pk(mk) || Lk(kk).has(mk)) return !1;
      if (Uk) return !0;
      const Gk = Zk[mk];
      return Gk ? !qk()[Gk] || Xk.has(mk) : !qk()[jk[kk]]
    }

    function Ik(kk) {
      var mk;
      return null !== (mk = Rk(kk).find((mk => ik(kk, mk)))) && void 0 !== mk ? mk : null
    }

    function Tk(kk) {
      var mk;
      Ck(jk[kk]), (null === (mk = Uk) || void 0 === mk ? void 0 : mk.name) === kk && (Uk = null)
    }

    function vk(kk) {
      const mk = (Uk ? [Uk.name] : ["welcome", "docsOverview"]).find((mk => Ik(mk) === kk));
      if (!mk) return;
      Lk(mk).add(kk);
      const Gk = Zk[kk];
      Gk && (Ck(Gk), Uk || Xk.add(kk)), null === Ik(mk) && Tk(mk), pk()
    }

    function Sk(kk, mk) {
      const Gk = Rk(kk),
        Qk = Lk(kk);
      for (let hk = Gk.indexOf(mk) - 1; hk >= 0; hk--)
        if (Qk.has(Gk[hk]) && Pk(Gk[hk])) return Gk[hk];
      return null
    }

    function uk(kk, mk) {
      return null !== Sk(kk, mk)
    }

    function Dk(kk, mk) {
      const Gk = Sk(kk, mk);
      Gk && (Lk(kk).delete(Gk), pk())
    }

    function ak(kk) {
      Tk(kk), "welcome" === kk && Rk("welcome").forEach((kk => {
        const mk = Zk[kk];
        mk && Ck(mk)
      })), pk()
    }

    function wk(kk) {
      Uk = {
        name: kk,
        stepsDone: new Set
      }, pk()
    }

    function Ek() {
      (Uk || 0 !== ek.size || 0 !== Xk.size) && (Uk = null, ek.clear(), Xk.clear(), pk())
    }

    function Yk(kk, mk) {
      const Gk = mk ? kk : nk === kk ? null : nk;
      Gk !== nk && (nk = Gk, pk())
    }

    function Ok(kk, mk) {
      gk.has(kk) === mk && (mk ? gk.delete(kk) : gk.add(kk), pk())
    }

    function Kk(kk) {
      return lk.add(kk), () => {
        lk.delete(kk)
      }
    }
  },
  9968: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);