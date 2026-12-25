export const id = 183;
export const ids = [183];
export const modules = {
  39114: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      MetaInventoryTutorial: () => pt
    });
    Bt(10227);
    var kt = Bt(69),
      St = Bt(91),
      Nt = Bt(1989),
      gt = Bt(13),
      Lt = Bt(13079),
      Yt = Bt(1452),
      Dt = Bt(1902),
      dt = Bt(1787),
      xt = Bt(39121),
      nt = Bt(1366),
      Ut = Bt(6787),
      Mt = Bt(471),
      it = Bt(1316),
      Wt = Bt(1326),
      ft = Bt(1781),
      Kt = Bt(5387);

    function Zt() {
      const tt = (0, it.m)();
      if (function() {
          const [tt, rt] = (0, kt.useState)((() => ft.NotificationProvider.hasPopup()));
          return (0, kt.useEffect)((() => {
            const tt = () => {
              rt(ft.NotificationProvider.hasPopup())
            };
            return tt(), ft.NotificationProvider.subscribePopupChanges(tt)
          }), []), tt
        }()) return "other";
      if (0 === tt.length) return null;
      if ((0, Wt.p)(tt)) return "hub";
      const rt = (0, Wt.D)(tt);
      return rt === Mt.j.SETTINGS ? "settings" : rt === Mt.j.SEASON_PASS && (0, Kt.A)() ? "blockPass" : "other"
    }
    var Xt = Bt(7769),
      Qt = Bt(1338);
    const wt = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      ht = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      Ot = ".PauseMenuHub .PauseMenuSettings",
      jt = ".EverythingMenuCloseButton",
      Pt = ".AccountSettingsViewProfile",
      ct = '[data-menu-tab="account"]',
      bt = ".MenuBarTabsDropdown",
      mt = "[data-meta-inventory-row]";
    let yt = !1;

    function Ft(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const Bt of document.querySelectorAll(tt)) {
        const tt = Bt.getBoundingClientRect(),
          kt = tt.width > 0 && tt.height > 0 && (rt || tt.bottom > 0 && tt.right > 0 && tt.top < window.innerHeight && tt.left < window.innerWidth),
          St = "function" !== typeof Bt.checkVisibility || Bt.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (kt && St) return Bt
      }
      return null
    }

    function pt() {
      var tt;
      const {
        t: rt
      } = (0, Yt.B)(), {
        userContext: Bt
      } = (0, nt.e)(), Mt = (0, Kt.y)(Bt), {
        pathname: it
      } = (0, Nt.q)(), {
        gameState: Wt
      } = (0, gt.j)(["gameState"]), ft = Zt(), [pt, st] = (0, kt.useState)(null), [Ct, Vt] = (0, kt.useState)(!1), Tt = (0, kt.useRef)(null), [ut, Jt] = (0, kt.useState)(yt), At = null !== (tt = null === Mt || void 0 === Mt ? void 0 : Mt.items[Mt.items.length - 1]) && void 0 !== tt ? tt : null, qt = !ut && null !== Mt && !Mt.tutorialSeen && null !== At && "landingPage" === Wt && it !== Xt.e && "other" !== ft;
      (0, kt.useEffect)((() => {
        if (st(null), Vt(!1), !qt) return;
        let tt = 0;
        const rt = () => {
          const rt = function(tt) {
            if ("blockPass" === tt) {
              const tt = Ft(jt, !0);
              return tt && {
                element: tt,
                step: "blockPassExit"
              }
            }
            if ("hub" === tt) {
              const tt = Ft(Ot, !0);
              return tt && {
                element: tt,
                step: "hubSettings"
              }
            }
            if ("settings" === tt) {
              var rt;
              const tt = Ft(Pt, !0);
              if (tt) return {
                element: tt,
                step: "viewProfile"
              };
              const Bt = null !== (rt = Ft(ct, !0)) && void 0 !== rt ? rt : Ft(bt, !0);
              return Bt && {
                element: Bt,
                step: "accountTab"
              }
            }
            const Bt = Ft(mt, !0);
            if (Bt) return {
              element: Bt,
              step: "row"
            };
            const kt = Ft(ht);
            return kt && {
              element: kt,
              step: "opener"
            }
          }(ft);
          st((tt => null !== tt && null !== rt && tt.element === rt.element && tt.step === rt.step ? tt : rt)), tt++, null === rt && tt >= 6 && Vt(!0)
        };
        rt();
        const Bt = setInterval(rt, 500);
        return () => {
          clearInterval(Bt)
        }
      }), [qt, ft, it]);
      const zt = qt && null !== At && (null !== pt || null === pt && Ct && null === ft),
        lt = null === pt || "row" === pt.step,
        ot = lt ? () => {
          (0, Kt.j)(Bt, !0)
        } : () => {
          yt = !0, Jt(!0)
        },
        et = null !== pt && "blockPassExit" === pt.step;
      if ((0, Lt.m)("popup", Tt, ot, zt && !et), !zt) return null;
      let Ht;
      Ht = null === pt ? `${rt(wt[At.kind])} ${rt("metaInventory:tutorialWhere")}` : "opener" === pt.step ? `${rt(wt[At.kind])} ${rt("metaInventory:tutorialOpener")}` : "blockPassExit" === pt.step ? `${rt(wt.xpBoost)} ${rt("metaInventory:tutorialOpener")}` : "hubSettings" === pt.step ? rt("metaInventory:tutorialOpener") : "accountTab" === pt.step ? rt("metaInventory:tutorialAccount") : "viewProfile" === pt.step ? rt("metaInventory:tutorialViewProfile") : rt("metaInventory:tutorialRow");
      const vt = (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== pt && (0, Qt.jsx)(Ut.b, {}), (0, Qt.jsx)("span", {
            children: Ht
          })]
        }), (0, Qt.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, Qt.jsx)(Dt.j, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: ot,
            children: rt(lt ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === pt ? (0, St.createPortal)((0, Qt.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Qt.jsxs)("div", {
          ref: Tt,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, Qt.jsx)(Ut.b, {
            className: "MetaInventoryTutorialIcon"
          }), vt]
        })
      }), (0, dt.l)()) : (0, Qt.jsx)(xt.e, {
        target: pt.element,
        placement: "row" === pt.step ? "top" : "accountTab" === pt.step ? "bottom-start" : "bottom",
        boxRef: Tt,
        spotlight: !et,
        children: vt
      })
    }
  },
  39121: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Ot,
      e: () => wt,
      i: () => ht,
      m: () => Mt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(91),
      Lt = Bt(1793),
      Yt = Bt(1902),
      Dt = Bt(1787),
      dt = Bt(1559),
      xt = Bt(1452),
      nt = Bt(39123),
      Ut = Bt(1338);

    function Mt(tt) {
      const [rt, Bt] = (0, Nt.useState)((() => (0, nt.j)(tt)));
      return (0, Nt.useEffect)((() => (Bt((0, nt.j)(tt)), (0, nt.F)((() => {
        Bt((0, nt.j)(tt))
      })))), [tt]), rt
    }

    function it(tt, rt) {
      "function" === typeof tt ? tt(rt) : tt && (tt.current = rt)
    }

    function Wt(tt) {
      let {
        tutorial: rt,
        step: Bt,
        enabled: kt = !0
      } = tt;
      const St = Mt(rt);
      return kt && St === Bt
    }

    function ft(tt, rt) {
      const Bt = (0, nt.k)(tt),
        kt = Bt.indexOf(rt);
      return !Bt.slice(kt + 1).some((rt => (0, nt.s)(tt, rt)))
    }

    function Kt(tt, rt, Bt, kt) {
      let {
        tutorial: St,
        step: Nt,
        waitForClick: gt = !1,
        onPrevious: Lt
      } = tt;
      const Yt = rt && (0, nt.q)(St, Nt),
        Dt = rt && !ft(St, Nt),
        xt = gt ? kt : Bt;
      let Ut = null;
      Yt ? Ut = () => {
        null === Lt || void 0 === Lt || Lt(), (0, nt.m)(St, Nt)
      } : Dt && (Ut = () => {
        (0, nt.g)(St)
      }), (0, dt.z)("popup", null !== xt && void 0 !== xt ? xt : Bt, Ut, rt && null !== xt, null, Yt ? void 0 : "controller:menusSkipTutorial")
    }

    function Zt(tt) {
      let {
        tutorial: rt,
        step: Bt,
        text: kt,
        waitForClick: St = !1,
        onPrevious: Nt
      } = tt;
      const {
        t: gt
      } = (0, xt.B)(), Lt = ft(rt, Bt);
      return (0, Ut.jsxs)(Ut.Fragment, {
        children: [(0, Ut.jsx)("div", {
          className: "TutorialStepText",
          children: kt
        }), (0, Ut.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, nt.q)(rt, Bt) && (0, Ut.jsx)(Yt.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Nt || void 0 === Nt || Nt(), (0, nt.m)(rt, Bt)
            },
            children: gt("tutorial:back")
          }), !St && (0, Ut.jsx)(Yt.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nt.e)(Bt)
            },
            padDefaultFocus: !0,
            children: gt(Lt ? "tutorial:done" : "tutorial:next")
          }), !Lt && (0, Ut.jsx)(Yt.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nt.g)(rt)
            },
            children: gt("tutorial:skip")
          })]
        })]
      })
    }
    const Xt = 6;

    function Qt(tt) {
      let {
        rect: rt,
        margin: Bt
      } = tt;
      const kt = Math.max(0, rt.top - Bt),
        St = rt.bottom + Bt,
        Nt = Math.max(0, rt.left - Bt),
        gt = rt.right + Bt;
      return (0, Ut.jsxs)(Ut.Fragment, {
        children: [(0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kt
          }
        }), (0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: St,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kt,
            left: 0,
            width: Nt,
            height: St - kt
          }
        }), (0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kt,
            left: gt,
            right: 0,
            height: St - kt
          }
        })]
      })
    }

    function wt(tt) {
      let {
        target: rt,
        placement: Bt,
        boxRef: kt,
        className: Yt,
        spotlight: dt = !0,
        spotlightMargin: xt = Xt,
        children: nt
      } = tt;
      const {
        getArrowProps: Mt,
        getTooltipProps: it,
        setTooltipRef: Wt,
        setTriggerRef: ft,
        update: Kt
      } = (0, Lt.c)({
        placement: Bt,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, xt]
      });
      (0, Nt.useLayoutEffect)((() => {
        ft(rt)
      }), [rt, ft]);
      const Zt = function(tt, rt) {
        const [Bt, kt] = (0, Nt.useState)(null);
        return (0, Nt.useEffect)((() => {
          if (!rt || !tt) return void kt(null);
          let Bt = 0,
            St = null;
          const Nt = () => {
            const rt = tt.getBoundingClientRect();
            St && rt.left === St.left && rt.top === St.top && rt.width === St.width && rt.height === St.height || (St = rt, kt(rt)), Bt = requestAnimationFrame(Nt)
          };
          return Nt(), () => {
            cancelAnimationFrame(Bt)
          }
        }), [tt, rt]), Bt
      }(rt, dt);
      (0, Nt.useEffect)((() => {
        null === Kt || void 0 === Kt || Kt()
      }), [Zt, Kt]), (0, Nt.useEffect)((() => {
        if (dt || !rt || !Kt) return;
        const tt = new ResizeObserver((() => {
          Kt()
        }));
        return tt.observe(rt), rt.parentElement && tt.observe(rt.parentElement), () => {
          tt.disconnect()
        }
      }), [rt, dt, Kt]), (0, Nt.useEffect)((() => {
        dt && (null === rt || void 0 === rt || rt.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [rt, dt]);
      const wt = (0, Nt.useCallback)((tt => {
        Wt(tt), kt && (kt.current = tt)
      }), [Wt, kt]);
      return (0, gt.createPortal)((0, Ut.jsxs)(Ut.Fragment, {
        children: [Zt && (0, Ut.jsx)(Qt, {
          rect: Zt,
          margin: xt
        }), (0, Ut.jsxs)("div", {
          ref: wt,
          ...it({
            className: St()("tooltip-container SmallTextLight TutorialStep", Yt)
          }),
          children: [nt, (0, Ut.jsx)("div", {
            ...Mt({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Dt.l)())
    }
    const ht = (0, Nt.forwardRef)((function(tt, rt) {
      let {
        placement: Bt = "right",
        children: kt,
        ...St
      } = tt;
      const gt = Wt(St),
        Lt = (0, Nt.useRef)(null),
        Yt = (0, Nt.useRef)(null);
      Kt(St, gt, Lt, Yt);
      const [Dt, dt] = (0, Nt.useState)(null), xt = kt.ref, nt = (0, Nt.useCallback)((tt => {
        Yt.current = tt, dt(tt), it(rt, tt), it(xt, tt)
      }), [rt, xt]);
      return (0, Ut.jsxs)(Ut.Fragment, {
        children: [(0, Nt.cloneElement)(kt, {
          ref: nt
        }), gt && (0, Ut.jsx)(wt, {
          target: Dt,
          placement: Bt,
          boxRef: Lt,
          children: (0, Ut.jsx)(Zt, {
            ...St
          })
        })]
      })
    }));

    function Ot(tt) {
      const rt = Wt(tt),
        Bt = (0, Nt.useRef)(null);
      return Kt(tt, rt, Bt, null), rt ? (0, gt.createPortal)((0, Ut.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ut.jsx)("div", {
          ref: Bt,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Ut.jsx)(Zt, {
            ...tt
          })
        })
      }), (0, Dt.l)()) : null
    }
  },
  13079: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Ut,
      d: () => nt,
      f: () => St.n,
      h: () => St.r,
      i: () => St.v,
      m: () => St.z
    });
    var kt = Bt(3129),
      St = Bt(1559);
    const Nt = tt => {
        const rt = [];
        let Bt = tt;
        for (; Bt && Bt !== document.body;) {
          const tt = getComputedStyle(Bt).zIndex;
          "auto" !== tt && rt.push(Number(tt) || 0), Bt = Bt.parentElement
        }
        return rt.reverse()
      },
      gt = (tt, rt) => {
        const Bt = ((tt, rt) => {
          const Bt = Math.max(tt.length, rt.length);
          for (let Nt = 0; Nt < Bt; Nt++) {
            var kt, St;
            const Bt = (null !== (kt = tt[Nt]) && void 0 !== kt ? kt : 0) - (null !== (St = rt[Nt]) && void 0 !== St ? St : 0);
            if (0 !== Bt) return Bt
          }
          return 0
        })(Nt(tt), Nt(rt));
        if (0 !== Bt) return Bt > 0;
        if (tt.contains(rt)) return !1;
        if (rt.contains(tt)) return !0;
        const kt = tt.compareDocumentPosition(rt);
        return !!(kt & Node.DOCUMENT_POSITION_PRECEDING) || !(kt & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Lt = (tt, rt) => {
        var Bt;
        return null !== (Bt = gt(tt.root, rt.root)) && void 0 !== Bt ? Bt : tt.order > rt.order
      },
      Yt = (tt, rt) => rt.some((rt => !rt.contains(tt) && !tt.contains(rt) && !0 === gt(rt, tt)));
    let Dt = null,
      dt = null,
      xt = -1;
    const nt = () => {
        var tt;
        const rt = null === (tt = document.timeline) || void 0 === tt ? void 0 : tt.currentTime,
          Bt = "number" === typeof rt ? rt : null;
        if (null !== Bt && Bt === dt && xt === (0, St.d)()) return Dt;
        let Nt = null;
        const gt = [],
          nt = [...document.querySelectorAll("[data-pad-covers]")].filter(kt.t);
        for (const Dt of (0, St.g)()) {
          const tt = Dt.getRoot(),
            rt = !!tt && (0, kt.t)(tt) && !Yt(tt, nt);
          if (Dt.shown && !rt && gt.push(Dt), Dt.shown = rt, !tt || !rt) continue;
          const Bt = {
            layer: Dt,
            root: tt,
            order: Dt.order
          };
          Nt && !Lt(Bt, Nt) || (Nt = Bt)
        }
        Dt = Nt, dt = Bt, xt = (0, St.d)();
        for (const kt of gt)(0, St.k)(kt);
        return Dt
      },
      Ut = () => {
        const tt = nt();
        return !(null === tt || void 0 === tt || !tt.layer.close) && (tt.layer.close(), dt = null, !0)
      }
  },
  39123: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => st,
      F: () => ut,
      d: () => Yt,
      e: () => bt,
      f: () => Lt,
      g: () => pt,
      j: () => Pt,
      k: () => wt,
      m: () => Ft,
      q: () => yt,
      s: () => jt,
      t: () => Ct,
      u: () => Vt,
      y: () => Tt
    });
    var kt = Bt(31);
    const St = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Nt = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      gt = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Lt = Nt.filter((tt => "docsButton" !== tt)),
      Yt = gt.filter((tt => "aiHelperButton" !== tt)),
      Dt = "codeEditorTutorials",
      dt = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      xt = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let nt = null,
      Ut = null;
    const Mt = new Set,
      it = new Set;
    let Wt = null;
    const ft = new Set,
      Kt = new Set;

    function Zt() {
      Kt.forEach((tt => {
        tt()
      }))
    }

    function Xt() {
      if (!nt) {
        const tt = kt.i.getItem(Dt);
        nt = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof tt && null !== tt ? tt : {}
        }
      }
      return nt
    }

    function Qt(tt) {
      const rt = Xt();
      rt[tt] || (nt = {
        ...rt,
        [tt]: !0
      }, kt.i.setItem(Dt, nt))
    }

    function wt(tt) {
      return "docsOverview" === tt ? Nt : "aiHelperOverview" === tt ? gt : Ut ? St[Ut] : []
    }

    function ht(tt) {
      return ("worldCodeButton" !== tt || !Xt().worldCodeIntroShown) && !ft.has(tt)
    }

    function Ot(tt) {
      var rt;
      return (null === (rt = Wt) || void 0 === rt ? void 0 : rt.name) === tt ? Wt.stepsDone : Mt
    }

    function jt(tt, rt) {
      if (! function(tt) {
          return Wt ? Wt.name === tt : "welcome" === tt
        }(tt) || !ht(rt) || Ot(tt).has(rt)) return !1;
      if (Wt) return !0;
      const Bt = dt[rt];
      return Bt ? !Xt()[Bt] || it.has(rt) : !Xt()[xt[tt]]
    }

    function Pt(tt) {
      var rt;
      return null !== (rt = wt(tt).find((rt => jt(tt, rt)))) && void 0 !== rt ? rt : null
    }

    function ct(tt) {
      var rt;
      Qt(xt[tt]), (null === (rt = Wt) || void 0 === rt ? void 0 : rt.name) === tt && (Wt = null)
    }

    function bt(tt) {
      const rt = (Wt ? [Wt.name] : ["welcome", "docsOverview"]).find((rt => Pt(rt) === tt));
      if (!rt) return;
      Ot(rt).add(tt);
      const Bt = dt[tt];
      Bt && (Qt(Bt), Wt || it.add(tt)), null === Pt(rt) && ct(rt), Zt()
    }

    function mt(tt, rt) {
      const Bt = wt(tt),
        kt = Ot(tt);
      for (let St = Bt.indexOf(rt) - 1; St >= 0; St--)
        if (kt.has(Bt[St]) && ht(Bt[St])) return Bt[St];
      return null
    }

    function yt(tt, rt) {
      return null !== mt(tt, rt)
    }

    function Ft(tt, rt) {
      const Bt = mt(tt, rt);
      Bt && (Ot(tt).delete(Bt), Zt())
    }

    function pt(tt) {
      ct(tt), "welcome" === tt && wt("welcome").forEach((tt => {
        const rt = dt[tt];
        rt && Qt(rt)
      })), Zt()
    }

    function st(tt) {
      Wt = {
        name: tt,
        stepsDone: new Set
      }, Zt()
    }

    function Ct() {
      (Wt || 0 !== Mt.size || 0 !== it.size) && (Wt = null, Mt.clear(), it.clear(), Zt())
    }

    function Vt(tt, rt) {
      const Bt = rt ? tt : Ut === tt ? null : Ut;
      Bt !== Ut && (Ut = Bt, Zt())
    }

    function Tt(tt, rt) {
      ft.has(tt) === rt && (rt ? ft.delete(tt) : ft.add(tt), Zt())
    }

    function ut(tt) {
      return Kt.add(tt), () => {
        Kt.delete(tt)
      }
    }
  },
  10227: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);