export const id = 113;
export const ids = [90, 113, 284];
export const modules = {
  43052: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => tm,
      f: () => rm,
      h: () => Tm,
      j: () => Am,
      n: () => om,
      o: () => Sm
    });
    var am = Qm(54),
      Xm = Qm(63),
      Om = Qm(3400),
      nm = Qm(3474),
      gm = Qm(13607),
      Ym = Qm(2695),
      cm = Qm(5820),
      Km = Qm(2338),
      ym = Qm(16),
      em = Qm(454),
      Fm = Qm(1361),
      bm = Qm(1920),
      Vm = Qm(13611),
      Dm = (Qm(42732), Qm(1929)),
      um = Qm(1375);
    const Pm = Object.entries(Om.c),
      tm = 3e4;

    function Jm(mm) {
      const xm = nm.o.has(mm) && (0, nm.m)() ? " light" : "",
        Qm = "profileEffect_candyCanes2026" === mm && (0, nm.h)() ? " from pictures" : "";
      return (0, cm.d)(`${mm}${xm}${Qm}`)
    }

    function Am(mm) {
      return {
        index: mm,
        look: Jm(Pm[mm][0]),
        asTile: !1
      }
    }

    function Zm() {
      return null === Ym.gameBridge.untilState("players") ? Ym.gameBridge.latest("players") : null
    }

    function km(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zm();
      if ("all" === mm || Ym.gameBridge.latest("connectedGame").replay) return Pm.map((mm => {
        let [xm] = mm;
        return xm
      }));
      if (null === xm) return [];
      const Qm = new Set;
      for (const Om of xm.ids) {
        var am, Xm;
        Qm.add(null === (am = xm.byId[Om]) || void 0 === am || null === (Xm = am.cosmetics) || void 0 === Xm ? void 0 : Xm.profileEffect)
      }
      return Pm.flatMap((mm => {
        let [xm] = mm;
        return Qm.has(xm) ? [xm] : []
      }))
    }

    function om(mm) {
      var xm;
      const Qm = Zm(),
        am = km(mm, Qm).filter((mm => !(0, cm.p)(Jm(mm)))),
        Xm = null === Qm ? void 0 : function(mm) {
          var xm, Qm, am;
          return null === mm.localId ? void 0 : null !== (xm = null === (Qm = mm.byId[mm.localId]) || void 0 === Qm || null === (am = Qm.cosmetics) || void 0 === am ? void 0 : am.profileEffect) && void 0 !== xm ? xm : void 0
        }(Qm),
        Om = null !== (xm = am.find((mm => mm === Xm))) && void 0 !== xm ? xm : am[0];
      return void 0 === Om ? void 0 : Pm.findIndex((mm => {
        let [xm] = mm;
        return xm === Om
      }))
    }

    function Sm() {
      for (const [mm, [xm]] of Pm.entries()) {
        const Qm = (0, cm.d)(xm),
          am = (0, cm.p)(Qm) || (0, cm.p)((0, cm.i)(xm)),
          Xm = Am(mm);
        if (Xm.look === Qm ? !am : !(0, cm.p)(Xm.look)) return Xm;
        if (!am) return {
          index: mm,
          look: Qm,
          asTile: !0
        }
      }
    }

    function Tm() {
      const [mm, xm] = (0, am.useState)(null), Qm = (0, am.useRef)((() => {})), Xm = (0, gm.k)("chat effect", (mm => {
        const am = "all" === (0, Km.k)("chatWarm") ? "all" : "present",
          Xm = (0, gm.g)(Object.values(nm.b), tm, {
            lowPriority: !0
          });
        let Om = "drew",
          Ym = null,
          bm = !1,
          Dm = !1,
          um = !1,
          Jm = !1,
          Zm = !1;
        const Tm = () => {
            var mm;
            if (Jm) return;
            Jm = !0;
            const xm = Zm ? Om : 0 === km(am).length ? "found no effect worn" : "drew in the join's waits";
            (0, Vm.F)("chat effect", xm, performance.now() - (null !== (mm = Ym) && void 0 !== mm ? mm : performance.now()))
          },
          rm = () => {
            um = !1, Tm()
          },
          dm = () => {
            const mm = om(am);
            if (void 0 !== mm) return {
              line: Am(mm),
              why: "worn"
            };
            const xm = function() {
              const mm = (0, Fm.C)(ym.e.get("menuStack"));
              return mm === em.r.CUSTOMISATION || mm === em.r.COSMETIC_SHOP || mm === em.r.SEASON_PASS
            }() ? Sm() : void 0;
            return void 0 === xm ? void 0 : {
              line: xm,
              why: "menu"
            }
          },
          sm = () => {
            void 0 !== dm() ? (um = !0, mm.whenIdle((Qm => {
              const am = dm();
              if (void 0 === am) return Qm(), void rm();
              const {
                line: Xm,
                why: Om
              } = am;
              "menu" === Om && Tm();
              const nm = Pm[Xm.index][0],
                gm = performance.now();
              xm(Xm);
              const Ym = (0, cm.r)(Xm.look);
              mm.afterFrames((() => {
                xm(null), Ym(), Qm(), Zm = !0, Jm && (0, Vm.e)(nm, performance.now() - gm, Om), sm()
              }))
            }))) : rm()
          };
        Qm.current = () => {
          !Dm || um || mm.over() || mm.paused() || sm()
        }, mm.whenShown((() => {
          um = !1, Dm = !1, xm(null), Ym ??= performance.now(), Xm.then((xm => {
            mm.over() || mm.paused() || Dm || (bm || (bm = !0, Om = "decoded" === xm ? "drew" : "drew, its pictures timed out", (0, Vm.i)(am, km("present"))), Dm = !0, Qm.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, am.useEffect)((() => Ym.gameBridge.subscribe("players", (() => {
        Qm.current()
      }))), []), (0, bm.d)("appManagerUpdated|menuStack", (() => {
        Qm.current()
      })), Xm && null !== mm ? (0, um.jsx)(rm, {
        ...mm
      }) : null
    }

    function rm(mm) {
      let {
        index: xm,
        asTile: Qm
      } = mm;
      const am = Pm[xm];
      if (void 0 === am) return null;
      const [, Om] = am;
      return (0, Xm.createPortal)((0, um.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, um.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, um.jsx)(Om, {
            className: Qm ? void 0 : "ChatMessageBackground",
            simple: !0,
            row: !Qm
          }), (0, um.jsx)("div", {
            className: "TextFromServer",
            children: (0, um.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), (0, Dm.g)())
    }
  },
  42764: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Dm,
      c: () => Pm,
      f: () => Fm,
      h: () => Jm,
      i: () => em,
      l: () => tm,
      o: () => um
    });
    var am = Qm(39728),
      Xm = Qm(5094),
      Om = Qm(5102),
      nm = Qm(13482),
      gm = Qm(1920),
      Ym = Qm(7331),
      cm = Qm(54),
      Km = Qm(63),
      ym = Qm(1375);

    function em() {
      var mm;
      return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
        children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
      })
    }

    function Fm(mm) {
      var xm;
      let {
        show: Qm
      } = mm;
      (0, gm.h)(Xm.f, (0, Xm.D)());
      const Ym = null === (xm = (0, Xm.D)()) || void 0 === xm ? void 0 : xm.menu;
      return (0, cm.useEffect)((() => {
        var mm;
        Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
      }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
        showing: Qm,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ym || void 0 === Ym ? void 0 : Ym.content
      })
    }
    const bm = new Map;

    function Vm(mm) {
      let xm = bm.get(mm);
      return xm || (xm = new Ym.b, bm.set(mm, xm)), xm
    }

    function Dm(mm) {
      let {
        placement: xm = "bottom"
      } = mm;
      const Qm = (0, cm.useRef)(null);
      return (0, cm.useLayoutEffect)((() => Vm(xm).claim(Qm.current)), [xm]), (0, ym.jsx)("div", {
        ref: Qm,
        id: `clientGameHud-${xm}`,
        style: {
          display: "contents"
        }
      })
    }

    function um(mm) {
      return (0, Ym.d)(Vm(mm))
    }

    function Pm(mm) {
      let {
        children: xm,
        placement: Qm = "bottom"
      } = mm;
      const am = um(Qm);
      return am ? (0, Km.createPortal)(xm, am) : null
    }
    const tm = new Ym.b;

    function Jm() {
      const mm = (0, Ym.d)(tm);
      return (0, ym.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === mm ? void 0 : {
          "--top-hud-floor": `${mm}px`
        },
        children: (0, ym.jsx)(Dm, {
          placement: "topCentre"
        })
      })
    }
  },
  42663: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => sm,
      h: () => Tm,
      i: () => rm,
      m: () => om,
      n: () => Sm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(5871),
      gm = Qm(5067),
      Ym = Qm(7107),
      cm = Qm(23),
      Km = Qm(2724),
      ym = Qm(32),
      em = Qm(42671),
      Fm = Qm(2762),
      bm = Qm(16),
      Vm = Qm(2659),
      Dm = Qm(1851),
      um = Qm(13638),
      Pm = Qm(2683),
      tm = Qm(1469),
      Jm = Qm(42679),
      Am = Qm(39962),
      Zm = Qm(1375);
    const km = 7e3;

    function om() {
      const {
        loadingOverlayVisible: mm,
        menuStack: xm
      } = (0, bm.s)(["loadingOverlayVisible", "menuStack"]), Qm = (0, Ym.h)(), am = (0, Am.d)();
      return mm || xm.length > 0 || Qm || am
    }

    function Sm(mm, xm, Qm) {
      const Xm = (0, am.useRef)(Qm);
      Xm.current = Qm;
      const Om = (0, am.useRef)({
        card: mm,
        ms: 0
      });
      (0, am.useEffect)((() => {
        if (xm || null === mm) return;
        Om.current.card !== mm && (Om.current = {
          card: mm,
          ms: 0
        });
        const Qm = Om.current,
          am = performance.now(),
          nm = setTimeout((() => {
            Xm.current()
          }), km - Qm.ms);
        return () => {
          clearTimeout(nm), Qm.ms += performance.now() - am
        }
      }), [xm, mm])
    }
    const Tm = (0, am.memo)((function() {
      const {
        isTouchScreen: mm
      } = (0, bm.s)(["isTouchScreen"]), xm = (0, Dm.x)();
      (0, nm.d)();
      const Qm = (0, gm.j)("showBasicMovementControls"),
        [Xm, Ym] = (0, am.useState)("movement"),
        Km = "movement" === Xm,
        ym = xm && !1 !== Qm;
      (0, am.useEffect)((() => {
        "padActions" !== Xm || ym || Ym("done")
      }), [Xm, ym]);
      const Fm = om();
      Sm("done" === Xm ? null : Xm, Fm, (() => {
        Ym("movement" === Xm && (0, Dm.k)() ? "padActions" : "done")
      }));
      const Vm = (0, em.i)() > 2,
        um = (!mm || xm) && Km && !1 !== Qm,
        Pm = "padActions" === Xm && ym,
        tm = (0, am.useRef)(null);
      (0, Jm.i)(!Vm && !Fm && um, tm), (0, Jm.i)(!Vm && !Fm && Pm);
      const Am = !Vm && um;
      return (0, am.useEffect)((() => {
        Am && !Fm && cm.k.LK("controlsTutorialShown", "movement")
      }), [Am, Fm]), Vm ? (0, Zm.jsx)(Gm, {
        showingMovementControls: !1
      }) : (0, Zm.jsxs)(Zm.Fragment, {
        children: [um ? (0, Zm.jsxs)("div", {
          ref: tm,
          className: Om()("ControlsTutorialDiv", {
            Covered: Fm
          }),
          children: [(0, Zm.jsx)(rm, {}), (0, Zm.jsx)(sm, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Zm.jsx)(sm, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Pm && (0, Zm.jsx)(dm, {
          covered: Fm
        }), (0, Zm.jsx)(Gm, {
          showingMovementControls: "done" !== Xm
        })]
      })
    }));

    function rm() {
      const mm = (0, Dm.x)();
      return (0, Zm.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Zm.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), mm && (0, Zm.jsx)(Vm.d, {
          noaAction: "forward"
        }), !mm && (0, Zm.jsxs)(Zm.Fragment, {
          children: [(0, Zm.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Zm.jsx)(Vm.d, {
              noaAction: "forward"
            })
          }), (0, Zm.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Zm.jsx)(Vm.d, {
              noaAction: "left"
            }), (0, Zm.jsx)(Vm.d, {
              noaAction: "backward"
            }), (0, Zm.jsx)(Vm.d, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function dm(mm) {
      let {
        covered: xm
      } = mm;
      const {
        t: Qm
      } = (0, tm.A)(), am = (0, gm.j)("useInventory");
      return (0, Zm.jsxs)("div", {
        className: Om()("ControlsTutorialDiv", {
          Covered: xm
        }),
        children: [(0, Zm.jsx)(sm, {
          header: Qm("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Zm.jsx)(sm, {
          header: Qm("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== am && (0, Zm.jsx)(sm, {
          header: Qm("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Zm.jsx)(sm, {
          header: Qm("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function sm(mm) {
      let {
        header: xm,
        noaAction: Qm
      } = mm;
      return (0, Zm.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Zm.jsx)("div", {
          className: "KeyHeader",
          children: xm
        }), (0, Zm.jsx)(Vm.d, {
          noaAction: Qm
        })]
      })
    }

    function Gm(mm) {
      let {
        showingMovementControls: xm
      } = mm;
      const {
        isTouchScreen: Qm
      } = (0, bm.s)(["isTouchScreen"]), Xm = (0, Dm.x)(), Om = (0, Pm.d)("OpenShop"), nm = (0, Am.d)(), [Ym, em] = (0, am.useState)(!1);
      Sm(Ym ? "shop" : null, nm, (() => {
        em(!1)
      }));
      const Vm = `SeenShopControls|${(0,Fm.h)("connectedGame",(mm=>mm.gameNameWithVariation))}`,
        tm = () => (!(0, Dm.k)() || null !== (0, um.b)("OpenShop")) && !ym.f.getItem(Vm) && Km.d.get("shopInfo") && !xm,
        Jm = Ym && !nm;
      return (0, am.useEffect)((() => {
        Jm && !ym.f.getItem(Vm) && (ym.f.setItem(Vm, !0), (0, Dm.k)() || cm.k.LK("showShopTouchTutorial"))
      }), [Jm, Vm]), (0, am.useEffect)((() => {
        const mm = cm.k.subscribe("showShopTutorial", (() => {
          tm() && em(!0)
        }));
        return () => {
          cm.k.unsubscribe(mm)
        }
      }), [xm]), (0, gm.h)("currencyAmounts", (mm => {
        if (tm()) {
          let Qm = !1;
          const am = Km.d.get("shopInfo");
          for (const Xm in am) {
            for (const Om in am[Xm].items) {
              var xm;
              const nm = am[Xm].items[Om];
              if (void 0 !== nm.currency && mm[nm.currency] && nm.cost <= mm[nm.currency].amount && (null === (xm = nm.hidden) || void 0 === xm || !xm)) {
                Qm = !0;
                break
              }
            }
            if (Qm) break
          }
          Qm && em(!0)
        }
      })), !Jm || Xm && !Om ? null : (0, Zm.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Qm && !Xm ? null : (0, Zm.jsx)(sm, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42647: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => pu
    });
    Qm(42641);
    var am = Qm(2574),
      Xm = Qm(1969),
      Om = Qm(54),
      nm = Qm(1349),
      gm = Qm.n(nm),
      Ym = Qm(42654),
      cm = Qm(1920),
      Km = Qm(2653),
      ym = Qm(1375);

    function em() {
      const mm = 2e3,
        [xm, Qm] = (0, Om.useState)(null),
        [am, Xm] = (0, Om.useState)(null),
        nm = (0, Om.useRef)(null);
      (0, cm.d)("showBottomMessage", (xm => {
        let {
          message: Qm,
          timeoutLength: am = mm,
          type: Om,
          raised: gm
        } = xm;
        Xm({
          message: Qm,
          type: Om,
          raised: gm
        }), clearTimeout(nm.current), nm.current = setTimeout((() => {
          Xm(null)
        }), am)
      })), (0, cm.d)("hideBottomMessage", (mm => {
        Xm((xm => (null === xm || void 0 === xm ? void 0 : xm.message) === mm ? null : xm))
      })), (0, cm.d)("showPermanentBottomMessage", (mm => {
        Qm(mm)
      })), (0, Om.useEffect)((() => ((0, Ym.b)((() => {
        Qm(null)
      })), () => {
        clearTimeout(nm.current)
      })), []);
      const em = am || xm;
      return em ? (0, ym.jsx)("div", {
        className: gm()("BottomScreenMessage", em.type, {
          Raised: em.raised
        }),
        children: (0, ym.jsx)(Km.b, {
          text: em.message
        })
      }) : null
    }
    var Fm = Qm(23),
      bm = Qm(2695),
      Vm = Qm(2007),
      Dm = Qm(5072);

    function um() {
      let mm;
      const xm = () => {
          clearTimeout(mm), mm = setTimeout((() => {
            bm.gameBridge.latest("connectedGame").replay || (Fm.k.LK("kickedForAfk"), bm.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Vm.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        Qm = () => {
          clearTimeout(mm)
        };
      return window.addEventListener("focus", Qm), window.addEventListener("blur", xm), () => {
        window.removeEventListener("blur", xm), window.removeEventListener("focus", Qm), clearTimeout(mm)
      }
    }
    var Pm = Qm(42663),
      tm = Qm(16),
      Jm = Qm(5067),
      Am = Qm(32),
      Zm = Qm(1469);
    const km = "SeenSurvivalTouchArm";

    function om() {
      return (0, ym.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, ym.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const Sm = (0, Om.memo)((function() {
      const {
        t: mm
      } = (0, Zm.A)(), xm = (0, Pm.m)(), [Qm, am] = (0, Om.useState)((() => !Am.f.getItem(km))), Xm = (0, Om.useRef)(0);
      if ((0, Om.useEffect)((() => {
          if (!Qm || xm) return;
          Am.f.setItem(km, !0);
          const mm = performance.now(),
            Om = setTimeout((() => {
              am(!1)
            }), 9e3 - Xm.current);
          return () => {
            clearTimeout(Om), Xm.current += performance.now() - mm
          }
        }), [Qm, xm]), !Qm) return null;
      const nm = [
        ["Stick", mm("controls:touchCardMove")],
        ["Swipe", mm("controls:touchCardLook")],
        ["Hold", mm("controls:touchCardBreak")],
        ["Jump", mm("controls:touchCardJump")]
      ];
      return (0, ym.jsx)("div", {
        className: gm()("TouchControlsCard", {
          Covered: xm
        }),
        children: nm.map((mm => {
          let [xm, Qm] = mm;
          return (0, ym.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, ym.jsxs)("div", {
              className: gm()("TouchCardPicture", xm),
              children: [(0, ym.jsx)("div", {
                className: "TouchCardMark"
              }), (0, ym.jsx)(om, {})]
            }), (0, ym.jsx)("div", {
              children: Qm
            })]
          }, xm)
        }))
      })
    }));
    var Tm = Qm(5871),
      rm = Qm(2403),
      dm = Qm(4877);

    function sm() {
      var mm;
      const xm = null === (mm = document.querySelector(".JoystickZone")) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
      return xm && xm.width > 0 ? xm : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const Gm = (0, Om.memo)((function() {
        const {
          t: mm
        } = (0, Zm.A)(), xm = (0, Pm.m)();
        (0, Tm.d)();
        const [Qm, am] = (0, Om.useState)((() => Am.f.getItem(km) ? null : "move")), Xm = (0, Om.useRef)({
          step: Qm,
          covered: xm
        });
        Xm.current = {
          step: Qm,
          covered: xm
        };
        const nm = null !== Qm;
        (0, Om.useEffect)((() => {
          if (nm) return (0, dm.e)()
        }), [nm]), (0, Om.useEffect)((() => {
          if (!nm) return;
          const mm = new Map,
            xm = new Map,
            Qm = Qm => {
              if (Xm.current.covered) return;
              const Om = sm();
              for (const cm of Array.from(Qm.changedTouches)) {
                const Qm = (nm = Om, gm = cm.clientX, Ym = cm.clientY, gm >= nm.left && gm <= nm.right && Ym >= nm.top && Ym <= nm.bottom);
                xm.set(cm.identifier, {
                  x: cm.clientX,
                  onStick: Qm
                }), "break" !== Xm.current.step || Qm || mm.set(cm.identifier, setTimeout((() => {
                  am("done")
                }), 700))
              }
              var nm, gm, Ym
            },
            Om = mm => {
              for (const Qm of Array.from(mm.changedTouches)) {
                const mm = xm.get(Qm.identifier);
                void 0 === mm || Xm.current.covered || ("move" === Xm.current.step && mm.onStick ? am("look") : "look" === Xm.current.step && !mm.onStick && Math.abs(Qm.clientX - mm.x) > 30 && am("break"))
              }
            },
            gm = Qm => {
              for (const am of Array.from(Qm.changedTouches)) clearTimeout(mm.get(am.identifier)), mm.delete(am.identifier), xm.delete(am.identifier)
            };
          return document.addEventListener("touchstart", Qm, {
            passive: !0
          }), document.addEventListener("touchmove", Om, {
            passive: !0
          }), document.addEventListener("touchend", gm, {
            passive: !0
          }), document.addEventListener("touchcancel", gm, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", Qm), document.removeEventListener("touchmove", Om), document.removeEventListener("touchend", gm), document.removeEventListener("touchcancel", gm);
            for (const xm of mm.values()) clearTimeout(xm)
          }
        }), [nm]), (0, Om.useEffect)((() => {
          nm && !xm && Am.f.setItem(km, !0)
        }), [nm, xm]);
        const [, Ym] = (0, Om.useState)(0);
        if ((0, Om.useEffect)((() => {
            if ("move" !== Qm) return;
            const mm = setInterval((() => {
              Ym((mm => mm + 1))
            }), 500);
            return () => {
              clearInterval(mm)
            }
          }), [Qm]), (0, Om.useEffect)((() => {
            if ("done" !== Qm) return;
            const mm = setTimeout((() => {
              am(null)
            }), 2500);
            return () => {
              clearTimeout(mm)
            }
          }), [Qm]), null === Qm) return null;
        const cm = {
            move: mm("controls:touchCoachMove"),
            look: mm("controls:touchCoachLook"),
            break: mm("controls:touchCoachBreak"),
            done: mm("controls:touchCoachDone")
          } [Qm],
          Km = "move" === Qm ? function() {
            var mm;
            const xm = null === (mm = document.querySelector(".JoystickBase")) || void 0 === mm ? void 0 : mm.getBoundingClientRect(),
              Qm = xm && xm.width > 0 ? xm : sm();
            return {
              left: Qm.right + 4 * (0, rm.getRemInPx)(),
              top: Qm.top + Qm.height / 2
            }
          }() : null;
        return (0, ym.jsxs)("div", {
          className: gm()("TouchControlsCoach", `Step-${Qm}`, {
            Covered: xm
          }),
          children: ["done" !== Qm && (0, ym.jsxs)("div", {
            className: "TouchCoachTarget",
            style: Km ? {
              left: Km.left,
              top: Km.top
            } : void 0,
            children: ["move" !== Qm && (0, ym.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, ym.jsx)(om, {})]
          }), (0, ym.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== Qm && (0, ym.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(Qm) + 1, "/3"
              ]
            }), cm]
          })]
        })
      })),
      fm = (0, Om.memo)((function() {
        const mm = (0, Jm.j)("survivalOnboarding"),
          {
            isTouchScreen: xm
          } = (0, tm.s)(["isTouchScreen"]);
        return mm ? (0, ym.jsxs)(ym.Fragment, {
          children: [xm && "coach" === mm.touch && (0, ym.jsx)(Gm, {}), xm && "card" === mm.touch && (0, ym.jsx)(Sm, {})]
        }) : null
      }));
    var hm = Qm(2873);

    function Um(mm) {
      let {
        goals: xm
      } = mm;
      const {
        t: Qm
      } = (0, Zm.A)(), {
        steps: am,
        current: Xm
      } = xm, Om = am.filter((mm => mm.done)).length, nm = am[Xm];
      return (0, ym.jsxs)("div", {
        className: gm()("StarterGoalsCard", {
          AllDone: void 0 === nm
        }),
        children: [(0, ym.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, ym.jsx)("span", {
            children: Qm("classicGame:starterGoalsTitle")
          }), (0, ym.jsxs)("span", {
            children: [Om, "/", am.length]
          })]
        }), nm && (0, ym.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, ym.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, ym.jsx)(hm.d, {
              itemName: nm.icon,
              amount: 0
            })
          }), (0, ym.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, ym.jsx)("div", {
              children: Qm(nm.textKey)
            }), (0, ym.jsx)("div", {
              className: "StarterGoalsHint",
              children: Qm(nm.hintKey)
            })]
          })]
        }, nm.textKey)]
      })
    }
    var Nm = Qm(1835);
    const wm = (0, Om.memo)((function() {
      return (0, Tm.d)(), (0, ym.jsx)(Im, {})
    }));
    class Im extends Om.Component {
      constructor(mm) {
        super(mm), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = Fm.k.subscribe("TopRightHelper", (mm => {
          this.showQueue.push(mm), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        Fm.k.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(mm, xm) {
        this.justShowed && (this.justShowed = !1, this.setState({
          currState: "slideIn"
        }), this.slideOutTimeout = setTimeout((() => {
          this.setState({
            currState: "slideOut"
          })
        }), 1e3 * ((this.currMessage.duration || 8) - 1)), this.hidingMessageTimeout = setTimeout((() => {
          this.showQueue.shift(), this.currMessage = null, this.setState({
            showQueue: this.showQueue,
            currState: null
          })
        }), 1e3 * (this.currMessage.duration || 8)))
      }
      render() {
        let mm, xm, Qm, am, Xm, Om = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, mm = "slideIn") : "slideOut" === this.state.currState ? mm = "slideOut" : null === this.currMessage && (Om = !1), this.currMessage) {
          const Om = this.currMessage.color || "rgb(102, 102, 102)";
          xm = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === mm ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, Qm = {
            backgroundColor: Om
          }, am = {
            animation: "2s " + ("slideOut" === mm ? "CloseNotification" : "ExpandNotification")
          }, Xm = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === mm ? "textDisappear" : "textAppear")
          }
        }
        return Om ? (0, ym.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...xm
          },
          children: [(0, ym.jsx)("div", {
            className: "LeftSide",
            style: Qm,
            children: (0, ym.jsx)(Nm.d, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, ym.jsx)("div", {
            className: "RightSide",
            style: am,
            children: (0, ym.jsx)("div", {
              className: "HelperText",
              style: Xm,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var Em = Qm(4813),
      Bm = Qm(11022),
      pm = Qm(2961),
      lm = Qm(13651),
      Mm = Qm(7107),
      im = Qm(135),
      Wm = Qm(454),
      jm = Qm(2877),
      qm = Qm(2762);
    const zm = -2;
    var Lm = Qm(39743),
      Cm = Qm(1851);
    const Rm = (mm, xm) => (null === mm || void 0 === mm ? void 0 : mm.idx) === xm ? mm.amount : null,
      Hm = (mm, xm) => {
        let Qm = mm,
          am = !1;
        for (const Xm of xm) null !== Xm && (am = !0, Qm > 0 && (Qm -= Xm));
        return {
          displayedAmt: Qm,
          shown: !am || Qm > 0
        }
      };
    const mx = mm => {
      let {
        idx: xm
      } = mm;
      return (0, Cm.x)() ? null : (0, ym.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: xm < 9 ? xm + 1 : 0
      })
    };

    function xx(mm) {
      let {
        idx: xm,
        draggedInfo: Qm,
        specialItemInfo: am,
        craftFlyHoldbackInfo: Xm,
        ...Om
      } = mm;
      const nm = xm === zm ? am : null;
      return (0, ym.jsx)(Qx, {
        idx: xm,
        draggedHeld: Rm(Qm, xm),
        specialHeld: Rm(am, xm),
        craftHeld: Rm(Xm, xm),
        specialName: null === nm || void 0 === nm ? void 0 : nm.name,
        specialAmount: null === nm || void 0 === nm ? void 0 : nm.amount,
        specialAttributes: null === nm || void 0 === nm ? void 0 : nm.attributes,
        ...Om
      })
    }
    const Qx = (0, Om.memo)((function(mm) {
      var xm, Qm, am;
      let {
        idx: Xm,
        setHovered: Om,
        pointerDown: nm,
        pointerUp: Ym,
        draggedHeld: cm,
        specialHeld: Km,
        craftHeld: em,
        specialName: Fm,
        specialAmount: Vm,
        specialAttributes: Dm,
        defaultIconB64: um = null,
        variation: Pm,
        isSelected: tm = !1,
        hotbarHighlighted: Jm = !1,
        hoverDisabled: Am = !1,
        showNumber: Zm = !1,
        showNewDot: km = !1
      } = mm;
      const om = (0, qm.h)("inventory", (mm => Xm === zm ? null : (0, Lm.h)(mm, Xm)));
      let Sm, Tm, rm, dm;
      if (Xm === zm) void 0 !== Fm && (Sm = Fm, rm = Vm, dm = Dm);
      else if (om) {
        var sm;
        Sm = om.name, Tm = om.icon, rm = null !== (sm = om.amount) && void 0 !== sm ? sm : 0, dm = om.attributes
      }
      const Gm = null === (xm = dm) || void 0 === xm || null === (Qm = xm.customAttributes) || void 0 === Qm ? void 0 : Qm.enchantmentTier,
        fm = (0, jm.k)(dm),
        {
          displayedAmt: Um,
          shown: Nm
        } = Hm(rm, [cm, Km, em]),
        wm = Sm && Nm,
        Im = void 0 !== Pm && function(mm, xm) {
          const {
            enchantable: Qm,
            salvageable: am
          } = bm.gameBridge.latest("stationItems");
          return "Enchanting Table" === mm ? !0 === Qm[xm] : "Salvaging Table" === mm && !0 === am[xm]
        }(Pm, Sm);
      return (0, ym.jsxs)("div", {
        className: gm()("InvenItem", {
          Highlighted: wm && Im,
          Selected: tm,
          HotbarHighlighted: Jm,
          HoverDisabled: Am
        }),
        onPointerEnter: () => {
          null === Om || void 0 === Om || Om(!0)
        },
        onPointerLeave: () => {
          null === Om || void 0 === Om || Om(!1)
        },
        onPointerDown: nm,
        onPointerUp: Ym,
        "data-inven-idx": Xm,
        children: [wm && (0, ym.jsx)(hm.d, {
          itemName: null !== (am = Tm) && void 0 !== am ? am : Sm,
          amount: Um,
          enchantmentTier: Gm,
          bar: fm
        }), wm && km && (0, ym.jsx)("div", {
          className: "InvenItemNewDot"
        }), Zm && (0, ym.jsx)(mx, {
          idx: Xm
        }), um && !wm && (0, ym.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${um})`
          }
        })]
      })
    }));
    var ax = Qm(13448),
      Xx = Qm(42688);

    function Ox(mm) {
      var xm, Qm, am, Xm;
      let {
        slotIdx: nm
      } = mm;
      const Ym = (0, qm.h)("hotbar", (mm => {
          var xm;
          return null !== (xm = mm.items[nm]) && void 0 !== xm ? xm : null
        })),
        em = (0, qm.h)("hotbar", (mm => mm.ammo)),
        Fm = (0, Jm.g)("maxAuraLevel"),
        bm = (0, Mm.h)(),
        Vm = (0, Em.d)(),
        Dm = (0, Om.useMemo)((() => {
          if (Ym) {
            var mm, xm, Qm, am;
            const gm = Ym.displayName,
              cm = [],
              Km = Array.isArray(gm) ? gm : [gm],
              ym = {
                fontStyle: null !== (mm = Ym.attributes.customAttributes) && void 0 !== mm && mm.author ? "italic" : "normal"
              };
            for (const mm of Km) mm.str ? cm.push(mm) : cm.push({
              str: mm,
              style: ym
            });
            if (null !== (xm = Ym.attributes.customAttributes) && void 0 !== xm && xm.enchantments) {
              cm.push(" ");
              const mm = Object.entries(Ym.attributes.customAttributes.enchantments).sort(((mm, xm) => xm[1] - mm[1])),
                xm = Ym.attributes.customAttributes.enchantmentData;
              for (const [Qm, am] of mm) {
                var Xm, Om;
                const mm = null !== (Xm = null === xm || void 0 === xm || null === (Om = xm[Qm]) || void 0 === Om ? void 0 : Om.icon) && void 0 !== Xm ? Xm : `${Qm} Enchantment`;
                var nm;
                if (am < 4)
                  for (let xm = 0; xm < am; xm++) cm.push({
                    icon: mm,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else cm.push({
                  icon: mm,
                  style: {
                    fontSize: "1.5em"
                  }
                }), cm.push(null !== (nm = (0, im.w)(am)) && void 0 !== nm ? nm : am.toString())
              }
            }
            return {
              displayName: cm,
              enchantmentTier: null !== (Qm = null === (am = Ym.attributes.customAttributes) || void 0 === am ? void 0 : am.enchantmentTier) && void 0 !== Qm ? Qm : null
            }
          }
          return {
            displayName: null,
            enchantmentTier: null
          }
        }), [null === Ym || void 0 === Ym ? void 0 : Ym.name, nm, null === Ym || void 0 === Ym ? void 0 : Ym.instance, null === Ym || void 0 === Ym ? void 0 : Ym.displayName]),
        {
          displayName: um,
          enchantmentTier: Pm
        } = Dm,
        [tm, Am] = (0, Om.useState)(null);
      (0, Om.useEffect)((() => {
        var mm;
        if (void 0 !== (null === Ym || void 0 === Ym || null === (mm = Ym.attributes.customAttributes) || void 0 === mm ? void 0 : mm.shotsLeft)) return;
        const xm = setTimeout((() => {
          Am(Dm)
        }), 2e3);
        return () => {
          clearTimeout(xm)
        }
      }), [Dm]);
      const Zm = null === Ym || void 0 === Ym || null === (xm = Ym.attributes.customAttributes) || void 0 === xm ? void 0 : xm.shotsLeft,
        km = void 0 === Zm ? null : (0, ym.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${Zm}|${Ym.requiresAmmo?`${em}x${Ym.clipSize}`:Ym.clipSize}`
        }),
        om = (0, ax.o)();
      (0, cm.d)(Xx.e, Vm);
      const Sm = Ym && null !== (Qm = null === (am = (0, Xx.m)()) || void 0 === am ? void 0 : am(Ym)) && void 0 !== Qm ? Qm : null;
      return (0, ym.jsx)(ym.Fragment, {
        children: Dm === tm || !Ym || om.showing || bm ? null : (0, ym.jsxs)("div", {
          className: gm()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === Fm,
            Enchanted: null !== Pm
          }),
          style: {
            "--enchantmentColour": null !== (Xm = im.Y[Pm]) && void 0 !== Xm ? Xm : im.Y.None,
            "--duration": Pm ? (0, im.V)(Pm) + "s" : void 0
          },
          children: [Sm, null === Sm && Pm && (0, ym.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, ym.jsx)(Km.b, {
              text: um
            }), km]
          }), null === Sm && (0, ym.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, ym.jsx)(Km.b, {
              text: um
            }), km]
          })]
        })
      })
    }
    let nx = 0;

    function gx() {
      return nx += 1, nx
    }

    function Yx(mm, xm) {
      let Qm = 0;
      for (const am of mm) "ingredient" !== am.kind && am.ZY === xm && (Qm += am.amount);
      return Qm > 0 ? {
        idx: xm,
        amount: Qm
      } : null
    }

    function vx(mm) {
      var xm, Qm;
      let {
        anim: am,
        onComplete: Xm
      } = mm;
      const nm = null !== (xm = am.delayMs) && void 0 !== xm ? xm : 0,
        Ym = null !== (Qm = am.durationMs) && void 0 !== Qm ? Qm : 350,
        [cm, Km] = (0, Om.useState)(am.from),
        [em, Fm] = (0, Om.useState)(0 === nm),
        [bm, Vm] = (0, Om.useState)(!1),
        Dm = (0, Om.useRef)(!1);
      return (0, Om.useEffect)((() => {
        let mm, xm;
        const Qm = () => {
            Dm.current = !0, Fm(!0), mm = requestAnimationFrame((() => {
              xm = requestAnimationFrame((() => {
                Km({
                  x: am.to.x,
                  y: am.to.y
                }), Vm(!0)
              }))
            }))
          },
          Om = Dm.current ? 0 : nm;
        let gm;
        Om > 0 ? gm = setTimeout(Qm, Om) : Qm();
        const cm = setTimeout((() => {
          Xm(am.id)
        }), Om + Ym + 50);
        return () => {
          clearTimeout(gm), cancelAnimationFrame(mm), cancelAnimationFrame(xm), clearTimeout(cm)
        }
      }), [am.id, am.to.x, am.to.y, Xm, nm, Ym]), (0, ym.jsx)("div", {
        className: gm()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === am.kind,
          Waiting: !em,
          Arrived: bm
        }),
        style: {
          left: cm.x,
          top: cm.y,
          "--fly-duration": `${Ym}ms`
        },
        children: (0, ym.jsx)(hm.d, {
          itemName: am.itemName,
          amount: am.amount
        })
      })
    }
    var cx = Qm(1351),
      Kx = Qm(1361),
      yx = Qm(447),
      ex = Qm(8405),
      Fx = Qm(8401),
      bx = Qm(5222),
      Vx = Qm(7065),
      Dx = Qm(8381),
      ux = Qm(8349),
      Px = Qm(8392);
    var tx = Qm(8362),
      Jx = Qm(1391);
    const Ax = "--touch-hotbar-moved-keys-reach";

    function Zx(mm) {
      var xm, Qm, am;
      const Xm = mm.documentElement,
        Om = Xm.classList,
        nm = null === (xm = mm.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === xm ? void 0 : xm.closest(".BottomMiddleElements"),
        gm = mm.querySelector(".EntireInventoryWrapper"),
        Ym = null === gm || void 0 === gm ? void 0 : gm.querySelector(".Inventory");
      if (!Om.contains("TouchHotbar") || !Om.contains("TouchHotbarKeysAbove") || !Dx.o.some((mm => Om.contains(mm))) || null === nm || void 0 === nm || !nm.classList.contains("TouchInventoryOpen") || !gm || !Ym || !1 !== (null === (Qm = mm.defaultView) || void 0 === Qm || null === (am = Qm.matchMedia) || void 0 === am ? void 0 : am.call(Qm, Jx.g).matches)) return void Xm.style.removeProperty(Ax);
      const cm = Xm.style.getPropertyValue(Ax);
      Xm.style.setProperty(Ax, "0px");
      const Km = Ym.getBoundingClientRect();
      if (0 === Km.width) return void("" === cm ? Xm.style.removeProperty(Ax) : Xm.style.setProperty(Ax, cm));
      const ym = Array.from(nm.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        em = ym.filter((mm => mm.hasAttribute("data-pressing"))).map((mm => {
          const xm = mm.style.transform;
          return mm.style.transform = "none", {
            key: mm,
            own: xm
          }
        })),
        Fm = ym.map(tx.f).filter((mm => null !== mm));
      for (const {
          key: bm,
          own: Vm
        }
        of em) bm.style.transform = Vm;
      Xm.style.setProperty(Ax, `${function(mm,xm,Qm){const am=mm.filter((mm=>mm.left<xm.right+Dx.e&&mm.right>xm.left-Dx.e));if(0===am.length)return 0;const Xm=Math.min(...am.map((mm=>mm.top)));return Math.max(0,Math.ceil(Qm-Xm))}(Fm,Km,gm.getBoundingClientRect().bottom)}px`)
    }
    var kx = Qm(1534),
      ox = Qm(2294),
      Sx = Qm(39790),
      Tx = Qm(39763),
      rx = Qm(5094);
    const dx = new Set(["inventory", "ironChestPasskeyInput"]);
    var sx = Qm(7234),
      Gx = Qm(2984);
    const fx = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      hx = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let Ux = null;

    function Nx() {
      var mm, xm;
      return null !== (mm = null === (xm = Ux) || void 0 === xm ? void 0 : xm.state) && void 0 !== mm ? mm : null
    }

    function wx(mm) {
      const xm = function(mm) {
          return hx.flatMap((xm => {
            if ("draggedInfo" !== xm && "specialItemInfo" !== xm) return [mm[xm]];
            const Qm = mm[xm];
            return [Qm, ...fx.map((mm => null === Qm || void 0 === Qm ? void 0 : Qm[mm]))]
          }))
        }(mm),
        Qm = null === Ux || (am = Ux.key, Xm = xm, !am.every(((mm, xm) => Object.is(mm, Xm[xm]))));
      var am, Xm;
      Ux = {
        state: mm,
        key: xm
      }, Qm && Fm.k.LK("inventoryDraggedItemUpdated", mm)
    }

    function Ix() {
      Ux = null
    }
    const Ex = (0, Om.memo)((function() {
        const [mm, xm] = (0, Om.useState)(0), Qm = (0, Jm.j)("useFullInventory"), am = (0, Jm.g)("highlightedHotbarSlots"), {
          isTouchScreen: Xm,
          deathScreenShown: nm
        } = (0, tm.s)(["isTouchScreen", "deathScreenShown"]), Ym = (0, cx.p)(), Km = null !== Ym && "inventory" !== Ym, em = (0, Gx.b)(), Fm = function(mm, xm, Qm) {
          return mm && !xm && !Qm
        }(nm, em, (0, sx.j)()), Vm = (0, Fx.k)(), Dm = Xm && "above" === Vm;
        (0, ex.c)(Xm, Vm, Qm);
        const [um, Pm] = (0, Bm.b)("changedHotbarUsingNumkeys", !0), Am = (0, qm.h)("hotbar", (mm => mm.selectedSlot)), Zm = null !== Am && void 0 !== Am ? Am : mm, km = (0, Mm.m)(), om = (0, Em.d)(), Sm = (0, Om.useRef)(Nx()), Tm = (0, cm.h)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, cm.d)("inventoryDraggedItemUpdated", (mm => {
          Sm.current = mm, om()
        })), (0, Om.useEffect)((() => {
          const mm = Nx();
          mm !== Sm.current && (Sm.current = mm, om())
        }), [om]), (0, qm.c)("hotbarScrolled", (mm => {
          null === Am && dm(mm)
        })), (0, qm.c)("hotbarSlotRequested", (mm => {
          rm(mm), Pm(!1)
        })), (0, qm.c)("numberKeyPressed", (() => {
          Pm(!1)
        })), (0, qm.c)("hotbarDropRequested", (mm => {
          if (km) return;
          const xm = bm.gameBridge.latest("hotbar").items[Zm];
          if (xm) {
            var Qm;
            const am = mm && null !== (Qm = xm.amount) && void 0 !== Qm ? Qm : 1;
            bm.gameBridge.send("removeInventoryItem", {
              slot: Zm,
              amount: am,
              drop: !0
            })
          }
        }));
        const rm = mm => {
            bm.gameBridge.send("selectHotbarSlot", mm), xm(mm)
          },
          dm = mm => {
            km || rm((Zm + mm + yx.f) % yx.f)
          };
        let sm, Gm = null,
          fm = null,
          hm = mm => mm => {},
          Um = mm => xm => {
            km || rm(mm)
          },
          Nm = mm => mm => {},
          wm = [];
        if (em) {
          var Im;
          const mm = Sm.current;
          if (null === mm || void 0 === mm || !mm.setHovered) return (0, ym.jsx)("div", {
            className: gm()("HotBarContainer", {
              Touch: Xm,
              KeysAbove: Dm
            }),
            children: (0, ym.jsx)("div", {
              className: "HotBar"
            })
          });
          Gm = mm.draggedInfo, fm = mm.specialItemInfo, hm = mm.setHovered, Um = mm.pointerDown, Nm = mm.pointerUp, sm = mm.variation, wm = null !== (Im = mm.craftFlyAnims) && void 0 !== Im ? Im : []
        }
        return (0, ym.jsxs)("div", {
          className: gm()("HotBarContainer", {
            Touch: Xm,
            PopupOpen: Xm && Km,
            KeysAbove: Dm
          }),
          children: [(0, ym.jsxs)("div", {
            className: gm()("HotBar", {
              HoverDisabled: Tm
            }),
            children: [Xm && (0, ym.jsx)(Bx, {
              useFullInventory: Qm,
              inventoryOpen: em,
              bagHidden: Fm
            }), !Xm && (0, ym.jsxs)(ym.Fragment, {
              children: [(0, ym.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, ym.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, ym.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((mm, xm) => (0, ym.jsx)(xx, {
                idx: xm,
                draggedInfo: Gm,
                specialItemInfo: fm,
                craftFlyHoldbackInfo: Yx(wm, xm),
                setHovered: hm(xm),
                pointerDown: Um(xm),
                pointerUp: Nm(xm),
                variation: sm,
                isSelected: xm === Zm,
                hotbarHighlighted: !0 === (null === am || void 0 === am ? void 0 : am.includes(xm)),
                hoverDisabled: Tm,
                showNumber: um && !Xm
              }, xm)))
            }), !Xm && (0, ym.jsxs)(ym.Fragment, {
              children: [(0, ym.jsx)("div", {
                className: "HotBarFiller"
              }), (0, ym.jsxs)("div", {
                className: gm()("HotBarBagStack", {
                  NoBag: !Qm
                }),
                children: [(0, ym.jsx)(px, {
                  holdingItem: null !== Gm
                }), (0, ym.jsx)("div", {
                  className: gm()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !Qm || Fm
                  }),
                  onPointerDown: ix,
                  children: (0, ym.jsx)(Wx, {})
                })]
              })]
            })]
          }), (0, ym.jsx)(Ox, {
            slotIdx: Zm
          })]
        })
      })),
      Bx = (0, Om.memo)((function(mm) {
        let {
          useFullInventory: xm,
          inventoryOpen: Qm,
          bagHidden: am
        } = mm;
        const Xm = (0, Jm.g)("maxAuraLevel"),
          nm = (0, Om.useRef)(null),
          Ym = (0, Mm.i)(),
          cm = (0, lm.c)() && !Ym;
        return (0, ex.e)(nm, cm, Qm),
          function(mm, xm, Qm) {
            (0, Om.useLayoutEffect)((() => {
              var xm;
              const am = null === (xm = mm.current) || void 0 === xm ? void 0 : xm.closest(".BottomMiddleElements");
              if (!am || Qm) return;
              const Xm = document.querySelector(Px.i),
                Om = document.querySelector(Px.b),
                nm = new ResizeObserver((() => {
                  bm(!1)
                }));
              let gm = "";
              const Ym = new MutationObserver((mm => {
                  const xm = (0, Px.n)(mm[0].target);
                  xm !== gm && (gm = xm, bm(!1))
                })),
                cm = new MutationObserver((() => {
                  bm(!1)
                })),
                Km = () => {
                  nm.disconnect(), Ym.disconnect(), cm.disconnect();
                  const mm = document.querySelector(Px.f);
                  mm && cm.observe(mm, {
                    childList: !0
                  });
                  const xm = document.querySelector(".JoystickZone"),
                    Qm = null === xm || void 0 === xm ? void 0 : xm.querySelector(".Joystick");
                  Qm && (gm = (0, Px.n)(Qm), Ym.observe(Qm, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const Xm of [xm, document.querySelector(".BottomRightElements"), am, am.querySelector(".HotBarGameItemsContainer"), ...(0, Dx.H)(am), ...am.querySelectorAll(Dx.k), ...document.querySelectorAll(Px.k), mm]) Xm && nm.observe(Xm)
                };
              let ym = null,
                em = !1;
              const bm = mm => {
                  em ||= mm, ym ??= requestAnimationFrame((() => {
                    ym = null, em && (em = !1, Km()), (0, ux.c)(document)
                  }))
                },
                Vm = new MutationObserver((() => {
                  bm(!0)
                }));
              Vm.observe(am, {
                childList: !0
              });
              for (const mm of (0, Dx.J)(am)) Vm.observe(mm, {
                childList: !0,
                subtree: !0
              });
              Vm.observe(Xm, {
                childList: !0,
                subtree: !0
              }), Vm.observe(Om, {
                childList: !0
              }), (0, ux.c)(document), Km();
              const Dm = () => {
                  bm(!0)
                },
                um = [(0, Fm.n)(bx.g, Dm), (0, Fm.n)(Vx.e, Dm)],
                Pm = new MutationObserver((() => {
                  bm(!1)
                }));
              return mm.current && Pm.observe(mm.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                Pm.disconnect(), null !== ym && cancelAnimationFrame(ym), nm.disconnect(), Ym.disconnect(), cm.disconnect(), Vm.disconnect();
                for (const mm of um) mm()
              }
            }), [mm, xm, Qm])
          }(nm, cm, Qm),
          function(mm, xm) {
            (0, Om.useLayoutEffect)((() => {
              if (!xm || !mm.current) return;
              const Qm = new ResizeObserver((() => {
                gm()
              }));
              let am = null;
              const Xm = () => {
                const mm = document.querySelector(".EntireInventoryWrapper .Inventory");
                return mm && mm !== am && (am = mm, Qm.observe(mm)), null !== mm
              };
              let Om = null,
                nm = 0;
              const gm = () => {
                Om ??= requestAnimationFrame((() => {
                  Om = null;
                  const mm = Xm();
                  Zx(document), !mm && ++nm < 60 && gm()
                }))
              };
              Xm(), Zx(document), gm(), Qm.observe(mm.current), window.addEventListener("resize", gm);
              const Ym = [(0, Fm.n)(bx.g, gm), (0, Fm.n)(Vx.e, gm)];
              return () => {
                Qm.disconnect(), window.removeEventListener("resize", gm);
                for (const mm of Ym) mm();
                null !== Om && cancelAnimationFrame(Om), document.documentElement.style.removeProperty(Ax)
              }
            }), [mm, xm])
          }(nm, Qm), (0, ym.jsxs)("div", {
            ref: nm,
            className: gm()("TouchInventoryKeys", {
              NoAuraBar: 0 === Xm,
              InventoryOpen: Qm
            }),
            children: [(0, ym.jsx)(px, {
              touchKey: !0
            }), (0, ym.jsx)("div", {
              className: gm()("TouchInventoryKey BagKey", {
                Hidden: !xm,
                HiddenByDeathScreen: am
              }),
              ...kx.f,
              children: (0, ym.jsx)(Wx, {
                touchKey: !0
              })
            })]
          })
      })),
      px = (0, Om.memo)((function(mm) {
        var xm, Qm;
        let {
          touchKey: am = !1,
          holdingItem: Xm = !1
        } = mm;
        const Om = (0, lm.c)(),
          nm = (0, Mm.i)(),
          Ym = (0, Sx.f)(),
          cm = am && null !== (xm = null === Ym || void 0 === Ym ? void 0 : Ym.opens) && void 0 !== xm ? xm : null;
        return (0, ym.jsx)("div", {
          className: am ? gm()("TouchInventoryKey ShopKey", {
            Hidden: !Om || nm,
            ShopKeyGlow: null !== cm
          }) : gm()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !Om
          }),
          ...am ? kx.f : {},
          children: (0, ym.jsx)(pm.d, {
            icon: (0, im.Mb)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            clickSound: Xm ? "off" : "on",
            onClick: () => {
              Xm || (null !== cm ? Fm.k.LK(Tx.m, cm) : Om && cx.d.openPage(Wm.r.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (Qm = null === Ym || void 0 === Ym ? void 0 : Ym.goldDot) && void 0 !== Qm ? Qm : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function lx(mm) {
      let {
        player: xm
      } = mm;
      return xm.some((mm => null !== mm && im.sc.includes(mm.name)))
    }

    function Mx(mm) {
      mm.creative || Am.f.getItem("LogInInventoryRedDotTutorialComplete") || (lx(mm) ? (Fm.k.LK("RedDotOpenInventoryIcon", !0), Fm.k.LK("TouchTutorialOpenInventoryIcon", !0)) : (Fm.k.LK("RedDotOpenInventoryIcon", !1), Fm.k.LK("TouchTutorialOpenInventoryIcon", !1)))
    }

    function ix() {
      (0, ox.q)(), cx.d.toggleDialog("inventory")
    }
    const Wx = (0, Om.memo)((function(mm) {
      let {
        touchKey: xm = !1
      } = mm;
      return (0, Om.useEffect)((() => {
        (0, Mm.e)() || Mx(bm.gameBridge.latest("inventory"))
      }), []), (0, qm.c)("inventory", (mm => {
        (0, Mm.e)() || Mx(mm)
      })), (0, cm.d)("appManagerUpdated|menuStack", (mm => {
        "inventory" === (0, Kx.B)(mm) && !(0, Mm.e)() && lx(bm.gameBridge.latest("inventory")) && (Am.f.setItem("LogInInventoryRedDotTutorialComplete", !0), Fm.k.LK("RedDotOpenInventoryIcon", !1), Fm.k.LK("TouchTutorialOpenInventoryIcon", !1))
      })), xm ? (0, ym.jsx)(pm.d, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          cx.d.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, ym.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: ix,
        children: (0, ym.jsx)(pm.d, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: mm => {
            ix(), mm.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var jx = Qm(6541),
      qx = Qm(1872);
    const zx = (0, qx.e)((mm => mm.PadSneakChip));

    function Lx(mm) {
      const [xm, Qm, am] = function(mm) {
        const xm = parseInt(mm.substring(1), 16),
          Qm = (xm >> 16) / 255,
          am = (xm >> 8 & 255) / 255,
          Xm = (255 & xm) / 255,
          Om = Math.max(Qm, am, Xm),
          nm = Math.min(Qm, am, Xm),
          gm = (Om + nm) / 2,
          Ym = Om - nm;
        if (0 === Ym) return [0, 0, gm];
        const cm = Ym / (1 - Math.abs(2 * gm - 1));
        let Km;
        Km = Om === Qm ? (am - Xm) / Ym % 6 : Om === am ? (Xm - Qm) / Ym + 2 : (Qm - am) / Ym + 4;
        return [(60 * Km + 360) % 360, cm, gm]
      }(mm), Xm = 0 === Qm ? 0 : Math.min(.6, Qm + .03), Om = am > .5 ? -1 : 1, nm = Cx(am + .09 * Om);
      return {
        panel: mm,
        slot: Rx(xm, Xm, nm),
        slotSelected: Rx(xm, Xm, Cx(nm + .2 * Om)),
        slotUnavailable: Rx(xm, Xm, Cx(am + -.1 * Om))
      }
    }

    function Cx(mm) {
      return Math.min(1, Math.max(0, mm))
    }

    function Rx(mm, xm, Qm) {
      const am = (1 - Math.abs(2 * Qm - 1)) * xm,
        Xm = am * (1 - Math.abs(mm / 60 % 2 - 1)),
        Om = Qm - am / 2;
      let nm;
      return nm = mm < 60 ? [am, Xm, 0] : mm < 120 ? [Xm, am, 0] : mm < 180 ? [0, am, Xm] : mm < 240 ? [0, Xm, am] : mm < 300 ? [Xm, 0, am] : [am, 0, Xm], "#" + nm.map((mm => function(mm) {
        return Math.round(255 * mm).toString(16).padStart(2, "0")
      }(mm + Om))).join("")
    }
    var Hx = Qm(5078),
      mQ = Qm(39687),
      xQ = Qm(39696);

    function QQ() {
      (0, Om.useEffect)((() => function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Qm = null,
          am = -1 / 0,
          Xm = null;
        const Om = () => {
          Xm = null;
          const Om = (0, mQ.h)((0, xQ.c)());
          Om !== Qm && (Qm = Om, am = xm(), mm(Om))
        };
        Om();
        const nm = (0, xQ.h)((() => {
          null === Xm && (Xm = setTimeout(Om, Math.max(0, am + 500 - xm())))
        }));
        return () => {
          nm(), null !== Xm && (clearTimeout(Xm), Xm = null)
        }
      }((mm => {
        bm.gameBridge.send("setServerCookie", {
          key: Hx.d,
          value: mm
        })
      }))), [])
    }
    var aQ = Qm(42694),
      XQ = Qm.n(aQ),
      OQ = Qm(7656),
      nQ = Qm(89),
      gQ = Qm(765),
      YQ = Qm(2162),
      vQ = Qm(2314),
      cQ = Qm(2674),
      KQ = Qm(2971),
      yQ = Qm(1557),
      eQ = Qm(3898),
      FQ = Qm(42701),
      bQ = Qm(4826),
      VQ = Qm(1963);

    function DQ(mm, xm) {
      for (let Qm = 0; Qm < mm.length; Qm++)
        if (mm[Qm].identifier === xm) return mm[Qm];
      return null
    }

    function uQ(mm, xm) {
      return null !== DQ(mm, xm)
    }
    var PQ = Qm(7577),
      tQ = Qm(1546);
    const JQ = ["touchstart", "touchend", "touchcancel"];
    const AQ = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = mm => {
          this.touchesDown = mm.touches.length, this.due && 0 === this.touchesDown && this.putBack()
        }
      }
      keyboardUp() {
        if (!this.saved) {
          this.saved = {
            x: window.scrollX,
            y: window.scrollY,
            viewportTop: window.visualViewport.offsetTop,
            viewportLeft: window.visualViewport.offsetLeft
          };
          for (const mm of JQ) window.addEventListener(mm, this.countTouches, {
            capture: !0,
            passive: !0
          })
        }
        this.due = !1, this.settled = !1
      }
      keyboardDown() {
        this.putBack()
      }
      keyboardSettled() {
        this.saved && (this.settled = !0, this.putBack())
      }
      putBack() {
        if (!this.saved) return;
        if (this.touchesDown > 0) return void(this.due = !0);
        this.due = !1;
        const {
          x: mm,
          y: xm,
          viewportTop: Qm,
          viewportLeft: am
        } = this.saved, Xm = window.visualViewport;
        if (window.scrollX === mm && window.scrollY === xm && Xm.offsetTop === Qm && Xm.offsetLeft === am || window.scrollTo(mm, xm), this.settled) {
          this.saved = null, this.settled = !1;
          for (const mm of JQ) window.removeEventListener(mm, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    PQ.d.onRelease((() => {
      AQ.keyboardSettled()
    }));
    var ZQ = Qm(13565),
      kQ = Qm(13558),
      oQ = Qm(1136);

    function SQ() {
      const {
        t: mm
      } = (0, Zm.A)(), [xm, Qm] = (0, Om.useState)(!1), [am, Xm] = (0, Om.useState)(0), [nm, Ym] = (0, Om.useState)(null), cm = (0, Om.useRef)(null), Km = (0, Om.useRef)(null), em = (0, ZQ.p)(), Fm = (0, ZQ.l)();
      (0, Om.useEffect)((() => {
        if (!xm) return;
        const mm = mm => {
          var xm;
          mm.target instanceof Node && null !== (xm = cm.current) && void 0 !== xm && xm.contains(mm.target) || Qm(!1)
        };
        return document.addEventListener("pointerdown", mm, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", mm, {
            capture: !0
          })
        }
      }), [xm]), (0, Om.useEffect)((() => {
        const mm = am - performance.now();
        if (!xm || mm <= 0) return;
        const Qm = setTimeout((() => {
          Xm(0)
        }), mm);
        return () => {
          clearTimeout(Qm)
        }
      }), [xm, am]), (0, Om.useLayoutEffect)((() => {
        var mm;
        const Qm = Km.current,
          am = cm.current;
        if (!xm || !Qm || !am) return void Ym(null);
        const Xm = () => {
          const mm = am.getBoundingClientRect(),
            xm = window.innerWidth - 8 - mm.left;
          Qm.style.maxWidth = `${xm>=256?xm:window.innerWidth-16}px`;
          const Xm = Math.max(8, Math.min(mm.left, window.innerWidth - 8 - Qm.offsetWidth));
          Ym({
            above: mm.bottom + Qm.offsetHeight + 8 > window.innerHeight && mm.top > window.innerHeight - mm.bottom,
            shiftPx: Xm - mm.left
          })
        };
        Xm();
        const Om = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Xm);
        null === Om || void 0 === Om || Om.observe(null !== (mm = am.closest(".Chat")) && void 0 !== mm ? mm : am);
        const nm = (0, oQ.n)(Xm);
        return () => {
          null === Om || void 0 === Om || Om.disconnect(), nm()
        }
      }), [xm]);
      const bm = am > performance.now();
      return (0, ym.jsxs)("div", {
        ref: cm,
        className: "QuickChat",
        children: [(0, ym.jsx)("button", {
          type: "button",
          className: gm()("QuickChatIconWrapper SmallTextLight", {
            Open: xm
          }),
          "aria-label": mm("touchKeys:quickChat"),
          "aria-expanded": xm,
          ...(0, VQ.e)((() => {
            Qm(!xm), Xm(kQ.h.nextClaimMs())
          }), "pointerup"),
          children: (0, ym.jsx)(Nm.d, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), xm && (0, ym.jsx)("div", {
          ref: Km,
          className: gm()("QuickChatMenu", {
            Above: null === nm || void 0 === nm ? void 0 : nm.above
          }),
          style: {
            left: (null === nm || void 0 === nm ? void 0 : nm.shiftPx) || void 0
          },
          role: "menu",
          children: em.map(((mm, xm) => (0, ym.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: gm()("QuickChatPhrase SmallTextLight", {
              Waiting: bm
            }),
            "data-replay-mask-text": void 0 !== Fm[kQ.g[xm]] || void 0,
            "aria-disabled": bm,
            ...(0, VQ.e)((() => {
              var xm;
              kQ.h.claim(performance.now()) ? (Qm(!1), null === (xm = (0, vQ.b)()) || void 0 === xm || xm.sendLine(mm)) : Xm(kQ.h.nextClaimMs())
            }), "pointerup"),
            children: (0, ym.jsx)("span", {
              className: "QuickChatPhraseText",
              children: mm
            })
          }, kQ.g[xm])))
        })]
      })
    }
    var TQ = Qm(42728),
      rQ = Qm(3474),
      dQ = Qm(5053),
      sQ = Qm(39955),
      GQ = Qm(4818);
    const fQ = "data-at-scroll-origin";
    class hQ {
      constructor(mm, xm) {
        this.list = mm, this.held = xm, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.width = null, this.columnWidth = 0, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readPosition()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }, this.lD = mm => {
          let xm = !1;
          for (const {
              target: Qm,
              contentRect: am
            }
            of mm) Qm === this.list ? (xm ||= 0 === this.width, this.width = am.width) : (xm ||= am.width < this.columnWidth && (this.atNewest || this.sliding), this.columnWidth = am.width);
          xm && !this.held() && (this.stopSlide(), this.list.scrollTo({
            top: 0,
            behavior: "instant"
          }), this.readPosition())
        }, mm.toggleAttribute(fQ, !0)
      }
      scroll() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(mm, !1)
      }
      dispose() {
        this.stopSlide()
      }
      stopSlide() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1
      }
      readPosition() {
        const {
          scrollTop: mm
        } = this.list;
        this.atNewest = mm > -1, this.list.toggleAttribute(fQ, 0 === mm)
      }
      slide(mm, xm) {
        this.held() || (mm && this.readPosition(), this.sliding ? this.lineDuringSlide ||= !xm : this.atNewest || (this.sliding = !0, this.slidingOn = xm, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(mm) {
        this.stopSlide(), this.slidingOn && !this.lineDuringSlide || this.slide(mm, !0)
      }
    }
    var UQ = Qm(39947);
    const NQ = Qm(42736),
      wQ = ["enter", "t", "/"];

    function IQ() {
      var mm, xm;
      (0, KQ.b)();
      const Qm = null !== (mm = null === (xm = (0, qx.d)()) || void 0 === xm ? void 0 : xm.getBoundButton("keyboardChannel")) && void 0 !== mm ? mm : null;
      return Qm ? (0, ym.jsx)(cQ.b, {
        className: "ChatInputChannelGlyph",
        glyph: Qm
      }) : null
    }

    function EQ() {
      const {
        t: mm
      } = (0, Zm.A)(), {
        isTouchScreen: xm,
        isChatFoldedByPostMatch: Qm,
        isUiHiddenByPostMatch: am,
        isUiHiddenByCamera: Xm
      } = (0, tm.s)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), nm = (0, UQ.c)("experimentalNewHud"), Ym = nm && xm && !am && !Qm, em = (0, Gx.b)(), Fm = xm && em, Vm = (0, Cm.x)(), [um, Pm] = (0, Om.useState)(!1), Jm = (0, Om.useRef)(um), Am = (0, Om.useRef)(um), km = mm => {
        Am.current = mm, Pm(mm)
      }, om = (0, Om.useRef)(null), Sm = (0, GQ.e)(om), {
        messages: Tm,
        reportedPlayers: dm,
        channel: sm
      } = (0, eQ.i)(), Gm = (0, Om.useRef)(0), fm = (0, Om.useRef)(""), hm = (0, Om.useRef)(null);
      var Um;
      Um = hm, (0, Om.useEffect)((() => {
        if (!(0, nQ.isIOS)()) return;
        const mm = Um.current;
        let xm = null;
        const Qm = Qm => {
            const am = Qm.changedTouches[0];
            xm = "none" === getComputedStyle(mm).pointerEvents ? {
              id: am.identifier,
              y: am.clientY
            } : null
          },
          am = Qm => {
            const am = xm,
              Xm = am && DQ(Qm.changedTouches, am.id);
            Xm && (Qm.preventDefault(), mm.scrollBy({
              top: am.y - Xm.clientY,
              behavior: "instant"
            }), am.y = Xm.clientY)
          };
        return mm.addEventListener("touchstart", Qm, {
          passive: !0
        }), mm.addEventListener("touchmove", am, {
          passive: !1
        }), () => {
          mm.removeEventListener("touchstart", Qm), mm.removeEventListener("touchmove", am)
        }
      }), [Um]);
      const [wm, Im] = (0, Om.useState)(!1), [Em, Bm] = (0, Om.useState)(!1), pm = (0, Om.useRef)(wm), lm = (0, Om.useRef)(null), Mm = (0, Om.useRef)(!1), Wm = (0, Om.useRef)(null), jm = (0, Om.useRef)(null), qm = (0, Om.useRef)(null), zm = (0, Om.useRef)(null), Lm = (0, Om.useRef)(Qx);
      Lm.current = Qx;
      const Rm = (0, Dm.h)();

      function Hm() {
        km(!0), zm.current.style.display = "flex", (0, nQ.isIOS)() && qm.current.focus()
      }

      function mx() {
        Jm.current = !1, km(!1), qm.current.blur()
      }

      function xx(mm) {
        pm.current = mm, Im(mm)
      }

      function Qx() {
        const mm = qm.current.value;
        qm.current.value = "", ax(mm)
      }

      function ax(mm) {
        (0, eQ.h)(mm), (0, TQ.g)(), Gm.current = 0, xx(!1)
      }

      function Xx(mm, xm) {
        0 === Gm.current && (fm.current = qm.current.value);
        const Qm = (0, eQ.g)(Gm.current + mm, xm);
        Gm.current = Qm.stepsBack, qm.current.value = 0 === Qm.stepsBack ? fm.current : Qm.text, setTimeout((() => {
          qm.current && qm.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function Ox() {
        var mm;
        let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (mm = Wm.current) || void 0 === mm || mm.scroll(xm)
      }
      return (0, OQ.e)(!0, um, "ChatComponent", !0), (0, sQ.b)("ChatOpen", um), (0, Om.useEffect)((() => ((0, TQ.p)(um), () => {
          (0, TQ.p)(!1)
        })), [um]), (0, rQ.r)(), (0, cm.d)("appManagerUpdated|menuStack", (() => {
          (0, YQ.v)() && km(!1)
        })), (0, Om.useEffect)((() => {
          qm.current.addEventListener("blur", (mm => {
            if (null === qm.current) return;
            Array.from(document.querySelectorAll(":hover")).some((mm => mm.classList.contains("ChatInputChannel") || mm.classList.contains("ChatMsgSelectWrapper"))) || ((0, nQ.isMobile)() && Jm.current && "" !== qm.current.value && Lm.current(), km(!1))
          }));
          const mm = mm => {
            om.current.contains(mm.target) || (0, vQ.j)(mm.target) || km(!1)
          };
          document.addEventListener("touchstart", mm, {
            capture: !0
          });
          const xm = mm => {
            (0, bQ.g)(mm.target) && (Jm.current = !1, km(!1))
          };
          document.addEventListener("mousedown", xm, {
            capture: !0
          });
          const Qm = () => {
              clearTimeout(lm.current), xx(!0)
            },
            am = () => {
              clearTimeout(lm.current), lm.current = setTimeout((() => {
                xx(!1), Ox()
              }), 4e3)
            },
            Xm = mm => {
              mm.preventDefault()
            },
            Om = () => {
              (0, nQ.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", Xm, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", Xm, {
                capture: !0
              })), document.pointerLockElement ? (Am.current && km(!1), Bm(!0), Mm.current = !1, pm.current && xx(!1), Ox()) : Bm(!1)
            },
            nm = new hQ(hm.current, (() => pm.current));
          Wm.current = nm, hm.current.addEventListener("scroll", nm.onScroll, {
            passive: !0
          }), hm.current.addEventListener("scrollend", nm.onScrollEnd, {
            passive: !0
          }), hm.current.addEventListener("pointermove", (mm => {
            "touch" === mm.pointerType || Mm.current || document.pointerLockElement || (Mm.current = !0, clearTimeout(lm.current))
          })), hm.current.addEventListener("pointerleave", (mm => {
            "touch" !== mm.pointerType && (Mm.current = !1, pm.current && am())
          })), hm.current.addEventListener("pointerdown", (mm => {
            "touch" === mm.pointerType || document.pointerLockElement || (Mm.current = !0, Qm())
          })), hm.current.addEventListener("wheel", (mm => {
            document.pointerLockElement || mm.deltaY >= 0 && Math.abs(hm.current.scrollTop) < 1 || (Qm(), Mm.current || (lm.current = setTimeout((() => {
              xx(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), hm.current.addEventListener("touchstart", Qm), hm.current.addEventListener("touchend", am), hm.current.addEventListener("touchcancel", am), document.addEventListener("pointerlockchange", Om);
          const gm = mm => {
            if (Rm.shown && (Jm.current || ! function(mm) {
                if ((0, rm.isTypingInInput)()) return !0;
                const xm = document.activeElement;
                return (xm instanceof HTMLButtonElement || "button" === (null === xm || void 0 === xm ? void 0 : xm.getAttribute("role"))) && ["Enter", " "].includes(mm.key)
              }(mm)) && !(0, dQ.h)(cx.d.stack()) && !bm.gameBridge.latest("connectedGame").replay)
              if (Jm.current || !(0, YQ.v)()) {
                if (Jm.current) {
                  if ((0, yQ.e)(mm)) return void mm.stopPropagation();
                  if ("ArrowUp" === mm.code || "ArrowDown" === mm.code) return Xx("ArrowUp" === mm.code ? 1 : -1, !1), void mm.stopPropagation();
                  if ("Tab" === mm.code) return eQ.b.selectNextChannel(), mm.stopPropagation(), void mm.preventDefault();
                  if (mm.ctrlKey && BQ.includes(NQ[mm.keyCode])) return mm.preventDefault(), void mm.stopPropagation()
                }
                if ([...wQ, "esc"].includes(XQ()(mm)))
                  if ("esc" !== XQ()(mm)) {
                    if (!Jm.current || "/" !== XQ()(mm)) {
                      if ("t" === XQ()(mm)) {
                        if (Jm.current) return void mm.stopPropagation();
                        mm.preventDefault()
                      }
                      Jm.current && "" !== qm.current.value && Lm.current(), mm.repeat || (Jm.current || "/" === XQ()(mm) && (qm.current.value = "/", mm.preventDefault()), km(!Jm.current))
                    }
                  } else Jm.current && (km(!1), mm.stopPropagation());
                else Jm.current && mm.stopPropagation()
              } else wQ.includes(XQ()(mm)) && !(0, YQ.H)() && (mm.preventDefault(), mm.stopPropagation(), (0, YQ.h)(mm))
          };
          document.addEventListener("keydown", gm, {
            capture: !0
          });
          const Ym = hm.current;
          let cm = !1;
          const Km = new ResizeObserver((() => {
              cm && (cm = !1, Ox(!0))
            })),
            ym = () => {
              cm = !0, Km.unobserve(Ym), Km.observe(Ym)
            };
          jm.current = ym;
          const em = new ResizeObserver(nm.lD);
          em.observe(Ym), em.observe(om.current.parentElement);
          const Fm = new MutationObserver(ym);
          return Fm.observe(Ym, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", gm, {
              capture: !0
            }), document.removeEventListener("touchstart", mm, {
              capture: !0
            }), document.removeEventListener("mousedown", xm, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", Om), document.removeEventListener("wheel", Xm, {
              capture: !0
            }), jm.current = null, nm.dispose(), Wm.current = null, Fm.disconnect(), Km.disconnect(), em.disconnect(), clearTimeout(lm.current)
          }
        }), []), (0, vQ.q)(qm, {
          open: () => {
            km(!0)
          },
          close: () => {
            mx()
          },
          submit: () => {
            "" !== qm.current.value && Qx(), mx()
          },
          stepHistory: () => {
            Xx(1, !0)
          },
          sendLine: mm => {
            ax(mm), mx()
          },
          selectNextChannel: () => {
            eQ.b.selectNextChannel()
          }
        }), (0, Om.useEffect)((() => ((0, TQ.t)(Hm), () => {
          (0, TQ.t)(null)
        })), []), (0, Om.useEffect)((() => {
          var mm;
          (Jm.current = um, qm.current) && (um ? (Gm.current = 0, qm.current.focus()) : (qm.current.blur(), null === (mm = jm.current) || void 0 === mm || mm.call(jm)))
        }), [um]),
        function(mm, xm) {
          (0, Om.useLayoutEffect)((() => {
            if (!xm) return;
            PQ.d.hold(), AQ.keyboardUp();
            const Qm = mm.current.closest(".InGameHeaderAndChat"),
              am = (0, tQ.b)((mm => {
                let {
                  top: xm,
                  height: am
                } = mm;
                Qm.style.setProperty("--keyboard-top", `${xm+am}px`)
              }));
            return () => {
              am(), Qm.style.removeProperty("--keyboard-top"), PQ.d.release(), AQ.keyboardDown()
            }
          }), [mm, xm])
        }(om, um && xm), (0, ym.jsx)(ym.Fragment, {
          children: (0, ym.jsxs)("div", {
            ref: om,
            className: gm()("Chat", {
              Chatting: um,
              OverTouchInventory: Fm && !um,
              ClosedOverPostMatch: am && !um,
              MinTouchText: nm && xm
            }),
            "data-camera-keeper": um && (Xm || Sm) ? "" : void 0,
            children: [(0, ym.jsx)("div", {
              ref: hm,
              className: gm()("ChatMessages", {
                HideScrollbar: !wm && !um,
                NoScrolling: !(0, nQ.isMobile)() && Em,
                LinesLimited: nm && xm && !um
              }),
              children: (0, ym.jsx)(FQ.d, {
                messages: Tm,
                reportedPlayers: dm,
                linesLimited: nm && xm
              })
            }), (xm || Qm) && !Ym && !um && !Fm && (0, ym.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, ym.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": mm("general:chat"),
                ...(0, VQ.e)(Hm, "pointerup"),
                children: (0, ym.jsx)(Nm.d, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), xm && !nm && (0, ym.jsx)(SQ, {})]
            }), (0, ym.jsxs)("div", {
              ref: zm,
              className: "ChatInputWrapper",
              style: {
                display: "" + (um ? "flex" : "none")
              },
              children: [sm && (0, ym.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: sm.elementBgColor
                },
                onClick: mm => {
                  eQ.b.selectNextChannel(), qm.current.focus()
                },
                children: (0, ym.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, ym.jsx)(Km.b, {
                    text: sm.elementContent
                  })
                })
              }), sm && Vm && (0, ym.jsx)(IQ, {}), (0, ym.jsx)("input", {
                className: "ChatInput",
                maxLength: im.vc,
                ref: qm,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": mm("general:chat"),
                placeholder: sm ? `${sm.channelName} Chat${"touchOnly"===(0,gQ.c)()||Vm?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const BQ = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var pQ = Qm(5031),
      lQ = Qm(5038),
      MQ = Qm(42745),
      iQ = Qm(8336);
    const WQ = "AtFloatingSpot",
      jQ = "--floating-stick-size";

    function qQ(mm, xm, Qm, am) {
      mm.style.display = "";
      const Xm = mm.offsetWidth,
        Om = mm.offsetHeight,
        nm = Math.min(Math.max((xm.left + xm.right) / 2 - Xm / 2, 8), window.innerWidth - 8 - Xm);
      let gm = xm.top - Qm - Om;
      const Ym = [...am].sort(((mm, xm) => xm.top - mm.top));
      for (const cm of Ym) nm < cm.right && nm + Xm > cm.left && gm < cm.bottom && gm + Om > cm.top && (gm = cm.top - 8 - Om);
      return gm < 8 ? (mm.style.display = "none", null) : (mm.style.transform = `translate(${nm-xm.left}px, ${gm-xm.top}px)`, {
        left: nm,
        top: gm,
        right: nm + Xm,
        bottom: gm + Om
      })
    }

    function zQ(mm) {
      const xm = [];
      for (const Qm of document.querySelectorAll(mm)) {
        const mm = Qm.getBoundingClientRect();
        mm.width > 0 && "visible" === getComputedStyle(Qm).visibility && xm.push(mm)
      }
      return xm
    }

    function LQ(mm, xm) {
      return mm.clientX >= xm.left - 8 && mm.clientX <= xm.right + 8 && mm.clientY >= xm.top - 8 && mm.clientY <= xm.bottom + 8
    }
    var CQ = Qm(13700);
    const RQ = 1e3;
    class HQ {
      constructor(mm) {
        this.deps = mm, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(mm) {
        mm && "armed" === this.phase ? this.setPhase("ready") : mm || "ready" !== this.phase || this.setPhase("armed")
      }
      lift() {
        return "ready" !== this.phase ? (this.cancel(), !1) : (this.setPhase("locked"), !0)
      }
      cancel() {
        "idle" !== this.phase && this.setPhase("idle")
      }
      suspend() {
        this.suspendArming(), this.cancel()
      }
      suspendArming() {
        this.suspended = !0, "locked" !== this.phase && this.cancel()
      }
      startTouch() {
        this.suspended = !1, this.cancel()
      }
      hold(mm, xm) {
        this.suspended || (this.offered ? xm || this.setPhase("idle") : mm && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), RQ)) : mm || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(mm) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const xm = this.phase;
        this.phase = mm, this.deps.onPhase(mm, xm)
      }
    }
    const ma = 25 * Math.PI / 180,
      xa = 45 * Math.PI / 180;
    class Qa extends HQ {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(mm, xm, Qm) {
        this.speed = Qm;
        const am = Math.hypot(mm, xm),
          Xm = am > 0 ? Math.acos(Math.min(1, -xm / am)) : Math.PI;
        this.hold(am >= .8 && Xm <= ma, am >= .5 && Xm <= xa)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var aa = Qm(5145);

    function Xa(mm) {
      return mm.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const Oa = (0, Om.forwardRef)((function(mm, xm) {
      let {
        className: Qm
      } = mm;
      const am = "round" === (0, aa.wb)().hudShape;
      return (0, ym.jsx)("svg", {
        className: Qm,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, ym.jsx)("rect", {
          ref: xm,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: am ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var na = Qm(1582);

    function ga(mm, xm) {
      const Qm = (0, Om.useRef)(xm);
      Qm.current = xm;
      const am = (0, Om.useRef)(mm);
      am.current = mm, (0, Om.useEffect)((() => {
        if (!mm) return;
        const xm = mm => {
            Qm.current(mm)
          },
          am = () => {
            "hidden" === document.visibilityState && xm({
              cause: "hidden"
            })
          },
          Xm = () => {
            xm({
              cause: "blur"
            })
          };
        let Om = window.innerWidth;
        const nm = () => {
            const mm = window.innerWidth !== Om;
            Om = window.innerWidth, xm({
              cause: "resize",
              widthChanged: mm
            })
          },
          gm = (0, na.u)((mm => {
            let {
              keepsMovement: Qm
            } = mm;
            xm({
              cause: "unlock",
              keepsMovement: Qm
            })
          }));
        return document.addEventListener("visibilitychange", am), window.addEventListener("blur", Xm), window.addEventListener("resize", nm), () => {
          gm(), document.removeEventListener("visibilitychange", am), window.removeEventListener("blur", Xm), window.removeEventListener("resize", nm)
        }
      }), [mm]), (0, qm.c)("localPlayerAliveSet", (() => {
        am.current && Qm.current({
          cause: "aliveSet"
        })
      }))
    }

    function Ya(mm, xm) {
      const Qm = (0, Om.useRef)(null),
        am = (0, Om.useRef)(xm);
      return am.current = xm, (0, Om.useEffect)((() => {
        if (!mm) return;
        const {
          create: xm,
          elementRef: Xm,
          ringRef: Om,
          classPrefix: nm
        } = am.current, gm = {
          charging: `${nm}Charging`,
          armed: `${nm}Armed`,
          ready: `${nm}Ready`,
          locked: `${nm}Locked`
        };
        let Ym = null;
        const cm = xm({
          onPhase: (mm, xm) => {
            const Qm = Xm.current;
            if (null !== Qm) {
              for (const [xm, am] of Object.entries(gm)) Qm.classList.toggle(am, xm === mm);
              if ("charging" === mm) Ym = Xa(Om.current);
              else if ("idle" === mm) {
                var nm;
                null === (nm = Ym) || void 0 === nm || nm.cancel(), Ym = null
              }
              var cm, Km;
              if ("armed" === mm && "charging" === xm && am.current.onArmed(), "ready" === mm && CQ.f.play("lockReady"), "locked" === mm) CQ.f.play("lockLocked"), null === (cm = (Km = am.current).onLocked) || void 0 === cm || cm.call(Km);
              "locked" === xm && am.current.onUnlocked()
            }
          }
        });
        return Qm.current = cm, () => {
          cm.cancel(), Qm.current = null
        }
      }), [mm]), ga(mm, (mm => {
        const xm = Qm.current;
        if (null === xm) return;
        const {
          keptBehindMovementPanels: Xm,
          resizeEnds: Om
        } = am.current;
        "unlock" === mm.cause && mm.keepsMovement && Xm || "resize" === mm.cause && !(Om && mm.widthChanged) ? xm.suspendArming() : xm.suspend()
      })), Qm
    }
    const va = "data-joystick-tap";

    function ca(mm) {
      var xm, Qm;
      const am = null === (xm = (Qm = mm).closest) || void 0 === xm ? void 0 : xm.call(Qm, `[${va}]`);
      return am instanceof HTMLElement ? am : null
    }
    class Ka {
      constructor() {
        this.tap = null
      }
      get landed() {
        const mm = this.tap;
        return mm && {
          identifier: mm.id,
          clientX: mm.x,
          clientY: mm.y
        }
      }
      land(mm, xm) {
        null === this.tap && (this.tap = {
          key: mm,
          id: xm.identifier,
          x: xm.clientX,
          y: xm.clientY
        }, (0, kx.j)(mm, !0))
      }
      slidFrom(mm) {
        const xm = this.tap,
          Qm = xm ? mm.find((mm => mm.identifier === xm.id)) : void 0;
        if (!Qm || Math.hypot(Qm.clientX - xm.x, Qm.clientY - xm.y) <= 12) return null;
        const am = this.landed;
        return this.end(!1), am
      }
      end(mm) {
        const xm = this.tap;
        xm && (this.tap = null, (0, kx.j)(xm.key, !1), mm && xm.key.click())
      }
    }
    var ya = Qm(5220);

    function ea(mm, xm, Qm) {
      const am = function(mm, xm, Qm) {
        const am = Qm.map((Qm => ({
            left: Math.max(0, Qm.left),
            top: Math.max(0, Qm.top),
            right: Math.min(mm, Qm.right),
            bottom: Math.min(xm, Qm.bottom)
          }))).filter((mm => mm.right > mm.left && mm.bottom > mm.top)),
          Xm = [...new Set([0, xm, ...am.flatMap((mm => [mm.top, mm.bottom]))])].sort(((mm, xm) => mm - xm)),
          Om = [];
        for (let nm = 0; nm < Xm.length - 1; nm++) {
          const xm = Xm[nm],
            Qm = Xm[nm + 1],
            gm = am.filter((mm => mm.top <= xm && mm.bottom >= Qm)).map((mm => [mm.left, mm.right])).sort(((mm, xm) => mm[0] - xm[0]));
          let Ym = 0;
          for (const [mm, am] of gm) mm > Ym && Om.push({
            left: Ym,
            top: xm,
            right: mm,
            bottom: Qm
          }), Ym = Math.max(Ym, am);
          Ym < mm && Om.push({
            left: Ym,
            top: xm,
            right: mm,
            bottom: Qm
          })
        }
        return Om
      }(mm, xm, Qm);
      if (0 === am.length) return 'path("M0 0Z")';
      if (1 === am.length && 0 === am[0].left && 0 === am[0].top && am[0].right === mm && am[0].bottom === xm) return "";
      const Xm = mm => Math.round(10 * mm) / 10;
      return `path("${am.map((mm=>`M${Xm(mm.left)} ${Xm(mm.top)}H${Xm(mm.right)}V${Xm(mm.bottom)}H${Xm(mm.left)}Z`)).join("")}")`
    }

    function Fa(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const Xm = [],
        Om = 2 * Qm / am;
      for (let nm = 0; nm < am; nm++) {
        const am = xm - Qm + nm * Om,
          gm = am + Om,
          Ym = Math.min(Math.max(xm, am), gm) - xm,
          cm = Math.sqrt(Math.max(0, Qm * Qm - Ym * Ym));
        Xm.push({
          left: mm - cm,
          top: am,
          right: mm + cm,
          bottom: gm
        })
      }
      return Xm
    }
    var ba = Qm(8356);

    function Va(mm) {
      const xm = mm.getBoundingClientRect(),
        Qm = {
          left: xm.left,
          top: xm.top,
          right: xm.right,
          bottom: xm.bottom
        },
        am = (0, MQ.h)(mm);
      if (am.whole) return [Qm];
      const Xm = function(mm) {
          const xm = mm.right - mm.left,
            Qm = mm.bottom - mm.top,
            am = Math.min(xm, Qm) / 2,
            Xm = (mm.left + mm.right) / 2,
            Om = (mm.top + mm.bottom) / 2;
          return xm >= Qm ? [{
            left: mm.left + am,
            top: mm.top,
            right: mm.right - am,
            bottom: mm.bottom
          }, ...Fa(mm.left + am, Om, am), ...Fa(mm.right - am, Om, am)] : [{
            left: mm.left,
            top: mm.top + am,
            right: mm.right,
            bottom: mm.bottom - am
          }, ...Fa(Xm, mm.top + am, am), ...Fa(Xm, mm.bottom - am, am)]
        }(Qm),
        Om = am.keyBox;
      if (Om) {
        const mm = (Qm.left + Qm.right) / 2,
          xm = (Qm.top + Qm.bottom) / 2;
        Xm.push({
          left: mm - Om.width / 2,
          top: xm - Om.height / 2,
          right: mm + Om.width / 2,
          bottom: xm + Om.height / 2
        })
      }
      return Xm
    }

    function Da(mm) {
      const xm = mm.getBoundingClientRect();
      return 0 === xm.width && 0 === xm.height || "visible" !== getComputedStyle(mm).visibility ? [] : [(0, ba.p)(xm, 44)]
    }

    function ua(mm, xm) {
      (0, Om.useEffect)((() => {
        const Qm = mm.current;
        if (!xm || !Qm) return;
        const am = () => {
          const mm = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            xm = mm.find((mm => mm.classList.contains("TouchInteractHit")));
          xm !== Xm && (Xm && Om.unobserve(Xm), Xm = xm, xm && Om.observe(xm));
          const am = Array.from(document.querySelectorAll(bx.c)),
            nm = [...mm.flatMap((mm => Va(mm))), ...am.flatMap(Da)],
            gm = function(mm, xm) {
              const Qm = xm.map((xm => ({
                left: xm.left - mm.left,
                top: xm.top - mm.top,
                right: xm.right - mm.left,
                bottom: xm.bottom - mm.top
              })));
              return ea(Math.ceil(mm.width), Math.ceil(mm.height), Qm)
            }(Qm.getBoundingClientRect(), nm);
          Qm.style.clipPath !== gm && (Qm.style.clipPath = gm)
        };
        let Xm;
        const Om = new ResizeObserver((() => {
          am()
        }));
        am(), Om.observe(Qm);
        const nm = Qm.closest(".InGameUi"),
          gm = new MutationObserver(am);
        nm && gm.observe(nm, {
          attributes: !0,
          attributeFilter: ["class", bQ.f]
        });
        const Ym = [(0, Fm.n)(Vx.e, am), (0, Fm.n)(bx.x, am), (0, Fm.n)(bx.g, am)];
        return () => {
          Om.disconnect(), gm.disconnect();
          for (const mm of Ym) mm();
          Qm.style.clipPath = ""
        }
      }), [mm, xm])
    }
    var Pa = Qm(7547);

    function ta(mm) {
      let {
        onMove: xm,
        mode: Qm,
        speedCurve: am,
        autorun: Xm = !1,
        keys: nm
      } = mm;
      const gm = (0, Om.useRef)(null),
        Ym = (0, Om.useRef)(null),
        cm = (0, Om.useRef)(null),
        Km = (0, Om.useRef)(null),
        em = (0, Om.useRef)(null),
        Vm = (0, Om.useRef)(null),
        Dm = (0, Om.useRef)(null),
        um = (0, Om.useRef)(new Ka).current,
        Pm = (0, Om.useRef)(null),
        Jm = (0, Om.useRef)(null),
        Am = (0, Om.useRef)(null),
        km = (0, Om.useRef)(!1),
        om = (0, Om.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: Sm
        } = (0, Zm.A)(),
        Tm = (0, Pa.u)(Qm),
        rm = (0, tm.s)(["notchSize"]).notchSize,
        dm = rm.left,
        sm = (0, Om.useRef)(16),
        Gm = (0, ya.c)(),
        [fm, hm, Um] = "pinned" === Qm ? (0, aa.v)("joystick") : (0, aa.Q)(Gm.hudElements, "joystick"),
        wm = "pinned" === Qm ? null : Gm.hudSafe,
        Im = Math.max(Pa.r, Pa.s * Um);
      ua(Ym, "pinned" !== Qm);
      const Em = function(mm, xm, Qm, am, Xm) {
        const nm = (0, Om.useRef)(null),
          gm = () => {
            clearInterval(nm.current), nm.current = null
          },
          Ym = Ya(mm, {
            create: mm => new Qa(mm),
            elementRef: xm,
            ringRef: Qm,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: Xm,
            onLocked: () => {
              nm.current = setInterval((() => {
                bm.gameBridge.lookup("dropAhead", null) && (CQ.f.play("autorunLedgeStop"), Ym.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              gm(), am()
            }
          });
        return (0, Om.useEffect)((() => gm), []), Ym
      }(Xm, cm, Pm, (() => {
        zm(), qm()
      }), (() => {
        Bm(), null === Am.current && Em.current.suspend()
      }));

      function Bm() {
        const mm = cm.current.getBoundingClientRect();
        Am.current = qQ(Jm.current, mm, 80, zQ(`.TouchInventoryKey, .TouchSprintKey, ${bx.c}`)), km.current = null !== Am.current && LQ(om.current, Am.current)
      }

      function pm() {
        const {
          innerWidth: mm,
          innerHeight: xm
        } = window, Qm = (0, bx.Q)(wm, mm, xm, (0, bx.X)(rm, mm, xm), sm.current);
        return {
          left: Qm[3],
          bottom: Qm[2]
        }
      }

      function lm() {
        const {
          innerWidth: mm,
          innerHeight: xm
        } = window, Qm = pm(), am = dm * mm / 100 + Qm.left, Xm = gm.current.offsetHeight || xm, Om = ((0, Jx.k)(mm, xm) ? Pa.j : Pa.i) + Qm.bottom;
        return {
          x: Math.min(mm - Im, Math.max(Im, am + Pa.n + fm * mm)),
          y: Math.min(Xm - Im, Math.max(Im, Xm - Om + hm * Xm))
        }
      }

      function Mm(mm) {
        cm.current.style.transform = `translate(${mm.x-Im}px, ${mm.y-Im}px)`
      }

      function im(mm) {
        const xm = cm.current;
        xm.classList.add("Resting"), xm.classList.remove("AutorunHome"), xm.classList.toggle("Returning", mm), xm.style.display = "fixed_hidden" === Qm ? "none" : "block", Mm(lm())
      }

      function Wm() {
        var mm;
        if (null !== (mm = Em.current) && void 0 !== mm && mm.locked) {
          const mm = cm.current;
          mm.classList.remove("Resting", "Returning"), mm.classList.add("AutorunHome"), mm.style.display = "block", Mm(lm())
        } else im(!1)
      }
      const jm = (0, Om.useRef)({
        rehomeFixed: Wm,
        release: Lm
      });

      function qm() {
        Tm ? im("fixed_shown" === Qm) : "floating" === Qm && (cm.current.style.display = "none"), xm({
          x: 0,
          y: 0
        })
      }

      function zm() {
        Vm.current = null, Dm.current = null, em.current = null, cm.current.classList.remove("Held"), Km.current.style.transform = "translate(-50%, -50%)"
      }

      function Lm(mm) {
        zm();
        const Qm = Em.current;
        mm && null !== Qm && void 0 !== Qm && Qm.lift() ? xm({
          x: 0,
          y: -Qm.lockedSpeed
        }) : (null === Qm || void 0 === Qm || Qm.cancel(), qm())
      }

      function Cm(mm) {
        var xm;
        if (Vm.current = mm.identifier, Dm.current = {
            identifier: mm.identifier,
            clientX: mm.clientX,
            clientY: mm.clientY
          }, null === (xm = Em.current) || void 0 === xm || xm.startTouch(), cm.current.classList.add("Held"), cm.current.classList.remove(WQ), "pinned" === Qm) {
          const mm = cm.current.getBoundingClientRect();
          em.current = {
            x: mm.left + mm.width / 2,
            y: mm.top + mm.height / 2
          }
        } else {
          em.current = {
            x: mm.clientX,
            y: mm.clientY
          }, cm.current.classList.remove("Resting", "Returning", "AutorunHome"), cm.current.style.display = "block";
          const xm = gm.current.getBoundingClientRect();
          Mm({
            x: mm.clientX - xm.left,
            y: mm.clientY - xm.top
          }), Xm && (om.current = {
            clientX: mm.clientX,
            clientY: mm.clientY
          }, Bm())
        }
      }

      function Rm(mm) {
        const Qm = um.slidFrom(Array.from(mm.touches));
        Qm && null === Vm.current && Cm(Qm);
        const Xm = Array.from(mm.touches).find((mm => mm.identifier === Vm.current));
        if (null === em.current || null === Vm.current || (0, yx.F)(Xm)) return;
        const Om = Em.current,
          nm = Xm.clientX - em.current.x,
          gm = Xm.clientY - em.current.y,
          Ym = Math.hypot(nm, gm),
          cm = Ym > 0 ? Math.min(1, Im / Ym) : 0,
          ym = nm * cm,
          Fm = gm * cm,
          bm = Math.hypot(ym, Fm) / Im,
          Dm = am && bm > 0 ? am(bm) / bm : 1;
        Km.current.style.transform = `translate(calc(-50% + ${ym}px), calc(-50% + ${Fm}px))`;
        const Pm = ym / Im,
          tm = Fm / Im;
        if (xm({
            x: Pm * Dm,
            y: tm * Dm
          }), null !== Om && null !== Am.current) {
          Om.move(Pm, tm, bm * Dm), om.current = {
            clientX: Xm.clientX,
            clientY: Xm.clientY
          };
          const mm = km.current;
          km.current = LQ(Xm, Am.current), km.current !== mm && Om.target(km.current)
        }
      }
      return jm.current = {
          rehomeFixed: Wm,
          release: Lm
        }, (0, Om.useLayoutEffect)((() => {
          if (!Tm) return;
          const mm = () => {
            sm.current = (0, bx.bb)(document)
          };
          mm(), null === Vm.current && jm.current.rehomeFixed();
          const xm = () => {
              mm(), null === Vm.current && jm.current.rehomeFixed()
            },
            Qm = new ResizeObserver(xm);
          Qm.observe(gm.current);
          const am = (0, Fm.n)(bx.g, xm),
            Xm = cm.current;
          return () => {
            Qm.disconnect(), am(), Xm.classList.remove("Resting", "Returning", "AutorunHome"), null === Vm.current && (Xm.style.display = "", Xm.style.transform = "")
          }
        }), [Tm, Qm, rm, fm, hm, Im, wm]),
        function(mm, xm, Qm) {
          (0, Om.useLayoutEffect)((() => {
            const am = mm.current;
            if (am.classList.toggle(WQ, "floating" === xm && "" === am.style.display), "floating" !== xm) return;
            const Xm = document.documentElement.style;
            return Xm.setProperty(jQ, 2 * Qm + "px"), () => {
              Xm.removeProperty(jQ)
            }
          }), [mm, xm, Qm])
        }(cm, Qm, Im), (0, Om.useEffect)((() => {
          const mm = (mm, xm) => {
              if (null === xm) return null;
              const Qm = DQ(mm.changedTouches, xm.identifier),
                am = "touchstart" === mm.type && null !== Qm && (Qm.clientX !== xm.clientX || Qm.clientY !== xm.clientY);
              return uQ(mm.touches, xm.identifier) && !am ? null : {
                lifted: "touchend" === mm.type && null !== Qm
              }
            },
            xm = xm => {
              const Qm = mm(xm, Dm.current);
              Qm && jm.current.release(Qm.lifted);
              const am = mm(xm, um.landed);
              am && um.end(am.lifted)
            },
            Qm = () => {
              null !== Vm.current && jm.current.release(!1), um.end(!1)
            },
            am = () => {
              "hidden" === document.visibilityState && Qm()
            };
          document.addEventListener("touchstart", xm, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", xm, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", xm, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", xm, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", Qm), document.addEventListener("visibilitychange", am);
          const Xm = (0, na.u)((mm => {
            let {
              keepsMovement: xm
            } = mm;
            xm || Qm()
          }));
          return () => {
            Xm(), document.removeEventListener("touchstart", xm, {
              capture: !0
            }), document.removeEventListener("touchmove", xm, {
              capture: !0
            }), document.removeEventListener("touchend", xm, {
              capture: !0
            }), document.removeEventListener("touchcancel", xm, {
              capture: !0
            }), window.removeEventListener("blur", Qm), document.removeEventListener("visibilitychange", am)
          }
        }), []), (0, Om.useEffect)((() => {
          const mm = gm.current,
            xm = mm => {
              mm.preventDefault()
            };
          return mm.addEventListener("touchstart", xm, {
            passive: !1
          }), () => {
            mm.removeEventListener("touchstart", xm)
          }
        }), []), (0, ym.jsxs)("div", {
          ref: gm,
          className: "JoystickZone",
          style: Tm && (fm > 0 || Um > 1 || pm().left > 0) ? {
            width: `max(35vw, calc(${dm+100*fm}vw + ${pm().left+Pa.n+Im+24}px))`
          } : void 0,
          onTouchStart: function(mm) {
            const xm = Array.from(mm.changedTouches).filter((mm => {
              var xm;
              return null === (xm = gm.current) || void 0 === xm ? void 0 : xm.contains(mm.target)
            }));
            for (const am of xm) {
              const mm = ca(am.target);
              mm && um.land(mm, am)
            }
            const Qm = xm.find((mm => null === ca(mm.target)));
            Qm && null === Vm.current && (Cm(Qm), Rm(mm))
          },
          onTouchMove: Rm,
          children: [(0, ym.jsx)("div", {
            ref: Ym,
            className: "JoystickTouchLayer"
          }), (0, ym.jsxs)("div", {
            ref: cm,
            className: "Joystick",
            style: {
              width: 2 * Im + "px",
              height: 2 * Im + "px",
              transform: "pinned" === Qm ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, ym.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * Im + "px",
                height: 2 * Im + "px"
              }
            }), Xm && (0, ym.jsxs)(ym.Fragment, {
              children: [(0, ym.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, ym.jsx)("circle", {
                  ref: Pm,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, ym.jsxs)("div", {
                ref: Jm,
                className: "AutorunTarget",
                children: [(0, ym.jsx)(Nm.d, {
                  name: "lock"
                }), Sm("settingsMenu:autoRun")]
              })]
            }), (0, ym.jsx)("div", {
              ref: Km,
              className: "JoystickKnob",
              style: {
                width: `${Im}px`,
                height: `${Im}px`
              }
            })]
          }), nm]
        })
    }
    const Ja = .35,
      Aa = .22;

    function Za(mm) {
      if (mm < .1) return 0;
      if (mm < Ja) {
        const xm = (mm - .1) / (Ja - .1);
        return .06 + .16 * xm * xm
      }
      return mm < .85 ? Aa + .78 * (mm - Ja) / .5 : 1
    }
    var ka = Qm(42751);
    class oa extends HQ {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(mm, xm) {
        this.start = {
          x: mm,
          y: xm
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(mm, xm, Qm) {
        const am = Math.hypot(mm - this.start.x, xm - this.start.y) <= 12;
        this.moved ||= !am;
        const Xm = null !== Qm && xm < this.start.y - 12 && LQ({
          clientX: mm,
          clientY: xm
        }, Qm);
        this.hold(!this.moved, am || Xm)
      }
    }
    var Sa = Qm(42756);

    function Ta(mm, xm) {
      return null === xm ? null : DQ(mm.nativeEvent.changedTouches, xm.id)
    }

    function ra(mm) {
      let {
        lockable: xm
      } = mm;
      const {
        t: Qm
      } = (0, Zm.A)(), am = (0, Om.useRef)(!1);
      (0, ka.t)(pQ.q.Jump, am);
      const Xm = (0, Om.useRef)(null),
        nm = (0, Om.useRef)(null),
        gm = (0, Om.useRef)(null),
        Ym = (0, Om.useRef)(null),
        cm = (0, Om.useRef)(null),
        Km = (0, Om.useRef)(null),
        em = (0, Om.useRef)(!1),
        Fm = (mm, xm) => {
          am.current = mm, (0, lQ.s)(pQ.q.Jump, mm, xm)
        },
        bm = function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          am.current && (Xm.current && (0, kx.j)(Xm.current, !1), Fm(!1, mm))
        },
        Vm = Ya(xm, {
          create: mm => new oa(mm),
          elementRef: Xm,
          ringRef: nm,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const mm = Xm.current.getBoundingClientRect(),
              xm = gm.current.parentElement,
              Qm = xm.getBoundingClientRect(),
              am = {
                left: Qm.left + xm.clientLeft,
                top: Qm.top + xm.clientTop,
                right: Qm.right - xm.clientLeft,
                bottom: Qm.bottom - xm.clientTop
              };
            if (cm.current = qQ(gm.current, am, 16, zQ(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${bx.c}`)), null === cm.current) return void Vm.current.suspend();
            const Om = cm.current;
            Km.current = {
              left: Math.min(mm.left, Om.left),
              top: Om.top,
              right: Math.max(mm.right, Om.right),
              bottom: mm.bottom
            }, em.current = null !== Ym.current && LQ({
              clientX: Ym.current.x,
              clientY: Ym.current.y
            }, Om)
          },
          onUnlocked: () => {
            null === Ym.current && bm()
          }
        }),
        Dm = mm => {
          var xm;
          Ym.current = null, null === (xm = Vm.current) || void 0 === xm || xm.cancel(), bm(mm)
        },
        um = (0, Sa.e)((() => {
          Dm()
        })),
        Pm = mm => {
          const xm = Ym.current;
          var Qm;
          return null === xm ? null !== (Qm = Vm.current) && void 0 !== Qm && Qm.locked ? null : "lifted" : Ta(mm, xm) ? "lifted" : uQ(mm.nativeEvent.touches, xm.id) ? null : "dropped"
        };
      return (0, ym.jsxs)(ka.e, {
        ref: Xm,
        slot: ka.h.Jump,
        className: "JumpKey",
        onTouchStart: mm => {
          um.onTouchStart(mm), (0, kx.j)(mm.currentTarget, !0), null === Ym.current || uQ(mm.nativeEvent.touches, Ym.current.id) || Dm();
          const xm = mm.changedTouches[0];
          var Qm;
          null === Ym.current && xm && (Ym.current = {
            id: xm.identifier,
            x: xm.clientX,
            y: xm.clientY
          }, null === (Qm = Vm.current) || void 0 === Qm || Qm.press(xm.clientX, xm.clientY));
          am.current || Fm(!0, mm.nativeEvent)
        },
        onTouchMove: mm => {
          const xm = Ym.current,
            Qm = Ta(mm, xm);
          if (!Qm) return;
          const am = Vm.current;
          if (null === am || void 0 === am || am.move(Qm.clientX, Qm.clientY, Km.current), null !== am && void 0 !== am && am.offered) {
            const mm = LQ(Qm, cm.current);
            mm !== em.current && (em.current = mm, am.target(mm))
          }
          xm.x = Qm.clientX, xm.y = Qm.clientY
        },
        onTouchEnd: mm => {
          var xm;
          um.onTouchEnd(mm);
          const Qm = Pm(mm);
          null !== Qm && ("dropped" !== Qm ? (Ym.current = null, null !== (xm = Vm.current) && void 0 !== xm && xm.lift() ? (0, kx.j)(mm.currentTarget, !1) : bm(mm.nativeEvent)) : Dm(mm.nativeEvent))
        },
        onTouchCancel: mm => {
          um.onTouchCancel(mm), null !== Pm(mm) && Dm(mm.nativeEvent)
        },
        children: [(0, ym.jsx)(Nm.d, {
          name: "arrow-up-from-line"
        }), xm && (0, ym.jsxs)(ym.Fragment, {
          children: [(0, ym.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, ym.jsx)(Nm.d, {
              name: "lock"
            })
          }), (0, ym.jsx)(Oa, {
            ref: nm,
            className: "JumpLockRing"
          }), (0, ym.jsxs)("div", {
            ref: gm,
            className: "JumpLockTarget",
            children: [(0, ym.jsx)(Nm.d, {
              name: "lock"
            }), Qm("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var da = Qm(2286);

    function sa(mm) {
      let {
        hidden: xm
      } = mm;
      const {
        t: Qm
      } = (0, Zm.A)(), am = (0, Jm.j)("useInventory"), Xm = (0, Om.useRef)(null), nm = (0, Om.useRef)(null), gm = (0, Om.useRef)(null), Ym = () => {
        var mm;
        const xm = gm.current;
        null !== xm && (gm.current = null, clearTimeout(xm.timer), xm.ring.cancel(), xm.stopWatching(), null === (mm = Xm.current) || void 0 === mm || mm.classList.remove("DropKeyCharging"))
      }, cm = () => {
        Ym(), Xm.current && (0, kx.j)(Xm.current, !1)
      }, Km = mm => {
        null !== gm.current && gm.current.pointerId !== mm.pointerId || cm()
      };
      (0, qm.c)("hotbarSlotRequested", Ym), (0, qm.c)("hotbarScrolled", Ym);
      const em = !1 !== am;
      ga(em, cm), (0, Om.useEffect)((() => {
        !xm && em || cm()
      }), [xm, em]), (0, Om.useEffect)((() => Ym), []);
      const Fm = (0, Sa.e)(cm, {
        pressesOnPointerDown: !0
      });
      return em ? (0, ym.jsxs)(ka.e, {
        ref: Xm,
        slot: ka.h.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": Qm("touchKeys:drop"),
        ...Fm,
        onPointerDown: mm => {
          (0, kx.j)(mm.currentTarget, !0), "touch" !== mm.pointerType && (0, da.e)(mm.currentTarget, mm.pointerId), Ym();
          const xm = mm.nativeEvent;
          if (!(0, lQ.d)(pQ.q.Drop, xm)) return;
          mm.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: Qm
          } = xm, am = mm => {
            mm.pointerId !== Qm && cm()
          };
          window.addEventListener("pointerdown", am, {
            capture: !0
          });
          let Xm = () => {};
          if (null === bm.gameBridge.untilState("hotbar")) {
            const mm = bm.gameBridge.latest("hotbar").selectedSlot;
            Xm = bm.gameBridge.subscribe("hotbar", (xm => {
              xm.selectedSlot !== mm && cm()
            }))
          }
          const {
            isTrusted: Om
          } = xm;
          gm.current = {
            pointerId: Qm,
            ring: Xa(nm.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", am, {
                capture: !0
              }), Xm()
            },
            timer: setTimeout((() => {
              Ym(), (0, lQ.d)(pQ.q.DropStack, {
                isTrusted: Om,
                timeStamp: performance.now()
              }) && CQ.f.play("lockLocked")
            }), RQ)
          }
        },
        onPointerUp: Km,
        onPointerCancel: Km,
        onPointerMove: mm => {
          null !== gm.current && (gm.current.pointerId !== mm.pointerId || LQ(mm, mm.currentTarget.getBoundingClientRect()) || cm())
        },
        children: [(0, ym.jsx)(Nm.d, {
          name: "hand-holding-box"
        }), (0, ym.jsx)(Oa, {
          ref: nm,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var Ga = Qm(13691);

    function fa(mm) {
      let {
        atHome: xm
      } = mm;
      const {
        t: Qm
      } = (0, Zm.A)(), am = (0, Ga.k)((0, Jm.j)("runningSpeed"), (0, Jm.j)("walkingSpeed")), Xm = (0, aa.E)((0, ya.c)().hudElements, "sprint"), nm = (0, cm.h)(Ga.d, (0, Ga.g)()), Ym = (0, Gx.b)(), Km = am && !Ym, em = (0, Om.useRef)(null), [Fm, bm] = function(mm) {
        const [xm, Qm] = (0, Om.useState)(!1);
        return (0, Om.useEffect)((() => {
          if (!xm) return;
          const am = xm => {
              Array.from(xm.touches).some((xm => {
                var Qm;
                return null === (Qm = mm.current) || void 0 === Qm ? void 0 : Qm.contains(xm.target)
              })) || Qm(!1)
            },
            Xm = ["touchstart", "touchmove", "touchend", "touchcancel"];
          for (const mm of Xm) document.addEventListener(mm, am, {
            capture: !0,
            passive: !0
          });
          return () => {
            for (const mm of Xm) document.removeEventListener(mm, am, {
              capture: !0
            })
          }
        }), [xm, mm]), [xm, () => {
          Qm(!0)
        }]
      }(em);
      return (0, Om.useEffect)((() => {
        am && !Xm || (0, Ga.i)(!0)
      }), [am, Xm]), (0, Om.useEffect)((() => () => {
        (0, Ga.i)(!0)
      }), []), Km || Fm ? (0, ym.jsx)("div", {
        ref: em,
        className: Km ? gm()("TouchSprintHit", {
          AtHome: xm
        }) : void 0,
        role: "switch",
        "data-click-sound": "off",
        "aria-checked": nm,
        "aria-label": Qm("touchKeys:sprint"),
        [va]: "",
        style: Km ? void 0 : {
          visibility: "hidden"
        },
        onTouchStart: bm,
        onClick: () => {
          Km && (0, Ga.i)(!(0, Ga.g)())
        },
        children: (0, ym.jsx)("div", {
          className: Km ? gm()("TouchKey TouchSprintKey", {
            Lit: nm
          }) : void 0,
          children: (0, ym.jsx)(Nm.d, {
            name: nm ? "person-running" : "person-walking"
          })
        })
      }) : null
    }
    const ha = new WeakMap;
    class Ua {
      constructor(mm) {
        this.zones = mm, this.followed = new Map, this.onStart = mm => {
          if (this.releaseMissing(mm.touches), mm.target instanceof HTMLCanvasElement)
            for (let Qm = 0; Qm < mm.changedTouches.length; Qm++) {
              var xm;
              const {
                identifier: am,
                clientX: Xm,
                clientY: Om
              } = mm.changedTouches[Qm];
              this.release(am);
              const nm = this.zones.hitZone(Xm, Om);
              if (!nm) continue;
              const {
                key: gm
              } = nm;
              null === (xm = ha.get(gm)) || void 0 === xm || xm.cancel();
              const Ym = {
                hit: nm.element,
                key: gm,
                x: nm.x,
                y: nm.y,
                reach: .6 * nm.radius
              };
              this.followed.set(am, Ym), (0, kx.j)(nm.element, !0), Na(Ym, Xm, Om)
            }
        }, this.onMove = mm => {
          this.releaseMissing(mm.touches);
          for (let xm = 0; xm < mm.changedTouches.length; xm++) {
            const {
              identifier: Qm,
              clientX: am,
              clientY: Xm
            } = mm.changedTouches[xm], Om = this.followed.get(Qm);
            Om && Na(Om, am, Xm)
          }
        }, this.onEnd = mm => {
          for (let xm = 0; xm < mm.changedTouches.length; xm++) this.release(mm.changedTouches[xm].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const mm = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, mm), document.addEventListener("touchmove", this.onMove, mm), document.addEventListener("touchend", this.onEnd, mm), document.addEventListener("touchcancel", this.onEnd, mm), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(mm) {
        for (const xm of [...this.followed.keys()]) uQ(mm, xm) || this.release(xm)
      }
      releaseAll() {
        for (const mm of [...this.followed.keys()]) this.release(mm)
      }
      release(mm) {
        const xm = this.followed.get(mm);
        if (!xm) return;
        this.followed.delete(mm);
        for (const Xm of this.followed.values())
          if (Xm.key === xm.key) return;
        (0, kx.j)(xm.hit, !1);
        const {
          key: Qm
        } = xm, am = Qm.style.translate;
        Qm.style.translate = "", am && ha.set(Qm, Qm.animate({
          translate: [am, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function Na(mm, xm, Qm) {
      let {
        key: am,
        x: Xm,
        y: Om,
        reach: nm
      } = mm;
      const gm = xm - Xm,
        Ym = Qm - Om,
        cm = Math.min(1, nm / (Math.hypot(gm, Ym) || 1));
      am.style.translate = `${gm*cm}px ${Ym*cm}px`
    }
    var wa = Qm(1805);
    const Ia = "threeFingerHintShown",
      Ea = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let Ba = 0,
      pa = !1;

    function la() {
      const mm = new Set;
      let xm = -1 / 0,
        Qm = -1 / 0,
        am = null,
        Om = 0;
      const nm = () => {
          mm.clear()
        },
        gm = nm => {
          if (nm.touches.length > 0) return;
          for (let xm = 0; xm < nm.changedTouches.length; xm++) mm.add(nm.changedTouches[xm].identifier);
          const gm = mm.size;
          if (gm < 3 || !(0, na.H)()) return;
          if (Om = gm, null !== am) return;
          const Ym = performance.now(),
            cm = xm >= Ym - 200;
          am = setTimeout((() => {
            if (am = null, !(0, na.H)()) return;
            const mm = Qm >= Ym - 200 || document.hidden;
            ! function(mm, xm) {
              var Qm;
              const am = (0, nQ.getOperatingSystem)();
              Ba < 5 && (Ba++, (0, Xm.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === xm ? `${am}:${mm}` : `${am}:${mm}:${xm}`
              })), null === xm && (pa || !0 === Am.f.getItem(Ia) || (pa = !0, Am.f.setItem(Ia, !0), wa.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (Qm = Ea[am]) && void 0 !== Qm ? Qm : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(Om, mm ? "hide" : cm ? "blur" : null)
          }), 500)
        },
        Ym = () => {
          Qm = performance.now()
        },
        cm = () => {
          xm = performance.now()
        },
        Km = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", nm, Km), document.addEventListener("touchcancel", gm, Km), document.addEventListener("visibilitychange", Ym), window.addEventListener("blur", cm), window.addEventListener("resize", Ym), window.addEventListener("orientationchange", Ym), () => {
        document.removeEventListener("touchstart", nm, Km), document.removeEventListener("touchcancel", gm, Km), document.removeEventListener("visibilitychange", Ym), window.removeEventListener("blur", cm), window.removeEventListener("resize", Ym), window.removeEventListener("orientationchange", Ym), null !== am && clearTimeout(am)
      }
    }
    var Ma = Qm(42761);
    const ia = () => {
      const mm = (0, sx.j)(),
        xm = (0, Cm.z)(),
        Qm = (0, Mm.i)();
      return mm || xm || Qm
    };

    function Wa(mm) {
      (0, MQ.n)(mm.x, mm.y), 0 === mm.x && 0 === mm.y || Fm.k.LK("stickMoved")
    }
    const ja = (0, Om.memo)((function() {
        const mm = ia(),
          xm = (0, Gx.b)(),
          {
            joystickMode: Qm,
            touchSpeedCurve: am,
            autorun: Xm
          } = (0, tm.s)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, Om.useEffect)((() => ((0, iQ.e)(pQ.t.TouchControls, pQ.t.TouchControls), () => {
          (0, iQ.e)(pQ.t.TouchControls, 0), (0, MQ.n)(0, 0)
        })), []), (0, Om.useEffect)(la, []), (0, ym.jsx)("div", {
          className: gm()("TouchMovementWrapper", {
            Hidden: mm,
            UnderInventory: xm
          }),
          "data-camera-keeper": "",
          children: (0, ym.jsx)(ta, {
            onMove: Wa,
            mode: Qm,
            speedCurve: am ? Za : void 0,
            autorun: Xm,
            keys: (0, ym.jsx)(fa, {
              atHome: !(0, Pa.u)(Qm)
            })
          })
        })
      })),
      qa = (0, Om.memo)((function() {
        const mm = ia(),
          xm = (0, Gx.b)(),
          Qm = mm || xm,
          {
            clientEscMenuOptions: am
          } = (0, tm.s)(["clientEscMenuOptions"]),
          Xm = am.touchActionButtons;
        (0, Om.useEffect)((() => new Ua(MQ.l).start()), []), (0, Om.useEffect)((() => {
          Fm.k.LK(Vx.e)
        }), [Qm]);
        const nm = (0, Om.useRef)(null),
          Ym = (0, tx.j)(Xm, nm);
        return (0, ym.jsxs)("div", {
          ref: nm,
          className: gm()("TouchComponentsButtons", {
            Hidden: Qm
          }),
          "data-camera-keeper": "",
          children: [(0, ym.jsx)(ra, {
            lockable: am.jumpLock && !Qm
          }), (0, ym.jsx)(nX, {
            hidden: Qm,
            actionButtons: Xm,
            contextSlots: Ym
          }), (0, ym.jsx)(za, {}), (0, ym.jsx)(La, {}), (0, ym.jsx)(sa, {
            hidden: Qm
          })]
        })
      }));

    function za() {
      const mm = (0, Jm.j)("canCrouch"),
        xm = (0, qm.k)("crouching"),
        {
          keyRef: Qm,
          handlers: am
        } = (0, ka.r)(pQ.q.Crouch, !1 !== mm),
        Xm = (0, Ma.g)();
      return !1 === mm ? null : (0, ym.jsx)(ka.e, {
        ref: Qm,
        slot: ka.h.Crouch,
        className: gm()("CrouchKey", {
          CrouchKeyHinted: Xm
        }),
        lit: xm,
        ...am,
        children: (0, ym.jsx)(Nm.d, {
          name: "arrow-down-to-line"
        })
      })
    }

    function La() {
      const {
        t: mm
      } = (0, Zm.A)(), xm = (0, Jm.j)("canUseZoomKey"), {
        keyRef: Qm,
        handlers: am
      } = (0, ka.r)(pQ.q.Zoom, !1 !== xm);
      return !1 === xm ? null : (0, ym.jsx)(ka.e, {
        ref: Qm,
        slot: ka.h.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": mm("touchKeys:zoom"),
        ...am,
        children: (0, ym.jsx)(Nm.d, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const Ca = [{
        icon: "arrows-rotate"
      }],
      Ra = [{
        icon: "Arrow"
      }],
      Ha = [{
        icon: "crosshairs"
      }],
      mX = [{
        icon: "swords"
      }],
      xX = [{
        icon: "hand-back-point-up"
      }],
      QX = [{
        icon: "Firecracker"
      }];

    function aX(mm, xm, Qm, am) {
      return {
        id: JSON.stringify(xm),
        render: Xm => (0, ym.jsx)(gX, {
          code: mm,
          slot: Xm,
          icon: xm,
          label: am,
          hidden: Qm
        })
      }
    }

    function XX(mm, xm) {
      return {
        id: "fly",
        render: Qm => (0, ym.jsx)(OX, {
          slot: Qm,
          flying: mm,
          label: xm
        })
      }
    }

    function OX(mm) {
      let {
        slot: xm,
        flying: Qm,
        label: am
      } = mm;
      return (0, ym.jsx)(ka.e, {
        slot: xm,
        className: "FlyKey",
        lit: Qm,
        label: am,
        ...(0, ka.o)(((mm, xm) => {
          (0, lQ.s)(pQ.q.Fly, mm, xm)
        })),
        children: (0, ym.jsx)(Nm.d, {
          name: "feather-pointed"
        })
      })
    }

    function nX(mm) {
      var xm, Qm, am, Xm, Om, nm;
      let {
        hidden: gm,
        actionButtons: Ym,
        contextSlots: cm
      } = mm;
      const {
        t: Km
      } = (0, Zm.A)(), {
        gun: em,
        aimable: Fm,
        chargeName: bm,
        dashName: Vm
      } = (0, qm.k)("heldItemAim"), Dm = (0, qm.k)("gliderBoostFuel"), {
        canFly: um,
        flying: Pm
      } = (0, qm.k)("flight"), tm = (0, Jm.j)("touchscreenActionButton"), Am = (0, aa.E)((0, ya.c)().hudElements, "extra"), km = em ? Ca : tm, om = Fm ? {
        icon: Ra,
        label: Km("touchKeys:aim")
      } : null, Sm = null !== bm ? {
        icon: [{
          icon: bm
        }]
      } : null, Tm = null !== Vm ? {
        icon: [{
          icon: Vm
        }],
        label: Km("touchKeys:dash"),
        zone: MQ.b.Use
      } : null, rm = em && om ? {
        icon: mX,
        label: Km("touchKeys:fire")
      } : null, dm = null !== (xm = null !== (Qm = null !== rm && void 0 !== rm ? rm : om) && void 0 !== Qm ? Qm : Sm) && void 0 !== xm ? xm : Tm, sm = null !== (am = null === (Xm = null !== (Om = null !== Sm && void 0 !== Sm ? Sm : om) && void 0 !== Om ? Om : Tm) || void 0 === Xm ? void 0 : Xm.icon) && void 0 !== am ? am : xX, Gm = [!Ym && dm ? aX(null !== (nm = dm.zone) && void 0 !== nm ? nm : MQ.b.Action2, dm.icon, gm, dm.label) : null, em ? aX(MQ.b.Action3, Ha, gm, Km("touchKeys:scope")) : null, um ? XX(Pm, Km("touchKeys:fly")) : null];
      return (0, ym.jsxs)(ym.Fragment, {
        children: [km && (0, ym.jsx)(gX, {
          code: MQ.b.Action1,
          slot: ka.h.Game,
          icon: km,
          label: em ? Km("touchKeys:reload") : void 0,
          hidden: gm
        }, JSON.stringify(km)), Ym && (0, ym.jsxs)(ym.Fragment, {
          children: [(0, ym.jsx)(gX, {
            code: MQ.b.Attack,
            slot: ka.h.Attack,
            icon: mX,
            name: Km("touchKeys:attack"),
            hidden: gm
          }), (!em || Am) && (0, ym.jsx)(gX, {
            code: MQ.b.Use,
            slot: ka.h.Use,
            icon: sm,
            name: Km("touchKeys:use"),
            hidden: gm
          })]
        }), (0, ka.l)(Gm, cm), Dm > 0 && (0, ym.jsx)(gX, {
          code: MQ.b.Boost,
          slot: ka.h.Context,
          className: "BoostKey",
          icon: QX,
          label: Km("touchKeys:boost", {
            fuel: Dm > 99 ? "99+" : Dm
          }),
          hidden: gm
        })]
      })
    }

    function gX(mm) {
      let {
        code: xm,
        slot: Qm,
        icon: am,
        label: Xm,
        name: Om,
        hidden: nm,
        className: Ym
      } = mm;
      const cm = (0, ka.w)(xm, nm);
      return (0, ym.jsx)(ka.e, {
        ref: cm,
        slot: Qm,
        className: gm()("TouchActionKey", Ym),
        canvasZone: !0,
        label: Xm,
        role: void 0 !== Om ? "img" : void 0,
        "aria-label": Om,
        children: (0, ym.jsx)(Km.b, {
          text: am
        })
      })
    }
    var YX = Qm(4856),
      vX = Qm(1108),
      cX = Qm(42679),
      KX = Qm(1399),
      yX = Qm.n(KX);

    function eX(mm) {
      return "string" === typeof mm ? mm : "str" in mm && "string" === typeof mm.str ? mm.str : null
    }

    function FX(mm) {
      let xm = null,
        Qm = !1;
      for (let Om = 0; Om < mm.length; Om++) {
        const nm = eX(mm[Om]);
        if (null === nm) continue;
        const gm = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(nm);
        if (null !== xm || null === gm && /\d/.test(nm)) return null;
        if (null !== gm && (Qm || gm[1].includes("+"))) {
          var am, Xm;
          const mm = null !== (am = null === (Xm = gm[3]) || void 0 === Xm ? void 0 : Xm.length) && void 0 !== am ? am : 0;
          xm = {
            part: Om,
            before: gm[1],
            amount: Number(0 === mm ? gm[2] : `${gm[2]}.${gm[3]}`),
            decimals: mm
          }
        }
        Qm ||= nm.includes("+")
      }
      return xm
    }

    function bX(mm) {
      return "string" === typeof mm ? "" : {
        ...mm,
        str: ""
      }
    }

    function VX(mm, xm) {
      const Qm = FX(mm),
        am = FX(xm);
      if (null === Qm || null === am || mm.length !== xm.length || Qm.part !== am.part || Qm.before !== am.before) return null;
      if (!mm.every(((mm, am) => am === Qm.part ? yX()(bX(mm), bX(xm[am])) : yX()(mm, xm[am])))) return null;
      const Xm = Math.max(Qm.decimals, am.decimals);
      if (Xm > 20) return null;
      const Om = (Qm.amount + am.amount).toFixed(Xm);
      if (Number(Om) > Number.MAX_SAFE_INTEGER) return null;
      const nm = `${Qm.before}${0===Xm?Om:Om.replace(/\.?0+$/,"")} XP`;
      return mm.map(((mm, xm) => xm !== Qm.part ? mm : "string" === typeof mm ? nm : {
        ...mm,
        str: nm
      }))
    }

    function DX(mm) {
      return null !== FX(mm)
    }
    const uX = (0, Om.memo)((function() {
      (0, Tm.d)();
      const mm = (0, Om.useRef)([]),
        xm = (0, Em.d)(),
        Qm = (0, Om.useRef)(0),
        am = (0, Om.useRef)(0),
        Xm = (0, Om.useRef)([]),
        nm = (0, Om.useRef)(null);

      function gm(xm) {
        mm.current = mm.current.filter((mm => mm.id !== xm))
      }

      function Ym(Qm, am, Xm, Om, nm) {
        if (nm && DX(Qm)) {
          const xm = mm.current.filter((mm => mm.isMessage && DX(mm.content)));
          xm.length >= 6 && (clearTimeout(xm[0].removeTimeout), gm(xm[0].id))
        }
        const Ym = (0, vX.g)(),
          cm = setTimeout((() => {
            gm(Ym), xm()
          }), Om);
        bm.gameBridge.send("recordFlyingMiddleText", {
          content: Qm,
          BQ: am,
          angle: Xm,
          pQ: Om
        }), mm.current.push({
          id: Ym,
          content: Qm,
          BQ: am,
          pQ: Om,
          removeTimeout: cm,
          angle: Xm,
          isMessage: nm
        }), xm()
      }
      return (0, qm.c)("shotDamageToShow", (mm => {
        let {
          damage: xm,
          wasCrit: Qm,
          distance: am
        } = mm;
        const Xm = -Math.PI / 4 + Math.random() * Math.PI / 2;
        Ym(Qm ? [{
          str: xm.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [xm.toString()], am, Xm, 1e3, !1)
      })), (0, cm.d)("flyingMiddleMessage", (mm => {
        let {
          content: xm,
          BQ: Om,
          pQ: gm
        } = mm, cm = !1;
        for (let Qm = Xm.current.length - 1; Qm >= 0 && !cm; Qm--) {
          const mm = Xm.current[Qm],
            am = mm.BQ === Om && mm.pQ === gm ? VX(mm.content, xm) : null;
          null !== am && (mm.content = am, cm = !0)
        }
        cm || Xm.current.push({
          content: xm,
          BQ: Om,
          pQ: gm
        });
        const Km = () => {
          const {
            content: mm,
            BQ: xm,
            pQ: Om
          } = Xm.current.shift(), nm = function(mm) {
            const xm = -Math.PI / 4,
              Qm = Math.PI / 4,
              am = Qm - xm,
              Xm = (1 + Math.sqrt(5)) / 2,
              Om = 2 * Math.PI / (Xm * Xm);
            let nm = mm + Om;
            for (; nm > Qm;) nm -= am;
            for (; nm < xm;) nm += am;
            const gm = Math.PI / 6;
            if (Math.abs(nm - mm) < gm) {
              nm = mm + (Math.sign(nm - mm) || 1) * gm, nm > Qm && (nm = mm - gm), nm < xm && (nm = mm + gm)
            }
            return nm
          }(am.current);
          am.current = nm, Qm.current = Date.now(), Ym(mm, xm, nm, Om, !0)
        };
        if (!nm.current) {
          const mm = () => {
            Xm.current.length > 0 && Km(), 0 === Xm.current.length && (clearInterval(nm.current), nm.current = null)
          };
          nm.current = setInterval(mm, 200), Qm.current + 200 < Date.now() && mm()
        }
        for (; Xm.current.length > 4;) Km()
      })), (0, cm.d)("forceFlyingMiddleMessage", (mm => {
        let {
          content: xm,
          BQ: Qm,
          angle: am,
          pQ: Xm
        } = mm;
        Ym(xm, Qm, am, Xm, !0)
      })), (0, Om.useEffect)((() => () => {
        clearInterval(nm.current), nm.current = null;
        for (const xm of mm.current) clearTimeout(xm.removeTimeout)
      }), []), (0, cX.i)(mm.current.some((mm => mm.isMessage))), (0, ym.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: mm.current.map((mm => {
          const {
            id: xm,
            content: Qm,
            BQ: am,
            pQ: Xm,
            angle: Om
          } = mm;
          return mm.pos || (mm.pos = function(mm, xm) {
            const Qm = 50 / (mm ** .7 * .35);
            return {
              x: Qm * Math.sin(xm),
              y: -Qm * Math.cos(xm)
            }
          }(am, Om)), (0, ym.jsx)(PX, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: Xm,
            enterActiveStyle: {
              transform: `translate(${mm.pos.x}vw, ${mm.pos.y}vh)`,
              transition: `transform ${Xm}ms ease-out`
            },
            children: (0, ym.jsx)("div", {
              children: (0, ym.jsx)(Km.b, {
                text: Qm
              })
            })
          }, xm)
        }))
      })
    }));

    function PX(mm) {
      let {
        children: xm,
        className: Qm,
        classNames: am,
        timeout: Xm,
        enterActiveStyle: nm
      } = mm;
      const [gm, Ym] = (0, Om.useState)(!1), [cm, Km] = (0, Om.useState)(!1), em = (0, Om.useRef)(null);
      return (0, Om.useEffect)((() => {
        Ym(!0)
      }), []), (0, ym.jsx)(YX.b, {
        className: Qm,
        classNames: am || Qm,
        in: gm,
        timeout: Xm,
        nodeRef: em,
        onEntering: () => {
          Km(!0)
        },
        children: (0, Om.cloneElement)(xm, {
          ref: em,
          style: cm && nm || void 0
        })
      })
    }
    var tX = Qm(42764);

    function JX() {
      var mm, xm;
      const Qm = (0, qm.k)("health"),
        am = null !== (mm = null === (xm = (0, Jm.j)("_spectatorHud")) || void 0 === xm ? void 0 : xm.watchingId) && void 0 !== mm ? mm : null;
      return (0, ym.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, ym.jsx)(tX.b, {
          placement: "statBars"
        }), (0, ym.jsx)(AX, {
          actualValue: Qm.shield,
          maxValue: Qm.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, ym.jsx)(AX, {
          actualValue: Qm.health,
          maxValue: Qm.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (Xm = Qm.health, Om = Qm.maxHealth, null !== Xm && null !== Om && Om > 0 && Xm > 0 && Math.ceil(Xm) < .2 * Om && (0, ym.jsx)(ZX, {
            health: Qm.health
          }, null !== am && void 0 !== am ? am : ""))
        })]
      });
      var Xm, Om
    }

    function AX(mm) {
      let {
        actualValue: xm,
        maxValue: Qm,
        hideAtValue: am,
        icon: Xm,
        className: Om,
        outline: nm
      } = mm;
      return (0, Tm.h)(), null === xm || null === Qm || xm === am || Qm === am ? null : (0, ym.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, ym.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, ym.jsx)("div", {
            className: `BottomScreenStatBar ${Om}`,
            style: {
              transform: `scaleX(${Math.max(xm/Qm,0)})`,
              transformOrigin: "left center"
            }
          }), (0, ym.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, ym.jsx)(Nm.d, {
              name: Xm
            }), ` ${Math.ceil(xm)}/${Qm}`]
          })]
        }), nm]
      })
    }

    function ZX(mm) {
      let {
        health: xm
      } = mm;
      const [Qm, am] = (0, Om.useState)({
        health: xm,
        hits: 0
      });
      return xm !== Qm.health && am({
        health: xm,
        hits: xm < Qm.health ? Qm.hits + 1 : Qm.hits
      }), (0, ym.jsx)("div", {
        className: "LowHealthOutline"
      }, Qm.hits)
    }
    var kX = Qm(39728),
      oX = Qm(7663),
      SX = Qm(104),
      TX = Qm(1523),
      rX = Qm(6393),
      dX = Qm(1934),
      sX = Qm(1733),
      GX = Qm(7074),
      fX = Qm(4214),
      hX = Qm(2724),
      UX = Qm(3129),
      NX = Qm(110),
      wX = Qm(7145),
      IX = Qm(822);

    function EX(mm, xm) {
      let {
        shownName: Qm,
        lifeformType: am
      } = mm;
      return null !== Qm ? Qm : null !== am ? xm(`lifeform:${(0,im.jd)(am)}`) : null
    }
    var BX = Qm(5370),
      pX = Qm(5364),
      lX = Qm(7218),
      MX = Qm(5416),
      iX = Qm(6041),
      WX = Qm(39931),
      jX = Qm(1394),
      qX = Qm(6015);

    function zX(mm) {
      let {
        config: xm,
        track: Qm,
        xp: am,
        tileState: Xm
      } = mm;
      const {
        t: Om
      } = (0, Zm.A)(), nm = (0, jX.d)().userContext.getOwnedCosmeticPacks(), Ym = (0, MX.k)(xm, am), cm = (0, MX.n)(xm, am), Km = Ym < xm.tierCount ? Ym + 1 : null, em = Math.min(4, xm.tierCount), Fm = Math.max(1, Math.min(Ym - 1, xm.tierCount - em + 1)), bm = null !== Km ? Km - Fm : Ym - Fm, Vm = null !== Km && Km > Fm ? Km - Fm : bm + 1, Dm = cm.xpForNextTier - cm.xpIntoTier, um = cm.xpForNextTier > 0 ? cm.xpIntoTier / cm.xpForNextTier : 1, Pm = {
        "--road-cols": em,
        "--road-fill": bm,
        "--road-chip": Vm
      }, tm = [];
      for (let gm = 0; gm < em; gm++) tm.push(Fm + gm);
      return (0, ym.jsxs)("div", {
        className: "SeasonPassRoad",
        style: Pm,
        children: [(0, ym.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, ym.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, ym.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), tm.map((mm => (0, ym.jsxs)("div", {
            className: gm()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: mm === Km,
              SeasonPassRoadColumnAhead: null !== Km && mm > Km
            }),
            children: [(0, ym.jsx)(iX.h, {
              reward: (0, MX.f)(xm, {
                tier: mm,
                track: Qm
              }),
              tileState: Xm(mm),
              track: Qm,
              size: "small",
              ownedSuperGems: (0, qX.h)(xm, {
                tier: mm,
                track: Qm
              }, nm)
            }), (0, ym.jsx)(WX.c, {
              tier: mm,
              state: mm === Km ? "earning" : mm <= Ym ? "reached" : "locked",
              progress: um,
              size: "small"
            })]
          }, mm))), null !== Km && (0, ym.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: Om("seasonPass:xpToGo", {
              xp: Dm
            })
          })]
        }), Fm + em - 1 < xm.tierCount && (0, ym.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", xm.tierCount]
        })]
      })
    }
    var LX = Qm(5355);
    const CX = (0, Om.memo)((function() {
      const {
        t: mm
      } = (0, Zm.A)(), xm = (0, lX.e)(), Qm = (0, pX.i)("listen");
      if (null === xm || xm.seasonPassRoomXp <= 0) return null;
      const am = "loaded" === Qm.status ? Qm.view : null,
        Xm = am ? am.config : (0, LX.c)(),
        Om = pX.b.getProvisionalXp(xm),
        nm = xm.seasonPassLifeXp > 0 ? mm("seasonPass:xpThisLife", {
          xp: xm.seasonPassLifeXp
        }) : mm("seasonPass:xpSinceJoined", {
          xp: xm.seasonPassRoomXp
        }),
        gm = am ? (0, BX.i)(am) : null;
      return (0, ym.jsxs)(TX.e, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, ym.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [nm, gm && (0, ym.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, ym.jsx)(Nm.d, {
              name: "angles-up"
            }), " ", mm("seasonPass:xpBoostMultiplier", {
              multiplier: gm.multiplier
            })]
          })]
        }), Xm && null !== Om && (0, ym.jsx)(RX, {
          config: Xm,
          view: am,
          xp: Om
        })]
      })
    }));

    function RX(mm) {
      var xm;
      let {
        config: Qm,
        view: am,
        xp: Xm
      } = mm;
      const Om = null !== am && void 0 !== am && am.state.hasHyperRank ? "hyper" : "free",
        nm = am ? {
          ...am.state,
          xp: Math.max(Xm, am.state.xp)
        } : null;
      return (0, ym.jsx)(zX, {
        config: Qm,
        track: Om,
        xp: null !== (xm = null === nm || void 0 === nm ? void 0 : nm.xp) && void 0 !== xm ? xm : Xm,
        tileState: mm => nm ? (0, BX.l)(Qm, nm, {
          tier: mm,
          track: Om
        }) : "locked"
      })
    }
    var HX = Qm(7080),
      mO = Qm(7085),
      xO = Qm(6599),
      QO = Qm(7317);

    function aO() {
      const {
        isUiHiddenByPostMatch: mm
      } = (0, tm.s)(["isUiHiddenByPostMatch"]), xm = !0 === (0, QO.j)();
      return mm && xm && (0, xO.m)()
    }

    function XO() {
      const [mm] = (0, Tm.d)();
      return mm > 925
    }
    const OO = "postMatchPlayInLobby";

    function nO() {
      Fm.k.LK(OO, null)
    }
    var gO = Qm(42772),
      YO = Qm(7070),
      vO = Qm(7309);

    function cO(mm, xm) {
      return mm.left < xm.right && mm.right > xm.left
    }
    const KO = `${vO.u}, .MiddleTextTop`;

    function yO(mm, xm) {
      (0, Om.useLayoutEffect)((() => {
        const Qm = mm.current,
          am = null === Qm || void 0 === Qm ? void 0 : Qm.firstElementChild;
        if (!xm || !Qm || !am) return;
        let Xm = 0,
          Om = null;
        const nm = () => {
            const {
              top: mm,
              bottom: xm,
              left: nm,
              right: gm,
              height: Ym
            } = am.getBoundingClientRect();
            Om = Ym;
            let cm = 0;
            if (tm.e.get("isTouchScreen") && window.matchMedia(Jx.g).matches) {
              const am = tm.e.get("notchSize").top * window.innerHeight / 100;
              cm = function(mm, xm, Qm, am) {
                if (!xm || !cO(mm, xm) || mm.bottom <= xm.top || mm.top >= xm.bottom) return 0;
                const Xm = Qm.filter((xm => cO(mm, xm))).reduce(((mm, xm) => Math.max(mm, xm.bottom)), am),
                  Om = Math.floor(mm.top - Xm - 4);
                return Math.max(0, Math.min(Math.ceil(mm.bottom - xm.top), Om))
              }({
                top: mm + Xm,
                bottom: xm + Xm,
                left: nm,
                right: gm
              }, function() {
                const mm = document.querySelector(".RightInfoDivContainer .RightInfoDiv"),
                  xm = null === mm || void 0 === mm ? void 0 : mm.closest(".RightElements");
                if (!mm || !xm || "hidden" === getComputedStyle(mm).visibility && "hidden" !== getComputedStyle(xm).visibility) return null;
                const Qm = (0, YO.b)(mm);
                return Qm.height > 0 ? Qm : null
              }(), function(mm) {
                var xm, Qm;
                const am = null !== (xm = null === (Qm = mm.closest(".RespawnBackgroundScreen")) || void 0 === Qm ? void 0 : Qm.querySelectorAll(".BackButton")) && void 0 !== xm ? xm : [];
                return [...document.querySelectorAll(KO), ...am].map((mm => mm.getBoundingClientRect())).filter((mm => mm.height > 0))
              }(Qm), am)
            }
            cm !== Xm && (Xm = cm, Qm.style.top = cm > 0 ? -cm + "px" : "")
          },
          gm = new ResizeObserver((() => {
            am.getBoundingClientRect().height !== Om && nm()
          }));
        gm.observe(am);
        let Ym = 0;
        const cm = () => {
            nm(), cancelAnimationFrame(Ym), Ym = requestAnimationFrame((() => {
              Ym = requestAnimationFrame(nm)
            }))
          },
          Km = (0, oQ.n)(cm),
          ym = (0, Fm.n)("appManagerUpdated|notchSize", cm);
        return () => {
          cancelAnimationFrame(Ym), gm.disconnect(), Km(), ym(), Qm.style.top = ""
        }
      }), [mm, xm])
    }
    const eO = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      FO = {
        makeReport: !0,
        makeDiscordReport: !0,
        codeEditor: !0,
        petUi: !0,
        inventory: !0,
        inviteLink: !1,
        writeOnBoard: !1,
        editBook: !1,
        editNameTag: !1,
        retentionFeatures: !1,
        customLobbyBlockEditor: !1,
        ironChestPasskeyInput: !1,
        cantCrouchIfNotFullscreen: !1,
        clientGame: !1
      };

    function bO(mm) {
      const xm = (0, Kx.B)(mm);
      return null === xm ? (0, Kx.j)(mm) : FO[xm]
    }
    const VO = (0, Om.memo)((function() {
      var mm, xm;
      const Qm = (0, Tm.d)(),
        am = (0, Vm.useNavigatePreserveSearch)(),
        {
          t: Xm
        } = (0, Zm.A)(),
        {
          loadingOverlayVisible: nm
        } = (0, tm.s)(["loadingOverlayVisible"]),
        Ym = (0, Cm.x)(),
        [Km, em] = (0, Om.useState)(!1),
        [Fm, Dm] = (0, Om.useState)(!0),
        [um, Pm] = (0, Om.useState)(null),
        Am = (0, Em.d)();
      (0, cm.d)(rx.b, Am);
      const km = (0, rx.B)(),
        om = (0, rx.t)(),
        Sm = (0, gO.b)(),
        rm = (0, Jm.j)("respawnButtonText"),
        dm = (0, Jm.j)("usePlayAgainButton"),
        sm = (0, Jm.j)("useRespawnButton"),
        {
          gameNameWithVariation: Gm
        } = (0, qm.k)("connectedGame"),
        fm = (0, Om.useRef)(hX.d.get("secsToRespawn")),
        hm = (0, Om.useRef)(bm.gameBridge.latest("localPlayerAlive")),
        Um = (0, Om.useRef)(hX.d.get("secsToRespawn")),
        wm = (0, Om.useRef)(hX.d.get("autoRespawn")),
        Im = (0, Om.useRef)(null);
      (0, Om.useEffect)((() => () => {
        clearInterval(Im.current)
      }), []);
      const Bm = (0, Om.useRef)(0),
        pm = (0, Om.useRef)(0),
        [lm, Mm] = (0, Om.useState)(!1),
        [im, Wm] = (0, Om.useState)(!1),
        jm = (0, Om.useRef)(!1),
        zm = (0, Om.useRef)(null),
        Lm = mm => {
          jm.current = mm, Wm(mm), mm || (clearTimeout(zm.current), zm.current = null)
        };
      (0, Om.useEffect)((() => () => {
        clearTimeout(zm.current)
      }), []);
      const Rm = (0, Om.useRef)(null),
        Hm = (0, Om.useRef)(null),
        mx = (0, Om.useRef)(null),
        xx = (0, Om.useRef)(null);
      yO(xx, Km), (0, Jm.h)("secsToRespawn", (mm => {
        console.log("Received new secsToRespawn with", mm, "and current canRespawn value of ", wm.current), Um.current = mm, Ox()
      })), (0, Jm.h)("autoRespawn", (mm => {
        console.log("Received autorespawn", mm, "current canRespawn value of ", fm.current), wm.current = mm, Ox()
      }));
      const Qx = mm => {
        console.log("Updating respawn component from localPlayerAliveSet. isAlive:", mm), mm || Bm.current++, hm.current = mm, Ox()
      };
      (0, qm.c)("localPlayerAliveSet", Qx), (0, cm.d)(fX.E, (mm => {
        "connected" === mm && !hm.current && wm.current && fm.current <= 0 && (pm.current = 0, gx())
      })), (0, cm.d)(OO, (() => {
        hm.current || wm.current || !hX.d.get("useRespawnButton") || (Lm(!0), nx(1e3 * Math.max(fm.current, 0)), fm.current <= 0 && gx())
      })), (0, Om.useEffect)((() => {
        const mm = bm.gameBridge.latest("localPlayerAlive");
        mm === hm.current ? (console.log("Updating respawn component from initial mount"), Ox()) : Qx(mm)
      }), []), (0, Om.useEffect)((() => {
        if (Km) return tm.e.set({
          deathScreenShown: !0
        }), () => {
          tm.e.set({
            deathScreenShown: !1
          })
        }
      }), [Km]), (0, Om.useEffect)((() => {
        if (Km) {
          Mm(!1);
          const mm = setTimeout((() => {
            Mm(!0)
          }), 600);
          return () => {
            clearTimeout(mm)
          }
        }
        return () => {}
      }), [Km]);
      (0, qm.c)("kill", (mm => {
        let {
          killer: xm,
          victim: Qm,
          withItem: am
        } = mm;
        if (!Qm.local) return;
        const Om = ((mm, xm) => {
          if (mm.local) {
            const mm = eO[xm];
            return mm ? Xm(mm) : null
          }
          const Qm = EX(mm, Xm);
          return Qm ? Xm("respawnPage:killedBy", {
            name: Qm
          }) : null
        })(xm, am);
        Om && Pm({
          text: Om,
          deathCount: hm.current ? Bm.current + 1 : Bm.current
        })
      }));
      const ax = () => {
          Km && wm.current && hm.current && lm && em(!1)
        },
        Xx = Km && wm.current && hm.current && lm && !nm;
      (0, cm.d)("usedKeyboard", (() => {
        ax()
      })), (0, mO.d)("respawn", Xx, ax);
      const Ox = () => {
          Dm(Um.current >= 3 || !wm.current), hm.current ? (clearInterval(Im.current), Im.current = null, jm.current && Lm(!1), wm.current && !(0, rx.j)() ? Am() : em(!1)) : (em(!0), fm.current = Um.current, Am(), console.log("Running respawn stats updated", wm.current, fm.current), wm.current && fm.current <= 0 && gx(), clearInterval(Im.current), fm.current > 0 && (Im.current = setInterval((() => {
            fm.current = Math.max(fm.current - 1, 0), Am(), fm.current <= 0 && (clearInterval(Im.current), Im.current = null, (hX.d.get("autoRespawn") || jm.current) && gx())
          }), 1e3)))
        },
        nx = function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          jm.current && (clearTimeout(zm.current), zm.current = setTimeout((() => {
            jm.current && !hm.current && Lm(!1)
          }), 5e3 + mm))
        },
        gx = () => {
          if (Date.now() - pm.current > 1e3) {
            const mm = () => {
              bm.gameBridge.send("respawn", null), pm.current = Date.now(), nx()
            };
            hX.d.get("autoRespawn") ? mm() : (clearTimeout(zm.current), zm.current = null, (0, sX.kb)((() => {
              mm()
            }), "video_respawn"))
          } else nx()
        },
        Yx = (0, Om.useMemo)((() => {
          var mm;
          return null === (mm = (0, NX.j)(Gm)) || void 0 === mm ? void 0 : mm.otherGameLinksOnRespawnPage
        }), [Gm]),
        vx = 0 === fm.current,
        Kx = (null === um || void 0 === um ? void 0 : um.deathCount) === Bm.current ? um.text : null,
        yx = aO(),
        ex = !1 === (0, QO.j)(),
        Fx = null === (0, Jm.j)("postMatchReport"),
        [bx, Vx] = (0, Om.useState)(!1),
        [Dx, ux] = (0, Om.useState)(yx);
      Dx !== yx ? (ux(yx), Vx(!yx && Fx)) : bx && Km && Vx(!1), (0, Om.useEffect)((() => {
        if (!bx) return;
        const mm = setTimeout((() => {
          Vx(!1)
        }), 3e3);
        return () => {
          clearTimeout(mm)
        }
      }), [bx]);
      const Px = yx || bx && !Km && !hm.current || im,
        tx = (Km && Fm || Px) && !nm,
        Jx = function(mm, xm) {
          const {
            isUiHiddenByPostMatch: Qm
          } = (0, tm.s)(["isUiHiddenByPostMatch"]), am = aO(), [Xm, nm] = (0, Om.useState)(!1), [gm, Ym] = (0, Om.useState)(!1);
          !Xm && mm && am && nm(!0), !gm || Xm && !Qm ? Xm && gm && !mm && nm(!1) : Ym(!1);
          const cm = Xm && !Qm && !gm && !xm;
          return (0, Om.useEffect)((() => {
            if (!cm) return;
            const mm = setTimeout((() => {
              Ym(!0)
            }), 1e4);
            return () => {
              clearTimeout(mm)
            }
          }), [cm]), Xm
        }(tx, nm),
        Ax = (0, cx.j)(bO),
        Zx = Ym && Xx && null !== (mm = null === (xm = (0, qx.d)()) || void 0 === xm ? void 0 : xm.getBoundButton("menuConfirm")) && void 0 !== mm ? mm : null,
        kx = (mm, xm) => Xm("respawnPage:actionInSeconds", {
          action: mm,
          seconds: xm
        }),
        ox = mm => vx ? mm : kx(mm, fm.current),
        Sx = mm => {
          const xm = Um.current;
          return (0, ym.jsx)("span", {
            className: "RespawnActionLabel",
            "data-fit": xm > 0 ? kx(mm, xm) : mm,
            children: (0, ym.jsx)("span", {
              children: ox(mm)
            })
          })
        },
        Tx = (0, ym.jsxs)(ym.Fragment, {
          children: [null === Zx && (hm.current ? Xm("respawnPage:pressAnywhereToContinue") : vx ? Xm("respawnPage:respawning") : ox(Xm("general:respawn"))), null !== Zx && (0, ym.jsx)(HX.b, {
            text: Xm("controller:screensPressToContinue", {
              button: HX.f
            }),
            glyph: Zx,
            className: "AutoRespawnContinueGlyph"
          })]
        });
      return (0, ym.jsx)(kX.d, {
        showing: Km && !im,
        globallyUniqueKey: "RespawnComponent",
        alwaysMountChildren: !0,
        children: (0, ym.jsx)(GX.c, {
          show: Km || Px,
          className: gm()({
            RespawnFramingPostMatch: Px,
            RespawnBannerTail: Px && !yx,
            RespawnOverGameResults: ex
          }),
          "data-holds-camera-keeper": "",
          children: (0, ym.jsxs)(oX.e, {
            close: ax,
            escDoesExit: hm.current,
            togglePointerLock: !1,
            closeOnPressBackground: !1,
            className: "RespawnBackgroundScreen",
            padLayerKind: wm.current || nm || im ? null : "death",
            padBackCloses: !1,
            cameraKeeper: !0,
            children: [(0, IX.is99NightsCrazyGamesBundle)() && (0, ym.jsx)(dX.e, {
              onClick: UX.e,
              children: Xm("homePage:backToGames")
            }), (0, ym.jsxs)("div", {
              className: "RespawnContainer",
              "data-click-sound": "off",
              onClick: ax,
              children: [(0, ym.jsxs)("div", {
                className: "RespawnTop",
                children: [(0, ym.jsx)("div", {
                  ref: Hm,
                  className: "RespawnSideSquareBannerDiv",
                  children: Qm[0] > 925 && (0, xO.m)() && (0, ym.jsx)(rX.b, {
                    info: {
                      adType: "square",
                      adId: 1,
                      adAlias: "banner_respawn_1"
                    },
                    sizeInfo: {
                      parentRef: Hm
                    },
                    showing: tx,
                    covered: Ax,
                    coverPausesRefresh: !0,
                    keepsAd: Jx,
                    horizontalAlign: "start",
                    extraContrastBackgroundBox: "left",
                    noFillShowBloxdAdProbability: 0
                  })
                }), (0, ym.jsx)("div", {
                  ref: xx,
                  className: "RespawnMainContent",
                  children: (0, ym.jsxs)(TX.e, {
                    level: 3,
                    surface: "page",
                    className: gm()("RespawnMainContentInner", {
                      RespawnMainContentInnerPad: Ym
                    }),
                    children: [wm.current && (null === km || void 0 === km ? void 0 : km({
                      secondsLeft: fm.current,
                      totalSeconds: Um.current,
                      alive: hm.current,
                      showing: Km,
                      status: Tx
                    })), wm.current && !km && (0, ym.jsxs)("div", {
                      className: "AutoRespawnDeathInfo",
                      children: [(0, ym.jsxs)("div", {
                        className: "AutoRespawnDeathTitle FullyFancyText",
                        children: [(0, ym.jsx)(Nm.d, {
                          name: "skull",
                          className: "AutoRespawnDeathIcon"
                        }), Xm("respawnPage:youDied")]
                      }), (0, ym.jsx)("div", {
                        className: "AutoRespawnDeathCause FullyFancyText",
                        children: Tx
                      }), Kx && (0, ym.jsx)("div", {
                        className: "AutoRespawnStatus",
                        children: Kx
                      })]
                    }), !wm.current && (dx = (0, ym.jsxs)(ym.Fragment, {
                      children: [(0, ym.jsxs)("div", {
                        className: gm()("RespawnPageButtons", {
                          RespawnPageButtonsVertical: !Yx
                        }),
                        children: [dm && (0, ym.jsx)(dX.l, {
                          className: "RespawnPageButton",
                          padDefaultFocus: !0,
                          onClick: Sm,
                          disabled: !vx || !lm,
                          touchPressOn: "pointerup",
                          children: Sx(Xm("respawnPage:playAgain"))
                        }), sm && (0, ym.jsx)(dX.f, {
                          className: "RespawnPageButton",
                          onClick: gx,
                          padDefaultFocus: !dm,
                          padBack: "sessionBasedGame:stayInLobby" === rm,
                          disabled: !vx || !lm,
                          touchPressOn: "pointerup",
                          children: Sx(Xm(rm))
                        }), !(0, IX.is99NightsCrazyGamesBundle)() && (0, ym.jsx)(dX.T, {
                          className: "RespawnPageButton",
                          onClick: UX.e,
                          disabled: !vx || !lm,
                          touchPressOn: "pointerup",
                          children: Sx(Xm("respawnPage:exitGame"))
                        })]
                      }), Yx && (0, ym.jsxs)("div", {
                        className: "RespawnPageOtherGames",
                        children: [(0, ym.jsx)("div", {
                          className: "RespawnPanelSectionTitle",
                          children: Xm("respawnPage:orTry")
                        }), (0, ym.jsx)("div", {
                          className: "RespawnPageOtherGameThumbnails",
                          children: Yx.map((mm => (0, ym.jsx)(wX.f, {
                            source: {
                              type: "game",
                              gameNameWithVariation: mm
                            },
                            disabled: !vx || !lm,
                            gameWidth: "13rem",
                            hideDescription: !0,
                            hideFavourites: !0,
                            hideCcu: !0,
                            onClick: () => {
                              (0, tm.o)("inGameReplay"), am((0, SX.d)(mm))
                            }
                          }, mm)))
                        })]
                      })]
                    }), om ? om(dx, Km) : dx), Km && (0, ym.jsx)(CX, {})]
                  })
                }), (0, ym.jsx)("div", {
                  ref: mx,
                  className: "RespawnSideSquareBannerDiv"
                })]
              }), (0, ym.jsx)("div", {
                ref: Rm,
                className: "RespawnBottom",
                children: (0, xO.m)() && (0, ym.jsx)(rX.b, {
                  info: {
                    adType: "leaderboard",
                    adId: 1,
                    adAlias: "banner_respawn_2"
                  },
                  sizeInfo: {
                    parentRef: Rm
                  },
                  showing: tx,
                  covered: Ax,
                  coverPausesRefresh: !0,
                  keepsAd: Jx,
                  verticalAlign: "end",
                  extraContrastBackgroundBox: "bottom",
                  noFillShowBloxdAdProbability: 1
                })
              })]
            })]
          })
        })
      });
      var dx
    }));

    function DO(mm) {
      let {
        children: xm
      } = mm;
      return (0, qm.h)("connectedGame", (mm => mm.replay)) ? null : (0, Om.createElement)(Om.Fragment, null, xm)
    }
    var uO = Qm(39962),
      PO = Qm(1794),
      tO = Qm(10845),
      JO = Qm(10837),
      AO = Qm(10828);

    function ZO(mm) {
      let {
        children: xm
      } = mm;
      return (0, ym.jsx)("div", {
        className: "PostMatchTitleBand",
        children: xm
      })
    }

    function kO(mm) {
      let {
        view: xm
      } = mm;
      const {
        t: Qm
      } = (0, Zm.A)(), {
        report: am,
        winningGroup: Xm
      } = xm;
      if ("victory" === xm.result) return (0, ym.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Qm("postMatch:victory")
      });
      const Om = (0, tO.v)(xm),
        nm = null !== Om && void 0 !== Om ? Om : xm.winners[0];
      var gm;
      if ("teamWin" === am.outcome && void 0 !== Xm && void 0 === Om) return (0, ym.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, ym.jsx)(JO.p, {
          report: am,
          group: Xm
        }), " ", Qm(void 0 === (null === (gm = am.teamLabels) || void 0 === gm ? void 0 : gm[Xm.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === am.outcome && void 0 !== nm) {
        const mm = Qm("postMatch:playerWins", {
          name: nm.name
        });
        return (0, ym.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: oO(mm),
          children: mm
        })
      }
      return (0, ym.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Qm("draw" === am.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function oO(mm) {
      return {
        "--nameChars": Math.max([...mm].length, 1)
      }
    }

    function SO(mm) {
      let {
        report: xm,
        skip: Qm
      } = mm;
      const am = (0, qm.k)("players"),
        Xm = (0, Om.useMemo)((() => {
          var mm;
          return (0, tO.k)(xm, null !== (mm = am.localId) && void 0 !== mm ? mm : null)
        }), [xm, am.localId]),
        nm = aO(),
        Ym = XO();
      return (0, ym.jsx)(oX.e, {
        close: Qm,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: gm()("PostMatchScreen", "PostMatchTitleScreen", `Result-${Xm.result}`, {
          WithBanners: nm,
          WithSideBanner: nm && Ym
        }),
        cameraKeeper: !0,
        children: (0, ym.jsx)(ZO, {
          children: (0, ym.jsx)(kO, {
            view: Xm
          })
        })
      })
    }
    var TO = Qm(42781),
      rO = Qm(39970),
      dO = Qm(7322);
    const sO = (0, Om.lazy)((() => (0, PO.d)(Promise.all([Qm.e(328), Qm.e(327)]).then((() => Qm(55065))), (mm => mm.PostMatchWinners)))),
      GO = (0, Om.memo)((function() {
        var mm;
        const xm = (0, Jm.j)("postMatchReport"),
          Qm = (0, QO.j)(),
          am = (0, uO.f)(),
          Xm = !0 === Qm && !am,
          [nm, gm] = (0, Om.useState)(null),
          {
            isUiHidden: Ym
          } = (0, tm.s)(["isUiHidden"]),
          cm = null !== xm && Xm && nm !== xm.matchKey && !Ym,
          Km = null !== (mm = null === xm || void 0 === xm ? void 0 : xm.matchKey) && void 0 !== mm ? mm : null,
          em = (0, Om.useRef)({
            key: null,
            at: 0
          });
        null !== Km && em.current.key !== Km && (em.current = {
          key: Km,
          at: performance.now()
        });
        const Fm = (0, Jm.j)("postMatchLobby"),
          bm = (0, Om.useRef)({
            lobby: null,
            at: 0
          });
        bm.current.lobby !== Fm && (bm.current = {
          lobby: Fm,
          at: performance.now()
        }), (0, Om.useEffect)((() => {
          null === Km ? (0, QO.e)() : (0, QO.c)(Km)
        }), [Km]), (0, Om.useEffect)((() => {
          null !== Km && void 0 !== Qm && (0, QO.h)(Km, Qm)
        }), [Km, Qm]), (0, rO.n)(cm), (0, rO.c)(cm);
        const {
          titleShowing: Vm,
          skip: Dm
        } = function(mm, xm) {
          var Qm;
          const am = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.matchKey) && void 0 !== Qm ? Qm : null,
            Xm = (0, Om.useRef)({
              key: null,
              at: 0
            });
          xm && null !== am && Xm.current.key !== am && (Xm.current = {
            key: am,
            at: performance.now()
          });
          const nm = null !== mm && (0, tO.s)(mm) && Xm.current.key === am ? Xm.current.at + tO.e : null,
            [gm, Ym] = (0, Om.useState)(null),
            cm = null !== nm && gm !== nm && performance.now() < nm;
          return (0, Om.useEffect)((() => {
            if (null === nm || !cm) return;
            const mm = setTimeout((() => {
              Ym(nm)
            }), Math.max(nm - performance.now(), 0));
            return () => {
              clearTimeout(mm)
            }
          }), [nm, cm]), {
            titleShowing: cm,
            skip: () => {
              Ym(nm)
            }
          }
        }(xm, cm);
        return (0, ym.jsxs)(kX.d, {
          showing: cm,
          globallyUniqueKey: "PostMatchScreen",
          children: [cm && null !== xm && Vm && (0, ym.jsx)(SO, {
            report: xm,
            skip: Dm
          }), cm && null !== xm && !Vm && (0, ym.jsx)(hO, {
            report: xm,
            arrivedAt: em.current.at,
            lobbyStartsAt: fO(Fm, bm.current.at),
            close: () => {
              gm(xm.matchKey)
            }
          }, xm.matchKey)]
        })
      }));

    function fO(mm, xm) {
      if (null !== mm) return mm.neverStarts ? "never" : null === mm.startsInMs ? null : xm + mm.startsInMs
    }

    function hO(mm) {
      let {
        report: xm,
        arrivedAt: Qm,
        lobbyStartsAt: am,
        close: Xm
      } = mm;
      const nm = (0, qm.k)("players"),
        Ym = (0, Om.useMemo)((() => {
          var mm;
          return (0, tO.k)(xm, null !== (mm = nm.localId) && void 0 !== mm ? mm : null)
        }), [xm, nm.localId]),
        cm = (0, TO.e)("number" === typeof am ? am : Qm + 1e3 * xm.secsUntilLobby),
        Km = "number" === typeof am,
        [em] = (0, Om.useState)((() => performance.now())),
        Fm = (0, Om.useRef)({
          soon: Km,
          at: 0
        });
      Fm.current.soon !== Km && (Fm.current = {
        soon: Km,
        at: performance.now()
      });
      const bm = (0, rO.i)(em),
        Vm = (0, rO.k)(Fm.current.at),
        [Dm, um] = (0, Om.useState)(!1),
        Pm = Ym.advanced.length > 0,
        Jm = aO(),
        Am = XO(),
        {
          isTouchScreen: Zm
        } = (0, tm.s)(["isTouchScreen"]),
        km = Ym.winners.length > 0 && !Dm,
        om = (0, Om.useRef)(null),
        Sm = (0, Om.useRef)(null);
      return function(mm, xm) {
        (0, Om.useEffect)((() => {
          const Qm = mm.current,
            am = xm.current;
          if (!Qm || !am || "undefined" === typeof ResizeObserver) return;
          const Xm = new ResizeObserver((() => {
            Qm.style.setProperty("--postMatchHeaderSide", `${Math.floor(am.getBoundingClientRect().height)}px`)
          }));
          return Xm.observe(am, {
            box: "border-box"
          }), () => {
            Xm.disconnect()
          }
        }), [mm, xm])
      }(om, Sm), (0, ym.jsx)(oX.e, {
        close: Xm,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: gm()("PostMatchScreen", `Result-${Ym.result}`, {
          WithBanners: Jm,
          WithSideBanner: Jm && Am,
          TouchScreen: Zm
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, ym.jsxs)("div", {
          className: "PostMatchLayout",
          ref: om,
          children: [(0, ym.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, ym.jsx)(wO, {
              view: Ym
            }), km && (0, ym.jsx)(Om.Suspense, {
              fallback: null,
              children: (0, ym.jsx)(sO, {
                view: Ym
              })
            }), (0, ym.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: Sm,
              children: ["never" !== am && (0, ym.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === am ? (0, ym.jsx)(NO, {}) : (0, ym.jsx)(UO, {
                  seconds: cm
                })
              }), (0, ym.jsx)(EO, {
                enabled: bm,
                settled: Vm,
                close: Xm,
                inLobby: void 0 !== am,
                startingSoon: Km,
                advancedToggle: Pm ? {
                  open: Dm,
                  toggle: () => {
                    um(!Dm)
                  }
                } : null
              }), (0, ym.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: dO.d
              })]
            })]
          }), (0, ym.jsx)(AO.f, {
            report: xm,
            view: Ym,
            advancedOpen: Dm
          })]
        })
      })
    }

    function UO(mm) {
      let {
        seconds: xm
      } = mm;
      const {
        t: Qm
      } = (0, Zm.A)();
      return (0, ym.jsx)(ym.Fragment, {
        children: Qm("postMatch:nextGameIn", {
          seconds: String(xm)
        })
      })
    }

    function NO() {
      const {
        t: mm
      } = (0, Zm.A)();
      return (0, ym.jsx)(ym.Fragment, {
        children: mm("clientGameLobby:waiting")
      })
    }

    function wO(mm) {
      var xm;
      let {
        view: Qm
      } = mm;
      const {
        t: am
      } = (0, Zm.A)(), {
        report: Xm,
        result: Om
      } = Qm, nm = Qm.winningGroup;
      return (0, ym.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, ym.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: am(AO.d[Om])
        }), (0, ym.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== Xm.headline && (0, ym.jsx)(Km.b, {
            text: Xm.headline
          }), null === Xm.headline && void 0 !== nm && (0, ym.jsxs)("span", {
            children: [(0, ym.jsx)(JO.p, {
              report: Xm,
              group: nm
            }), " ", am(void 0 === (null === (xm = Xm.teamLabels) || void 0 === xm ? void 0 : xm[nm.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === Xm.headline && void 0 === nm && !Xm.teams && (0, ym.jsx)(IO, {
            view: Qm
          })]
        })]
      })
    }

    function IO(mm) {
      let {
        view: xm
      } = mm;
      const {
        t: Qm
      } = (0, Zm.A)(), {
        local: am
      } = xm, Xm = xm.rows.filter((mm => !0 !== mm.left)), Om = Xm.find((mm => mm.won)), nm = Xm.filter((mm => !mm.isLocal));
      if (null !== am && am.won) {
        var gm, Ym;
        if (2 === Xm.length) return (0, ym.jsx)("span", {
          children: Qm("postMatch:youBeat", {
            name: null !== (gm = null === (Ym = nm[0]) || void 0 === Ym ? void 0 : Ym.name) && void 0 !== gm ? gm : ""
          })
        });
        if (Xm.length < 2) return null
      }
      return null !== am && Xm.length > 2 && (0, tO.l)(xm.report) ? (0, ym.jsxs)("span", {
        children: [Qm("postMatch:yourPlace", {
          place: String((0, tO.n)(am)),
          count: String(xm.rows.length)
        }), !am.won && void 0 !== Om && ` \xb7 ${Qm("postMatch:playerWins",{name:Om.name})}`]
      }) : void 0 !== Om ? (0, ym.jsx)("span", {
        children: Qm("postMatch:playerWins", {
          name: Om.name
        })
      }) : null
    }

    function EO(mm) {
      let {
        enabled: xm,
        settled: Qm,
        close: am,
        inLobby: Xm,
        startingSoon: Om,
        advancedToggle: nm
      } = mm;
      const {
        t: gm
      } = (0, Zm.A)(), Ym = (0, gO.b)(), cm = (0, Jm.j)("usePlayAgainButton");
      return (0, ym.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== nm && (0, ym.jsxs)(dX.g, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: nm.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: nm.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, ym.jsx)(Nm.d, {
            name: nm.open ? "arrow-left" : "list"
          }), " ", gm(nm.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), Om && (0, ym.jsx)(dX.l, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            Qm && (nO(), am())
          },
          analyticsClick: Qm ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !xm,
          touchPressOn: "pointerup",
          children: gm("postMatch:playInLobby")
        }), !Om && (0, ym.jsx)(dX.f, {
          className: "PostMatchAction",
          onClick: () => {
            Qm && (Xm && nO(), am())
          },
          analyticsClick: Qm ? {
            id: "post_match.stay",
            value: Xm ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !cm,
          padBack: !Xm,
          disabled: !xm,
          touchPressOn: "pointerup",
          children: gm("sessionBasedGame:stayInLobby")
        }), !Om && cm && (0, ym.jsx)(dX.l, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: Qm ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            Qm && Ym()
          },
          disabled: !xm,
          touchPressOn: "pointerup",
          children: gm("respawnPage:playAgain")
        }), (0, IX.is99NightsCrazyGamesBundle)() ? (0, ym.jsx)(dX.e, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            xm && Qm && (0, UX.e)()
          },
          padDestructive: !0,
          children: gm("homePage:backToGames")
        }) : (0, ym.jsx)(dX.T, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: Qm ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            Qm && (0, UX.e)()
          },
          disabled: !xm,
          touchPressOn: "pointerup",
          children: gm("respawnPage:exitGame")
        })]
      })
    }
    Qm(39685);
    var BO = Qm(42787),
      pO = Qm(42792),
      lO = Qm(39661),
      MO = Qm(39677);
    const iO = (0, Om.memo)((function() {
      var mm;
      const {
        isTouchScreen: xm,
        clientEscMenuOptions: Qm,
        scriptedCameraFacing: am,
        crosshairShownOverride: Xm,
        crosshairGameView: nm
      } = (0, tm.s)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), gm = (0, Jm.j)("gunshotOrigin"), Ym = (0, Om.useRef)(null), Km = (0, Om.useRef)(!1), [em, Fm] = (0, Om.useState)(WO);
      (0, cm.d)("cameraZoomSet", Fm), (0, Om.useEffect)((() => {
        Fm(WO())
      }), []);
      const bm = (0, qm.k)("heldItemAim"),
        Vm = (0, xQ.l)(),
        Dm = (0, Jm.j)("_spectatorHud"),
        um = null !== (mm = null === Dm || void 0 === Dm ? void 0 : Dm.watchingId) && void 0 !== mm ? mm : null,
        Pm = !0 === (null === Dm || void 0 === Dm ? void 0 : Dm.close),
        Am = null === Dm || void 0 === Dm ? void 0 : Dm.viewedCrosshair,
        Zm = null === Dm || void 0 === Dm ? void 0 : Dm.holdsGun,
        km = (0, Om.useMemo)((() => function(mm, xm) {
          if (null === mm || void 0 === mm || null === mm.watchingId || !mm.close) return null;
          const Qm = void 0 === mm.viewedCrosshair ? null : (0, mQ.g)(mm.viewedCrosshair);
          return {
            settings: null !== Qm && void 0 !== Qm ? Qm : xm,
            gun: !0 === mm.holdsGun
          }
        }({
          watchingId: um,
          close: Pm,
          viewedCrosshair: Am,
          holdsGun: Zm
        }, Vm)), [um, Pm, Am, Zm, Vm]),
        om = null === km ? bm.gun : km.gun,
        Sm = null === km ? Vm : km.settings,
        Tm = (0, Om.useRef)(Sm);
      Tm.current = Sm;
      const rm = (0, Om.useRef)(!0);
      rm.current = null === km;
      const [dm, sm] = (0, Om.useState)(!1);
      (0, Om.useEffect)((() => (0, pO.g)("crosshairAccuracy", HO)), []), (0, cm.d)("mouseState", (mm => {
        var xm;
        let {
          isDown: Qm
        } = mm;
        const am = Qm && rm.current;
        Km.current = am, null === (xm = Ym.current) || void 0 === xm || xm.call(Ym, am), "shapes" === Tm.current.style && sm(am)
      }));
      const Gm = (0, lO.f)(xm, Qm.touchActionButtons),
        fm = (0, BO.e)(nm, Xm);
      if (null !== km) {
        if (!1 === fm) return null
      } else {
        if (!(null !== fm && void 0 !== fm ? fm : (0, BO.j)(bm, em > 1, Gm, gm))) return null;
        if ("movement" === am || "cursor" === am) return null
      }
      return (0, ym.jsxs)(ym.Fragment, {
        children: [om && (0, ym.jsx)(an, {
          custom: Sm.forGuns && "shapes" === Sm.style ? Sm : null,
          touch: xm,
          watched: null !== km
        }), !om && (0, ym.jsx)(MO.e, {
          settings: Sm,
          touch: xm,
          pressRef: Ym,
          pressed: "shapes" === Sm.style ? dm : Km.current
        })]
      })
    }));

    function WO() {
      return bm.gameBridge.lookup("cameraZoom", null)
    }
    const jO = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      qO = {
        current: null
      },
      zO = {
        current: null
      };
    let LO = 0,
      CO = 0,
      RO = !1;

    function HO(mm) {
      CO = mm, jO[0].current || qO.current || zO.current ? Qn(mn()) : LO = mm
    }

    function mn() {
      return RO ? 0 : CO
    }

    function xn(mm) {
      return ((0, BO.i)(mm) - (0, BO.i)(0)) * window.innerHeight / 100
    }

    function Qn(mm) {
      var xm;
      if (null === (xm = zO.current) || void 0 === xm || xm.call(zO, xn(mm)), jO[0].current) {
        const xm = `${(0,BO.i)(mm)}vh`;
        jO[0].current.style.transform = `translateX(calc(0px - ${xm}))`, jO[1].current.style.transform = `translateX(calc(0px + ${xm}))`, jO[2].current.style.transform = `translateY(calc(0px - ${xm}))`, jO[3].current.style.transform = `translateY(calc(0px + ${xm}))`
      }
      qO.current && (qO.current.style.filter = `blur(${Math.round(mm/10)}px)`)
    }

    function an(mm) {
      let {
        custom: xm,
        touch: Qm,
        watched: am
      } = mm;
      const Xm = (0, cm.h)("aimingOverlay", "none"),
        nm = "1.2vh",
        gm = "0.3vh";
      (0, Om.useEffect)((() => {
        LO && !RO && Qn(LO)
      }), []);
      const Ym = (0, Om.useRef)(null !== xm),
        Km = (0, Om.useRef)(!1);
      return (0, Om.useLayoutEffect)((() => {
        var mm;
        (RO = am, xm) ? null === (mm = zO.current) || void 0 === mm || mm.call(zO, xn(mn())): (Ym.current || am || Km.current) && Qn(mn());
        Ym.current = null !== xm, Km.current = am
      }), [xm, am]), (0, Om.useLayoutEffect)((() => () => {
        RO = !1
      }), []), (0, ym.jsxs)(ym.Fragment, {
        children: ["sniper" === Xm && (0, ym.jsxs)("div", {
          ref: qO,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, ym.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, ym.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, ym.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, ym.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, ym.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Xm ? 0 : 1
          },
          children: [xm && (0, ym.jsx)(MO.e, {
            settings: xm,
            touch: Qm,
            spreadRef: zO
          }), !xm && (0, ym.jsxs)(ym.Fragment, {
            children: [(0, ym.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: nm,
                height: gm,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: jO[0]
            }), (0, ym.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: nm,
                height: gm,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: jO[1]
            }), (0, ym.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: gm,
                height: nm,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: jO[2]
            }), (0, ym.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: gm,
                height: nm,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: jO[3]
            })]
          })]
        })]
      })
    }
    const Xn = [{
        opacity: 1,
        transform: "scale(1.5)",
        offset: 0
      }, {
        opacity: 1,
        transform: "scale(1)",
        offset: .25
      }, {
        opacity: 0,
        transform: "scale(0.85)",
        offset: 1
      }],
      On = [{
        opacity: 1,
        transform: "scale(1.7)",
        offset: 0
      }, {
        opacity: 1,
        transform: "scale(1.1)",
        offset: .2
      }, {
        opacity: .9,
        transform: "scale(1)",
        offset: .5
      }, {
        opacity: 0,
        transform: "scale(0.85)",
        offset: 1
      }],
      nn = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      gn = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      Yn = (0, Om.memo)((function() {
        const mm = (0, Om.useRef)(null),
          xm = (0, Om.useRef)(null);

        function Qm(Qm) {
          var am;
          let {
            tm: Xm,
            screenPos: Om
          } = Qm;
          const nm = mm.current;
          null === (am = xm.current) || void 0 === am || am.cancel(), nm.classList.remove("HitmarkerCrit"), Om ? (nm.style.left = `${Om.x}%`, nm.style.top = `${Om.y}%`) : (nm.style.left = "50%", nm.style.top = "50%"), nm.style.rotate = 16 * (Math.random() - .5) + "deg", Xm && nm.classList.add("HitmarkerCrit");
          const gm = nm.animate(Xm ? On : Xn, Xm ? gn : nn);
          xm.current = gm, gm.onfinish = () => {
            nm.classList.remove("HitmarkerCrit")
          }
        }
        return (0, cm.d)("localGunHitmarker", (mm => {
          let {
            tm: xm
          } = mm;
          Qm({
            tm: xm
          })
        })), (0, cm.d)("yourAttackHit", (mm => {
          let {
            tm: xm,
            screenPos: am
          } = mm;
          Qm({
            tm: xm,
            screenPos: tm.e.get("isTouchScreen") ? am : void 0
          })
        })), (0, cm.d)("sendHitmarker", (mm => {
          let {
            tm: xm,
            screenPos: am
          } = mm;
          Qm({
            tm: xm,
            screenPos: am
          })
        })), (0, ym.jsxs)("div", {
          ref: mm,
          className: "Hitmarker",
          children: [(0, ym.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, ym.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, ym.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, ym.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var vn = Qm(13502);

    function cn() {
      const mm = (0, Om.useRef)(!0);
      return (0, cm.d)("localBlockMined", (() => {
        CQ.f.play("blockMined")
      })), (0, cm.d)("yourAttackHit", (0, vn.k)((() => {
        CQ.f.play("hitLanded")
      }))), (0, cm.d)("localGunHitmarker", (() => {
        CQ.f.play("hitLanded")
      })), (0, cm.d)("damagedByOtherPlayer", (0, vn.k)((() => {
        CQ.f.play("damageTaken")
      }))), (0, qm.c)("localPlayerAliveSet", (xm => {
        !xm && mm.current && CQ.f.play("death"), mm.current = xm
      })), null
    }
    var Kn = Qm(5154),
      yn = Qm.n(Kn),
      en = Qm(2764),
      Fn = Qm(2750),
      bn = Qm(6955),
      Vn = Qm(39771),
      Dn = Qm(2325);
    const un = [0, 0, 1.35, 1.2, 1.1, 1.1, 1.05],
      Pn = un[4];

    function tn(mm, xm) {
      const {
        top: Qm
      } = mm.getBoundingClientRect(), am = [], Xm = mm => {
        const xm = am.filter((xm => xm <= mm));
        return xm.length > 0 ? Math.max(...xm) : null
      };
      for (const gm of null !== (Om = null === (nm = mm.querySelector(".TextFromServer")) || void 0 === nm ? void 0 : nm.children) && void 0 !== Om ? Om : []) {
        var Om, nm;
        for (const mm of gm.getClientRects()) {
          if (0 === mm.width) continue;
          const Om = mm.bottom - Qm;
          if (Om > xm) return Xm(Om - mm.height / 2);
          am.push(Om)
        }
      }
      return Xm(xm)
    }

    function Jn(mm, xm, Qm) {
      mm.style[xm] !== Qm && (mm.style[xm] = Qm)
    }

    function An(mm) {
      const xm = mm.querySelector(".RightInfoDivInner"),
        Qm = mm.parentElement,
        am = Qm.parentElement;
      let Xm = 0,
        Om = 0,
        nm = !1,
        gm = 0,
        Ym = 0,
        cm = null,
        Km = 0,
        ym = 0,
        em = 0,
        Fm = "",
        bm = 0,
        Vm = [],
        Dm = null,
        um = null,
        Pm = null;
      const tm = () => xm.getBoundingClientRect().height,
        Jm = xm => {
          Xm = xm, mm.toggleAttribute("data-gaps", Xm > 0), mm.toggleAttribute("data-tight", Xm >= 2), mm.toggleAttribute("data-no-lead", Xm >= 5), mm.toggleAttribute("data-no-gaps", Xm >= 6), Xm >= 2 ? mm.style.setProperty("--tight-line-height", String(un[Xm])) : mm.style.removeProperty("--tight-line-height")
        },
        Am = () => xm.hasAttribute("data-ranks"),
        Zm = () => {
          Xm < 2 ? Qm.style.removeProperty(Vx.i) : Qm.style.setProperty(Vx.i, `${Math.max(0,Om-Qm.offsetWidth)}px`)
        },
        km = xm => {
          nm = xm, mm.toggleAttribute("data-scrolls", xm)
        },
        om = () => {
          null !== cm && (clearTimeout(cm), cm = null), Km = 0
        },
        Sm = () => {
          om(), Jm(0), km(!1), pm(), Qm.style.removeProperty(Vx.i)
        },
        Tm = () => {
          const mm = Km;
          0 !== mm ? (om(), Jm(mm), Zm()) : Sm()
        },
        rm = (xm, Qm) => Xm > 0 ? xm <= Qm + .5 : xm <= Qm + Dn.e || mm.scrollHeight <= mm.clientHeight + Dn.e,
        dm = (xm, am) => {
          nm || (ym = mm.offsetHeight - mm.clientHeight);
          const gm = am - ym;
          if (rm(xm, gm)) return Xm > 0 && (mm => {
            const xm = Xm;
            let Qm = Km;
            for (; Qm < xm && (Jm(Qm), !rm(tm(), mm)); Qm++);
            Jm(xm), Qm !== xm ? (Km = Qm, cm ??= setTimeout(Tm, 1e4)) : om()
          })(gm), xm;
          om();
          let Ym = xm;
          for (; !rm(Ym, gm) && Xm < (Am() ? 6 : 4);) Xm + 1 === 2 && (Om = Qm.offsetWidth), Jm(Xm + 1), Zm(), Ym = tm();
          return Ym
        },
        sm = xm => xm - (mm.getBoundingClientRect().top - Qm.getBoundingClientRect().top),
        Gm = mm => mm.isPinned && "heading" === mm.kind,
        fm = mm => mm.isPinned && !mm.isTopOnly,
        hm = Qm => {
          const am = parseFloat(getComputedStyle(xm).paddingTop) || 0;
          let Xm = am;
          const Om = [...xm.querySelectorAll(".RightInfoRow")].map((mm => {
              const {
                height: xm
              } = mm.getBoundingClientRect(), Qm = {
                element: mm,
                kind: mm.dataset.row,
                top: Xm,
                height: xm,
                isPinned: !1,
                isTopOnly: !1,
                above: 0,
                below: 0
              };
              return Xm += xm, Qm
            })),
            nm = mm => Om.filter((xm => xm.kind === mm)),
            gm = nm("heading"),
            Ym = nm("own"),
            cm = 1 === gm.length,
            Km = mm.classList.contains("NoBackground") ? [] : [...cm || Am() ? [...Ym, ...gm] : [...gm, ...Ym], ...nm("clock")];
          let ym = Qm - (Am() ? am : 2 * Um(Om));
          for (const mm of Km) {
            const {
              needs: xm
            } = mm.element.dataset, Qm = Om.filter((Qm => void 0 !== xm && Qm.kind === xm && Qm.top < mm.top)), am = [mm, ...Qm.slice(-1)].filter((mm => {
              let {
                isPinned: xm
              } = mm;
              return !xm
            })), Xm = am.reduce(((mm, xm) => mm + xm.height), 0);
            if (Xm <= ym) {
              for (const mm of am) mm.isPinned = !0;
              ym -= Xm
            }
          }
          cm && (gm[0].isTopOnly = !Ym.some((mm => mm.isPinned && mm.top > gm[0].top)));
          let em = 0;
          for (const mm of Om) mm.above = em, em += Gm(mm) ? mm.height : 0;
          let Fm = 0;
          for (const mm of [...Om].reverse()) mm.below = Fm, Fm += fm(mm) ? mm.height : 0;
          return Om
        },
        Um = mm => {
          var xm;
          const Qm = mm.filter((mm => {
            let {
              kind: xm
            } = mm;
            return "text" === xm
          })).map((mm => {
            let {
              height: xm
            } = mm;
            return xm
          })).sort(((mm, xm) => mm - xm));
          return null !== (xm = Qm[Math.floor(Qm.length / 2)]) && void 0 !== xm ? xm : 0
        },
        Nm = (xm, Qm) => xm.find((xm => !fm(xm) && xm.top + xm.height > Qm + mm.clientHeight - xm.below + 1)),
        wm = xm => {
          var Qm;
          if (um = null, null === Dm) return;
          const am = Nm(xm, Dm),
            Xm = am ? Dm + mm.clientHeight - am.below - am.top : 0;
          if (!am || Xm <= 1) return;
          const Om = null !== (Qm = tn(am.element, Xm + .5)) && void 0 !== Qm ? Qm : 0;
          Xm - Om < 2 * Um(xm) && (um = {
            element: am.element,
            clip: am.height - Om
          })
        },
        Im = () => null !== Dm && Math.abs(mm.scrollTop - Dm) <= 1 ? Dm : mm.scrollTop,
        Em = () => {
          Bm(), (() => {
            var mm;
            const xm = nm && Im() === Dm ? um : null;
            Pm && Pm !== (null === xm || void 0 === xm ? void 0 : xm.element) && Jn(Pm, "clipPath", ""), xm && Jn(xm.element, "clipPath", `inset(0px 0px ${xm.clip.toFixed(1)}px)`), Pm = null !== (mm = null === xm || void 0 === xm ? void 0 : xm.element) && void 0 !== mm ? mm : null
          })()
        },
        Bm = () => {
          if (0 === Vm.length) return;
          const {
            scrollTop: xm,
            clientHeight: Qm
          } = mm;
          for (const mm of Vm) {
            const am = Gm(mm) && mm.top < xm + mm.above - 1,
              Xm = fm(mm) && mm.top + mm.height > xm + Qm - mm.below + 1;
            mm.element.toggleAttribute("data-displaced", am || Xm)
          }
        },
        pm = () => {
          var Qm, Om;
          const gm = .9 * em,
            Ym = nm ? sm(am.getBoundingClientRect().height) - gm : 0;
          bm = Ym;
          const cm = nm ? hm(Ym) : [],
            Km = null !== (Qm = null === (Om = cm[0]) || void 0 === Om ? void 0 : Om.top) && void 0 !== Qm ? Qm : 0,
            ym = cm.reduce(((mm, xm) => mm + (xm.isPinned ? xm.height : 0)), 0);
          let Fm = Am() && ym > 0 ? Km + ym : 0,
            um = Fm;
          for (const mm of cm) {
            const xm = mm.top + mm.height + mm.below;
            if (xm > Ym) {
              const xm = tn(mm.element, Ym - mm.below - mm.top);
              null !== xm && (Fm = mm.top + xm + mm.below, um = Fm);
              break
            }
            Fm = xm, um = "gap" === mm.kind || "none" === mm.kind ? um : xm
          }
          const Pm = (6 === Xm ? un[Xm] : Pn) * parseFloat(getComputedStyle(xm).fontSize),
            tm = nm && um - Km < 2 * Pm - .5 && Ym - Km < 4 * Pm;
          mm.toggleAttribute("data-no-room", tm);
          const Jm = nm && Fm >= Ym / 2,
            Zm = Math.floor(Fm + gm);
          Jn(mm, "maxHeight", Jm ? `${Zm}px` : "");
          const km = Jm ? xm.getBoundingClientRect().height - (Zm - gm) : 0,
            om = cm.find((mm => !Gm(mm) && mm.height > 0 && mm.top - mm.above >= km)),
            Sm = Jm && om ? om.top - om.above - km : 0;
          Jn(xm, "marginBottom", Sm > 0 && Sm < 2 * Um(cm) ? `${Sm.toFixed(1)}px` : ""), Vm = cm.filter((mm => mm.isPinned));
          for (const mm of xm.querySelectorAll("[data-pinned]")) Vm.some((xm => xm.element === mm)) || (mm.removeAttribute("data-pinned"), mm.removeAttribute("data-displaced"), Jn(mm, "top", ""), Jn(mm, "bottom", ""));
          for (const mm of Vm) mm.element.toggleAttribute("data-pinned", !0), Jn(mm.element, "top", Gm(mm) ? `${mm.above}px` : ""), Jn(mm.element, "bottom", fm(mm) ? `${mm.below}px` : "");
          nm || (Dm = null), wm(cm), Em()
        },
        lm = xm => {
          const {
            left: Qm,
            right: am,
            bottom: Xm
          } = mm.getBoundingClientRect(), Om = xm.clientY >= Xm - 36 && Math.abs(xm.clientX - (Qm + am) / 2) <= 36, gm = xm.target instanceof Element && xm.target.closest(".ClickableIndividualText"), {
            clientHeight: Ym,
            scrollHeight: cm
          } = mm, Km = Im();
          if (!nm || !Om || gm || Km + Ym >= cm - Dn.e) return;
          (0, ox.q)();
          const ym = hm(bm),
            em = Nm(ym, Km),
            Fm = em ? em.top - em.above : 0;
          Dm = Math.min(Fm > Km + 2 ? Fm : Km + Ym / 2, cm - Ym), wm(ym), mm.scrollTo({
            top: Dm,
            behavior: "smooth"
          })
        },
        Mm = () => {
          em = parseFloat(getComputedStyle(document.documentElement).fontSize);
          const mm = `${window.innerWidth} ${em} ${Am()}`;
          mm !== Fm && (Fm = mm, gm = 0, Sm());
          let xm = tm();
          const Qm = sm((0, YO.b)(am).height);
          0 === xm || Qm <= 0 || (xm === gm && Qm === Ym || (gm = xm, Ym = Qm, xm = dm(xm, Qm)), km(!rm(xm, sm(am.getBoundingClientRect().height) - ym)), pm())
        },
        im = new ResizeObserver(Mm);
      im.observe(xm), im.observe(Qm), im.observe(am);
      let Wm = 0;
      const jm = new MutationObserver((() => {
        nm && (cancelAnimationFrame(Wm), Wm = requestAnimationFrame(pm))
      }));
      return jm.observe(xm, {
        attributeFilter: ["style", "data-row", "data-needs"],
        characterData: !0,
        childList: !0,
        subtree: !0
      }), jm.observe(mm, {
        attributeFilter: ["class"]
      }), mm.addEventListener("click", lm), mm.addEventListener("scroll", Em, {
        passive: !0
      }), {
        layout: Mm,
        clear: () => {
          mm.removeEventListener("click", lm), mm.removeEventListener("scroll", Em), im.disconnect(), jm.disconnect(), cancelAnimationFrame(Wm), Sm()
        }
      }
    }
    const Zn = im.Zc ? 7e7 : 7e3,
      kn = yn()("#ffffff").alpha(.5).string();

    function Sn(mm) {
      const xm = (0, bn.e)(mm);
      return void 0 !== xm && "Gun" === (0, Vn.itemTypeOf)(xm)
    }

    function Tn(mm) {
      if (!mm) return console.error(`Killfeed colour was ${mm}`), null;
      try {
        return yn()(mm)
      } catch {
        return console.warn(`Killfeed colour ${mm} is not a colour`), null
      }
    }

    function rn(mm) {
      return (0, vn.g)(mm.id, (() => mm.local))
    }
    const dn = "MeasuringRows",
      sn = "NoRoom";

    function Gn(mm) {
      const xm = mm.closest(".RightElements"),
        Qm = null === xm || void 0 === xm ? void 0 : xm.querySelector(".RightInfoDivContainer"),
        am = null === Qm || void 0 === Qm ? void 0 : Qm.querySelector(".RightInfoDivInner[data-ranks]");
      if (!xm || !Qm || !am) return 0;
      const Xm = xm.getBoundingClientRect().bottom - parseFloat(getComputedStyle(xm).paddingBottom);
      return Math.max(0, Qm.getBoundingClientRect().top + function(mm) {
        const xm = parseFloat(getComputedStyle(document.documentElement).fontSize);
        return [...mm.querySelectorAll('.RightInfoRow[data-row="heading"], .RightInfoRow[data-row="own"]')].reduce(((mm, xm) => mm + xm.getBoundingClientRect().height), (parseFloat(getComputedStyle(mm).paddingTop) || 0) + .9 * xm)
      }(am) - Xm)
    }

    function fn(mm) {
      const [xm, Qm] = (0, Om.useState)(0), am = (0, Om.useCallback)((mm => {
        const xm = () => {
            var xm, am, Xm, Om;
            mm.classList.add(dn);
            const nm = [...mm.querySelectorAll(":scope > .IndividualKillWrapper")],
              gm = nm.map((mm => mm.getBoundingClientRect()));
            let Ym = gm.length > 0 ? Gn(mm) : 0;
            const cm = Ym > 0 ? function(mm) {
              return (parseFloat(getComputedStyle(mm[0]).marginTop) || 0) + (parseFloat(getComputedStyle(mm.at(-1)).marginBottom) || 0)
            }(nm) : 0;
            mm.classList.remove(dn);
            const Km = Math.max(0, gm.findIndex((mm => {
                let {
                  top: xm,
                  bottom: Qm
                } = mm;
                return Qm > xm
              }))),
              ym = null !== (xm = null === (am = gm[Km]) || void 0 === am ? void 0 : am.top) && void 0 !== xm ? xm : 0,
              em = null !== (Xm = null === (Om = gm.at(-1)) || void 0 === Om ? void 0 : Om.bottom) && void 0 !== Xm ? Xm : 0;
            Ym > em - ym + cm && (Ym = 0);
            const Fm = [];
            let bm = 1 / 0,
              Vm = -1 / 0;
            for (let mm = gm.length - 1; mm >= 0; mm--) bm = Math.min(bm, gm[mm].left), Vm = Math.max(Vm, gm[mm].right), Fm[mm] = {
              left: bm,
              right: Vm
            };
            let Dm = Km;
            for (; Dm < gm.length;) {
              const mm = gm[Dm].top - ym;
              if (mm < Ym) {
                Dm++;
                continue
              }
              const xm = (0, Vx.m)(Fm[Dm].left, Fm[Dm].right, ym);
              if (null === xm || em - mm <= xm - Vx.h) break;
              Dm++
            }
            Qm(Dm)
          },
          am = document.querySelector(vO.f),
          Xm = new ResizeObserver(xm);
        return am && Xm.observe(am), xm(), {
          layout: xm,
          clear: () => {
            Xm.disconnect(), Qm(0)
          }
        }
      }), []), Xm = (0, Vx.u)(mm, am);
      return (0, Om.useLayoutEffect)((() => {
        Xm()
      })), (0, cm.d)(vO.d, Xm), xm
    }
    const hn = (0, Om.memo)((function() {
        const {
          t: mm
        } = (0, Zm.A)(), xm = (0, Om.useRef)([]), Qm = (0, Em.d)(), [am, Xm] = (0, Om.useState)(null), nm = fn(am), {
          isTouchScreen: Ym
        } = (0, tm.s)(["isTouchScreen"]), Km = (0, UQ.c)("experimentalNewHud") && Ym;
        (0, cm.d)(Xx.i, Qm), (0, qm.c)("kill", (function(am) {
          var Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm;
          const {
            killer: Vm,
            victim: Dm,
            withItem: um,
            killstreak: Pm
          } = am, tm = xm.current;
          if (tm.length >= 3) {
            const mm = tm.shift();
            clearTimeout(mm.timeout)
          }
          const Jm = bm.gameBridge.latest("hiddenPlayerNames"),
            Am = (0, Xx.p)(),
            Zm = Tn(Vm.colour),
            km = Tn(Dm.colour),
            om = {
              deadName: EX(Dm, mm),
              killerName: EX(Vm, mm),
              isFriend: {
                killer: (0, en.h)(Vm.realName, Jm),
                dead: (0, en.h)(Dm.realName, Jm)
              },
              withItem: um,
              wasHeadshot: null !== Vm.id && null !== Dm.id && null !== (Xm = null === Am || void 0 === Am || null === (Om = Am.headshot) || void 0 === Om ? void 0 : Om.call(Am, Vm.id, Dm.id)) && void 0 !== Xm && Xm,
              killstreakLabel: Pm >= 2 && null !== (nm = null === Am || void 0 === Am || null === (gm = Am.streakLabel) || void 0 === gm ? void 0 : gm.call(Am, Pm)) && void 0 !== nm ? nm : null,
              killstreak: Pm,
              isLocal: rn(Vm) || rn(Dm),
              timeout: setTimeout((() => {
                tm.shift(), Qm()
              }), Zn),
              reactId: `${null!==(Ym=Vm.id)&&void 0!==Ym?Ym:Vm.shownName}|${null!==(cm=Dm.id)&&void 0!==cm?cm:Dm.shownName}|${Date.now()}`,
              kill: am,
              arrivedAt: performance.now(),
              killerBackground: null !== (Km = null === Zm || void 0 === Zm ? void 0 : Zm.alpha(.5).string()) && void 0 !== Km ? Km : kn,
              deadBackground: null !== (ym = null === km || void 0 === km ? void 0 : km.alpha(.5).string()) && void 0 !== ym ? ym : kn,
              killerColour: null !== (em = null === Zm || void 0 === Zm ? void 0 : Zm.string()) && void 0 !== em ? em : null,
              deadColour: null !== (Fm = null === km || void 0 === km ? void 0 : km.string()) && void 0 !== Fm ? Fm : null
            };
          tm.push(om), Qm()
        })), (0, Om.useEffect)((() => {
          const mm = xm.current;
          return () => {
            for (; mm.length > 0;) {
              const {
                timeout: xm
              } = mm.pop();
              clearTimeout(xm)
            }
          }
        }), []);
        const em = (0, Xx.p)(),
          Fm = new Set(xm.current.slice(0, nm).map((mm => {
            let {
              reactId: xm
            } = mm;
            return xm
          })));
        return (0, ym.jsx)("div", {
          ref: Xm,
          className: gm()("Killfeed", {
            TouchLarge: Km
          }),
          children: xm.current.map((mm => {
            var xm, Qm, am;
            let {
              kill: Xm,
              arrivedAt: Om,
              deadName: nm,
              killerName: Ym,
              withItem: cm,
              wasHeadshot: Km,
              killstreak: bm,
              killstreakLabel: Vm,
              isLocal: Dm,
              killerBackground: um,
              deadBackground: Pm,
              killerColour: tm,
              deadColour: Jm,
              reactId: Am,
              isFriend: Zm
            } = mm;
            const km = null !== (xm = null === em || void 0 === em || null === (Qm = em.mark) || void 0 === Qm ? void 0 : Qm.call(em, Xm, Om)) && void 0 !== xm ? xm : null;
            return (0, ym.jsxs)(TX.e, {
              level: 3,
              className: gm()("IndividualKillWrapper SmallTextLight", null === km || void 0 === km ? void 0 : km.className, {
                Local: Dm,
                [sn]: Fm.has(Am)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${um} calc(100% - 10rem), ${Pm} 100%)`,
                "--killfeedKillerColour": null !== tm && void 0 !== tm ? tm : void 0,
                "--killfeedDeadColour": null !== Jm && void 0 !== Jm ? Jm : void 0
              },
              children: [bm >= 2 && null === Vm && (0, ym.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, im.w)(bm)
              }), (0, ym.jsx)("div", {
                className: "KillfeedKillerName",
                children: Ym
              }), Zm.killer && (0, ym.jsx)(Fn.c, {}), null !== Vm && (0, ym.jsx)("div", {
                className: "KillfeedKillstreak",
                children: Vm
              }), (0, ym.jsx)("div", {
                className: gm()("KillfeedItem", {
                  Gun: Sn(cm)
                }),
                children: (0, ym.jsx)(hm.d, {
                  itemName: cm,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), Km ? (0, ym.jsx)(Nm.d, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === km || void 0 === km ? void 0 : km.tag) && (0, ym.jsx)("div", {
                className: "KillfeedTag",
                children: km.tag
              }), (0, ym.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (am = null === km || void 0 === km ? void 0 : km.victimName) && void 0 !== am ? am : nm
              }), Zm.dead && (0, ym.jsx)(Fn.c, {})]
            }, Am)
          }))
        })
      })),
      Un = [Nn()];

    function Nn() {
      return {
        source: null,
        direction: null,
        Bxm: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function wn(mm) {
      return Un.find((xm => null !== xm.source && xm.source === mm))
    }

    function In(mm) {
      clearTimeout(mm.timeout), mm.source = null, mm.direction = null, mm.writtenAngle = null, mm.Bxm && (mm.Bxm.style.rotate = "")
    }
    const En = (0, Om.memo)((function() {
      const [, mm] = (0, Om.useReducer)((mm => mm + 1), 0);
      return (0, cm.d)("damagedByOtherPlayer", (xm => {
        let {
          MQ: Qm,
          direction: am
        } = xm;
        const Xm = Qm || "nonDirectional",
          Om = function(mm) {
            var xm;
            const Qm = null !== (xm = wn(mm)) && void 0 !== xm ? xm : Un.find((mm => null === mm.source));
            if (Qm) return Qm;
            const am = {
              source: null,
              direction: null,
              Bxm: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Un.push(am), am
          }(Xm);
        clearTimeout(Om.timeout), Om.source = Xm, Om.direction = am, Om.timeout = setTimeout((() => {
          In(Om), mm()
        }), 800), mm()
      })), (0, qm.c)("kill", (xm => {
        let {
          killer: Qm,
          victim: am
        } = xm;
        const Xm = (0, vn.g)(Qm.id, (() => Qm.local)) && wn(am.id);
        Xm && (In(Xm), mm())
      })), (0, Om.useEffect)((() => {
        const mm = (0, pO.g)("turnDamageIndicators", Bn);
        return () => {
          mm(), Un.forEach(In)
        }
      }), []), (0, ym.jsx)("div", {
        className: "DirectionalDamage",
        children: Un.map(((mm, xm) => (0, ym.jsx)("div", {
          ref: xm => {
            mm.Bxm = xm
          },
          className: gm()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, yx.F)(mm.direction),
            DamageIndicatorIdle: null === mm.source
          })
        }, xm)))
      })
    }));

    function Bn(mm) {
      for (const xm of Un) {
        if (null === xm.source || (0, yx.F)(xm.direction)) continue;
        const Qm = xm.direction - mm;
        Qm !== xm.writtenAngle && (xm.writtenAngle = Qm, xm.Bxm.style.rotate = `${Qm}rad`)
      }
    }
    var pn = Qm(42797),
      Mn = Qm(42804);
    const Wn = 20 * Math.PI / 180,
      jn = new Map,
      qn = 25 * Math.PI / 180,
      zn = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        Bxm: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Ln = null,
      Cn = null,
      Rn = [];

    function Hn(mm) {
      const xm = "combat" === mm.kind || "explosion" === mm.kind,
        Qm = null !== Cn && null !== mm.writtenAngle && function(mm, xm, Qm, am) {
          const Xm = xm.width / 3.8,
            Om = (am ? .7 : .35) * Xm + 1,
            nm = (am ? .175 : .1) * Xm + 1,
            gm = xm.width / 2 - nm,
            Ym = Math.sin(mm),
            cm = Math.cos(mm),
            Km = xm.left + xm.width / 2 + Ym * gm,
            ym = xm.top + xm.height / 2 - cm * gm,
            em = Math.abs(cm) * Om + Math.abs(Ym) * nm,
            Fm = Math.abs(Ym) * Om + Math.abs(cm) * nm;
          return Qm.some((mm => Km + em > mm.left - 2 && Km - em < mm.right + 2 && ym + Fm > mm.top - 2 && ym - Fm < mm.bottom + 2))
        }(mm.writtenAngle, Cn, Rn, xm);
      Qm !== mm.away && mm.Bxm && (mm.away = Qm, mm.Bxm.classList.toggle("SoundCueAway", Qm))
    }
    let mg = 0;

    function xg(mm) {
      var xm;
      clearTimeout(mm.timeout), null === (xm = mm.fade) || void 0 === xm || xm.cancel(), mm.fade = null, mm.kind = null, mm.writtenAngle = null, mm.away = !1, mm.Bxm && (mm.Bxm.className = "SoundCue SoundCueIdle", mm.Bxm.style.rotate = "")
    }

    function Qg(mm, xm) {
      var Qm, am, Xm;
      const Om = performance.now();
      if (Math.abs((0, pn.v)(mg, xm)) < Wn || Om - (null !== (Qm = jn.get(mm)) && void 0 !== Qm ? Qm : -1 / 0) < 250) return;
      jn.set(mm, Om), null === (am = Ln) || void 0 === am || am();
      const nm = function(mm, xm) {
          const Qm = zn.find((Qm => Qm.kind === mm && Math.abs((0, pn.v)(Qm.direction, xm)) < qn));
          if (Qm) return Qm;
          return zn.find((mm => null === mm.kind)) || zn.reduce(((mm, xm) => xm.shownAt < mm.shownAt ? xm : mm))
        }(mm, xm),
        gm = nm.Bxm;
      gm && (clearTimeout(nm.timeout), null === (Xm = nm.fade) || void 0 === Xm || Xm.cancel(), nm.kind = mm, nm.direction = xm, nm.shownAt = Om, gm.className = `SoundCue SoundCue-${mm}`, nm.away = !1, ag(nm, mg), Hn(nm), nm.fade = gm.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), nm.timeout = setTimeout((() => {
        xg(nm)
      }), 1200))
    }

    function ag(mm, xm) {
      const Qm = mm.direction - xm;
      Qm !== mm.writtenAngle && mm.Bxm && (mm.writtenAngle = Qm, mm.Bxm.style.rotate = `${Qm}rad`, Hn(mm))
    }

    function Xg(mm) {
      mg = mm;
      for (const xm of zn) null !== xm.kind && ag(xm, mm)
    }
    const Og = (0, Om.memo)((function() {
        const mm = (0, Om.useRef)(null);
        return (0, Om.useEffect)((() => {
          const xm = mm.current,
            Qm = () => {
              const {
                anywhere: mm,
                boxes: Qm
              } = (0, cX.e)();
              xm.classList.toggle("SoundDirectionsHidden", mm), Cn = xm.getBoundingClientRect(), Rn = Qm;
              for (const xm of zn) Hn(xm)
            };
          let am = 0;
          const Xm = () => {
            cancelAnimationFrame(am), am = requestAnimationFrame((() => {
              am = requestAnimationFrame(Qm)
            }))
          };
          Qm(), Ln = Qm, window.addEventListener("resize", Xm);
          const Om = (0, cX.m)(Qm),
            nm = new ResizeObserver(Qm);
          return nm.observe(xm), () => {
            nm.disconnect(), Om(), window.removeEventListener("resize", Xm), cancelAnimationFrame(am), Ln = null, Cn = null, Rn = []
          }
        }), []), (0, Om.useEffect)((() => {
          const mm = (0, pO.g)("turnSoundCues", Xg),
            xm = (0, Mn.b)(Qg);
          return () => {
            xm(), mm(), zn.forEach(xg), jn.clear()
          }
        }), []), (0, ym.jsx)("div", {
          ref: mm,
          className: "SoundDirections",
          children: zn.map(((mm, xm) => (0, ym.jsx)("div", {
            ref: xm => {
              mm.Bxm = xm
            },
            className: "SoundCue SoundCueIdle"
          }, xm)))
        })
      })),
      ng = (0, Om.memo)((function() {
        const {
          clientEscMenuOptions: mm
        } = (0, tm.s)(["clientEscMenuOptions"]);
        return mm.showSoundDirections ? (0, ym.jsxs)(ym.Fragment, {
          children: [(0, ym.jsx)(Og, {}), (0, ym.jsx)(gg, {})]
        }) : null
      })),
      gg = (0, Om.memo)((function() {
        const [mm, xm] = (0, Om.useState)((() => {
          var mm;
          return null === (mm = bm.gameBridge.latest("localPlayerAlive")) || void 0 === mm || mm
        }));
        return (0, qm.c)("localPlayerAliveSet", xm), (0, cX.i)(!mm), null
      }));
    var Yg = Qm(42009);
    const vg = (0, Om.memo)((function() {
      const {
        clientEscMenuOptions: mm
      } = (0, tm.s)(["clientEscMenuOptions"]), xm = mm.showTeamSymbols;
      return (0, Om.useEffect)((() => {
        (0, Yg.c)(xm)
      }), [xm]), null
    }));
    var cg = Qm(7056),
      Kg = Qm(42806),
      yg = Qm(1588);
    const eg = {},
      Fg = (0, Om.memo)((function() {
        const mm = (0, Om.useRef)({}),
          [, xm] = (0, Om.useReducer)((mm => mm + 1), 0);
        (0, cm.d)("setDirectionArrow", (Qm => {
          let {
            id: am,
            position: Xm,
            style: Om,
            text: nm,
            Sm: gm
          } = Qm;
          const Ym = mm.current,
            cm = Om || eg,
            Km = nm,
            ym = Ym[am];
          if (!ym) return Ym[am] = {
            position: Xm,
            style: cm,
            text: Km,
            shouldShowDistance: gm,
            Bxm: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void xm();
          const em = !yX()(ym.style, cm) || !yX()(ym.text, Km) || ym.shouldShowDistance !== gm;
          ym.position = Xm, ym.style = cm, ym.text = Km, ym.shouldShowDistance = gm, em && xm()
        })), (0, cm.d)("clearDirectionArrow", (Qm => {
          let {
            id: am
          } = Qm;
          const Xm = mm.current;
          if (null === am)
            for (const mm in Xm) delete Xm[mm];
          else delete Xm[am];
          xm()
        })), (0, Om.useEffect)((() => {
          const xm = mm.current,
            Qm = (0, yg.lb)((() => {
              ! function(mm) {
                const xm = bm.gameBridge.lookup("localPos", null),
                  Qm = cg.d - bg,
                  am = (0, cg.l)() - bg;
                for (const Xm in mm) {
                  const Om = mm[Xm];
                  if (!Om.Bxm) continue;
                  const nm = bm.gameBridge.lookup("screenPos", Om.position),
                    gm = nm.x - 50,
                    Ym = nm.y - 50;
                  nm.x === Om.lastScreenX && nm.y === Om.lastScreenY || (Om.lastScreenX = nm.x, Om.lastScreenY = nm.y, Om.Bxm.style.translate = `${nm.x}vw ${nm.y}vh`, Om.chevronElement && (Om.chevronElement.style.rotate = `${im.c.fastATan2(Ym,gm)}rad`));
                  const cm = Math.abs(gm) < Qm && Math.abs(Ym) < am;
                  if (cm !== Om.onScreen && (Om.onScreen = cm, Om.Bxm.classList.toggle("DirectionArrowOnScreen", cm)), Om.shouldShowDistance && Om.distanceElement) {
                    const mm = Om.position[0] - xm[0],
                      Qm = Om.position[1] - xm[1],
                      am = Om.position[2] - xm[2],
                      Xm = Math.round(Math.sqrt(mm * mm + Qm * Qm + am * am));
                    (-1 === Om.lastRenderedDist || (0, Kg.d)(Xm, Om.lastRenderedDist, Om.lastDistUpdateTime)) && (Om.distanceElement.textContent = `${Xm}m`, Om.lastRenderedDist = Xm, Om.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(xm)
            }));
          return () => {
            Qm();
            for (const mm in xm) delete xm[mm]
          }
        }), []);
        const Qm = mm.current;
        return (0, ym.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(Qm).map((mm => {
            var xm;
            let [am, Xm] = mm;
            const Om = null !== (xm = (0, Wm.Bc)(Xm.style)) && void 0 !== xm ? xm : "#ffffff";
            return (0, ym.jsxs)("div", {
              ref: mm => {
                Qm[am] && (Qm[am].Bxm = mm)
              },
              className: "DirectionArrow",
              style: {
                fontSize: Xm.style.fontSize,
                opacity: Xm.style.opacity
              },
              children: [(0, ym.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: mm => {
                  Qm[am] && (Qm[am].chevronElement = mm)
                },
                children: [(0, ym.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, ym.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, ym.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, ym.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, ym.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: Om
                    }
                  }), (0, ym.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: Om
                    }
                  })]
                })]
              }), (0, ym.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: Om,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${Om}`
                }
              }), Xm.text && (0, ym.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: Om,
                  fontWeight: Xm.style.fontWeight,
                  fontStyle: Xm.style.fontStyle
                },
                children: (0, ym.jsx)(Km.b, {
                  text: Xm.text
                })
              }), Xm.shouldShowDistance && (0, ym.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: mm => {
                  Qm[am] && (Qm[am].distanceElement = mm)
                },
                style: {
                  color: Om,
                  fontWeight: Xm.style.fontWeight,
                  fontStyle: Xm.style.fontStyle
                }
              })]
            }, am)
          }))
        })
      })),
      bg = .5;
    const Vg = (0, Om.memo)((function(mm) {
        let {
          isTouchScreen: xm
        } = mm;
        return (0, ym.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, ym.jsx)(tg, {}), xm && (0, ym.jsx)(qa, {})]
        })
      })),
      Dg = {
        readyForNext: 0,
        running: 1
      },
      ug = 50;

    function Pg(mm) {
      console.assert(mm.state.current === Dg.readyForNext);
      const xm = mm.queue.current,
        Qm = mm.foreground.current;
      if (xm.length > 0 && Qm) {
        const {
          toFraction: am,
          toDuration: Xm
        } = xm.shift();
        mm.state.current = Dg.running, Qm.style.transition = `transform ${Math.max(Xm-ug,0)}ms linear`, Qm.classList.remove("Complete"), mm.timeout.current = setTimeout((() => {
          Qm.style.transform = `scaleX(${am})`, mm.timeout.current = setTimeout((() => {
            1 === am && Qm.classList.add("Complete"), mm.state.current = Dg.readyForNext, Pg(mm)
          }), Math.max(Xm - ug, 0))
        }), ug)
      }
    }

    function tg() {
      const mm = (0, Om.useRef)([]),
        xm = (0, Om.useRef)(Dg.readyForNext),
        Qm = (0, Om.useRef)(void 0),
        am = (0, Om.useRef)(null),
        Xm = (0, Om.useRef)({
          queue: mm,
          state: xm,
          timeout: Qm,
          foreground: am
        }),
        nm = (0, Jm.g)("showProgressBar");
      if ((0, Om.useLayoutEffect)((() => (nm && xm.current === Dg.readyForNext && Pg(Xm.current), () => {
          xm.current = Dg.readyForNext, clearTimeout(Qm.current), nm && (mm.current.length = 0)
        })), [nm]), (0, Om.useEffect)((() => (0, vn.o)((() => {
          clearTimeout(Qm.current), xm.current = Dg.readyForNext, mm.current.length = 0;
          const Xm = am.current;
          Xm && (Xm.style.transition = "none", Xm.style.transform = "scaleX(0)", Xm.classList.remove("Complete"))
        }))), []), (0, cm.d)("progressBarUpdate", (Qm => {
          let {
            toFraction: am,
            toDuration: Om
          } = Qm;
          mm.current.push({
            toFraction: am,
            toDuration: Om
          }), xm.current === Dg.readyForNext && Pg(Xm.current)
        })), !nm) return null;
      return (0, ym.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, ym.jsx)("div", {
          className: "ProgressBarForeground",
          ref: am,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    const Jg = /[([]you[)\]]/i,
      Ag = /^\s*(\d+[.)]|#\d+|\ud83e\udd47|\ud83e\udd48|\ud83e\udd49|\ud83c\udfc5)/u,
      Zg = /^[\s>\xb7\u2022]/,
      kg = /^\s*(\.{3}|\u2026)\s*$/,
      og = /[\p{L}\p{N}_]/u,
      Sg = /[+-]?\d+(?:[.,:/]\d+)*/g,
      Tg = /^\d+$/,
      rg = /^\d{1,3}(:[0-5]\d){1,2}$/;

    function dg() {
      return {
        said: [],
        counts: new Map
      }
    }

    function sg(mm) {
      return "object" === typeof mm && null !== mm && ("entityName" in mm || "translationKey" in mm)
    }

    function Gg(mm) {
      if ("string" === typeof mm || sg(mm)) return mm;
      if ("object" !== typeof mm || null === mm) return "";
      if ((0, Wm.Ub)(mm) || (0, Wm.Rb)(mm) || "icon" in mm || "item" in mm) return null;
      const xm = mm.str;
      return "string" === typeof xm || sg(xm) ? xm : ""
    }

    function fg(mm) {
      const xm = Gg(mm);
      return "string" === typeof xm ? xm : null
    }

    function hg(mm) {
      var xm;
      const Qm = Gg(mm);
      if (null === Qm || "string" === typeof Qm) return [];
      if ("entityName" in Qm) return [Qm.entityName];
      return ("translationKey" in Qm ? Object.values(null !== (xm = Qm.params) && void 0 !== xm ? xm : {}) : []).flatMap((mm => "object" === typeof mm && null !== mm && "entityName" in mm ? [mm.entityName] : []))
    }

    function Ug(mm) {
      return mm.map((mm => {
        var xm;
        const Qm = Gg(mm);
        if ("string" === typeof Qm) return Qm;
        return ` ${(sg(Qm)&&"translationKey"in Qm?Object.values(null!==(xm=Qm.params)&&void 0!==xm?xm:{}):[]).filter((mm=>"object"!==typeof mm)).join(" ")} `
      })).join("")
    }

    function Ng(mm) {
      return [...mm.matchAll(Sg)].map((xm => {
        var Qm;
        const [am] = xm, Xm = null !== (Qm = xm.index) && void 0 !== Qm ? Qm : 0;
        return {
          number: am,
          rest: mm.slice(0, Xm) + "\ue000" + mm.slice(Xm + am.length)
        }
      }))
    }

    function wg(mm) {
      return rg.test(mm) ? mm.split(":").reduce(((mm, xm) => 60 * mm + Number(xm)), 0) : Tg.test(mm) ? Number(mm) : NaN
    }

    function Ig(mm, xm) {
      const Qm = new Map;
      xm.forEach(((xm, am) => {
        const Xm = void 0 === mm.said[am] || mm.said[am] === xm ? [] : Ng(mm.said[am]);
        Ng(xm).forEach(((xm, am) => {
          var Om;
          let {
            number: nm,
            rest: gm
          } = xm;
          const Ym = (null === (Om = Xm[am]) || void 0 === Om ? void 0 : Om.rest) === gm ? wg(nm) - wg(Xm[am].number) : 0,
            cm = -1 === Ym ? "down" : 1 === Ym ? "up" : mm.counts.get(gm);
          cm && Qm.set(gm, cm)
        }))
      })), mm.said = xm, mm.counts = Qm
    }
    const Eg = /\bunranked\b/i;

    function Bg(mm) {
      return "object" === typeof mm && null !== mm && "icon" in mm && "string" === typeof mm.icon ? mm.icon : null
    }

    function pg(mm) {
      var xm;
      const [Qm, am, Xm] = mm, Om = Bg(Xm);
      if (null === Om || 0 === hg(Qm).length || "-" !== (null === (xm = fg(am)) || void 0 === xm ? void 0 : xm.trim())) return {};
      const nm = "Damage Reduction" === Om && Eg.test(Ug(mm.slice(3)));
      return {
        hasRank: !0,
        ...nm && {
          isUnranked: nm
        }
      }
    }

    function lg(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dg();
      const am = function(mm) {
        const xm = [
          []
        ];
        for (const Qm of mm) {
          const mm = fg(Qm);
          if (null === mm || !mm.includes("\n")) {
            xm[xm.length - 1].push(Qm);
            continue
          }
          const am = mm.split("\n");
          if (xm.length + am.length > 200) return null;
          const Xm = "string" === typeof Qm ? null : Qm;
          am.forEach(((mm, Qm) => {
            var Om;
            const nm = Qm === am.length - 1,
              gm = nm ? mm : `${mm}\n`;
            ("" !== gm || null !== Xm && void 0 !== Xm && null !== (Om = Xm.style) && void 0 !== Om && Om.fontSize) && xm[xm.length - 1].push(Xm ? {
              ...Xm,
              str: gm
            } : gm), nm || xm.push([])
          }))
        }
        return xm[xm.length - 1].every((mm => "" === fg(mm))) && xm.pop(), xm
      }(mm);
      if (!am) return Ig(Qm, []), [{
        kind: "text",
        pieces: mm
      }];
      const Xm = am.map((mm => mm.flatMap(hg))),
        Om = am.map((mm => mm.every((mm => {
          var xm;
          return "" === (null === (xm = fg(mm)) || void 0 === xm ? void 0 : xm.trim())
        })))),
        nm = am.map(Ug),
        gm = nm.map((mm => xm.some((xm => function(mm, xm) {
          for (let Xm = mm.indexOf(xm); - 1 !== Xm && "" !== xm; Xm = mm.indexOf(xm, Xm + 1)) {
            var Qm, am;
            if (!og.test(null !== (Qm = mm[Xm - 1]) && void 0 !== Qm ? Qm : "") && !og.test(null !== (am = mm[Xm + xm.length]) && void 0 !== am ? am : "")) return !0
          }
          return !1
        }(mm, xm))))),
        Ym = Xm.findIndex((mm => mm.length > 0)),
        cm = am.map(((mm, xm) => {
          var Qm, am;
          return !Om[xm] && 0 === Xm[xm].length && (null !== (Qm = null === (am = Xm[xm + 1]) || void 0 === am ? void 0 : am.length) && void 0 !== Qm ? Qm : 0) > 0 && (xm < Ym || Om[xm - 1])
        })),
        Km = cm.indexOf(!0) === cm.lastIndexOf(!0),
        ym = cm.map(((mm, xm) => mm && !(Km && gm[xm]))),
        em = nm.map(((mm, Qm) => !ym[Qm] && (Jg.test(mm) || xm.some((mm => Xm[Qm].includes(mm)))))),
        Fm = em.includes(!0) ? em : gm.map(((mm, xm) => mm && !ym[xm])),
        bm = am.map(((mm, xm) => `${nm[xm]}\n${function(mm){return mm.flatMap((mm=>{const xm=Gg(mm);return sg(xm)&&"translationKey"in xm?[xm.translationKey]:[]})).join(" ")}(mm)}`));
      Ig(Qm, bm);
      const Vm = bm.map(((mm, xm) => Fm[xm] || Xm[xm].length > 0 || Ag.test(mm) ? 0 : function(mm, xm) {
          let {
            counts: Qm
          } = xm;
          const am = Ng(mm).map((mm => {
            let {
              number: xm,
              rest: am
            } = mm;
            return rg.test(xm) ? "up" === Qm.get(am) ? 0 : /\([^)]*\uE000[^(]*\)/.test(am) ? 2 : 3 : "down" === Qm.get(am) ? 1 : 0
          }));
          return Math.max(0, ...am)
        }(mm, Qm))),
        Dm = Math.max(...Vm),
        um = Dm > 0 ? Vm.indexOf(Dm) : -1,
        {
          own: Pm,
          title: tm,
          needs: Jm
        } = function(mm, xm, Qm, am, Xm, Om) {
          const nm = mm.map((mm => mm.find((mm => "" !== fg(mm))))),
            gm = nm.map(((mm, am) => {
              var Xm;
              return !Qm[am] && void 0 !== mm && (Ag.test(xm[am]) || Zg.test(null !== (Xm = fg(mm)) && void 0 !== Xm ? Xm : ""))
            })),
            Ym = nm.map(((mm, xm) => {
              const Qm = void 0 === mm ? "" : Gg(mm);
              return gm[xm] || sg(Qm) && "entityName" in Qm
            }));
          let cm = am.lastIndexOf(!0),
            Km = cm;
          if (gm[cm])
            for (; gm[Km] || kg.test(null !== (ym = xm[Km]) && void 0 !== ym ? ym : ""); Km--) {
              var ym;
              cm = am[Km] ? Km : cm
            } else
              for (; Km >= 0 && !Qm[Km] && !Xm[Km];) Km--;
          const em = Qm[Km] ? -1 : Km,
            Fm = Ym.lastIndexOf(!0, Km);
          return !Ym[cm] || Km < 0 || -1 === Fm ? {
            own: cm,
            title: em
          } : -1 !== em ? {
            own: cm,
            title: em,
            needs: em === Om ? "clock" : "heading"
          } : Om > Fm && Om < cm && xm[cm].trim() !== xm[am.indexOf(!0)].trim() ? {
            own: cm,
            title: em,
            needs: "clock"
          } : {
            own: -1,
            title: em
          }
        }(am, nm, Om, Fm, ym, um),
        Am = Om.lastIndexOf(!1);
      return am.map(((mm, xm) => Om[xm] ? {
        kind: xm > 0 && xm < Am && !Om[xm - 1] ? "gap" : "none",
        pieces: mm
      } : xm === Pm ? {
        kind: "own",
        ...Jm && {
          needs: Jm
        },
        ...pg(mm),
        pieces: mm
      } : {
        kind: ym[xm] ? "heading" : xm === um ? "clock" : xm === tm ? "heading" : "text",
        ...pg(mm),
        pieces: mm
      }))
    }

    function Mg(mm) {
      const [, xm] = (0, Om.useReducer)((mm => mm + 1), 0);
      return (0, cm.d)(Xx.d, xm), (0, Om.useEffect)(xm, [xm]), (0, Xx.q)() && null !== mm && function(mm) {
        return 2 === mm.filter((mm => {
          var xm;
          let {
            kind: Qm,
            pieces: [am]
          } = mm;
          return "heading" === Qm && (null === (xm = Bg(am)) || void 0 === xm ? void 0 : xm.endsWith(" Bed"))
        })).length && mm.some((mm => {
          let {
            hasRank: xm
          } = mm;
          return xm
        }))
      }(mm)
    }
    var ig = Qm(5212);
    const Wg = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function jg() {
      const mm = document.documentElement;
      return aa.R.map(bx.H).filter((xm => mm.classList.contains(xm)))
    }

    function qg(mm) {
      const xm = document.documentElement;
      return xm.classList.remove(...mm), () => {
        xm.classList.add(...mm)
      }
    }

    function zg(mm) {
      const {
        isTouchScreen: xm
      } = (0, tm.s)(["isTouchScreen"]);
      (0, Om.useLayoutEffect)((() => {
        if (!xm) return;
        const Qm = mm.current,
          am = document.querySelector(`.${vO.x}`),
          Xm = mm => {
            const xm = () => {
              const xm = mm.querySelector(ig.j),
                am = jg();
              xm && (0, ig.z)(xm, am.length > 0, (() => qg(am)));
              const Xm = `${Math.floor(function(mm,xm,Qm){const am=document.documentElement,Xm=am.classList.contains((0,bx.M)("menu")),Om=am.style.getPropertyValue((0,bx.U)("menu"));if(!Xm&&""===Om)return mm.getBoundingClientRect().left;const nm=xm?(0,ig.k)(xm):()=>{},gm=qg(Qm);am.classList.remove((0,bx.M)("menu")),am.style.removeProperty((0,bx.U)("menu"));const Ym=mm.getBoundingClientRect().left;return gm(),nm(),Xm&&am.classList.add((0,bx.M)("menu")),""!==Om&&am.style.setProperty((0,bx.U)("menu"),Om),Ym}(mm,xm,am)-Qm.getBoundingClientRect().left-4)}px`;
              Qm.style.getPropertyValue("--InGameHeaderMaxWidth") !== Xm && Qm.style.setProperty("--InGameHeaderMaxWidth", Xm)
            };
            xm();
            const Xm = new ResizeObserver(xm);
            Xm.observe(mm), Xm.observe(am), window.addEventListener("resize", xm);
            const Om = () => Wg.map((mm => document.documentElement.style.getPropertyValue(mm))).join();
            let nm = Om();
            const gm = new MutationObserver((() => {
              const mm = Om();
              mm !== nm && (nm = mm, xm())
            }));
            gm.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const Ym = (0, Fm.n)(bx.g, xm),
              cm = new MutationObserver((() => {
                (function(mm) {
                  if (jg().length > 0) return !0;
                  const xm = mm.querySelector(ig.j);
                  return null !== xm && (0, ig.q)(xm)
                })(mm) && xm()
              }));
            return cm.observe(mm, {
              childList: !0,
              subtree: !0
            }), () => {
              Xm.disconnect(), gm.disconnect(), cm.disconnect(), Ym(), window.removeEventListener("resize", xm);
              const Qm = mm.querySelector(ig.j);
              Qm && (0, ig.k)(Qm)
            }
          },
          Om = () => am.querySelector(".TopRightIconsContainer"),
          nm = Om();
        let gm;
        if (nm) gm = Xm(nm);
        else {
          const mm = new MutationObserver((() => {
            const xm = Om();
            xm && (mm.disconnect(), gm = Xm(xm))
          }));
          mm.observe(am, {
            childList: !0,
            subtree: !0
          }), gm = () => {
            mm.disconnect()
          }
        }
        return () => {
          gm(), Qm.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [xm, mm])
    }
    var Lg = Qm(4143),
      Cg = Qm(7232),
      Rg = Qm(1994),
      Hg = Qm(2177),
      mY = Qm(2196),
      xY = Qm(1397),
      QY = Qm(4042),
      aY = Qm(1807);
    const XY = 2e4,
      OY = 6e5,
      nY = new Set;

    function gY() {
      const {
        gameEntrySource: mm,
        loadingOverlayVisible: xm
      } = (0, tm.s)(["gameEntrySource", "loadingOverlayVisible"]), Qm = (0, qm.h)("connectedGame", (mm => (0, QY.j)(mm) ? mm.lobbyName : null)), am = (0, qm.k)("localPlayerAlive"), nm = (0, qm.h)("players", (mm => null !== mm.localId && void 0 !== mm.byId[mm.localId])), [gm, Ym] = (0, Om.useState)(null);
      return !xm && am && nm && null !== Qm && gm !== Qm && Ym(Qm), (0, Om.useEffect)((() => {
        if (!(0, QY.k)(mm) || null === gm || gm !== Qm || nY.has(gm)) return;
        const xm = setTimeout((() => {
          nY.add(gm), async function(mm) {
            const xm = await xY.userContextManager.getCurrentUserContext();
            let Qm;
            try {
              Qm = (await Rg.b.getWorldOwnerFriendOffer(xm)).owner
            } catch (Om) {
              return void console.warn("Couldn't ask who owns this world", Om)
            }
            if (!Qm || (0, QY.n)(Qm.name, Date.now())) return;
            const am = Qm;
            ! function(mm, xm) {
              const Qm = Date.now() + OY;
              let am = Date.now(),
                Xm = 0;
              const Om = () => {
                const nm = Date.now(),
                  gm = bm.gameBridge.latest("connectedGame");
                gm.lobbyName !== mm || nm > Qm || (null === gm.websocketUrl ? am = 1 / 0 : am === 1 / 0 && !tm.e.get("loadingOverlayVisible") && bm.gameBridge.latest("localPlayerAlive") && (am = nm + XY), Xm = nm < am || !bm.gameBridge.latest("localPlayerAlive") || tm.e.get("isUiHidden") || tm.e.get("isUiHiddenByCamera") || (0, rm.isTypingInInput)() || tm.e.get("loadingOverlayVisible") || (0, YQ.s)() || (0, Lg.f)() || (0, aY.n)() ? 0 : Xm + 1, Xm >= 2 ? xm() : setTimeout(Om, 500))
              };
              Om()
            }(mm, (() => {
              (0, QY.i)(Hg.d.getSocialState().friends, am.name) || ((0, QY.m)(am.name, Date.now()), mY.i.showWorldOwnerOffer(am), (0, Xm.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(gm).catch((mm => {
            console.error("Failed to offer the world's owner as a friend", mm)
          }))
        }), XY);
        return () => {
          clearTimeout(xm)
        }
      }), [mm, gm, Qm]), null
    }
    var YY = Qm(5653),
      vY = Qm(798),
      cY = Qm(3009),
      KY = Qm(42815),
      yY = Qm(5351),
      eY = Qm(4140),
      FY = Qm(4880);
    const bY = "dailyDropInGameAnnounced";
    let VY = null,
      DY = !1;

    function uY() {
      const {
        userContext: mm
      } = (0, jX.d)(), xm = (0, Om.useRef)(mm);
      xm.current = mm;
      const {
        health: Qm,
        shield: am
      } = (0, qm.k)("health");
      return PY(Qm), PY(am), (0, KY.c)((() => {
        (0, eY.s)(Date.now())
      })), (0, Om.useEffect)((() => {
        let mm = 0;
        const Qm = setInterval((() => {
          const Qm = Date.now();
          "inGame" === tm.e.get("gameState") && bm.gameBridge.latest("localPlayerAlive") && !tm.e.get("loadingOverlayVisible") && !document.hidden && (0, eY.c)(1e3);
          const am = (0, eY.l)();
          am >= 18e4 && !DY && (DY = !0, async function(mm) {
            var xm;
            return {
              signIn: !mm.isLoggedIn() && (0, FY.b)().length > 0 && await (0, cY.h)(),
              dailyDrop: "ready" === (null === (xm = (0, yY.n)(mm.dailyDrop, (0, LX.v)())) || void 0 === xm ? void 0 : xm.kind)
            }
          }(xm.current).then((mm => {
            VY = mm, mm.dailyDrop && (0, vY.k)("daily_drop_ingame_v1") && ((0, vY.n)("daily_drop_ingame_v1"), (0, YY.reportAbTestClick)("daily_drop_ingame_v1", "prompt.exposed", "daily_drop_ingame_v1"))
          }), (mm => {
            console.error("Couldn't read who the in-game prompts may ask", mm)
          }))), mm = (0, eY.q)(Qm) ? 0 : mm + 1, mm >= 2 && function(mm, xm) {
            var Qm;
            if (null === VY || (0, eY.o)()) return;
            const am = mm.dailyDrop;
            if (null !== am && VY.dailyDrop && "toast" === vY.e.daily_drop_ingame_v1 && xm >= 18e4 && "ready" === (null === (Qm = (0, yY.n)(am, (0, LX.v)())) || void 0 === Qm ? void 0 : Qm.kind) && Am.f.getItem(bY) !== am.collected.length && (0, eY.h)()) return Am.f.setItem(bY, am.collected.length), (0, yY.s)("daily_drop.shown", "toast"), void mY.i.showInGamePrompt("dailyDrop");
            xm >= 12e5 && VY.signIn && !mm.isLoggedIn() && (0, eY.e)("signIn") && mY.i.showInGamePrompt("signIn")
          }(xm.current, am)
        }), 1e3);
        return () => {
          clearInterval(Qm)
        }
      }), []), null
    }

    function PY(mm) {
      const xm = (0, Om.useRef)(null),
        Qm = !(0, vn.h)();
      (0, Om.useEffect)((() => (0, vn.o)((() => {
        xm.current = null
      }))), []), (0, Om.useEffect)((() => {
        var am;
        Qm && null !== mm && !0 === (null === (am = xm.current) || void 0 === am ? void 0 : am.own) && mm < xm.current.value && (0, eY.s)(Date.now()), xm.current = null === mm ? null : {
          value: mm,
          own: Qm
        }
      }), [mm, Qm])
    }
    var tY = Qm(2858);
    const JY = (0, Om.memo)((function(mm) {
        let {
          durationMs: xm,
          endsAtMs: Qm
        } = mm;
        const [, am] = (0, Om.useReducer)((mm => mm + 1), 0), Xm = null === Qm ? xm : Math.max(Qm - Date.now(), 0);
        return (0, Om.useEffect)((() => {
          if (null === Qm || Xm <= 0) return;
          const mm = setTimeout(am, Xm - 1e3 * (Math.ceil(Xm / 1e3) - 1));
          return () => {
            clearTimeout(mm)
          }
        })), (0, ym.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, im.O)(Xm)
        })
      })),
      AY = (0, Om.memo)((function() {
        const mm = (0, qm.k)("localEffects");
        return (0, ym.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(mm).map((mm => {
            let [xm, {
              icon: Qm,
              displayName: am,
              durationMs: Xm,
              endsAtMs: Om,
              level: nm
            }] = mm;
            return (0, ym.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, ym.jsx)(tY.b, {
                icon: Qm,
                className: "EffectInfoIcon"
              }), (0, ym.jsxs)("div", {
                className: gm()("EffectInfoRightSide", {
                  Untimed: null === Xm
                }),
                children: [(0, ym.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, ym.jsx)(Km.b, {
                    text: null !== am && void 0 !== am ? am : xm,
                    className: "EffectInfoName SmallTextBold"
                  }), nm > 1 && (0, ym.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, im.w)(nm)
                  })]
                }), null !== Xm && (0, ym.jsx)(JY, {
                  durationMs: Xm,
                  endsAtMs: Om
                })]
              })]
            }, xm)
          })), (0, ym.jsx)(tX.b, {
            placement: "bottomLeft"
          })]
        })
      }));
    var ZY = Qm(2969),
      kY = Qm(7666);

    function oY(mm) {
      let {
        className: xm,
        style: Qm,
        vw: am,
        maxPx: Xm,
        children: Om
      } = mm;
      console.assert("number" === typeof am && "number" === typeof Xm, "vw and maxPx passed to Text must be numbers");
      const nm = window.innerWidth * (am / 100) > Xm ? `${Xm}px` : `${am}vw`;
      return (0, ym.jsx)("div", {
        className: xm,
        style: {
          ...Qm,
          fontSize: nm
        },
        children: Om
      })
    }
    var SY = Qm(42821);

    function TY(mm) {
      let {
        tasks: xm,
        lastDisplayedTasks: Qm
      } = mm;
      return (0, ym.jsx)(ym.Fragment, {
        children: Object.keys(xm).map((mm => (0, ym.jsx)(rY, {
          task: xm[mm],
          lastDisplayedAs: Qm[mm]
        }, xm[mm].text)))
      })
    }

    function rY(mm) {
      let {
        task: xm,
        lastDisplayedAs: Qm
      } = mm;
      const [am, Xm] = (0, Om.useState)(null !== Qm && void 0 !== Qm && Qm.progress ? Qm.progress / xm.goal : 0), [nm, gm] = (0, Om.useState)(!1), [Ym, cm] = (0, Om.useState)(xm.claimed || !1);
      return (0, Om.useEffect)((() => {
        Xm(xm.progress / xm.goal)
      }), [xm.progress, xm.goal]), Ym ? null : (0, ym.jsxs)("div", {
        className: "Task",
        children: [(0, ym.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, ym.jsx)(oY, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: xm.text
          })
        }), xm.progress < xm.goal ? (0, ym.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== am ? (0, ym.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * am + "%"
            }
          }) : null, (0, ym.jsx)("div", {
            className: "TaskProgressText",
            children: `${xm.progress}/${xm.goal}`
          })]
        }) : (0, ym.jsx)(dX.l, {
          className: "ClaimRewardButton",
          onClick: () => {
            gm(!0)
          },
          children: (0, ym.jsx)(oY, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), nm ? (0, ym.jsx)(dY, {
          task: xm,
          close: () => {
            xm.claimed = !0, cm(!0), gm(!1)
          }
        }) : null]
      })
    }

    function dY(mm) {
      let {
        task: xm,
        close: Qm
      } = mm;
      const [am, Xm] = (0, Om.useState)({}), [nm, gm] = (0, Om.useState)("closed");
      (0, Om.useEffect)((() => {
        let mm;
        return "animStart" === nm && (mm = setTimeout((() => {
          gm("animEnd")
        }), 700)), () => {
          clearTimeout(mm)
        }
      }), [nm]), (0, SY.d)((() => {
        bm.gameBridge.send("completeTask", xm.text)
      }));
      const Ym = (0, Jm.j)("currencyAmounts");
      return (0, ym.jsxs)("div", {
        className: "RewardBackground",
        "data-click-sound": "animStart" === nm ? "off" : "on",
        onClick: () => {
          if ("animEnd" === nm)
            if (0 === xm.rewards.length) Qm(), bm.gameBridge.send("completeTask", xm.text);
            else {
              const mm = {
                ...hX.d.get("currencyAmounts")
              };
              for (const xm in am) mm[xm] = {
                ...mm[xm],
                amount: mm[xm].amount + am[xm]
              };
              hX.d.apply({
                currencyAmounts: mm
              }), gm("closed")
            }
          else "closed" === nm && (Xm(xm.rewards.pop()), gm("animStart"))
        },
        children: [(0, ym.jsx)("img", {
          className: "Chest",
          alt: "closed" !== nm ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==nm?"open":"closed"}.png`
        }), (0, ym.jsx)("div", {
          className: "Rewards",
          children: "closed" !== nm ? Object.keys(am).map((mm => {
            const xm = null === Ym || void 0 === Ym ? void 0 : Ym[mm];
            return !xm || xm.hidden ? null : (0, ym.jsxs)("div", {
              className: "Reward",
              children: [(0, ym.jsx)(Nm.d, {
                name: xm.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: xm.iconColour
                }
              }), (0, ym.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === nm ? 0 : am[mm]
              })]
            }, mm)
          })) : null
        }), "animStart" === nm ? (0, ym.jsx)(sY, {}) : null, (0, ym.jsx)("div", {
          className: "ChestsLeft",
          children: xm.rewards.length
        })]
      })
    }

    function sY() {
      const [mm, xm] = (0, Om.useState)(0);
      (0, Om.useEffect)((() => {
        xm(1)
      }), []);
      return (0, ym.jsx)(ym.Fragment, {
        children: Array.from({
          length: 40
        }).map(((xm, Qm) => (0, ym.jsx)(Nm.d, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * mm * Math.cos(Qm / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * mm * Math.sin(Qm / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === mm ? 1 : 0
          }
        }, Qm)))
      })
    }

    function GY() {
      setTimeout((() => {
        const mm = new Image,
          xm = new Image;
        mm.src = "/textures/miscImages/Treasure Chest open.png", xm.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    tm.e.get("requiredLibrariesLoaded") ? GY() : Fm.k.subscribe("requiredLibrariesLoaded", GY);
    var fY = Qm(6111),
      hY = Qm(1949);

    function UY(mm) {
      var xm, Qm;
      let {
        byId: am,
        localId: Xm
      } = mm;
      return null === Xm ? null : null !== (xm = null === (Qm = am[Xm]) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : null
    }

    function NY(mm) {
      let {
        lbStats: xm,
        storedState: Qm = {}
      } = mm;
      const {
        userContext: am
      } = (0, jX.d)(), Xm = (0, qm.h)("players", UY), [nm, gm] = (0, Om.useState)(Qm.selectedCat || (null === xm || void 0 === xm ? void 0 : xm[0]) || null), [Ym, em] = (0, Om.useState)(Qm.selectedTimeframe || "Today"), [Fm, Vm] = (0, Om.useState)(null);
      (0, Om.useEffect)((() => {
        null === nm && null !== xm && xm.length > 0 && gm(xm[0])
      }), [xm, nm]);
      const [Dm, um] = (0, Om.useState)(Qm.seeingTop || !1), [Pm, tm] = (0, Om.useState)(!1), Jm = (0, Om.useRef)(null), Am = (0, Om.useCallback)((() => {
        null !== nm && null !== Ym && (Jm.current = {
          category: nm.value,
          timeframe: Ym,
          seeTop: Dm
        }, bm.gameBridge.send("requestLeaderboard", {
          category: nm.value,
          timeframe: Ym,
          seeTop: Dm
        }), km(!0), rm && dm(null))
      }), [nm, Ym, Qm, Dm]);
      (0, Om.useEffect)((() => {
        Am(), Qm.selectedCat = nm, Qm.selectedTimeframe = Ym, Qm.seeingTop = Dm
      }), [nm, Ym, Qm, Dm, Am]), (0, Om.useEffect)((() => {
        if ((null === Fm || void 0 === Fm ? void 0 : Fm.length) > 0)
          if (Dm) Dm && tm(null === om(Fm));
          else {
            for (const mm of Fm)
              if (1 === mm.place) return void tm(!1);
            tm(!0)
          }
      }), [Fm, Dm]), (0, cm.d)("leaderboardResponse", (mm => {
        let {
          category: xm,
          timeframe: Qm,
          seeTop: am,
          data: Xm
        } = mm;
        const Om = Jm.current;
        xm === (null === Om || void 0 === Om ? void 0 : Om.category) && Qm === Om.timeframe && am === Om.seeTop && (Vm(Xm), km(!1))
      }));
      const [Zm, km] = (0, Om.useState)(!0);

      function om(mm) {
        const xm = UY(bm.gameBridge.latest("players"));
        for (let Qm = 0; Qm < mm.length; Qm++)
          if (mm[Qm].name === xm) return mm[Qm].place;
        return null
      }
      const [Sm, Tm] = (0, Om.useState)(!1), [rm, dm] = (0, Om.useState)(null);
      return (0, Om.useEffect)((() => {
        if (Fm && !Sm) {
          const mm = om(Fm);
          null !== mm && mm < (Qm.lastSeenPlayerPlace || 0) && dm(Qm.lastSeenPlayerPlace - mm), Tm(!0)
        }
      }), [Fm, Qm, Sm]), (0, Om.useEffect)((() => () => {
        (null === Fm || void 0 === Fm ? void 0 : Fm.length) > 0 && (Qm.lastSeenPlayerPlace = om(Fm))
      }), [Fm, Qm]), am.isLoggedIn() ? (0, ym.jsxs)(ym.Fragment, {
        children: [(0, ym.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, ym.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, ym.jsx)(fY.c, {
              options: xm,
              value: nm,
              onChange: mm => {
                gm(mm)
              }
            })
          }), (0, ym.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, ym.jsx)(fY.c, {
              options: im.nc,
              value: Ym,
              onChange: mm => {
                em(mm.label)
              }
            })
          }), Pm ? (0, ym.jsx)("div", {
            className: "SeeTopText",
            "data-click-sound": "on",
            onClick: () => {
              um(!Dm)
            },
            children: Dm ? "See Yourself" : "See Top"
          }) : null]
        }), (0, ym.jsx)("div", {
          className: "LBTableWrapper",
          children: Zm ? (0, ym.jsx)("div", {
            className: "LoaderContainer",
            children: (0, ym.jsx)(hY.c, {})
          }) : null === rm ? (0, ym.jsxs)("table", {
            className: "LBTable",
            children: [(0, ym.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, ym.jsxs)("tr", {
                children: [(0, ym.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, ym.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, ym.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: nm.label.toUpperCase()
                })]
              })
            }), (0, ym.jsx)("tbody", {
              children: Fm.map((mm => (0, ym.jsxs)("tr", {
                className: "LBTableTR " + (mm.name === Xm ? "LBTableTRYou" : ""),
                children: [(0, ym.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${mm.place}`
                }), (0, ym.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, ym.jsx)(Km.b, {
                    text: [{
                      entityName: mm.name
                    }]
                  })
                }), (0, ym.jsx)("td", {
                  className: "LBTableTD",
                  children: mm.stat
                })]
              }, mm.place)))
            })]
          }) : (0, ym.jsx)("div", {
            className: "LBIncreaseWrapper",
            "data-click-sound": "on",
            onClick: () => {
              dm(null)
            },
            children: (0, ym.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, ym.jsx)("div", {
                className: "TriangleUp"
              }), (0, ym.jsx)("div", {
                className: "LBIncreaseText",
                children: `${rm} Place${rm>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, ym.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, ym.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, ym.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var wY = Qm(5250);
    const IY = (0, Om.memo)((function(mm) {
      let {
        show: xm,
        onClose: Qm
      } = mm;
      (0, Tm.d)();
      const am = (0, Jm.j)("_tasks"),
        Xm = (0, Jm.j)("_availableLeaderboards"),
        [nm, gm] = (0, Om.useState)({});
      am && Object.keys(am).length > 0 && 0 === Object.keys(nm).length && gm(am);
      const [Ym] = (0, Om.useState)({
        tasks: {},
        leaderboard: {}
      }), cm = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!am && Object.keys(am).length > 0,
          content: (0, ym.jsx)(TY, {
            tasks: am,
            lastDisplayedTasks: nm
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === Xm || void 0 === Xm ? void 0 : Xm.length) > 0,
          content: (0, ym.jsx)(NY, {
            lbStats: Xm,
            storedState: Ym.leaderboard
          })
        }
      };

      function Km() {
        for (const mm in cm)
          if (cm[mm].getIsDefined()) return mm;
        return null
      }
      const [em, Fm] = (0, Om.useState)(Km());

      function bm() {
        gm({
          ...am
        }), Qm()
      }(0, Om.useEffect)((() => {
        em || Fm(Km())
      }), [Km()]), (0, kY.e)(!0, em && xm), (0, Om.useEffect)((() => {
        xm && !em && (console.log("CLOSE"), bm())
      }), [xm, em]);
      const [Vm, Dm] = (0, Om.useState)(!1);
      return (0, Om.useEffect)((() => {
        xm && em && !Vm && Dm(!0)
      }), [xm, Vm, em]), (0, Om.useEffect)((() => {
        !Vm && am && "tasks" !== em && Fm("tasks")
      }), [Vm, am, em]), (0, ym.jsx)(ym.Fragment, {
        children: em ? (0, ym.jsx)(GX.c, {
          className: "RetentionFeaturesWrapper",
          show: xm,
          children: (0, ym.jsxs)(oX.e, {
            close: bm,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, ym.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, ym.jsx)(BY, {}), (0, ym.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, ym.jsx)(EY, {
                  setCategory: Fm,
                  menuCategories: cm,
                  selectedCat: em
                }), (0, ym.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: cm[em].content
                })]
              })]
            }), (0, ym.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: nQ.featureFlags.useDiscord && (0, ym.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, ym.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, ym.jsx)(pY, {
                    tasks: am
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function EY(mm) {
      let {
        selectedCat: xm,
        setCategory: Qm,
        menuCategories: am
      } = mm;
      return (0, ym.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(am).map((mm => am[mm].getIsDefined() ? (0, ym.jsx)(TX.e, {
          level: 2,
          className: "MenuHeaderCategory " + (mm === xm ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          "data-click-sound": "on",
          onClick: () => {
            Qm(mm)
          },
          children: am[mm].Title
        }, mm) : null))
      })
    }

    function BY() {
      const mm = (0, Jm.j)("currencyAmounts");
      return (0, ym.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== mm && void 0 !== mm ? mm : {}).map((xm => {
          const Qm = mm[xm];
          return Qm.hidden ? null : (0, ym.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, ym.jsx)(Nm.d, {
              name: Qm.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: Qm.iconColour
              }
            }), (0, ym.jsx)("div", {
              className: "UiCurrencyAmount",
              children: Qm.amount
            })]
          }, xm)
        }))
      })
    }

    function pY(mm) {
      let {
        tasks: xm
      } = mm;
      return (0, ym.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          Am.f.setItem("DiscordPressed", !0), bm.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, wY.c)("discord_visit"), "joinDiscord" in xm && Fm.k.LK("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, ym.jsx)(Nm.d, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, ym.jsx)(ZY.c, {})]
      })
    }
    var lY = Qm(39607),
      MY = Qm(8682),
      iY = Qm(433),
      WY = Qm(742),
      jY = Qm(1809),
      qY = Qm(4014),
      zY = Qm(3182),
      LY = Qm(3284),
      CY = Qm(2769),
      RY = Qm(1513),
      HY = Qm(42830),
      mv = Qm(42835),
      xv = Qm(42842);

    function Qv() {
      return (0, ym.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((mm, xm) => (0, ym.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, ym.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, ym.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, ym.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, ym.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, ym.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, xm)))
      })
    }
    var av = Qm(42851),
      Xv = Qm(42859),
      Ov = Qm(3374);

    function nv(mm) {
      let {
        playersHere: xm,
        exclude: Qm,
        hG: am
      } = mm;
      const {
        t: Xm
      } = (0, Zm.A)(), nm = (0, Ov.n)(Ov.k), [gm, Ym] = (0, Om.useState)([]), cm = [], Km = (mm, xm) => {
        const am = [...Qm, ...cm.map((mm => mm.player.name))];
        cm.length < 3 && !(0, mv.l)(am, mm.name) && cm.push({
          player: mm,
          status: xm
        })
      };
      for (const Om of xm) Km((0, Xv.l)(Om.name, Om.cosmetics, Om.ranks), Xm("worldSocial:inThisWorld"));
      if ("loaded" === nm.state.status)
        for (const Om of nm.state.recentPlayers) Om.preview.name && !Om.preview.isError && Km({
          ...Om.preview,
          location: {
            status: "offline"
          }
        }, Xm("worldSocial:playedWithYou"));
      const em = mm => {
        Ym((xm => [...xm, mm])), am(mm).finally((() => {
          Ym((xm => xm.filter((xm => xm !== mm))))
        }))
      };
      return (0, ym.jsx)(ym.Fragment, {
        children: cm.map(((mm, xm) => {
          let {
            player: Qm,
            status: am
          } = mm;
          return (0, ym.jsx)(Xv.h, {
            zIndex: cm.length - xm,
            player: Qm,
            status: am,
            onSendFriendRequest: () => {
              em(Qm.name)
            },
            actions: (0, ym.jsx)(jY.g, {
              tooltipInner: (0, ym.jsx)(ym.Fragment, {
                children: Xm("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, ym.jsx)(dX.f, {
                className: "FriendRequestButton",
                disabled: gm.includes(Qm.name),
                ariaLabel: `${Xm("recentPlayers:addFriend")} ${Qm.name}`,
                onClick: () => {
                  em(Qm.name)
                },
                children: (0, ym.jsx)(Nm.d, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${Qm.name}`)
        }))
      })
    }
    var gv = Qm(42870),
      Yv = Qm(3203),
      vv = Qm(715),
      cv = Qm(7750);
    const Kv = ["auto", "auto_existing"];

    function yv(mm) {
      return Kv.includes(mm)
    }

    function ev(mm, xm) {
      const Qm = (0, vv.ab)(mm);
      return null !== xm && (0, vv.ab)(xm) === Qm || (0, cv.e)().some((mm => (0, vv.ab)(mm.name) === Qm))
    }
    const Fv = new Set;

    function bv(mm) {
      return `worldSocialSeen:${mm}`
    }

    function Vv(mm) {
      return !mm || Fv.has(mm) || !0 === Am.f.getItem(bv(mm))
    }

    function Dv(mm) {
      mm && !Fv.has(mm) && (Fv.add(mm), Am.f.setItem(bv(mm), !0))
    }
    var uv = Qm(5085),
      Pv = Qm(5088);

    function tv(mm) {
      let {
        show: xm,
        onClose: Qm,
        opener: am
      } = mm;
      const {
        lobbyName: nm,
        shownLobbyName: gm
      } = (0, qm.k)("connectedGame");
      return (0, Om.useEffect)((() => {
        xm && (0, Xm.reportAnalyticsClick)({
          id: "world_social.open",
          value: am
        })
      }), [xm]), (0, ym.jsx)(oX.e, {
        show: xm && null !== nm,
        close: Qm,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== am,
        children: xm && null !== nm && (0, ym.jsx)(Jv, {
          lobbyName: nm,
          worldCode: null !== gm && void 0 !== gm ? gm : nm,
          onClose: Qm
        }, nm)
      })
    }

    function Jv(mm) {
      var xm;
      let {
        lobbyName: Qm,
        worldCode: am,
        onClose: nm
      } = mm;
      const {
        t: gm
      } = (0, Zm.A)(), Ym = (0, Om.useRef)(null), {
        settings: cm,
        unconfirmed: Km,
        loading: em,
        change: Fm,
        retry: bm
      } = (0, HY.k)(Qm), Vm = (0, Hg.i)(), Dm = (0, qm.k)("players"), um = (0, qm.k)("hiddenPlayerNames"), [Pm, tm] = (0, Om.useState)([]), [Jm, Am] = (0, Om.useState)([]), [km, om] = (0, Om.useState)(!1), Sm = (0, uv.c)(), Tm = (0, Om.useMemo)((() => {
        var mm, xm;
        const Qm = null === Dm.localId ? null : null !== (mm = null === (xm = Dm.byId[Dm.localId]) || void 0 === xm ? void 0 : xm.name) && void 0 !== mm ? mm : null;
        return Dm.ids.flatMap((mm => {
          const xm = Dm.byId[mm];
          return null !== xm && void 0 !== xm && xm.name && xm.name !== Qm ? [{
            name: xm.name,
            cosmetics: xm.cosmetics,
            ranks: xm.ranks
          }] : []
        }))
      }), [Dm]), rm = (0, Om.useMemo)((() => (0, mv.h)(Vm.friends, Qm, Tm.map((mm => mm.name)))), [Vm.friends, Qm, Tm]), dm = nQ.featureFlags.canSeeRealPlayerNames ? Tm.filter((mm => null === (0, RY.d)(mm.name, um))) : [], sm = null !== cm && void 0 !== cm && cm.canManage ? cm : null, Gm = null !== sm, fm = null !== (xm = null === cm || void 0 === cm ? void 0 : cm.visibility) && void 0 !== xm ? xm : null, hm = "whitelist" === (null === sm || void 0 === sm ? void 0 : sm.visibility), Um = "private" === fm || "whitelist" === fm && !Gm, {
        userContext: wm
      } = (0, jX.d)();
      (0, Om.useEffect)((() => {
        Gm && ev(Qm, wm.getPersonalWorldLobbyName()) && Dv(wm.whamm)
      }), [Gm, Qm, wm]);
      const Im = Um ? gm("whitelist" === fm ? "socialBar:inviteWorldManagersOnly" : Gm ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        Em = null === Im;
      (0, Om.useEffect)((() => Um ? void 0 : mY.i.quietFriendAdded()), [Um]), (0, Om.useEffect)((() => mY.i.quietFriendRequests()), []);
      const Bm = (0, Om.useRef)(!1);
      (0, Om.useEffect)((() => {
        const mm = Ym.current,
          xm = !Bm.current;
        Bm.current = !0;
        const Qm = null === document.activeElement || document.activeElement === document.body;
        null !== mm && void 0 !== mm && mm.contains(document.activeElement) || !xm && !Qm || (0, TQ.d)() || null === mm || void 0 === mm || mm.focus({
          preventScroll: !0
        })
      }), [Em]), (0, Om.useEffect)((() => {
        const mm = mm => {
          "Escape" !== mm.key || (0, YQ.C)() || null !== document.activeElement && document.activeElement !== document.body || nm()
        };
        return document.addEventListener("keydown", mm), () => {
          document.removeEventListener("keydown", mm)
        }
      }), [nm]);
      const pm = Vm.loading && 0 === Vm.friends.length,
        lm = Vm.friends.flatMap((mm => mm.name ? [mm.name] : [])),
        Mm = Pm.filter((mm => !(0, mv.l)(lm, mm))),
        im = rm.length + 3,
        Wm = Mm.length + im,
        jm = km ? Vm.requests : Vm.requests.slice(0, 1),
        zm = async function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const Qm of (0, mv.n)(mm, MY.E)) {
            if (!await Fm({
                whitelistAdd: Qm
              }, (mm => (0, mv.p)(mm, Qm, !0)), {
                quiet: xm
              })) return !1
          }
          return !0
        }, Lm = mm => {
          if (hm && sm) return {
            on: (0, mv.l)(sm.whitelist, mm),
            onChange: xm => {
              (0, Xm.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: xm ? "on" : "off"
              }), Fm(xm ? {
                whitelistAdd: [mm]
              } : {
                whitelistRemove: mm
              }, (Qm => (0, mv.p)(Qm, [mm], xm)))
            }
          }
        }, Cm = async (mm, xm) => {
          (0, Xm.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: xm
          });
          const Qm = await (0, LY.h)(mm, "world_social");
          return (0, LY.c)(Qm, mm, {
            announceSent: !1
          }), "failed" !== Qm.kind && ("sent" === Qm.kind && tm((xm => (0, mv.l)(xm, mm) ? xm : [...xm, mm])), hm && await zm([mm]), !0)
        };
      return (0, ym.jsxs)(TX.e, {
        level: 3,
        surface: "panel",
        ref: Ym,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: mm => {
          mm.target === mm.currentTarget && " " === mm.key && mm.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, ym.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, ym.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: gm("worldSocial:title")
          }), (0, ym.jsx)(dX.h, {
            className: "WorldSocialClose",
            onClick: nm
          })]
        }), (0, ym.jsx)(xv.e, {
          worldCode: am,
          message: Im,
          discordInvite: (0, IX.isDiscordClient)(),
          pending: Km
        }), null === cm && !em && (0, ym.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: bm,
          children: gm("worldSocial:loadFailed")
        }), Gm && null !== fm && (0, ym.jsx)(av.e, {
          visibility: fm,
          onPick: mm => {
            (async mm => {
              if (mm === fm) return;
              (0, Xm.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: mm
              });
              const xm = [...Yv.e.getRecentlyInvited(Qm), ...Jm],
                am = "whitelist" === mm && cm ? (0, mv.e)(rm, xm, cm.whitelist) : [];
              await Fm({
                setVisibility: mm
              }, (xm => ({
                ...xm,
                visibility: mm
              }))) && await zm(am)
            })(mm)
          }
        }), Vm.requests.length > 0 && (0, ym.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, ym.jsx)(qY.f, {
            label: (0, ym.jsxs)(ym.Fragment, {
              children: [(0, ym.jsx)(Nm.d, {
                name: CY.e
              }), " ", gm("socialBar:requests")]
            }),
            meta: (0, ym.jsxs)(ym.Fragment, {
              children: [Vm.requests.length, Vm.requests.length === WY.s && (0, ym.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: gm("socialBar:limitReached")
              }), !km && Vm.requests.length > 1 && (0, ym.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  om(!0)
                },
                children: gm("worldSocial:moreRequests", {
                  count: Vm.requests.length - 1
                })
              })]
            })
          }), (0, ym.jsx)("div", {
            className: "PlayerRows",
            children: jm.map(((mm, xm) => (0, ym.jsx)(Xv.h, {
              zIndex: jm.length - xm,
              player: mm,
              actions: (0, ym.jsxs)(ym.Fragment, {
                children: [(0, ym.jsx)(jY.g, {
                  tooltipInner: (0, ym.jsx)(ym.Fragment, {
                    children: gm("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, ym.jsx)(dX.f, {
                    className: "FriendRequestButton",
                    ariaLabel: `${gm("general:accept")} ${mm.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, LY.f)(mm.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, ym.jsx)(Nm.d, {
                      name: "check"
                    })
                  })
                }), (0, ym.jsx)(jY.g, {
                  tooltipInner: (0, ym.jsx)(ym.Fragment, {
                    children: gm("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, ym.jsx)(dX.g, {
                    className: "FriendRequestButton",
                    ariaLabel: `${gm("general:decline")} ${mm.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, LY.f)(mm.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, ym.jsx)(Nm.d, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${mm.name}`)))
          })]
        }), (0, ym.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, ym.jsx)(qY.f, {
            label: (0, ym.jsxs)(ym.Fragment, {
              children: [(0, ym.jsx)(Nm.d, {
                name: CY.d
              }), " ", gm("socialBar:friends")]
            }),
            meta: Vm.loaded && !Um ? Vm.friends.length : void 0
          }), (0, ym.jsx)(gv.c, {
            label: gm("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: gm("worldSocial:addFriendPlaceholder"),
            onSubmit: async mm => await Cm(mm, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), pm && (0, ym.jsx)(Qv, {}), !pm && (0, ym.jsxs)(ym.Fragment, {
            children: [(0, ym.jsxs)("div", {
              className: "PlayerRows",
              children: [Mm.map(((mm, xm) => (0, ym.jsx)(Xv.h, {
                zIndex: Wm - xm,
                player: (0, Xv.l)(mm, null),
                status: gm("worldSocial:requestSent"),
                Py: Lm(mm)
              }, `request:${mm}`))), !Um && rm.map(((mm, xm) => (0, ym.jsx)(Xv.d, {
                zIndex: im - xm,
                row: mm,
                Py: Lm(mm.friend.name),
                canInvite: (0, mv.c)(cm) && "here" !== mm.place,
                pending: Km,
                invited: Jm.includes(mm.friend.name),
                onInvite: () => {
                  (async mm => {
                    (0, Xm.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const xm = () => {
                      Am((xm => xm.filter((xm => xm !== mm))))
                    };
                    Am((xm => [...xm, mm]));
                    const am = (0, mv.o)(cm, mm);
                    if ("none" !== am) {
                      const Qm = zm([mm], "quiet" === am);
                      if ("required" === am && !await Qm) return void xm()
                    }
                    await (0, zY.n)(mm, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (Yv.e.record(Qm, mm), setTimeout(xm, iY.w)) : xm()
                  })(mm.friend.name)
                }
              }, mm.friend.name))), Vm.loaded && 0 === Vm.friends.length && (0, ym.jsx)(nv, {
                playersHere: dm,
                exclude: Pm,
                hG: mm => Cm(mm, "suggestion")
              })]
            }), hm && Vm.loaded && 0 === Vm.friends.length && 0 === Mm.length && (0, ym.jsx)("div", {
              className: "WorldSocialEmpty",
              children: gm("worldSocial:whitelistNoFriends")
            })]
          })]
        }), Sm && (0, ym.jsxs)(dX._, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, Pv.e)({
              page: "players",
              source: "invite_popup"
            }), nm()
          },
          children: [(0, ym.jsx)(Nm.d, {
            name: "users-gear"
          }), " ", gm("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var Av = Qm(5119);

    function Zv(mm) {
      let {
        show: xm,
        onClose: Qm,
        option: am
      } = mm;
      const Xm = (0, qm.h)("connectedGame", (mm => (0, Av.e)(mm) ? mm.lobbyName : null));
      return function(mm) {
        const {
          gameEntrySource: xm,
          loadingOverlayVisible: Qm
        } = (0, tm.s)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: am
        } = (0, jX.d)(), Xm = (0, qm.k)("localPlayerAlive"), nm = (0, qm.h)("players", (mm => null !== mm.localId && void 0 !== mm.byId[mm.localId])), gm = (0, Dm.h)(), Ym = (0, Om.useRef)(null), cm = (0, Om.useRef)(null), Km = "worldCreation" === xm, ym = am.whamm, em = am.getPersonalWorldLobbyName();
        (0, Om.useEffect)((() => {
          var xm;
          null !== mm && (null === (xm = cm.current) || void 0 === xm ? void 0 : xm.lobbyName) !== mm && null !== Tv(mm, Km, ym, em) && (cm.current = (0, HY.g)(mm))
        }), [Km, mm, ym, em]), (0, Om.useEffect)((() => {
          if (null !== mm && (!Qm && Xm && nm)) return gm.whenShown((() => {
            var xm;
            const Qm = Ym.current === mm ? null : Tv(mm, Km, ym, em);
            if (null === Qm) return;
            const am = (null === (xm = cm.current) || void 0 === xm ? void 0 : xm.lobbyName) === mm ? cm.current : (0, HY.g)(mm);
            cm.current = null, Ym.current = mm,
              function(mm, xm, Qm, am) {
                const {
                  lobbyName: Xm
                } = mm, Om = () => {
                  ! function(mm, xm) {
                    if (!fv()) return void xm(!0);
                    const Qm = performance.now() + sv;
                    let am = 0;
                    const Xm = () => {
                      am = fv() ? 0 : am + 1, am >= 2 ? xm(!0) : !Gv(mm) || performance.now() > Qm ? xm(!1) : setTimeout(Xm, dv)
                    };
                    setTimeout(Xm, dv)
                  }(Xm, (Om => {
                    var nm;
                    am();
                    const gm = "auto_existing" === xm && Vv(Qm);
                    Om && Gv(Xm) && !ov(Xm) && !gm && (rv(mm) ? Sv(Xm) : (Sv(Xm), Dv(Qm), (0, HY.d)(mm), cx.d.toggleDialog("inviteLink", xm), "inviteLink" !== (null === (nm = cx.d.topDialog()) || void 0 === nm ? void 0 : nm.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === xm && !rv(mm)) return void Om();
                mm.response.then((mm => {
                  if (!("error" in mm)) return mm.settings.canManage ? void Om() : (Sv(Xm), void am());
                  am()
                }))
              }(am, Qm, ym, (() => {
                Ym.current === mm && (Ym.current = null)
              }))
          }))
        }), [gm, Km, Qm, mm, Xm, nm, ym, em])
      }(Xm), (0, Om.useEffect)((() => {
        xm && null !== Xm && Sv(Xm)
      }), [xm, Xm]), null !== Xm ? (0, ym.jsx)(tv, {
        show: xm,
        onClose: Qm,
        opener: yv(am) ? am : "icon"
      }) : (0, ym.jsx)(lY.b, {
        show: xm,
        onClose: Qm
      })
    }
    const kv = new Set;

    function ov(mm) {
      return kv.has(mm) || !!Am.i.getItem(`worldSocialShown:${mm}`)
    }

    function Sv(mm) {
      kv.add(mm), Am.i.setItem(`worldSocialShown:${mm}`, !0)
    }

    function Tv(mm, xm, Qm, am) {
      return ov(mm) ? null : function(mm) {
        let {
          justMade: xm,
          playerId: Qm,
          lobbyName: am,
          personalWorld: Xm
        } = mm;
        return xm ? "auto" : !Vv(Qm) && ev(am, Xm) ? "auto_existing" : null
      }({
        justMade: xm,
        playerId: Qm,
        lobbyName: mm,
        personalWorld: am
      })
    }

    function rv(mm) {
      let {
        answer: xm
      } = mm;
      return null !== xm && "settings" in xm && !xm.settings.canManage
    }
    const dv = 500,
      sv = 3e4;

    function Gv(mm) {
      return "inGame" === tm.e.get("gameState") && bm.gameBridge.latest("connectedGame").lobbyName === mm
    }

    function fv() {
      return (0, TQ.d)() || tm.e.get("loadingOverlayVisible") || (0, YQ.s)()
    }
    var hv = Qm(42073),
      Uv = Qm(6807),
      Nv = Qm(2662),
      wv = Qm(1564),
      Iv = Qm(6803);

    function Ev(mm, xm, Qm) {
      return Iv.b.overridesTexture(mm) ? Iv.b.getTexture(mm, xm).url : Qm
    }
    var Bv = Qm(14783);
    const pv = (mm, xm) => {
      (0, Om.useEffect)((() => {
        setTimeout((() => {
          mm && mm.current && mm.current.focus()
        }), 1)
      }), [xm])
    };

    function lv(mm) {
      let {
        text: xm,
        fit: Qm,
        onText: am,
        areaRef: Xm,
        ...nm
      } = mm;
      const [gm, Ym] = (0, Om.useState)(null);
      (0, Om.useEffect)((() => {
        Ym((mm => (null === mm || void 0 === mm ? void 0 : mm.fitted) === xm ? mm : null))
      }), [xm]);
      const cm = (mm, Xm) => {
        const Om = Qm(mm);
        Ym(Xm ? {
          typed: mm,
          fitted: Om
        } : null), Om !== xm && am(Om)
      };
      return (0, ym.jsx)("textarea", {
        ...nm,
        ref: Xm,
        value: (null === gm || void 0 === gm ? void 0 : gm.fitted) === xm ? gm.typed : xm,
        onChange: mm => {
          cm(mm.target.value, (0, wv.b)(mm.nativeEvent))
        },
        onCompositionEnd: mm => {
          null !== gm && cm(mm.currentTarget.value, !1)
        }
      })
    }
    const Mv = (0, Om.memo)((function(mm) {
      let {
        onClose: xm,
        fit: Qm,
        onText: am,
        textAreaRef: Xm,
        fontSize: Om,
        lineHeight: nm,
        currText: gm
      } = mm;
      return (0, ym.jsxs)("div", {
        className: "WriteOnBoardWrapper",
        children: [(0, ym.jsx)("img", {
          src: Ev("board_full", Uv.i.BLOCK, Bv),
          alt: "Board",
          className: "WriteOnBoardImg"
        }), (0, ym.jsx)(lv, {
          className: "WriteOnBoardTextArea",
          text: gm,
          fit: Qm,
          onText: am,
          areaRef: Xm,
          style: {
            fontSize: `${Om}rem`,
            lineHeight: `${nm}rem`
          },
          onKeyDown: mm => {
            (0, yQ.e)(mm.nativeEvent) ? mm.stopPropagation(): "Escape" !== mm.key && (mm.stopPropagation(), "Tab" === mm.key && function(mm) {
              mm.preventDefault();
              const xm = mm.target,
                {
                  value: Qm
                } = xm;
              let am = xm.selectionStart,
                Xm = xm.selectionEnd,
                Om = Qm.slice(am, Xm);
              if (!Om.includes("\n") && !mm.shiftKey) return void document.execCommand("insertText", !1, "\t");
              for (; am > 0 && "\n" !== Qm[am - 1];) am--;
              const nm = "\n" === Qm[Xm - 1];
              nm && Xm--;
              Om = Qm.slice(am, Xm);
              const gm = Om.split("\n").map((xm => mm.shiftKey ? xm.replace(/^\t/, "") : "\t" + xm)).join("\n");
              if (mm.shiftKey && Qm.slice(am, Xm) === gm) return;
              let {
                selectionStart: Ym
              } = xm;
              xm.setSelectionRange(am, Xm), Ym > am && (!mm.shiftKey || "\t" === Om[0]) && (Ym += mm.shiftKey ? -1 : 1);
              Xm = am + gm.length + (nm ? 1 : 0), document.execCommand("insertText", !1, gm), xm.setSelectionRange(Ym, Xm)
            }(mm), (0, Nv.r)(mm.code) && xm())
          },
          spellCheck: "false",
          autoComplete: "off"
        })]
      })
    }));

    function iv(mm) {
      return 1.3 * mm
    }

    function Wv(mm, xm, Qm) {
      return Qm ? (0, hv.r)(mm, xm, Qm.width, Qm.height) : (0, hv.j)(mm, xm)
    }
    const jv = (0, Om.memo)((function(mm) {
        var xm, Qm, am;
        let {
          show: Xm,
          onOpen: nm,
          onClose: gm
        } = mm;
        const [Ym, cm] = (0, Om.useState)(null), Km = (0, Om.useRef)(null), em = mm => {
          Km.current = mm, cm(mm)
        }, Fm = (0, Om.useCallback)((() => {
          const mm = Km.current;
          Km.current = null, mm && function(mm) {
            let {
              pos: xm,
              noticeboardSpan: Qm,
              text: am,
              textSize: Xm,
              openedWith: Om
            } = mm;
            Qm && am === Om.text && Xm === Om.textSize || bm.gameBridge.send("writeOnBoard", {
              pos: xm,
              text: am,
              zn: (0, hv.x)(Om.text),
              textSize: Xm
            })
          }(mm)
        }), []);
        (0, Om.useLayoutEffect)((() => Xm ? Fm : void 0), [Xm, Fm]), (0, qm.c)("boardEditRequested", (mm => {
          var xm, Qm;
          if (!nQ.featureFlags.canSeePlayerWrittenText) return;
          if (Xm) return void gm();
          if (null === mm) return;
          const {
            pos: am,
            noticeboardSpan: Om,
            text: Ym
          } = mm, cm = null !== (xm = null !== (Qm = mm.textSize) && void 0 !== Qm ? Qm : Am.f.getItem("lastBoardTextSize")) && void 0 !== xm ? xm : 0;
          em({
            pos: am,
            noticeboardSpan: Om,
            text: Ym,
            typed: Ym,
            textSize: cm,
            openedWith: {
              text: Ym,
              textSize: cm
            }
          }), Am.f.setItem("lastBoardTextSize", cm), nm()
        }));
        const Vm = (0, Om.useRef)(null);
        pv(Vm, Xm), (0, vQ.u)(Vm, {
          kind: "sign",
          submit: gm
        });
        const Dm = (0, Om.useRef)(null);
        (0, Om.useLayoutEffect)((() => {
          if (Xm) return (0, tQ.b)((mm => {
            var xm;
            let {
              top: Qm
            } = mm;
            null === (xm = Dm.current) || void 0 === xm || xm.style.setProperty("--visible-top", `${Qm}px`)
          }))
        }), [Xm]), (0, sQ.b)("WriteOnBoardOpen", Xm);
        const um = null !== (xm = null === Ym || void 0 === Ym ? void 0 : Ym.textSize) && void 0 !== xm ? xm : 0,
          Pm = function(mm, xm) {
            const Qm = hv.c[mm];
            if (!xm) return Qm.uiFontSize;
            const {
              numLines: am,
              charsPerLine: Xm
            } = (0, hv.B)(xm.width, xm.height, mm);
            return Qm.uiFontSize * Math.min(Qm.charsPerLine / Xm, Qm.numLines / am)
          }(um, null !== (Qm = null === Ym || void 0 === Ym ? void 0 : Ym.noticeboardSpan) && void 0 !== Qm ? Qm : null),
          tm = iv(Pm);
        return (0, ym.jsxs)(oX.e, {
          className: "WriteOnBoardBg WriteOnBoardWithTextSize",
          close: gm,
          escDoesExit: !0,
          show: Xm,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, ym.jsx)(Mv, {
            onClose: gm,
            fit: mm => Wv(mm, um, Ym.noticeboardSpan),
            onText: mm => {
              em({
                ...Ym,
                text: mm,
                typed: mm
              })
            },
            textAreaRef: Vm,
            fontSize: Pm,
            lineHeight: tm,
            currText: null !== (am = null === Ym || void 0 === Ym ? void 0 : Ym.text) && void 0 !== am ? am : ""
          }), (0, ym.jsxs)("div", {
            className: "WriteOnBoardTextSize",
            ref: Dm,
            onMouseDown: mm => {
              mm.preventDefault()
            },
            children: [(0, ym.jsx)("div", {
              className: "WriteOnBoardTextSizeHeader SmallTextBold",
              children: "Text Size"
            }), (0, ym.jsx)("div", {
              className: "WriteOnBoardTextSizeButtons",
              children: ["Small", "Medium", "Large"].map(((mm, xm) => (0, ym.jsx)(dX.f, {
                className: "WriteOnBoardTextSizeButton",
                onClick: () => {
                  var mm;
                  mm = xm, em({
                    ...Ym,
                    textSize: mm,
                    text: Wv(Ym.typed, mm, Ym.noticeboardSpan)
                  }), Am.f.setItem("lastBoardTextSize", mm)
                },
                disabled: um === xm,
                children: mm
              }, mm)))
            })]
          })]
        })
      })),
      qv = (0, Om.memo)((function(mm) {
        let {
          show: xm,
          onOpen: Qm,
          onClose: am
        } = mm;
        const [Xm, nm] = (0, Om.useState)(""), gm = () => {
          am(), bm.gameBridge.send("writeNameTag", Xm)
        };
        (0, cm.d)("EditNameTag", (mm => {
          nQ.featureFlags.canSeePlayerWrittenText && null !== mm && (nm(mm), Qm())
        }));
        const Ym = (0, Om.useRef)(null);
        pv(Ym, xm), (0, vQ.u)(Ym, {
          kind: "nameTag",
          submit: gm
        });
        const Km = hv.K.nameTag.uiFontSize,
          em = iv(Km);
        return (0, ym.jsxs)(oX.e, {
          className: "WriteOnBoardBg",
          close: gm,
          escDoesExit: !0,
          show: xm,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, ym.jsx)("div", {
            className: "NameTagTrim",
            children: (0, ym.jsx)(Mv, {
              onClose: gm,
              fit: mm => (0, hv.u)(mm.replaceAll("\n", ""), "nameTag"),
              onText: nm,
              textAreaRef: Ym,
              fontSize: Km,
              lineHeight: em,
              currText: Xm
            })
          }), (0, ym.jsx)(dX.f, {
            onClick: gm,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var zv = Qm(729),
      Lv = Qm(22884);

    function Cv(mm, xm, Qm, am, Xm) {
      const Om = (0, zv.M)(mm);
      return Om[xm] = Qm, {
        pages: Om,
        title: am,
        published: Xm
      }
    }
    class Rv {
      constructor(mm) {
        this.read = mm, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(mm) {
        this.clearTimer(), this.sentKey = JSON.stringify(mm), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(mm) {
        const xm = this.sentAt + 600 - Date.now();
        xm <= 0 ? this.sendIfChanged(mm) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), xm))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(mm) {
        this.clearTimer();
        const xm = JSON.stringify(mm);
        this.opening || xm === this.sentKey || (this.sentKey = xm, this.sentSinceOpen = !0, this.sentAt = Date.now(), bm.gameBridge.send("writeBook", mm))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const Hv = (0, Om.memo)((function(mm) {
      let {
        show: xm,
        onOpen: Qm,
        onClose: am
      } = mm;
      const [Xm, nm] = (0, Om.useState)(""), [gm, Ym] = (0, Om.useState)(0), [Km, em] = (0, Om.useState)(!1), [Fm, bm] = (0, Om.useState)((0, zv.M)([])), [Vm, Dm] = (0, Om.useState)("Title"), [um, Pm] = (0, Om.useState)(!0), tm = () => Cv(Fm, gm, Xm, Vm, !um), Jm = (0, Om.useRef)(tm), [Am] = (0, Om.useState)((() => new Rv((() => Jm.current()))));
      (0, Om.useLayoutEffect)((() => {
        Jm.current = tm, Am.rendered()
      })), (0, Om.useEffect)((() => {
        if (!xm) return;
        const mm = () => {
            "hidden" === document.visibilityState && Am.saveNow()
          },
          Qm = () => {
            Am.saveNow()
          };
        return document.addEventListener("visibilitychange", mm), window.addEventListener("pagehide", Qm), () => {
          document.removeEventListener("visibilitychange", mm), window.removeEventListener("pagehide", Qm), Am.saveNow()
        }
      }), [xm, Am]);
      (0, cm.d)("gameConnectionResumed", (() => {
        Am.resumed()
      })), (0, cm.d)("EditBook", (mm => {
        let {
          pages: xm,
          title: am,
          isPublished: Xm
        } = mm;
        var Om, gm;
        nQ.featureFlags.canSeePlayerWrittenText && (null !== xm ? (Am.opened(Cv(xm, 0, null !== (Om = xm[0]) && void 0 !== Om ? Om : "", am, Xm)), bm(xm), nm(null !== (gm = xm[0]) && void 0 !== gm ? gm : ""), Dm(am), Ym(0), em(!1), Pm(!Xm), Qm()) : bm((0, zv.M)([])))
      }));
      const Zm = (0, Om.useRef)(null),
        km = (0, Om.useRef)(null);
      pv(Zm, xm), (0, vQ.u)(Zm, {
        kind: "book"
      }), (0, vQ.u)(km, {
        kind: "BK"
      });
      const om = hv.K.book.uiFontSize,
        Sm = iv(om),
        Tm = mm => {
          Km && (Fm[gm] = Xm, em(!1)), nm(Fm[mm]), Ym(mm)
        };
      return (0, ym.jsxs)(oX.e, {
        className: "WriteOnBoardBg",
        close: () => {
          Am.saveNow(), am()
        },
        escDoesExit: !0,
        show: xm,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, ym.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, ym.jsx)(lv, {
            className: "BookTitleTextArea SmallTextLight",
            text: Vm,
            fit: mm => (0, hv.u)(mm, "BK"),
            onText: Dm,
            areaRef: km,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${Sm}rem`
            },
            onKeyDown: mm => {
              um && mm.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            readOnly: !um
          }), (0, ym.jsx)("img", {
            src: Ev("book_page", Uv.i.ITEM, Lv),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, ym.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, ym.jsx)(lv, {
              className: "WriteOnBookPageTextArea",
              text: Xm,
              fit: mm => (0, hv.u)(mm, "book"),
              onText: mm => {
                nm(mm), em(!0)
              },
              areaRef: Zm,
              style: {
                fontSize: `${om}rem`,
                lineHeight: `${Sm}rem`
              },
              onKeyDown: mm => {
                um && mm.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              readOnly: !um
            })
          })]
        }), (0, ym.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, ym.jsx)(dX.f, {
            disabled: 0 === gm,
            onClick: () => {
              Tm(gm - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, ym.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, ym.jsx)(dX.f, {
            disabled: 9 === gm,
            onClick: () => {
              Tm(gm + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, ym.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, ym.jsx)(dX.f, {
            onClick: () => {
              Pm(!um), Am.save({
                ...tm(),
                published: um
              })
            },
            className: "BookNavButton",
            children: um ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var mc = Qm(5102),
      xc = Qm(13442);

    function Qc(mm) {
      let {
        show: xm,
        buttons: Qm
      } = mm;
      const {
        t: am
      } = (0, Zm.A)(), Xm = (0, Om.useRef)(null);
      return (0, Om.useEffect)((() => {
        var mm, Qm;
        const am = xm ? (0, mc.C)() : null;
        if (!am || !(0, Cm.k)()) return;
        const Om = (0, mc.k)().findIndex((mm => mm.id === am));
        (0, xc.i)(null !== (mm = null === (Qm = Xm.current) || void 0 === Qm ? void 0 : Qm.children[Om]) && void 0 !== mm ? mm : null)
      }), [xm]), 0 === Qm.length ? null : (0, ym.jsx)("div", {
        ref: Xm,
        className: "ClientGameInventoryButtons",
        onPointerDown: mm => {
          mm.stopPropagation()
        },
        onPointerUp: mm => {
          mm.stopPropagation()
        },
        children: Qm.map((mm => {
          const xm = am(mm.labelKey);
          return (0, ym.jsxs)(dX.l, {
            className: mm.className,
            disabled: mm.disabled,
            onClick: () => {
              (0, mc.v)(mm)
            },
            ariaLabel: mm.iconOnly ? xm : void 0,
            title: mm.iconOnly ? xm : void 0,
            children: [mm.icon && (0, ym.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === mm.icon.kind && (0, ym.jsx)(hm.d, {
                itemName: mm.icon.name,
                amount: 0
              }), "image" === mm.icon.kind && (0, ym.jsx)("img", {
                src: mm.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === mm.icon.kind && (0, ym.jsx)(Nm.d, {
                name: mm.icon.name
              })]
            }), !mm.iconOnly && xm]
          }, mm.id)
        }))
      })
    }
    var ac = Qm(39953),
      Xc = Qm(39467),
      Oc = Qm(1756);
    let nc = null;
    window.setShowInventoryAdsOverride = mm => {
      nc = mm
    };
    const gc = 24e4;
    var Yc = Qm(2394),
      vc = Qm(2798),
      cc = Qm(6728),
      Kc = Qm(4837);
    let yc = !1;

    function ec(mm) {
      var xm;
      let {
        draggedInfo: {
          name: Qm,
          attributes: am,
          amount: Xm
        },
        toAddRef: Om
      } = mm;
      return (0, ym.jsx)("div", {
        className: "DraggedInvenItem",
        ref: Om,
        children: (0, ym.jsx)(hm.d, {
          itemName: Qm,
          amount: Xm,
          enchantmentTier: null === am || void 0 === am || null === (xm = am.customAttributes) || void 0 === xm ? void 0 : xm.enchantmentTier,
          bar: (0, jm.k)(am)
        })
      })
    }

    function Fc(mm) {
      let {
        className: xm = "",
        displayInfo: Qm,
        domRef: am
      } = mm;
      return (0, ym.jsxs)(TX.e, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${xm}`,
        ref: am,
        children: [(0, ym.jsx)(Km.b, {
          text: (0, im.db)(Qm.name, {
            fontStyle: Qm.fontStyle
          })
        }), (0, ym.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, ym.jsx)(Km.b, {
            text: Qm.desc
          })
        })]
      })
    }

    function bc(mm) {
      let {
        info: xm,
        draggedInfo: Qm
      } = mm;
      const am = (0, Om.useRef)(null);
      return (0, Om.useLayoutEffect)((() => {
        const mm = am.current,
          {
            left: Qm,
            top: Xm
          } = function(mm, xm, Qm, am) {
            const Xm = am.left * Qm.width / 100 + 4,
              Om = Qm.width - am.right * Qm.width / 100 - 4 - xm.width,
              nm = am.top * Qm.height / 100 + 4,
              gm = Qm.height - 4 - xm.height;
            return {
              left: Math.max(Xm, Math.min(mm.x - xm.width / 2, Om)),
              top: Math.max(nm, Math.min(mm.y - 48 - xm.height, gm))
            }
          }({
            x: xm.initTouchX,
            y: xm.initTouchY
          }, {
            width: mm.offsetWidth,
            height: mm.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, tm.e.get("notchSize"));
        mm.style.left = `${Qm}px`, mm.style.top = `${Xm}px`
      }), [xm]), (0, ym.jsxs)(TX.e, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: am,
        children: [(0, ym.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: Qm.amount / xm.maxAmount * 100 + "%"
          }
        }), (0, ym.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [Qm.amount, "/", xm.maxAmount]
        })]
      })
    }
    var Vc = Qm(898);
    const Dc = (0, Om.memo)((function(mm) {
      let {
        show: xm,
        onOpen: Qm,
        onClose: am
      } = mm;
      const Xm = (0, Om.useRef)({
          pos: null
        }),
        [nm, gm] = (0, Om.useState)([0, 0, 0, 0]),
        {
          userContext: Ym
        } = (0, jX.d)();
      (0, qm.c)("ironChestOpenRequested", (mm => {
        let {
          pos: xm,
          ownerDbId: am,
          cachedPasskey: Om
        } = mm;
        if (Xm.current.pos = xm, am !== Ym.whamm) return null !== Om ? (gm(Om), void cm(Om)) : void Qm();
        cm(nm)
      })), (0, qm.c)("localEffectUpdated", (mm => {
        "Thief" === mm && am()
      }));
      const cm = mm => {
        const {
          pos: xm
        } = Xm.current;
        bm.gameBridge.send("openIronChest", {
          pos: xm,
          Lg: mm
        })
      };
      return (0, ym.jsx)(oX.e, {
        className: "IronChestPasskeyInputScreenOuter",
        close: am,
        escDoesExit: !0,
        show: xm,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, ym.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, ym.jsx)(uc, {
            Lg: nm,
            onPasskeyUpdated: gm,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              cm(nm)
            }
          })
        })
      })
    }));

    function uc(mm) {
      let {
        className: xm = "",
        Lg: Qm,
        onPasskeyUpdated: am,
        confirmText: Xm,
        onConfirm: Om
      } = mm;
      const {
        t: nm
      } = (0, Zm.A)();
      return (0, ym.jsxs)("div", {
        className: `${xm} IronChestPasskeyInput`,
        children: [(0, ym.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: nm("ironChest:passkeyInputTitle")
        }), (0, ym.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(Vc.g.ironChestPasskeyLength).fill(0).map(((mm, xm) => (0, ym.jsx)(Pc, {
            digit: Qm[xm],
            onPasskeyDigitUpdated: mm => {
              const Xm = [...Qm];
              Xm[xm] = mm, am(Xm)
            }
          }, xm)))
        }), (0, ym.jsx)(dX.l, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: Om,
          children: nm(Xm)
        })]
      })
    }

    function Pc(mm) {
      let {
        digit: xm,
        onPasskeyDigitUpdated: Qm
      } = mm;
      return (0, ym.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, ym.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, ym.jsx)(dX.l, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Qm(im.c.mod(xm + 1, 10))
            },
            children: (0, ym.jsx)(Nm.d, {
              name: "angle-up"
            })
          }), (0, ym.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: xm
          }), (0, ym.jsx)(dX.l, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Qm(im.c.mod(xm - 1, 10))
            },
            children: (0, ym.jsx)(Nm.d, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function tc(mm, xm) {
      return function(mm) {
        return "number" === typeof mm && Number.isFinite(mm) && mm > 0
      }(xm) ? Math.floor((null !== mm && void 0 !== mm ? mm : 0) / xm) : null
    }

    function Jc(mm, xm, Qm) {
      const am = tc(mm, xm);
      return null === am ? 0 : am === Qm ? 100 : (null !== mm && void 0 !== mm ? mm : 0) % xm / xm * 100
    }
    var Ac = Qm(39737),
      Zc = Qm(42873);

    function kc(mm) {
      let {
        specialItemInfo: xm,
        setHovered: Qm,
        pointerDown: am,
        pointerUp: Xm,
        enchantingTablePosition: nm,
        enchantingTableBlockName: gm
      } = mm;
      const {
        t: Ym
      } = (0, Zm.A)(), [cm, Km] = (0, Om.useState)(null), [em, Fm] = (0, Om.useState)(null), Vm = (0, Jm.j)("auraPerLevel"), Dm = tc((0, qm.k)("aura"), Vm);
      (0, Om.useEffect)((() => {
        if (!xm) return void Km(null);
        let mm = !0;
        return bm.gameBridge.query("enchantingOffer", {
          slot: xm.idx,
          name: xm.name,
          blockName: gm
        }).then((Qm => {
          var am, Xm;
          let {
            perks: Om,
            options: nm
          } = Qm;
          if (!mm) return;
          const gm = {
            isEnchantable: Om.length > 0,
            possibleEnchantments: Om,
            options: nm.map((mm => {
              let {
                level: xm,
                odds: Qm
              } = mm;
              return {
                level: xm,
                possibilities: Object.fromEntries(Qm.map(((mm, xm) => [`Tier ${xm+1}`, mm])))
              }
            })),
            isAlreadyEnchanted: Om.length > 0 && void 0 !== (null === (am = xm.attributes) || void 0 === am || null === (Xm = am.customAttributes) || void 0 === Xm ? void 0 : Xm.enchantmentTier)
          };
          Km(gm), (mm => {
            const xm = mm.options.map((mm => Object.entries(mm.possibilities).map((mm => {
              let [xm, Qm] = mm;
              return {
                str: `${xm}: ${Qm>0?Qm<.01?Qm.toPrecision(1):Qm.toFixed(2):0}%\n`,
                style: {
                  color: im.Y[xm]
                }
              }
            }))));
            Fm(xm)
          })(gm)
        })), () => {
          mm = !1
        }
      }), [xm, nm, gm]);
      const um = [];
      for (let Om = 0; Om < Zc.d; Om++) {
        const mm = null === cm || void 0 === cm ? void 0 : cm.options[Om],
          am = !mm || null === Dm || mm.level > Dm;
        um.push((0, ym.jsx)(dX.f, {
          className: "EnchantmentButton",
          onPointerEnter: mm ? mm => null === Qm || void 0 === Qm ? void 0 : Qm()(!0, {
            name: "",
            desc: em[Om]
          }, mm) : void 0,
          onPointerLeave: mm ? () => null === Qm || void 0 === Qm ? void 0 : Qm()(!1) : void 0,
          onClick: am ? void 0 : () => {
            bm.gameBridge.send("enchantItem", {
              slot: xm.idx,
              level: mm.level,
              tablePos: nm
            }), Km(null)
          },
          disabled: am,
          children: mm ? (0, ym.jsxs)(ym.Fragment, {
            children: [(0, ym.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [Ym("enchantments:cost"), ": ", Ym("enchantments:levels", {
                level: mm.level
              })]
            }), (0, ym.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, ym.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, ym.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Ym("enchantments:tier")
                }), Object.entries(mm.possibilities).map((mm => {
                  let [xm, Qm] = mm;
                  return 0 === Qm ? null : (0, ym.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: im.Y[xm]
                    },
                    children: xm
                  }, xm)
                }))]
              }), (0, ym.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, ym.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Ym("enchantments:odds")
                }), Object.entries(mm.possibilities).map((mm => {
                  let [xm, Qm] = mm;
                  return 0 === Qm ? null : (0, ym.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: im.Y[xm]
                    },
                    children: [Qm > 0 && Qm < .1 ? "<0.1" : Qm.toFixed(0 < Qm && Qm < .95 ? 1 : 0), "%"]
                  }, xm)
                }))]
              })]
            })]
          }) : !1 === (null === cm || void 0 === cm ? void 0 : cm.isEnchantable) ? (0, ym.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Ym("enchantments:notEnchantable")
          }) : (0, ym.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Ym("enchantments:enterItem")
          })
        }, Om))
      }
      return (0, ym.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, ym.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: gm
        }), (0, ym.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, ym.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, ym.jsx)(xx, {
              idx: zm,
              setHovered: mm => {
                null === Qm || void 0 === Qm || Qm(zm)(mm)
              },
              pointerDown: am,
              pointerUp: Xm,
              draggedInfo: null,
              specialItemInfo: xm,
              variation: "Enchanting Table"
            }), cm && cm.possibleEnchantments.length > 0 && (0, ym.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, ym.jsx)("h2", {
                children: "Possible Perks:"
              }), cm.possibleEnchantments.map((mm => (0, ym.jsxs)(Om.Fragment, {
                children: [(0, ym.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, ym.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, ym.jsx)(hm.d, {
                      itemName: `${mm} Enchantment`,
                      amount: 1
                    })
                  }), (0, ym.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: mm
                  })]
                }), (0, ym.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: Ym((0, Ac.f)(mm).translationKey)
                })]
              }, mm)))]
            })]
          }), (0, ym.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [cm && cm.isAlreadyEnchanted && (0, ym.jsx)(TX.e, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: Ym("enchantments:alreadyEnchanted")
            }), um]
          })]
        })]
      })
    }
    var oc = Qm(42876);

    function Sc(mm) {
      var xm;
      let {
        specialItemInfo: Qm,
        setSpecialItemInfo: am,
        setHovered: Xm,
        pointerDown: nm,
        pointerUp: gm
      } = mm;
      const {
        t: Ym
      } = (0, Zm.A)(), cm = (0, qm.h)("inventory", (mm => mm.freeSlots)), [Km, em] = (0, Om.useState)(null);
      (0, Om.useEffect)((() => {
        if (Qm) {
          const mm = (0, oc.e)(Qm.name, Qm.amount);
          em({
            salvageable: !!mm,
            produces: mm
          })
        } else em(null)
      }), [Qm, null === Qm || void 0 === Qm ? void 0 : Qm.name, null === Qm || void 0 === Qm ? void 0 : Qm.amount]);
      const Fm = !!Qm && !(null === Km || void 0 === Km || !Km.salvageable) && !(null !== (xm = Km.produces) && void 0 !== xm && xm.some((mm => {
        let {
          amt: xm
        } = mm;
        return xm < 1
      })));
      return (0, ym.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, ym.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Ym("item:salvagingTable")
        }), (0, ym.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, ym.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, ym.jsx)(xx, {
              idx: zm,
              setHovered: mm => {
                null === Xm || void 0 === Xm || Xm(zm)(mm)
              },
              pointerDown: nm,
              pointerUp: gm,
              draggedInfo: null,
              specialItemInfo: Qm,
              variation: "Salvaging Table"
            })
          }), (0, ym.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, ym.jsx)(dX.f, {
              className: "SalvageButton",
              onClick: Fm ? () => {
                const {
                  idx: mm,
                  name: xm,
                  amount: Xm
                } = Qm;
                bm.gameBridge.send("salvageItem", {
                  slot: mm,
                  name: xm,
                  amount: Xm
                }) && (em(null), am(null))
              } : void 0,
              disabled: !Fm,
              children: Km ? Km.salvageable ? Km.produces.some((mm => {
                let {
                  amt: xm
                } = mm;
                return xm < 1
              })) ? (0, ym.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, ym.jsx)("div", {
                  className: "SalvageText Error",
                  children: Ym("salvagingTable:notEnoughResources")
                })
              }) : cm < Km.produces.length ? (0, ym.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, ym.jsx)("div", {
                  className: "SalvageText Error",
                  children: Ym("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, ym.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, ym.jsx)("div", {
                  className: "SalvageText",
                  children: Ym("salvagingTable:salvage")
                }), (0, ym.jsx)("div", {
                  className: "SalvageIcons",
                  children: Km.produces.map(((mm, xm) => {
                    let {
                      item: Qm,
                      amt: am
                    } = mm;
                    return (0, ym.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, ym.jsx)(hm.d, {
                        itemName: Qm,
                        amount: Math.floor(am)
                      })
                    }, xm)
                  }))
                })]
              }) : (0, ym.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, ym.jsx)("div", {
                  className: "SalvageText Error",
                  children: Ym("salvagingTable:unsalvageable")
                })
              }) : (0, ym.jsx)(ym.Fragment, {})
            })
          })]
        })]
      })
    }
    var Tc = Qm(123),
      rc = Qm(10442),
      dc = Qm(3992),
      sc = Qm(2307),
      Gc = Qm(13452),
      fc = Qm(2282);

    function hc(mm, xm) {
      const Qm = mm.map((mm => {
          let {
            items: xm
          } = mm;
          return function(mm) {
            return JSON.stringify([...new Set(mm)].sort())
          }(xm)
        })),
        am = new Map;
      for (const nm of Qm) {
        var Xm;
        am.set(nm, (null !== (Xm = am.get(nm)) && void 0 !== Xm ? Xm : 0) + 1)
      }
      const Om = new Map;
      return mm.map(((mm, Xm) => {
        let {
          items: nm,
          amt: gm
        } = mm, Ym = 0;
        const cm = [];
        for (const Qm of new Set(nm)) {
          const mm = xm(Qm);
          Ym += mm, mm > 0 && cm.push(Qm)
        }
        0 === cm.length && cm.push(nm[0]);
        const Km = Qm[Xm];
        let ym = Ym;
        if (am.get(Km) > 1) {
          var em;
          const mm = null !== (em = Om.get(Km)) && void 0 !== em ? em : Ym;
          ym = Math.max(Math.min(gm, mm), 0), Om.set(Km, mm - ym)
        }
        return {
          shownItems: cm,
          need: gm,
          have: ym,
          missing: Math.max(gm - ym, 0)
        }
      }))
    }

    function Uc(mm, xm, Qm) {
      const am = mm.trim().toLowerCase();
      if ("" === am) return 0;
      let Xm = null;
      for (const Om of xm) {
        const mm = Om.toLowerCase().indexOf(am);
        if (0 === mm) return 0;
        mm > 0 && (Xm = 1)
      }
      if (null !== Xm) return Xm;
      for (const Om of Qm)
        if (Om.toLowerCase().includes(am)) return 2;
      return null
    }

    function Nc(mm) {
      return mm.map((mm => {
        var xm;
        return mm ? {
          name: mm.name,
          amount: null !== (xm = mm.amount) && void 0 !== xm ? xm : 1
        } : null
      }))
    }

    function wc(mm) {
      return mm < 1e3 ? `${mm}` : mm < 1e4 ? Math.floor(mm / 100) / 10 + "k" : `${Math.floor(mm/1e3)}k`
    }
    var Ic = Qm(42878),
      Ec = Qm(3821);
    const Bc = dX.f,
      pc = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      lc = () => {
        const mm = (0, qx.d)();
        return mm ? mm.getPadRepeatTiming(pc) : pc
      };

    function Mc(mm, xm, Qm) {
      var am, Xm;
      const Om = (0, Lm.r)(xm, mm);
      let nm = null === (am = xm[mm]) || void 0 === am ? void 0 : am.description;
      if (Qm && (null === (Xm = (0, Ic.i)().get(mm)) || void 0 === Xm || !Xm.hideIngredients)) {
        nm ? (nm = (0, im.db)(nm), nm.push({
          str: "\n"
        })) : nm = [], nm.push({
          str: "\n"
        }), nm.push({
          str: "Can be crafted from:\n"
        });
        for (const mm of Qm) "string" === typeof mm && (nm.push({
          icon: mm,
          style: {
            fontSize: "1.5em"
          }
        }), nm.push({
          str: " "
        }), nm.push(...(0, im.db)((0, Lm.r)(xm, mm))), nm.push({
          str: "\n"
        }))
      }
      return {
        name: Om,
        desc: nm
      }
    }

    function ic(mm) {
      let {
        name: xm,
        gY: Qm
      } = mm;
      return `${xm}_${Qm}`
    }

    function Wc(mm) {
      var xm;
      let {
        onClick: Qm,
        itemName: am,
        recipeId: Xm,
        isSelected: nm,
        haveIngredients: Ym,
        craftable: cm,
        setHovered: em,
        padActions: Fm,
        marked: bm,
        lock: Vm,
        itemInfo: Dm
      } = mm;
      const um = (0, Om.useRef)(null);
      return (0, Gc.g)(um, {
        press: mm => !Ym || "secondary" === mm && !cm ? (Fm.refuse(), !1) : "primary" === mm ? (Fm.choose(), !0) : Fm.craft(),
        release: Fm.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, ym.jsxs)("div", {
        ref: um,
        className: gm()("InvenItem", {
          CraftableItemNotEnoughIngredients: !Ym && !Vm,
          CraftableItemMarked: bm,
          CraftableItemLocked: void 0 !== Vm,
          CraftableItemLockedFar: (null !== (xm = null === Vm || void 0 === Vm ? void 0 : Vm.stepsAway) && void 0 !== xm ? xm : 1) > 1
        }),
        "data-recipe-key": Xm,
        "data-click-sound": "on",
        "data-pad-inventory-default": nm ? "" : void 0,
        onClick: Qm,
        style: {
          cursor: nm ? null : "pointer"
        },
        onPointerEnter: mm => {
          null === em || void 0 === em || em(!0, Mc(am, Dm)), !nm && (0, fc.u)(mm.nativeEvent) && (0, ax.k)() && Qm()
        },
        onPointerLeave: () => {
          null === em || void 0 === em || em(!1)
        },
        children: [(0, ym.jsx)(hm.d, {
          itemName: am,
          amount: 1
        }), bm && (0, ym.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), Vm && (0, ym.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, ym.jsx)(Nm.d, {
            name: "lock"
          }), (0, ym.jsx)(Km.b, {
            text: Vm.tag
          })]
        })]
      })
    }

    function jc(mm) {
      let {
        idx: xm,
        status: Qm,
        shownItem: am,
        dim: Xm,
        onHoverStart: nm,
        onHoverEnd: Ym,
        onPadBack: cm
      } = mm;
      const Km = (0, Om.useRef)(null);
      (0, Gc.g)(Km, {
        press: () => !1,
        back: cm,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const em = Qm.need > 0 ? Math.min(Qm.have / Qm.need, 1) : 1;
      return (0, ym.jsxs)("div", {
        ref: Km,
        className: gm()("CupTile", {
          Short: Qm.missing > 0
        }),
        style: {
          width: Xm,
          height: Xm
        },
        "data-craft-ingredient": xm,
        onPointerEnter: nm,
        onPointerLeave: Ym,
        children: [(0, ym.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${em})`
          }
        }), (0, ym.jsx)(hm.d, {
          itemName: am,
          amount: 0
        }), (0, ym.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [wc(Qm.have), "/", wc(Qm.need)]
        })]
      })
    }

    function qc(mm) {
      var xm, Qm, am, Xm, nm;
      let {
        show: Ym,
        recipeItem: {
          name: cm,
          gY: em,
          requires: Fm,
          produces: Vm,
          haveIngredients: Dm
        },
        detail: um,
        onCraft: Pm,
        setHovered: tm,
        craftButtonRef: Jm,
        onPadBack: Am,
        showPadShortcut: km,
        refusedCount: om,
        lock: Sm,
        itemInfo: Tm
      } = mm;
      const {
        t: rm
      } = (0, Zm.A)(), dm = null !== um && !um.roomForOne, sm = null !== (xm = null === um || void 0 === um ? void 0 : um.craftAllTimes) && void 0 !== xm ? xm : 0, Gm = hc(Fm, (mm => {
        var xm;
        return null !== (xm = null === um || void 0 === um ? void 0 : um.amounts[mm]) && void 0 !== xm ? xm : 0
      }));
      let fm = "4rem",
        Um = 4;
      3 === Fm.length || 4 === Fm.length ? fm = "3.75rem" : Fm.length >= 5 && (fm = "3rem"), 4 === Fm.length ? Um = 2 : Fm.length <= 6 && (Um = 3);
      const Nm = `calc(${Um} * ${fm} + ${Um-1} * 0.4rem + 1px)`,
        wm = (0, Om.useRef)(null),
        Im = (0, Om.useRef)(null);
      (0, Om.useLayoutEffect)((() => {
        wm.current.scrollTop = 0
      }), [cm, em]);
      const Em = (0, Om.useRef)(om);
      (0, Om.useEffect)((() => {
        if (om === Em.current) return;
        Em.current = om;
        const mm = (0, Ec.d)() ? [{
          opacity: 1
        }, {
          opacity: .4
        }, {
          opacity: 1
        }] : [{
          transform: "translateX(0)"
        }, {
          transform: "translateX(-0.25rem)"
        }, {
          transform: "translateX(0.25rem)"
        }, {
          transform: "translateX(-0.15rem)"
        }, {
          transform: "translateX(0)"
        }];
        for (const am of null !== (xm = null === (Qm = wm.current) || void 0 === Qm ? void 0 : Qm.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== xm ? xm : []) {
          var xm, Qm;
          am.animate(mm, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [om]);
      const Bm = (mm, xm, Qm) => {
          var am;
          if ((0, Ic.i)().has(cm)) return void(Qm && clearInterval(pm.current));
          const Xm = null !== (am = null === um || void 0 === um ? void 0 : um.resultStackable) && void 0 !== am && am,
            Om = Nc(bm.gameBridge.latest("inventory").player),
            {
              YY: nm,
              ZY: gm,
              amountAddedToSlot: Ym
            } = bm.gameBridge.send("craftRecipe", {
              name: cm,
              gY: em,
              times: xm || mm && Xm ? null : 1
            });
          if (nm > 0) {
            const xm = [],
              am = new Set(Fm.flatMap((mm => {
                let {
                  items: xm
                } = mm;
                return xm
              }))),
              nm = function(mm, xm, Qm) {
                const am = [];
                for (let Xm = 0; Xm < mm.length; Xm++) {
                  const Om = mm[Xm];
                  if (!Om || !Qm.has(Om.name)) continue;
                  const nm = xm[Xm],
                    gm = (null === nm || void 0 === nm ? void 0 : nm.name) === Om.name ? nm.amount : 0;
                  gm < Om.amount && am.push({
                    idx: Xm,
                    itemName: Om.name,
                    amount: Om.amount - gm
                  })
                }
                return am
              }(Om, Nc(bm.gameBridge.latest("inventory").player), am).slice(0, 12),
              ym = Qm ? 0 : Math.min(50, 400 / nm.length),
              em = Qm ? 220 : 320;
            for (const mm of nm) {
              var Km;
              const Qm = Fm.findIndex((xm => {
                  let {
                    items: Qm
                  } = xm;
                  return Qm.includes(mm.itemName)
                })),
                am = null === (Km = wm.current) || void 0 === Km ? void 0 : Km.querySelector(`[data-craft-ingredient="${Qm}"]`),
                Xm = (0, Lm.e)(mm.idx);
              am && Xm && xm.push({
                kind: "ingredient",
                itemName: mm.itemName,
                amount: mm.amount,
                ZY: mm.idx,
                from: Xm,
                to: (0, Lm.e)(am),
                delayMs: Math.round(xm.length * ym),
                durationMs: em
              })
            }
            let Vm;
            if (null !== gm && Ym > 0 && Im.current) {
              const mm = xm.length > 0 ? xm[xm.length - 1].delayMs + .6 * em : 0;
              Vm = {
                itemName: cm,
                amount: Ym,
                ZY: gm,
                from: (0, Lm.e)(Im.current),
                delayMs: Math.round(mm)
              }
            }
            Pm(Vm, mm && !Xm ? gm : null, xm), Xc.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        pm = (0, Om.useRef)(null);
      (0, Om.useEffect)((() => () => {
        clearInterval(pm.current)
      }), []);
      const lm = (mm, xm) => {
          Bm(mm, !1, !1), clearInterval(pm.current), xm && (pm.current = setTimeout((() => {
            pm.current = setInterval((() => {
              Bm(mm, !1, !0)
            }), xm.intervalMs)
          }), xm.initialDelayMs))
        },
        Mm = () => {
          clearInterval(pm.current)
        },
        im = !Dm || dm || Boolean(Sm),
        Wm = (0, Om.useRef)(null),
        jm = null !== (Qm = null === (am = (0, KQ.b)()) || void 0 === am ? void 0 : am.hideButtonHints) && void 0 !== Qm && Qm,
        qm = null !== (Xm = null === (nm = (0, qx.d)()) || void 0 === nm ? void 0 : nm.getBoundButton("inventorySecondary")) && void 0 !== Xm ? Xm : null,
        zm = () => !im && (Bm(!1, !0, !1), !0);
      (0, Gc.g)(Jm, {
        press: mm => "secondary" === mm ? zm() : !im && (lm(!1, lc()), !0),
        release: Mm,
        back: Am,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, Gc.g)(Wm, {
        press: zm,
        back: Am,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [Cm, Rm] = (0, Om.useState)(0), [Hm, mx] = (0, Om.useState)(null);
      (0, Om.useEffect)((() => {
        if (!0 === Ym) {
          Rm(0);
          const mm = setInterval((() => {
            Rm((mm => mm + 1))
          }), 1e3);
          return () => {
            clearInterval(mm)
          }
        }
        return () => {}
      }), [Ym]);
      const xx = null === um || void 0 === um ? void 0 : um.ingredientsCraftedFrom,
        Qx = (0, Om.useRef)(tm);
      (0, Om.useEffect)((() => {
        Qx.current = tm
      }), [tm]);
      const ax = !(null === Sm || void 0 === Sm || !Sm.hideIngredients);
      (0, Om.useEffect)((() => {
        var mm, xm;
        if (!Hm) return;
        if (ax) return mx(null), void(null === (xm = Qx.current) || void 0 === xm || xm.call(Qx, !1));
        const Qm = Hm[Cm % Hm.length];
        null === (mm = Qx.current) || void 0 === mm || mm.call(Qx, !0, Mc(Qm, Tm, null === xx || void 0 === xx ? void 0 : xx[Qm]))
      }), [Hm, Cm, Tm, xx, ax]);
      const Xx = !!Sm,
        Ox = (0, Om.useRef)(!1);
      (0, Om.useEffect)((() => {
        var mm;
        Xx && (clearInterval(pm.current), ax && Ox.current && (Ox.current = !1, null === (mm = Qx.current) || void 0 === mm || mm.call(Qx, !1)))
      }), [Xx, ax]);
      const nx = (0, Lm.r)(Tm, cm);
      return (0, ym.jsxs)("div", {
        ref: wm,
        className: "CraftableInfo SmallTextBold",
        children: [(0, ym.jsx)("div", {
          className: "CraftableHeader",
          children: (0, ym.jsx)(Km.b, {
            text: nx
          })
        }), !ax && (0, ym.jsx)("div", {
          className: gm()("CraftableIngredients", {
            Compact: Fm.length >= 5
          }),
          style: {
            maxWidth: Nm
          },
          children: Gm.map(((mm, xm) => {
            const Qm = mm.shownItems[Cm % mm.shownItems.length];
            return (0, ym.jsx)(jc, {
              idx: xm,
              status: mm,
              shownItem: Qm,
              dim: fm,
              onHoverStart: () => {
                mx(mm.shownItems)
              },
              onHoverEnd: () => {
                mx(null), null === tm || void 0 === tm || tm(!1)
              },
              onPadBack: Am
            }, xm)
          }))
        }), Sm && (0, ym.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, ym.jsx)(Km.b, {
            text: Sm.reason
          })
        }), !Sm && (!Dm || dm) && (0, ym.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!Dm && "Missing ingredients", (0, ym.jsx)("br", {}), dm && "Inventory is full"]
        }), !ax && (0, ym.jsxs)(ym.Fragment, {
          children: [(0, ym.jsxs)(Bc, {
            ref: Jm,
            className: "DoCraftButton",
            clickSound: "off",
            onPointerDown: mm => {
              lm((0, Lm.u)(mm), (0, fc.u)(mm.nativeEvent) ? lc() : pc)
            },
            onPointerUp: Mm,
            onPointerLeave: Mm,
            disabled: im,
            children: [km && qm && !im && !jm && (0, ym.jsx)(cQ.b, {
              className: "CraftShortcutGlyph",
              glyph: qm
            }), (0, ym.jsx)("div", {
              ref: Im,
              className: "DoCraftItem",
              onPointerEnter: () => {
                Ox.current = !0, null === tm || void 0 === tm || tm(!0, Mc(cm, Tm))
              },
              onPointerLeave: () => {
                Ox.current = !1, null === tm || void 0 === tm || tm(!1)
              },
              children: (0, ym.jsx)(hm.d, {
                itemName: cm,
                amount: Vm
              })
            })]
          }), (0, ym.jsxs)(Bc, {
            ref: Wm,
            className: "DoCraftAllButton",
            clickSound: "off",
            onPointerDown: mm => {
              Bm((0, Lm.u)(mm), !0, !1)
            },
            disabled: im,
            children: [(0, ym.jsx)("span", {
              className: "CraftAllLabel",
              children: rm("general:craftAll")
            }), sm > 0 && (0, ym.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", wc(sm)]
            })]
          })]
        })]
      })
    }

    function zc(mm) {
      let {
        selectedIdx: xm,
        hidden: Qm
      } = mm;
      const am = (0, Cm.x)(),
        Xm = (0, Om.useRef)(null);
      return (0, Om.useLayoutEffect)((() => {
        const mm = Xm.current,
          am = null === mm || void 0 === mm ? void 0 : mm.parentElement;
        if (!am || !mm) return;
        const Om = am.querySelector(".CraftableItems");
        Qm && (mm.style.opacity = "0");
        const nm = new ResizeObserver((() => {
            var Xm, nm;
            if (Qm) return void(mm.style.opacity = "0");
            const gm = null === Om || void 0 === Om ? void 0 : Om.children[xm],
              Ym = null === (Xm = null !== (nm = null === gm || void 0 === gm ? void 0 : gm.querySelector(".InvenItem")) && void 0 !== nm ? nm : gm) || void 0 === Xm ? void 0 : Xm.getBoundingClientRect();
            if (!Ym || 0 === Ym.width) return void(mm.style.opacity = "0");
            const cm = am.getBoundingClientRect();
            mm.style.opacity = "1", mm.style.width = `${Ym.width}px`, mm.style.height = `${Ym.height}px`, mm.style.transform = `translate(${Ym.left-cm.left+am.scrollLeft}px, ${Ym.top-cm.top+am.scrollTop}px)`
          })),
          gm = new MutationObserver((() => {
            nm.unobserve(am), nm.observe(am)
          }));
        return nm.observe(am), Om && (gm.observe(Om, {
          childList: !0,
          subtree: !0
        }), nm.observe(Om)), () => {
          gm.disconnect(), nm.disconnect()
        }
      }), [xm, Qm]), (0, ym.jsx)("div", {
        ref: Xm,
        className: gm()("SelectionReticle", {
          Secondary: am
        })
      })
    }

    function Lc(mm, xm, Qm) {
      return mm ? (0, Tc.b)(rc.k, mm) ? Cc(mm, xm, Qm) : mm : Qm("classicGame:handCrafting")
    }

    function Cc(mm, xm, Qm) {
      var am;
      const Xm = null === (am = xm[mm]) || void 0 === am ? void 0 : am.displayName;
      if ("string" === typeof Xm) return Qm(Xm);
      const Om = bm.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(Xm) ? Xm.map((mm => {
        if ("string" === typeof mm) return mm;
        if ("translationKey" in mm) return Qm(mm.translationKey, (0, Zm.q)(mm.params, Om));
        if ("str" in mm) {
          if ("string" === typeof mm.str) return mm.str;
          if ("translationKey" in mm.str) return Qm(mm.str.translationKey, (0, Zm.q)(mm.str.params, Om))
        }
        return ""
      })).join("") : Xm && "translationKey" in Xm ? Qm(Xm.translationKey, (0, Zm.q)(Xm.params, Om)) : mm
    }

    function Rc(mm, xm) {
      return mm === xm || null !== mm && null !== xm && mm.name === xm.name && mm.gY === xm.gY
    }

    function Hc(mm) {
      var xm, Qm, am;
      let {
        show: Xm,
        onCraft: nm,
        dispatchSelectedCraftable: gm,
        selectedCraftable: Ym,
        craftingStation: cm,
        setHovered: Km
      } = mm;
      const {
        t: em
      } = (0, Zm.A)(), [Fm, Vm] = (0, Om.useState)(""), [Dm, um] = (0, Om.useState)(0);
      (0, Om.useEffect)((() => {
        Xm || (Vm(""), um((mm => mm + 1)))
      }), [Xm]);
      const [Pm, tm] = (0, Om.useState)(cm);
      Pm !== cm && (tm(cm), "" !== Fm && (Vm(""), um((mm => mm + 1))));
      const Jm = (0, Om.useRef)(null),
        Am = (0, Om.useRef)(null),
        km = (0, ax.o)(),
        om = km.showing && "recipe" === km.kind,
        [Sm, Tm] = (0, Om.useState)(0),
        rm = null !== cm && void 0 !== cm ? cm : null,
        dm = (0, Om.useRef)(null),
        sm = mm => {
          return !((xm = dm.current) === (Qm = mm) || null !== xm && null !== Qm && xm.station === Qm.station && Rc(xm.recipe, Qm.recipe)) && (dm.current = mm, bm.gameBridge.send("focusCrafting", mm), !0);
          var xm, Qm
        };
      sm(Xm ? {
        station: rm,
        recipe: (null === (xm = dm.current) || void 0 === xm ? void 0 : xm.station) === rm ? dm.current.recipe : null
      } : null);
      let Gm = bm.gameBridge.latest("crafting");
      const fm = (0, qm.k)("itemInfo"),
        hm = "" !== Fm.trim(),
        Um = (0, Ic.O)(),
        Nm = (0, Ic.L)(),
        wm = (0, Ic.Q)(),
        Im = function(mm, xm) {
          const [Qm, am] = (0, Om.useState)(!1);
          (0, Om.useEffect)((() => {
            if (!mm) return void am(!1);
            const xm = setTimeout((() => {
              am(!0)
            }), 0);
            return () => {
              clearTimeout(xm)
            }
          }), [mm]);
          const Xm = mm && Qm,
            nm = (0, Om.useRef)({
              station: xm,
              at: new Map
            });
          return (nm.current.station !== xm || !Xm && nm.current.at.size > 0) && (nm.current = {
            station: xm,
            at: new Map
          }), Xm ? nm.current.at : null
        }(Xm, cm);
      let Em = Gm.recipes.filter((mm => {
        let {
          listed: xm
        } = mm;
        return xm
      }));
      if (hm) {
        const mm = [];
        for (const xm of Gm.recipes) {
          var Bm;
          const Qm = null !== (Bm = Nm.get(xm.name)) && void 0 !== Bm && Bm.hideIngredients ? [] : xm.requires.flatMap((mm => {
              let {
                items: xm
              } = mm;
              return xm.flatMap((mm => [mm, Cc(mm, fm, em)]))
            })),
            am = Uc(Fm, [xm.name, Cc(xm.name, fm, em)], Qm);
          null !== am && mm.push({
            item: xm,
            rank: am
          })
        }
        mm.sort(((mm, xm) => mm.rank - xm.rank)), Em = mm.map((mm => {
          let {
            item: xm
          } = mm;
          return xm
        }))
      } else {
        if (Im && Im.size > 0) {
          const mm = Gm.recipes.filter((mm => !mm.listed && Im.has(ic(mm))));
          Em = Em.concat(mm)
        }
        Em = (0, Ic.p)(Em, Um, Nm, wm), Im && (Em = (0, Ic.l)(Em, Im, ic))
      }
      const pm = mm => Em.find((xm => ic(xm) === mm)),
        lm = `${cm}|${Fm}`,
        [Mm, im] = (0, Om.useState)(null),
        Wm = (null === Mm || void 0 === Mm ? void 0 : Mm.context) === lm ? Mm.key : null,
        jm = Ym ? ic(Ym) : null,
        zm = null !== (Qm = null !== (am = pm(jm)) && void 0 !== am ? am : pm(Wm)) && void 0 !== Qm ? Qm : Em[0],
        Lm = zm ? ic(zm) : null,
        Cm = zm ? {
          name: zm.name,
          gY: zm.gY
        } : null;
      Xm && sm({
        station: rm,
        recipe: Cm
      }) && (Gm = bm.gameBridge.latest("crafting")), Lm !== jm && Lm !== Wm && im(Lm ? {
        context: lm,
        key: Lm
      } : null), (0, Om.useEffect)((() => () => {
        dm.current = null, bm.gameBridge.send("focusCrafting", null)
      }), []);
      const Rm = Rc(Gm.detail, Cm) ? Gm.detail : null,
        Hm = null !== Rm && !Rm.roomForOne,
        mx = Em.findIndex((mm => ic(mm) === ic(zm))),
        xx = () => Am.current ? (0, Gc.e)(Am.current) : null,
        Qx = (0, Om.useRef)(null),
        Xx = (0, Om.useRef)(0);
      Xx.current++;
      const Ox = Xx.current;
      (0, Om.useEffect)((() => {
        const mm = Qx.current;
        if (!mm || Ox <= mm.afterRender) return;
        if (Qx.current = null, mm.key !== Lm) return;
        const xm = xx();
        var Qm;
        null !== xm && void 0 !== xm && xm.press("primary") && !mm.held && (null === (Qm = xm.release) || void 0 === Qm || Qm.call(xm))
      }));
      const nx = mm => {
          const xm = {
            name: mm.name,
            gY: mm.gY
          };
          return {
            choose: () => {
              (0, ox.q)(), gm(xm), (0, xc.i)(Am.current)
            },
            craft: () => {
              var mm, Qm;
              return gm(xm), ic(xm) !== ic(zm) ? (Qx.current = {
                key: ic(xm),
                held: !0,
                afterRender: Xx.current
              }, !0) : null !== (mm = null === (Qm = xx()) || void 0 === Qm ? void 0 : Qm.press("primary")) && void 0 !== mm && mm
            },
            stopCraft: () => {
              var mm, xm;
              Qx.current ? Qx.current.held = !1 : null === (mm = xx()) || void 0 === mm || null === (xm = mm.release) || void 0 === xm || xm.call(mm)
            },
            refuse: () => {
              ic(xm) !== ic(zm) && gm(xm), Tm((mm => mm + 1))
            }
          }
        },
        gx = () => {
          var mm, xm, Qm;
          (0, xc.i)(null !== (mm = null === (xm = Jm.current) || void 0 === xm || null === (Qm = xm.querySelector(".CraftableItems")) || void 0 === Qm ? void 0 : Qm.children[mx]) && void 0 !== mm ? mm : null)
        },
        Yx = Em.map(ic).join("|"),
        vx = (0, Om.useRef)(Yx);
      return (0, Om.useEffect)((() => {
        vx.current !== Yx && (vx.current = Yx, om && mx >= 0 && (0, ax.k)() && gx())
      })), (0, ym.jsxs)("div", {
        className: "Craftables",
        children: [(0, ym.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Lc(cm, fm, em)
        }), (0, ym.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, ym.jsx)(sc.b, {
            className: "CraftingSearch",
            placeholderText: em("general:searchRecipes"),
            defaultValue: Fm,
            maxLength: 100,
            onValueChange: mm => {
              Vm(mm)
            },
            blurOnEnter: !0
          }, Dm), 0 === Em.length && hm && (0, ym.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: em("general:noRecipesMatchSearch")
          }), Em.length > 0 && (0, ym.jsxs)(ym.Fragment, {
            children: [(0, ym.jsxs)("div", {
              ref: Jm,
              className: "CraftablesLeftSide",
              children: [(0, ym.jsx)(dc.b, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(Em.map((mm => {
                  let {
                    name: xm,
                    gY: Qm,
                    haveIngredients: am
                  } = mm;
                  return {
                    name: xm,
                    gY: Qm,
                    haveIngredients: am
                  }
                })))],
                observing: Xm,
                children: Em.map((mm => {
                  const {
                    name: xm,
                    gY: Qm,
                    haveIngredients: am
                  } = mm, Xm = ic(mm);
                  return (0, ym.jsx)(Wc, {
                    recipeId: Xm,
                    itemName: xm,
                    onClick: () => {
                      gm({
                        name: xm,
                        gY: Qm
                      })
                    },
                    isSelected: ic(zm) === Xm,
                    haveIngredients: am,
                    craftable: am && !Nm.has(xm) && !(ic(zm) === Xm && Hm),
                    setHovered: Km,
                    padActions: nx(mm),
                    marked: Um.has(xm),
                    lock: Nm.get(xm),
                    itemInfo: fm
                  }, Xm)
                }))
              }), (0, ym.jsx)(zc, {
                selectedIdx: mx,
                hidden: om && km.steppingSlots
              })]
            }), (0, ym.jsx)(qc, {
              show: Xm,
              recipeItem: zm,
              detail: Rm,
              onCraft: nm,
              setHovered: Km,
              craftButtonRef: Am,
              onPadBack: gx,
              showPadShortcut: om,
              refusedCount: Sm,
              lock: Nm.get(zm.name),
              itemInfo: fm
            })]
          })]
        })]
      })
    }
    const mK = "ScrollbarTouchStrip";

    function xK(mm) {
      let {
        scrollerRef: xm,
        panel: Qm,
        stopAt: am
      } = mm;
      const Xm = (0, Om.useRef)(null);
      (0, Om.useEffect)((() => {
        const mm = xm.current,
          Om = Xm.current;
        if (!mm || !Om) return;
        const nm = () => {
          var xm, Xm;
          const nm = mm.scrollHeight - mm.clientHeight > 1;
          Om.style.display = nm ? "" : "none";
          const gm = nm && Om.offsetParent ? function(mm, xm) {
            let Qm = 0,
              am = 0,
              Xm = mm;
            for (; Xm !== xm;) {
              Qm += Xm.offsetLeft, am += Xm.offsetTop;
              const mm = Xm.offsetParent;
              if (!mm) return null;
              mm !== xm && (Qm += mm.clientLeft, am += mm.clientTop), Xm = mm
            }
            return {
              x: Qm,
              y: am
            }
          }(mm, Om.offsetParent) : null;
          if (!gm) return void(Om.style.display = "none");
          const Ym = gm.x + mm.clientLeft + mm.clientWidth,
            cm = gm.y + mm.clientTop;
          let Km = 44;
          const ym = mm.getBoundingClientRect(),
            em = mm.offsetWidth / Math.max(1, ym.width),
            Fm = ym.left + (mm.clientLeft + mm.clientWidth) / em,
            bm = null === am || void 0 === am || null === (xm = am()) || void 0 === xm ? void 0 : xm.getBoundingClientRect(),
            Vm = !!bm && bm.top < ym.bottom && bm.bottom > ym.top && bm.left >= Fm && bm ? bm.left : null === Qm || void 0 === Qm || null === (Xm = Qm()) || void 0 === Xm ? void 0 : Xm.getBoundingClientRect().right;
          void 0 !== Vm && (Km = Math.max(0, Math.min(Km, (Vm - Fm) * em))), Om.style.left = `${Ym}px`, Om.style.top = `${cm}px`, Om.style.width = `${Km}px`, Om.style.height = `${mm.clientHeight}px`
        };
        nm(), window.addEventListener("resize", nm);
        const gm = new ResizeObserver(nm);
        gm.observe(mm);
        const Ym = () => {
          for (const xm of mm.children) gm.observe(xm)
        };
        Ym();
        const cm = new MutationObserver((() => {
          Ym(), nm()
        }));
        cm.observe(mm, {
          childList: !0
        });
        for (const xm of [Om.parentElement, Om.offsetParent, null === Qm || void 0 === Qm ? void 0 : Qm(), null === am || void 0 === am ? void 0 : am()]) xm && gm.observe(xm);
        return () => {
          window.removeEventListener("resize", nm), gm.disconnect(), cm.disconnect()
        }
      }), [xm, Qm, am]);
      return (0, ym.jsx)("div", {
        ref: Xm,
        className: mK,
        onPointerDown: mm => {
          const Qm = xm.current,
            am = Xm.current;
          if (!Qm || !am) return;
          mm.preventDefault(), mm.stopPropagation();
          const Om = am.getBoundingClientRect(),
            nm = am.offsetHeight / Math.max(1, Om.height),
            gm = function(mm) {
              let {
                y: xm,
                clientHeight: Qm,
                scrollHeight: am,
                scrollTop: Xm
              } = mm;
              const Om = Qm,
                nm = Math.max(1, am - Qm),
                gm = Math.min(Om, Om * Qm / Math.max(1, am)),
                Ym = (Om - gm) * Math.min(nm, Math.max(0, Xm)) / nm,
                cm = Math.max(0, (44 - gm) / 2);
              return xm >= Ym - cm && xm <= Ym + gm + cm ? {
                kind: "drag",
                scrollPerPixel: nm / Math.max(1, Om - gm)
              } : {
                kind: "page",
                by: (xm < Ym ? -1 : 1) * Qm * .875
              }
            }({
              y: (mm.clientY - Om.top) * nm,
              clientHeight: Qm.clientHeight,
              scrollHeight: Qm.scrollHeight,
              scrollTop: Qm.scrollTop
            });
          if ("page" === gm.kind) return void Qm.scrollBy({
            top: gm.by,
            behavior: "smooth"
          });
          am.setPointerCapture(mm.pointerId);
          const Ym = mm.pointerId,
            cm = mm.clientY,
            Km = Qm.scrollTop,
            ym = mm => {
              mm.pointerId === Ym && (Qm.scrollTop = Km + (mm.clientY - cm) * nm * gm.scrollPerPixel)
            },
            em = mm => {
              mm.pointerId === Ym && (am.removeEventListener("pointermove", ym), am.removeEventListener("pointerup", em), am.removeEventListener("pointercancel", em))
            };
          am.addEventListener("pointermove", ym), am.addEventListener("pointerup", em), am.addEventListener("pointercancel", em)
        },
        onWheel: mm => {
          const Qm = xm.current;
          if (Qm) {
            const xm = mm.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : mm.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Qm.clientHeight : 1;
            Qm.scrollTop += mm.deltaY * xm
          }
        },
        onPointerUp: mm => mm.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var QK = Qm(3002),
      aK = Qm(13427);
    class XK {
      constructor(mm, xm, Qm) {
        this.commit = mm, this.delayMs = xm, this.defers = Qm, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const mm = this.pending;
          null !== mm && (this.pending = null, this.commit(mm))
        }
      }
      type(mm) {
        this.pending = mm, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(mm) {
        var xm;
        return null !== (xm = this.pending) && void 0 !== xm ? xm : mm
      }
      isHeld() {
        return this.held
      }
      setHeld(mm) {
        this.held = mm, mm || this.flush()
      }
    }

    function OK(mm, xm) {
      for (let Qm = mm.indexOf(xm); - 1 !== Qm; Qm = mm.indexOf(xm, Qm + 1))
        if (0 === Qm || !/[\p{L}\p{N}]/u.test(mm[Qm - 1])) return !0;
      return !1
    }
    const nK = () => document.querySelector(".Inventory .InvenBodyRight"),
      gK = () => document.querySelector(".Inventory .InvenLeftSide");

    function YK(mm) {
      return null === mm ? "creativeInventory:all" : `creativeInventory:${mm}`
    }

    function vK(mm) {
      let {
        category: xm
      } = mm;
      return null === xm ? (0, ym.jsx)(Nm.d, {
        name: "layer-group"
      }) : (0, ym.jsx)(hm.d, {
        itemName: Vn.creativeItemCategoryIcons[xm],
        amount: 0
      })
    }

    function cK(mm) {
      let {
        labelKey: xm,
        isSelected: Qm,
        onSelect: am,
        setHovered: Xm,
        children: Om
      } = mm;
      return (0, ym.jsx)("div", {
        className: gm()("CreativeCategoryTab", {
          Selected: Qm
        }),
        "data-click-sound": "on",
        onClick: am,
        onPointerEnter: mm => {
          (0, Lm.o)(mm) || Xm(!0, {
            name: {
              translationKey: xm
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          Xm(!1)
        },
        children: Om
      })
    }

    function KK(mm) {
      let {
        categories: xm,
        selectedCategory: Qm,
        onSelect: am
      } = mm;
      const {
        t: Xm
      } = (0, Zm.A)(), [nm, Ym] = (0, Om.useState)(!1), cm = (0, Om.useRef)(null), Km = (0, Om.useCallback)((() => {
        Ym(!1)
      }), []);
      return (0, QK.b)(cm, Km), (0, ym.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: cm,
        children: [(0, ym.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          "data-click-sound": "on",
          onClick: () => {
            Ym(!nm)
          },
          children: [(0, ym.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, ym.jsx)(vK, {
              category: Qm
            })
          }), (0, ym.jsx)("span", {
            children: Xm(YK(Qm))
          }), (0, ym.jsx)(Nm.d, {
            name: nm ? "caret-up" : "caret-down"
          })]
        }), nm && (0, ym.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: xm.map((mm => (0, ym.jsxs)("div", {
            className: gm()("CreativeCategoryDropdownOption", {
              Selected: Qm === mm
            }),
            "data-click-sound": "on",
            onClick: () => {
              am(mm), Ym(!1)
            },
            children: [(0, ym.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, ym.jsx)(vK, {
                category: mm
              })
            }), (0, ym.jsx)("span", {
              children: Xm(YK(mm))
            })]
          }, null !== mm && void 0 !== mm ? mm : "all")))
        })]
      })
    }
    const yK = (0, Om.memo)((function(mm) {
      let {
        creativeScrollDiv: xm,
        playerInvenNumSlots: Qm,
        getSetHoveringForIdx: am,
        getPointerDownForIdx: Xm,
        getPointerUpForIdx: nm,
        creativeSearchVal: Ym,
        setCreativeSearchVal: Km,
        creativeCategory: em,
        setCreativeCategory: Fm,
        show: Vm
      } = mm;
      const {
        t: Dm
      } = (0, Zm.A)(), um = (0, qm.k)("creativeVisibility"), {
        userContext: Pm
      } = (0, jX.d)(), Am = (0, Jm.j)("canUseDevCreativeItems"), km = Pm.playerHasRank("developer") || !!Am, om = (0, Om.useMemo)((() => FK("", um, km)), [um, km]);
      (0, Om.useEffect)((() => {
        const mm = (0, Vn.creativeItemIds)();
        bm.gameBridge.send("prewarmCreativeIcons", om.filter((xm => !(0, Vn.showOnlyInCreativeCategory)(mm[xm]))).slice(0, 63).map((xm => String(mm[xm]))))
      }), [om]);
      const Sm = (0, Om.useMemo)((() => {
          const mm = (0, Vn.creativeItemIds)(),
            xm = new Set(om.map((xm => (0, Vn.creativeCategoryOf)(mm[xm]))));
          return Vn.creativeItemCategories.filter((mm => xm.has(mm)))
        }), [om]),
        Tm = null !== em && Sm.includes(em) ? em : null,
        rm = (0, Om.useMemo)((() => "" === Ym ? om : FK(Ym, um, km)), [om, Ym, um, km]),
        dm = (0, Om.useMemo)((() => {
          const mm = (0, Vn.creativeItemIds)();
          if (null !== Tm) {
            const xm = rm.filter((xm => (0, Vn.creativeCategoryOf)(mm[xm]) === Tm));
            return "" !== Ym ? xm : (0, Vn.orderCreativeTabIdxs)(xm)
          }
          return "" === Ym ? rm.filter((xm => !(0, Vn.showOnlyInCreativeCategory)(mm[xm]))) : rm
        }), [rm, Tm, Ym]),
        sm = am();

      function Gm(mm) {
        Fm(mm), xm.current.scrollTop = 0
      }
      const fm = [null, ...Sm],
        {
          isTouchScreen: hm
        } = (0, tm.s)(["isTouchScreen"]),
        Um = !hm,
        wm = (0, Om.useRef)(null),
        [Im, Em] = (0, Om.useState)(0);
      (0, Om.useEffect)((() => {
        const mm = wm.current;
        if (!mm) return;
        const xm = new ResizeObserver((mm => {
          Em(mm[0].contentRect.height)
        }));
        return xm.observe(mm), () => {
          xm.disconnect()
        }
      }), [Um]);
      const Bm = (0, Om.useRef)(null),
        pm = (0, Om.useCallback)((function mm() {
          "up" === Bm.current ? xm.current.scrollTop -= 10 : "down" === Bm.current && (xm.current.scrollTop += 10), Bm.current && requestAnimationFrame(mm)
        }), [xm]),
        lm = (0, Om.useCallback)((function(mm) {
          Bm.current || (Bm.current = mm, pm())
        }), [pm]);

      function Mm() {
        Bm.current = null
      }
      const im = (0, Om.useRef)({
        creativeSearchVal: Ym,
        setCreativeSearchVal: Km
      });
      im.current = {
        creativeSearchVal: Ym,
        setCreativeSearchVal: Km
      };
      const [Wm] = (0, Om.useState)((() => new XK((mm => {
        im.current.setCreativeSearchVal(mm)
      }), 250, Cm.k))), jm = mm => {
        var Qm;
        null === (Qm = xm.current) || void 0 === Qm || Qm.classList.toggle("CreativeItemSlotsStale", mm)
      };
      (0, cm.d)(aK.b, (mm => {
        Wm.setHeld(mm), mm || jm(!1)
      })), (0, Om.useEffect)((() => Wm.flush), [Wm]);
      const zm = (0, ym.jsx)(sc.b, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: Ym,
          maxLength: 1e4,
          onValueChange: (mm, xm) => {
            "" === Wm.getTyped(im.current.creativeSearchVal) && "" !== mm && Fm(null), Wm.type(mm), jm(Wm.isHeld())
          },
          onEnter: Wm.flush,
          blurOnEnter: !0
        }),
        Lm = (0, ym.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [hm && (0, ym.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, ym.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                (0, ox.q)(), lm("up")
              },
              onPointerLeave: Mm,
              onPointerUp: Mm,
              children: (0, ym.jsx)(Nm.d, {
                name: "arrow-up"
              })
            }), (0, ym.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                (0, ox.q)(), lm("down")
              },
              onPointerLeave: Mm,
              onPointerUp: Mm,
              children: (0, ym.jsx)(Nm.d, {
                name: "arrow-up"
              })
            })]
          }), (0, ym.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: xm,
            children: [0 === dm.length && "" !== Ym && (0, ym.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: Dm("general:noResults")
            }), (0, ym.jsx)(dc.b, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [Ym, Tm],
              observerRoot: "CreativeItemSlots",
              observing: Vm,
              children: dm.map((mm => {
                const xm = Qm + mm;
                return (0, ym.jsx)(xx, {
                  idx: xm,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: am(xm),
                  pointerDown: Xm(xm),
                  pointerUp: nm(xm)
                }, xm)
              }))
            })]
          }), hm && (0, ym.jsx)(xK, {
            scrollerRef: xm,
            panel: gK,
            stopAt: nK
          })]
        });
      return (0, ym.jsxs)("div", {
        className: gm()("CreativeItemSlotsWrapper", Um ? "WithRail" : "WithDropdown"),
        children: [Um && (0, ym.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: wm,
          style: {
            "--rail-height": Im > 0 ? `${Im}px` : void 0,
            "--tab-rows": Math.ceil(fm.length / 2)
          },
          children: fm.map((mm => (0, ym.jsx)(cK, {
            labelKey: YK(mm),
            isSelected: Tm === mm,
            onSelect: () => {
              Gm(mm)
            },
            setHovered: sm,
            children: (0, ym.jsx)(vK, {
              category: mm
            })
          }, null !== mm && void 0 !== mm ? mm : "all")))
        }), (0, ym.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, ym.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [zm, !Um && (0, ym.jsx)(KK, {
              categories: fm,
              selectedCategory: Tm,
              onSelect: Gm
            })]
          }), Lm]
        })]
      })
    }));

    function eK(mm) {
      var xm;
      return null !== (xm = (0, bn.f)(mm)) && void 0 !== xm ? xm : ""
    }

    function FK(mm, xm, Qm) {
      let {
        publicLobby: am,
        shownInGame: Xm
      } = xm;
      const Om = mm.toLowerCase(),
        nm = (0, Vn.creativeItemIds)(),
        gm = mm => {
          var xm;
          const Om = nm[mm];
          return !(0, Vn.itemIsDisabled)(Om, am, null === (xm = Xm[eK(Om)]) || void 0 === xm || xm, Qm)
        };
      if ("" === Om) return nm.map(((mm, xm) => xm)).filter((mm => !(0, Vn.showOnlyInCreativeSearch)(nm[mm]))).filter(gm);
      const Ym = function(mm, xm) {
        const Qm = [],
          am = [],
          Xm = [];
        for (const [Om, nm] of mm.entries()) nm === xm ? Qm.push(Om) : OK(nm, xm) ? am.push(Om) : nm.includes(xm) && Xm.push(Om);
        return [...Qm, ...am, ...Xm]
      }(nm.map((mm => eK(mm).toLowerCase())), Om);
      for (const [cm, Km] of(0, Vn.creativeAltNames)())
        for (const mm of Km)
          if (mm.toLowerCase().includes(Om)) {
            const mm = nm.indexOf(cm);
            Ym.includes(mm) || Ym.push(mm)
          } return Ym.filter(gm)
    }
    var bK = Qm(39751);

    function VK(mm) {
      return mm > yx.d
    }

    function DK(mm) {
      const xm = mm / 2,
        Qm = [];
      for (let am = 0; am < xm / 6; am++)
        for (let mm = 0; mm < 12; mm++) {
          const Xm = mm < 6 ? 0 : xm;
          Qm.push(Xm + 6 * am + mm % 6)
        }
      return Qm
    }

    function uK(mm) {
      let {
        numSlots: xm,
        renderSlot: Qm
      } = mm;
      const {
        t: am
      } = (0, Zm.A)(), Xm = (0, Om.useRef)(null);
      var nm;
      return nm = Xm, (0, Om.useLayoutEffect)((() => {
        var mm;
        const xm = null === (mm = nm.current) || void 0 === mm ? void 0 : mm.closest(".InvenBody");
        if (!xm) return;
        const Qm = () => {
          xm.style.zoom = "";
          const mm = parseFloat(getComputedStyle(document.documentElement).fontSize),
            Qm = window.innerWidth - 2 * mm,
            am = xm.getBoundingClientRect().width;
          am > Qm && (xm.style.zoom = "" + Qm / am)
        };
        return Qm(), window.addEventListener("resize", Qm), () => {
          window.removeEventListener("resize", Qm), xm.style.zoom = ""
        }
      }), [nm]), (0, ym.jsxs)("div", {
        ref: Xm,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, ym.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: am("doubleChest:title")
        }), (0, ym.jsx)("div", {
          className: "GridItemSlots",
          children: DK(xm).map((mm => Qm(mm)))
        })]
      })
    }

    function PK(mm) {
      let {
        sQ: xm,
        initialPasskey: Qm
      } = mm;
      const {
        t: am
      } = (0, Zm.A)(), [Xm, nm] = (0, Om.useState)(Qm), [gm, Ym] = (0, Om.useState)(Qm);
      (0, Om.useEffect)((() => {
        nm(Qm), Ym(Qm)
      }), [...xm]);
      return (0, ym.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, ym.jsx)("div", {
          className: "SmallTextBold",
          children: am("ironChest:currentPasskey", {
            currentPasskey: Xm.join("")
          })
        }), (0, ym.jsx)(uc, {
          className: "IronChestPasskeyEditor",
          Lg: gm,
          onPasskeyUpdated: Ym,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            bm.gameBridge.send("changeIronChestPasskey", {
              pos: [...xm],
              Lg: [...gm]
            }), nm([...gm])
          }
        })]
      })
    }

    function tK(mm, xm) {
      return "Iron" === mm.type && mm.ironChest.ownerDbId === xm
    }

    function JK(mm) {
      let {
        variation: xm,
        canCraft: Qm,
        show: am,
        creativeMounted: Xm,
        specialItemRef: Om,
        draggedInfo: nm,
        getSetHovering: Ym,
        getPointerDownForIdx: cm,
        getPointerUpForIdx: Km,
        enchantingTablePosition: em,
        enchantingTableBlockName: Fm,
        selectedCraftable: bm,
        dispatchSelectedCraftable: Vm,
        creativeScrollDiv: Dm,
        creativeSearchVal: um,
        setCreativeSearchVal: Pm,
        creativeCategory: tm,
        setCreativeCategory: Jm,
        onCraft: Am
      } = mm;
      const {
        userContext: km
      } = (0, jX.d)(), {
        t: om
      } = (0, Zm.A)(), Sm = (0, qm.h)("inventory", (mm => mm.chest)), Tm = (0, qm.h)("inventory", (mm => mm.player.length)), rm = (0, qm.h)("inventory", (mm => mm.creative));
      if (0 === Tm) return null;
      let dm, sm;
      const Gm = mm => {
          const xm = Tm + mm;
          return (0, ym.jsx)(xx, {
            idx: xm,
            draggedInfo: nm,
            specialItemInfo: Om.current,
            setHovered: Ym(xm),
            pointerDown: cm(xm),
            pointerUp: Km(xm)
          }, xm)
        },
        fm = Sm ? (0, bK.b)(Sm.type) : null;
      if (fm) dm = gm()("InvenLeftSideChestCustom", fm.className), sm = (0, ym.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: fm.render({
          sQ: Sm.pos,
          renderSlot: Gm
        })
      });
      else if (Sm) {
        const mm = Sm.pos,
          xm = "Iron" === Sm.type || "Moonstone" === Sm.type ? Sm.type : "Standard";
        dm = `InvenLeftSideChest${xm}`;
        const Qm = VK(Sm.numSlots);
        sm = (0, ym.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [tK(Sm, km.whamm) && (0, ym.jsx)(PK, {
            sQ: mm,
            initialPasskey: Sm.ironChest.Lg
          }), Qm && (0, ym.jsx)(uK, {
            numSlots: Sm.numSlots,
            renderSlot: Gm
          }), !Qm && (0, ym.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, ym.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: om("Moonstone" === xm ? "item:moonstoneChest" : "Iron" === xm ? "item:ironChest" : "item:chest")
            }), (0, ym.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(Sm.numSlots).fill(0).map(((mm, xm) => Gm(xm)))
            })]
          })]
        })
      } else if (!rm || xm && Qm)
        if (Qm && "Enchanting Table" === xm) dm = `InvenLeftSide${(null!==Fm&&void 0!==Fm?Fm:"").replace(/ /gi,"")}`, sm = (0, ym.jsx)(kc, {
          specialItemInfo: Om.current,
          setHovered: Ym,
          pointerDown: cm(zm),
          pointerUp: Km(zm),
          enchantingTablePosition: em,
          enchantingTableBlockName: Fm
        });
        else if (Qm && "Salvaging Table" === xm) dm = "InvenLeftSideSalvagingTable", sm = (0, ym.jsx)(Sc, {
        specialItemInfo: Om.current,
        setSpecialItemInfo: mm => {
          Om.current = mm
        },
        setHovered: Ym,
        pointerDown: cm(zm),
        pointerUp: Km(zm)
      });
      else {
        if (!Qm) return null;
        dm = `InvenLeftSide${(null!==xm&&void 0!==xm?xm:"HandCrafting").replace(/ /gi,"")}`, sm = (0, ym.jsx)(Hc, {
          show: am,
          onCraft: Am,
          craftingStation: xm,
          selectedCraftable: bm,
          dispatchSelectedCraftable: Vm,
          setHovered: Ym()
        })
      } else dm = "InvenLeftSideCreative", sm = Xm ? (0, ym.jsx)(yK, {
        creativeScrollDiv: Dm,
        playerInvenNumSlots: Tm,
        getSetHoveringForIdx: Ym,
        getPointerDownForIdx: cm,
        getPointerUpForIdx: Km,
        creativeSearchVal: um,
        setCreativeSearchVal: Pm,
        creativeCategory: tm,
        setCreativeCategory: Jm,
        show: am
      }) : null;
      const hm = !!Sm || Qm && !!xm;
      return (0, ym.jsx)(TX.e, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${dm}`,
        "data-pad-inventory-start": hm ? "" : void 0,
        children: sm
      })
    }
    var AK = Qm(436),
      ZK = Qm(24780),
      kK = Qm(24789),
      oK = Qm(24794);
    const SK = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: Qm(24798)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: kK
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: oK
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: Qm(24800)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: ZK
      }
    };

    function TK(mm) {
      const {
        sprite: xm,
        image: Qm
      } = SK[mm];
      return Ev(xm, Uv.i.ITEM, Qm)
    }

    function rK(mm) {
      let {
        draggedInfo: xm,
        specialItemInfo: Qm,
        craftFlyAnims: am,
        getSetHovering: Xm,
        getPointerDownForIdx: Om,
        getPointerUpForIdx: nm,
        variation: gm,
        canCraft: Ym,
        isNewSlot: cm
      } = mm;
      const Km = (0, qm.h)("inventory", (mm => mm.player.length));
      return 0 === Km ? null : (0, ym.jsxs)(TX.e, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, ym.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(AK.b.length).fill(0).map(((mm, em) => {
            const Fm = Km - AK.b.length + em;
            return (0, ym.jsx)(xx, {
              idx: Fm,
              draggedInfo: xm,
              specialItemInfo: Qm,
              craftFlyHoldbackInfo: Yx(am, Fm),
              setHovered: Xm(Fm),
              pointerDown: Om(Fm),
              pointerUp: nm(Fm),
              defaultIconB64: TK(AK.b[em]),
              variation: Ym ? gm : void 0,
              showNewDot: cm(Fm)
            }, Fm)
          }))
        }), (0, ym.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(Km - 10 - AK.b.length).fill(0).map(((mm, em) => {
            const Fm = Km - AK.b.length - em - 1;
            return (0, ym.jsx)(xx, {
              idx: Fm,
              draggedInfo: xm,
              specialItemInfo: Qm,
              craftFlyHoldbackInfo: Yx(am, Fm),
              setHovered: Xm(Fm),
              pointerDown: Om(Fm),
              pointerUp: nm(Fm),
              variation: Ym ? gm : void 0,
              showNewDot: cm(Fm)
            }, Fm)
          }))
        })]
      })
    }
    var dK = Qm(6423);
    const sK = {};

    function GK(mm, xm) {
      var Qm, am, Xm, Om, nm, gm, Ym, cm;
      return mm.name === xm.name && ((null === (Qm = mm.attributes) || void 0 === Qm || null === (am = Qm.customAttributes) || void 0 === am ? void 0 : am.stackKey) === (null === (Xm = xm.attributes) || void 0 === Xm || null === (Om = Xm.customAttributes) || void 0 === Om ? void 0 : Om.stackKey) && (!0 !== (null === (nm = mm.attributes) || void 0 === nm || null === (gm = nm.customAttributes) || void 0 === gm ? void 0 : gm.unstackable) && !0 !== (null === (Ym = xm.attributes) || void 0 === Ym || null === (cm = Ym.customAttributes) || void 0 === cm ? void 0 : cm.unstackable)))
    }

    function fK(mm) {
      const {
        e: xm,
        idx: Qm
      } = mm, am = (0, Lm.h)(mm.readInventory(), Qm), Xm = (0, Lm.l)(xm); - 1 === Qm ? function(mm, xm) {
        const {
          draggedInfoRef: Qm,
          dropFromHeld: am,
          close: Xm
        } = mm, Om = Qm.current;
        Om ? am(Om, xm && Om.amount || 1) : xm && Xm()
      }(mm, Xm) : Qm === zm ? function(mm, xm) {
        const {
          e: Qm,
          draggedInfoRef: am,
          specialItemRef: Xm,
          moveAmtIntoSlot: Om,
          removeDraggedInfoRef: nm
        } = mm;
        if ((0, Lm.u)(Qm) && Xm.current) Xm.current = null;
        else if (am.current && Xm.current && (am.current.idx === Xm.current.idx || GK(am.current, Xm.current)) && am.current.amount > 0 && Xm.current.amount > 0 && Xm.current.amount < Vc.g.maxItemStackSize)
          if (am.current.idx === Xm.current.idx) {
            if (xm) {
              const mm = Math.min(am.current.amount, Vc.g.maxItemStackSize - Xm.current.amount);
              Xm.current.amount += mm, am.current.amount -= mm
            } else am.current.amount--, Xm.current.amount++;
            am.current.amount <= 0 && nm()
          } else {
            const mm = xm ? Math.min(am.current.amount, Vc.g.maxItemStackSize - Xm.current.amount) : 1;
            Om(Xm.current.idx, mm) && Xm.current && (Xm.current.amount += mm)
          }
        else if (am.current && !Xm.current && !xm && am.current.amount > 0) am.current.amount--, Xm.current = {
          idx: am.current.idx,
          name: am.current.name,
          attributes: am.current.attributes,
          amount: 1
        }, am.current.amount <= 0 && nm();
        else {
          const mm = am.current;
          am.current = Xm.current, Xm.current = mm
        }
      }(mm, Xm) : (0, Lm.u)(xm) ? function(mm, xm) {
        var Qm, am;
        const {
          idx: Xm,
          draggedInfoRef: Om,
          specialItemRef: nm,
          canCraft: gm,
          variation: Ym,
          swapSlots: cm,
          moveIntoSlots: Km
        } = mm;
        if (!xm) return;
        let ym = xm.amount;
        Xm === (null === (Qm = Om.current) || void 0 === Qm ? void 0 : Qm.idx) && (ym = Om.current.amount <= 0 ? 0 : xm.amount - Om.current.amount);
        Xm === (null === (am = nm.current) || void 0 === am ? void 0 : am.idx) && (ym = nm.current.amount <= 0 ? 0 : xm.amount - nm.current.amount);
        if (0 === ym) return;
        const em = mm.readInventory(),
          Fm = em.player.length,
          bm = em.chest,
          Vm = Fm - AK.b.length,
          Dm = () => {
            if (!(0, Cm.k)()) return void Km(10, Vm, Xm, ym);
            const mm = mm => {
              const Qm = (0, Lm.h)(em, mm);
              return Qm ? {
                amount: Qm.amount,
                stacksWithMoved: GK(Qm, xm)
              } : null
            };
            for (const xm of ((mm, xm, Qm, am, Xm) => {
                const Om = [];
                let nm = am;
                if (null !== am) {
                  let gm = 0;
                  for (let am = xm; am < Qm; am++) {
                    const xm = mm(am);
                    null !== xm && void 0 !== xm && xm.stacksWithMoved && null !== xm.amount && xm.amount > 0 && (gm += Math.max(0, Xm - xm.amount))
                  }
                  const Ym = Math.min(am, gm);
                  if (Ym > 0 && (Om.push({
                      start: xm,
                      end: Qm,
                      amount: Ym
                    }), nm = am - Ym), nm <= 0) return Om
                }
                for (let gm = Qm - 1; gm >= xm; gm--)
                  if (null === mm(gm)) {
                    Om.push({
                      start: gm,
                      end: gm + 1,
                      amount: nm
                    });
                    break
                  } return Om
              })(mm, 10, Vm, ym, Vc.g.maxItemStackSize)) Km(xm.start, xm.end, Xm, xm.amount)
          };
        if (!gm || "Enchanting Table" !== Ym && "Salvaging Table" !== Ym) {
          const Qm = (0, im.ib)(xm.name),
            am = Qm ? (0, im.gb)(Qm) : null;
          if (!AK.b.includes(Qm) || Xm !== am && (0, Lm.j)(em, mm.itemInfo, am, Xm))
            if (bm) {
              const [mm, xm] = (0, Lm.t)(em, Xm);
              Km(mm, xm, Xm, ym)
            } else em.creative ? Xm < 10 ? Dm() : Xm < Fm ? Km(0, 10, Xm, ym) : Km(0, Fm - AK.b.length, Xm, null !== xm.amount ? Vc.g.maxItemStackSize : null) : Xm < 10 ? Dm() : Km(0, 10, Xm, ym);
          else Xm < Fm - AK.b.length || Xm >= Fm ? !cm(am, Xm) && (0, Lm.i)(em, Xm) && Km(0, Vm, Xm, ym) : (Km(0, Fm - AK.b.length, am, ym), Xc.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else nm.current = {
          idx: Xm,
          name: xm.name,
          attributes: xm.attributes,
          amount: null !== xm.amount ? ym : 0
        }
      }(mm, am) : mm.draggedInfoRef.current ? function(mm, xm, Qm, am) {
        const {
          draggedInfoRef: Xm,
          specialItemRef: Om,
          moveAmtIntoSlot: nm,
          swapSlots: gm,
          removeItem: Ym,
          removeDraggedInfoRef: cm
        } = mm, Km = mm.readInventory(), ym = Xm.current.idx;
        if (Qm && (xm === ym || GK(Xm.current, Qm)) && Xm.current.amount > 0 && (0, Lm.b)(Qm) > 0 && (Qm.amount < Vc.g.maxItemStackSize || xm === ym)) am ? Qm.amount + Xm.current.amount <= Vc.g.maxItemStackSize || xm === ym ? nm(xm, Xm.current.amount) : nm(xm, Vc.g.maxItemStackSize - Qm.amount) : nm(xm, 1);
        else if (Xm.current.amount > 0 && !Qm) nm(xm, am ? Xm.current.amount : 1);
        else if (am || Qm || 0 === Xm.current.amount)
          if ((0, Lm.i)(Km, xm)) {
            const mm = 0 === Xm.current.amount ? 1 : Xm.current.amount;
            Ym(Xm.current.idx, mm, !1) && cm()
          } else {
            var em;
            const Qm = (null === (em = Om.current) || void 0 === em ? void 0 : em.idx) === xm;
            if (gm(xm, Xm.current.idx) && Xm.current) {
              const am = mm.readInventory(),
                nm = (0, Lm.h)(am, ym),
                gm = (0, Lm.i)(am, Xm.current.idx);
              if (nm && Xm.current.idx !== xm && !gm) {
                let mm = (0, Lm.b)(nm);
                var Fm, bm;
                if (Qm) mm -= null !== (Fm = null === (bm = Om.current) || void 0 === bm ? void 0 : bm.amount) && void 0 !== Fm ? Fm : 0;
                Xm.current = Qm && 0 === mm ? null : {
                  idx: Xm.current.idx,
                  name: nm.name,
                  attributes: nm.attributes,
                  amount: mm
                }
              } else cm()
            }
          }
        else nm(xm, 1)
      }(mm, Qm, am, Xm) : function(mm, xm, Qm, am) {
        var Xm;
        const {
          draggedInfoRef: Om,
          specialItemRef: nm
        } = mm;
        if (!Qm) return;
        let gm = (0, Lm.b)(Qm);
        const Ym = (null === (Xm = nm.current) || void 0 === Xm ? void 0 : Xm.idx) === xm;
        Ym && (gm -= nm.current.amount);
        am || (gm = Math.ceil(gm / 2));
        Om.current = Ym && 0 === gm ? null : {
          idx: xm,
          name: Qm.name,
          attributes: Qm.attributes,
          amount: gm
        }
      }(mm, Qm, am, Xm)
    }

    function hK(mm, xm, Qm) {
      return Math.round((xm + mm) * Qm) / Qm - xm
    }
    const UK = new WeakMap;

    function NK(mm) {
      const xm = window.devicePixelRatio || 1,
        Qm = UK.get(mm);
      if (Qm && Qm.pixelRatio === xm && Qm.width === window.innerWidth && Qm.height === window.innerHeight) return Qm;
      let am = 0,
        Xm = 0;
      const Om = mm.offsetParent;
      if (Om) {
        const mm = Om.getBoundingClientRect();
        am = mm.left + Om.clientLeft, Xm = mm.top + Om.clientTop
      }
      const nm = {
        left: am,
        top: Xm,
        pixelRatio: xm,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, bx.bb)(document)
      };
      return UK.set(mm, nm), nm
    }

    function wK(mm, xm, Qm) {
      const {
        left: am,
        top: Xm,
        pixelRatio: Om
      } = NK(mm);
      return `translate(${hK(xm,am,Om)}px, ${hK(Qm,Xm,Om)}px)`
    }

    function IK(mm) {
      const {
        halfRem: xm
      } = NK(mm);
      return wK(mm, xm, xm)
    }

    function EK(mm, xm) {
      return !!xm && xm.name === mm.name
    }

    function BK(mm, xm, Qm) {
      return EK(mm, xm) ? xm.amount - ((null === Qm || void 0 === Qm ? void 0 : Qm.idx) === mm.idx ? Qm.amount : 0) : 0
    }

    function pK(mm) {
      return (0, Om.useMemo)((() => {
        const xm = new Map;
        return function() {
          let Qm = xm.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === Qm && (Qm = mm(...arguments), xm.set(arguments.length <= 0 ? void 0 : arguments[0], Qm)), Qm
        }
      }), [mm])
    }
    var lK = Qm(8514);

    function MK(mm, xm, Qm) {
      let am = 0,
        Xm = null;
      const Om = () => {
        const Qm = mm.slice(am, am + 12);
        return am += Qm.length, xm(Qm) && am < mm.length
      };
      if (!Om()) return null;
      const nm = () => {
        Xm = function(mm) {
          let xm = !1;
          const Qm = (0, lK.r)((() => {
            Qm(), queueMicrotask((() => {
              xm || mm()
            }))
          }));
          return () => {
            xm = !0, Qm()
          }
        }((() => {
          Xm = null;
          let mm = !1;
          try {
            mm = Om()
          } finally {
            mm ? nm() : Qm()
          }
        }))
      };
      return nm(), {
        cancel: () => {
          var mm;
          null === (mm = Xm) || void 0 === mm || mm(), Xm = null
        }
      }
    }

    function iK(mm, xm) {
      return Math.hypot(mm.x - xm.x, mm.y - xm.y) <= 24
    }

    function WK(mm, xm) {
      const Qm = mm.player.length;
      return !(xm < 0) && (xm < Qm ? xm < Qm - AK.b.length : !!mm.chest && xm < Qm + mm.chest.numSlots)
    }

    function jK(mm, xm, Qm) {
      var am, Xm;
      const Om = (0, Lm.h)(mm, xm.idx);
      if (!Om || null === Om.amount || xm.amount <= 0 || !WK(mm, xm.idx)) return null;
      const nm = mm.player.length,
        gm = !!(0, bK.b)(null !== (am = null === (Xm = mm.chest) || void 0 === Xm ? void 0 : Xm.type) && void 0 !== am ? am : null);
      if (xm.idx >= nm && gm) return null;
      let Ym = Vc.g.maxItemStackSize - Om.amount;
      const cm = function(mm) {
          var xm, Qm;
          const am = [],
            Xm = mm.player.length + (null !== (xm = null === (Qm = mm.chest) || void 0 === Qm ? void 0 : Qm.numSlots) && void 0 !== xm ? xm : 0);
          for (let Om = 0; Om < Xm; Om++) WK(mm, Om) && am.push(Om);
          return am
        }(mm).flatMap((am => {
          const Xm = (0, Lm.h)(mm, am),
            Ym = am >= nm;
          return am !== xm.idx && am !== (null === Qm || void 0 === Qm ? void 0 : Qm.idx) && !(gm && Ym) && !!Xm && null !== Xm.amount && Xm.amount > 0 && GK(Xm, Om) ? [{
            idx: am,
            amount: Xm.amount
          }] : []
        })),
        Km = mm => mm >= Vc.g.maxItemStackSize ? 1 : 0;
      cm.sort(((mm, xm) => Km(mm.amount) - Km(xm.amount)));
      const ym = [];
      for (const em of cm) {
        if (Ym <= 0) break;
        const mm = Math.min(em.amount, Ym);
        ym.push({
          from: em.idx,
          amount: mm
        }), Ym -= mm
      }
      return 0 === ym.length ? null : {
        moves: ym,
        heldBase: BK(xm, Om, Qm)
      }
    }

    function qK(mm, xm, Qm, am) {
      if (xm.amount <= 0 || Qm === (null === am || void 0 === am ? void 0 : am.idx) || !WK(mm, Qm) || (0, Lm.i)(mm, xm.idx)) return null;
      const Xm = (0, Lm.h)(mm, Qm);
      var Om;
      if (Qm === xm.idx) return Vc.g.maxItemStackSize - (Xm ? (null !== (Om = Xm.amount) && void 0 !== Om ? Om : 0) - xm.amount : 0);
      if (!Xm) return Vc.g.maxItemStackSize;
      if (null === Xm.amount || !GK(Xm, xm)) return null;
      const nm = Vc.g.maxItemStackSize - Xm.amount;
      return nm > 0 ? nm : null
    }
    const zK = "data-spread-amount";

    function LK() {
      return bm.gameBridge.latest("inventory")
    }
    const CK = new WeakSet;

    function RK(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mm.amount;
      if (!EK(mm, xm)) return null;
      const Xm = BK(mm, xm, Qm);
      return function(mm) {
        return CK.has(mm)
      }(mm) && Xm < am ? Xm > 0 ? Xm : null : xm.amount < am ? null : am
    }

    function HK(mm) {
      return "mouse" === mm.pointerType && void 0 !== mm.pointerId && !(0, Lm.u)(mm)
    }

    function my(mm) {
      return document.querySelectorAll(`[data-inven-idx="${mm}"]`)
    }

    function xy(mm) {
      for (const xm of mm) my(xm).forEach((mm => {
        mm.removeAttribute(zK)
      }))
    }

    function Qy(mm) {
      const {
        show: xm
      } = mm, Qm = (0, Om.useRef)(mm);
      Qm.current = mm;
      const am = (0, Om.useRef)(null),
        Xm = (0, Om.useRef)(null),
        nm = (0, Om.useRef)(null),
        gm = (0, Om.useRef)(function() {
          let mm = null;
          return {
            yy: xm => {
              mm = {
                ...xm,
                lifted: !1
              }
            },
            lift: (xm, Qm, am, Xm) => {
              var Om;
              (null === (Om = mm) || void 0 === Om ? void 0 : Om.pointerId) === xm && (Xm === mm.idx && iK(mm, {
                x: Qm,
                y: am
              }) ? mm.lifted = !0 : mm = null)
            },
            take: xm => {
              const Qm = mm;
              if (mm = null, null === Qm || void 0 === Qm || !Qm.lifted || Qm.idx !== xm.idx) return !1;
              const am = xm.timeStamp - Qm.timeStamp;
              return am >= 0 && am <= 400 && iK(Qm, xm)
            },
            forget: () => {
              mm = null
            }
          }
        }()),
        Ym = (0, Om.useRef)([]),
        cm = (0, Om.useRef)(null),
        Km = (0, Om.useRef)(null),
        ym = (mm, xm) => function(mm, xm, Qm, am, Xm) {
          if (0 === Qm.length) return [];
          const Om = "even" === am ? Math.floor(xm.amount / Qm.length) : 1;
          return Qm.map((Qm => {
            var am;
            return {
              idx: Qm,
              amount: Math.min(Om, null !== (am = qK(mm, xm, Qm, Xm)) && void 0 !== am ? am : 0)
            }
          })).filter((mm => mm.amount > 0))
        }(LK(), xm, mm.slots, mm.mode, Qm.current.specialItemRef.current),
        em = (0, Om.useCallback)((() => {
          var mm;
          const xm = Xm.current;
          return Xm.current = null, null === (mm = nm.current) || void 0 === mm || mm.remove(), nm.current = null, xy(Ym.current), Ym.current = [], xm
        }), []),
        Fm = () => {
          Km.current = null
        },
        Vm = (0, Om.useCallback)((() => {
          var mm;
          null === (mm = Km.current) || void 0 === mm || mm.cancel(), Km.current = null
        }), []),
        Dm = mm => {
          const xm = em();
          null !== xm && void 0 !== xm && xm.touch && (cm.current = xm.pointerId);
          const {
            draggedInfoRef: am,
            click: Xm,
            itemsMoveable: Om,
            moveAmtIntoSlot: nm,
            rerender: gm
          } = Qm.current, Ym = am.current;
          if (!xm || !Ym || !Om) return;
          const bm = mm ? Math.hypot(mm.clientX - xm.press.clientX, mm.clientY - xm.press.clientY) : 1 / 0,
            Vm = mm && mm.timeStamp - xm.press.timeStamp <= 300 && bm <= 8;
          if (xm.TY && Vm && Pm(xm.slots[0])) return;
          if (1 === xm.slots.length) return void Xm(xm.press, xm.slots[0]);
          const Dm = ym(xm, Ym).sort(((mm, xm) => Number(mm.idx === Ym.idx) - Number(xm.idx === Ym.idx)));
          let um = !1;
          const tm = () => Qm.current.itemsMoveable && (am.current === Ym || um && !am.current),
            Jm = mm => {
              const xm = LK();
              return !(0, Lm.i)(xm, mm.idx) && !(0, Lm.i)(xm, Ym.idx) && BK(Ym, (0, Lm.h)(xm, Ym.idx), Qm.current.specialItemRef.current) >= mm.amount
            };
          Km.current = MK(Dm, (mm => {
            for (const xm of mm) !tm() || um && !Jm(xm) || (nm(xm.idx, xm.amount, Ym), um ||= !am.current);
            return gm(), tm()
          }), Fm)
        },
        um = mm => {
          Xm.current = mm;
          const xm = mm => {
              var xm;
              const am = Xm.current;
              if (!am || mm.pointerId !== am.pointerId || (0, fc.u)(mm)) return;
              if (0 === (mm.buttons & (0 === am.button ? 1 : 2))) return void Dm(mm);
              const {
                draggedInfoRef: Om,
                specialItemRef: nm
              } = Qm.current, gm = Om.current, cm = null === (xm = document.elementFromPoint(mm.clientX, mm.clientY)) || void 0 === xm ? void 0 : xm.closest("[data-inven-idx]"), Km = cm ? parseInt(cm.getAttribute("data-inven-idx")) : NaN;
              gm && !Number.isNaN(Km) && function(mm, xm, Qm, am, Xm) {
                return !Qm.includes(am) && Qm.length < xm.amount && null !== qK(mm, xm, am, Xm)
              }(LK(), gm, am.slots, Km, nm.current) && (am.slots.push(Km), (mm => {
                xy(Ym.current);
                const xm = Qm.current.draggedInfoRef.current,
                  am = xm && mm.slots.length >= 2 ? ym(mm, xm) : [];
                for (const Qm of am) my(Qm.idx).forEach((mm => {
                  mm.setAttribute(zK, String(Qm.amount))
                }));
                Ym.current = am.map((mm => mm.idx))
              })(am))
            },
            am = mm => {
              const xm = Xm.current;
              mm.pointerId === (null === xm || void 0 === xm ? void 0 : xm.pointerId) && (xm.touch && "pointercancel" === mm.type ? em() : Dm(mm))
            },
            Om = () => {
              var mm;
              if (null !== (mm = Xm.current) && void 0 !== mm && mm.touch) return cm.current = Xm.current.pointerId, void em();
              Dm()
            },
            gm = mm => {
              mm.preventDefault()
            };
          document.addEventListener("pointermove", xm, !0), document.addEventListener("pointerup", am, !0), document.addEventListener("pointercancel", am, !0), document.addEventListener("dragstart", gm, !0), window.addEventListener("blur", Om), nm.current = {
            remove: () => {
              document.removeEventListener("pointermove", xm, !0), document.removeEventListener("pointerup", am, !0), document.removeEventListener("pointercancel", am, !0), document.removeEventListener("dragstart", gm, !0), window.removeEventListener("blur", Om)
            }
          }
        },
        Pm = mm => {
          var xm, am;
          const {
            draggedInfoRef: Xm,
            specialItemRef: Om,
            rerender: nm
          } = Qm.current, gm = Xm.current;
          if (!gm || gm.idx !== mm) return !1;
          const Ym = jK(LK(), gm, Om.current);
          if (!Ym) return !1;
          let cm = 0;
          const ym = (null !== (xm = null === (am = (0, Lm.h)(LK(), mm)) || void 0 === am ? void 0 : am.amount) && void 0 !== xm ? xm : 0) - Ym.heldBase;
          return Km.current = MK(Ym.moves, (xm => {
            if (Xm.current !== gm || !Qm.current.itemsMoveable) return !1;
            const am = cm;
            for (const Qm of xm) Om = mm, Km = Qm.from, em = Qm.amount, bm.gameBridge.send("moveInventoryItem", {
              from: Km,
              to: Om,
              amount: em
            }) && (cm += Qm.amount);
            var Om, Km, em, Fm, Vm;
            cm > am && (gm.amount = (null !== (Fm = null === (Vm = (0, Lm.h)(LK(), mm)) || void 0 === Vm ? void 0 : Vm.amount) && void 0 !== Fm ? Fm : Ym.heldBase + cm) - ym, CK.add(gm), nm());
            return cm > am
          }), Fm), cm > 0
        },
        tm = (mm, xm) => !!Pm(xm) && (cm.current = mm.pointerId, !0),
        Jm = (mm, xm) => {
          var Om;
          const {
            draggedInfoRef: nm,
            specialItemRef: Ym,
            click: ym
          } = Qm.current, em = function(mm) {
            return (0, Lm.o)(mm) && void 0 !== mm.pointerId && !(0, Lm.u)(mm)
          }(mm);
          if (cm.current = null, Km.current && (HK(mm) || em)) return void(em && (cm.current = mm.pointerId));
          if (!HK(mm) && !em || xm < 0 || Xm.current) return am.current = null, gm.current.forget(), void ym(mm, xm);
          const Fm = am.current;
          am.current = null;
          const bm = em && 0 === mm.button ? {
              pointerId: mm.pointerId,
              idx: xm,
              x: mm.clientX,
              y: mm.clientY,
              timeStamp: mm.timeStamp
            } : null,
            Vm = null !== bm && gm.current.take(bm);
          bm || gm.current.forget();
          const Dm = !em && 0 === mm.button && (null === Fm || void 0 === Fm ? void 0 : Fm.idx) === xm && mm.timeStamp - Fm.timeStamp <= 300,
            Jm = nm.current;
          if (Vm && (null === Jm || void 0 === Jm ? void 0 : Jm.idx) === xm && tm(mm, xm)) return;
          if (Jm && (em ? 0 === mm.button : 0 === mm.button || 2 === mm.button) && null !== qK(LK(), Jm, xm, Ym.current)) return void um({
            pointerId: mm.pointerId,
            button: mm.button,
            mode: 0 === mm.button ? "even" : "one",
            slots: [xm],
            press: mm,
            touch: em,
            TY: Dm
          });
          if (Dm && Pm(xm)) return;
          ym(mm, xm);
          const Am = !Jm && (null === (Om = nm.current) || void 0 === Om ? void 0 : Om.idx) === xm;
          if (!em && Am && 0 === mm.button && (am.current = {
              idx: xm,
              timeStamp: mm.timeStamp
            }), bm && Am) {
            if (Vm && tm(mm, xm)) return;
            gm.current.yy(bm)
          }
        },
        Am = (0, Om.useRef)(Jm);
      Am.current = Jm;
      const Zm = (0, Om.useCallback)(((mm, xm) => {
        Am.current(mm, xm)
      }), []);
      (0, Om.useEffect)((() => {
        if (!xm) return;
        const mm = gm.current,
          Qm = xm => {
            var Qm;
            const am = null === (Qm = document.elementFromPoint(xm.clientX, xm.clientY)) || void 0 === Qm ? void 0 : Qm.closest("[data-inven-idx]");
            mm.lift(xm.pointerId, xm.clientX, xm.clientY, am ? parseInt(am.getAttribute("data-inven-idx")) : NaN)
          },
          am = () => {
            mm.forget()
          };
        return document.addEventListener("pointerup", Qm, !0), document.addEventListener("pointercancel", am, !0), () => {
          document.removeEventListener("pointerup", Qm, !0), document.removeEventListener("pointercancel", am, !0)
        }
      }), [xm]), (0, Om.useEffect)((() => (xm || (em(), Vm(), am.current = null, gm.current.forget()), () => {
        em(), Vm()
      })), [xm, em, Vm]);
      const km = (0, Om.useCallback)((() => null !== Xm.current || null !== Km.current), []),
        om = (0, Om.useCallback)((mm => cm.current === mm), []);
      return {
        slotPress: Zm,
        spreadPending: km,
        consumeSpreadRelease: (0, Om.useCallback)((mm => {
          const xm = cm.current === mm;
          return xm && (cm.current = null), xm
        }), []),
        touchPressConsumed: om,
        cancelTouchSpread: (0, Om.useCallback)((() => {
          var mm;
          null !== (mm = Xm.current) && void 0 !== mm && mm.touch && em()
        }), [em])
      }
    }

    function ay() {
      return bm.gameBridge.latest("inventory")
    }

    function Xy(mm, xm, Qm) {
      return bm.gameBridge.send("removeInventoryItem", {
        slot: mm,
        amount: xm,
        drop: Qm
      })
    }

    function Oy(mm) {
      return (0, Lm.g)(mm, bm.gameBridge.latest("itemInfo"), bm.gameBridge.latest("stationItems").enchantable)
    }

    function ny(mm) {
      let {
        show: xm,
        close: Qm,
        canCraft: am,
        variation: Xm,
        inventoryItemsMoveable: nm,
        setCraftFlyAnims: gm
      } = mm;
      (0, qm.k)("itemInfo");
      const [Ym, cm] = (0, Om.useState)(null), [Km, ym] = (0, Om.useState)(null), [em, Fm] = (0, Om.useState)(!1), Vm = (0, Om.useRef)(null), Dm = (0, Om.useRef)(null), um = (0, Om.useRef)(null), Pm = (0, Om.useRef)(null), [tm, Jm] = (0, Om.useReducer)((mm => mm + 1), 0), Am = (0, Om.useCallback)((() => {
        xm && Jm()
      }), [xm, Jm]), Zm = (0, Om.useCallback)((() => {
        Dm.current = null, Mm.current = null, Am()
      }), [Am]), km = (0, Om.useCallback)(((mm, xm) => {
        gm((Qm => Qm.map((Qm => "ingredient" === Qm.kind ? Qm : Qm.ZY === mm ? {
          ...Qm,
          ZY: xm,
          to: (0, Lm.e)(xm)
        } : Qm.ZY === xm ? {
          ...Qm,
          ZY: mm,
          to: (0, Lm.e)(mm)
        } : Qm))))
      }), [gm]), om = (0, Om.useCallback)(((mm, xm) => {
        const Qm = Cm.current;
        if (Qm.x = mm, Qm.y = xm, Vm.current) !Rm.current.isTouch || Rm.current.itemBeingDragged && !Mm.current ? (Vm.current.style.transform = wK(Vm.current, Qm.x, Qm.y), Fm(Rm.current.isTouch && !Mm.current)) : (Vm.current.style.transform = IK(Vm.current), Fm(!0));
        else if (Pm.current) {
          const Qm = Pm.current;
          let am = mm + 10,
            Xm = xm + 10;
          const Om = Qm.offsetWidth,
            nm = Qm.offsetHeight;
          am + Om > window.innerWidth && (am = mm - Om - 10), Xm + nm > window.innerHeight && (Xm = xm - nm - 10), am < 0 && (am = 0), Xm < 0 && (Xm = 0), Pm.current.style.transform = `translate(${am}px, ${Xm}px)`
        }
      }), []), Sm = (0, Om.useCallback)((mm => (xm, Qm, am) => {
        if (cm(xm && void 0 !== mm ? mm : null), xm) {
          if (void 0 === mm && !Qm) return void
          function(mm, xm) {
            const Qm = new Date;
            console.error(`${Qm.getUTCHours()}:${Qm.getUTCMinutes()}:${Qm.getUTCSeconds()}`, mm, xm, null === xm || void 0 === xm ? void 0 : xm.stack), (0, dK.logError)("warning", `${mm}\n ${xm} "\n" ${null===xm||void 0===xm?void 0:xm.stack}`);
            const am = mm + xm + (null === xm || void 0 === xm ? void 0 : xm.stack);
            am in sK || ((0, dK.logError)("error", `${mm}\n ${xm} "\n" ${null===xm||void 0===xm?void 0:xm.stack}`), sK[am] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== mm) {
            var Xm;
            const xm = ay();
            let Qm;
            if (Qm = mm === zm ? um.current ? (0, Lm.h)(xm, um.current.idx) : null : (0, Lm.h)(xm, mm), !Qm) return void ym(null);
            if ((null === (Xm = um.current) || void 0 === Xm ? void 0 : Xm.idx) === mm) {
              if (0 === (0, Lm.b)(Qm) - um.current.amount) return void ym(null)
            }
            ym(Oy(Qm))
          } else ym({
            name: Qm.name,
            desc: Qm.desc,
            fontStyle: "normal"
          })
        } else ym(null);
        am && setTimeout((() => {
          om(am.pageX, am.pageY)
        }), 0)
      }), [om]), Tm = pK(Sm), rm = (0, Om.useCallback)((function(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Xm = mm.amount,
          Om = Qm();
        if (Dm.current !== mm) return Om;
        const nm = ay(),
          gm = Om && am === mm.idx ? xm : 0,
          Ym = (Om ? Xm - xm : Xm) + gm,
          cm = (0, Lm.i)(nm, mm.idx) ? Ym : RK(mm, (0, Lm.h)(nm, mm.idx), um.current, Ym);
        return mm.amount = (null !== cm && void 0 !== cm ? cm : 0) - gm, (null === cm || Om && mm.amount <= 0) && Zm(), Om
      }), [Zm]), dm = (0, Om.useCallback)(((mm, xm) => {
        rm(mm, xm, (() => Xy(mm.idx, xm, !0)))
      }), [rm]), sm = (0, Om.useCallback)((function(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dm.current;
        const am = rm(Qm, xm, (() => bm.gameBridge.send("moveInventoryItem", {
          from: Qm.idx,
          to: mm,
          amount: xm
        })), mm);
        return am || console.error("moveInventoryItem failed"), am
      }), [rm]), Gm = (0, Om.useCallback)(((mm, xm) => {
        const Qm = um.current,
          am = null === Qm || void 0 === Qm ? void 0 : Qm.idx;
        Qm && (Qm.idx = function(mm, xm, Qm) {
          return mm === xm ? Qm : mm === Qm ? xm : mm
        }(am, mm, xm));
        const Xm = bm.gameBridge.send("swapInventorySlots", {
          a: mm,
          b: xm
        });
        return Xm ? km(mm, xm) : Qm && (Qm.idx = am), Xm
      }), [km]), fm = (0, Om.useCallback)(((mm, xm, Qm, am) => {
        const Xm = bm.gameBridge.send("quickMoveInventoryItem", {
          slot: Qm,
          start: mm,
          end: xm,
          amount: am
        });
        null !== Xm && km(Qm, Xm)
      }), [km]), hm = (0, Om.useCallback)(((mm, xm) => {
        var Om;
        ((mm, xm, Qm) => {
          const am = mm - (Qm - AK.b.length);
          return !(!xm || am < 0 || am >= AK.b.length) && (0, im.ib)(xm) !== AK.b[am]
        })(xm, null === (Om = Dm.current) || void 0 === Om ? void 0 : Om.name, ay().player.length) || (fK({
          e: mm,
          idx: xm,
          readInventory: ay,
          itemInfo: bm.gameBridge.latest("itemInfo"),
          draggedInfoRef: Dm,
          specialItemRef: um,
          moveAmtIntoSlot: sm,
          swapSlots: Gm,
          moveIntoSlots: fm,
          removeItem: Xy,
          dropFromHeld: dm,
          removeDraggedInfoRef: Zm,
          close: Qm,
          canCraft: am,
          variation: Xm
        }), Am())
      }), [am, Qm, sm, fm, dm, Zm, Gm, Xm, Am]), Um = {
        show: xm,
        draggedInfoRef: Dm,
        specialItemRef: um,
        click: hm,
        itemsMoveable: nm,
        moveAmtIntoSlot: sm
      }, {
        slotPress: Nm,
        spreadPending: wm,
        consumeSpreadRelease: Im,
        touchPressConsumed: Em,
        cancelTouchSpread: Bm
      } = Qy({
        ...Um,
        rerender: Am
      }), pm = (0, Om.useRef)(0), lm = (0, Om.useRef)(null), Mm = (0, Om.useRef)(null), Wm = (0, Om.useRef)(null), jm = (0, Om.useRef)(new Set), Cm = (0, Om.useRef)({
        x: 0,
        y: 0
      }), Rm = (0, Om.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), Hm = (0, Om.useCallback)((() => (Wm.current = null, Rm.current.itemBeingDragged = !1, clearTimeout(lm.current), !!Mm.current && (Mm.current = null, Am(), !0))), [Am]), mx = (0, Om.useCallback)((() => {
        Hm(), jm.current.clear(), Bm()
      }), [Hm, Bm]);
      (0, Om.useEffect)((() => {
        mx()
      }), [xm]), (0, Om.useEffect)((() => {
        if (!xm) return;
        const mm = mm => {
          var xm;
          mm.isPrimary && mm.pointerType === (null === (xm = Wm.current) || void 0 === xm ? void 0 : xm.type) && mx()
        };
        return document.addEventListener("pointerdown", mm, !0), () => {
          document.removeEventListener("pointerdown", mm, !0)
        }
      }), [xm, mx]);
      const xx = mm => void 0 !== mm && (jm.current.has(mm) || null !== Wm.current && mm !== Wm.current.id),
        Qx = mm => {
          Rm.current.isTouch = (0, Lm.o)(mm)
        },
        ax = pK((0, Om.useCallback)((mm => xm => {
          const am = (0, Lm.o)(xm);
          if (am || om(xm.pageX, xm.pageY), nm)
            if (xx(xm.pointerId)) void 0 !== xm.pointerId && jm.current.add(xm.pointerId);
            else {
              if (Qx(xm), am) {
                pm.current = xm.timeStamp, Rm.current.itemBeingDragged = !0, Wm.current = {
                  id: xm.pointerId,
                  type: xm.pointerType
                };
                const Qm = (0, Lm.h)(ay(), mm);
                if (Qm && Qm.amount && Qm.amount > 0) {
                  const Qm = xm.pageX,
                    am = xm.pageY,
                    Xm = Cm.current.x,
                    Om = Cm.current.y;
                  clearTimeout(lm.current), lm.current = setTimeout((() => {
                    if (Dm.current && Dm.current.idx === mm && (Math.abs(Qm - Cm.current.x) < 20 && Math.abs(am - Cm.current.y) < 20 || Xm === Cm.current.x && Om === Cm.current.y) && Rm.current.itemBeingDragged && !wm() && !Em(xm.pointerId)) {
                      const mm = ay(),
                        Qm = mm.creative && !mm.chest && Dm.current.idx >= Vc.g.numInvenSlots && null !== (0, Lm.h)(mm, Dm.current.idx).amount ? Vc.g.maxItemStackSize : Dm.current.amount;
                      Mm.current = {
                        initTouchX: xm.pageX,
                        initTouchY: xm.pageY,
                        maxAmount: Qm
                      }, Dm.current.amount = Math.ceil(Dm.current.amount / 2), Vm.current.style.transform = IK(Vm.current), Fm(!0), Am()
                    }
                  }), 500)
                }
              }
              Nm(xm, mm)
            }
          else - 1 === mm && (0, Lm.l)(xm) && Qm()
        }), [om, hm, Nm, wm, Em, nm, Qm, Am])),
        Xx = pK((0, Om.useCallback)((mm => mm => {
          if (xx(mm.pointerId)) return;
          const xm = (0, Lm.o)(mm);
          if (Qx(mm), Hm()) return;
          const Qm = xm && Im(mm.pointerId);
          if (xm && !Qm && nm && Dm.current && mm.timeStamp - pm.current > 150) {
            const xm = function(mm, xm, Qm) {
              var am;
              const Xm = mm.elementFromPoint(xm, Qm);
              return null !== Xm && Xm.classList.contains(mK) ? null !== (am = mm.elementsFromPoint(xm, Qm).find((mm => !mm.classList.contains(mK)))) && void 0 !== am ? am : null : Xm
            }(document, mm.clientX, mm.clientY);
            if (null !== xm) {
              const Qm = xm.getAttribute("data-inven-idx");
              null !== Qm ? hm(mm, parseInt(Qm)) : xm.classList.contains("InventoryBackgroundScreen") && hm(mm, -1)
            }
          }
          om(mm.pageX, mm.pageY)
        }), [om, hm, Hm, Im, nm]));
      (0, Om.useEffect)((() => {
        let mm;
        const Qm = ["pointerup", "pointercancel"],
          am = mm => {
            var xm;
            jm.current.has(mm.pointerId) ? setTimeout((() => {
              jm.current.delete(mm.pointerId)
            }), 0) : mm.pointerId === (null === (xm = Wm.current) || void 0 === xm ? void 0 : xm.id) && setTimeout((() => {
              var xm;
              (null === (xm = Wm.current) || void 0 === xm ? void 0 : xm.id) === mm.pointerId && Hm()
            }), 0)
          };
        if (xm) {
          for (const mm of Qm) document.addEventListener(mm, am, !0);
          if (!Rm.current.isTouch) {
            const mm = Cm.current;
            om(mm.x, mm.y)
          }
          mm = mm => {
            var xm;
            mm.preventDefault(), xx(mm.pointerId) || (Qx(mm), om(mm.pageX, mm.pageY), Mm.current && mm.pointerId === (null === (xm = Wm.current) || void 0 === xm ? void 0 : xm.id) && (mm => {
              if (!Dm.current) return Mm.current = null, void Am();
              const {
                initTouchX: xm,
                maxAmount: Qm
              } = Mm.current, am = (mm.pageX - xm) * Mm.current.maxAmount / 160, Xm = Math.ceil(Qm / 2) + Math.ceil(am);
              Dm.current.amount = Math.min(Qm, Math.max(1, Xm)), Am()
            })(mm))
          }, document.addEventListener("pointermove", mm, !0)
        }
        return () => {
          document.removeEventListener("pointermove", mm, !0);
          for (const mm of Qm) document.removeEventListener(mm, am, !0)
        }
      }));
      const Ox = (0, Om.useCallback)((() => {
          const mm = Dm.current;
          if (mm) {
            const xm = RK(mm, (0, Lm.h)(ay(), mm.idx), um.current);
            null === xm ? Zm() : mm.amount = xm
          }
        }), [Zm]),
        nx = (0, Om.useCallback)((() => {
          const mm = Dm.current;
          if (mm) {
            const xm = (0, Lm.h)(ay(), mm.idx);
            EK(mm, xm) && (mm.attributes = xm.attributes)
          }
        }), []);
      return {
        draggedDomRef: Vm,
        draggedInfoRef: Dm,
        specialItemRef: um,
        hoverInfoDomRef: Pm,
        longHoldSplitInfoRef: Mm,
        currHoveredIdx: Ym,
        currHoveredDisplayInfo: Km,
        displayDraggedItemName: em,
        forceRerenderIfVisible: Am,
        dropFromHeld: dm,
        removeDraggedInfoRef: Zm,
        checkDraggedItemConsistencyWithInven: Ox,
        refreshDraggedAttributes: nx,
        swapSlots: Gm,
        getPointerDownForIdx: ax,
        getPointerUpForIdx: Xx,
        getSetHovering: Tm,
        setCurrHoveredDisplayInfo: ym,
        moveFollowerTo: om
      }
    }
    class gy {
      constructor(mm) {
        this.snapshot = [], this.newSlots = new Set, this.update(mm, !1)
      }
      update(mm, xm) {
        const Qm = mm.map((mm => {
          var xm;
          return mm ? {
            name: mm.name,
            amount: null !== (xm = mm.amount) && void 0 !== xm ? xm : 1
          } : null
        }));
        Qm.forEach(((mm, Qm) => {
          const am = this.snapshot[Qm],
            Xm = (null === mm || void 0 === mm ? void 0 : mm.name) !== (null === am || void 0 === am ? void 0 : am.name);
          (!mm || Xm || mm.amount < am.amount) && this.newSlots.delete(Qm), xm && mm && (Xm || mm.amount > am.amount) && this.newSlots.add(Qm)
        })), this.snapshot = Qm
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(mm) {
        return this.newSlots.has(mm)
      }
    }
    const Yy = (mm, xm, Qm) => ({
        button: xm,
        shiftKey: Qm,
        pageX: mm.clientX,
        pageY: mm.clientY,
        clientX: mm.clientX,
        clientY: mm.clientY,
        pointerType: "mouse"
      }),
      vy = mm => {
        const xm = (0, Om.useRef)(mm);
        xm.current = mm, (0, Om.useEffect)((() => {
          if (!mm.show) return;
          const Qm = (mm, Qm, am, Xm) => {
              const {
                getPointerDownForIdx: Om,
                getPointerUpForIdx: nm
              } = xm.current;
              Om(mm)(Yy(Qm, am, Xm)), nm(mm)(Yy(Qm, am, Xm))
            },
            am = {
              primary: (mm, xm) => {
                Qm(mm, xm, 0, !1)
              },
              secondary: (mm, xm) => {
                Qm(mm, xm, 2, !1)
              },
              quickMove: (mm, xm) => {
                Qm(mm, xm, 0, !0)
              },
              dropHeld: (mm, Qm) => {
                xm.current.getPointerDownForIdx(-1)(Yy(Qm, mm ? 0 : 2, !1))
              },
              dropSlot: (mm, Qm) => {
                xm.current.dropFromIdx(mm, Qm)
              },
              swapWithHotbar: (mm, Qm) => {
                xm.current.swapWithHotbar(mm, Qm)
              },
              cancel: () => {
                xm.current.removeDraggedInfoRef()
              },
              isHolding: () => !!xm.current.draggedInfoRef.current,
              hasItemAt: mm => {
                const {
                  draggedInfoRef: Qm,
                  specialItemRef: am
                } = xm.current;
                if (mm === zm) return !!am.current;
                const Xm = (0, Lm.h)(bm.gameBridge.latest("inventory"), mm);
                return !!Xm && ((mm, xm, Qm) => Hm(xm, Qm.map((xm => Rm(xm, mm)))))(mm, (0, Lm.b)(Xm), [Qm.current, am.current]).shown
              },
              hover: (mm, Qm) => {
                const {
                  moveFollowerTo: am,
                  getSetHovering: Xm
                } = xm.current;
                am(Qm.clientX, Qm.clientY), Xm(null !== mm && void 0 !== mm ? mm : void 0)(null !== mm, void 0, {
                  pageX: Qm.clientX,
                  pageY: Qm.clientY
                })
              },
              moveTo: mm => {
                xm.current.moveFollowerTo(mm.clientX, mm.clientY)
              },
              close: () => {
                xm.current.close()
              }
            };
          return (0, xc.h)(am)
        }), [mm.show])
      };

    function cy(mm, xm) {
      return !!mm.chest && !!(0, Lm.h)(mm, xm) && WK(mm, xm)
    }

    function Ky(mm, xm, Qm) {
      const am = mm.chest,
        Xm = (0, Lm.h)(mm, xm);
      if (!am || !Xm || !cy(mm, xm)) return null;
      if (Qm) {
        const [Qm, am] = (0, Lm.t)(mm, xm);
        return {
          kind: "push",
          slot: xm,
          start: Qm,
          end: am,
          amount: null === Xm.amount ? null : 1
        }
      }
      if (null === Xm.amount || Xm.amount >= Vc.g.maxItemStackSize || (0, bK.b)(am.type)) return null;
      const Om = mm.player.length,
        nm = xm < Om ? (gm = Om, (VK(Ym = am.numSlots) ? DK(Ym) : Array.from({
          length: Ym
        }, ((mm, xm) => xm))).reverse().map((mm => gm + mm))) : function(mm) {
          const xm = mm - AK.b.length,
            Qm = [];
          for (let am = 9; am >= 0; am--) Qm.push(am);
          for (let am = 10; am < xm; am++) Qm.push(am);
          return Qm
        }(Om);
      var gm, Ym;
      const cm = nm.find((xm => {
        const Qm = (0, Lm.h)(mm, xm);
        return null !== Qm && null !== Qm.amount && Qm.amount > 0 && GK(Qm, Xm)
      }));
      return void 0 === cm ? null : {
        kind: "pull",
        from: cm,
        to: xm
      }
    }
    class yy {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(mm, xm, Qm, am) {
        if (0 === mm) return 0;
        const Xm = mm > 0 ? 1 : -1;
        let Om = null;
        const nm = Math.abs(mm) >= 1;
        return 1 === xm && nm ? (this.notchLines = Math.min(this.notchLines, Math.abs(mm)), Om = Math.abs(mm) / this.notchLines) : 0 !== xm && 1 !== xm && nm ? Om = Math.abs(mm) : 0 === xm && Qm && Qm % 120 === 0 && Qm !== -3 * mm && (Om = Math.abs(Qm) / 120), null !== Om ? Xm * Math.min(10, Math.max(1, Math.round(Om))) : am - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = am, Xm)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function ey(mm) {
      return "push" === mm.kind ? null !== bm.gameBridge.send("quickMoveInventoryItem", {
        slot: mm.slot,
        start: mm.start,
        end: mm.end,
        amount: mm.amount
      }) : bm.gameBridge.send("moveInventoryItem", {
        from: mm.from,
        to: mm.to,
        amount: 1
      })
    }

    function Fy(mm) {
      let {
        show: xm,
        itemsMoveable: Qm,
        draggedInfoRef: am,
        specialItemRef: Xm
      } = mm;
      const nm = (0, Om.useRef)(null);
      (0, Om.useEffect)((() => {
        if (!xm || !Qm) return;
        nm.current ??= new yy;
        const mm = nm.current,
          Om = xm => {
            if (xm.shiftKey || xm.ctrlKey || xm.altKey || xm.metaKey || (0, fc.u)(xm)) return;
            const Qm = function(mm) {
              const xm = mm instanceof Element ? mm.closest("[data-inven-idx]") : null;
              return xm ? Number(xm.getAttribute("data-inven-idx")) : null
            }(xm.target);
            if (null === Qm || !cy(bm.gameBridge.latest("inventory"), Qm) || am.current || Xm.current) return void mm.reset();
            const Om = xm.deltaMode;
            if (0 === xm.deltaY) return;
            xm.preventDefault();
            const nm = xm.wheelDeltaY,
              gm = mm.take(xm.deltaY, Om, nm, xm.timeStamp);
            for (let mm = 0; mm < Math.abs(gm); mm++) {
              const mm = Ky(bm.gameBridge.latest("inventory"), Qm, gm > 0);
              if (!mm || !ey(mm)) break
            }
          };
        return window.addEventListener("wheel", Om, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", Om, {
            capture: !0
          })
        }
      }), [xm, Qm, am, Xm])
    }
    var by = Qm(39827),
      Vy = Qm(63),
      Dy = Qm(5470),
      uy = Qm(39832),
      Py = Qm(41957),
      ty = Qm(922),
      Jy = Qm(7114),
      Ay = Qm(39809);
    new URLSearchParams(window.location.search);
    const Zy = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var ky = Qm(42888);
    var oy = Qm(1595),
      Sy = Qm(42129);
    let Ty = 0;

    function ry(mm, xm) {
      (0, Om.useEffect)((() => mm ? function(mm) {
        const xm = performance.now(),
          Qm = (0, Py.i)();
        let am = !1;
        const Xm = () => {
            var Xm;
            if (am) return;
            am = !0, document.removeEventListener("visibilitychange", Om);
            const nm = Qm(),
              gm = performance.now() - xm;
            if (gm < 1e3 || Ty >= 10) return;
            Ty++;
            const Ym = gm / 1e3;
            (0, oy.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * Ym) / 10,
              draws: nm.draws,
              draws_per_s: Math.round(nm.draws / Ym * 10) / 10,
              draw_ms: 0 === nm.draws ? 0 : Math.round(nm.costMs / nm.draws * 100) / 100,
              draw_max_ms: Math.round(100 * nm.maxMs) / 100,
              main_ms_per_s: Math.round(nm.costMs / Ym * 10) / 10
            }, {
              mode: mm,
              backend: null !== (Xm = (0, Sy.F)()) && void 0 !== Xm ? Xm : "none",
              cost: "pass"
            })
          },
          Om = () => {
            "hidden" === document.visibilityState && Xm()
          };
        return document.addEventListener("visibilitychange", Om), Xm
      }(xm) : void 0), [mm, xm])
    }
    var dy = Qm(3796);
    const sy = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${bx.c}`,
      Gy = ".EffectInfosWrapper, .ChatIcons",
      fy = {
        height: 0,
        top: 0
      };

    function hy(mm) {
      let {
        show: xm
      } = mm;
      const Qm = (0, Om.useRef)(null),
        {
          isTouchScreen: am
        } = (0, tm.s)(["isTouchScreen"]),
        {
          height: Xm,
          top: nm
        } = function(mm, xm, Qm) {
          const [am, Xm] = (0, Om.useState)(fy), nm = (0, Om.useCallback)((mm => {
            (0, Vy.flushSync)((() => {
              Xm((xm => xm.height === mm.height && xm.top === mm.top ? xm : mm))
            }))
          }), []);
          return (0, Om.useLayoutEffect)((() => {
            var am;
            const Xm = null === (am = mm.current) || void 0 === am ? void 0 : am.parentElement,
              Om = null === Xm || void 0 === Xm ? void 0 : Xm.querySelector(".InvenBody"),
              gm = null === Xm || void 0 === Xm ? void 0 : Xm.closest(".EntireInventoryWrapper");
            if (!Xm || !(Om instanceof HTMLElement) || !(gm instanceof HTMLElement)) return;
            const Ym = () => {
              if ("column" === getComputedStyle(Om).flexDirection) return void nm(fy);
              const mm = Xm.getBoundingClientRect().left,
                xm = Om.getBoundingClientRect(),
                am = gm.getBoundingClientRect().left + (parseFloat(getComputedStyle(gm).paddingLeft) || 0),
                Ym = Qm ? function() {
                  const mm = document.querySelector(".InGameHeaderAndChat");
                  if (!(mm instanceof HTMLElement) || null === mm.querySelector(".Chat")) return null;
                  const xm = mm.getBoundingClientRect();
                  if (0 === xm.width) return null;
                  const Qm = parseFloat(getComputedStyle(mm).maxHeight),
                    am = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                    Xm = Number.isFinite(Qm) ? Qm : Math.min(22 * am, .4 * window.innerHeight);
                  return {
                    floor: xm.top + Xm,
                    right: xm.right
                  }
                }() : null,
                cm = Xm.getBoundingClientRect().top,
                Km = Qm => {
                  const am = mm - Ay.h - Qm * Jy.b,
                    Xm = null !== Ym && Ym.right > am ? Ym.floor : -1 / 0,
                    Om = Math.ceil(Math.max(xm.top + (xm.height - Qm * (1 - Ay.f)) / 2, Xm) - cm);
                  return {
                    top: Om,
                    height: Math.min(Qm, Math.floor((xm.bottom - cm - Om) / (1 - Ay.f)))
                  }
                },
                ym = (0, Ay.n)(mm - am, xm.height);
              if (0 === ym) return void nm(fy);
              const em = xm.top + (xm.height - ym * (1 - Ay.f)) / 2,
                Fm = null !== Ym && Ym.floor > em ? xm.bottom : em + ym * (1 - Ay.f);
              let bm = am;
              for (const Qm of document.querySelectorAll(sy)) {
                const xm = Qm.getBoundingClientRect();
                xm.width > 0 && xm.height > 0 && xm.left < mm && xm.top < Fm && xm.bottom > em && "visible" === getComputedStyle(Qm).visibility && (bm = Math.max(bm, xm.right))
              }
              const Vm = (0, Ay.n)(mm - bm, xm.height);
              let Dm = Km(Vm);
              if (null !== Ym) {
                const xm = Km(Math.min(Vm, Math.floor((mm - Ay.h - Ym.right) / Jy.b)));
                Dm = xm.height >= Dm.height ? xm : Dm
              }
              nm(Dm.height < Ay.i ? fy : Dm)
            };
            let cm = null;
            const Km = () => {
                cm ??= (0, ty.d)((() => {
                  cm = null, Ym()
                }), {
                  timeoutMs: 1e3
                })
              },
              ym = xm ? Ym : Km,
              em = new ResizeObserver(ym);
            em.observe(Xm), em.observe(Om), em.observe(gm);
            for (const mm of document.querySelectorAll(Gy)) em.observe(mm);
            const Fm = document.querySelector(".TopLeftElements");
            xm && Qm && null !== Fm && em.observe(Fm);
            const bm = new MutationObserver(ym),
              Vm = document.querySelector(".InGameUi");
            return null !== Vm && bm.observe(Vm, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              var mm;
              em.disconnect(), bm.disconnect(), null === (mm = cm) || void 0 === mm || mm()
            }
          }), [mm, xm, Qm, nm]), am
        }(Qm, xm, !am),
        Ym = Xm > 0,
        cm = xm && Ym,
        [Km, em] = (0, Om.useState)((() => (0, Ay.j)(Uy(bm.gameBridge.latest("inventory").player)))),
        {
          rig: Fm,
          warmed: Vm,
          wornNow: um
        } = function(mm, xm, Qm, am) {
          var Xm;
          const nm = (0, Om.useRef)(null),
            [gm, Ym] = (0, Om.useState)(!1),
            [cm, Km] = (0, Om.useState)(!1),
            ym = (0, Dm.h)(),
            {
              userContext: em
            } = (0, jX.d)(),
            Fm = (0, qm.h)("players", (mm => {
              var xm, Qm;
              const am = null === mm.localId ? null : null !== (xm = null === (Qm = mm.byId[mm.localId]) || void 0 === Qm ? void 0 : Qm.cosmetics) && void 0 !== xm ? xm : null;
              return null === am ? null : JSON.stringify(am)
            })),
            Vm = (0, Om.useMemo)((() => ({
              ...null === Fm ? em.getPlayerCosmetics() : JSON.parse(Fm),
              ...Zy.wear
            })), [Fm, em]),
            um = (0, Om.useRef)(Vm),
            Pm = (0, Om.useRef)(new Map),
            tm = (0, Om.useCallback)((() => {
              const mm = nm.current;
              if (null !== mm)
                for (const Qm of zv.n) {
                  var xm;
                  const am = null !== (xm = um.current[Qm]) && void 0 !== xm ? xm : (0, Dy.b)(Qm);
                  Pm.current.get(Qm) !== am && (Pm.current.set(Qm, am), mm.setCosmetic(Qm, am))
                }
            }), []);
          (0, Om.useEffect)((() => {
            if (!cm && Qm) {
              if (!xm) return ym.whenShown((() => function(mm) {
                let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ky.c,
                  am = 0,
                  Xm = 0;
                const Om = () => {
                  const nm = Qm();
                  null !== nm ? (Xm ||= performance.now() + 9e4, am = nm ? am + 1 : 0, am >= 4 || performance.now() >= Xm ? mm() : xm = setTimeout(Om, 500)) : 0 === Xm && mm()
                };
                return xm = setTimeout(Om, 6e3), () => {
                  clearTimeout(xm)
                }
              }((() => {
                Km(!0)
              }))));
              Km(!0)
            }
          }), [cm, Qm, xm, ym]), (0, Om.useEffect)((() => {
            const xm = mm.current;
            if (!cm || null === xm) return;
            const Qm = uy.f.openCharacter(xm, "player");
            nm.current = Qm, Qm.setStill(!0), Pm.current.clear(), tm(), Qm.setArmour(Uy(bm.gameBridge.latest("inventory").player));
            const am = (0, Py.s)();
            let Xm = !1;
            const Om = Qm.ready.then((() => {
              if (!Xm) return Promise.all(zv.n.map((mm => Qm.untilDrawn(mm))))
            })).then((() => {
              var mm;
              return Xm || null === (mm = Qm.untilShown) || void 0 === mm ? void 0 : mm.call(Qm)
            }));
            let gm;
            const Km = new Promise((mm => {
              gm = setTimeout(mm, 1e4)
            }));
            return Promise.race([Om, Km]).catch((mm => {
              console.warn("[inventory-character] the character couldn't draw", mm)
            })).finally((() => {
              am(), Xm || Ym(!0)
            })), () => {
              Xm = !0, clearTimeout(gm), am(), nm.current = null, Qm.close()
            }
          }), [cm, mm, tm]), (0, Om.useEffect)((() => {
            um.current = Vm;
            const mm = nm.current;
            if (null === mm) return;
            if (tm(), !xm) return void mm.setParked(gm);
            let Qm = requestAnimationFrame((() => {
              Qm = requestAnimationFrame((() => {
                mm.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(Qm)
            }
          }), [xm, gm, Vm, tm]);
          const Jm = null !== (Xm = Zy.fps) && void 0 !== Xm ? Xm : Ay.d,
            Am = "still" === Jm ? null : Jm,
            Zm = (0, Ay.p)(am, (0, Ay.r)(Vm), null === Am),
            km = "still" !== Zm;
          return (0, Om.useEffect)((() => {
            const mm = nm.current;
            if (!cm || null === mm || !km || null === Am) return;
            mm.setStill(!1);
            const Qm = xm && Am > 0 ? (0, Py.s)(Am, {
              costAware: Zy.costAware
            }) : void 0;
            return () => {
              null === Qm || void 0 === Qm || Qm(), mm.setStill(!0)
            }
          }), [cm, xm, km, Am]), ry(cm && xm, Zm), (0, Om.useEffect)((() => {
            const xm = mm.current;
            if (!cm || null === xm) return;
            const Qm = new ResizeObserver((mm => {
              let [xm] = mm;
              const {
                width: Qm,
                height: am
              } = xm.contentRect;
              var Xm;
              Qm > 0 && am > 0 && (null === (Xm = nm.current) || void 0 === Xm || Xm.resize(Qm, am))
            }));
            return Qm.observe(xm), () => {
              Qm.disconnect()
            }
          }), [cm, mm]), {
            rig: nm,
            warmed: gm,
            wornNow: Vm
          }
        }(Qm, cm, Ym, Km),
        Pm = cm && !Vm;
      (0, qm.c)("inventory", (mm => {
        var xm;
        let {
          player: Qm
        } = mm;
        const am = Uy(Qm);
        null === (xm = Fm.current) || void 0 === xm || xm.setArmour(am), em((0, Ay.j)(am))
      }));
      const Jm = Math.round(Xm * Jy.b);
      return (0, ym.jsx)("div", {
        ref: Qm,
        className: gm()("InventoryCharacter", {
          InventoryCharacterHidden: !cm,
          InventoryCharacterLoading: Pm
        }),
        style: {
          height: Xm,
          width: Jm,
          right: `calc(100% + ${Ay.h}px)`,
          top: nm
        },
        "aria-hidden": !0,
        children: Pm && (0, ym.jsx)(dy.f, {
          outfit: um
        })
      })
    }

    function Uy(mm) {
      var xm;
      return null !== (xm = function(mm) {
        const xm = Zy.armour;
        return null === xm ? null : Uint32Array.from(AK.b, (Qm => {
          const am = mm(`${xm.material} ${Qm}`);
          return void 0 === am ? 0 : am | xm.tier << 16
        }))
      }(bn.e)) && void 0 !== xm ? xm : (0, Ay.l)(mm, bn.e)
    }
    const Ny = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      wy = Ny || "beside" === vY.e.inventory_character_v1;
    const Iy = (0, Om.memo)((function(mm) {
      var xm;
      let {
        show: Qm,
        onOpen: am,
        onClose: Xm,
        variation: nm
      } = mm;
      const Ym = (0, Om.useRef)(null),
        Km = (0, Om.useRef)(null),
        {
          adsDue: em,
          showAds: Fm
        } = function(mm) {
          const [xm, Qm] = (0, Om.useState)(!0), [am, Xm] = (0, Om.useState)(!1), nm = (0, Om.useRef)(null), gm = (0, Om.useRef)(null), Ym = (0, Jm.j)("_shield"), cm = (0, Om.useRef)(null), Km = (0, Jm.j)("_health"), ym = (0, Om.useRef)(null);

          function em(mm) {
            const xm = Date.now() + mm;
            xm < gm.current || (Qm(!1), clearTimeout(nm.current), gm.current = xm, nm.current = setTimeout((() => {
              Qm(!0)
            }), mm))
          }
          return (0, Om.useEffect)((() => {
            em(gc);
            const mm = Oc.b.subscribe("requestingPlayVideoAd", (() => {
              em(gc)
            }));
            return () => {
              clearTimeout(nm.current), Oc.b.unsubscribe(mm)
            }
          }), []), (0, Om.useEffect)((() => {
            (cm.current > Ym || ym.current > Km) && em(6e4), cm.current = Ym, ym.current = Km
          }), [Ym, Km]), (0, Om.useEffect)((() => {
            let xm = null;
            return mm ? xm = setTimeout((() => {
              Xm(!0)
            }), 250) : Xm(!1), () => {
              clearTimeout(xm)
            }
          }), [mm]), {
            adsDue: xm,
            showAds: xm && am
          }
        }(Qm),
        {
          hideAds: Vm
        } = (0, tm.s)(["hideAds"]),
        {
          onFit: um,
          onFilled: Pm,
          waitsForCards: Am
        } = function(mm, xm) {
          const [Qm, am] = (0, Om.useState)(null), [Xm, nm] = (0, Om.useState)(!1), [gm, Ym] = (0, Om.useState)(yc), [cm, Km] = (0, Om.useState)("none"), ym = (0, Kc.q)(), em = (0, cc.d)("top"), Fm = null === Qm ? 1 / 0 : (window.innerWidth - Qm.width) / 2 - em.width / 2 * (0, rm.getRemInPx)(), bm = ym > Fm, Vm = Fm < 38 * (0, rm.getRemInPx)(), Dm = bm && "under" !== cm, um = xm && !Dm && null !== Qm;
          (0, Om.useLayoutEffect)((() => {
            if (!um) return;
            const mm = () => {
              yc = Xm, Ym(Xm)
            };
            if (Xm) return void mm();
            const xm = setTimeout(mm, Yc.d);
            return () => {
              clearTimeout(xm)
            }
          }), [um, Xm]);
          const Pm = mm && gm && null !== Qm;
          (0, Om.useLayoutEffect)((() => {
            0 === ym ? Km(Pm ? Vm ? "under" : "beside" : "none") : Pm && !bm && Km((mm => "none" === mm ? "beside" : mm))
          }), [ym, bm, Vm, Pm]);
          const tm = "none" !== cm;
          (0, Om.useLayoutEffect)((() => ((0, Kc.e)(tm), () => {
            (0, Kc.e)(!1)
          })), [tm]);
          const Jm = (0, vc.usePurchasesAllowed)(),
            Am = null !== Qm && tm ? `calc(${Qm.height}px + ${em.height+(Jm?1.6:0)}rem)` : null;
          return (0, sQ.b)("InventoryAdUnderToasts", null !== Am && "under" === cm), (0, Om.useLayoutEffect)((() => {
            if (null === Am) return;
            const mm = document.documentElement.style;
            return mm.setProperty("--inventory-ad-height", Am), () => {
              mm.removeProperty("--inventory-ad-height")
            }
          }), [Am]), {
            onFit: am,
            onFilled: nm,
            waitsForCards: Dm
          }
        }(Qm && em && !Vm, Qm && Fm && !Vm);
      (0, cm.h)(mc.c, null);
      const Zm = (0, mc.k)(),
        km = Zm.some((mm => mm.panel)),
        {
          userContext: om
        } = (0, jX.d)(),
        Sm = (0, qm.h)("inventory", (mm => {
          const xm = mm.chest;
          return null !== xm && (VK(xm.numSlots) || tK(xm, om.whamm))
        })),
        Tm = (0, by.e)(Qm),
        dm = (0, ac.b)(Qm && Tm),
        sm = (0, by.e)(Qm);
      (0, Om.useEffect)((() => {
        Qm && (Ny || (0, vY.n)("inventory_character_v1"))
      }), [Qm]);
      const [Gm, fm] = (0, Om.useState)([]), hm = (0, Om.useCallback)((mm => {
        fm((xm => xm.filter((xm => xm.id !== mm))))
      }), []), Um = (0, Om.useRef)(null), Nm = (0, Om.useRef)(0), wm = (0, Om.useCallback)((() => {
        Um.current && (Nm.current = Um.current.scrollTop), Xm()
      }), [Xm]), Im = (0, Mm.m)(), Em = (0, Jm.j)("inventoryItemsMoveable") && !Im, Bm = (0, Jm.j)("canCraft"), {
        clientEscMenuOptions: pm
      } = (0, tm.s)(["clientEscMenuOptions"]), lm = (0, Om.useRef)(null);
      lm.current || (lm.current = new gy(bm.gameBridge.latest("inventory").player));
      const Wm = lm.current,
        {
          draggedDomRef: jm,
          draggedInfoRef: Cm,
          specialItemRef: Rm,
          hoverInfoDomRef: Hm,
          longHoldSplitInfoRef: mx,
          currHoveredIdx: xx,
          currHoveredDisplayInfo: Qx,
          displayDraggedItemName: ax,
          forceRerenderIfVisible: Xx,
          dropFromHeld: Ox,
          removeDraggedInfoRef: nx,
          checkDraggedItemConsistencyWithInven: Yx,
          refreshDraggedAttributes: cx,
          swapSlots: Kx,
          getPointerDownForIdx: yx,
          getPointerUpForIdx: ex,
          getSetHovering: Fx,
          setCurrHoveredDisplayInfo: bx,
          moveFollowerTo: Vx
        } = ny({
          show: Qm,
          close: wm,
          canCraft: Bm,
          variation: nm,
          inventoryItemsMoveable: Em,
          setCraftFlyAnims: fm
        });
      (0, Om.useEffect)((() => {
        const mm = !Qm && null !== bm.gameBridge.latest("inventory").chest;
        if (mm && bm.gameBridge.send("closeChest", null), Qm || (Wm.clearMarks(), Fx(null)(!1)), mm) {
          Xc.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [Qm]), (0, qm.c)("chestToggled", (mm => {
        if (mm ? am() : Qm && wm(), mm) {
          Xc.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const Dx = (0, Dm.h)(),
        ux = (0, Om.useRef)(!1);
      (0, qm.c)("inventory", (mm => {
        let {
          player: xm
        } = mm;
        const am = (0, Mm.e)();
        var Xm, Om, nm;
        (am && !ux.current && Wm.clearMarks(), Wm.update(xm, !Qm && Dx.shown && !am && !ux.current), ux.current = am, Rm.current) && (Rm.current = (Om = Rm.current, nm = null !== (Xm = xm[Rm.current.idx]) && void 0 !== Xm ? Xm : null, EK(Om, nm) ? (Om.attributes = nm.attributes, null !== nm.amount && Om.amount > nm.amount && (Om.amount = nm.amount), Om) : null));
        cx(), null !== xx && Fx(xx)(!0), Xx()
      })), (0, Om.useEffect)((() => (bm.gameBridge.send("setInventoryOpen", Qm), () => {
        bm.gameBridge.send("setInventoryOpen", !1)
      })), [Qm]);
      const Px = (mm, xm) => {
        if (Im) return;
        if (mm === zm) return void(mm => {
          const xm = Rm.current;
          if (!xm || null === (0, Lm.h)(bm.gameBridge.latest("inventory"), xm.idx)) return;
          const Qm = mm ? Math.max(xm.amount, 1) : 1,
            am = xm.amount - Qm;
          if (!bm.gameBridge.send("removeInventoryItem", {
              slot: xm.idx,
              amount: Qm,
              drop: !0
            })) return;
          const Xm = Rm.current;
          Xm && (Xm.amount = Math.min(Xm.amount, am), Xm.amount <= 0 && (Rm.current = null)), Xx()
        })(xm);
        const Qm = bm.gameBridge.latest("inventory");
        if (null !== mm && !Em && (0, Lm.i)(Qm, mm)) return;
        const am = null === mm ? null : (0, Lm.h)(Qm, mm);
        if (null !== am) {
          var Xm, Om;
          const Qm = xm && null !== (Xm = am.amount) && void 0 !== Xm ? Xm : 1,
            nm = Cm.current;
          mm === (null === nm || void 0 === nm ? void 0 : nm.idx) ? (Ox(nm, Qm), Xx()) : bm.gameBridge.send("removeInventoryItem", {
            slot: mm,
            amount: Qm,
            drop: !0
          }), mm === (null === (Om = Rm.current) || void 0 === Om ? void 0 : Om.idx) && (Rm.current = null, Xx())
        }
      };
      (0, qm.c)("inventoryDropRequested", (mm => {
        Qm && xx !== zm && Px(xx, mm)
      }));
      const tx = (mm, xm) => {
        if (!Em) return;
        let Qm = xm;
        if (xm === zm) {
          if (!Rm.current) return;
          Qm = Rm.current.idx
        }
        const am = Kx(mm, Qm);
        if (am && Cm.current && (Cm.current.idx === Qm ? Cm.current.idx = mm : Cm.current.idx === mm && (Cm.current.idx = Qm)), am && xm === zm) {
          const mm = (0, Lm.h)(bm.gameBridge.latest("inventory"), Qm);
          Rm.current = mm ? {
            idx: Qm,
            name: mm.name,
            attributes: mm.attributes,
            amount: (0, Lm.b)(mm)
          } : null
        }
        Xx()
      };
      (0, qm.c)("numberKeyPressed", (mm => {
        null !== xx && Qm && tx(mm - 1, xx)
      })), (0, Om.useEffect)((() => {
        Qm || (Rm.current = null, nx(), bx(null))
      }), [Qm, nx, bx, Rm]), (0, Om.useEffect)((() => {
        Im && (Rm.current = null, nx())
      }), [Im, nx, Rm]);
      const Jx = Rm.current;
      (0, Om.useEffect)((() => {
        xx === zm && Fx(zm)(!0)
      }), [Jx, xx, Fx]);
      const Ax = () => {
        Yx(), cx(), Xx()
      };
      (0, qm.c)("chestRefreshed", Ax), (0, qm.c)("inventorySynced", Ax);
      const [Zx, kx] = (0, Om.useState)(new Map), ox = null !== (xm = Zx.get(nm)) && void 0 !== xm ? xm : null, Sx = (mm, xm) => {
        kx((Qm => {
          const am = Qm.get(mm);
          return am && am.name === xm.name && am.gY === xm.gY ? Qm : new Map(Qm).set(mm, xm)
        }))
      };
      (0, cm.d)("craftingRecipesEdited", (() => {
        Xx()
      })), (0, cm.d)(Ic.e, (mm => {
        let {
          variation: xm,
          itemName: Qm
        } = mm;
        Sx(xm, {
          name: Qm,
          gY: 0
        })
      }));
      const [Tx, rx] = (0, Om.useState)(null), [dx, sx] = (0, Om.useState)(null);
      (0, qm.c)("enchantingTableOpened", (mm => {
        let {
          position: xm,
          blockName: Qm
        } = mm;
        rx(xm), sx(Qm)
      }));
      const [Gx, fx] = (0, Om.useState)(""), [hx, Ux] = (0, Om.useState)(null);
      (0, Om.useEffect)((() => {
        Qm && Um.current && (Um.current.scrollTop = Nm.current)
      }), [Qm]);
      return Fy({
        show: Qm,
        itemsMoveable: Em,
        draggedInfoRef: Cm,
        specialItemRef: Rm
      }), vy({
        show: Qm,
        close: wm,
        draggedInfoRef: Cm,
        specialItemRef: Rm,
        getPointerDownForIdx: yx,
        getPointerUpForIdx: ex,
        getSetHovering: Fx,
        moveFollowerTo: Vx,
        removeDraggedInfoRef: nx,
        dropFromIdx: Px,
        swapWithHotbar: tx
      }), (0, Om.useEffect)((() => {
        wx({
          draggedInfo: Cm.current,
          specialItemInfo: Rm.current,
          setHovered: Fx,
          pointerDown: yx,
          pointerUp: ex,
          variation: Bm ? nm : void 0,
          craftFlyAnims: Gm
        })
      })), (0, Om.useEffect)((() => Ix), []), (0, ym.jsxs)(GX.c, {
        show: Qm,
        style: {
          touchAction: Qm ? "none" : void 0
        },
        children: [Cm.current && (0, ym.jsx)(ec, {
          draggedInfo: Cm.current,
          toAddRef: jm
        }), Cm.current && ax && (0, ym.jsx)(Fc, {
          className: "DraggedInvenItemName",
          displayInfo: Oy(Cm.current),
          domRef: null
        }), !Cm.current && Qx && (0, ym.jsx)(Fc, {
          displayInfo: Qx,
          domRef: Hm
        }), mx.current && Cm.current && (0, ym.jsx)(bc, {
          info: mx.current,
          draggedInfo: Cm.current
        }), Gm.map((mm => (0, ym.jsx)(vx, {
          anim: mm,
          onComplete: hm
        }, mm.id))), (0, ym.jsx)(oX.e, {
          show: Qm,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: wm,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: yx(-1),
          pointerUp: ex(-1),
          doGameplayStartStopOnShow: !0
        }), Tm && (0, ym.jsxs)("div", {
          ref: dm,
          className: "EntireInventoryWrapper",
          children: [(0, ym.jsx)("div", {
            ref: Ym,
            className: "InventoryAdOuter",
            children: (0, xO.m)() && (0, ym.jsx)(rX.b, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: Ym
              },
              verticalAlign: "start",
              showing: Qm && Fm && !Am,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none",
              onFit: um,
              onFilled: Pm
            })
          }), (0, ym.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, ym.jsxs)("div", {
              className: gm()("Inventory", {
                WithGameButtons: Zm.length > 0,
                WithPanelButtons: km,
                WideChestOpen: Sm
              }),
              children: [(0, ym.jsx)("div", {
                className: "InventoryFiller"
              }), (0, ym.jsx)(Qc, {
                show: Qm,
                buttons: Zm
              }), (0, ym.jsxs)("div", {
                className: "InvenBody",
                children: [(0, ym.jsx)(JK, {
                  variation: nm,
                  canCraft: Bm,
                  show: Qm,
                  creativeMounted: sm,
                  specialItemRef: Rm,
                  draggedInfo: Cm.current,
                  getSetHovering: Fx,
                  getPointerDownForIdx: yx,
                  getPointerUpForIdx: ex,
                  enchantingTablePosition: Tx,
                  enchantingTableBlockName: dx,
                  selectedCraftable: ox,
                  dispatchSelectedCraftable: mm => {
                    Sx(nm, mm)
                  },
                  creativeScrollDiv: Um,
                  creativeSearchVal: Gx,
                  setCreativeSearchVal: fx,
                  creativeCategory: hx,
                  setCreativeCategory: Ux,
                  onCraft: function(mm, xm) {
                    let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (Yx(), (mm || Qm.length > 0) && fm((xm => {
                        const am = [...xm],
                          Xm = xm.filter((mm => "ingredient" === mm.kind)).length;
                        for (const mm of Qm.slice(0, Math.max(0, 24 - Xm))) am.push({
                          id: gx(),
                          ...mm,
                          to: mm.to
                        });
                        return mm && am.push({
                          id: gx(),
                          ...mm,
                          to: (0, Lm.e)(mm.ZY)
                        }), am
                      })), null !== xm && Em) {
                      var am;
                      const mm = bm.gameBridge.latest("inventory");
                      (0, im.ib)(null === (am = (0, Lm.h)(mm, xm)) || void 0 === am ? void 0 : am.name) ? yx(xm)({
                        button: 0,
                        shiftKey: !0
                      }): Kx(xm, mm.selectedSlot)
                    }
                  }
                }), (0, ym.jsx)(rK, {
                  draggedInfo: Cm.current,
                  specialItemInfo: Rm.current,
                  craftFlyAnims: Gm,
                  getSetHovering: Fx,
                  getPointerDownForIdx: yx,
                  getPointerUpForIdx: ex,
                  variation: nm,
                  canCraft: Bm,
                  isNewSlot: mm => pm.showNewItemIndicator && Wm.isNew(mm)
                })]
              }), wy && (0, ym.jsx)(hy, {
                show: Qm && !Im
              })]
            }), (0, ym.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, ym.jsx)("div", {
                ref: Km,
                className: "InventoryAd",
                children: (0, ym.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var Ey = Qm(1910);
    const By = (0, Om.memo)((function(mm) {
      let {
        show: xm,
        onOpen: Qm,
        onClose: am
      } = mm;
      const Xm = (0, Om.useRef)(0),
        nm = () => (0, Ey.j)() && !(0, Ey.s)() && Xm.current <= 2;
      xm = nm() && xm;
      const gm = () => {
        Xm.current++, am()
      };
      (0, cm.d)("ctrlCrouchWithoutFullscreen", (() => {
        nm() && Qm()
      })), (0, cm.d)("displaymodeFullscreenChange", (mm => {
        xm && mm && gm()
      }));
      const Ym = "crazygames" === IX.siteUsed;
      return (0, ym.jsx)(oX.e, {
        close: gm,
        escDoesExit: !0,
        show: xm,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, ym.jsxs)(TX.e, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, ym.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), Ym && (0, ym.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, ym.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, ym.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!Ym && (0, ym.jsx)(dX.l, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, Ey.z)(), gm()
              },
              children: (0, ym.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, ym.jsx)(dX.T, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                gm()
              },
              children: (0, ym.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var py = Qm(3869),
      ly = Qm(3894),
      My = Qm(3364),
      iy = Qm(3947),
      Wy = Qm(3856),
      jy = Qm(3858);

    function qy(mm, xm) {
      return (0, iy.l)(!0, mm, xm) ? () => {
        !async function(mm) {
          await My.c.refresh();
          const {
            data: xm,
            failed: Qm
          } = My.c.getState();
          if (null === xm || Qm) return;
          const am = My.c.getExclusion(mm);
          if ("blocked" === am) return;
          const Xm = null === am;
          wa.NotificationProvider.showCustomPopup({
            body: xm => {
              const Qm = Qm => ({
                text: Wy.j[Qm].text,
                onClick: () => {
                  xm(), (0, jy.g)(Qm, mm, null)
                }
              });
              return (0, ym.jsx)(aY.j, {
                title: Xm ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: mm
                  }
                },
                secondary: Xm ? Qm("ignore") : void 0,
                confirm: Qm("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: xm
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(mm)
      } : null
    }
    Qm(3875);
    const zy = (0, Om.memo)((function(mm) {
      let {
        show: xm,
        onOpen: Qm,
        onClose: am
      } = mm;
      const [Xm, nm] = (0, Om.useState)(""), [gm, Ym] = (0, Om.useState)(""), [Km, em] = (0, Om.useState)(null), [Fm, Vm] = (0, Om.useState)(null), Dm = (0, qm.k)("hiddenPlayerNames"), um = {
        kind: "worldCodeLine",
        onSubmit: (mm, xm) => {
          am(), bm.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: Fm,
            policy: mm,
            details: xm
          })
        }
      }, Pm = {
        kind: "player",
        shownPlayerName: (0, RY.h)(Xm, Dm),
        onSubmit: (mm, xm) => {
          am(), (0, ly.e)({
            playerId: gm,
            playerName: Xm,
            chatMsgId: Fm,
            policyId: mm,
            details: xm,
            onAccepted: qy(Xm, Dm)
          })
        }
      };
      return (0, cm.d)("OpenReportMenu", (mm => {
        let {
          playerEId: xm,
          playerName: am,
          DK: Xm,
          serverChatMsgId: Om
        } = mm;
        Ym(xm), nm(am), em(Xm), Vm(Om), Qm()
      })), (0, ym.jsx)(oX.e, {
        show: xm,
        close: am,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, ym.jsx)(TX.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: xm && (0, ym.jsx)(py.d, {
            reported: null === gm ? um : Pm,
            chatMessage: Km,
            inGame: !0,
            onCancel: am
          })
        })
      })
    }));
    var Ly = Qm(3954),
      Cy = Qm(42389),
      Ry = Qm(5129),
      Hy = Qm(3872);
    const me = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      xe = (0, Om.memo)((function(mm) {
        var xm, Qm;
        let {
          show: am,
          onOpen: Xm,
          onClose: nm
        } = mm;
        const {
          t: gm
        } = (0, Zm.A)(), [Ym, Km] = (0, Om.useState)(null), [em, Fm] = (0, Om.useState)(0), [Vm, Dm] = (0, Om.useState)(null);
        (0, cm.d)("OpenDiscordReportBox", (mm => {
          let {
            playerId: xm,
            policyId: Qm
          } = mm;
          bm.gameBridge.send("requestDiscordReportKey", xm), Dm((0, Ly.b)(Qm)), Km(null), Fm(0), Xm()
        })), (0, cm.d)("setDiscordReportKey", Km);
        const um = am && null === Ym;
        (0, Om.useEffect)((() => {
          if (!um) return;
          const mm = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), Km({
              ya: null,
              ea: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(mm)
          }
        }), [um]);
        const Pm = null !== (xm = null === Ym || void 0 === Ym ? void 0 : Ym.ya) && void 0 !== xm ? xm : null,
          tm = null !== (Qm = null === Ym || void 0 === Ym ? void 0 : Ym.ea) && void 0 !== Qm ? Qm : null;
        return (0, ym.jsx)(oX.e, {
          show: am,
          close: nm,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, ym.jsx)(TX.e, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, ym.jsxs)(aY.j, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === tm ? "report:discordReportDescription" : void 0,
              confirm: null === tm ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(Cy.d, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === tm ? "general:cancel" : "general:ok",
                onClick: nm
              },
              padStartsOn: "cancel",
              children: [null !== tm && (0, ym.jsx)(Hy.c, {
                children: gm(me[tm])
              }), null === tm && (0, ym.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, ym.jsx)(TX.e, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== Pm && void 0 !== Pm ? Pm : gm("report:loadingReportKey")
                }), (0, ym.jsx)(dX.f, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    (0, Ry.i)(Pm).then((() => {
                      Fm(Date.now())
                    }), (mm => {
                      console.error("Failed to copy report key:", mm)
                    }))
                  },
                  disabled: Date.now() - em < 1e3 || !Pm,
                  children: Date.now() - em < 1e3 ? gm("general:copied") : gm("general:copy")
                })]
              }), null === tm && null !== Vm && (0, ym.jsx)(Hy.c, {
                children: gm(Vm.translationKey, Vm.params)
              })]
            })
          })
        })
      })),
      Qe = {
        "game:sandbox": {
          "customLobbyBlock:classicLobbySpawn": {
            blocks: ["Spawn Block (White)"],
            tooltip: "customLobbyBlock:classicLobbySpawnDescription"
          }
        },
        "game:bedwars": {
          "customLobbyBlock:bedwarsBeds": {
            blocks: ["Red Bed", "Blue Bed", "Lime Bed", "Yellow Bed", "Cyan Bed", "White Bed", "Pink Bed", "Gray Bed"],
            tooltip: "customLobbyBlock:bedwarsBedsDescription"
          },
          "customLobbyBlock:bedwarsChests": {
            blocks: ["Chest", "Moonstone Chest"],
            tooltip: "customLobbyBlock:bedwarsChestsDescription"
          },
          "customLobbyBlock:bedwarsTeamSpawns": {
            blocks: ["Spawn Block (Red)", "Spawn Block (Blue)", "Spawn Block (Lime)", "Spawn Block (Yellow)", "Spawn Block (Cyan)", "Spawn Block (White)", "Spawn Block (Pink)", "Spawn Block (Gray)"],
            tooltip: "customLobbyBlock:bedwarsTeamSpawnsDescription"
          },
          "customLobbyBlock:bedwarsShopkeeperSpawns": {
            blocks: ["Wizard Shop Spawn Block", "Trader Shop Spawn Block"],
            tooltip: "customLobbyBlock:bedwarsShopkeeperSpawnsDescription"
          },
          "customLobbyBlock:bedwarsGenerators": {
            blocks: ["Generator Spawn Block (Red)", "Generator Spawn Block (Blue)", "Generator Spawn Block (Lime)", "Generator Spawn Block (Yellow)", "Generator Spawn Block (Cyan)", "Generator Spawn Block (White)", "Generator Spawn Block (Pink)", "Generator Spawn Block (Gray)", "Generator Spawn Block (Diamond)", "Generator Spawn Block (Moonstone)", "Generator Spawn Block (Ore)"],
            tooltip: "customLobbyBlock:bedwarsGeneratorsDescription"
          }
        },
        "game:skyWars": {
          "customLobbyBlock:skywarsBlocks": {
            blocks: ["Spawn Block (White)", "Chest", "Moonstone Chest"],
            tooltip: "customLobbyBlock:skywarsBlocksDescription"
          }
        },
        "game:cubeWarfare": {
          "customLobbyBlock:cubeWarfareSpawns": {
            blocks: ["Spawn Block (White)"],
            tooltip: "customLobbyBlock:cubeWarfareSpawnsDescription"
          }
        },
        "game:bridge": {
          "customLobbyBlock:bridgeSpawns": {
            blocks: ["Spawn Block (Red)", "Spawn Block (Blue)"],
            tooltip: "customLobbyBlock:bridgeSpawnsDescription"
          },
          "customLobbyBlock:bridgeGoals": {
            blocks: ["Goal Block (Red)", "Goal Block (Blue)"],
            tooltip: "customLobbyBlock:bridgeGoalsDescription"
          }
        },
        "game:rocketSpleef": {
          "customLobbyBlock:rocketSpleefSpawns": {
            blocks: ["Spawn Block (White)", "Drop Location Block"],
            tooltip: "customLobbyBlock:rocketSpleefSpawnsDescription"
          }
        },
        "game:rocketObby": {
          "customLobbyBlock:rocketObbyBlocks": {
            blocks: ["Spawn Block (White)", "Checkpoint Block", "Finish Block", "Obby Death Block", "Obby Absorb Block", "Obby Absorb Death Block"],
            tooltip: "customLobbyBlock:rocketObbyBlocksDescription"
          }
        }
      },
      ae = (0, Om.memo)((function(mm) {
        let {
          show: xm,
          onOpen: Qm,
          onClose: am
        } = mm;
        const [Xm, nm] = (0, Om.useState)(null), gm = (0, Om.useRef)(0), Ym = (0, Om.useRef)(null), {
          t: Km
        } = (0, Zm.A)();
        (0, cm.d)("EditCustomLobbyBlock", (mm => {
          let {
            pos: xm
          } = mm;
          nm(xm), null !== xm && Qm(), Ym.current.scrollTo(0, gm.current)
        }));
        const em = mm => {
          bm.gameBridge.send("setCustomLobbyBlock", {
            pos: Xm,
            blockName: mm
          }), am()
        };
        return (0, ym.jsx)(oX.e, {
          className: "CustomLobbyBlockEditorOuter",
          close: am,
          escDoesExit: !0,
          show: xm,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, ym.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: Ym,
            onScroll: () => {
              gm.current = Ym.current.scrollTop
            },
            children: (0, ym.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(Qe).map((mm => {
                let [xm, Qm] = mm;
                return (0, ym.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, ym.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: Km(xm)
                  }), (0, ym.jsx)(TX.e, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(Qm).map((mm => {
                      let [xm, {
                        tooltip: Qm,
                        blocks: am
                      }] = mm;
                      return (0, ym.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, ym.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [Km(xm), (0, ym.jsx)(jY.c, {
                            hoverInfo: Km(Qm),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, ym.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: am.map((mm => (0, ym.jsx)(Xe, {
                            blockName: mm,
                            selectBlock: em
                          }, mm)))
                        })]
                      }, xm)
                    }))
                  })]
                }, xm)
              }))
            })
          })
        })
      })),
      Xe = (0, Om.memo)((function(mm) {
        var xm;
        let {
          blockName: Qm,
          selectBlock: am
        } = mm;
        const Xm = (0, bn.e)(Qm),
          Om = null !== (xm = void 0 === Xm ? void 0 : (0, Vn.displayNameOf)(Xm)) && void 0 !== xm ? xm : Qm,
          nm = void 0 === Xm ? void 0 : (0, Vn.descriptionOf)(Xm);
        return (0, ym.jsx)(jY.g, {
          tooltipInner: (0, ym.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, ym.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, ym.jsx)(Km.b, {
                text: Om
              })
            }), nm && (0, ym.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, ym.jsx)(Km.b, {
                text: nm
              })
            })]
          }),
          children: (0, ym.jsx)(TX.e, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            "data-click-sound": "on",
            onClick: () => am(Qm),
            children: (0, ym.jsx)(hm.d, {
              itemName: Qm,
              amount: 1
            })
          })
        }, Qm)
      }));
    var Oe = Qm(4784);

    function ne() {
      const mm = (0, qm.k)("itemInfo");
      return (0, Om.useMemo)((() => function(mm) {
        return {
          getDefaultItemStat(xm, Qm) {
            var am;
            const Xm = mm[xm];
            return "description" === Qm ? null === Xm || void 0 === Xm ? void 0 : Xm.description : null !== (am = null === Xm || void 0 === Xm ? void 0 : Xm.displayName) && void 0 !== am ? am : xm
          }
        }
      }(mm)), [mm])
    }
    const ge = (0, Om.memo)((function(mm) {
        var xm, Qm, am, Xm, nm, Ym, Km, em, Fm, bm, Vm, Dm, um, Pm, tm, Jm, Am, km, om, Sm, Tm, rm, dm;
        let {
          togglePointerLock: sm,
          show: Gm,
          onOpen: fm,
          onClose: Um
        } = mm;
        const {
          t: wm
        } = (0, Zm.A)(), Im = ne(), Bm = (0, Om.useRef)(null), pm = (0, Om.useRef)(Oe.b.MobHungerLevel.Hungry), lm = (0, Om.useRef)(null), Mm = (0, Em.d)(), im = (0, Om.useRef)(null), Wm = (0, Om.useRef)(null), jm = Bm.current;
        (0, Om.useEffect)((() => {
          if (!Gm) return;
          const mm = uy.f.openPet(im.current);
          return Wm.current = mm, () => {
            mm.close(), Wm.current = null
          }
        }), [Gm]), (0, Om.useEffect)((() => {
          Gm && jm && Wm.current.show(function(mm) {
            var xm;
            let {
              mobType: Qm,
              mobSettings: am
            } = mm;
            return {
              mobType: Qm,
              variation: null !== (xm = am.variation) && void 0 !== xm ? xm : "default",
              metaInfo: am.metaInfo,
              tamed: !(0, yx.F)(am.ownerDbId)
            }
          }(jm))
        }), [Gm, jm]), (0, pX.g)(Gm), (0, Om.useEffect)((() => {
          const mm = () => {
            var mm;
            const xm = (0, LX.v)(),
              Qm = null === (mm = Bm.current) || void 0 === mm ? void 0 : mm.mobSettings.petInfo.lastFedAt,
              am = Oe.b.getMobHungerLevel(Qm, xm);
            if (am !== pm.current && (pm.current = am, Mm()), lm.current) {
              const mm = Oe.b.getNextStateAt(Qm, xm);
              let am = Math.floor((mm - xm) / 1e3),
                Xm = "";
              if (am > 3600) {
                Xm += Math.floor(am / 60 / 60).toString().padStart(2, "0"), Xm += ":", am %= 3600
              }
              const Om = am % 60;
              Xm += Math.floor(am / 60).toString().padStart(2, "0"), Xm += ":", Xm += Om.toString().padStart(2, "0"), lm.current.textContent = Xm
            }
          };
          mm();
          const xm = setInterval(mm, 250);
          return () => {
            clearInterval(xm)
          }
        }), [jm, Mm]), (0, cm.d)("showPetUi", (mm => {
          let {
            mobType: xm,
            mobSettings: Qm
          } = mm;
          Bm.current = {
            mobType: xm,
            mobSettings: Qm
          }, Gm || fm()
        }));
        const qm = null === (xm = Bm.current) || void 0 === xm ? void 0 : xm.mobSettings.health,
          zm = null === (Qm = Bm.current) || void 0 === Qm ? void 0 : Qm.mobSettings.maxHealth,
          Lm = Oe.b.getFriendshipLevelInfo(null !== (am = null === (Xm = Bm.current) || void 0 === Xm ? void 0 : Xm.mobSettings.petInfo.friendshipPoints) && void 0 !== am ? am : 0);
        return (0, ym.jsx)(oX.e, {
          className: "PetUIOuter",
          close: Um,
          escDoesExit: !0,
          show: Gm,
          togglePointerLock: sm,
          forcePointerUnlock: Gm,
          globallyUniqueKey: "PetUI",
          children: (0, ym.jsx)("div", {
            className: "PetUI",
            children: (0, ym.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, ym.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, ym.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (nm = null === (Ym = Bm.current) || void 0 === Ym ? void 0 : Ym.mobSettings.name) && void 0 !== nm ? nm : "Your Pet"
                }), (0, ym.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: im
                })]
              }), (0, ym.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, yx.F)(null === (Km = Bm.current) || void 0 === Km ? void 0 : Km.mobSettings.petInfo.friendshipPoints) && (0, ym.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, ym.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: wm("mobAiPlugin:friendshipTitle")
                  }), (0, ym.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: Oe.b.getIconsFromFriendshipPoints(null !== (em = Bm.current.mobSettings.petInfo.friendshipPoints) && void 0 !== em ? em : 0).map(((mm, xm) => (0, ym.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, ym.jsx)(hm.d, {
                        itemName: mm,
                        amount: 1
                      })
                    }, xm)))
                  }), (0, ym.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, ym.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, ym.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${Lm.totalPointsForNextLevel>0?Math.max(Lm.pointsIntoCurrentLevel/Lm.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, ym.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: Oe.b.getFriendshipBarText(Lm)
                      })]
                    })
                  })]
                }), (0, ym.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, ym.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: wm("mobAiPlugin:hungerTitle")
                  }), (0, ym.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: Oe.b.hungerLevelIcons[pm.current].map(((mm, xm) => (0, ym.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, ym.jsx)(hm.d, {
                        itemName: mm,
                        amount: 1
                      })
                    }, xm)))
                  }), (0, ym.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [wm(Oe.b.hungerLevelTranslations[pm.current].translationKey), pm.current !== Oe.b.MobHungerLevel.Starving && !(0, yx.F)(null === (Fm = Bm.current) || void 0 === Fm ? void 0 : Fm.mobSettings.petInfo.lastFedAt) && (0, ym.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [wm("mobAiPlugin:nextFeedIn", {
                        state: wm(Oe.b.hungerLevelTranslations[pm.current + 1].translationKey)
                      }), ":", " ", (0, ym.jsx)("span", {
                        ref: lm
                      })]
                    })]
                  })]
                }), (0, ym.jsx)(jY.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, ym.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: wm("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, ym.jsxs)("div", {
                    className: gm()("PetUIQuickStatsItem", {
                      Disabled: (0, yx.F)(qm) || (0, yx.F)(zm)
                    }),
                    children: [(0, ym.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, ym.jsx)(hm.d, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, ym.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, yx.F)(qm) || (0, yx.F)(zm) ? "" : (0, ym.jsxs)(ym.Fragment, {
                        children: [Math.ceil(qm), (0, ym.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(zm)]
                        })]
                      })
                    })]
                  })
                }), (0, ym.jsx)(jY.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, ym.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: wm("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, ym.jsxs)("div", {
                    className: gm()("PetUIQuickStatsItem", {
                      Disabled: (0, yx.F)(null === (bm = Bm.current) || void 0 === bm ? void 0 : bm.mobSettings.attackDamage) || Bm.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, ym.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, ym.jsx)(hm.d, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, ym.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (Vm = Bm.current) || void 0 === Vm ? void 0 : Vm.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, ym.jsx)(jY.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, ym.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: wm("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, ym.jsxs)("div", {
                    className: gm()("PetUIQuickStatsItem", {
                      Disabled: (0, yx.F)(null === (Dm = Bm.current) || void 0 === Dm ? void 0 : Dm.mobSettings.secondaryAttackDamage) || Bm.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, ym.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, ym.jsx)(hm.d, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, ym.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (um = Bm.current) || void 0 === um ? void 0 : um.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, ym.jsx)(jY.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, ym.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: wm("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, ym.jsxs)("div", {
                    className: gm()("PetUIQuickStatsItem", {
                      Disabled: (0, yx.F)(null === (Pm = Bm.current) || void 0 === Pm ? void 0 : Pm.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, ym.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, ym.jsx)(hm.d, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, ym.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (tm = null === (Jm = Bm.current) || void 0 === Jm || null === (Am = Jm.mobSettings.baseRunningSpeed) || void 0 === Am ? void 0 : Am.toFixed(2)) && void 0 !== tm ? tm : ""
                    })]
                  })
                }), (0, ym.jsx)(jY.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, ym.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: wm("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, ym.jsxs)("div", {
                    className: gm()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (km = Bm.current) || void 0 === km ? void 0 : km.mobSettings.metaInfo)
                    }),
                    children: [(0, ym.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, ym.jsx)(hm.d, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, ym.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (om = Bm.current) || void 0 === om ? void 0 : om.mobSettings.metaInfo) ? (0, ym.jsx)(Nm.d, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, yx.F)(null === (Sm = Bm.current) || void 0 === Sm ? void 0 : Sm.mobSettings.tameInfo) && (0, ym.jsxs)(ym.Fragment, {
                  children: [(0, ym.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, ym.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, ym.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, ym.jsx)(ve, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: Oe.b.feedTextColours[Oe.b.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, ym.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, ym.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: Bm.current.mobSettings.petInfo.superlikedFoodKnown ? (0, ym.jsx)(Ye, {
                            food: Bm.current.mobSettings.petInfo.superlikedFood
                          }) : (0, ym.jsx)(ve, {
                            icon: "Question Mark",
                            displayName: {
                              translationKey: "mobAiPlugin:superlikedFoodUnknownTitle"
                            },
                            description: {
                              translationKey: "mobAiPlugin:superlikedFoodUnknownDescription"
                            }
                          })
                        })
                      })]
                    }), (0, ym.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, ym.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, ym.jsx)(ve, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: Oe.b.feedTextColours[Oe.b.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, ym.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (Tm = Bm.current.mobSettings.tameInfo.likedFoods) || void 0 === Tm ? void 0 : Tm.filter((mm => !Bm.current.mobSettings.petInfo.superlikedFoodKnown || mm !== Bm.current.mobSettings.petInfo.superlikedFood)).map((mm => (0, ym.jsx)(Ye, {
                          food: mm
                        }, mm)))
                      })]
                    }), (0, ym.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, ym.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, ym.jsx)(ve, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: Oe.b.feedTextColours[Oe.b.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, ym.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (rm = Bm.current.mobSettings.tameInfo.neutralFoods) || void 0 === rm ? void 0 : rm.map((mm => (0, ym.jsx)(Ye, {
                          food: mm
                        }, mm)))
                      })]
                    }), (0, ym.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, ym.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, ym.jsx)(ve, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: Oe.b.feedTextColours[Oe.b.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, ym.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (dm = Bm.current.mobSettings.tameInfo.dislikedFoods) || void 0 === dm ? void 0 : dm.map((mm => (0, ym.jsx)(Ye, {
                          food: mm
                        }, mm)))
                      })]
                    })]
                  }), Bm.current.mobSettings.tameInfo.levelUpBonuses && (0, ym.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: Oe.b.MAX_LEVEL + 1
                    }).map(((mm, xm) => {
                      const Qm = xm;
                      if (0 === Qm) return null;
                      const am = Bm.current.mobSettings.tameInfo.levelUpBonuses[Qm],
                        Xm = Oe.b.getBonusDisplayInfo(Im, Bm.current.mobSettings, Bm.current.mobType, am);
                      return (0, ym.jsxs)("div", {
                        className: gm()("PetUIFeedDropContainer", {
                          Selected: Qm === Oe.b.getFriendshipLevelInfo(Bm.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, ym.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: Qm
                          }).map(((mm, xm) => (0, ym.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, ym.jsx)(hm.d, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${Qm}-${xm}`)))
                        }), (0, ym.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: Xm && (0, ym.jsx)(ve, {
                            icon: Xm.icon,
                            displayName: Xm.displayName,
                            description: Xm.description
                          })
                        })]
                      }, Qm)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      Ye = (0, Om.memo)((function(mm) {
        let {
          food: xm,
          includeDescription: Qm = !1
        } = mm;
        const am = ne(),
          Xm = am.getDefaultItemStat(xm, "displayName"),
          Om = am.getDefaultItemStat(xm, "description");
        return (0, ym.jsx)(ve, {
          icon: xm,
          displayName: Xm,
          description: Qm ? Om : null
        })
      })),
      ve = (0, Om.memo)((function(mm) {
        let {
          icon: xm,
          displayName: Qm,
          description: am,
          tintColor: Xm,
          className: Om = "PetUIFoodItem"
        } = mm;
        return (0, ym.jsx)(jY.g, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, ym.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, ym.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, ym.jsx)(Km.b, {
                text: Qm
              })
            }), am && (0, ym.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, ym.jsx)(Km.b, {
                text: am
              })
            })]
          }),
          children: (0, ym.jsx)("div", {
            className: Om,
            children: (0, ym.jsx)(hm.d, {
              itemName: xm,
              amount: 1,
              tintColor: Xm
            })
          })
        })
      }));
    var ce = Qm(42896);

    function Ke(mm) {
      return "inventory" === mm
    }

    function ye(mm) {
      return () => {
        cx.d.toggleDialog(mm)
      }
    }

    function ee() {
      cx.d.closeDialog()
    }
    const Fe = {
        cantCrouchIfNotFullscreen: ye("cantCrouchIfNotFullscreen"),
        makeReport: ye("makeReport"),
        makeDiscordReport: ye("makeDiscordReport"),
        editBook: ye("editBook"),
        editNameTag: ye("editNameTag"),
        inventory: () => {
          if (!bm.gameBridge.latest("localPlayerAlive")) return void bm.gameBridge.send("closeChest", null);
          const mm = cx.d.topDialog();
          "inventory" === (null === mm || void 0 === mm ? void 0 : mm.menu) && null === mm.opt || cx.d.toggleDialog("inventory")
        },
        writeOnBoard: ye("writeOnBoard"),
        codeEditor: ye("codeEditor"),
        customLobbyBlockEditor: ye("customLobbyBlockEditor"),
        ironChestPasskeyInput: ye("ironChestPasskeyInput"),
        petUi: ye("petUi")
      },
      be = (0, Om.memo)((function() {
        var mm, xm;
        const Qm = (0, cx.r)(),
          am = null !== (mm = null === Qm || void 0 === Qm ? void 0 : Qm.menu) && void 0 !== mm ? mm : null,
          Xm = null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.opt) && void 0 !== xm ? xm : null,
          nm = (0, qm.k)("fullInventory"),
          gm = (0, Dm.h)();
        return (0, Om.useEffect)((() => gm.whenShown((() => cx.d.registerDialogGate((mm => ! function(mm, xm) {
          return mm && "ironChestPasskeyInput" === xm
        }(!bm.gameBridge.latest("localPlayerAlive"), mm)))))), [gm]), (0, cm.d)("appManagerUpdated|menuStack", (mm => {
          const xm = (0, Kx.J)(mm);
          null !== xm && (0, na.D)(na.f, {
            keepsMovement: Ke(xm.menu)
          })
        })), (0, Om.useEffect)((() => {
          null === am && (0, na.B)(na.f)
        }), [am]), (0, qm.c)("localPlayerAliveSet", (mm => {
          mm || function() {
            (0, rx.n)();
            const mm = cx.d.topDialog();
            null !== mm && dx.has(mm.menu) && cx.d.closeDialog()
          }()
        })), (0, ym.jsxs)(ym.Fragment, {
          children: [(0, ym.jsx)(tX.f, {
            show: "clientGame" === am
          }), (0, ym.jsx)(By, {
            show: "cantCrouchIfNotFullscreen" === am,
            onOpen: Fe.cantCrouchIfNotFullscreen,
            onClose: ee
          }), (0, ym.jsx)(zy, {
            show: "makeReport" === am,
            onOpen: Fe.makeReport,
            onClose: ee
          }), (0, ym.jsx)(xe, {
            show: "makeDiscordReport" === am,
            onOpen: Fe.makeDiscordReport,
            onClose: ee
          }), (0, ym.jsx)(Hv, {
            show: "editBook" === am,
            onOpen: Fe.editBook,
            onClose: ee
          }), (0, ym.jsx)(qv, {
            show: "editNameTag" === am,
            onOpen: Fe.editNameTag,
            onClose: ee
          }), nm && (0, ym.jsx)(Iy, {
            show: "inventory" === am,
            onOpen: Fe.inventory,
            onClose: ee,
            variation: "inventory" === am ? Xm : null
          }), (0, ym.jsx)(Zv, {
            show: "inviteLink" === am,
            onClose: ee,
            option: "inviteLink" === am ? Xm : null
          }), (0, ym.jsx)(IY, {
            show: "retentionFeatures" === am,
            onClose: ee
          }), (0, ym.jsx)(jv, {
            show: "writeOnBoard" === am,
            onOpen: Fe.writeOnBoard,
            onClose: ee
          }), (0, ym.jsx)(ce.CodeEditor, {
            show: "codeEditor" === am,
            onOpen: Fe.codeEditor,
            onClose: ee,
            isLobbyCode: !1
          }), (0, ym.jsx)(ae, {
            show: "customLobbyBlockEditor" === am,
            onOpen: Fe.customLobbyBlockEditor,
            onClose: ee
          }), (0, ym.jsx)(Dc, {
            show: "ironChestPasskeyInput" === am,
            onOpen: Fe.ironChestPasskeyInput,
            onClose: ee
          }), (0, ym.jsx)(ge, {
            togglePointerLock: !0,
            show: "petUi" === am,
            onOpen: Fe.petUi,
            onClose: ee
          })]
        })
      }));
    var Ve = Qm(7202),
      De = Qm(6418);
    var ue = Qm(6446);

    function Pe(mm, xm) {
      (0, Om.useLayoutEffect)((() => {
        let xm, Qm;
        const am = requestAnimationFrame((() => {
          Qm = setTimeout((() => {
            Qm = void 0;
            const am = mm();
            xm = "function" === typeof am ? am : void 0
          }), 0)
        }));
        return () => {
          var mm;
          cancelAnimationFrame(am), clearTimeout(Qm), null === (mm = xm) || void 0 === mm || mm()
        }
      }), xm)
    }

    function te(mm, xm) {
      const Qm = Math.max(1, Math.round(mm));
      return {
        width: Math.max(1, Math.round(Qm * xm)),
        height: Qm,
        fontSizePx: Qm
      }
    }
    const Je = [5, 5, 5],
      Ae = [5, 4, 5],
      Ze = [7, 4, 4, 4],
      ke = [6, 3.5, 3.5, 3.5];

    function oe(mm) {
      return mm.reduce(((mm, xm) => mm + xm), 0)
    }

    function Se(mm, xm, Qm, am, Xm) {
      const Om = mm.getContext("2d");
      if (!Om) return null;
      const nm = xm.color,
        gm = xm.fontWeight,
        Ym = xm.fontFamily;
      let cm = te(parseFloat(xm.fontSize) * (window.devicePixelRatio || 1), Qm);
      const Km = () => {
        mm.width = cm.width, mm.height = cm.height, Om.fillStyle = nm, Om.textAlign = "center", Om.textBaseline = "middle", Om.font = `${gm} ${cm.fontSizePx}px ${Ym}`, am && (Om.strokeStyle = "black", Om.lineWidth = cm.fontSizePx / 6, Om.lineJoin = "round")
      };
      Km();
      const ym = function(mm, xm) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const Qm = new ResizeObserver((mm => {
            var Qm, am;
            const Xm = mm[mm.length - 1],
              Om = null === (Qm = Xm.devicePixelContentBoxSize) || void 0 === Qm || null === (am = Qm[0]) || void 0 === am ? void 0 : am.blockSize,
              nm = null !== Om && void 0 !== Om ? Om : Xm.contentRect.height * (window.devicePixelRatio || 1);
            nm > 0 && xm(nm)
          })),
          am = () => {
            try {
              Qm.observe(mm, {
                box: "device-pixel-content-box"
              })
            } catch {
              Qm.observe(mm)
            }
          };
        am();
        let Xm = null;
        const Om = () => {
            nm(), Qm.unobserve(mm), am()
          },
          nm = () => {
            var mm, xm;
            null === (mm = Xm) || void 0 === mm || mm.removeEventListener("change", Om), Xm = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (xm = Xm) || void 0 === xm || xm.addEventListener("change", Om)
          };
        return nm(), () => {
          var mm;
          Qm.disconnect(), null === (mm = Xm) || void 0 === mm || mm.removeEventListener("change", Om)
        }
      }(mm, (mm => {
        const xm = te(mm, Qm);
        xm.width === cm.width && xm.height === cm.height && xm.fontSizePx === cm.fontSizePx || (cm = xm, Km(), Xm())
      }));
      return {
        ctx: Om,
        reset: Km,
        fontSizePx: () => cm.fontSizePx,
        stop: ym
      }
    }

    function Te(mm) {
      var xm;
      null === (xm = mm.current) || void 0 === xm || xm.call(mm), mm.current = null
    }
    const re = (0, Om.memo)((function(mm) {
      let {
        show: xm,
        asText: Qm,
        outlined: am = !1
      } = mm;
      const Xm = (0, Om.useRef)(null),
        nm = (0, Om.useRef)(null),
        gm = (0, Om.useRef)(null),
        Ym = (0, Om.useRef)(null),
        cm = (0, Om.useRef)(null);
      (0, Om.useEffect)((() => () => {
        Te(cm)
      }), []);
      const Km = (0, Dm.h)();
      return (0, Om.useEffect)((() => Km.whenShown((() => {
        let mm = 0,
          xm = 0,
          Qm = performance.now(),
          am = 0;
        const Xm = (0, yg.lb)((() => {
          var Xm, Om, nm;
          mm++, xm++;
          const cm = performance.now();
          if (cm - Qm < 1e3) return;
          const Km = Math.round(mm / (cm - Qm) * 1e3);
          if (gm.current = Km, null === (Xm = Ym.current) || void 0 === Xm || Xm.call(Ym, Km), mm = 0, Qm = cm, Km >= 55) return void(am = 0);
          if (am += 1, am < 15) return;
          const ym = null !== (Om = Am.f.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== Om ? Om : 0,
            [em, Vm] = hX.d.get("minChunkAddDist");
          if (function(mm, xm) {
              const Qm = bm.gameBridge.lookup("ZJ", null);
              return null !== Qm && (Qm.horizontal > mm || Qm.vertical > xm)
            }(em, Vm) && (null !== (nm = Am.f.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== nm ? nm : 0) + 432e5 < Date.now() && ym < 3) {
            Am.f.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            wa.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((mm => {
              "notificationTornDown" !== mm && (mm ? (bm.gameBridge.send("setChunkAddDistance", {
                horizontal: em,
                vertical: Vm
              }), Am.f.setItem("chunkHorizAddDist", em), Am.f.setItem("chunkVertAddDist", Vm), Fm.k.LK("updatedChunkLoadDist"), Am.f.setItem("decreaseLoadDistPromptDeniedCount", 0)) : Am.f.setItem("decreaseLoadDistPromptDeniedCount", ym + 1))
            }))
          }
        }));
        let Om = performance.now();
        xm = 0;
        let nm = !document.hidden,
          cm = !1;

        function Km() {
          const mm = performance.now() - Om,
            Qm = 1e3 * xm / mm;
          nm && !cm && De.c.setFps(Qm, Om), xm = 0, Om = performance.now()
        }
        let ym = setInterval(Km, ue.e);

        function em() {
          xm = 0, Om = performance.now(), clearInterval(ym), ym = setInterval(Km, ue.e)
        }

        function Vm() {
          const mm = nm;
          nm = !document.hidden, !mm && nm && em()
        }
        document.addEventListener("visibilitychange", Vm);
        const Dm = (0, Fm.n)(fX.E, (mm => {
          const xm = cm;
          cm = (0, fX.L)(mm), xm && !cm && em()
        }));
        return () => {
          Xm(), document.removeEventListener("visibilitychange", Vm), Dm(), clearInterval(ym)
        }
      }))), [Km]), Pe((() => {
        if (Qm) {
          Te(cm);
          const mm = document.createTextNode("");
          nm.current.appendChild(mm);
          const xm = function(mm) {
            return xm => {
              const Qm = xm.toString();
              mm.data !== Qm && (mm.data = Qm)
            }
          }(mm);
          return Ym.current = xm, null !== gm.current && xm(gm.current), () => {
            mm.remove(), Ym.current = null
          }
        }
        if (!xm || Ym.current) return;
        const mm = Xm.current,
          Om = window.getComputedStyle(mm.parentElement),
          Km = Se(mm, Om, 3, am, (() => {
            var mm;
            null !== gm.current && (null === (mm = Ym.current) || void 0 === mm || mm.call(Ym, gm.current))
          }));
        if (!Km) return;
        Te(cm), cm.current = Km.stop;
        const {
          ctx: ym,
          reset: em
        } = Km, Fm = (0, nQ.isWebKit)(), bm = xm => {
          Fm ? em() : ym.clearRect(0, 0, mm.width, mm.height), am && ym.strokeText(xm.toString(), mm.width / 2, mm.height / 2), ym.fillText(xm.toString(), mm.width / 2, mm.height / 2)
        };
        Fm || mm.addEventListener("contextrestored", (() => {
          em(), null !== gm.current && bm(gm.current)
        })), Ym.current = bm, null !== gm.current && bm(gm.current)
      }), [xm, Qm, am]), (0, ym.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: xm ? "flex" : "none"
        },
        children: [(0, ym.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), Qm && (0, ym.jsx)("span", {
          className: "FpsText",
          ref: nm
        }), !Qm && (0, ym.jsx)("canvas", {
          className: "FpsCanvas",
          ref: Xm,
          width: 48,
          height: 16
        })]
      })
    }));

    function de(mm) {
      return Math.sign(mm) * Math.round(100 * Math.abs(mm))
    }

    function se(mm) {
      let {
        getCoordinates: xm,
        showChunkCoords: Qm,
        columns: am,
        outlined: Xm
      } = mm;
      const nm = (0, Om.useRef)(null);
      return Pe((() => {
        const mm = nm.current,
          Om = window.getComputedStyle(mm.parentElement);
        let gm = !0,
          Ym = null;
        const cm = Se(mm, Om, oe(am), Xm, (() => {
          var mm;
          gm = !0, null === (mm = Ym) || void 0 === mm || mm()
        }));
        if (!cm) return;
        const {
          ctx: Km,
          reset: ym
        } = cm;
        let em = 0,
          Fm = 0,
          Vm = 0,
          Dm = 0,
          um = 0,
          Pm = 0;
        const tm = () => {
          gm = !0
        };
        document.fonts.load(Km.font).then(tm, tm);
        const Jm = () => {
          ym(), tm()
        };
        mm.addEventListener("contextrestored", Jm);
        const Am = (0, nQ.isWebKit)();
        let Zm = performance.now();
        const km = () => {
          var Om, nm, Ym, Jm, km, om;
          const Sm = performance.now();
          Am && Sm - Zm >= 1e3 && (Zm = Sm, ym(), tm());
          const [Tm, rm, dm] = xm(), sm = de(Tm), Gm = de(rm), fm = de(dm);
          let hm = null;
          if (Qm) {
            const mm = bm.gameBridge.lookup("localPos", null);
            hm = (0, yx.P)(mm[0], mm[1], mm[2])
          }
          const Um = null !== (Om = null === (nm = hm) || void 0 === nm ? void 0 : nm[0]) && void 0 !== Om ? Om : 0,
            Nm = null !== (Ym = null === (Jm = hm) || void 0 === Jm ? void 0 : Jm[1]) && void 0 !== Ym ? Ym : 0,
            wm = null !== (km = null === (om = hm) || void 0 === om ? void 0 : om[2]) && void 0 !== km ? km : 0;
          if (!gm && sm === em && Gm === Fm && fm === Vm && Um === Dm && Nm === um && wm === Pm) return;
          gm = !1, em = sm, Fm = Gm, Vm = fm, Dm = Um, um = Nm, Pm = wm;
          const Im = [(sm / 100).toFixed(2), (Gm / 100).toFixed(2), (fm / 100).toFixed(2)];
          hm && Im.unshift(`${Um} ${Nm} ${wm}`), Km.clearRect(0, 0, mm.width, mm.height);
          const Em = mm.height / 2;
          let Bm = 0;
          const pm = cm.fontSizePx();
          for (let mm = 0; mm < Im.length; mm++) {
            const xm = pm * am[mm];
            Xm && Km.strokeText(Im[mm], Bm + xm / 2, Em, xm), Km.fillText(Im[mm], Bm + xm / 2, Em, xm), Bm += xm
          }
        };
        Ym = km;
        const om = (0, yg.qb)(km);
        return () => {
          om(), cm.stop(), mm.removeEventListener("contextrestored", Jm)
        }
      }), [xm, Qm, am, Xm]), (0, ym.jsx)("div", {
        className: "CoordinateUI",
        children: (0, ym.jsx)("canvas", {
          ref: nm,
          className: "CoordinateCanvas",
          width: 16 * oe(am),
          height: 16
        })
      })
    }
    const Ge = (0, Om.memo)((function(mm) {
        let {
          outlined: xm = !1
        } = mm;
        const Qm = (0, Om.useCallback)((() => {
          const mm = bm.gameBridge.lookup("localPos", null);
          return [mm[0], mm[1], mm[2]]
        }), []);
        return (0, ym.jsx)(se, {
          getCoordinates: Qm,
          showChunkCoords: !1,
          columns: xm ? Ae : Je,
          outlined: xm
        })
      })),
      fe = (0, Om.memo)((function(mm) {
        let {
          outlined: xm = !1
        } = mm;
        const Qm = (0, Om.useCallback)((() => {
          const mm = bm.gameBridge.lookup("localPos", null),
            xm = Vc.g.vy;
          let Qm = mm[0] % xm,
            am = mm[1] % xm,
            Xm = mm[2] % xm;
          return Qm < 0 && (Qm += xm), am < 0 && (am += xm), Xm < 0 && (Xm += xm), [Qm, am, Xm]
        }), []);
        return (0, ym.jsx)(se, {
          getCoordinates: Qm,
          showChunkCoords: !0,
          columns: xm ? ke : Ze,
          outlined: xm
        })
      }));
    var he = Qm(2957),
      Ue = Qm(1940);
    const Ne = (0, Om.memo)((function() {
      const mm = (0, Jm.g)("maxAuraLevel");
      return 0 === mm ? null : (0, ym.jsx)(we, {
        maxLevel: mm
      })
    }));

    function we(mm) {
      let {
        maxLevel: xm
      } = mm;
      const Qm = (0, Jm.g)("auraPerLevel"),
        am = (0, Om.useRef)(Qm);
      am.current = Qm;
      const [Xm, nm] = (0, Om.useState)((() => {
        var mm;
        return null !== (mm = bm.gameBridge.latest("aura")) && void 0 !== mm ? mm : void 0
      })), [gm, Ym] = (0, Om.useState)((() => Jc(Xm, Qm, xm))), [cm, Km] = (0, Om.useReducer)((mm => mm + 1), 0), em = (0, Om.useRef)(null), Fm = (0, Om.useRef)([]), Vm = (0, Om.useRef)({
        width: 0,
        level: 0
      }), Dm = (0, Om.useRef)(null), um = (0, Om.useRef)(null), Pm = (0, Om.useRef)(!1);

      function tm() {
        clearTimeout(um.current), clearTimeout(Dm.current), um.current = null, Dm.current = null, Fm.current = [], Vm.current = {
          width: 0,
          level: 0
        }, Pm.current = !0, nm(void 0), Ym(0)
      }

      function Am(mm) {
        um.current && clearTimeout(um.current), um.current = setTimeout((() => {
          const Qm = Pm.current ? void 0 : Xm;
          Pm.current = !1;
          const Om = am.current,
            gm = tc(mm, Om);
          if (null === gm) return um.current = null, void nm(mm);
          const Ym = Math.floor(Qm / Om),
            cm = Jc(mm, Om, xm);
          mm > Qm && Xc.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), gm > Ym ? (gm % 5 === 0 && Xc.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), Km(), Fm.current.push({
            width: 100,
            level: Ym
          })) : gm < Ym && Fm.current.push({
            width: 0,
            level: Ym
          }), mm === Qm && gm === Ym || Fm.current.push({
            width: cm,
            level: gm
          }), nm(mm), km()
        }), 50)
      }(0, Om.useEffect)((() => () => {
        om(), clearTimeout(um.current), um.current = null
      }), []), (0, qm.c)("aura", (mm => {
        null !== mm ? Am(mm) : tm()
      }));
      const Zm = (0, Om.useRef)(Am);

      function km() {
        if (null !== Dm.current) return;
        if (0 === Fm.current.length) return;
        const {
          width: mm,
          level: xm
        } = Fm.current.shift();
        let Qm;
        if (xm !== Vm.current.level && xm > Vm.current.level !== mm > Vm.current.width) {
          const am = xm > Vm.current.level;
          Qm = am ? mm : 100 - mm, em.current.style.transition = "none", em.current.style.width = am ? "0%" : "100%", em.current.offsetWidth
        } else Qm = Math.abs(mm - Vm.current.width);
        const am = 100 * Qm / 20;
        em.current.style.transition = `width ${am}ms linear`, Ym(mm), Vm.current = {
          width: mm,
          level: xm
        }, Fm.current.length > 0 && (Dm.current = setTimeout((() => {
          Dm.current = null, km()
        }), am))
      }

      function om() {
        clearTimeout(Dm.current), Dm.current = null, Fm.current = []
      }
      Zm.current = Am, (0, Om.useEffect)((() => (0, vn.o)((() => {
        tm();
        const mm = bm.gameBridge.latest("aura");
        null !== mm && Zm.current(mm)
      }))), []);
      const Sm = tc(Xm, Qm),
        rm = null !== Sm;
      return (0, Om.useLayoutEffect)((() => {
        if (om(), !rm) return;
        const mm = Jc(Xm, Qm, xm);
        Vm.current = {
          width: mm,
          level: Sm
        }, Ym(mm)
      }), [rm]), (0, Tm.h)(), rm ? (0, ym.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, ym.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, ym.jsx)(Ue.d, {
            showSignal: cm,
            particleElement: (0, ym.jsx)("img", {
              src: (0, Iv.e)("glint"),
              alt: ""
            })
          }), (0, ym.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, Iv.e)("glint"),
            alt: "aura"
          }), (0, ym.jsx)("div", {
            className: "AuraBarLabelText",
            children: Sm
          })]
        }), (0, ym.jsx)(TX.e, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, ym.jsx)("div", {
            ref: em,
            className: "AuraBarBackground",
            style: {
              width: `${gm}%`
            }
          })
        })]
      }) : null
    }
    var Ie = Qm(6193);

    function Ee(mm) {
      mm.timed && (mm.endedAnimation = mm.timed.animation, mm.timed = null)
    }
    const Be = (0, Om.memo)((function() {
      const mm = (0, Om.useRef)(null),
        xm = (0, Om.useRef)(null),
        Qm = (0, Om.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, cm.d)("middleScreenBarInitiate", (mm => {
        var am;
        let {
          duration: Xm,
          Om: Om,
          horizBarRemOffset: nm
        } = mm;
        const gm = Qm.current;
        Ee(gm);
        const Ym = xm.current;
        if (!(Xm >= 0) || !Ym) return;
        null === (am = gm.endedAnimation) || void 0 === am || am.cancel(), gm.endedAnimation = null;
        const cm = Ym.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: Xm,
          fill: "forwards"
        });
        gm.timed = {
          Om: Om,
          horizBarRemOffset: nm,
          animation: cm
        }
      })), (0, cm.d)("middleScreenBarRemove", (() => {
        Ee(Qm.current)
      })), (0, Om.useEffect)((() => {
        const am = Qm.current;
        let Xm = Number.NaN,
          Om = Number.NaN,
          nm = Number.NaN;
        return (0, yg.ib)((() => {
          var Qm, gm, Ym, cm;
          const Km = mm.current,
            ym = xm.current;
          if (!Km || !ym) return;
          null !== (Qm = am.timed) && void 0 !== Qm && Qm.Om && "finished" === am.timed.animation.playState && Ee(am), null === (gm = am.endedAnimation) || void 0 === gm || gm.cancel(), am.endedAnimation = null;
          let em = am.timed ? 1 : 0;
          if (!am.timed) {
            const mm = bm.gameBridge.lookup("momentumFrac", null);
            em = mm > 0 ? 1 : 0, mm !== nm && (nm = mm, ym.style.transform = `scaleX(${mm})`)
          }
          const Fm = null !== (Ym = null === (cm = am.timed) || void 0 === cm ? void 0 : cm.horizBarRemOffset) && void 0 !== Ym ? Ym : 0;
          Fm === Xm && em === Om || (Xm = Fm, Om = em, Km.style.transform = `translateX(calc(-50% + ${Fm}rem)) scaleX(${em})`)
        }))
      }), []), (0, ym.jsx)("div", {
        className: "MiddleScreenBar",
        ref: mm,
        children: (0, ym.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: xm
        })
      })
    }));
    var pe = Qm(7988),
      le = Qm(6390);

    function Me() {
      const {
        t: mm
      } = (0, Zm.A)(), xm = (0, cm.h)("serverUpdating", null), Qm = (0, le.b)(250, null !== xm);
      return null === xm || Qm - xm > 3e4 ? null : (0, ym.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, ym.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: mm("updateWaiting:updatingIn", {
            countdown: (0, pe.l)(xm - Qm)
          })
        }), (0, ym.jsx)("div", {
          children: mm("updateWaiting:bringYouBack")
        })]
      })
    }
    var ie = Qm(43033),
      We = Qm(2683),
      je = Qm(2659);
    const qe = [{
        translationKey: "general:interact"
      }],
      ze = (0, Om.memo)((function() {
        var mm;
        const xm = (0, Jm.g)("crosshairText"),
          {
            interactPrompt: Qm,
            blockText: am,
            neededTool: Xm
          } = (0, qm.k)("crosshairTarget"),
          {
            isTouchScreen: nm
          } = (0, tm.s)(["isTouchScreen"]),
          gm = (0, Cm.x)(),
          Ym = (0, We.d)("alt-fire");
        (0, Om.useEffect)((() => {
          bm.gameBridge.send("setCrosshairInteractPrompt", !nm || gm ? "key" : "touch")
        }), [nm, gm]);
        const [em, Fm] = (0, Om.useReducer)((mm => mm + 1), 0);
        (0, cm.d)("customBindingsChanged", Fm);
        const Vm = null !== Qm && (gm && null !== Ym || !nm && null !== (0, Nv.m)("alt-fire"));
        let Dm = null;
        null !== am ? Dm = am : null !== xm && "" !== xm ? Dm = xm : null !== Xm && (Dm = [{
          icon: Xm,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const um = (0, Om.useRef)(null),
          Pm = JSON.stringify(Vm ? null !== (mm = Qm.label) && void 0 !== mm ? mm : qe : Dm);
        var Am;
        return (0, cX.i)(Vm || !!Dm, um, Pm), Vm ? (0, ym.jsxs)("div", {
          ref: um,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, ym.jsx)(je.d, {
            noaAction: "alt-fire"
          }), (0, ym.jsx)(Km.b, {
            text: null !== (Am = Qm.label) && void 0 !== Am ? Am : qe
          })]
        }) : Dm ? (0, ym.jsx)("div", {
          ref: um,
          className: "CrosshairText SmallTextBold",
          children: (0, ym.jsx)(Km.b, {
            text: Dm
          })
        }) : null
      }));
    var Le = Qm(6199);
    const Ce = (0, Om.memo)((function() {
      var mm;
      const {
        interactPrompt: xm
      } = (0, qm.k)("crosshairTarget"), {
        menuStack: Qm
      } = (0, tm.s)(["menuStack"]), am = (0, cm.h)("aimingOverlay", "none"), Xm = (0, sx.j)(), Om = (0, Le.b)();
      return null === xm || Qm.length > 0 || "sniper" === am || Xm || Om ? null : (0, ym.jsx)(Re, {
        label: null !== (mm = xm.label) && void 0 !== mm ? mm : qe
      })
    }));

    function Re(mm) {
      let {
        label: xm
      } = mm;
      const Qm = (0, ka.w)(MQ.b.Interact, !1);
      return (0, Om.useEffect)((() => (Fm.k.LK(bx.x), () => {
        Fm.k.LK(bx.x)
      })), []), (0, ym.jsx)("div", {
        ref: Qm,
        className: "TouchInteractHit",
        children: (0, ym.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, ym.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, ym.jsx)(Nm.d, {
              name: "hand-back-point-up"
            })
          }), (0, ym.jsx)(Km.b, {
            text: xm
          })]
        })
      })
    }
    var He = Qm(39617),
      mF = Qm(2411),
      xF = Qm(39627),
      QF = Qm(1929);
    const aF = "ScreenshotMode";
    let XF = [];
    const OF = new Set;

    function nF(mm) {
      XF = mm;
      for (const xm of OF) xm(mm)
    }
    const gF = (0, Om.memo)((function() {
      const {
        screenshotMode: mm,
        isTouchScreen: xm,
        menuStack: Qm
      } = (0, tm.s)(["screenshotMode", "isTouchScreen", "menuStack"]), am = Qm.length > 0, Xm = (0, qm.k)("localPlayerAlive");
      return (0, Om.useEffect)((() => {
        !mm || !am && xm && Xm || (0, He.h)()
      }), [mm, am, xm, Xm]), (0, Om.useEffect)((() => He.h), []), (0, Om.useEffect)((() => {
        if (mm) return document.documentElement.classList.add(aF), (0, iQ.e)(pQ.t.ScreenshotMode, pQ.t.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(aF), (0, iQ.e)(pQ.t.ScreenshotMode, 0, "screenshotMode")
        }
      }), [mm]), mm ? (0, Vy.createPortal)((0, ym.jsx)(YF, {}), (0, QF.g)()) : null
    }));

    function YF() {
      const {
        t: mm
      } = (0, Zm.A)(), [xm, Qm] = (0, Om.useState)(!1), [am, Xm] = (0, Om.useState)(0), [nm, gm] = (0, Om.useState)(null), Ym = function() {
        const [mm, xm] = (0, Om.useState)(XF);
        return (0, Om.useEffect)((() => (OF.add(xm), xm(XF), () => {
          OF.delete(xm)
        })), []), mm
      }(), cm = (0, Om.useRef)(), Km = (0, Om.useRef)(!1);
      (0, Om.useEffect)((() => () => {
        clearTimeout(cm.current)
      }), []);
      const em = mm => {
          clearTimeout(cm.current), gm(mm), mm && (cm.current = setTimeout((() => {
            gm(null)
          }), 2e3))
        },
        Fm = (xm, Qm) => {
          switch (xm) {
            case "saved":
              em(mm("screenshotMode:saved"));
              break;
            case "denied":
              em(mm("screenshotMode:denied"));
              break;
            case "needsTap":
              XF.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), em(mm("screenshotMode:saveWaitingFirst"))) : nF([...XF, Qm])
          }
        },
        bm = xm => {
          console.error("Screenshot mode: the photo wasn't saved", xm), em(mm(xm instanceof He.b ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, ym.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, ym.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, ym.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), am > 0 && (0, ym.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, am), (0, ym.jsx)(TX.e, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": mm("screenshotMode:back"),
          onClick: He.h,
          children: (0, ym.jsx)(Nm.d, {
            name: "arrow-left"
          })
        }), (0, ym.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": mm("screenshotMode:takePhoto"),
          "aria-busy": xm,
          onClick: () => {
            (async () => {
              if (!xm) {
                Qm(!0), em(null);
                try {
                  const mm = await (0, He.j)();
                  Xm((mm => mm + 1)), Fm(await (0, xF.g)(mm), mm)
                } catch (mm) {
                  bm(mm)
                } finally {
                  Qm(!1)
                }
              }
            })()
          },
          children: (0, ym.jsx)(Nm.d, {
            name: "camera-alt"
          })
        }), null !== nm ? (0, ym.jsx)(TX.e, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: nm
        }) : Ym.length > 0 && (0, ym.jsxs)(TX.e, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (Km.current) return;
            Km.current = !0;
            const [mm] = XF;
            nF(XF.slice(1));
            const xm = xm => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", xm), (0, mF.e)(mm, mm.name), Fm("saved", mm)
            };
            (0, xF.h)(mm).then((Qm => {
              "needsTap" === Qm ? xm(Qm) : Fm(Qm, mm)
            }), xm).catch(bm).finally((() => {
              Km.current = !1
            }))
          },
          children: [(0, ym.jsx)(Nm.d, {
            name: "image"
          }), mm("screenshotMode:savePhoto"), Ym.length > 1 && ` (${Ym.length})`]
        })]
      })
    }
    var vF = Qm(8498),
      cF = Qm(8570);
    const KF = (0, Om.forwardRef)((function(mm, xm) {
        let {
          text: Qm,
          className: am,
          children: Xm
        } = mm;
        return Qm.hasText ? (0, ym.jsx)("div", {
          ref: xm,
          className: gm()("HudTextPanel", am, {
            NoBackground: !Qm.showBackground
          }),
          children: null !== Xm && void 0 !== Xm ? Xm : (0, ym.jsx)(Km.b, {
            text: Qm.content
          })
        }) : null
      })),
      yF = (0, Om.memo)((function() {
        const mm = (0, Jm.n)("middleTextTop"),
          [xm, Qm] = (0, Om.useState)(null),
          am = (0, vO.J)(xm);
        return mm.hasText ? (0, ym.jsx)("div", {
          className: gm()("MiddleTextTopContainer", {
            MiddleTextTopBelow: am
          }),
          children: (0, ym.jsx)(KF, {
            ref: Qm,
            className: "MiddleTextTop",
            text: mm
          })
        }) : null
      }));
    var eF = Qm(127),
      FF = Qm(7747);
    const bF = (0, Om.memo)((function() {
      const {
        t: mm
      } = (0, Zm.A)(), [xm, Qm] = (0, Om.useState)(!1), am = (0, Om.useRef)(!1), Xm = function(mm) {
        let {
          gameNameWithVariation: xm,
          lobbyName: Qm
        } = mm;
        if ((0, eF.g)(xm)) return "customGame";
        if ((0, vv.q)(Qm)) return "lobby";
        return null
      }((0, qm.k)("connectedGame"));
      if (!Xm || xm) return null;
      const nm = FF.e[Xm];
      return (0, ym.jsx)(jY.g, {
        tooltipInner: (0, ym.jsx)("div", {
          children: mm(nm.reportButtonTooltip)
        }),
        children: (0, ym.jsx)("div", {
          children: (0, ym.jsx)(dX.Y, {
            onClick: () => {
              am.current || (am.current = !0, (0, FF.f)(nm).then((mm => {
                null !== mm && void 0 !== mm && mm.selectedPolicyId && (bm.gameBridge.send("reportLobbyOrGame", {
                  target: Xm,
                  policy: mm.selectedPolicyId,
                  details: mm.dg
                }), Qm(!0))
              })).finally((() => {
                am.current = !1
              })))
            }
          })
        })
      })
    }));
    var VF = Qm(39822);
    const DF = (0, Om.memo)((function(mm) {
      let {
        logoFace: xm
      } = mm;
      const {
        t: Qm
      } = (0, Zm.A)(), {
        userContext: am,
        isUserContextUpdating: Xm
      } = (0, jX.d)(), {
        lobbyName: nm,
        shownLobbyName: gm
      } = (0, qm.k)("connectedGame"), Ym = (0, VF.b)(), [cm, Km] = (0, Om.useState)(null);
      return (0, Om.useEffect)((() => {
        Xm || Rg.b.getFavouriteLobbies(am).then((mm => {
          console.log("Got favourite lobbies", mm), Km(mm)
        }))
      }), [Xm, am]), (0, ym.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, ym.jsxs)("div", {
          className: "InGameHeaderLogo",
          "data-click-sound": "on",
          onMouseDown: mm => {
            mm.stopPropagation(), mm.preventDefault()
          },
          onClick: () => {
            cx.d.toggleFromKey(Kx.I)
          },
          children: [xm && (0, ym.jsx)(hY.c, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, ym.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, ym.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === Ym && (0, ym.jsx)(hY.c, {}), Ym]
        }), (0, ym.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, ym.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: gm
        }), (0, vv.q)(nm) && (0, ym.jsx)(jY.g, {
          tooltipInner: (0, ym.jsx)("div", {
            children: Qm(null !== cm && cm.includes(nm) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, ym.jsx)("div", {
            children: (0, ym.jsx)(dX.B, {
              isLiked: null !== cm && cm.includes(nm),
              onClick: () => {
                try {
                  if (!cm) return;
                  cm.includes(nm) ? (Rg.b.unfavouriteLobby(am, nm).catch((mm => {
                    console.error("Failed to favourite lobby", mm)
                  })), Km(cm.filter((mm => mm !== nm)))) : (Rg.b.favouriteLobby(am, nm).catch((mm => {
                    console.error("Failed to favourite lobby", mm)
                  })), Km([...cm, nm]))
                } catch (mm) {
                  console.error("Failed to like lobby", mm)
                }
              },
              isLoading: null === cm
            })
          })
        }), (0, ym.jsx)(bF, {})]
      })
    }));
    var uF = Qm(5331),
      PF = Qm(5048);

    function tF(mm) {
      let {
        hudId: xm,
        glyph: Qm,
        name: am,
        noaAction: Xm,
        analyticsClick: Om,
        onClick: nm,
        touchPressOn: Ym = "pointerup",
        cameraKeeper: cm = !1,
        clickSound: Km,
        children: em
      } = mm;
      const {
        isTouchScreen: Fm
      } = (0, tm.s)(["isTouchScreen"]);
      return (0, ym.jsxs)(dX._, {
        className: gm()("LeftMenuButton", null !== xm && bx.t[xm]),
        title: am,
        analyticsClick: Om,
        showPress: !0,
        touchPressOn: Ym,
        cameraKeeper: cm && Fm,
        clickSound: Km,
        focusOnClick: !1,
        onClick: nm,
        children: [Qm, (0, ym.jsx)("span", {
          className: "VisuallyHidden",
          children: am
        }), em && (0, ym.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: em
        }), null !== Xm && !Fm && (0, ym.jsx)(je.d, {
          className: "LeftMenuButtonKey",
          noaAction: Xm,
          padHidesKey: !0
        })]
      })
    }
    const JF = (0, Om.memo)((function(mm) {
        let {
          showChat: xm
        } = mm;
        const {
          isTouchScreen: Qm
        } = (0, tm.s)(["isTouchScreen"]), am = (0, cx.m)(), Xm = (0, Gx.b)(), nm = (0, PF.r)(), {
          t: Ym
        } = (0, Zm.A)(), cm = (0, ig.t)((0, ya.c)().hudElements, !0).join(), Km = !Qm || ((0, Kx.u)(am) || !(0, Kx.j)(am)) && !Xm, em = (0, Om.useRef)(!1);
        if ((0, Om.useLayoutEffect)((() => {
            if (Qm && "" !== cm) return Fm.k.LK(bx.x), () => {
              Fm.k.LK(bx.x)
            }
          }), [Qm, cm, Km, xm]), !Km) return null;
        const bm = (0, ym.jsx)(tF, {
          hudId: "settings",
          glyph: (0, ym.jsx)(hY.c, {
            showFace: !0,
            faceHat: !1,
            loading: !1
          }),
          name: Ym("general:menu"),
          noaAction: "OpenSettings",
          cameraKeeper: !0,
          onClick: () => {
            cx.d.toggleFromKey(Kx.I)
          }
        });
        return (0, ym.jsxs)("div", {
          className: gm()("LeftMenuButtons", {
            WithTitleBar: !Qm
          }),
          "data-holds-camera-keeper": Qm ? "" : void 0,
          onPointerDownCapture: () => {
            em.current = (0, TQ.c)()
          },
          children: [Qm && bm, !Qm && (0, ym.jsxs)("div", {
            className: "LeftMenuTitleBar",
            children: [bm, (0, ym.jsx)(DF, {
              logoFace: !1
            })]
          }), Qm && xm && (0, ym.jsx)(tF, {
            hudId: "menuChat",
            glyph: (0, ym.jsx)(Nm.d, {
              name: "comment-dots"
            }),
            name: Ym("general:chat"),
            noaAction: null,
            onClick: () => {
              em.current || (0, TQ.n)()
            }
          }), Qm && nQ.featureFlags.useSocialFeatures && (0, ym.jsx)(tF, {
            hudId: "social",
            glyph: (0, ym.jsx)(Nm.d, {
              name: "user-group"
            }),
            name: Ym("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              cx.d.openPage(Wm.r.SOCIAL)
            },
            children: (0, ym.jsx)(uF.e, {})
          }), (0, ym.jsx)(tF, {
            hudId: "perspective",
            glyph: (0, ym.jsx)(Nm.d, {
              name: "video"
            }),
            name: Ym("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            clickSound: "off",
            onClick: mm => {
              (0, lQ.d)(pQ.q.Pov, mm.nativeEvent)
            }
          }), (0, ym.jsx)(tF, {
            hudId: "emotes",
            glyph: (0, ym.jsx)(Nm.d, {
              name: PF.h.icon
            }),
            name: Ym("general:emotes"),
            noaAction: PF.h.noaAction,
            onClick: PF.h.open
          }), !Qm && nm.map((mm => (0, ym.jsx)(tF, {
            hudId: null,
            glyph: (0, ym.jsx)(Nm.d, {
              name: mm.icon
            }),
            name: Ym("general:invite"),
            noaAction: mm.noaAction,
            onClick: mm.open
          }, mm.id)))]
        })
      })),
      AF = (0, Om.memo)((function() {
        const mm = (0, Jm.e)();
        return (0, ym.jsx)(ym.Fragment, {
          children: mm.map(((mm, xm) => (0, ym.jsx)(KF, {
            className: "HeaderChip",
            text: mm
          }, xm)))
        })
      }));
    var ZF = Qm(39634);
    const kF = (0, Om.memo)((function(mm) {
      let {
        position: xm
      } = mm;
      return (0, UQ.c)("experimentalNewHud") ? (0, ym.jsx)(oF, {
        position: xm
      }) : null
    }));

    function oF(mm) {
      let {
        position: xm
      } = mm;
      const {
        clientEscMenuOptions: Qm,
        sessionReplayRecording: am,
        isTouchScreen: Xm
      } = (0, tm.s)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), Om = (0, Jm.j)("hideCoordinates"), {
        t: nm
      } = (0, Zm.A)();
      return (0, ZF.f)(Qm, Xm) !== xm ? null : (0, ym.jsxs)("div", {
        className: gm()("HudInfo", {
          TopLeft: "topLeft" === xm,
          TopRight: "topRight" === xm,
          BottomLeft: "bottomLeft" === xm,
          Hotbar: "hotbar" === xm,
          Touch: Xm
        }),
        children: [(0, ym.jsx)("div", {
          className: gm()("HudInfoSegment", {
            Hidden: !Qm.showFPS
          }),
          children: (0, ym.jsx)(re, {
            show: Qm.showFPS,
            asText: am,
            outlined: !0
          })
        }), !Om && Qm.showCoordinates && (0, ym.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": nm("hudInfo:worldPosition"),
          children: [(0, ym.jsx)(Nm.d, {
            name: "globe"
          }), (0, ym.jsx)(Ge, {
            outlined: !0
          })]
        }), !Om && Qm.showChunkCoordinates && (0, ym.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": nm("hudInfo:chunk"),
          children: [(0, ym.jsx)(Nm.d, {
            name: "grid-2"
          }), (0, ym.jsx)(fe, {
            outlined: !0
          })]
        }), (0, ym.jsx)("div", {
          className: "HudInfoChips",
          children: (0, ym.jsx)(AF, {})
        })]
      })
    }
    const SF = (0, Om.memo)((function(mm) {
      let {
        showChat: xm
      } = mm;
      const {
        isTouchScreen: Qm
      } = (0, tm.s)(["isTouchScreen"]), am = (0, Om.useRef)(null), Xm = (0, Om.useRef)(null), nm = (0, Om.useRef)(null);
      return (0, Om.useLayoutEffect)((() => {
        const mm = (0, vO.P)(am.current, document.documentElement, vO.e),
          xm = (0, vO.P)(Xm.current, nm.current, "--chat-column-height");
        return () => {
          mm(), xm()
        }
      }), []), (0, ym.jsxs)(ym.Fragment, {
        children: [(0, ym.jsxs)("div", {
          className: vO.n,
          ref: am,
          "data-holds-camera-keeper": Qm ? "" : void 0,
          children: [Qm && (0, ym.jsx)(DF, {
            logoFace: !1
          }), (0, ym.jsx)(JF, {
            showChat: xm
          })]
        }), (0, ym.jsx)("div", {
          className: "TopLeftElements",
          ref: Xm,
          "data-holds-camera-keeper": "",
          children: (0, ym.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: xm && (0, ym.jsx)(EQ, {})
          })
        }), (0, ym.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: nm,
          children: (0, ym.jsx)(kF, {
            position: "topLeft"
          })
        })]
      })
    }));
    var TF = Qm(13570),
      rF = Qm(43052),
      dF = Qm(10882),
      sF = Qm(43060),
      GF = Qm(39705),
      fF = Qm(4797),
      hF = Qm(4201),
      UF = Qm(4231),
      NF = Qm.n(UF);
    const wF = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      IF = "EV_boolean",
      EF = "EV_double",
      BF = "EV_string",
      pF = "EV_doubleArr",
      lF = "EV_armour",
      MF = "EV_other",
      iF = "EV_cosmetics",
      WF = "OEV_boolean",
      jF = "OEV_int",
      qF = "OEV_double",
      zF = "OEV_string",
      LF = "OEV_stringArr",
      CF = "OEV_meshScaling",
      RF = "IV_int",
      HF = "IV_string",
      mb = "IV_doubleArr",
      xb = "IV_double",
      Qb = "HV_int",
      ab = "HV_slots",
      Xb = "EnvV_string",
      Ob = "EnvV_double",
      nb = "EnvV_doubleArr",
      gb = "EnvV_boolean",
      Yb = {
        type: BF,
        name: BF,
        position: pF,
        rotation: pF,
        scale: EF,
        speed: EF,
        jumping: IF,
        crouching: IF,
        cameraPitch: EF,
        armSwinging: IF,
        heldItemName: BF,
        heldItemEnchantmentTier: BF,
        pose: BF,
        followingEId: BF,
        ridingVehicleEId: BF,
        leaderboardTop: BF,
        meshKind: BF,
        meshOpts: BF,
        followingOffset: pF,
        shouldMatchFollowingEntityRotation: IF,
        meshOffset: pF,
        baseRenderHeading: EF,
        armour: lF,
        qy: MF,
        playerCustomisations: iF,
        variation: BF,
        metaInfo: BF,
        soundName: BF,
        volume: EF,
        refDistance: EF,
        maxHearDist: EF,
        rate: EF,
        aiState: BF,
        meshAttachments: BF,
        meshParticleSystems: BF,
        breaking: BF
      },
      vb = {
        opacity: qF,
        zIndex: jF,
        overlayColour: zF,
        canSee: WF,
        meshScaling: CF,
        nameTagInfo: zF,
        multilineTextBox: zF,
        hasPriorityNametag: WF,
        ranks: LF,
        nameColour: zF,
        _isAlive: WF,
        _invisibleEffect: WF,
        _invincible: WF,
        killfeedColour: zF,
        hideNameSeed: jF,
        _glowingEffect: WF,
        lockHeadToBody: WF
      },
      cb = {
        itemName: HF,
        amount: RF,
        position: mb,
        size: xb,
        attributes: HF
      },
      Kb = {
        skyBox: Xb,
        fogColourOverride: Xb,
        fogChunkDistanceOverride: Ob,
        cameraTint: nb,
        fogOnSkybox: gb,
        fogBlockDistanceOverride: Ob
      },
      yb = {
        type: "array",
        items: "double"
      },
      eb = {
        type: "array",
        items: "int"
      },
      Fb = {
        type: "map",
        values: {
          type: "record",
          name: "RecordedArmourPiece",
          fields: [{
            name: "itemName",
            type: "string"
          }, {
            name: "enchantmentTier",
            type: ["null", "string"],
            default: null
          }]
        }
      },
      bb = {
        type: "map",
        values: yb
      };

    function Vb(mm, xm) {
      return {
        type: "record",
        name: mm,
        fields: [{
          name: "x",
          type: xm
        }]
      }
    }
    const Db = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Vb(WF, "boolean"), Vb(jF, "int"), Vb(qF, "double"), Vb(zF, "string"), Vb(LF, {
              type: "array",
              items: "string"
            }), Vb(CF, bb)]
          }]
        }
      },
      ub = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Vb(IF, "boolean"), Vb(EF, "double"), Vb(BF, "string"), Vb(pF, yb), Vb(lF, Fb), Vb(MF, Db), Vb(iF, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      Pb = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Vb(RF, "int"), Vb(HF, "string"), Vb(xb, "double"), Vb(mb, yb)]
          }]
        }
      },
      tb = {
        type: "map",
        values: ["null", {
          type: "record",
          name: "RecordedHotbarSlot",
          fields: [{
            name: "name",
            type: "string"
          }, {
            name: "amount",
            type: ["null", "int"],
            default: null
          }, {
            name: "attributes",
            type: "string"
          }]
        }]
      },
      Jb = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", Vb(Qb, "int"), Vb(ab, tb)]
        }]
      },
      Ab = {
        type: "array",
        items: {
          type: "record",
          name: "PlayerHudDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", "int", "double"]
          }]
        }
      },
      Zb = {
        type: "array",
        items: {
          type: "record",
          name: "UiElementsDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", "string"]
          }]
        }
      },
      kb = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Vb(Xb, "string"), Vb(Ob, "double"), Vb(nb, yb), Vb(gb, "boolean")]
          }]
        }
      },
      ob = [{
        name: "zy",
        type: "record",
        fields: [{
          name: "pos",
          type: eb
        }, {
          name: "fromBlockId",
          type: "int"
        }, {
          name: "toBlockId",
          type: "int"
        }, {
          name: "fromBlockData",
          type: ["null", "string"],
          default: null
        }, {
          name: "toBlockData",
          type: ["null", "string"],
          default: null
        }]
      }, {
        name: "setBlockData",
        type: "record",
        fields: [{
          name: "pos",
          type: eb
        }, {
          name: "fromBlockData",
          type: ["null", "string"],
          default: null
        }, {
          name: "toBlockData",
          type: ["null", "string"],
          default: null
        }]
      }, {
        name: "chunkAdded",
        type: "record",
        fields: [{
          name: "chunkX",
          type: "int"
        }, {
          name: "chunkY",
          type: "int"
        }, {
          name: "chunkZ",
          type: "int"
        }, {
          name: "rle",
          type: "bytes"
        }, {
          name: "sharedBlockData",
          type: "string"
        }]
      }, {
        name: "chunkRemoved",
        type: "record",
        fields: [{
          name: "chunkX",
          type: "int"
        }, {
          name: "chunkY",
          type: "int"
        }, {
          name: "chunkZ",
          type: "int"
        }, {
          name: "rle",
          type: "bytes"
        }, {
          name: "sharedBlockData",
          type: "string"
        }]
      }],
      Sb = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "xX",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "XX",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "OX",
              type: ["null", "string", yb],
              default: null
            }, {
              name: "nX",
              type: ["null", "double"],
              default: null
            }, {
              name: "gX",
              type: ["null", "double"],
              default: null
            }]
          }],
          default: null
        }]
      }, {
        name: "animateEntity",
        type: "record",
        fields: [{
          name: "Tm",
          type: "string"
        }, {
          name: "rm",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "dm",
          type: "double"
        }, {
          name: "sm",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "MQ",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: yb
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "Hm",
          type: "string"
        }, {
          name: "ca",
          type: ["null", "double"],
          default: null
        }, {
          name: "Ka",
          type: ["null", "double"],
          default: null
        }]
      }, {
        name: "particleEffectPlayed",
        type: "record",
        fields: [{
          name: "opts",
          type: "string"
        }]
      }, {
        name: "flyingMiddleText",
        type: "record",
        fields: [{
          name: "content",
          type: "string"
        }, {
          name: "BQ",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "pQ",
          type: "int"
        }]
      }, {
        name: "playerKilled",
        type: "record",
        fields: [{
          name: "deadEId",
          type: "string"
        }, {
          name: "killerEId",
          type: "string"
        }, {
          name: "withItem",
          type: "string"
        }, {
          name: "killstreak",
          type: "int"
        }]
      }, {
        name: "customKillfeed",
        type: "record",
        fields: [{
          name: "killer",
          type: {
            type: "record",
            name: "RecordedKillfeedParty",
            fields: [{
              name: "eId",
              type: ["null", "string"],
              default: null
            }, {
              name: "name",
              type: ["null", "string"],
              default: null
            }, {
              name: "colour",
              type: ["null", "string"],
              default: null
            }]
          }
        }, {
          name: "victim",
          type: "RecordedKillfeedParty"
        }, {
          name: "withItem",
          type: "string"
        }]
      }],
      Tb = [{
        name: "position",
        type: yb
      }, {
        name: "direction",
        type: yb
      }, {
        name: "firstPerson",
        type: "boolean"
      }, {
        name: "aiming",
        type: "boolean"
      }, {
        name: "reloading",
        type: "boolean"
      }, {
        name: "charging",
        type: "boolean"
      }];

    function rb() {
      const mm = [{
        name: "entities",
        type: {
          type: "map",
          values: ub
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: Pb
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: Tb
        }
      }, {
        name: "hotbar",
        type: ["null", {
          type: "record",
          name: "HotbarFieldDelta",
          fields: [{
            name: "fullSlotsArray",
            type: "boolean"
          }, {
            name: "entries",
            type: {
              type: "array",
              items: Jb
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", Ab],
        default: null
      }];
      return mm.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "Hm",
              type: "string"
            }, {
              name: "name",
              type: "string"
            }, {
              name: "icon",
              type: "string"
            }, {
              name: "level",
              type: "float"
            }, {
              name: "displayName",
              type: ["null", "string"],
              default: null
            }, {
              name: "endTick",
              type: ["null", "int"],
              default: null
            }, {
              name: "showInNametag",
              type: "boolean"
            }]
          }
        }],
        default: null
      }), mm.push({
        name: "uiElements",
        type: Zb
      }, {
        name: "environment",
        type: kb
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: ob
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: Sb
        }
      }), mm
    }
    const db = {
      name: "editState",
      type: {
        type: "record",
        name: "ReplayEditState",
        fields: [{
          name: "cameraKeyframes",
          type: {
            type: "array",
            items: {
              type: "record",
              name: "ReplayCameraKeyframe",
              fields: [{
                name: "Py",
                type: "int"
              }, {
                name: "position",
                type: yb
              }, {
                name: "direction",
                type: yb
              }, {
                name: "easing",
                type: yb
              }]
            }
          }
        }, {
          name: "playbackMark",
          type: ["null", {
            type: "record",
            name: "ReplayPlaybackMark",
            fields: [{
              name: "inTick",
              type: "int"
            }, {
              name: "outTick",
              type: "int"
            }]
          }],
          default: null
        }]
      }
    };
    let sb;

    function Gb(mm) {
      if (9 === mm) return sb ??= (xm = [{
        name: "meta",
        type: {
          type: "record",
          name: "RecordingMeta",
          fields: [{
            name: "formatVersion",
            type: "int"
          }, {
            name: "recordedAt",
            type: "string"
          }, {
            name: "Ly",
            type: "int"
          }, {
            name: "keyframeIntervalTicks",
            type: "int"
          }, {
            name: "gameNameWithVariation",
            type: "string"
          }, {
            name: "lobbyName",
            type: "string"
          }, {
            name: "gameName",
            type: "string"
          }, {
            name: "variation",
            type: ["null", "string"],
            default: null
          }, {
            name: "lobbyType",
            type: "int"
          }, {
            name: "localPlayerEntityId",
            type: "string"
          }, {
            name: "serverPlayerEntityId",
            type: "string"
          }]
        }
      }, {
        name: "initialChunks",
        type: {
          type: "array",
          items: {
            type: "record",
            name: "InitialChunk",
            fields: [{
              name: "chunkPos",
              type: eb
            }, {
              name: "rle",
              type: "bytes"
            }, {
              name: "sharedBlockData",
              type: "string"
            }]
          }
        }
      }, {
        name: "ticks",
        type: {
          type: "array",
          items: {
            type: "record",
            name: "RecordingTick",
            fields: rb()
          }
        }
      }, db], NF().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: xm
      }, {
        Xy: Object.create(null)
      })), sb;
      var xm
    }
    var fb = Qm(43068);
    let hb, Ub, Nb, wb;
    const Ib = 12;
    var Eb, Bb;
    const pb = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", null, 91, 8191, 88, 13, 14, 3, 10, !1, 4, !0, 16, 118, 119, 120, 15, 115, 60, 2, 5, 11, 9, 127, 128];

    function lb(mm) {
      return typeof qV !== pb[5] && qV ? (new qV).decode(new zV(mm)) : typeof LV !== pb[5] && LV ? LV.from(mm).toString("utf-8") : HV(mm)
    }

    function Mb() {}

    function ib() {
      ib = function() {}
    }
    var Wb, jb;
    ib(Eb = {}, Bb = ["voq){<3[#QOGy,FMmo<LFBn@2Zg1.DEp/s)AL],K^]W`g", ",DZ!W;+f?EhPBRzp##oA|!qWcM", "xMO}zXBx*XG4jBHQg_Mc5|?g", 'nA_"3?8lh', 'T]YP~t+"J<@IXRy*GKY1P670oZ)lj6+r*K4Ski#~}vWU[WEnz4mh/Z^0Zv,Lg', "<&6h4v$p^vTjc5mG.&mhSde5S^6b4OiG", ':r+"8@pTzF]vm#rn=7', "aufGhWV0jN!_Y;I", '[ZW"_<;fzob&_NO*Y~"`xt){OF<^d,FQ+D<!d$c{lva,eW<`YafGnj7', "j[4SoZKE(,A[uNAQ|Kt>D43xCX#|y;Cn37", "PPgPEt8Tck95*9]{Cne!aSDQh~;`]GtuvZmS8d6cBX/@})k5`[,V5", "%,?x0,RU=HMGqe", "}4@S^Eb3%&cm+9%Kka?!:zDjvEsrnDT`S<wo", "_AqGYBE;yry!Ou.2TP@hzjUURk5Zg", '"cub[Ec@t,RN*u*si|je', "lp,bZ]KE1kKAY;Jn]o`cs_:FiQ+C5)25AK)Ss;iJy.p)e#&W[<4|q/7", "B>(bp|PftZ*`%lc52[Sb;9P_;]5P]DJ_bKoG|4~;q]>`qe", '{]zVUU5Q5Z8hL9~"Z|ib`icFSo&^3Spr>?+eOBQ"J8KHd,4n', '}~_"f.N@w]`', 'EM>h,)~"?EMA4OKpi,qb+Z7', "@nityRl0qo+|F>lGe[JhZ])0p]HM.Gk", "Lc+Es<ZcZ.x|O9grv&:A0zq2^QGH;XBBnD(PVZ&vio7q!Xuf#u*opJ>PlO", "0[Wc2<#_frPTZUD{3Ps`9BCg@EWLl,0_", "R,(V!*z@jk", "g_*|L/0cM<)+_B(mr@TjqpjLh", "s@;h]Enn7v,tDu{K|&lA*SeL4T9taio", "(2o{y_yxXkXhUh2sl6?!;v<xAQ`IA#hTC&q", "ZZPc}_*QDoXSZ5hT]n!`r", "kSkIlc6A7~O&*9V", "_aIbkBvHR.{)aq&sAcw`Ticc>HE|mec*T<3oHU>Ps^X", ":VS<W_og", "%Pic!6MxaZZC~hsr~NDtIzE_LXUl]Wb{#ugGz[7", 'd4es/$r;b]L&$O"rRnRLkz<xe8Fp*No5ehzVEjL5381cA#H', ":2=xMBYV`N&hM;W{Dcs$])/_OT>6.,+{~P;x>Wr5UXdb;9;*JDlSY", '/sk)5i1p`CE|:lpW?~Qb6EQ"<XV4EYprNO=o', 'c,&bTz8[_o#I>Nu2JMa"<#1p8~E|i6FM9?jz]d%w4F', "w&h!F$f~JH@!<HeB7TqG:B`V<Q`", "War<~Eu338%67]Yni7", "D]eca<QLa&G!wN.`^oULM", '_Pg)8!]q%Z2Id;prUK:o7!FxRk&65WgW}c<!3J_~H,Qw{9~`?~["OzTWz~a', "}D+V7@Fxl~S.fh_0|#5Gc~<ca,dv6H]r^<#s73p{0HXN1UEG}[hLm", '&ZmoLp7V0Xlvm/bK)Pvxf[s"<Q//|h', 'qa"LB9OQVr8ChG,f%|x"Q>3pt,lS!6$uZ[Hxa<x[#H")~hK`17', 'N]e$s|+P?k8T^HTG_Dx"8wMxXNP$3qVsHO?!7)CQS<jElGL0C<lo!d=wkr~', "eSW!avojCHg)=O~KXoB!a|jf^FrUo)srI@3>T/YWbvUCQNl*{ciV", "BAn{iBI0b^.56HX`(|Es3>rUIZnZpemG`<iE2[IV4o&|`G`W;A4A", "2FPEf[?H@^0$_GKf%DeL", "&[)o&]fg)rXt84bW|,1hnS0l_oD9FOmf]pKo", "yr]cpJ[@a,sU!G}s^P[e5;M81.P.!BxpUZnA6wej%&_!g", "]&@|=11F)rOw>>NMn>8P(~&g", "]&jtqplp2rlOaBaB67", "!&jt!*YX2M7[4D~Kx&@sF$s_$V2Dg", '=&%bTW"fqF]trWKfw`@LRdbq', "w5s|f[kjj&VKA/Enj#B!<d;f:H(V0GYMGn6!Pj/g", "MbjEe44x;C9bI/0p^<4A!pc{5M.$7", "A>/V,@33b^wW/)[Bj2dt(J`FA8V4mRiGM>cE&/kH%N6^d_bWB4Y{hWjU(M", "bcJs<6IxtNrrT#`Wg_uj$iTVFr^.Y,BT5a;xM,1XGr6twD", "[?GIEju{_]s0LuHB2[|P:;Bq/]z.a9e595{!FZ<@D8~6}#M`Vg", ",#ubPS.lAIoAeY8Tu[b|s,G;ckXl:0fQ6r8Ap<:FakHH?4h{f#~A", 'S>z"K>+K~MhPsu._~PB$C$*LNvTH,6s{mP0A7d!g', '[p0|j!pFx~QwBq52dpM"p,4{aMz', "D~@L6/kg@C!", 'TF4AfvLLb]ikQqn#K~<hNW|gYvz^`izpxP;hUE{W"C@Sd>}0>k4o', 'Yap),@BX=8KIv9(mIFbo0$"E1T#IEhX"Tg', ">kIG=~~;krJ+=u!n!NSP1ZCQ^~UtiOn#r@OA2[d@$EUEwuLQp]q", "!?:|gE8FQ8Pk%4$BGO>`//Z0k,DHg", "NvbAg3oL7FEUcNI*=?Eh2[n8gvPLy;}W>7", "H>dujiG;~ZlW?hA", ":?TGhZYqP8#L1UIM#oq", "<M@Lji?vjrTDlOsKb47G&/7", "Ga`t7W[@,,Y[i;C`8`D", ";uPtyvEf&<!$D*4G)NLx;RE_KHAws9:Y", "p#8|K,m@hHWw2quK2K8<pn%L;v5", "$N3h(B!LyV=O`Dg2/5*`T/JKR,/bwNin1|<xg4rfuZO9R0bWJ7", 'Lha"f[6AQ]Lj65V', "mc7{y#5fmH", "P?qbri:n^vUO;q`_u],tk4O;C8TXgYE`1P3x(?>gL", "a~PEf_F@Q~zsUW&rSo`tA]G;xokDW;gaWALo", "#[$>jiY01TQjg", "_]kb9zRj<86SA/8{b#D", '}~wx+4R"&]50`DIsD"voMUln8E2', 'go7{@.Zq$k.6##u2"]9E$$nlXZsLYO*Q7c71GBF8.XQ0J0W#:M@hH', "~&I)8d4q?Z86^9]2vKjVCz};wTBp:;LB", '?aibXE^Tb]N92H5"H~1SE#Xq', "yMoPGJ/U,&lk7*&0c7", "mc(Vs|I8o!S|oe#sxFUsA/gH1EG!ZH3Y~<&Py[xq0&71F>C_&#cP`>2n)M", "D~qPz[]q^o0IAe", 'eh2G6/+_k,qjl,,"8s<h', 'HO$e3zZ@1VM0*q|BWPY{d?eLr<!|RUv#][nS?.`0jM|6"RG_R&xs?v6[@V', "u@9tZp73A8LwJ]]{@ujVnj2lq<Ao|0#Q0Mm`K;6@do4$<H{We[?I", "*[fA{>O;9FttbiI", "2aA!e]tfd8C#aBG_F>K{4[DHsC}NTR1ni7", '?sjEDE<3JQg&0,wuZ4>$AZBXAQ;^+XOGB&b{6E>"BXLM)O9n<u?L', "pDdeZp}QlvP.0;]Wc,!oy_dXz]@IX#(W}K}<3JPg", "MMXVjc7", "]p}Ptcvg4~r4xO:Yu&6s84xq", "&<8SW;{xmQ5", ',ZU`,EP;XMY0o4b0ocn{C~EvsO.lEY!nN>#h#l%"|&epJh', "E?@`z.:@$r:cB6)B_Dktq33[j,71+XU#ObV1U/&g", "MF;|&]9@e", "HvLol$e5G,04vBpT#[cEs|b{B8+5),Jn,nvSt?vg?Z%5J0QM6K$E$z/Hk&z", 'ts6s]dKLXrpw"YxfZ,1`}n7', "Cn%P.*rEy,a!wN|5u#KhF", "C>#!ii?g", "&V,o&F%E", "e.WaOpfE", "*r]ba", "&_6ceda=", "hrD$>qXe", "Ksqu?a+n", "2.l]lE;n", '"~$Ui[:D', "9x{<BHo?", "dd24r", "R&VjM>r4", "R).VU;Fk", ",;Kil!Qk", "$VY<%", '["#e', 'I"Ki7?zk', "9V,B", '&"Dspj3k', "Ift4Nmo,", "sWv%", "=AvuP>$C", "D.5]o3Wt", "i7#fo4a|", '"9Mz', "gW]I$R9,", "Fy.3f<$E"]), ib(jV = function() {
        var mm, xm, Qm, am = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }];
        ib(mm = void 0, xm = []);
        try {
          ib(mm = Object, xm[pb[11]]("".__proto__.constructor.name))
        } catch (zV) {}
        mm: for (Qm = pb[0]; Qm < am[pb[4]]; Qm++) try {
          var Xm;
          for (mm = am[Qm](), Xm = pb[0]; Xm < xm[pb[4]]; Xm++)
            if (typeof mm[xm[Xm]] === pb[5]) continue mm;
          return mm
        } catch (zV) {}
        return mm || this
      }() || {}, qV = jV.TextDecoder, zV = jV.Uint8Array, LV = jV.CK, CV = jV.String || String, RV = jV.Array || Array, HV = function() {
        var mm, xm, Qm = new RV(pb[35]);
        return ib(mm = CV[pb[8]] || CV.fromCharCode, xm = []),
          function(am) {
            var Xm, Om, nm, gm;
            for (ib(Om = void 0, nm = am[pb[4]], xm[pb[4]] = pb[0]), gm = pb[0]; gm < nm;) ib(Om = am[gm++], Om <= pb[34] ? Xm = Om : Om <= 223 ? Xm = (31 & Om) << pb[7] | am[gm++] & pb[6] : Om <= 239 ? Xm = (Om & pb[27]) << pb[10] | (am[gm++] & pb[6]) << pb[7] | am[gm++] & pb[6] : CV[pb[8]] ? Xm = (Om & pb[9]) << 18 | (am[gm++] & pb[6]) << pb[10] | (am[gm++] & pb[6]) << pb[7] | am[gm++] & pb[6] : (Xm = pb[6], gm += pb[18]), xm[pb[11]](Qm[Xm] || (Qm[Xm] = mm(Xm))));
            return xm.join("")
          }
      }()),
      function(mm) {
        return typeof Eb[mm] === pb[5] ? Eb[mm] = function(mm) {
          var xm, Qm, am, Xm, Om, nm, gm;
          for (ib(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = pb[0], Om = pb[0], nm = -pb[1]), gm = pb[0]; gm < Qm; gm++) {
            var Ym = '7gqDheALVoIkFHNOYrTQMCmK05uG`"{sb}p_W#B*nf2ay?@;4SzPxE<!.~X,]RZv8&^+[U6>)|cj$t1wl/9idJ3=:%('.indexOf(xm[gm]);
            if (Ym !== -pb[1])
              if (nm < pb[0]) nm = Ym;
              else {
                ib(nm += Ym * pb[13], Xm |= nm << Om, Om += (nm & pb[14]) > pb[15] ? pb[16] : pb[17]);
                do {
                  ib(am.push(Xm & pb[3]), Xm >>= pb[2], Om -= pb[2])
                } while (Om > pb[9]);
                nm = -pb[1]
              }
          }
          return nm > -pb[1] && am.push((Xm | nm << Om) & pb[3]), lb(am)
        }(Bb[mm]) : Eb[mm]
      }(103) in Mb && function() {
        var mm = function(mm) {
          ib(this.capacity = mm, this.length = pb[0], this.map = {}, this.head = pb[12], this.tail = pb[12])
        };
        ib(mm.prototype.get = function(mm) {
          var xm = this.map[mm];
          return xm ? (this.remove(xm), this.insert(xm.key, xm.val), xm.val) : -pb[1]
        }, mm.prototype.put = function(mm, xm) {
          this.map[mm] ? (this.remove(this.map[mm]), this.insert(mm, xm)) : this.length === this.capacity ? (this.remove(this.head), this.insert(mm, xm)) : (this.insert(mm, xm), this.length++)
        }, mm.prototype.remove = function(mm) {
          var xm, Qm = mm.prev;
          (xm = mm.next) && (xm.prev = Qm), Qm && (Qm.next = xm), this.head === mm && (this.head = xm), this.tail === mm && (this.tail = Qm), delete this.map[mm.key]
        }, mm.prototype.insert = function(mm, xm) {
          var Qm = new List(mm, xm);
          ib(this.tail ? (this.tail.next = Qm, Qm.prev = this.tail, this.tail = Qm) : (this.tail = Qm, this.head = Qm), this.map[mm] = Qm)
        }, console.log(mm))
      }(), (() => {
        function mm(mm) {
          return typeof Eb[mm] === pb[5] ? Eb[mm] = function(mm) {
            var xm, Qm, am, Xm, Om, nm, gm;
            for (ib(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = pb[0], Om = pb[0], nm = -pb[1]), gm = pb[0]; gm < Qm; gm++) {
              var Ym = '94EvOsS#D8{!/6XrLt%AQ_qk^;aYdj}*o]n,u[Rwl<?c|"$T>HUP~.gB+&z(f@Ny2KJ0Vpbm1e7=5FM)G3`WiZxCIh:'.indexOf(xm[gm]);
              if (Ym !== -pb[1])
                if (nm < pb[0]) nm = Ym;
                else {
                  ib(nm += Ym * pb[13], Xm |= nm << Om, Om += (nm & pb[14]) > pb[15] ? pb[16] : pb[17]);
                  do {
                    ib(am.push(Xm & pb[3]), Xm >>= pb[2], Om -= pb[2])
                  } while (Om > pb[9]);
                  nm = -pb[1]
                }
            }
            return nm > -pb[1] && am.push((Xm | nm << Om) & pb[3]), lb(am)
          }(Bb[mm]) : Eb[mm]
        }
        const xm = pb[23],
          Qm = mm(104) + mm(105) + mm(106),
          am = [pb[0], pb[1], pb[30], pb[18]].map((mm => {
            function xm(mm) {
              return typeof Eb[mm] === pb[5] ? Eb[mm] = function(mm) {
                var xm, Qm, am, Xm, Om, nm, gm;
                for (ib(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = pb[0], Om = pb[0], nm = -pb[1]), gm = pb[0]; gm < Qm; gm++) {
                  var Ym = 'De=nfAcVhBMSPOkoTZUWLIbHCmriEjptJGaYFRNszgvl4_0!dxQ2Kq$Xy[>+<w`/6]&715}(*?^:~,#9u)"|;%83.{@'.indexOf(xm[gm]);
                  if (Ym !== -pb[1])
                    if (nm < pb[0]) nm = Ym;
                    else {
                      ib(nm += Ym * pb[13], Xm |= nm << Om, Om += (nm & pb[14]) > pb[15] ? pb[16] : pb[17]);
                      do {
                        ib(am.push(Xm & pb[3]), Xm >>= pb[2], Om -= pb[2])
                      } while (Om > pb[9]);
                      nm = -pb[1]
                    }
                }
                return nm > -pb[1] && am.push((Xm | nm << Om) & pb[3]), lb(am)
              }(Bb[mm]) : Eb[mm]
            }
            xm(107) in Mb && function() {
              var mm;

              function xm() {}
              ib(mm = function(mm, Qm) {
                var am, Xm, Om, nm, gm, Ym = pb[0];
                for (ib(am = pb[0], Xm = new xm(pb[0]), Om = Xm, nm = mm, gm = Qm); nm !== pb[12] || gm !== pb[12];) ib(am = (nm ? nm.val : pb[0]) + (gm ? gm.val : pb[0]) + Ym, Ym = Math.floor(am / pb[19]), Om.next = new xm(am % pb[19]), Om = Om.next, nm = nm ? nm.next : pb[12], gm = gm ? gm.next : pb[12]);
                return Ym && (Om.next = new xm(Ym)), Xm.next
              }, console.log(mm))
            }();
            let am = pb[0];
            for (let Xm = pb[18]; Xm >= pb[0]; Xm--) {
              function Om(mm) {
                var xm, Qm, am, Xm, Om, nm, gm;
                for (ib(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = pb[0], Om = pb[0], nm = -pb[1]), gm = pb[0]; gm < Qm; gm++) {
                  var Ym = '0]?@^4})/+[w.>LdP_AatIRx*m6kWri:yNpZF7qBo$1|cgSHu#zG{<9VlMf(hOT"5vj32YJCK,s!eX;n&%DU`~E8=Qb'.indexOf(xm[gm]);
                  if (Ym !== -pb[1])
                    if (nm < pb[0]) nm = Ym;
                    else {
                      ib(nm += Ym * pb[13], Xm |= nm << Om, Om += (nm & pb[14]) > pb[15] ? pb[16] : pb[17]);
                      do {
                        ib(am.push(Xm & pb[3]), Xm >>= pb[2], Om -= pb[2])
                      } while (Om > pb[9]);
                      nm = -pb[1]
                    }
                }
                return nm > -pb[1] && am.push((Xm | nm << Om) & pb[3]), lb(am)
              }

              function nm(mm) {
                return typeof Eb[mm] === pb[5] ? Eb[mm] = Om(Bb[mm]) : Eb[mm]
              }

              function gm() {
                function mm(mm) {
                  return typeof Eb[mm] === pb[5] ? Eb[mm] = function(mm) {
                    var xm, Qm, am, Xm, Om, nm, gm;
                    for (ib(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = pb[0], Om = pb[0], nm = -pb[1]), gm = pb[0]; gm < Qm; gm++) {
                      var Ym = 'BnD4QIu`:$)HZ!kF3/jv1x>KqV@MCf{pcA.g}N,z6+e2w~d;T#EUmSiay=[&0*7GJrOPo(?^|b5]W"RX8lh<9L_Yst%'.indexOf(xm[gm]);
                      if (Ym !== -pb[1])
                        if (nm < pb[0]) nm = Ym;
                        else {
                          ib(nm += Ym * pb[13], Xm |= nm << Om, Om += (nm & pb[14]) > pb[15] ? pb[16] : pb[17]);
                          do {
                            ib(am.push(Xm & pb[3]), Xm >>= pb[2], Om -= pb[2])
                          } while (Om > pb[9]);
                          nm = -pb[1]
                        }
                    }
                    return nm > -pb[1] && am.push((Xm | nm << Om) & pb[3]), lb(am)
                  }(Bb[mm]) : Eb[mm]
                }

                function xm(mm) {
                  if (!mm) return -pb[1];
                  const Qm = xm(mm.left),
                    am = xm(mm.right),
                    Xm = Math.abs(Qm - am);
                  if (Qm === 1 / 0 || am === 1 / 0 || Xm > pb[1]) return 1 / 0;
                  return Math.max(Qm, am) + pb[1]
                }
                window[mm(109) + mm(110) + mm(111) + "_"] = {
                  buildCharacterMap: function(mm) {
                    const xm = {};
                    for (let Qm of mm.replace(/[^w]/g, "").toLowerCase()) xm[Qm] = xm[Qm] + pb[1] || pb[1];
                    return xm
                  },
                  isAnagrams: function(mm, xm) {
                    const Qm = buildCharMap(mm),
                      am = buildCharMap(xm);
                    for (let Xm in Qm)
                      if (Qm[Xm] !== am[Xm]) return pb[20];
                    return Object.keys(Qm).length !== Object.keys(am).length ? pb[20] : pb[22]
                  },
                  isBalanced: function(mm) {
                    return xm(mm) !== 1 / 0
                  },
                  getHeightBalanced: xm
                }
              }
              xm(108) in Mb && gm(), am = am << pb[2] | Qm[nm(112) + nm(113)](mm * pb[21] + Xm)
            }
            return am >>> pb[0]
          })),
          Xm = (xm, Qm) => (mm(114) in Mb && function() {
            var mm, xm, Qm, am = function(xm) {
              var Qm = [];
              return (xm === pb[1] || xm >= pb[21]) && mm(Qm, [], xm, pb[0]), Qm
            };
            ib(mm = function(am, Xm, Om, nm) {
              var gm;
              for (gm = nm; gm < Om; gm++) {
                var Ym;
                if (Xm.length !== gm) return;
                for (Ym = pb[0]; Ym < Om; Ym++) Qm(Xm, [gm, Ym]) && (ib(Xm.push([gm, Ym]), mm(am, Xm, Om, gm + pb[1])), Xm.length === Om && am.push(xm(Xm)), Xm.pop())
              }
            }, xm = function(mm) {
              var xm, Qm, am = [];
              for (xm = mm.length, Qm = pb[0]; Qm < xm; Qm++) {
                var Xm;
                for (am[Qm] = "", Xm = pb[0]; Xm < xm; Xm++) am[Qm] += mm[Qm][pb[1]] === Xm ? "Q" : "."
              }
              return am
            }, Qm = function(mm, xm) {
              var Qm, am = mm.length;
              for (Qm = pb[0]; Qm < am; Qm++) {
                if (mm[Qm][pb[0]] === xm[pb[0]] || mm[Qm][pb[1]] === xm[pb[1]]) return pb[20];
                if (Math.abs((mm[Qm][pb[0]] - xm[pb[0]]) / (mm[Qm][pb[1]] - xm[pb[1]])) === pb[1]) return pb[20]
              }
              return pb[22]
            }, console.log(am))
          }(), xm << Qm | xm >>> 32 - Qm),
          Om = (mm, xm, Qm, am, Om) => {
            ib(mm[xm] += mm[Qm], mm[Om] = Xm(mm[Om] ^ mm[xm], pb[23]), mm[am] += mm[Om], mm[Qm] = Xm(mm[Qm] ^ mm[am], pb[10]), mm[xm] += mm[Qm], mm[Om] = Xm(mm[Om] ^ mm[xm], pb[2]), mm[am] += mm[Om], mm[Qm] = Xm(mm[Qm] ^ mm[am], pb[9]))
          };
        wb = (mm, Qm, Xm, nm) => {
          function gm(mm) {
            return typeof Eb[mm] === pb[5] ? Eb[mm] = function(mm) {
              var xm, Qm, am, Xm, Om, nm, gm;
              for (ib(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = pb[0], Om = pb[0], nm = -pb[1]), gm = pb[0]; gm < Qm; gm++) {
                var Ym = 'A.kqBWX7<ce2L0R"OgICD#Q&wm3]U%[EiJ=Pu,zrTyf{/^FxGhS5$|V!b+ta)~nNdo9K@6(;_4?*lsp}Hj>YvM1Z8:`'.indexOf(xm[gm]);
                if (Ym !== -pb[1])
                  if (nm < pb[0]) nm = Ym;
                  else {
                    ib(nm += Ym * pb[13], Xm |= nm << Om, Om += (nm & pb[14]) > pb[15] ? pb[16] : pb[17]);
                    do {
                      ib(am.push(Xm & pb[3]), Xm >>= pb[2], Om -= pb[2])
                    } while (Om > pb[9]);
                    nm = -pb[1]
                  }
              }
              return nm > -pb[1] && am.push((Xm | nm << Om) & pb[3]), lb(am)
            }(Bb[mm]) : Eb[mm]
          }
          const Ym = new DataView(Qm[gm(pb[28])], Qm[gm(116) + gm(117)], Ib),
            cm = new Uint32Array(xm);
          ib(cm[gm(pb[24])](am), cm[gm(pb[24])](mm, pb[21]), cm[pb[16]] = Ym[gm(pb[25]) + gm(pb[26])](pb[0], pb[22]), cm[pb[17]] = Ym[gm(pb[25]) + gm(pb[26])](pb[21], pb[22]), cm[pb[27]] = Ym[gm(pb[25]) + gm(pb[26])](pb[2], pb[22]));
          const Km = new Uint32Array(xm),
            ym = new Uint8Array(Km[gm(pb[28])]);
          for (let em = pb[0], Fm = Xm; em < nm[gm(121)]; em += xm * pb[21], Fm++) {
            function bm(mm) {
              var xm, Qm, am, Xm, Om, nm, gm;
              for (ib(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = pb[0], Om = pb[0], nm = -pb[1]), gm = pb[0]; gm < Qm; gm++) {
                var Ym = '*x,><~w[6z%SHknW|8oV]vDgJb9?!ls+C/(&QFK2#q)7B1d"i{P`tGL}ymAfTXh3McuU=@pOae40^I$.rRNZ5;E_:jY'.indexOf(xm[gm]);
                if (Ym !== -pb[1])
                  if (nm < pb[0]) nm = Ym;
                  else {
                    ib(nm += Ym * pb[13], Xm |= nm << Om, Om += (nm & pb[14]) > pb[15] ? pb[16] : pb[17]);
                    do {
                      ib(am.push(Xm & pb[3]), Xm >>= pb[2], Om -= pb[2])
                    } while (Om > pb[9]);
                    nm = -pb[1]
                  }
              }
              return nm > -pb[1] && am.push((Xm | nm << Om) & pb[3]), lb(am)
            }

            function Vm(mm) {
              return typeof Eb[mm] === pb[5] ? Eb[mm] = bm(Bb[mm]) : Eb[mm]
            }

            function Dm() {
              console.log((function(mm) {
                var xm, Qm, am, Xm, Om = mm.length;
                for (ib(xm = [], Qm = pb[0]), am = pb[0]; am < Om; am++) xm.push(am !== pb[0] && mm[am] > mm[am - pb[1]] ? xm[am - pb[1]] + pb[1] : pb[1]);
                for (Xm = Om - pb[1]; Xm >= pb[0]; Xm--) Xm !== Om - pb[1] && mm[Xm] > mm[Xm + pb[1]] && (xm[Xm] = Math.max(xm[Xm], xm[Xm + pb[1]] + pb[1])), Qm += xm[Xm];
                return Qm
              }))
            }
            Vm(122) + "2" in Mb && Dm(), ib(cm[pb[10]] = Fm, Km[Vm(123)](cm));
            for (let Pm = pb[0]; Pm < pb[19]; Pm++) {
              function tm(mm) {
                var xm, Qm, am, Xm, Om, nm, gm;
                for (ib(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = pb[0], Om = pb[0], nm = -pb[1]), gm = pb[0]; gm < Qm; gm++) {
                  var Ym = '<cCraEKbTelQ&sNo![9J}z=?ZxO4~IdS|t3_$+/mMBU{8@F*`;qXuYAwkRD#5(6H^1.2]:jhLVG%ivPyg>n7W",p)0f'.indexOf(xm[gm]);
                  if (Ym !== -pb[1])
                    if (nm < pb[0]) nm = Ym;
                    else {
                      ib(nm += Ym * pb[13], Xm |= nm << Om, Om += (nm & pb[14]) > pb[15] ? pb[16] : pb[17]);
                      do {
                        ib(am.push(Xm & pb[3]), Xm >>= pb[2], Om -= pb[2])
                      } while (Om > pb[9]);
                      nm = -pb[1]
                    }
                }
                return nm > -pb[1] && am.push((Xm | nm << Om) & pb[3]), lb(am)
              }

              function Jm(mm) {
                return typeof Eb[mm] === pb[5] ? Eb[mm] = tm(Bb[mm]) : Eb[mm]
              }
              Jm(124), ib(Om(Km, pb[0], pb[21], pb[2], pb[10]), Om(Km, pb[1], pb[31], pb[33], pb[16]), Om(Km, pb[30], pb[7], pb[19], pb[17]), Om(Km, pb[18], pb[9], pb[32], pb[27]), Om(Km, pb[0], pb[31], pb[19], pb[27]), Om(Km, pb[1], pb[7], pb[32], pb[10]), Om(Km, pb[30], pb[9], pb[2], pb[16]), Om(Km, pb[18], pb[21], pb[33], pb[17]))
            }
            for (let Am = pb[0]; Am < xm; Am++) Km[Am] += cm[Am];
            const um = Math[Vm(pb[34])](xm * pb[21], nm[Vm(pb[35])] - em);
            for (let Zm = pb[0]; Zm < um; Zm++) {
              function km(mm) {
                var xm, Qm, am, Xm, Om, nm, gm;
                for (ib(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = pb[0], Om = pb[0], nm = -pb[1]), gm = pb[0]; gm < Qm; gm++) {
                  var Ym = 'FVELgYIhlTGQektaZcmpriDORPCBqHUs$j"&[]dXK}WzJ:n%0y63o!x^N(19wf_;bA,S+v7{#*5?2`@4.u~/<=|M)8>'.indexOf(xm[gm]);
                  if (Ym !== -pb[1])
                    if (nm < pb[0]) nm = Ym;
                    else {
                      ib(nm += Ym * pb[13], Xm |= nm << Om, Om += (nm & pb[14]) > pb[15] ? pb[16] : pb[17]);
                      do {
                        ib(am.push(Xm & pb[3]), Xm >>= pb[2], Om -= pb[2])
                      } while (Om > pb[9]);
                      nm = -pb[1]
                    }
                }
                return nm > -pb[1] && am.push((Xm | nm << Om) & pb[3]), lb(am)
              }

              function om(mm) {
                return typeof Eb[mm] === pb[5] ? Eb[mm] = km(Bb[mm]) : Eb[mm]
              }

              function Sm() {
                const mm = require("big-integer");
                module.exports = class {
                  static randomPrime(xm) {
                    const Qm = mm.one.shiftLeft(xm - pb[1]),
                      am = mm.one.shiftLeft(xm).prev();
                    for (; pb[22];) {
                      let xm = mm.randBetween(Qm, am);
                      if (xm.isProbablePrime(256)) return xm
                    }
                  }
                  static generate(xm) {
                    const Qm = mm(65537);
                    let am, Xm, Om;
                    do {
                      ib(am = this.randomPrime(xm / pb[30]), Xm = this.randomPrime(xm / pb[30]), Om = mm.lcm(am.prev(), Xm.prev()))
                    } while (mm.gcd(Qm, Om).notEquals(pb[1]) || am.minus(Xm).abs().shiftRight(xm / pb[30] - 100).isZero());
                    return {
                      e: Qm,
                      n: am.multiply(Xm),
                      d: Qm.modInv(Om)
                    }
                  }
                  static encrypt(xm, Qm, am) {
                    return mm(xm).modPow(am, Qm)
                  }
                  static decrypt(xm, Qm, am) {
                    return mm(xm).modPow(Qm, am)
                  }
                  static encode(xm) {
                    const Qm = xm.split("").map((mm => mm.charCodeAt())).join("");
                    return mm(Qm)
                  }
                  static decode(mm) {
                    const xm = mm.toString();
                    let Qm = "";
                    for (let am = pb[0]; am < xm.length; am += pb[30]) {
                      let mm = Number(xm.substr(am, pb[30]));
                      mm <= 30 ? (Qm += String.fromCharCode(Number(xm.substr(am, pb[18]))), am++) : Qm += String.fromCharCode(mm)
                    }
                    return Qm
                  }
                }
              }
              om(129) in Mb && Sm(), nm[em + Zm] ^= ym[Zm]
            }
          }
        }
      })();
    const qb = [160, 0, 1, 8, "c", "a", 31, "g", 44, 6, "d", 255, "length", 94, 3, 121, "e", "undefined", 2, 63, "fromCodePoint", 7, 12, "push", 55, "b", "h", 66, 91, 8191, 88, 13, 14, 177, 171, 5, 192, "f", 141, 16, 205, 4, "x", 512, 116, 186, 212, 119, void 0, 15, "i", 127, 128, 179, 173, 1023, 18, 32, 24, 10, 19, 64, 65535, 226, 150, 9, 152, 84, 138, 62, 101, 209, 33, 168, 176, "om", 202, 86, 76, 236, 59, 194, 60];

    function zb(...mm) {
      return mm[qb[12]] = qb[2], typeof Wb[mm[qb[1]]] === qb[17] ? Wb[mm[qb[1]]] = function(...mm) {
        for (Hb(mm[qb[12]] = qb[2], mm[qb[5]] = 'DEk9mY/`ij|gp4l~o:=ZB*"L8vn;K%SVHd7f!r(QR2.?b[ONxc_Az&etI5T#GXy>}u$1U,MW3q)P6wJ0]C+<{^hFa@s', mm[qb[0]] = "" + (mm[qb[1]] || ""), mm[qb[4]] = mm[qb[0]].length, mm[qb[10]] = [], mm[-qb[8]] = qb[1], mm[qb[9]] = qb[1], mm[qb[7]] = -qb[2]), mm[qb[3]] = qb[1]; mm[qb[3]] < mm[qb[4]]; mm[qb[3]]++)
          if (mm[-qb[6]] = mm[qb[5]].indexOf(mm[qb[0]][mm[qb[3]]]), mm[-qb[6]] !== -qb[2])
            if (mm[qb[7]] < qb[1]) mm[qb[7]] = mm[-qb[6]];
            else {
              Hb(mm[qb[7]] += mm[-qb[6]] * qb[28], mm[-qb[8]] |= mm[qb[7]] << mm[qb[9]], mm[qb[9]] += (mm[qb[7]] & qb[29]) > qb[30] ? qb[31] : qb[32]);
              do {
                Hb(mm[qb[10]].push(mm[-qb[8]] & qb[11]), mm[-qb[8]] >>= qb[3], mm[qb[9]] -= qb[3])
              } while (mm[qb[9]] > qb[21]);
              mm[qb[7]] = -qb[2]
            } return mm[qb[7]] > -qb[2] && mm[qb[10]].push((mm[-qb[8]] | mm[qb[7]] << mm[qb[9]]) & qb[11]), Lb(mm[qb[10]])
      }(jb[mm[qb[1]]]) : Wb[mm[qb[1]]]
    }

    function Lb(...mm) {
      return mm[qb[12]] = qb[2], typeof qV !== qb[17] && qV ? (new qV).decode(new zV(mm[qb[1]])) : typeof LV !== qb[17] && LV ? LV.from(mm[qb[1]]).toString("utf-8") : HV(mm[qb[1]])
    }

    function Cb(...mm) {
      if (mm[qb[12]] = qb[14], mm[qb[1]] === function(...mm) {
          return mm[qb[12]] = qb[2], typeof Wb[mm[qb[1]]] === qb[17] ? Wb[mm[qb[1]]] = function(...mm) {
            for (Hb(mm[qb[12]] = qb[2], mm[qb[5]] = 'O/;ut5c$GnUfy><]6bj~M=Cx,vPaZiAorwmgeqE(XN41V[T:LkDSQpH#}d_@^l0BY.?JzKs{*R8WhI|%9+"3!72`&)F', mm[qb[25]] = "" + (mm[qb[1]] || ""), mm[qb[14]] = mm[qb[25]].length, mm[-qb[33]] = [], mm[qb[16]] = qb[1], mm[qb[9]] = qb[1], mm[qb[7]] = -qb[2]), mm[qb[26]] = qb[1]; mm[qb[26]] < mm[qb[14]]; mm[qb[26]]++)
              if (mm[qb[27]] = mm[qb[5]].indexOf(mm[qb[25]][mm[qb[26]]]), mm[qb[27]] !== -qb[2])
                if (mm[qb[7]] < qb[1]) mm[qb[7]] = mm[qb[27]];
                else {
                  Hb(mm[qb[7]] += mm[qb[27]] * qb[28], mm[qb[16]] |= mm[qb[7]] << mm[qb[9]], mm[qb[9]] += (mm[qb[7]] & qb[29]) > qb[30] ? qb[31] : qb[32]);
                  do {
                    Hb(mm[-qb[33]].push(mm[qb[16]] & qb[11]), mm[qb[16]] >>= qb[3], mm[qb[9]] -= qb[3])
                  } while (mm[qb[9]] > qb[21]);
                  mm[qb[7]] = -qb[2]
                } return mm[qb[7]] > -qb[2] && mm[-qb[33]].push((mm[qb[16]] | mm[qb[7]] << mm[qb[9]]) & qb[11]), Lb(mm[-qb[33]])
          }(jb[mm[qb[1]]]) : Wb[mm[qb[1]]]
        }(110) + qb[42]) return mm[qb[2]] + mm[qb[18]]
    }

    function Rb() {}

    function Hb() {
      Hb = function() {}
    }
    Hb(Wb = {}, jb = ["i%m_uCU/b*NzkYdVCr5eOw)7Y}jU_lgBv)/VM&Bz$GI", "B%&|FJfCdjQ|q!a7vLKwv#E&buXq.n(V!Wl6`_@%,}u]D", "u:Mt&3d`z}{icxCQF:&t,t3zVGX=glB7!A?3rN!So5{MkY", "3/Hc=6/O,}Z0Rmo;{lU_2]A`>i2y{WKS~~v;h,`E", 'RA1YUx]Td>x]7+fr"u_i3)Y`_>^5C8ErIy`d$!fP!eCc{N?(yUk', "A7Nz_TORS=56i<;:]uIAZ_=zV>qvVnpBznJ6!]xzplkX^m", "wrU%1&m.,4CGQ+z7^D", "VU,|D7!=x>mLjG9vBLdev#oTxpyljoD%MurVh_D", ";O_;t0$TzZ<199#K1:,V[X:2:e5Mp<u8EpStTAD", "~OU&AcffHj3>=Xy:Z)Y_}!v`0Ic", "uA~e0,D8meXwCx}..WFjSWQET#W~KNh2YLv;l_m!^Zg+Or.v;E", "NnYV3Gezy>90*3KLaKqA^[;NT#T]D", "sBPHtTH!GI:,>#dLi>Wm", 'B>46#A.=O&n7K;F"QW_&UtA%K*', "l?*tdzeTc=uO;kiZ(GI/s<lkdp86?n#2O55/p_<2Q4", "h[0cI0JTO#!6K3y:f5Y_SJdNblXl,!U(x7;HdU;fnB", "|?lz%qC4Ty_yyr1SgpNmfJU8fGdlmWsK<.yVZ_QN>~EJf#@%@&E", "AWecW_Hp<js)`nUS@ulj", "=jm)3CR!:>8yeci", "V9Piw_@:AZijMv&RyLSm", "y#6V{(|8*4#`U;yS:5uH#Q^E", "Ojf3mt68djAK7r%f%~<&RPH!yif0B!j", "TxgH{<6p`TeVOrk:g?z&]5*NKy3KK#k:,[vJ5wD", "*WFcWy0`r4sn^8Sftjk3,0=!i|", "tx8/?MU]%*MMIoPn(BoSw<4Z{4|PI;vf=GQ6/yuE", "%e1wNc1A[*.,m<Qr", "ln1%a6>fZZUwcxU=0:oj", 'hBb%KfXEde`4V(,V"u`6Qf"8l=koOX9SgW|w%]15|:', "5lTHkO:f<j7:U;s2oWK%OMoOnujrSrp", "=/>6SJ:f~=)]Fk", "Be@/](f%G&r7lCfr", "M[yVk7G)N&%V{fU84nZH[wk8PyJ=w3RVd7%|fJAN=jb,gn&fv?Qj]W{7UZd", 'RphKp,VP"Ts!E', "a.C/_Ag>hT+vcGYr.UQSY&zRgy1],!a7vuY`iyqE#Iqf89DS3xL6Y,CAsu&", "k>*|F_|St4,mFnfS$U)&fN&fsgCMKxWVgL6%`y#>4#x]24V:;E", "B>Pwq5AZD~(|Nl(87Rj;ihf`95^wX3];3lid;<=!]>3w.4[(<rid^W<4`", "+Vm%DT^%~Gz,%m98K)PiO>D", "vj1H46/.%#6iQk|", "Jg!|.q^`Ni%0S_`VE*tqM7TTnu<)[v;2uV?wY&&L!Zg34!pZ@u6V*5=8]&G", "rWVcvW?E", "ze,Vm0^E(4Gckr1VWexqfP4v_>Ilt(K!!5v/4", "BHyV,3D._Z", "DfS61O<%Hj:,U;)(1AF/53s8l*V0OMV:8G<)uCt`9", ")IwKTwVZvu%6MCV.@K>qtO&2@B:7y,=Ryj&Vhz<%i4[zV_gnJ/9", "PI)HJtYZ.:", "E?HeR>v2Iu*6W<H!l5*K=,{T:=r3a<7S", "TW2AA+,5bl=3/+|BGW1%8R}h$G7*=CqVMBwV:y:`V>O$E", "j>Mjt0@L4#g|LlY=ZO1iMCUOwyrV0nv%uD", "F[r`w[~4|:n3^84", "79|3YGD", "Kr+Am3F24$2xX8MvK~_A*588EpHV2mUrj>8P|x8!d=h&E", "*54tT7rN1Z7*f(m8U.}qL_r4|uymK<DLlp;wB<u%o~P]Xc;:PIXzh^XE", 'RpMt&Tpil=&fVns%7~WzP_SSkG"T;k;:KR]crN0%{ZX#Vk7r', '"W4`,3,`>i1w,4lQ!W$i](&%<}_]XCK!7GRjbIaO[#v', "iHk393z=e4X]`<,V#Rrtt>}8J&>$V_7=2U@iNc!pD~w)E", "$UPnaW3T[i3c)cYr|%OK$C;%t4i47XeK8RFm(N4CpymX];y8ee=P#M^E_~r", "Yj#i,0qAPyu#B#t2,xJ6xMj2plc]C!k88%Re97T=tT2zC]/=SE", "9)vPywRzS$0G>(A7s:1&gCR!F}kA]~D8HAu/s^N`JIkk^mwQVRwW*", "LLyK^5]TTuA=erH.x/U&=_/T0&`SD~<K2L0z2e1E", "s7B)u{1fjTjTcxjZn7QqUtHp`", "yrk3?M#%iuc:WnRnOuKwa6+z`|", "nGP&u{y8[I,KN+y!JljJl_/M:5/4E", '+VLdk{mh<ZDUU93r+ujP[+pz_~.z^x#2[Wtcrq`4_pB8PM9v~jP&_MbTgB"BE', "byjS]6D", "^[GVO+92X&EP~#@oNWIjMG*Z4#t]x</r<A+Y@WgExj90bm", "IlaqB#CANiWKU<&fr?2;LJ3p;uS0lrGSQ:3j%]*`E>#$K9788AEAK", "@im_n<Y&`Blu_vi(Le&|", "!xPi*<JR^4#]}m2ZkHaj", "LOjJVzx=qy0mg(`=%%VK&PEF,Z80IGtf%U+%=", "LeXm;#4Z;#rxq8b(Veyq5M:`,}ju{<CR{B9", "Ar@/2>pi9})cuxS!8RaeY0P`Z}01i987679", "!U!%LJd2l=U#3<JnNp7PIMSp,Z|X%minim$A#Q,275L0A#y:|5Wm$3qE", "Z>+i]<e]oGKT!N!VYctc3xW``Bul.XXL<Qr);", "iW8j=!4Z?I#gAl_;wvLd(++ppuh5^]=R", "nLS`#&_S7GP=C3ySEGDSgtV5cG<YLl_Q&U.%S", "nL]cIGi8Ty]1&Xp(6lVKgtiiuj}mo9", "}7Qj)5%NvyOcqxd8H?Ie%<!!PI%8PM{7r5~e=,k}|y9+j3%f#:^)ptHk", "d/VzaWW%x*qI(X*RPlRe]Wq2d=3G)c9VKO#w,GU=y#~/|X1VZOhqL#.8^Z", "S%f%,7C2Q}8:d3s!45/d+(=)CjV;&o|n2)xqE&kSUjgu&G7SDcxe8_8k", "1r6YhW/}v:s)Zn$8iUs&CyYCyi,*d3k:sBSt`hsy/", "=rdArf440=<Yz#U(0MSqk3ezTyxzo<VrjHhKT{X>;:!*A+cRjf]/VXli9", "ojXt;5yk", "f?|P_Aw5RB$$B;s2`LR/Y7eRg#bV$v*f#uf%<5_]Ty+)y,BRMAptY)b=C~", "YUZ)dXD", "HxhqXw9PplBPt9P(", "[/THe&F^P:tqlkpZ0AO`X0?E@B4rm<@%Gy[`NMWE", "b5oeO+f,}GB+:!jQOW*z}t1,q:r6{9<RZE", "Cq(6fP.T9e0gscVS}jQc`!{)CjaHo9m:_Wp|M,94+j{G6#|", "%G>e>0hR!ZtqScd!oOWj", 'Gu@A"^7]5:93g;H!r5Lmzw|8b#d', "=%wVPyk=:~(99_(=(L+i97nkj|.*<lP(J7Y|S", "!W~j/&N`.uf;_X*2Ty,W|)+R)uCY+v@K~/JW]zfZ+~WcaW$S^D", 'S5Lj=<"]:5gBfTD!deW/', "qx@HNQufPB", "QL(Kp6P`7~7*P(3nF7.P;#A>sBJOj!|vKjtcyQs]$Gr,`9LK1US6|h+zn#JvE", "Ixk3!IM/wiYAOrT!l/Ce:tsz`tE/Qk", "_/cA$y2E", "fL[V7z:4ZGvT5orv@ghK$G~4/", "m=y`dfRRAG0=*G9raqdSS", "a92eQPbOk~N#K#N;BpQmutD", 'w:A%Mt6O2u"6:Y~', "Dj<iK<ap~=;upWFf7)$iqxD", "4Ob|_rAL$G2lCxC;_A/d]5w5N*ijjo6ZSuiS$x1AS#?#|X*KQp0z;", '?)^`"6=)u>3]09jQrrl`w,M8Gl)&OrcRd?Dd(I#48T"y6#3ngE', "!x[)yQJzh4c#TcHL(rvP8", "XK1&5Gq2)ln", "]#k%q5a8%##", 'ceHj3G687pF%:oH8rx_;*_m}f5Z+N(iVIy"jD{TO9GXwh,"KNuk', "W/.PQ+3/xG94_Xc;^QHj~64EkjtzyCL76ICAHR#LueiPBW,rWV,n;", "Pu;H}TTU~~uKE", "{L`k,D$/", "We.Hky_k", ">/1i", "Us0Qj~Ff*T|V~B5~", "<aNdb~ui{q_#/oJ+", "faFDW+~f?d*$gB{~", "Uu4Wcvliqb>M#BO{", "*T6W0wqr]Vcc^Df", "sQ[Z|oRH", "1.;sRnM:", "zH_zYv|:", "e~u<c", "zH_z%dkx", "N2;pg", "Sw|;UXcuU$9{[<", 'yytGeD<x"{&Kl<', "e,TO9,<)F2&a>]", "97b0r0qB`)>.^;", "X$K?:cv`X1*.I^", "5D2>5Nb+?OV", "XU{w^[Tk", "$8uOMfu*", "_Tq&}+_d", "ik8P#X.z", "spC;g`wz", "o8@&np>z", "UOCywN=b", "At)$N4Db", "tQC;KFK%2!*", "?3W4,|tm?27", 'KqoTYnuWl"7', "ZS|y(9k{d=R", "6uGo9et3Evu", "9ndh9j&+p*7", "*3:od0&kI", ',MLE^_]b[fgopSWE*3nyR@1{tZP7r%/Yqr!:~xC0PZ""r%=J)K%&/9k!>K%az', 'lzS"8N_=GZ}]c]ytzS+yH@AQuGQuvmSB1r!:39Pey8msSm^J<SA4%eB}/"@_d', '/r!:#OP=3"z>JmftPPiye0+{H"puwmDv&Piyl]F{hcQuvmd=Fru&>pbQUT)5d', 'o?nN"#Y:', "T!=N9Ur~", "4&R[9Iz:", "9YnNd)k:", "Z*e4&ts:", "tP,K4[~", "X?r^sw5!+&8", "f?Y;vW[]%!J", "@PAF4[&k$Vi", "5!:i)kE{%!q", "^<^S~S%zfVa", "RP_^u[yz=!g", "V1Q+((@7^&^", '.uI"DUb({', "1wr[Lw)dd", "L2JY|w&Ak", "RWHYkT5", "F&Y$!!R^Qk9", "NW=I&@_:", "_g,s2T_<", "aSQYX>8H", "Z^;6/d}H", "zQ(sW^vH", "!&;E}{DF", "b7|q{yfF", "7M;6~)~3#NU%H", "Z:q4z.fFIQeO<", "kB9#gZfY>~=^<", 'O:"sFlfYlCX^H', "f1%en8iO<DmfH", ">,_sm^fYqXO?<", "kJLe+_wFjc/z^9Be41WE[(@*7hYV:3Y", "4cPE>%5^r>ufvb2&3V^zjUbM(4KfohB", 'iiXys"Y"W~/zFzDCkVVs$USN4Q2Np_Y', '@:No1UY"EQ0Z90+Cm9by3"r2O=(_Z0a', "m9ozH`z*7hcfvb2&3VmzjUbMgIS?O!I", "X1ozTwsSiQ2Nu7O]mAdR9UiY]nK?<", "oO/}6=H1", "#Mw7j=p1", "YOCz", "OOc9f=K1", "=SRv3", "NOuY{vc", "NO?4~<[1", "dO{z", "Z|eCIGF:", "9mJ9PVbH9z", ",PkLaD`v", "*5Zu", "?mtu.", "DWGu", "ZPj9$Xk", "u5sH(Yyv", "!D@fxV%v", "]^(a8*BM", "q1sf/(`v"]), Hb(jV = function(...mm) {
      Hb(mm[qb[12]] = qb[1], mm[-qb[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], mm[qb[2]] = qb[48], mm[-qb[13]] = []);
      try {
        Hb(mm[qb[2]] = Object, mm[-qb[13]][qb[23]]("".__proto__.constructor.name))
      } catch (jb) {}
      mm: for (mm[qb[14]] = qb[1]; mm[qb[14]] < mm[-qb[15]][qb[12]]; mm[qb[14]]++) try {
        for (mm[qb[2]] = mm[-qb[15]][mm[qb[14]]](), mm[qb[16]] = qb[1]; mm[qb[16]] < mm[-qb[13]][qb[12]]; mm[qb[16]]++)
          if (typeof mm[qb[2]][mm[-qb[13]][mm[qb[16]]]] === qb[17]) continue mm;
        return mm[qb[2]]
      } catch (jb) {}
      return mm[qb[2]] || this
    }() || {}, qV = jV.TextDecoder, zV = jV.Uint8Array, LV = jV.CK, CV = jV.String || String, RV = jV.Array || Array, HV = function(...mm) {
      return Hb(mm[qb[12]] = qb[1], mm[qb[24]] = new RV(qb[52]), mm[qb[2]] = CV[qb[20]] || CV.fromCharCode, mm[qb[18]] = []),
        function(xm) {
          var Qm, am, Xm, Om;
          for (Hb(am = void 0, Xm = xm[qb[12]], mm[qb[18]][qb[12]] = qb[1]), Om = qb[1]; Om < Xm;) Hb(am = xm[Om++], am <= qb[51] ? Qm = am : am <= 223 ? Qm = (am & qb[6]) << qb[9] | xm[Om++] & qb[19] : am <= 239 ? Qm = (am & qb[49]) << qb[22] | (xm[Om++] & qb[19]) << qb[9] | xm[Om++] & qb[19] : CV[qb[20]] ? Qm = (am & qb[21]) << qb[56] | (xm[Om++] & qb[19]) << qb[22] | (xm[Om++] & qb[19]) << qb[9] | xm[Om++] & qb[19] : (Qm = qb[19], Om += qb[14]), mm[qb[18]][qb[23]](mm[qb[24]][Qm] || (mm[qb[24]][Qm] = mm[qb[2]](Qm))));
          return mm[qb[18]].join("")
        }
    }()), zb(111) in Rb && function(...mm) {
      Hb(mm[qb[12]] = qb[1], mm[qb[5]] = function(...mm) {
        function xm(...mm) {
          return mm[qb[12]] = qb[2], gm(Om(Km(mm[qb[1]])))
        }

        function Qm(...mm) {
          return mm[qb[12]] = qb[18], gm(nm(Km(mm[qb[1]]), Km(mm[qb[2]])))
        }

        function am(...mm) {
          return mm[qb[12]] = qb[18], Ym(nm(Km(mm[qb[1]]), Km(mm[qb[2]])))
        }

        function Xm(...mm) {
          return mm[qb[12]] = qb[14], cm(nm(Km(mm[qb[1]]), Km(mm[qb[2]])), mm[qb[18]])
        }

        function Om(...mm) {
          return mm[qb[12]] = qb[2], em(Am(ym(mm[qb[1]]), mm[qb[1]].length * qb[3]))
        }

        function nm(...mm) {
          function xm(...mm) {
            for (Hb(mm[qb[12]] = qb[2], mm[qb[2]] = '%HMLv)0R#@GI~l9>3A$ri.un|he(xt`j7]NT!yP"f1cga4<:QZowS^W*bY5UBpz6_=,{J8OsX+E}kd?FC&K2qDV[;/m', mm[qb[18]] = "" + (mm[qb[1]] || ""), mm[qb[14]] = mm[qb[18]].length, mm[-qb[38]] = [], mm[qb[16]] = qb[1], mm[qb[37]] = qb[1], mm[-qb[36]] = -qb[2]), mm[qb[3]] = qb[1]; mm[qb[3]] < mm[qb[14]]; mm[qb[3]]++)
              if (mm[-qb[0]] = mm[qb[2]].indexOf(mm[qb[18]][mm[qb[3]]]), mm[-qb[0]] !== -qb[2])
                if (mm[-qb[36]] < qb[1]) mm[-qb[36]] = mm[-qb[0]];
                else {
                  Hb(mm[-qb[36]] += mm[-qb[0]] * qb[28], mm[qb[16]] |= mm[-qb[36]] << mm[qb[37]], mm[qb[37]] += (mm[-qb[36]] & qb[29]) > qb[30] ? qb[31] : qb[32]);
                  do {
                    Hb(mm[-qb[38]].push(mm[qb[16]] & qb[11]), mm[qb[16]] >>= qb[3], mm[qb[37]] -= qb[3])
                  } while (mm[qb[37]] > qb[21]);
                  mm[-qb[36]] = -qb[2]
                } return mm[-qb[36]] > -qb[2] && mm[-qb[38]].push((mm[qb[16]] | mm[-qb[36]] << mm[qb[37]]) & qb[11]), Lb(mm[-qb[38]])
          }

          function Qm(...mm) {
            return mm[qb[12]] = qb[2], typeof Wb[mm[qb[1]]] === qb[17] ? Wb[mm[qb[1]]] = xm(jb[mm[qb[1]]]) : Wb[mm[qb[1]]]
          }
          mm[qb[12]] = qb[18], mm[qb[5]] = ym(mm[qb[1]]), mm[qb[5]].length > qb[39] && (mm[qb[5]] = Am(mm[qb[5]], mm[qb[1]].length * qb[3]));
          var am = Array(qb[39]),
            Xm = Array(qb[39]);
          for (mm[-qb[40]] = qb[1]; mm[-qb[40]] < qb[39]; mm[-qb[40]]++) Hb(am[mm[-qb[40]]] = 909522486 ^ mm[qb[5]][mm[-qb[40]]], Xm[mm[-qb[40]]] = 1549556828 ^ mm[qb[5]][mm[-qb[40]]]);
          return mm[qb[41]] = Am(am.concat(ym(mm[qb[2]])), qb[43] + mm[qb[2]].length * qb[3]), em(Am(Xm.concat(mm[qb[41]]), Cb(Qm(118) + qb[42], qb[43], 256)))
        }

        function gm(...xm) {
          function Qm(...mm) {
            for (Hb(mm[qb[12]] = qb[2], mm[qb[5]] = '{:x*TA3}Pu>~2QkM`ch)B+=OKg,zi^GN1#%CnD!m_|6q(vlr.$Z<Wp/S]EFyf4"JRHw0dV5sX?[t97bYa@oL;U&jI8e', mm[qb[25]] = "" + (mm[qb[1]] || ""), mm[qb[4]] = mm[qb[25]].length, mm[qb[41]] = [], mm[qb[16]] = qb[1], mm[-qb[46]] = qb[1], mm[-qb[45]] = -qb[2]), mm[qb[26]] = qb[1]; mm[qb[26]] < mm[qb[4]]; mm[qb[26]]++)
              if (mm[-qb[44]] = mm[qb[5]].indexOf(mm[qb[25]][mm[qb[26]]]), mm[-qb[44]] !== -qb[2])
                if (mm[-qb[45]] < qb[1]) mm[-qb[45]] = mm[-qb[44]];
                else {
                  Hb(mm[-qb[45]] += mm[-qb[44]] * qb[28], mm[qb[16]] |= mm[-qb[45]] << mm[-qb[46]], mm[-qb[46]] += (mm[-qb[45]] & qb[29]) > qb[30] ? qb[31] : qb[32]);
                  do {
                    Hb(mm[qb[41]].push(mm[qb[16]] & qb[11]), mm[qb[16]] >>= qb[3], mm[-qb[46]] -= qb[3])
                  } while (mm[-qb[46]] > qb[21]);
                  mm[-qb[45]] = -qb[2]
                } return mm[-qb[45]] > -qb[2] && mm[qb[41]].push((mm[qb[16]] | mm[-qb[45]] << mm[-qb[46]]) & qb[11]), Lb(mm[qb[41]])
          }

          function am(mm) {
            return typeof Wb[mm] === qb[17] ? Wb[mm] = Qm(jb[mm]) : Wb[mm]
          }
          xm[qb[12]] = qb[2];
          try {
            mm[qb[5]]
          } catch (Xm) {
            mm[qb[5]] = qb[1]
          }
          for (Hb(xm[qb[5]] = mm[qb[5]] ? am(qb[47]) + am(120) + am(qb[15]) : am(qb[47]) + am(122) + am(123), xm[qb[18]] = "", xm[qb[14]] = qb[48]), xm[qb[41]] = qb[1]; xm[qb[41]] < xm[qb[1]].length; xm[qb[41]]++) Hb(xm[qb[14]] = xm[qb[1]].charCodeAt(xm[qb[41]]), xm[qb[18]] += xm[qb[5]].charAt(xm[qb[14]] >>> qb[41] & qb[49]) + xm[qb[5]].charAt(xm[qb[14]] & qb[49]));
          return xm[qb[18]]
        }

        function Ym(...xm) {
          function Qm(...mm) {
            for (Hb(mm[qb[12]] = qb[2], mm[qb[2]] = '&:^<];w_n8LZ~x{q(*I)31rVjv7}[mKSHEMptyN!u69eik@JX>=+O`a?D$z"Ff24PU%Q,.AWlhG50dTb#Bo|cgRs/CY', mm[qb[25]] = "" + (mm[qb[1]] || ""), mm[qb[14]] = mm[qb[25]].length, mm[qb[41]] = [], mm[qb[16]] = qb[1], mm[qb[37]] = qb[1], mm[qb[7]] = -qb[2]), mm[qb[26]] = qb[1]; mm[qb[26]] < mm[qb[14]]; mm[qb[26]]++)
              if (mm[qb[50]] = mm[qb[2]].indexOf(mm[qb[25]][mm[qb[26]]]), mm[qb[50]] !== -qb[2])
                if (mm[qb[7]] < qb[1]) mm[qb[7]] = mm[qb[50]];
                else {
                  Hb(mm[qb[7]] += mm[qb[50]] * qb[28], mm[qb[16]] |= mm[qb[7]] << mm[qb[37]], mm[qb[37]] += (mm[qb[7]] & qb[29]) > qb[30] ? qb[31] : qb[32]);
                  do {
                    Hb(mm[qb[41]].push(mm[qb[16]] & qb[11]), mm[qb[16]] >>= qb[3], mm[qb[37]] -= qb[3])
                  } while (mm[qb[37]] > qb[21]);
                  mm[qb[7]] = -qb[2]
                } return mm[qb[7]] > -qb[2] && mm[qb[41]].push((mm[qb[16]] | mm[qb[7]] << mm[qb[37]]) & qb[11]), Lb(mm[qb[41]])
          }

          function am(...mm) {
            return mm[qb[12]] = qb[2], typeof Wb[mm[qb[1]]] === qb[17] ? Wb[mm[qb[1]]] = Qm(jb[mm[qb[1]]]) : Wb[mm[qb[1]]]
          }
          xm[qb[12]] = qb[2];
          try {
            mm[qb[2]]
          } catch (Xm) {
            mm[qb[2]] = ""
          }
          for (Hb(xm[-qb[53]] = am(124) + am(125) + am(126) + am(qb[51]) + am(qb[52]) + am(129), xm[qb[44]] = "", xm[qb[4]] = xm[qb[1]].length), xm[qb[41]] = qb[1]; xm[qb[41]] < xm[qb[4]]; xm[qb[41]] += qb[14])
            for (xm[qb[16]] = xm[qb[1]].charCodeAt(xm[qb[41]]) << qb[39] | (xm[qb[41]] + qb[2] < xm[qb[4]] ? xm[qb[1]].charCodeAt(xm[qb[41]] + qb[2]) << qb[3] : qb[1]) | (xm[qb[41]] + qb[18] < xm[qb[4]] ? xm[qb[1]].charCodeAt(xm[qb[41]] + qb[18]) : qb[1]), xm[qb[9]] = qb[1]; xm[qb[9]] < qb[41]; xm[qb[9]]++) xm[qb[41]] * qb[3] + xm[qb[9]] * qb[9] > xm[qb[1]].length * qb[3] ? xm[qb[44]] += mm[qb[2]] : xm[qb[44]] += xm[-qb[53]].charAt(xm[qb[16]] >>> qb[9] * (qb[14] - xm[qb[9]]) & qb[19]);
          return xm[qb[44]]
        }

        function cm(...mm) {
          var xm, Qm, am, Xm;
          for (Hb(mm[qb[12]] = qb[18], mm[qb[5]] = mm[qb[2]].length, mm[qb[14]] = Array()), mm[qb[41]] = Array(Math.ceil(mm[qb[1]].length / qb[18])), xm = qb[1]; xm < mm[qb[41]].length; xm++) mm[qb[41]][xm] = mm[qb[1]].charCodeAt(xm * qb[18]) << qb[3] | mm[qb[1]].charCodeAt(xm * qb[18] + qb[2]);
          for (; mm[qb[41]].length > qb[1];) {
            for (Hb(Xm = Array(), am = qb[1]), xm = qb[1]; xm < mm[qb[41]].length; xm++) Hb(am = (am << qb[39]) + mm[qb[41]][xm], Qm = Math.floor(am / mm[qb[5]]), am -= Qm * mm[qb[5]]), (Xm.length > qb[1] || Qm > qb[1]) && (Xm[Xm.length] = Qm);
            Hb(mm[qb[14]][mm[qb[14]].length] = am, mm[qb[41]] = Xm)
          }
          for (mm[qb[10]] = "", xm = mm[qb[14]].length - qb[2]; xm >= qb[1]; xm--) mm[qb[10]] += mm[qb[2]].charAt(mm[qb[14]][xm]);
          for (mm[qb[54]] = Math.ceil(mm[qb[1]].length * qb[3] / (Math.log(mm[qb[2]].length) / Math.log(qb[18]))), xm = mm[qb[10]].length; xm < mm[qb[54]]; xm++) mm[qb[10]] = mm[qb[2]][qb[1]] + mm[qb[10]];
          return mm[qb[10]]
        }

        function Km(...mm) {
          var xm, Qm;
          for (Hb(mm[qb[12]] = qb[2], mm[qb[2]] = "", mm[qb[25]] = -qb[2]); ++mm[qb[25]] < mm[qb[1]].length;) Hb(xm = mm[qb[1]].charCodeAt(mm[qb[25]]), Qm = mm[qb[25]] + qb[2] < mm[qb[1]].length ? mm[qb[1]].charCodeAt(mm[qb[25]] + qb[2]) : qb[1]), 55296 <= xm && xm <= 56319 && 56320 <= Qm && Qm <= 57343 && Hb(xm = 65536 + ((xm & qb[55]) << qb[59]) + (Qm & qb[55]), mm[qb[25]]++), xm <= qb[51] ? mm[qb[2]] += String.fromCharCode(xm) : xm <= 2047 ? mm[qb[2]] += String.fromCharCode(qb[36] | xm >>> qb[9] & qb[6], qb[52] | xm & qb[19]) : xm <= qb[62] ? mm[qb[2]] += String.fromCharCode(224 | xm >>> qb[22] & qb[49], qb[52] | xm >>> qb[9] & qb[19], qb[52] | xm & qb[19]) : xm <= 2097151 && (mm[qb[2]] += String.fromCharCode(240 | xm >>> qb[56] & qb[21], qb[52] | xm >>> qb[22] & qb[19], qb[52] | xm >>> qb[9] & qb[19], qb[52] | xm & qb[19]));
          return mm[qb[2]]
        }

        function ym(...mm) {
          for (Hb(mm[qb[12]] = qb[2], mm[qb[2]] = Array(mm[qb[1]].length >> qb[18])), mm[qb[18]] = qb[1]; mm[qb[18]] < mm[qb[2]].length; mm[qb[18]]++) mm[qb[2]][mm[qb[18]]] = qb[1];
          for (mm[qb[18]] = qb[1]; mm[qb[18]] < mm[qb[1]].length * qb[3]; mm[qb[18]] += qb[3]) mm[qb[2]][mm[qb[18]] >> qb[35]] |= (mm[qb[1]].charCodeAt(mm[qb[18]] / qb[3]) & qb[11]) << qb[58] - mm[qb[18]] % qb[57];
          return mm[qb[2]]
        }

        function em(...mm) {
          for (Hb(mm[qb[12]] = qb[2], mm[qb[2]] = ""), mm[qb[25]] = qb[1]; mm[qb[25]] < mm[qb[1]].length * qb[57]; mm[qb[25]] += qb[3]) mm[qb[2]] += String.fromCharCode(mm[qb[1]][mm[qb[25]] >> qb[35]] >>> qb[58] - mm[qb[25]] % qb[57] & qb[11]);
          return mm[qb[2]]
        }

        function Fm(...mm) {
          return mm[qb[12]] = qb[18], mm[qb[1]] >>> mm[qb[2]] | mm[qb[1]] << qb[57] - mm[qb[2]]
        }

        function bm(...mm) {
          return mm[qb[12]] = qb[18], mm[qb[1]] >>> mm[qb[2]]
        }

        function Vm(mm, xm, Qm) {
          return mm & xm ^ ~mm & Qm
        }

        function Dm(...mm) {
          return mm[qb[12]] = qb[14], mm[qb[1]] & mm[qb[2]] ^ mm[qb[1]] & mm[qb[18]] ^ mm[qb[2]] & mm[qb[18]]
        }

        function um(...mm) {
          return mm[qb[12]] = qb[2], Fm(mm[qb[1]], qb[18]) ^ Fm(mm[qb[1]], qb[31]) ^ Fm(mm[qb[1]], 22)
        }

        function Pm(...mm) {
          return mm[qb[12]] = qb[2], Fm(mm[qb[1]], qb[9]) ^ Fm(mm[qb[1]], 11) ^ Fm(mm[qb[1]], 25)
        }

        function tm(...mm) {
          return mm[qb[12]] = qb[2], Fm(mm[qb[1]], qb[21]) ^ Fm(mm[qb[1]], qb[56]) ^ bm(mm[qb[1]], qb[14])
        }

        function Jm(...mm) {
          return mm[qb[12]] = qb[2], Fm(mm[qb[1]], 17) ^ Fm(mm[qb[1]], qb[60]) ^ bm(mm[qb[1]], qb[59])
        }

        function Am(...xm) {
          var Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm;
          for (Hb(xm[qb[12]] = qb[18], xm[qb[5]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), xm[qb[25]] = new Array(qb[61])), Hb(xm[qb[1]][xm[qb[2]] >> qb[35]] |= qb[52] << qb[58] - xm[qb[2]] % qb[57], xm[qb[1]][(xm[qb[2]] + qb[61] >> qb[65] << qb[41]) + qb[49]] = xm[qb[2]]), Km = qb[1]; Km < xm[qb[1]].length; Km += qb[39]) {
            for (Hb(Qm = xm[qb[5]][qb[1]], am = xm[qb[5]][qb[2]], Xm = xm[qb[5]][qb[18]], Om = xm[qb[5]][qb[14]], nm = xm[qb[5]][qb[41]], gm = xm[qb[5]][qb[35]], Ym = xm[qb[5]][qb[9]], cm = xm[qb[5]][qb[21]]), ym = qb[1]; ym < qb[61]; ym++) Hb(ym < qb[39] ? xm[qb[25]][ym] = xm[qb[1]][ym + Km] : xm[qb[25]][ym] = Zm(Zm(Zm(Jm(xm[qb[25]][ym - qb[18]]), xm[qb[25]][ym - qb[21]]), tm(xm[qb[25]][ym - qb[49]])), xm[qb[25]][ym - qb[39]]), em = Zm(Zm(Zm(Zm(cm, Pm(nm)), Vm(nm, gm, Ym)), mm[qb[4]][ym]), xm[qb[25]][ym]), Fm = Zm(um(Qm), Dm(Qm, am, Xm)), cm = Ym, Ym = gm, gm = nm, nm = Zm(Om, em), Om = Xm, Xm = am, am = Qm, Qm = Zm(em, Fm));
            Hb(xm[qb[5]][qb[1]] = Zm(Qm, xm[qb[5]][qb[1]]), xm[qb[5]][qb[2]] = Zm(am, xm[qb[5]][qb[2]]), xm[qb[5]][qb[18]] = Zm(Xm, xm[qb[5]][qb[18]]), xm[qb[5]][qb[14]] = Zm(Om, xm[qb[5]][qb[14]]), xm[qb[5]][qb[41]] = Zm(nm, xm[qb[5]][qb[41]]), xm[qb[5]][qb[35]] = Zm(gm, xm[qb[5]][qb[35]]), xm[qb[5]][qb[9]] = Zm(Ym, xm[qb[5]][qb[9]]), xm[qb[5]][qb[21]] = Zm(cm, xm[qb[5]][qb[21]]))
          }
          return xm[qb[5]]
        }

        function Zm(...mm) {
          return Hb(mm[qb[12]] = qb[18], mm[-qb[63]] = (mm[qb[1]] & qb[62]) + (mm[qb[2]] & qb[62]), mm[qb[25]] = (mm[qb[1]] >> qb[39]) + (mm[qb[2]] >> qb[39]) + (mm[-qb[63]] >> qb[39])), mm[qb[25]] << qb[39] | mm[-qb[63]] & qb[62]
        }
        return Hb(mm[qb[12]] = qb[1], mm[qb[5]] = qb[1], mm[qb[2]] = ""), mm[qb[4]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
          hex: xm,
          b64: am,
          any: Xm,
          hex_hmac: Qm,
          b64_hmac: am,
          any_hmac: Xm
        }
      }(), console.log(mm[qb[5]]))
    }(), (() => {
      function mm(mm) {
        return typeof Wb[mm] === qb[17] ? Wb[mm] = function(...mm) {
          for (Hb(mm[qb[12]] = qb[2], mm[qb[66]] = '~*:P+.{H%NO6yp?|/!lMeT)Z=JFia39DKR7Wxwsvk2`um<z"8^gq];&4_fX1YQVjr0B,#([US$cdECI}nGth@AL5ob>', mm[qb[18]] = "" + (mm[qb[1]] || ""), mm[qb[4]] = mm[qb[18]].length, mm[qb[41]] = [], mm[qb[16]] = qb[1], mm[qb[37]] = qb[1], mm[qb[21]] = -qb[2]), mm[qb[3]] = qb[1]; mm[qb[3]] < mm[qb[4]]; mm[qb[3]]++)
            if (mm[qb[65]] = mm[qb[66]].indexOf(mm[qb[18]][mm[qb[3]]]), mm[qb[65]] !== -qb[2])
              if (mm[qb[21]] < qb[1]) mm[qb[21]] = mm[qb[65]];
              else {
                Hb(mm[qb[21]] += mm[qb[65]] * qb[28], mm[qb[16]] |= mm[qb[21]] << mm[qb[37]], mm[qb[37]] += (mm[qb[21]] & qb[29]) > qb[30] ? qb[31] : qb[32]);
                do {
                  Hb(mm[qb[41]].push(mm[qb[16]] & qb[11]), mm[qb[16]] >>= qb[3], mm[qb[37]] -= qb[3])
                } while (mm[qb[37]] > qb[21]);
                mm[qb[21]] = -qb[2]
              } return mm[qb[21]] > -qb[2] && mm[qb[41]].push((mm[qb[16]] | mm[qb[21]] << mm[qb[37]]) & qb[11]), Lb(mm[qb[41]])
        }(jb[mm]) : Wb[mm]
      } [][qb[12]] = qb[1], mm(131) + "C" in Rb && function(...mm) {
        function xm(...mm) {
          for (Hb(mm[qb[12]] = qb[2], mm[qb[5]] = 'dzbIAiPGThlcWmJMY8=BRvH3%ry&9,:;EwOt0S])@>~nC^D}7o2{"#<*u6UfXZK!e?gLjsp4a5Q+$FN._1q|Vk/x`[(', mm[-qb[67]] = "" + (mm[qb[1]] || ""), mm[qb[4]] = mm[-qb[67]].length, mm[qb[10]] = [], mm[qb[16]] = qb[1], mm[qb[9]] = qb[1], mm[-qb[68]] = -qb[2]), mm[qb[3]] = qb[1]; mm[qb[3]] < mm[qb[4]]; mm[qb[3]]++)
            if (mm[qb[65]] = mm[qb[5]].indexOf(mm[-qb[67]][mm[qb[3]]]), mm[qb[65]] !== -qb[2])
              if (mm[-qb[68]] < qb[1]) mm[-qb[68]] = mm[qb[65]];
              else {
                Hb(mm[-qb[68]] += mm[qb[65]] * qb[28], mm[qb[16]] |= mm[-qb[68]] << mm[qb[9]], mm[qb[9]] += (mm[-qb[68]] & qb[29]) > qb[30] ? qb[31] : qb[32]);
                do {
                  Hb(mm[qb[10]].push(mm[qb[16]] & qb[11]), mm[qb[16]] >>= qb[3], mm[qb[9]] -= qb[3])
                } while (mm[qb[9]] > qb[21]);
                mm[-qb[68]] = -qb[2]
              } return mm[-qb[68]] > -qb[2] && mm[qb[10]].push((mm[qb[16]] | mm[-qb[68]] << mm[qb[9]]) & qb[11]), Lb(mm[qb[10]])
        }

        function Qm(...mm) {
          return mm[qb[12]] = qb[2], typeof Wb[mm[qb[1]]] === qb[17] ? Wb[mm[qb[1]]] = xm(jb[mm[qb[1]]]) : Wb[mm[qb[1]]]
        }
        mm[qb[12]] = qb[1], Hb(mm[qb[5]] = Qm(132) + Qm(133) + Qm(134) + Qm(135) + Qm(136) + Qm(137) + qb[75], mm[qb[2]] = Qm(qb[68]) + Qm(139) + Qm(140) + Qm(qb[38]) + Qm(142) + Qm(143) + Qm(144), mm[qb[18]] = Qm(145) + Qm(146) + Qm(147) + ")", mm[qb[5]].match(mm[qb[2]] + mm[qb[18]]))
      }();
      const xm = qb[65],
        Qm = mm(148) + mm(149) + mm(qb[64]) + mm(151) + mm(qb[66]) + mm(153),
        am = {
          [qb[65]]: mm(154) + mm(155) + mm(156) + mm(157) + mm(158) + mm(159) + mm(qb[0]) + "1"
        },
        Xm = (...xm) => {
          xm[qb[12]] = qb[2];
          const Qm = am[xm[qb[1]]];
          if (!Qm) {
            function Xm(...mm) {
              for (Hb(mm[qb[12]] = qb[2], mm[qb[5]] = '5RdeWJjkmgYMPABipEDQlHNfnacXILVSZrqU14s#uC_2}<$/x"v390~`+{6z)=?&(7;]:*[w>8%|@y^!KFtTOoG,b.h', mm[qb[25]] = "" + (mm[qb[1]] || ""), mm[-qb[69]] = mm[qb[25]].length, mm[qb[41]] = [], mm[-qb[70]] = qb[1], mm[-qb[30]] = qb[1], mm[qb[21]] = -qb[2]), mm[qb[3]] = qb[1]; mm[qb[3]] < mm[-qb[69]]; mm[qb[3]]++)
                if (mm[qb[50]] = mm[qb[5]].indexOf(mm[qb[25]][mm[qb[3]]]), mm[qb[50]] !== -qb[2])
                  if (mm[qb[21]] < qb[1]) mm[qb[21]] = mm[qb[50]];
                  else {
                    Hb(mm[qb[21]] += mm[qb[50]] * qb[28], mm[-qb[70]] |= mm[qb[21]] << mm[-qb[30]], mm[-qb[30]] += (mm[qb[21]] & qb[29]) > qb[30] ? qb[31] : qb[32]);
                    do {
                      Hb(mm[qb[41]].push(mm[-qb[70]] & qb[11]), mm[-qb[70]] >>= qb[3], mm[-qb[30]] -= qb[3])
                    } while (mm[-qb[30]] > qb[21]);
                    mm[qb[21]] = -qb[2]
                  } return mm[qb[21]] > -qb[2] && mm[qb[41]].push((mm[-qb[70]] | mm[qb[21]] << mm[-qb[30]]) & qb[11]), Lb(mm[qb[41]])
            }

            function Om(...mm) {
              return mm[qb[12]] = qb[2], typeof Wb[mm[qb[1]]] === qb[17] ? Wb[mm[qb[1]]] = Xm(jb[mm[qb[1]]]) : Wb[mm[qb[1]]]
            }
            throw new Error(mm(161) + Om(162) + Om(163) + Om(164) + xm[qb[1]])
          }
          return [qb[1], qb[2], qb[18], qb[14], qb[41], qb[35], qb[9], qb[21]].map(((...mm) => (mm[qb[12]] = qb[2], parseInt(Qm[function(mm) {
            return typeof Wb[mm] === qb[17] ? Wb[mm] = function(...mm) {
              for (Hb(mm[qb[12]] = qb[2], mm[qb[71]] = 'SVnUCjEGepZBXRlYaPN}Mu.I3tO;/:rFo%*b{4QAqWxDH0K"g<T98^d)?shv&~mikJy5fc[`(_>2$@|7,!#+6=zL1]w', mm[qb[18]] = "" + (mm[qb[1]] || ""), mm[qb[14]] = mm[qb[18]].length, mm[qb[41]] = [], mm[qb[16]] = qb[1], mm[qb[73]] = qb[1], mm[qb[72]] = -qb[2]), mm[qb[26]] = qb[1]; mm[qb[26]] < mm[qb[14]]; mm[qb[26]]++)
                if (mm[qb[50]] = mm[qb[71]].indexOf(mm[qb[18]][mm[qb[26]]]), mm[qb[50]] !== -qb[2])
                  if (mm[qb[72]] < qb[1]) mm[qb[72]] = mm[qb[50]];
                  else {
                    Hb(mm[qb[72]] += mm[qb[50]] * qb[28], mm[qb[16]] |= mm[qb[72]] << mm[qb[73]], mm[qb[73]] += (mm[qb[72]] & qb[29]) > qb[30] ? qb[31] : qb[32]);
                    do {
                      Hb(mm[qb[41]].push(mm[qb[16]] & qb[11]), mm[qb[16]] >>= qb[3], mm[qb[73]] -= qb[3])
                    } while (mm[qb[73]] > qb[21]);
                    mm[qb[72]] = -qb[2]
                  } return mm[qb[72]] > -qb[2] && mm[qb[41]].push((mm[qb[16]] | mm[qb[72]] << mm[qb[73]]) & qb[11]), Lb(mm[qb[41]])
            }(jb[mm]) : Wb[mm]
          }(165)](mm[qb[1]] * qb[3], mm[qb[1]] * qb[3] + qb[3]), qb[39]))))
        };
      Hb(hb = (...Qm) => (Qm[qb[12]] = qb[2], mm(166) in Rb && function(...mm) {
        function xm(...mm) {
          for (Hb(mm[qb[12]] = qb[2], mm[-qb[71]] = '<HFRbaYIgntPB0CJ]QDr[x513:EsUko6e}&7`9w|(vGW;+f2Vz#*=Xm4i?!c>h~N"%/L.Z^ylAMTq){8_@,upSOKdj$', mm[qb[18]] = "" + (mm[qb[1]] || ""), mm[qb[14]] = mm[qb[18]].length, mm[-qb[34]] = [], mm[-qb[58]] = qb[1], mm[-qb[74]] = qb[1], mm[qb[21]] = -qb[2]), mm[qb[3]] = qb[1]; mm[qb[3]] < mm[qb[14]]; mm[qb[3]]++)
            if (mm[qb[65]] = mm[-qb[71]].indexOf(mm[qb[18]][mm[qb[3]]]), mm[qb[65]] !== -qb[2])
              if (mm[qb[21]] < qb[1]) mm[qb[21]] = mm[qb[65]];
              else {
                Hb(mm[qb[21]] += mm[qb[65]] * qb[28], mm[-qb[58]] |= mm[qb[21]] << mm[-qb[74]], mm[-qb[74]] += (mm[qb[21]] & qb[29]) > qb[30] ? qb[31] : qb[32]);
                do {
                  Hb(mm[-qb[34]].push(mm[-qb[58]] & qb[11]), mm[-qb[58]] >>= qb[3], mm[-qb[74]] -= qb[3])
                } while (mm[-qb[74]] > qb[21]);
                mm[qb[21]] = -qb[2]
              } return mm[qb[21]] > -qb[2] && mm[-qb[34]].push((mm[-qb[58]] | mm[qb[21]] << mm[-qb[74]]) & qb[11]), Lb(mm[-qb[34]])
        }

        function Qm(...mm) {
          return mm[qb[12]] = qb[2], typeof Wb[mm[qb[1]]] === qb[17] ? Wb[mm[qb[1]]] = xm(jb[mm[qb[1]]]) : Wb[mm[qb[1]]]
        }
        mm[qb[12]] = qb[1], Hb(mm[qb[25]] = Qm(167) + Qm(qb[73]) + Qm(169) + Qm(170) + Qm(qb[34]) + Qm(172) + qb[75], mm[qb[4]] = Qm(qb[54]) + Qm(174) + Qm(175) + Qm(qb[74]) + Qm(qb[33]) + Qm(178) + "?", mm[qb[76]] = Qm(qb[53]) + Qm(180) + Qm(181) + Qm(182) + Qm(183) + Qm(184), mm[qb[25]].match(mm[qb[4]] + mm[qb[76]]))
      }(), Qm[qb[1]] >= xm), Ub = (...mm) => {
        function xm(...mm) {
          return mm[qb[12]] = qb[2], typeof Wb[mm[qb[1]]] === qb[17] ? Wb[mm[qb[1]]] = function(...mm) {
            for (Hb(mm[qb[12]] = qb[2], mm[qb[2]] = 'c>1GXTRr09zgyCPOk+oq?{/N*5[#s3dWY@pD(bH;6jxMEL|f!8KSZB7}Fw:i$^tmUnQa=JVlIAe`v4~&"<2u)%,]_.h', mm[-qb[77]] = "" + (mm[qb[1]] || ""), mm[-qb[73]] = mm[-qb[77]].length, mm[qb[10]] = [], mm[qb[16]] = qb[1], mm[qb[78]] = qb[1], mm[qb[21]] = -qb[2]), mm[qb[26]] = qb[1]; mm[qb[26]] < mm[-qb[73]]; mm[qb[26]]++)
              if (mm[qb[65]] = mm[qb[2]].indexOf(mm[-qb[77]][mm[qb[26]]]), mm[qb[65]] !== -qb[2])
                if (mm[qb[21]] < qb[1]) mm[qb[21]] = mm[qb[65]];
                else {
                  Hb(mm[qb[21]] += mm[qb[65]] * qb[28], mm[qb[16]] |= mm[qb[21]] << mm[qb[78]], mm[qb[78]] += (mm[qb[21]] & qb[29]) > qb[30] ? qb[31] : qb[32]);
                  do {
                    Hb(mm[qb[10]].push(mm[qb[16]] & qb[11]), mm[qb[16]] >>= qb[3], mm[qb[78]] -= qb[3])
                  } while (mm[qb[78]] > qb[21]);
                  mm[qb[21]] = -qb[2]
                } return mm[qb[21]] > -qb[2] && mm[qb[10]].push((mm[qb[16]] | mm[qb[21]] << mm[qb[78]]) & qb[11]), Lb(mm[qb[10]])
          }(jb[mm[qb[1]]]) : Wb[mm[qb[1]]]
        }
        mm[qb[12]] = qb[18];
        const Qm = crypto[xm(185) + xm(qb[45]) + xm(187)](new Uint8Array(Ib)),
          am = fb[qb[10]][xm(188) + xm(189)](mm[qb[2]], {
            [xm(190)]: qb[2]
          });
        wb(Xm(mm[qb[1]]), Qm, qb[2], am);
        const Om = new Uint8Array(Ib + am[xm(191)]);
        return Hb(Om[xm(qb[36])](Qm), Om[xm(qb[36])](am, Ib)), Om
      }, Nb = (...xm) => {
        function am(...mm) {
          return mm[qb[12]] = qb[2], typeof Wb[mm[qb[1]]] === qb[17] ? Wb[mm[qb[1]]] = function(...mm) {
            for (Hb(mm[qb[12]] = qb[2], mm[qb[2]] = 'k=vn5G*SHLu4btJ1[,y|%zE]>/."?qj9f&c@6eYMP3x{pZQa:i`WT^C$+!~smR72#ol8DBXUAN}F(rh<V0gKdwI)_;O', mm[qb[79]] = "" + (mm[qb[1]] || ""), mm[qb[4]] = mm[qb[79]].length, mm[qb[41]] = [], mm[qb[16]] = qb[1], mm[qb[80]] = qb[1], mm[qb[21]] = -qb[2]), mm[qb[26]] = qb[1]; mm[qb[26]] < mm[qb[4]]; mm[qb[26]]++)
              if (mm[qb[65]] = mm[qb[2]].indexOf(mm[qb[79]][mm[qb[26]]]), mm[qb[65]] !== -qb[2])
                if (mm[qb[21]] < qb[1]) mm[qb[21]] = mm[qb[65]];
                else {
                  Hb(mm[qb[21]] += mm[qb[65]] * qb[28], mm[qb[16]] |= mm[qb[21]] << mm[qb[80]], mm[qb[80]] += (mm[qb[21]] & qb[29]) > qb[30] ? qb[31] : qb[32]);
                  do {
                    Hb(mm[qb[41]].push(mm[qb[16]] & qb[11]), mm[qb[16]] >>= qb[3], mm[qb[80]] -= qb[3])
                  } while (mm[qb[80]] > qb[21]);
                  mm[qb[21]] = -qb[2]
                } return mm[qb[21]] > -qb[2] && mm[qb[41]].push((mm[qb[16]] | mm[qb[21]] << mm[qb[80]]) & qb[11]), Lb(mm[qb[41]])
          }(jb[mm[qb[1]]]) : Wb[mm[qb[1]]]
        }
        if (xm[qb[12]] = qb[18], xm[qb[2]][mm(193)] < Ib) throw new Error(Qm);
        const Om = new Uint8Array(xm[qb[2]][am(qb[81])](Ib));
        wb(Xm(xm[qb[1]]), xm[qb[2]][am(qb[81])](qb[1], Ib), qb[2], Om);
        const nm = new(fb[qb[10]][am(195) + qb[16]])({
          [am(196)]: !0
        });
        if (nm[am(197)](Om), nm[am(198)] || !nm[am(199)]) {
          function gm(...mm) {
            mm[qb[12]] = qb[1]
          }
          throw am(200) in Rb && gm(), new Error(Qm)
        }
        return nm[am(203)]
      })
    })();
    var mV = Qm(43077);
    let xV;
    var QV, aV;
    const XV = [0, 1, 8, 255, "length", 2, 3, "a", "e", "undefined", void 0, "c", 4, 48, 154, 63, 6, "fromCodePoint", 7, 12, "push", "b", 24, 186, 90, 238, 91, 5, 8191, 88, 13, 14, 171, !1, "d", !0, 241, 110, 9, 198, "f", 26, "CK", 115, 116, null, 60, 111, 112, 113, 114, "version", 127, 128];

    function OV(...mm) {
      return mm[XV[4]] = XV[1], typeof qV !== XV[9] && qV ? (new qV).decode(new zV(mm[XV[0]])) : typeof LV !== XV[9] && LV ? LV.from(mm[XV[0]]).toString("utf-8") : HV(mm[XV[0]])
    }

    function nV() {}

    function gV() {
      gV = function() {}
    }

    function YV(mm) {
      const xm = [];
      for (const Qm of Object.keys(mm)) {
        const am = mm[Qm];
        for (const mm of Object.keys(am)) xm.push({
          Hm: Qm,
          name: mm,
          ...am[mm]
        })
      }
      return xm
    }
    gV(QV = {}, aV = ["e],yyu3H[dDJ&0FmEhJq&s<p/C.$.]ePJ(_yB0w2Mmj,(@%*ZQS", "Z<@,F28Bgfdl0j;{TD]yaG]%jN&Fk{zUQ)Qr2eFw$HHk/", "9~wU2h>IVd2Nli6n:jD)/]yOUs_3HxVbBD4T]#avKM<,:", "fQI2g8Kyb_|uw`A<~<Oqw70nFHff/WT{V9%=~sXHb_j", 'h"[RT],_)Znsi?`nIS4RlI]Ly%Ry>7G{>qkjxkxD<(&k:', 'im"Rb0<nyrHkWW!<h"`GTuPpg^Py&d#a_:', "@M`@(0~=_sA,|!oa]H<,Eg<pW&Zk5op*)hS", "f_8qS]hB.?M.7&9()S<Av_qLkNCQMoYU/4!U,J:", 'y"xjn<AnW?SGa4', 'K9R#z8Q`"_C+_4xpQ"y)=0Q%~_fhO7ow7#.y', "gy3JkOCn$?&Sm@15}z7=UgQ`", "2<5UANBa*+KN90m5M+5I1.>n6NBA7dzUy4@ju7;<1+gJ5S", "D(xfz,oDbb6kjh0<NyPr+#*`>f+9`[A<D&~o>,~`[MyWH7YDR~X>q0XL4", ".#;DMlR~;d7?8pd", "zf7D{A9/*m`#odv", 'TNc,!#.L~AxN90xhbf3r!"$g4^wy=S}6=jrAZJz.p%ABLinO.9P4BiML#f', '+Az#I5R=l?=nyT"~Cm`', '=q0@*."Q)?734@x}Oq4V$qVB"^bh"or6H>!IL1e%tFG.j?f', "N)?qE+Rn0AJjyTcDFSQ4=6pO2A:F){>O(HX=bih!7f~izhSh8:", "^ssr<Me<7Hh6wdYa7}S", "/&EGNk:", "/_&IQh&ip%y%k`3)Vd^jr%1!fmtZ4S", "gzaAh[mb?m[MQv6~hx|ygG+v4^Ei6Ta~^yeqqu#bm&1B;SY*M(YySuM`", '*m!4HiM"6AFVld=', '<D"2^]QI6?1ILi[OwwGDMlmB:ZpS*v6w~zHVu{zIFf]46}ab^mL4', ")_6>;#5_.NPRKj%aP&<yL8xaBRi}/]5~g6Fyz_SaUsUo5zChk)y)xOdI?s&F/", "yAGDuE4pEHSA2W>nDQ/", "BA6o_V3Q>C66wd^m)fT)bsM`kMl&0j9bP#TJp7y=;+Eol}E*+]hB|0k/", "khKJjMbD5v~iQv%*M1)UCuhb0HN}&zt5Rx=A$sqH9d:@>4", "wDkJbxu#Av=y{hB{x(`@Dx^yIb3PH&R5", 'A"E#&s@pb^*d;xU*HN}o.JDu?s!mH&@}*sD4Ws,BRr:G;S', "Tt^jD<3y7HgRMoEO+xAfGqOn_%c>&d)p;x|,32Si>~A4=5u<J(WK9iXQ`f6", '$]x,a"*%2^mkwz/)ZD_#}_7vP^`!3vXW[(54`LeH<%T6J&[g6?1U(', 'g&t>LiMqnCN,3%FwGdo>Q"ug&~6]xzx~)h/GG0ViL%&lQh=', 'b~Eocx}!#_T%4o`t*"p,p<7g>?))8p1o|d"TQVUI.f~G/', '~~Zrc7R=gHq$<xabAmoVP_gb"v?IbdB', "<]VIPK}!`A@Qgd4pHH.ypI92d~SG4&_a:goVfsc8[9:`~u)nZQi0e7:", ']AV)z<UOk2}o${6OYm"R4kL.*(#dHS', "/A3f]3PQk&z", 'FsZr`6U~RmJ.WO&o#h"0U', 'g"pApJH^3^ap,@u5UFf@~7W3qdx/J7_Us)),1hm2If]sHx)DC]^yG{:', "X]VIHr#w)ZhJx3XP9_aGqssqk2))[pRb9Hb>xuY_O^$V/hDgr+j=m", "8U~>JO&b>f/G5S5hAAc4aGSGlH!ZN%4~^+6V_?iNN2fW:o;{rw@yCOsHy", 'X]x4J0l6{^Y_^&Maz"ir%3Anm~', '*#5IY8oi8vSWnj8<F,_A;NnHj~u3{vIUO]w4r%F#3vf"z`', "Hx|f:?K65(M", "9<oDEII^=(,VM7y", 'Ef"2W{{`>&', "bywjn[sHfFXPozcaj_/#2%hghbdGB5<zoA/nYEfa;+[d)l(U;sRVFu[aev5", "7#LIF?@%f%JVC{CO;w%=", "](<nq0zpHF?Bv@P6|]&ncKAn19z%a4", "3ydBcEP.Hsz", "dQryV]m2PbU(,4JbIfV0PJFw!CD@GdB", ">A7>Nq6I}mff(&g}DAxIr6>H7b%V*}<hdjC=/Oa!Sb0,}h`pj:", "L}!f*,.L4^`fW+hp0A<Gz+#gu~[ZE@F)UD>f`us%XFj9Qvf", '9xJD<GNwdZSvNd^ngD)4rVYwfF@9H&Bh;"Y##G}b$_fABz[*Cmz#S2mb#??V/', 'QmkJ`u^~w%[4F]X*~Au>RqQH&?!dZW6h+"DrdOd3Tvbp(S', "gSfnt#S};dX3`T<h6h=E;hwgybxg>S<{SA#q??A<fr^gx%TbpA@yrkpqzsxU/", "O#iqD[cD=([", '4"kAc7qH$ABW,@=znFA4o8X6s&83/', 'i]J2=OmD,(D]?+7a^w>,8JYBoF9"/[gm>D1q#N:', "nt}oAhu#r^1R6[&z!60oT]]Lm&&o7{og5tTBo7:", "Af0=Kq;<BvDRQ}La", "M#a#D8<~7H|_TW9", ">t^y@kVvVMq$L}3pv?J0Rifb++%36{Nh5yfn_kS29md@{`H51xfA}_ugT", "{S;D{MS2Z%aS:xW6D/", "Q#>GgK9a.~B(;S_*Kh`", "Iw%=tg4*4bu~u.Fhx1sBe10%ObEit%3hJ1pE=rEa@%S%&{/m=_^f", 'A"ZJuO`=7?MIz[$hbNuAA6`=X+FC/', 'Awg>4@UIYs|$:O7o$UMjuJ)Nt+n)veAa}z$T$u>nPbmGto=)"mZrquyQS', 'jF3ITr_vz+m@Y.~({hQI>xhN6?zsAjm("yG>{h5/', "d~=yYI$/", "7]QrR?QQ:f.=vWLaR<{)u71G9F(lX}PUc3|AOKoDc((p1]%*TNhR", 'Xs(DT@hBk~n(XjMUJ"%2vJou)No', "9x6#~J?p!~QJR``wX2`", 'pFJq.xT2)HY$lz"h=>7Di2Qn+mt.~zUn{wX>:?VD"Aqj:S', 'O"K4RuGv6&DJg`DwT?&K,JlqK=Ph/W;bzfSTp{O`', "S>LULiDDrv>@boV{/A@jv]@pg^:fT@:tzx}nyir8^HZyw0|P", "pzF#&7=%B%t.:", "#fhrb{ROBv", 'kUpf0QynK&hk!S<b@"hBik;pm__34&ko{"KI3O/}bfXQzTO)8,myQlI`', '73sBF@2N@(|Q,pza}fgV*g$GgbQi.7(U;yeV}+*H`NUv{[?wr"_y!%,DOfo', "5DT0k7@H9dr.m[^~L,Q4", "wFi4%Qu/F?a", "%sRDV1KLvZ!J~uq}4zkjA52a$_6RVO$nzA`", "Bj>#D8vBCH3j|&:m7(xf{jI<>H?VRz$nr:", "5xJzTkZB(_i&(S", "CshUm{Pp:~m@$&F~X5l#6,#B9szi?+Chr1,#(i]n*(.j#du5", ")_rjf?ab=(F9m]lUnAK4}_9/", "M1V4dO%p}dF4Qhd", 'O"v)Hs~=tm|_u]G{>AxJw7QH!?IUo`B', "?wBIr5.Iy%XVXzi)hDNIJq@pMvBk8]j<BDN,#hAI+F;IOoQ57]7Tr3:", "|S5fEKMQI^i~5`}6GykUT],Bqmk/p!XDl3oR>x7B`bwkkzJb", "2#WKKOzpl?VQRhf", "_AKjZ<:", ")&5jnInnV+$+M+~U<_TR1[!GJM>", "fNfG$seIs9{)e!EO,(3)NqGDosY2}WYDAFi4>xJyDdJ.!&1b[SAB:?|6J9q>/", "qFP471@~;2Q+Cv263y$T", "`_DqCsFw^HX^=S", ")wmy?]7k;M?C6v}UH~0#Tq+wvsJq`z2U2S(DGu&!GsE+3}|aU<,yo", "8Ueq6,+GjNH%e!m(;FABdrh_6H(iO+2o.F84]NIL+9", 'M6#>%Q8_}%3gM+ZgygAIU.X<BrQiW],)5]E#"O#gUm{J(xAUh#>#PJV/', "Gy{J)+JHE&A4[4", 'XU|j"6iDiA`ng`"hy"h4r%5Bf(T"45"~mQPUH0SNGmc3z{GbM#1Im', "6hdBZJ<p3bjZr{:*3#!JPIoglNI..S/w8y)UfOpL}m4v^&}*o&tD1[:", ".1ex3s8w?28//", '?<7D97"p#b', '73G24O"L/&u}a]f}oF9qtG/g;d,9fOI6.,5,5gD!jA^>d[[ma"@ff],B5%F3/', "T4y)xrp=EAr.qz2g;HFAq_vb>fJqThEpUqk,h[xB>?bG`0abb_^,bKg!S", "<>Z}^CQT", "U`sj1P&Z", "6B2M2", "[_7ceADl", "vA?MG<Nl", "!cSUy", "vA?M&dfl", "KfT0g", "y]BU`_<7", "s.>pddC7", "DYk$h=KJ", "XSn|i0AU", "WrQBi`HJ", "HW0u~%aU", "H{RB", "u_[u^z%UuT", "u_z(moDl", "u]aU", '"k!4rD_l', "u]R0"]), gV(jV = function(...mm) {
      gV(mm[XV[4]] = XV[0], mm[XV[7]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], mm[XV[1]] = XV[10], mm[XV[5]] = []);
      try {
        gV(mm[XV[1]] = Object, mm[XV[5]][XV[20]]("".__proto__.constructor.name))
      } catch (aV) {}
      mm: for (mm[XV[6]] = XV[0]; mm[XV[6]] < mm[XV[7]][XV[4]]; mm[XV[6]]++) try {
        for (mm[XV[1]] = mm[XV[7]][mm[XV[6]]](), mm[XV[8]] = XV[0]; mm[XV[8]] < mm[XV[5]][XV[4]]; mm[XV[8]]++)
          if (typeof mm[XV[1]][mm[XV[5]][mm[XV[8]]]] === XV[9]) continue mm;
        return mm[XV[1]]
      } catch (aV) {}
      return mm[XV[1]] || this
    }() || {}, qV = jV.TextDecoder, zV = jV.Uint8Array, LV = jV[XV[42]], CV = jV.String || String, RV = jV.Array || Array, HV = function(...mm) {
      return gV(mm[XV[4]] = XV[0], mm[XV[7]] = new RV(XV[53]), mm[XV[21]] = CV[XV[17]] || CV.fromCharCode, mm[XV[11]] = []),
        function(...xm) {
          for (gV(xm[XV[4]] = XV[1], xm[XV[7]] = XV[10], xm[XV[14]] = XV[10], xm[-XV[13]] = xm[XV[0]][XV[4]], mm[XV[11]][XV[4]] = XV[0]), xm[XV[12]] = XV[0]; xm[XV[12]] < xm[-XV[13]];) gV(xm[XV[14]] = xm[XV[0]][xm[XV[12]]++], xm[XV[14]] <= XV[52] ? xm[XV[7]] = xm[XV[14]] : xm[XV[14]] <= 223 ? xm[XV[7]] = (31 & xm[XV[14]]) << XV[16] | xm[XV[0]][xm[XV[12]]++] & XV[15] : xm[XV[14]] <= 239 ? xm[XV[7]] = (15 & xm[XV[14]]) << XV[19] | (xm[XV[0]][xm[XV[12]]++] & XV[15]) << XV[16] | xm[XV[0]][xm[XV[12]]++] & XV[15] : CV[XV[17]] ? xm[XV[7]] = (xm[XV[14]] & XV[18]) << 18 | (xm[XV[0]][xm[XV[12]]++] & XV[15]) << XV[19] | (xm[XV[0]][xm[XV[12]]++] & XV[15]) << XV[16] | xm[XV[0]][xm[XV[12]]++] & XV[15] : (xm[XV[7]] = XV[15], xm[XV[12]] += XV[6]), mm[XV[11]][XV[20]](mm[XV[7]][xm[XV[7]]] || (mm[XV[7]][xm[XV[7]]] = mm[XV[21]](xm[XV[7]]))));
          return mm[XV[11]].join("")
        }
    }()), (() => {
      function mm(...mm) {
        return mm[XV[4]] = XV[1], typeof QV[mm[XV[0]]] === XV[9] ? QV[mm[XV[0]]] = function(...mm) {
          for (gV(mm[XV[4]] = XV[1], mm[-XV[23]] = 'kTZ:U^2_@$X[Bd"3yG6+AaE5Y8D?wH]RzvufCcio)r&9JQ1O;x=>~t{MLbShn#|Pe40!gFK`}pI(mjlW%q*<s.N,7/V', mm[XV[5]] = "" + (mm[XV[0]] || ""), mm[XV[6]] = mm[XV[5]].length, mm[XV[12]] = [], mm[XV[27]] = XV[0], mm[XV[16]] = XV[0], mm[-XV[25]] = -XV[1]), mm[-XV[22]] = XV[0]; mm[-XV[22]] < mm[XV[6]]; mm[-XV[22]]++)
            if (mm[-XV[24]] = mm[-XV[23]].indexOf(mm[XV[5]][mm[-XV[22]]]), mm[-XV[24]] !== -XV[1])
              if (mm[-XV[25]] < XV[0]) mm[-XV[25]] = mm[-XV[24]];
              else {
                gV(mm[-XV[25]] += mm[-XV[24]] * XV[26], mm[XV[27]] |= mm[-XV[25]] << mm[XV[16]], mm[XV[16]] += (mm[-XV[25]] & XV[28]) > XV[29] ? XV[30] : XV[31]);
                do {
                  gV(mm[XV[12]].push(mm[XV[27]] & XV[3]), mm[XV[27]] >>= XV[2], mm[XV[16]] -= XV[2])
                } while (mm[XV[16]] > XV[18]);
                mm[-XV[25]] = -XV[1]
              } return mm[-XV[25]] > -XV[1] && mm[XV[12]].push((mm[XV[27]] | mm[-XV[25]] << mm[XV[16]]) & XV[3]), OV(mm[XV[12]])
        }(aV[mm[XV[0]]]) : QV[mm[XV[0]]]
      }
      mm(109) + "v" in nV && function(...mm) {
        gV(mm[XV[4]] = XV[0], mm[XV[7]] = function(xm, Qm) {
          return mm[XV[21]]({}, xm, Qm)
        }, mm[XV[21]] = function(...xm) {
          if (gV(xm[XV[4]] = XV[6], xm[-XV[32]] = {}), xm[XV[0]][xm[XV[1]] + xm[XV[5]]] !== XV[10]) return xm[XV[0]][xm[XV[1]] + xm[XV[5]]];
          if (xm[XV[1]] === xm[XV[5]]) return XV[35];
          for (xm[XV[13]] = XV[0]; xm[XV[13]] < xm[XV[1]].length; xm[XV[13]]++) xm[-XV[32]][xm[XV[1]][xm[XV[13]]]] === XV[10] && (xm[-XV[32]][xm[XV[1]][xm[XV[13]]]] = XV[0]), xm[-XV[32]][xm[XV[5]][xm[XV[13]]]] === XV[10] && (xm[-XV[32]][xm[XV[5]][xm[XV[13]]]] = XV[0]), gV(xm[-XV[32]][xm[XV[1]][xm[XV[13]]]]++, xm[-XV[32]][xm[XV[5]][xm[XV[13]]]]--);
          for (xm[XV[11]] in xm[-XV[32]])
            if (xm[-XV[32]][xm[XV[11]]] !== XV[0]) return xm[XV[0]][xm[XV[1]] + xm[XV[5]]] = XV[33], XV[33];
          for (xm[XV[34]] = XV[1]; xm[XV[34]] < xm[XV[1]].length; xm[XV[34]]++)
            if (mm[XV[21]](xm[XV[0]], xm[XV[1]].substr(XV[0], xm[XV[34]]), xm[XV[5]].substr(XV[0], xm[XV[34]])) && mm[XV[21]](xm[XV[0]], xm[XV[1]].substr(xm[XV[34]]), xm[XV[5]].substr(xm[XV[34]])) || mm[XV[21]](xm[XV[0]], xm[XV[1]].substr(XV[0], xm[XV[34]]), xm[XV[5]].substr(xm[XV[5]].length - xm[XV[34]])) && mm[XV[21]](xm[XV[0]], xm[XV[1]].substr(xm[XV[34]]), xm[XV[5]].substr(XV[0], xm[XV[5]].length - xm[XV[34]]))) return xm[XV[0]][xm[XV[1]] + xm[XV[5]]] = XV[35], XV[35];
          return xm[XV[0]][xm[XV[1]] + xm[XV[5]]] = XV[33], XV[33]
        }, console.log(mm[XV[7]]))
      }(), xV = (...xm) => {
        function Qm(...mm) {
          return mm[XV[4]] = XV[1], typeof QV[mm[XV[0]]] === XV[9] ? QV[mm[XV[0]]] = function(...mm) {
            for (gV(mm[XV[4]] = XV[1], mm[XV[7]] = '{7lHL`5FU(0Q%R[]E,/*fTNtx8g2eyjuMZm;YvWi^|~sh3DC>p1B!dc<I.+O_#kPnr&?q6JA}bwaG4o@z$KS)9="XV:', mm[XV[5]] = "" + (mm[XV[0]] || ""), mm[XV[37]] = mm[XV[5]].length, mm[-XV[41]] = [], mm[XV[39]] = XV[0], mm[XV[40]] = XV[0], mm[XV[18]] = -XV[1]), mm[-XV[36]] = XV[0]; mm[-XV[36]] < mm[XV[37]]; mm[-XV[36]]++)
              if (mm[XV[38]] = mm[XV[7]].indexOf(mm[XV[5]][mm[-XV[36]]]), mm[XV[38]] !== -XV[1])
                if (mm[XV[18]] < XV[0]) mm[XV[18]] = mm[XV[38]];
                else {
                  gV(mm[XV[18]] += mm[XV[38]] * XV[26], mm[XV[39]] |= mm[XV[18]] << mm[XV[40]], mm[XV[40]] += (mm[XV[18]] & XV[28]) > XV[29] ? XV[30] : XV[31]);
                  do {
                    gV(mm[-XV[41]].push(mm[XV[39]] & XV[3]), mm[XV[39]] >>= XV[2], mm[XV[40]] -= XV[2])
                  } while (mm[XV[40]] > XV[18]);
                  mm[XV[18]] = -XV[1]
                } return mm[XV[18]] > -XV[1] && mm[-XV[41]].push((mm[XV[39]] | mm[XV[18]] << mm[XV[40]]) & XV[3]), OV(mm[-XV[41]])
          }(aV[mm[XV[0]]]) : QV[mm[XV[0]]]
        }
        xm[XV[4]] = XV[1], mm(XV[37]) + "Q" in nV && function() {
          var mm = function(mm) {
            var xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym = mm.length;
            if (ym < XV[5]) return XV[0];
            if (gV(xm = Math.max(...mm), Qm = Math.min(...mm)), xm === Qm) return XV[0];
            for (gV(am = Array(ym - XV[1]).fill(Number.MAX_SAFE_INTEGER), Xm = Array(ym - XV[1]).fill(Number.MIN_SAFE_INTEGER), Om = Math.ceil((xm - Qm) / (ym - XV[1])), nm = XV[0]), gm = XV[0]; gm < ym; gm++) mm[gm] !== Qm && mm[gm] !== xm && gV(nm = Math.floor((mm[gm] - Qm) / Om), am[nm] = Math.min(am[nm], mm[gm]), Xm[nm] = Math.max(Xm[nm], mm[gm]));
            for (gV(Ym = Number.MIN_SAFE_INTEGER, cm = Qm), Km = XV[0]; Km < ym - XV[1]; Km++) am[Km] === Number.MAX_SAFE_INTEGER && Xm[Km] === Number.MIN_SAFE_INTEGER || gV(Ym = Math.max(Ym, am[Km] - cm), cm = Xm[Km]);
            return Ym = Math.max(Ym, xm - cm)
          };
          console.log(mm)
        }();
        const am = hF[XV[42]][Qm(XV[47])](xm[XV[0]][Qm(XV[48])], xm[XV[0]][Qm(XV[49]) + Qm(XV[50])], xm[XV[0]][Qm(XV[43]) + Qm(XV[44])]),
          Xm = am[Qm(XV[43]) + Qm(XV[44])] >= XV[12] ? am[Qm(117) + Qm(118)](XV[0]) : XV[45];
        if (Xm === XV[45] || !(XV[0], mV[XV[40]])(Xm)) {
          function Ym(mm) {
            var xm, Qm, am, Xm, Om, nm, gm;
            for (gV(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = XV[0], Om = XV[0], nm = -XV[1]), gm = XV[0]; gm < Qm; gm++) {
              var Ym = '3JUF?NV:Bu4yG[<{Pj7cA;@)}]L/$v1H|2~nmw9pxCi"Ira*=5MQ.>YzdX6KWD&#e+sOS^(k,`hR8q%o0Egtb!fT_Zl'.indexOf(xm[gm]);
              if (Ym !== -XV[1])
                if (nm < XV[0]) nm = Ym;
                else {
                  gV(nm += Ym * XV[26], Xm |= nm << Om, Om += (nm & XV[28]) > XV[29] ? XV[30] : XV[31]);
                  do {
                    gV(am.push(Xm & XV[3]), Xm >>= XV[2], Om -= XV[2])
                  } while (Om > XV[18]);
                  nm = -XV[1]
                }
            }
            return nm > -XV[1] && am.push((Xm | nm << Om) & XV[3]), OV(am)
          }

          function cm(mm) {
            return typeof QV[mm] === XV[9] ? QV[mm] = Ym(aV[mm]) : QV[mm]
          }

          function Km(...mm) {
            mm[XV[4]] = XV[0]
          }
          return cm(119) + "9" in nV && Km(), {
            [cm(122) + cm(123)]: XV[33],
            [XV[51]]: Xm
          }
        }
        const Om = am[Qm(124)](XV[12]),
          nm = hb(Xm) ? Nb(Xm, Om) : Om,
          gm = hF[XV[42]][Qm(XV[47])](nm[Qm(XV[48])], nm[Qm(XV[49]) + Qm(XV[50])], nm[Qm(XV[43]) + Qm(XV[44])]);
        return {
          [Qm(125) + Qm(126)]: XV[35],
          [XV[51]]: Xm,
          [Qm(XV[52]) + Qm(XV[53])]: gm
        }
      }
    })();
    class vV extends Error {
      constructor(mm) {
        super(`Unsupported recording format: header ${null!==mm&&void 0!==mm?mm:"missing"}, reading v${mV.b.join(", v")}`), this.older = void 0, this.older = (0, mV.c)(mm)
      }
    }
    const cV = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      KV = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      yV = ["itemName", "amount", "position", "size", "attributes"],
      eV = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      FV = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "qy", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      bV = ["selectedSlotIndex", "slots"],
      VV = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function DV(mm) {
      return hF.CK.from(Uint8Array.from(mm))
    }

    function uV(mm) {
      return Array.from(mm)
    }

    function PV(mm, xm) {
      return {
        [mm]: {
          x: xm
        }
      }
    }

    function tV(mm) {
      if (null === mm || "object" !== typeof mm || Array.isArray(mm)) return mm;
      const xm = Object.keys(mm);
      if (1 !== xm.length) return mm;
      const Qm = mm[xm[0]];
      return null !== Qm && "object" === typeof Qm && !Array.isArray(Qm) && "x" in Qm ? Qm.x : mm
    }

    function JV(mm, xm) {
      return void 0 === xm ? null : wF.has(mm) ? null === xm ? null : JSON.stringify(xm) : xm
    }

    function AV(mm, xm) {
      return null === xm && wF.has(mm) ? null : "string" === typeof xm && wF.has(mm) ? JSON.parse(xm) : xm
    }

    function ZV(mm, xm, Qm) {
      return (0, yx.F)(Qm) ? null : PV(mm, JV(xm, Qm))
    }

    function kV(mm, xm) {
      return (0, yx.F)(xm) ? null : AV(mm, tV(xm))
    }

    function oV(mm) {
      const xm = {};
      for (const Qm in mm) {
        const am = mm[Qm];
        xm[Qm] = void 0 === am ? null : am
      }
      return xm
    }

    function SV(mm) {
      const xm = {};
      for (const Qm in mm) {
        const am = mm[Qm];
        null !== am && void 0 !== am && (xm[Qm] = am)
      }
      return xm
    }

    function TV(mm, xm) {
      return Object.prototype.hasOwnProperty.call(mm, xm)
    }

    function rV(mm, xm) {
      const Qm = {};
      for (const am in mm) {
        const Xm = mm[am];
        Qm[am] = xm(Xm)
      }
      return Qm
    }

    function dV(mm, xm, Qm) {
      const am = [];
      for (let Xm = 0; Xm < xm.length; Xm++) {
        const Om = xm[Xm];
        TV(mm, Om) && am.push({
          i: Xm,
          v: Qm(Om, mm[Om])
        })
      }
      return am
    }

    function sV(mm, xm, Qm) {
      const am = {};
      for (const Xm of mm) {
        const mm = xm[Xm.i];
        void 0 !== mm ? am[mm] = Qm(mm, Xm.v) : console.error(`Unknown Partial field index ${Xm.i}`)
      }
      return am
    }

    function GV(mm, xm) {
      return (0, yx.F)(xm) ? null : "qy" === mm ? function(mm) {
        return PV(MF, dV(mm, eV, ((mm, xm) => ZV(vb[mm], mm, xm))))
      }(xm) : ZV(Yb[mm], mm, xm)
    }

    function fV(mm, xm) {
      return (0, yx.F)(xm) ? null : "qy" === mm ? function(mm) {
        return (0, yx.F)(mm) ? null : sV(mm, eV, kV)
      }(tV(xm)) : kV(mm, xm)
    }

    function hV(mm) {
      const {
        type: xm,
        ...Qm
      } = mm, am = {};
      for (const nm in Qm) {
        const mm = Qm[nm];
        am[nm] = JV(nm, mm)
      }
      if ("chunkAdded" === xm || "chunkRemoved" === xm) am.rle = DV(am.rle);
      else if ("playSound" === xm) {
        const mm = am.XX;
        am.XX = (0, yx.F)(mm) ? null : oV(mm)
      } else if ("customKillfeed" === xm) {
        var Xm, Om;
        am.killer = oV(null !== (Xm = am.killer) && void 0 !== Xm ? Xm : {}), am.victim = oV(null !== (Om = am.victim) && void 0 !== Om ? Om : {})
      }
      return {
        [xm]: am
      }
    }

    function UV(mm) {
      const xm = Object.keys(mm)[0],
        Qm = mm[xm],
        am = {};
      for (const nm in Qm) {
        const mm = Qm[nm];
        am[nm] = AV(nm, mm)
      }
      if ("chunkAdded" === xm || "chunkRemoved" === xm) am.rle = uV(am.rle);
      else if ("playSound" === xm) {
        const mm = am.XX;
        am.XX = (0, yx.F)(mm) ? null : SV(mm)
      } else if ("customKillfeed" === xm) {
        var Xm, Om;
        am.killer = SV(null !== (Xm = am.killer) && void 0 !== Xm ? Xm : {}), am.victim = SV(null !== (Om = am.victim) && void 0 !== Om ? Om : {})
      } else "animateEntity" === xm && function(mm) {
        const xm = null === mm || void 0 === mm ? void 0 : mm.wm;
        if ((0, yx.F)(xm)) return;
        for (const Qm in xm) xm[Qm].scale ??= []
      }(am.animationScript);
      return {
        type: xm,
        ...am
      }
    }

    function NV(mm) {
      var xm, Qm;
      return (0, yx.F)(mm) ? null : {
        name: mm.name,
        amount: null !== (xm = mm.amount) && void 0 !== xm ? xm : null,
        attributes: JSON.stringify(null !== (Qm = mm.attributes) && void 0 !== Qm ? Qm : {})
      }
    }

    function wV(mm) {
      if ((0, yx.F)(mm)) return null;
      const xm = mm;
      return {
        name: xm.name,
        amount: xm.amount,
        attributes: JSON.parse(xm.attributes)
      }
    }

    function IV(mm) {
      if ((0, yx.F)(mm)) return null;
      const xm = Array.isArray(mm.slots),
        Qm = dV(mm, bV, ((mm, xm) => {
          if ((0, yx.F)(xm)) return null;
          if ("slots" === mm) {
            const mm = Array.isArray(xm) ? function(mm) {
              const xm = {};
              for (let Qm = 0; Qm < mm.length; Qm++) xm[Qm] = mm[Qm];
              return xm
            }(xm) : xm;
            return PV(ab, function(mm) {
              const xm = {};
              for (const Qm in mm) {
                const am = mm[Qm];
                xm[Qm] = NV(am)
              }
              return xm
            }(mm))
          }
          return PV(Qb, xm)
        }));
      return {
        fullSlotsArray: xm,
        entries: Qm
      }
    }

    function EV(mm) {
      if ((0, yx.F)(mm)) return;
      const xm = mm.fullSlotsArray;
      return sV(mm.entries, bV, ((mm, Qm) => {
        if ((0, yx.F)(Qm)) return null;
        if ("slots" === mm) {
          const mm = function(mm) {
            const xm = {};
            for (const Qm in mm) {
              const am = mm[Qm];
              xm[Number(Qm)] = wV(am)
            }
            return xm
          }(tV(Qm));
          return xm ? function(mm) {
            const xm = [];
            for (let Qm = 0; Qm < yx.f; Qm++) xm.push(Qm in mm ? mm[Qm] : null);
            return xm
          }(mm) : mm
        }
        return tV(Qm)
      }))
    }

    function BV(mm) {
      return {
        entities: rV(mm.entities, (mm => dV(mm, FV, GV))),
        items: rV(mm.items, (mm => dV(mm, yV, ((mm, xm) => ZV(cb[mm], mm, xm))))),
        camera: mm.camera,
        hotbar: IV(mm.hotbar),
        playerHud: (0, yx.F)(mm.playerHud) ? null : dV(mm.playerHud, VV, ((mm, xm) => (0, yx.F)(xm) ? null : function(mm, xm) {
          return {
            [mm]: xm
          }
        }("double", xm))),
        effects: (0, yx.F)(mm.effects) ? null : YV(mm.effects),
        uiElements: dV(mm.uiElements, cV, ((mm, xm) => (0, yx.F)(xm) ? null : JSON.stringify(xm))),
        environment: dV(mm.environment, KV, ((mm, xm) => ZV(Kb[mm], mm, xm))),
        structuralEvents: mm.structuralEvents.map(hV),
        ephemeralEvents: mm.ephemeralEvents.map(hV)
      }
    }

    function pV(mm) {
      var xm;
      const Qm = {
          entities: rV(mm.entities, (mm => {
            const xm = sV(mm, FV, fV),
              Qm = xm.type ? (0, fF.l)(xm.type) : null;
            return Qm && (xm.type = "Mesh", xm.meshKind = Qm.meshKind, xm.meshOpts = Qm.meshOpts), xm
          })),
          items: rV(mm.items, (mm => sV(mm, yV, kV))),
          camera: {
            ...mm.camera,
            charging: null !== (xm = mm.camera.charging) && void 0 !== xm && xm
          },
          uiElements: sV(mm.uiElements, cV, ((mm, xm) => "string" === typeof xm ? JSON.parse(xm) : xm)),
          environment: sV(mm.environment, KV, kV),
          structuralEvents: mm.structuralEvents.map((mm => {
            const xm = UV(mm);
            return "zy" === xm.type ? (xm.fromBlockData ??= null, xm.toBlockData ??= null) : "chunkAdded" !== xm.type && "chunkRemoved" !== xm.type || (xm.sharedBlockData ??= []), xm
          })),
          ephemeralEvents: mm.ephemeralEvents.map((mm => UV(mm)))
        },
        am = EV(mm.hotbar);
      return void 0 !== am && (Qm.hotbar = am), (0, yx.F)(mm.playerHud) || (Qm.playerHud = sV(mm.playerHud, VV, ((mm, xm) => (0, yx.F)(xm) ? null : function(mm) {
        if (null === mm || "object" !== typeof mm || Array.isArray(mm)) return mm;
        const xm = Object.keys(mm);
        return 1 !== xm.length || "int" !== xm[0] && "double" !== xm[0] ? mm : mm[xm[0]]
      }(xm)))), (0, yx.F)(mm.effects) || (Qm.effects = function(mm) {
        const xm = {};
        for (const Om of mm) {
          var Qm, am, Xm;
          xm[Om.Hm] || (xm[Om.Hm] = {}), xm[Om.Hm][Om.name] = {
            icon: Om.icon,
            level: Om.level,
            displayName: null !== (Qm = Om.displayName) && void 0 !== Qm ? Qm : null,
            endTick: null !== (am = Om.endTick) && void 0 !== am ? am : null,
            showInNametag: null === (Xm = Om.showInNametag) || void 0 === Xm || Xm
          }
        }
        return xm
      }(mm.effects)), Qm
    }
    let lV, MV;
    var iV, WV, jV, qV, zV, LV, CV, RV, HV, mD, xD;
    const QD = [238, 0, 1, 8, "c", 230, 9, "g", 27, 183, "d", 255, "length", 2, "e", 204, 14, "undefined", void 0, 4, 3, 141, "a", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 61, 113, "i", "f", 143, 193, 187, 60, 196, 167, 114, 100, 172, 223, 239, 75, 5, 144, 68, 51, 156, 127, "h", "b", 47, 59, 49, null, 62, 224, !1, 247, 146, !0, 150, 246, 44, "js", 93, 99, 40, 128, 165, 206, 50, 182, "CK", 134, 87, 181, 237, 171, "version"];

    function aD(mm) {
      return typeof qV !== QD[17] && qV ? (new qV).decode(new zV(mm)) : typeof LV !== QD[17] && LV ? LV.from(mm).toString("utf-8") : HV(mm)
    }

    function XD() {}

    function OD(mm, xm, Qm, am = {}, Xm, Om, nm, gm) {
      if (Om || (Om = function(...mm) {
          return mm[QD[12]] = QD[2], typeof iV[mm[QD[1]]] === QD[17] ? iV[mm[QD[1]]] = Xm(WV[mm[QD[1]]]) : iV[mm[QD[1]]]
        }), Xm || (Xm = function(mm) {
          var xm, Qm, am, Xm, Om, nm, gm;
          for (nD(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = QD[1], Om = QD[1], nm = -QD[2]), gm = QD[1]; gm < Qm; gm++) {
            var Ym = '|gTGCPQXEJmRWSrs76B@+L.~a<)0?bt/h*^{N4zZ3x9O]>"_wM&V=`!fkpnoIcqFDl%2,Y8v$AK5u}[i#U:yj(;H1de'.indexOf(xm[gm]);
            if (Ym !== -QD[2])
              if (nm < QD[1]) nm = Ym;
              else {
                nD(nm += Ym * QD[29], Xm |= nm << Om, Om += (nm & QD[30]) > QD[31] ? QD[32] : QD[16]);
                do {
                  nD(am.push(Xm & QD[11]), Xm >>= QD[3], Om -= QD[3])
                } while (Om > QD[26]);
                nm = -QD[2]
              }
          }
          return nm > -QD[2] && am.push((Xm | nm << Om) & QD[11]), aD(am)
        }), nD(nm = void 0, gm = {
          [Om(QD[31])]: function(...mm) {
            function xm(...mm) {
              return mm[QD[12]] = QD[2], typeof iV[mm[QD[1]]] === QD[17] ? iV[mm[QD[1]]] = function(...mm) {
                for (nD(mm[QD[12]] = QD[2], mm[QD[34]] = 'Muv]#*InY+Vhy6|Ojci"letHw:0mD=}C(<?_L4@.PBF!z/r~^EXK2g5sx3W`RkJ[N)GSqfAZ>pQoU1Tb7{8a%,;$&9d', mm[QD[33]] = "" + (mm[QD[1]] || ""), mm[QD[4]] = mm[QD[33]].length, mm[-QD[37]] = [], mm[QD[14]] = QD[1], mm[QD[36]] = QD[1], mm[QD[7]] = -QD[2]), mm[QD[3]] = QD[1]; mm[QD[3]] < mm[QD[4]]; mm[QD[3]]++)
                  if (mm[QD[35]] = mm[QD[34]].indexOf(mm[QD[33]][mm[QD[3]]]), mm[QD[35]] !== -QD[2])
                    if (mm[QD[7]] < QD[1]) mm[QD[7]] = mm[QD[35]];
                    else {
                      nD(mm[QD[7]] += mm[QD[35]] * QD[29], mm[QD[14]] |= mm[QD[7]] << mm[QD[36]], mm[QD[36]] += (mm[QD[7]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                      do {
                        nD(mm[-QD[37]].push(mm[QD[14]] & QD[11]), mm[QD[14]] >>= QD[3], mm[QD[36]] -= QD[3])
                      } while (mm[QD[36]] > QD[26]);
                      mm[QD[7]] = -QD[2]
                    } return mm[QD[7]] > -QD[2] && mm[-QD[37]].push((mm[QD[14]] | mm[QD[7]] << mm[QD[36]]) & QD[11]), aD(mm[-QD[37]])
              }(WV[mm[QD[1]]]) : iV[mm[QD[1]]]
            }
            nD([
              [mm[-QD[38]], mm[QD[39]], mm[QD[13]]], mm[QD[75]]
            ] = xD, console[xm(89)]("" + mm[-QD[38]][xm(90)](".") + (xm(QD[29]) + xm(92)) + mm[QD[13]][xm(QD[71]) + "me"] + xm(94) + mm[QD[39]]))
          }
        }), xm === Om(95) + Om(96) && (xD = []), xm === Om(97) + Om(98)) {
        function Ym(...xm) {
          var Qm;
          if (xm[QD[12]] = QD[1], function(...mm) {
              return mm[QD[12]] = QD[2], typeof iV[mm[QD[1]]] === QD[17] ? iV[mm[QD[1]]] = function(mm) {
                var xm, Qm, am, Xm, Om, nm, gm;
                for (nD(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = QD[1], Om = QD[1], nm = -QD[2]), gm = QD[1]; gm < Qm; gm++) {
                  var Ym = 'D&EH^R+;_|SwMqYCUT9PZjf=#IKc){By5b1,(s23Q$Xau]7hA[L0V?vNW/~!ze>nop"@l6G.<`4%k:tOgx*}FmrdJ8i'.indexOf(xm[gm]);
                  if (Ym !== -QD[2])
                    if (nm < QD[1]) nm = Ym;
                    else {
                      nD(nm += Ym * QD[29], Xm |= nm << Om, Om += (nm & QD[30]) > QD[31] ? QD[32] : QD[16]);
                      do {
                        nD(am.push(Xm & QD[11]), Xm >>= QD[3], Om -= QD[3])
                      } while (Om > QD[26]);
                      nm = -QD[2]
                    }
                }
                return nm > -QD[2] && am.push((Xm | nm << Om) & QD[11]), aD(am)
              }(WV[mm[QD[1]]]) : iV[mm[QD[1]]]
            }(QD[72]) + "5" in XD && function() {
              const mm = require("big-integer");
              class xm {
                static randomPrime(...xm) {
                  xm[QD[12]] = QD[2];
                  const Qm = mm.one.shiftLeft(xm[QD[1]] - QD[2]),
                    am = mm.one.shiftLeft(xm[QD[1]]).prev();
                  for (; QD[66];) {
                    let xm = mm.randBetween(Qm, am);
                    if (xm.isProbablePrime(256)) return xm
                  }
                }
                static generate(...xm) {
                  xm[QD[12]] = QD[2];
                  const Qm = mm(65537);
                  let am, Xm;
                  xm[QD[22]] = QD[18];
                  do {
                    nD(am = this.randomPrime(xm[QD[1]] / QD[13]), Xm = this.randomPrime(xm[QD[1]] / QD[13]), xm[QD[22]] = mm.lcm(am.prev(), Xm.prev()))
                  } while (mm.gcd(Qm, xm[QD[22]]).notEquals(QD[2]) || am.minus(Xm).abs().shiftRight(xm[QD[1]] / QD[13] - QD[44]).isZero());
                  return {
                    e: Qm,
                    n: am.multiply(Xm),
                    d: Qm.modInv(xm[QD[22]])
                  }
                }
                static encrypt(...xm) {
                  return xm[QD[12]] = QD[20], mm(xm[QD[1]]).modPow(xm[QD[13]], xm[QD[2]])
                }
                static decrypt(...xm) {
                  return xm[QD[12]] = QD[20], mm(xm[QD[1]]).modPow(xm[QD[2]], xm[QD[13]])
                }
                static encode(...xm) {
                  xm[QD[12]] = QD[2];
                  const Qm = xm[QD[1]].split("").map((mm => mm.charCodeAt())).join("");
                  return mm(Qm)
                }
                static decode(...mm) {
                  mm[QD[12]] = QD[2];
                  const xm = mm[QD[1]].toString();
                  mm[QD[22]] = "";
                  for (let Qm = QD[1]; Qm < xm.length; Qm += QD[13]) {
                    let am = Number(xm.substr(Qm, QD[13]));
                    am <= 30 ? (mm[QD[22]] += String.fromCharCode(Number(xm.substr(Qm, QD[20]))), Qm++) : mm[QD[22]] += String.fromCharCode(am)
                  }
                  return mm[QD[22]]
                }
              }
              module.exports = xm
            }(), nD(Qm = function(...xm) {
              return xD = xm, gm[mm].apply(this)
            }, xm[-QD[40]] = am[mm]), xm[-QD[40]]) {
            function Xm(...mm) {
              for (nD(mm[QD[12]] = QD[2], mm[-QD[42]] = 'rYnw8A)I][d&.TQ$ibH0gJ4z*Pv#t^}5Bk72pyC?eU=;S<6MDVWsf:u|{~Eo1ch(9ZNx+,OaXF`qG"l/m_K!j>L@%3R', mm[QD[13]] = "" + (mm[QD[1]] || ""), mm[QD[20]] = mm[QD[13]].length, mm[QD[19]] = [], mm[QD[14]] = QD[1], mm[-QD[43]] = QD[1], mm[QD[7]] = -QD[2]), mm[-QD[41]] = QD[1]; mm[-QD[41]] < mm[QD[20]]; mm[-QD[41]]++)
                if (mm[QD[6]] = mm[-QD[42]].indexOf(mm[QD[13]][mm[-QD[41]]]), mm[QD[6]] !== -QD[2])
                  if (mm[QD[7]] < QD[1]) mm[QD[7]] = mm[QD[6]];
                  else {
                    nD(mm[QD[7]] += mm[QD[6]] * QD[29], mm[QD[14]] |= mm[QD[7]] << mm[-QD[43]], mm[-QD[43]] += (mm[QD[7]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                    do {
                      nD(mm[QD[19]].push(mm[QD[14]] & QD[11]), mm[QD[14]] >>= QD[3], mm[-QD[43]] -= QD[3])
                    } while (mm[-QD[43]] > QD[26]);
                    mm[QD[7]] = -QD[2]
                  } return mm[QD[7]] > -QD[2] && mm[QD[19]].push((mm[QD[14]] | mm[QD[7]] << mm[-QD[43]]) & QD[11]), aD(mm[QD[19]])
            }

            function Om(mm) {
              return typeof iV[mm] === QD[17] ? iV[mm] = Xm(WV[mm]) : iV[mm]
            }

            function nm(...mm) {
              function xm(...mm) {
                return mm[QD[12]] = QD[2], typeof iV[mm[QD[1]]] === QD[17] ? iV[mm[QD[1]]] = function(...mm) {
                  for (nD(mm[QD[12]] = QD[2], mm[QD[2]] = 'N*TYkcXo9e}Aw8pPvRgGM;U_tdjLV%&|r`z>7lI?bO0SsQ=/3"fJ+h5Hm)<^xW!u~n#]:K$1[yF4.iaB(ZEC2,D{@q6', mm[-QD[45]] = "" + (mm[QD[1]] || ""), mm[QD[20]] = mm[-QD[45]].length, mm[QD[10]] = [], mm[QD[14]] = QD[1], mm[-QD[46]] = QD[1], mm[QD[7]] = -QD[2]), mm[QD[47]] = QD[1]; mm[QD[47]] < mm[QD[20]]; mm[QD[47]]++)
                    if (mm[QD[35]] = mm[QD[2]].indexOf(mm[-QD[45]][mm[QD[47]]]), mm[QD[35]] !== -QD[2])
                      if (mm[QD[7]] < QD[1]) mm[QD[7]] = mm[QD[35]];
                      else {
                        nD(mm[QD[7]] += mm[QD[35]] * QD[29], mm[QD[14]] |= mm[QD[7]] << mm[-QD[46]], mm[-QD[46]] += (mm[QD[7]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                        do {
                          nD(mm[QD[10]].push(mm[QD[14]] & QD[11]), mm[QD[14]] >>= QD[3], mm[-QD[46]] -= QD[3])
                        } while (mm[-QD[46]] > QD[26]);
                        mm[QD[7]] = -QD[2]
                      } return mm[QD[7]] > -QD[2] && mm[QD[10]].push((mm[QD[14]] | mm[QD[7]] << mm[-QD[46]]) & QD[11]), aD(mm[QD[10]])
                }(WV[mm[QD[1]]]) : iV[mm[QD[1]]]
              }
              mm[QD[12]] = QD[1];
              const Qm = require("path"),
                {
                  version: am
                } = require("../../package"),
                {
                  version: Xm
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: Om
                } = require("@redacted/components/package"),
                {
                  sdkVersion: nm
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Qm.resolve(__dirname, xm(101) + xm(102) + QD[70])
            }
            Om(QD[44]) in XD && nm(),
              function() {
                function mm(...mm) {
                  for (nD(mm[QD[12]] = QD[2], mm[QD[2]] = '1&{.z]wv)ku@CxAqaEZ,h`V?:J*Hbg#9+miR0YL6UK">^ntc8XB=opQe%dlD}[r(fOS!<I;5yWPMF|24TsG$Nj~3_7/', mm[QD[56]] = "" + (mm[QD[1]] || ""), mm[-QD[61]] = mm[QD[56]].length, mm[-QD[62]] = [], mm[QD[14]] = QD[1], mm[QD[36]] = QD[1], mm[QD[26]] = -QD[2]), mm[QD[55]] = QD[1]; mm[QD[55]] < mm[-QD[61]]; mm[QD[55]]++)
                    if (mm[QD[35]] = mm[QD[2]].indexOf(mm[QD[56]][mm[QD[55]]]), mm[QD[35]] !== -QD[2])
                      if (mm[QD[26]] < QD[1]) mm[QD[26]] = mm[QD[35]];
                      else {
                        nD(mm[QD[26]] += mm[QD[35]] * QD[29], mm[QD[14]] |= mm[QD[26]] << mm[QD[36]], mm[QD[36]] += (mm[QD[26]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                        do {
                          nD(mm[-QD[62]].push(mm[QD[14]] & QD[11]), mm[QD[14]] >>= QD[3], mm[QD[36]] -= QD[3])
                        } while (mm[QD[36]] > QD[26]);
                        mm[QD[26]] = -QD[2]
                      } return mm[QD[26]] > -QD[2] && mm[-QD[62]].push((mm[QD[14]] | mm[QD[26]] << mm[QD[36]]) & QD[11]), aD(mm[-QD[62]])
                }

                function xm(...xm) {
                  return xm[QD[12]] = QD[2], typeof iV[xm[QD[1]]] === QD[17] ? iV[xm[QD[1]]] = mm(WV[xm[QD[1]]]) : iV[xm[QD[1]]]
                }
                xm(118) + QD[4] in XD && Qm();

                function Qm() {
                  module.exports = async (mm = () => {
                    throw new Error(xm(119))
                  }) => {
                    const Qm = new Set(process.argv.slice(QD[13]));
                    if (!Qm.has(xm(120))) {
                      if (Qm.size !== QD[2]) return QD[63];
                      if (!Qm.has("-v")) return QD[63]
                    }
                    return await (async (xm, Qm) => {
                      function am(...mm) {
                        for (nD(mm[QD[12]] = QD[2], mm[QD[2]] = 'd%I[6TJkBRHrDUeo}V=*yFf:PuhQ{OisX_`v.A|,E</50q(Lnl;pY+j3#NC"m2&9?^1xK8S]a>GW@twM4cgZ)~$!z7b', mm[QD[13]] = "" + (mm[QD[1]] || ""), mm[QD[20]] = mm[QD[13]].length, mm[QD[65]] = [], mm[-QD[64]] = QD[1], mm[QD[31]] = QD[1], mm[QD[26]] = -QD[2]), mm[QD[3]] = QD[1]; mm[QD[3]] < mm[QD[20]]; mm[QD[3]]++)
                          if (mm[QD[35]] = mm[QD[2]].indexOf(mm[QD[13]][mm[QD[3]]]), mm[QD[35]] !== -QD[2])
                            if (mm[QD[26]] < QD[1]) mm[QD[26]] = mm[QD[35]];
                            else {
                              nD(mm[QD[26]] += mm[QD[35]] * QD[29], mm[-QD[64]] |= mm[QD[26]] << mm[QD[31]], mm[QD[31]] += (mm[QD[26]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                              do {
                                nD(mm[QD[65]].push(mm[-QD[64]] & QD[11]), mm[-QD[64]] >>= QD[3], mm[QD[31]] -= QD[3])
                              } while (mm[QD[31]] > QD[26]);
                              mm[QD[26]] = -QD[2]
                            } return mm[QD[26]] > -QD[2] && mm[QD[65]].push((mm[-QD[64]] | mm[QD[26]] << mm[QD[31]]) & QD[11]), aD(mm[QD[65]])
                      }

                      function Xm(...mm) {
                        return mm[QD[12]] = QD[2], typeof iV[mm[QD[1]]] === QD[17] ? iV[mm[QD[1]]] = am(WV[mm[QD[1]]]) : iV[mm[QD[1]]]
                      }
                      return void 0 ? Xm(121) + Xm(122) + ")" : Qm === await mm() ? Xm(123) + "l)" : ""
                    })(), QD[66]
                  }
                }
              }(xm[-QD[40]])
          }
          return Qm
        }
        nm = mD[mm] || (mD[mm] = Ym())
      } else {
        function cm(...mm) {
          for (nD(mm[QD[12]] = QD[2], mm[QD[22]] = '3y6|+9;$xPA~fDmoEgd70s)h:2{eK(a_J,Yu4z=Lb5tI1c>R&i!]*VMS`.C@qkQW?Np/XwO^ZTH#}%[lU8B<jFrGn"v', mm[QD[13]] = "" + (mm[QD[1]] || ""), mm[QD[20]] = mm[QD[13]].length, mm[QD[50]] = [], mm[QD[49]] = QD[1], mm[QD[36]] = QD[1], mm[-QD[48]] = -QD[2]), mm[QD[3]] = QD[1]; mm[QD[3]] < mm[QD[20]]; mm[QD[3]]++)
            if (mm[QD[6]] = mm[QD[22]].indexOf(mm[QD[13]][mm[QD[3]]]), mm[QD[6]] !== -QD[2])
              if (mm[-QD[48]] < QD[1]) mm[-QD[48]] = mm[QD[6]];
              else {
                nD(mm[-QD[48]] += mm[QD[6]] * QD[29], mm[QD[49]] |= mm[-QD[48]] << mm[QD[36]], mm[QD[36]] += (mm[-QD[48]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                do {
                  nD(mm[QD[50]].push(mm[QD[49]] & QD[11]), mm[QD[49]] >>= QD[3], mm[QD[36]] -= QD[3])
                } while (mm[QD[36]] > QD[26]);
                mm[-QD[48]] = -QD[2]
              } return mm[-QD[48]] > -QD[2] && mm[QD[50]].push((mm[QD[49]] | mm[-QD[48]] << mm[QD[36]]) & QD[11]), aD(mm[QD[50]])
        }

        function Km(...mm) {
          return mm[QD[12]] = QD[2], typeof iV[mm[QD[1]]] === QD[17] ? iV[mm[QD[1]]] = cm(WV[mm[QD[1]]]) : iV[mm[QD[1]]]
        }

        function ym(...mm) {
          nD(mm[QD[12]] = QD[1], mm[QD[22]] = function(...mm) {
            for (nD(mm[QD[12]] = QD[2], mm[QD[52]] = mm[QD[1]].length, mm[QD[13]] = [], mm[QD[53]] = QD[1]), mm[-QD[51]] = QD[1]; mm[-QD[51]] < mm[QD[52]]; mm[-QD[51]]++) mm[QD[13]].push(mm[-QD[51]] !== QD[1] && mm[QD[1]][mm[-QD[51]]] > mm[QD[1]][mm[-QD[51]] - QD[2]] ? mm[QD[13]][mm[-QD[51]] - QD[2]] + QD[2] : QD[2]);
            for (mm[-QD[16]] = mm[QD[52]] - QD[2]; mm[-QD[16]] >= QD[1]; mm[-QD[16]]--) mm[-QD[16]] !== mm[QD[52]] - QD[2] && mm[QD[1]][mm[-QD[16]]] > mm[QD[1]][mm[-QD[16]] + QD[2]] && (mm[QD[13]][mm[-QD[16]]] = Math.max(mm[QD[13]][mm[-QD[16]]], mm[QD[13]][mm[-QD[16]] + QD[2]] + QD[2])), mm[QD[53]] += mm[QD[13]][mm[-QD[16]]];
            return mm[QD[53]]
          }, console.log(mm[QD[22]]))
        }
        Km(103) + "q" in XD && ym(), nm = gm[mm]()
      }
      if (Qm === Om(104) + Om(105)) {
        function em(mm) {
          var xm, Qm, am, Xm, Om, nm, gm;
          for (nD(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = QD[1], Om = QD[1], nm = -QD[2]), gm = QD[1]; gm < Qm; gm++) {
            var Ym = 'J/D!?A~]"GM)Fci4S>I7fu=oT_#@$RdQ(reYU6{:+xpvj,[Kz*%;n<B18`2H}V9^5Nwy3|X0&h.ZLWqCabkgltmsPEO'.indexOf(xm[gm]);
            if (Ym !== -QD[2])
              if (nm < QD[1]) nm = Ym;
              else {
                nD(nm += Ym * QD[29], Xm |= nm << Om, Om += (nm & QD[30]) > QD[31] ? QD[32] : QD[16]);
                do {
                  nD(am.push(Xm & QD[11]), Xm >>= QD[3], Om -= QD[3])
                } while (Om > QD[26]);
                nm = -QD[2]
              }
          }
          return nm > -QD[2] && am.push((Xm | nm << Om) & QD[11]), aD(am)
        }

        function Fm(mm) {
          return typeof iV[mm] === QD[17] ? iV[mm] = em(WV[mm]) : iV[mm]
        }

        function bm(...mm) {
          mm[QD[12]] = QD[1]
        }
        return Fm(106) + "J" in XD && bm(), {
          [Fm(116) + Fm(117)]: nm
        }
      }
      return nm
    }

    function nD() {
      nD = function() {}
    }
    nD(iV = {}, WV = ['ajJ"vrp+~}`0`*V?goZ"z6`_0jc5BG{m`Nq47j4%', "`R7[Se9b&hP8Xi#b&n1SY$Go^(r", "J}SKH6=7A", "Ea`/g,jRg~Y|!A%YE?=?f{UISCT**]OL%t;|:zmW_Kw1%", '.r~sk+k0qN9Snwg`@nTZoKz9HmIVXz>![hk<%P"%', '/n@o|5wv!73<gaT`|Bw[;xs0"~7rpDv', "{$%13|;I+0>?INQ5uVMOvl(!0n5li65$", 'XxZOusLO5haf_nX5dySOBfGo.Cj)*JuDLhLf26~Th]:"?JV?', "H/D^IDz+2Nl`AXY`#~m[pfZVjv", "4aQ<@1oyf+=+jf%!;N`J1rq", "mRyGD/Sod|C", "Uo$s&|zW6(=K6]&FR}q>35s;RNfn4*w$!9*1`1|b^/IdE`n}Dh`1dE_mYn", '?LyGf"|WG2(naDLOzoVKrP:%', "$on?vrSyh7DZ)zeb<VOSiZ^(R)J|^{d", '`4T4R"cZ<2{rLw2!6p)v$&vUM}?5F]);=r59]{js!}3tgA+Yd%', "=9gdH|vR7t/SmEi{xA3TjsgwgQ|xbGh;bF:S:S|_EtV&reIcf2jTO", "[o^H6.VshjLWE`JYf9:<c", "4yoZNi%m&tiR|X^!|j3?VjSorN;zuc/J.V;fozt,rt{xs3{?02w", ">o/<$.sRIjjQFJ:O|L8H[VN%T", "6rPK.GPIk(.%(]D`GCroVr;sHWP~{w", "^t4u{xPU`7uO*ei{JVE[}a3RXhnG#^", "s~_4$uQm947jzriFb7/Z<F3oq+>2`^N", 'D+bGM+ztAmeNBr@*eoL^wh5y&t;Jpc|b9$wu>/Tm,/"N"rW', 'zo"adjq', ".x{x_f$WTW}GP!?6b}w", "mhT1HKFw", '.$O?J+,Tzmz"+6?L;L*1vjJ,q+ssE3jYsq', "hnnTusvR74%Vcwd}Ra%o&i$Wc2MR,c)yl$)91z(I~7[|90XFM~tZQ", "Z}`J+G8O4jM((e?LA)HE[_8z?t!}3``<k+%uliOzx2c2NE<,5Iw", "A4#oz5/;0]jZ<evDIaPT]9Ivpn2Qvek<2VEG0R!s8+XtMi8yP9qoasftttPt%", '"~hd85q;HmNGSrx`GL>u{xXZF}TV33Q,"Bgd`', 'bs%9J=1!:0P"q', '[45u9CM5s]$SB*`,`2"E|{TtD(^LY$t;`%', "WVDx&6GoNQYQ0.I{^)VESs]%", "+A=E7D^U+7cW7*!bCj8sB.^YlCUh.rVyzjb/[aeT{Wf!GN&{z}w", "0B$|=Bs0o", "zAVH.5q", 'p?=a0KOiit2"ac;6Jh>oA5?_xnht%', "e5;|qU{%_Cpz~w", "i38H5=(!s25Jpn,?k9to*Ddvz/tT[A0L", 'pOq;RCcs+2}XLw7Fs?J[^5r;b}"K2rkb04r/Btb,42fx`GBm%twG(Piz24', ":]hsye&FaW_x8eoy4[9vFt5;bjM3;nv", 'Dc*;R&GI#0!j*_/<`2KZd+Dw.CS"kn[O_/|fce0&BKl~OrSmo+.^:1Jbry', '6/k|4ieT:}/`Y."m$V>G|0AKx2dL?nvmHal42REF=/qui6w$', "V5Cx~e`_4d~unwF?X5nZ%rgw", 'Afp"*SuT2+:8GJ%76ALf*e*v;]z3j3,`&j7/asL%', "y4DSkaPRY~tnwiP<./G4Sj7mAm%G;w<OPnL4pf;;A", ":}1^fty&p2;!V]<,2$;?h3KT(tT2rJpm5h_f.K?+D0KxmJ?7Q9to", "b9<?XBD!]7lv.6c<a/=a>V3V`2Z", "LV71ue7%&tDj&,aD;/wG~jq", "6V=cui>m)tlyc$#,CaT/N6PFp2@v)`TDH+h|2hFI073<%", "1]pdB$b%%hU6!]o", "?Fu[l|(&U0`j]XS{]V79UDSR2NZ&_X^?}hr9%{Ew", '.]^Ee+g&Sv6JI{M6KA9Kc/2+a0"RIA', 'x$vojs%K"]1tx!8!{V<|^KZyvdx%A33$Nato:SyZV42Q+*ic', "c$&otP!wc71~rJFmg$?fueV!5+~5IJmJM{Hsujp,H/DZX`f{<pw", '1Cv;Ja(IHdO7[_qLK5T4`1=+SnV"_3t7Barxzh9b5h][^N8?E/^dc', '}OhK|lQW&4"%80KFxoPHgXftyI#Rl3%$!L,"(|jySjXsf*~', "FjVO&Eil]]#mY$CYGn49sz)0iIO|}a95ioPsO_A`C2njxr%685ev", "V7v12Pq0?tsyvAn}0BYJm", '&B6"Xj00[IMk;H', "hLF/M/#TxjTuhe*Ffq", "poJOtlqvqhH2ve5$MCwOSS(V9m", "j2n|VlbT_I~W|0X5Ic[fkZaOTd4GaJ0Y_4q;$=kZEh$7o.JYHfc9LD;w/W", "uVPEYfSI.Kw9%", "6$HE*i8+L0*V(]KJeq", "=AX9ftP0/0fjLXn", 'i2>G:1%,"]ss3cfc3Y%1GhiT,+uyBG3yoIe[ie!w', "Cn1<j{d;8h|&{w%?h?LSR3sy#}|xJE#OS27G^5LzgvY", "ZLK?/tZZ<j%J7*:5GV6s<&{uBKR)4*5yj$t<~rPIA/JlO.~DR4|f9$q", ',hfvYuA`02ZTBG.,mI"?+K2,7h%;mE]b=],[Z{QTgCDS#rC51n(oD$xT8hp', 'ORKsq6KuF0$drA26/BZ"7e)R40uK%', "IsmGvlsR0jU+qJ4`|a=E4lmb>4", "LcG/@aJOT", "+]Wd&jwyiN}SDDH?z9SHBuv;qt+`.r>$B}mODf5y*4?G8nc69?kTI", '&~|4ez8WF0.x!e=bS?kTvjYy9h"`IN);AhuO_.~`_KzKSJ~`/+wJyzaTh~', "4a_ocettF}KyW*pDb+`;oE,WitB|RWWJ@r)K7jbz5I", 'c/o>PD)y7//^#&A$i9"^ts}6uCF7:D#,@o|fmiOmR~Z', "3x3Zor9OL(A9%", 'QL}Oxj"O544V}]#,@r`/qPQKhCBx%', ")j+9L1K,Oy", 'zV%;Sj^!%+K&lcA`_9[x."Uj306|IJ^p=Bj^AsuWP+[nLcc<', ".2q;Y/3!oW442rKbk9O?+K7m!W^XUi%$", "4tAEvi0!u7,r2hAyP}_<*eAWEmPE@AR{", 'Q2*/}Z|OR)CxYcKbhcV"ER/wX4KyR$/5OR_<ER6yOn', "x2kf1EF(>tg", "m/kS{V.Ox0IWsfT`0r9GBfrR7y4G.!&JpoDZsjQKo", ')9D?"i}w', ">v;v7N&T", "qK21!7M", "<!:5m", "RdP#X.Vu", "(3aYZtM", "sZ_(ysyv", "rdma,P(M", "C%B0mI.T", "{wrft", '"OobN(NT', "p)}vL", ")JS<s[VE", "t~ufX7:Y", 'Z?p"|1gT', "=e]rH$**", "4^$M)}7y", "AVQ/k$Ag", "eruP)", "Kv!RK;x/", "CW/lMLc(", "UZ(t_28}~^`4&p,<qPcKnn[7Qv*>Ni,<Q1lGQqU;mr>B5/qZiZDhK", '.l}8*`FnmTQG26:xCz{Xiig,Ha?s$V:xG5yu&&1DC*Q]0|24"9', "O2/lU7a(", "G&/$4&R(", "OAJ,8p3s", "#A[QHp(P", "Crz*~]EP", "weXs", "B#Tr/l1/", "~R*@u", "eiJ=%Gr{", ']>2c95Mv>EroYz66#dak22G~MO,="XC', "wYs+KTqpp,e", "wfrHlK|I", "Z[6tmtyI", "wfIt)8DI", "&c]/bey;", "^|lW8[EI", "3t?.2Off", "C`?<;vdO", "yy?S5m+94R", 'vF<V"IGx"', "~qEzh8rC", ".SwG;0MM", "|~cVy{%", "w!;9Rp(og", "^_wtHYT;", "qH<6", "ci.i+?U<", "^+<V@>%", "W~o;lFID", "N8|VMizD", "gZusqX@c", "g}`I", "CfW,TMa8+o3=+", "ILENTM>)", "@ZcJ"]), nD(jV = function(...mm) {
        nD(mm[QD[12]] = QD[1], mm[-QD[15]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], mm[QD[4]] = QD[18], mm[QD[13]] = []);
        try {
          nD(mm[QD[4]] = Object, mm[QD[13]][QD[28]]("".__proto__.constructor.name))
        } catch (WV) {}
        mm: for (mm[QD[14]] = QD[1]; mm[QD[14]] < mm[-QD[15]][QD[12]]; mm[QD[14]]++) try {
          for (mm[QD[4]] = mm[-QD[15]][mm[QD[14]]](), mm[-QD[16]] = QD[1]; mm[-QD[16]] < mm[QD[13]][QD[12]]; mm[-QD[16]]++)
            if (typeof mm[QD[4]][mm[QD[13]][mm[-QD[16]]]] === QD[17]) continue mm;
          return mm[QD[4]]
        } catch (WV) {}
        return mm[QD[4]] || this
      }() || {}, qV = jV.TextDecoder, zV = jV.Uint8Array, LV = jV[QD[79]], CV = jV.String || String, RV = jV.Array || Array, HV = function() {
        var mm, xm, Qm = new RV(QD[74]);
        return nD(mm = CV[QD[25]] || CV.fromCharCode, xm = []),
          function(...am) {
            for (nD(am[QD[12]] = QD[2], am[QD[22]] = QD[18], am[-QD[21]] = QD[18], am[QD[20]] = am[QD[1]][QD[12]], xm[QD[12]] = QD[1]), am[QD[19]] = QD[1]; am[QD[19]] < am[QD[20]];) nD(am[-QD[21]] = am[QD[1]][am[QD[19]]++], am[-QD[21]] <= QD[54] ? am[QD[22]] = am[-QD[21]] : am[-QD[21]] <= QD[46] ? am[QD[22]] = (31 & am[-QD[21]]) << QD[24] | am[QD[1]][am[QD[19]]++] & QD[23] : am[-QD[21]] <= QD[47] ? am[QD[22]] = (15 & am[-QD[21]]) << QD[27] | (am[QD[1]][am[QD[19]]++] & QD[23]) << QD[24] | am[QD[1]][am[QD[19]]++] & QD[23] : CV[QD[25]] ? am[QD[22]] = (am[-QD[21]] & QD[26]) << 18 | (am[QD[1]][am[QD[19]]++] & QD[23]) << QD[27] | (am[QD[1]][am[QD[19]]++] & QD[23]) << QD[24] | am[QD[1]][am[QD[19]]++] & QD[23] : (am[QD[22]] = QD[23], am[QD[19]] += QD[20]), xm[QD[28]](Qm[am[QD[22]]] || (Qm[am[QD[22]]] = mm(am[QD[22]]))));
            return xm.join("")
          }
      }()), nD(mD = Object[function(...mm) {
        return mm[QD[12]] = QD[2], typeof iV[mm[QD[1]]] === QD[17] ? iV[mm[QD[1]]] = function(...mm) {
          for (nD(mm[QD[12]] = QD[2], mm[-QD[5]] = 'q%wA^HoTv4d~IWnN*7ym}QkL!`cJ<O;?[>5,6$D{FbYpgBR_rfE9ZK/|C+0]h.jt(2)8Vz3aGxsuS"1l&iXeP=U:@#M', mm[-QD[0]] = "" + (mm[QD[1]] || ""), mm[QD[4]] = mm[-QD[0]].length, mm[QD[10]] = [], mm[QD[8]] = QD[1], mm[QD[9]] = QD[1], mm[QD[7]] = -QD[2]), mm[QD[3]] = QD[1]; mm[QD[3]] < mm[QD[4]]; mm[QD[3]]++)
            if (mm[QD[6]] = mm[-QD[5]].indexOf(mm[-QD[0]][mm[QD[3]]]), mm[QD[6]] !== -QD[2])
              if (mm[QD[7]] < QD[1]) mm[QD[7]] = mm[QD[6]];
              else {
                nD(mm[QD[7]] += mm[QD[6]] * QD[29], mm[QD[8]] |= mm[QD[7]] << mm[QD[9]], mm[QD[9]] += (mm[QD[7]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                do {
                  nD(mm[QD[10]].push(mm[QD[8]] & QD[11]), mm[QD[8]] >>= QD[3], mm[QD[9]] -= QD[3])
                } while (mm[QD[9]] > QD[26]);
                mm[QD[7]] = -QD[2]
              } return mm[QD[7]] > -QD[2] && mm[QD[10]].push((mm[QD[8]] | mm[QD[7]] << mm[QD[9]]) & QD[11]), aD(mm[QD[10]])
        }(WV[mm[QD[1]]]) : iV[mm[QD[1]]]
      }(QD[81])](QD[60]), xD = void 0), [][QD[12]] = QD[1],
      function(...mm) {
        return mm[QD[12]] = QD[2], typeof iV[mm[QD[1]]] === QD[17] ? iV[mm[QD[1]]] = function(...mm) {
          for (nD(mm[QD[12]] = QD[2], mm[QD[2]] = 'vV;G<A8q^Kz?s"ZB|]au$Ro{Q&,@Wi#)*:D3y%J!dT+Fk5IC`XE}Otx06_1nrb7Y(jHN.=Pc/h>UplmLMfS4eg2[~9w', mm[QD[56]] = "" + (mm[QD[1]] || ""), mm[QD[4]] = mm[QD[56]].length, mm[QD[10]] = [], mm[QD[14]] = QD[1], mm[QD[34]] = QD[1], mm[QD[7]] = -QD[2]), mm[QD[3]] = QD[1]; mm[QD[3]] < mm[QD[4]]; mm[QD[3]]++)
            if (mm[QD[6]] = mm[QD[2]].indexOf(mm[QD[56]][mm[QD[3]]]), mm[QD[6]] !== -QD[2])
              if (mm[QD[7]] < QD[1]) mm[QD[7]] = mm[QD[6]];
              else {
                nD(mm[QD[7]] += mm[QD[6]] * QD[29], mm[QD[14]] |= mm[QD[7]] << mm[QD[34]], mm[QD[34]] += (mm[QD[7]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                do {
                  nD(mm[QD[10]].push(mm[QD[14]] & QD[11]), mm[QD[14]] >>= QD[3], mm[QD[34]] -= QD[3])
                } while (mm[QD[34]] > QD[26]);
                mm[QD[7]] = -QD[2]
              } return mm[QD[7]] > -QD[2] && mm[QD[10]].push((mm[QD[14]] | mm[QD[7]] << mm[QD[34]]) & QD[11]), aD(mm[QD[10]])
        }(WV[mm[QD[1]]]) : iV[mm[QD[1]]]
      }(124) in XD && function() {
        function mm(...mm) {
          for (nD(mm[QD[12]] = QD[2], mm[QD[22]] = '4fIgNUXCctGaYDlQJHEiz<>=pys,voj8.wePAm*|S%uB+(3$RW]!L{72}VbqkZr&_xM?0FO[1/"Thdn#)^~K6:@95;`', mm[QD[56]] = "" + (mm[QD[1]] || ""), mm[-QD[26]] = mm[QD[56]].length, mm[QD[69]] = [], mm[QD[14]] = QD[1], mm[-QD[68]] = QD[1], mm[QD[67]] = -QD[2]), mm[QD[55]] = QD[1]; mm[QD[55]] < mm[-QD[26]]; mm[QD[55]]++)
            if (mm[QD[35]] = mm[QD[22]].indexOf(mm[QD[56]][mm[QD[55]]]), mm[QD[35]] !== -QD[2])
              if (mm[QD[67]] < QD[1]) mm[QD[67]] = mm[QD[35]];
              else {
                nD(mm[QD[67]] += mm[QD[35]] * QD[29], mm[QD[14]] |= mm[QD[67]] << mm[-QD[68]], mm[-QD[68]] += (mm[QD[67]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                do {
                  nD(mm[QD[69]].push(mm[QD[14]] & QD[11]), mm[QD[14]] >>= QD[3], mm[-QD[68]] -= QD[3])
                } while (mm[-QD[68]] > QD[26]);
                mm[QD[67]] = -QD[2]
              } return mm[QD[67]] > -QD[2] && mm[QD[69]].push((mm[QD[14]] | mm[QD[67]] << mm[-QD[68]]) & QD[11]), aD(mm[QD[69]])
        }

        function xm(...xm) {
          return xm[QD[12]] = QD[2], typeof iV[xm[QD[1]]] === QD[17] ? iV[xm[QD[1]]] = mm(WV[xm[QD[1]]]) : iV[xm[QD[1]]]
        }
        const Qm = require("path"),
          {
            version: am
          } = require("../../package"),
          {
            version: Xm
          } = require("@redacted/enterprise-plugin/package"),
          {
            version: Om
          } = require("@redacted/components/package"),
          {
            sdkVersion: nm
          } = require("@redacted/enterprise-plugin");
        require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Qm.resolve(__dirname, xm(125) + xm(126) + QD[70])
      }(), nD(lV = (...mm) => {
        function xm(mm) {
          return typeof iV[mm] === QD[17] ? iV[mm] = function(...mm) {
            for (nD(mm[QD[12]] = QD[2], mm[QD[71]] = '%DOQ<5g"X;4HKJu3nNqGREh.oktMSx9?lL+i:&dT8A*yZ[=bB}#~cP!w2v_16z`a/rCs|>eFm)(^pV$I{]f,@UW0Yj7', mm[QD[73]] = "" + (mm[QD[1]] || ""), mm[-QD[72]] = mm[QD[73]].length, mm[QD[19]] = [], mm[QD[14]] = QD[1], mm[QD[24]] = QD[1], mm[QD[26]] = -QD[2]), mm[QD[55]] = QD[1]; mm[QD[55]] < mm[-QD[72]]; mm[QD[55]]++)
              if (mm[QD[35]] = mm[QD[71]].indexOf(mm[QD[73]][mm[QD[55]]]), mm[QD[35]] !== -QD[2])
                if (mm[QD[26]] < QD[1]) mm[QD[26]] = mm[QD[35]];
                else {
                  nD(mm[QD[26]] += mm[QD[35]] * QD[29], mm[QD[14]] |= mm[QD[26]] << mm[QD[24]], mm[QD[24]] += (mm[QD[26]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                  do {
                    nD(mm[QD[19]].push(mm[QD[14]] & QD[11]), mm[QD[14]] >>= QD[3], mm[QD[24]] -= QD[3])
                  } while (mm[QD[24]] > QD[26]);
                  mm[QD[26]] = -QD[2]
                } return mm[QD[26]] > -QD[2] && mm[QD[19]].push((mm[QD[14]] | mm[QD[26]] << mm[QD[24]]) & QD[11]), aD(mm[QD[19]])
          }(WV[mm]) : iV[mm]
        }
        mm[QD[12]] = QD[2], xm(QD[54]) in XD && function(...mm) {
          nD(mm[QD[12]] = QD[1], mm[QD[22]] = function(...xm) {
            return nD(xm[QD[12]] = QD[20], xm[QD[20]] = {}), xm[QD[13]].length !== xm[QD[1]].length + xm[QD[2]].length ? QD[63] : mm[QD[56]](xm[QD[1]], xm[QD[2]], xm[QD[13]], QD[1], QD[1], QD[1], xm[QD[20]])
          }, mm[QD[56]] = function(...xm) {
            return nD(xm[QD[12]] = QD[26], xm[QD[26]] = QD[63]), xm[QD[49]] >= xm[QD[13]].length ? QD[66] : xm[QD[24]]["" + xm[QD[20]] + xm[QD[19]] + xm[QD[49]]] !== QD[18] ? xm[QD[24]]["" + xm[QD[20]] + xm[QD[19]] + xm[QD[49]]] : (xm[QD[13]][xm[QD[49]]] === xm[QD[1]][xm[QD[20]]] && xm[QD[13]][xm[QD[49]]] === xm[QD[2]][xm[QD[19]]] ? xm[QD[26]] = mm[QD[56]](xm[QD[1]], xm[QD[2]], xm[QD[13]], xm[QD[20]] + QD[2], xm[QD[19]], xm[QD[49]] + QD[2], xm[QD[24]]) || mm[QD[56]](xm[QD[1]], xm[QD[2]], xm[QD[13]], xm[QD[20]], xm[QD[19]] + QD[2], xm[QD[49]] + QD[2], xm[QD[24]]) : xm[QD[13]][xm[QD[49]]] === xm[QD[1]][xm[QD[20]]] ? xm[QD[26]] = mm[QD[56]](xm[QD[1]], xm[QD[2]], xm[QD[13]], xm[QD[20]] + QD[2], xm[QD[19]], xm[QD[49]] + QD[2], xm[QD[24]]) : xm[QD[13]][xm[QD[49]]] === xm[QD[2]][xm[QD[19]]] && (xm[QD[26]] = mm[QD[56]](xm[QD[1]], xm[QD[2]], xm[QD[13]], xm[QD[20]], xm[QD[19]] + QD[2], xm[QD[49]] + QD[2], xm[QD[24]])), xm[QD[24]]["" + xm[QD[20]] + xm[QD[19]] + xm[QD[49]]] = xm[QD[26]], xm[QD[26]])
          }, console.log(mm[QD[22]]))
        }();
        const Qm = function(mm) {
            var xm;
            return {
              meta: {
                ...mm.meta,
                formatVersion: 9,
                variation: null !== (xm = mm.meta.variation) && void 0 !== xm ? xm : null
              },
              initialChunks: mm.initialChunks.map((mm => ({
                chunkPos: mm.chunkPos,
                rle: DV(mm.rle),
                sharedBlockData: JV("sharedBlockData", mm.sharedBlockData)
              }))),
              ticks: mm.ticks.map(BV),
              editState: mm.editState
            }
          }(mm[QD[1]]),
          am = Gb(9);
        mm[QD[2]] = QD[18];
        try {
          mm[QD[2]] = am[xm(QD[74])](Qm)
        } catch (HV) {
          function gm(mm) {
            var xm, Qm, am, Xm, Om, nm, gm;
            for (nD(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = QD[1], Om = QD[1], nm = -QD[2]), gm = QD[1]; gm < Qm; gm++) {
              var Ym = 'm;RXSVaJA6(U4BKk0#G=9z/d$*8?}C~`N+rnjcq%<2LHy7F1Mpx_wTs@oQOZ.3{[IWgh^>D5vP|]ltieY&:E,ub!)f"'.indexOf(xm[gm]);
              if (Ym !== -QD[2])
                if (nm < QD[1]) nm = Ym;
                else {
                  nD(nm += Ym * QD[29], Xm |= nm << Om, Om += (nm & QD[30]) > QD[31] ? QD[32] : QD[16]);
                  do {
                    nD(am.push(Xm & QD[11]), Xm >>= QD[3], Om -= QD[3])
                  } while (Om > QD[26]);
                  nm = -QD[2]
                }
            }
            return nm > -QD[2] && am.push((Xm | nm << Om) & QD[11]), aD(am)
          }

          function Ym(...mm) {
            return mm[QD[12]] = QD[2], typeof iV[mm[QD[1]]] === QD[17] ? iV[mm[QD[1]]] = gm(WV[mm[QD[1]]]) : iV[mm[QD[1]]]
          }

          function cm(...mm) {
            function xm(...mm) {
              return mm[QD[12]] = QD[2], typeof iV[mm[QD[1]]] === QD[17] ? iV[mm[QD[1]]] = function(...mm) {
                for (nD(mm[QD[12]] = QD[2], mm[QD[2]] = '&MCDItVRTS$X?WEd}6r5cBsmYiQZAfKhGJFbHLnqgal73P.p,z(%Ne:;ok!U@Ojx9*{w#>08^42]|</1v~=`y"[u_+)', mm[QD[13]] = "" + (mm[QD[1]] || ""), mm[QD[76]] = mm[QD[13]].length, mm[-QD[75]] = [], mm[QD[14]] = QD[1], mm[QD[24]] = QD[1], mm[-QD[46]] = -QD[2]), mm[QD[55]] = QD[1]; mm[QD[55]] < mm[QD[76]]; mm[QD[55]]++)
                  if (mm[QD[35]] = mm[QD[2]].indexOf(mm[QD[13]][mm[QD[55]]]), mm[QD[35]] !== -QD[2])
                    if (mm[-QD[46]] < QD[1]) mm[-QD[46]] = mm[QD[35]];
                    else {
                      nD(mm[-QD[46]] += mm[QD[35]] * QD[29], mm[QD[14]] |= mm[-QD[46]] << mm[QD[24]], mm[QD[24]] += (mm[-QD[46]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                      do {
                        nD(mm[-QD[75]].push(mm[QD[14]] & QD[11]), mm[QD[14]] >>= QD[3], mm[QD[24]] -= QD[3])
                      } while (mm[QD[24]] > QD[26]);
                      mm[-QD[46]] = -QD[2]
                    } return mm[-QD[46]] > -QD[2] && mm[-QD[75]].push((mm[QD[14]] | mm[-QD[46]] << mm[QD[24]]) & QD[11]), aD(mm[-QD[75]])
              }(WV[mm[QD[1]]]) : iV[mm[QD[1]]]
            }
            mm[QD[12]] = QD[1];
            const Qm = require("path"),
              {
                version: am
              } = require("../../package"),
              {
                version: Xm
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: Om
              } = require("@redacted/components/package"),
              {
                sdkVersion: nm
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Qm.resolve(__dirname, xm(130) + xm(131) + QD[70])
          }
          throw xm(129) in XD && cm(), nD(console[xm(132)](Qm), am[xm(133)](Qm, {
            [Ym(QD[80]) + Ym(135)]: (...mm) => (xD = [mm, {}], OD(function(...mm) {
              return mm[QD[12]] = QD[2], typeof iV[mm[QD[1]]] === QD[17] ? iV[mm[QD[1]]] = function(...mm) {
                for (nD(mm[QD[12]] = QD[2], mm[QD[31]] = 'Gd<ntj/sPw`uvE0:+"Og*_qIM,|h{36K}DxQ?VW8;S7)Rcmy[pU^2Nf5$@LCl#JY4z~kX1oi>%]ea!(FZbBr&9.H=TA', mm[QD[56]] = "" + (mm[QD[1]] || ""), mm[QD[77]] = mm[QD[56]].length, mm[QD[19]] = [], mm[QD[78]] = QD[1], mm[QD[36]] = QD[1], mm[QD[7]] = -QD[2]), mm[QD[3]] = QD[1]; mm[QD[3]] < mm[QD[77]]; mm[QD[3]]++)
                  if (mm[QD[6]] = mm[QD[31]].indexOf(mm[QD[56]][mm[QD[3]]]), mm[QD[6]] !== -QD[2])
                    if (mm[QD[7]] < QD[1]) mm[QD[7]] = mm[QD[6]];
                    else {
                      nD(mm[QD[7]] += mm[QD[6]] * QD[29], mm[QD[78]] |= mm[QD[7]] << mm[QD[36]], mm[QD[36]] += (mm[QD[7]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                      do {
                        nD(mm[QD[19]].push(mm[QD[78]] & QD[11]), mm[QD[78]] >>= QD[3], mm[QD[36]] -= QD[3])
                      } while (mm[QD[36]] > QD[26]);
                      mm[QD[7]] = -QD[2]
                    } return mm[QD[7]] > -QD[2] && mm[QD[19]].push((mm[QD[78]] | mm[QD[7]] << mm[QD[36]]) & QD[11]), aD(mm[QD[19]])
              }(WV[mm[QD[1]]]) : iV[mm[QD[1]]]
            }(136)))
          })), HV
        }
        const Xm = Ub(9, mm[QD[2]]),
          Om = hF[QD[79]][xm(137)](QD[19]);
        return Om[xm(138) + xm(139) + "E"](9), hF[QD[79]].concat([Om, Xm])
      }, MV = (...mm) => {
        function xm(...mm) {
          return mm[QD[12]] = QD[2], typeof iV[mm[QD[1]]] === QD[17] ? iV[mm[QD[1]]] = function(...mm) {
            for (nD(mm[QD[12]] = QD[2], mm[QD[80]] = 'zUcADiePIsVEFMT}2pm*Ny.k{bwxd6;g:tql(K1|aB[?4r@C~,Jo=Y0<O$jWZ_9GQHS!RfL]%nh`v3X7u8)^+5&#/>"', mm[QD[81]] = "" + (mm[QD[1]] || ""), mm[QD[20]] = mm[QD[81]].length, mm[QD[10]] = [], mm[QD[78]] = QD[1], mm[QD[36]] = QD[1], mm[QD[82]] = -QD[2]), mm[QD[55]] = QD[1]; mm[QD[55]] < mm[QD[20]]; mm[QD[55]]++)
              if (mm[QD[33]] = mm[QD[80]].indexOf(mm[QD[81]][mm[QD[55]]]), mm[QD[33]] !== -QD[2])
                if (mm[QD[82]] < QD[1]) mm[QD[82]] = mm[QD[33]];
                else {
                  nD(mm[QD[82]] += mm[QD[33]] * QD[29], mm[QD[78]] |= mm[QD[82]] << mm[QD[36]], mm[QD[36]] += (mm[QD[82]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                  do {
                    nD(mm[QD[10]].push(mm[QD[78]] & QD[11]), mm[QD[78]] >>= QD[3], mm[QD[36]] -= QD[3])
                  } while (mm[QD[36]] > QD[26]);
                  mm[QD[82]] = -QD[2]
                } return mm[QD[82]] > -QD[2] && mm[QD[10]].push((mm[QD[78]] | mm[QD[82]] << mm[QD[36]]) & QD[11]), aD(mm[QD[10]])
          }(WV[mm[QD[1]]]) : iV[mm[QD[1]]]
        }
        mm[QD[12]] = QD[2];
        const Qm = xV(mm[QD[1]]);
        if (Qm[xm(140) + xm(QD[21])]) {
          function am(...mm) {
            for (nD(mm[QD[12]] = QD[2], mm[QD[2]] = 'S+)?7DkV1GJH$c0ZU|/6b5Y#AywW2<a@,F.{8dQi]X9!^`Mez*jfEnB"r[:s>lLo4T&x;C=}v~R_tNp%3ugPhm(IqKO', mm[QD[13]] = "" + (mm[QD[1]] || ""), mm[QD[4]] = mm[QD[13]].length, mm[QD[19]] = [], mm[QD[84]] = QD[1], mm[QD[36]] = QD[1], mm[QD[83]] = -QD[2]), mm[QD[55]] = QD[1]; mm[QD[55]] < mm[QD[4]]; mm[QD[55]]++)
              if (mm[QD[6]] = mm[QD[2]].indexOf(mm[QD[13]][mm[QD[55]]]), mm[QD[6]] !== -QD[2])
                if (mm[QD[83]] < QD[1]) mm[QD[83]] = mm[QD[6]];
                else {
                  nD(mm[QD[83]] += mm[QD[6]] * QD[29], mm[QD[84]] |= mm[QD[83]] << mm[QD[36]], mm[QD[36]] += (mm[QD[83]] & QD[30]) > QD[31] ? QD[32] : QD[16]);
                  do {
                    nD(mm[QD[19]].push(mm[QD[84]] & QD[11]), mm[QD[84]] >>= QD[3], mm[QD[36]] -= QD[3])
                  } while (mm[QD[36]] > QD[26]);
                  mm[QD[83]] = -QD[2]
                } return mm[QD[83]] > -QD[2] && mm[QD[19]].push((mm[QD[84]] | mm[QD[83]] << mm[QD[36]]) & QD[11]), aD(mm[QD[19]])
          }

          function Xm(...mm) {
            return mm[QD[12]] = QD[2], typeof iV[mm[QD[1]]] === QD[17] ? iV[mm[QD[1]]] = am(WV[mm[QD[1]]]) : iV[mm[QD[1]]]
          }
          return function(mm) {
            var xm, Qm, am, Xm, Om;
            const nm = null === (xm = mm.meta) || void 0 === xm ? void 0 : xm.formatVersion;
            if (!(0, mV.f)(nm)) throw new Error(`Unsupported recording format version: ${nm}`);
            if (!Array.isArray(mm.initialChunks) || !Array.isArray(mm.ticks)) throw new Error("Recording is missing initialChunks or ticks");
            for (const Ym of mm.ticks)
              if (!Array.isArray(Ym.structuralEvents) || !Array.isArray(Ym.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
            const gm = {
              ...mm.meta
            };
            return gm.formatVersion = 9, (0, yx.F)(gm.variation) && delete gm.variation, {
              meta: gm,
              initialChunks: mm.initialChunks.map((mm => {
                var xm;
                return {
                  chunkPos: mm.chunkPos,
                  rle: uV(mm.rle),
                  sharedBlockData: null !== (xm = AV("sharedBlockData", mm.sharedBlockData)) && void 0 !== xm ? xm : []
                }
              })),
              ticks: mm.ticks.map(pV),
              editState: {
                cameraKeyframes: null !== (Qm = null === (am = mm.editState) || void 0 === am ? void 0 : am.cameraKeyframes) && void 0 !== Qm ? Qm : [],
                playbackMark: null !== (Xm = null === (Om = mm.editState) || void 0 === Om ? void 0 : Om.playbackMark) && void 0 !== Xm ? Xm : null
              }
            }
          }(Gb(Qm[QD[85]])[Xm(142)](Qm[Xm(QD[37]) + Xm(QD[50])]))
        }
        throw new vV(Qm[QD[85]])
      });
    var gD = Qm(857);
    const YD = {
      description: "Bloxd Replay",
      accept: {
        [GF.f]: GF.c
      }
    };

    function vD() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, gD.e)()
    }

    function cD(mm) {
      return mm instanceof DOMException && "AbortError" === mm.name
    }
    async function KD(mm) {
      if (mm && await async function(mm) {
          const xm = {
            mode: "readwrite"
          };
          return "granted" === await mm.queryPermission(xm) || "granted" === await mm.requestPermission(xm)
        }(mm)) return mm;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, GF.p)(),
          types: [YD]
        })
      } catch (xm) {
        if (cD(xm)) return null;
        throw xm
      }
    }
    async function yD(mm, xm) {
      const Qm = await mm.createWritable();
      await Qm.write(new Blob([xm], {
        type: GF.f
      })), await Qm.close()
    }
    var eD = Qm(10867);
    let FD = !1;
    async function bD(mm, xm) {
      var Qm, am;
      const {
        files: Xm
      } = xm, Om = Xm.replayKey();
      if (null === Om) return "none";
      if (FD) throw new Error(eD.d.saveBusy.text);
      const nm = null !== (Qm = null === (am = Xm.saveRefusal) || void 0 === am ? void 0 : am.call(Xm)) && void 0 !== Qm ? Qm : null;
      if (null !== nm) throw new Error(nm);
      if (!xm.pickerSupported() && !xm.downloadSupported()) throw new Error(eD.d.appCantSave.text);
      FD = !0;
      try {
        return await async function(mm, xm, Qm) {
          const {
            files: am
          } = xm, Xm = () => am.replayKey() === Qm, Om = (mm, xm) => {
            Xm() && am.markSaved(mm, xm)
          };
          let nm = null;
          if (xm.pickerSupported()) {
            try {
              if (nm = await xm.chooseFile(mm ? null : am.fileHandle()), null === nm) return "bQ"
            } catch (Ym) {
              xm.onFallback(Ym)
            }
            if (!Xm()) throw new Error(eD.d.saveClosed.text)
          }
          const gm = await am.encode();
          if (null === gm) {
            if (null !== nm) throw new Error(eD.d.saveClosed.text);
            return "none"
          }
          if (null !== nm) try {
            return await xm.write(nm, gm), Om(nm), "written"
          } catch (Ym) {
            xm.onFallback(Ym)
          }
          return Om(null, xm.download(gm)), "downloaded"
        }(mm, xm, Om)
      } finally {
        FD = !1
      }
    }
    var VD = Qm(43084),
      DD = Qm(10860),
      uD = Qm(10900),
      PD = Qm(43091);
    const tD = [{
        label: "Linear",
        easing: PD.j
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: PD.e
      }, {
        label: "Ease Out",
        easing: PD.h
      }, {
        label: "Ease In Out",
        easing: PD.d
      }],
      JD = 200,
      AD = 150;

    function ZD(mm) {
      const xm = mm => Number(mm.toFixed(3)).toString();
      return `cubic-bezier(${xm(mm[0])}, ${xm(mm[1])}, ${xm(mm[2])}, ${xm(mm[3])})`
    }

    function kD(mm, xm) {
      return {
        cx: 25 + mm * AD,
        cy: 25 + (1 - xm) * AD
      }
    }

    function oD(mm, xm, Qm) {
      const am = mm - Qm.left,
        Xm = xm - Qm.top;
      return {
        x: im.c.clamp((am - 25) / AD, 0, 1),
        y: im.c.clamp(1 - (Xm - 25) / AD, -1, 2)
      }
    }

    function SD(mm, xm, Qm, am, Xm) {
      return {
        x: (0, PD.q)(mm, Qm, Xm),
        y: (0, PD.q)(xm, am, Xm)
      }
    }
    const TD = (0, Om.memo)((function(mm) {
        let {
          value: xm,
          onChange: Qm
        } = mm;
        const am = (0, Om.useRef)(null),
          Xm = (0, Om.useRef)(null),
          [nm, gm] = (0, Om.useState)(null),
          Ym = (0, Om.useCallback)((() => {
            const mm = am.current;
            if (!mm) return;
            const Qm = mm.getContext("2d");
            if (!Qm) return;
            const Xm = window.devicePixelRatio || 1;
            mm.width = JD * Xm, mm.height = JD * Xm, Qm.setTransform(Xm, 0, 0, Xm, 0, 0), Qm.clearRect(0, 0, JD, JD), Qm.fillStyle = "rgba(38, 52, 93, 0.85)", Qm.fillRect(0, 0, JD, JD), Qm.beginPath();
            const Om = kD(0, 0),
              gm = kD(1, 1);
            Qm.moveTo(Om.cx, Om.cy), Qm.lineTo(gm.cx, gm.cy), Qm.strokeStyle = "rgba(164, 164, 164, 0.35)", Qm.setLineDash([3, 3]), Qm.stroke(), Qm.setLineDash([]);
            const [Ym, cm, Km, ym] = xm, em = kD(Ym, cm), Fm = kD(Km, ym);
            Qm.strokeStyle = "rgba(252, 211, 115, 0.55)", Qm.lineWidth = 1.5, Qm.beginPath(), Qm.moveTo(Om.cx, Om.cy), Qm.lineTo(em.cx, em.cy), Qm.moveTo(gm.cx, gm.cy), Qm.lineTo(Fm.cx, Fm.cy), Qm.stroke(), Qm.strokeStyle = "#fcd373", Qm.lineWidth = 2, Qm.beginPath();
            for (let xm = 0; xm <= 50; xm++) {
              const mm = SD(Ym, cm, Km, ym, xm / 50),
                am = kD(mm.x, mm.y);
              0 === xm ? Qm.moveTo(am.cx, am.cy) : Qm.lineTo(am.cx, am.cy)
            }
            Qm.stroke();
            const bm = (mm, xm, am) => {
              Qm.beginPath(), Qm.arc(mm, xm, am ? 6 : 5, 0, 2 * Math.PI), Qm.fillStyle = am ? "#ffb914" : "#fcd373", Qm.fill(), Qm.strokeStyle = "#1a1f2e", Qm.lineWidth = 1.5, Qm.stroke()
            };
            bm(em.cx, em.cy, "p1" === nm), bm(Fm.cx, Fm.cy, "p2" === nm)
          }), [nm, xm]);
        (0, Om.useEffect)((() => {
          Ym()
        }), [Ym]);
        const cm = (0, Om.useCallback)(((mm, Om) => {
            const nm = am.current,
              gm = Xm.current;
            if (!nm || !gm) return;
            const Ym = nm.getBoundingClientRect(),
              {
                x: cm,
                y: Km
              } = oD(mm, Om, Ym);
            Qm("p1" === gm ? [cm, Km, xm[2], xm[3]] : [xm[0], xm[1], cm, Km])
          }), [Qm, xm]),
          Km = (0, Om.useCallback)((mm => {
            const Qm = am.current;
            if (!Qm) return;
            const Om = Qm.getBoundingClientRect();
            let {
              x: nm,
              y: Ym
            } = oD(mm.clientX, mm.clientY, Om);
            nm = im.c.clamp(nm, 0, 1), Ym = im.c.clamp(Ym, 0, 1);
            const [Km, ym, em, Fm] = xm.map((mm => im.c.clamp(mm, 0, 1))), bm = Math.hypot(nm - Km, Ym - ym), Vm = Math.hypot(nm - em, Ym - Fm), Dm = bm <= Vm ? "p1" : "p2";
            ("p1" === Dm ? bm : Vm) > .12 || (Xm.current = Dm, gm(Dm), Qm.setPointerCapture(mm.pointerId), cm(mm.clientX, mm.clientY))
          }), [cm, xm]),
          em = (0, Om.useCallback)((mm => {
            Xm.current && cm(mm.clientX, mm.clientY)
          }), [cm]),
          Fm = (0, Om.useCallback)((mm => {
            Xm.current = null, gm(null), mm.currentTarget.hasPointerCapture(mm.pointerId) && mm.currentTarget.releasePointerCapture(mm.pointerId)
          }), []);
        return (0, ym.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, ym.jsx)("canvas", {
            ref: am,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: JD,
              height: JD
            },
            onPointerDown: Km,
            onPointerMove: em,
            onPointerUp: Fm,
            onPointerCancel: Fm
          }), (0, ym.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: ZD(xm)
          })]
        })
      })),
      rD = 12;

    function dD(mm) {
      return {
        left: mm.left + mm.width / 2,
        top: mm.top - 8
      }
    }

    function sD(mm, xm) {
      const [Qm, am] = (0, Om.useState)(null);
      return (0, Om.useLayoutEffect)((() => {
        const Qm = mm.current;
        if (!Qm) return;
        const {
          width: Xm,
          height: Om
        } = Qm.getBoundingClientRect();
        am(function(mm, xm, Qm) {
          const am = window.innerWidth,
            Xm = window.innerHeight,
            Om = xm / 2;
          let nm = mm.left + mm.width / 2;
          nm = Math.max(rD + Om, Math.min(nm, am - rD - Om));
          const gm = mm.top - 8 - rD,
            Ym = Xm - mm.bottom - 8 - rD,
            cm = gm < Qm && Ym >= gm;
          let Km;
          cm ? (Km = mm.bottom + 8, Km + Qm > Xm - rD && (Km = Xm - rD - Qm), Km = Math.max(rD, Km)) : (Km = mm.top - 8, Km - Qm < rD && (Km = rD + Qm));
          return {
            left: nm,
            top: Km,
            placeBelow: cm
          }
        }(xm, Xm, Om))
      }), [xm, mm]), Qm
    }

    function GD(mm, xm, Qm) {
      (0, Om.useEffect)((() => (0, fc.d)("pointerdown", (am => {
        var Xm, Om;
        const nm = am.target;
        nm instanceof Node && (null !== (Xm = mm.current) && void 0 !== Xm && Xm.contains(nm) || null !== Qm && void 0 !== Qm && null !== (Om = Qm.current) && void 0 !== Om && Om.contains(nm) || (0, vQ.j)(nm) || xm())
      }))), [Qm, xm, mm])
    }

    function fD(mm) {
      let {
        label: xm,
        value: Qm,
        onChange: am
      } = mm;
      return (0, ym.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, ym.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: xm
        }), (0, ym.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((mm, xm) => (0, ym.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, ym.jsx)("span", {
              children: mm
            }), (0, ym.jsx)("input", {
              type: "number",
              step: "any",
              value: Qm[xm],
              onChange: mm => {
                const Xm = Number.parseFloat(mm.target.value);
                if (Number.isNaN(Xm)) return;
                const Om = [Qm[0], Qm[1], Qm[2]];
                Om[xm] = Xm, am(Om)
              }
            })]
          }, mm)))
        })]
      })
    }
    const hD = (0, Om.memo)((function(mm) {
        var xm, Qm, am;
        let {
          keyframe: Xm,
          anchor: nm,
          hasOutgoingSegment: Ym,
          onClose: cm,
          onApply: Km,
          onDelete: em,
          onUseCurrentCamera: Fm
        } = mm;
        const bm = (0, Om.useRef)(null),
          Vm = sD(bm, nm.rect),
          [Dm, um] = (0, Om.useState)((() => [Xm.position[0], Xm.position[1], Xm.position[2]])),
          [Pm, tm] = (0, Om.useState)((() => [Xm.direction[0], Xm.direction[1], Xm.direction[2]])),
          [Jm, Am] = (0, Om.useState)((() => Xm.easing));
        (0, Om.useEffect)((() => {
          um([Xm.position[0], Xm.position[1], Xm.position[2]]), tm([Xm.direction[0], Xm.direction[1], Xm.direction[2]]), Am(Xm.easing)
        }), [Xm]), GD(bm, cm);
        const Zm = (0, Om.useCallback)((() => {
            Km({
              Py: Xm.Py,
              position: Dm,
              direction: Pm,
              easing: Jm
            }), cm()
          }), [Pm, Jm, Xm.Py, Km, cm, Dm]),
          km = (0, Om.useCallback)((() => {
            em(Xm.Py), cm()
          }), [Xm.Py, em, cm]),
          om = (0, Om.useCallback)((() => {
            const mm = Fm();
            mm && (um([mm.position[0], mm.position[1], mm.position[2]]), tm([mm.direction[0], mm.direction[1], mm.direction[2]]))
          }), [Fm]),
          Sm = dD(nm.rect);
        return (0, ym.jsxs)(TX.e, {
          level: 3,
          ref: bm,
          className: gm()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (xm = null === Vm || void 0 === Vm ? void 0 : Vm.placeBelow) && void 0 !== xm && xm,
            Positioned: null !== Vm
          }),
          style: {
            left: `${null!==(Qm=null===Vm||void 0===Vm?void 0:Vm.left)&&void 0!==Qm?Qm:Sm.left}px`,
            top: `${null!==(am=null===Vm||void 0===Vm?void 0:Vm.top)&&void 0!==am?am:Sm.top}px`
          },
          onPointerDown: mm => {
            mm.stopPropagation()
          },
          children: [(0, ym.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, ym.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, ym.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", nm.Py]
            })]
          }), (0, ym.jsx)(fD, {
            label: "Position",
            value: Dm,
            onChange: um
          }), (0, ym.jsx)(fD, {
            label: "Direction",
            value: Pm,
            onChange: tm
          }), Ym && (0, ym.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, ym.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, ym.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: tD.map((mm => {
                const xm = (Qm = Jm, am = mm.easing, Qm[0] === am[0] && Qm[1] === am[1] && Qm[2] === am[2] && Qm[3] === am[3]);
                var Qm, am;
                return (0, ym.jsx)(dX._, {
                  className: gm()("ReplayKeyframePopoverPreset", {
                    Active: xm
                  }),
                  onClick: () => {
                    Am(mm.easing)
                  },
                  children: mm.label
                }, mm.label)
              }))
            }), (0, ym.jsx)(TD, {
              value: Jm,
              onChange: Am
            })]
          }), (0, ym.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, ym.jsx)(dX.f, {
              className: "ReplayViewerCompactButton",
              onClick: om,
              children: "Use current view"
            }), (0, ym.jsx)(dX.l, {
              className: "ReplayViewerCompactButton",
              onClick: Zm,
              children: "Apply"
            }), (0, ym.jsx)(dX.T, {
              className: "ReplayViewerCompactButton",
              onClick: km,
              children: "Delete"
            })]
          })]
        })
      })),
      UD = (0, Om.memo)((function(mm) {
        var xm, Qm, am;
        let {
          anchor: Xm,
          hasPlaybackMark: nm,
          onClose: Ym,
          onMark: cm,
          onZoom: Km,
          onCrop: em,
          onDeleteKeyframes: Fm,
          onClearMark: bm
        } = mm;
        const Vm = (0, Om.useRef)(null),
          Dm = sD(Vm, Xm.rect),
          um = dD(Xm.rect),
          Pm = {
            startTick: Xm.startTick,
            endTick: Xm.endTick
          },
          tm = Xm.endTick > Xm.startTick;
        return GD(Vm, Ym), (0, ym.jsx)(TX.e, {
          level: 3,
          ref: Vm,
          className: gm()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (xm = null === Dm || void 0 === Dm ? void 0 : Dm.placeBelow) && void 0 !== xm && xm,
            Positioned: null !== Dm
          }),
          style: {
            left: `${null!==(Qm=null===Dm||void 0===Dm?void 0:Dm.left)&&void 0!==Qm?Qm:um.left}px`,
            top: `${null!==(am=null===Dm||void 0===Dm?void 0:Dm.top)&&void 0!==am?am:um.top}px`
          },
          onPointerDown: mm => {
            mm.stopPropagation()
          },
          children: (0, ym.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, ym.jsx)(dX.l, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                cm(Pm)
              },
              disabled: !tm,
              children: (0, ym.jsx)("span", {
                children: " Play range "
              })
            }), (0, ym.jsx)(dX.f, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Km(Pm)
              },
              children: (0, ym.jsx)("span", {
                children: " Zoom "
              })
            }), (0, ym.jsx)(dX._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                em(Pm)
              },
              disabled: !tm,
              children: (0, ym.jsx)("span", {
                children: " Crop "
              })
            }), (0, ym.jsx)(dX._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Fm(Pm)
              },
              children: (0, ym.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), nm && (0, ym.jsx)(dX._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                bm()
              },
              children: (0, ym.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var ND = Qm(5911);

    function wD(mm) {
      mm.stopPropagation()
    }

    function ID(mm) {
      let {
        cluster: xm,
        Ly: Qm,
        onSeek: am
      } = mm;
      const [Xm] = xm.markers, Om = xm.markers.length, nm = xm.markers.every((mm => mm.tone === Xm.tone));
      return (0, ym.jsx)(jY.g, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, ym.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: xm.markers.map(((mm, xm) => (0, ym.jsxs)("div", {
            children: [(0, ym.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: (0, uD.l)(mm.Py, Qm)
            }), " ", mm.label]
          }, xm)))
        }),
        children: (0, ym.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": nm ? Xm.tone : "neutral",
          style: {
            left: `${xm.left}%`
          },
          onPointerDown: wD,
          onClick: () => {
            am(Xm.Py)
          },
          "aria-label": 1 === Om ? Xm.label : `${Om} moments, the first: ${Xm.label}`,
          children: 1 === Om ? (0, ym.jsx)(Nm.d, {
            name: Xm.icon
          }) : Om
        })
      })
    }
    const ED = (0, Om.memo)((function(mm) {
        let {
          moments: xm,
          viewStart: Qm,
          viewEnd: am,
          Ly: Xm,
          onSeekMoment: nm
        } = mm;
        const gm = (0, Om.useRef)(null),
          [Ym, cm] = (0, Om.useState)({
            track: 0,
            marker: 0
          });
        (0, Om.useEffect)((() => {
          const mm = gm.current,
            xm = () => {
              cm({
                track: mm.clientWidth,
                marker: parseFloat(getComputedStyle(mm).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            Qm = new ResizeObserver(xm);
          Qm.observe(mm), window.addEventListener("resize", xm);
          const am = window.matchMedia("(pointer: coarse)");
          return am.addEventListener("change", xm), () => {
            Qm.disconnect(), window.removeEventListener("resize", xm), am.removeEventListener("change", xm)
          }
        }), []);
        const Km = (0, Om.useMemo)((() => Ym.track > 0 ? function(mm, xm, Qm, am, Xm) {
          const Om = [];
          for (const nm of mm) {
            const mm = (0, uD.H)(nm.Py, xm, Qm),
              gm = Om[Om.length - 1];
            void 0 !== gm && (mm - gm.left) / 100 * am < Xm ? gm.markers.push(nm) : Om.push({
              left: mm,
              markers: [nm]
            })
          }
          return Om.flatMap((mm => {
            const am = mm.markers.filter((mm => mm.Py >= xm)),
              Xm = 0 === am.length ? -1 : (0, uD.H)(am[0].Py, xm, Qm);
            return Xm >= 0 && Xm <= 100 ? [{
              left: Xm,
              markers: am
            }] : []
          }))
        }(xm.markers, Qm, am, Ym.track, Ym.marker) : []), [xm.markers, am, Qm, Ym]);
        return (0, ym.jsx)("div", {
          ref: gm,
          className: "ReplayTimelineMoments",
          children: Km.map((mm => (0, ym.jsx)(ID, {
            cluster: mm,
            Ly: Xm,
            onSeek: nm
          }, mm.markers[0].Py)))
        })
      })),
      BD = (0, Om.memo)((function(mm) {
        let {
          moments: xm
        } = mm;
        return null === xm.followed ? null : (0, ym.jsx)(ND.d, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, ym.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: xm.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: xm.scope,
          onChange: xm.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      pD = (0, Om.memo)((function(mm) {
        var xm, Qm;
        let {
          maxTick: am,
          displayTick: Xm,
          Ly: nm,
          cameraKeyframes: Ym,
          playbackMark: cm,
          moments: Km,
          onSeek: em,
          onPause: Fm,
          onScrubTickChange: bm,
          onMoveCameraKeyframe: Vm,
          onUpdateCameraKeyframe: Dm,
          onDeleteCameraKeyframe: um,
          onUseCurrentCamera: Pm,
          onMarkRange: tm,
          onCropRange: Jm,
          onDeleteKeyframesInRange: Am,
          onClearMark: Zm,
          zoomLevel: km,
          onZoomLevelChange: om
        } = mm;
        const Sm = (0, Om.useRef)(null),
          Tm = (0, Om.useRef)(null),
          rm = (0, Om.useRef)(!1),
          dm = (0, Om.useRef)(!1),
          sm = (0, Om.useRef)(km),
          Gm = (0, Om.useRef)(null),
          fm = (0, Om.useRef)(null),
          hm = (0, Om.useRef)(null),
          Um = (0, Om.useRef)(null),
          [Nm, wm] = (0, Om.useState)(null),
          [Im, Em] = (0, Om.useState)(Xm),
          [Bm, pm] = (0, Om.useState)(null),
          [lm, Mm] = (0, Om.useState)(null),
          [im, Wm] = (0, Om.useState)(null),
          [jm, qm] = (0, Om.useState)(null),
          zm = (0, Om.useMemo)((() => Ym.map((mm => mm.Py))), [Ym]),
          Lm = null !== Nm && void 0 !== Nm ? Nm : Xm,
          {
            viewStart: Cm,
            viewEnd: Rm
          } = (0, Om.useMemo)((() => (0, uD.j)({
            maxTick: am,
            zoomLevel: km,
            centerTick: Im
          })), [am, km, Im]);
        (0, Om.useEffect)((() => {
          if (null !== Nm || null !== fm.current || null !== hm.current || null !== Um.current) return;
          if (rm.current) return void(rm.current = !1);
          if (dm.current) return void(dm.current = !1);
          const mm = sm.current !== km;
          sm.current = km, mm && Em(Xm)
        }), [km, Xm, Nm]);
        const Hm = (0, Om.useCallback)((mm => {
            let xm = (0, uD.f)(mm, am);
            return cm && (xm = Math.max(cm.inTick, Math.min(xm, cm.outTick))), xm
          }), [am, cm]),
          mx = (0, Om.useCallback)((mm => {
            var xm;
            const Qm = (0, uD.B)(mm, nm, cm, null !== (xm = null === Km || void 0 === Km ? void 0 : Km.gameMark) && void 0 !== xm ? xm : null);
            Qm.clearMark && Zm(), Qm.pastMark ? (Fm(), em(Qm.Py, {
              ignorePlaybackMark: !0
            })) : em(Qm.Py)
          }), [null === Km || void 0 === Km ? void 0 : Km.gameMark, Zm, Fm, em, cm, nm]),
          xx = (0, Om.useCallback)(((mm, xm) => {
            const Qm = Hm(mm);
            em(Qm), xm && Em(Qm)
          }), [Hm, em]),
          Qx = (0, Om.useCallback)(((mm, xm) => {
            const Qm = Hm(mm);
            wm(Qm), bm(Qm), xx(Qm, xm)
          }), [Hm, xx, bm]),
          ax = (0, Om.useCallback)((() => {
            wm((mm => (null !== mm && Em(mm), null))), bm(null)
          }), [bm]),
          Xx = (0, Om.useCallback)((() => {
            Wm(null), qm(null)
          }), []),
          Ox = (0, Om.useCallback)((mm => {
            const xm = Sm.current;
            if (!xm) return 0;
            const Qm = (0, uD.o)(mm, xm);
            return (0, uD.f)((0, uD.y)(Qm, Cm, Rm), am)
          }), [am, Rm, Cm]),
          nx = (0, Om.useCallback)((mm => {
            const xm = Tm.current;
            if (!xm) return 0;
            const Qm = (0, uD.o)(mm, xm);
            return (0, uD.f)((0, uD.y)(Qm, 0, am), am)
          }), [am]),
          gx = (0, Om.useMemo)((() => {
            if (!Bm) return [...zm];
            const mm = zm.filter((mm => mm !== Bm.fromTick));
            return mm.push(Bm.previewTick), mm.sort(((mm, xm) => mm - xm)), mm
          }), [zm, Bm]),
          Yx = (0, Om.useMemo)((() => {
            var mm;
            return lm && null !== (mm = Ym.find((mm => mm.Py === lm.Py))) && void 0 !== mm ? mm : null
          }), [Ym, lm]),
          vx = (0, Om.useMemo)((() => !!Yx && Ym.some((mm => mm.Py > Yx.Py))), [Ym, Yx]);
        (0, Om.useEffect)((() => {
          lm && !Yx && Mm(null)
        }), [lm, Yx]), (0, Om.useEffect)((() => {
          if (!jm) return () => {};
          const mm = mm => {
            "Escape" === mm.key && Xx()
          };
          return window.addEventListener("keydown", mm), () => {
            window.removeEventListener("keydown", mm)
          }
        }), [Xx, jm]);
        const cx = (0, Om.useCallback)(((mm, xm) => {
            Xx(), Fm(), em(mm, {
              ignorePlaybackMark: !0
            }), Mm({
              Py: mm,
              rect: xm.getBoundingClientRect()
            })
          }), [Xx, Fm, em]),
          Kx = (0, Om.useCallback)(((mm, xm) => Qm => {
            0 === Qm.button && (Qm.stopPropagation(), Mm(null), Xx(), Fm(), Gm.current = {
              fromTick: mm,
              startX: Qm.clientX,
              startY: Qm.clientY,
              didDrag: !1,
              track: xm
            }, pm({
              fromTick: mm,
              previewTick: mm,
              track: xm
            }), Qm.currentTarget.setPointerCapture(Qm.pointerId))
          }), [Xx, Fm]),
          yx = (0, Om.useCallback)((mm => {
            if (!Bm) return;
            mm.stopPropagation();
            const xm = Gm.current;
            if (xm && !xm.didDrag) {
              const Qm = mm.clientX - xm.startX,
                am = mm.clientY - xm.startY;
              Math.hypot(Qm, am) > uD.c && (xm.didDrag = !0, (0, ox.v)())
            }
            const Qm = "detail" === Bm.track ? Ox(mm.clientX) : nx(mm.clientX);
            Qm !== Bm.previewTick && pm({
              ...Bm,
              previewTick: Qm
            })
          }), [Bm, Ox, nx]),
          ex = (0, Om.useCallback)((mm => {
            if (!Bm) return;
            mm.stopPropagation();
            const xm = Gm.current,
              Qm = "detail" === Bm.track ? Ox(mm.clientX) : nx(mm.clientX);
            xm && !xm.didDrag ? cx(xm.fromTick, mm.currentTarget) : Qm !== Bm.fromTick && Vm(Bm.fromTick, Qm), pm(null), Gm.current = null, mm.currentTarget.releasePointerCapture(mm.pointerId)
          }), [Bm, Vm, cx, Ox, nx]),
          Fx = (0, Om.useCallback)((mm => {
            if (0 !== mm.button) return;
            Mm(null), Fm();
            const xm = Ox(mm.clientX);
            fm.current = {
              pointerId: mm.pointerId,
              startX: mm.clientX,
              startY: mm.clientY,
              startTick: xm,
              currentTick: xm,
              didSelect: !1
            }, Wm(null), qm(null), mm.currentTarget.setPointerCapture(mm.pointerId)
          }), [Fm, Ox]),
          bx = (0, Om.useCallback)((mm => {
            const xm = fm.current;
            if (!xm || xm.pointerId !== mm.pointerId) return;
            const Qm = Ox(mm.clientX);
            if (xm.currentTick = Qm, !xm.didSelect) {
              const Qm = mm.clientX - xm.startX,
                am = mm.clientY - xm.startY;
              if (Math.hypot(Qm, am) <= uD.c) return;
              xm.didSelect = !0
            }
            const am = Math.min(xm.startTick, Qm),
              Xm = Math.max(xm.startTick, Qm);
            Wm({
              startTick: am,
              endTick: Xm
            })
          }), [Ox]),
          Vx = (0, Om.useCallback)((mm => {
            const xm = fm.current;
            if (!xm || xm.pointerId !== mm.pointerId) return;
            if (fm.current = null, mm.currentTarget.releasePointerCapture(mm.pointerId), !xm.didSelect) return Xx(), void xx(xm.startTick, !0);
            const Qm = Ox(mm.clientX),
              am = Math.min(xm.startTick, Qm),
              Xm = Math.max(xm.startTick, Qm),
              Om = {
                startTick: am,
                endTick: Xm
              };
            Wm(Om);
            const nm = Sm.current;
            if (!nm) return;
            const gm = nm.getBoundingClientRect(),
              Ym = (0, uD.H)(am, Cm, Rm) / 100,
              cm = (0, uD.H)(Xm, Cm, Rm) / 100,
              Km = gm.left + Ym * gm.width,
              ym = gm.left + cm * gm.width;
            qm({
              ...Om,
              rect: new DOMRect(Km, gm.top, Math.max(ym - Km, 1), gm.height)
            })
          }), [Xx, xx, Ox, Rm, Cm]),
          Dx = (0, Om.useCallback)((mm => xm => {
            if (0 !== xm.button) return;
            xm.stopPropagation(), Mm(null), Xx(), Fm(), hm.current = {
              pointerId: xm.pointerId,
              track: mm
            }, xm.currentTarget.setPointerCapture(xm.pointerId);
            const Qm = "detail" === mm ? Ox(xm.clientX) : nx(xm.clientX);
            Qx(Qm, !1)
          }), [Xx, Fm, Qx, Ox, nx]),
          ux = (0, Om.useCallback)((mm => {
            const xm = hm.current;
            if (!xm || xm.pointerId !== mm.pointerId) return;
            mm.stopPropagation();
            const Qm = "detail" === xm.track ? Ox(mm.clientX) : nx(mm.clientX);
            Qx(Qm, !1)
          }), [Qx, Ox, nx]),
          Px = (0, Om.useCallback)((mm => {
            const xm = hm.current;
            xm && xm.pointerId === mm.pointerId && (mm.stopPropagation(), hm.current = null, mm.currentTarget.releasePointerCapture(mm.pointerId), ax())
          }), [ax]),
          tx = (0, Om.useCallback)((mm => {
            0 === mm.button && (Xx(), Fm(), Um.current = {
              pointerId: mm.pointerId
            }, mm.currentTarget.setPointerCapture(mm.pointerId), Qx(nx(mm.clientX), !0))
          }), [Xx, Fm, Qx, nx]),
          Jx = (0, Om.useCallback)((mm => {
            const xm = Um.current;
            xm && xm.pointerId === mm.pointerId && Qx(nx(mm.clientX), !0)
          }), [Qx, nx]),
          Ax = (0, Om.useCallback)((mm => {
            const xm = Um.current;
            xm && xm.pointerId === mm.pointerId && (Um.current = null, mm.currentTarget.releasePointerCapture(mm.pointerId), ax())
          }), [ax]),
          Zx = (0, Om.useCallback)((mm => {
            const xm = Math.max(1, mm.endTick - mm.startTick + 1),
              Qm = am + 1,
              Xm = Qm / xm,
              Om = Math.max(1, Math.ceil(Qm / Xm)),
              nm = mm.startTick + Math.floor((Om - 1) / 2);
            dm.current = !0, sm.current = Xm, Em((0, uD.f)(nm, am)), om(Xm), Xx()
          }), [Xx, am, om]),
          kx = (0, Om.useCallback)((mm => {
            tm(mm), Xx()
          }), [Xx, tm]),
          Sx = (0, Om.useCallback)((mm => {
            Jm(mm), Xx()
          }), [Xx, Jm]),
          Tx = (0, Om.useCallback)((mm => {
            Am(mm), Xx()
          }), [Xx, Am]),
          rx = (0, Om.useCallback)((() => {
            Zm(), Xx()
          }), [Xx, Zm]);
        (0, Om.useEffect)((() => {
          const mm = Sm.current;
          if (!mm) return () => {};
          const xm = xm => {
            xm.preventDefault();
            const Qm = (0, uD.o)(xm.clientX, mm),
              Xm = (0, uD.f)((0, uD.y)(Qm, Cm, Rm), am),
              Om = xm.deltaY < 0 ? "in" : "out",
              nm = (0, uD.F)(km, Om);
            nm !== km && (rm.current = !0, Em(Xm), om(nm))
          };
          return mm.addEventListener("wheel", xm, {
            passive: !1
          }), () => {
            mm.removeEventListener("wheel", xm)
          }
        }), [am, om, Rm, Cm, km]);
        const dx = (0, uD.H)(Lm, Cm, Rm),
          sx = (0, uD.v)(Lm, am),
          Gx = (0, uD.v)(Cm, am),
          fx = am > 0 ? (0, uD.v)(Rm, am) : 100,
          hx = null !== cm,
          Ux = null !== (xm = null === cm || void 0 === cm ? void 0 : cm.inTick) && void 0 !== xm ? xm : 0,
          Nx = null !== (Qm = null === cm || void 0 === cm ? void 0 : cm.outTick) && void 0 !== Qm ? Qm : am,
          wx = (0, uD.v)(Ux, am),
          Ix = Math.max((0, uD.v)(Nx, am) - wx, 0),
          Ex = (0, uD.H)(Math.max(Ux, Cm), Cm, Rm),
          Bx = (0, uD.H)(Math.min(Nx, Rm), Cm, Rm),
          px = Math.max(Bx - Ex, 0),
          lx = hx && Nx >= Cm && Ux <= Rm,
          Mx = (0, uD.H)(Ux, Cm, Rm),
          ix = (0, uD.H)(Nx, Cm, Rm),
          Wx = hx && Ux >= Cm && Ux <= Rm,
          jx = hx && Nx >= Cm && Nx <= Rm,
          qx = (0, uD.v)(Ux, am),
          zx = (0, uD.v)(Nx, am),
          Lx = null !== im && void 0 !== im ? im : jm ? {
            startTick: jm.startTick,
            endTick: jm.endTick
          } : null,
          Cx = Lx ? (0, uD.H)(Math.max(Lx.startTick, Cm), Cm, Rm) : 0,
          Rx = Lx ? (0, uD.H)(Math.min(Lx.endTick, Rm), Cm, Rm) : 0,
          Hx = Math.max(Rx - Cx, 0),
          mQ = null !== Lx && Lx.endTick >= Cm && Lx.startTick <= Rm,
          xQ = (0, Om.useMemo)((() => (0, uD.r)(0, am, nm)), [am, nm]),
          QQ = (0, Om.useMemo)((() => (0, uD.r)(Cm, Rm, nm)), [Cm, Rm, nm]),
          aQ = (0, Om.useMemo)((() => gx.filter((mm => mm >= Cm && mm <= Rm))), [gx, Rm, Cm]),
          XQ = (0, Om.useCallback)(((mm, xm, Qm) => {
            const Xm = "detail" === xm ? (0, uD.H)(mm, Cm, Rm) : (0, uD.v)(mm, am),
              Om = null !== Bm && Qm === Bm.fromTick,
              nm = null !== lm && lm.Py === Qm;
            return (0, ym.jsx)("button", {
              type: "button",
              className: gm()("ReplayTimelineCameraKeyframeMarker", "detail" === xm ? "Detail" : "Overview", {
                Dragging: Om,
                Selected: nm
              }),
              style: {
                left: `${Xm}%`
              },
              onPointerDown: Kx(Qm, xm),
              onPointerMove: yx,
              onPointerUp: ex,
              onPointerCancel: ex,
              "aria-label": `Camera keyframe at tick ${Qm}`
            }, `cam-${xm}-${Qm}`)
          }), [Kx, lm, ex, Bm, am, yx, Rm, Cm]),
          OQ = (0, Om.useCallback)((mm => Bm && mm === Bm.previewTick ? Bm.fromTick : mm), [Bm]);
        return am <= 0 ? null : (0, ym.jsxs)("div", {
          className: "ReplayTimeline",
          children: [lm && Yx && (0, Vy.createPortal)((0, ym.jsx)(hD, {
            keyframe: Yx,
            anchor: lm,
            hasOutgoingSegment: vx,
            onClose: () => {
              Mm(null)
            },
            onApply: Dm,
            onDelete: um,
            onUseCurrentCamera: Pm
          }), (0, QF.g)()), jm && (0, Vy.createPortal)((0, ym.jsx)(UD, {
            anchor: jm,
            hasPlaybackMark: hx,
            onClose: Xx,
            onMark: kx,
            onZoom: Zx,
            onCrop: Sx,
            onDeleteKeyframes: Tx,
            onClearMark: rx
          }), (0, QF.g)()), (0, ym.jsxs)("div", {
            className: gm()("ReplayTimelineOverviewSection", {
              Hidden: km <= 1
            }),
            children: [(0, ym.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, ym.jsxs)("div", {
              ref: Tm,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: tx,
              onPointerMove: Jx,
              onPointerUp: Ax,
              onPointerCancel: Ax,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": am,
              "aria-valuenow": Lm,
              tabIndex: 0,
              children: [xQ.map((mm => {
                const xm = (0, uD.v)(mm, am);
                return (0, ym.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${xm}%`
                  }
                }, mm)
              })), hx && (0, ym.jsxs)(ym.Fragment, {
                children: [(0, ym.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${wx}%`,
                    width: `${Ix}%`
                  }
                }), (0, ym.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${qx}%`
                  },
                  "aria-hidden": !0
                }), (0, ym.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${zx}%`
                  },
                  "aria-hidden": !0
                })]
              }), gx.map((mm => XQ(mm, "overview", OQ(mm)))), (0, ym.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${Gx}%`,
                  width: `${Math.max(fx-Gx,.5)}%`
                }
              }), (0, ym.jsx)("button", {
                type: "button",
                className: gm()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== Nm
                }),
                "data-click-sound": "off",
                style: {
                  left: `${sx}%`
                },
                onPointerDown: Dx("overview"),
                onPointerMove: ux,
                onPointerUp: Px,
                onPointerCancel: Px,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, ym.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, ym.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, ym.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), Km && (0, ym.jsx)(BD, {
                moments: Km
              }), (0, ym.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [(0, uD.l)(Cm, nm), " \u2013 ", (0, uD.l)(Rm, nm), km > 1 && (0, ym.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: (0, uD.m)(km)
                })]
              })]
            }), (0, ym.jsxs)("div", {
              ref: Sm,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: Fx,
              onPointerMove: bx,
              onPointerUp: Vx,
              onPointerCancel: Vx,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": Cm,
              "aria-valuemax": Rm,
              "aria-valuenow": Lm,
              tabIndex: 0,
              children: [QQ.map((mm => {
                const xm = (0, uD.H)(mm, Cm, Rm);
                return (0, ym.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${xm}%`
                  }
                }, mm)
              })), lx && (0, ym.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${Ex}%`,
                  width: `${px}%`
                }
              }), Wx && (0, ym.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${Mx}%`
                },
                "aria-label": `Play range start at tick ${Ux}`
              }), jx && (0, ym.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${ix}%`
                },
                "aria-label": `Play range end at tick ${Nx}`
              }), mQ && Lx && (0, ym.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${Cx}%`,
                  width: `${Hx}%`
                }
              }), Km && (0, ym.jsx)(ED, {
                moments: Km,
                viewStart: Cm,
                viewEnd: Rm,
                Ly: nm,
                onSeekMoment: mx
              }), aQ.map((mm => XQ(mm, "detail", OQ(mm)))), (0, ym.jsx)("button", {
                type: "button",
                className: gm()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== Nm
                }),
                "data-click-sound": "off",
                style: {
                  left: `${dx}%`
                },
                onPointerDown: Dx("detail"),
                onPointerMove: ux,
                onPointerUp: Px,
                onPointerCancel: Px,
                "aria-label": "Scrub playhead"
              })]
            }), (0, ym.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, ym.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var lD = Qm(10874);
    const MD = (0, Om.memo)((function(mm) {
      let {
        enabled: xm
      } = mm;
      const Qm = (0, Om.useRef)(!1),
        am = (0, Om.useRef)(null),
        [Xm, nm] = (0, Om.useState)(!1),
        Ym = (0, Om.useCallback)((mm => {
          xm && 0 === mm.button && (Qm.current = !0, nm(!0), am.current = {
            x: mm.clientX,
            y: mm.clientY
          }, mm.currentTarget.setPointerCapture(mm.pointerId))
        }), [xm]),
        cm = (0, Om.useCallback)((mm => {
          if (!xm || !Qm.current || !am.current) return;
          const Xm = mm.clientX - am.current.x,
            Om = mm.clientY - am.current.y;
          am.current = {
            x: mm.clientX,
            y: mm.clientY
          }, bm.gameBridge.send("dragReplayCamera", {
            dx: Xm,
            dy: Om
          })
        }), [xm]),
        Km = (0, Om.useCallback)((mm => {
          Qm.current && (Qm.current = !1, nm(!1), am.current = null, mm.currentTarget.releasePointerCapture(mm.pointerId))
        }), []);
      return xm ? (0, ym.jsx)("div", {
        className: gm()("ReplayViewerCameraDragSurface", {
          Dragging: Xm
        }),
        onPointerDown: Ym,
        onPointerMove: cm,
        onPointerUp: Km,
        onPointerCancel: Km,
        "aria-hidden": !0
      }) : null
    }));
    var iD = Qm(7265),
      WD = Qm(7256),
      jD = Qm(7469);
    const qD = (0, Om.memo)((function(mm) {
        var xm, Qm, am;
        let {
          anchorRect: Xm,
          anchorRef: nm,
          onClose: Ym
        } = mm;
        const Km = (0, Om.useRef)(null),
          em = sD(Km, Xm),
          [Fm, bm] = (0, Om.useState)(WD.d),
          Vm = (0, Om.useMemo)((() => Object.values(Fm).every((mm => mm))), [Fm]);
        (0, cm.d)("replayViewer|uiVisibilityChanged", (() => {
          bm((0, WD.d)())
        })), GD(Km, Ym, nm);
        const Dm = (0, Om.useCallback)(((mm, xm) => {
            (0, WD.i)(mm, xm), bm((0, WD.d)())
          }), []),
          um = (0, Om.useCallback)((mm => {
            for (const {
                group: xm
              }
              of iD.d)(0, WD.i)(xm, mm);
            bm((0, WD.d)())
          }), []),
          Pm = dD(Xm);
        return (0, Vy.createPortal)((0, ym.jsxs)(TX.e, {
          level: 3,
          ref: Km,
          className: gm()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (xm = null === em || void 0 === em ? void 0 : em.placeBelow) && void 0 !== xm && xm,
            Positioned: null !== em
          }),
          style: {
            left: `${null!==(Qm=null===em||void 0===em?void 0:em.left)&&void 0!==Qm?Qm:Pm.left}px`,
            top: `${null!==(am=null===em||void 0===em?void 0:em.top)&&void 0!==am?am:Pm.top}px`
          },
          onPointerDown: mm => {
            mm.stopPropagation()
          },
          children: [(0, ym.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, ym.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, ym.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, ym.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, ym.jsx)(jD.c, {
                checked: Vm,
                onChange: mm => {
                  um(mm.target.checked)
                }
              }), (0, ym.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), iD.d.map((mm => {
              let {
                group: xm,
                label: Qm
              } = mm;
              return (0, ym.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, ym.jsx)(jD.c, {
                  checked: Fm[xm],
                  onChange: mm => {
                    Dm(xm, mm.target.checked)
                  }
                }), (0, ym.jsx)("span", {
                  children: Qm
                })]
              }, xm)
            }))]
          })]
        }), (0, QF.g)())
      })),
      zD = (0, Om.memo)((function(mm) {
        let {
          disabled: xm
        } = mm;
        const Qm = (0, Om.useRef)(null),
          [am, Xm] = (0, Om.useState)(!1),
          [nm, gm] = (0, Om.useState)(null),
          Ym = (0, Om.useCallback)((() => {
            Qm.current && (gm(Qm.current.getBoundingClientRect()), Xm((mm => !mm)))
          }), []),
          cm = (0, Om.useCallback)((() => {
            Xm(!1)
          }), []);
        return (0, ym.jsxs)(ym.Fragment, {
          children: [(0, ym.jsx)("div", {
            ref: Qm,
            children: (0, ym.jsx)(dX.f, {
              className: "ReplayViewerActionButton",
              onClick: Ym,
              disabled: xm,
              children: (0, ym.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), am && nm && (0, ym.jsx)(qD, {
            anchorRect: nm,
            anchorRef: Qm,
            onClose: cm
          })]
        })
      })),
      LD = ["freeCamUp", "freeCamDown"];

    function CD(mm, xm) {
      bm.gameBridge.send("holdReplayFreecamVertical", {
        action: mm,
        held: xm
      })
    }
    const RD = (0, Om.memo)((function() {
      (0, Om.useEffect)((() => () => {
        ! function() {
          bm.gameBridge.send("moveReplayFreecam", null);
          for (const mm of LD) CD(mm, !1)
        }()
      }), []);
      const mm = (0, Om.useCallback)((mm => {
          bm.gameBridge.send("moveReplayFreecam", mm)
        }), []),
        xm = (0, Om.useCallback)((mm => ({
          onTouchStart: xm => {
            xm.preventDefault(), xm.stopPropagation(), CD(mm, !0)
          },
          onTouchEnd: xm => {
            xm.preventDefault(), xm.stopPropagation(), CD(mm, !1)
          },
          onTouchCancel: xm => {
            xm.preventDefault(), xm.stopPropagation(), CD(mm, !1)
          }
        })), []);
      return (0, ym.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, ym.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, ym.jsx)(ta, {
            onMove: mm,
            mode: "pinned"
          })
        }), (0, ym.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, ym.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam up",
            ...xm("freeCamUp"),
            children: (0, ym.jsx)(Nm.d, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, ym.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam down",
            ...xm("freeCamDown"),
            children: (0, ym.jsx)(Nm.d, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var HD = Qm(6744),
      mu = Qm(39965),
      xu = Qm(10855),
      Qu = Qm(10902),
      au = Qm(10917),
      Xu = Qm(42671);
    const Ou = [];
    let nu = !1;
    const gu = (0, Om.memo)((function() {
        const mm = (0, sx.j)(),
          {
            gameState: xm
          } = (0, tm.s)(["gameState"]),
          Qm = "inGame" === xm;
        return (0, qm.c)("replayViewerRequested", (mm => {
          (0, sx.h)("toggle" === mm ? !(0, sx.e)() : "open" === mm)
        })), (0, Om.useEffect)((() => {
          if (!Qm) return;
          const mm = (0, DD.p)(),
            xm = null !== mm || (0, VD.d)(),
            am = xm && !nu;
          nu = !0, xm && sx.g.set(!0), am && (0, Xu.h)(), (0, VD.l)().then((async xm => {
            null !== xm ? await (0, xu.e)(xm) : null !== mm && await (0, xu.i)(mm.key, mm.start)
          })).catch((mm => {
            (0, sx.h)(!0), (0, mu.d)(mm)
          })).finally((() => {
            xm && (am && (0, xu.d)() && (0, Xu.l)(), sx.g.set(!1))
          }))
        }), [Qm]), mm ? (0, ym.jsx)(Yu, {}) : null
      })),
      Yu = (0, Om.memo)((function() {
        var mm, xm, Qm, am, Xm, nm, Ym, cm, Km, em, Fm, Vm, Dm, um;
        const Pm = Om.useRef(null),
          [Jm, Am] = (0, Om.useState)(1),
          [km, om] = (0, Om.useState)(null),
          [Sm, Tm] = (0, Om.useState)(!1),
          {
            isTouchScreen: rm
          } = (0, tm.s)(["isTouchScreen"]),
          dm = (0, qm.k)("replay"),
          sm = (0, qm.k)("replayEdits"),
          Gm = null !== dm,
          fm = null !== (mm = null === dm || void 0 === dm ? void 0 : dm.Py) && void 0 !== mm ? mm : 0,
          hm = null !== (xm = null === dm || void 0 === dm ? void 0 : dm.totalTicks) && void 0 !== xm ? xm : 0,
          Um = Math.max(0, hm - 1),
          wm = null !== (Qm = null === dm || void 0 === dm ? void 0 : dm.playing) && void 0 !== Qm && Qm,
          Im = null !== (am = null === dm || void 0 === dm ? void 0 : dm.speed) && void 0 !== am ? am : 1,
          Em = null !== (Xm = null === dm || void 0 === dm ? void 0 : dm.Ly) && void 0 !== Xm ? Xm : 20,
          Bm = null !== km && void 0 !== km ? km : fm,
          pm = null !== (nm = null === dm || void 0 === dm ? void 0 : dm.freecam) && void 0 !== nm && nm,
          lm = null !== (Ym = null === dm || void 0 === dm ? void 0 : dm.cameraMode) && void 0 !== Ym ? Ym : "recording",
          Mm = null !== (cm = null === sm || void 0 === sm ? void 0 : sm.cameraKeyframes) && void 0 !== cm ? cm : Ou,
          im = null !== (Km = null === sm || void 0 === sm ? void 0 : sm.playbackMark) && void 0 !== Km ? Km : null,
          Wm = (0, lD.f)(null !== (em = null === dm || void 0 === dm ? void 0 : dm.id) && void 0 !== em ? em : null, im),
          jm = Gm && (0, lD.b)() && (0, uD.u)(im, null !== (Fm = null === Wm || void 0 === Wm ? void 0 : Wm.gameMark) && void 0 !== Fm ? Fm : null),
          {
            t: zm
          } = (0, Zm.A)(),
          Lm = null !== (Vm = null === sm || void 0 === sm ? void 0 : sm.fileName) && void 0 !== Vm ? Vm : null,
          Cm = null !== (Dm = null === sm || void 0 === sm ? void 0 : sm.unsavedChanges) && void 0 !== Dm && Dm,
          Rm = null !== (um = null === sm || void 0 === sm ? void 0 : sm.suggestSaveAs) && void 0 !== um && um,
          Hm = (0, qm.k)("replayVideoExporting"),
          mx = !Hm && Gm && ("freecam" === lm || ("recording" === lm || "keyframe" === lm) && !wm),
          xx = rm && Gm && "freecam" === lm && !Hm && !Sm;
        (0, OQ.e)(!0, !0, "ReplayViewerOverlay"), (0, Om.useEffect)((() => {
          bm.gameBridge.send("syncReplayCameraMode", null)
        }), [pm]);
        const Qx = (0, Om.useCallback)(((mm, xm) => {
            bm.gameBridge.send("seekReplay", {
              Py: mm,
              ignorePlaybackMark: null === xm || void 0 === xm ? void 0 : xm.ignorePlaybackMark
            })
          }), []),
          ax = (0, Om.useCallback)((() => {
            bm.gameBridge.send("setReplayPlaying", !1)
          }), []),
          Xx = (0, Om.useCallback)(((mm, xm) => {
            bm.gameBridge.send("moveReplayCameraKeyframe", {
              from: mm,
              to: xm
            })
          }), []),
          Ox = (0, Om.useCallback)((mm => {
            bm.gameBridge.send("setReplayCameraKeyframe", mm)
          }), []),
          nx = (0, Om.useCallback)((mm => {
            bm.gameBridge.send("deleteReplayCameraKeyframes", {
              start: mm,
              end: mm
            })
          }), []),
          gx = (0, Om.useCallback)((mm => {
            bm.gameBridge.send("deleteReplayCameraKeyframes", {
              start: mm.startTick,
              end: mm.endTick
            })
          }), []),
          Yx = (0, Om.useCallback)((() => bm.gameBridge.lookup("replayCamera", null)), []),
          vx = (0, Om.useCallback)((mm => {
            om(mm)
          }), []),
          cx = (0, Om.useCallback)((mm => {
            bm.gameBridge.send("setReplayPlaybackMark", {
              inTick: mm.startTick,
              outTick: mm.endTick
            })
          }), []),
          Kx = (0, Om.useCallback)((() => {
            bm.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          yx = (0, Om.useCallback)((mm => {
            const xm = bm.gameBridge.latest("replay");
            if (null === xm || mm.endTick <= mm.startTick) return;
            const Qm = mm.startTick,
              am = mm.endTick;
            wa.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((mm => {
              var Xm;
              if (!0 !== mm) return;
              if ((null === (Xm = bm.gameBridge.latest("replay")) || void 0 === Xm ? void 0 : Xm.id) !== xm.id) return;
              bm.gameBridge.send("cropReplay", {
                start: Qm,
                end: am
              }) && ((0, lD.c)(xm.id, Qm, am), om(null), Am(1))
            }))
          }), []),
          ex = (0, Om.useCallback)(((mm, xm) => {
            Am(1), om(null), (0, lD.d)(mm, xm).catch(mu.d)
          }), []),
          Fx = (0, Om.useCallback)(((mm, xm) => {
            (0, Qu.e)().then((Qm => {
              Qm && ex(mm, xm)
            }))
          }), [ex]),
          bx = (0, Om.useCallback)((mm => {
            var xm;
            const Qm = null === (xm = mm.target.files) || void 0 === xm ? void 0 : xm[0];
            if (mm.target.value = "", !Qm) return;
            const am = new FileReader;
            am.onload = () => {
              Fx(new Uint8Array(am.result), {
                fileName: Qm.name
              })
            }, am.onerror = () => {
              (0, mu.d)(am.error)
            }, am.readAsArrayBuffer(Qm)
          }), [Fx]),
          Vx = (0, Om.useCallback)((() => {
            const mm = () => {
              null !== Pm.current && (0, HD.i)(Pm.current)
            };
            vD() ? async function() {
              try {
                const [mm] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [YD]
                }), xm = await mm.getFile();
                return {
                  handle: mm,
                  bytes: new Uint8Array(await xm.arrayBuffer())
                }
              } catch (mm) {
                if (cD(mm)) return null;
                throw mm
              }
            }().then((mm => {
              mm && Fx(mm.bytes, {
                fileHandle: mm.handle
              })
            })).catch((xm => {
              console.error(xm), wa.NotificationProvider.showPromptPopup({
                title: mu.b,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((xm => {
                !0 === xm && mm()
              }))
            })): mm()
          }), [Fx]),
          Dx = (0, Om.useCallback)((async function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let xm;
            try {
              xm = await bD(mm, {
                files: (0, dF.d)(),
                pickerSupported: vD,
                chooseFile: KD,
                write: yD,
                downloadSupported: GF.j,
                download: GF.n,
                onFallback: console.error
              })
            } catch (Qm) {
              return void(0, mu.g)("Failed to save recording", Qm)
            }
            "written" !== xm && "downloaded" !== xm || (() => {
              const mm = wa.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                mm.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          ux = (0, Om.useCallback)((mm => {
            bm.gameBridge.send("replayAction", mm)
          }), []),
          Px = (0, Om.useCallback)((mm => {
            Am((xm => (0, uD.F)(xm, mm)))
          }), []),
          tx = (0, Om.useCallback)((mm => {
            if (!bm.gameBridge.latest("replayVideoExporting")) switch (mm) {
              case "replayLoad":
                Vx();
                break;
              case "replaySave":
                Dx(!1);
                break;
              case "replaySaveAs":
                Dx(!0);
                break;
              case "replayTimelineZoomIn":
                Px("in");
                break;
              case "replayTimelineZoomOut":
                Px("out")
            }
          }), [Vx, Dx, Px]);
        (0, qm.c)("replayUiActionRequested", tx);
        const Jx = (0, Om.useCallback)((mm => {
            bm.gameBridge.send("setReplayCameraMode", mm)
          }), []),
          Ax = Gm ? dX.f : dX.l,
          Zx = Cm && !Rm ? dX.l : dX.f,
          kx = Cm && Rm ? dX.l : dX.f;
        return (0, ym.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, ym.jsx)(MD, {
            enabled: mx
          }), xx && (0, ym.jsx)(RD, {}), (0, ym.jsx)("input", {
            ref: Pm,
            type: "file",
            accept: GF.c,
            className: "ReplayViewerFileInput",
            onChange: bx
          }), (0, ym.jsxs)("div", {
            className: gm()("ReplayViewerBar", {
              Collapsed: Sm
            }),
            children: [jm && (0, ym.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, ym.jsx)(Nm.d, {
                name: "trophy"
              }), " ", zm("matchHistory:potgWatching")]
            }), (0, ym.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                Sm ? Tm(!1) : Gm ? Tm(!0) : (0, sx.c)()
              },
              "aria-expanded": !Sm,
              "aria-label": Sm ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, ym.jsx)(Nm.d, {
                name: Sm ? "angle-up" : "angle-down"
              })
            }), !Sm && (0, ym.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [Gm && hm > 0 && (0, ym.jsx)(pD, {
                maxTick: Um,
                displayTick: Bm,
                Ly: Em,
                cameraKeyframes: Mm,
                playbackMark: im,
                moments: Wm,
                onSeek: Qx,
                onPause: ax,
                onScrubTickChange: vx,
                onMoveCameraKeyframe: Xx,
                onUpdateCameraKeyframe: Ox,
                onDeleteCameraKeyframe: nx,
                onUseCurrentCamera: Yx,
                onMarkRange: cx,
                onCropRange: yx,
                onDeleteKeyframesInRange: gx,
                onClearMark: Kx,
                zoomLevel: Jm,
                onZoomLevelChange: Am
              }, Um), (0, ym.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, ym.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, ym.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [Gm && (0, ym.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== Lm && void 0 !== Lm ? Lm : "Unsaved recording", Cm ? " *" : ""]
                    }), (0, ym.jsxs)(Ax, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        tx("replayLoad")
                      },
                      children: [(0, ym.jsx)(je.d, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, ym.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, ym.jsxs)(dX.f, {
                      className: "ReplayViewerActionButton",
                      onClick: sx.c,
                      children: [(0, ym.jsx)(je.d, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, ym.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, ym.jsxs)(Zx, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        tx("replaySave")
                      },
                      disabled: !Gm,
                      children: [(0, ym.jsx)(je.d, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, ym.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, ym.jsxs)(dX.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        bm.gameBridge.send("leaveGame", {
                          reloadPath: (0, au.f)()
                        })
                      },
                      disabled: !Gm,
                      children: [(0, ym.jsx)(je.d, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, ym.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, ym.jsxs)(kx, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        tx("replaySaveAs")
                      },
                      disabled: !Gm,
                      children: [(0, ym.jsx)(je.d, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, ym.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, ym.jsxs)(dX.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        bm.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !Gm || 0 === hm || Hm,
                      children: [(0, ym.jsx)(je.d, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, ym.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, ym.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, ym.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, ym.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, ym.jsx)(je.d, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, ym.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, ym.jsx)(jY.g, {
                        tooltipInner: (0, ym.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, ym.jsxs)(dX._, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === lm,
                          onClick: () => {
                            Jx("recording")
                          },
                          disabled: !Gm,
                          children: ["Recorded ", (0, ym.jsx)(Nm.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, ym.jsx)(jY.g, {
                        tooltipInner: (0, ym.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, ym.jsxs)(dX._, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === lm,
                          onClick: () => {
                            Jx("freecam")
                          },
                          disabled: !Gm,
                          children: ["Free ", (0, ym.jsx)(Nm.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, ym.jsx)(jY.g, {
                        tooltipInner: (0, ym.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, ym.jsxs)(dX._, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === lm,
                          onClick: () => {
                            Jx("keyframe")
                          },
                          disabled: !Gm,
                          children: ["Preview ", (0, ym.jsx)(Nm.d, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, ym.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, ym.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, ym.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, ym.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: (0, uD.l)(Bm, Em)
                      }), (0, ym.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, ym.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: (0, uD.l)(Um, Em)
                      })]
                    }), (0, ym.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", Bm, " / ", Um]
                    })]
                  }), (0, ym.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, ym.jsxs)(dX.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        ux("replaySkipBack")
                      },
                      disabled: !Gm,
                      children: [(0, ym.jsxs)("span", {
                        children: [" ", (0, ym.jsx)(Nm.d, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, ym.jsx)(je.d, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, ym.jsxs)(dX.l, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        bm.gameBridge.send("setReplayPlaying", !wm)
                      },
                      disabled: !Gm,
                      children: [(0, ym.jsxs)("span", {
                        children: [" ", wm ? (0, ym.jsx)(Nm.d, {
                          name: "pause"
                        }) : (0, ym.jsx)(Nm.d, {
                          name: "play"
                        }), " "]
                      }), (0, ym.jsx)(je.d, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, ym.jsxs)(dX.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        ux("replaySkipForward")
                      },
                      disabled: !Gm,
                      children: [(0, ym.jsxs)("span", {
                        children: [" ", (0, ym.jsx)(Nm.d, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, ym.jsx)(je.d, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, ym.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, ym.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, ym.jsxs)(dX.l, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        ux("replayRecordKeyframe")
                      },
                      disabled: !Gm,
                      children: [(0, ym.jsx)(je.d, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, ym.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, ym.jsx)(zD, {
                      disabled: !Gm
                    }), im && (0, ym.jsx)(dX._, {
                      className: "ReplayViewerActionButton",
                      onClick: Kx,
                      disabled: !Gm,
                      children: (0, ym.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, ym.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, ym.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, ym.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, ym.jsx)(dX.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          ux("replaySpeedDown")
                        },
                        disabled: !Gm || (0, sF.h)(Im),
                        children: (0, ym.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, ym.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [Im, "\xd7"]
                      }), (0, ym.jsx)(dX.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          ux("replaySpeedUp")
                        },
                        disabled: !Gm || (0, sF.d)(Im),
                        children: (0, ym.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, ym.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, ym.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, ym.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, ym.jsxs)(dX.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          tx("replayTimelineZoomOut")
                        },
                        disabled: !Gm || Jm <= uD.e[0],
                        children: [(0, ym.jsx)("span", {
                          children: " \u2212 "
                        }), (0, ym.jsx)(je.d, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, ym.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: (0, uD.m)(Jm)
                      }), (0, ym.jsxs)(dX.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          tx("replayTimelineZoomIn")
                        },
                        disabled: !Gm || Jm >= uD.e[uD.e.length - 1],
                        children: [(0, ym.jsx)("span", {
                          children: " + "
                        }), (0, ym.jsx)(je.d, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, ym.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !Gm && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var vu = Qm(7248),
      cu = Qm(39699),
      Ku = Qm(13519);
    const yu = new Set(Object.values(Wm.t));

    function eu(mm) {
      bm.gameBridge.send("pressCustomButton", {
        id: mm,
        down: !0
      }), bm.gameBridge.send("pressCustomButton", {
        id: mm,
        down: !1
      })
    }
    var Fu = Qm(13507);
    const bu = (0, Om.memo)((function() {
      var mm, xm, Qm;
      const am = (0, Jm.j)("customButtons");
      (0, Om.useEffect)((() => am ? (bm.gameBridge.send("bindCustomButtonKeys", am.filter(Ku.f).map((mm => {
        let {
          id: xm,
          keycode: Qm
        } = mm;
        return {
          id: xm,
          keycode: Qm
        }
      }))), () => {
        bm.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [am]);
      const Xm = (0, Mm.h)(),
        nm = null !== (mm = null === am || void 0 === am ? void 0 : am.filter((mm => {
          return (0, Ku.f)(mm) && !(Xm && (xm = mm.id, yu.has(xm)));
          var xm
        }))) && void 0 !== mm ? mm : [],
        gm = (0, Fu.h)(),
        Ym = null !== (xm = null === (Qm = (0, KQ.b)()) || void 0 === Qm ? void 0 : Qm.hideButtonHints) && void 0 !== xm && xm,
        cm = "customButton" !== (null === gm || void 0 === gm ? void 0 : gm.kind) || Ym ? null : gm.id,
        Km = nm.length > 0,
        em = (0, Om.useRef)(null);
      return (0, Om.useLayoutEffect)((() => {
        if (!Km) return () => {};
        const mm = em.current,
          xm = mm.closest(".InGameUi"),
          Qm = () => {
            xm.style.setProperty("--custom-buttons-top", `${mm.offsetTop}px`)
          };
        Qm();
        const am = new ResizeObserver(Qm);
        return am.observe(mm), am.observe(mm.parentElement), () => {
          am.disconnect(), xm.style.removeProperty("--custom-buttons-top")
        }
      }), [Km]), (0, ym.jsx)("div", {
        ref: em,
        className: "" + ((0, nQ.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: nm.map((mm => {
          var xm, Qm;
          return (0, ym.jsx)(Vu, {
            button: mm,
            padGlyph: mm.id === cm && null !== (xm = null === (Qm = (0, qx.d)()) || void 0 === Qm ? void 0 : Qm.getBoundButton("actionButton")) && void 0 !== xm ? xm : null
          }, mm.id)
        }))
      })
    }));

    function Vu(mm) {
      let {
        button: xm,
        padGlyph: Qm
      } = mm;
      const am = (0, Om.useRef)(null),
        Xm = () => {
          null !== am.current && (am.current = null, bm.gameBridge.send("pressCustomButton", {
            id: xm.id,
            down: !1
          }))
        };
      (0, Om.useEffect)((() => Xm), []);
      const nm = (0, Sa.e)(Xm, {
          pressesOnPointerDown: !0
        }),
        gm = mm => {
          am.current === mm.pointerId && Xm()
        };
      return (0, ym.jsxs)("div", {
        className: "CustomIcon",
        ...nm,
        onLostPointerCapture: gm,
        children: [(0, ym.jsx)(pm.d, {
          icon: xm.icon,
          keyboardHint: (0, Ku.d)(xm.keycode),
          padGlyph: Qm,
          onPointerDown: mm => {
            try {
              mm.currentTarget.setPointerCapture(mm.pointerId)
            } catch {
              return
            }
            null === am.current && bm.gameBridge.send("pressCustomButton", {
              id: xm.id,
              down: !0
            }), am.current = mm.pointerId
          },
          onPointerUp: gm,
          onPointerCancel: gm,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), xm.description && (0, ym.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: xm.description
        })]
      })
    }
    const Du = {
        [Wm.t.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [Wm.t.next]: "sessionBasedGame:spectatorNextPlayer",
        [Wm.t.swapView]: "sessionBasedGame:spectatorSwapView",
        [Wm.t.flyFree]: "sessionBasedGame:spectatorFreecam",
        [Wm.t.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [Wm.t.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      uu = new Set([Wm.t.previous, Wm.t.next, Wm.t.swapView]);

    function Pu(mm, xm) {
      return [...document.querySelectorAll(mm)].flatMap((mm => {
        const Qm = mm.getBoundingClientRect();
        return Qm.width > 0 && xm(Qm) && "hidden" !== getComputedStyle(mm).visibility ? [Qm] : []
      }))
    }

    function tu(mm) {
      return null === mm.watching ? "flying" : mm.close ? "close" : "chase"
    }

    function Ju() {
      const mm = (0, Jm.j)("_spectatorHud"),
        {
          deathScreenShown: xm
        } = (0, tm.s)(["deathScreenShown"]);
      return xm ? null : mm
    }
    const Au = (0, Om.memo)((function() {
        const mm = Ju(),
          {
            t: xm
          } = (0, Zm.A)();
        return mm ? (0, ym.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": tu(mm),
          children: (0, ym.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, ym.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, ym.jsx)(Nm.d, {
                name: "eye"
              }), xm("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      Zu = (0, Om.memo)((function() {
        const mm = Ju(),
          xm = (0, Jm.j)("customButtons"),
          {
            t: Qm
          } = (0, Zm.A)();
        if (!mm) return null;
        const am = (null !== xm && void 0 !== xm ? xm : []).filter((mm => void 0 !== Du[mm.id]));
        return 0 === am.length ? null : (0, ym.jsx)(ku, {
          children: am.map((mm => (0, ym.jsx)(ou, {
            button: mm,
            label: Qm(Du[mm.id])
          }, mm.id)))
        })
      }));

    function ku(mm) {
      let {
        children: xm
      } = mm;
      const Qm = (0, Om.useRef)(null),
        {
          isTouchScreen: am
        } = (0, tm.s)(["isTouchScreen"]),
        Xm = (0, Om.useRef)(null);
      return (0, cm.d)(Vx.e, (() => {
        var mm;
        null === (mm = Xm.current) || void 0 === mm || mm.call(Xm)
      })), (0, Om.useLayoutEffect)((() => {
        const mm = Qm.current;
        if (!am || !mm) return;
        const xm = () => {
          mm.style.removeProperty("translate");
          const xm = mm.getBoundingClientRect(),
            Qm = Pu(".JoystickBase, .TouchSprintHit", (mm => mm.left < xm.right && mm.right > xm.left && mm.bottom > xm.top)).map((mm => mm.top)),
            am = (0, Vx.p)(xm.left, xm.right, -1 / 0);
          null !== am && Qm.push(am);
          let Xm = 0 === Qm.length ? 0 : xm.bottom + 6 - Math.min(...Qm);
          for (let mm = 0; Xm > 0 && mm < 3; mm++) {
            const mm = xm.top - Xm,
              Qm = xm.bottom - Xm,
              am = Pu(".Joystick.Resting .JoystickBase, .TouchSprintHit", (am => am.left < xm.right && am.right > xm.left && am.top < Qm + 6 && am.bottom > mm)).map((mm => mm.top));
            if (0 === am.length) break;
            Xm = xm.bottom + 6 - Math.min(...am)
          }
          Xm > 0 && mm.style.setProperty("translate", `0 ${-Math.ceil(Xm)}px`)
        };
        Xm.current = xm, xm();
        const Om = new ResizeObserver(xm);
        return Om.observe(mm), Om.observe(mm.parentElement), window.addEventListener("resize", xm), () => {
          Xm.current = null, Om.disconnect(), window.removeEventListener("resize", xm), mm.style.removeProperty("translate")
        }
      }), [am]), (0, ym.jsx)("div", {
        ref: Qm,
        className: "SpectatorControlsBar",
        children: xm
      })
    }

    function ou(mm) {
      let {
        button: xm,
        label: Qm
      } = mm;
      const am = xm.id === Wm.t.playAgain,
        Xm = uu.has(xm.id),
        Om = am ? dX.l : dX.f,
        nm = (0, Ku.d)(xm.keycode);
      return (0, ym.jsx)(Om, {
        className: gm()("SpectatorButton", {
          SpectatorIconButton: Xm,
          SpectatorPlayAgain: am
        }),
        onClick: () => {
          eu(xm.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: Xm ? Qm : void 0,
        title: Xm ? void 0 === nm ? Qm : `${Qm} (${nm})` : void 0,
        children: (0, ym.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, ym.jsx)(Nm.d, {
            name: xm.icon
          }), !Xm && (0, ym.jsxs)(ym.Fragment, {
            children: [(0, ym.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: Qm
            }), (0, ym.jsx)(je.d, {
              className: "SpectatorButtonKey",
              keyCode: xm.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var Su = Qm(43094),
      Tu = Qm(1131);

    function ru(mm) {
      const xm = tm.e.get("clientEscMenuOptions");
      return "mouse" === mm ? xm.mouseSensitivity : (0, Tu.t)(xm)
    }
    const du = (0, Om.memo)((function() {
      const mm = (0, Jm.j)("_spectatorHud");
      return mm && null !== mm.watching ? (0, ym.jsx)(su, {}) : null
    }));

    function su() {
      const mm = (0, Om.useRef)(null);
      return (0, Om.useEffect)((() => {
        const xm = mm.current,
          Qm = (0, bQ.m)(xm);
        let am = null;
        const Xm = mm => {
            if (null !== am && am.pointerId !== mm.pointerId) return;
            const Qm = 0 === mm.button || 2 === mm.button && "mouse" === mm.pointerType;
            if (am = Qm ? {
                pointerId: mm.pointerId,
                button: mm.button,
                x: mm.clientX,
                y: mm.clientY,
                dragging: !1,
                lastX: mm.clientX,
                lastY: mm.clientY,
                sensitivity: ru(mm.pointerType)
              } : null, null !== am) try {
              xm.setPointerCapture(mm.pointerId)
            } catch {}
          },
          Om = (mm, xm) => {
            if (mm.dragging)(0, Su.f)(xm.clientX - mm.lastX, xm.clientY - mm.lastY, mm.sensitivity);
            else {
              if (Math.hypot(xm.clientX - mm.x, xm.clientY - mm.y) <= 12) return;
              mm.dragging = !0
            }
            mm.lastX = xm.clientX, mm.lastY = xm.clientY
          },
          nm = mm => {
            var xm;
            (null === (xm = am) || void 0 === xm ? void 0 : xm.pointerId) === mm.pointerId && Om(am, mm)
          },
          gm = mm => {
            var xm;
            if ((null === (xm = am) || void 0 === xm ? void 0 : xm.pointerId) !== mm.pointerId) return;
            const Qm = am;
            am = null, Qm.dragging ? Om(Qm, mm) : Qm.button === mm.button && Math.hypot(mm.clientX - Qm.x, mm.clientY - Qm.y) <= 12 && eu(2 === Qm.button ? Wm.t.previous : Wm.t.view)
          },
          Ym = mm => {
            var xm;
            (null === (xm = am) || void 0 === xm ? void 0 : xm.pointerId) === mm.pointerId && (am = null)
          };
        return xm.addEventListener("pointerdown", Xm), xm.addEventListener("pointermove", nm), xm.addEventListener("pointerup", gm), xm.addEventListener("pointercancel", Ym), xm.addEventListener("lostpointercapture", Ym), () => {
          Qm(), xm.removeEventListener("pointerdown", Xm), xm.removeEventListener("pointermove", nm), xm.removeEventListener("pointerup", gm), xm.removeEventListener("pointercancel", Ym), xm.removeEventListener("lostpointercapture", Ym), (0, Su.g)()
        }
      }), []), (0, ym.jsx)("div", {
        ref: mm,
        className: "SpectatorViewCatcher"
      })
    }
    const Gu = function(mm) {
      const xm = new URLSearchParams(mm).get("prepaint");
      return "zero" === xm || "near" === xm ? xm : null
    }("undefined" === typeof window ? "" : window.location.search);

    function fu(mm) {
      null !== Gu && console.log(`[prepaint] ${mm} at ${Math.round(performance.now())} ms`)
    }
    var hu = Qm(43100),
      Uu = Qm(13607);

    function Nu(mm) {
      return function(mm) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return mm("hidden"), () => {};
        let xm, Qm = !1;
        const am = am => {
            Qm || (Qm = !0, cancelAnimationFrame(Xm), clearTimeout(xm), clearTimeout(Om), mm(am))
          },
          Xm = requestAnimationFrame((() => {
            xm = setTimeout((() => {
              am("frame")
            }), 0)
          })),
          Om = setTimeout((() => {
            am("backstop")
          }), 1e3);
        return () => {
          Qm = !0, cancelAnimationFrame(Xm), clearTimeout(xm), clearTimeout(Om)
        }
      }((xm => {
        fu(`starting what waited for the show (${xm})`), (0, Vy.unstable_batchedUpdates)(mm)
      }))
    }
    const wu = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var Iu = Qm(5275),
      Eu = Qm(7562);
    const Bu = (0, Iu.d)() ? (0, Om.lazy)((() => Promise.all([Qm.e(321), Qm.e(316), Qm.e(319), Qm.e(301)]).then((() => Qm(55058))))) : null,
      pu = (0, Om.memo)((function(mm) {
        let {
          shown: xm
        } = mm;
        const Qm = function(mm) {
            const [xm] = (0, Om.useState)((() => new Dm.d(mm, null === Gu || mm ? null : Nu)));
            return (0, Om.useEffect)((() => () => {
              xm.dispose()
            }), [xm]), xm
          }(xm),
          [Xm] = (0, Om.useState)((() => xm ? null : new hu.f(void 0, void 0, (mm => {
            am.c.noteWorkDuringAdmissionWait(mm)
          }))));
        return (0, Om.useEffect)((() => null === Xm ? void 0 : (0, hu.m)(Xm)), [Xm]), (0, Om.useLayoutEffect)((() => {
          xm && (null === Xm || void 0 === Xm || Xm.show(), Qm.show())
        }), [xm, Qm, Xm]), (0, ym.jsx)(Dm.b.Provider, {
          value: Qm,
          children: (0, ym.jsx)(hu.c.Provider, {
            value: Xm,
            children: (0, ym.jsx)(lu, {})
          })
        })
      })),
      lu = (0, Om.memo)((function() {
        const {
          isUiHidden: mm,
          isUiHiddenByCamera: xm,
          isUiHiddenByPostMatch: Qm,
          isChatFoldedByPostMatch: am,
          worldPanelHud: nm,
          isTouchScreen: Ym
        } = (0, tm.s)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), cm = (0, Ve.c)(), Km = (0, UQ.c)("experimentalNewHud"), em = (0, vu.d)(), Fm = (0, Dm.h)(), bm = (0, Om.useRef)(null), Vm = (0, Jm.j)("showKillfeed");
        return function() {
            const mm = (0, Dm.h)();
            (0, Om.useEffect)((() => mm.whenShown(um)), [mm])
          }(),
          function() {
            const mm = (0, Jm.j)("inventoryColourOverride");
            (0, Om.useEffect)((() => {
              if (!mm) return;
              const {
                panel: xm,
                slot: Qm,
                slotSelected: am,
                slotUnavailable: Xm
              } = Lx(mm), Om = document.documentElement.style;
              return Om.setProperty("--InventoryPanelColour", xm), Om.setProperty("--InventorySlotColour", Qm), Om.setProperty("--InventorySlotSelectedColour", am), Om.setProperty("--InventorySlotUnavailableColour", Xm), () => {
                Om.removeProperty("--InventoryPanelColour"), Om.removeProperty("--InventorySlotColour"), Om.removeProperty("--InventorySlotSelectedColour"), Om.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [mm])
          }(), QQ(), (0, Ve.e)(), (0, Om.useLayoutEffect)((() => Fm.atShow((() => {
            var mm;
            null === (mm = bm.current) || void 0 === mm || mm.classList.remove("PreMounted")
          }))), [Fm]),
          function(mm, xm) {
            const Qm = (0, Om.useContext)(hu.c);
            (0, Om.useEffect)((() => {
              const am = Gu;
              if (null === am || null === Qm || xm.shown) return;
              let Xm = !1,
                Om = null;
              const nm = () => {
                  var xm, Qm, Xm;
                  null === (xm = Om) || void 0 === xm || xm(), Om = null, null === (Qm = mm.current) || void 0 === Qm || Qm.classList.remove(wu[am]), null === (Xm = mm.current) || void 0 === Xm || Xm.removeAttribute("inert")
                },
                gm = Qm.whenAllMounted((() => {
                  const xm = mm.current;
                  null === xm || tm.e.get("isAppSkipped") ? fu(null === xm ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (Xm = !0, xm.setAttribute("inert", ""), xm.classList.add(wu[am]), fu(`drawing ${am}`), Om = (0, Uu.e)((() => {
                    Om = null, nm(), fu("drawn")
                  })))
                })),
                Ym = xm.atShow((() => {
                  null !== Om ? (nm(), fu("cut short as the UI showed")) : Xm || fu("not drawn before the UI showed")
                }));
              return () => {
                gm(), Ym(), nm()
              }
            }), [mm, xm, Qm])
          }(bm, Fm), (0, Om.useEffect)((() => Km ? Fm.whenShown((() => {
            (0, Xm.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [Km, Fm]), (0, ym.jsxs)(ym.Fragment, {
            children: [(0, ym.jsxs)("div", {
              ref: bm,
              className: gm()("InGameUi", {
                PreMounted: !Fm.shown,
                Hidden: mm,
                HiddenByCamera: xm,
                HiddenByPostMatch: Qm,
                ChatFoldedByPostMatch: am,
                HiddenByWorldPanel: null !== nm,
                WorldPanelTouchControl: "touchControls" === nm,
                [Eu.b]: Km
              }),
              ...em,
              children: [(0, ym.jsxs)(hu.g, {
                children: [(0, ym.jsx)(du, {}), (0, ym.jsx)(iO, {}), (0, ym.jsx)(Yn, {})]
              }), (0, ym.jsx)(Dm.f, {
                children: (0, ym.jsx)(cn, {})
              }), (0, ym.jsxs)(hu.g, {
                children: [(0, ym.jsx)(Be, {}), (0, ym.jsx)(ze, {}), Ym && (0, ym.jsx)(Ce, {})]
              }), (0, ym.jsxs)(hu.g, {
                children: [(0, ym.jsx)(uX, {}), (0, ym.jsx)(En, {}), (0, ym.jsx)(ng, {}), (0, ym.jsx)(vg, {}), (0, ym.jsx)(Fg, {})]
              }), (0, ym.jsx)(Dm.f, {
                children: (0, ym.jsx)(DO, {
                  children: (0, ym.jsx)(VO, {})
                })
              }), (0, ym.jsx)(Dm.f, {
                children: (0, ym.jsx)(GO, {})
              }), (0, ym.jsxs)(hu.g, {
                children: [(0, ym.jsx)(ie.b, {}), (0, ym.jsx)(gu, {})]
              }), null, (0, ym.jsxs)(hu.g, {
                children: [(0, ym.jsx)(vF.e, {}), (0, ym.jsx)(cF.g, {})]
              }), (0, ym.jsx)(hu.g, {
                children: (0, ym.jsx)(tX.i, {})
              }), (0, ym.jsxs)(hu.g, {
                children: [Km && (0, ym.jsx)(SF, {
                  showChat: cm
                }), !Km && (0, ym.jsx)(Lu, {
                  showChat: cm
                })]
              }), (0, ym.jsxs)(hu.g, {
                children: [(0, ym.jsx)(yF, {}), (0, ym.jsx)(Me, {}), (0, ym.jsx)(Au, {}), (0, ym.jsx)(tX.h, {})]
              }), (0, ym.jsx)(kF, {
                position: "topRight"
              }), (0, ym.jsxs)("div", {
                className: gm()("RightElements", {
                  RightElementsTouchscreen: Ym
                }),
                "data-camera-keeper-host": "",
                children: [(0, ym.jsxs)("div", {
                  className: vO.x,
                  "data-holds-camera-keeper": "",
                  children: [(0, ym.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, ym.jsx)(hu.g, {
                      children: !Km && (0, ym.jsx)(he.d, {})
                    }), (0, ym.jsxs)("div", {
                      className: vO.z,
                      "data-holds-camera-keeper": "",
                      children: [(0, ym.jsx)(hu.g, {
                        children: (0, ym.jsx)(Lg.e, {})
                      }), nQ.featureFlags.useSocialFeatures && (0, ym.jsx)(Dm.f, {
                        children: (0, ym.jsx)(Cg.b, {
                          placement: "inGame"
                        })
                      })]
                    }), (0, ym.jsx)(hu.g, {
                      children: (0, ym.jsx)(wm, {})
                    }), nQ.featureFlags.useSocialFeatures && (0, ym.jsx)(Dm.f, {
                      children: (0, ym.jsx)(gY, {})
                    }), nQ.featureFlags.useSocialFeatures && (0, ym.jsx)(Dm.f, {
                      children: (0, ym.jsx)(uY, {})
                    }), Vm && (0, ym.jsx)(Dm.f, {
                      children: (0, ym.jsx)(hn, {})
                    }), (0, ym.jsx)(hu.g, {
                      children: (0, ym.jsx)(cu.e, {})
                    })]
                  }), nQ.featureFlags.useSocialFeatures && !Km && (0, ym.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, ym.jsx)(hu.g, {
                      children: (0, ym.jsx)(Ie.e, {})
                    })
                  })]
                }), (0, ym.jsxs)(hu.g, {
                  children: [(0, ym.jsx)(tX.b, {
                    placement: "topRight"
                  }), (0, ym.jsx)(Cu, {})]
                })]
              }), Bu && (0, ym.jsx)(Om.Suspense, {
                fallback: null,
                children: (0, ym.jsx)(Bu, {})
              }), (0, ym.jsx)("div", {
                className: "LeftCentre",
                children: (0, ym.jsx)(hu.g, {
                  children: (0, ym.jsx)(bu, {})
                })
              }), (0, ym.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": Ym ? "" : void 0,
                children: [(0, ym.jsxs)(Dm.f, {
                  children: [(0, ym.jsx)(Pm.h, {}), (0, ym.jsx)(fm, {})]
                }), (0, ym.jsx)(hu.g, {
                  children: (0, ym.jsx)(iu, {})
                }), (0, ym.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": Ym ? "" : void 0,
                  children: [(0, ym.jsx)("div", {
                    className: gm()("BottomLeftElements", {
                      Touch: Ym
                    }),
                    children: (0, ym.jsxs)(hu.g, {
                      children: [(0, ym.jsx)(AY, {}), !Ym && !Km && (0, ym.jsx)(PF.d, {}), (0, ym.jsx)(kF, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, ym.jsx)(hu.g, {
                    children: (0, ym.jsx)(zu, {
                      isTouchScreen: Ym
                    })
                  }), (0, ym.jsx)(hu.g, {
                    children: (0, ym.jsx)(Vg, {
                      isTouchScreen: Ym
                    })
                  })]
                })]
              }), (0, ym.jsx)("div", {
                className: "MiddleLeft"
              }), Ym && (0, ym.jsx)(hu.g, {
                children: (0, ym.jsx)(ja, {})
              }), (0, ym.jsx)("div", {
                className: "CameraFadeHost",
                ref: bQ.i
              })]
            }), (0, ym.jsx)(Dm.f, {
              children: (0, ym.jsx)(TF.c, {})
            }), (0, ym.jsx)(Dm.f, {
              children: (0, ym.jsx)(gF, {})
            }), (0, ym.jsx)(hu.g, {
              first: !0,
              children: (0, ym.jsx)(be, {})
            }), (0, ym.jsx)(hu.g, {
              first: !0,
              children: (0, ym.jsx)(rF.h, {})
            }), (0, ym.jsx)(Dm.f, {
              children: (0, ym.jsx)(Mu, {})
            })]
          })
      }));

    function Mu() {
      return (0, Om.useEffect)((() => {
        const mm = setTimeout((() => {
          (0, Fm.j)()
        }), 0);
        return () => {
          clearTimeout(mm), Fm.k.bV(!1)
        }
      }), []), null
    }
    const iu = (0, Om.memo)((function() {
        const {
          isTouchScreen: mm
        } = (0, tm.s)(["isTouchScreen"]), xm = (0, Jm.j)("canCrouch"), Qm = (0, cm.h)("aimingOverlay", "none");
        (0, Tm.d)();
        const am = (0, Jm.n)("middleTextUpper"),
          Xm = (0, Jm.n)("middleTextLower"),
          Om = "sniper" === Qm;
        return (0, ym.jsxs)("div", {
          className: "MiddleTextBottom",
          style: Om ? {
            visibility: "hidden"
          } : {},
          children: [(0, ym.jsx)(qu, {
            text: am,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: Wu,
            shown: !Om
          }), (0, ym.jsx)(qu, {
            text: Xm,
            className: "MiddleText",
            boxClassName: mm && !1 !== xm ? "BesideCrouchKey" : void 0,
            maxHeightFraction: ju,
            shown: !Om
          })]
        })
      })),
      Wu = .3,
      ju = .2;

    function qu(mm) {
      let {
        text: xm,
        className: Qm,
        boxClassName: am,
        maxHeightFraction: Xm,
        shown: nm
      } = mm;
      const Ym = (0, Om.useRef)(null),
        cm = (0, Om.useRef)(null);
      return function(mm, xm, Qm, am) {
        (0, Om.useLayoutEffect)((() => {
          const am = mm.current,
            Xm = xm.current;
          if (!am || !Xm) return;
          let Om = -1,
            nm = -1;
          const gm = mm => (Xm.style.setProperty("zoom", String(mm)), am.getBoundingClientRect().height),
            Ym = () => {
              const mm = document.documentElement.clientHeight * Qm;
              let xm = 1;
              if (gm(1) > mm) {
                let Qm = .5,
                  am = 1;
                for (let xm = 0; xm < 6; xm++) {
                  const xm = (Qm + am) / 2;
                  gm(xm) <= mm ? Qm = xm : am = xm
                }
                xm = Qm
              }
              nm = gm(xm), Om = am.getBoundingClientRect().width
            };
          Ym();
          let cm = 0;
          const Km = () => {
              cancelAnimationFrame(cm), cm = requestAnimationFrame(Ym)
            },
            ym = new ResizeObserver((() => {
              const {
                width: mm,
                height: xm
              } = am.getBoundingClientRect();
              mm === Om && xm === nm || Km()
            }));
          return ym.observe(am), window.addEventListener("resize", Km), () => {
            ym.disconnect(), window.removeEventListener("resize", Km), cancelAnimationFrame(cm), Xm.style.removeProperty("zoom")
          }
        }), [mm, xm, Qm, am])
      }(Ym, cm, Xm, xm.content), (0, cX.i)(nm && xm.hasText, cm, xm.content), (0, ym.jsx)("div", {
        ref: Ym,
        className: gm()("MiddleTextFit", am),
        children: (0, ym.jsx)(KF, {
          ref: cm,
          text: xm,
          className: Qm
        })
      })
    }
    const zu = (0, Om.memo)((function(mm) {
        let {
          isTouchScreen: xm
        } = mm;
        const Qm = (0, cm.h)("aimingOverlay", "none");
        (0, Tm.d)();
        const am = (0, Jm.j)("useInventory"),
          Xm = xm ? 1 : jx.c.scale();
        return (0, ym.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === Qm ? "hidden" : void 0,
            zoom: 1 === Xm ? void 0 : Xm
          },
          children: [(0, ym.jsx)(em, {}), (0, ym.jsx)(tX.b, {}), (0, ym.jsx)(Zu, {}), (0, ym.jsx)(JX, {}), (0, ym.jsx)(Dm.f, {
            children: (0, ym.jsx)(Ne, {})
          }), (0, ym.jsxs)("div", {
            className: "HotBarRow",
            children: [am ? (0, ym.jsx)(Ex, {}) : (0, ym.jsx)(px, {}), (0, ym.jsx)(zx, {}), (0, ym.jsx)(kF, {
              position: "hotbar"
            })]
          })]
        })
      })),
      Lu = (0, Om.memo)((function(mm) {
        let {
          showChat: xm
        } = mm;
        const {
          clientEscMenuOptions: Qm,
          sessionReplayRecording: am,
          isTouchScreen: Xm
        } = (0, tm.s)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, Tm.d)();
        const nm = (0, Jm.j)("hideCoordinates"),
          Ym = (0, Om.useRef)(null);
        return (0, Om.useLayoutEffect)((() => (0, vO.P)(Ym.current, document.documentElement, vO.e)), []), zg(Ym), (0, ym.jsxs)(ym.Fragment, {
          children: [(0, ym.jsxs)("div", {
            className: gm()(vO.q, {
              Touchscreen: Xm
            }),
            ref: Ym,
            children: [(0, ym.jsx)(DF, {
              logoFace: !0
            }), (0, ym.jsx)(re, {
              show: Qm.showFPS,
              asText: am
            }), !nm && Qm.showCoordinates && (0, ym.jsx)(Ge, {}), !nm && Qm.showChunkCoordinates && (0, ym.jsx)(fe, {}), (0, ym.jsx)(AF, {})]
          }), (0, ym.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, ym.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: xm && (0, ym.jsx)(EQ, {})
            })
          })]
        })
      })),
      Cu = (0, Om.memo)((function() {
        var mm, xm, Qm;
        (0, Tm.d)();
        const am = (0, Jm.n)("RightInfoText"),
          Xm = null !== (mm = null === (xm = (0, Jm.j)("survivalOnboarding")) || void 0 === xm ? void 0 : xm.goals) && void 0 !== mm ? mm : null,
          [nm, Ym] = (0, Om.useState)(null);
        (0, Vx.t)(nm, ".RightElements", ".RightInfoDivContainer");
        const cm = (0, Om.useRef)(null),
          [em, Fm] = (0, Om.useState)(null),
          bm = (0, Om.useCallback)((mm => {
            cm.current = mm, Fm(mm)
          }), []);
        (0, Vx.u)(em, An);
        const Vm = (0, Dn.i)(cm, "y", String(am.hasText)),
          {
            isTouchScreen: Dm
          } = (0, tm.s)(["isTouchScreen"]),
          {
            content: um
          } = am,
          Pm = (0, jX.d)().userContext.getPlayerName(),
          Am = (0, RY.d)(Pm, (0, qm.k)("hiddenPlayerNames")),
          [Zm] = (0, Om.useState)(dg),
          km = (0, Om.useMemo)((() => {
            const mm = "string" === typeof um ? [um] : um,
              xm = [Pm, Am].filter((mm => null !== mm));
            return Dm && Array.isArray(mm) ? lg(mm, xm, Zm) : null
          }), [um, Dm, Pm, Am, Zm]),
          om = Mg(km),
          Sm = null !== (Qm = null === km || void 0 === km ? void 0 : km.findIndex((mm => {
            let {
              kind: xm
            } = mm;
            return "heading" === xm
          }))) && void 0 !== Qm ? Qm : -1;
        return am.hasText || Xm ? (0, ym.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, ym.jsxs)("div", {
            ref: Ym,
            className: "RightInfoStack",
            children: [Xm && (0, ym.jsx)(Um, {
              goals: Xm
            }), (0, ym.jsx)(KF, {
              ref: bm,
              text: am,
              className: gm()("RightInfoDiv", {
                Scrollable: Dm && (Vm.before || Vm.after),
                MoreBelow: Vm.after
              }),
              children: (0, ym.jsx)("div", {
                className: "RightInfoDivInner",
                "data-ranks": om ? "" : void 0,
                children: null === km ? (0, ym.jsx)(Km.b, {
                  text: um
                }) : km.map(((mm, xm) => {
                  let {
                    kind: Qm,
                    needs: am,
                    hasRank: Xm,
                    isUnranked: Om,
                    pieces: nm
                  } = mm;
                  const Ym = om && Xm,
                    cm = Ym && !Om ? nm.slice(2, 4) : null;
                  return (0, ym.jsxs)("div", {
                    className: "RightInfoRow",
                    "data-row": Qm,
                    "data-needs": am,
                    "data-rank": Ym ? "" : void 0,
                    "data-lead": om && xm < Sm ? "" : void 0,
                    children: [(0, ym.jsx)(Km.b, {
                      text: Ym ? nm.slice(0, 1) : nm,
                      className: gm()({
                        PlainText: "string" === typeof um
                      })
                    }), cm && (0, ym.jsx)(Km.b, {
                      text: cm
                    })]
                  }, xm)
                }))
              })
            })]
          })
        }) : null
      }))
  },
  8405: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      e: () => cm,
      i: () => Ym
    });
    var am = Qm(54),
      Xm = Qm(23),
      Om = Qm(7056),
      nm = Qm(7065);

    function gm(mm, xm, Qm) {
      (0, am.useLayoutEffect)((() => {
        const am = document.documentElement.classList;
        return mm && (am.add("TouchHotbar"), am.toggle("TouchHotbarKeysAbove", "above" === xm), am.toggle("TouchHotbarBagOnly", "bagOnly" === xm), am.toggle("TouchHotbarHasBag", Qm)), (0, Om.j)(), Xm.k.LK(nm.e), () => {
          am.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, Om.j)(), (0, nm.q)()
        }
      }), [mm, xm, Qm])
    }

    function Ym(mm) {
      const xm = mm.documentElement.classList;
      return xm.contains("TouchHotbar") ? xm.contains("TouchHotbarKeysAbove") ? "above" : xm.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function cm(mm, xm, Qm) {
      (0, am.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", xm), Xm.k.LK(nm.e), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [xm]), (0, am.useLayoutEffect)((() => {
        const xm = mm.current.closest(".BottomMiddleElements");
        return xm.classList.toggle("TouchInventoryOpen", Qm), () => {
          xm.classList.remove("TouchInventoryOpen")
        }
      }), [mm, Qm])
    }
  },
  43133: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => om
    });
    var am = Qm(54),
      Xm = Qm(63),
      Om = Qm(1349),
      nm = Qm.n(Om),
      gm = Qm(16),
      Ym = Qm(6803),
      cm = Qm(23),
      Km = Qm(1469),
      ym = Qm(42609),
      em = Qm(2338),
      Fm = Qm(13611),
      bm = Qm(1394),
      Vm = Qm(5440),
      Dm = Qm(13578),
      um = Qm(13598),
      Pm = Qm(43052),
      tm = Qm(3474),
      Jm = Qm(13607),
      Am = Qm(5820),
      Zm = (Qm(13631), Qm(1929)),
      km = Qm(1375);

    function om() {
      const {
        t: mm
      } = (0, Km.A)(), {
        userContext: xm
      } = (0, bm.d)(), Qm = (0, am.useMemo)((() => (0, Dm.s)((0, Vm.v)(xm))), [xm, xm.getOwnedCosmeticPacks(), xm.dailyDrop]), Om = (0, am.useRef)(Qm);
      Om.current = Qm;
      const [nm, om] = (0, am.useState)(null), [Tm, rm] = (0, am.useState)(null);
      return (0, am.useEffect)((() => {
        if ((0, Am.m)(), "off" === (0, em.k)("joinWarm")) return void(0, Fm.E)();
        const mm = "nearZero" === (0, um.f)();
        let xm, Qm = !1,
          am = !1,
          Xm = () => {},
          nm = null,
          Km = !1,
          bm = "pending",
          Vm = null;
        const Zm = () => !Qm && (0, ym.f)() && !gm.e.get("isAppSkipped"),
          km = () => {
            const mm = (0, Dm.f)(Om.current),
              xm = mm.join(" ");
            if (null === Vm || Vm.urls !== xm) {
              const Qm = {
                urls: xm,
                decoded: "pending"
              };
              Vm = Qm, (0, Jm.g)(mm, Jm.d, {
                lowPriority: !0
              }).then((mm => {
                Qm.decoded = mm, dm()
              }))
            }
            return "decoded" === Vm.decoded
          },
          Sm = () => {
            let xm = !1;
            if (mm) {
              const mm = (0, Dm.o)(Om.current),
                am = mm >= 0 && !(0, Am.p)("emote wheel highlight");
              if (!(0, Am.p)("emote wheel closed") || am && !Km) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (am) {
                var Qm;
                if (km()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: mm
                };
                xm = "pending" === (null === (Qm = Vm) || void 0 === Qm ? void 0 : Qm.decoded)
              }
            }
            const am = (0, Pm.n)("all"),
              Xm = void 0 !== am ? (0, Pm.j)(am) : (0, Pm.o)();
            if (void 0 !== Xm) {
              if ("decoded" === bm) return {
                kind: "line",
                look: Xm.look,
                line: Xm
              };
              xm = xm || "pending" === bm
            }
            return xm ? "wait" : null
          },
          Tm = (mm, xm) => {
            const Om = performance.now(),
              gm = (0, Am.r)(mm.look),
              Ym = Xm => {
                nm = null, Qm || ("line" === mm.kind ? rm(null) : om({
                  Fy: !1,
                  highlightSlotIdx: null
                })), Xm && gm(), (0, Fm.D)(mm.look, Xm ? "drawn" : "cut short as the join's waits closed", performance.now() - Om), xm(), am = !1
              };
            nm = () => {
              Xm(), Ym(!1)
            }, "line" === mm.kind ? rm(mm.line) : (Km = !0, om({
              Fy: !0,
              highlightSlotIdx: mm.highlightSlotIdx
            })), Xm = (0, Jm.e)((() => {
              if ("emote wheel highlight" !== mm.look) return Ym(!0), void dm();
              const xm = setTimeout((() => {
                Ym(!0), dm()
              }), um.d);
              Xm = () => {
                clearTimeout(xm)
              }
            }))
          };

        function dm() {
          if (am || !Zm()) return;
          const mm = Sm();
          if ("wait" !== mm) {
            if (null === mm) return Km = !1, void om(null);
            am = !0, Xm = (0, Jm.p)(Jm.n, (mm => {
              const xm = Zm() ? Sm() : null;
              if ("wait" === xm || null === xm) return mm(), am = !1, void dm();
              Tm(xm, mm)
            }))
          }
        }
        const sm = () => {
            null !== nm ? nm() : (Xm(), am = !1)
          },
          Gm = () => {
            sm(), Km = !1, om(null)
          };
        (0, tm.j)(), (0, Jm.g)(Object.values(tm.b), Pm.e, {
          lowPriority: !0
        }).then((mm => {
          bm = mm, dm()
        })), km();
        const fm = (0, ym.h)((() => {
            clearTimeout(xm), (0, ym.f)() ? dm() : xm = setTimeout((() => {
              (0, ym.f)() || Gm()
            }), 0)
          })),
          hm = Ym.b.onShownPackChange(Am.m),
          Um = cm.k.subscribe("appManagerUpdated|isAppSkipped", (mm => {
            mm ? Gm() : dm()
          }));
        return dm(), () => {
          Qm = !0, clearTimeout(xm), fm(), hm(), cm.k.unsubscribe(Um), sm()
        }
      }), []), (0, km.jsxs)(km.Fragment, {
        children: [null !== nm && (0, Xm.createPortal)((0, km.jsx)(Sm, {
          slots: Qm,
          look: nm,
          centreLabel: (0, Dm.g)(Qm, nm.highlightSlotIdx, mm)
        }), (0, Zm.g)()), null !== Tm && (0, km.jsx)(Pm.f, {
          ...Tm
        })]
      })
    }

    function Sm(mm) {
      let {
        slots: xm,
        look: Qm,
        centreLabel: Xm
      } = mm;
      const Om = (0, am.useRef)(null);
      return (0, am.useLayoutEffect)((() => {
        var mm;
        null === (mm = Om.current) || void 0 === mm || mm.toggleAttribute("inert", !0)
      }), []), (0, km.jsx)("div", {
        ref: Om,
        className: nm()((0, Dm.k)({
          closed: !0,
          closedDrawing: Qm.Fy,
          closedHighlight: null !== Qm.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, km.jsx)(Dm.c, {
          slots: xm,
          highlightedSlotIdx: Qm.highlightSlotIdx,
          centreLabel: Xm
        })
      })
    }
  },
  43106: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Bm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(729),
      gm = Qm(10187),
      Ym = Qm(2762),
      cm = Qm(2764),
      Km = Qm(1469),
      ym = Qm(5222),
      em = Qm(43115),
      Fm = Qm(2911),
      bm = Qm(89),
      Vm = Qm(23),
      Dm = Qm(42703),
      um = Qm(428),
      Pm = Qm(715),
      tm = Qm(454),
      Jm = Qm(1518),
      Am = Qm(2909);

    function Zm(mm, xm) {
      var Qm;
      let {
        name: am,
        ranks: Xm,
        cosmetics: Om
      } = mm;
      const nm = (null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.tags) && void 0 !== Qm ? Qm : []).flatMap((mm => 0 === mm.length ? mm : [...mm, String.fromCharCode(8198)])),
        gm = (null === Om || void 0 === Om ? void 0 : Om.nameColour) === um.b || null === Om || void 0 === Om ? void 0 : Om.nameColour;
      return [...nm, ...(0, Pm.k)(Xm, am, gm)]
    }
    var km = Qm(42708),
      om = Qm(3947),
      Sm = Qm(3782),
      Tm = Qm(3780),
      rm = Qm(3840),
      dm = Qm(3758),
      sm = Qm(3858),
      Gm = Qm(2653),
      fm = Qm(1375);
    const hm = (0, am.memo)((function(mm) {
      let {
        playerId: xm,
        player: Qm,
        row: Xm,
        columnKeys: nm,
        inTeamTable: gm,
        isOtherPlayer: Ym,
        isFriend: cm,
        hiddenNames: Km
      } = mm;
      const ym = (0, am.useRef)(null),
        {
          name: em,
          cosmetics: um
        } = Qm,
        Pm = (0, om.l)(Ym, em, Km),
        tm = gm ? null : null === Xm || void 0 === Xm ? void 0 : Xm.colour,
        Jm = (0, am.useMemo)((() => (0, Fm.c)(tm, (mm => CSS.supports("color", mm)))), [tm]);
      ! function(mm, xm, Qm) {
        (0, am.useLayoutEffect)((() => {
          const Qm = mm.current;
          if (!xm || !Qm) return;
          const am = [...Qm.querySelectorAll(".LobbyLeaderboardValueBg")],
            Xm = am.map((mm => mm.parentElement)),
            Om = () => {
              const mm = Qm.offsetWidth,
                xm = Xm.map((mm => mm.offsetLeft + mm.clientLeft));
              am.forEach(((Qm, am) => {
                Qm.style.backgroundSize = `${mm}px 100%`, Qm.style.backgroundPosition = xm[0] - xm[am] + "px 0"
              }))
            };
          Om();
          const nm = new ResizeObserver(Om);
          for (const mm of Xm) nm.observe(mm);
          return () => {
            nm.disconnect();
            for (const mm of am) mm.style.backgroundSize = "", mm.style.backgroundPosition = ""
          }
        }), [mm, xm, Qm])
      }(ym, Jm.backgroundImage, nm);
      const Am = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            Vm.k.LK("OpenReportMenu", {
              playerEId: xm,
              playerName: em,
              DK: null,
              serverChatMsgId: null
            })
          }
        },
        hm = (0, rm.b)(ym, (() => {
          var mm;
          return {
            ...(0, om.i)(xm, em),
            showLocation: !1,
            status: null,
            extraActions: [Am],
            moderationActions: null === em ? [] : (0, km.e)(em),
            friendRequestSource: "leaderboard",
            anchor: null !== (mm = ym.current.querySelector(".PlayerPfpAndName")) && void 0 !== mm ? mm : ym.current
          }
        }), [xm, em], Pm);
      return (0, fm.jsxs)("tr", {
        ref: ym,
        className: Om()({
          LobbyLeaderboardOwnRow: !Ym
        }),
        "data-pad-focusable": Pm || void 0,
        "data-pad-key": `player:${xm}`,
        [Tm.f]: Pm || void 0,
        onClick: Pm ? hm.toggle : void 0,
        onContextMenu: Pm ? mm => {
          hm.openOnContextMenu(mm, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: Pm ? mm => {
          (0, Sm.d)(mm, (() => (0, om.i)(xm, em).playerSocialPreview))
        } : void 0,
        children: [nm.map((mm => {
          var xm, am;
          return (0, fm.jsxs)("td", {
            className: Om()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === mm,
              LobbyLeaderboardValueHighlighted: !Ym && ("name" === mm || !!tm)
            }),
            children: [(0, fm.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === mm && (0, fm.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [um && (0, fm.jsx)(dm.d, {
                  cosmetics: um
                }), (0, fm.jsx)(Gm.b, {
                  text: Zm(Qm, Xm),
                  friendBadgeFor: cm ? em : void 0
                })]
              }), "name" !== mm && (0, fm.jsx)(Gm.b, {
                text: null !== (xm = null === Xm || void 0 === Xm || null === (am = Xm.values) || void 0 === am ? void 0 : am[mm]) && void 0 !== xm ? xm : ""
              })]
            }), (0, fm.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: Jm
            })]
          }, mm)
        })), Ym && !Pm && (0, fm.jsx)(Dm.b, {
          triggerElementRef: ym,
          options: [{
            icon: Am.icon,
            text: Am.text,
            onPointerDown: Am.onClick
          }, ...null === em || bm.featureFlags.useSocialFeatures ? [] : (0, sm.e)(null, em)]
        })]
      })
    }));
    var Um = Qm(43124),
      Nm = Qm(8636),
      wm = Qm(1391),
      Im = Qm(1136);

    function Em(mm) {
      return function(mm, xm) {
        return Math.round(mm / Math.max(1.35 * xm, 11))
      }(mm, (0, ym.bb)(document))
    }
    const Bm = (0, am.memo)((function(mm) {
      let {
        fillsPage: xm = !1,
        teamColumns: Qm = null
      } = mm;
      const {
        t: Xm
      } = (0, Km.A)(), ym = (0, Um.e)(), Fm = (0, Ym.k)("players"), bm = (0, Ym.k)("lobbyLeaderboardRows"), Vm = (0, Ym.k)("hiddenPlayerNames"), Dm = (0, Im.k)(Em), Pm = (0, wm.A)() && null !== Qm, km = (0, am.useRef)(new Map), om = (0, am.useRef)(1), [, Sm] = (0, am.useReducer)((mm => mm + 1), 0);
      (0, am.useEffect)((() => (0, cm.e)(Sm)), []);
      const Tm = (0, am.useMemo)((() => Qm ? ["name", ...Qm] : Object.keys(null !== ym && void 0 !== ym ? ym : {}).filter((mm => !0 !== ym[mm].hidden))), [ym, Qm]);
      if (!ym) return null;
      const rm = Object.keys(ym);
      rm.sort(((mm, xm) => ym[mm].sortPriority - ym[xm].sortPriority));
      const dm = [...Fm.ids];
      dm.sort(((mm, xm) => {
        var Qm, am;
        const Xm = null === (Qm = bm[mm]) || void 0 === Qm ? void 0 : Qm.values,
          Om = null === (am = bm[xm]) || void 0 === am ? void 0 : am.values;
        if (!Xm || !Om) return 0;
        for (const nm of rm) {
          const mm = Xm[nm],
            xm = Om[nm];
          let Qm = 0;
          if ("string" == typeof mm && "string" == typeof xm ? Qm = mm.localeCompare(xm) : "number" == typeof mm && "number" == typeof xm ? Qm = mm - xm : "number" == typeof mm && "string" == typeof xm ? Qm = 1 : "string" == typeof mm && "number" == typeof xm && (Qm = -1), Qm) return Qm * ("ascending" === ym[nm].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const sm = mm => {
        var xm, Qm;
        return null === (xm = bm[mm]) || void 0 === xm || null === (Qm = xm.values) || void 0 === Qm ? void 0 : Qm[nm.y.team]
      };
      let Bm, pm = [dm];
      if (xm) {
        const mm = mm => {
            const xm = "object" === typeof mm ? [mm].flat() : [String(mm)];
            return function(mm, xm) {
              let Qm = .65 * Math.max(...mm.split("\n").map((mm => mm.length)));
              for (const Xm of xm)
                if ("object" === typeof Xm && "icon" in Xm) Qm += 1.8;
                else if ("object" === typeof Xm && "entityName" in Xm) {
                var am;
                Qm += 1.35 * (null !== (am = Xm.ranks) && void 0 !== am ? am : []).filter((mm => um.k[mm].visible)).length
              } else(0, tm.Ub)(Xm) && (Qm += (0, Am.r)(Xm, 16).width / 16 + .7);
              return Qm
            }((0, em.e)(Xm, xm, Vm), xm)
          },
          xm = Tm.reduce(((xm, Qm) => {
            var am, Xm;
            const Om = dm.map((xm => {
                var am, Xm, Om;
                return mm("name" === Qm ? Zm(Fm.byId[xm], bm[xm]) : null !== (am = null === (Xm = bm[xm]) || void 0 === Xm || null === (Om = Xm.values) || void 0 === Om ? void 0 : Om[Qm]) && void 0 !== am ? am : "")
              })),
              nm = Math.max(null !== (am = km.current.get(Qm)) && void 0 !== am ? am : 0, mm(null !== (Xm = ym[Qm].displayName) && void 0 !== Xm ? Xm : ""), ...Om);
            return km.current.set(Qm, nm), xm + function(mm, xm) {
              return ("name" === mm ? Math.min(2 + Math.max(xm, .65 * Jm.g), 32) : Math.min(xm, 24)) + 1
            }(Qm, nm)
          }), 0);
        Qm ? pm = function(mm, xm, Qm) {
          const am = new Map;
          for (const Om of mm) {
            var Xm;
            const mm = xm(Om);
            am.set(mm, [...null !== (Xm = am.get(mm)) && void 0 !== Xm ? Xm : [], Om])
          }
          return [...am.values()].sort(((mm, xm) => Number(xm.includes(Qm)) - Number(mm.includes(Qm))))
        }(dm, sm, Fm.localId) : (pm = function(mm, xm, Qm, am) {
          const Xm = Math.min(am, Math.round(mm.length / 5)),
            Om = Math.max(Xm, Math.round(mm.length / 7)),
            nm = Math.max(1, Math.min(Om, Math.floor(Qm / xm)));
          return Array.from({
            length: nm
          }, ((xm, Qm) => mm.slice(Math.ceil(Qm * mm.length / nm), Math.ceil((Qm + 1) * mm.length / nm))))
        }(dm, xm, Dm, om.current), om.current = pm.length);
        const am = pm.map((mm => mm.length));
        Bm = {
          "--rows": Math.max(1, Pm ? dm.length : Math.max(...am)),
          "--headings": Pm ? pm.length : 1,
          "--tablesEms": (Pm ? 1 : pm.length) * xm
        }
      }
      const lm = mm => {
          var xm;
          const Qm = mm.includes(Fm.localId),
            am = mm.length,
            Om = 1 === am ? Xm("lobbyManage:playerCountOne") : Xm("lobbyManage:playerCount", {
              count: String(am)
            });
          return (0, fm.jsxs)(fm.Fragment, {
            children: [(0, fm.jsx)("b", {
              children: (0, fm.jsx)(Gm.b, {
                text: null !== (xm = sm(mm[0])) && void 0 !== xm ? xm : ""
              })
            }), Qm && Xm("lobbyManage:yourTeam"), Qm && !Pm && " \u2022 ", !(Qm && Pm) && Om]
          })
        },
        Mm = mm => Tm.map((xm => {
          var am;
          const Xm = null !== Qm && "name" === xm;
          return {
            key: xm,
            header: (0, fm.jsxs)("div", {
              className: Om()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === xm
              }),
              children: [Xm && lm(mm), !Xm && (0, fm.jsx)(Gm.b, {
                text: null !== (am = ym[xm].displayName) && void 0 !== am ? am : ""
              })]
            })
          }
        })),
        im = gm.b.lobbyLeaderboardInfo.name.displayName,
        Wm = !Qm && 1 === Tm.length && ym[Tm[0]].displayName === im;
      return (0, fm.jsx)("div", {
        className: Om()("LobbyLeaderboard", {
          FillsPage: xm,
          NoHeadings: Wm,
          ByTeam: Qm,
          Stacked: Pm
        }),
        children: (0, fm.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: Bm,
          children: pm.map(((mm, xm) => {
            var am;
            return (0, fm.jsx)(Nm.c, {
              columns: Mm(mm),
              style: Qm ? {
                "--team": null === (am = bm[mm[0]]) || void 0 === am ? void 0 : am.colour
              } : void 0,
              rows: mm,
              getRowKey: mm => mm,
              renderRow: mm => {
                const xm = Fm.byId[mm];
                return (0, fm.jsx)(hm, {
                  playerId: mm,
                  player: xm,
                  row: bm[mm],
                  columnKeys: Tm,
                  inTeamTable: null !== Qm,
                  isOtherPlayer: mm !== Fm.localId,
                  isFriend: (0, cm.h)(xm.name, Vm),
                  hiddenNames: Vm
                })
              }
            }, xm)
          }))
        })
      })
    }))
  },
  43115: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      g: () => nm
    });
    var am = Qm(135),
      Xm = Qm(1469);

    function Om(mm, xm, Qm) {
      return xm.map((xm => {
        if ("string" === typeof xm) return xm;
        const am = "str" in xm ? xm.str : xm;
        return "string" === typeof am ? am : "entityName" in am ? am.entityName : "translationKey" in am ? mm(am.translationKey, (0, Xm.q)(am.params, Qm)) : ""
      })).join("")
    }

    function nm(mm, xm, Qm, Om, nm) {
      return nm - Om < 6e4 ? mm(`${Qm}JustNow`) : mm(Qm, {
        time: (0, am.K)((0, Xm.n)(xm, Qm), Om, nm)
      })
    }
  },
  43033: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Zm,
      e: () => Am
    });
    var am = Qm(4856),
      Xm = Qm(1920),
      Om = Qm(54),
      nm = Qm(43041),
      gm = Qm(4804),
      Ym = Qm(1582),
      cm = Qm(2695),
      Km = Qm(2653),
      ym = Qm(1934),
      em = Qm(1469),
      Fm = Qm(43046),
      bm = Qm(1349),
      Vm = Qm.n(bm),
      Dm = Qm(1733),
      um = Qm(16),
      Pm = Qm(1835),
      tm = Qm(1541),
      Jm = Qm(1375);
    const Am = "SleepingOverlay";

    function Zm() {
      const {
        t: mm
      } = (0, em.A)(), {
        hideAds: xm
      } = (0, um.s)(["hideAds"]), [Qm, bm] = (0, Om.useState)(!1), [Zm, om] = (0, Om.useState)(null), [Sm, Tm] = (0, Om.useState)(1), [rm, dm] = (0, Om.useState)(!1), [sm, Gm] = (0, Om.useState)(!1), fm = sm || xm, hm = (0, Om.useRef)(0), Um = (0, Om.useRef)(!1), Nm = (0, Om.useRef)(!1), wm = (0, Om.useRef)(), Im = (0, Om.useRef)(null);

      function Em() {
        const mm = sm ? "Rested Speed" : null;
        cm.gameBridge.send("wakeUp", fm ? null !== Zm && void 0 !== Zm ? Zm : mm : null), Im.current = null, bm(!1), om(null), Tm(1), dm(!1), Gm(!1)
      }

      function Bm() {
        return !rm && (Em(), !0)
      }
      return (0, Xm.d)("PlayerPhysicsTypeUpdate", (mm => {
        mm !== Im.current && (Im.current = mm, mm === nm.p.SLEEPING ? (Nm.current || (hm.current = cm.gameBridge.lookup("cameraZoom", null), Nm.current = !0), Um.current = !0, cm.gameBridge.send("setCameraZoom", 3), bm(!0), Tm(function() {
          for (const mm of cm.gameBridge.lookup("blocksStandingOn", null)) {
            if (Fm.b.leafBeds.includes(mm)) return console.log(`Found leaf bed: ${mm}`), 1;
            if (Fm.b.woolBeds.includes(mm)) return console.log(`Found woold bed: ${mm}`), 2;
            if (Fm.b.strongBeds.includes(mm)) return console.log(`Found strong bed ${mm}`), 3
          }
          return 1
        }())) : (Nm.current = !1, bm(!1), om(null), Tm(1)))
      })), (0, Om.useEffect)((() => () => {
        (0, Ym.B)(Am)
      }), []), (0, Om.useEffect)((() => {
        Qm ? (0, Ym.D)(Am) : ((0, Ym.B)(Am), Um.current && (cm.gameBridge.send("setCameraZoom", hm.current), Um.current = !1))
      }), [Qm]), (0, tm.w)("overlay", wm, Bm, Qm), (0, Jm.jsx)(am.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Qm,
        timeout: 300,
        nodeRef: wm,
        unmountOnExit: !0,
        children: (0, Jm.jsx)("div", {
          ref: wm,
          "data-click-sound": "off",
          onClick: mm => {
            Bm() && mm.stopPropagation()
          },
          children: (0, Jm.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [xm && (0, Jm.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: mm("classicGame:chooseARestedPerk")
            }), (0, Jm.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: gm.h.map((Qm => (0, Jm.jsxs)(km, {
                restedEffect: Qm,
                og: Zm,
                setChosenRestedEffect: om,
                canClear: xm,
                children: [(0, Jm.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Jm.jsx)(Km.b, {
                    text: [{
                      icon: Qm
                    }]
                  }), gm.f[Qm].shortName]
                }), (0, Jm.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: mm(gm.f[Qm].description, {
                    time: gm.f[Qm].effectLevelDurations[Sm] / 6e4
                  })
                })]
              }, Qm)))
            }), (0, Jm.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Jm.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Jm.jsxs)(ym.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: mm => {
                  fm ? Em() : (dm(!0), (0, Dm.ib)((() => {
                    dm(!1), Gm(!0)
                  }), !0)), mm.stopPropagation()
                },
                loading: rm,
                children: [!fm && (0, Jm.jsxs)(Jm.Fragment, {
                  children: [(0, Jm.jsx)(Pm.d, {
                    name: "film"
                  }), " ", mm("classicGame:watchAdToGetRestedPerk")]
                }), fm && mm("classicGame:wakeUp")]
              }), (0, Jm.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Jm.jsx)("div", {
                  className: Vm()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Sm
                  }),
                  children: (0, Jm.jsx)(Km.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Jm.jsx)("div", {
                  className: Vm()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Sm
                  }),
                  children: (0, Jm.jsx)(Km.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Jm.jsx)("div", {
                  className: Vm()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Sm
                  }),
                  children: (0, Jm.jsx)(Km.b, {
                    text: [{
                      icon: "Red Strongbed"
                    }]
                  })
                })]
              })]
            })]
          })
        })
      })
    }
    const km = (0, Om.memo)((function(mm) {
      let {
        children: xm,
        restedEffect: Qm,
        og: am,
        setChosenRestedEffect: Xm,
        canClear: Om
      } = mm;
      return Qm === am ? (0, Jm.jsx)(ym.l, {
        onClick: mm => {
          Om && Xm(null), mm.stopPropagation()
        },
        children: xm
      }) : (0, Jm.jsx)(ym.g, {
        onClick: mm => {
          Xm(Qm), mm.stopPropagation()
        },
        children: xm
      })
    }))
  },
  42751: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Vm,
      h: () => bm,
      l: () => tm,
      o: () => um,
      r: () => Pm,
      t: () => Dm,
      w: () => Fm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(42745),
      gm = Qm(23),
      Ym = Qm(5038),
      cm = Qm(1534),
      Km = Qm(7065),
      ym = Qm(42756),
      em = Qm(1375);

    function Fm(mm, xm) {
      const Qm = (0, am.useRef)(null);
      return (0, am.useLayoutEffect)((() => (nm.l.set(mm, Qm.current, xm), () => {
        nm.l.set(mm, null)
      })), [mm, xm]), Qm
    }
    const bm = {
        Crouch: "C",
        Jump: "J",
        Use: "U",
        Primary: "P",
        Attack: "A",
        Game: "G",
        Context: "X",
        Zoom: "Z",
        Drop: "D"
      },
      Vm = (0, am.forwardRef)((function(mm, xm) {
        let {
          slot: Qm,
          canvasZone: Xm = !1,
          lit: nm = !1,
          label: Ym,
          className: cm,
          children: ym,
          ...Fm
        } = mm;
        return (0, am.useEffect)((() => (gm.k.LK(Km.e), Km.q)), []), (0, em.jsx)("div", {
          ref: xm,
          className: Om()("TouchKeyHit", `TouchSlot${Qm}`, cm, {
            CanvasZone: Xm
          }),
          ...Fm,
          children: (0, em.jsxs)("div", {
            className: Om()("TouchKey", {
              Lit: nm,
              Labelled: void 0 !== Ym
            }),
            children: [ym, void 0 !== Ym && (0, em.jsx)("span", {
              className: "TouchKeyLabel",
              children: Ym
            })]
          })
        })
      }));

    function Dm(mm, xm) {
      (0, am.useEffect)((() => () => {
        xm.current && (xm.current = !1, (0, Ym.s)(mm, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function um(mm) {
      const xm = xm => Qm => {
        (0, cm.j)(Qm.currentTarget, xm), mm(xm, Qm.nativeEvent)
      };
      return {
        onPointerDown: xm(!0),
        onPointerUp: xm(!1),
        onPointerCancel: xm(!1)
      }
    }

    function Pm(mm, xm) {
      const Qm = (0, am.useRef)(!1);
      Dm(mm, Qm);
      const Xm = (0, am.useRef)(null),
        Om = (xm, am) => {
          xm && Qm.current && (0, Ym.s)(mm, !1, am), Qm.current = xm, (0, Ym.s)(mm, xm, am)
        },
        nm = () => {
          Qm.current && (Xm.current && (0, cm.j)(Xm.current, !1), Om(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, am.useEffect)((() => {
        xm || nm()
      }), [xm]);
      const gm = (0, ym.e)(nm, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Xm,
        handlers: {
          ...gm,
          ...um(Om)
        }
      }
    }

    function tm(mm, xm) {
      return mm.filter((mm => null !== mm)).slice(0, xm.length).map(((mm, Qm) => {
        const Xm = xm[Qm];
        return (0, em.jsx)(am.Fragment, {
          children: mm.render(Xm)
        }, `${mm.id}:${Xm}`)
      }))
    }
  },
  8636: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1375);

    function gm(mm) {
      let {
        columns: xm,
        rows: Qm,
        getRowKey: Xm,
        renderRow: gm,
        className: Ym,
        style: cm
      } = mm;
      return (0, nm.jsxs)("table", {
        className: Om()("Table", Ym),
        style: cm,
        children: [(0, nm.jsx)("thead", {
          children: (0, nm.jsx)("tr", {
            children: xm.map((mm => (0, nm.jsx)("th", {
              children: mm.header
            }, mm.key)))
          })
        }), (0, nm.jsx)("tbody", {
          children: Qm.map(((mm, xm) => (0, nm.jsx)(am.Fragment, {
            children: gm(mm, xm)
          }, Xm(mm))))
        })]
      })
    }
  },
  42679: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      i: () => gm,
      m: () => cm
    });
    var am = Qm(54);
    const Xm = new Set,
      Om = new Set;

    function nm() {
      for (const mm of Om) mm()
    }

    function gm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, am.useEffect)((() => mm ? function() {
        const mm = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Xm.add(mm), nm(), () => {
          Xm.delete(mm) && nm()
        }
      }(xm) : void 0), [mm, xm]), (0, am.useEffect)((() => {
        mm && nm()
      }), [mm, Qm])
    }

    function Ym() {
      const mm = [];
      for (const {
          element: Qm
        }
        of Xm) {
        var xm;
        if (null === Qm) return {
          anywhere: !0,
          boxes: []
        };
        const am = null === (xm = Qm.current) || void 0 === xm ? void 0 : xm.getBoundingClientRect();
        am && am.width > 0 && mm.push(am)
      }
      return {
        anywhere: !1,
        boxes: mm
      }
    }

    function cm(mm) {
      return Om.add(mm), () => {
        Om.delete(mm)
      }
    }
  },
  42815: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm
    });
    var am = Qm(54),
      Xm = Qm(13502),
      Om = Qm(2762);

    function nm(mm) {
      (0, Om.c)("shotDamageToShow", mm);
      const xm = (0, am.useRef)(mm);
      (0, am.useLayoutEffect)((() => {
        xm.current = mm
      })), (0, am.useEffect)((() => (0, Xm.m)((() => {
        xm.current()
      }))), [])
    }
  },
  42756: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm
    });
    var am = Qm(54);
    const Xm = new Set;

    function Om(mm) {
      const xm = new Set(Array.from(mm.touches, (mm => mm.identifier)));
      for (const Qm of Xm) {
        for (const mm of Qm.ids) xm.has(mm) || Qm.ids.delete(mm);
        if (0 === Qm.ids.size) {
          Xm.delete(Qm);
          Qm.pressesOnPointerDown && "touchstart" === mm.type && Array.from(mm.changedTouches).some((mm => mm.target instanceof Node && Qm.element.contains(mm.target))) || Qm.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const gm of ["touchstart", "touchmove"]) window.addEventListener(gm, Om, {
        capture: !0,
        passive: !0
      });

    function nm(mm) {
      let {
        pressesOnPointerDown: xm = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Qm = (0, am.useRef)(mm);
      Qm.current = mm;
      const Om = (0, am.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: xm,
        release: () => {
          Qm.current()
        }
      });
      (0, am.useEffect)((() => {
        const mm = Om.current;
        return () => {
          Xm.delete(mm), mm.ids.clear()
        }
      }), []);
      const nm = mm => {
        const xm = Om.current;
        for (const Qm of Array.from(mm.changedTouches)) xm.ids.delete(Qm.identifier);
        0 === xm.ids.size && Xm.delete(xm)
      };
      return {
        onTouchStart: mm => {
          const xm = Om.current;
          xm.element = mm.currentTarget;
          for (const Qm of Array.from(mm.changedTouches)) Qm.target instanceof Node && mm.currentTarget.contains(Qm.target) && xm.ids.add(Qm.identifier);
          xm.ids.size > 0 && Xm.add(xm)
        },
        onTouchEnd: nm,
        onTouchCancel: nm
      }
    }
  },
  42781: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      c: () => Xm,
      e: () => Om
    });
    var am = Qm(54);

    function Xm(mm) {
      return gm(mm, Ym)
    }

    function Om(mm) {
      return gm(mm, cm)
    }

    function nm(mm) {
      return `${Math.floor(mm/60)}:${String(mm%60).padStart(2,"0")}`
    }

    function gm(mm, xm) {
      const [, Qm] = (0, am.useState)(null);
      return (0, am.useEffect)((() => {
        if (0 === mm) return;
        const am = window.setInterval((() => {
          const am = xm(mm);
          Qm((xm => (null === xm || void 0 === xm ? void 0 : xm.endsAt) === mm && xm.value === am ? xm : {
            endsAt: mm,
            value: am
          }))
        }), 250);
        return () => {
          window.clearInterval(am)
        }
      }), [mm, xm]), xm(mm)
    }

    function Ym(mm) {
      return (mm - performance.now()) / 1e3
    }

    function cm(mm) {
      return Math.max(0, Math.ceil(Ym(mm)))
    }
  },
  42870: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(2307),
      gm = Qm(1934),
      Ym = Qm(1949),
      cm = Qm(1835),
      Km = Qm(1375);

    function ym(mm) {
      let {
        label: xm,
        icon: Qm,
        placeholder: Xm,
        onSubmit: ym
      } = mm;
      const em = (0, am.useRef)(null),
        [Fm, bm] = (0, am.useState)(""),
        [Vm, Dm] = (0, am.useState)("Enter"),
        [um, Pm] = (0, am.useState)(null);
      (0, am.useEffect)((() => {
        if ("Success" !== Vm && "Error" !== Vm) return;
        const mm = setTimeout((() => {
          "Success" === Vm && em.current && (em.current.value = "", bm("")), Dm("Enter")
        }), "Success" === Vm ? 1e3 : 4e3);
        return () => {
          clearTimeout(mm)
        }
      }), [Vm]);
      const tm = () => {
        const mm = Fm.trim();
        "" !== mm && "Enter" === Vm && (Dm("Loading"), ym(mm).then((mm => {
          em.current && ("error" in mm ? null === mm.error ? Dm("Enter") : (Pm(mm.error), Dm("Error")) : Dm("Success"))
        })))
      };
      return (0, Km.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: mm => {
          mm.target === em.current && "Escape" !== mm.key && mm.stopPropagation()
        },
        children: [(0, Km.jsxs)("div", {
          className: Om()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Vm}`),
          children: ["Loading" === Vm && (0, Km.jsx)(Ym.c, {}), "Success" === Vm && (0, Km.jsx)(cm.d, {
            name: "check"
          }), "Error" === Vm && um]
        }), (0, Km.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Km.jsx)(nm.b, {
            className: "PlayerSearchInput",
            domRef: em,
            maxLength: 32,
            placeholderText: Xm,
            ariaLabel: Xm,
            stopPropagation: !1,
            onValueChange: mm => {
              bm(mm)
            },
            onEnter: tm
          }), (0, Km.jsxs)(gm.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Vm || "" === Fm.trim(),
            onClick: tm,
            children: [(0, Km.jsx)(cm.d, {
              name: Qm
            }), " ", xm]
          })]
        })]
      })
    }
  },
  42851: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1469),
      gm = Qm(1835),
      Ym = Qm(1375);
    const cm = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Km = ["unlisted", "public", "whitelist", "private"];

    function ym(mm) {
      let {
        visibility: xm,
        onPick: Qm
      } = mm;
      const {
        t: Xm
      } = (0, nm.A)(), ym = (0, am.useRef)([]);
      return (0, Ym.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Xm("worldSocial:whoCanJoin"),
        children: Km.map(((mm, am) => {
          const nm = mm === xm;
          return (0, Ym.jsxs)("button", {
            ref: mm => {
              ym.current[am] = mm
            },
            type: "button",
            className: Om()("WorldSocialTile", {
              WorldSocialTileSelected: nm
            }),
            "aria-pressed": nm,
            tabIndex: nm ? 0 : -1,
            onKeyDown: mm => {
              ((mm, xm) => {
                const Qm = "ArrowRight" === mm.key || "ArrowDown" === mm.key ? 1 : "ArrowLeft" === mm.key || "ArrowUp" === mm.key ? -1 : 0;
                var am;
                0 !== Qm && (mm.preventDefault(), null === (am = ym.current[(xm + Qm + Km.length) % Km.length]) || void 0 === am || am.focus())
              })(mm, am)
            },
            onClick: () => {
              Qm(mm)
            },
            children: [(0, Ym.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Ym.jsx)(gm.d, {
                name: cm[mm]
              })
            }), (0, Ym.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Ym.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Xm(`worldSocial:${mm}`)
              }), (0, Ym.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Xm(`worldSocial:${mm}Description`)
              })]
            })]
          }, mm)
        }))
      })
    }
  },
  42863: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm
    });
    var am = Qm(1469),
      Xm = Qm(3999),
      Om = Qm(7469),
      nm = Qm(1375);

    function gm(mm) {
      let {
        Py: xm,
        children: Qm,
        ...gm
      } = mm;
      const {
        t: Ym
      } = (0, am.A)();
      return (0, nm.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          xm.onChange(!xm.on)
        },
        children: (0, nm.jsx)(Xm.f, {
          ...gm,
          opensProfileCard: !1,
          children: (0, nm.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: mm => {
              mm.stopPropagation()
            },
            children: [Qm, (0, nm.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, nm.jsx)(Om.c, {
                checked: xm.on,
                disabled: !1,
                ariaLabel: Ym("worldSocial:letJoin", {
                  playerName: gm.playerSocialPreview.name
                }),
                onChange: mm => {
                  xm.onChange(mm.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42842: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym
    });
    var am = Qm(1469),
      Xm = Qm(5111),
      Om = Qm(7380),
      nm = Qm(39607),
      gm = Qm(39611),
      Ym = Qm(1934),
      cm = Qm(1835),
      Km = Qm(1375);

    function ym(mm) {
      let {
        worldCode: xm,
        message: Qm,
        discordInvite: ym,
        pending: em
      } = mm;
      const {
        t: Fm
      } = (0, am.A)(), bm = (0, Xm.e)(), Vm = (0, nm.e)(bm && null === Qm);
      return null !== Qm ? (0, Km.jsxs)("div", {
        className: "InviteLinkRow WorldLinkRowMessage",
        children: [(0, Km.jsx)(cm.d, {
          name: "lock"
        }), (0, Km.jsx)("span", {
          children: Qm
        })]
      }) : (0, Km.jsx)(gm.e, {
        kind: bm ? "link" : "code",
        text: bm ? Vm : xm,
        label: Fm(bm ? "worldSocial:worldLink" : "worldSocial:worldCode"),
        clickId: "world_social.copy_link",
        pending: em,
        extraButton: ym && (0, Km.jsxs)(Ym.f, {
          className: "InviteLinkRowCopy",
          disabled: em,
          onClick: Om.openDiscordInvite,
          children: [(0, Km.jsx)(cm.d, {
            name: "user-plus"
          }), " ", Fm("general:invite")]
        })
      })
    }
  },
  42859: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Fm,
      h: () => em,
      l: () => ym
    });
    var am = Qm(428),
      Xm = Qm(1469),
      Om = Qm(2177),
      nm = Qm(3999),
      gm = Qm(3392),
      Ym = Qm(1934),
      cm = Qm(42863),
      Km = Qm(1375);

    function ym(mm, xm) {
      var Qm;
      return {
        isError: !1,
        name: mm,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== xm && void 0 !== xm ? xm : {},
        nameColour: null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.nameColour) && void 0 !== Qm ? Qm : am.b,
        location: {
          status: "offline"
        }
      }
    }

    function em(mm) {
      let {
        player: xm,
        isFriend: Qm = !1,
        status: am,
        showLocation: Ym = void 0 === am,
        Py: ym,
        onSendFriendRequest: em,
        actions: Fm,
        zIndex: bm
      } = mm;
      const {
        t: Vm
      } = (0, Xm.A)();
      let Dm = am;
      null !== ym && void 0 !== ym && ym.on && (Dm = (0, Km.jsxs)(Km.Fragment, {
        children: [null !== am && void 0 !== am ? am : (0, Km.jsx)(gm.c, {
          socialPreview: xm
        }), (0, Km.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Vm("worldSocial:canJoin")]
        })]
      }));
      const um = {
        playerSocialPreview: xm,
        isFriend: Qm,
        hideFriendBadge: !0,
        onFriendRemoved: Qm ? mm => {
          Om.d.removeFriendFromState(mm)
        } : void 0,
        status: Dm,
        showLocation: Ym,
        onSendFriendRequest: em,
        zIndex: bm
      };
      return ym ? (0, Km.jsx)(cm.d, {
        ...um,
        Py: ym,
        children: Fm
      }) : (0, Km.jsx)(nm.f, {
        ...um,
        opensProfileCard: !1,
        children: Fm || void 0
      })
    }

    function Fm(mm) {
      let {
        row: xm,
        Py: Qm,
        canInvite: am,
        pending: Om,
        invited: nm,
        onInvite: gm,
        zIndex: cm
      } = mm;
      const {
        t: ym
      } = (0, Xm.A)(), Fm = "online" === xm.place ? Ym.f : Ym.g;
      return (0, Km.jsx)(em, {
        player: xm.friend,
        isFriend: !0,
        status: "here" === xm.place ? ym("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Py: Qm,
        zIndex: cm,
        actions: am && (0, Km.jsx)(Fm, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Om || nm,
          onClick: gm,
          ariaLabel: `${ym("worldSocial:invite")} ${xm.friend.name}`,
          children: ym(nm ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42830: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Km,
      g: () => Ym,
      k: () => Fm
    });
    var am = Qm(54),
      Xm = Qm(3216),
      Om = Qm(2724),
      nm = Qm(1397),
      gm = Qm(2196);

    function Ym(mm) {
      const xm = {
        lobbyName: mm,
        answer: null,
        response: Xm.b.getSocialSettings(mm)
      };
      return xm.response.then((mm => {
        xm.answer = mm
      })), xm
    }
    const cm = new Map;

    function Km(mm) {
      cm.set(mm.lobbyName, mm)
    }
    const ym = new Map;

    function em() {
      var mm, xm;
      return null !== (mm = null === (xm = nm.userContextManager.peekCurrentUserContextOwner()) || void 0 === xm ? void 0 : xm.whamm) && void 0 !== mm ? mm : null
    }

    function Fm(mm) {
      const [xm] = (0, am.useState)((() => function(mm) {
        var xm;
        const Qm = null !== (xm = cm.get(mm)) && void 0 !== xm ? xm : null;
        return null !== Qm && void 0 !== Qm && Qm.answer && "error" in Qm.answer ? null : Qm
      }(mm))), [Qm] = (0, am.useState)((() => function(mm, xm) {
        if (null !== xm && void 0 !== xm && xm.answer && "settings" in xm.answer) return {
          settings: xm.answer.settings,
          cached: !1
        };
        const Qm = function(mm) {
          var xm;
          if (!mm) return null;
          const Qm = "owner" === mm.you.role || "coOwner" === mm.you.role;
          return {
            visibility: mm.visibility,
            canManage: Qm,
            whitelist: Qm ? [...null !== (xm = mm.whitelist) && void 0 !== xm ? xm : []] : []
          }
        }(Om.d.get("lobbyManage"));
        if (Qm) return {
          settings: Qm,
          cached: !1
        };
        const am = ym.get(mm),
          Xm = em(),
          nm = am && null !== Xm && am.account === Xm && !am.settings.canManage ? am.settings : null;
        return {
          settings: nm,
          cached: null !== nm
        }
      }(mm, xm))), [nm, Ym] = (0, am.useState)(Qm.settings), [Km, Fm] = (0, am.useState)(null === Qm.settings || Qm.cached), [bm, Vm] = (0, am.useState)(!0), Dm = (0, am.useRef)(nm);
      Dm.current = nm;
      const um = (0, am.useRef)(Qm.cached),
        Pm = (0, am.useRef)(0),
        tm = (0, am.useRef)(0),
        Jm = (0, am.useRef)(!1),
        Am = (0, am.useRef)(!0),
        Zm = (0, am.useCallback)(((xm, Qm) => {
          um.current = !1, null !== Qm && Qm === em() && ym.set(mm, {
            account: Qm,
            settings: xm
          })
        }), [mm]),
        km = (0, am.useCallback)((async xm => {
          const Qm = ++Pm.current,
            am = em(),
            Om = await (null !== xm && void 0 !== xm ? xm : Xm.b.getSocialSettings(mm));
          Am.current && Qm === Pm.current && (Vm(!1), Fm(!1), "error" in Om ? um.current && (um.current = !1, ym.delete(mm), Dm.current = null, Ym(null)) : (Zm(Om.settings, am), Ym(Om.settings)))
        }), [mm, Zm]),
        om = (0, am.useCallback)((() => {
          Vm(!0), km()
        }), [km]),
        Sm = (0, am.useCallback)((() => {
          tm.current > 0 ? Jm.current = !0 : km()
        }), [km]);
      (0, am.useEffect)((() => (Am.current = !0, cm.delete(mm), Vm(!0), km(null === xm || void 0 === xm ? void 0 : xm.response), () => {
        Am.current = !1
      })), [km, mm, xm]);
      const Tm = mm => {
        Pm.current++, um.current = !1, Vm(!1), Fm(!1), Dm.current = mm, Ym(mm)
      };
      return {
        settings: nm,
        unconfirmed: Km,
        loading: bm,
        retry: om,
        refresh: Sm,
        change: async function(xm, Qm) {
          let {
            quiet: am = !1,
            onAnswer: Om
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const nm = Dm.current;
          if (null === nm) return !1;
          const Ym = em();
          Tm(Qm(nm)), tm.current > 0 && (Jm.current = !0), tm.current++;
          const cm = await Xm.b.setSocialSettings(mm, xm);
          tm.current--;
          const Km = !("error" in cm);
          if (!Am.current) return Km;
          if (null === Om || void 0 === Om || Om(cm), am);
          else if ("error" in cm) gm.i.showMessage({
            translationKey: cm.error
          });
          else
            for (const mm of cm.notFound) gm.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: mm
              }
            });
          if (tm.current > 0) return Km;
          const ym = Jm.current;
          return Jm.current = !1, !ym && "settings" in cm ? (Zm(cm.settings, Ym), Tm(cm.settings)) : (ym || Tm(nm), km()), Km
        }
      }
    }
  },
  42835: (mm, xm, Qm) => {
    function am(mm, xm) {
      const Qm = xm.toLowerCase();
      for (const am of mm)
        if (am.toLowerCase() === Qm) return !0;
      return !1
    }

    function Xm(mm, xm, Qm) {
      const Xm = [],
        Om = [],
        nm = [];
      for (const gm of mm) !gm.isError && gm.name && ("inGame" === gm.location.status && gm.location.inLobbyName === xm || am(Qm, gm.name) ? Om.push({
        friend: gm,
        place: "here"
      }) : "offline" === gm.location.status ? nm.push({
        friend: gm,
        place: "offline"
      }) : Xm.push({
        friend: gm,
        place: "online"
      }));
      return [...Xm, ...Om, ...nm]
    }

    function Om(mm, xm, Qm) {
      const Xm = [],
        Om = mm.flatMap((mm => "here" === mm.place ? [mm.friend.name] : []));
      for (const nm of [...Om, ...xm]) am(Xm, nm) || am(Qm, nm) || Xm.push(nm);
      return Xm
    }

    function nm(mm, xm) {
      return null === mm || void 0 === mm || !mm.canManage || am(mm.whitelist, xm) ? "none" : "whitelist" === mm.visibility ? "required" : "quiet"
    }

    function gm(mm) {
      if (null === mm) return !0;
      const {
        visibility: xm
      } = mm;
      return "public" === xm || "unlisted" === xm || "whitelist" === xm && mm.canManage
    }

    function Ym(mm, xm, Qm) {
      if (Qm) {
        const Qm = xm.filter((xm => !am(mm.whitelist, xm)));
        return {
          ...mm,
          whitelist: [...mm.whitelist, ...Qm]
        }
      }
      return {
        ...mm,
        whitelist: mm.whitelist.filter((mm => !am(xm, mm)))
      }
    }

    function cm(mm, xm) {
      const Qm = [];
      for (let am = 0; am < mm.length; am += xm) Qm.push(mm.slice(am, am + xm));
      return Qm
    }
    Qm.d(xm, {
      c: () => gm,
      e: () => Om,
      h: () => Xm,
      l: () => am,
      n: () => cm,
      o: () => nm,
      p: () => Ym
    })
  },
  42761: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      g: () => Ym
    });
    var am = Qm(54),
      Xm = Qm(23),
      Om = Qm(1920);
    const nm = "crouchKeyHint";

    function gm(mm) {
      Xm.k.LK(nm, mm)
    }

    function Ym() {
      const [mm, xm] = (0, am.useState)(!1), Qm = (0, am.useRef)(null);
      return (0, Om.d)("crouchKeyHint", (mm => {
        null !== Qm.current && clearTimeout(Qm.current), xm(mm > 0), Qm.current = mm > 0 ? setTimeout((() => {
          xm(!1)
        }), mm) : null
      })), (0, am.useEffect)((() => () => {
        null !== Qm.current && clearTimeout(Qm.current)
      }), []), mm
    }
  },
  43100: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym,
      f: () => nm,
      g: () => em,
      i: () => Km,
      k: () => cm,
      m: () => Ym
    });
    var am = Qm(54),
      Xm = Qm(922);
    const Om = {
      frame: mm => {
        const xm = requestAnimationFrame((() => {
          mm()
        }));
        return () => {
          cancelAnimationFrame(xm)
        }
      },
      afterFrame: mm => {
        const xm = setTimeout(mm, 0);
        return () => {
          clearTimeout(xm)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class nm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm.d,
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = mm, this.page = xm, this.onHiddenMount = Qm, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (mm(), () => {}) : (xm ? this.waiting.unshift(mm) : this.waiting.push(mm), this.schedule(), () => {
          const xm = this.waiting.indexOf(mm);
          xm >= 0 && (this.waiting.splice(xm, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(mm) {
        this.finishing = !0, this.allMounted.length = 0;
        const xm = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? mm() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(xm))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? xm() : this.page.afterFrame(xm)
      }
      whenAllMounted(mm) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (mm(), () => {}) : (this.allMounted.push(mm), () => {
          const xm = this.allMounted.indexOf(mm);
          xm >= 0 && this.allMounted.splice(xm, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const xm = performance.now();
        for (; this.waiting.length > 0 && mm() && (this.mountNext(), !(performance.now() - xm >= 30)););
      }
      mountWhile(mm) {
        for (; this.waiting.length > 0 && mm();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((mm => {
          this.cancelIdle = null, this.mountForTask((() => mm.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const mm = this.waiting.shift(),
          xm = !this.shown,
          Qm = performance.now();
        try {
          mm()
        } finally {
          xm && this.onHiddenMount(performance.now() - Qm), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const mm of this.allMounted.splice(0)) mm()
        }
      }
      stop() {
        var mm, xm, Qm;
        null === (mm = this.cancelIdle) || void 0 === mm || mm.call(this), this.cancelIdle = null, null === (xm = this.cancelFrame) || void 0 === xm || xm.call(this), this.cancelFrame = null, null === (Qm = this.cancelAfterFrame) || void 0 === Qm || Qm.call(this), this.cancelAfterFrame = null
      }
    }
    let gm = null;

    function Ym(mm) {
      return gm = mm, () => {
        gm === mm && (gm = null)
      }
    }

    function cm() {
      var mm;
      null === (mm = gm) || void 0 === mm || mm.hurry()
    }

    function Km(mm) {
      null !== gm ? gm.finish(mm) : mm()
    }
    const ym = (0, am.createContext)(null);

    function em(mm) {
      let {
        children: xm,
        first: Qm = !1
      } = mm;
      const Xm = (0, am.useContext)(ym),
        [Om, nm] = (0, am.useState)(null === Xm);
      return (0, am.useEffect)((() => {
        if (!Om && null !== Xm) return Xm.request((() => {
          nm(!0)
        }), Qm)
      }), [Qm, Om, Xm]), Om ? (0, am.createElement)(am.Fragment, null, xm) : null
    }
  },
  43124: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om
    });
    var am = Qm(54),
      Xm = Qm(5067);

    function Om() {
      const mm = (0, Xm.j)("lobbyLeaderboardInfo");
      return (0, am.useMemo)((() => function(mm) {
        if (null === mm) return null;
        const xm = Object.entries(mm),
          Qm = xm.filter((mm => {
            let [, xm] = mm;
            return void 0 !== xm
          }));
        if (Qm.length === xm.length) return mm;
        const am = Object.fromEntries(Qm),
          Xm = Object.keys(mm).filter((mm => !Object.hasOwn(am, mm)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Xm.join(", ")}`), am
      }(mm)), [mm])
    }
  },
  42772: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym
    });
    var am = Qm(104),
      Xm = Qm(16),
      Om = Qm(2762),
      nm = Qm(1733),
      gm = Qm(2007);

    function Ym() {
      const mm = (0, gm.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: xm,
          review: Qm
        } = (0, Om.k)("connectedGame");
      return () => {
        Qm ? (0, gm.navigateToHomePage)() : (0, nm.kb)((() => {
          (0, Xm.o)("inGameReplay"), mm((0, am.d)(xm))
        }), "video_start")
      }
    }
  },
  42806: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    const am = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function Xm(mm, xm, Qm) {
      const Xm = Math.abs(mm - xm),
        Om = Date.now() - Qm;
      for (const nm of am)
        if (mm < nm.maxDist) return Xm >= nm.hardUpdateDist || Om > nm.timeBetweenSoftChecks && Xm >= nm.softUpdateDist;
      return !1
    }
  },
  43084: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      h: () => ym,
      l: () => Fm
    });
    var am = Qm(447),
      Xm = Qm(32),
      Om = Qm(10867);
    const nm = "replayFileKeptForReload",
      gm = "replayFileKeptForReloadAt",
      Ym = "replayFileKeptForReloadTab",
      cm = 3e5,
      Km = 5e3;
    async function ym(mm, xm) {
      const Qm = Date.now(),
        Om = {
          at: Qm,
          bytes: mm,
          source: xm
        },
        cm = await Promise.race([(async () => await Xm.e.setItem(gm, Qm) && Xm.e.setItem(nm, Om))(), (0, am.J)(Km).then((() => !1))]);
      cm || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const ym = {
        at: Qm,
        RK: cm
      };
      Xm.i.setItem(Ym, ym)
    }

    function em() {
      return null !== Xm.i.getItem(Ym)
    }
    async function Fm() {
      var mm;
      const xm = Xm.i.getItem(Ym);
      null !== xm && Xm.i.removeItem(Ym);
      const Qm = Date.now(),
        am = await Xm.e.getItem(gm),
        Km = null !== xm && Qm - xm.at <= cm,
        ym = null !== xm && am === xm.at;
      let em = null;
      if (null !== am && (ym || ("number" !== typeof am || Qm - am > cm)) && (em = Km && ym && xm.RK ? await Xm.e.getItem(nm) : null, await Promise.all([Xm.e.removeItem(gm), Xm.e.removeItem(nm)])), !Km) return null;
      if ((null === (mm = em) || void 0 === mm ? void 0 : mm.at) !== xm.at) throw new Error(Om.d.replayNotKept.text);
      return {
        bytes: em.bytes,
        source: em.source
      }
    }
  },
  43077: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am,
      c: () => Om,
      f: () => Xm
    });
    const am = [9];

    function Xm(mm) {
      return am.includes(mm)
    }

    function Om(mm) {
      return null !== mm && mm >= 3 && mm < am[0]
    }
  },
  43060: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => Om,
      k: () => Xm
    });
    const am = [.25, .5, 1, 2, 4, 8, 16];

    function Xm(mm, xm) {
      const Qm = am;
      let Xm = Qm.indexOf(mm);
      return -1 === Xm && (Xm = Qm.findIndex((xm => xm >= mm)), -1 === Xm && (Xm = Qm.length - 1)), "up" === xm ? Qm[Math.min(Xm + 1, Qm.length - 1)] : Qm[Math.max(Xm - 1, 0)]
    }

    function Om(mm) {
      return mm <= am[0]
    }

    function nm(mm) {
      return mm >= am[am.length - 1]
    }
  },
  42688: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => Fm,
      d: () => Km,
      e: () => bm,
      i: () => Om,
      m: () => Dm,
      p: () => gm,
      q: () => em,
      s: () => Ym,
      v: () => um,
      y: () => cm
    });
    var am = Qm(23),
      Xm = Qm(1747);
    const Om = "clientGameKillfeedChanged";
    let nm = null;

    function gm() {
      return (0, Xm.g)() ? null : nm
    }

    function Ym() {
      am.k.LK(Om)
    }

    function cm(mm) {
      return nm = mm, Ym(), () => {
        nm === mm && (nm = null, Ym())
      }
    }
    const Km = "clientGameBesideCornerChanged";
    let ym = !1;

    function em() {
      return !(0, Xm.g)() && ym
    }

    function Fm() {
      return ym = !0, am.k.LK(Km), () => {
        ym = !1, am.k.LK(Km)
      }
    }
    const bm = "clientGameHeldItemLabelChanged";
    let Vm = null;

    function Dm() {
      return (0, Xm.g)() ? null : Vm
    }

    function um(mm) {
      return Vm = mm, am.k.LK(bm), () => {
        Vm === mm && (Vm = null, am.k.LK(bm))
      }
    }
  },
  42609: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      e: () => nm,
      f: () => Ym,
      h: () => cm
    });
    let am = 0;
    const Xm = new Set;

    function Om() {
      for (const mm of [...Xm]) mm()
    }

    function nm(mm) {
      let xm = !0;
      am++, 1 === am && Om();
      const Qm = () => {
        xm && (xm = !1, null === mm || void 0 === mm || mm.removeEventListener("abort", Qm), am--, 0 === am && Om())
      };
      return null !== mm && void 0 !== mm && mm.aborted ? Qm() : null === mm || void 0 === mm || mm.addEventListener("abort", Qm, {
        once: !0
      }), Qm
    }

    function gm(mm, xm) {
      const Qm = nm(xm);
      return mm.then(Qm, Qm), mm
    }

    function Ym() {
      return am > 0
    }

    function cm(mm) {
      return Xm.add(mm), () => {
        Xm.delete(mm)
      }
    }
  },
  42671: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => Ym,
      i: () => Km,
      l: () => cm
    });
    var am = Qm(454),
      Xm = Qm(822),
      Om = Qm(32);

    function nm() {
      Om.f.setItem(am.hc, Om.f.getItem(am.hc) + 1), (0, Xm.is99NightsCrazyGamesBundle)() && Om.f.setItem(am.gc, Om.f.getItem(am.gc) + 1)
    }
    const gm = "numReplayPages";

    function Ym() {
      Om.f.setItem(gm, Om.f.getItem(gm) + 1)
    }

    function cm() {
      Om.f.setItem(gm, Om.f.getItem(gm) - 1)
    }

    function Km() {
      return Om.f.getItem(am.hc) - Om.f.getItem(gm)
    }
  },
  39467: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      soundManager: () => um,
      soundVolumes: () => Vm
    });
    var am = Qm(14117),
      Xm = Qm(8598),
      Om = Qm(14109),
      nm = Qm(39471),
      gm = Qm(39491),
      Ym = Qm(23),
      cm = Qm(16),
      Km = Qm(39477),
      ym = Qm(14123),
      em = Qm(14127),
      Fm = Qm(14111),
      bm = Qm(39485);
    const Vm = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Dm {
      constructor(mm, xm) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
          src: [...(0, am.s)(mm).src],
          pool: 15
        }), "sound")
      }
      play(mm) {
        if (mm > 1) throw new Error("Volume should be <= 1");
        const xm = cm.e.get("soundOnFromAd") ? mm : 0,
          Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
          am = {
            stop: () => {
              var mm;
              return null === (mm = this.liveHowl()) || void 0 === mm || mm.stop(Qm), am
            },
            fade: (mm, xm, Xm) => {
              var Om;
              return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
            },
            rate: mm => {
              var xm;
              return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
            }
          };
        return am
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Om.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(mm) {
        this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
      }
    }
    const um = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
          for (const xm of Object.values(this.stereoSounds)) xm.setGlobalVolume(mm)
        }))
      }
      play(mm, xm) {
        return this.loadSound(this.stereoSounds, mm).play(xm)
      }
      preload(mm) {
        const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
        if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
        for (const Qm of xm) this.loadSound(this.stereoSounds, Qm)
      }
      preloadAtIdle(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
        const Qm = mm.filter((mm => !this.idlePreloads.has(mm)));
        for (const Xm of Qm) this.idlePreloads.add(Xm);
        const am = this.idlePreloadGeneration;
        (0, ym.d)(Qm, {
          ...xm,
          bQ: () => am !== this.idlePreloadGeneration,
          fetchFile: mm => {
            this.idlePreloads.delete(mm);
            try {
              return this.preload(mm), Promise.resolve()
            } catch (xm) {
              return Promise.reject(xm)
            }
          }
        })
      }
      loadSound(mm, xm) {
        const Qm = mm[xm];
        if (Qm) return Qm;
        const Xm = this.makeSound(mm, xm);
        for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
          var Om;
          mm[nm] || this.makeSound(mm, nm)
        }
        return Xm
      }
      makeSound(mm, xm) {
        (0, Fm.e)(xm);
        const Qm = new Dm(xm, cm.e.get("soundVolume"));
        return mm[xm] = Qm, Qm
      }
      freeSoundsAfterGame() {
        (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
      }
    }
  },
  42009: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Zm,
      c: () => rm,
      f: () => dm,
      g: () => sm
    });
    var am = Qm(42015),
      Xm = Qm(11424),
      Om = Qm(11504),
      nm = Qm(42022),
      gm = Qm(42024),
      Ym = Qm(42032),
      cm = Qm(11834),
      Km = Qm(11960),
      ym = Qm(42038),
      em = Qm(12186),
      Fm = Qm(11292),
      bm = Qm(12442),
      Vm = Qm(42047),
      Dm = Qm(42050),
      um = Qm(12472),
      Pm = Qm(42056),
      tm = Qm(42065),
      Jm = Qm(135);
    const Am = {
        redTeam: Om.e,
        blueTeam: Dm.c,
        greenTeam: tm.h,
        yellowTeam: um.g,
        cyanTeam: Ym.i,
        whiteTeam: Fm.faPlus,
        pinkTeam: Km.e,
        grayTeam: ym.e,
        blackTeam: Vm.g,
        orangeTeam: Pm.g,
        lilacTeam: nm.f,
        purpleTeam: em.d,
        magentaTeam: gm.g,
        brownTeam: am.h,
        limeTeam: Xm.faBolt,
        lightGrayTeam: cm.h,
        lightBlueTeam: bm.h
      },
      Zm = Object.fromEntries(Object.values(Am).map((mm => [km(mm), mm])));

    function km(mm) {
      return `team-${mm.iconName}`
    }
    const om = new Map;
    for (const [Gm, fm] of Object.entries(Am)) {
      const mm = km(fm),
        xm = Jm.s[Gm];
      xm && om.set(xm.toLowerCase(), {
        icon: mm,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Sm = !1;
    const Tm = new Set;

    function rm(mm) {
      if (mm !== Sm) {
        Sm = mm;
        for (const mm of Tm) mm()
      }
    }

    function dm(mm) {
      var xm;
      return "string" === typeof mm && Sm && null !== (xm = om.get(mm.toLowerCase())) && void 0 !== xm ? xm : null
    }

    function sm(mm) {
      return Tm.add(mm), () => {
        Tm.delete(mm)
      }
    }
  },
  42888: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      e: () => Om
    });
    var am = Qm(42145);
    let Xm = null;

    function Om(mm) {
      Xm = mm
    }

    function nm() {
      const mm = Xm;
      if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.Qp)) return null;
      if ((0, am.j)(mm)) return !1;
      try {
        return mm.Qp()
      } catch (xm) {
        return (0, am.l)(mm, xm), !1
      }
    }
  },
  41957: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => rm,
      E: () => Zm,
      G: () => om,
      c: () => fm,
      g: () => tm,
      i: () => Gm,
      m: () => Sm,
      n: () => Am,
      o: () => km,
      s: () => Jm,
      w: () => hm,
      z: () => Tm
    });
    var am = Qm(7826);
    const Xm = 30,
      Om = 4,
      nm = 10,
      gm = 5,
      Ym = 3;
    let cm = 0,
      Km = [],
      ym = !1,
      em = !1,
      Fm = null,
      bm = !1,
      Vm = Number.NEGATIVE_INFINITY,
      Dm = [],
      um = [],
      Pm = [];

    function tm() {
      0 === cm && (ym = !1, em = !1, Fm = null, bm = !1), cm++;
      let mm = !1;
      return () => {
        mm || (mm = !0, cm--)
      }
    }

    function Jm() {
      var mm;
      let xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm,
        Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      cm + Km.length === 0 && (ym = !1);
      const am = {
        fps: xm,
        costAware: null !== (mm = Qm.costAware) && void 0 !== mm && mm
      };
      return am.costAware && !Km.some(dm) && (um = []), Km.push(am), () => {
        const mm = Km.indexOf(am);
        mm >= 0 && Km.splice(mm, 1)
      }
    }

    function Am(mm) {
      mm && !em && (em = !0, Fm = performance.now())
    }

    function Zm() {
      return Fm
    }

    function km(mm) {
      bm = mm
    }

    function om() {
      return bm
    }

    function Sm(mm) {
      ym = mm
    }

    function Tm() {
      return cm > 0
    }

    function rm(mm) {
      if ((0, am.c)(mm), cm + Km.length > 0) {
        const xm = sm() ? um.length < Ym ? 0 : Math.min(...um) : 0;
        if (ym || mm - Vm < function(mm, xm) {
            return Math.max(1e3 / mm, nm * xm)
          }(Math.min(cm > 0 ? Xm : 1 / 0, ...Km.map((mm => mm.fps))), xm) - Om) return !1
      }
      return Vm = mm, !0
    }

    function dm(mm) {
      return mm.costAware
    }

    function sm() {
      return 0 === cm && Km.length > 0 && Km.every(dm)
    }

    function Gm() {
      const mm = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Pm.push(mm), () => (Pm = Pm.filter((xm => xm !== mm)), mm)
    }

    function fm(mm) {
      return Dm.push(mm), () => {
        Dm = Dm.filter((xm => xm !== mm))
      }
    }

    function hm(mm) {
      sm() && (um.push(mm), um.length > gm && um.shift());
      for (const am of Pm) am.draws++, am.costMs += mm, am.maxMs = Math.max(am.maxMs, mm);
      if (0 === Dm.length) return;
      const xm = Dm;
      Dm = [];
      for (const am of xm) try {
        am()
      } catch (Qm) {
        console.warn("[bloxd-previews] an after-draw callback threw", Qm)
      }
    }
  },
  43048: (mm, xm, Qm) => {
    function am(mm) {
      return mm.includes("Leaf Bed")
    }

    function Xm(mm) {
      return / Bed(?: Head)?(?:\||$)/.test(mm) && !am(mm)
    }

    function Om(mm) {
      return mm.includes(" Strongbed")
    }

    function nm(mm) {
      return am(mm) || Xm(mm) || Om(mm)
    }
    Qm.d(xm, {
      d: () => nm,
      f: () => am,
      j: () => Om,
      k: () => Xm
    })
  },
  43046: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm
    });
    var am = Qm(43048),
      Xm = Qm(10442);
    let Om = null;

    function nm() {
      if (null !== Om) return Om;
      const mm = [],
        xm = [],
        Qm = [],
        nm = [];
      for (const Om of Object.keys(Xm.m))(0, am.f)(Om) ? mm.push(Om) : (0, am.k)(Om) && xm.push(Om), (0, am.j)(Om) && Qm.push(Om), (Om.includes(" Bed Head") || Om.includes(" Strongbed Head")) && nm.push(Om);
      return Om = {
        leafBeds: mm,
        woolBeds: xm,
        strongBeds: Qm,
        beds: [...mm, ...xm, ...Qm],
        bedHeads: nm
      }, Om
    }
    const gm = {
      get leafBeds() {
        return nm().leafBeds
      },
      get woolBeds() {
        return nm().woolBeds
      },
      get strongBeds() {
        return nm().strongBeds
      },
      get beds() {
        return nm().beds
      },
      get bedHeads() {
        return nm().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  14783: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22884: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  24780: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24789: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  24794: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  24798: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  24800: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);